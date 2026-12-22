// F98.4-Z6-R · Dashboard Super Admin + Mi Perfil real separado
/* global React, Icon, Chip, Stat, PageHeader */

// URL del Apps Script: fuente única en data.jsx → window.APPS_SCRIPT_URL
const SCRIPT_URL_AV = window.APPS_SCRIPT_URL;

function adminPreviewMode() {
  try {
    const q = new URLSearchParams(location.search);
    return q.get('demo') === '1' || !!q.get('preview');
  } catch (_) { return false; }
}

// ─────────────────────────────────────────────────────────────────
// FIX-ADMIN-CORE-POST-001: lecturas/acciones internas vía POST text/plain.
// Conserva `?fn=` en la URL (Apps Script enruta con e.parameter.fn) y envía
// el token en el BODY, nunca en la URL.
// ─────────────────────────────────────────────────────────────────
async function postCampus(fn, payload = {}) {
  const token = window.getSessionToken ? window.getSessionToken() : '';
  const res = await fetch(`${SCRIPT_URL_AV}?fn=${encodeURIComponent(fn)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      fn,
      token,
      ...payload,
    }),
  });
  return await res.json();
}

// ─────────────────────────────────────────────────────────────────
// Hook: lee el dashboard administrativo desde Apps Script
// Devuelve { data, loading, error, refetch } — data trae { kpis, grupos, alertas }
// ─────────────────────────────────────────────────────────────────
function useNovedadesConape() {
  const [novedades, setNovedades] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [ultimoSync, setUltimoSync] = React.useState(null);
  const [resumen, setResumen] = React.useState({ total: null, sinVincular: 0, sinDesembolso: 0 });
  React.useEffect(() => {
    postCampus('getNovedadesConape')
      .then(d => {
        if (d.ok) {
          setNovedades(d.novedades || []);
          setUltimoSync(d.ultimoSync || null);
          setResumen({
            total: d.total ?? null,
            sinVincular: d.sinVincular || 0,
            sinDesembolso: d.sinDesembolso || 0,
          });
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);
  return { novedades, loading, ultimoSync, resumen };
}

function adminViewsSafeUserError(raw, fallback, context='') {
  const detail = raw && typeof raw === 'object'
    ? (raw.mensaje || raw.error || raw.message || raw)
    : raw;
  if (detail) console.error('[Admin Views]', context || 'operación', detail);
  return fallback;
}

function useAdminDashboard() {
  const [data, setData]       = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError]     = React.useState(null);
  const [tick, setTick]       = React.useState(0);

  React.useEffect(() => {
    let cancel = false;
    setLoading(true);
    setError(null);
    // Modo demo (preview): no bloquear la página esperando al backend real.
    // Devolvemos un dashboard vacío (la página Grupos ya no depende de esta data
    // para la gestión de becas).
    const esDemo = adminPreviewMode();
    if (esDemo) { setData({ ok: true, grupos: [] }); setLoading(false); return () => { cancel = true; }; }
    postCampus('getAdminDashboard')
      .then(d => {
        if (cancel) return;
        if (d.ok) setData(d);
        else      setError(adminViewsSafeUserError(d, 'No se pudo cargar el dashboard.', 'getAdminDashboard'));
      })
      .catch(e => { if (!cancel) setError(adminViewsSafeUserError(e, 'No se pudo cargar el dashboard.', 'getAdminDashboard')); })
      .finally(()=> { if (!cancel) setLoading(false); });
    return () => { cancel = true; };
  }, [tick]);

  return { data, loading, error, refetch: () => setTick(t => t + 1) };
}


// ─────────────────────────────────────────────────────────────────
// F98.4-Z6-R · Perfil administrativo real y separado del Dashboard
// ─────────────────────────────────────────────────────────────────
function adminPerfilFechaF98(value, withTime = false) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleString('es-CR', withTime
    ? { dateStyle:'medium', timeStyle:'short', timeZone:'America/Costa_Rica' }
    : { dateStyle:'medium', timeZone:'America/Costa_Rica' });
}

function adminPerfilRolLabelF98(rol) {
  const r = String(rol || '').trim().toLowerCase();
  if (r === 'superadmin') return 'Super Admin';
  if (r === 'admin') return 'Administrador';
  return rol || 'Administración';
}

function useAdminPerfilF98() {
  const local = (() => {
    try { return typeof window.getSesion === 'function' ? (window.getSesion() || {}) : {}; }
    catch (_) { return {}; }
  })();
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const [tick, setTick] = React.useState(0);

  React.useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    postCampus('getMiPerfilAdmin')
      .then(res => {
        if (cancelled) return;
        if (res && res.ok) setData(res);
        else setError(adminViewsSafeUserError(res, 'No se pudo cargar el perfil administrativo.', 'getMiPerfilAdmin'));
      })
      .catch(err => { if (!cancelled) setError(adminViewsSafeUserError(err, 'No se pudo cargar el perfil administrativo.', 'getMiPerfilAdmin')); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [tick]);

  return { data, local, loading, error, reload:() => setTick(v => v + 1) };
}

function AdminPerfilView() {
  const { data, local, loading, error, reload } = useAdminPerfilF98();
  const perfil = (data && data.perfil) || {};
  const sesion = (data && data.sesion) || local || {};
  const nombre = perfil.nombre || sesion.nombre || 'Usuario administrativo';
  const usuario = perfil.usuario || sesion.usuario || '—';
  const rol = perfil.rol || sesion.rol || 'admin';
  const rolLabel = adminPerfilRolLabelF98(rol);
  const initials = String(nombre).split(/\s+/).filter(Boolean).slice(0,2).map(x => x.charAt(0)).join('').toUpperCase() || 'AN';
  const esSuper = String(rol).toLowerCase() === 'superadmin';
  const fields = [
    ['Usuario', usuario],
    ['Cédula', perfil.cedula || sesion.cedula || '—'],
    ['Correo electrónico', perfil.correo || '—'],
    ['Teléfono', perfil.telefono || '—'],
    ['Fecha de creación', adminPerfilFechaF98(perfil.fecha_creacion)],
    ['Estado de cuenta', perfil.estado_cuenta || (perfil.activo === false ? 'INACTIVO' : 'ACTIVO')],
  ];

  return (
    <div className="admin-profile-page" data-screen-label="Super Admin · Mi Perfil">
      <PageHeader kicker="Mi cuenta" title={<>Mi <em>Perfil</em></>} sub="Identidad, sesión y nivel de acceso administrativo" />
      {loading && !data ? <LoadingState title="Cargando perfil…" subtitle="Validando la sesión y la cuenta institucional" /> : null}
      {!loading && error ? <ErrorState message={error} onRetry={reload} /> : null}
      {!loading && !error ? <>
        <section className="card" style={{padding:0,overflow:'hidden',marginBottom:18}}>
          <div style={{padding:'22px 24px',background:'linear-gradient(135deg,var(--an-navy),#123E78)',color:'#fff',display:'flex',gap:18,alignItems:'center',flexWrap:'wrap'}}>
            <div style={{width:82,height:82,borderRadius:'50%',background:'#fff',color:'var(--an-navy)',display:'grid',placeItems:'center',fontSize:28,fontWeight:900,border:'4px solid rgba(255,255,255,.28)',boxShadow:'0 12px 30px rgba(0,0,0,.18)'}}>{initials}</div>
            <div style={{minWidth:0,flex:'1 1 260px'}}>
              <div style={{fontSize:11,fontWeight:900,letterSpacing:'.15em',textTransform:'uppercase',opacity:.72}}>Cuenta institucional</div>
              <h2 style={{margin:'5px 0 4px',fontSize:28,lineHeight:1.05,color:'#fff'}}>{nombre}</h2>
              <div style={{fontSize:13,opacity:.82}}>{rolLabel} · Academia Norteamericana</div>
            </div>
            <div style={{display:'grid',justifyItems:'end',gap:7}}>
              <span style={{padding:'7px 11px',borderRadius:999,background:'rgba(255,255,255,.15)',border:'1px solid rgba(255,255,255,.24)',fontSize:10,fontWeight:900,letterSpacing:'.08em',textTransform:'uppercase'}}>{perfil.activo === false ? 'Cuenta inactiva' : 'Cuenta activa'}</span>
              <span style={{fontSize:10.5,opacity:.72}}>Sesión verificada</span>
            </div>
          </div>
        </section>

        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(330px,100%),1fr))',gap:18,alignItems:'start'}}>
          <section className="card" style={{padding:0,overflow:'hidden'}}>
            <div className="card-h" style={{padding:'17px 20px'}}>
              <div><div style={{fontSize:10,fontWeight:900,letterSpacing:'.13em',textTransform:'uppercase',color:'var(--an-red)'}}>Información de cuenta</div><div className="card-title">Datos del perfil</div></div>
            </div>
            <div style={{padding:'6px 20px 18px'}}>
              {fields.map(([label,value],idx) => <div key={label} style={{display:'grid',gridTemplateColumns:'160px minmax(0,1fr)',gap:16,padding:'13px 0',borderBottom:idx<fields.length-1?'1px solid var(--line)':'none',alignItems:'center'}}>
                <span style={{fontSize:11,color:'var(--ink-3)',fontWeight:750}}>{label}</span>
                <strong style={{fontSize:12.5,color:'var(--ink)',overflowWrap:'anywhere'}}>{value || '—'}</strong>
              </div>)}
            </div>
          </section>

          <div style={{display:'grid',gap:18}}>
            <section className="card" style={{padding:'18px 20px'}}>
              <div style={{fontSize:10,fontWeight:900,letterSpacing:'.13em',textTransform:'uppercase',color:'var(--an-red)',marginBottom:7}}>Nivel de acceso</div>
              <div style={{fontSize:22,fontWeight:900,color:'var(--an-navy)',lineHeight:1.1}}>{rolLabel}</div>
              <p style={{fontSize:11.5,color:'var(--ink-3)',lineHeight:1.5,margin:'9px 0 14px'}}>{esSuper ? 'Acceso institucional completo, incluido control de roles, configuración y auditoría.' : 'Acceso a las funciones administrativas autorizadas para esta cuenta.'}</p>
              <div style={{display:'grid',gap:8}}>
                {(esSuper ? ['Gestión académica completa','Finanzas y cobranza','Permisos y auditoría','Configuración institucional'] : ['Gestión académica','Operación administrativa','Consultas y reportes']).map(item => <div key={item} style={{display:'flex',gap:8,alignItems:'center',fontSize:11.5,color:'var(--ink-2)'}}><span style={{width:8,height:8,borderRadius:'50%',background:'var(--an-navy)',flex:'0 0 auto'}} />{item}</div>)}
              </div>
            </section>

            <section className="card" style={{padding:'18px 20px'}}>
              <div style={{fontSize:10,fontWeight:900,letterSpacing:'.13em',textTransform:'uppercase',color:'var(--an-red)',marginBottom:9}}>Sesión actual</div>
              <div style={{display:'grid',gap:10}}>
                <div><div style={{fontSize:10,color:'var(--ink-3)'}}>Válida hasta</div><strong style={{fontSize:12,color:'var(--ink)'}}>{adminPerfilFechaF98(sesion.expira, true)}</strong></div>
                <div><div style={{fontSize:10,color:'var(--ink-3)'}}>Protección</div><strong style={{fontSize:12,color:'var(--ink)'}}>Token privado activo</strong></div>
              </div>
              <div style={{marginTop:14,padding:'10px 12px',borderRadius:10,background:'#F6F8FB',fontSize:10.5,lineHeight:1.45,color:'var(--ink-3)'}}>Por seguridad, la contraseña nunca se muestra ni se devuelve al Campus.</div>
            </section>
          </div>
        </div>
      </> : null}
    </div>
  );
}

// (AdminLoadingState eliminado — usa <LoadingState/> + <ErrorState/> de primitives.jsx.)

// ─────────────────────────────────────────────────────────────────────────
// CONSTANTES DEL NEGOCIO
// ─────────────────────────────────────────────────────────────────────────

function fechaIsoSimple(d) {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

// Meeus/Jones/Butcher: calcula Domingo de Resurrección para cualquier año gregoriano.
// A partir de ahí Jueves Santo = -3 días y Viernes Santo = -2 días.
function domingoResurreccion(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function construirFeriadosCR(year) {
  // Art. 148 Código de Trabajo: feriados nacionales, de pago obligatorio o no.
  const fijos = [
    '01-01','04-11','05-01','07-25','08-02',
    '08-15','08-31','09-15','12-01','12-25',
  ].map(md => `${year}-${md}`);

  const pascua = domingoResurreccion(year);
  const juevesSanto = new Date(pascua);
  juevesSanto.setDate(juevesSanto.getDate() - 3);
  const viernesSanto = new Date(pascua);
  viernesSanto.setDate(viernesSanto.getDate() - 2);

  return [...fijos, fechaIsoSimple(juevesSanto), fechaIsoSimple(viernesSanto)];
}

// El wizard puede crear programas que cruzan años. No debe vencer al cambiar de año.
const FERIADOS_CR = new Set(
  Array.from({ length: 11 }, (_, i) => 2025 + i).flatMap(construirFeriadosCR)
);

const NIVEL_META = {
  b1: { nombre:'Básico I',      emoji:'🟡', color:'#E5A823', css:'var(--lvl-basic1)', toneChip:'gold' },
  b2: { nombre:'Básico II',     emoji:'🔴', color:'#E8372A', css:'var(--lvl-basic2)', toneChip:'red'  },
  i1: { nombre:'Intermedio I',  emoji:'🔵', color:'#2B7FC1', css:'var(--lvl-inter1)', toneChip:'navy' },
  i2: { nombre:'Intermedio II', emoji:'🟢', color:'#4CAF50', css:'var(--lvl-inter2)', toneChip:'green'},
};

// Construye lista de docentes desde grupos reales de APOLLO (getAdminDashboard)
// grupos = data.grupos del dashboard — cada uno tiene: code, docente, schedule, nivelId
// Retorna: [{ id, nombre, grupos:[{code, schedule, nivelId, horarioCod}] }]
// horarioCod: extrae "LM69", "KJ69", "SA94", "LJ69" del código del grupo
function buildDocentesActivos(grupos) {
  const map = {};
  (grupos || []).forEach(g => {
    const nombre = (g.docente || '').trim();
    if (!nombre || nombre === 'POR DEFINIR') return;
    if (!map[nombre]) {
      map[nombre] = {
        id:     nombre,
        nombre: nombre,
        grupos: [],
      };
    }
    // Extraer segmento horario del código: B1-LM69-C3-0126 → "LM69"
    const partes = (g.code || '').split('-');
    const horarioCod = partes.length >= 2 ? partes[1] : '';
    map[nombre].grupos.push({
      code:       g.code,
      schedule:   g.schedule || '',
      nivelId:    g.nivelId  || '',
      horarioCod: horarioCod,       // ej: "LM69", "KJ69", "SA94", "LJ69"
    });
  });
  // Ordenar alfabético por nombre
  return Object.values(map).sort((a, b) => a.nombre.localeCompare(b.nombre));
}

// Detecta conflicto real de horario:
// Un docente NO puede tener dos grupos con el mismo horarioCod activo
// (mismo día y misma franja horaria = imposible estar en ambos)
function detectarConflictoDocente(docente, nuevoHorarioCod) {
  if (!docente || !nuevoHorarioCod) return false;
  return docente.grupos.some(g => g.horarioCod === nuevoHorarioCod);
}

// Mapa de días → código de 2 letras
const DIAS_CODIGO = {
  'Lun/Mié':            'LM',
  'Mar/Jue':            'KJ',
  'Sáb':                'SA',
  'Sáb (día completo)': 'SA',
  'Lun/Mar/Mié/Jue':    'LJ',
};

// Mapa hora inicio → código de 2 dígitos (hora inicio + hora fin abreviada)
// 06:00 → 06; el código legado 69 no identifica 6am de forma segura.
// 09:00 → 9 a 4   = "94"
const HORA_CODIGO = {
  '06:00': '06',
  '09:00': '94',
};

function diasGrupoEfectivos(form) {
  if (!form) return '';
  return form.dias === 'Otro'
    ? String(form.diasCustom || '').trim()
    : String(form.dias || '').trim();
}

function esDiaCompleto94(form) {
  const dias = diasGrupoEfectivos(form);
  if (form?.horaInicio !== '09:00') return false;
  if (DIAS_CODIGO[dias] === 'SA') return true;
  return form?.modalidad === 'super_intensivo' && (dias === 'Lun/Mié' || dias === 'Mar/Jue');
}

function horaCodigoGrupo(form) {
  if (esDiaCompleto94(form)) return '94';
  if (form?.horaInicio === '09:00') return '96';
  return HORA_CODIGO[form?.horaInicio] || String(form?.horaInicio || '').replace(':','').slice(0,2);
}

function horaFinGrupo(form) {
  if (esDiaCompleto94(form)) return '16:00';
  const [h, m] = String(form?.horaInicio || '00:00').split(':').map(Number);
  return `${String((h || 0) + 3).padStart(2,'0')}:${String(m || 0).padStart(2,'0')}`;
}

function bloquesPorDiaGrupo(form) {
  return esDiaCompleto94(form) ? 2 : 1;
}

function horarioDisplayGrupo(form) {
  const dias = diasGrupoEfectivos(form) || 'Días por definir';
  if (esDiaCompleto94(form)) return `${dias} · 09:00–12:00 y 13:00–16:00`;
  return `${dias} · ${form?.horaInicio || '—'}–${horaFinGrupo(form)}`;
}

// Periodo derivado de la fecha de inicio + modalidad.
// Intensivo (cuatrimestre): Ene→C1, May→C2, Sep→C3
// Súper Intensivo (bimestre): Ene→B1, Mar→B2, May→B3, Jul→B4, Sep→B5, Nov→B6
function periodoFromFecha(fechaIso, modalidad) {
  if (!fechaIso) return '';
  const fecha = parseDateLocal(fechaIso);
  if (!fecha) return '';
  const m = fecha.getMonth(); // 0-11, local CR; evita desfase UTC en días 1
  if (modalidad === 'super_intensivo') {
    const map = { 0:'B1', 2:'B2', 4:'B3', 6:'B4', 8:'B5', 10:'B6' };
    return map[m] || `B${Math.floor(m/2)+1}`;
  }
  const map = { 0:'C1', 4:'C2', 8:'C3' };
  return map[m] || `C${Math.floor(m/4)+1}`;
}

// Lee el consecutivo más alto en `grupos` y devuelve el siguiente como string de 2 dígitos.
// Soporta tanto el formato viejo (G0033-2026) como el nuevo (B1-LM69-C3-0126).
// `grupos` es la lista que viene de useAdminDashboard().data.grupos
function siguienteConsecutivo(grupos) {
  let max = 0;
  (grupos || []).forEach(g => {
    const c = g.code || '';
    // Nuevo formato: ...-NNYY al final
    let m = c.match(/-(\d{2})(\d{2})$/);
    if (m) { const n = parseInt(m[1], 10); if (n > max) max = n; return; }
    // Viejo formato: G0033-2026
    m = c.match(/G0*(\d+)-\d{4}/);
    if (m) { const n = parseInt(m[1], 10); if (n > max) max = n; }
  });
  return (max + 1).toString().padStart(2, '0');
}

// Genera el código de grupo: NIVEL-DIASHORA-PERIODO-CONSECYY
// Ej: B1-LM69-C3-0126
function horarioNuevoGrupoValido(form){
  const d=DIAS_CODIGO[diasGrupoEfectivos(form)],mode=form.modalidad;
  const days={LM:[1,3],KJ:[2,4],LJ:[1,2,3,4],SA:[6]}[d];
  if(!days||!['intensivo','super_intensivo'].includes(mode)||(mode==='intensivo'&&d==='LJ')||(mode==='super_intensivo'&&d==='SA'))return false;
  const min=v=>/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(v||'')?Number(v.slice(0,2))*60+Number(v.slice(3)):NaN;
  const hi=min(form.horaInicio),hf=min(horaFinGrupo(form)),full=esDiaCompleto94(form);
  const duration=(hf-hi-(full?60:0))*days.length;
  if(duration!==(mode==='intensivo'?360:720))return false;
  if(form.modelo!=='ina')return true;
  const club=form.icanDias||[],ci=min(form.icanHoraInicio),cf=min(form.icanHoraFin);
  if(!club.length||new Set(club).size!==club.length||club.some(x=>!Number.isInteger(x)||x<0||x>6)||!Number.isFinite(ci)||!Number.isFinite(cf)||cf<=ci)return false;
  if((cf-ci)*club.length!==(mode==='intensivo'?120:240))return false;
  return !(club.some(x=>days.includes(x))&&ci<hf&&cf>hi);
}

// PM2027-R19: the effective start is used for the code/preview, not the raw input.
function inicioValidoGrupo(fechaIso, diasSemana) {
  const fecha = parseDateLocal(fechaIso);
  if (!fecha || !diasSemana.length) return fecha;
  const cur = new Date(fecha);
  for (let i=0; i<=366; i++) {
    if (diasSemana.includes(cur.getDay()) && !FERIADOS_CR.has(isoLocal(cur))) return cur;
    cur.setDate(cur.getDate()+1);
  }
  return null;
}

function generarCodigoGrupo(form, grupos) {
  const nivel    = (form.niveles?.[0] || 'b1').toUpperCase();
  const diasCod  = DIAS_CODIGO[diasGrupoEfectivos(form)] || '';
  if(!diasCod)return {code:'',consec:'',periodo:'',año:''};
  const horaCod  = horaCodigoGrupo(form);
  const inicio = inicioValidoGrupo(form.fechaInicio, parseDias(diasGrupoEfectivos(form)));
  const periodo  = periodoFromFecha(isoLocal(inicio), form.modalidad) || 'C1';
  const consec   = siguienteConsecutivo(grupos);
  const año      = inicio
    ? String(inicio.getFullYear()).slice(-2)
    : String(new Date().getFullYear()).slice(-2);
  return { code: `${nivel}-${diasCod}${horaCod}-${periodo}-${consec}${año}`, consec, periodo, año };
}

// Tipo de lección según número
function tipoLeccion(n) {
  if ([9,17,25,31].includes(n)) return 'oral';
  if ([18,32].includes(n)) return 'escrito';
  if ([4,8,13,16,21,24,28,30].includes(n)) return 'progress';
  return 'normal';
}

// Avanzar al siguiente día hábil (sin feriados, dentro de los días del grupo)
function nextClassDay(fecha, diasSemana) {
  const d = new Date(fecha);
  d.setDate(d.getDate() + 1);
  for (let i = 0; i < 60; i++) {
    const iso = d.toISOString().slice(0,10);
    if (diasSemana.includes(d.getDay()) && !FERIADOS_CR.has(iso)) return new Date(d);
    d.setDate(d.getDate() + 1);
  }
  return d;
}

// Generar cronograma de 32 lecciones
function generarCronograma(fechaInicio, diasSemana, bloquesPorDia = 1) {
  const lecciones = [];
  let cur = new Date(fechaInicio);
  const bloques = Math.max(1, Number(bloquesPorDia) || 1);
  // Encontrar primer día hábil válido desde fechaInicio
  while (!diasSemana.includes(cur.getDay()) || FERIADOS_CR.has(cur.toISOString().slice(0,10))) {
    cur.setDate(cur.getDate() + 1);
  }
  let n = 1;
  while (n <= 32) {
    for (let bloque = 1; bloque <= bloques && n <= 32; bloque++) {
      const partido = bloques > 1;
      lecciones.push({
        n,
        fecha: new Date(cur),
        tipo: tipoLeccion(n),
        bloque,
        hora_inicio: partido ? (bloque === 1 ? '09:00' : '13:00') : '',
        hora_fin: partido ? (bloque === 1 ? '12:00' : '16:00') : '',
      });
      n++;
    }
    if (n <= 32) cur = nextClassDay(cur, diasSemana);
  }
  return lecciones;
}

// Días de la semana según texto
function parseDias(str) {
  const m = { 'dom':0,'lun':1,'mar':2,'mié':3,'mie':3,'jue':4,'vie':5,'sáb':6,'sab':6 };
  const lower = str.toLowerCase();
  return Object.keys(m).filter(k => lower.includes(k)).map(k => m[k]);
}

// Parsea un string "YYYY-MM-DD" como medianoche LOCAL (no UTC).
// El input <input type="date"> devuelve siempre en formato ISO date, y
// new Date(str) lo interpreta como UTC → causa desfase de 1 día en CR (UTC-6).
function parseDateLocal(str) {
  if (!str) return null;
  if (str instanceof Date) return str;
  const [y, m, d] = String(str).split('-').map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);  // medianoche local, no UTC
}

const fmtCR = (d) => {
  if (!d) return '—';
  return d.toLocaleDateString('es-CR',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
};
const fmtMes = (d) => d ? d.toLocaleDateString('es-CR',{day:'numeric',month:'short'}) : '—';
const fmtMoney = (n) => '₡' + (n||0).toLocaleString('es-CR');

// Formato ISO local "YYYY-MM-DD" sin zona horaria — equivalente a parseDateLocal
// para evitar el desfase UTC de toISOString() en CR (UTC-6).
function isoLocal(d) {
  if (!d) return null;
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

// Inicio sugerido del período académico según modalidad.
// Intensivo: 2da semana de C1/C2/C3. Súper intensivo: 1ra semana de cada bimestre.
function sugerirInicioPeriodo(year, mesInicial, diasSemana, modalidad) {
  const superIntensivo = modalidad === 'super_intensivo';
  const diaDesde = superIntensivo ? 1 : 8;
  const diaHasta = superIntensivo ? 7 : 14;
  for (let dia = diaDesde; dia <= diaHasta; dia++) {
    const d = new Date(year, mesInicial, dia);
    if (diasSemana.includes(d.getDay()) && !FERIADOS_CR.has(isoLocal(d))) return d;
  }
  let d = new Date(year, mesInicial, diaDesde);
  while (!diasSemana.includes(d.getDay()) || FERIADOS_CR.has(isoLocal(d))) d.setDate(d.getDate()+1);
  return d;
}

function periodoBaseDesdeFecha(fecha, modalidad) {
  const mes = fecha.getMonth();
  if (modalidad === 'super_intensivo') {
    return { year:fecha.getFullYear(), mes:Math.floor(mes / 2) * 2 };
  }
  return {
    year:fecha.getFullYear(),
    mes:mes < 4 ? 0 : mes < 8 ? 4 : 8,
  };
}

// Avanza un período real: bimestre para Súper Intensivo, cuatrimestre para Intensivo.
function siguientePeriodoAcademico(year, mesInicial, modalidad) {
  const salto = modalidad === 'super_intensivo' ? 2 : 4;
  const next = mesInicial + salto;
  return next >= 12
    ? { year:year + 1, mes:next - 12 }
    : { year, mes:next };
}

// Fechas de inicio válidas (primero de cada período, no feriado)
function fechasValidas(modalidad) {
  const year = 2026;
  const candidatos = modalidad === 'super_intensivo'
    ? [ // Inicio de bimestre
        new Date(year,0,5), new Date(year,2,2), new Date(year,4,4),
        new Date(year,6,6), new Date(year,8,1), new Date(year,10,2),
      ]
    : [ // Inicio de cuatrimestre
        new Date(year,0,5), new Date(year,4,4), new Date(year,8,1),
      ];
  return candidatos.filter(d => !FERIADOS_CR.has(d.toISOString().slice(0,10)));
}

// Opciones de días según modalidad
const DIAS_OPTIONS = {
  // 12 h/semana: dos días completos (2 bloques por día) o cuatro días de 3 h.
  super_intensivo: ['Lun/Mié','Mar/Jue','Lun/Mar/Mié/Jue'],
  intensivo:       ['Lun/Mié','Mar/Jue','Sáb (día completo)'],
};

// Estado inicial del wizard
const initState = () => ({
  modelo:'ina', niveles:['b1'], modalidad:'intensivo',
  dias:'Lun/Mié', diasCustom:'', horaInicio:'18:00', fechaInicio:null,
  docente:'', entrega:'virtual', linkZoom:'', salon:'', capacidad:12,
  matricula:20000, matriculaObligatoria:true,
  cuota:89000,
  certificadosPorNivel:{
    b1:{ monto:15000, obligatorio:false },
    b2:{ monto:15000, obligatorio:false },
    i1:{ monto:15000, obligatorio:false },
    i2:{ monto:15000, obligatorio:false },
  },
  certificadoPrograma:35000,
  certificadoProgramaObligatorio:false,
  toeic:false, toeicMonto:136730,
  rubrosExtra:[],  // {id, nombre, monto, obligatorio, tipo_aplicacion: 'por_nivel'|'una_vez_inicio'|'una_vez_final'}
  beca:'none', becaCustomNombre:'', becaCustomPct:25,
  disponibleInscripcion:false,
  cronograma:[],
  fechasPorNivel:{},
  fechasNivelManual:{}, // distingue fechas editadas por el admin de las sugerencias automáticas
  // I CAN — solo aplica a grupos INA
  icanDias:[],             // números de día: [5]=Vie, [2,4]=Mar+Jue
  icanFechaPrimero:null,   // fecha del primer I CAN
  icanHoraInicio:'18:00',
  icanHoraFin:'20:00',
  icanDocente:'',          // guarda el id del docente (se convierte a nombre al enviar)
  confirmado:false,
});

// STEP4_BECAS_REALES_RESUMEN_V2_20260616
// Helpers de becas para el simulador del Paso 4.
// Toma las becas reales desde CONFIG_BECAS (vía window.getBecas) y las adapta
// al selector visual del wizard, sin cambiar la regla principal del sistema:
// la beca no se guarda al grupo, la elige cada estudiante al inscribirse.
function _becaCfgValue(id) { return `cfg:${String(id || '').trim()}`; }
function _pctNum(v) { return Math.max(0, Number(v) || 0); }
function _becaPctResumen(b) {
  return Math.max(_pctNum(b?.pct_matricula), _pctNum(b?.pct_cuota), _pctNum(b?.pct_certificado), _pctNum(b?.pct_titulo));
}
function _becaResumenLineas(b) {
  const parts = [];
  if (_pctNum(b?.pct_matricula)) parts.push(`Matrícula ${_pctNum(b.pct_matricula)}%`);
  if (_pctNum(b?.pct_cuota)) parts.push(`Cuotas ${_pctNum(b.pct_cuota)}%`);
  if (_pctNum(b?.pct_certificado)) parts.push(`Certificados ${_pctNum(b.pct_certificado)}%`);
  if (_pctNum(b?.pct_titulo)) parts.push(`Título ${_pctNum(b.pct_titulo)}%`);
  return parts.length ? parts.join(' · ') : 'Sin descuento configurado';
}
function _becaNormLite(b) {
  return {
    id: String(b?.id || ''),
    nombre: b?.nombre || 'Beca',
    descripcion: b?.descripcion || '',
    pct_matricula: _pctNum(b?.pct_matricula),
    pct_cuota: _pctNum(b?.pct_cuota),
    pct_certificado: _pctNum(b?.pct_certificado),
    pct_titulo: _pctNum(b?.pct_titulo),
    pct_resumen: _becaPctResumen(b),
    resumen: _becaResumenLineas(b),
  };
}
function _becaLegacyFromValue(value) {
  if (value === 'impacta') {
    return _becaNormLite({ id:'IMPACTA', nombre:'Beca Impacta', descripcion:'Descuento del 25% en matrícula y cuotas.', pct_matricula:25, pct_cuota:25 });
  }
  if (value === 'mujer') {
    return _becaNormLite({ id:'MUJER', nombre:'Beca Mujer', descripcion:'Descuento del 50% en matrícula y cuotas.', pct_matricula:50, pct_cuota:50 });
  }
  return null;
}
function getSelectedBecaMeta(form, becasConfig = []) {
  if (form?.beca === 'none' || !form?.beca) {
    return { kind:'none', value:'none', nombre:'Sin beca', descripcion:'Sin descuento aplicado.', pct_matricula:0, pct_cuota:0, pct_certificado:0, pct_titulo:0, pct_resumen:0, resumen:'Sin descuento aplicado.' };
  }
  if (form?.beca === 'custom') {
    const pct = _pctNum(form?.becaCustomPct);
    return {
      kind:'custom',
      value:'custom',
      nombre: form?.becaCustomNombre || 'Beca personalizada',
      descripcion:'Simulación manual para visualizar costos.',
      pct_matricula:pct, pct_cuota:pct, pct_certificado:0, pct_titulo:0,
      pct_resumen:pct,
      resumen:`Matrícula ${pct}% · Cuotas ${pct}%`,
    };
  }
  const hit = (becasConfig || []).find(b => _becaCfgValue(b.id) === form?.beca || String(b.id) === String(form?.beca));
  if (hit) return { kind:'config', value:_becaCfgValue(hit.id), ..._becaNormLite(hit) };
  const legacy = _becaLegacyFromValue(form?.beca);
  if (legacy) return { kind:'config', value:_becaCfgValue(legacy.id), ...legacy };
  return { kind:'none', value:'none', nombre:'Sin beca', descripcion:'Sin descuento aplicado.', pct_matricula:0, pct_cuota:0, pct_certificado:0, pct_titulo:0, pct_resumen:0, resumen:'Sin descuento aplicado.' };
}

// ─────────────────────────────────────────────────────────────────────────
// WIZARD PRINCIPAL
// ─────────────────────────────────────────────────────────────────────────
function WizardCrearGrupo({ onClose, onCrear, grupos }) {
  const [step, setStep] = React.useState(1);
  const [form, setForm] = React.useState(initState());
  const [errors, setErrors]     = React.useState({});
  const [guardando, setGuardando] = React.useState(false);
  const [avisoManual, setAvisoManual] = React.useState(false);
  const [becasConfig, setBecasConfig] = React.useState([]);
  const [becasLoading, setBecasLoading] = React.useState(false);
  const adminPreview = adminPreviewMode();
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const setModelo = (modelo) => setForm(f => ({
    ...f,
    modelo,
    capacidad: modelo === 'ina' ? Math.min(15,Number(f.capacidad)||12) : f.capacidad,
    certificadosPorNivel: modelo === 'ina'
      ? {
          b1:{ monto:15000, obligatorio:false },
          b2:{ monto:15000, obligatorio:false },
          i1:{ monto:15000, obligatorio:false },
          i2:{ monto:15000, obligatorio:false },
        }
      : {
          b1:{ monto:15000, obligatorio:false },
          b2:{ monto:15000, obligatorio:false },
          i1:{ monto:15000, obligatorio:false },
          i2:{ monto:25000, obligatorio:false },
        },
    certificadoPrograma: modelo === 'ina' ? 35000 : 45000,
  }));

  // Docentes reales construidos desde APOLLO — se recalcula cuando cambian los grupos
  const docentesActivos = React.useMemo(() => buildDocentesActivos(grupos), [grupos]);

  React.useEffect(() => {
    let cancel = false;
    const programa = form.modelo === 'ina' ? 'INA' : 'SIN_INA';
    if (!window.getBecas) { setBecasConfig([]); return () => { cancel = true; }; }
    setBecasLoading(true);
    Promise.resolve(window.getBecas({ solo_visibles: true, programa }))
      .then(r => {
        if (cancel) return;
        const becas = ((r && r.becas) || []).map(_becaNormLite);
        setBecasConfig(becas);
      })
      .catch(() => { if (!cancel) setBecasConfig([]); })
      .finally(() => { if (!cancel) setBecasLoading(false); });
    return () => { cancel = true; };
  }, [form.modelo]);

  const selectedBeca = React.useMemo(() => getSelectedBecaMeta(form, becasConfig), [form, becasConfig]);

  const nivel = NIVEL_META[form.niveles[0]] || NIVEL_META['b1'];
  const nCuotas = form.modalidad === 'super_intensivo' ? 2 : 4;

  // ─── Cálculos financieros ─────────────────────────────────────────
  const nNiveles = form.niveles.length;

  // Beca = simulador visual. NO se guarda al grupo. Cada estudiante elige la suya.
  const descuentoMatricula = (selectedBeca?.pct_matricula || 0) / 100;
  const descuentoCuota     = (selectedBeca?.pct_cuota || 0) / 100;
  const descuento = Math.max(descuentoMatricula, descuentoCuota);

  // Matrícula + cuotas (base por nivel)
  const matrPorNivel   = form.matriculaObligatoria ? form.matricula : 0;
  const cuotasPorNivel = form.cuota * nCuotas;
  const matFinal       = Math.round(matrPorNivel * (1 - descuentoMatricula));
  const cuotasFinal    = Math.round(cuotasPorNivel * (1 - descuentoCuota));
  const totalNivel     = matFinal + cuotasFinal;

  // Rubros por nivel (obligatorios vs opcionales)
  const rubrosObligPorNivel = form.rubrosExtra
    .filter(r => r.obligatorio && (r.tipo_aplicacion || 'por_nivel') === 'por_nivel')
    .reduce((s, r) => s + (r.monto || 0), 0);
  const rubrosOpcPorNivel = form.rubrosExtra
    .filter(r => !r.obligatorio && (r.tipo_aplicacion || 'por_nivel') === 'por_nivel')
    .reduce((s, r) => s + (r.monto || 0), 0);
  const subtotalOblPorNivel = matrPorNivel + cuotasPorNivel + rubrosObligPorNivel;

  // Certificados por nivel (cada uno tiene su monto y su flag obligatorio)
  const certObligPorNivel = (niv) => form.certificadosPorNivel[niv]?.obligatorio
    ? (form.certificadosPorNivel[niv].monto || 0) : 0;
  const certOpcPorNivel = (niv) => form.certificadosPorNivel[niv]?.obligatorio
    ? 0 : (form.certificadosPorNivel[niv]?.monto || 0);
  const subtotalCertObl = form.niveles.reduce((s, n) => s + certObligPorNivel(n), 0);
  const subtotalCertOpc = form.niveles.reduce((s, n) => s + certOpcPorNivel(n), 0);

  // Rubros "una vez en el programa" (inicio o final)
  const rubrosObligUnaVez = form.rubrosExtra
    .filter(r => r.obligatorio && (r.tipo_aplicacion || 'por_nivel') !== 'por_nivel')
    .reduce((s, r) => s + (r.monto || 0), 0);
  const rubrosOpcUnaVez = form.rubrosExtra
    .filter(r => !r.obligatorio && (r.tipo_aplicacion || 'por_nivel') !== 'por_nivel')
    .reduce((s, r) => s + (r.monto || 0), 0);
  const totalUnaVezOblig    = rubrosObligUnaVez;
  const totalUnaVezOpcional = rubrosOpcUnaVez + (form.toeic ? form.toeicMonto : 0);

  // PROGRAMA: piso (solo obligatorios) y techo (con todos los opcionales)
  const pisoPrograma  = subtotalOblPorNivel * nNiveles + subtotalCertObl + totalUnaVezOblig;
  const techoPrograma = (subtotalOblPorNivel + rubrosOpcPorNivel) * nNiveles
                      + subtotalCertObl + subtotalCertOpc
                      + totalUnaVezOblig + totalUnaVezOpcional;

  // Simulador con beca (beca solo afecta matrícula + cuotas)
  const baseConBeca   = (matrPorNivel + cuotasPorNivel) * (1 - descuento);
  const pisoConBeca   = (baseConBeca + rubrosObligPorNivel) * nNiveles
                      + subtotalCertObl + totalUnaVezOblig;
  const techoConBeca  = (baseConBeca + rubrosObligPorNivel + rubrosOpcPorNivel) * nNiveles
                      + subtotalCertObl + subtotalCertOpc
                      + totalUnaVezOblig + totalUnaVezOpcional;

  // Step6 sigue mostrando "totalPrograma" — exponemos el techo como referencia.
  const totalPrograma = techoPrograma;

  // Validación por paso
  const validate = () => {
    const e = {};
    if (step === 1) {
      if (!form.niveles || form.niveles.length === 0) e.nivel = 'Selecciona al menos un nivel';
      if (!form.modalidad) e.modalidad = 'Selecciona modalidad';
    }
    if (step === 2) {
      if (!horarioNuevoGrupoValido(form)) e.dias = 'Revisá días, duración de clases y Club iCAN: deben corresponder a la modalidad y no solaparse.';
      if (!form.fechaInicio) e.fechaInicio = 'Selecciona fecha de inicio';
    }
    if (step === 3) {
      if (!form.docente) e.docente = 'Selecciona un docente';
      if (!Number.isInteger(Number(form.capacidad)) || Number(form.capacidad)<5 || Number(form.capacidad)>(form.modelo==='ina'?15:20)) e.capacidad = 'Capacidad fuera del rango permitido.';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validate()) return;
    if (step === 4) {
      // Generate cronograma
      if (form.fechaInicio) {
        const dias = parseDias(diasGrupoEfectivos(form));
        const cr = generarCronograma(parseDateLocal(form.fechaInicio), dias.length ? dias : [1,3], bloquesPorDiaGrupo(form));
        set('cronograma', cr);
      }
    }
    if (step < 6) setStep(s => s + 1);
  };
  const prev = () => { if (step > 1) setStep(s => s - 1); };

  const confirmar = async () => {
    if (!form.confirmado || guardando) return;
    if (adminPreview) { alert('Modo demostración: esta vista es solo lectura. No se abrió ningún grupo.'); return; }
    const { code, consec, periodo, año } = generarCodigoGrupo(form, grupos);
    if(!code || !horarioNuevoGrupoValido(form) || !Number.isInteger(Number(form.capacidad)) || Number(form.capacidad)<5 || Number(form.capacidad)>(form.modelo==='ina'?15:20)){window.alert('Revisá días y capacidad antes de crear el grupo.');return;}
    const docenteObj = docentesActivos.find(d => d.id === form.docente);

    // I CAN — código de días con la convención del sistema (Mar=K, Mié=M).
    const ICAN_LETRA = { 0:'D', 1:'L', 2:'K', 3:'M', 4:'J', 5:'V', 6:'S' };
    const icanDiasCod = (form.icanDias || []).map(n => ICAN_LETRA[n]).join('');  // ej "V" o "KJ"
    const icanDocenteObj = docentesActivos.find(d => d.id === form.icanDocente);

    // Intentar guardar en Apps Script con timeout de 5 s
    setGuardando(true);
    try {
      const controller = new AbortController();
      const tid = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(`${SCRIPT_URL_AV}?fn=crearGrupo`, {
        method: 'POST',
        body: JSON.stringify({
          token:                   window.getSessionToken ? window.getSessionToken() : '',
          codigo_grupo:            code,
          docente:                 docenteObj?.nombre || 'POR DEFINIR',
          modalidad:               form.modalidad,
          dias:                    DIAS_CODIGO[diasGrupoEfectivos(form)],
          hora_ini:                form.horaInicio,
          hora_fin:                horaFinGrupo(form),
          fecha_inicio:            form.fechaInicio,
          periodo_inicio:          periodo,
          programa:                form.modelo === 'ina' ? 'INA' : 'SIN_INA',
          activo:                  true,
          capacidad:               Number(form.capacidad),
          nivel_inicio:            (form.niveles[0] || 'b1').toUpperCase(),
          tipo_periodo:            form.modalidad === 'super_intensivo' ? 'B' : 'C',
          año_inicio:              form.fechaInicio ? parseDateLocal(form.fechaInicio).getFullYear() : new Date().getFullYear(),
          dias_sem:                parseDias(diasGrupoEfectivos(form)).length,
          consecutivo:             `${consec}${año}`,   // ej. "0726" — string, preserva ceros y año
          // v4.15 — campos nuevos
          disponible_inscripcion:  form.disponibleInscripcion === true,
          precio_cuota:            form.cuota,
          precio_matricula:        form.matriculaObligatoria ? form.matricula : 0,
          precio_certificado:      form.certificadosPorNivel[form.niveles[0]]?.monto || 0,
          precio_titulo:           form.niveles.length === 4 ? form.certificadoPrograma : 0,
          // Becas NO se guardan al grupo (las elige cada estudiante al inscribirse).
          // El selector del wizard es un simulador visual.
          toeic:                   form.toeic === true,
          toeic_monto:             form.toeic ? form.toeicMonto : 0,
          // v4.23 — estructura completa de certificados por nivel
          certificados_por_nivel:  form.certificadosPorNivel,
          // v4.23 — rubros adicionales con tipo_aplicacion
          rubros_extra:            form.rubrosExtra.map(r => ({
            nombre:          r.nombre,
            monto:           r.monto,
            obligatorio:     r.obligatorio,
            tipo_aplicacion: r.tipo_aplicacion || 'por_nivel',
          })),
          // v4.23.14 — programa multinivel: 1 fila por nivel
          niveles: form.niveles.map((niv, idxNivel) => {
            const fecha = idxNivel === 0 ? form.fechaInicio : (form.fechasPorNivel[niv] || form.fechaInicio);
            const d = parseDateLocal(fecha);
            const periodo = periodoFromFecha(fecha, form.modalidad) || (form.modalidad === 'super_intensivo' ? 'B1' : 'C1');
            return {
              nivel:          niv.toUpperCase(),
              fecha_inicio:   fecha,
              periodo_inicio: periodo,
              año_inicio:     d ? d.getFullYear() : new Date().getFullYear(),
              tipo_periodo:   form.modalidad === 'super_intensivo' ? 'B' : 'C',
            };
          }),
          // I CAN — solo grupos INA. dias_ican usa la convención del sistema (Mar=K, Mié=M).
          // Para grupos Sin INA se conserva NO; no generar Club iCAN.
          dias_ican:      form.modelo === 'ina' ? icanDiasCod : 'NO',
          hora_ini_ican:  form.modelo === 'ina' ? form.icanHoraInicio : '',
          hora_fin_ican:  form.modelo === 'ina' ? form.icanHoraFin : '',
          docente_ican:   form.modelo === 'ina' ? (icanDocenteObj ? icanDocenteObj.nombre : 'POR DEFINIR') : '',
        }),
        signal: controller.signal,
      });
      clearTimeout(tid);
      const data = await res.json();
      if (!data.ok) {
        setAvisoManual(true);
        window.alert('El servidor rechazó la creación. Revisá horario, capacidad y datos del grupo.');return;
      } else if (data.fecha_ajustada) {
        window.alert('Aviso del calendario: ' + data.fecha_ajustada);
      }
    } catch(_) {
      setAvisoManual(true);
      window.alert('No se pudo confirmar la creación. Verificá si el grupo existe antes de reintentar.');return;
    } finally {
      setGuardando(false);
    }

    onCrear(code);
    onClose();
  };

  const STEPS_LABELS = ['Tipo y nivel','Horario','Docente','Precios','Cronograma','Confirmación'];

  return (
    <div style={{
      position:'fixed', inset:0, background:'rgba(10,8,20,0.7)', zIndex:300,
      display:'flex', alignItems:'center', justifyContent:'center', padding:20,
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        background:'var(--surface)', borderRadius:'var(--r-xl)',
        width:'100%', maxWidth:980, maxHeight:'90vh',
        display:'flex', flexDirection:'column',
        boxShadow:'0 24px 80px rgba(0,0,0,0.4)',
        overflow:'hidden',
      }}>
        {/* Header */}
        <div style={{
          padding:'18px 28px', borderBottom:'1px solid var(--line)',
          display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0,
          background: `linear-gradient(135deg, color-mix(in srgb, ${nivel.color} 8%, white) 0%, var(--surface) 100%)`,
        }}>
          <div style={{ display:'flex', alignItems:'center', gap:14 }}>
            <div style={{
              width:44, height:44, borderRadius:'var(--r-md)',
              background: nivel.color, color:'white',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:20, fontWeight:700,
            }}>{nivel.emoji}</div>
            <div>
              <div style={{ fontSize:10, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--ink-3)' }}>
                Nuevo grupo · Paso {step} de 6
              </div>
              <div style={{ fontFamily:'var(--f-serif)', fontSize:22, fontWeight:500, color:'var(--an-navy-ink)', letterSpacing:'-0.02em' }}>
                {STEPS_LABELS[step-1]}
              </div>
            </div>
          </div>
          {/* Step progress dots */}
          <div style={{ display:'flex', gap:6, alignItems:'center' }}>
            {STEPS_LABELS.map((_,i) => (
              <div key={i} style={{
                width: i+1===step ? 28 : 10, height:10,
                borderRadius:5,
                background: i+1 < step ? 'var(--ok)' : i+1===step ? nivel.color : 'var(--line-2)',
                transition:'all .3s',
              }} />
            ))}
          </div>
          <button onClick={onClose} style={{ background:'none', border:'none', fontSize:24, color:'var(--ink-3)', cursor:'pointer', padding:4, lineHeight:1 }}>×</button>
        </div>

        {/* Body — sidebar steps + content */}
        <div style={{ display:'grid', gridTemplateColumns: step===4 ? '200px 1fr 260px' : '200px 1fr', flex:1, overflow:'hidden' }}>
          {/* Left sidebar: step list */}
          <div style={{ borderRight:'1px solid var(--line)', padding:'20px 12px', background:'var(--surface-2)', overflowY:'auto' }}>
            {STEPS_LABELS.map((l, i) => (
              <div key={i} onClick={() => i+1 < step && setStep(i+1)} style={{
                display:'flex', alignItems:'center', gap:10,
                padding:'10px 12px', borderRadius:'var(--r-md)', marginBottom:4,
                background: i+1===step ? `color-mix(in srgb, ${nivel.color} 10%, white)` : 'transparent',
                border: i+1===step ? `1px solid ${nivel.color}` : '1px solid transparent',
                cursor: i+1 < step ? 'pointer' : 'default',
              }}>
                <div style={{
                  width:24, height:24, borderRadius:'50%', flexShrink:0,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:11, fontWeight:700,
                  background: i+1 < step ? 'var(--ok)' : i+1===step ? nivel.color : 'var(--line-2)',
                  color: i+1 <= step ? 'white' : 'var(--ink-3)',
                }}>
                  {i+1 < step ? '✓' : i+1}
                </div>
                <div style={{ fontSize:12, fontWeight: i+1===step ? 700 : 500, color: i+1===step ? 'var(--ink)' : 'var(--ink-2)' }}>
                  {l}
                </div>
              </div>
            ))}

            {/* Mini summary sidebar */}
            {step >= 2 && (
              <div style={{ marginTop:18, padding:12, background:'var(--surface)', borderRadius:'var(--r-md)', border:'1px solid var(--line)' }}>
                <div style={{ fontSize:9, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--ink-3)', marginBottom:8 }}>Resumen</div>
                {[
                  [nivel.nombre, nivel.emoji],
                  [form.modalidad==='super_intensivo'?'Súper Intensivo':'Intensivo', '⚡'],
                  [form.modelo==='ina'?'Con INA':'Sin INA', '📋'],
                  form.fechaInicio && [fmtMes(parseDateLocal(form.fechaInicio)), '📅'],
                  form.docente && [docentesActivos.find(d=>d.id===form.docente)?.nombre?.split(' ')[0], '👤'],
                ].filter(Boolean).map(([v,e],i) => (
                  <div key={i} style={{ fontSize:11, color:'var(--ink-2)', padding:'3px 0', display:'flex', gap:6 }}>
                    <span>{e}</span><span>{v}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Main content */}
          <div style={{ overflowY:'auto', padding:'28px 32px' }}>
            {step===1 && <Step1 form={form} set={set} setModelo={setModelo} errors={errors} nivel={nivel} />}
            {step===2 && <Step2 form={form} set={set} errors={errors} nivel={nivel} nCuotas={nCuotas} docentesActivos={docentesActivos} />}
            {step===3 && <Step3 form={form} set={set} errors={errors} nivel={nivel} docentesActivos={docentesActivos} nuevoHorarioCod={(() => { const p=(DIAS_CODIGO[diasGrupoEfectivos(form)]||'')+horaCodigoGrupo(form); return p; })()} />}
            {step===4 && <Step4 form={form} set={set} errors={errors} nivel={nivel} nCuotas={nCuotas}
              matFinal={matFinal} cuotasFinal={cuotasFinal} descuento={descuento}
              becasConfig={becasConfig} becasLoading={becasLoading} selectedBeca={selectedBeca} />}
            {step===5 && <Step5 form={form} set={set} nivel={nivel} />}
            {step===6 && <Step6 form={form} nivel={nivel} nCuotas={nCuotas}
              matFinal={matFinal} cuotasFinal={cuotasFinal} totalNivel={totalNivel} totalPrograma={totalPrograma}
              descuento={descuento} grupos={grupos} docentesActivos={docentesActivos}
              selectedBeca={selectedBeca} onConfirm={() => set('confirmado', !form.confirmado)} />}
          </div>

          {/* Paso 4: sidebar financiero en vivo */}
          {step===4 && (
            <FinanceSidebar form={form} nivel={nivel} nCuotas={nCuotas}
              matFinal={matFinal} cuotasFinal={cuotasFinal}
              totalNivel={totalNivel} totalPrograma={totalPrograma}
              descuento={descuento} selectedBeca={selectedBeca} />
          )}
        </div>

        {/* Footer nav */}
        <div style={{
          padding:'16px 28px', borderTop:'1px solid var(--line)',
          display:'flex', justifyContent:'space-between', alignItems:'center',
          background:'var(--surface-2)', flexShrink:0,
        }}>
          <button onClick={prev} disabled={step===1} className="btn btn-ghost">← Anterior</button>
          <div style={{ fontSize:11, color:'var(--ink-3)' }}>
            Paso {step} de 6 — {form.nivel && nivel.nombre}
          </div>
          {step < 6
            ? <button onClick={next} className="btn btn-primary" style={{ background: nivel.color, borderColor: nivel.color, minWidth:140 }}>
                Siguiente →
              </button>
            : <button onClick={confirmar} disabled={!form.confirmado || guardando || adminPreview}
                title={adminPreview ? 'Modo demostración: solo lectura' : ''}
                className="btn btn-primary"
                style={{ background:'var(--an-granate)', borderColor:'var(--an-granate)', minWidth:180, opacity: form.confirmado&&!guardando&&!adminPreview?1:0.4 }}>
                {guardando ? 'Creando grupo…' : 'ABRIR GRUPO'}
              </button>
          }
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// PASO 1 — Tipo y nivel
// ─────────────────────────────────────────────────────────────────────────
function Step1({ form, set, setModelo, errors, nivel }) {
  const Opt = ({ value, current, onChange, children, accent }) => (
    <label style={{
      display:'flex', alignItems:'flex-start', gap:14, padding:'14px 16px',
      border:`2px solid ${current===value ? (accent||'var(--an-granate)') : 'var(--line)'}`,
      borderRadius:'var(--r-md)', cursor:'pointer', marginBottom:10,
      background: current===value ? `color-mix(in srgb, ${accent||'var(--an-granate)'} 6%, white)` : 'var(--surface)',
      transition:'all .15s',
    }}>
      <input type="radio" name={value} checked={current===value} onChange={onChange} style={{ marginTop:2 }} />
      {children}
    </label>
  );

  return (
    <div>
      <SectionTitle>Modelo del grupo</SectionTitle>
      <Opt value="ina" current={form.modelo} onChange={() => setModelo('ina')} accent="var(--an-navy)">
        <div>
          <div style={{ fontWeight:700, fontSize:15 }}>Con INA <span style={{ fontWeight:400, fontSize:12, color:'var(--ink-3)' }}>· Acreditado por INA</span></div>
          <div style={{ fontSize:12, color:'var(--ink-2)', marginTop:3 }}>128h totales (96h curso + 32h Club I CAN) · Certificado oficial INA · Compatible con CONAPE</div>
        </div>
      </Opt>
      <Opt value="sin_ina" current={form.modelo} onChange={() => setModelo('sin_ina')} accent="var(--ink-3)">
        <div>
          <div style={{ fontWeight:700, fontSize:15 }}>Sin INA <span style={{ fontWeight:400, fontSize:12, color:'var(--ink-3)' }}>· Programa propio de la academia</span></div>
          <div style={{ fontSize:12, color:'var(--ink-2)', marginTop:3 }}>96h · Certificado propio · Sin Club I CAN obligatorio</div>
        </div>
      </Opt>

      <SectionTitle error={errors.nivel}>Nivel(es) del grupo</SectionTitle>
      <div style={{ fontSize:11, color:'var(--ink-3)', marginBottom:10 }}>
        Seleccioná uno o varios niveles. El color del wizard refleja el primer nivel seleccionado.
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:10, marginBottom:8 }}>
        {Object.entries(NIVEL_META).map(([k, m]) => {
          const sel = form.niveles.includes(k);
          return (
            <button key={k} onClick={() => {
              const orden = ['b1','b2','i1','i2'];
              if (sel) {
                if (form.niveles.length === 1) return;
                set('niveles', form.niveles.filter(n => n !== k));
              } else {
                const nuevo = [...form.niveles, k].sort((a,b) => orden.indexOf(a)-orden.indexOf(b));
                set('niveles', nuevo);
              }
            }} style={{
              padding:'16px 10px', borderRadius:'var(--r-md)', cursor:'pointer',
              border:`2px solid ${sel ? m.color : 'var(--line)'}`,
              background: sel ? `color-mix(in srgb, ${m.color} 12%, white)` : 'var(--surface)',
              display:'flex', flexDirection:'column', alignItems:'center', gap:8,
              transition:'all .15s', position:'relative',
            }}>
              {sel && (
                <div style={{
                  position:'absolute', top:6, right:6, width:16, height:16,
                  borderRadius:'50%', background:m.color, color:'white',
                  fontSize:10, fontWeight:700,
                  display:'flex', alignItems:'center', justifyContent:'center',
                }}>\u2713</div>
              )}
              <span style={{ fontSize:28 }}>{m.emoji}</span>
              <span style={{ fontWeight:700, fontSize:12, color: sel ? m.color : 'var(--ink-2)', textAlign:'center' }}>{m.nombre}</span>
            </button>
          );
        })}
      </div>
      {form.niveles.length === 4 && (
        <div style={{ padding:'10px 14px', background:'color-mix(in srgb, var(--ok) 8%, white)', border:'1px solid var(--ok)', borderRadius:'var(--r-md)', fontSize:12, color:'var(--ok)', fontWeight:600, marginBottom:16 }}>
          \u2713 Programa completo \u2014 el estudiante podr\u00e1 optar al T\u00edtulo del Programa al finalizar los 4 niveles sin convalidar
        </div>
      )}
      {form.niveles.length > 1 && form.niveles.length < 4 && (
        <div style={{ padding:'10px 14px', background:'color-mix(in srgb, var(--warn) 8%, white)', border:'1px solid var(--warn)', borderRadius:'var(--r-md)', fontSize:12, color:'#7A5000', marginBottom:16 }}>
          \u26a0\ufe0f Con {form.niveles.length} niveles el estudiante no podr\u00e1 acreditar el T\u00edtulo del Programa completo.
        </div>
      )}
      {errors.nivel && <ErrMsg>{errors.nivel}</ErrMsg>}

      <SectionTitle error={errors.modalidad}>Modalidad</SectionTitle>
      <Opt value="intensivo" current={form.modalidad} onChange={() => set('modalidad','intensivo')} accent="var(--an-granate)">
        <div>
          <div style={{ fontWeight:700, fontSize:15 }}>Intensivo <span style={{ fontSize:12, color:'var(--ink-3)', fontWeight:400 }}>— Inglés Rápido</span></div>
          <div style={{ fontSize:12, color:'var(--ink-2)', marginTop:3 }}>2 días/semana · ~4 meses por nivel · 4 cuotas mensuales</div>
        </div>
      </Opt>
      <Opt value="super_intensivo" current={form.modalidad} onChange={() => set('modalidad','super_intensivo')} accent="var(--an-granate)">
        <div>
          <div style={{ fontWeight:700, fontSize:15 }}>Súper Intensivo <span style={{ fontSize:12, color:'var(--ink-3)', fontWeight:400 }}>— Inglés en 8 meses</span></div>
          <div style={{ fontSize:12, color:'var(--ink-2)', marginTop:3 }}>4 días/semana · ~2 meses por nivel · 2 cuotas mensuales</div>
        </div>
      </Opt>
      {errors.modalidad && <ErrMsg>{errors.modalidad}</ErrMsg>}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// PASO 2 — Horario y fecha
// ─────────────────────────────────────────────────────────────────────────
function Step2({ form, set, errors, nivel, nCuotas, docentesActivos = [] }) {
  const diasOpts = DIAS_OPTIONS[form.modalidad] || [];
  const fechasOpts = fechasValidas(form.modalidad);
  const diasEfectivos = diasGrupoEfectivos(form);
  const bloquesDia = bloquesPorDiaGrupo(form);
  const bloquesSemana = Math.max(1, parseDias(diasEfectivos).length) * bloquesDia;
  const etiquetasDiaCompleto = diasEfectivos === 'Lun/Mié'
    ? ['Lunes','Miércoles']
    : diasEfectivos === 'Mar/Jue'
      ? ['Martes','Jueves']
      : ['Sábado'];

  const setFechaInicioPrograma = (value) => {
    // Cambiar la fecha raíz invalida toda sugerencia automática anterior.
    // Las fechas manuales de niveles posteriores también se reinician para evitar
    // que queden ancladas a un calendario viejo.
    set('fechaInicio', value);
    set('fechasNivelManual', {});
  };

  // Calcular fecha fin estimada
  const finEstimado = React.useMemo(() => {
    if (!form.fechaInicio) return null;
    const dias = parseDias(diasGrupoEfectivos(form));
    if (!dias.length) return null;
    const cr = generarCronograma(parseDateLocal(form.fechaInicio), dias, bloquesPorDiaGrupo(form));
    return cr[cr.length - 1]?.fecha;
  }, [form.fechaInicio, form.dias, form.diasCustom, form.modalidad, form.horaInicio]);

  // Fecha real de la primera lección (primer día válido desde fechaInicio).
  // Si el usuario tipea una fecha que no es día de clase, el cronograma
  // arranca el siguiente día válido — esto refleja eso en la Vista previa.
  const inicioReal = React.useMemo(() => {
    if (!form.fechaInicio) return null;
    const fecha = parseDateLocal(form.fechaInicio);
    const dias = parseDias(diasGrupoEfectivos(form));
    if (!dias.length) return fecha;
    const cur = new Date(fecha);
    for (let i = 0; i < 60; i++) {
      const iso = cur.toISOString().slice(0,10);
      if (dias.includes(cur.getDay()) && !FERIADOS_CR.has(iso)) return cur;
      cur.setDate(cur.getDate() + 1);
    }
    return fecha;
  }, [form.fechaInicio, form.dias, form.diasCustom, form.modalidad, form.horaInicio]);

  // Fechas sugeridas para TODOS los niveles, siguiendo la modalidad real.
  // Intensivo avanza por cuatrimestres; Súper Intensivo avanza por bimestres.
  const fechasSugeridas = React.useMemo(() => {
    const out = {};
    const fechaN1 = parseDateLocal(form.fechaInicio);
    if (!fechaN1 || !form.niveles.length) return out;
    const dias = parseDias(diasGrupoEfectivos(form));
    const diasUsar = dias.length ? dias : [1,3];
    const bloques = bloquesPorDiaGrupo(form);

    let inicioPrevio = inicioReal || fechaN1;
    out[form.niveles[0]] = isoLocal(inicioPrevio);

    let periodo = periodoBaseDesdeFecha(inicioPrevio, form.modalidad);
    for (let i = 1; i < form.niveles.length; i++) {
      try {
        const crPrevio = generarCronograma(inicioPrevio, diasUsar, bloques);
        const finPrevio = crPrevio[crPrevio.length - 1]?.fecha || inicioPrevio;

        periodo = siguientePeriodoAcademico(periodo.year, periodo.mes, form.modalidad);
        let candidato = sugerirInicioPeriodo(periodo.year, periodo.mes, diasUsar, form.modalidad);

        // Si un inicio tardío o feriados hacen que el período siguiente choque
        // con el nivel anterior, avanzamos al próximo período académico.
        let guard = 0;
        while (candidato <= finPrevio && guard < 12) {
          periodo = siguientePeriodoAcademico(periodo.year, periodo.mes, form.modalidad);
          candidato = sugerirInicioPeriodo(periodo.year, periodo.mes, diasUsar, form.modalidad);
          guard++;
        }

        out[form.niveles[i]] = isoLocal(candidato);
        inicioPrevio = candidato;
      } catch(_) {}
    }
    return out;
  }, [
    form.fechaInicio, form.dias, form.diasCustom, form.niveles,
    form.modalidad, form.horaInicio, inicioReal,
  ]);

  // Sincroniza sugerencias automáticas y conserva únicamente ediciones manuales válidas.
  // Nunca permite que un nivel posterior quede antes de terminar el anterior.
  React.useEffect(() => {
    if (!form.niveles.length || !form.fechaInicio) return;
    const dias = parseDias(diasGrupoEfectivos(form));
    const diasUsar = dias.length ? dias : [1,3];
    const bloques = bloquesPorDiaGrupo(form);
    const next = { ...form.fechasPorNivel };
    const manual = { ...(form.fechasNivelManual || {}) };
    let dirtyFechas = false;
    let dirtyManual = false;

    const n1 = form.niveles[0];
    if (fechasSugeridas[n1] && next[n1] !== fechasSugeridas[n1]) {
      next[n1] = fechasSugeridas[n1];
      dirtyFechas = true;
    }
    if (manual[n1]) { delete manual[n1]; dirtyManual = true; }

    let inicioPrevio = parseDateLocal(next[n1] || fechasSugeridas[n1]);
    for (let i = 1; i < form.niveles.length; i++) {
      const niv = form.niveles[i];
      const sugerida = fechasSugeridas[niv];
      if (!sugerida) continue;

      let candidata = manual[niv] && next[niv] ? next[niv] : sugerida;
      let fechaCandidata = parseDateLocal(candidata);

      let finPrevio = inicioPrevio;
      if (inicioPrevio) {
        try {
          const crPrevio = generarCronograma(inicioPrevio, diasUsar, bloques);
          finPrevio = crPrevio[crPrevio.length - 1]?.fecha || inicioPrevio;
        } catch(_) {}
      }

      // Una edición manual vieja/inválida se descarta y vuelve a la sugerencia correcta.
      if (!fechaCandidata) {
        candidata = sugerida;
        fechaCandidata = parseDateLocal(candidata);
        if (manual[niv]) { delete manual[niv]; dirtyManual = true; }
      }

      if (next[niv] !== candidata) {
        next[niv] = candidata;
        dirtyFechas = true;
      }
      inicioPrevio = fechaCandidata;
    }

    Object.keys(next).forEach(k => {
      if (!form.niveles.includes(k)) { delete next[k]; dirtyFechas = true; }
    });
    Object.keys(manual).forEach(k => {
      if (!form.niveles.includes(k)) { delete manual[k]; dirtyManual = true; }
    });

    if (dirtyFechas) set('fechasPorNivel', next);
    if (dirtyManual) set('fechasNivelManual', manual);
  }, [
    form.fechaInicio, form.dias, form.diasCustom, form.niveles,
    form.modalidad, form.horaInicio, form.fechasPorNivel, form.fechasNivelManual,
    fechasSugeridas,
  ]);

  // Los tres presets súper-intensivos son horarios institucionales fijos.
  // LM/KJ = 2 días completos (09-12 + 13-16); LJ = 4 días de 18-21.
  React.useEffect(() => {
    if (form.modalidad !== 'super_intensivo') {if(DIAS_CODIGO[diasGrupoEfectivos(form)]==='SA'&&form.horaInicio!=='09:00')set('horaInicio','09:00');return;}
    const horaPreset = (form.dias === 'Lun/Mié' || form.dias === 'Mar/Jue') ? '09:00' : '18:00';
    if (form.horaInicio !== horaPreset) set('horaInicio', horaPreset);
  }, [form.modalidad, form.dias]);

  // I CAN: el preset LM solicitado sugiere martes + viernes, 2 h cada sesión.
  // Sigue siendo editable; los demás presets no reciben días automáticos para evitar choques.
  React.useEffect(() => {
    if (form.modelo !== 'ina') return;
    if (form.icanDias && form.icanDias.length > 0) return;
    if (form.modalidad === 'super_intensivo') {
      if (form.dias === 'Lun/Mié') set('icanDias', [2,5]);
      return;
    }
    set('icanDias', [5]);
  }, [form.modelo, form.modalidad, form.dias]);

  return (
    <div>
      <SectionTitle error={errors.dias}>Días de clase</SectionTitle>
      <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:20 }}>
        {diasOpts.map(d => (
          <button key={d} onClick={() => {
            set('dias', d);
            if (form.modalidad === 'super_intensivo') {
              set('horaInicio', (d === 'Lun/Mié' || d === 'Mar/Jue') ? '09:00' : '18:00');
            }
          }} style={{
            padding:'8px 16px', borderRadius:'var(--r-md)',
            border:`2px solid ${form.dias===d ? nivel.color : 'var(--line)'}`,
            background: form.dias===d ? `color-mix(in srgb, ${nivel.color} 10%, white)` : 'var(--surface)',
            fontWeight: form.dias===d ? 700 : 500, fontSize:13, cursor:'pointer',
            color: form.dias===d ? nivel.color : 'var(--ink-2)',
          }}>{form.modalidad === 'super_intensivo'
            ? (d === 'Lun/Mié'
                ? 'Lun/Mié · 9–12 + 1–4'
                : d === 'Mar/Jue'
                  ? 'Mar/Jue · 9–12 + 1–4'
                  : 'Lun/Mar/Mié/Jue · 6–9pm')
            : d}</button>
        ))}
      </div>
      {form.dias==='Otro' && (
        <input placeholder="Ej: Lun/Mié/Vie" value={form.diasCustom || ''} onChange={e => set('diasCustom', e.target.value)}
          style={{ width:'100%', padding:'10px 12px', border:'1px solid var(--line)', borderRadius:'var(--r-md)', marginBottom:16, fontFamily:'inherit' }} />
      )}
      {errors.dias && <ErrMsg>{errors.dias}</ErrMsg>}

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:24 }}>
        <div>
          <SectionTitle>Hora de inicio</SectionTitle>
          {(form.modalidad === 'super_intensivo'||DIAS_CODIGO[diasGrupoEfectivos(form)]==='SA')
            ? <div style={{ width:'100%', padding:'10px 12px', border:'1px solid var(--line)', borderRadius:'var(--r-md)', background:'var(--surface-2)', fontFamily:'var(--f-mono)', fontSize:14, color:'var(--ink-2)' }}>
                {form.horaInicio}
                <span style={{ fontSize:10, color:'var(--ink-3)', marginLeft:6 }}>horario fijo del preset</span>
              </div>
            : <select value={form.horaInicio} onChange={e => set('horaInicio', e.target.value)}
                style={{ width:'100%', padding:'10px 12px', border:'1px solid var(--line)', borderRadius:'var(--r-md)', fontFamily:'inherit' }}>
                {['06:00','07:00','08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00']
                  .map(h => <option key={h}>{h}</option>)}
              </select>}
        </div>
        <div>
          <SectionTitle>Hora de fin (calculada)</SectionTitle>
          <div style={{ padding:'10px 12px', border:'1px solid var(--line)', borderRadius:'var(--r-md)', background:'var(--surface-2)', fontFamily:'var(--f-mono)', fontSize:14, color:'var(--ink-2)' }}>
            {horaFinGrupo(form)}
            <span style={{ fontSize:10, color:'var(--ink-3)', marginLeft:6 }}>{esDiaCompleto94(form) ? '2 bloques de 3h' : '3h por lección'}</span>
          </div>
        </div>
      </div>

      {esDiaCompleto94(form) && (
        <div style={{ margin:'-8px 0 24px', padding:'13px 14px', border:'1px solid var(--line)', borderRadius:'var(--r-md)', background:'var(--surface-2)' }}>
          <div style={{ fontSize:11, fontWeight:800, color:'var(--an-navy)', marginBottom:8 }}>{bloquesSemana} BLOQUES SEMANALES · {bloquesSemana*3} HORAS</div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(2,minmax(0,1fr))', gap:8 }}>
            {etiquetasDiaCompleto.map(dia => <div key={dia} style={{ padding:'9px 10px', borderRadius:'var(--r-sm)', background:'white', border:'1px solid var(--line)' }}>
              <strong style={{ display:'block', fontSize:12, marginBottom:3 }}>{dia}</strong>
              <span style={{ fontSize:11, color:'var(--ink-2)' }}>09:00–12:00 · 13:00–16:00</span>
            </div>)}
          </div>
          <div style={{ fontSize:10.5, color:'var(--ink-3)', marginTop:8 }}>12:00–13:00 queda como receso; no se cuenta como hora lectiva.</div>
        </div>
      )}

      <SectionTitle error={errors.fechaInicio}>Fecha de inicio</SectionTitle>
      <div style={{ fontSize:11, color:'var(--ink-3)', marginBottom:10 }}>
        Solo se muestran fechas válidas según el calendario académico y feriados de Costa Rica.
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:10, marginBottom:16 }}>
        {fechasOpts.map((f, i) => {
          const iso = f.toISOString().slice(0,10);
          const sel = form.fechaInicio === iso;
          return (
            <button key={i} onClick={() => setFechaInicioPrograma(iso)} style={{
              padding:'12px 10px', borderRadius:'var(--r-md)',
              border:`2px solid ${sel ? nivel.color : 'var(--line)'}`,
              background: sel ? `color-mix(in srgb, ${nivel.color} 10%, white)` : 'var(--surface)',
              cursor:'pointer', textAlign:'left',
            }}>
              <div style={{ fontFamily:'var(--f-serif)', fontSize:22, fontWeight:500, color: sel ? nivel.color : 'var(--ink)', lineHeight:1 }}>
                {f.getDate()}
              </div>
              <div style={{ fontSize:11, color: sel ? nivel.color : 'var(--ink-2)', fontWeight:600, marginTop:2, textTransform:'capitalize' }}>
                {f.toLocaleDateString('es-CR',{month:'long', year:'numeric'})}
              </div>
            </button>
          );
        })}
      </div>
      {errors.fechaInicio && <ErrMsg>{errors.fechaInicio}</ErrMsg>}

      <div style={{ marginTop:12, marginBottom:16 }}>
        <div style={{ fontSize:11, fontWeight:700, color:'var(--ink-2)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:6 }}>
          O eleg\u00ed cualquier fecha
        </div>
        <input type="date" value={form.fechaInicio||''}
          onChange={e => setFechaInicioPrograma(e.target.value)}
          style={{ padding:'10px 12px', border:`2px solid ${nivel.color}`, borderRadius:'var(--r-md)', fontFamily:'inherit', fontSize:14, color:'var(--ink)' }}
        />
        {form.fechaInicio && (() => {
          const dias = parseDias(diasGrupoEfectivos(form));
          if (!dias.length) return null;
          const cr = generarCronograma(parseDateLocal(form.fechaInicio), dias, bloquesPorDiaGrupo(form));
          const fin = cr[cr.length-1]?.fecha;
          if (!fin) return null;
          const mes = fin.getMonth();
          if ([3,4,7,8,11,0].includes(mes)) return null;
          return (
            <div style={{ marginTop:8, padding:'8px 12px', background:'color-mix(in srgb, var(--warn) 10%, white)', border:'1px solid var(--warn)', borderRadius:'var(--r-md)', fontSize:12, color:'#7A5000' }}>
              \u26a0\ufe0f El fin estimado ({fmtCR(fin)}) se sale del per\u00edodo est\u00e1ndar. Pod\u00e9s continuar \u2014 es solo una advertencia.
            </div>
          );
        })()}
      </div>

      {form.fechaInicio && (
        <div style={{
          padding:'16px 18px', background:`color-mix(in srgb, ${nivel.color} 6%, white)`,
          border:`1px solid ${nivel.color}`, borderRadius:'var(--r-md)',
          fontSize:13, lineHeight:1.6,
        }}>
          <div style={{ fontWeight:700, color: nivel.color, marginBottom:4 }}>Vista previa del cronograma</div>
          Este programa tendrá <strong>{32 * Math.max(1, form.niveles.length)} lecciones de 3h</strong>
          {bloquesDia > 1 && <> · <strong>{bloquesSemana} bloques de curso por semana</strong></>}
          {form.modelo==='ina' && <> + <strong>{16 * Math.max(1, form.niveles.length)} sesiones I CAN de 2h</strong></>}.
          <br/>
          Inicio: <strong>{fmtCR(inicioReal)}</strong>
          {finEstimado && <>&nbsp;→&nbsp; {form.niveles.length > 1 ? 'Fin estimado del primer nivel' : 'Fin estimado'}: <strong>{fmtCR(finEstimado)}</strong></>}
          <br/>
          <span style={{ fontSize:11, color:'var(--ink-3)' }}>Feriados de Costa Rica excluidos automáticamente en todos los años del programa.</span>
          {inicioReal && form.fechaInicio && fmtCR(parseDateLocal(form.fechaInicio)) !== fmtCR(inicioReal) && (
            <div style={{ fontSize:11, color:'var(--ink-3)', marginTop:6, fontStyle:'italic' }}>
              Tipeaste {fmtCR(parseDateLocal(form.fechaInicio))}, pero la primera clase válida según los días elegidos ({form.dias}) es {fmtCR(inicioReal)}.
            </div>
          )}
        </div>
      )}

      {form.niveles.length > 1 && form.fechaInicio && (
        <div style={{ marginTop:24 }}>
          <SectionTitle>Fecha de inicio por nivel</SectionTitle>
          <div style={{ fontSize:11, color:'var(--ink-3)', marginBottom:10 }}>
            {form.modalidad === 'super_intensivo'
              ? 'Sugeridas por bimestre (ene · mar · may · jul · sep · nov). Ajustá si hace falta.'
              : 'Sugeridas por cuatrimestre (ene · may · sep). Ajustá si hace falta.'}
          </div>
          {form.niveles.map((niv, idx) => {
            const meta = NIVEL_META[niv];
            const fecha = form.fechasPorNivel[niv] || fechasSugeridas[niv] || '';
            const esN1 = idx === 0;
            const esManual = !!(form.fechasNivelManual || {})[niv];

            let finPrevioIso = '';
            if (!esN1) {
              const prevNiv = form.niveles[idx - 1];
              const prevInicioStr = form.fechasPorNivel[prevNiv] || fechasSugeridas[prevNiv] || '';
              const prevInicio = parseDateLocal(prevInicioStr);
              if (prevInicio) {
                try {
                  const dias = parseDias(diasGrupoEfectivos(form));
                  const diasUsar = dias.length ? dias : [1,3];
                  const crPrevio = generarCronograma(prevInicio, diasUsar, bloquesPorDiaGrupo(form));
                  const finPrevio = crPrevio[crPrevio.length - 1]?.fecha;
                  if (finPrevio) finPrevioIso = isoLocal(finPrevio);
                } catch(_) {}
              }
            }
            const efectiva = inicioValidoGrupo(fecha, parseDias(diasGrupoEfectivos(form)));
            const efectivaIso = isoLocal(efectiva);
            const inicioAntesL32 = !esN1 && !!efectivaIso && !!finPrevioIso && efectivaIso < finPrevioIso;

            return (
              <div key={niv} style={{
                display:'flex', alignItems:'center', gap:12,
                padding:'10px 12px', borderRadius:'var(--r-md)',
                border:'1px solid var(--line)', borderLeft:`4px solid ${meta.color}`,
                marginBottom:8, background:'var(--surface)',
              }}>
                <span style={{ fontSize:20 }}>{meta.emoji}</span>
                <div style={{ flex:'0 0 110px', fontWeight:600, fontSize:13 }}>{meta.nombre}</div>
                <input
                  type="date"
                  value={fecha}
                  disabled={esN1}
                  onChange={e => {
                    set('fechasPorNivel', { ...form.fechasPorNivel, [niv]: e.target.value });
                    set('fechasNivelManual', { ...(form.fechasNivelManual || {}), [niv]: true });
                  }}
                  style={{
                    flex:'0 0 170px', padding:'8px 10px',
                    borderRadius:'var(--r-sm)', border:'1px solid var(--line)',
                    fontFamily:'inherit', fontSize:13,
                    background: esN1 ? 'var(--surface-2)' : 'var(--surface)',
                    color: esN1 ? 'var(--ink-3)' : 'var(--ink)', cursor: esN1 ? 'not-allowed' : 'auto',
                  }}
                />
                <div style={{ fontSize:11, color:'var(--ink-3)', flex:1 }}>
                  <span>
                    {esN1
                      ? '= fecha de inicio del grupo'
                      : (fecha
                          ? <>{fmtCR(parseDateLocal(fecha))}{esManual ? ' · manual' : ' · sugerida'}</>
                          : 'sin fecha')}
                  </span>
                  {!esN1 && efectivaIso && efectivaIso !== fecha && <div style={{ marginTop:4, color:'#7A5000', fontWeight:600 }}>Inicio ajustado a {fmtCR(efectiva)} (siguiente dia de clase).</div>}
                  {inicioAntesL32 && (
                    <div style={{ marginTop:4, color:'#7A5000', fontWeight:600 }}>
                      ⚠ El inicio elegido es anterior a la lección 32 del nivel previo. Es solo una advertencia; la fecha manual se conserva.
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
      {form.modelo === 'ina' && (
        <div style={{ marginTop:24, padding:16, borderRadius:'var(--r-md)', border:'1px solid var(--line)', background:'color-mix(in srgb, #6B4FA0 5%, white)' }}>
          <SectionTitle>Club I CAN <span style={{ fontWeight:400, fontSize:11, color:'var(--ink-3)' }}>· solo programas INA</span></SectionTitle>
          <div style={{ fontSize:11, color:'var(--ink-3)', marginBottom:12 }}>
            {form.modalidad === 'super_intensivo'
              ? 'Súper intensivo: el I CAN va 2 días/semana (un I CAN cada 2 lecciones).'
              : 'Intensivo: el I CAN va 1 día/semana (un I CAN cada 2 lecciones).'}
          </div>

          <label style={{ fontSize:11, fontWeight:600, color:'var(--ink-2)' }}>Días del I CAN</label>
          <div style={{ display:'flex', gap:6, marginBottom:14, marginTop:4 }}>
            {[['L',1],['K',2],['M',3],['J',4],['V',5],['S',6]].map(([label, num]) => {
              const sel = form.icanDias.includes(num);
              return (
                <button key={num} onClick={() => {
                  const next = sel
                    ? form.icanDias.filter(d => d !== num)
                    : [...form.icanDias, num].sort((a,b) => a - b);
                  set('icanDias', next);
                }} style={{
                  width:40, height:40, borderRadius:'var(--r-sm)', cursor:'pointer',
                  border:`2px solid ${sel ? '#6B4FA0' : 'var(--line)'}`,
                  background: sel ? '#6B4FA0' : 'white',
                  color: sel ? 'white' : 'var(--ink-2)', fontWeight:700, fontFamily:'inherit',
                }}>{label}</button>
              );
            })}
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:12, marginBottom:12 }}>
            <div>
              <label style={{ fontSize:11, fontWeight:600, color:'var(--ink-2)' }}>Fecha primer I CAN</label>
              <input type="date" value={form.icanFechaPrimero || ''}
                onChange={e => set('icanFechaPrimero', e.target.value)}
                style={{ width:'100%', padding:8, borderRadius:'var(--r-sm)', border:'1px solid var(--line)', fontFamily:'inherit' }} />
            </div>
            <div>
              <label style={{ fontSize:11, fontWeight:600, color:'var(--ink-2)' }}>Hora inicio</label>
              <input type="time" value={form.icanHoraInicio}
                onChange={e => set('icanHoraInicio', e.target.value)}
                style={{ width:'100%', padding:8, borderRadius:'var(--r-sm)', border:'1px solid var(--line)', fontFamily:'inherit' }} />
            </div>
            <div>
              <label style={{ fontSize:11, fontWeight:600, color:'var(--ink-2)' }}>Hora fin</label>
              <input type="time" value={form.icanHoraFin}
                onChange={e => set('icanHoraFin', e.target.value)}
                style={{ width:'100%', padding:8, borderRadius:'var(--r-sm)', border:'1px solid var(--line)', fontFamily:'inherit' }} />
            </div>
          </div>
          <div>
            <label style={{ fontSize:11, fontWeight:600, color:'var(--ink-2)' }}>Docente del I CAN</label>
            <select value={form.icanDocente}
              onChange={e => set('icanDocente', e.target.value)}
              style={{ width:'100%', padding:8, borderRadius:'var(--r-sm)', border:'1px solid var(--line)', background:'white', fontFamily:'inherit' }}>
              <option value="">Por definir</option>
              {docentesActivos.map(d => (
                <option key={d.id} value={d.id}>{d.nombre}</option>
              ))}
            </select>
          </div>
          {form.icanDias.length > 0 && (
            <div style={{ fontSize:11, color:'#6B4FA0', marginTop:10, fontWeight:600 }}>
              I CAN los {form.icanDias.map(n => ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'][n]).join(' y ')} de {form.icanHoraInicio} a {form.icanHoraFin}.
            </div>
          )}
          {form.icanDias.length === 0 && (
            <div style={{ fontSize:11, color:'var(--ink-3)', marginTop:10, fontStyle:'italic' }}>
              Elegí al menos un día para el I CAN.
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// PASO 3 — Docente y salón
// ─────────────────────────────────────────────────────────────────────────
function Step3({ form, set, errors, nivel, docentesActivos, nuevoHorarioCod }) {
  const docenteSel = docentesActivos.find(d => d.id === form.docente);
  const conflict   = docenteSel && nuevoHorarioCod
    ? detectarConflictoDocente(docenteSel, nuevoHorarioCod)
    : false;

  // Etiqueta de carga del docente basada en grupos activos reales
  function cargaLabel(n) {
    if (n === 0) return { label:'Disponible', color:'white', bg:'var(--ok)' };
    if (n === 1) return { label:'1 grupo',    color:'var(--warn)', bg:'color-mix(in srgb, var(--warn) 15%, white)' };
    if (n === 2) return { label:'2 grupos',   color:'#C05000', bg:'color-mix(in srgb, var(--warn) 25%, white)' };
    return               { label:`${n} grupos — muy ocupado`, color:'var(--danger)', bg:'color-mix(in srgb, var(--danger) 12%, white)' };
  }

  return (
    <div>
      <SectionTitle error={errors.docente}>Docente asignado</SectionTitle>

      {docentesActivos.length === 0 && (
        <div style={{ padding:'16px', background:'var(--surface-2)', borderRadius:'var(--r-md)', fontSize:13, color:'var(--ink-3)', marginBottom:16 }}>
          No hay docentes registrados en APOLLO. Asignales grupos desde la hoja GRUPOS.
        </div>
      )}

      <div style={{ display:'flex', flexDirection:'column', gap:10, marginBottom:24 }}>
        {docentesActivos.map(d => {
          const carga = cargaLabel(d.grupos.length);
          const seleccionado = form.docente === d.id;
          const tieneConflicto = nuevoHorarioCod ? detectarConflictoDocente(d, nuevoHorarioCod) : false;
          return (
            <label key={d.id} style={{
              display:'flex', alignItems:'flex-start', gap:12, padding:'12px 14px',
              border:`2px solid ${seleccionado ? nivel.color : tieneConflicto ? 'var(--danger)' : 'var(--line)'}`,
              borderRadius:'var(--r-md)', cursor: tieneConflicto ? 'not-allowed' : 'pointer',
              background: seleccionado
                ? `color-mix(in srgb, ${nivel.color} 6%, white)`
                : tieneConflicto
                  ? 'color-mix(in srgb, var(--danger) 4%, white)'
                  : 'var(--surface)',
              opacity: tieneConflicto ? 0.6 : 1,
            }}>
              <input
                type="radio"
                checked={seleccionado}
                disabled={tieneConflicto}
                onChange={() => !tieneConflicto && set('docente', d.id)}
                style={{ marginTop:3 }}
              />
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700, fontSize:14 }}>{d.nombre}</div>
                <div style={{ fontSize:11, color:'var(--ink-3)', marginTop:3 }}>
                  {d.grupos.length === 0
                    ? 'Sin grupos activos — totalmente disponible'
                    : d.grupos.map(g => `${g.code} · ${g.schedule}`).join('  |  ')
                  }
                </div>
                {tieneConflicto && (
                  <div style={{ fontSize:11, color:'var(--danger)', fontWeight:600, marginTop:4 }}>
                    ⛔ Conflicto de horario — ya tiene un grupo en {nuevoHorarioCod}
                  </div>
                )}
              </div>
              <div style={{
                fontSize:10, fontWeight:700, padding:'3px 8px', borderRadius:'var(--r-pill)',
                background: carga.bg, color: carga.color, whiteSpace:'nowrap',
              }}>
                {carga.label}
              </div>
            </label>
          );
        })}
      </div>

      {errors.docente && <ErrMsg>{errors.docente}</ErrMsg>}
      {conflict && (
        <div style={{ padding:'10px 14px', background:'color-mix(in srgb, var(--danger) 8%, white)', border:'1px solid var(--danger)', borderRadius:'var(--r-md)', fontSize:12, color:'var(--danger)', marginBottom:16, fontWeight:600 }}>
          ⛔ El docente seleccionado ya tiene un grupo en este horario ({nuevoHorarioCod}). Seleccioná otro docente o cambiá el horario.
        </div>
      )}

      <SectionTitle>Modalidad de entrega</SectionTitle>
      <div style={{ display:'flex', gap:8, marginBottom:20 }}>
        {[['virtual','Virtual (Zoom/Meet)'],['presencial','Presencial'],['mixta','Mixta']].map(([k,l]) => (
          <button key={k} onClick={() => set('entrega',k)} style={{
            padding:'8px 14px', borderRadius:'var(--r-md)',
            border:`2px solid ${form.entrega===k ? nivel.color : 'var(--line)'}`,
            background: form.entrega===k ? `color-mix(in srgb, ${nivel.color} 10%, white)` : 'var(--surface)',
            fontWeight: form.entrega===k ? 700 : 500, fontSize:12, cursor:'pointer',
            color: form.entrega===k ? nivel.color : 'var(--ink-2)',
          }}>{l}</button>
        ))}
      </div>

      {(form.entrega==='virtual'||form.entrega==='mixta') && (
        <div style={{ marginBottom:16 }}>
          <label style={{ fontSize:11, fontWeight:700, color:'var(--ink-2)', letterSpacing:'0.1em', textTransform:'uppercase', display:'block', marginBottom:6 }}>
            Link de Zoom / Meet
          </label>
          <input value={form.linkZoom} onChange={e => set('linkZoom',e.target.value)}
            placeholder="https://zoom.us/j/..." style={{ width:'100%', padding:'10px 12px', border:'1px solid var(--line)', borderRadius:'var(--r-md)', fontFamily:'inherit' }} />
        </div>
      )}
      {(form.entrega==='presencial'||form.entrega==='mixta') && (
        <div style={{ marginBottom:16 }}>
          <label style={{ fontSize:11, fontWeight:700, color:'var(--ink-2)', letterSpacing:'0.1em', textTransform:'uppercase', display:'block', marginBottom:6 }}>
            Salón / Aula
          </label>
          <input value={form.salon} onChange={e => set('salon',e.target.value)}
            placeholder="Ej: Aula A1, Sala Azul..." style={{ width:'100%', padding:'10px 12px', border:'1px solid var(--line)', borderRadius:'var(--r-md)', fontFamily:'inherit' }} />
        </div>
      )}

      <SectionTitle>Capacidad máxima</SectionTitle>
      <div style={{ display:'flex', alignItems:'center', gap:14 }}>
        <input type="range" min={5} max={form.modelo==='ina'?15:20} value={form.capacidad} onChange={e => set('capacidad', Number(e.target.value))}
          style={{ flex:1, accentColor: nivel.color }} />
        <div style={{ fontFamily:'var(--f-serif)', fontSize:32, fontWeight:500, color: nivel.color, minWidth:56, textAlign:'right' }}>
          {form.capacidad}
        </div>
        <div style={{ fontSize:12, color:'var(--ink-3)' }}>estudiantes</div>
      </div>
      <div style={{ fontSize:11, color:'var(--ink-3)', marginTop:4 }}>Mín. 5 · Máx. {form.modelo==='ina'?15:20} · Recomendado: 12</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// PASO 4 — Precios y rubros
// ─────────────────────────────────────────────────────────────────────────
function Step4({ form, set, errors, nivel, nCuotas, matFinal, cuotasFinal, descuento, becasConfig, becasLoading, selectedBeca }) {
  const [nuevoRubro, setNuevoRubro] = React.useState({ nombre:'', monto:0, obligatorio:false, tipo_aplicacion:'por_nivel' });

  const addRubro = () => {
    if (!nuevoRubro.nombre) return;
    set('rubrosExtra', [...form.rubrosExtra, { ...nuevoRubro, id: Date.now() }]);
    setNuevoRubro({ nombre:'', monto:0, obligatorio:false, tipo_aplicacion:'por_nivel' });
  };

  const removeRubro = (id) => set('rubrosExtra', form.rubrosExtra.filter(r => r.id !== id));
  const becasReales = Array.isArray(becasConfig) ? becasConfig : [];
  const programaLabel = form.modelo === 'ina' ? 'INA' : 'SIN INA';

  return (
    <div>
      <SectionTitle>Disponibilidad pública</SectionTitle>
      <label style={{ display:'flex', alignItems:'center', gap:10, marginBottom:20, cursor:'pointer', padding:'12px 14px', background:'var(--surface-2)', borderRadius:'var(--r-md)', border:`2px solid ${form.disponibleInscripcion ? nivel.color : 'var(--line)'}` }}>
        <Toggle value={form.disponibleInscripcion} onChange={v => set('disponibleInscripcion', v)} color={nivel.color} />
        <div>
          <div style={{ fontWeight:700, fontSize:13 }}>Disponible para inscripción pública</div>
          <div style={{ fontSize:11, color:'var(--ink-3)' }}>Aparece en el formulario de inscripción para nuevos estudiantes</div>
        </div>
      </label>

      <SectionTitle>Matrícula</SectionTitle>
      <div style={{ display:'grid', gridTemplateColumns:'1fr auto', gap:12, marginBottom:16, alignItems:'center' }}>
        <MontoInput value={form.matricula} onChange={v => set('matricula', v)} label="Monto de matrícula" />
        <label style={{ display:'flex', alignItems:'center', gap:8, fontSize:13, cursor:'pointer', whiteSpace:'nowrap' }}>
          <Toggle value={form.matriculaObligatoria} onChange={v => set('matriculaObligatoria',v)} color={nivel.color} />
          Obligatoria
        </label>
      </div>

      <SectionTitle>Cuota mensual</SectionTitle>
      <MontoInput value={form.cuota} onChange={v => set('cuota', v)} label="Monto por cuota" />
      <div style={{ fontSize:11, color:'var(--ink-3)', marginBottom:16 }}>
        × {nCuotas} cuotas = <strong>{fmtMoney(form.cuota * nCuotas)}</strong> por nivel
      </div>

      <SectionTitle>Certificados por nivel</SectionTitle>
      <div style={{ fontSize:11, color:'var(--ink-3)', marginBottom:12 }}>
        Cada certificado tiene su monto y se puede marcar como obligatorio independientemente. Nunca reciben descuento de becas.
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:12 }}>
        {form.niveles.map(niv => {
          const m = NIVEL_META[niv];
          const c = form.certificadosPorNivel[niv] || { monto:0, obligatorio:false };
          const obligatorio = !!c.obligatorio;
          return (
            <div key={niv} style={{
              display:'grid', gridTemplateColumns:'1fr 160px auto', alignItems:'center', gap:12,
              padding:'10px 14px', background:'var(--surface-2)', borderRadius:'var(--r-md)',
              borderLeft:`4px solid ${m.color}`,
            }}>
              <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                <span style={{ fontSize:16 }}>{m.emoji}</span>
                <span style={{ fontWeight:600, fontSize:13 }}>{niv.toUpperCase()} Certificado</span>
                <span style={{ fontSize:11, color:'var(--ink-3)' }}>· {m.nombre}</span>
              </div>
              <div style={{ display:'flex', alignItems:'center', background:'var(--surface)', border:'1px solid var(--line)', borderRadius:'var(--r-md)', overflow:'hidden' }}>
                <span style={{ padding:'8px 10px', background:'var(--bg-deep)', color:'var(--ink-3)', fontSize:12, fontWeight:700, borderRight:'1px solid var(--line)' }}>₡</span>
                <input type="number" value={c.monto || 0}
                  onChange={e => set('certificadosPorNivel', {
                    ...form.certificadosPorNivel,
                    [niv]: { ...c, monto: Number(e.target.value) },
                  })}
                  style={{ flex:1, border:'none', outline:'none', padding:'8px 10px', fontFamily:'var(--f-mono)', fontSize:13, background:'transparent', width:80 }} />
              </div>
              <label style={{ display:'flex', alignItems:'center', gap:6, fontSize:12, cursor:'pointer', whiteSpace:'nowrap', color: obligatorio ? 'var(--an-granate)' : 'var(--ink-2)', fontWeight: obligatorio ? 700 : 500 }}>
                <Toggle value={obligatorio}
                  onChange={v => set('certificadosPorNivel', {
                    ...form.certificadosPorNivel,
                    [niv]: { ...c, obligatorio: v },
                  })}
                  color={m.color} />
                Obligatorio
              </label>
            </div>
          );
        })}
      </div>
      {form.niveles.length === 4 && (
        <div style={{ display:'grid', gridTemplateColumns:'1fr 160px auto', alignItems:'center', gap:12, padding:'10px 14px', background:'color-mix(in srgb, var(--an-navy) 6%, white)', borderRadius:'var(--r-md)', borderLeft:'4px solid var(--an-navy)', marginBottom:8 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <span style={{ fontSize:16 }}>🎓</span>
            <span style={{ fontWeight:600, fontSize:13, color:'var(--an-navy-ink)' }}>Título del Programa Completo</span>
            <span style={{ fontSize:11, color:'var(--ink-3)' }}>· Solo si cursa los 4 niveles sin convalidar</span>
          </div>
          <div style={{ display:'flex', alignItems:'center', background:'var(--surface)', border:'1px solid var(--line)', borderRadius:'var(--r-md)', overflow:'hidden' }}>
            <span style={{ padding:'8px 10px', background:'var(--bg-deep)', color:'var(--ink-3)', fontSize:12, fontWeight:700, borderRight:'1px solid var(--line)' }}>₡</span>
            <input type="number" value={form.certificadoPrograma}
              onChange={e => set('certificadoPrograma', Number(e.target.value))}
              style={{ flex:1, border:'none', outline:'none', padding:'8px 10px', fontFamily:'var(--f-mono)', fontSize:13, background:'transparent', width:80 }} />
          </div>
          <label style={{ display:'flex', alignItems:'center', gap:6, fontSize:12, cursor:'pointer', whiteSpace:'nowrap', color: form.certificadoProgramaObligatorio ? 'var(--an-granate)' : 'var(--ink-2)', fontWeight: form.certificadoProgramaObligatorio ? 700 : 500 }}>
            <Toggle value={form.certificadoProgramaObligatorio}
              onChange={v => set('certificadoProgramaObligatorio', v)}
              color="var(--an-navy)" />
            Obligatorio
          </label>
        </div>
      )}
      <div style={{ fontSize:11, color:'var(--ink-3)', marginBottom:20 }}>Los certificados no reciben descuento de becas.</div>

      <SectionTitle>Rubros adicionales</SectionTitle>
      <label style={{ display:'flex', alignItems:'center', gap:10, marginBottom:4, cursor:'pointer' }}>
        <Toggle value={form.toeic} onChange={v => set('toeic',v)} color={nivel.color} />
        <div>
          <div style={{ fontWeight:600, fontSize:13 }}>Incluir Prueba TOEIC</div>
          <div style={{ fontSize:11, color:'var(--ink-3)' }}>Reconocida internacionalmente · se puede incluir en proforma CONAPE</div>
        </div>
        {form.toeic && (
          <div style={{ marginLeft:'auto' }}>
            <input type="number" value={form.toeicMonto} onChange={e => set('toeicMonto', Number(e.target.value))}
              style={{ width:110, padding:'6px 10px', border:'1px solid var(--line)', borderRadius:8, fontFamily:'var(--f-mono)' }} />
          </div>
        )}
      </label>
      <div style={{ fontSize:11, color:'var(--ink-3)', marginBottom:14, paddingLeft:42 }}>
        Una sola vez al final del programa, al terminar el último nivel.
      </div>

      {form.rubrosExtra.map(r => {
        const tipoLabel = r.tipo_aplicacion === 'una_vez_inicio' ? 'Una vez · Inicio'
                        : r.tipo_aplicacion === 'una_vez_final'  ? 'Una vez · Final'
                        : 'Por nivel';
        return (
          <div key={r.id} style={{ display:'flex', gap:10, alignItems:'center', padding:'8px 12px', background:'var(--surface-2)', borderRadius:8, marginBottom:6 }}>
            <div style={{ flex:1, fontSize:13, fontWeight:500 }}>{r.nombre}</div>
            <div style={{ fontFamily:'var(--f-mono)', fontSize:13 }}>{fmtMoney(r.monto)}</div>
            <span style={{ fontSize:10, fontWeight:600, padding:'2px 8px', borderRadius:'var(--r-pill)', background:'var(--surface)', color:'var(--ink-2)', border:'1px solid var(--line)' }}>
              {tipoLabel}
            </span>
            {r.obligatorio && <span style={{ fontSize:10, fontWeight:700, color:'var(--an-granate)', background:'color-mix(in srgb, var(--an-granate) 10%, white)', padding:'2px 6px', borderRadius:4 }}>OBLIGATORIO</span>}
            <button onClick={() => removeRubro(r.id)} style={{ background:'none', border:'none', color:'var(--ink-3)', cursor:'pointer', fontSize:16 }}>×</button>
          </div>
        );
      })}

      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1.2fr auto auto', gap:8, alignItems:'center', padding:'10px 12px', background:'var(--surface-2)', borderRadius:8, marginBottom:20 }}>
        <input placeholder="Nombre del rubro" value={nuevoRubro.nombre} onChange={e => setNuevoRubro(r => ({...r, nombre:e.target.value}))}
          style={{ padding:'7px 10px', border:'1px solid var(--line)', borderRadius:6, fontFamily:'inherit' }} />
        <input type="number" placeholder="Monto" value={nuevoRubro.monto||''} onChange={e => setNuevoRubro(r => ({...r, monto:Number(e.target.value)}))}
          style={{ padding:'7px 10px', border:'1px solid var(--line)', borderRadius:6, fontFamily:'var(--f-mono)' }} />
        <select value={nuevoRubro.tipo_aplicacion || 'por_nivel'}
          onChange={e => setNuevoRubro(r => ({...r, tipo_aplicacion:e.target.value}))}
          style={{ padding:'7px 10px', border:'1px solid var(--line)', borderRadius:6, fontFamily:'inherit', fontSize:12, background:'var(--surface)' }}>
          <option value="por_nivel">Por nivel</option>
          <option value="una_vez_inicio">Una vez · Inicio</option>
          <option value="una_vez_final">Una vez · Final</option>
        </select>
        <label style={{ display:'flex', alignItems:'center', gap:5, fontSize:12, cursor:'pointer', whiteSpace:'nowrap' }}>
          <input type="checkbox" checked={nuevoRubro.obligatorio} onChange={e => setNuevoRubro(r => ({...r, obligatorio:e.target.checked}))} />
          Oblig.
        </label>
        <button onClick={addRubro} className="btn btn-ghost" style={{ fontSize:12 }}>+ Agregar</button>
      </div>

      <SectionTitle>Becas disponibles</SectionTitle>
      <div style={{
        padding:'10px 14px',
        background:'color-mix(in srgb, var(--warn) 8%, white)',
        border:'1px solid color-mix(in srgb, var(--warn) 35%, transparent)',
        borderRadius:'var(--r-md)',
        fontSize:12, color:'var(--ink-2)', marginBottom:12, lineHeight:1.5,
      }}>
        <strong>Las becas las elige cada estudiante al inscribirse</strong>, no son del grupo. Este selector usa las becas públicas reales configuradas para <strong>{programaLabel}</strong> y sirve solo como <strong>simulador visual</strong> para estimar precios.
      </div>
      <div style={{ fontSize:11, color:'var(--ink-3)', marginBottom:10 }}>
        La beca aplica según su configuración real. Los certificados, opcionales y cargos una-vez no se descuentan salvo que la beca los incluya explícitamente.
      </div>

      <label style={{
        display:'flex', gap:12, padding:'10px 14px', borderRadius:'var(--r-md)',
        border:`2px solid ${form.beca==='none' ? nivel.color : 'var(--line)'}`,
        background: form.beca==='none' ? `color-mix(in srgb, ${nivel.color} 6%, white)` : 'var(--surface)',
        cursor:'pointer', marginBottom:8, alignItems:'center',
      }}>
        <input type="radio" checked={form.beca==='none'} onChange={() => set('beca','none')} />
        <div style={{ flex:1 }}>
          <span style={{ fontWeight:700, fontSize:13 }}>Sin beca</span>
          <span style={{ marginLeft:8, fontFamily:'var(--f-mono)', fontWeight:700, color: nivel.color }}>0%</span>
          <div style={{ fontSize:11, color:'var(--ink-3)', marginTop:2 }}>Costo base sin descuento aplicado.</div>
        </div>
      </label>

      {becasLoading && (
        <div style={{ fontSize:12, color:'var(--ink-3)', marginBottom:10 }}>Cargando becas configuradas…</div>
      )}
      {!becasLoading && !becasReales.length && (
        <div style={{ padding:'10px 12px', border:'1px dashed var(--line)', borderRadius:'var(--r-md)', fontSize:12, color:'var(--ink-3)', marginBottom:10 }}>
          No hay becas públicas activas para {programaLabel} en este momento. Podés usar la beca personalizada solo para simulación interna.
        </div>
      )}

      {becasReales.map(b => {
        const value = _becaCfgValue(b.id);
        return (
          <label key={b.id} style={{
            display:'flex', gap:12, padding:'10px 14px', borderRadius:'var(--r-md)',
            border:`2px solid ${form.beca===value ? nivel.color : 'var(--line)'}`,
            background: form.beca===value ? `color-mix(in srgb, ${nivel.color} 6%, white)` : 'var(--surface)',
            cursor:'pointer', marginBottom:8, alignItems:'center',
          }}>
            <input type="radio" checked={form.beca===value} onChange={() => set('beca', value)} />
            <div style={{ flex:1 }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
                <span style={{ fontWeight:700, fontSize:13 }}>{b.nombre}</span>
                {b.pct_resumen > 0 && <span style={{ fontFamily:'var(--f-mono)', fontWeight:700, color: nivel.color }}>{b.pct_resumen}%</span>}
              </div>
              <div style={{ fontSize:11, color:'var(--ink-3)', marginTop:2 }}>{b.descripcion || b.resumen}</div>
              <div style={{ fontSize:10, color:'var(--ink-3)', marginTop:4, letterSpacing:'0.02em' }}>{b.resumen}</div>
            </div>
          </label>
        );
      })}

      <label style={{
        display:'flex', gap:12, padding:'10px 14px', borderRadius:'var(--r-md)',
        border:`2px solid ${form.beca==='custom' ? nivel.color : 'var(--line)'}`,
        background: form.beca==='custom' ? `color-mix(in srgb, ${nivel.color} 6%, white)` : 'var(--surface)',
        cursor:'pointer', marginBottom:8, alignItems:'center',
      }}>
        <input type="radio" checked={form.beca==='custom'} onChange={() => set('beca','custom')} />
        <div style={{ flex:1 }}>
          <span style={{ fontWeight:700, fontSize:13 }}>Beca personalizada</span>
          <div style={{ fontSize:11, color:'var(--ink-3)', marginTop:2 }}>Configurá nombre y porcentaje solo para simulación interna.</div>
        </div>
      </label>

      {form.beca==='custom' && (
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginTop:8, padding:'12px 14px', background:'var(--surface-2)', borderRadius:'var(--r-md)' }}>
          <div>
            <label style={{ fontSize:11, fontWeight:700, color:'var(--ink-2)', display:'block', marginBottom:4 }}>Nombre de la beca</label>
            <input value={form.becaCustomNombre} onChange={e => set('becaCustomNombre',e.target.value)}
              placeholder="Ej: Beca Comunidad" style={{ width:'100%', padding:'8px 10px', border:'1px solid var(--line)', borderRadius:6, fontFamily:'inherit' }} />
          </div>
          <div>
            <label style={{ fontSize:11, fontWeight:700, color:'var(--ink-2)', display:'block', marginBottom:4 }}>Porcentaje de descuento</label>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <input type="range" min={5} max={100} step={5} value={form.becaCustomPct} onChange={e => set('becaCustomPct',Number(e.target.value))}
                style={{ flex:1, accentColor: nivel.color }} />
              <span style={{ fontFamily:'var(--f-mono)', fontWeight:700, fontSize:16, color: nivel.color, minWidth:40 }}>{form.becaCustomPct}%</span>
            </div>
          </div>
        </div>
      )}

      {selectedBeca && selectedBeca.kind !== 'none' && (
        <div style={{ marginTop:14, padding:'12px 14px', borderRadius:'var(--r-md)', border:`1px solid ${nivel.color}`, background:`color-mix(in srgb, ${nivel.color} 7%, white)` }}>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:nivel.color }}>Simulación activa</div>
          <div style={{ fontSize:14, fontWeight:700, marginTop:4 }}>{selectedBeca.nombre}</div>
          <div style={{ fontSize:11, color:'var(--ink-3)', marginTop:3 }}>{selectedBeca.resumen}</div>
          <div style={{ fontSize:11, color:'var(--ink-3)', marginTop:6 }}>Matrícula simulada: <strong>{fmtMoney(matFinal)}</strong> · Cuotas simuladas: <strong>{fmtMoney(cuotasFinal)}</strong></div>
        </div>
      )}
    </div>
  );
}

function FinanceSidebar({ form, nivel, nCuotas, matFinal, cuotasFinal, totalNivel, totalPrograma, descuento, selectedBeca }) {
  const nNiveles = form.niveles.length;
  const matrPorNivel   = form.matriculaObligatoria ? form.matricula : 0;
  const cuotasPorNivel = form.cuota * nCuotas;

  const rubrosObligPorNivelArr = form.rubrosExtra.filter(r => r.obligatorio && (r.tipo_aplicacion || 'por_nivel') === 'por_nivel');
  const rubrosOpcPorNivelArr   = form.rubrosExtra.filter(r => !r.obligatorio && (r.tipo_aplicacion || 'por_nivel') === 'por_nivel');
  const rubrosUnaVezArr        = form.rubrosExtra.filter(r => (r.tipo_aplicacion || 'por_nivel') !== 'por_nivel');

  const rubrosObligPorNivel = rubrosObligPorNivelArr.reduce((s, r) => s + (r.monto || 0), 0);
  const rubrosOpcPorNivel   = rubrosOpcPorNivelArr.reduce((s, r) => s + (r.monto || 0), 0);
  const totalUnaVezOblig    = rubrosUnaVezArr.filter(r => r.obligatorio).reduce((s, r) => s + (r.monto || 0), 0);
  const totalUnaVezOpcional = rubrosUnaVezArr.filter(r => !r.obligatorio).reduce((s, r) => s + (r.monto || 0), 0) + (form.toeic ? form.toeicMonto : 0);

  const nivelRows = (niv, conBeca) => {
    const meta = NIVEL_META[niv] || NIVEL_META.b1;
    const cert = form.certificadosPorNivel[niv] || { monto:0, obligatorio:false };
    const mat  = conBeca ? matFinal : matrPorNivel;
    const cuo  = conBeca ? cuotasFinal : cuotasPorNivel;
    const rows = [];
    if (form.matriculaObligatoria) rows.push({ label: conBeca ? `Matrícula${selectedBeca?.pct_matricula ? ` (-${selectedBeca.pct_matricula}%)` : ''}` : 'Matrícula', val: mat });
    rows.push({ label: conBeca ? `Cuotas ×${nCuotas}${selectedBeca?.pct_cuota ? ` (-${selectedBeca.pct_cuota}%)` : ''}` : `Cuotas (×${nCuotas})`, val: cuo });
    rubrosObligPorNivelArr.forEach(r => rows.push({ label:r.nombre, val:r.monto || 0 }));
    if (cert.obligatorio && cert.monto) rows.push({ label:`Cert ${niv.toUpperCase()}`, val: cert.monto || 0 });
    const total = rows.reduce((s, r) => s + (Number(r.val) || 0), 0);
    return { meta, rows, total, certOpcional: !cert.obligatorio && (cert.monto || 0) ? cert.monto : 0 };
  };

  const nivelesBase = form.niveles.map(niv => nivelRows(niv, false));
  const nivelesBeca = form.niveles.map(niv => nivelRows(niv, true));
  const totalBasePrograma = nivelesBase.reduce((s, n) => s + n.total, 0) + totalUnaVezOblig;
  const totalBecaPrograma = nivelesBeca.reduce((s, n) => s + n.total, 0) + totalUnaVezOblig;
  const totalOpcionalesPrograma = rubrosOpcPorNivel * nNiveles + totalUnaVezOpcional + form.niveles.reduce((s, niv) => {
    const c = form.certificadosPorNivel[niv];
    return s + ((!c?.obligatorio && c?.monto) ? c.monto : 0);
  }, 0);

  const cardStyle = {
    background:'var(--surface)', border:'1px solid var(--line)', borderRadius:'var(--r-md)', padding:'12px 12px', marginBottom:10,
  };

  return (
    <div style={{ borderLeft:'1px solid var(--line)', padding:'24px 18px', background:'var(--surface-2)', overflowY:'auto' }}>
      <div style={{ fontSize:10, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--ink-3)', marginBottom:6 }}>
        Resumen financiero
      </div>
      <div style={{ fontSize:12, color:'var(--ink-2)', marginBottom:14 }}>
        Vista por <strong>niveles seleccionados</strong> y, abajo, simulación del mismo costo <strong>con beca aplicada</strong>.
      </div>

      <div style={{ fontSize:10, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--ink-3)', marginBottom:8 }}>
        Niveles seleccionados · costo base
      </div>
      {nivelesBase.map(({ meta, rows, total }) => (
        <div key={`base-${meta.nombre}`} style={{ ...cardStyle, borderLeft:`4px solid ${meta.color}` }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8, gap:8 }}>
            <div>
              <div style={{ fontSize:13, fontWeight:700, color:'var(--ink)' }}>{meta.nombre}</div>
              <div style={{ fontSize:10, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.08em' }}>{meta.emoji} {meta === NIVEL_META[form.niveles[0]] ? 'Nivel base' : 'Nivel seleccionado'}</div>
            </div>
            <div style={{ fontFamily:'var(--f-mono)', fontWeight:700, color:meta.color }}>{fmtMoney(total)}</div>
          </div>
          {rows.map((r, idx) => <FinRow key={`${meta.nombre}-${idx}`} label={r.label} val={fmtMoney(r.val)} />)}
          <div style={{ borderTop:'1px solid var(--line)', margin:'8px 0 0' }} />
          <FinRow label="Total del nivel" val={fmtMoney(total)} bold />
        </div>
      ))}

      <div style={{ ...cardStyle, background:'color-mix(in srgb, var(--an-navy) 3%, white)' }}>
        <div style={{ fontSize:10, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--an-navy)', marginBottom:6 }}>
          Programa sin beca
        </div>
        <FinRow label="Total obligatorio" val={fmtMoney(totalBasePrograma)} bold />
        <FinRow label="Opcionales / extras" val={fmtMoney(totalOpcionalesPrograma)} muted />
        <FinRow label="Techo con opcionales" val={fmtMoney(totalBasePrograma + totalOpcionalesPrograma)} bold muted />
      </div>

      {!!(totalUnaVezOblig || totalUnaVezOpcional) && (
        <div style={{ ...cardStyle }}>
          <div style={{ fontSize:10, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--ink-3)', marginBottom:6 }}>
            Una vez en el programa
          </div>
          {rubrosUnaVezArr.map(r => (
            <FinRow key={r.id}
              label={`${r.nombre} ${r.tipo_aplicacion === 'una_vez_inicio' ? '(inicio)' : '(final)'}`}
              val={fmtMoney(r.monto)}
              muted={!r.obligatorio} />
          ))}
          {form.toeic && <FinRow label="TOEIC (final)" val={fmtMoney(form.toeicMonto)} muted />}
        </div>
      )}

      {selectedBeca && selectedBeca.kind !== 'none' && (selectedBeca.pct_matricula > 0 || selectedBeca.pct_cuota > 0) && (
        <div style={{ marginTop:16, padding:'12px 12px', borderRadius:'var(--r-lg)', background:'color-mix(in srgb, #2B7FC1 6%, white)', border:'1px solid color-mix(in srgb, #2B7FC1 30%, transparent)' }}>
          <div style={{ fontSize:10, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'#2B7FC1', marginBottom:8 }}>
            Con beca aplicada · {selectedBeca.nombre}
          </div>
          <div style={{ fontSize:11, color:'var(--ink-2)', marginBottom:10 }}>{selectedBeca.resumen}</div>
          {nivelesBeca.map(({ meta, rows, total }) => (
            <div key={`beca-${meta.nombre}`} style={{ ...cardStyle, background:'rgba(255,255,255,0.82)', borderLeft:`4px solid ${meta.color}` }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8, gap:8 }}>
                <div>
                  <div style={{ fontSize:13, fontWeight:700, color:'var(--ink)' }}>{meta.nombre}</div>
                  <div style={{ fontSize:10, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.08em' }}>Mismo nivel con descuento</div>
                </div>
                <div style={{ fontFamily:'var(--f-mono)', fontWeight:700, color:'#2B7FC1' }}>{fmtMoney(total)}</div>
              </div>
              {rows.map((r, idx) => <FinRow key={`${meta.nombre}-d-${idx}`} label={r.label} val={fmtMoney(r.val)} green />)}
              <div style={{ borderTop:'1px solid var(--line)', margin:'8px 0 0' }} />
              <FinRow label="Total del nivel con beca" val={fmtMoney(total)} bold green />
            </div>
          ))}
          <div style={{ ...cardStyle, background:'rgba(255,255,255,0.78)', marginBottom:0 }}>
            <FinRow label="Total obligatorio con beca" val={fmtMoney(totalBecaPrograma)} bold green />
            <FinRow label="Opcionales / extras (sin cambio)" val={fmtMoney(totalOpcionalesPrograma)} muted />
            <FinRow label="Techo con beca + opcionales" val={fmtMoney(totalBecaPrograma + totalOpcionalesPrograma)} bold green muted />
          </div>
        </div>
      )}
    </div>
  );
}

function FinRow({ label, val, bold, muted, green }) {
  return (
    <div style={{ display:'flex', justifyContent:'space-between', fontSize: bold ? 13 : 12, marginBottom:5,
      opacity: muted && !bold ? 0.6 : 1, fontWeight: bold ? 700 : 400,
      color: green ? 'var(--ok)' : 'var(--ink)',
    }}>
      <span style={{ color: green ? 'var(--ok)' : 'var(--ink-2)' }}>{label}</span>
      <span style={{ fontFamily:'var(--f-mono)' }}>{val}</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// PASO 5 — Cronograma automático multinivel
// ─────────────────────────────────────────────────────────────────────────
const TSTYLE_LEC = {
  normal:   { lbl:'Lec'  },
  oral:     { lbl:'Oral' },
  escrito:  { lbl:'Esc'  },
  progress: { lbl:'PC'   },
};
const TLBL_FALLBACK = {
  normal:'Lección', oral:'Examen Oral', escrito:'Examen Escrito',
  progress:'Progress Check', ican:'Club I CAN',
};

function Step5({ form, set, nivel }) {
  const { cronograma } = form;
  const [vista, setVista] = React.useState('completo');
  const [mesFoco, setMesFoco] = React.useState(null);
  const [lecSelec, setLecSelec] = React.useState(null);

  // Genera 1 cronograma por nivel usando su fecha. Si algún cálculo falla,
  // descarta ese nivel — el calendario muestra los que sí pudieron generarse.
  const cronogramasPorNivel = React.useMemo(() => {
    const dias = parseDias(diasGrupoEfectivos(form));
    const diasUsar = dias.length ? dias : [1,3];
    const out = [];
    (form.niveles || []).forEach(niv => {
      const meta = NIVEL_META[niv];
      const fechaStr = (form.fechasPorNivel && form.fechasPorNivel[niv]) || form.fechaInicio;
      const fechaD = parseDateLocal(fechaStr);
      if (!fechaD || !meta) return;
      try {
        const lecciones = generarCronograma(fechaD, diasUsar, bloquesPorDiaGrupo(form));
        if (lecciones && lecciones.length) {
          out.push({ nivel: niv, color: meta.color, nombre: meta.nombre, lecciones });
        }
      } catch (_) { /* silenciar errores de fecha inválida */ }
    });
    return out;
  }, [form.niveles, form.fechasPorNivel, form.fechaInicio, form.dias, form.diasCustom, form.modalidad, form.horaInicio]);

  // Fuente única del calendario: una fecha puede contener MUCHOS eventos.
  // No se comprime en un solo objeto; así nunca se pisan niveles, bloques ni I CAN.
  const leccionesPorFecha = React.useMemo(() => {
    const map = {};
    cronogramasPorNivel.forEach(({ nivel: niv, color, nombre, lecciones }) => {
      lecciones.forEach(l => {
        const key = isoLocal(l.fecha);
        if (!map[key]) map[key] = [];
        map[key].push({
          kind:'lesson',
          nivel:niv,
          color,
          nombre,
          n:l.n,
          tipo:l.tipo,
          fecha:new Date(l.fecha),
          bloque:l.bloque || 1,
          hora_inicio:l.hora_inicio || '',
          hora_fin:l.hora_fin || '',
        });
      });
    });
    Object.values(map).forEach(arr => arr.sort((a,b) => a.n - b.n));
    return map;
  }, [cronogramasPorNivel]);

  // I CAN se genera POR NIVEL: 32 lecciones => 16 sesiones complementarias.
  // En un programa de 4 niveles son 64 I CAN, no 16 globales consumidos al inicio.
  const icanPorNivel = React.useMemo(() => {
    const out = {};
    if (form.modelo !== 'ina' || !cronogramasPorNivel.length) return out;
    const diasIcan = Array.isArray(form.icanDias) ? form.icanDias : [];
    if (!diasIcan.length) return out;

    const primeroPrograma = parseDateLocal(form.icanFechaPrimero);
    cronogramasPorNivel.forEach((curso, idx) => {
      const sesiones = [];
      out[curso.nivel] = sesiones;
      if (!curso.lecciones || !curso.lecciones.length) return;

      const iniNivel = new Date(curso.lecciones[0].fecha);
      const finNivel = new Date(curso.lecciones[curso.lecciones.length - 1].fecha);
      // Margen para recuperar I CAN omitidos por feriados al cierre del nivel.
      // Nunca invade el siguiente nivel: si no alcanza 16, se muestra alerta en vez de ocultarlo.
      let limite = new Date(finNivel);
      limite.setDate(limite.getDate() + 13);
      const siguienteCurso = cronogramasPorNivel[idx + 1];
      if (siguienteCurso?.lecciones?.length) {
        const antesSiguiente = new Date(siguienteCurso.lecciones[0].fecha);
        antesSiguiente.setDate(antesSiguiente.getDate() - 1);
        if (antesSiguiente < limite) limite = antesSiguiente;
      }

      let cur = new Date(iniNivel);
      // "Fecha primer I CAN" solo gobierna el primer nivel del programa.
      if (idx === 0 && primeroPrograma && primeroPrograma > cur) cur = new Date(primeroPrograma);

      while (cur <= limite && sesiones.length < 16) {
        const iso = isoLocal(cur);
        const clasesDia = leccionesPorFecha[iso] || [];
        const tieneClaseMismoNivel = clasesDia.some(ev => ev.nivel === curso.nivel);
        if (
          diasIcan.includes(cur.getDay()) &&
          !FERIADOS_CR.has(iso) &&
          !tieneClaseMismoNivel
        ) {
          sesiones.push({
            kind:'ican',
            nivel:curso.nivel,
            color:'#6B4FA0',
            nombre:curso.nombre,
            n:sesiones.length + 1,
            fecha:new Date(cur),
            hora_inicio:form.icanHoraInicio || '',
            hora_fin:form.icanHoraFin || '',
          });
        }
        cur.setDate(cur.getDate() + 1);
      }
    });
    return out;
  }, [
    form.modelo, form.icanDias, form.icanFechaPrimero, form.icanHoraInicio, form.icanHoraFin,
    cronogramasPorNivel, leccionesPorFecha,
  ]);

  const icanEventos = React.useMemo(
    () => Object.values(icanPorNivel).flat(),
    [icanPorNivel]
  );

  const eventosPorFecha = React.useMemo(() => {
    const map = {};
    Object.entries(leccionesPorFecha).forEach(([iso, eventos]) => {
      map[iso] = [...eventos];
    });
    icanEventos.forEach(ev => {
      const iso = isoLocal(ev.fecha);
      if (!map[iso]) map[iso] = [];
      map[iso].push(ev);
    });
    const ordenNivel = Object.fromEntries(cronogramasPorNivel.map((c, i) => [c.nivel, i]));
    Object.values(map).forEach(arr => arr.sort((a,b) => {
      if (a.kind !== b.kind) return a.kind === 'lesson' ? -1 : 1;
      const nivelDiff = (ordenNivel[a.nivel] ?? 99) - (ordenNivel[b.nivel] ?? 99);
      if (nivelDiff) return nivelDiff;
      return (a.n || 0) - (b.n || 0);
    }));
    return map;
  }, [leccionesPorFecha, icanEventos, cronogramasPorNivel]);

  // Rango de meses basado en TODOS los eventos, incluido I CAN posterior a la última lección.
  const mesesGlobal = React.useMemo(() => {
    const allFechas = Object.values(eventosPorFecha)
      .flat()
      .map(ev => ev.fecha?.getTime?.())
      .filter(Number.isFinite);
    if (!allFechas.length) return [];
    const fMin = new Date(Math.min(...allFechas));
    const fMax = new Date(Math.max(...allFechas));
    const out = [];
    let cur = new Date(fMin.getFullYear(), fMin.getMonth(), 1);
    const finM = new Date(fMax.getFullYear(), fMax.getMonth(), 1);
    while (cur <= finM) {
      out.push({ year: cur.getFullYear(), month: cur.getMonth() });
      cur = new Date(cur.getFullYear(), cur.getMonth() + 1, 1);
    }
    return out;
  }, [eventosPorFecha]);

  React.useEffect(() => {
    if (mesesGlobal.length && !mesFoco) setMesFoco(mesesGlobal[0]);
  }, [mesesGlobal.length]);

  // Sin cronogramas válidos → fallback al cronograma viejo (1 nivel)
  if (!cronogramasPorNivel.length && !cronograma.length) {
    return (
      <div style={{ textAlign:'center', padding:60, color:'var(--ink-3)' }}>
        <div style={{ fontSize:40, marginBottom:12 }}>⚙️</div>
        <div>Volvé al paso anterior para generar el cronograma.</div>
      </div>
    );
  }

  const DIAS_HDR = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];

  // Totales y rango reales del programa: incluyen todas las lecciones y todos los I CAN.
  const allEventos = Object.values(eventosPorFecha).flat();
  const allFechas = allEventos
    .map(ev => ev.fecha?.getTime?.())
    .filter(Number.isFinite);
  const fechaIni = allFechas.length ? new Date(Math.min(...allFechas)) : null;
  const fechaFin = allFechas.length ? new Date(Math.max(...allFechas)) : null;
  const totalLecciones = cronogramasPorNivel.reduce((s, c) => s + c.lecciones.length, 0);
  const totalIcan = icanEventos.length;
  const icanEsperados = form.modelo === 'ina' ? 16 * cronogramasPorNivel.length : 0;
  const icanIncompletos = form.modelo === 'ina'
    ? cronogramasPorNivel
        .map(c => ({ nivel:c.nivel, nombre:c.nombre, actual:(icanPorNivel[c.nivel] || []).length }))
        .filter(x => x.actual < 16)
    : [];

  function MesGridMultinivel({ year, month }) {
    const primer = new Date(year, month, 1);
    const celdas = [];
    const cur = new Date(primer);
    cur.setDate(1 - primer.getDay());
    for (let i = 0; i < 42; i++) { celdas.push(new Date(cur)); cur.setDate(cur.getDate()+1); }
    const nombre = primer.toLocaleDateString('es-CR',{month:'long',year:'numeric'});
    return (
      <div style={{ marginBottom:24 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:8 }}>
          <div style={{ fontFamily:'var(--f-serif)', fontSize:16, fontWeight:500, color:'var(--an-navy-ink)', textTransform:'capitalize' }}>{nombre}</div>
          {vista === 'completo' && (
            <button onClick={() => { setMesFoco({year,month}); setVista('mes'); }} className="btn btn-ghost" style={{ fontSize:11, padding:'4px 10px' }}>Ver mes →</button>
          )}
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', gap:1, marginBottom:1 }}>
          {DIAS_HDR.map(d => <div key={d} style={{ fontSize:9, fontWeight:700, textAlign:'center', color:'var(--ink-3)', padding:'3px 0', letterSpacing:'0.05em' }}>{d}</div>)}
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', gap:2 }}>
          {celdas.map((dia, idx) => {
            const iso = isoLocal(dia);
            const esMes = dia.getMonth() === month;
            const esFer = FERIADOS_CR.has(iso);
            const eventos = eventosPorFecha[iso] || [];
            const lecciones = eventos.filter(ev => ev.kind === 'lesson');
            const icans = eventos.filter(ev => ev.kind === 'ican');

            // Para ahorrar espacio visual, agrupamos las dos lecciones del mismo nivel
            // en un solo pill, pero conservamos los eventos individuales en memoria.
            const gruposLeccion = [];
            lecciones.forEach(ev => {
              let grupo = gruposLeccion.find(g => g.nivel === ev.nivel);
              if (!grupo) {
                grupo = { nivel:ev.nivel, color:ev.color, eventos:[] };
                gruposLeccion.push(grupo);
              }
              grupo.eventos.push(ev);
            });

            return (
              <div key={idx} style={{
                minHeight: vista==='completo' ? 48 : 64,
                borderRadius:5,
                padding:'4px',
                background: !esMes
                  ? 'transparent'
                  : esFer
                    ? 'color-mix(in srgb, var(--line) 25%, white)'
                    : 'var(--surface-2)',
                border:`1px solid ${!esMes?'transparent':'var(--line)'}`,
                opacity: !esMes ? 0.25 : 1,
                display:'flex',
                flexDirection:'column',
                gap:3,
                overflow:'visible',
              }}>
                <div style={{ fontSize:10, fontWeight:(gruposLeccion.length || icans.length)?700:400, color:esFer?'var(--ink-3)':'var(--ink)', lineHeight:1 }}>
                  {dia.getDate()}
                </div>

                {gruposLeccion.map((grupo, gidx) => {
                  const primero = grupo.eventos[0];
                  const ultimo = grupo.eventos[grupo.eventos.length - 1];
                  const rango = grupo.eventos.length > 1
                    ? `L${String(primero.n).padStart(2,'0')}–L${String(ultimo.n).padStart(2,'0')}`
                    : `L${String(primero.n).padStart(2,'0')}`;
                  return (
                    <button
                      type="button"
                      key={`lec-${grupo.nivel}-${gidx}`}
                      onClick={e => {
                        e.stopPropagation();
                        setLecSelec({
                          ...primero,
                          n2:grupo.eventos.length > 1 ? ultimo.n : null,
                          eventos:grupo.eventos,
                        });
                      }}
                      style={{
                        width:'100%',
                        border:0,
                        borderRadius:3,
                        padding:'2px 4px',
                        background:grupo.color,
                        color:'white',
                        fontSize:8,
                        fontWeight:800,
                        textAlign:'left',
                        lineHeight:1.25,
                        cursor:'pointer',
                        fontFamily:'inherit',
                      }}
                    >
                      {grupo.nivel.toUpperCase()} {rango}
                    </button>
                  );
                })}

                {icans.map((ev, iidx) => (
                  <div
                    key={`ican-${ev.nivel}-${ev.n}-${iidx}`}
                    title={`${ev.nombre} · I CAN ${ev.n} · ${ev.hora_inicio || ''}–${ev.hora_fin || ''}`}
                    style={{
                      width:'100%',
                      borderRadius:3,
                      padding:'2px 4px',
                      background:'#6B4FA0',
                      color:'white',
                      fontSize:8,
                      fontWeight:800,
                      lineHeight:1.25,
                    }}
                  >
                    {ev.nivel.toUpperCase()} I CAN {String(ev.n).padStart(2,'0')}
                  </div>
                ))}

                {esFer && esMes && <div style={{ fontSize:7, color:'var(--ink-3)' }}>Fer.</div>}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const mesesMostrar = vista === 'completo' ? mesesGlobal : (mesFoco ? [mesFoco] : []);
  const nNiveles = cronogramasPorNivel.length;
  const lecSelecColor = lecSelec ? lecSelec.color : nivel.color;

  return (
    <div>
      {/* Encabezado resumen */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 14px', background:`color-mix(in srgb, ${nivel.color} 6%, white)`, border:`1px solid ${nivel.color}`, borderRadius:'var(--r-md)', marginBottom:14 }}>
        <div style={{ fontSize:12, color:'var(--ink-2)' }}>
          <strong>Programa completo · {nNiveles} {nNiveles === 1 ? 'nivel' : 'niveles'}</strong>
          &nbsp;·&nbsp; <strong>{totalLecciones} lecciones</strong>
          {form.modelo==='ina' && <> + <strong>{totalIcan} I CAN</strong></>}
          {fechaIni && fechaFin && <>&nbsp;·&nbsp; {fmtCR(fechaIni)} → {fmtCR(fechaFin)}</>}
        </div>
        <div style={{ fontSize:10, color:'var(--ink-3)' }}>Clic en lección para detalles</div>
      </div>

      {/* Leyenda colores por nivel */}
      <div style={{ display:'flex', gap:14, marginBottom:12, flexWrap:'wrap' }}>
        {cronogramasPorNivel.map(c => (
          <div key={c.nivel} style={{ display:'flex', alignItems:'center', gap:6, fontSize:12 }}>
            <span style={{ width:14, height:14, borderRadius:3, background:c.color, display:'inline-block' }} />
            <span style={{ color:'var(--ink-2)', fontWeight:600 }}>{c.nombre}</span>
            <span style={{ color:'var(--ink-3)', fontSize:11 }}>· {fmtMes(c.lecciones[0].fecha)} → {fmtMes(c.lecciones[c.lecciones.length-1].fecha)}</span>
          </div>
        ))}
        {form.modelo === 'ina' && (
          <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:12 }}>
            <span style={{ width:14, height:14, borderRadius:3, background:'#6B4FA0', display:'inline-block' }} />
            <span style={{ color:'var(--ink-2)' }}>Club I CAN · {totalIcan}/{icanEsperados}</span>
          </div>
        )}
      </div>

      {form.modelo === 'ina' && icanIncompletos.length > 0 && (
        <div style={{
          marginBottom:12,
          padding:'9px 12px',
          borderRadius:'var(--r-md)',
          border:'1px solid var(--warn)',
          background:'color-mix(in srgb, var(--warn) 9%, white)',
          color:'#7A5000',
          fontSize:11,
          fontWeight:600,
        }}>
          ⚠ I CAN incompleto: {icanIncompletos.map(x => `${x.nombre} ${x.actual}/16`).join(' · ')}.
          Advertencia informativa: no bloquea la apertura del grupo.
        </div>
      )}

      {/* Toggle vista */}
      <div style={{ display:'flex', gap:8, marginBottom:14, alignItems:'center' }}>
        {[['completo','Programa completo'],['mes','Mes específico']].map(([v,l]) => (
          <button key={v} onClick={() => setVista(v)} style={{
            padding:'5px 12px', borderRadius:'var(--r-pill)',
            border:`2px solid ${vista===v?nivel.color:'var(--line)'}`,
            background: vista===v?`color-mix(in srgb, ${nivel.color} 10%, white)`:'var(--surface)',
            fontWeight: vista===v?700:500, fontSize:11, cursor:'pointer',
            color: vista===v?nivel.color:'var(--ink-2)',
          }}>{l}</button>
        ))}
        {vista === 'mes' && mesFoco && (
          <div style={{ display:'flex', gap:4, marginLeft:'auto', alignItems:'center' }}>
            <button onClick={() => setMesFoco(f => { const d=new Date(f.year,f.month-1,1); return {year:d.getFullYear(),month:d.getMonth()}; })} className="btn btn-ghost" style={{ padding:'4px 8px' }}>‹</button>
            <span style={{ fontSize:11, color:'var(--ink-2)', minWidth:120, textAlign:'center', textTransform:'capitalize' }}>
              {new Date(mesFoco.year,mesFoco.month,1).toLocaleDateString('es-CR',{month:'long',year:'numeric'})}
            </span>
            <button onClick={() => setMesFoco(f => { const d=new Date(f.year,f.month+1,1); return {year:d.getFullYear(),month:d.getMonth()}; })} className="btn btn-ghost" style={{ padding:'4px 8px' }}>›</button>
          </div>
        )}
      </div>

      <div style={{ maxHeight:460, overflowY:'auto', paddingRight:4 }}>
        {mesesMostrar.map(m => <MesGridMultinivel key={`${m.year}-${m.month}`} year={m.year} month={m.month} />)}
      </div>

      {lecSelec && (
        <div style={{ position:'fixed', inset:0, background:'rgba(10,8,20,0.5)', zIndex:400, display:'flex', alignItems:'center', justifyContent:'center' }}
          onClick={() => setLecSelec(null)}>
          <div onClick={e=>e.stopPropagation()} style={{ background:'var(--surface)', borderRadius:'var(--r-xl)', padding:28, maxWidth:420, width:'100%', boxShadow:'0 16px 60px rgba(0,0,0,0.3)' }}>
            <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:18 }}>
              <div style={{ minWidth:52, height:44, padding:'0 8px', borderRadius:'var(--r-md)', background:lecSelecColor, display:'flex', alignItems:'center', justifyContent:'center', color:'white', fontWeight:700, fontSize:15 }}>
                {lecSelec.n2
                  ? `${String(lecSelec.n).padStart(2,'0')}–${String(lecSelec.n2).padStart(2,'0')}`
                  : String(lecSelec.n).padStart(2,'0')}
              </div>
              <div>
                <div style={{ fontSize:10, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--ink-3)' }}>
                  {lecSelec.nivel?.toUpperCase()} · {lecSelec.n2 ? `Lecciones ${lecSelec.n}–${lecSelec.n2}` : `Lección ${lecSelec.n}`}
                </div>
                <div style={{ fontFamily:'var(--f-serif)', fontSize:18, fontWeight:500 }}>
                  {lecSelec.n2 ? 'Bloques del día' : (TLBL_FALLBACK[lecSelec.tipo] || 'Clase regular')}
                </div>
                <div style={{ fontSize:11, color:'var(--ink-3)', marginTop:2 }}>{lecSelec.nombre}</div>
              </div>
            </div>
            <div style={{ fontSize:13, color:'var(--ink-2)', padding:'10px 12px', background:'var(--surface-2)', borderRadius:'var(--r-md)', marginBottom:14 }}>
              {fmtCR(lecSelec.fecha)}
            </div>

            {(lecSelec.eventos || [lecSelec]).map(ev => (
              <div key={ev.n} style={{ padding:'9px 10px', border:'1px solid var(--line)', borderRadius:'var(--r-sm)', marginBottom:8 }}>
                <div style={{ display:'flex', justifyContent:'space-between', gap:8, fontSize:11, fontWeight:700, color:'var(--ink-2)' }}>
                  <span>Lección {ev.n} · {TLBL_FALLBACK[ev.tipo] || 'Clase regular'}</span>
                  {(ev.hora_inicio || ev.hora_fin) && <span style={{ fontFamily:'var(--f-mono)', fontSize:10 }}>{ev.hora_inicio}–{ev.hora_fin}</span>}
                </div>
                {ev.nivel === 'b1' && (
                  <div style={{ fontSize:10.5, color:'var(--ink-3)', marginTop:4 }}>
                    {SYLLABUS_BASICO_I_DATA[ev.n] || 'Contenido según plan de estudios'}
                  </div>
                )}
              </div>
            ))}

            <button onClick={() => setLecSelec(null)} className="btn btn-ghost" style={{ width:'100%', marginTop:4 }}>← Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}

// Contenido simplificado de lecciones
const SYLLABUS_BASICO_I_DATA = {
  1:'U1 · Alfabeto y saludos',2:'U1 · Presentaciones',3:'U2 · Objetos y posesivos',
  4:'U2 · Progress Check U1–U2',5:'U3 · Ciudades y países',6:'U3 · Personalidad',
  7:'U4 · Ropa y colores',8:'U4 · Progress Check U3–U4',10:'U5 · La hora',
  11:'U5 · Rutinas y frecuencia',12:'U6 · De compras',13:'U6 · Progress Check U5–U6',
  14:'U7 · Planes de fin de semana',15:'U7 · Tareas y ocio',16:'U8 · Progress Check U7–U8',
  19:'U9 · Comida y hábitos',20:'U10 · Rutinas',21:'U10 · Present simple',
  22:'U11 · Ubicaciones',23:'U12 · Can/can\'t',24:'U12 · Progress Check',
  26:'U13 · Planes futuros',27:'U14 · Past simple',28:'U14 · Progress Check',
  29:'U15 · Lugares de origen',30:'U16 · Must/mustn\'t',
};

// ─────────────────────────────────────────────────────────────────────────
// PASO 6 — Resumen y confirmación
// ─────────────────────────────────────────────────────────────────────────
function Step6({ form, nivel, nCuotas, matFinal, cuotasFinal, totalNivel, totalPrograma, descuento, onConfirm, grupos, docentesActivos, selectedBeca }) {
  const docente = (docentesActivos||[]).find(d => d.id === form.docente);
  const { code } = generarCodigoGrupo(form, grupos);
  const becaLabel = selectedBeca?.kind === 'none' ? 'Sin beca' : `${selectedBeca?.nombre || 'Beca'} ${selectedBeca?.pct_resumen ? `${selectedBeca.pct_resumen}%` : ''}`.trim();
  const cr = form.cronograma;

  return (
    <div>
      {/* Código autogenerado */}
      <div style={{
        padding:'20px 24px', marginBottom:20,
        background:'linear-gradient(135deg, var(--an-navy) 0%, #1A3E75 100%)',
        borderRadius:'var(--r-lg)', color:'white', position:'relative', overflow:'hidden',
      }}>
        <div style={{ position:'absolute', right:-20, top:-20, width:120, height:120, borderRadius:'50%', background: nivel.color, opacity:0.2 }} />
        <div style={{ fontSize:10, fontWeight:700, letterSpacing:'0.18em', textTransform:'uppercase', opacity:0.75 }}>Código del grupo asignado</div>
        <div style={{ fontFamily:'var(--f-mono)', fontSize:42, fontWeight:700, letterSpacing:'0.04em', marginTop:4 }}>{code}</div>
        <div style={{ fontSize:12, opacity:0.8 }}>Listo para recibir estudiantes al confirmar</div>
      </div>

      {/* Tarjeta resumen */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:20 }}>
        {[
          ['Modelo', form.modelo==='ina' ? 'Con INA · 128h' : 'Sin INA · 96h'],
          ['Nivel', `${nivel.emoji} ${nivel.nombre}`],
          ['Modalidad', form.modalidad==='super_intensivo' ? 'Súper Intensivo (2 cuotas)' : 'Intensivo (4 cuotas)'],
          ['Docente', docente?.nombre || '—'],
          ['Horario', horarioDisplayGrupo(form)],
          ['Fecha inicio', form.fechaInicio ? fmtCR(parseDateLocal(form.fechaInicio)) : '—'],
          ['Fin estimado', cr.length ? fmtCR(cr[cr.length-1].fecha) : '—'],
          ['Capacidad', `${form.capacidad} estudiantes`],
          ['Entrega', form.entrega],
          ['Beca', becaLabel],
          ['Precio cuota', fmtMoney(form.cuota)],
          ['Precio matrícula', form.matriculaObligatoria ? fmtMoney(form.matricula) : 'Opcional'],
          ['Disponible inscripción', form.disponibleInscripcion ? 'Sí — aparece en formulario' : 'No — solo admin'],
        ].map(([k,v],i) => (
          <div key={i} style={{ padding:'10px 14px', background:'var(--surface-2)', borderRadius:'var(--r-md)', borderLeft:`4px solid ${nivel.color}` }}>
            <div style={{ fontSize:10, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--ink-3)' }}>{k}</div>
            <div style={{ fontSize:14, fontWeight:600, color:'var(--ink)', marginTop:3 }}>{v}</div>
          </div>
        ))}
      </div>

      {/* Precios */}
      <div className="card" style={{ marginBottom:20 }}>
        <div className="card-h">
          <div className="card-title" style={{ fontSize:16 }}>Estructura de precios</div>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:12 }}>
          <PrecioBox label={`Matrícula${!form.matriculaObligatoria?' (opcional)':''}`}
            base={form.matricula} final={form.matriculaObligatoria ? matFinal : 0}
            desc={descuento} color={nivel.color} />
          <PrecioBox label={`Cuotas ×${nCuotas}`}
            base={form.cuota*nCuotas} final={cuotasFinal}
            desc={descuento} color={nivel.color} />
          <PrecioBox label="Certificado (opcional)"
            base={form.certificado} final={form.certificado}
            desc={0} color={nivel.color} muted />
        </div>
        {form.toeic && (
          <div style={{ marginTop:10, fontSize:12, color:'var(--ink-2)', padding:'8px 12px', background:'var(--surface-2)', borderRadius:8 }}>
            + TOEIC: <strong>{fmtMoney(form.toeicMonto)}</strong>
          </div>
        )}
        <div style={{ marginTop:14, paddingTop:14, borderTop:'2px solid var(--line)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div style={{ fontSize:13, color:'var(--ink-2)' }}>Total por nivel</div>
          <div style={{ fontFamily:'var(--f-serif)', fontSize:28, fontWeight:500, color: nivel.color }}>{fmtMoney(totalNivel)}</div>
        </div>
      </div>

      {/* Cronograma */}
      <div style={{
        padding:'12px 16px', background:'color-mix(in srgb, var(--ok) 8%, white)',
        border:'1px solid var(--ok)', borderRadius:'var(--r-md)', marginBottom:20,
        display:'flex', alignItems:'center', gap:12,
      }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
        <div>
          <strong style={{ color:'var(--ok)' }}>Cronograma confirmado · 32 lecciones</strong>
          <span style={{ fontSize:12, color:'var(--ink-2)', marginLeft:8 }}>
            {cr.length ? `Del ${fmtMes(cr[0].fecha)} al ${fmtCR(cr[cr.length-1].fecha)}` : ''}
          </span>
        </div>
      </div>

      {/* Confirmación */}
      <label style={{
        display:'flex', gap:14, padding:'16px 18px',
        border:`2px solid ${form.confirmado ? 'var(--ok)' : 'var(--line)'}`,
        borderRadius:'var(--r-md)', cursor:'pointer',
        background: form.confirmado ? 'color-mix(in srgb, var(--ok) 5%, white)' : 'var(--surface)',
        transition:'all .2s',
      }}>
        <input type="checkbox" checked={form.confirmado} onChange={onConfirm} style={{ width:20, height:20, marginTop:1, accentColor:'var(--ok)' }} />
        <div>
          <div style={{ fontWeight:700, fontSize:14, color:'var(--ink)' }}>
            He revisado y confirmo la apertura de este grupo
          </div>
          <div style={{ fontSize:12, color:'var(--ink-2)', marginTop:3 }}>
            Al confirmar, el grupo <strong>{code}</strong> quedará activo y disponible para matrícula de estudiantes.
          </div>
        </div>
      </label>
    </div>
  );
}

function PrecioBox({ label, base, final, desc, color, muted }) {
  const hayDesc = desc > 0 && !muted;
  return (
    <div style={{ padding:'12px 14px', background:'var(--surface-2)', borderRadius:'var(--r-md)', opacity: muted ? 0.7 : 1 }}>
      <div style={{ fontSize:10, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--ink-3)', marginBottom:4 }}>{label}</div>
      {hayDesc && <div style={{ fontSize:11, textDecoration:'line-through', color:'var(--ink-3)', fontFamily:'var(--f-mono)' }}>{fmtMoney(base)}</div>}
      <div style={{ fontFamily:'var(--f-mono)', fontWeight:700, fontSize:18, color: hayDesc ? 'var(--ok)' : color || 'var(--ink)', letterSpacing:'-0.02em' }}>
        {fmtMoney(final)}
      </div>
      {hayDesc && <div style={{ fontSize:10, color:'var(--ok)', fontWeight:700 }}>−{Math.round(desc*100)}%</div>}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// UI PRIMITIVES
// ─────────────────────────────────────────────────────────────────────────
function SectionTitle({ children, error }) {
  return (
    <div style={{ fontSize:10, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase',
      color: error ? 'var(--danger)' : 'var(--an-granate)', marginBottom:10, marginTop:4 }}>
      {children}{error && <span style={{ textTransform:'none', letterSpacing:0, fontWeight:400, marginLeft:8 }}>{error}</span>}
    </div>
  );
}
function ErrMsg({ children }) {
  return <div style={{ fontSize:11, color:'var(--danger)', marginTop:-6, marginBottom:10 }}>{children}</div>;
}
function MontoInput({ value, onChange, label }) {
  return (
    <div style={{ marginBottom:8 }}>
      {label && <div style={{ fontSize:11, fontWeight:600, color:'var(--ink-2)', marginBottom:4 }}>{label}</div>}
      <div style={{ display:'flex', alignItems:'center', background:'var(--surface)', border:'1px solid var(--line)', borderRadius:'var(--r-md)', overflow:'hidden' }}>
        <span style={{ padding:'10px 12px', background:'var(--bg-deep)', color:'var(--ink-3)', fontSize:13, fontWeight:700, borderRight:'1px solid var(--line)' }}>₡</span>
        <input type="number" value={value} onChange={e => onChange(Number(e.target.value))}
          style={{ flex:1, border:'none', outline:'none', padding:'10px 12px', fontFamily:'var(--f-mono)', fontSize:14, background:'transparent' }} />
      </div>
    </div>
  );
}
function Toggle({ value, onChange, color }) {
  return (
    <div onClick={() => onChange(!value)} style={{
      width:36, height:20, borderRadius:10,
      background: value ? (color||'var(--ok)') : 'var(--line-2)',
      position:'relative', cursor:'pointer', transition:'background .15s', flexShrink:0,
    }}>
      <div style={{
        position:'absolute', top:2, left: value ? 18 : 2, width:16, height:16,
        borderRadius:'50%', background:'white', boxShadow:'0 1px 3px rgba(0,0,0,0.2)', transition:'left .15s',
      }} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// AdminGruposView — tabla + botón que abre wizard
// ─────────────────────────────────────────────────────────────────────────
function AdminGruposView() {
  const { data, loading, error, refetch } = useAdminDashboard();
  const [showWizard, setShowWizard] = React.useState(false);
  const [showBecaWizard, setShowBecaWizard] = React.useState(false);
  const [newGroupCode, setNewGroupCode] = React.useState(null);
  const [becaDestacada, setBecaDestacada] = React.useState(null);
  const [toast, setToast] = React.useState(null);

  const handleCrear = (code) => { setNewGroupCode(code); refetch(); };
  const showToast = (t) => {
    const msg = typeof t === 'string' ? t : t.msg;
    const tipo = typeof t === 'string' ? 'ok' : (t.tipo || 'ok');
    setToast({ msg, tipo, ts: Date.now() });
    setTimeout(() => setToast(cur => (cur && cur.ts ? null : cur)), 3600);
  };

  if (error)   return <ErrorState message={error} onRetry={() => location.reload()} />;
  if (loading) return <LoadingState title="Cargando datos…" />;
  const grupos = data?.grupos || [];

  return (
    <div>
      <PageHeader
        kicker="Operación"
        title={<>Grupos y <em>becas</em></>}
        sub="Apertura de grupos y gestión de becas"
        right={
          <div className="bk-actions-row">
            <button className="btn btn-ghost" onClick={() => setShowWizard(true)}>
              <Icon name="plus" size={14} className="" /> Abrir nuevo grupo
            </button>
            <button className="btn btn-primary" onClick={() => setShowBecaWizard(true)}>
              <Icon name="plus" size={14} className="" /> Crear beca
            </button>
          </div>
        }
      />

      {newGroupCode && (
        <div style={{
          padding:'14px 18px', marginBottom:20,
          background:'color-mix(in srgb, var(--ok) 8%, white)',
          border:'1px solid var(--ok)', borderRadius:'var(--r-md)',
          display:'flex', alignItems:'center', gap:12,
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
          <div>
            <strong style={{ color:'var(--ok)' }}>¡Grupo {newGroupCode} creado!</strong>
            <span style={{ fontSize:12, color:'var(--ink-2)', marginLeft:8 }}>Activo y disponible para matrículas.</span>
          </div>
          <button onClick={() => setNewGroupCode(null)} style={{ marginLeft:'auto', background:'none', border:'none', color:'var(--ink-3)', cursor:'pointer', fontSize:18 }}>×</button>
        </div>
      )}

      {/* Gestión de becas (Fase 3.8) */}
      <window.BecasTabla destacada={becaDestacada} onToast={showToast} />

      <p className="bk-redirect-note">
        Para ver grupos activos usá <em>Calendario</em>. Para ver estudiantes por grupo usá <em>Estudiantes</em>.
      </p>
      <p className="bk-soon">Funcionalidades avanzadas de grupos próximamente.</p>

      {showWizard && (
        <WizardCrearGrupo
          grupos={grupos}
          onClose={() => setShowWizard(false)}
          onCrear={handleCrear}
        />
      )}
      {showBecaWizard && (
        <window.WizardCrearBeca
          onClose={() => setShowBecaWizard(false)}
          onToast={showToast}
          onCreada={(id) => { setShowBecaWizard(false); setBecaDestacada(id); setTimeout(() => setBecaDestacada(null), 4000); }}
        />
      )}

      {toast && (
        <div style={{
          position:'fixed', bottom:24, right:24, zIndex:1400,
          background: toast.tipo === 'err' ? '#7A1F15' : '#1E4D2B', color:'#fff',
          padding:'12px 16px', borderRadius:10, boxShadow:'0 12px 32px rgba(0,0,0,0.3)',
          fontSize:13, fontWeight:600, maxWidth:380,
        }}>{toast.msg}</div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// VISTAS EXISTENTES — sin cambios
// ─────────────────────────────────────────────────────────────────────────

function AdminKpiCardF98({ label, value, hint, tone='navy', icon='chart' }) {
  return <div className={`admin-kpi-card admin-kpi-${tone}`}>
    <div className="admin-kpi-top">
      <span className="admin-kpi-label">{label}</span>
      <span className="admin-kpi-icon"><Icon name={icon} size={18} /></span>
    </div>
    <div className="admin-kpi-value">{value}</div>
    <div className="admin-kpi-hint">{hint}</div>
  </div>;
}

function AdminEmptyStateF98({ text }) {
  return <div className="admin-empty-state">{text}</div>;
}

function AdminStudentHistoryCardF98({ active=0, historical=0 }) {
  const activeN=Math.max(0,Number(active)||0);
  const historicalN=Math.max(activeN,Number(historical)||0);
  const pct=historicalN?Math.round((activeN/historicalN)*100):0;
  return <section className="admin-kpi-card admin-kpi-students admin-kpi-navy" aria-label="Estudiantes activos e inscritos históricos">
    <div className="admin-kpi-top"><span className="admin-kpi-label">Estudiantes activos · inscritos</span><span className="admin-kpi-icon"><Icon name="profile" size={18}/></span></div>
    <div className="admin-students-layout">
      <div className="admin-students-active">
        <strong>{activeN}</strong>
        <span>Activos ahora</span>
        <small>{pct}% del historial continúa activo</small>
      </div>
      <div className="admin-students-ring" style={{'--student-active-pct':`${pct}%`}}>
        <div><strong>{historicalN}</strong><span>INSCRITOS</span></div>
      </div>
    </div>
    <div className="admin-kpi-footnote">Histórico único en DATOS vs. estudiantes CA en grupos y niveles en curso.</div>
  </section>;
}

function AdminActiveGroupsCardF98({ total=0, levels=[] }) {
  return <section className="admin-kpi-card admin-kpi-groups admin-kpi-gold" aria-label="Grupos activos por nivel">
    <div className="admin-kpi-top"><span className="admin-kpi-label">Grupos activos</span><span className="admin-kpi-icon"><Icon name="roster" size={18}/></span></div>
    <div className="admin-groups-total">{Number(total)||0}</div>
    <div className="admin-groups-levels">
      {levels.map(x=><div key={x.id} className="admin-groups-level-item">
        <i style={{borderColor:x.color,background:`color-mix(in srgb, ${x.color} 12%, white)`}} />
        <span>{x.nombre}</span>
        <strong>{x.grupos}</strong>
      </div>)}
    </div>
  </section>;
}

function AdminDashboard({ setActive }) {
  const { data, loading, error } = useAdminDashboard();
  const { novedades, ultimoSync, resumen: conapeResumen } = useNovedadesConape();
  const usr = useUsuario();
  const saludoAdmin = nombreAmable(usr?.nombre || '');
  const esSuperadmin = String(usr?.rol || '').toLowerCase() === 'superadmin';
  const adminPreview = adminPreviewMode();
  const [syncing, setSyncing] = React.useState(false);
  const handleSyncConape = async () => {
    if (adminPreview) { alert('Modo demostración: esta vista es solo lectura. No se enviaron cambios.'); return; }
    setSyncing(true);
    try {
      const r = await postCampus('sincronizarCONAPE');
      if (r.ok) window.location.reload();
      else { alert(adminViewsSafeUserError(r, 'No se pudo sincronizar CONAPE.', 'sincronizarCONAPE')); setSyncing(false); }
    } catch (e) {
      alert(adminViewsSafeUserError(e, 'No se pudo sincronizar CONAPE.', 'sincronizarCONAPE'));
      setSyncing(false);
    }
  };
  if (error)   return <ErrorState message={error} onRetry={() => location.reload()} />;
  if (loading) return <LoadingState title="Cargando panel institucional…" subtitle="Consultando APOLLO, CAMPUS_OPERATIVO y CONAPE" />;

  const k       = data?.kpis    || {};
  const grupos  = data?.gruposActivos || data?.grupos || [];
  const alertas = data?.alertas || [];
  const fmtMoney2 = (n) => {
    if (n == null || isNaN(n)) return '—';
    if (n >= 1_000_000) return '₡' + (n/1_000_000).toFixed(1) + 'M';
    if (n >= 1_000) return '₡' + (n/1_000).toFixed(0) + 'K';
    return '₡' + Number(n).toLocaleString('es-CR');
  };
  const altas = alertas.filter(a => a.level === 'high').length;
  const medias = alertas.filter(a => a.level === 'med').length;

  const nivelOrden = ['b1','b2','i1','i2'];
  const nivelStats = nivelOrden.map(id => {
    const meta = NIVEL_META[id];
    const filas = grupos.filter(g => String(g.nivelId || '').toLowerCase() === id);
    return {
      id,
      nombre: meta?.nombre || id.toUpperCase(),
      color: meta?.color || 'var(--an-navy)',
      grupos: filas.length,
      estudiantes: filas.reduce((sum, g) => sum + (Number(g.estudiantes) || 0), 0),
    };
  });
  const totalNivelEst = nivelStats.reduce((sum, x) => sum + x.estudiantes, 0);

  const docentes = buildDocentesActivos(grupos)
    .map(d => ({ ...d, estudiantes: d.grupos.reduce((sum, item) => {
      const g = grupos.find(row => row.code === item.code);
      return sum + (Number(g?.estudiantes) || 0);
    }, 0) }))
    .sort((a,b) => b.grupos.length - a.grupos.length || a.nombre.localeCompare(b.nombre, 'es'));

  const quickActions = [
    ['supervision','bell','Supervisión','Clases, pendientes y seguimiento'],
    ['calendario_grupo','calendar','Calendario académico','Grupos, lecciones e I CAN'],
    ['matriculas','graduation','Matrículas','Admisión y movimientos'],
    ['solicitudes','card','Solicitudes','Casos administrativos pendientes'],
  ];

  return <div className="admin-dashboard-unified">
    <PageHeader
      kicker="Control institucional"
      title={<>{esSuperadmin ? 'Panel ' : 'Panel '}<em>{esSuperadmin ? 'Super Admin' : 'Administrativo'}</em></>}
      right={<button className="btn btn-primary admin-sync-btn" onClick={handleSyncConape} disabled={syncing || adminPreview} title={adminPreview ? 'Modo demostración: solo lectura' : ''}>{syncing ? 'Sincronizando…' : 'Sincronizar CONAPE'}</button>}
    />

    <div className="admin-summary-strip">
      <strong>Resumen de estadísticas</strong>
      <div className="admin-summary-meta">
        <span><i className="admin-live-dot" /> Datos en vivo</span>
        <span>Actualizado: {new Date().toLocaleDateString('es-CR',{day:'2-digit',month:'short',year:'numeric'})}</span>
        {ultimoSync && <span>CONAPE: {ultimoSync}</span>}
      </div>
    </div>

    <div className="admin-kpi-grid admin-kpi-grid-dashboard">
      <AdminStudentHistoryCardF98 active={k.activos} historical={k.totalEstudiantes}/>
      <AdminActiveGroupsCardF98 total={k.grupos ?? grupos.length} levels={nivelStats}/>
      <AdminKpiCardF98 label="Docentes activos" value={k.docentes ?? docentes.length} hint={`${docentes.reduce((s,d)=>s+d.grupos.length,0)} asignaciones en grupos activos`} tone="green" icon="graduation" />
      <AdminKpiCardF98 label="Ingreso mensual" value={fmtMoney2(k.ingresoMes)} hint={`${fmtMoney2(k.ingresoTotal)} acumulado en PAGOS_CAMPUS`} tone="red" icon="payments" />
    </div>

    <section className="admin-quick-actions" aria-label="Acciones rápidas">
      {quickActions.map(([id,icon,title,detail]) => <button key={id} type="button" onClick={() => setActive(id)} className="admin-quick-card">
        <span className="admin-quick-icon"><Icon name={icon} size={20} /></span>
        <span><strong>{title}</strong><small>{detail}</small></span>
        <span className="admin-quick-arrow">→</span>
      </button>)}
    </section>

    <div className="admin-dashboard-grid">
      <section className="card admin-panel-card">
        <div className="card-h admin-card-header">
          <div>
            <div className="admin-card-eyebrow">Operación</div>
            <div className="card-title">Alertas institucionales</div>
          </div>
          <div className="admin-alert-summary">
            <span className="admin-alert-high">{altas} altas</span>
            <span className="admin-alert-med">{medias} medias</span>
          </div>
        </div>
        <div className="admin-alert-list">
          {!alertas.length && <AdminEmptyStateF98 text="No hay alertas operativas en este momento." />}
          {alertas.slice(0,8).map((a,i) => <div key={i} className={`admin-alert-row admin-alert-${a.level || 'low'}`}>
            <span className="admin-alert-icon"><Icon name="bell" size={18} /></span>
            <div className="admin-alert-copy"><strong>{a.title}</strong><span>{a.detail}</span></div>
            <button className="btn btn-ghost" onClick={() => setActive('supervision')}>Revisar</button>
          </div>)}
        </div>
      </section>

      <section className="card admin-panel-card">
        <div className="card-h admin-card-header">
          <div>
            <div className="admin-card-eyebrow">Financiamiento</div>
            <div className="card-title">CONAPE</div>
          </div>
          <button className="btn btn-ghost" onClick={() => setActive('conape_cobranza')}>Abrir módulo →</button>
        </div>
        <div className="admin-conape-metrics">
          <div><span>Total</span><strong>{conapeResumen.total ?? '—'}</strong></div>
          <div><span>Sin vincular</span><strong>{conapeResumen.sinVincular || 0}</strong></div>
          <div><span>Sin desembolso</span><strong>{conapeResumen.sinDesembolso || 0}</strong></div>
        </div>
        <div className="admin-conape-list">
          {!novedades.length && <AdminEmptyStateF98 text="Sin novedades desde la última sincronización." />}
          {novedades.slice(0,6).map((n,i) => <div key={i} className="admin-conape-row">
            <div><strong>{n.nombre}</strong><span>{n.grupo || 'Sin grupo'} · Cédula {n.cedula}</span></div>
            <small>Desembolso {n.desembolso} · {n.periodo}</small>
          </div>)}
        </div>
      </section>
    </div>

    <div className="admin-dashboard-grid admin-dashboard-grid-secondary">
      <section className="card admin-panel-card">
        <div className="card-h admin-card-header">
          <div><div className="admin-card-eyebrow">Académico</div><div className="card-title">Distribución por nivel</div></div>
          <button className="btn btn-ghost" onClick={() => setActive('grupos')}>Ver grupos →</button>
        </div>
        <div className="admin-level-list">
          {nivelStats.map(x => {
            const pct = totalNivelEst > 0 ? Math.round((x.estudiantes / totalNivelEst) * 100) : 0;
            return <div key={x.id} className="admin-level-row">
              <div className="admin-level-line"><span><i style={{background:x.color}} />{x.nombre}</span><strong>{x.estudiantes}</strong></div>
              <div className="admin-level-meta"><span>{x.grupos} grupos</span><span>{pct}% de estudiantes activos</span></div>
              <div className="admin-level-track"><span style={{width:`${pct}%`,background:x.color}} /></div>
            </div>;
          })}
        </div>
      </section>

      <section className="card admin-panel-card">
        <div className="card-h admin-card-header">
          <div><div className="admin-card-eyebrow">Equipo académico</div><div className="card-title">Carga docente actual</div></div>
          <button className="btn btn-ghost" onClick={() => setActive('supervision')}>Supervisar →</button>
        </div>
        <div className="admin-teacher-list">
          {!docentes.length && <AdminEmptyStateF98 text="No hay docentes activos asignados." />}
          {docentes.slice(0,7).map((d,i) => <div key={d.nombre} className="admin-teacher-row">
            <span className="admin-teacher-avatar">{d.nombre.split(' ').slice(0,2).map(w=>w[0]).join('').toUpperCase()}</span>
            <div><strong>{d.nombre}</strong><span>{d.grupos.length} grupo{d.grupos.length===1?'':'s'} · {d.estudiantes} estudiantes</span></div>
            <span className="admin-teacher-rank">{i+1}</span>
          </div>)}
        </div>
      </section>
    </div>
  </div>;
}

function FinanzasView() {
  return (
    <div>
      <PageHeader kicker="Contabilidad" title={<>Panel <em>Financiero</em></>} sub="Ingresos, cobros pendientes y proyección del período" right={<button className="btn btn-ghost"><Icon name="download" size={14} className="" /> Exportar</button>} />
      <div className="grid-4" style={{ marginBottom:24 }}>
        <Stat label="Ingresos Abr" num="24.1" suffix="M" sub="↑ 12% vs. Mar" subTone="ok" pct={92} color="var(--ok)" />
        <Stat label="Por cobrar" num="2.8" suffix="M" sub="34 facturas" subTone="warn" pct={12} color="var(--warn)" />
        <Stat label="Proyectado May" num="25.5" suffix="M" sub="Base: renovaciones" pct={98} color="var(--an-navy)" />
        <Stat label="Morosidad" num="3" suffix="%" sub="Bajo" subTone="ok" pct={3} color="var(--an-granate)" />
      </div>
      <div className="card"><div className="card-h"><div className="card-title">Ingresos mensuales</div></div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(6, 1fr)', gap:12, alignItems:'flex-end', height:200, paddingTop:20 }}>
          {[{m:'Nov',v:18.2},{m:'Dic',v:19.8},{m:'Ene',v:20.1},{m:'Feb',v:22.6},{m:'Mar',v:21.5},{m:'Abr',v:24.1,cur:true}].map((b,i) => {
            const h=(b.v/25)*100;
            return <div key={i} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:8, height:'100%', justifyContent:'flex-end' }}>
              <div style={{ fontSize:11, fontWeight:700, fontFamily:'var(--f-mono)' }}>{b.v}M</div>
              <div style={{ width:'100%', maxWidth:60, height:`${h}%`, background: b.cur ? 'linear-gradient(to top, var(--an-granate), var(--an-red))' : 'var(--an-navy)', borderRadius:'6px 6px 0 0', minHeight:20 }} />
              <div style={{ fontSize:11, color:'var(--ink-3)', fontWeight:600 }}>{b.m}</div>
            </div>;
          })}
        </div>
      </div>
    </div>
  );
}

function AdminPlaceholderView({ title }) {
  return (
    <div>
      <PageHeader kicker="En desarrollo" title={<>{title}</>} sub="Este módulo está en construcción." />
      <div className="card" style={{ textAlign:'center', padding:60, borderStyle:'dashed' }}>
        <div style={{ fontSize:48, marginBottom:12 }}>⚙️</div>
        <div style={{ fontFamily:'var(--f-serif)', fontSize:22, fontWeight:500, color:'var(--an-navy-ink)' }}>Próximamente</div>
      </div>
    </div>
  );
}

Object.assign(window, { AdminDashboard, AdminPerfilView, AdminGruposView, FinanzasView, AdminPlaceholderView });
