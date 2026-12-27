// F98.4-Z6-O · Cuatrimestre muestra el periodo completo real
// Base preservada: F98.4-Z6-H · Asistencia inteligente: TOTAL / SOLO LECCIONES / SOLO I CAN
// F98.4-O_20260625_FIX_MIS_GRUPOS_LABELSTYLE_CIERRE_LECCION
// F92.7_20260620_DRAWER_DOCENTE_ESTADO_SEGURO
// F89_20260620_ACCESO_EXAMENES_Y_AVISO_CIERRE
// F86_20260619_DOCENTE_ETIQUETAS_Y_APLICACION_ORAL
// CALGRUPO_F82_20260619_MIS_GRUPOS_SEMANA_PROXIMA_LECCION_DRAWER
/* global React, Icon, Chip, Stat, PageHeader */

// ─────────────────────────────────────────────────────────────────────────
// TEACHER VIEWS — conectado a Apps Script real
// ─────────────────────────────────────────────────────────────────────────

// URL del Apps Script: fuente única en data.jsx → window.APPS_SCRIPT_URL
const SCRIPT_URL_TV = window.APPS_SCRIPT_URL;

function teacherSessionSafeUserError(raw, fallback, context = '') {
  const msg = String(raw == null ? '' : raw).trim();
  if (!msg) return fallback;
  if (msg === 'sesion_expirada') return 'Tu sesión expiró. Ingresá nuevamente.';
  const technicalCode = /^[a-z0-9.-]+(?:_[a-z0-9.-]+)+$/i.test(msg);
  const technicalText = /apps?\s*script|backend|endpoint|stack|exception|trace|typeerror|referenceerror|syntaxerror|rangeerror|networkerror|network_error|failed to fetch|network request failed|<html|\bjson\b|\btoken\b|unauthorized|forbidden|internal server|http\s*\d{3}|status\s*\d{3}|respuesta inv[aá]lida|apollo\.|getDocente|getAsistencia|getFechas|getEstudiantes|sec00|policy_unbound/i.test(msg);
  if (technicalCode || technicalText) {
    console.warn('[TeacherSession] Detalle técnico oculto al docente.', { context, error: msg });
    return fallback;
  }
  return msg;
}

// FIX-ADMIN-CORE-POST-001: lecturas sensibles vía POST text/plain (token en body).
async function postTeacher(fn, payload = {}, timeoutMs = 30000) {
  const token = window.getSessionToken ? window.getSessionToken() : '';
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const res = await fetch(`${SCRIPT_URL_TV}?fn=${encodeURIComponent(fn)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ fn, token, ...payload }),
      signal: controller ? controller.signal : undefined,
    });
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; }
    catch (_) { throw new Error(`Respuesta inválida del backend en ${fn}.`); }
    if (!res.ok) throw new Error((data && (data.error || data.mensaje)) || `HTTP ${res.status}`);
    return data;
  } catch (e) {
    if (e && e.name === 'AbortError') throw new Error(`El backend tardó demasiado en responder (${fn}).`);
    throw e;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

// F80: el panel consolidado es la ruta principal. Si falla, usamos las rutas
// estables anteriores para que el docente no quede atrapado en un spinner.
async function cargarPanelDocenteF80(codGrupo, nivel) {
  try {
    const r = await postTeacher('getDocenteGrupoPanelF80', { cod_grupo:codGrupo, nivel }, 45000);
    if (r && r.ok) return r;
    throw new Error((r && (r.error || r.mensaje)) || 'Panel consolidado no disponible.');
  } catch (primaryError) {
    const calls = await Promise.allSettled([
      postTeacher('getEstudiantesParaCierre', { cod_grupo:codGrupo, nivel }, 30000),
      postTeacher('getAsistenciaGrupoCompleta', { cod_grupo:codGrupo, nivel }, 30000),
      postTeacher('getFechasGrupo', { cod_grupo:codGrupo, nivel, riel:'curso' }, 30000),
      postTeacher('getFechasGrupo', { cod_grupo:codGrupo, nivel, riel:'ican' }, 30000),
      postTeacher('getAsistenciaDetalleGrupoF77', { cod_grupo:codGrupo, nivel }, 30000),
      postTeacher('getDocenteSesionClaseF77', { cod_grupo:codGrupo, nivel }, 30000),
    ]);
    const value = (i) => calls[i].status === 'fulfilled' ? calls[i].value : null;
    const rEst=value(0), rAsis=value(1), rCurso=value(2), rIcan=value(3), rDet=value(4), rSesion=value(5);
    if (!rEst || !rEst.ok) throw primaryError;
    const lecciones = [
      ...((rCurso&&rCurso.ok&&Array.isArray(rCurso.lecciones)?rCurso.lecciones:[]).map(l=>({...l,riel:'curso'}))),
      ...((rIcan&&rIcan.ok&&Array.isArray(rIcan.lecciones)?rIcan.lecciones:[]).map(l=>({...l,riel:'ican',tipo:'ICAN'}))),
    ].sort(tvLessonSortF97);
    const today = new Date().toISOString().slice(0,10);
    const leccionHoy = lecciones.find(l => String(l.fecha || '') === today && String(l.estado || '').toUpperCase() !== 'FERIADO') || null;
    const asistencia = rAsis && rAsis.ok ? (rAsis.asistencia || {}) : {};
    const vals = Object.values(asistencia).map(v => Number(v && v.pct)).filter(Number.isFinite);
    return {
      ok:true,
      version:'F80_FALLBACK',
      parcial:true,
      estudiantes:rEst.estudiantes || [],
      total_ca:(rEst.estudiantes || []).filter(e=>String(e.estatus||'').toUpperCase()==='CA').length,
      total_matriculados:(rEst.estudiantes || []).length,
      lecciones,
      leccion_hoy:leccionHoy,
      cerradas:lecciones.filter(l => String(l.estado || '').toUpperCase() === 'CERRADA').length,
      asistencia,
      asistencia_detalle:rDet && rDet.ok ? (rDet.detalle || {}) : {},
      comentarios:rDet && rDet.ok ? (rDet.comentarios || {}) : {},
      ican:rDet && rDet.ok ? (rDet.ican || {}) : {},
      notas:{},
      promedio_grupo:null,
      estudiantes_con_notas:0,
      promedio_asistencia:vals.length ? Math.round(vals.reduce((a,b)=>a+b,0)/vals.length) : null,
      sesion_clase:rSesion && rSesion.ok ? (rSesion.sesion || null) : null,
      advertencia:'Se cargó el panel básico porque el resumen consolidado no respondió.'
    };
  }
}

// ── Lección sugerida según fecha de inicio + días de clase ──────────────
function calcularLeccionSugerida(startDate, diasCode) {
  if (!startDate) return '';
  const inicio = new Date(startDate);
  inicio.setHours(0,0,0,0);
  const hoy = new Date();
  hoy.setHours(0,0,0,0);
  if (hoy < inicio) return '1';

  // Días de clase según código (0=Dom, 1=Lun, ..., 6=Sáb)
  const diasMap = {
    'LM': [1,3], 'KJ': [2,4], 'LJ': [1,2,3,4], 'L4': [1,2,3,4],
    'SA': [6],   'LM94': [1,3],
  };
  const codigo = (diasCode || '').replace(/\d/g,'').toUpperCase();
  const dias = diasMap[codigo] || [1,3];

  let leccion = 0;
  const cursor = new Date(inicio);
  while (cursor <= hoy) {
    if (dias.includes(cursor.getDay())) leccion++;
    cursor.setDate(cursor.getDate() + 1);
  }
  if (codigo === 'SA') leccion = leccion * 2;
  // LJ/L4 ya cuentan una lección por cada día de lunes a jueves.

  return String(Math.min(Math.max(leccion, 1), 32));
}

// Deriva startDate del último segmento del codGrupo (MMYY → día 1 del mes)
function __startDateFromCodGrupo(codGrupo) {
  const parts = (codGrupo || '').split('-');
  const last = parts[parts.length - 1] || '';
  if (!/^\d{4}$/.test(last)) return null;
  const mm = parseInt(last.slice(0,2), 10);
  const yy = parseInt(last.slice(2,4), 10);
  if (!mm || mm < 1 || mm > 12) return null;
  return new Date(2000 + yy, mm - 1, 1);
}

function tvNormalizeIsoDateF98(value) {
  if (!value) return '';
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const y = value.getFullYear();
    const m = String(value.getMonth()+1).padStart(2,'0');
    const d = String(value.getDate()).padStart(2,'0');
    return `${y}-${m}-${d}`;
  }
  const raw = String(value).trim();
  if (!raw) return '';
  const m1 = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m1) return `${m1[1]}-${m1[2]}-${m1[3]}`;
  const m2 = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m2) return `${m2[3]}-${String(m2[2]).padStart(2,'0')}-${String(m2[1]).padStart(2,'0')}`;
  const dt = new Date(raw);
  if (!Number.isNaN(dt.getTime())) {
    const y = dt.getFullYear();
    const m = String(dt.getMonth()+1).padStart(2,'0');
    const d = String(dt.getDate()).padStart(2,'0');
    return `${y}-${m}-${d}`;
  }
  return '';
}
function tvGroupStartDateF98(group) {
  if (!group || typeof group !== 'object') {
    const fallback = __startDateFromCodGrupo(tvGroupCode(group));
    return fallback ? tvNormalizeIsoDateF98(fallback) : '';
  }
  const candidates = [
    group.startDate, group.fecha_inicio, group.fechaInicio, group.FECHA_INICIO,
    group.inicio, group.start_date, group.fecha, group.fechaInicioNivel
  ];
  for (const c of candidates) {
    const iso = tvNormalizeIsoDateF98(c);
    if (iso) return iso;
  }
  const fallback = __startDateFromCodGrupo(tvGroupCode(group));
  return fallback ? tvNormalizeIsoDateF98(fallback) : '';
}

// ── Sesión real del docente ──────────────────────────────────────────────
// Hook que lee la sesión del sessionStorage y trae el roster del Apps Script.
// Cache en módulo para que, al cambiar de vista, no se refetchee siempre.
let __TV_ROSTER_CACHE = null; // { codGrupo, roster }


function tvGroupCode(v){
  if (!v) return '';
  if (typeof v === 'string') return v.trim();
  if (typeof v === 'object') return String(v.code || v.cod_grupo || v.codigo_grupo || v.grupo || v.codigo || v.id || '').trim();
  return String(v || '').trim();
}
function tvText(v){ return String(v == null ? '' : (typeof v === 'object' ? tvGroupCode(v) : v)).trim(); }
function tvUpper(v){ return tvText(v).toUpperCase(); }
function tvCiclo(code){ const c=tvGroupCode(code) || tvText(code); const p=c.split('-'); return p.length>=2 ? p[p.length-1] : c; }
function tvScheduleFromCode(code){
  const s=tvUpper(tvGroupCode(code) || code).replace(/\s+/g,'');
  const m=s.match(/-(LM|KJ|LJ|L4|SA|SAB|L|K|M|J|V|D)(\d{2})-/) || s.match(/-(LM|KJ|LJ|L4|SA|SAB|L|K|M|J|V|D)(\d{2})/);
  if(!m) return {};
  const dias=m[1]==='SAB'?'SA':m[1]; const hh=m[2];
  const horas={ '69':['6pm','9pm'], '94':['9am','4pm'], '96':['9am','12pm'] }[hh] || [];
  return { dias, hora_i:horas[0]||'', hora_f:horas[1]||'' };
}
function tvDiasLabel(code){
  const d=tvUpper(code);
  return ({LM:'Lunes y miércoles',KJ:'Martes y jueves',LJ:'Lunes a jueves',L4:'Lunes a jueves',SA:'Sábado',SAB:'Sábado',L:'Lunes',K:'Martes',M:'Miércoles',J:'Jueves',V:'Viernes',D:'Domingo'}[d]) || d || 'Horario';
}
function tvHoraLabel(g){
  const code = tvGroupCode(g) || tvGroupCode(g?.code || g?.cod_grupo || '');
  const sched=tvScheduleFromCode(code);
  // F87: el horario codificado (SA94/KJ69/etc.) prevalece sobre valores Date
  // de Sheets, que en navegadores podían aparecer desplazados a minutos :23.
  const rawHi=sched.hora_i || g?.hora_i || g?.hora_inicio;
  const rawHf=sched.hora_f || g?.hora_f || g?.hora_fin;
  const norm=(x)=>{
    if(x instanceof Date&&!Number.isNaN(x.getTime())){const h=x.getHours(),min=x.getMinutes();return `${h===0?'12':h>12?h-12:h}${min?':'+String(min).padStart(2,'0'):''}${h>=12?'pm':'am'}`;}
    const str=String(x==null?'':x).trim();
    const m=str.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i); if(!m)return str;
    let h=Number(m[1]),min=m[2]&&m[2]!=='00'?':'+m[2]:'',ap=(m[3]||'').toLowerCase();
    if(ap){return `${h}${min}${ap}`;}
    return `${h===0?'12':h>12?h-12:h}${min}${h>=12?'pm':'am'}`;
  };
  return [norm(rawHi),norm(rawHf)].filter(Boolean).join(' a ');
}
function tvLessonHoraLabel(lesson, meta){
  const esIcan=String(lesson?.riel||'').toLowerCase()==='ican'||tvUpper(lesson?.tipo)==='ICAN';
  // Z6-K: I CAN usa primero el horario oficial del grupo. Las filas históricas
  // del calendario podían contener 20:23–23:23 por serialización Date(1899).
  if(esIcan){
    const hiI=meta?.hora_i_ican||meta?.hora_inicio_ican||meta?.horaIniIcan;
    const hfI=meta?.hora_f_ican||meta?.hora_fin_ican||meta?.horaFinIcan;
    if(hiI&&hfI)return tvHoraLabel({hora_i:hiI,hora_f:hfI});
  }
  const hi=lesson?.hora_inicio,hf=lesson?.hora_fin;
  if(hi&&hf)return tvHoraLabel({hora_i:hi,hora_f:hf});
  return tvHoraLabel(meta);
}
function tvGrupoLabel(g){
  const code=tvGroupCode(g) || tvGroupCode(g?.code || g?.cod_grupo || '');
  const sched=tvScheduleFromCode(code);
  const dias=tvDiasLabel(g?.dias || g?.diasCode || sched.dias || '');
  const hora=tvHoraLabel(g);
  return { dias, hora, ciclo:tvCiclo(code), full:`${dias}${hora?' de '+hora:''} - ${tvCiclo(code)}` };
}
function tvNivelId(g){ const code = tvGroupCode(g) || tvGroupCode(g?.code||g?.cod_grupo); return tvUpper(g?.nivelId || g?.nivel || (code.split('-')[0]) || 'B1'); }
function tvNivelLabel(g){ return VD_NIVEL_LABEL[tvNivelId(g)] || tvNivelId(g); }
function tvIsToday(iso){ return iso && iso === new Date().toISOString().slice(0,10); }
function tvMinutes(hhmm){ const m=String(hhmm||'').trim().match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i); if(!m)return null; let h=Number(m[1]),ap=(m[3]||'').toLowerCase(); if(ap==='pm'&&h<12)h+=12; if(ap==='am'&&h===12)h=0; return h*60+Number(m[2]||0); }
function tvLocalIsoF88(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function tvSessionToneF88(lesson,nowMs=Date.now(),session=null){
  const now=new Date(nowMs), date=String(session?.FECHA||session?.fecha||lesson?.fecha||'').slice(0,10), end=tvMinutes(session?.HORA_PROGRAMADA_FIN||session?.HORA_FIN||session?.hora_fin||lesson?.hora_fin||'');
  const green={bg:'#16834A',soft:'#EAF8EF',ink:'#145C38',label:'● SESIÓN ACTIVA'};
  if(date&&date<tvLocalIsoF88(now))return {bg:'#C62828',soft:'#FDECEA',ink:'#8B1F1F',label:'● SESIÓN ACTIVA · PENDIENTE DE CIERRE'};
  if(date&&date>tvLocalIsoF88(now))return green;
  if(end==null)return green;
  const remain=end-(now.getHours()*60+now.getMinutes());
  if(remain<=0)return {bg:'#C62828',soft:'#FDECEA',ink:'#8B1F1F',label:'● SESIÓN ACTIVA · PENDIENTE DE CIERRE'};
  if(remain<=30)return {bg:'#B77900',soft:'#FFF4D6',ink:'#704A00',label:'● SESIÓN ACTIVA · ÚLTIMOS 30 MINUTOS'};
  return green;
}
function tvSessionGroups(usuario, activeGroupCode=''){
  // En sesión de docente: se muestra el grupo previo mientras se confirma la lista;
  // el backend conserva toda la autorización antes de devolver datos académicos.
  const raw = Array.isArray(usuario?.grupos) && usuario.grupos.length ? usuario.grupos : (activeGroupCode || usuario?.grupoActivo || usuario?.grupo ? [activeGroupCode || usuario?.grupoActivo || usuario?.grupo] : []);
  const out = [];
  const seen = new Set();
  raw.forEach((g) => {
    const code = tvGroupCode(g);
    if (!code || seen.has(code)) return;
    seen.add(code);
    const base = typeof g === 'object' ? { ...g } : {};
    out.push({
      ...base,
      code,
      cod_grupo: code,
      nivelId: base.nivelId || base.nivel || code.split('-')[0] || 'B1',
      nivel: base.nivel || base.nivelId || code.split('-')[0] || 'B1',
      docente: base.docente || usuario?.nombre || usuario?.nombre_completo || usuario?.usuario || '',
      source:'SESSION_FALLBACK'
    });
  });
  return out;
}
function tvNowMinutes(){ const d=new Date(); return d.getHours()*60+d.getMinutes(); }
function useTeacherSession(activeSessionGroup='') {
  const readSession = React.useCallback(() => {
    let usuario = null;
    try { usuario = JSON.parse(sessionStorage.getItem('an_usuario') || 'null'); } catch(_) {}
    const nombre = usuario?.nombre || usuario?.nombre_completo || usuario?.usuario || '';
    const programa = usuario?.programa || '';
    const savedGroup = (typeof window.getGrupoActivoDocente === 'function') ? window.getGrupoActivoDocente() : '';
    const grupoActivoRaw = savedGroup || activeSessionGroup || usuario?.grupoActivo || usuario?.grupo || '';
    return { usuario, nombre, programa, grupoActivo:tvGroupCode(grupoActivoRaw) };
  }, [activeSessionGroup]);

  const [{ usuario, nombre, programa, grupoActivo }, setSesionLocal] = React.useState(readSession);
  const [gruposMeta, setGruposMeta] = React.useState(() => tvSessionGroups(usuario, grupoActivo));
  // La respuesta remota puede tardar más que la llegada de la sesión activa.
  // Consultar el estado actual, no la lista capturada al iniciar la promesa.
  const gruposMetaRef = React.useRef(gruposMeta);
  gruposMetaRef.current = gruposMeta;
  const [codGrupo, setCodGrupo] = React.useState(grupoActivo || '');
  const [roster, setRoster] = React.useState([]);
  const [lecciones, setLecciones] = React.useState([]);
  const [asistenciaGrupo, setAsistenciaGrupo] = React.useState({});
  const [asistenciaDetalle, setAsistenciaDetalle] = React.useState({});
  const [comentariosDetalle, setComentariosDetalle] = React.useState({});
  const [notasGrupo, setNotasGrupo] = React.useState({});
  const [panelScopeF111,setPanelScopeF111]=React.useState('');
  const [resumenGrupo, setResumenGrupo] = React.useState({});
  const [icanResumen, setIcanResumen] = React.useState({});
  const [panelPrograma, setPanelPrograma] = React.useState('');
  const [leccionHoy, setLeccionHoy] = React.useState(null);
  const [sesionClase, setSesionClase] = React.useState(null);
  const [proyectados, setProyectados] = React.useState([]);
  const [loadingGroups, setLoadingGroups] = React.useState(true);
  const [loadingPanel, setLoadingPanel] = React.useState(false);
  const [errorGroups, setErrorGroups] = React.useState(null);
  const [errorPanel, setErrorPanel] = React.useState(null);
  const [reloadTick, setReloadTick] = React.useState(0);
  const [reloadGroupsTick, setReloadGroupsTick] = React.useState(0);

  // La sesión activa puede llegar después del montaje inicial del componente.
  React.useEffect(() => setSesionLocal(readSession()), [readSession]);
  React.useEffect(() => {
    if (!grupoActivo) return;
    setGruposMeta(prev => prev.length ? prev : tvSessionGroups(usuario, grupoActivo));
    setCodGrupo(prev => prev || grupoActivo);
  }, [grupoActivo, usuario]);
  React.useEffect(() => {
    const onChange = () => setSesionLocal(readSession());
    window.addEventListener('an:session-changed', onChange);
    return () => window.removeEventListener('an:session-changed', onChange);
  }, [readSession]);

  React.useEffect(() => {
    let cancel = false;
    setProyectados([]);
    setLoadingGroups(true);
    setErrorGroups(null);
    // No bloquear por 30s el panel cuando ya existe un grupo de la sesión.
    postTeacher('getDocenteGruposActuales', { docente:nombre }, gruposMetaRef.current.length ? 12000 : 15000)
      .then(d => {
        if (cancel) return;
        if (!d?.ok) throw new Error(d?.error || d?.mensaje || 'No se pudieron cargar los grupos del docente.');
        const grupos = Array.isArray(d.grupos) ? d.grupos.filter(g => tvGroupCode(g)) : [];
        setProyectados(Array.isArray(d.todos) ? d.todos.filter(g => tvGroupCode(g) && String(g.comentario || '').trim().toUpperCase() === 'PROYECTADO') : []);
        setGruposMeta(grupos);
        if (!grupos.length) {
          setCodGrupo('');
          setErrorGroups(teacherSessionSafeUserError(d?.mensaje, 'No hay grupos activos asignados en este momento.', 'sin_grupos'));
          return;
        }
        const vigente = grupos.find(g => tvGroupCode(g) === grupoActivo);
        const nuevo = tvGroupCode(vigente || grupos[0]);
        setCodGrupo(nuevo);
        if (nuevo && nuevo !== grupoActivo && typeof window.setGrupoActivoDocente === 'function') {
          window.setGrupoActivoDocente(nuevo);
        }
      })
      .catch(e => { if (!cancel) {
        if (!gruposMetaRef.current.length) setErrorGroups(teacherSessionSafeUserError(e?.message || String(e), 'No pudimos cargar tus grupos. Intentá de nuevo.', 'cargar_grupos'));
        // Si el servidor no respondió, NO borrar el grupo ya vinculado a la sesión.
        // La autorización del padrón se valida separadamente en cargarPanelDocenteF80.
      } })
      .finally(() => { if (!cancel) setLoadingGroups(false); });
    return () => { cancel = true; };
  }, [nombre, reloadGroupsTick]);

  React.useEffect(() => {
    if (!grupoActivo || !gruposMeta.length) return;
    if (grupoActivo === codGrupo) return;
    if (gruposMeta.some(g => tvGroupCode(g) === grupoActivo)) setCodGrupo(grupoActivo);
  }, [grupoActivo, gruposMeta, codGrupo]);

  const meta = React.useMemo(
    () => gruposMeta.find(g => tvGroupCode(g) === codGrupo) || gruposMeta[0] || {},
    [gruposMeta, codGrupo]
  );
  const nivel = tvNivelId(meta);

  React.useEffect(() => {
    if (!codGrupo || !nivel) {
      setRoster([]); setLecciones([]); setLoadingPanel(false);
      return;
    }
    let cancel = false;
    setLoadingPanel(true);
    setErrorPanel(null);
    cargarPanelDocenteF80(codGrupo, nivel)
      .then(r => {
        if (cancel) return;
        if (!r?.ok) throw new Error(r?.error || r?.mensaje || 'No se pudo cargar el panel del grupo.');
        const notes = r.notas || {};
        const rs = (r.estudiantes || []).map(e => {
          const code = String(e.code || e.codigo || e.CODIGO || '').trim();
          const note = notes[code] || null;
          return {
            code,
            name:e.name || e.nombre || e.NOMBRE || '',
            cedula:String(e.cedula || e.CEDULA || e.NUM_CEDULA || e.identificacion || '').trim(),
            estatus:String(e.estatus||'').trim().toUpperCase(),
            examen_habilitado:e.examen_habilitado!==false,
            matricula_duplicada:e.matricula_duplicada===true,
            avg:note?.tiene_notas ? note.nota_total : null,
            note,
            lastSeen:null,
          };
        });
        setRoster(rs);
        setLecciones(Array.isArray(r.lecciones) ? r.lecciones : []);
        setAsistenciaGrupo(r.asistencia || {});
        setAsistenciaDetalle(r.asistencia_detalle || {});
        setComentariosDetalle(r.comentarios || {});
        setNotasGrupo(notes);
        setPanelScopeF111(String(codGrupo)+'|'+String(nivel));
        setLeccionHoy(r.leccion_hoy || null);
        setSesionClase(r.sesion_clase || null);
        setIcanResumen(r.ican || {});
        setPanelPrograma(r.programa || r.grupo?.programa || '');
        setResumenGrupo({
          totalCA:r.total_matriculados ?? rs.length,
          conteoCONAPE:r.por_estatus || {},
          promedioGrupo:r.promedio_grupo,
          promedioAsistencia:r.promedio_asistencia,
          cerradas:r.cerradas || 0,
          estudiantesConNotas:r.estudiantes_con_notas || 0,
        });
      })
      .catch(e => { if (!cancel) setErrorPanel(teacherSessionSafeUserError(e?.message || String(e), 'No pudimos cargar la información del grupo. Intentá de nuevo.', 'cargar_panel')); })
      .finally(() => { if (!cancel) setLoadingPanel(false); });
    return () => { cancel = true; };
  }, [codGrupo, nivel, reloadTick]);

  const cambiarGrupo = React.useCallback((code) => {
    const limpio = tvGroupCode(code);
    if (!limpio || limpio === codGrupo) return;
    setCodGrupo(limpio);
    if (typeof window.setGrupoActivoDocente === 'function') window.setGrupoActivoDocente(limpio);
  }, [codGrupo]);
  const recargarPanel = React.useCallback(() => { setReloadTick(v => v + 1); setReloadGroupsTick(v => v + 1); }, []);

  return {
    usuario, nombre, programa:panelPrograma || meta?.programa || programa,
    codGrupo, grupos:gruposMeta, proyectados, meta, nivel, grupoInfo:meta,
    roster, lecciones, asistenciaGrupo, asistenciaDetalle, comentariosDetalle,
    notasGrupo, resumenGrupo, icanResumen, leccionHoy, sesionClase, panelScopeF111,
    loading:(loadingGroups && !gruposMeta.length) || loadingPanel,
    loadingGroups, loadingPanel,
    error:errorGroups || errorPanel,
    cambiarGrupo, recargarPanel,
  };
}
// (TeacherLoadingState eliminado — usa <LoadingState/> + <ErrorState/> de primitives.jsx.)

// ── Tareas pendientes derivadas del cronograma real ─────────────────────
// (Antes alimentaba el TeacherDashboard viejo — ya eliminado en bloque 2.
// Se conserva por si una vista futura lo necesita; no hace fetch ni efectos
// colaterales, es puro cálculo.)
function calcularTareasPendientes(startDate, diasCode, leccionActual) {
  const lec = parseInt(leccionActual) || 1;
  const tareas = [];

  // Progress Check — cada 4 lecciones aproximadamente
  const lcProgress = [4,8,13,16,21,24,28,30];
  const proximoPC = lcProgress.find(l => l >= lec);
  if (proximoPC) {
    const unidadesMap = {
      4:'U1-U2', 8:'U3-U4', 13:'U5-U6', 16:'U7-U8',
      21:'U9-U10', 24:'U11-U12', 28:'U13-U14', 30:'U15-U16'
    };
    tareas.push({
      t: 'Progress Check ' + (unidadesMap[proximoPC] || ''),
      g: 'Lección ' + proximoPC,
      pr: proximoPC - lec <= 2 ? 'alta' : 'media',
    });
  }

  // Exámenes orales — lecciones 9,17,25,31
  const lcOrales = [9,17,25,31];
  const proximoOral = lcOrales.find(l => l >= lec);
  if (proximoOral) {
    const unidOrales = { 9:'U1-U4', 17:'U5-U8', 25:'U9-U12', 31:'U13-U16' };
    tareas.push({
      t: 'Oral ' + (unidOrales[proximoOral] || ''),
      g: 'Lección ' + proximoOral,
      pr: proximoOral - lec <= 2 ? 'alta' : 'media',
    });
  }

  // Exámenes escritos — lecciones 18 y 32
  const lcEscritos = [18,32];
  const proximoEscrito = lcEscritos.find(l => l >= lec);
  if (proximoEscrito) {
    tareas.push({
      t: 'Escrito ' + (proximoEscrito === 18 ? 'U1-U8' : 'U9-U16'),
      g: 'Lección ' + proximoEscrito,
      pr: proximoEscrito - lec <= 2 ? 'alta' : 'baja',
    });
  }

  return tareas;
}

// ── CalificarView — tipos de evaluación válidos SIN_INA ───────────────────
// Orales: 15 pts c/u — Escritos: 15 pts c/u — Social: 10 pts
const EVAL_TYPES_SIN_INA = [
  { key:'ORAL_1',    label:'Oral 1',    max:15 },
  { key:'ORAL_2',    label:'Oral 2',    max:15 },
  { key:'ORAL_3',    label:'Oral 3',    max:15 },
  { key:'ORAL_4',    label:'Oral 4',    max:15 },
  { key:'ESCRITO_1', label:'Escrito 1', max:15 },
  { key:'ESCRITO_2', label:'Escrito 2', max:15 },
  { key:'SOCIAL',    label:'Social',    max:10 },
];

// (TeacherDashboard y QuickStat eliminados en bloque 2 — VistaDocente es
// ahora la única pantalla principal del docente, conectada al backend.)
// ─────────────────────────────────────────────────────────────────────────

// ── DOCENTE F77: Mis Grupos operativo desde APOLLO.GRUPOS ────────────────
const NIVEL_LABEL_GRUPO = { B1:'Básico I', B2:'Básico II', I1:'Intermedio I', I2:'Intermedio II', A1:'Avanzado I', A2:'Avanzado II' };
function nivelLabelDe(code) {
  const ini = ((code || '').split('-')[0] || '').toUpperCase();
  return NIVEL_LABEL_GRUPO[ini] || ini || '—';
}

function tvF111Translate(value) { return window.AN_I18N?.t(value) || value; }
function tvF111ScheduleText(value) {
  if (window.AN_I18N?.getLang?.()!=='en') return value;
  return String(value||'')
    .replace(/Lunes y miércoles/g,'Monday and Wednesday')
    .replace(/Martes y jueves/g,'Tuesday and Thursday')
    .replace(/Lunes a jueves/g,'Monday through Thursday')
    .replace(/Sábado/g,'Saturday')
    .replace(/ de /g,' at ');
}
const TV_WEEK_DAYS_F82 = [
  { key:1, label:'LUNES' }, { key:2, label:'MARTES' }, { key:3, label:'MIÉRCOLES' },
  { key:4, label:'JUEVES' }, { key:5, label:'VIERNES' }, { key:6, label:'SÁBADO' },
  { key:0, label:'DOMINGO' },
];
function tvGroupDayIndexesF82(g) {
  const code = tvUpper(g?.dias || g?.diasCode || tvScheduleFromCode(tvGroupCode(g)).dias || '');
  const exact = {
    LM:[1,3], KJ:[2,4], LJ:[1,2,3,4], L4:[1,2,3,4], SA:[6], SAB:[6],
    L:[1], K:[2], M:[3], J:[4], V:[5], D:[0],
  };
  if (exact[code]) return exact[code];
  const raw = tvUpper(g?.dias_semana || g?.dias_label || code);
  const out = [];
  const checks = [
    [1,/LUN/], [2,/MAR/], [3,/MI[ÉE]R/], [4,/JUE/], [5,/VIE/], [6,/S[ÁA]B/], [0,/DOM/],
  ];
  checks.forEach(([n,re]) => { if (re.test(raw)) out.push(n); });
  return out.length ? out : [1,3];
}
function tvStartMinutesF82(g) {
  const sched = tvScheduleFromCode(tvGroupCode(g));
  const direct = tvMinutes(g?.hora_i || g?.hora_inicio);
  const fallback = tvMinutes(sched.hora_i);
  return direct != null ? direct : (fallback != null ? fallback : 9999);
}
function tvIcanDayIndexesF82(g) {
  const raw = tvUpper(g?.dias_ican || g?.diasIcan || g?.dias_ican_code || '');
  if (!raw) return [];
  return tvGroupDayIndexesF82({ dias:raw, diasCode:raw, code:'' });
}
function tvIcanStartMinutesF82(g) {
  const direct = tvMinutes(g?.hora_i_ican || g?.hora_inicio_ican);
  return direct != null ? direct : 9999;
}
function tvIcanHoraLabelF82(g) {
  return tvHoraLabel({ hora_i:g?.hora_i_ican || g?.hora_inicio_ican, hora_f:g?.hora_f_ican || g?.hora_fin_ican });
}
function tvGroupHasIcanF82(g) {
  const configured = !!(g?.dias_ican && (g?.hora_i_ican || g?.hora_inicio_ican) && (g?.hora_f_ican || g?.hora_fin_ican));
  return g?.puede_ican === true || tvUpper(g?.programa)==='INA' || configured;
}
function MisGruposSwitcher({ grupos, activo, onSelect, activeSession, lecciones=[] }) {
  const lista = Array.isArray(grupos) ? grupos : [];
  // F104: un solo proximo evento cronologico para el grupo seleccionado, sin
  // considerar curso e I CAN como colas independientes.
  const nextEvent=React.useMemo(()=>(lecciones||[])
    .filter(l=>tvUpper(l.tipo)!=='FERIADO'&&tvUpper(l.estado)!=='CERRADA'
      &&String(l.fecha||'')>=tvTodayIsoCostaRicaF98())
    .slice().sort(tvLessonSortF97)[0]||null,[lecciones]);
  const dateParts=String(nextEvent?.fecha||'').split('-').map(Number);
  const nextWeekDay=nextEvent&&dateParts.length===3&&dateParts.every(Number.isFinite)
    ? new Date(Date.UTC(dateParts[0],dateParts[1]-1,dateParts[2])).getUTCDay():null;
  return (
    <div className="card" style={{ marginBottom:18, padding:0, background:'#FBF7EF', width:'100%', maxWidth:'100%', minWidth:0, overflow:'hidden' }}>
      <div style={{ overflowX:'auto', WebkitOverflowScrolling:'touch' }}>
        <div style={{ minWidth:980, display:'grid', gridTemplateColumns:'repeat(7, minmax(128px, 1fr))', borderTop:'1px solid var(--line)', borderLeft:'1px solid var(--line)' }}>
          {TV_WEEK_DAYS_F82.map(day => {
            const dayItems=[];
            lista.forEach(g=>{
              if(g?.puede_curso!==false && tvGroupDayIndexesF82(g).includes(day.key)) dayItems.push({g,riel:'curso',start:tvStartMinutesF82(g)});
              const canIcan=g?.puede_ican===true || (g?.puede_ican==null && tvGroupHasIcanF82(g));
              if(canIcan && tvIcanDayIndexesF82(g).includes(day.key)) dayItems.push({g,riel:'ican',start:tvIcanStartMinutesF82(g)});
            });
            dayItems.sort((a,b)=>a.start-b.start||String(a.riel).localeCompare(String(b.riel)));
            return (
              <div key={day.key} style={{ minHeight:158, borderRight:'1px solid var(--line)', borderBottom:'1px solid var(--line)', background:'#FFF' }}>
                <div style={{ padding:'11px 8px', textAlign:'center', fontSize:11, fontWeight:900, letterSpacing:'.08em', color:'var(--ink-2)', borderBottom:'1px solid var(--line)', background:'#F7F3EC' }}>{tvF111Translate(day.label)}</div>
                <div style={{ display:'grid', gap:7, padding:7 }}>
                  {dayItems.map(({g,riel}) => {
                    const code=tvGroupCode(g), active=String(code)===String(activo), n=tvNivelId(g), pal=nivelPal(n), lab=tvGrupoLabel(g), isIcan=riel==='ican';
                    const activeRiel=String(activeSession?.RIEL||activeSession?.riel||'curso').trim().toLowerCase()==='ican'?'ican':'curso';
                    const sessionHere=tvUpper(activeSession?.ESTADO||activeSession?.estado)==='ABIERTA'&&String(activeSession?.COD_GRUPO||activeSession?.cod_grupo||'')===String(code)&&activeRiel===riel;
                    const isNextTile=active&&!!nextEvent&&day.key===nextWeekDay&&tvLessonRielF97(nextEvent)===riel;
                    const dark=isIcan?'#57217F':pal.dark, light=isIcan?'#EADCF5':pal.light;
                    const daysLabel=isIcan?'Club I CAN':tvF111ScheduleText(lab.dias);
                    const hourLabel=isIcan?tvIcanHoraLabelF82(g):lab.hora;
                    const title=isIcan?`Club I CAN · ${tvF111ScheduleText(tvDiasLabel(g?.dias_ican||''))} · ${hourLabel} - ${lab.ciclo}`:tvF111ScheduleText(lab.full);
                    return <button key={`${day.key}-${code}-${riel}`} type="button" onClick={()=>onSelect(code)} title={title} style={{
                      border:`1.5px solid ${sessionHere||active?dark:'var(--line)'}`, borderLeft:`4px solid ${dark}`,
                      background:sessionHere||active?light:'#FFF', borderRadius:10,
                      padding:'8px 9px', textAlign:'left', cursor:active?'default':'pointer', fontFamily:'inherit',
                      boxShadow:active?(isIcan?'0 0 0 3px rgba(87,33,127,.18), 0 8px 18px rgba(87,33,127,.12)':'0 0 0 2px rgba(7,59,122,.10)'):(isIcan?'0 4px 12px rgba(87,33,127,.12)':'0 2px 8px rgba(8,30,60,.05)'), position:'relative', minHeight:68,
                    }}>
                      <div style={{ fontSize:10.5, fontWeight:900, color:isIcan?dark:'var(--ink)', lineHeight:1.15 }}>{daysLabel}</div>
                      <div style={{ fontSize:15, fontWeight:900, color:isIcan?dark:'var(--an-navy)', lineHeight:1.1, marginTop:3 }}>{hourLabel||tvF111Translate('Horario pendiente')}</div>
                      <div style={{ display:'flex', alignItems:'center', gap:5, marginTop:4 }}>
                        <span style={{ fontSize:9.5, fontWeight:900, fontFamily:'var(--f-mono)', color:'var(--ink-2)' }}>{lab.ciclo}</span>
                        <span style={{ fontSize:8, fontWeight:900, color:dark, background:light, borderRadius:999, padding:'1px 5px' }}>{isIcan?'I CAN':n}</span>
                        {sessionHere ? <span style={{ marginLeft:'auto', fontSize:7.5, fontWeight:900, color:'#FFF', background:dark, borderRadius:999, padding:'2px 5px' }}>{tvF111Translate('SESIÓN ACTIVA')}</span> : isNextTile ? <span style={{ marginLeft:'auto', fontSize:7.5, fontWeight:900, color:'#FFF', background:'#16834A', borderRadius:999, padding:'2px 5px' }}>{tvF111Translate('PRÓXIMA')}</span> : active && <span style={{ marginLeft:'auto', fontSize:7.5, fontWeight:900, color:'#FFF', background:isIcan?dark:'var(--an-navy)', borderRadius:999, padding:'2px 5px' }} >{tvF111Translate('SELECCIONADO')}</span>}
                      </div>
                    </button>;
                  })}
                  {!dayItems.length && <div style={{ height:58 }} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StatF77({ label, value, sub, color='var(--an-navy)' }) {
  return <div className="card" style={{ padding:'16px 18px', minWidth:0, overflow:'hidden' }}>
    <div style={{ ...vdLabelStyle, marginBottom:8 }}>{label}</div>
    <div style={{ fontFamily:'var(--f-serif)', fontSize:32, fontWeight:700, color, lineHeight:1 }}>{value}</div>
    {sub && <div style={{ fontSize:12, color:'var(--ink-3)', marginTop:8 }}>{sub}</div>}
  </div>;
}

function MatriculadosActivosCardF98({ total=0, activos=0, cerradas=0, threshold=85 }) {
  const totalN = Math.max(0, Number(total) || 0);
  const activosN = Math.max(0, Math.min(totalN, Number(activos) || 0));
  const pct = totalN > 0 ? Math.round((activosN / totalN) * 100) : 0;
  const ringBg = `conic-gradient(var(--an-navy) 0 ${pct}%, #E7ECF4 ${pct}% 100%)`;
  const helper = cerradas > 0
    ? (window.AN_I18N?.getLang()==='en' ? `${activosN} currently meet the ${threshold}% attendance threshold.` : `${activosN} cumplen ${threshold}% o más.`)
    : tvF111Translate('Aún sin clases cerradas.');
  return (
    <div className="card" style={{ padding:'14px 16px', minWidth:0, overflow:'hidden', minHeight:142, display:'flex', flexDirection:'column', justifyContent:'space-between' }}>
      <div style={{ ...vdLabelStyle, marginBottom:8 }}>{tvF111Translate('Matriculados')}</div>
      <div style={{ display:'grid', gridTemplateColumns:'minmax(90px,1fr) 82px', alignItems:'center', gap:10 }}>
        <div style={{ minWidth:0 }}>
          <div style={{ fontSize:31, lineHeight:0.96, fontWeight:900, color:'var(--an-navy)' }}>{activosN}</div>
          <div style={{ fontSize:11.5, fontWeight:800, color:'var(--ink-2)', marginTop:4 }}>{tvF111Translate('Cumplen asistencia')}</div>
          <div style={{ fontSize:9.5, color:'var(--ink-3)', marginTop:8, lineHeight:1.3 }}>{helper}</div>
        </div>
        <div style={{ justifySelf:'end', width:82, display:'grid', placeItems:'center' }}>
          <div style={{ width:70, height:70, borderRadius:'50%', background:ringBg, display:'grid', placeItems:'center', boxShadow:'inset 0 0 0 1px rgba(11,90,166,.08)' }}>
            <div style={{ width:50, height:50, borderRadius:'50%', background:'#FFF', display:'grid', placeItems:'center', boxShadow:'inset 0 0 0 1px #E7ECF4' }}>
              <div style={{ textAlign:'center', lineHeight:1 }}>
                <div style={{ fontSize:18, fontWeight:900, color:'#4A49C5' }}>{totalN}</div>
                <div style={{ fontSize:7.2, fontWeight:900, color:'var(--ink-3)', letterSpacing:'.04em', marginTop:2 }}>TOTAL</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ marginTop:10, display:'inline-flex', alignItems:'center', gap:6, whiteSpace:'nowrap', fontSize:9.2, fontWeight:900, color:'var(--an-navy)' }}>
        <span style={{ width:8, height:8, borderRadius:'50%', background:'var(--an-navy)' }} />
        <span>{window.AN_I18N?.getLang()==='en' ? `${pct}% of the group currently meets the threshold` : `${pct}% del grupo cumple el requisito`}</span>
      </div>
    </div>
  );
}

function SesionClaseBox({ meta, leccionHoy, sesionClase, onStarted, onClosed }) {
  const [busy, setBusy] = React.useState(false);
  if (!leccionHoy) return null;
  const estadoSesion = String((sesionClase && (sesionClase.estado || sesionClase.ESTADO)) || '').toUpperCase();
  const abierta = estadoSesion === 'ABIERTA';
  const cerrada = estadoSesion === 'CERRADA';
  const iniciar = async () => {
    const zoom = prompt('Pegá el link de Zoom para iniciar la sesión de clase:');
    if (!zoom) return;
    setBusy(true);
    try {
      const r = await postTeacher('docenteIniciarSesionClaseF77', { cod_grupo:tvGroupCode(meta), nivel:tvNivelId(meta), leccion:leccionHoy.leccion, zoom_link:zoom });
      if (!r?.ok) throw new Error(r?.error || 'No se pudo iniciar sesión.');
      onStarted && onStarted(r.sesion || r);
    } catch(e){ alert(teacherSessionSafeUserError(e?.message || String(e), 'No se pudo iniciar la clase. Intentá de nuevo.', 'iniciar_clase_hoy')); }
    finally { setBusy(false); }
  };
  const finalizar = async () => {
    if (!confirm('¿Cerrar la clase?')) return;
    setBusy(true);
    try {
      const r = await postTeacher('docenteFinalizarSesionClaseF77', { cod_grupo:tvGroupCode(meta), nivel:tvNivelId(meta), leccion:leccionHoy.leccion });
      if (!r?.ok) throw new Error(r?.error || 'No se pudo finalizar sesión.');
      onClosed && onClosed(r.sesion || r);
    } catch(e){ alert(teacherSessionSafeUserError(e?.message || String(e), 'No se pudo cerrar la clase. Intentá de nuevo.', 'cerrar_clase_hoy')); }
    finally { setBusy(false); }
  };
  return <div className="card" style={{ padding:'14px 18px', marginBottom:16, display:'flex', alignItems:'center', justifyContent:'space-between', gap:14, borderLeft:'4px solid var(--an-navy)', width:'100%', maxWidth:'100%', minWidth:0, flexWrap:'wrap' }}>
    <div>
      <div style={vdLabelStyle}>Clase de hoy</div>
      <div style={{ fontSize:18, fontWeight:800, color:'var(--ink)' }}>Lección {String(leccionHoy.leccion).padStart(2,'0')} · {tvLessonHoraLabel(leccionHoy, meta)}</div>
      <div style={{ fontSize:12, color:'var(--ink-3)', marginTop:2 }}>
        {cerrada ? 'Clase cerrada.' : abierta ? 'Sesión abierta. Recordá finalizar al terminar la clase.' : 'Iniciá la clase cuando estés listo.'}
      </div>
    </div>
    <div style={{ display:'flex', gap:8, flexWrap:'wrap', justifyContent:'flex-end' }}>
      {!abierta && !cerrada && <button className="btn btn-primary" disabled={busy} onClick={iniciar}>INICIAR SESIÓN</button>}
      {abierta && <button className="btn btn-primary" disabled={busy} onClick={finalizar}>FINALIZAR SESIÓN</button>}
      {cerrada && <span style={{ padding:'10px 14px', borderRadius:'var(--r-md)', background:'color-mix(in srgb, var(--ok) 12%, white)', color:'#166534', fontWeight:800 }}>✓ Sesión cerrada</span>}
    </div>
  </div>;
}

function tvLessonIdF82(nivel, leccion) {
  const off={B1:0,B2:32,I1:64,I2:96};
  return 'L'+String((off[tvUpper(nivel)]||0)+Number(leccion||0)).padStart(3,'0');
}
function tvEvalLabelF86(tipo, leccion, largo=false) {
  const t=tvUpper(tipo), n=Number(leccion||0);
  const map={
    EVAL_ORAL:{9:['1.er oral','1.er Examen Oral'],17:['2.º oral','2.º Examen Oral'],25:['3.er oral','3.er Examen Oral'],31:['4.º oral','4.º Examen Oral']},
    EVAL_ESCRITO:{18:['1.er escrito','1.er Examen Escrito'],32:['2.º escrito','2.º Examen Escrito']},
  };
  const v=map[t]?.[n];
  return v ? v[largo?1:0] : '';
}
const TV_PROGRESS_CHECK_LESSONS_F96 = new Set([4,8,13,16,21,24,28,30]);
function tvIsIcanEventF96(evento) {
  return tvUpper(evento?.tipo)==='ICAN' || String(evento?.riel||'').trim().toLowerCase()==='ican';
}
function tvLessonRielF97(evento) {
  return tvIsIcanEventF96(evento) ? 'ican' : 'curso';
}
function tvLessonKeyF97(evento) {
  return `${tvLessonRielF97(evento)}:${Number(evento?.leccion||0)}`;
}
function tvLessonSortF97(a,b) {
  const da=String(a?.fecha||''), db=String(b?.fecha||'');
  if(da!==db) return da.localeCompare(db);
  const ma=tvMinutes(a?.hora_inicio||a?.hora_i||'') ?? (tvLessonRielF97(a)==='ican'?23*60:0);
  const mb=tvMinutes(b?.hora_inicio||b?.hora_i||'') ?? (tvLessonRielF97(b)==='ican'?23*60:0);
  if(ma!==mb) return ma-mb;
  if(tvLessonRielF97(a)!==tvLessonRielF97(b)) return tvLessonRielF97(a)==='curso'?-1:1;
  return Number(a?.leccion||0)-Number(b?.leccion||0);
}
function tvIsProgressCheckF96(evento) {
  return !tvIsIcanEventF96(evento) && (evento?.progress_check===true || String(evento?.progress_check||'').toUpperCase()==='TRUE');
}
function tvAgendaEventLabelF96(evento, largo=false) {
  const n=Number(evento?.leccion||0);
  if(tvIsIcanEventF96(evento)) return largo?`Club I CAN · Sesión ${String(n).padStart(2,'0')}`:`I CAN ${String(n).padStart(2,'0')}`;
  if(tvIsProgressCheckF96(evento)) return largo?`Progress Check · Lección ${String(n).padStart(2,'0')}`:'Progress Check';
  return tvEvalLabelF86(evento?.tipo,n,largo)||(largo?`Lección ${String(n).padStart(2,'0')}`:`Lec ${String(n).padStart(2,'0')}`);
}
function tvAgendaToneF96(evento, meta) {
  if(tvIsIcanEventF96(evento)) return {dark:'#6A3D91',light:'#F2EAF8'};
  if(tvIsProgressCheckF96(evento)) return {dark:'#A45D00',light:'#FFF1D8'};
  const tipo=tvUpper(evento?.tipo);
  if(tipo==='EVAL_ORAL'||tipo==='EVAL_ESCRITO') return {dark:'#A32424',light:'#FDE8E8'};
  return nivelPal(tvNivelId(meta));
}
function tvDateLabelF82(iso) {
  if (!iso) return '—';
  const d=new Date(String(iso).slice(0,10)+'T00:00:00');
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleDateString('es-CR',{weekday:'long',day:'2-digit',month:'long',year:'numeric'});
}
function TeacherMaterialButtonF82({ lesson, nivel }) {
  const [state,setState]=React.useState({loading:true,data:null});
  React.useEffect(()=>{
    let live=true; setState({loading:true,data:null});
    const fn=window.fetchMaterialLeccion;
    if(typeof fn!=='function'){ setState({loading:false,data:null}); return ()=>{live=false;}; }
    fn({nivel,leccion:lesson?.leccion,riel:String(lesson?.tipo||'').toUpperCase()==='ICAN'?'ican':'curso',rol:'teacher'})
      .then(d=>{if(live)setState({loading:false,data:d});}).catch(()=>{if(live)setState({loading:false,data:null});});
    return()=>{live=false;};
  },[lesson?.leccion,lesson?.tipo,nivel]);
  const d=state.data;
  const url=d?.pdf_url || (d?.pdf_id?`https://drive.google.com/file/d/${d.pdf_id}/view`:'');
  return <button type="button" disabled={state.loading||!url} onClick={()=>url&&window.open(url,'_blank','noopener')} className="btn btn-primary" style={{ minWidth:150, opacity:(state.loading||!url)?0.55:1 }}>
    {state.loading?'Verificando material…':url?'Ver material PDF':'Material no disponible'}
  </button>;
}
// F100 — Lista rápida durante una sesión ABIERTA. Guardar avance ≠ cerrar clase.
// F101: comentario individual en línea, parte del mismo borrador de asistencia.
// F102: una única pantalla de lista; comentario siempre visible por estudiante.
// La clasificación INA procede de getAsistenciaBorradorF100 (programa oficial).
function tvAttendanceCompletionF102(roster,states,comments,programa){
  const pg=String(programa||'').trim().toUpperCase().replace(/\s+/g,'_');
  const known=!!pg,ina=pg==='INA'||pg==='CON_INA';
  const missingAttendance=[],missingComments=[];
  let present=0,absent=0,completedNotes=0;
  (roster||[]).forEach(s=>{
    const code=String(s.code||''),v=states?.[code],note=String(comments?.[code]||'').trim();
    if(v==='P')present++;else if(v==='A')absent++;else missingAttendance.push(code);
    if(note)completedNotes++;else if(ina)missingComments.push(code);
  });
  return {known,ina,present,absent,pending:missingAttendance.length,
    completedNotes,missingAttendance,missingComments,
    canSave:known&&!!(roster||[]).length&&missingAttendance.length===0&&missingComments.length===0};
}
function LiveAttendancePanelF100({roster,states,comments,programa,counts,status,dirty,busy,notice,saveError,onMark,onComment,onFinalize,onRetry,onSaveNow,canFinalize=true}){
  const ready=status==='ready',total=(roster||[]).length,
    summary=tvAttendanceCompletionF102(roster,states,comments,programa);
  const firstMissing=summary.missingAttendance[0]||summary.missingComments[0];
  const jumpPending=()=>{
    if(!firstMissing)return;
    const target=document.getElementById('f102-row-'+firstMissing);
    target?.scrollIntoView({behavior:'smooth',block:'center'});
    target?.querySelector('textarea,button')?.focus({preventScroll:true});
  };
  return <section aria-label="Asistencia y comentarios durante la clase" className="f102-attendance" style={{marginBottom:10}}>
    <style>{`
      .f102-attendance .f102-row{display:grid;grid-template-columns:minmax(190px,.83fr) 128px minmax(320px,1.5fr);gap:16px;align-items:center;padding:13px 16px;border-bottom:1px solid #E3EBF3;}
      .f102-attendance .f102-row:last-child{border-bottom:0}
      .f102-attendance .f102-note{min-width:0}
      .f102-attendance .f102-textarea{display:block;box-sizing:border-box;width:100%;min-height:82px;padding:12px 13px;font-family:inherit;font-size:13px;font-weight:500;line-height:1.45;border:1.5px solid #C7D4E3;border-radius:9px;background:#FFF;resize:vertical;outline-offset:2px}
      .f102-attendance .f102-textarea:focus{border-color:#19549B;box-shadow:0 0 0 2px #DCEAFF}
      .f102-attendance .f102-row:focus-within{background:#F4F9FF}
      @media(max-width:890px){.f102-attendance .f102-row{grid-template-columns:minmax(125px,1fr) 125px;gap:10px;padding:12px}.f102-attendance .f102-note{grid-column:1/-1}}
      @media(max-width:560px){.f102-attendance .f102-row{grid-template-columns:minmax(0,1fr) 120px;gap:8px}.f102-attendance .f102-textarea{min-height:72px}}
    `}</style>
    <div style={{border:'1px solid #C6D7EA',borderRadius:12,overflow:'clip',background:'#FFF'}}>
      <div style={{padding:'15px 17px',background:'#EAF3FE',borderBottom:'1px solid #D0DEED'}}>
        <div style={{fontWeight:900,fontSize:16,color:'#0F3972'}}>Asistencia y comentarios · clase abierta</div>
        <div style={{fontSize:12,color:'#4B627E',lineHeight:1.5,marginTop:5}}>
          Los cambios se guardan automáticamente como borrador. Para registrar la asistencia oficial, usá «Guardar y cerrar clase».
        </div>
        <div style={{display:'flex',gap:7,flexWrap:'wrap',marginTop:10}}>
          {[[summary.present+' presentes','#166534'],[summary.absent+' ausentes','#B3261E'],[summary.pending+' sin marcar','#8B590E'],
            [summary.completedNotes+'/'+total+' comentarios','#245C83']].map(([label,color])=>
            <span key={label} style={{padding:'6px 10px',fontSize:12,fontWeight:850,borderRadius:8,
              border:'1px solid #CCD9E7',background:'#FFF',color}}>{label}</span>)}
          {ready&&<span style={{padding:'6px 10px',fontSize:12,fontWeight:900,borderRadius:8,
            background:summary.ina?'#FFF7E8':'#EBF8EF',color:summary.ina?'#87590B':'#176638'}}>
            {summary.ina?'INA · comentario obligatorio':'Sin INA · comentario opcional'}
          </span>}
        </div>
        {ready&&!summary.canSave&&<div role="alert" style={{marginTop:11,display:'flex',gap:10,alignItems:'center',
          justifyContent:'space-between',flexWrap:'wrap',border:'1px solid #F0D5A7',borderRadius:8,
          padding:'9px 11px',background:'#FFFAEE',fontSize:12,fontWeight:700,color:'#88520B'}}>
          <span>{summary.pending?'Faltan '+summary.pending+' asistencias. ':''}
            {summary.ina&&summary.missingComments.length?'Faltan '+summary.missingComments.length+' comentarios INA. ':''}
            Completá los campos señalados para cerrar la clase.</span>
          <button type="button" onClick={jumpPending} style={{background:'#FFF',border:'1px solid #D8B978',
            color:'#724606',padding:'7px 11px',borderRadius:7,cursor:'pointer',fontWeight:850}}>Ir al primer pendiente</button>
        </div>}
      </div>
      {status==='loading'&&<div style={{padding:16,fontSize:12,color:'#64748B'}}>Consultando la lista y el programa oficial…</div>}
      {status==='error'&&<div style={{padding:14,background:'#FFF0EE',color:'#912922',fontSize:12}}>
        No se pudo verificar el programa o recuperar el borrador.
        <button type="button" onClick={onRetry} style={{marginLeft:9}}>Reintentar</button>
      </div>}
      {ready&&<div className="f102-list" aria-label="Listado completo de estudiantes">
        {(roster||[]).map((s,i)=>{
          const code=String(s.code||''),mark=states?.[code]||'?',
            note=String(comments?.[code]||''),hasNote=!!note.trim(),
            missingMark=mark!=='P'&&mark!=='A',missingNote=summary.ina&&!hasNote;
          return <div id={'f102-row-'+code} className="f102-row" key={code}
            style={{background:(missingMark||missingNote)?'#FFFCF5':i%2?'#F9FBFE':'#FFF'}}>
            <div style={{minWidth:0}}>
              <div style={{fontSize:13,fontWeight:850,color:'#1B3453',lineHeight:1.35,overflowWrap:'anywhere'}}>{s.name}</div>
              <div style={{fontSize:11,color:'#6B7C91',marginTop:4}}>
                Código {code}{String(s.estatus||'').toUpperCase()==='RI'?' · RI (seguimiento de ausencias)':''}
              </div>
            </div>
            <div role="group" aria-label={'Asistencia de '+s.name} style={{display:'flex',alignItems:'center',gap:4}}>
              {[['P','#18733B','#E5F5E9','Presente'],['A','#B52C25','#FCEBE8','Ausente'],['?','#8A6524','#FFF4DF','Pendiente']].map(([v,color,bg,title])=>
                <button type="button" key={v} title={title} aria-label={title+' · '+s.name}
                  aria-pressed={mark===v} onClick={()=>onMark(code,v)}
                  style={{height:37,minWidth:37,border:'1.5px solid '+(mark===v?color:'#D4DEE9'),
                    borderRadius:8,fontSize:12,fontWeight:900,color:mark===v?color:'#6C7B8E',
                    background:mark===v?bg:'#FFF',cursor:busy?'wait':'pointer'}}>
                  {v==='?'?'—':v}</button>)}
              {missingMark&&<span title="Sin marcar" style={{color:'#9B6111',fontWeight:900,fontSize:16}}>!</span>}
            </div>
            <div className="f102-note">
              <label htmlFor={'f102-comment-'+code} style={{display:'flex',justifyContent:'space-between',
                flexWrap:'wrap',gap:4,alignItems:'center',fontSize:11,fontWeight:850,marginBottom:5,
                color:missingNote?'#9E431D':hasNote?'#17613A':'#64748B'}}>
                <span>{summary.ina?'Comentario obligatorio':'Comentario (opcional)'}</span>
                <span>{hasNote?'✓ Listo':missingNote?'● Falta comentario':'Sin comentario'} · {note.length}/800</span>
              </label>
              <textarea className="f102-textarea" id={'f102-comment-'+code} rows={2} maxLength={800}
                aria-invalid={missingNote} value={note}
                placeholder={summary.ina?'Escribí aquí la retroalimentación obligatoria de este estudiante…':'Observación individual (opcional)…'}
                onChange={e=>onComment(code,e.target.value)}
                style={{borderColor:missingNote?'#DA9A72':hasNote?'#8EBCA2':'#C7D4E3'}}/>
            </div>
          </div>;
        })}
      </div>}
      <div style={{padding:'13px 17px',position:'sticky',bottom:0,zIndex:2,
        background:'#F8FBFF',borderTop:'1px solid #D6E3F0',display:'flex',justifyContent:'space-between',
        gap:12,alignItems:'center',flexWrap:'wrap'}}>
        <div>
          <div style={{fontSize:12,fontWeight:900,color:dirty?'#975A0B':'#236044'}}>
            {ready?(saveError?'Error al sincronizar':busy?'Sincronizando…':dirty?'Guardando cambios…':'✓ Todos los cambios guardados'):'Esperando validación'}
          </div>
          <div style={{fontSize:11,color:'#5C708A',marginTop:2}}>
            {saveError?'Reintentá guardar; no salgas hasta que se confirme.':summary.canSave?'Lista completa: podés cerrar la clase':summary.ina?'Podés avanzar; el comentario INA se exige al cierre':'Podés ir completando la asistencia'}
          </div>
        </div>
        {saveError&&<button type="button" className="btn btn-ghost" onClick={onSaveNow} disabled={busy}>Reintentar guardado</button>}
        <button type="button" className="btn btn-primary" onClick={onFinalize}
          disabled={!ready||!summary.canSave||dirty||busy||saveError||!canFinalize}
          style={{padding:'12px 21px',fontSize:13,fontWeight:900}}>
          Guardar y cerrar clase
        </button>
      </div>
      {notice&&<div role="status" style={{padding:'8px 15px 12px',fontSize:12,color:'#4C6178'}}>{notice}</div>}
    </div>
  </section>;
}

// F111 ATT-EDIT · Editor acotado para una clase cerrada. La identidad,
// permisos, marcas y persistencia se verifican en CORE; no se reutiliza
// registrarAsistencia ni el flujo de cierre para corregir historia.
// Editor de asistencia y comentarios. Texto orientado al personal docente.
function ClosedAttendanceEditorF111({meta,lesson,riel,onClose,onSaved}) {
  const group=tvGroupCode(meta),level=tvNivelId(meta),number=Number(lesson?.leccion||0);
  const [loading,setLoading]=React.useState(true);
  const [saving,setSaving]=React.useState(false);
  const [rows,setRows]=React.useState([]);
  const [form,setForm]=React.useState({});
  const [error,setError]=React.useState('');
  const [notice,setNotice]=React.useState('');
  const [busyVerify,setBusyVerify]=React.useState(false);
  const [serverReady,setServerReady]=React.useState(false);
  const [validationAttempted,setValidationAttempted]=React.useState(false);
  const request={cod_grupo:group,nivel:level,leccion:number,riel};
  const load=React.useCallback(async()=>{
    setLoading(true);setError('');setNotice('');setServerReady(false);setValidationAttempted(false);
    try{
      const r=await postTeacher('docenteGetAsistenciaCerradaF111',request,45000);
      if(!r?.ok||r.clase_cerrada!==true||r.cod_grupo!==group||
         r.nivel!==level||r.riel!==riel||Number(r.leccion)!==number||
         !Array.isArray(r.rows))throw Error(r?.error||'No se pudo cargar la lista.');
      const values={};
      r.rows.forEach(x=>{
        values[x.code]={
          presente:typeof x.presente==='boolean'?x.presente:
            typeof x.sugerencia_presente==='boolean'?x.sugerencia_presente:null,
          comentario:x.comentario||''
        };
      });
      setRows(r.rows);setForm(values);setServerReady(true);
    }catch(e){
      setRows([]);setForm({});
      setError('No se pudo cargar la lista. Volvé a intentarlo.');
    }finally{setLoading(false);}
  },[group,level,number,riel]);
  React.useEffect(()=>{void load();},[load]);
  const changes=rows.filter(x=>{
    const v=form[x.code];
    return x.editable===true&&v&&
      (v.presente!==x.presente||v.comentario!==(x.comentario||''));
  }).map(x=>({
    cod_estudiante:x.code,antes:x.presente,presente:form[x.code].presente,
    comentario_antes:x.comentario||'',comentario:form[x.code].comentario
  }));
  const attendanceChanges=changes.filter(x=>x.presente!==x.antes).length;
  const commentChanges=changes.filter(x=>x.comentario!==x.comentario_antes).length;
  const pending=rows.filter(x=>x.presente===null).length;
  const missingComments=rows.filter(x=>x.editable===true&&
    !String(form[x.code]?.comentario||'').trim());
  const dirty=changes.length>0;
  const stop=()=>{if(saving||busyVerify)return;
    if(dirty&&!window.confirm('Tenés cambios sin guardar. ¿Cerrar?'))return;
    onClose&&onClose();
  };
  const update=(code,patch)=>{
    setForm(v=>({...v,[code]:{...v[code],...patch}}));
    setNotice('');setError('');
  };
  const save=async()=>{
    if(!serverReady||!dirty||saving||busyVerify)return;
    if(missingComments.length){
      setValidationAttempted(true);
      setError('Faltan comentarios de '+missingComments.length+
        ' estudiante(s). Completalos antes de guardar.');
      return;
    }
    if(!window.confirm('¿Guardar los cambios en esta lista?'))return;
    setSaving(true);setError('');setNotice('');
    let acknowledged=false;
    try{
      const r=await postTeacher('docenteEditarAsistenciaCerradaF111',{
        ...request,cambios:changes
      },90000);
      if(!r?.ok)throw Error(r?.error||'No se pudo confirmar el guardado.');
      if(Number(r.asistencias_editadas)!==attendanceChanges||
         Number(r.comentarios_editados)!==commentChanges||
         r.sesion_sigue_cerrada!==true)
        throw Error('No se confirmaron todos los cambios.');
      acknowledged=true;setBusyVerify(true);
      const after=await postTeacher('docenteGetAsistenciaCerradaF111',request,45000);
      if(!after?.ok||!Array.isArray(after.rows)||after.clase_cerrada!==true||
         after.cod_grupo!==group||after.nivel!==level||after.riel!==riel||
         Number(after.leccion)!==number)
        throw Error('No se pudo comprobar la lista guardada.');
      const unmatched=changes.filter(ch=>{
        const x=after.rows.find(a=>a.code===ch.cod_estudiante);
        return !x||x.presente!==ch.presente||(x.comentario||'')!==ch.comentario;
      });
      if(unmatched.length)throw Error('No se pudieron comprobar todos los cambios.');
      setRows(after.rows);
      const values={};
      after.rows.forEach(x=>{values[x.code]={presente:x.presente,comentario:x.comentario||''};});
      setForm(values);
      setNotice('Cambios guardados correctamente.');
      const fresh={};after.rows.forEach(x=>{if(typeof x.presente==='boolean')
        fresh[x.code]={presente:x.presente,comentario:x.comentario||''};});
      onSaved&&onSaved(fresh,changes.length);
    }catch(e){
      setError(acknowledged?
        'Se recibieron los cambios, pero no se pudo comprobar el resultado. Actualizá la lista antes de intentar guardar otra vez.':
        'No se pudo confirmar el guardado. Volvé a cargar la lista antes de intentarlo otra vez.');
    }finally{setSaving(false);setBusyVerify(false);}
  };
  return <div role="presentation" style={{position:'fixed',inset:0,zIndex:2500,
    background:'rgba(4,19,41,.62)',display:'grid',placeItems:'center',padding:12}}>
    <section role="dialog" aria-modal="true" aria-label="Editar lista de clase"
      data-f111-closed-attendance-editor="true"
      style={{width:'min(790px,100%)',maxHeight:'min(92vh,900px)',background:'#FFF',
        borderRadius:16,boxShadow:'0 24px 80px rgba(0,0,0,.25)',
        display:'flex',flexDirection:'column',overflow:'hidden'}}>
      <header style={{padding:'16px 20px',borderBottom:'1px solid #DFE5EE',
        display:'flex',justifyContent:'space-between',gap:12,alignItems:'center'}}>
        <div>
          <h2 style={{fontSize:20,margin:0,color:'#001E47'}}>Editar lista</h2>
          <div style={{fontSize:12,color:'#55667C',marginTop:5}}>
            {riel==='ican'?'I CAN ':'Lección '}{number} · {group}
          </div>
        </div>
        <button type="button" disabled={saving||busyVerify} onClick={stop}
          aria-label="Cerrar lista" className="btn btn-ghost" style={{fontSize:18}}>×</button>
      </header>
      <div style={{padding:'12px 20px',overflowY:'auto',flex:1,minHeight:100}}>
        {loading&&<div role="status" style={{padding:12,fontSize:13}}>Cargando lista…</div>}
        {error&&<div role="alert" style={{padding:12,borderRadius:9,background:'#FFF0ED',
          color:'#942C25',fontSize:13,marginBottom:12}}>{error}</div>}
        {notice&&<div role="status" style={{padding:12,borderRadius:9,background:'#E9F6EE',
          color:'#17613A',fontSize:13,marginBottom:12}}>{notice}</div>}
        {!loading&&rows.map(s=>{
          const v=form[s.code]||{presente:null,comentario:''};
          const recovered=s.presente===null&&typeof s.sugerencia_presente==='boolean';
          const canEdit=s.editable===true&&serverReady&&!saving&&!busyVerify;
          const changed=!!form[s.code]&&
            (v.presente!==s.presente||v.comentario!==(s.comentario||''));
          const pendingSave=s.presente===null||changed;
          const commentEmpty=!String(v.comentario||'').trim();
          return <div key={s.code}
            data-f111-pending-save={pendingSave?'true':'false'}
            style={{padding:'13px 14px',marginBottom:10,
              border:'1px solid '+(pendingSave?'#E4BA5F':'#E9ECF2'),
              borderRadius:12,background:pendingSave?'#FFF4D5':'#FFFFFF',
              boxShadow:pendingSave?'inset 4px 0 0 #DCA83A':'none'}}>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',
              flexWrap:'wrap',gap:10,marginBottom:8}}>
              <div style={{minWidth:140}}>
                <div style={{fontWeight:800,fontSize:13,color:'#173252'}}>{s.name||s.code}</div>
                <div style={{fontSize:11,color:'#64748B',display:'flex',
                  alignItems:'center',flexWrap:'wrap',gap:7,marginTop:5}}>{s.code}
                  {pendingSave&&<span style={{padding:'4px 9px',borderRadius:999,
                    background:'#FFE3A0',color:'#784400',border:'1px solid #DFB554',
                    fontSize:11,fontWeight:900,letterSpacing:'.015em'}}>
                    {s.presente===null?(recovered?'POR GUARDAR':'PENDIENTE'):'SIN GUARDAR'}
                  </span>}
                </div>
              </div>
              <div role="group" aria-label={'Asistencia de '+(s.name||s.code)}
                style={{display:'flex',gap:7}}>
                {[[true,'Presente','#17613A'],[false,'Ausente','#A62B26']].map(([flag,label,color])=>
                  <button type="button" key={label}
                    aria-label={label+' · '+(s.name||s.code)}
                    aria-pressed={v.presente===flag} disabled={!canEdit}
                    onClick={()=>update(s.code,{presente:flag})}
                    style={{padding:'8px 13px',minHeight:40,borderRadius:8,fontSize:12,fontWeight:800,
                      border:'1.5px solid '+(v.presente===flag?color:'#CBD5E1'),
                      background:v.presente===flag?(flag?'#E8F5EE':'#FDEBE9'):'#FFF',
                      color:v.presente===flag?color:'#52657B',cursor:canEdit?'pointer':'not-allowed'}}>
                    {label}
                  </button>)}
              </div>
            </div>
            <label style={{display:'grid',gap:5,fontSize:12,color:'#405975'}}>
              Comentario <span style={{color:'#B3261E',fontWeight:700}}> *</span>
              <textarea rows={2} maxLength={800} required
                aria-label={'Comentario de '+(s.name||s.code)}
                aria-invalid={validationAttempted&&commentEmpty}
                placeholder="Escribí el comentario de esta clase"
                value={v.comentario}
                disabled={!canEdit}
                onChange={e=>update(s.code,{comentario:e.target.value})}
                style={{width:'100%',resize:'vertical',borderRadius:8,
                  border:'1.5px solid '+(validationAttempted&&commentEmpty?'#C74439':'#D2DBE6'),
                  padding:9,fontSize:12,
                  background:validationAttempted&&commentEmpty?'#FFF0EB':canEdit?'#FFF':'#F8FAFC'}}/>
              {validationAttempted&&commentEmpty&&canEdit&&
                <span style={{fontSize:11,fontWeight:700,color:'#B3261E'}}>
                  Falta el comentario.
                </span>}
            </label>
            {s.editable!==true&&<div style={{fontSize:12,color:'#9B6111',marginTop:5}}>
              Este registro necesita revisión de Administración.
            </div>}
          </div>;
        })}
        {!loading&&!rows.length&&!error&&<p>Esta lista no tiene estudiantes disponibles.</p>}
      </div>
      <footer style={{display:'flex',alignItems:'center',justifyContent:'space-between',
        flexWrap:'wrap',gap:10,padding:'12px 20px',
        borderTop:'1px solid #DFE5EE',background:'#F8FAFE'}}>
        <span style={{fontSize:12,color:'#55667C'}}>
          {missingComments.length
            ?missingComments.length+' comentario(s) pendiente(s) · '+changes.length+' cambio(s) sin guardar'
            :dirty?changes.length+' cambio(s) por guardar'
            :pending?pending+' pendiente(s)':'Sin cambios'}
        </span>
        <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
          <button type="button" className="btn btn-ghost"
            disabled={saving||busyVerify} onClick={stop}>Cerrar</button>
          <button type="button" className="btn btn-ghost"
            disabled={saving||busyVerify}
            onClick={()=>{if(!dirty||window.confirm('¿Descartar cambios sin guardar?'))void load();}}>
            Actualizar lista</button>
          <button type="button" className="btn btn-primary"
            disabled={saving||busyVerify||loading||!serverReady||!dirty}
            onClick={save}>{saving||busyVerify?'Guardando…':'Guardar cambios'}</button>
        </div>
      </footer>
    </section>
  </div>;
}

function LessonDrawerF82({ lesson, meta, roster, asistenciaDetalle, comentariosDetalle, onClose, onChanged, onNavigate, activeSession, activeSessionReady=true, activeSessionError=false }) {
  const [detalle,setDetalle]=React.useState(null), [loading,setLoading]=React.useState(true), [sesion,setSesion]=React.useState(null);
  const [sessionCheck,setSessionCheck]=React.useState('loading');
  const [oralSummary,setOralSummary]=React.useState(null), [busy,setBusy]=React.useState(''), [attendanceOpen,setAttendanceOpen]=React.useState(false), [suspOpen,setSuspOpen]=React.useState(false);
  const [closedAttendanceEditing,setClosedAttendanceEditing]=React.useState(false);
  const [closedAttendanceOverride,setClosedAttendanceOverride]=React.useState(null);
  const [closedAttendanceNotice,setClosedAttendanceNotice]=React.useState('');
  const [draftAttendance,setDraftAttendance]=React.useState({});
  const [draftSaved,setDraftSaved]=React.useState('{}');
  const [draftComments,setDraftComments]=React.useState({});
  const [draftCommentsSaved,setDraftCommentsSaved]=React.useState('{}');
  const [draftRevision,setDraftRevision]=React.useState(0);
  const [draftReload,setDraftReload]=React.useState(0);
  const [draftLoad,setDraftLoad]=React.useState('idle');
  const [draftSaving,setDraftSaving]=React.useState(false);
  const [draftNotice,setDraftNotice]=React.useState('');
  const [draftSaveError,setDraftSaveError]=React.useState(false);
  const draftSavingRef=React.useRef(false);
  const draftLoadedSessionRef=React.useRef('');
  const draftLoadedReloadRef=React.useRef(-1);
  const [draftProgram,setDraftProgram]=React.useState('');
  const nivel=tvNivelId(meta), code=tvGroupCode(meta), today=tvLocalIsoF88();
  const rielLeccion=tvIsIcanEventF96(lesson)?'ican':'curso';
  const railPermissions=meta?.permisos_riel||{};
  const canOperateRail=railPermissions[rielLeccion] !== false;
  const tipoLeccion=tvUpper(lesson?.tipo), closed=tvUpper(lesson?.estado)==='CERRADA', esOral=rielLeccion==='curso'&&(tipoLeccion==='EVAL_ORAL'||[9,17,25,31].includes(Number(lesson?.leccion||0)));
  const esEscrito=rielLeccion==='curso'&&(tipoLeccion==='EVAL_ESCRITO'||[18,32].includes(Number(lesson?.leccion||0)));
  const esExamen=rielLeccion==='curso'&&(esOral||esEscrito||[9,17,18,25,31,32].includes(Number(lesson?.leccion||0)));
  const estadoSesion=tvUpper(sesion?.ESTADO||sesion?.estado);
  const globalEstado=tvUpper(activeSession?.ESTADO||activeSession?.estado);
  const globalOpen=globalEstado==='ABIERTA';
  const globalCode=String(activeSession?.COD_GRUPO||activeSession?.cod_grupo||'');
  const globalNivel=tvUpper(activeSession?.NIVEL||activeSession?.nivel);
  const globalLec=Number(activeSession?.LECCION||activeSession?.leccion||0);
  const globalRiel=String(activeSession?.RIEL||activeSession?.riel||'curso').trim().toLowerCase()==='ican'?'ican':'curso';
  const sameGlobal=globalOpen&&globalCode===String(code)&&globalNivel===tvUpper(nivel)&&globalLec===Number(lesson?.leccion||0)&&globalRiel===rielLeccion;
  const otherGlobal=globalOpen&&!sameGlobal;
  const abierta=estadoSesion==='ABIERTA'||sameGlobal, sesionCerrada=estadoSesion==='CERRADA';
  const draftSessionId=String(sesion?.SESION_ID||(sameGlobal?activeSession?.SESION_ID:'')||'');
  const draftDirty=JSON.stringify(draftAttendance)!==draftSaved||JSON.stringify(draftComments)!==draftCommentsSaved;
  const draftCompletion=tvAttendanceCompletionF102(roster,draftAttendance,draftComments,draftProgram);
  const draftCount={P:draftCompletion.present,A:draftCompletion.absent,pending:draftCompletion.pending};
  const oralTotal=Number(oralSummary?.total||(roster||[]).length||0);
  const oralListoParaCerrar=esOral && oralTotal>0 && Number(oralSummary?.cerradas||0)>=oralTotal;
  const oralContext={grupo:code,nivel,leccion:Number(lesson?.leccion||0),fecha:String(lesson?.fecha||'').slice(0,10)};

  const load=React.useCallback(()=>{
    if(!lesson)return; setLoading(true); setSessionCheck('loading');
    const calls=[
      postTeacher('getLeccionDetalle',{id_leccion:tvLessonIdF82(nivel,lesson.leccion),nivel,leccion:lesson.leccion,riel:rielLeccion},30000),
      postTeacher('getDocenteSesionClaseF77',{cod_grupo:code,nivel,leccion:lesson.leccion,riel:rielLeccion},30000),
      esOral?postTeacher('oralGetResumenGrupo',{cod_grupo:code,nivel,leccion:lesson.leccion},30000):Promise.resolve(null),
    ];
    Promise.allSettled(calls).then(rs=>{
      const a=rs[0].status==='fulfilled'?rs[0].value:null, b=rs[1].status==='fulfilled'?rs[1].value:null, c=rs[2].status==='fulfilled'?rs[2].value:null;
      setDetalle(a?.ok?a.leccion:null);
      if(b?.ok){ setSesion(b.sesion||null); setSessionCheck('ok'); }
      else { setSessionCheck('error'); }
      setOralSummary(c?.ok?c:null);
    }).finally(()=>setLoading(false));
  },[lesson?.leccion,lesson?.fecha,lesson?.tipo,code,nivel,esOral,rielLeccion]);
  React.useEffect(()=>{load();},[load]);
  React.useEffect(()=>{ const k=e=>{if(e.key==='Escape')cerrarPanel();}; window.addEventListener('keydown',k); return()=>window.removeEventListener('keydown',k); },[onClose,draftDirty,abierta,sesionCerrada,draftAttendance,draftComments,draftRevision,draftLoad,draftSaving]);
  React.useEffect(()=>{ const h=()=>load(); window.addEventListener('an:oral-updated',h); return()=>window.removeEventListener('an:oral-updated',h); },[load]);

  // F100: marcas provisionales asociadas a la sesión abierta real. No son asistencia oficial.
  React.useEffect(()=>{
    let alive=true;
    const identity=[code,nivel,lesson?.leccion,rielLeccion,draftSessionId].join('|');
    if(identity===draftLoadedSessionRef.current && draftLoad==='ready' && draftReload===draftLoadedReloadRef.current){
      return ()=>{alive=false;};
    }
    if(!abierta||sesionCerrada||!canOperateRail||!draftSessionId||sessionCheck!=='ok'){
      if(draftLoad!=='ready')setDraftLoad('idle');
      return ()=>{alive=false;};
    }
    setDraftLoad('loading');setDraftNotice('');setDraftSaveError(false);setDraftAttendance({});setDraftSaved('{}');setDraftComments({});setDraftCommentsSaved('{}');setDraftProgram('');setDraftRevision(0);
    postTeacher('getAsistenciaBorradorF100',{
      cod_grupo:code,nivel,leccion:lesson.leccion,riel:rielLeccion,sesion_id:draftSessionId
    },30000).then(r=>{
      if(!alive)return;
      if(!r?.ok)throw Error(r?.error||'No se pudo consultar el borrador de asistencia.');
      const vals={};
      Object.entries(r.estados||{}).forEach(([k,v])=>{if(v==='P'||v==='A')vals[k]=v;});
      const notes={};Object.entries(r.comentarios||{}).forEach(([code,value])=>{
        if(typeof value==='string'&&value.trim())notes[code]=value;
      });
      // F111 R56: RI conserva su matrícula y aparece en cada clase.
      // Sólo en una sesión ABIERTA, si todavía no tiene marca, sugerir A.
      // El profesor puede corregirlo antes del cierre oficial.
      const withRetired={...vals};
      (roster||[]).forEach(est=>{
        if(String(est.estatus||'').toUpperCase()==='RI'&&
           !Object.prototype.hasOwnProperty.call(withRetired,String(est.code)))
          withRetired[String(est.code)]='A';
      });
      setDraftAttendance(withRetired);setDraftSaved(JSON.stringify(vals));
      setDraftComments(notes);setDraftCommentsSaved(JSON.stringify(notes));
      const verifiedProgram=String(r.programa||'').trim().toUpperCase().replace(/\s+/g,'_');
      if(!verifiedProgram)throw Error('No se pudo verificar el programa oficial del grupo.');
      setDraftProgram(verifiedProgram);
      draftLoadedSessionRef.current=identity;draftLoadedReloadRef.current=draftReload;
      setDraftRevision(Number(r.revision)||0);setDraftLoad('ready');
    }).catch(e=>{
      if(!alive)return;
      setDraftLoad('error');
      setDraftNotice(teacherSessionSafeUserError(e?.message,'No se pudo cargar la lista provisional. Reintentá la consulta.','live_attendance_get'));
    });
    return ()=>{alive=false;};
  },[draftSessionId,abierta,sesionCerrada,canOperateRail,sessionCheck,code,nivel,lesson?.leccion,rielLeccion,draftReload]);
  const marcarAsistencia=(studentCode,value)=>{
    if(draftLoad!=='ready')return;
    setDraftSaveError(false);
    setDraftAttendance(prev=>{
      const next={...prev};
      if(value==='?')delete next[studentCode];else next[studentCode]=value;
      return next;
    });
    setDraftNotice('');
  };
  const editarComentario=(studentCode,value)=>{
    if(draftLoad!=='ready')return;
    setDraftSaveError(false);
    setDraftComments(prev=>{const next={...prev};if(!value)delete next[studentCode];else next[studentCode]=value.slice(0,800);return next;});
    setDraftNotice('');
  };
  const guardarBorrador=async()=>{
    if(draftLoad!=='ready'||draftSavingRef.current)return false;
    if(!draftDirty)return true;
    const savedNow={...draftAttendance},serialized=JSON.stringify(savedNow);
    const commentsNow={...draftComments},serializedNotes=JSON.stringify(commentsNow);
    draftSavingRef.current=true;setDraftSaving(true);setDraftNotice('');setDraftSaveError(false);
    try{
      const r=await postTeacher('guardarAsistenciaBorradorF100',{
        cod_grupo:code,nivel,leccion:lesson.leccion,riel:rielLeccion,
        sesion_id:draftSessionId,revision:draftRevision,estados:savedNow,comentarios:commentsNow,modo:'BORRADOR'
      },45000);
      if(!r?.ok)throw Error(r?.error||'No se pudo guardar el avance.');
      setDraftRevision(Number(r.revision)||draftRevision+1);
      setDraftSaved(serialized);setDraftCommentsSaved(serializedNotes);
      setDraftNotice('✓ Avance sincronizado automáticamente.');
      return true;
    }catch(e){
      setDraftSaveError(true);
      setDraftNotice(teacherSessionSafeUserError(e?.message,
        'Sin conexión: tus cambios siguen visibles, pero no se pudieron sincronizar.','live_attendance_save'));
      return false;
    }finally{draftSavingRef.current=false;setDraftSaving(false);}
  };
  // F103: autoguardado del borrador parcial, sin exigir el cierre INA.
  React.useEffect(()=>{
    if(!abierta||sesionCerrada||draftLoad!=='ready'||!draftDirty||draftSaving||draftSaveError)return;
    const timer=setTimeout(()=>{void guardarBorrador();},900);
    return()=>clearTimeout(timer);
  },[draftAttendance,draftComments,draftSaved,draftCommentsSaved,draftSaving,draftSaveError,
      draftLoad,draftSessionId,abierta,sesionCerrada]);
  React.useEffect(()=>{
    const warn=e=>{if(!draftDirty&&!draftSaving)return;e.preventDefault();e.returnValue='';};
    window.addEventListener('beforeunload',warn);
    return()=>window.removeEventListener('beforeunload',warn);
  },[draftDirty,draftSaving]);
  const cerrarPanel=async()=>{
    if(draftSavingRef.current){alert('Esperá a que termine de sincronizar la asistencia.');return;}
    if(draftDirty){const ok=await guardarBorrador();if(!ok)return;}
    onClose();
  };
  const iniciar=async()=>{
    if(!activeSessionReady||activeSessionError){alert('No se pudo verificar la sesión docente global. Reintentá antes de iniciar otra clase.');return;}
    if(otherGlobal){alert(`Ya existe una sesión activa en la lección ${String(globalLec).padStart(2,'0')}. Cerrala antes de iniciar otra clase.`);return;}
    const zoom=prompt('Pegá el link de Zoom para iniciar la clase:'); if(!zoom)return;
    setBusy('start');
    try{
      const r=await postTeacher('docenteIniciarSesionClaseF77',{cod_grupo:code,nivel,leccion:lesson.leccion,riel:rielLeccion,zoom_link:zoom});
      if(!r?.ok)throw new Error(r?.mensaje||r?.error||'No se pudo iniciar la clase.');
      setSesion(r.sesion||r); setSessionCheck('ok'); window.dispatchEvent(new CustomEvent('an:teacher-session-changed')); onChanged&&onChanged();
    }catch(e){alert(teacherSessionSafeUserError(e?.message||String(e),'No se pudo iniciar la clase. Intentá de nuevo.','iniciar_clase_drawer'));}finally{setBusy('');}
  };
  const abrirExamen=()=>{ if(onNavigate) onNavigate('examenes',{oral:oralContext}); };
  const abrirCierre=async()=>{
    if(draftLoad!=='ready'||!draftCompletion.canSave){
      alert('Completá la asistencia y los comentarios INA antes de cerrar esta clase.');return;
    }
    if(!activeSessionReady||activeSessionError){
      alert('No se pudo verificar la sesión docente global. Reintentá cuando se recupere la conexión.');return;
    }
    if(draftSavingRef.current){alert('Esperá a que se terminen de guardar los cambios.');return;}
    if(draftDirty){const ok=await guardarBorrador();if(!ok)return;}
    setAttendanceOpen(true);
  };
  const lessonKey=tvLessonKeyF97(lesson);
  const detByStudent=closedAttendanceOverride||asistenciaDetalle?.[lessonKey]||asistenciaDetalle?.[String(lesson?.leccion)]||{}, comByStudent=comentariosDetalle?.[lessonKey]||comentariosDetalle?.[String(lesson?.leccion)]||{};
  const workflow=()=>{
    if(!canOperateRail) return <div style={{gridColumn:'1/-1',padding:'12px 14px',border:'1px solid #D9C7EA',borderRadius:10,background:'#FBF7FE',color:'#6A3D91',fontWeight:800,textAlign:'center'}}>Esta actividad pertenece al docente asignado a {rielLeccion==='ican'?'Club I CAN':'Inglés Conversacional'}. Podés consultar el registro, pero no iniciarla ni cerrarla.</div>;
    if(!activeSessionReady) return <div style={{gridColumn:'1/-1',padding:'12px 14px',border:'1px solid var(--line)',borderRadius:10,background:'#F8FAFE',color:'var(--ink-3)',fontWeight:800,textAlign:'center'}}>VERIFICANDO SI EXISTE OTRA SESIÓN ACTIVA…</div>;
    if(activeSessionError) return <div style={{gridColumn:'1/-1',padding:'12px 14px',border:'1px solid #F0B9B9',borderRadius:10,background:'#FDECEA',color:'#8B1F1F',fontSize:12,fontWeight:800,lineHeight:1.5}}>No se pudo verificar la sesión docente global. No se muestran acciones para evitar abrir dos clases al mismo tiempo.</div>;
    if(loading||sessionCheck==='loading') return <div style={{gridColumn:'1/-1',padding:'12px 14px',border:'1px solid var(--line)',borderRadius:10,background:'#F8FAFE',color:'var(--ink-3)',fontWeight:800,textAlign:'center'}}>VERIFICANDO ESTADO DE LA CLASE…</div>;
    if(sessionCheck==='error') return <div style={{gridColumn:'1/-1',padding:'12px 14px',border:'1px solid #F0B9B9',borderRadius:10,background:'#FDECEA',display:'flex',justifyContent:'space-between',gap:10,alignItems:'center',flexWrap:'wrap'}}><span style={{fontSize:12,color:'#8B1F1F',fontWeight:750}}>No se pudo verificar si la clase está abierta o cerrada. No hay acciones disponibles por seguridad.</span><button className="btn btn-ghost" type="button" onClick={load}>REINTENTAR</button></div>;
    if(closed||sesionCerrada) return <button className="btn btn-primary" disabled style={{gridColumn:'1/-1',opacity:.7}}>CLASE CERRADA</button>;
    if(otherGlobal) return <div style={{gridColumn:'1/-1',padding:'12px 14px',border:'1px solid #F0B9B9',borderRadius:10,background:'#FDECEA',color:'#8B1F1F',fontSize:12,fontWeight:800,lineHeight:1.5}}>TENÉS OTRA SESIÓN ACTIVA · Lección {String(globalLec).padStart(2,'0')}. Debés cerrarla antes de iniciar esta clase.</div>;
    if(!abierta) return <button className="btn btn-primary" disabled={!!busy} onClick={iniciar} style={{gridColumn:'1/-1'}}>{busy==='start'?'PREPARANDO MENSAJE A ESTUDIANTES…':'INICIAR CLASE'}</button>;
    const bloqueadoPorOral=esOral&&!oralListoParaCerrar;
    return <button className="btn btn-primary" disabled={bloqueadoPorOral} title={bloqueadoPorOral?'Completá primero el examen oral desde el botón Exámenes.':''} onClick={abrirCierre} style={{gridColumn:'1/-1',opacity:bloqueadoPorOral?.58:1}}>GUARDAR Y CERRAR CLASE</button>;
  };
  return <>
    <div style={{position:'fixed',inset:0,zIndex:1850,background:'rgba(5,18,38,.45)',display:'flex',justifyContent:'flex-end'}} onMouseDown={e=>{if(e.target===e.currentTarget)cerrarPanel();}}>
      <aside data-teacher-level={nivel} data-teacher-lesson={lesson?.leccion} data-teacher-rail={rielLeccion} style={{width:'min(1120px,98vw)',height:'100%',background:'#FFF',boxShadow:'-20px 0 55px rgba(0,0,0,.22)',display:'flex',flexDirection:'column'}}>
        <div style={{padding:'18px 20px',borderBottom:'1px solid var(--line)',display:'flex',justifyContent:'space-between',gap:12}}>
          <div><div style={{...vdLabelStyle,marginBottom:4}}>Detalle de clase</div><div style={{fontFamily:'var(--f-serif)',fontSize:24,fontWeight:700}}>{tvAgendaEventLabelF96(lesson,true)}</div><div style={{fontSize:12,color:'var(--ink-2)',fontWeight:700,marginTop:5}}>{tvGrupoLabel(meta).full}</div><div style={{fontSize:12,color:'var(--ink-3)',marginTop:3}}>Lección {String(lesson?.leccion||'').padStart(2,'0')} · {tvDateLabelF82(lesson?.fecha)}{lesson?.turno?` · ${lesson.turno}`:''} · {tvLessonHoraLabel(lesson, meta)}</div></div>
          <button type="button" onClick={cerrarPanel} style={{border:0,background:'transparent',fontSize:28,cursor:'pointer',color:'var(--ink-3)'}}>×</button>
        </div>
        <div style={{padding:'16px 20px 22px',overflowY:'auto',flex:1}}>
          <div style={{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:9,marginBottom:16}}>
            {workflow()}
            {!loading&&sessionCheck==='ok'&&<>
              {abierta&&esExamen&&<button className="btn btn-primary" type="button" onClick={abrirExamen} style={{gridColumn:'1/-1',background:'#16834A',borderColor:'#16834A'}}>EXÁMENES</button>}
              <TeacherMaterialButtonF82 lesson={lesson} nivel={nivel}/>
              {/* EXUI-05A: Quiz 1 se gestiona solo en Mis exámenes,
                  por grupo autorizado; se retiró la segunda entrada del drawer. */}

              {!closed&&!sesionCerrada&&!abierta&&!otherGlobal&&(tvUpper(lesson?.estado)==='PROGRAMADA'||!lesson?.estado)&&<button className="btn btn-ghost" onClick={()=>setSuspOpen(true)}>SOLICITAR SUSPENSIÓN O REPROGRAMACIÓN</button>}
            </>}
          </div>
          {esOral&&abierta&&<div style={{padding:'10px 12px',borderRadius:10,background:oralListoParaCerrar?'#E8F5E9':'#EAF8EF',color:'#166534',fontSize:12,fontWeight:750,marginBottom:14}}>Examen oral: {oralSummary?.cerradas||0} de {oralSummary?.total??(roster||[]).length} evaluaciones cerradas.{!oralListoParaCerrar?' Aplicá el examen antes de cerrar la clase.':''}</div>}
          {(closed||sesionCerrada)&&<div style={{display:'flex',alignItems:'center',gap:10,
            justifyContent:'space-between',flexWrap:'wrap',padding:'10px 12px',borderRadius:10,
            background:'#E8F5E9',marginBottom:14}}>
            <span style={{color:'#166534',fontWeight:800}}>✓ Clase cerrada</span>
            {canOperateRail&&sessionCheck==='ok'&&<button type="button"
              data-f111-edit-closed-attendance="true" className="btn btn-ghost"
              style={{fontSize:12,fontWeight:850,borderColor:'#A7C9B4',background:'#FFF'}}
              onClick={()=>{setClosedAttendanceNotice('');setClosedAttendanceEditing(true);}}>
              Editar lista
            </button>}
          </div>}
          {closedAttendanceNotice&&<div role="status"
            style={{padding:'8px 12px',background:'#EAF6EF',borderRadius:9,
              color:'#166534',fontSize:12,marginBottom:10}}>{closedAttendanceNotice}</div>}
          {loading?<LoadingState variant="small" title="Cargando detalle…"/>:<>
            <div style={{padding:'16px 17px',border:'1px solid var(--line)',borderRadius:'var(--r-lg)',background:'#FBF7EF',marginBottom:15}}>
              <div style={{...vdLabelStyle,marginBottom:5}}>{detalle?.unidad||`Nivel ${nivel}`}</div>
              <div style={{fontFamily:'var(--f-serif)',fontSize:21,fontWeight:700}}>{detalle?.titulo||'Clase programada'}</div>
              {detalle?.objetivo&&<div style={{marginTop:12}}><div style={vdLabelStyle}>Objetivo</div><div style={{fontSize:13,lineHeight:1.55,marginTop:4}}>{detalle.objetivo}</div></div>}
              {detalle?.speaking&&<div style={{marginTop:10}}><div style={vdLabelStyle}>Speaking</div><div style={{fontSize:12.5,lineHeight:1.5,marginTop:3}}>{detalle.speaking}</div></div>}
              {detalle?.grammar&&<div style={{marginTop:10}}><div style={vdLabelStyle}>Grammar</div><div style={{fontSize:12.5,lineHeight:1.5,marginTop:3}}>{detalle.grammar}</div></div>}
            </div>
            {canOperateRail&&abierta&&!sesionCerrada&&(sessionCheck==='ok'||draftLoad==='ready')&&!otherGlobal?
              <LiveAttendancePanelF100 roster={roster||[]} states={draftAttendance} comments={draftComments} programa={draftProgram} counts={draftCount} saveError={draftSaveError} canFinalize={activeSessionReady&&!activeSessionError}
                status={draftLoad} dirty={draftDirty} busy={draftSaving} notice={draftNotice}
                onMark={marcarAsistencia} onComment={editarComentario} onFinalize={abrirCierre} onSaveNow={guardarBorrador}
                onRetry={()=>{if(draftDirty&&!window.confirm('Se perderán los cambios sin guardar. ¿Volver a consultar?'))return;setDraftReload(x=>x+1);}}/>:
              <>
                <div style={{...vdLabelStyle,marginBottom:8}}>Asistencia registrada</div>
                <div style={{display:'grid',gap:7}}>{(roster||[]).map(s=>{const d=detByStudent[s.code],c=d?comByStudent[s.code]:'';return <div key={s.code} style={{display:'grid',gridTemplateColumns:'1fr auto',gap:10,padding:'9px 11px',border:'1px solid var(--line)',borderRadius:9}}><div><strong style={{fontSize:12}}>{s.name}</strong>{c&&<div style={{fontSize:10,color:'var(--ink-3)',marginTop:3}}>💬 {c}</div>}</div><span style={{fontSize:10,fontWeight:900,color:!d?'var(--ink-3)':d.presente===false?'#B3261E':'#166534'}}>{!d?'Pendiente':d.presente===false?'Ausente':'Presente'}</span></div>;})}</div>
              </>}
          </>}
        </div>
      </aside>
    </div>
    {closedAttendanceEditing&&<ClosedAttendanceEditorF111 meta={meta} lesson={lesson}
      riel={rielLeccion} onClose={()=>setClosedAttendanceEditing(false)}
      onSaved={(fresh,count)=>{setClosedAttendanceOverride(fresh);
        setClosedAttendanceNotice('Cambios guardados.');
        setClosedAttendanceEditing(false);onChanged&&onChanged();}}/>}
    {attendanceOpen&&typeof ModalCierreLeccion==='function'&&<ModalCierreLeccion initialAttendance={draftAttendance} initialComments={draftComments} requireExplicitAttendance={true} lec={{cod_grupo:code,nivel,leccion:lesson.leccion,fecha:lesson.fecha,turno:tvLessonHoraLabel(lesson,meta),hora_inicio:rielLeccion==='ican'?(meta?.hora_i_ican||meta?.hora_inicio_ican||lesson.hora_inicio||''):(lesson.hora_inicio||''),hora_fin:rielLeccion==='ican'?(meta?.hora_f_ican||meta?.hora_fin_ican||lesson.hora_fin||''):(lesson.hora_fin||''),tipo:lesson.tipo,riel:rielLeccion,programa:meta?.programa||'',progress_check:lesson?.progress_check===true,horario_label:tvGrupoLabel(meta).full,estado:lesson.estado}} docenteNombre={meta?.docente||''} registradoPor={meta?.docente||''} submitLabel="Guardar asistencia y cerrar clase" submitFn={(body)=>postTeacher('docenteCerrarClaseConAsistenciaF87',body,45000)} onClose={()=>setAttendanceOpen(false)} onSuccess={(res)=>{setAttendanceOpen(false);setSesion(res?.sesion||{ESTADO:'CERRADA'});setSessionCheck('ok');window.dispatchEvent(new CustomEvent('an:teacher-session-changed'));onChanged&&onChanged();}} onSolicitudEnviada={()=>{setAttendanceOpen(false);onChanged&&onChanged();}}/>}
    {suspOpen&&typeof ModalSolicitarSuspension==='function'&&<ModalSolicitarSuspension lec={{cod_grupo:code,nivel,leccion:lesson.leccion,fecha:lesson.fecha,turno:lesson.turno,tipo:lesson.tipo,estado:lesson.estado,hora_inicio:lesson.hora_inicio,hora_fin:lesson.hora_fin,riel:rielLeccion}} solicitante={meta?.docente||''} onCerrar={()=>setSuspOpen(false)} onEnviada={()=>{setSuspOpen(false);onChanged&&onChanged();}}/>}
  </>;
}

function NotaDetalleDrawerF79({ estudiante, nota, attendance, commentsSummary, commentsByLesson, onClose }) {
  if (!estudiante) return null;
  const defs = [
    ['ORAL_1','Lección 09 · Oral 1'], ['ORAL_2','Lección 17 · Oral 2'],
    ['ESCRITO_1','Lección 18 · Escrito 1'], ['ORAL_3','Lección 25 · Oral 3'],
    ['ORAL_4','Lección 31 · Oral 4'], ['ESCRITO_2','Lección 32 · Escrito 2'],
    ['SOCIAL','Social Skill'],
    ...(tvUpper(nota?.programa)==='INA' ? [['ICAN','Club I CAN · asistencia']] : []),
  ];
  return <div style={{ position:'fixed', inset:0, zIndex:1900, background:'rgba(7,22,45,.48)', display:'flex', justifyContent:'flex-end' }} onMouseDown={e=>{ if(e.target===e.currentTarget) onClose(); }}>
    <aside style={{ width:'min(440px, 94vw)', height:'100%', background:'#FFF', boxShadow:'-18px 0 50px rgba(0,0,0,.2)', display:'flex', flexDirection:'column' }}>
      <div style={{ padding:'22px 22px 18px', borderBottom:'1px solid var(--line)', display:'flex', justifyContent:'space-between', gap:12 }}>
        <div>
          <div style={{ ...vdLabelStyle, marginBottom:5 }}>Historial académico</div>
          <div style={{ fontFamily:'var(--f-serif)', fontSize:22, fontWeight:700 }}>{estudiante.name}</div>
          <div style={{ color:'var(--ink-3)', fontSize:12, marginTop:3 }}>Código {estudiante.code}</div>
        </div>
        <button type="button" onClick={onClose} style={{ border:0, background:'transparent', fontSize:24, cursor:'pointer', color:'var(--ink-3)' }}>×</button>
      </div>
      <div style={{ padding:22, overflowY:'auto', flex:1 }}>
        <div style={{ padding:'18px 20px', borderRadius:'var(--r-lg)', background:'var(--an-navy)', color:'#FFF', marginBottom:18 }}>
          <div style={{ fontSize:11, letterSpacing:'.12em', textTransform:'uppercase', opacity:.75 }}>Nota acumulada</div>
          <div style={{ fontSize:42, fontWeight:900, lineHeight:1.05, marginTop:4 }}>{nota?.tiene_notas ? nota.nota_total : '—'}</div>
          <div style={{ fontSize:12, opacity:.78, marginTop:4 }}>{nota?.tiene_notas ? 'Puntos oficiales acumulados' : 'Sin notas oficiales registradas'}</div>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,minmax(0,1fr))', gap:10, marginBottom:16 }}>
          <div style={{ border:'1px solid var(--line)', borderRadius:'var(--r-md)', padding:'10px 12px', background:'#F9FBFD' }}>
            <div style={{ ...vdLabelStyle, marginBottom:6 }}>Asistencia</div>
            <div style={{ fontSize:22, fontWeight:900, color:'var(--an-navy)' }}>{Number(attendance?.total)>0 && Number.isFinite(Number(attendance?.pct)) ? `${Math.round(Number(attendance.pct))}%` : '—'}</div>
            <div style={{ fontSize:10, color:'var(--ink-3)', marginTop:2 }}>{Number(attendance?.presentes||0)} presentes · {Math.max(0,Number(attendance?.total||0)-Number(attendance?.presentes||0))} ausencias</div>
          </div>
          <div style={{ border:'1px solid var(--line)', borderRadius:'var(--r-md)', padding:'10px 12px', background:'#F9FBFD' }}>
            <div style={{ ...vdLabelStyle, marginBottom:6 }}>Comentarios</div>
            <div style={{ fontSize:22, fontWeight:900, color:'var(--an-navy)' }}>{Number(commentsSummary?.total||0)}</div>
            <div style={{ fontSize:10, color:'var(--ink-3)', marginTop:2 }}>Retroalimentaciones registradas</div>
          </div>
          <div style={{ border:'1px solid var(--line)', borderRadius:'var(--r-md)', padding:'10px 12px', background:'#F9FBFD' }}>
            <div style={{ ...vdLabelStyle, marginBottom:6 }}>Club I CAN</div>
            <div style={{ fontSize:22, fontWeight:900, color:'#6A3D91' }}>{Number(nota?.componentes?.ICAN?.pct_asistencia||0)}%</div>
            <div style={{ fontSize:10, color:'var(--ink-3)', marginTop:2 }}>{Number(nota?.componentes?.ICAN?.asistidas||0)}/{Number(nota?.componentes?.ICAN?.requeridas||16)} sesiones</div>
          </div>
        </div>
        {!!(commentsByLesson && commentsByLesson.length) && <div style={{ marginBottom:16 }}>
          <div style={{ ...vdLabelStyle, marginBottom:8 }}>Comentarios del docente</div>
          <div style={{ display:'grid', gap:8 }}>
            {commentsByLesson.slice(0,8).map((row, idx) => <div key={`${row.key||idx}-${idx}`} style={{ border:'1px solid var(--line)', borderRadius:'var(--r-md)', padding:'10px 12px', background:'#FFF' }}>
              <div style={{ fontSize:10.5, fontWeight:900, color:row.isIcan?'#6A3D91':row.isPC?'#A45D00':'var(--an-navy)' }}>{row.label}</div>
              <div style={{ fontSize:10, color:'var(--ink-3)', marginTop:2 }}>{row.fecha || 'Sin fecha'}</div>
              <div style={{ fontSize:12, color:'var(--ink-2)', marginTop:6, lineHeight:1.45 }}>{row.comment}</div>
            </div>)}
          </div>
        </div>}
        <div style={{ display:'grid', gap:10 }}>
          {defs.map(([key,label]) => {
            const c = nota?.componentes?.[key];
            const value = c?.puntos ?? 0;
            return <div key={key} style={{ border:'1px solid var(--line)', borderRadius:'var(--r-md)', padding:'12px 14px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:12 }}>
              <div>
                <div style={{ fontWeight:750, fontSize:13 }}>{label}</div>
                <div style={{ fontSize:10, color:'var(--ink-3)', marginTop:2 }}>{key}</div>
              </div>
              <div style={{ textAlign:'right' }}>
                <strong style={{ fontSize:18, color:value ? 'var(--an-navy)' : 'var(--ink-3)' }}>{value || '—'}</strong>
                <div style={{ fontSize:10, color:'var(--ink-3)' }}>de {c?.max ?? (key==='ICAN'?20:key==='SOCIAL'?10:15)}</div>
                {key==='ICAN'&&<div style={{fontSize:9,color:'#6A3D91',fontWeight:800,marginTop:2}}>{Number(c?.asistidas||0)}/{Number(c?.requeridas||16)} sesiones · {Number(c?.pct_asistencia||0)}%</div>}
              </div>
            </div>;
          })}
        </div>
      </div>
    </aside>
  </div>;
}

function tvSearchNormalizeF98(value) {
  return String(value == null ? '' : value)
    .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .toUpperCase().replace(/[^A-Z0-9]+/g,' ').replace(/\s+/g,' ').trim();
}
function tvTodayIsoCostaRicaF98() {
  try {
    const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Costa_Rica',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    const map={};parts.forEach(p=>{if(p.type!=='literal')map[p.type]=p.value;});
    return `${map.year}-${map.month}-${map.day}`;
  } catch (_) {
    return new Date(Date.now()-6*60*60*1000).toISOString().slice(0,10);
  }
}

function RosterAcademicoF79({ roster, contactos={}, lecciones, asistenciaDetalle, asistenciaGrupo, comentariosDetalle, notasGrupo, meta, programa, docenteNombre, leccionHoy, onSaved, onNavigate, activeSession, activeSessionReady=true, activeSessionError=false }) {
  const todayIso=tvTodayIsoCostaRicaF98();
  const allLessons=React.useMemo(()=>(lecciones||[])
    .filter(l=>tvUpper(l.tipo)!=='FERIADO')
    .slice()
    .sort(tvLessonSortF97)
    .slice(0,64),[lecciones]);
  const courseCount=React.useMemo(()=>allLessons.filter(l=>!tvIsIcanEventF96(l)).length,[allLessons]);
  const icanCount=React.useMemo(()=>allLessons.filter(tvIsIcanEventF96).length,[allLessons]);
  const programLabel=tvUpper(meta?.programa||meta?.tipo_programa||meta?.modelo_programa||programa||'').replace(/[_-]+/g,' ').replace(/\s+/g,' ').trim();
  const programSaysNoIcan=programLabel.includes('SIN INA')||programLabel.includes('PROGRAMA LIBRE')||programLabel==='LIBRE'||programLabel==='NO INA';
  const programSaysIna=!programSaysNoIcan&&/(^| )INA( |$)/.test(programLabel);
  const iCanApplies=icanCount>0||programSaysIna;
  const groupCode=tvGroupCode(meta);
  const viewStorageKey=`an_teacher_attendance_view:${groupCode||'default'}`;
  const [viewMode,setViewMode]=React.useState('total');
  const [studentSearch,setStudentSearch]=React.useState('');
  const filteredRoster=React.useMemo(()=>{
    const terms=tvSearchNormalizeF98(studentSearch).split(' ').filter(Boolean);
    if(!terms.length)return roster||[];
    return (roster||[]).filter(r=>{
      const haystack=tvSearchNormalizeF98([r?.name,r?.nombre,r?.code,r?.codigo,r?.cedula,r?.CEDULA,r?.NUM_CEDULA].filter(Boolean).join(' '));
      return terms.every(term=>haystack.includes(term));
    });
  },[roster,studentSearch]);
  React.useEffect(()=>setStudentSearch(''),[groupCode]);
  React.useEffect(()=>{
    let saved='total';
    try{saved=sessionStorage.getItem(viewStorageKey)||'total';}catch(_){}
    if(!['total','curso','ican'].includes(saved))saved='total';
    if(saved==='ican'&&!iCanApplies)saved='total';
    setViewMode(saved);
  },[viewStorageKey,iCanApplies]);
  const selectView=React.useCallback((mode)=>{
    const clean=['total','curso','ican'].includes(mode)?mode:'total';
    if(clean==='ican'&&!iCanApplies)return;
    setViewMode(clean);
    try{sessionStorage.setItem(viewStorageKey,clean);}catch(_){}
  },[iCanApplies,viewStorageKey]);
  const lessons=React.useMemo(()=>{
    if(viewMode==='curso')return allLessons.filter(l=>!tvIsIcanEventF96(l));
    if(viewMode==='ican')return allLessons.filter(tvIsIcanEventF96);
    return allLessons;
  },[allLessons,viewMode]);
  const pickNextLesson=React.useCallback((rows)=>{
    const list=rows||[];
    const upcoming=list.find(l=>String(l.fecha||'')>=todayIso&&tvUpper(l.estado)!=='CERRADA');
    if(upcoming)return {...upcoming,__tvNextState:'upcoming'};
    const pendingClose=list.find(l=>String(l.fecha||'')!==''&&String(l.fecha||'')<todayIso&&tvUpper(l.estado)!=='CERRADA');
    if(pendingClose)return {...pendingClose,__tvNextState:'pending_close'};
    return list[list.length-1]||null;
  },[todayIso]);
  const nextCourseLesson=React.useMemo(()=>pickNextLesson(allLessons.filter(l=>!tvIsIcanEventF96(l))),[allLessons,pickNextLesson]);
  const nextIcanLesson=React.useMemo(()=>pickNextLesson(allLessons.filter(tvIsIcanEventF96)),[allLessons,pickNextLesson]);
  const nextLesson=React.useMemo(()=>pickNextLesson(lessons),[lessons,pickNextLesson]);
  const nextKey=nextLesson?`${tvLessonKeyF97(nextLesson)}|${String(nextLesson.fecha||'')}`:'';
  const isRailNext=React.useCallback((lesson)=>{
    const target=viewMode==='total'?nextLesson:(tvIsIcanEventF96(lesson)?nextIcanLesson:nextCourseLesson);
    return !!target&&target.__tvNextState!=='pending_close'&&tvLessonKeyF97(lesson)===tvLessonKeyF97(target)&&String(lesson.fecha||'')===String(target.fecha||'')&&tvUpper(lesson.estado)!=='CERRADA';
  },[nextCourseLesson,nextIcanLesson,nextLesson,viewMode]);
  const isRailPendingClose=React.useCallback((lesson)=>{
    const target=viewMode==='total'?nextLesson:(tvIsIcanEventF96(lesson)?nextIcanLesson:nextCourseLesson);
    return !!target&&target.__tvNextState==='pending_close'&&tvLessonKeyF97(lesson)===tvLessonKeyF97(target)&&String(lesson.fecha||'')===String(target.fecha||'')&&tvUpper(lesson.estado)!=='CERRADA';
  },[nextCourseLesson,nextIcanLesson,nextLesson,viewMode]);
  const [selectedStudent,setSelectedStudent]=React.useState(null),[selectedLesson,setSelectedLesson]=React.useState(null);
  const calendarRef=React.useRef(null), topScrollRef=React.useRef(null), positionedRef=React.useRef('');
  const COL_W=94, LEFT_W=384, RIGHT_W=154, HEADER_H=104, ROW_H=168;

  React.useEffect(()=>{
    const box=calendarRef.current;
    if(!box||!lessons.length||!nextLesson)return;
    const key=`${tvGroupCode(meta)}|${viewMode}|${nextKey}|${lessons.length}`;
    if(positionedRef.current===key)return;
    positionedRef.current=key;
    const idx=lessons.findIndex(l=>tvLessonKeyF97(l)===tvLessonKeyF97(nextLesson)&&String(l.fecha||'')===String(nextLesson.fecha||''));
    requestAnimationFrame(()=>{
      const penultimateX=Math.max(0,box.clientWidth-(2*COL_W));
      const actualX=Math.max(0,idx)*COL_W;
      const targetLeft=Math.max(0,actualX-penultimateX);
      box.scrollLeft=targetLeft;
      if(topScrollRef.current)topScrollRef.current.scrollLeft=targetLeft;
    });
  },[tvGroupCode(meta),viewMode,nextKey,lessons.length]);

  const syncHorizontalScroll=(source,targetRef)=>{
    const target=targetRef.current;
    if(target&&Math.abs(target.scrollLeft-source.currentTarget.scrollLeft)>1)target.scrollLeft=source.currentTarget.scrollLeft;
  };
  const scrollBy=d=>{
    const box=calendarRef.current;
    if(!box)return;
    box.scrollBy({left:d,behavior:'smooth'});
  };
  const activeCode=String(activeSession?.COD_GRUPO||activeSession?.cod_grupo||''), activeLec=Number(activeSession?.LECCION||activeSession?.leccion||0), activeRiel=String(activeSession?.RIEL||activeSession?.riel||'curso').trim().toLowerCase()==='ican'?'ican':'curso';
  const tableBase={border:0,borderRadius:0,boxShadow:'none',margin:0,tableLayout:'fixed',borderCollapse:'separate',borderSpacing:0,background:'#fff'};
  const headCell={height:HEADER_H,minHeight:HEADER_H,maxHeight:HEADER_H,verticalAlign:'middle',borderBottom:'1px solid var(--line)',background:'var(--surface-2)',padding:'9px 10px'};
  const bodyCell={height:ROW_H,minHeight:ROW_H,maxHeight:ROW_H,verticalAlign:'middle',borderBottom:'1px solid var(--line)',background:'#fff',padding:'7px 10px'};

  return <>
    <div className="card teacher-roster-fixed" style={{padding:0,overflow:'hidden',width:'100%',maxWidth:'100%',minWidth:0}}>
      <div style={{padding:'14px 16px',display:'flex',justifyContent:'space-between',alignItems:'center',gap:12,flexWrap:'wrap',borderBottom:'1px solid var(--line)'}}>
        <div style={{minWidth:240,flex:'1 1 320px'}}>
          <div className="card-title">{tvF111Translate('Cronograma del grupo')}</div>
          <div style={{fontSize:10.5,color:'var(--ink-3)',marginTop:3}}>{tvF111Translate(viewMode==='total'?(iCanApplies?'Vista TOTAL: lecciones e I CAN, ordenados por fecha y hora.':'Vista TOTAL: seguimiento de las 32 lecciones del curso.'):viewMode==='curso'?'Vista SOLO LECCIONES: seguimiento de las 32 lecciones del curso.':'Vista SOLO I CAN: seguimiento independiente de las 16 sesiones complementarias.')}</div>
        </div>
        <div style={{display:'flex',alignItems:'center',justifyContent:'flex-end',gap:8,flexWrap:'wrap',flex:'1 1 420px'}}>
          <div role="tablist" aria-label={tvF111Translate("Filtrar asistencia")} style={{display:'inline-flex',gap:5,padding:4,border:'1px solid var(--line)',borderRadius:12,background:'#F7F9FC',flexWrap:'wrap'}}>
            {[
              {id:'total',label:'TOTAL',count:allLessons.length},
              {id:'curso',label:'SOLO LECCIONES',count:courseCount},
              ...(iCanApplies?[{id:'ican',label:'SOLO I CAN',count:icanCount}]:[]),
            ].map(opt=>{
              const active=viewMode===opt.id, purple=opt.id==='ican';
              return <button key={opt.id} type="button" role="tab" aria-selected={active} onClick={()=>selectView(opt.id)} style={{border:'1px solid '+(active?(purple?'#6A3D91':'var(--an-navy)'):'transparent'),background:active?(purple?'#6A3D91':'var(--an-navy)'):'#FFF',color:active?'#FFF':purple?'#6A3D91':'var(--ink-2)',borderRadius:9,padding:'7px 10px',fontSize:9.5,fontWeight:900,letterSpacing:'.02em',cursor:'pointer',whiteSpace:'nowrap'}}>{tvF111Translate(opt.label)} <span style={{opacity:.78}}>({opt.count})</span></button>;
            })}
          </div>
          <div style={{display:'flex',gap:7}}>
            <button type="button" onClick={()=>scrollBy(-6*COL_W)} className="btn btn-ghost" style={{width:38,padding:8}} aria-label="Desplazar columnas a la izquierda">←</button>
            <button type="button" onClick={()=>scrollBy(6*COL_W)} className="btn btn-ghost" style={{width:38,padding:8}} aria-label="Desplazar columnas a la derecha">→</button>
          </div>
        </div>
      </div>

      <div className="teacher-roster-top-scroll-grid" style={{display:'grid',gridTemplateColumns:`${LEFT_W}px minmax(0,1fr) ${RIGHT_W}px`,width:'100%',minWidth:0,background:'#F7F9FC',borderBottom:'1px solid var(--line)'}}>
        <div style={{borderRight:'1px solid var(--line)'}} />
        <div ref={topScrollRef} className="teacher-roster-top-scroll" onScroll={e=>syncHorizontalScroll(e,calendarRef)} aria-label="Desplazamiento horizontal de lecciones">
          <div style={{width:Math.max(COL_W,lessons.length*COL_W),height:1}} />
        </div>
        <div style={{borderLeft:'1px solid var(--line)'}} />
      </div>

      <div className="teacher-roster-fixed-grid" style={{display:'grid',gridTemplateColumns:`${LEFT_W}px minmax(0,1fr) ${RIGHT_W}px`,width:'100%',minWidth:0,background:'#fff'}}>
        <div className="teacher-roster-identity" style={{zIndex:3,borderRight:'1px solid var(--line)',boxShadow:'8px 0 14px -14px rgba(0,0,0,.55)'}}>
          <table className="teacher-roster-fixed-table" style={{...tableBase,width:LEFT_W}}>
            <thead><tr><th style={{...headCell,width:LEFT_W,minWidth:LEFT_W,maxWidth:LEFT_W,textAlign:'left',padding:'9px 12px'}}>
              <label htmlFor={`teacher-student-search-${groupCode||'grupo'}`} style={{display:'block',fontSize:10.5,fontWeight:900,color:'var(--ink-2)',marginBottom:6}}>{tvF111Translate('Buscar estudiante en lista')}</label>
              <input id={`teacher-student-search-${groupCode||'grupo'}`} type="search" value={studentSearch} onChange={e=>setStudentSearch(e.target.value)} placeholder={tvF111Translate('Nombre, apellido, cédula o código')} aria-label="Buscar estudiante por nombre, apellido, cédula o código" style={{width:'100%',height:34,border:'1.5px solid #B7C3D4',borderRadius:8,padding:'0 10px',fontFamily:'inherit',fontSize:10.5,fontWeight:650,color:'var(--ink)',background:'#FFF',outline:'none'}} />
              <div style={{fontSize:8.5,color:'var(--ink-3)',marginTop:4,fontWeight:750}}>{filteredRoster.length} {tvF111Translate('de')} {(roster||[]).length} {tvF111Translate('estudiantes')}</div>
            </th></tr></thead>
            <tbody>{filteredRoster.length?filteredRoster.map((r,i)=>{const contacto=contactos[r.code]||{};return <tr key={r.code||i}>
              <td title={r.cedula?`Cédula ${r.cedula}`:''} style={{...bodyCell,width:LEFT_W,minWidth:LEFT_W,maxWidth:LEFT_W}}>
                <div style={{display:'flex',gap:9,alignItems:'center'}}>
                  <div style={{width:33,height:33,flex:'0 0 33px',borderRadius:'50%',background:'var(--an-navy)',color:'#FFF',display:'flex',alignItems:'center',justifyContent:'center',fontSize:10,fontWeight:800}}>{(r.name||'').split(' ').slice(0,2).map(w=>w[0]).join('')}</div>
                  <div style={{minWidth:0}}>
                    <div style={{fontWeight:750,lineHeight:1.2,fontSize:12,whiteSpace:'normal'}}>{r.name}</div>
                    <div style={{fontSize:10,color:'var(--ink-3)',marginTop:3}}>{tvF111Translate('Código')} {r.code}</div>
                    <div style={{display:'flex',gap:7,flexWrap:'wrap',marginTop:5,fontSize:10,color:'#405776'}}>
                      <span>{tvF111Translate('Edad')}: <b>{Number.isInteger(contacto.edad)?contacto.edad+' '+tvF111Translate('años'):'—'}</b></span>
                      <span>{tvF111Translate('Tel')}: <b title={contacto.telefono?'Doble clic para seleccionar el teléfono':'Teléfono no registrado'}
                        onDoubleClick={contacto.telefono?tvSelectContactTextF104:undefined}
                        style={{userSelect:'text',cursor:contacto.telefono?'text':'default',display:'inline-block'}} >{contacto.telefono||tvF111Translate('Sin dato')}</b></span>
                    </div>
                    <div style={{display:'flex',gap:6,alignItems:'center',marginTop:4,fontSize:10,minWidth:0}}>
                      <span style={{color:'#48617E',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',
                        userSelect:'text',cursor:contacto.correo?'text':'default',display:'inline-block'}}
                        title={contacto.correo?'Doble clic para seleccionar el correo completo':'Correo no registrado'}
                        onDoubleClick={contacto.correo?tvSelectContactTextF104:undefined}>{contacto.correo||tvF111Translate('Sin correo')}</span>
                    </div>
                    {window.F111AttendanceLimit && React.createElement(window.F111AttendanceLimit.Panel,{
                      rows:allLessons.map(l=>{
                        const rail=tvLessonRielF97(l), lessonKey=tvLessonKeyF97(l);
                        // Do not confuse an ordinary lesson with the I CAN session of the same number.
                        const cell=asistenciaDetalle?.[lessonKey]?.[r.code] ||
                          (rail==='curso'?asistenciaDetalle?.[String(l.leccion)]?.[r.code]:null);
                        const rawDuration=Number(l?.duracion_horas||l?.horas_clase||0);
                        const scheduledDuration=rawDuration>0?rawDuration:
                          (rail==='ican'&&icanCount===16?2:
                           rail==='curso'&&courseCount===32?3:
                           rail==='curso'&&courseCount===16?6:null);
                        return {riel:rail,leccion:Number(l.leccion),presente:cell?.presente===true?true:cell?.presente===false?false:null,
                          duracion_horas:scheduledDuration};
                      }),
                      program:meta?.programa||meta?.tipo_programa||programa||'',
                      compact:true,label:tvF111Translate('Estado de asistencia')
                    })}
                  </div>
                </div>
              </td>
            </tr>;}) : <tr><td style={{...bodyCell,width:LEFT_W,minWidth:LEFT_W,maxWidth:LEFT_W,height:ROW_H,color:'var(--ink-3)',fontSize:10.5,fontWeight:750,textAlign:'center'}}>No se encontraron estudiantes.</td></tr>}</tbody>
          </table>
        </div>

        <div ref={calendarRef} className="teacher-roster-calendar-scroll" onScroll={e=>syncHorizontalScroll(e,topScrollRef)} style={{overflowX:'auto',overflowY:'hidden',minWidth:0,scrollbarGutter:'stable',WebkitOverflowScrolling:'touch'}}>
          {!lessons.length?<div style={{minHeight:HEADER_H+(Math.max(1,roster.length)*ROW_H),display:'flex',alignItems:'center',justifyContent:'center',padding:28,textAlign:'center',background:viewMode==='ican'?'#FBF7FE':'#FFF',color:viewMode==='ican'?'#6A3D91':'var(--ink-3)',fontWeight:850,fontSize:12,borderBottom:'1px solid var(--line)'}}>{viewMode==='ican'?'Todavía no hay sesiones I CAN programadas para este grupo.':'No hay actividades programadas en esta vista.'}</div>:<table className="teacher-roster-fixed-table teacher-roster-calendar-table" style={{...tableBase,width:Math.max(COL_W,lessons.length*COL_W),minWidth:Math.max(COL_W,lessons.length*COL_W)}}>
            <thead><tr>{lessons.map(l=>{
              const isNext=isRailNext(l);
              const isPendingClose=isRailPendingClose(l);
              const isToday=String(l.fecha||'')===todayIso;
              const isIcan=tvIsIcanEventF96(l), isPC=tvIsProgressCheckF96(l);
              const isActive=activeCode===tvGroupCode(meta)&&activeLec===Number(l.leccion)&&activeRiel===tvLessonRielF97(l);
              const isExam=[9,17,18,25,31,32].includes(Number(l.leccion||0));
              return <th key={`${tvLessonKeyF97(l)}-${l.fecha}`} onClick={()=>setSelectedLesson({...l,__isNextDate:isNext})} style={{...headCell,minWidth:COL_W,width:COL_W,maxWidth:COL_W,textAlign:'center',cursor:'pointer',background:isActive?'#FDECEA':isNext?(isIcan?'#E4D2F2':'#DDEBFF'):isIcan?'#F0E5F8':isPC?'#FFF1D8':'var(--surface-2)',borderTop:isActive?'4px solid #C62828':isNext?(isIcan?'4px solid #57217F':'4px solid #003B7A'):isIcan?'4px solid #6A3D91':isPC?'4px solid #A45D00':'4px solid transparent',boxShadow:isActive?'0 -5px 16px rgba(198,40,40,.16)':isNext?(isIcan?'0 -5px 18px rgba(87,33,127,.28)':'0 -5px 18px rgba(0,59,122,.22)'):'none'}}>
                <div style={{fontSize:10.5,fontWeight:900,color:isIcan?'#57217F':isPC?'#8A5500':undefined}}>{isIcan?`I CAN ${String(l.leccion).padStart(2,'0')}`:isPC?'Progress Check':tvEvalLabelF86(l.tipo,l.leccion)||`Lec ${String(l.leccion).padStart(2,'0')}`}</div>
                {!isIcan&&(tvEvalLabelF86(l.tipo,l.leccion)||isPC)&&<div style={{fontSize:8,color:'var(--ink-3)',marginTop:1}}>Lec {String(l.leccion).padStart(2,'0')}</div>}
                <div style={{fontSize:8.5,color:isNext?(isIcan?'#57217F':'#003B7A'):'var(--ink-3)',marginTop:2,fontWeight:isNext?850:500}}>{String(l.fecha||'').slice(5).split('-').reverse().join('/')}</div>
                {isActive?<div style={{fontSize:7.2,color:'#C62828',fontWeight:900,marginTop:3}}>SESIÓN ACTIVA</div>:isNext?<div style={{display:'inline-block',fontSize:7,color:'#FFF',background:isIcan?'#57217F':'#003B7A',fontWeight:900,marginTop:4,padding:'2px 5px',borderRadius:999,letterSpacing:'.02em'}}>{isIcan?'PRÓXIMA SESIÓN I CAN':'PRÓXIMA LECCIÓN'}</div>:isPendingClose?<div style={{display:'inline-block',fontSize:7,color:'#FFF',background:'#A45D00',fontWeight:900,marginTop:4,padding:'2px 5px',borderRadius:999,letterSpacing:'.02em'}}>PENDIENTE DE CIERRE</div>:isToday?<div style={{fontSize:7.5,color:'#C67100',fontWeight:900,marginTop:3}}>HOY</div>:null}
                {isExam&&<div style={{fontSize:7.2,color:'#7A1E2C',fontWeight:900,marginTop:2}}>EXAMEN</div>}
              </th>;
            })}</tr></thead>
            <tbody>{filteredRoster.length?filteredRoster.map((r,i)=><tr key={r.code||i}>{lessons.map(l=>{
              const key=tvLessonKeyF97(l),det=asistenciaDetalle?.[key]?.[r.code]||asistenciaDetalle?.[String(l.leccion)]?.[r.code],comment=det?(comentariosDetalle?.[key]?.[r.code]||comentariosDetalle?.[String(l.leccion)]?.[r.code]||''):'',future=String(l.fecha||'')>todayIso,isNext=isRailNext(l),isIcan=tvIsIcanEventF96(l),isPC=tvIsProgressCheckF96(l);
              return <td key={`${r.code}-${key}-${l.fecha}`} onDoubleClick={()=>setSelectedLesson({...l,__isNextDate:isNext})} style={{...bodyCell,minWidth:COL_W,width:COL_W,maxWidth:COL_W,textAlign:'center',padding:'6px 5px',background:isNext?(isIcan?'#F2E8F9':'#F0F7FF'):isIcan?'#FBF7FE':isPC?'#FFFBF2':'#FFF',borderLeft:isNext?`1px solid ${isIcan?'#A985C7':'#8EB9E8'}`:undefined,borderRight:isNext?`1px solid ${isIcan?'#A985C7':'#8EB9E8'}`:undefined}}>
                {det?<div title={comment||'Sin comentario'}><div style={{display:'inline-flex',minWidth:54,justifyContent:'center',padding:'4px 5px',borderRadius:999,fontSize:9,fontWeight:900,color:det.presente===false?'#B3261E':'#166534',background:det.presente===false?'#FDECEA':'#E8F5E9'}}>{det.presente===false?'Ausente':'Presente'}</div>{comment&&<div style={{fontSize:8.3,color:'var(--ink-3)',marginTop:3}}>💬 comentario</div>}</div>:future?<span style={{color:'var(--ink-3)',fontSize:9}}>Programada</span>:<span style={{color:'var(--ink-3)',fontSize:9}}>Pendiente</span>}
              </td>;
            })}</tr>):<tr><td colSpan={Math.max(1,lessons.length)} style={{...bodyCell,height:ROW_H,textAlign:'center',color:'var(--ink-3)',fontSize:10.5,fontWeight:750}}>Ajustá la búsqueda para volver a mostrar estudiantes.</td></tr>}</tbody>
          </table>}
        </div>

        <div className="teacher-roster-final-note" style={{zIndex:3,borderLeft:'1px solid var(--line)',boxShadow:'-8px 0 14px -14px rgba(0,0,0,.55)'}}>
          <table className="teacher-roster-fixed-table" style={{...tableBase,width:RIGHT_W}}>
            <thead><tr><th style={{...headCell,width:RIGHT_W,minWidth:RIGHT_W,maxWidth:RIGHT_W,textAlign:'left'}} >{tvF111Translate('Nota completa')}</th></tr></thead>
            <tbody>{filteredRoster.length?filteredRoster.map((r,i)=>{const note=notasGrupo?.[r.code]||r.note;return <tr key={r.code||i}>
              <td style={{...bodyCell,width:RIGHT_W,minWidth:RIGHT_W,maxWidth:RIGHT_W}}>
                <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:7}}>
                  <div><div style={{fontSize:20,fontWeight:900,color:note?.tiene_notas?'var(--an-navy)':'var(--ink-3)'}}>{note?.tiene_notas?note.nota_total:'—'}</div><div style={{fontSize:8.5,color:'var(--ink-3)'}}>{note?.tiene_notas?'acumulada':'sin notas'}</div></div>
                  <button type="button" className="btn btn-ghost" onClick={()=>setSelectedStudent(r)} style={{padding:'5px 6px',fontSize:8.8,whiteSpace:'nowrap'}} >{tvF111Translate('Ver detalle')}</button>
                </div>
              </td>
            </tr>;}) : <tr><td style={{...bodyCell,width:RIGHT_W,minWidth:RIGHT_W,maxWidth:RIGHT_W,height:ROW_H}} /></tr>}</tbody>
          </table>
        </div>
      </div>
    </div>
    <NotaDetalleDrawerF79
      estudiante={selectedStudent}
      nota={selectedStudent?(notasGrupo?.[selectedStudent.code]||selectedStudent.note):null}
      attendance={selectedStudent?(asistenciaGrupo?.[selectedStudent.code]||null):null}
      commentsSummary={selectedStudent?{ total:Object.values(comentariosDetalle||{}).reduce((acc, bucket) => {
        const txt = bucket && selectedStudent ? String(bucket[selectedStudent.code] || '').trim() : '';
        return acc + (txt ? 1 : 0);
      }, 0) }:null}
      commentsByLesson={selectedStudent?lessons.map(l => {
        const key = tvLessonKeyF97(l);
        const txt = String((comentariosDetalle?.[key]?.[selectedStudent.code]) || (comentariosDetalle?.[String(l.leccion)]?.[selectedStudent.code]) || '').trim();
        if (!txt) return null;
        const isIcan = tvIsIcanEventF96(l), isPC = tvIsProgressCheckF96(l);
        return { key, fecha:l.fecha, isIcan, isPC, label:isIcan?`I CAN ${String(l.leccion).padStart(2,'0')}`:isPC?'Progress Check':`Lección ${String(l.leccion).padStart(2,'0')}`, comment:txt };
      }).filter(Boolean):[]}
      onClose={()=>setSelectedStudent(null)}
    />
    {selectedLesson&&<LessonDrawerF82 lesson={selectedLesson} meta={meta} roster={roster} asistenciaDetalle={asistenciaDetalle} comentariosDetalle={comentariosDetalle} onClose={()=>setSelectedLesson(null)} onChanged={()=>{onSaved&&onSaved();}} onNavigate={onNavigate} activeSession={activeSession} activeSessionReady={activeSessionReady} activeSessionError={activeSessionError}/>}  
  </>;
}
function stickyStudentCellF79(head){ return { position:'sticky', left:0, zIndex:head?8:5, background:head?'var(--surface-2)':'#FFF', boxShadow:'8px 0 14px -14px rgba(0,0,0,.55)', borderRight:'1px solid var(--line)' }; }
function stickyNoteCellF79(head){ return { position:'sticky', right:0, zIndex:head?8:5, background:head?'var(--surface-2)':'#FFF', boxShadow:'-8px 0 14px -14px rgba(0,0,0,.55)', borderLeft:'1px solid var(--line)' }; }
function miniAttendBtn(active, present){ return { border:'1px solid '+(active?(present?'#166534':'#B3261E'):'var(--line)'), background:active?(present?'#E8F5E9':'#FDECEA'):'#FFF', color:active?(present?'#166534':'#B3261E'):'var(--ink-2)', borderRadius:7, padding:'6px 7px', fontSize:9.5, fontWeight:850, cursor:'pointer' }; }

function tvSelectContactTextF104(event){
  // Doble clic: selecciona solo el teléfono/correo, no el renglón ni sus etiquetas.
  event.stopPropagation();
  const textNode=event.currentTarget;
  const selection=window.getSelection?.();
  if(!selection||!textNode)return;
  const range=document.createRange();
  range.selectNodeContents(textNode);
  selection.removeAllRanges();
  selection.addRange(range);
}
// F111 EXAMS-UI-01 — Operación docente por grupo, sobre el MISMO
// calendario autorizado F80 y los componentes de notas oficiales.
// El modelo de Claude es referencia visual: nada de alumnos ni estados ficticios.
const TV_EXAM_DEFS_F111=[
  {key:'ORAL_1',kind:'oral',n:1,lesson:9,units:'1–4'},
  {key:'ORAL_2',kind:'oral',n:2,lesson:17,units:'5–8'},
  {key:'ORAL_3',kind:'oral',n:3,lesson:25,units:'9–12'},
  {key:'ORAL_4',kind:'oral',n:4,lesson:31,units:'13–16'},
  {key:'ESCRITO_1',kind:'written',n:1,lesson:18,units:'1–8'},
  {key:'ESCRITO_2',kind:'written',n:2,lesson:32,units:'9–16'}
];
const TV_EXAM_QUIZ_F111=[
  [4,'1–2'],[8,'3–4'],[13,'5–6'],[16,'7–8'],
  [21,'9–10'],[24,'11–12'],[28,'13–14'],[30,'15–16']
];
function TeacherExamsWorkspaceF111({onNavigate,onWrittenFocus,activeSession,activeSessionReady=true,activeSessionError=false}){
  const teacher=useTeacherSession(activeSession?.COD_GRUPO||activeSession?.cod_grupo||'');
  const {grupos,codGrupo,cambiarGrupo,meta,nivel,roster,notasGrupo,lecciones,programa,loading,error,recargarPanel,asistenciaDetalle,panelScopeF111}=teacher;
  const [historyBusy,setHistoryBusy]=React.useState('');
  const oralOpenRef=React.useRef(null);
  const [oralOpen,setOralOpen]=React.useState(null);
  const [oralElapsed,setOralElapsed]=React.useState(0);
  const beginOralOpen=()=>{
    if(oralOpenRef.current)return null;
    const task={started:Date.now()};
    oralOpenRef.current=task;setOralElapsed(0);setOralOpen(task);
    return task;
  };
  const endOralOpen=task=>{
    if(oralOpenRef.current!==task)return;
    oralOpenRef.current=null;setOralOpen(null);
  };
  React.useEffect(()=>{
    if(!oralOpen)return;
    const tick=()=>setOralElapsed(Math.max(0,Math.floor((Date.now()-oralOpen.started)/1000)));
    tick();const timer=setInterval(tick,250);return()=>clearInterval(timer);
  },[oralOpen]);
  const [historyFeedback,setHistoryFeedback]=React.useState('');
  const [preview,setPreview]=React.useState(null);
  // F111 LIVE · una sola fuente por grupo: lecturas docentes autorizadas de
  // QUIZ_PROGRESS_ATTEMPTS y QUIZ_PROGRESS_APERTURAS, sin datos DEMO.
  // No registrar ni guardar nada; las respuestas no salen al DOM.
  const [pcFocused,setPcFocused]=React.useState(8);
  const [pcReal,setPcReal]=React.useState({status:'idle',grupo:'',nivel:'',leccion:0});
  const [pcModelStatus,setPcModelStatus]=React.useState({group:'',lesson:0,busy:false,message:''});
  const [lateOralStatus,setLateOralStatus]=React.useState({key:'',busy:false,message:''});
  const lateOralSeq=React.useRef(0);
  const en=window.AN_I18N?.getLang?.()==='en';
  const tr=(es,english)=>en?english:es;
  const pal=nivelPal(nivel);
  const groupLabel=tvGrupoLabel(meta);
  const groupCode=String(codGrupo||'');
  React.useEffect(()=>{
    lateOralSeq.current+=1;
    setLateOralStatus({key:'',busy:false,message:''});
    setHistoryFeedback('');
  },[groupCode,nivel]);
  // Cambiar de grupo: destacar el último PC con fecha vencida que conste en
  // el calendario REAL. La fecha nunca activa el examen por sí misma.
  React.useEffect(()=>{
    if(!groupCode||nivel!=='B1'||loading||error)return;
    const today=tvTodayIsoCostaRicaF98();
    const due=(lecciones||[]).filter(l=>
      tvLessonRielF97(l)==='curso'&&
      TV_EXAM_QUIZ_F111.some(([n])=>Number(l.leccion)===n)&&
      /^\d{4}-\d{2}-\d{2}$/.test(String(l.fecha||'').slice(0,10))&&
      String(l.fecha).slice(0,10)<=today&&
      !['SUSPENDIDA','CANCELADA','ANULADA'].includes(tvUpper(l.estado)))
      .sort((a,b)=>Number(b.leccion)-Number(a.leccion));
    // Ningún PC programado todavía: PC01 solo para consultar su estado.
    setPcFocused(due.length?Number(due[0].leccion):4);
  },[groupCode,nivel,loading,error]);
  React.useEffect(()=>{
    let current=true;
    if(!groupCode||nivel!=='B1'||!Number.isInteger(pcFocused)) {
      setPcReal({status:'idle',grupo:groupCode,nivel,leccion:pcFocused});
      return()=>{current=false;};
    }
    setPcReal({status:'loading',grupo:groupCode,nivel,leccion:pcFocused});
    const args={cod_grupo:groupCode,nivel,leccion:pcFocused};
    Promise.allSettled([
      postTeacher('qzProgressTeacherAvailability',args,30000),
      postTeacher('qzProgressTeacherList',args,30000)
    ]).then(results=>{
      if(!current)return;
      const availability=results[0].status==='fulfilled'?results[0].value:null;
      const delivered=results[1].status==='fulfilled'?results[1].value:null;
      const stateOk=availability?.ok===true&&
        String(availability.grupo||'').toUpperCase()===groupCode.toUpperCase()&&
        Number(availability.leccion)===pcFocused;
      const listOk=delivered?.ok===true&&Number(delivered.leccion)===pcFocused&&
        Array.isArray(delivered.intentos);
      if(!stateOk&&!listOk){
        setPcReal({status:'error',grupo:groupCode,nivel,leccion:pcFocused});
        return;
      }
      const attempts=listOk?delivered.intentos:[];
      setPcReal({status:'ready',grupo:groupCode,nivel,leccion:pcFocused,
        availabilityVerified:stateOk,deliveriesVerified:listOk,
        estado:stateOk?String(availability.estado||'NO_VERIFICADO').toUpperCase():'',
        puedeAbrir:stateOk&&availability.puede_abrir===true,
        fechaOriginal:stateOk?String(availability.fecha_programada||''):'',
        delivered:listOk?attempts.length:null,
        reviewed:listOk?attempts.filter(a=>tvUpper(a.ESTADO)==='REVISADO').length:null,
        waiting:listOk?attempts.filter(a=>tvUpper(a.ESTADO)==='ENTREGADO').length:null});
    }).catch(()=>{if(current)setPcReal({status:'error',grupo:groupCode,nivel,leccion:pcFocused});});
    return()=>{current=false;};
  },[groupCode,nivel,pcFocused]);
  // EXUI-03: ciclos R57 de SOLO lectura. La fuente y los permisos pertenecen
  // al servidor; nunca convertir ausencia de nota en ausencia/reposición.
  const [r57Lookup,setR57Lookup]=React.useState({status:'idle',group:'',level:'',rows:[]});
  React.useEffect(()=>{
    let current=true;
    if(!groupCode||!nivel){setR57Lookup({status:'idle',group:'',level:'',rows:[]});return()=>{current=false;};}
    setR57Lookup({status:'loading',group:groupCode,level:nivel,rows:[]});
    postTeacher('reposListarCiclosR57',{},30000).then(reply=>{
      if(!reply||reply.ok!==true||!Array.isArray(reply.rows))throw Error('r57_read_failed');
      if(!current)return;
      setR57Lookup({status:'ready',group:groupCode,level:nivel,
        rows:reply.rows.filter(r=>String(r.SOURCE||'')==='F111_R57_B5'&&
          String(r.COD_GRUPO||'')===groupCode&&tvUpper(r.NIVEL)===tvUpper(nivel))});
    }).catch(()=>{if(current)setR57Lookup({status:'error',group:groupCode,level:nivel,rows:[]});});
    return()=>{current=false;};
  },[groupCode,nivel,loading]);
  // EXUI-04: F91 and oral drafts from a separate server endpoint with
  // no setup(), deadline sync, grade change or historical reconciliation.
  const [legacyLookup,setLegacyLookup]=React.useState({status:'idle',group:'',level:'',rows:[]});
  React.useEffect(()=>{
    let current=true;
    if(!groupCode||!nivel){setLegacyLookup({status:'idle',group:'',level:'',rows:[]});
      return()=>{current=false;};}
    setLegacyLookup({status:'loading',group:groupCode,level:nivel,rows:[]});
    postTeacher('examTeacherStatusSnapshotF111',{cod_grupo:groupCode,nivel},30000).then(reply=>{
      if(!reply||reply.ok!==true||reply.solo_lectura!==true||
         reply.production_writes!==0||!Array.isArray(reply.rows)||
         String(reply.grupo)!==groupCode||tvUpper(reply.nivel)!==tvUpper(nivel))
        throw Error('exui_read_incomplete');
      if(current)setLegacyLookup({status:'ready',group:groupCode,level:nivel,rows:reply.rows});
    }).catch(()=>{if(current)setLegacyLookup({status:'error',group:groupCode,level:nivel,rows:[]});});
    return()=>{current=false;};
  },[groupCode,nivel,loading]);
  const legacyVerified=legacyLookup.status==='ready'&&legacyLookup.group===groupCode&&
    legacyLookup.level===nivel;
  const extraForExam=d=>!legacyVerified?[]:legacyLookup.rows.filter(r=>
    Number(r.leccion)===d.lesson&&tvUpper(r.tipo_examen)===(d.kind==='oral'?'ORAL':'ESCRITO'));
  const r57Verified=r57Lookup.status==='ready'&&r57Lookup.group===groupCode&&
    r57Lookup.level===nivel;
  const r57ForExam=d=>!r57Verified?[]:r57Lookup.rows.filter(r=>
    Number(r.LECCION)===d.lesson&&tvUpper(r.TIPO_EXAMEN)===(d.kind==='oral'?'ORAL':'ESCRITO'));
  const plan=tvUpper(programa)==='INA'?'CON_INA':'SIN_INA';
  const sessions=(lecciones||[]).filter(l=>tvLessonRielF97(l)==='curso');
  const findLesson=number=>sessions.find(l=>Number(l.leccion)===number);
  const closed=l=>['CERRADA','CERRADO','FINALIZADA'].includes(tvUpper(l?.estado));
  const activeCode=String(activeSession?.COD_GRUPO||activeSession?.cod_grupo||'');
  const activeLesson=Number(activeSession?.LECCION||activeSession?.leccion||0);
  const sessionOpen=tvUpper(activeSession?.ESTADO||activeSession?.estado)==='ABIERTA';
  // EXUI-05B: la última sesión visible nunca autoriza si falla su readback CORE.
  const sessionVerified=activeSessionReady===true&&activeSessionError!==true;
  const sameCourseSession=sessionVerified&&sessionOpen&&activeCode===groupCode&&
    tvUpper(activeSession?.NIVEL||activeSession?.nivel||nivel)===tvUpper(nivel)&&
    tvUpper(activeSession?.RIEL||activeSession?.riel||'curso')!=='ICAN';
  const sessionFor=lesson=>sameCourseSession&&activeLesson===lesson;
  const quizForToday=TV_EXAM_QUIZ_F111.find(([lesson])=>Number(lesson)===activeLesson);
  const [todayQuiz,setTodayQuiz]=React.useState({status:'idle',group:'',lesson:0});
  React.useEffect(()=>{
    let current=true;
    if(!sameCourseSession||!quizForToday||nivel!=='B1'||loading||!!error){
      setTodayQuiz({status:'idle',group:'',lesson:0});
      return()=>{current=false;};
    }
    setTodayQuiz({status:'loading',group:groupCode,lesson:activeLesson});
    const read=window.F111_QZ_readTeacherAvailability;
    if(typeof read!=='function'){
      setTodayQuiz({status:'error',group:groupCode,lesson:activeLesson});
      return()=>{current=false;};
    }
    Promise.resolve().then(()=>read(activeLesson,groupCode)).then(reply=>{
      if(!current)return;
      setTodayQuiz({status:reply?.ok===true?'ready':'not_eligible',
        group:groupCode,lesson:activeLesson,
        eligible:reply?.ok===true&&reply.eligible===true,
        alreadyOpen:reply?.ok===true&&reply.alreadyOpen===true});
    }).catch(()=>{if(current)setTodayQuiz({status:'error',group:groupCode,lesson:activeLesson});});
    return()=>{current=false;};
  },[sameCourseSession,activeLesson,groupCode,nivel,loading,error]);
  const courseNext=sessions.filter(l=>!closed(l)&&tvUpper(l.estado)!=='SUSPENDIDA')
    .slice().sort((a,b)=>Number(a.leccion)-Number(b.leccion))[0];
  const milestones=[
    ...TV_EXAM_DEFS_F111.map(d=>({lesson:d.lesson,title:(d.kind==='oral'?'Oral ':'Escrito ')+d.n})),
    ...TV_EXAM_QUIZ_F111.map(([lesson],i)=>({lesson,title:'Progress Check '+(i+1)}))
  ].sort((a,b)=>a.lesson-b.lesson);
  const next=courseNext?milestones.find(x=>x.lesson>=Number(courseNext.leccion)):null;
  const renderLabel=d=>(d.kind==='oral'?tr('Oral ','Oral '):tr('Escrito ','Written '))+d.n;
  const openExtra=()=>{
    const node=document.querySelector('[data-f111-exams-extras]');
    if(node){node.open=true;requestAnimationFrame(()=>node.scrollIntoView({block:'start',behavior:'smooth'}));}
  };
  // EXUI-05C: reader-only navigation. The backend examReviewInbox checks access;
  // this is never an exam activation or a grade mutation.
  const openWrittenInbox=(lesson,student='')=>{
    if(typeof onWrittenFocus!=='function'||!groupCode||!nivel)return false;
    return onWrittenFocus({grupo:groupCode,nivel,leccion:Number(lesson),
      cod_estudiante:String(student||'')})===true;
  };
  // La fecha del calendario nunca otorga permiso. Se consulta el endpoint
  // solo si el docente pulsa una acción, y se revalida al guardar o cerrar.
  const openLateOralF111=async (d,student=null)=>{
    const original=String(findLesson(d.lesson)?.fecha||'').slice(0,10);
    const key=groupCode+'|'+nivel+'|'+d.lesson;
    if(student&&(!roster.some(s=>String(s.code)===String(student.code))||!canEvaluate(student)))return;
    if(loading||error||!groupCode||!['B1','B2','I1','I2'].includes(nivel)||
       !/^\d{4}-\d{2}-\d{2}$/.test(original)) {
      setLateOralStatus({key,busy:false,
        message:'No se pudo identificar este examen en el calendario académico.'});
      return;
    }
    const task=beginOralOpen();if(!task)return;
    const seq=++lateOralSeq.current;
    setLateOralStatus({key,busy:true,message:''});
    try {
      const response=await postTeacher('oralGetLateAvailability',{
        cod_grupo:groupCode,nivel,leccion:d.lesson,fecha:original
      },30000);
      if(seq!==lateOralSeq.current)return;
      if(response?.ok!==true||response.solo_lectura!==true||
         response.production_writes!==0||response.disponible!==true||
         response.grupo!==groupCode||response.nivel!==nivel||
         Number(response.leccion)!==d.lesson||
         response.fecha_original!==original) {
        const reason=response?.motivo||response?.error||'';
        throw Error(reason==='oral_tardio_pendiente_de_habilitacion'?
          'La Academia todavía no habilitó las aplicaciones orales atrasadas.':
          'El servidor no autorizó regularizar esta evaluación; consultá el expediente antes de continuar.');
      }
      setLateOralStatus({key,busy:false,message:''});
      if(typeof onNavigate==='function')
        onNavigate('examen_oral',{oral:{grupo:groupCode,nivel,
          leccion:d.lesson,fecha:original,aplicacion_tardia:'SI',cod_estudiante:student?String(student.code):''}});
    }catch(e){
      if(seq===lateOralSeq.current)setLateOralStatus({key,busy:false,
        message:String(e?.message||'No se confirmó autorización del servidor.').slice(0,220)});
    }finally{endOralOpen(task);}
  };
  const openStudentOralHistory=async(exam,student)=>{
    const key=groupCode+'|'+nivel+'|'+exam.lesson+'|'+student;
    const task=beginOralOpen();if(!task)return;
    setHistoryBusy(key);setHistoryFeedback('');
    try{
      const reader=window.F111_QZ_openSavedOral;
      if(typeof reader!=='function')throw Error('missing_reader');
      const reply=await reader({grupo:groupCode,nivel,leccion:exam.lesson,cod_estudiante:student});
      if(reply?.ok!==true){
        const reason=reply?.reason==='sin_expediente'?
          tr('No hay rúbrica oral guardada para este estudiante y examen.','No stored oral rubric for this student and exam.'):
          reply?.reason==='historial_ambiguo'?
          tr('Hay más de un expediente: consultá el historial avanzado sin modificar notas.','Multiple records exist: consult advanced history without changing grades.'):
          tr('No se pudo verificar el expediente o los permisos.','Could not verify the record or access.');
        setHistoryFeedback(reason);
      }
    }catch(_){setHistoryFeedback(tr('No se pudo consultar el historial oral.','Oral history could not be checked.'));}
    finally{setHistoryBusy('');endOralOpen(task);}
  };
  const openModel=(d,variant='A')=>{
    const safeVariant=variant==='B'?'B':'A';
    const url=new URL(d.kind==='oral'?'modulos/examen_oral.html':'modulos/examenes.html',
      new URL('./',window.location.href));
    // El grupo proviene de F80 (sesión docente autenticada); no usar demo.
    url.searchParams.set('grupo',groupCode);
    if(d.kind==='oral'){
      url.searchParams.set('preview','1');
      url.searchParams.set('modelview','F111R61N19');
      url.searchParams.set('nivel',nivel);
      url.searchParams.set('leccion',String(d.lesson));
      const oralDate=String(findLesson(d.lesson)?.fecha||'').slice(0,10);
      if(oralDate)url.searchParams.set('fecha',oralDate);
      url.searchParams.set('plan',plan);
    }else{
      url.searchParams.set('view','teacher_preview');
      url.searchParams.set('nivel',nivel);
      url.searchParams.set('test',d.n===1?'TEST1':'TEST2');
      url.searchParams.set('opcion',safeVariant);
      url.searchParams.set('plan',plan.toLowerCase());
    }
    setPreview({title:renderLabel(d)+(d.kind==='written'?' · Opción '+safeVariant:''),
      variant:d.kind==='written'?safeVariant:'',url:url.href});
  };
  const openPcModel=async(lesson)=>{
    if(!groupCode||!nivel||loading||error){
      setPcModelStatus({group:groupCode,lesson,busy:false,
        message:'Primero verificá el grupo y el nivel reales.'});
      return;
    }
    const open=window.F111_QZ_openTeacherModel;
    if(typeof open!=='function'){
      setPcModelStatus({group:groupCode,lesson,busy:false,
        message:'El visor protegido aún no se cargó. Actualizá el Campus.'});
      return;
    }
    setPcModelStatus({group:groupCode,lesson,busy:true,message:''});
    try{
      const allowed=await Promise.resolve(open(lesson,groupCode,nivel));
      if(allowed!==true)throw Error('El servidor no confirmó el acceso a este modelo.');
      setPcModelStatus({group:groupCode,lesson,busy:false,message:''});
    }catch(e){
      setPcModelStatus({group:groupCode,lesson,busy:false,
        message:tr('No se pudo abrir el cuestionario digital.','Could not open the digital questionnaire.')});
    }
  };
  // Única acción destacada. Un cronograma o una consulta fallida jamás producen permiso.
  const todayStatus=(()=>{
    if(!groupCode)return {title:tr('Seleccioná un grupo','Select a group'),
      detail:tr('La acción se determina por grupo y sesión autorizada.','Actions depend on the assigned group and verified session.')};
    if(loading||activeSessionReady!==true)return {title:tr('Verificando sesión y grupo…','Checking session and group…'),
      detail:tr('No se habilitan acciones durante la consulta.','No actions are enabled while checking.')};
    if(error||activeSessionError===true)return {title:tr('No se pudo verificar el acceso','Could not verify access'),
      detail:tr('Falló la consulta de grupo o sesión. Actualizá para reintentar; no se concede permiso desde datos anteriores.','Group or session lookup failed. Refresh to retry; cached data cannot grant access.')};
    if(!sessionOpen)return {title:tr('Sin examen activo','No active exam'),
      detail:tr('No hay una sesión de evaluación abierta en este momento. El cronograma es informativo.','No exam session is open. The timetable is informational.')};
    if(!sameCourseSession)return {title:tr('Sesión distinta del grupo seleccionado','Session differs from selected group'),
      detail:tr('Seleccioná el grupo de la sesión de curso activa. I CAN y otros niveles no habilitan exámenes aquí.','Select the group of the active course session. I CAN and other levels do not authorize exams here.')};
    const oral=TV_EXAM_DEFS_F111.find(d=>d.kind==='oral'&&d.lesson===activeLesson);
    if(oral)return {kind:'oral',title:renderLabel(oral)+tr(' · sesión activa',' · active session'),
      detail:tr('CORE confirmó la sesión del grupo. El motor oral verificará nuevamente los permisos al ingresar.','CORE confirmed this group session. The oral engine will recheck permissions on entry.')};
    const written=TV_EXAM_DEFS_F111.find(d=>d.kind==='written'&&d.lesson===activeLesson);
    if(written)return {kind:'written_read',lesson:written.lesson,
      title:renderLabel(written)+tr(' · revisión de entregas',' · submitted work review'),
      detail:tr('Podés consultar entregas de este grupo. Esta acción NO activa el escrito; la disponibilidad de estudiantes continúa sin verificación de lectura pura.',
        'You can inspect submitted work for this group. This does NOT activate the written exam; student availability still lacks a read-only verification.')};
    if(quizForToday){
      const number=TV_EXAM_QUIZ_F111.findIndex(([lesson])=>Number(lesson)===activeLesson)+1;
      if(nivel!=='B1')return {title:tr('Quiz no habilitado para este nivel','Quiz unavailable for this level'),
        detail:tr('No hay banco digital autorizado confirmado para este nivel.','No authorized digital bank is confirmed for this level.')};
      if(todayQuiz.group!==groupCode||todayQuiz.lesson!==activeLesson||todayQuiz.status==='loading'||todayQuiz.status==='idle')
        return {title:tr('Verificando Quiz '+number+'…','Checking Quiz '+number+'…'),
          detail:tr('Consultando grupo autorizado y disponibilidad con QUIZ, sin modificar entregas.','Checking assigned group and quiz availability without modifying submissions.')};
      if(todayQuiz.status==='error')return {title:tr('Quiz sin verificación','Quiz verification failed'),
        detail:tr('El servidor QUIZ no confirmó permisos. No se habilita el control.','The QUIZ server did not confirm permissions. Controls remain unavailable.')};
      if(todayQuiz.eligible===true)return {kind:'quiz',lesson:activeLesson,number,
        title:'Quiz '+number+(todayQuiz.alreadyOpen===true?tr(' · abierto',' · open'):tr(' · elegible',' · eligible')),
        detail:todayQuiz.alreadyOpen===true?
          tr('El servidor confirma apertura. Podés revisar entregas; cualquier cierre requiere confirmación.','The server confirms it is open. You can review submissions; closing requires confirmation.'):
          tr('El servidor confirma que el docente puede gestionar la apertura. Activar exige confirmación expresa dentro del control.','The server confirms the teacher can manage opening. Activation requires explicit confirmation in the controls.')};
      return {title:'Quiz '+number+tr(' · no elegible',' · not eligible'),
        detail:tr('El servidor no concedió disponibilidad para esta lección y grupo.','The server did not grant availability for this lesson and group.')};
    }
    return {title:tr('Sin examen habilitado en esta sesión','No exam enabled in this session'),
      detail:tr('La lección activa no corresponde a un examen ordinario ni a un Quiz digital habilitado.','This active lesson does not match an authorized ordinary exam or digital quiz.')};
  })();

  // F111 HOTFIX 20261208: one gradebook for the authenticated group's current level.
  const gradeScope=groupCode+'|'+nivel;
  const panelReady=panelScopeF111===gradeScope&&!loading&&!error;
  const [examRead,setExamRead]=React.useState({scope:'',oral:null,written:null});
  const [gradeRefresh,setGradeRefresh]=React.useState(0);
  const [writtenAdmission,setWrittenAdmission]=React.useState(null);
  const writtenAdmissionSeq=React.useRef(0);
  const writtenAdmissionBusy=React.useRef(false);
  const writtenScopeRef=React.useRef(gradeScope);
  writtenScopeRef.current=gradeScope;
  React.useEffect(()=>{writtenAdmissionSeq.current++;setWrittenAdmission(null);},[gradeScope]);
  // F112: direct group editing, one read and one write per selected column.
  const [batchEdit,setBatchEdit]=React.useState(null);
  const [batchNotice,setBatchNotice]=React.useState('');
  const batchScopeRef=React.useRef(gradeScope);
  const batchBusyRef=React.useRef(false);
  const batchInputRefs=React.useRef({});
  batchScopeRef.current=gradeScope;
  React.useEffect(()=>{setBatchEdit(null);setBatchNotice('');},[gradeScope]);
  React.useEffect(()=>{
    if(!batchEdit||batchEdit.loading||batchEdit.scope!==gradeScope)return;
    const frame=requestAnimationFrame(()=>{const first=Object.values(batchInputRefs.current).find(x=>x);first?.focus();first?.select();});
    return()=>cancelAnimationFrame(frame);
  },[batchEdit?.scope,batchEdit?.key,batchEdit?.loading,gradeScope]);
  React.useEffect(()=>{
    let current=true;
    if(!panelReady||!groupCode||!['B1','B2','I1','I2'].includes(nivel))return()=>{current=false;};
    setExamRead({scope:gradeScope,oral:null,written:null});
    // Reuse existing teacher-authorized readers; no evaluation, activation or grade writes.
    const oral=postTeacher('oralListEvaluacionesDocente',{cod_grupo:groupCode},30000).then(r=>{
      if(r?.ok!==true||!Array.isArray(r.rows)||r.rows.some(x=>String(x.cod_grupo)!==groupCode))throw Error('oral_read');
      return r.rows.filter(x=>tvUpper(x.nivel)===tvUpper(nivel));
    });
    const written=postTeacher('examReviewInbox',{cod_grupo:groupCode,nivel,queue:'ALL',limit:200},30000).then(r=>{
      if(r?.ok!==true||!Array.isArray(r.rows)||tvUpper(r.filters?.cod_grupo)!==tvUpper(groupCode)||tvUpper(r.filters?.nivel)!==tvUpper(nivel))throw Error('written_read');
      const rows=r.rows.filter(x=>tvUpper(x.COD_GRUPO)===tvUpper(groupCode)&&tvUpper(x.NIVEL)===tvUpper(nivel));
      return {rows,complete:Number(r.summary?.total_attempts)===r.rows.length&&rows.length===r.rows.length};
    });
    Promise.allSettled([oral,written]).then(([o,v])=>{
      if(current)setExamRead({scope:gradeScope,oral:o.status==='fulfilled'?o.value:null,written:v.status==='fulfilled'?v.value:null});
    });
    return()=>{current=false;};
  },[gradeScope,panelReady,gradeRefresh]);
  const examsInOrder=TV_EXAM_DEFS_F111.slice().sort((a,b)=>a.lesson-b.lesson);
  const examMax=d=>d.kind==='oral'?15:plan==='CON_INA'?5:15;
  const numeric=v=>v!==''&&v!=null&&Number.isFinite(Number(v));
  const numberLabel=v=>Number(v).toLocaleString(en?'en-US':'es-CR',{maximumFractionDigits:2});
  const examDate=d=>{
    const value=String(findLesson(d.lesson)?.fecha||'').slice(0,10);
    return /^\d{4}-\d{2}-\d{2}$/.test(value)?value.split('-').reverse().join('/'):'—';
  };
  const writtenLesson=row=>{
    const m=tvUpper(row.EXAM_ID).match(/^(B1|B2|I1|I2)_WRITTEN_L(18|32)_TEST([12])_[AB]$/);
    if(!m||m[1]!==tvUpper(nivel)||Number(m[3])!==(m[2]==='18'?1:2))return 0;
    const t=tvUpper(row.TEST_CODE);
    return !t||t==='TEST'+m[3]?Number(m[2]):0;
  };
  const scopedRead=examRead.scope===gradeScope?examRead:{oral:null,written:null};
  const writtenComplete=scopedRead.written?.complete===true&&scopedRead.written.rows.every(r=>['VOID','CANCELLED'].includes(tvUpper(r.ATTEMPT_STATUS))||writtenLesson(r)>0);
  const oralComplete=Array.isArray(scopedRead.oral);
  const canEvaluate=s=>!s.matricula_duplicada&&s.examen_habilitado!==false&&['CA','APR'].includes(tvUpper(s.estatus));
  const goWritten=(d,s)=>{if(!openWrittenInbox(d.lesson,s?.code||''))setHistoryFeedback(tr('No se pudo abrir la revisión.','Could not open review.'));};
  const writtenCanOpen=s=>panelReady&&canEvaluate(s)&&notasGrupo?.[s.code]?.escrito_regularizacion_version==='F111_ESCRITO_INDIVIDUAL_1';
  const admissionMessage=k=>({
    reposicion_existente_requiere_continuidad:tr('Ya tiene una reposición pendiente.','A make-up is already pending.'),
    examen_ya_registrado:tr('Ya existe una evaluación registrada.','An assessment is already recorded.'),
    nota_previa_requiere_revision:tr('Ya tiene una nota registrada.','A grade is already recorded.'),
    otro_escrito_abierto:tr('Hay otro escrito abierto.','Another written exam is open.'),
    matricula_no_evaluable:tr('No se puede evaluar esta matrícula.','This enrollment cannot be assessed.')
  }[k]||tr('No se pudo confirmar la disponibilidad.','Availability could not be confirmed.'));
  const requestWrittenAdmission=async(d,action)=>{
    if(!d||d.scope!==gradeScope||writtenAdmissionBusy.current)return;
    const member=roster.find(s=>String(s.code)===d.code);
    if(!member||!writtenCanOpen(member)||![18,32].includes(d.lesson))return;
    const seq=++writtenAdmissionSeq.current;
    writtenAdmissionBusy.current=true;
    setWrittenAdmission({...d,busy:true,message:''});
    try{
      const r=await postTeacher('examTeacherWrittenActivationF111',{cod_grupo:groupCode,nivel,leccion:d.lesson,cod_estudiante:d.code,regularizacion_version:'F111_ESCRITO_INDIVIDUAL_1',accion:action},30000);
      if(r?.ok!==true||r.version!=='F111_ESCRITO_INDIVIDUAL_1'||String(r.cod_grupo)!==groupCode||tvUpper(r.nivel)!==tvUpper(nivel)||Number(r.leccion)!==d.lesson||String(r.cod_estudiante)!==d.code||r.opcion!=='A'||!['OPEN','CLOSED','DRAFT','BLOCKED'].includes(r.estado))throw Error(r?.error||'not_confirmed');
      if(action==='abrir'&&r.estado!=='OPEN'||action==='cerrar'&&r.estado!=='CLOSED')throw Error('not_confirmed');
      if(writtenScopeRef.current===d.scope&&writtenAdmissionSeq.current===seq)
        setWrittenAdmission({...d,busy:false,status:r.estado,message:r.estado==='BLOCKED'?admissionMessage(r.motivo):''});
    }catch(e){
      if(writtenScopeRef.current===d.scope&&writtenAdmissionSeq.current===seq)setWrittenAdmission({...d,busy:false,status:'ERROR',message:admissionMessage(e?.message)});
    }finally{writtenAdmissionBusy.current=false;}
  };
  const startWrittenAdmission=(d,s)=>{
    if(!writtenCanOpen(s)||writtenAdmissionBusy.current)return;
    void requestWrittenAdmission({scope:gradeScope,code:String(s.code),name:s.name||s.code,lesson:d.lesson,status:'',message:''},'estado');
  };
  const cellFor=(s,d)=>{
    const note=notasGrupo?.[s.code],c=note?.componentes?.[d.key];
    const official=c?.registrado===true&&numeric(c.puntos)&&numeric(c.max)&&Number(c.max)>0;
    const max=numeric(c?.max)&&Number(c.max)>0?Number(c.max):examMax(d);
    const lesson=findLesson(d.lesson),date=String(lesson?.fecha||'').slice(0,10),status=tvUpper(lesson?.estado);
    const due=!['SUSPENDIDA','CANCELADA','ANULADA'].includes(status)&&(closed(lesson)||(/^\d{4}-\d{2}-\d{2}$/.test(date)&&date<tvTodayIsoCostaRicaF98()));
    const attendance=lesson?(asistenciaDetalle?.[tvLessonKeyF97(lesson)]?.[s.code]||asistenciaDetalle?.[String(d.lesson)]?.[s.code]):null;
    const evidence=extraForExam(d).filter(r=>String(r.cod_estudiante)===String(s.code)&&r.source!=='F91');
    const cycles=r57ForExam(d).filter(r=>String(r.COD_ESTUDIANTE)===String(s.code));
    const authorized=cycles.filter(r=>tvUpper(r.ESTADO)==='AUTORIZADA_48H'&&String(r.REPOSICION_ID||'').trim());
    const oralRows=d.kind==='oral'&&oralComplete?scopedRead.oral.filter(r=>String(r.cod_estudiante)===String(s.code)&&Number(r.leccion)===d.lesson):[];
    const attempts=d.kind==='written'?(scopedRead.written?.rows||[]).filter(r=>String(r.CODIGO)===String(s.code)&&writtenLesson(r)===d.lesson&&!['VOID','CANCELLED'].includes(tvUpper(r.ATTEMPT_STATUS))):[];
    const viewOral=()=>openStudentOralHistory(d,s.code);
    // R57: una nota puesta por reposición vive en su propio expediente, no en el examen ordinario.
    const repoOral=d.kind==='oral'&&r57Verified?cycles.filter(r=>/^R57-/.test(String(r.REPOSICION_ID||''))&&
      ['AUTORIZADA_48H','VENCIDA_SIN_PRESENTACION','APLICADA'].includes(tvUpper(r.ESTADO))):[];
    const openRepo=repoOral.length===1?()=>onNavigate&&onNavigate('examen_oral',{oral:{grupo:groupCode,nivel,leccion:d.lesson,reposicion_id:repoOral[0].REPOSICION_ID}}):null;
    const review=()=>goWritten(d,s);
    const view=d.kind==='oral'?viewOral:review;
    // An official zero for a verified missing exam is not a completed attempt.
    const expiredZero=extraForExam(d).some(r=>String(r.cod_estudiante)===String(s.code)&&r.source==='F91'&&tvUpper(r.estado)==='VENCIDA_0');
    const noRecordedAttempt=d.kind==='oral'?oralComplete&&legacyVerified&&!oralRows.length&&!evidence.length:writtenComplete&&!attempts.length;
    if(official&&Number(c.puntos)===0&&noRecordedAttempt&&(expiredZero||attendance?.presente===false))
      return {tone:'missing',value:numberLabel(c.puntos)+' / '+numberLabel(c.max),label:attendance?.presente===false?tr('Ausente','Absent'):tr('Sin examen','No exam'),action:d.kind==='written'?review:authorized.length===1?openRepo:null};
    // F112: a posted oral grade is not proof that its rubric has been closed.
    if(official&&d.kind==='oral'){
      const value=numberLabel(c.puntos)+' / '+numberLabel(c.max);
      const history=!s.matricula_duplicada?viewOral:null;
      if(s.matricula_duplicada||oralRows.length>1)
        return {tone:'pending',value,label:tr('Por confirmar','To confirm'),action:null};
      if(!oralComplete)
        return {tone:'pending',value,label:tr('Expediente sin verificar','Record unverified'),action:history};
      if(!oralRows.length)
        return {tone:'done',value,label:tr('Nota registrada','Grade recorded'),action:history&&Number(c.puntos)>0&&openRepo||history};
      const row=oralRows[0],st=tvUpper(row.estado),sync=tvUpper(row.nota_oficial_estado);
      const matching=numeric(row.nota_100)&&Number(row.nota_100)>=0&&Number(row.nota_100)<=100&&
        Math.abs(Math.round(Number(row.nota_100)*Number(c.max))/100-Number(c.puntos))<0.000001;
      if(matching&&['CERRADO','PDF_GENERADO'].includes(st)&&sync==='SINCRONIZADA')
        return {tone:'done',value,label:tr('Cerrado','Closed'),action:history};
      const retry=matching&&Number(row.nota_100)>0&&canEvaluate(s)&&/^\d{4}-\d{2}-\d{2}$/.test(date)&&
        ((st==='BORRADOR'&&!sync)||(st==='CIERRE_PENDIENTE_NOTA'&&sync==='ERROR'));
      return {tone:'pending',value,label:retry||matching&&['BORRADOR','CIERRE_PENDIENTE_NOTA'].includes(st)?tr('Cierre pendiente','Closure pending'):tr('Conciliar expediente','Reconcile record'),
        action:retry?()=>void openLateOralF111(d,s):history};
    }
    if(official)return {tone:'done',value:numberLabel(c.puntos)+' / '+numberLabel(c.max),label:'',action:!s.matricula_duplicada?view:null};
    if(s.matricula_duplicada)return {tone:'neutral',value:'—',label:tr('Por confirmar','To confirm')};
    if(d.kind==='oral'&&(oralRows.length||evidence.length)){
      const row=oralRows.length===1?oralRows[0]:null;
      const state=tvUpper(row?.estado||evidence[0]?.estado);
      const known=numeric(row?.nota_100)&&Number(row.nota_100)>=0&&Number(row.nota_100)<=100;
      const ambiguous=oralRows.length>1||(known&&Number(row.nota_100)===0&&attendance?.presente!==true);
      const pending=state==='BORRADOR';
      const value=known&&!ambiguous?(numeric(c?.max)?numberLabel(Math.round(Number(row.nota_100)*max)/100)+' / '+numberLabel(max):numberLabel(row.nota_100)+' / 100'):'—';
      const action=!ambiguous&&oralRows.length===1&&canEvaluate(s)&&/^\d{4}-\d{2}-\d{2}$/.test(date)&&['BORRADOR','CIERRE_PENDIENTE_NOTA'].includes(state)
        ?()=>void openLateOralF111(d,s):viewOral;
      return {tone:'pending',value,label:ambiguous?tr('Por confirmar','To confirm'):pending?tr('Por cerrar','To close'):tr('Por registrar','To record'),action};
    }
    if(d.kind==='written'&&attempts.length){
      const x=attempts.length===1?attempts[0]:null;
      const started=x&&tvUpper(x.ATTEMPT_STATUS)==='STARTED';
      const reviewed=x&&['CLOSED_NOT_PUSHED','PUSHED'].includes(tvUpper(x.bucket));
      const score=x&&reviewed&&numeric(x.WEIGHTED_SCORE)?Number(x.WEIGHTED_SCORE):null;
      return {tone:'pending',value:score!=null?numberLabel(score)+' / '+numberLabel(max):'—',
        label:attempts.length>1?tr('Por confirmar','To confirm'):started?tr('En curso','In progress'):reviewed?tr('Por registrar','To record'):tr('Por revisar','To review'),action:review};
    }
    if(!canEvaluate(s))return {tone:'neutral',value:'—',label:''};
    if(r57Verified&&authorized.length===1){
      const action=d.kind==='oral'?openRepo||viewOral:review;
      return {tone:'pending',value:'—',label:tr('Reposición','Make-up'),action};
    }
    if(r57Verified&&authorized.length>1)return {tone:'pending',value:'—',label:tr('Por confirmar','To confirm')};
    const complete=d.kind==='oral'?oralComplete&&legacyVerified&&r57Verified:writtenComplete&&r57Verified;
    const applyOral=d.kind==='oral'&&complete&&note&&/^\d{4}-\d{2}-\d{2}$/.test(date)?()=>void openLateOralF111(d,s):null;
    const applyWritten=d.kind==='written'&&complete&&note&&writtenCanOpen(s)?()=>startWrittenAdmission(d,s):null;
    const apply=applyOral||applyWritten;
    if(!due)return {tone:'neutral',value:'—',label:apply?tr('Aplicar','Conduct'):'',action:apply};
    if(!complete||!note)return {tone:'neutral',value:'—',label:tr('Sin verificar','Unverified')};
    return {tone:'missing',value:'—',label:attendance?.presente===false?tr('Ausente','Absent'):tr('Sin registro','Not recorded'),action:d.kind==='written'?(applyWritten||review):applyOral};
  };
  const cellTones={done:['#E8F5EC','#166534'],pending:['#FFF4D8','#795000'],missing:['#FDEBEC','#B42318'],neutral:['#F5F7FA','#65748A']};
  const socialOfficial=s=>{
    const c=notasGrupo?.[s.code]?.componentes?.SOCIAL;
    return c?.registrado===true&&numeric(c.puntos)&&Number(c.puntos)>=0&&Number(c.puntos)<=10?Number(c.puntos):null;
  };
  const batch=batchEdit?.scope===gradeScope?batchEdit:null;
  const batchActive=key=>batch?.key===key&&!batch.loading;
  const batchParse=(value,max)=>{
    const text=String(value??'').trim().replace(',','.');
    if(!text)return null;
    return /^\d{1,2}(?:\.\d{1,2})?$/.test(text)&&Number(text)>=0&&Number(text)<=max?Number(text):NaN;
  };
  const batchRows=batch&&!batch.loading?Object.keys(batch.eligible).map(code=>{
    const prior=batch.eligible[code],raw=batch.values[code],puntos=batchParse(raw,batch.max);
    const comentario=String(batch.comments?.[code]||'').trim(),comentario_previo=String(batch.priorComments?.[code]||'');
    const commentChanged=batch.commentEnabled&&comentario!==comentario_previo;
    return {codigo:code,puntos,puntos_previos:prior,comentario,comentario_previo,invalid:Number.isNaN(puntos)||(puntos===null&&(prior!==null||commentChanged)),changed:puntos!==prior||commentChanged};
  }):[];
  const batchChanges=batchRows.filter(x=>x.changed&&!x.invalid&&x.puntos!==null);
  const batchInvalid=batchRows.some(x=>x.invalid);
  const batchDirty=batchRows.some(x=>x.changed||x.invalid);
  React.useEffect(()=>{
    if(!batchDirty)return;
    const prevent=e=>{e.preventDefault();e.returnValue='';};
    window.addEventListener('beforeunload',prevent);return()=>window.removeEventListener('beforeunload',prevent);
  },[batchDirty]);
  const closeBatch=()=>{
    if(batchBusyRef.current)return false;
    if(batchDirty&&!window.confirm(tr('¿Salir sin guardar los cambios?','Leave without saving changes?')))return false;
    setBatchEdit(null);return true;
  };
  const switchBatchGroup=code=>{if(closeBatch())cambiarGrupo(code);};
  const openBatch=async(key,max)=>{
    if(!panelReady||batchBusyRef.current||batch?.key===key)return;
    if(batchDirty&&!window.confirm(tr('¿Descartar los cambios de esta columna?','Discard changes in this column?')))return;
    const scope=gradeScope;
    batchBusyRef.current=true;setBatchNotice('');setBatchEdit({scope,key,max,loading:true});
    try{
      const q=await postTeacher('registrarNotaComponenteOficial',{notas_lote_version:'F112_NOTAS_LOTE_1',accion:'estado',cod_grupo:groupCode,nivel,tipo_eval:key},60000);
      if(batchScopeRef.current!==scope)return;
      if(q?.ok!==true||q.version!=='F112_NOTAS_LOTE_1'||q.solo_lectura!==true||q.cod_grupo!==groupCode||q.nivel!==nivel||q.tipo_eval!==key||Number(q.max_puntos)!==max||!Array.isArray(q.rows))throw Error('batch_read');
      const eligible={},values={},reasons={},comments={},priorComments={},seen=new Set();
      const commentEnabled=key!=='SOCIAL'&&q.comentarios_contingencia===true;
      q.rows.forEach(row=>{
        const code=String(row.codigo||'');
        if(!/^[0-9]+$/.test(code)||seen.has(code))throw Error('batch_identity');seen.add(code);
        if(!roster.some(s=>String(s.code)===code))return;
        if(row.editable===true){
          if(row.puntos!==null&&(!numeric(row.puntos)||Number(row.puntos)<0||Number(row.puntos)>max))throw Error('batch_points');
          eligible[code]=row.puntos===null?null:Number(row.puntos);values[code]=row.puntos===null?'':String(row.puntos);
          if(commentEnabled){comments[code]=String(row.comentario||'');priorComments[code]=comments[code];}
        }else reasons[code]=String(row.motivo||'');
      });
      setBatchEdit({scope,key,max,eligible,values,reasons,comments,priorComments,commentEnabled,loading:false,busy:false});
    }catch(_){
      if(batchScopeRef.current===scope){setBatchEdit(null);setBatchNotice(tr('No se pudo habilitar la edición. Volvé a intentar.','Editing could not be enabled. Try again.'));}
    }finally{batchBusyRef.current=false;}
  };
  const saveBatch=async()=>{
    if(!batch||batch.loading||batch.busy||batchBusyRef.current||batchInvalid||!batchChanges.length||!panelReady)return;
    if(!window.confirm(tr('¿Guardar o actualizar '+batchChanges.length+' notas?','Save or update '+batchChanges.length+' grades?')))return;
    const scope=batch.scope,rows=batchChanges.map(({codigo,puntos,puntos_previos,comentario,comentario_previo})=>batch.commentEnabled?{codigo,puntos,puntos_previos,comentario,comentario_previo}:{codigo,puntos,puntos_previos});
    batchBusyRef.current=true;setBatchEdit(old=>old?{...old,busy:true}:old);setBatchNotice('');
    try{
      const q=await postTeacher('registrarNotaComponenteOficial',{notas_lote_version:'F112_NOTAS_LOTE_1',accion:'guardar',confirmar:true,cod_grupo:groupCode,nivel,tipo_eval:batch.key,rows},120000);
      if(batchScopeRef.current!==scope)return;
      const valid=q?.ok===true&&q.version==='F112_NOTAS_LOTE_1'&&q.cod_grupo===groupCode&&q.nivel===nivel&&q.tipo_eval===batch.key&&Array.isArray(q.rows)&&q.rows.length===rows.length&&rows.every(x=>q.rows.filter(y=>String(y.codigo)===x.codigo&&y.ok===true&&Number(y.puntos)===x.puntos&&(!batch.commentEnabled||y.comentario===x.comentario)).length===1);
      if(!valid){
        if(q?.production_writes===0){
          const blocked=(q.rows||[]).map(x=>String(x.codigo||'')).filter(Boolean).join(', ');
          setBatchNotice(tr('No se guardó ninguna nota. Actualizá la columna antes de continuar.','No grades saved. Refresh the column before continuing.')+(blocked?' · '+blocked:''));
        }else setBatchNotice(tr('Guardado no confirmado. Verificá las notas actualizadas antes de intentar de nuevo.','Save not confirmed. Check refreshed grades before retrying.'));
      }else setBatchNotice(tr(rows.length+' notas guardadas.',rows.length+' grades saved.'));
      setBatchEdit(null);recargarPanel();
    }catch(_){
      if(batchScopeRef.current===scope){setBatchEdit(null);setBatchNotice(tr('Guardado no confirmado. Verificá las notas actualizadas antes de intentar de nuevo.','Save not confirmed. Check refreshed grades before retrying.'));recargarPanel();}
    }finally{batchBusyRef.current=false;}
  };
  const batchCell=(s,key)=>{
    const code=String(s.code);
    if(!batchActive(key))return null;
    if(!Object.prototype.hasOwnProperty.call(batch.eligible,code)){
      const reason=batch.reasons[code];
      const label=reason==='entrega_digital_o_intento_existente'?tr('Intento digital existente','Digital attempt exists'):reason==='reposicion_existente'?tr('Reposición existente','Make-up exists'):reason==='nota_oficial_existente'?tr('Nota oficial existente','Official grade exists'):tr('No editable por contingencia','Not editable by contingency');
      return <span style={{fontSize:11,color:'#65748A'}}>{label}</span>;
    }
    const value=batch.values[code]??'',prior=batch.eligible[code],parsed=batchParse(value,batch.max);
    const invalid=Number.isNaN(parsed)||(parsed===null&&prior!==null);
    const nextInput=e=>{
      if(e.key!=='Enter')return;e.preventDefault();
      if(invalid)return;
      const ordered=[...roster].sort((a,b)=>String(a.name||a.code).localeCompare(String(b.name||b.code),'es')).map(x=>String(x.code)).filter(c=>Object.prototype.hasOwnProperty.call(batch.eligible,c));
      const next=batchInputRefs.current[ordered[ordered.indexOf(code)+1]];
      if(next){next.focus();next.select();}else void saveBatch();
    };
    return <div style={{display:'flex',flexWrap:'wrap',gap:4,justifyContent:'center',alignItems:'center',minHeight:46}}>
      <input ref={el=>{if(el)batchInputRefs.current[code]=el;else delete batchInputRefs.current[code];}} type="text" inputMode="decimal" maxLength={5} value={value} aria-label={(s.name||code)+' · '+key+' / '+batch.max} aria-invalid={invalid} disabled={batch.busy} onChange={e=>{const v=e.target.value;setBatchEdit(old=>old?{...old,values:{...old.values,[code]:v}}:old);}} onKeyDown={nextInput} style={{width:56,maxWidth:'100%',padding:'9px 4px',border:'1px solid '+(invalid?'#B42318':parsed!==prior?'#D1A520':'#B9C6D7'),borderRadius:7,fontFamily:'inherit',fontSize:15,fontWeight:800,textAlign:'center',background:parsed!==prior?'#FFF8DF':'#fff',color:'#001E47'}}/><span style={{fontWeight:700,whiteSpace:'nowrap'}}>/ {batch.max}</span>
      {batch.commentEnabled&&<textarea value={batch.comments[code]||''} maxLength={500} rows={2} aria-label={tr('Comentario docente','Teacher comment')+' · '+(s.name||code)} placeholder={tr('Comentario docente','Teacher comment')} disabled={batch.busy} onChange={e=>{const v=e.target.value;setBatchEdit(old=>old?{...old,comments:{...old.comments,[code]:v}}:old);}} style={{width:'100%',minWidth:100,padding:5,border:'1px solid #B9C6D7',borderRadius:6,fontFamily:'inherit',fontSize:11}}/>}
    </div>;
  };
  const gradeHead={padding:'10px 8px',borderBottom:'1px solid #DCE4F0',borderRight:'1px solid #E5EAF0',background:'#F5F7FA',verticalAlign:'top',textAlign:'center',minWidth:122};
  const gradeBody={borderBottom:'1px solid #E5EAF0',borderRight:'1px solid #E5EAF0',padding:'8px',verticalAlign:'middle',textAlign:'center'};
  const gradeButton={fontSize:10,padding:'5px 7px',whiteSpace:'nowrap'};
  return <div data-f111-exams-workspace="20261110" style={{display:'grid',gridTemplateColumns:'minmax(0,1fr)',gap:16,minWidth:0}}>
    <header style={{padding:'22px 24px',border:'1px solid #E8DFD2',borderRadius:18,background:'#FFF'}}>
      <div style={{fontSize:11,fontWeight:900,letterSpacing:'.13em',textTransform:'uppercase',color:'#8B1E3F'}}>
        {tr('Evaluación y comunicación · Docente','Assessment & communication · Teacher')}
      </div>
      <h1 style={{margin:'5px 0 3px',fontSize:29,fontWeight:800,color:'#001E47'}}>
        {tr('Mis exámenes','My exams')}
      </h1>
    </header>
    <section aria-label={tr('Mis grupos','My groups')}>
      <h2 style={{fontSize:12,letterSpacing:'.12em',fontWeight:900,color:'#6B6259',margin:'0 0 10px'}}>
        {tr('1 · MIS GRUPOS','1 · MY GROUPS')}
      </h2>
      {grupos?.length>0?<MisGruposSwitcher grupos={grupos} activo={codGrupo}
        onSelect={switchBatchGroup} activeSession={activeSession}
        modeOverride="all" lecciones={lecciones}/>
       :<div className="card" role="status" style={{padding:15}}>
         {loading?tr('Verificando grupos autorizados…','Checking authorized groups…'):
           error||tr('No se encontraron grupos autorizados.','No authorized groups found.')}
       </div>}
    </section>
    {!!groupCode&&<section style={{padding:'20px 22px 24px',border:'1px solid #E8DFD2',borderRadius:18,
      background:'#FFF',display:'grid',gridTemplateColumns:'minmax(0,1fr)',gap:20,minWidth:0}} aria-label={tr('Exámenes del grupo','Exams of this group')}>
      <div style={{display:'flex',justifyContent:'space-between',gap:12,flexWrap:'wrap',alignItems:'center'}}>
        <div>
          <div style={{fontSize:11,fontWeight:900,letterSpacing:'.12em',color:'#6B6259'}}>
            {tr('2 · EXÁMENES DE ESTE GRUPO','2 · EXAMS OF THIS GROUP')}
          </div>
          <h2 style={{margin:'5px 0',fontSize:20,color:'#001E47'}}>
            {tvF111ScheduleText(groupLabel.full||groupCode)}
          </h2>
          <div style={{fontSize:12,color:'#615850'}}>{groupCode} · {tr('Padrón académico','Academic roster')}: {loading?'…':roster.length} · {tr('Programa','Program')}: {plan==='CON_INA'?'INA':tr('Sin INA','Non-INA')}</div>
        </div>
        <div style={{display:'inline-flex',gap:7,flexWrap:'wrap',alignItems:'center'}}>
          <span style={{border:'1px solid '+pal.dark,background:pal.light,color:pal.dark,
            borderRadius:10,padding:'8px 12px',fontWeight:900,fontSize:12}}>
            {en?window.AN_I18N?.level?.(nivel)||nivel:tvNivelLabel(meta)} · {tr('nivel actual','current level')}
          </span>
          <button className="btn btn-ghost" type="button" onClick={()=>{recargarPanel();setGradeRefresh(v=>v+1);}}>
            {tr('Actualizar','Refresh')}
          </button>
        </div>
      </div>
      {error&&<p role="alert" style={{color:'#8B1F1F',fontSize:12,margin:0}}>{tr('No se pudo cargar el grupo.','Could not load the group.')}</p>}
      {todayStatus.kind&&<section data-f111-today-action="true" aria-label={tr('Qué corresponde hacer hoy','What to do today')}
        style={{border:'1px solid '+pal.dark,borderLeft:'5px solid '+pal.dark,
          borderRadius:13,padding:'15px 17px',background:'#FFF',display:'grid',gap:8}}>
        <div style={{fontSize:10.5,fontWeight:900,letterSpacing:'.12em',color:pal.dark}}>
          {tr('QUÉ CORRESPONDE HACER HOY','WHAT TO DO TODAY')}
        </div>
        <strong style={{fontSize:17,color:'#001E47'}}>{todayStatus.title}</strong>
        {todayStatus.kind==='oral'&&<button type="button" className="btn btn-primary"
          style={{justifySelf:'start'}} onClick={()=>{
            const lesson=findLesson(activeLesson);
            onNavigate&&onNavigate('examen_oral',{oral:{grupo:groupCode,nivel,leccion:activeLesson,
              fecha:String(lesson?.fecha||'').slice(0,10)}});
          }}>{tr('Abrir control oral activo','Open active oral controls')}</button>}
        {todayStatus.kind==='written_read'&&<button type="button" className="btn btn-primary"
          style={{justifySelf:'start'}} onClick={()=>{
            if(!openWrittenInbox(todayStatus.lesson))
              window.alert(tr('El revisor escrito no está disponible.','The written review inbox is unavailable.'));
          }}>{tr('Revisar entregas escritas','Review written submissions')}</button>}
        {todayStatus.kind==='quiz'&&<button type="button" className="btn btn-primary"
          style={{justifySelf:'start'}} onClick={()=>{
            const launch=window.F111_QZ_openTeacherControls;
            if(typeof launch!=='function'||launch(todayStatus.lesson,groupCode)===false)
              window.alert(tr('No se pudo abrir el control protegido. Actualizá y reintentá.',
                'Protected controls could not open. Refresh and try again.'));
          }}>{tr('Gestionar Quiz '+todayStatus.number,'Manage Quiz '+todayStatus.number)}</button>}
      </section>}
      {nivel==='B1'&&pcReal.status==='ready'&&pcReal.grupo===groupCode&&
       pcReal.nivel===nivel&&pcReal.availabilityVerified===true&&
       pcReal.deliveriesVerified===true&&
       (pcReal.estado==='ABIERTO'||pcReal.puedeAbrir===true)&&
       roster.length>0&&pcReal.delivered<roster.length&&
       <section role="status" data-f111-pc-overdue="verified" style={{
         padding:'14px 16px',border:'1px solid #D2A85A',borderLeft:'5px solid #A47020',
         borderRadius:12,background:'#FFF8E8',display:'grid',gap:6}}>
         <strong style={{fontSize:14,color:'#805019'}}>
           Progress Check {Math.max(1,TV_EXAM_QUIZ_F111.findIndex(([l])=>l===pcFocused)+1)}
           {' · Lección '+pcFocused+' · seguimiento pendiente'}
         </strong>
         <span style={{fontSize:12,color:'#634B23'}}>
           {pcReal.estado==='ABIERTO'?'Quiz abierto para estudiantes. ':
             pcReal.puedeAbrir===true?'Quiz cerrado; se permite abrirlo después de su fecha original. ':
             'Estado de apertura por confirmar. '}
           {pcReal.delivered} de {roster.length}
           {' estudiantes tienen una entrega consultable; '+pcReal.reviewed+
             ' revisadas y '+pcReal.waiting+' entregadas por revisar.'}

         </span>
         <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
           <button className="btn btn-ghost" type="button"
             onClick={()=>openPcModel(pcFocused)}>{tr('Ver modelo pendiente','View pending model')}</button>
           <button className="btn btn-primary" type="button"
             onClick={()=>{
               const launch=window.F111_QZ_openTeacherControls;
               if(typeof launch!=='function'||launch(pcFocused,groupCode)===false)
                 window.alert('El control protegido no está disponible.');
             }}>{tr('Gestionar aplicación y entregas','Manage quiz and submissions')}</button>
         </div>
       </section>}
      {!panelReady?<div role="status" style={{padding:14}}>{loading?tr('Cargando notas…','Loading grades…'):tr('Notas no disponibles','Grades unavailable')}</div>:<>
        <section id="f111-exam-students" data-f111-exam-gradebook="20261208" aria-label={tr('Notas del grupo','Group grades')} style={{minWidth:0}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:10,flexWrap:'wrap',marginBottom:10}}>
            <h3 style={{margin:0,fontSize:17,color:'#001E47'}}>{tr('Notas de exámenes','Exam grades')} · {nivel}</h3>
            <span style={{fontSize:11,color:'#64748B'}}>{roster.length} {tr('estudiantes','students')}</span>
          </div>
          {oralOpen&&<div role="status" aria-live="polite" style={{position:'fixed',bottom:20,right:20,zIndex:10000,background:'#001E47',color:'white',padding:'14px 18px',borderRadius:12,boxShadow:'0 6px 24px #001E4740',fontWeight:800}}>{tr('Abriendo expediente…','Opening record…')} {oralElapsed}s · {tr('No vuelvas a pulsar','Do not click again')}</div>}
          {historyFeedback&&<div role="alert" style={{color:'#8B1F1F',fontSize:12,marginBottom:8}}>{tr('No se pudo abrir la evaluación.','Could not open assessment.')}</div>}
          {lateOralStatus.message&&<div role="status" style={{color:'#795000',fontSize:12,marginBottom:8}}>{tr('No se pudo abrir el examen.','Could not open exam.')}</div>}
          {writtenAdmission?.scope===gradeScope&&<div data-f111-written-admission="20261208" style={{display:'flex',alignItems:'center',flexWrap:'wrap',gap:9,padding:10,marginBottom:10,border:'1px solid #DCE4F0',borderRadius:9}}>
            <strong style={{fontSize:12}}>{writtenAdmission.name} · {tr('Escrito','Written exam')} {writtenAdmission.lesson===18?1:2}</strong>
            <span role="status" style={{fontSize:12,color:writtenAdmission.status==='OPEN'?'#166534':'#65748A'}}>{writtenAdmission.busy?tr('Verificando…','Checking…'):writtenAdmission.message||(writtenAdmission.status==='OPEN'?tr('Abierto','Open'):writtenAdmission.status==='CLOSED'?tr('Cerrado','Closed'):writtenAdmission.status==='DRAFT'?tr('Disponible','Available'):'')}</span>
            {!writtenAdmission.busy&&['DRAFT','CLOSED','OPEN'].includes(writtenAdmission.status)&&<button className="btn btn-primary" type="button" onClick={()=>void requestWrittenAdmission(writtenAdmission,writtenAdmission.status==='OPEN'?'cerrar':'abrir')}>{writtenAdmission.status==='OPEN'?tr('Cerrar','Close'):tr('Abrir','Open')}</button>}
            {!writtenAdmission.busy&&writtenAdmission.status==='ERROR'&&<button className="btn btn-ghost" type="button" onClick={()=>void requestWrittenAdmission(writtenAdmission,'estado')}>{tr('Actualizar','Refresh')}</button>}
            <button className="btn btn-ghost" type="button" disabled={writtenAdmission.busy} onClick={()=>setWrittenAdmission(null)}>{tr('Salir','Done')}</button>
          </div>}
          <div data-f112-manual-entry="true" aria-label={tr('Agregar nota manualmente','Enter grade manually')} style={{display:'flex',alignItems:'center',flexWrap:'wrap',gap:8,padding:'10px 12px',marginBottom:10,border:'1px solid #DCE4F0',borderRadius:9}}>
            <strong style={{fontSize:13}}>{tr('Contingencia · nota manual','Contingency · manual grade')}</strong>
            {examsInOrder.filter(d=>d.kind==='written').map(d=><button key={d.key} className="btn btn-ghost" type="button" aria-pressed={batch?.key===d.key} disabled={!!batch?.busy||!!batch?.loading} onClick={()=>void openBatch(d.key,examMax(d))}>{tr('Escrito','Written exam')} {d.lesson===18?1:2} - {examMax(d)}%</button>)}
            <span style={{fontSize:11,color:'#52647B'}}>{tr('Solo contingencia: se verifica que no existan entregas digitales ni otras notas oficiales.','Contingency only: digital submissions and other official grades are checked.')}</span>
          </div>
          {batchNotice&&<div role="status" style={{fontSize:12,color:'#183653',padding:8,marginBottom:8,background:'#F5F7FA',borderRadius:7}}>{batchNotice}</div>}
          {batch&&<div data-f112-batch-bar="true" style={{position:'sticky',top:0,zIndex:5,background:'#FFF4D8',padding:'10px 12px',border:'1px solid #E9C769',borderRadius:9,display:'flex',alignItems:'center',gap:10,flexWrap:'wrap',marginBottom:8}}>
            <strong>{batch.key==='SOCIAL'?'Social Skill':tr('Contingencia','Contingency')+' · '+(batch.key==='ESCRITO_1'?1:2)} / {batch.max}</strong>
            <span role="status" style={{fontSize:12,flex:1}}>{batch.loading?tr('Cargando casillas…','Loading grades…'):batch.busy?tr('Guardando notas…','Saving grades…'):batchInvalid?tr('Revisá las notas fuera de rango o vaciadas.','Check invalid or cleared grades.'):tr(batchChanges.length+' cambios · Enter avanza',batchChanges.length+' changes · Enter moves forward')}</span>
            <button type="button" className="btn btn-ghost" disabled={batch.loading||batch.busy} onClick={closeBatch}>{tr('Cancelar','Cancel')}</button>
            <button type="button" className="btn btn-primary" disabled={batch.loading||batch.busy||batchInvalid||!batchChanges.length} onClick={()=>void saveBatch()}>{tr('Guardar notas','Save grades')}</button>
          </div>}
          <div style={{overflowX:'auto',maxWidth:'100%',border:'1px solid #DCE4F0',borderRadius:12}}>
            <table style={{borderCollapse:'separate',borderSpacing:0,width:'100%',minWidth:1115,fontSize:12,color:'#183653'}}>
              <thead><tr>
                <th scope="col" style={{...gradeHead,textAlign:'left',position:'sticky',left:0,zIndex:3,minWidth:'min(210px,34vw)'}}>{tr('Estudiante','Student')}</th>
                {examsInOrder.map(d=><th scope="col" key={d.key} style={gradeHead}>
                  <div style={{fontWeight:900,fontSize:13}}>{renderLabel(d)}</div>
                  <div style={{fontSize:10,color:'#64748B',margin:'3px 0'}}>{tr('Lec.','Lesson')} {d.lesson} · {examDate(d)}</div>
                  <div style={{fontSize:11,fontWeight:800,color:pal.dark}}>{examMax(d)}%</div>
                  <div style={{display:'flex',flexDirection:'column',gap:4,marginTop:7}}>
                    {d.kind==='oral'?<>
                      <button className="btn btn-primary" type="button" style={gradeButton} disabled={!!oralOpen||lateOralStatus.busy} onClick={()=>void openLateOralF111(d)}>{tr('Aplicar','Conduct')}</button>
                      <button className="btn btn-ghost" type="button" style={gradeButton} onClick={()=>openModel(d,'A')}>{tr('Modelo','Model')}</button>
                    </>:<>
                      <div style={{display:'flex',gap:3,justifyContent:'center',flexWrap:'wrap'}}><button className="btn btn-primary" type="button" style={gradeButton} onClick={()=>goWritten(d)}>{tr('Revisar','Review')}</button><button className="btn btn-ghost" type="button" style={{...gradeButton,background:batch?.key===d.key?'#FFF4D8':undefined}} aria-pressed={batch?.key===d.key} disabled={!!batch?.busy||!!batch?.loading} onClick={()=>void openBatch(d.key,examMax(d))}>{tr('Nota manual','Manual grade')}</button></div>
                      <div style={{display:'flex',gap:3,justifyContent:'center'}}>
                        <button className="btn btn-ghost" type="button" style={gradeButton} onClick={()=>openModel(d,'A')}>A</button>
                        <button className="btn btn-ghost" type="button" style={gradeButton} onClick={()=>openModel(d,'B')}>B</button>
                      </div>
                      {roster.some(s=>canEvaluate(s)&&notasGrupo?.[s.code]?.componentes?.[d.key]?.registrado!==true)&&<span key={gradeScope+'|'+d.lesson+'|'+String(en)} data-f111-written-card-slot="true" data-group={groupCode} data-level={nivel} data-lesson={d.lesson} data-lang={en?'en':'es'}/>}
                    </>}
                  </div>
                </th>)}
                <th scope="col" data-f111-social-column="20261208" style={{...gradeHead,minWidth:105}}>Social<div style={{fontSize:11,fontWeight:800,color:pal.dark,marginTop:4}}>10%</div><button type="button" className="btn btn-ghost" style={{...gradeButton,marginTop:7,background:batch?.key==='SOCIAL'?'#FFF4D8':undefined}} aria-pressed={batch?.key==='SOCIAL'} disabled={!!batch?.busy||!!batch?.loading} onClick={()=>void openBatch('SOCIAL',10)}>{tr('Editar','Edit')}</button></th>
                <th scope="col" style={{...gradeHead,minWidth:105}}>{tr('Acumulado','Total')}<div style={{fontSize:10,fontWeight:500,color:'#64748B'}}>/ 100%</div></th>
              </tr></thead>
              <tbody>
                {[...roster].sort((a,b)=>String(a.name||a.code).localeCompare(String(b.name||b.code),'es')).map(s=>{
                  const note=notasGrupo?.[s.code];
                  return <tr key={s.code}>
                    <th scope="row" style={{...gradeBody,textAlign:'left',position:'sticky',left:0,zIndex:1,background:'#FFF',minWidth:'min(210px,34vw)',fontWeight:700}}>
                      <div>{s.name||s.code}</div><div style={{fontSize:10,color:'#64748B',fontWeight:400,marginTop:3}}>{s.code}</div>
                    </th>
                    {examsInOrder.map(d=>{
                      const cell=cellFor(s,d),tone=cellTones[cell.tone];
                      const style={width:'100%',minHeight:46,border:0,borderRadius:7,padding:'7px 5px',background:tone[0],color:tone[1],fontFamily:'inherit',fontSize:12,fontWeight:800,textAlign:'center'};
                      const content=<><div>{cell.value}</div>{cell.label&&<div style={{fontSize:9,fontWeight:650,marginTop:3}}>{cell.label}</div>}</>;
                      const editing=d.kind==='written'&&batchActive(d.key),input=editing?batchCell(s,d.key):null;
                      if(editing)return <td key={d.key} style={gradeBody}>{input||<div style={style}>{content}</div>}</td>;
                      return <td key={d.key} style={gradeBody}>{cell.action?<button type="button" disabled={d.kind==='oral'&&(!!oralOpen||!!historyBusy)} onClick={cell.action} style={{...style,cursor:'pointer'}} aria-label={renderLabel(d)+' · '+(s.name||s.code)+' · '+cell.value+' '+cell.label}>{content}</button>:<div style={style}>{content}</div>}</td>;
                    })}
                    {(()=>{
                      const p=socialOfficial(s);
                      const tone=p===null?cellTones.neutral:cellTones.done;
                      const style={width:'100%',minHeight:46,border:0,borderRadius:7,padding:'7px 5px',background:tone[0],color:tone[1],fontFamily:'inherit',fontSize:12,fontWeight:800,textAlign:'center'};
                      const label=p===null?'—':numberLabel(p)+' / 10';
                      return <td style={gradeBody}>{batchCell(s,'SOCIAL')||<div style={style}>{label}</div>}</td>;
                    })()}
                    <td style={{...gradeBody,fontWeight:900,color:pal.dark,whiteSpace:'nowrap',fontSize:15}}>{!s.matricula_duplicada&&note?.tiene_notas&&numeric(note.nota_total)?numberLabel(note.nota_total)+'%':'—'}</td>
                  </tr>;
                })}
                {!roster.length&&<tr><td colSpan={9} style={{padding:16,textAlign:'center'}}>{tr('Sin estudiantes','No students')}</td></tr>}
              </tbody>
            </table>
          </div>
          <div style={{display:'flex',gap:12,flexWrap:'wrap',fontSize:10,color:'#64748B',marginTop:8}}>
            {[[cellTones.done,tr('Registrado','Recorded')],[cellTones.pending,tr('Por cerrar o revisar','To close or review')],[cellTones.missing,tr('Sin evaluación registrada','No assessment recorded')]].map(([tone,label])=><span key={label} style={{display:'inline-flex',alignItems:'center',gap:5}}><span style={{width:10,height:10,borderRadius:2,background:tone[0],border:'1px solid '+tone[1]}}/>{label}</span>)}
          </div>
        </section>
        <section style={{display:'grid',gap:10}}>
          <div style={{display:'flex',alignItems:'baseline',gap:8,flexWrap:'wrap'}}>
            <h3 style={{margin:0,fontSize:16,color:'#001E47'}}>Progress Check · {tr('Quizzes','Quizzes')}</h3>
            <span style={{fontSize:11,color:'#6B6259'}}>{tr('8 por nivel','8 per level')}</span>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(175px,1fr))',gap:8}}>
            {TV_EXAM_QUIZ_F111.map(([lesson,units],i)=>{
              const event=findLesson(lesson),isNext=next?.lesson===lesson&&next.title==='Progress Check '+(i+1);
              const focused=pcFocused===lesson;
              return <div key={lesson} style={{border:'1px solid '+(focused||isNext?pal.dark:'#E8DFD2'),
                borderLeft:'4px solid '+pal.dark,borderRadius:11,padding:12,background:focused||isNext?pal.light:'#FFF'}}>
                <strong style={{fontSize:13}}>Quiz {i+1}</strong>
                <div style={{fontSize:11,color:'#6B6259',margin:'4px 0'}}>{tr('Lección','Lesson')} {lesson} · U{units}</div>
                <div style={{fontSize:10,color:'#6B6259',marginBottom:9}}>
                  {event?.fecha?String(event.fecha).slice(0,10):tr('Disponibilidad por verificar','Availability to verify')}
                </div>
                {nivel==='B1'&&<button type="button" aria-pressed={focused}
                  onClick={()=>setPcFocused(lesson)}
                  style={{fontSize:11,padding:'7px 9px',marginBottom:8,borderRadius:8,
                    border:'1px solid '+pal.dark,background:focused?pal.dark:'#FFF',
                    color:focused?'#FFF':pal.dark,cursor:'pointer',fontWeight:850}}>
                  {focused?tr('Estado seleccionado','Selected status'):tr('Ver estado real','View live status')}
                </button>}
                <button className="btn btn-ghost" type="button"
                  disabled={loading||pcModelStatus.busy}
                  onClick={()=>openPcModel(lesson)}
                  style={{fontSize:11,marginBottom:8,borderColor:pal.dark,color:pal.dark,fontWeight:850}}>
                  {pcModelStatus.busy&&pcModelStatus.group===groupCode&&
                   pcModelStatus.lesson===lesson?
                    tr('Abriendo modelo…','Opening model…'):
                    tr('Ver cuestionario digital','View digital questionnaire')}
                </button>
                {pcModelStatus.group===groupCode&&pcModelStatus.lesson===lesson&&
                 pcModelStatus.message&&<div role="alert"
                   style={{fontSize:11,color:'#8B1F1F',margin:'4px 0 9px'}}>
                   {pcModelStatus.message}
                 </div>}
                {((['B2','I1','I2'].includes(nivel)&&[4,8,13,16,21,24,28,30].includes(lesson))||(nivel==='B1'&&[4,8,13,16,21,24,28,30].includes(lesson)))&&<button className="btn btn-ghost" type="button" disabled={!panelReady||loading}
                  onClick={()=>{const launch=window.F111_QZ_openR8Review;if(typeof launch!=='function'||launch(lesson,groupCode,nivel)!==true)window.alert(tr('La revisión versionada no está disponible.','Versioned review is not available.'));}}
                  style={{fontSize:11,borderColor:pal.dark,color:pal.dark,fontWeight:850,marginBottom:8}}>{tr('Revisar entregas versionadas','Review versioned submissions')}</button>}
                {['B1','B2','I1','I2'].includes(nivel)
                   ?<button className="btn btn-ghost" type="button"
                     onClick={()=>{const launch=window.F111_QZ_openTeacherControls;
                       if(typeof launch==='function'){
                         if(launch(lesson,groupCode,nivel)!==false)return;
                         window.alert(tr('No se pudo abrir el control: grupo o Quiz no reconocido.',
                           'Could not open controls: group or quiz not recognized.'));
                       }else window.alert(tr('El control protegido de Quiz no está cargado. Volvé a intentar.',
                         'Protected quiz controls are not loaded. Please retry.'));}}
                     style={{fontSize:11,borderColor:pal.dark,color:pal.dark,fontWeight:850}}>
                     {tr('Gestionar Quiz '+(i+1),'Manage Quiz '+(i+1))}
                   </button>
                   :null}
              </div>;
            })}
          </div>
          {nivel==='B1'&&<div role="status" data-f111-live-pc-readback="true"
            style={{padding:'12px 15px',background:'#F8FAFD',
              border:'1px solid #D4DCE7',borderRadius:11,color:'#183653',
              fontSize:12,lineHeight:1.6}}>
            <strong>Progress Check {Math.max(1,TV_EXAM_QUIZ_F111.findIndex(([lesson])=>lesson===pcFocused)+1)}
              {' · Lección '+pcFocused+' · Datos reales del servidor'}</strong>
            {pcReal.grupo!==groupCode||pcReal.nivel!==nivel||pcReal.leccion!==pcFocused||
             pcReal.status==='loading'||pcReal.status==='idle'?
              <div>Consultando apertura y entregas de este grupo…</div>:
              pcReal.status==='error'?
              <div style={{color:'#8B1F1F'}}>No se pudo consultar el servidor. No significa que no existan entregas.</div>:
              <div style={{display:'grid',gap:3,marginTop:5}}>
                <span>{'Apertura: '+(pcReal.availabilityVerified?
                  pcReal.estado:'No verificable')+
                  (pcReal.puedeAbrir?' · aplicación tardía permitida':'')}</span>
                {pcReal.fechaOriginal&&<span>{'Fecha original: '+pcReal.fechaOriginal+
                  ' · los cambios de disponibilidad los autoriza el servidor'}</span>}
                <span>{pcReal.deliveriesVerified?
                  pcReal.delivered+' entregas registradas · '+pcReal.reviewed+' revisadas · '+
                    pcReal.waiting+' pendientes de revisión':
                  'Entregas: no verificables en esta consulta'}</span>
                <small style={{color:'#586b82'}}>Los borradores sin entregar no están incluidos
                  en este lector docente. Gestionar Quiz abre el control oficial del grupo.</small>
              </div>}
          </div>}
        </section>
      </>}
    </section>}
    {preview&&<div role="dialog" aria-modal="true" aria-label={preview.title}
      style={{position:'fixed',inset:0,zIndex:2100,background:'rgba(7,22,45,.55)',padding:14,
        display:'flex',alignItems:'center',justifyContent:'center'}}
      onMouseDown={e=>{if(e.currentTarget===e.target)setPreview(null);}}>
      <div style={{width:'min(1250px,100%)',height:'min(94vh,930px)',background:'#FFF',borderRadius:15,
        display:'flex',flexDirection:'column',overflow:'hidden'}}>
        <div style={{padding:'10px 14px',display:'flex',justifyContent:'space-between',gap:12}}>
          <strong>{tr('Modelo docente','Teacher preview')} · {preview.title} · {nivel}</strong>
          <button className="btn btn-ghost" type="button" onClick={()=>setPreview(null)}>{tr('Cerrar','Close')}</button>
        </div>
        {preview.variant==='B'&&<p role="status" style={{margin:'0 14px 9px',
          padding:'9px 12px',borderRadius:9,background:'#FFF7E6',color:'#805019',fontSize:12}}>
          Modelo de consulta únicamente: la pista original de la opción B todavía no está
          certificada. No se debe habilitar su aplicación a estudiantes.
        </p>}
        <iframe title={preview.title} src={preview.url} style={{border:0,width:'100%',flex:1}}
          sandbox="allow-scripts allow-same-origin allow-modals allow-presentation"
          referrerPolicy="same-origin"/>
      </div>
    </div>}
  </div>;
}

function ProyectadosDocente({grupos=[]}) {
  if(!grupos.length) return null;
  return <section className="card" style={{padding:16,marginBottom:16}} aria-label="Grupos proyectados"><h3>Grupos proyectados</h3><p>Consulta informativa. No están habilitados para asistencia ni agenda.</p><ul>{grupos.map((g,i)=><li key={tvGroupCode(g)+'|'+tvNivelId(g)+'|'+i} style={{padding:'6px 0'}}><strong>{tvGroupCode(g)} · {tvNivelLabel(g)}</strong> · Inicio {g.fecha_inicio || 'Por definir'} · {g.dias || ''} {g.hora_i || ''}–{g.hora_f || ''} · Club iCAN: {g.docente_ican || 'Por definir'}{g.dias_ican && <> · {g.dias_ican} {g.hora_i_ican || ''}–{g.hora_f_ican || ''}</>}</li>)}</ul></section>;
}

function GruposView({ onNavigate, activeSession, activeSessionReady=true, activeSessionError=false }) {
  const { codGrupo, grupos, proyectados, meta, nivel, nombre, programa, roster, loading, error, asistenciaGrupo, asistenciaDetalle, comentariosDetalle, notasGrupo, resumenGrupo, lecciones, leccionHoy, cambiarGrupo, recargarPanel } = useTeacherSession(activeSession?.COD_GRUPO || activeSession?.cod_grupo || '');
  const lista=grupos||[];
  const [contactos,setContactos]=React.useState({});
  React.useEffect(()=>{
    let active=true;
    setContactos({});
    if(!codGrupo||!nivel)return()=>{active=false;};
    postTeacher('getDocenteContactosF103',{cod_grupo:codGrupo,nivel},30000)
      .then(r=>{if(active&&r?.ok)setContactos(r.contactos||{});})
      .catch(()=>{if(active)setContactos({});});
    return()=>{active=false;};
  },[codGrupo,nivel]);
  const sessionCode=String(activeSession?.COD_GRUPO||activeSession?.cod_grupo||'');
  React.useEffect(()=>{if(sessionCode&&sessionCode!==String(codGrupo||'')&&lista.some(g=>tvGroupCode(g)===sessionCode))cambiarGrupo(sessionCode);},[sessionCode,codGrupo,lista.length]);
  if(!lista.length&&!loading)return <div><PageHeader kicker={tvF111Translate("Gestión académica")} title={<>{tvF111Translate("Mis")} <em>{tvF111Translate("Grupos")}</em></>} sub={tvF111Translate("Grupos asignados")}/><ProyectadosDocente grupos={proyectados}/><ErrorState message={error||'No hay grupos activos asignados en este momento.'} onRetry={recargarPanel}/></div>;
  const promedioGrupo=resumenGrupo?.promedioGrupo,promedioAsistencia=resumenGrupo?.promedioAsistencia;
  const totalMatriculados = Number(resumenGrupo?.totalCA ?? roster.length ?? 0) || 0;
  const cerradas = Number(resumenGrupo?.cerradas || 0) || 0;
  const activos85 = totalMatriculados > 0
    ? (cerradas > 0
        ? roster.reduce((acc, r) => {
            const pct = Number(asistenciaGrupo?.[r.code]?.pct);
            return acc + (Number.isFinite(pct) && pct >= 85 ? 1 : 0);
          }, 0)
        : totalMatriculados)
    : 0;
  return <div style={{width:'100%',maxWidth:'100%',minWidth:0,overflow:'hidden'}}>
    <PageHeader kicker={tvF111Translate("Gestión académica")} title={<>{tvF111Translate("Mis")} <em>{tvF111Translate("Grupos")}</em></>} />
    <div className="card" style={{padding:'15px 18px',margin:'-6px 0 14px',background:'#FFF',borderRadius:14,border:'1px solid rgba(15,23,42,.07)',boxShadow:'0 10px 24px rgba(12,27,53,.05)'}}>
      <div style={{fontSize:14,fontWeight:900,color:'var(--ink-2)',letterSpacing:'.01em'}}>{tvF111Translate('Elegí el grupo que querés visualizar.')}</div>
    </div>
    <ProyectadosDocente grupos={proyectados}/>
    <MisGruposSwitcher grupos={lista} activo={codGrupo} onSelect={cambiarGrupo} activeSession={activeSession} lecciones={lecciones}/>
    {error&&!loading&&<div style={{marginBottom:14}}><ErrorState message={error} onRetry={recargarPanel}/></div>}
    {loading?<LoadingState title="Cargando grupo…" subtitle="Preparando estudiantes, cronograma, asistencia y notas oficiales"/>:<>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(210px,100%),1fr))',gap:14,marginBottom:20,width:'100%'}}>
        <MatriculadosActivosCardF98 total={totalMatriculados} activos={activos85} cerradas={cerradas} threshold={85}/>
        <StatF77 label={tvF111Translate("Nivel actual")} value={window.AN_I18N?.getLang?.()==='en'?window.AN_I18N.level(nivel):tvNivelLabel(meta)} sub={tvF111ScheduleText(tvGrupoLabel(meta).full)} color={nivelPal(nivel).dark}/>
        <StatF77 label={tvF111Translate("Promedio grupo")} value={promedioGrupo!=null?promedioGrupo:'—'} sub={promedioGrupo!=null?(window.AN_I18N?.getLang?.()==='en'?`${resumenGrupo?.estudiantesConNotas||0} students with grades`:`${resumenGrupo?.estudiantesConNotas||0} estudiantes con notas`):tvF111Translate('Sin notas oficiales registradas')} color="var(--an-navy)"/>
        <StatF77 label={tvF111Translate("Asistencia")} value={promedioAsistencia!=null?`${promedioAsistencia}%`:'—'} sub={promedioAsistencia!=null?(window.AN_I18N?.getLang?.()==='en'?`${resumenGrupo?.cerradas||0} closed lessons`:`${resumenGrupo?.cerradas||0} clases cerradas`):tvF111Translate('Sin registro aún')} color="var(--warn)"/>
      </div>
      <RosterAcademicoF79 roster={roster} contactos={contactos} lecciones={lecciones} asistenciaDetalle={asistenciaDetalle} asistenciaGrupo={asistenciaGrupo} comentariosDetalle={comentariosDetalle} notasGrupo={notasGrupo} meta={meta} programa={programa} docenteNombre={nombre} leccionHoy={leccionHoy} onSaved={recargarPanel} onNavigate={onNavigate} activeSession={activeSession} activeSessionReady={activeSessionReady} activeSessionError={activeSessionError}/>
    </>}
  </div>;
}

function TeacherAgendaLegendF96() {
  const items=[
    ['#0B5AA6','#E7F1FB','Lección'],
    ['#A45D00','#FFF1D8','Progress Check'],
    ['#6A3D91','#F2EAF8','Club I CAN'],
    ['#A32424','#FDE8E8','Exámenes'],
  ];
  return <div style={{display:'flex',gap:8,flexWrap:'wrap',alignItems:'center'}}>{items.map(([c,b,l])=><span key={l} style={{display:'inline-flex',alignItems:'center',gap:6,padding:'5px 8px',borderRadius:999,background:b,color:c,fontSize:9.5,fontWeight:900}}><span style={{width:7,height:7,borderRadius:'50%',background:c}}/>{l}</span>)}</div>;
}
// PLAN52: planificación única de cronograma antes del visto bueno de Administración.
function tvPlanISOF52(d) {
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
function tvPlanFuturaF52(iso) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(iso||'')) && String(iso) > tvPlanISOF52(new Date());
}
function tvPlanRailF52(e) {return tvIsIcanEventF96(e)?'ican':'curso';}
function tvPlanKeyF52(e){return tvPlanRailF52(e)+'|'+Number(e.leccion);}
function tvPlanSafeF52(e) {
  return e && String(e.estado||'').toUpperCase()==='PROGRAMADA' && tvPlanFuturaF52(e.fecha) &&
    Number(e.leccion)>=1 && Number(e.leccion)<=(tvPlanRailF52(e)==='ican'?16:32);
}
function tvPlanMinF52(s){const m=String(s||'').match(/^(\d{1,2}):(\d{2})$/);return m?Number(m[1])*60+Number(m[2]):null;}
function tvPlanValidateF52(base,plan,feriados,allowHistorical=false) {
  if(!base.length || base.length!==plan.length)return {ok:false,error:'El calendario está incompleto.'};
  const original=new Map(base.map(e=>[tvPlanKeyF52(e),e]));
  const count={curso:new Set(),ican:new Set()};
  for(const e of plan){
    const k=tvPlanKeyF52(e),src=original.get(k),riel=tvPlanRailF52(e);
    if(!src||count[riel].has(Number(e.leccion)))return {ok:false,error:'Número de lección duplicado o ajeno al grupo.'};
    count[riel].add(Number(e.leccion));
    if(!/^\d{4}-\d{2}-\d{2}$/.test(String(e.fecha))||(feriados.includes(e.fecha)&&(!allowHistorical||e.fecha!==src.fecha)))
      return {ok:false,error:'Fecha inválida o feriado: '+e.fecha};
    if(e.fecha!==src.fecha && (!tvPlanSafeF52(src)||!tvPlanFuturaF52(e.fecha)))
      return {ok:false,error:'No se puede mover la lección '+e.leccion+' porque está cerrada, calculada o en el pasado.'};
  }
  if(count.curso.size!==32||(count.ican.size!==0&&count.ican.size!==16))
    return {ok:false,error:'La propuesta debe conservar 32 lecciones y, para INA, 16 sesiones I CAN.'};
  const byRail={curso:[],ican:[]};
  for(const e of plan)byRail[tvPlanRailF52(e)].push(e);
  for(const rail of Object.keys(byRail)){
    const seq=byRail[rail].sort((a,b)=>Number(a.leccion)-Number(b.leccion));
    for(let i=1;i<seq.length;i++)if(seq[i].fecha<seq[i-1].fecha ||
      (seq[i].fecha===seq[i-1].fecha&&tvPlanMinF52(seq[i].hora_inicio)<tvPlanMinF52(seq[i-1].hora_fin)))
      return {ok:false,error:'Hay una inversión de orden o choque entre lecciones de '+rail+'.'};
  }
  for(let i=0;i<plan.length;i++)for(let j=i+1;j<plan.length;j++){
    const a=plan[i],b=plan[j];if(a.fecha!==b.fecha)continue;
    const sa=tvPlanMinF52(a.hora_inicio),ea=tvPlanMinF52(a.hora_fin),
          sb=tvPlanMinF52(b.hora_inicio),eb=tvPlanMinF52(b.hora_fin);
    if(sa===null||ea===null||sb===null||eb===null)return {ok:false,error:'Faltan horas para verificar conflictos.'};
    return {ok:false,error:'Solo se permite una actividad por día: '+a.fecha+' ('+
      (tvPlanRailF52(a)==='ican'?'I CAN':'Lección')+' '+a.leccion+' y '+
      (tvPlanRailF52(b)==='ican'?'I CAN':'Lección')+' '+b.leccion+').'};
  }
  return {ok:true,cambios:plan.filter(e=>e.fecha!==original.get(tvPlanKeyF52(e))?.fecha)};
}
// Adelanto por riel: solo mueve fechas posteriores del tipo seleccionado.
// No crea una lección 33 ni un I CAN 17; conserva numeración y duración.
function tvPlanAdvanceF52(draft, base, rail, fecha) {
  if(!['curso','ican'].includes(rail))return {ok:false,error:'Elegí Adelantar lección o Adelantar I CAN.'};
  if(!tvPlanFuturaF52(fecha))return {ok:false,error:'La fecha debe ser posterior a hoy.'};
  const riel=draft.filter(e=>tvPlanRailF52(e)===rail)
    .sort((a,b)=>Number(a.leccion)-Number(b.leccion));
  const expected=rail==='curso'?32:16;
  if(riel.length!==expected || new Set(riel.map(e=>Number(e.leccion))).size!==expected ||
    riel.some((e,i)=>Number(e.leccion)!==i+1))
    return {ok:false,error:'El calendario de '+(rail==='ican'?'I CAN':'lecciones')+' no está completo.'};
  const pos=riel.findIndex(e=>String(e.fecha)>fecha);
  if(pos<=0 || riel.some(e=>e.fecha===fecha))
    return {ok:false,error:'Elegí una fecha libre entre dos '+(rail==='ican'?'sesiones I CAN':'lecciones')+' del nivel.'};
  const tail=riel.slice(pos);
  const original=new Map(base.map(e=>[tvPlanKeyF52(e),e]));
  if(tail.some(e=>!tvPlanSafeF52(original.get(tvPlanKeyF52(e)))))
    return {ok:false,error:'Una sesión que se desplazaría ya está impartida o no es editable.'};
  const cambios={};
  tail.forEach((e,i)=>{cambios[tvPlanKeyF52(e)]=i===0?fecha:tail[i-1].fecha;});
  return {ok:true,cambios,rail,numero:tail[0].leccion,fecha,ultimaLiberada:tail[tail.length-1].fecha,afectadas:tail.length};
}
// Planificación previa: suspender UNA fecha sin eliminar el registro académico.
// Mantiene los IDs/32 lecciones/16 I CAN; desplaza la secuencia y libera la fecha.
function tvPlanSuspenderF52(draft, base, target, feriados=[],allowHistorical=false) {
  if(!target)return {ok:false,error:'Seleccioná la sesión que querés suspender.'};
  const riel=tvPlanRailF52(target),key=tvPlanKeyF52(target),
    original=base.find(e=>tvPlanKeyF52(e)===key),
    list=draft.filter(e=>tvPlanRailF52(e)===riel).sort((a,b)=>Number(a.leccion)-Number(b.leccion));
  const expected=riel==='ican'?16:32,idx=list.findIndex(e=>tvPlanKeyF52(e)===key);
  if(!original||!tvPlanSafeF52(original)||!tvPlanFuturaF52(target.fecha))
    return {ok:false,error:'Esta actividad ya no se puede suspender desde la planificación inicial.'};
  if(list.length!==expected||idx<0||new Set(list.map(e=>Number(e.leccion))).size!==expected)
    return {ok:false,error:'La secuencia académica no está completa.'};
  const tail=list.slice(idx);
  if(tail.some(e=>!tvPlanSafeF52(base.find(b=>tvPlanKeyF52(b)===tvPlanKeyF52(e)))))
    return {ok:false,error:'Hay sesiones posteriores ya impartidas o bloqueadas; no se pueden desplazar.'};
  const maxDates=tail.map(e=>e.fecha).sort(),lastDate=maxDates[maxDates.length-1];
  // Deducir días semanales ordinarios del riel, descartando fechas adicionales puntuales.
  const frecuencia=Array(7).fill(0);
  base.filter(e=>tvPlanRailF52(e)===riel).forEach(e=>{
    const dt=new Date(String(e.fecha)+'T12:00:00Z');
    if(!Number.isNaN(dt.getTime()))frecuencia[dt.getUTCDay()]++;
  });
  const maxCount=Math.max(...frecuencia),threshold=Math.max(2,Math.ceil(maxCount*.45));
  const dias=new Set(frecuencia.map((n,i)=>n>=threshold?i:-1).filter(n=>n>=0));
  if(!dias.size)return {ok:false,error:'No se puede determinar el horario semanal de esta secuencia.'};
  const ocupadas=new Set(draft.map(e=>e.fecha));
  const bloqueadas=new Set(feriados);
  let nuevoFinal='';
  for(let d=1;d<=120;d++){
    const dt=new Date(lastDate+'T12:00:00Z');dt.setUTCDate(dt.getUTCDate()+d);
    const iso=dt.toISOString().slice(0,10);
    if(dias.has(dt.getUTCDay())&&!ocupadas.has(iso)&&!bloqueadas.has(iso)){nuevoFinal=iso;break;}
  }
  if(!nuevoFinal)return {ok:false,error:'No se encontró una fecha de reposición válida para la última sesión.'};
  const cambios={};
  for(let i=0;i<tail.length;i++)cambios[tvPlanKeyF52(tail[i])]=
    i===tail.length-1?nuevoFinal:tail[i+1].fecha;
  const proposed=draft.map(e=>({...e,fecha:cambios[tvPlanKeyF52(e)]||e.fecha}));
  const val=tvPlanValidateF52(base,proposed,feriados,allowHistorical);
  if(!val.ok)return val;
  return {ok:true,cambios,riel,leccion:target.leccion,fechaLiberada:target.fecha,
    nuevoFinal,afectadas:tail.length};
}
function TeacherAgendaMonthF82({ month, events, onSelect, onQuickSuspend, planMode=false, onDragStart, onDragEnd, onDropDay, onEmptyDay }) {
  const y=month.getFullYear(),m=month.getMonth(),first=(new Date(y,m,1).getDay()+6)%7,
    days=new Date(y,m+1,0).getDate(),cells=[];
  for(let i=0;i<first;i++)cells.push(null);
  for(let d=1;d<=days;d++)cells.push(d);
  const names=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
  return <div className="card" style={{padding:0,overflow:'hidden'}}>
    <div style={{padding:'11px 13px',display:'flex',justifyContent:'space-between',borderBottom:'1px solid var(--line)'}}>
      <strong>{names[m]}</strong><span style={{fontSize:11,color:'var(--ink-3)'}}>{y}</span>
    </div>
    <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',fontSize:9,fontWeight:900,textAlign:'center',padding:'7px 5px',borderBottom:'1px solid var(--line)'}}>
      {['L','M','M','J','V','S','D'].map((x,i)=><span key={i}>{x}</span>)}
    </div>
    <div style={{display:'grid',gridTemplateColumns:'repeat(7,minmax(0,1fr))'}}>
      {cells.map((d,i)=>{
        if(!d)return <div key={i} style={{minHeight:70,background:'#F8F5EF',borderRight:'1px solid #FFF',borderBottom:'1px solid #FFF'}}/>;
        const iso=`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`,
          ev=events.filter(x=>String(x.fecha||'')===iso),
          canTarget=planMode&&tvPlanFuturaF52(iso),
          addable=canTarget&&ev.length===0;
        return <div key={i} data-date={iso}
          onDragOver={canTarget?e=>{e.preventDefault();e.dataTransfer.dropEffect='move';}:undefined}
          onDrop={canTarget?e=>{e.preventDefault();onDropDay(iso);}:undefined}

          style={{minHeight:72,padding:'4px',background:'#F8F5EF',
            borderRight:'1px solid #EAE1D5',borderBottom:'1px solid #EAE1D5',
            cursor:'default',boxSizing:'border-box'}}>
          <div style={{fontSize:10,color:'#353A42',fontWeight:800}}>{d}</div>
          <div style={{display:'grid',gap:3,marginTop:3}}>
            {ev.map((e,j)=>{
              const tone=tvAgendaToneF96(e,e.meta),draggable=planMode&&tvPlanSafeF52(e);
              const text=tvIsIcanEventF96(e)?'I CAN '+String(e.leccion).padStart(2,'0'):
                  e.progress_check?'PC '+String(e.leccion).padStart(2,'0'):'Lec '+String(e.leccion).padStart(2,'0');
              const canQuickSuspend=!planMode&&(tvUpper(e.estado)==='PROGRAMADA'||!e.estado)&&
                e.meta?.permisos_riel?.[tvLessonRielF97(e)]!==false;
              return <div key={`${e.cod_grupo||''}-${e.riel||''}-${e.leccion||''}-${j}`} style={{display:'grid',gap:2,minWidth:0}}><button
                type="button" onClick={()=>onSelect(e)} draggable={draggable}
                onDragStart={draggable?x=>onDragStart(x,e):undefined}
                onDragEnd={draggable?onDragEnd:undefined}
                title={tvAgendaEventLabelF96(e,true)+' · '+String(e.cod_grupo||'')+
                  (draggable?' · Arrastrar para proponer otra fecha':'')}
                style={{border:0,borderLeft:`3px solid ${tone.dark}`,background:tone.light,color:tone.dark,
                  borderRadius:4,padding:'3px 4px',fontSize:9,fontWeight:900,textAlign:'left',
                  cursor:draggable?'grab':'pointer',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>
                {text}
              </button>
                {canQuickSuspend&&<button type="button" aria-label={`Solicitar suspensión de lección ${e.leccion}`} title="Solicitar suspensión sin iniciar clase" onClick={()=>onQuickSuspend&&onQuickSuspend(e)} style={{border:'1px solid #C68B38',borderRadius:4,background:'#FFF7E8',color:'#80500A',padding:'3px 2px',fontSize:9,fontWeight:900,lineHeight:1.3,cursor:'pointer'}}>Suspender</button>}
              </div>;
            })}
          </div>
          {addable&&<div style={{display:'grid',gap:3,marginTop:4}}>
            <button type="button" onClick={()=>onEmptyDay(iso,'curso')}
              aria-label={'Adelantar lección al '+iso}
              title={'Adelantar la siguiente lección al '+iso}
              style={{width:'100%',padding:'4px 2px',border:'1px dashed #CA8914',borderRadius:4,
                background:'#FFF9ED',color:'#A26A05',fontWeight:900,fontSize:9,lineHeight:1.15,
                cursor:'pointer',whiteSpace:'nowrap'}}>
              + Lección
            </button>
            <button type="button" onClick={()=>onEmptyDay(iso,'ican')}
              aria-label={'Adelantar I CAN al '+iso}
              title={'Adelantar la siguiente sesión I CAN al '+iso}
              style={{width:'100%',padding:'4px 2px',border:'1px dashed #885CB0',borderRadius:4,
                background:'#FBF7FF',color:'#6C3E95',fontWeight:900,fontSize:9,lineHeight:1.15,
                cursor:'pointer',whiteSpace:'nowrap'}}>
              + I CAN
            </button>
          </div>}
        </div>;
      })}
    </div>
  </div>;
}
function CronogramaDocenteSeguroF82({ onNavigate, activeSession, activeSessionReady=true, activeSessionError=false, onlyIcan=false }) {
  const {grupos,meta,codGrupo,cambiarGrupo,roster,asistenciaDetalle,comentariosDetalle,recargarPanel,loading,error}=useTeacherSession();
  const [events,setEvents]=React.useState([]),[loadingAgenda,setLoadingAgenda]=React.useState(true),[monthCount,setMonthCount]=React.useState(2),[selected,setSelected]=React.useState(null),[monthOffset,setMonthOffset]=React.useState(0);
  const [quickSuspend,setQuickSuspend]=React.useState(null),[quickFeedback,setQuickFeedback]=React.useState(''),[agendaReload,setAgendaReload]=React.useState(0);
  const groupKey=JSON.stringify((grupos||[]).map(g=>[tvGroupCode(g),tvNivelId(g),String(g?.programa||'')]));
  const [planMode,setPlanMode]=React.useState(false);
  const [planFeedback,setPlanFeedback]=React.useState('');
  const [planState,setPlanState]=React.useState('CARGANDO');
  const [planKind,setPlanKind]=React.useState('INICIAL');
  const [adjustReady,setAdjustReady]=React.useState(false);
  const [planOperation,setPlanOperation]=React.useState('choose');
  const [planAction,setPlanAction]=React.useState(null);
  const [planActionDate,setPlanActionDate]=React.useState('');
  const [planActionRail,setPlanActionRail]=React.useState('curso');
  const [planError,setPlanError]=React.useState('');
  const [planBase,setPlanBase]=React.useState([]);
  const [planDates,setPlanDates]=React.useState({});
  const [planMotivo,setPlanMotivo]=React.useState('');
  const [planConfirm,setPlanConfirm]=React.useState(false);
  const [suspenderTarget,setSuspenderTarget]=React.useState(null);
  const [planWorking,setPlanWorking]=React.useState(false);
  const planDrag=React.useRef(null);
  const feriadosPlan=['2026-12-01','2026-12-25','2027-01-01'];
  React.useEffect(()=>{
    setPlanMode(false);setSuspenderTarget(null);setPlanFeedback('');setPlanBase([]);setPlanDates({});setPlanConfirm(false);setPlanError('');
    setAdjustReady(false);setPlanKind('INICIAL');setPlanAction(null);setPlanActionDate('');setPlanOperation('choose');
    let live=true;
    if(!codGrupo){setPlanState('SIN_PROPUESTA');return()=>{live=false;};}
    setPlanState('CARGANDO');
    postTeacher('getPlanCronogramaInicial',{cod_grupo:codGrupo,nivel:tvNivelId(meta)},30000)
      .then(x=>{if(!live)return;if(x?.ok){
        setPlanState(x.estado||'SIN_PROPUESTA');
        const adjustment=x.motor_ajuste_version==='F111_CAL_AJUSTE_1'&&x.modo==='AJUSTE';
        setPlanKind(adjustment?'AJUSTE':'INICIAL');
        setAdjustReady(adjustment&&x.ajuste_habilitado===true);
      }else{setPlanState('ERROR');setPlanError('No se pudo verificar el estado de aprobación del grupo.');}})
      .catch(()=>{if(live){setPlanState('ERROR');setPlanError('No se pudo conectar con las propuestas académicas.');}});
    return()=>{live=false;};
  },[codGrupo,groupKey]);
  React.useEffect(()=>{
    let live=true;
    const list=grupos||[];
    if(!list.length){setEvents([]);setLoadingAgenda(false);return()=>{live=false;};}
    setLoadingAgenda(true);
    Promise.all(list.map(g=>{
      const payload={cod_grupo:tvGroupCode(g),nivel:tvNivelId(g)};
      return Promise.allSettled([
        postTeacher('getFechasGrupo',{...payload,riel:'curso'},30000),
        postTeacher('getFechasGrupo',{...payload,riel:'ican'},30000),
      ]).then(rs=>({g,curso:rs[0].status==='fulfilled'?rs[0].value:null,ican:rs[1].status==='fulfilled'?rs[1].value:null}));
    })).then(rows=>{
      if(!live)return;
      const out=[];
      rows.forEach(({g,curso,ican})=>{
        const cursoRows=curso?.lecciones||[],icanRows=ican?.lecciones||[];
        const programaIna=tvUpper(g?.programa)==='INA'||icanRows.length>0;
        cursoRows.forEach(l=>out.push({...l,cod_grupo:tvGroupCode(g),nivel:tvNivelId(g),meta:g,progress_check:programaIna&&TV_PROGRESS_CHECK_LESSONS_F96.has(Number(l.leccion||0))}));
        icanRows.forEach(l=>out.push({...l,cod_grupo:tvGroupCode(g),nivel:tvNivelId(g),meta:{...g,programa:'INA'},progress_check:false,riel:'ican',tipo:'ICAN'}));
      });
      const filtered=onlyIcan?out.filter(tvIsIcanEventF96):out;
      filtered.sort((a,b)=>String(a.fecha||'').localeCompare(String(b.fecha||''))||Number(a.leccion)-Number(b.leccion)||String(a.riel||'').localeCompare(String(b.riel||'')));
      setEvents(filtered);
    }).finally(()=>live&&setLoadingAgenda(false));
    return()=>{live=false;};
  },[groupKey,onlyIcan,agendaReload]);
  React.useEffect(()=>{setMonthOffset(0);},[codGrupo,onlyIcan]);
  const startBase=React.useMemo(()=>{
    const selectedEvents=events.filter(e=>String(e.cod_grupo||'')===String(codGrupo||''));
    const source=selectedEvents.length?selectedEvents:events;
    const first=source.find(e=>/^\d{4}-\d{2}-\d{2}$/.test(String(e.fecha||'').slice(0,10)));
    const metaIso=tvGroupStartDateF98(meta);
    const iso=first?String(first.fecha).slice(0,10):metaIso;
    const d=iso?new Date(`${iso}T12:00:00`):new Date();
    return new Date(d.getFullYear(),d.getMonth(),1);
  },[events,codGrupo,meta]);
  const periodMonthCount=React.useMemo(()=>{
    const selectedEvents=events.filter(e=>String(e.cod_grupo||'')===String(codGrupo||''));
    const source=selectedEvents.length?selectedEvents:events;
    const dates=source.map(e=>String(planMode&&String(e.cod_grupo||'')===String(codGrupo||'')?
      (planDates[tvPlanKeyF52(e)]||e.fecha):e.fecha).slice(0,10)).filter(x=>/^\d{4}-\d{2}-\d{2}$/.test(x));
    if(!dates.length)return 4;
    dates.sort();
    const first=new Date(`${dates[0]}T12:00:00`),last=new Date(`${dates[dates.length-1]}T12:00:00`);
    if(Number.isNaN(first.getTime())||Number.isNaN(last.getTime()))return 4;
    return Math.max(4,(last.getFullYear()-first.getFullYear())*12+(last.getMonth()-first.getMonth())+1);
  },[events,codGrupo,planMode,planDates]);
  React.useEffect(()=>{if(monthCount>2&&monthCount!==periodMonthCount)setMonthCount(periodMonthCount);},[periodMonthCount]);
  const base=React.useMemo(()=>new Date(startBase.getFullYear(),startBase.getMonth()+monthOffset,1),[startBase,monthOffset]);
  const months=Array.from({length:monthCount},(_,i)=>new Date(base.getFullYear(),base.getMonth()+i,1));
  const goToday=()=>{const now=new Date();setMonthOffset((now.getFullYear()-startBase.getFullYear())*12+(now.getMonth()-startBase.getMonth()));};
  const grupoPlan=(grupos||[]).find(g=>tvGroupCode(g)===codGrupo)||meta;
  const nivelPlan=tvNivelId(grupoPlan);
  const baseCalendario=React.useMemo(()=>events.filter(e=>String(e.cod_grupo||'')===String(codGrupo||'')),[events,codGrupo]);
  const draftCalendario=React.useMemo(()=>events.map(e=>{
    const k=tvPlanKeyF52(e);
    return planMode&&String(e.cod_grupo||'')===String(codGrupo||'')&&Object.prototype.hasOwnProperty.call(planDates,k)
      ? {...e,fecha:planDates[k]}:e;
  }),[events,planMode,codGrupo,planDates]);
  const draftGrupo=React.useMemo(()=>planBase.map(e=>({...e,fecha:planDates[tvPlanKeyF52(e)]||e.fecha})),[planBase,planDates]);
  const planValidation=React.useMemo(()=>tvPlanValidateF52(planBase,draftGrupo,feriadosPlan,planKind==='AJUSTE'),[planBase,draftGrupo,planKind]);
  const suspensionPreview=React.useMemo(()=>suspenderTarget?
    tvPlanSuspenderF52(draftGrupo,planBase,suspenderTarget,feriadosPlan,planKind==='AJUSTE'):null,
    [suspenderTarget,draftGrupo,planBase,planKind]);
  const planChanged=planBase.length?draftGrupo.filter(e=>{
    const orig=planBase.find(b=>tvPlanKeyF52(b)===tvPlanKeyF52(e));return orig&&orig.fecha!==e.fecha;
  }):[];
  const comenzarPlan=(operation='choose')=>{
    const initial=planKind==='INICIAL'&&(planState==='SIN_PROPUESTA'||planState==='RECHAZADO');
    if(loadingAgenda||planWorking||(!initial&&!adjustReady)){setPlanError('La edición del calendario no está habilitada para este grupo.');return;}
    const unique=new Map();
    for(const e of baseCalendario){if(!unique.has(tvPlanKeyF52(e)))unique.set(tvPlanKeyF52(e),e);}
    const rows=[...unique.values()].sort((a,b)=>tvPlanRailF52(a).localeCompare(tvPlanRailF52(b))||Number(a.leccion)-Number(b.leccion));
    if(rows.filter(x=>tvPlanRailF52(x)==='curso').length!==32 ||
      (tvUpper(grupoPlan?.programa)==='INA'&&rows.filter(x=>tvPlanRailF52(x)==='ican').length!==16)){
      setPlanError('No están disponibles las 32 lecciones y las 16 sesiones I CAN del nivel. No es seguro planificar.');return;
    }
    setPlanBase(rows);setPlanDates({});setPlanMotivo(planKind==='AJUSTE'?'':'Planificación inicial coordinada con estudiantes.');
    setPlanError('');setPlanFeedback('');setSuspenderTarget(null);setPlanMode(true);setPlanOperation(operation);
    setPlanActionDate('');setPlanActionRail(grupoPlan?.permisos_riel?.curso===false?'ican':'curso');
    setPlanAction(operation==='add'?{kind:'add'}:null);
  };
  const modificarPlan=(cambios)=>{
    const next={...planDates,...cambios};
    const test=tvPlanValidateF52(planBase,planBase.map(e=>({...e,fecha:next[tvPlanKeyF52(e)]||e.fecha})),feriadosPlan,planKind==='AJUSTE');
    if(!test.ok){setPlanError(test.error);return false;}
    setPlanError('');setPlanFeedback('');setPlanDates(next);return true;
  };
  const dragPlanStart=(ev,e)=>{
    if(!planMode||String(e.cod_grupo||'')!==String(codGrupo)||!tvPlanSafeF52(e)){ev.preventDefault();return;}
    planDrag.current=e;ev.dataTransfer.effectAllowed='move';ev.dataTransfer.setData('text/plain','plan-academico');
  };
  const dropPlanDia=(fecha)=>{
    const e=planDrag.current;planDrag.current=null;
    if(!e||!tvPlanFuturaF52(fecha)||fecha===e.fecha)return;
    modificarPlan({[tvPlanKeyF52(e)]:fecha});
  };
  const insertarPlanDia=(fecha,riel)=>{
    if(!planMode||!tvPlanFuturaF52(fecha)){setPlanError('Elegí una fecha futura.');return false;}
    if(grupoPlan?.permisos_riel?.[riel]===false){setPlanError('No tenés permiso para ese tipo de actividad.');return false;}
    // Cada botón del día especifica su propio riel; no existe selección global.
    const propuesta=tvPlanAdvanceF52(draftGrupo,planBase,riel,fecha);
    if(!propuesta.ok){setPlanError(propuesta.error);setPlanFeedback('');return false;}
    if(modificarPlan(propuesta.cambios)){
      const etiqueta=riel==='ican'?'I CAN':'Lección';
      setPlanFeedback(etiqueta+' '+String(propuesta.numero).padStart(2,'0')+' → '+fecha+
        '. Se adelantaron '+propuesta.afectadas+' fechas de '+(riel==='ican'?'I CAN':'lecciones')+
        '; la otra secuencia permanece intacta.');
      return true;
    }
    return false;
  };
  const seleccionarAjuste=(e)=>{
    if(!planMode||String(e.cod_grupo||'')!==String(codGrupo||''))return;
    const original=planBase.find(x=>tvPlanKeyF52(x)===tvPlanKeyF52(e));
    if(!tvPlanSafeF52(original)||!tvPlanFuturaF52(e.fecha)||e.meta?.permisos_riel?.[tvPlanRailF52(e)]===false){
      setPlanError('Esta actividad ya fue impartida, no es futura o no pertenece a tu riel.');return;
    }
    if(planOperation==='suspend'){abrirSuspensionPlan(e);return;}
    setPlanError('');setPlanActionDate(e.fecha);
    setPlanAction({kind:planOperation==='move'?'move':'choose',event:e});
  };
  const confirmarFechaAjuste=()=>{
    if(!planAction||!planMode)return;
    if(planAction.kind==='add'){
      if(insertarPlanDia(planActionDate,planActionRail))setPlanAction(null);
      return;
    }
    const e=planAction.event;
    if(!e||!tvPlanFuturaF52(planActionDate)||planActionDate===e.fecha){setPlanError('Seleccioná una fecha futura diferente.');return;}
    if(modificarPlan({[tvPlanKeyF52(e)]:planActionDate})){
      setPlanFeedback('Actividad '+e.leccion+' reprogramada para '+planActionDate+'. Revisá la secuencia antes de enviar.');
      setPlanAction(null);
    }
  };
  const abrirSuspensionPlan=(e)=>{
    if(!planMode||String(e.cod_grupo||'')!==String(codGrupo||''))return;
    const orig=planBase.find(x=>tvPlanKeyF52(x)===tvPlanKeyF52(e));
    if(!tvPlanSafeF52(orig)||!tvPlanFuturaF52(e.fecha)||e.meta?.permisos_riel?.[tvPlanRailF52(e)]===false){
      setPlanError('Esta sesión ya fue impartida o no puede modificarse por planificación inicial.');
      return;
    }
    setPlanError('');setSuspenderTarget(e);
  };
  const confirmarSuspensionPlan=()=>{
    if(!planMode||!suspenderTarget)return;
    const resultado=tvPlanSuspenderF52(draftGrupo,planBase,suspenderTarget,feriadosPlan,planKind==='AJUSTE');
    if(!resultado.ok){setPlanError(resultado.error);return;}
    if(!modificarPlan(resultado.cambios))return;
    const nombre=resultado.riel==='ican'?'I CAN':'Lección';
    const note='Suspensión planificada: '+nombre+' '+resultado.leccion+
      ' del '+resultado.fechaLiberada+'; reposición y secuencia hasta '+resultado.nuevoFinal+'.';
    setPlanMotivo(prev=>(prev+' '+note).trim().slice(0,500));
    setPlanFeedback(nombre+' '+resultado.leccion+': fecha '+resultado.fechaLiberada+
      ' liberada. Se recalcularon '+resultado.afectadas+' sesiones; última fecha propuesta: '+
      resultado.nuevoFinal+'. Revisar continuidad del nivel siguiente y registro INA.');
    setSuspenderTarget(null);
  };
  const enviarPlan=async()=>{
    if(planWorking||!planValidation.ok||!planChanged.length||planMotivo.trim().length<8)return;
    setPlanWorking(true);setPlanError('');
    try{
      const base=planBase.map(e=>({riel:tvPlanRailF52(e),leccion:Number(e.leccion),fecha:e.fecha}));
      const plan=draftGrupo.map(e=>({riel:tvPlanRailF52(e),leccion:Number(e.leccion),fecha:e.fecha}));
      const r=await postTeacher('enviarPlanCronogramaInicial',{
        cod_grupo:codGrupo,nivel:nivelPlan,base,plan,motivo:planMotivo.trim(),modo:planKind
      },45000);
      if(!r?.ok){setPlanError(teacherSessionSafeUserError(r?.error||r?.mensaje,
        'No se pudo enviar el plan. Revisá el calendario y volvé a intentar.','plan_enviar'));return;}
      setPlanState('PENDIENTE');setAdjustReady(false);setPlanConfirm(false);setPlanMode(false);setSuspenderTarget(null);setPlanAction(null);setPlanFeedback('');setPlanBase([]);setPlanDates({});
      setPlanError('Cronograma enviado a Administración. Quedó bloqueado hasta su revisión.');
    }catch(_){setPlanError('La conexión falló al enviar el informe. Actualizá antes de volver a enviarlo para evitar duplicados.');}
    finally{setPlanWorking(false);}
  };
  const title=onlyIcan?<>Club <em>I CAN</em></>:<>Cronograma <em>Inglés Conversacional</em></>;
  const kicker=onlyIcan?'Programa INA · sesiones complementarias':'Calendario académico · vista docente';
  const sub=onlyIcan?'Sesiones I CAN reales de tus grupos asignados. Podés abrir cada fecha y operar la clase desde el mismo panel.':'Curso, Progress Check, exámenes y Club I CAN reunidos en una sola agenda.';
  return <div style={{width:'100%',minWidth:0}}><PageHeader kicker={kicker} title={title} sub={sub}/>
    <MisGruposSwitcher grupos={grupos||[]} activo={codGrupo} onSelect={cambiarGrupo} activeSession={activeSession}/>
    {!onlyIcan&&<div style={{background:planMode?'#E8F3FF':'#F8FAFC',border:'1px solid #D7E2EC',padding:'10px 13px',borderRadius:10,margin:'5px 0 11px'}}>
      <div style={{display:'flex',gap:9,alignItems:'center',flexWrap:'wrap'}}>
        <span style={{fontWeight:900,fontSize:12,color:'#153B63'}}>
          {planMode?(planKind==='AJUSTE'?'Ajuste del cronograma vigente · vista previa':'Planificación inicial · edición de fechas'):
            planState==='APROBADO'?(adjustReady?'Cronograma aprobado · permite solicitar ajustes':'Cronograma aprobado · planificación cerrada'):
            planState==='PENDIENTE'?'Cronograma enviado · pendiente de Administración':
            planState==='CARGANDO'?'Verificando estado de planificación…':
            planState==='RECHAZADO'?'Plan devuelto para corrección':
            'Planificación inicial del grupo'}
        </span>
        {!planMode&&planKind==='INICIAL'&&(planState==='SIN_PROPUESTA'||planState==='RECHAZADO')&&
          <button type="button" onClick={()=>comenzarPlan()} style={{background:'#073B7A',color:'white',border:0,borderRadius:8,padding:'8px 12px',fontWeight:900,cursor:'pointer'}}>
            Organizar cronograma
          </button>}
        {!planMode&&adjustReady&&<div data-f111-calendar-adjustment="20261208" style={{display:'flex',gap:6,flexWrap:'wrap'}}>
          <button type="button" className="btn btn-primary" disabled={loadingAgenda||planWorking} onClick={()=>comenzarPlan('add')}>+ Agregar clase</button>
          <button type="button" className="btn btn-ghost" disabled={loadingAgenda||planWorking} onClick={()=>comenzarPlan('move')}>Reprogramar lección</button>
          <button type="button" className="btn btn-ghost" disabled={loadingAgenda||planWorking} onClick={()=>comenzarPlan('suspend')}>Suspender y recalcular</button>
        </div>}
        {planMode&&<div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
          {planKind==='AJUSTE'&&<><button type="button" className="btn btn-primary" onClick={()=>{setPlanActionDate('');setPlanError('');setPlanAction({kind:'add'});}}>+ Agregar clase</button>
          <button type="button" className={planOperation==='move'?'btn btn-primary':'btn btn-ghost'} onClick={()=>{setPlanOperation('move');setPlanFeedback('Seleccioná la lección futura que querés reprogramar.');}}>Reprogramar lección</button>
          <button type="button" className={planOperation==='suspend'?'btn btn-primary':'btn btn-ghost'} onClick={()=>{setPlanOperation('suspend');setPlanFeedback('Seleccioná la fecha futura que querés suspender.');}}>Suspender y recalcular</button></>}
          <button type="button" className="btn btn-ghost" onClick={()=>{setPlanDates({});setSuspenderTarget(null);setPlanAction(null);setPlanError('');setPlanFeedback('');}}>Restablecer</button>
          <button type="button" className="btn btn-ghost" onClick={()=>{setPlanMode(false);setSuspenderTarget(null);setPlanAction(null);setPlanFeedback('');setPlanError('');}}>Salir sin enviar</button>
          <button type="button" className="btn btn-primary" disabled={planWorking||!planValidation.ok||!planChanged.length}
            onClick={()=>setPlanConfirm(true)}>Enviar informe ({planChanged.length})</button>
        </div>}
      </div>

      <div style={{fontSize:11,color:'#5C6F83',marginTop:7,lineHeight:1.45}}>
        {planMode?(planKind==='AJUSTE'?'Agregá una fecha libre para adelantar la secuencia, o seleccioná una actividad futura para reprogramarla o suspenderla. Revisá el resultado y enviá un único ajuste a Administración. Las clases ya registradas no se modifican.':'Tocá una lección o I CAN existente para suspender su fecha y recalcular. En los días libres usá + Lección o + I CAN. Solo una actividad por día; los cambios se envían juntos a Administración.'):
        'El profesor prepara un solo plan por grupo. Administración verifica y aprueba; los cambios posteriores se tramitan como suspensión o reprogramación.'}
      </div>
      {planFeedback&&planMode&&<div role="status" style={{fontSize:11,fontWeight:800,color:'#255D43',marginTop:7}}>{planFeedback}</div>}
      {planError&&<div role="alert" style={{fontSize:11,fontWeight:800,color:planState==='PENDIENTE'?'#215A34':'#A33D23',marginTop:7}}>{planError}</div>}
      {planMode&&!planValidation.ok&&planChanged.length>0&&
        <div role="alert" style={{fontSize:11,color:'#A33D23'}}>{planValidation.error}</div>}
    </div>}
    <div style={{display:'flex',justifyContent:'space-between',gap:12,alignItems:'center',marginBottom:12,flexWrap:'wrap'}}><TeacherAgendaLegendF96/><div style={{display:'flex',gap:7,alignItems:'center',flexWrap:'wrap'}}>
      <button className="btn btn-ghost" type="button" onClick={()=>setMonthOffset(v=>v-1)} aria-label="Mes anterior">←</button>
      <button className={monthOffset===0?'btn btn-primary':'btn btn-ghost'} type="button" onClick={()=>setMonthOffset(0)}>Inicio del grupo</button>
      <button className="btn btn-ghost" type="button" onClick={goToday}>Mes actual</button>
      <button className="btn btn-ghost" type="button" onClick={()=>setMonthOffset(v=>v+1)} aria-label="Mes siguiente">→</button>
      {[[1,'1 mes'],[2,'2 meses'],[periodMonthCount,'Cuatrimestre']].map(([n,l])=><button key={`${n}-${l}`} className={monthCount===n?'btn btn-primary':'btn btn-ghost'} onClick={()=>setMonthCount(n)}>{l}</button>)}
      <button className="btn btn-ghost" onClick={recargarPanel}>Actualizar</button>
    </div></div>
    {(loading||loadingAgenda)?<LoadingState title={onlyIcan?'Cargando Club I CAN…':'Cargando cronograma…'} subtitle="Consultando el calendario real de tus grupos"/>:error?<ErrorState message={error} onRetry={recargarPanel}/>:!events.length?<ErrorState message={onlyIcan?'No hay sesiones de Club I CAN asignadas a tus grupos actuales.':'No hay actividades visibles en el cronograma docente.'} onRetry={recargarPanel}/>:<div style={{display:'grid',gridTemplateColumns:monthCount===1?'1fr':'repeat(2,minmax(0,1fr))',gap:12}}>{months.map((m,i)=><TeacherAgendaMonthF82 key={i} month={m} events={draftCalendario} planMode={planMode} onDragStart={dragPlanStart} onDragEnd={()=>{planDrag.current=null;}} onDropDay={dropPlanDia} onEmptyDay={insertarPlanDia} onSelect={e=>{if(planMode){if(planKind==='AJUSTE')seleccionarAjuste(e);else abrirSuspensionPlan(e);return;}if(e.cod_grupo!==codGrupo)cambiarGrupo(e.cod_grupo);setSelected(e);}} onQuickSuspend={e=>{setQuickFeedback('');setQuickSuspend(e);}}/>)}</div>}
    {planAction&&planMode&&<div role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget&&!planWorking)setPlanAction(null);}} style={{position:'fixed',inset:0,zIndex:2500,background:'rgba(8,25,50,.63)',display:'grid',placeItems:'center',padding:12}}>
      <div role="dialog" aria-modal="true" aria-labelledby="f111-calendar-action-title" style={{width:'100%',maxWidth:500,background:'white',borderRadius:14,padding:20,boxShadow:'0 12px 42px rgba(0,0,0,.23)'}}>
        <h3 id="f111-calendar-action-title" style={{margin:'0 0 10px',fontSize:19,color:'#153B63'}}>{planAction.kind==='add'?'Agregar clase':planAction.kind==='move'?'Reprogramar lección':'Modificar actividad'}</h3>
        <p style={{fontSize:13,lineHeight:1.5}}><b>{codGrupo} · {nivelPlan}</b>{planAction.event?' · '+(tvPlanRailF52(planAction.event)==='ican'?'I CAN ':'Lección ')+planAction.event.leccion+' · '+planAction.event.fecha:''}</p>
        {planAction.kind==='choose'?<div style={{display:'flex',flexWrap:'wrap',gap:8}}>
          <button className="btn btn-primary" onClick={()=>setPlanAction(old=>({...old,kind:'move'}))}>Reprogramar lección</button>
          <button className="btn btn-ghost" onClick={()=>{const event=planAction.event;setPlanAction(null);abrirSuspensionPlan(event);}}>Suspender y recalcular</button>
        </div>:<>
          <p style={{fontSize:12,color:'#4A5C70',lineHeight:1.5}}>{planAction.kind==='add'?'El nuevo día ocupa la siguiente actividad del mismo riel. Se adelantan las demás fechas sin aumentar las 32 lecciones ni las 16 sesiones I CAN.':'Cambia una sola fecha, sin romper el orden de las lecciones ni crear choques.'}</p>
          {planAction.kind==='add'&&<label style={{display:'grid',gap:5,marginBottom:12,fontSize:12,fontWeight:800}}>Tipo de actividad<select value={planActionRail} onChange={e=>setPlanActionRail(e.target.value)} style={{padding:9,border:'1px solid #B9C8D8',borderRadius:8}}><option value="curso" disabled={grupoPlan?.permisos_riel?.curso===false}>Clase ordinaria</option>{draftGrupo.some(tvIsIcanEventF96)&&<option value="ican" disabled={grupoPlan?.permisos_riel?.ican===false}>I CAN</option>}</select></label>}
          <label style={{display:'grid',gap:5,marginBottom:12,fontSize:12,fontWeight:800}}>Nueva fecha<input type="date" value={planActionDate} onChange={e=>{setPlanActionDate(e.target.value);setPlanError('');}} style={{padding:9,border:'1px solid #B9C8D8',borderRadius:8}}/></label>
          <p style={{fontSize:11,color:'#805000'}}>Esto modifica la vista previa; no cambia el calendario real hasta su aprobación administrativa.</p>
          <button type="button" className="btn btn-primary" disabled={!tvPlanFuturaF52(planActionDate)||planWorking} onClick={confirmarFechaAjuste}>{planAction.kind==='add'?'Agregar y adelantar':'Aplicar a la vista previa'}</button>
        </>}
        {planError&&<p role="alert" style={{fontSize:12,color:'#A33D23'}}>{planError}</p>}
        <div style={{display:'flex',justifyContent:'flex-end',marginTop:10}}><button type="button" className="btn btn-ghost" onClick={()=>{setPlanAction(null);setPlanError('');}}>Cancelar</button></div>
      </div>
    </div>}
    {suspenderTarget&&planMode&&<div role="presentation"
      onMouseDown={e=>{if(e.target===e.currentTarget)setSuspenderTarget(null);}}
      style={{position:'fixed',inset:0,zIndex:2500,background:'rgba(8,25,50,.63)',display:'grid',placeItems:'center',padding:12}}>
      <div role="dialog" aria-modal="true" aria-label="Suspender fecha del cronograma"
        style={{width:'100%',maxWidth:510,background:'white',borderRadius:14,padding:19,
          boxShadow:'0 12px 42px rgba(0,0,0,.23)'}}>
        <h3 style={{margin:'0 0 10px',fontSize:19,color:'#153B63'}}>Suspender esta fecha</h3>
        <p style={{fontSize:13,lineHeight:1.5,marginBottom:10}}>
          <b>{tvPlanRailF52(suspenderTarget)==='ican'?'I CAN':'Lección'} {suspenderTarget.leccion}</b>
          {' · '+suspenderTarget.fecha}
        </p>
        <p style={{fontSize:12,lineHeight:1.55,color:'#4A5C70'}}>
          Se libera este día del cronograma provisional, se recorren las sesiones siguientes
          y se busca una nueva fecha para la última, sin eliminar ninguna lección ni I CAN.
        </p>
        {suspensionPreview?.ok?<div style={{background:'#EFF7F1',border:'1px solid #B7D7C3',
          padding:11,borderRadius:8,fontSize:12,color:'#275D3A'}}>
          <b>Fecha libre:</b> {suspensionPreview.fechaLiberada}
          {' · '+suspensionPreview.afectadas+' fechas recalculadas'}
          <div><b>Última sesión propuesta:</b> {suspensionPreview.nuevoFinal}</div>
        </div>:<div role="alert" style={{background:'#FFF1EB',padding:10,borderRadius:8,
          fontSize:12,color:'#A33D23'}}>{suspensionPreview?.error||'No se pudo calcular la reposición.'}</div>}
        <p style={{fontSize:11,color:'#8A540F',lineHeight:1.5,margin:'10px 0'}}>
          Esto no suspende oficialmente la clase ni modifica SIFA. Administración debe
          aprobar la propuesta y verificar cualquier efecto en la fecha final o el próximo nivel.
        </p>
        {planError&&<div role="alert" style={{fontSize:11,color:'#A33D23'}}>{planError}</div>}
        <div style={{display:'flex',gap:8,justifyContent:'flex-end',flexWrap:'wrap'}}>
          <button type="button" className="btn btn-ghost" onClick={()=>{setSuspenderTarget(null);setPlanError('');}}>Cancelar</button>
          <button type="button" className="btn btn-primary" disabled={!suspensionPreview?.ok}
            onClick={confirmarSuspensionPlan}>Suspender fecha y recalcular</button>
        </div>
      </div>
    </div>}
    {planConfirm&&planMode&&<div role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget&&!planWorking)setPlanConfirm(false);}}
      style={{position:'fixed',inset:0,zIndex:2400,background:'rgba(10,24,43,.60)',display:'grid',placeItems:'center',padding:12}}>
      <div role="dialog" aria-modal="true" aria-label="Informe del cronograma" style={{width:'100%',maxWidth:580,maxHeight:'90vh',overflow:'auto',background:'white',padding:20,borderRadius:14}}>
        <h3 style={{fontSize:19,margin:'0 0 10px'}}>{planKind==='AJUSTE'?'Enviar ajuste a Administración':'Enviar cronograma a Administración'}</h3>
        <p style={{fontSize:12,color:'#465365'}}>Grupo <b>{codGrupo}</b> · {nivelPlan} · {planChanged.length} fechas modificadas. Se preservan las 32 lecciones y 16 sesiones I CAN del programa INA, cuando corresponde.</p>
        {planKind==='AJUSTE'&&<div style={{display:'grid',gap:5,padding:10,background:'#EFF7F1',borderRadius:8,fontSize:12,marginBottom:8}}>
          <b>Última clase ordinaria: {planBase.find(e=>tvPlanRailF52(e)==='curso'&&Number(e.leccion)===32)?.fecha} → {draftGrupo.find(e=>tvPlanRailF52(e)==='curso'&&Number(e.leccion)===32)?.fecha}</b>
          {draftGrupo.some(tvIsIcanEventF96)&&<span>Último I CAN: {planBase.find(e=>tvPlanRailF52(e)==='ican'&&Number(e.leccion)===16)?.fecha} → {draftGrupo.find(e=>tvPlanRailF52(e)==='ican'&&Number(e.leccion)===16)?.fecha}</span>}
        </div>}
        {!planValidation.ok?<div role="alert" style={{color:'#A33D23'}}>{planValidation.error}</div>:null}
        <div style={{maxHeight:200,overflow:'auto',border:'1px solid #DAE3ED',borderRadius:7}}>
          {planChanged.map(e=>{const orig=planBase.find(b=>tvPlanKeyF52(b)===tvPlanKeyF52(e));return <div key={tvPlanKeyF52(e)} style={{padding:'7px 10px',borderBottom:'1px solid #E5EAF1',fontSize:11}}>
            <b>{tvPlanRailF52(e)==='ican'?'I CAN':'Lección'} {e.leccion}</b> · {orig?.fecha} → <b>{e.fecha}</b>
          </div>;})}
        </div>
        <label htmlFor="plan-motivo" style={{display:'block',fontSize:12,fontWeight:900,margin:'12px 0 4px'}}>Observación para Administración</label>
        <textarea id="plan-motivo" rows={3} maxLength={500} value={planMotivo} onChange={e=>setPlanMotivo(e.target.value)} style={{width:'100%',boxSizing:'border-box',padding:9,borderRadius:8,border:'1px solid #B9C8D8'}}/>
        <div style={{fontSize:11,color:'#805000',marginTop:8}}>El envío no cambia el calendario vigente. Administración debe revisar las fechas y, para grupos INA, confirmar el trámite correspondiente en SIFA.</div>
        {planError&&<div role="alert" style={{color:'#A33D23',marginTop:5,fontSize:11}}>{planError}</div>}
        <div style={{display:'flex',justifyContent:'flex-end',gap:8,marginTop:12}}>
          <button type="button" className="btn btn-ghost" disabled={planWorking} onClick={()=>setPlanConfirm(false)}>Seguir editando</button>
          <button type="button" className="btn btn-primary" disabled={planWorking||!planValidation.ok||!planChanged.length||planMotivo.trim().length<8} onClick={enviarPlan}>
            {planWorking?'Enviando…':'Enviar informe único'}
          </button>
        </div>
      </div>
    </div>}
    {quickFeedback&&<div role="status" style={{padding:'10px 14px',margin:'12px 0',border:'1px solid #C8DAD2',borderRadius:9,background:'#EFF9F3',color:'#166534',fontSize:12,fontWeight:800}}>{quickFeedback}</div>}
    {quickSuspend&&typeof ModalSolicitarSuspension==='function'&&<ModalSolicitarSuspension
      lec={{cod_grupo:quickSuspend.cod_grupo,nivel:quickSuspend.nivel,leccion:quickSuspend.leccion,
        fecha:quickSuspend.fecha,turno:quickSuspend.turno,tipo:quickSuspend.tipo,estado:quickSuspend.estado,
        hora_inicio:quickSuspend.hora_inicio,hora_fin:quickSuspend.hora_fin,
        horario_label:tvGrupoLabel(quickSuspend.meta||meta).full,riel:tvLessonRielF97(quickSuspend)}}
      solicitante={quickSuspend.meta?.docente||meta?.docente||''}
      onCerrar={()=>setQuickSuspend(null)}
      onEnviada={message=>{setQuickSuspend(null);setQuickFeedback(String(message||'Solicitud enviada a Administración.'));setAgendaReload(x=>x+1);recargarPanel();}}/>}
    {selected&&<LessonDrawerF82 lesson={selected} meta={selected.meta||meta} roster={selected.cod_grupo===codGrupo?roster:[]} asistenciaDetalle={selected.cod_grupo===codGrupo?asistenciaDetalle:{}} comentariosDetalle={selected.cod_grupo===codGrupo?comentariosDetalle:{}} onClose={()=>setSelected(null)} onChanged={recargarPanel} onNavigate={onNavigate} activeSession={activeSession} activeSessionReady={activeSessionReady} activeSessionError={activeSessionError}/>}</div>;
}
function ClubICANDocenteView(props) {
  return <CronogramaDocenteSeguroF82 {...props} onlyIcan={true}/>;
}

// ─────────────────────────────────────────────────────────────────────────
function CalificarView({ toast }) {
  const { codGrupo, programa, roster, grupoInfo, meta, loading, error } = useTeacherSession();
  const diasCode = (codGrupo || '').split('-')[1] || 'LM';
  const leccionSugerida = calcularLeccionSugerida(tvGroupStartDateF98(grupoInfo), diasCode);
  const [tipoEval, setTipoEval]   = React.useState('ORAL_2');
  const [leccion,  setLeccion]    = React.useState(leccionSugerida || '');
  const [cargando, setCargando]   = React.useState(false);
  const [resultado, setResultado] = React.useState(null); // { ok, guardados, errores }
  const [errGlobal, setErrGlobal] = React.useState('');

  const evalDef = EVAL_TYPES_SIN_INA.find(e => e.key === tipoEval) || EVAL_TYPES_SIN_INA[0];

  // El docente ingresa la lección manualmente en cada vista.

  const [notas, setNotas] = React.useState({});
  const [comentarios, setComentarios] = React.useState({});
  React.useEffect(() => {
    const o = {};
    roster.forEach(r => { o[r.code] = ''; });
    setComentarios(o);
  }, [roster]);
  // Re-init notas cuando cambia el roster
  React.useEffect(() => {
    const o = {};
    roster.forEach(r => { o[r.code] = ''; });
    setNotas(o);
  }, [roster]);

  if (error)   return <ErrorState message={error} onRetry={() => location.reload()} />;
  if (loading) return <LoadingState title="Cargando grupo…" subtitle="Consultando lista de estudiantes" />;

  const setNota = (code, v) => {
    if (v !== '' && (parseFloat(v) < 0 || parseFloat(v) > evalDef.max)) return;
    setNotas(prev => ({ ...prev, [code]: v }));
  };

  const guardar = async () => {
    setCargando(true);
    setErrGlobal('');
    setResultado(null);

    const lec = parseInt(leccion);
    if (!lec || lec < 1 || lec > 32) {
      setErrGlobal('Ingresá un número de lección válido (1–32) antes de guardar.');
      setCargando(false);
      return;
    }

    const estudiantesConNota = roster.filter(r => notas[r.code] !== '' && parseFloat(notas[r.code]) > 0);

    if (estudiantesConNota.length === 0) {
      setErrGlobal('Ingresá al menos una nota antes de guardar.');
      setCargando(false);
      return;
    }

    try {
      const token = window.getSessionToken ? window.getSessionToken() : '';
      const resultados = await Promise.allSettled(
        estudiantesConNota.map(r =>
          fetch(`${SCRIPT_URL_TV}?fn=registrarNotaEstatus`, {
            method: 'POST',
            body: JSON.stringify({
              token,
              cod_estudiante: r.code,
              grupo:          codGrupo,
              nivel:          (codGrupo.split('-')[0] || 'B1').toUpperCase(),
              programa:       programa,
              tipo_eval:      tipoEval,
              leccion_num:    lec,
              nota:           parseFloat(notas[r.code]),
              comentario:     comentarios[r.code] || '',
              registrado_por: 'DOCENTE',
            }),
          }).then(res => res.json())
        )
      );

      const ok  = resultados.filter(r => r.status==='fulfilled' && r.value?.ok).length;
      const err = resultados.length - ok;
      setResultado({ ok, errores: err, total: resultados.length });
      if (toast) toast(`${ok} calificación${ok!==1?'es':''} guardada${ok!==1?'s':''}`);
    } catch(e) {
      setErrGlobal(teacherSessionSafeUserError(e?.message || String(e), 'No se pudieron guardar las calificaciones. Intentá de nuevo.', 'guardar_calificaciones'));
    } finally {
      setCargando(false);
    }
  };

  return (
    <div>
      <PageHeader
        kicker="Evaluación"
        title={<>Calificar · <em>{evalDef.label}</em></>}
        sub={`${tvGrupoLabel(meta || { code:codGrupo }).full} · Programa ${programa} · ${evalDef.max} pts máximo`}
        right={
          <button className="btn btn-primary" onClick={guardar} disabled={cargando}
            style={{ opacity: cargando?0.6:1 }}>
            {cargando ? 'Guardando…' : 'Guardar calificaciones'}
          </button>
        }
      />

      {/* Selector de tipo de evaluación y lección */}
      <div className="card" style={{ marginBottom:16, display:'flex', gap:16, flexWrap:'wrap', alignItems:'center' }}>
        <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
          <label style={{ fontSize:11, fontWeight:700, color:'var(--ink-3)', letterSpacing:'0.1em', textTransform:'uppercase' }}>Tipo de evaluación</label>
          <select value={tipoEval} onChange={e => setTipoEval(e.target.value)}
            style={{ padding:'8px 12px', border:'1.5px solid var(--line)', borderRadius:'var(--r-md)', fontFamily:'inherit', fontSize:13, fontWeight:600, outline:'none', cursor:'pointer' }}>
            {EVAL_TYPES_SIN_INA.map(ev => (
              <option key={ev.key} value={ev.key}>{ev.label} ({ev.max} pts)</option>
            ))}
          </select>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
          <label style={{ fontSize:11, fontWeight:700, color:'var(--ink-3)', letterSpacing:'0.1em', textTransform:'uppercase' }}>N° Lección (1–32)</label>
          <input type="number" value={leccion} onChange={e => setLeccion(e.target.value)} min={1} max={32}
            placeholder="—"
            style={{ width:90, padding:'8px 12px', border:'1.5px solid var(--line)', borderRadius:'var(--r-md)', fontFamily:'var(--f-mono)', fontSize:13, fontWeight:600, outline:'none' }} />
          <div style={{ fontSize:11, color:'var(--ink-3)', marginTop:4 }}>
            Sugerida según fecha de inicio del grupo
          </div>
        </div>
        <div style={{ marginLeft:'auto', padding:'10px 16px', background:'color-mix(in srgb,var(--an-navy) 6%,white)', borderRadius:'var(--r-md)', fontSize:12, color:'var(--an-navy)', fontWeight:600 }}>
          Programa: {programa} · Grupo: {tvGrupoLabel(meta || { code:codGrupo }).full}
        </div>
      </div>

      {/* Tabla de notas */}
      <div className="card" style={{ padding:0, overflow:'hidden', marginBottom:16 }}>
        <table className="table-soft">
          <thead>
            <tr>
              <th>Estudiante</th>
              <th style={{ textAlign:'center', width:120 }}>Nota / {evalDef.max}</th>
              <th style={{ textAlign:'center' }}>Estado</th>
              <th>Comentario</th>
            </tr>
          </thead>
          <tbody>
            {roster.map(r => {
              const nota = parseFloat(notas[r.code]) || 0;
              const pct  = evalDef.max > 0 ? nota / evalDef.max : 0;
              const aprobado = pct >= 0.7;
              return (
                <tr key={r.code}>
                  <td>
                    <div style={{ fontWeight:600, fontSize:13 }}>{r.name}</div>
                    <div style={{ fontFamily:'var(--f-mono)', fontSize:10, color:'var(--ink-3)' }}>{r.code}</div>
                  </td>
                  <td style={{ textAlign:'center', padding:'8px' }}>
                    <input
                      value={notas[r.code]}
                      onChange={e => setNota(r.code, e.target.value)}
                      placeholder="—"
                      type="number" min={0} max={evalDef.max} step={0.5}
                      style={{
                        width:72, height:40, textAlign:'center',
                        border:'1.5px solid var(--line)', borderRadius:8,
                        fontFamily:'var(--f-mono)', fontSize:15, fontWeight:700,
                        outline:'none',
                      }}
                    />
                  </td>
                  <td style={{ textAlign:'center' }}>
                    {notas[r.code] === '' ? (
                      <span style={{ fontSize:11, color:'var(--ink-3)', fontStyle:'italic' }}>Sin nota</span>
                    ) : (
                      <span style={{ display:'inline-block', padding:'5px 12px', borderRadius:999, background: aprobado?'color-mix(in srgb,var(--ok) 14%,white)':'color-mix(in srgb,var(--danger) 14%,white)', fontFamily:'var(--f-mono)', fontWeight:700, color: aprobado?'var(--ok)':'var(--danger)', fontSize:12 }}>
                        {nota}/{evalDef.max} {aprobado?'✓':'✕'}
                      </span>
                    )}
                  </td>
                  <td style={{ padding:'8px' }}>
                    <input
                      placeholder="Retroalimentación breve…"
                      value={comentarios[r.code] || ''}
                      onChange={e => setComentarios(prev => ({ ...prev, [r.code]: e.target.value }))}
                      style={{ width:'100%', height:38, padding:'0 10px', border:'1px solid var(--line)', borderRadius:8, fontSize:12, outline:'none', fontFamily:'inherit' }}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Errores y resultado */}
      {errGlobal && (
        <div style={{ padding:'10px 14px', background:'color-mix(in srgb,#C00000 8%,white)', border:'1px solid #C00000', borderRadius:'var(--r-md)', color:'#C00000', fontSize:13, marginBottom:12 }}>
          ⚠ {errGlobal}
        </div>
      )}
      {resultado && (
        <div style={{ padding:'14px 18px', background: resultado.errores===0?'color-mix(in srgb,var(--ok) 8%,white)':'color-mix(in srgb,var(--warn) 10%,white)', border:`1px solid ${resultado.errores===0?'var(--ok)':'var(--warn)'}`, borderRadius:'var(--r-md)', fontSize:13, fontWeight:600, color: resultado.errores===0?'#166534':'#92400E' }}>
          {resultado.errores === 0
            ? `✅ ${resultado.ok} calificación${resultado.ok!==1?'es':''} guardada${resultado.ok!==1?'s':''}  correctamente en APOLLO_G3`
            : `⚠ ${resultado.ok} guardadas, ${resultado.errores} con error — revisá la conexión`}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
function AsistenciaView({ toast }) {
  const { codGrupo, programa, roster, grupoInfo, meta, loading, error } = useTeacherSession();
  const diasCode = (codGrupo || '').split('-')[1] || 'LM';
  const leccionSugerida = calcularLeccionSugerida(tvGroupStartDateF98(grupoInfo), diasCode);
  const [leccion, setLeccion]     = React.useState(leccionSugerida || '');
  const [att, setAtt]             = React.useState({});
  const [cargando, setCargando]   = React.useState(false);
  const [resultado, setResultado] = React.useState(null);
  const [errGlobal, setErrGlobal] = React.useState('');

  // Re-init att cuando cambia el roster
  React.useEffect(() => {
    const o = {};
    roster.forEach(r => { o[r.code] = 'present'; });
    setAtt(o);
  }, [roster]);

  if (error)   return <ErrorState message={error} onRetry={() => location.reload()} />;
  if (loading) return <LoadingState title="Cargando grupo…" subtitle="Consultando lista de estudiantes" />;

  const counts = {
    present: Object.values(att).filter(v => v==='present').length,
    late:    Object.values(att).filter(v => v==='late').length,
    absent:  Object.values(att).filter(v => v==='absent').length,
  };

  const cerrarLista = async () => {
    setCargando(true);
    setErrGlobal('');
    setResultado(null);

    const lec = parseInt(leccion);
    if (!lec || lec < 1 || lec > 32) {
      setErrGlobal('Ingresá un número de lección válido (1–32) antes de cerrar la lista.');
      setCargando(false);
      return;
    }

    const hoy = new Date().toLocaleDateString('es-CR', { day:'2-digit', month:'2-digit', year:'numeric' }).replace(/\//g,'/');

    const body = {
      token:          window.getSessionToken ? window.getSessionToken() : '',
      cod_grupo:      codGrupo,
      leccion_num:    lec,
      fecha_leccion:  hoy,
      programa:       programa,
      registrado_por: 'DOCENTE',
      lista: roster.map(r => ({
        cod_estudiante: r.code,
        presente:       att[r.code] !== 'absent',
      })),
    };

    try {
      const res  = await fetch(`${SCRIPT_URL_TV}?fn=registrarAsistencia`, {
        method: 'POST',
        body:   JSON.stringify(body),
      });
      const data = await res.json();

      if (!data.ok) {
        setErrGlobal(teacherSessionSafeUserError(data?.error, 'No se pudo registrar la asistencia. Intentá de nuevo.', 'registrar_asistencia_respuesta'));
        return;
      }

      setResultado({ presentes: counts.present + counts.late, ausentes: counts.absent });
      if (toast) toast(`Asistencia registrada · ${counts.present + counts.late} presentes`);
    } catch(e) {
      setErrGlobal(teacherSessionSafeUserError(e?.message || String(e), 'No se pudo registrar la asistencia. Intentá de nuevo.', 'registrar_asistencia_excepcion'));
    } finally {
      setCargando(false);
    }
  };

  const total = roster.length;

  return (
    <div>
      <PageHeader
        kicker={`Asistencia · ${new Date().toLocaleDateString('es-CR',{weekday:'short',day:'numeric',month:'short'})}`}
        title={<>Pasar <em>lista</em></>}
        sub={`${tvGrupoLabel(meta || { code:codGrupo }).full} · Programa ${programa}`}
        right={
          <div style={{ display:'flex', gap:10, alignItems:'flex-end' }}>
            <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
              <label style={{ fontSize:10, fontWeight:700, color:'var(--ink-3)', letterSpacing:'0.1em', textTransform:'uppercase' }}>N° Lección (1–32)</label>
              <input type="number" value={leccion} onChange={e => setLeccion(e.target.value)} min={1} max={32}
                placeholder="—" disabled={!!resultado}
                style={{ width:90, padding:'8px 12px', border:'1.5px solid var(--line)', borderRadius:'var(--r-md)', fontFamily:'var(--f-mono)', fontSize:13, fontWeight:600, outline:'none' }} />
              <div style={{ fontSize:11, color:'var(--ink-3)', marginTop:4 }}>
                Sugerida según fecha de inicio del grupo
              </div>
            </div>
            <button className="btn btn-primary" onClick={cerrarLista} disabled={cargando || !!resultado}
              style={{ opacity: cargando||resultado?0.6:1 }}>
              {cargando ? 'Guardando…' : resultado ? 'Lista cerrada ✓' : 'Cerrar lista'}
            </button>
          </div>
        }
      />

      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(min(210px, 100%), 1fr))', gap:14, marginBottom:20, width:'100%', minWidth:0 }}>
        <div className="card" style={{ textAlign:'center', background:'color-mix(in srgb, var(--ok) 10%, white)', borderColor:'var(--ok)' }}>
          <div style={{ fontFamily:'var(--f-serif)', fontSize:42, fontWeight:500, color:'var(--ok)' }}>{counts.present}</div>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--ok)' }}>Presentes</div>
        </div>
        <div className="card" style={{ textAlign:'center', background:'color-mix(in srgb, var(--warn) 10%, white)', borderColor:'var(--warn)' }}>
          <div style={{ fontFamily:'var(--f-serif)', fontSize:42, fontWeight:500, color:'var(--warn)' }}>{counts.late}</div>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--warn)' }}>Tardíos</div>
        </div>
        <div className="card" style={{ textAlign:'center', background:'color-mix(in srgb, var(--danger) 10%, white)', borderColor:'var(--danger)' }}>
          <div style={{ fontFamily:'var(--f-serif)', fontSize:42, fontWeight:500, color:'var(--danger)' }}>{counts.absent}</div>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--danger)' }}>Ausentes</div>
        </div>
        <div className="card" style={{ textAlign:'center' }}>
          <div style={{ fontFamily:'var(--f-serif)', fontSize:42, fontWeight:500, color:'var(--an-navy-ink)' }}>
            {total > 0 ? (((counts.present+counts.late)/total)*100).toFixed(0) : 0}%
          </div>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--ink-3)' }}>Asistencia hoy</div>
        </div>
      </div>

      <div className="card" style={{ marginBottom:16 }}>
        <div style={{ display:'grid', gap:8 }}>
          {roster.map(r => (
            <div key={r.code} style={{ display:'grid', gridTemplateColumns:'auto 1fr auto', gap:14, alignItems:'center', padding:'10px 12px', background:'var(--surface-2)', borderRadius:'var(--r-md)', opacity: resultado?0.7:1 }}>
              <div style={{ width:36, height:36, borderRadius:'50%', background:'var(--an-navy)', color:'white', fontSize:12, fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center' }}>
                {r.name.split(' ').slice(0,2).map(w=>w[0]).join('')}
              </div>
              <div>
                <div style={{ fontWeight:600, fontSize:14 }}>{r.name}</div>
                <div style={{ fontSize:11, color:'var(--ink-3)', fontFamily:'var(--f-mono)' }}>{r.code}{r.att!=null && ` · Asistencia general ${r.att}%`}</div>
              </div>
              <div style={{ display:'flex', gap:4 }}>
                {[
                  ['present', 'P', 'var(--ok)'],
                  ['late',    'T', 'var(--warn)'],
                  ['absent',  'A', 'var(--danger)'],
                ].map(([k, lab, color]) => (
                  <button key={k} onClick={() => { if (!resultado) setAtt(prev => ({ ...prev, [r.code]: k })); }}
                    disabled={!!resultado}
                    style={{
                      width:42, height:42, borderRadius:10,
                      border: att[r.code]===k ? `2px solid ${color}` : '1px solid var(--line)',
                      background: att[r.code]===k ? `color-mix(in srgb, ${color} 18%, white)` : 'white',
                      color: att[r.code]===k ? color : 'var(--ink-3)',
                      fontWeight:700, fontSize:14, cursor: resultado?'not-allowed':'pointer',
                    }}>
                    {lab}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Error */}
      {errGlobal && (
        <div style={{ padding:'10px 14px', background:'color-mix(in srgb,#C00000 8%,white)', border:'1px solid #C00000', borderRadius:'var(--r-md)', color:'#C00000', fontSize:13, marginBottom:12 }}>
          ⚠ {errGlobal}
        </div>
      )}

      {/* Confirmación */}
      {resultado && (
        <div style={{ padding:'16px 20px', background:'color-mix(in srgb,var(--ok) 8%,white)', border:'1px solid var(--ok)', borderRadius:'var(--r-md)', display:'flex', alignItems:'center', gap:14 }}>
          <div style={{ fontSize:28 }}>✅</div>
          <div>
            <div style={{ fontWeight:700, fontSize:14, color:'#166534' }}>Lista cerrada correctamente</div>
            <div style={{ fontSize:12, color:'#166534', marginTop:2 }}>
              {resultado.presentes} presente{resultado.presentes!==1?'s':''} · {resultado.ausentes} ausente{resultado.ausentes!==1?'s':''} · Lección {leccion} · {tvGrupoLabel(meta || { code:codGrupo }).full}
            </div>
          </div>
          <button onClick={() => setResultado(null)} className="btn btn-ghost" style={{ marginLeft:'auto', fontSize:12 }}>
            Editar
          </button>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { GruposView, CalificarView, AsistenciaView, TeacherExamsWorkspaceF111 });

// F96.2-LAZY-A export explícito para carga diferida
Object.assign(window, { CronogramaDocenteSeguroF82 });
