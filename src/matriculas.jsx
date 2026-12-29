/* global React, Icon, Chip, PageHeader */
// URL del Apps Script: fuente única en data.jsx → window.APPS_SCRIPT_URL
const SCRIPT_URL_MAT = window.APPS_SCRIPT_URL;

// Modo demo (preview sin backend): ?demo=1 o ?preview=… → lista de prospectos
// de ejemplo para poder demostrar el indicador 💵 de pagos reportados (Fase 3.5).
// En producción (sin flag) NO se usa: la lista viene del Apps Script.
const MAT_DEMO = (() => {
  try { const q = new URLSearchParams(location.search); return q.get('demo') === '1' || !!q.get('preview'); }
  catch (_) { return false; }
})();
const DEMO_PROSPECTOS_MAT = [
  // Activada (código presente) → Ver formulario + Ver ficha. Tiene pago pendiente (badge 💵).
  { CEDULA: '990220020', NOMBRE: 'Persona QA 20', GRUPO_TENTATIVO: 'B1-LM18-C3-0726', PROGRAMA: 'INA', ESTADO: 'PENDIENTE_PAGO', ETAPA: 'PAGO_ACADEMIA', TIMESTAMP: '2026-06-04', ASESOR_REF: 'Asesora Demo 1', CODIGO_ESTUDIANTE: '99013', FINANCIAMIENTO: 'PROPIO',
    CORREO: 'persona.qa17@example.invalid', WHATSAPP: '00000017', TELEFONO: '00000017', SEXO: 'F', FECHA_NAC: '2003-02-11', PROVINCIA: 'San José', CANTON: 'Desamparados', MODALIDAD: 'INTENSIVO', BECA: '', ES_MENOR: false },
  // CONAPE en LEAD → Ver formulario + Crear proforma + Actualizar CONAPE + Generar matrícula.
  { CEDULA: '990220021', NOMBRE: 'Persona QA 07', GRUPO_TENTATIVO: 'B1-LM18-C3-0726', PROGRAMA: 'INA', ESTADO: 'PENDIENTE_CONAPE', ETAPA: 'CONAPE_SOLICITUD', TIMESTAMP: '2026-05-21', ASESOR_REF: 'Asesora Demo 1', CODIGO_ESTUDIANTE: '', FINANCIAMIENTO: 'CONAPE',
    CORREO: 'persona.qa4@example.invalid', WHATSAPP: '00000004', MODALIDAD: 'INTENSIVO', CONAPE_EQUIPO: 'BASICO' },
  // CONAPE más avanzado (documentos) → ya NO muestra Crear proforma. Sí Actualizar CONAPE + Generar matrícula.
  { CEDULA: '990220022', NOMBRE: 'Persona QA 04', GRUPO_TENTATIVO: 'B1-KJ18-C3-0826', PROGRAMA: 'INA', ESTADO: 'PENDIENTE_CONAPE', ETAPA: 'CONAPE_DOCUMENTOS', TIMESTAMP: '2026-05-02', ASESOR_REF: 'Asesora Demo 1', CODIGO_ESTUDIANTE: '', FINANCIAMIENTO: 'CONAPE',
    CORREO: 'persona.qa1@example.invalid', WHATSAPP: '00000001', MODALIDAD: 'SUPER_INTENSIVO', CONAPE_EQUIPO: 'PREMIUM' },
  // LEAD propio → Ver formulario + Generar matrícula (nada de CONAPE ni proforma).
  { CEDULA: '990220025', NOMBRE: 'Persona QA 13', GRUPO_TENTATIVO: '', PROGRAMA: 'SIN_INA', ESTADO: 'PENDIENTE_PAGO', ETAPA: 'LEAD', TIMESTAMP: '2026-06-03', ASESOR_REF: 'Asesor Demo 2', CODIGO_ESTUDIANTE: '', FINANCIAMIENTO: 'PROPIO',
    CORREO: 'persona.qa10@example.invalid', WHATSAPP: '00000010', MODALIDAD: 'INTENSIVO' },
  // BECA en LEAD → Ver formulario + Generar matrícula (beca no muestra proforma).
  { CEDULA: '990220026', NOMBRE: 'Persona QA 16', GRUPO_TENTATIVO: '', PROGRAMA: 'SIN_INA', ESTADO: 'PENDIENTE_PAGO', ETAPA: 'LEAD', TIMESTAMP: '2026-05-28', ASESOR_REF: 'Asesora Demo 4', CODIGO_ESTUDIANTE: '', FINANCIAMIENTO: 'BECA',
    CORREO: 'persona.qa13@example.invalid', WHATSAPP: '00000013', MODALIDAD: 'INTENSIVO', BECA: 'Beca 25%' },
  // CANCELADO (con auditoría) → solo Ver formulario, acciones deshabilitadas, badge rojo + detalle.
  { CEDULA: '990220028', NOMBRE: 'Persona QA 11', GRUPO_TENTATIVO: '', PROGRAMA: 'SIN_INA', ESTADO: 'CANCELADO', ETAPA: 'CANCELADO', TIMESTAMP: '2026-04-30', ASESOR_REF: 'Asesora Demo 1', CODIGO_ESTUDIANTE: '', FINANCIAMIENTO: 'PROPIO',
    CORREO: 'persona.qa8@example.invalid', WHATSAPP: '00000008', MODALIDAD: 'INTENSIVO',
    CANCELADO_POR: 'Asesora Demo 1', CANCELADO_FECHA: '2026-05-12', CANCELADO_MOTIVO: 'Desistió por motivos laborales. Reintentar el próximo cuatrimestre.' },
];

// ────────────────────────────────────────────────────────────────────────
// HOOK — Prospectos desde Apps Script
// ────────────────────────────────────────────────────────────────────────
function matriculasSafeUserError(raw,fallback,context=''){
  const detail=raw&&typeof raw==='object'?(raw.mensaje||raw.error||raw.message||raw):raw;
  if(detail) console.error('[Matrículas]',context||'operación',detail);
  return fallback;
}

function useProspectos() {
  const [prospectos, setProspectos] = React.useState([]);
  const [resumen, setResumen] = React.useState(null); // v4.30.1: desglose activos por nivel + comparativa
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    if (MAT_DEMO) { setProspectos(DEMO_PROSPECTOS_MAT); setResumen(null); setLoading(false); return; }
    setLoading(true); setError(null);
    // Fase 3.6 · Cambio 2 — decay del panel PRE MATRÍCULA: el backend filtra los
    // prospectos con matrícula B1 pagada antes del lunes de esta semana. Los
    // CANCELADOS siguen viniendo. El filtrado es 100% backend.
    // FIX-ROUTING-POST-APPS-SCRIPT-001: POST text/plain conservando ?fn= en la URL
    // (el backend enruta por e.parameter.fn). NO es GET y el token NO va en la URL:
    // token y filtros viajan en el body. Mismo shape de respuesta.
    fetch(`${SCRIPT_URL_MAT}?fn=getProspectos`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ fn: 'getProspectos', token: window.getSessionToken ? window.getSessionToken() : '', decay_pre_matricula: true }),
    })
      .then(r => r.json())
      .then(d => { if (d.ok) { setProspectos(d.prospectos || []); setResumen(d.resumen || null); } else setError(matriculasSafeUserError(d,'No se pudieron cargar los prospectos.','getProspectos')); })
      .catch(e => setError(matriculasSafeUserError(e,'No se pudieron cargar los prospectos.','getProspectos')))
      .finally(() => setLoading(false));
  }, [tick]);
  return { prospectos, resumen, loading, error, reload: () => setTick(t => t + 1) };
}

// ─────────────────────────────────────────────────────────────────────────
// VISTA PRINCIPAL: MatriculasView
// ─────────────────────────────────────────────────────────────────────────
function MatriculasView({ onNavigate }) {
  const { prospectos, resumen, loading, error, reload } = useProspectos();

  // Fase 3.5 — cruce con solicitudes de pago PENDIENTES. Set de cédulas (solo
  // dígitos) con comprobantes esperando atención + contador por cédula.
  const [pagosPend, setPagosPend] = React.useState({});   // { cedulaDigits: count }
  React.useEffect(() => {
    let cancel = false;
    const cargar = () => {
      if (typeof window.getSolicitudesPago !== 'function') return;
      window.getSolicitudesPago({ estado: 'PENDIENTE' }).then(r => {
        if (cancel || !r || !r.ok) return;
        const m = {};
        (r.solicitudes || []).forEach(s => {
          const k = String(s.estudiante_cedula || '').replace(/\D/g, '');
          if (k) m[k] = (m[k] || 0) + 1;
        });
        setPagosPend(m);
      }).catch(() => {});
    };
    cargar();
    window.addEventListener('an:solicitudes-pago-changed', cargar);
    return () => { cancel = true; window.removeEventListener('an:solicitudes-pago-changed', cargar); };
  }, []);
  const cedDigits = v => String(v == null ? '' : v).replace(/\D/g, '');
  const pagosDe = p => pagosPend[cedDigits(p.CEDULA || p.cedula)] || 0;

  // Fase 3.6 — cortes de cancelación (demo): el vendedor cancela y el admin lo
  // refleja con badge rojo. En producción estos datos vienen en getProspectos
  // (CANCELADO_POR / CANCELADO_FECHA / CANCELADO_MOTIVO).
  const [cancelStore, setCancelStore] = React.useState({});
  React.useEffect(() => {
    if (!MAT_DEMO) return;
    const cargar = () => { try { setCancelStore(window.getCanceladosDemo ? window.getCanceladosDemo() : {}); } catch (_) {} };
    cargar();
    window.addEventListener('an:prospecto-cancelado', cargar);
    window.addEventListener('focus', cargar);
    return () => { window.removeEventListener('an:prospecto-cancelado', cargar); window.removeEventListener('focus', cargar); };
  }, []);

  // Fase 3.5 — "Ir al prospecto" desde Solicitudes deja la cédula en sessionStorage.
  const [focusCed, setFocusCed] = React.useState(() => {
    try { const c = sessionStorage.getItem('an_mat_focus_ced'); if (c) { sessionStorage.removeItem('an_mat_focus_ced'); return c; } } catch (_) {}
    return null;
  });

  // Modales admin (Cambios 8/9/10) + toast + memoria de novedad CONAPE por cédula
  const [verProsp, setVerProsp] = React.useState(null);      // {cedula, nombre}
  const [proformaProsp, setProformaProsp] = React.useState(null);
  const [conapeProsp, setConapeProsp] = React.useState(null);
  const [genProsp, setGenProsp] = React.useState(null);      // Fase 2.5: {cedula, nombre}
  const [fichaProsp, setFichaProsp] = React.useState(null);  // Fase 3.6: {cedula, nombre}
  const [toast, setToast] = React.useState(null);            // {tipo, msg}
  const [conapeNov, setConapeNov] = React.useState({});      // {cedula: novedad}
  const showToast = React.useCallback((msg, tipo = 'info') => setToast({ msg, tipo }), []);
  const previewReadOnly = React.useCallback(() => {
    showToast('Modo demostración: esta vista es solo lectura. No se consultan ni modifican expedientes reales.', 'info');
  }, [showToast]);

  // Fase 2 · Cambio 2 — filtros interactivos del resumen → lista PRE MATRÍCULA.
  // null = sin filtro. Grupo y asesor se combinan con AND.
  const [filtroGrupo, setFiltroGrupo] = React.useState(null);
  const [filtroAsesor, setFiltroAsesor] = React.useState(null);
  // Extractores tolerantes a MAY/min, alineados con agrupar() de matriculas_admin.jsx.
  const grupoDe = p => String(p.GRUPO_TENTATIVO || p.grupo_tentativo || p.grupo || '').trim() || '(Sin grupo)';
  const asesorDe = p => String(p.ASESOR_REF || p.asesor_ref || p.asesor || '').trim() || '(Sin asesor)';
  const toggleGrupo = g => setFiltroGrupo(cur => cur === g ? null : g);
  const toggleAsesor = a => setFiltroAsesor(cur => cur === a ? null : a);
  // Si tras un reload el grupo/asesor filtrado ya no existe entre los prospectos,
  // limpiar ese filtro automáticamente (los demás se mantienen).
  React.useEffect(() => {
    if (filtroGrupo && !prospectos.some(p => grupoDe(p) === filtroGrupo)) setFiltroGrupo(null);
    if (filtroAsesor && !prospectos.some(p => asesorDe(p) === filtroAsesor)) setFiltroAsesor(null);
  }, [prospectos]); // eslint-disable-line react-hooks/exhaustive-deps
  // Lista visible: aplica ambos filtros (AND).
  const prospectosFiltrados = prospectos.filter(p =>
    (!filtroGrupo || grupoDe(p) === filtroGrupo) &&
    (!filtroAsesor || asesorDe(p) === filtroAsesor) &&
    (!focusCed || cedDigits(p.CEDULA || p.cedula) === cedDigits(focusCed))
  );

  // Fase 2.5 — "Generar matrícula": solo admin/superadmin y solo si el prospecto
  // aún NO tiene CODIGO_ESTUDIANTE (si lo tiene, ya fue matriculado).
  const rolSesion = (() => {
    try { return (window.getSesion && window.getSesion() || {}).rol || ''; } catch (_) { return ''; }
  })();
  const puedeGenerar = rolSesion === 'admin' || rolSesion === 'superadmin';
  const yaMatriculado = p => String(p.CODIGO_ESTUDIANTE || p.codigo_estudiante || '').trim() !== '';

  // ── Fase 3.6 · Cambio 1 — visibilidad de botones por contexto ──────────────
  const etapaDe = p => String(p.ETAPA || p.etapa || '').trim().toUpperCase();
  const finDe = p => String(p.FINANCIAMIENTO || p.financiamiento || '').trim().toUpperCase();
  // Datos de cancelación: producción (columnas) o store demo.
  const cancelDe = p => {
    const por = p.CANCELADO_POR || p.cancelado_por;
    if (por) return { por, fecha: p.CANCELADO_FECHA || p.cancelado_fecha || '', motivo: p.CANCELADO_MOTIVO || p.cancelado_motivo || '' };
    const c = cancelStore[cedDigits(p.CEDULA || p.cedula)];
    if (c) return { por: c.cancelado_por, fecha: c.cancelado_fecha, motivo: c.cancelado_motivo };
    return null;
  };
  const esCancelado = p => !!cancelDe(p) || etapaDe(p) === 'CANCELADO' || String(p.ESTADO || '').toUpperCase() === 'CANCELADO';
  // Crear proforma: solo CONAPE y solo mientras la etapa es LEAD o CONAPE_SOLICITUD.
  const verCrearProforma = p => !esCancelado(p) && finDe(p) === 'CONAPE' && ['LEAD', 'CONAPE_SOLICITUD'].includes(etapaDe(p));
  // Actualizar CONAPE: CONAPE y aún sin código (luego lo cubre el sync).
  const verActualizarConape = p => !esCancelado(p) && finDe(p) === 'CONAPE' && !yaMatriculado(p);
  // Generar matrícula: admin y sin código todavía.
  const verGenerar = p => !esCancelado(p) && puedeGenerar && !yaMatriculado(p);
  // Ver ficha de estudiante: ya tiene código (activado).
  const verFicha = p => !esCancelado(p) && yaMatriculado(p);

  // Tras generar la matrícula: toast con el código + redirección a "Aplicar Pago"
  // con datos pre-cargados (mecanismo existente an_pago_prefill que ya lee
  // AplicarPago en su useEffect inicial). NO modificamos la pantalla de pago.
  const handleGenSuccess = (resp) => {
    setGenProsp(null);
    const cod = resp && resp.codigo_estudiante;
    showToast(`✅ Matrícula generada. Código de estudiante: ${cod || '—'}. Aplicando pago de matrícula…`, 'ok');
    reload();
    try {
      sessionStorage.setItem('an_pago_prefill', JSON.stringify({ codigo: cod, nivel: 'B1' }));
    } catch (_) { /* sessionStorage no disponible */ }
    if (onNavigate) {
      // Pequeña pausa para que el admin alcance a ver el toast con el código.
      setTimeout(() => onNavigate('aplicar_pago'), 1100);
    }
    // Si no hay onNavigate, el toast con el código queda visible y el admin
    // navega manualmente a "Aplicar Pago".
  };

  const novClass = nov => nov === 'con_desembolso' ? 'nov-green' : nov === 'aprobado_sin_desembolso' ? 'nov-yellow' : nov === 'no_encontrado' ? 'nov-red' : '';

  const fechaDe = ts => {
    if (!ts) return '—';
    // Fechas "YYYY-MM-DD" se parsean como LOCAL (no UTC) para no correr un día.
    const s = String(ts);
    const m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
    const d = m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : new Date(s);
    if (isNaN(d)) return s.split(' ')[0] || s.split('T')[0] || '—';
    return d.toLocaleDateString('es-CR', { day:'numeric', month:'short', year:'numeric' });
  };

  // PREMAT_GRID_V5_20260616_SIN_SCROLL_SIN_PROGRAMA_ACCIONES_EN_CUADRICULA
  // PRE MATRÍCULA · tabla compacta sin columna Programa y sin barra horizontal; acciones en cuadrícula fija.
  const labelProgramaMat = p => {
    const raw = String(p.PROGRAMA || p.programa || '').trim().toUpperCase();
    if (raw === 'INA') return 'INA Acreditado';
    if (raw === 'SIN_INA') return 'Sin INA';
    return raw ? raw.replace(/_/g, ' ') : '—';
  };
  const labelFinMat = p => {
    const raw = String(p.FINANCIAMIENTO || p.financiamiento || '').trim().toUpperCase();
    if (raw === 'CONAPE') return 'CONAPE';
    if (raw === 'PROPIO') return 'Propio';
    if (raw === 'BECA') return 'Beca';
    return raw ? raw.replace(/_/g, ' ') : '—';
  };
  const labelEtapaMat = p => {
    const raw = etapaDe(p);
    const map = {
      LEAD: 'Lead',
      CONAPE_SOLICITUD: 'CONAPE Solicitud',
      CONAPE_DOCUMENTOS: 'CONAPE Docs',
      CONAPE_APROBADO: 'CONAPE Aprobado',
      PAGO_ACADEMIA: 'Pago Academia',
      CANCELADO: 'Cancelado',
    };
    return map[raw] || (raw ? raw.replace(/_/g, ' ').toLowerCase().replace(/(^|\s)\S/g, c => c.toUpperCase()) : '—');
  };
  const estadoVisualMat = p => {
    if (esCancelado(p)) return { label:'CANCELADO', bg:'#FBE4E1', color:'#8B1A10', border:'#F0BDB6', dot:'#E8372A' };
    if (yaMatriculado(p)) return { label:'MATRICULADO', bg:'#DFF7EC', color:'#0F7A45', border:'#B5E8CE', dot:'#10B981' };
    return { label:'SEGUIMIENTO', bg:'#FBE4E1', color:'#B42318', border:'#F0BDB6', dot:'#E8372A' };
  };
  const diasDesdeMat = ts => {
    if (!ts) return null;
    const s = String(ts);
    const m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
    const d = m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : new Date(s);
    if (isNaN(d)) return null;
    const today = new Date();
    const a = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
    const b = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    return Math.max(0, Math.floor((a - b) / 86400000));
  };
  const fmtTelMat = p => String(p.WHATSAPP || p.whatsapp || p.TELEFONO || p.telefono || '—').trim() || '—';
  const compactGrupoMat = g => {
    const raw = String(g || '').trim();
    // Acorta solo la visual: B1-LM18-C3-0726 → B1-LM18-0726. El código completo queda en title.
    const m = raw.match(/^([A-Z0-9]+-[A-Z0-9]+)-C\d+-(\d{4})$/i);
    return m ? `${m[1]}-${m[2]}` : (raw || '—');
  };
  // R75: descarga lo que está a la vista, con los filtros puestos.
  const exportarLista = () => {
    // Un texto que empiece como fórmula se guarda como texto.
    const celda = v => { const t = String(v ?? '').trim(); return '"' + (/^[=+\-@\t]/.test(t) ? "'" : '') + t.replace(/"/g, '""') + '"'; };
    const filas = [['Cédula', 'Nombre', 'Teléfono', 'Correo', 'Grupo', 'Programa', 'Financiamiento', 'Etapa', 'Estado', 'Días', 'Asesor', 'Código']]
      .concat(prospectosFiltrados.map(p => [p.CEDULA || p.cedula, p.NOMBRE || p.nombre, fmtTelMat(p), p.CORREO || p.correo, grupoDe(p), labelProgramaMat(p),
        labelFinMat(p), labelEtapaMat(p), estadoVisualMat(p).label, diasDesdeMat(p.TIMESTAMP || p.timestamp || p.fecha_registro), asesorDe(p), p.CODIGO_ESTUDIANTE || p.codigo_estudiante]));
    const url = URL.createObjectURL(new Blob(['\ufeff' + filas.map(f => f.map(celda).join(',')).join('\r\n')], { type:'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    const hoy = new Date(), dos = n => String(n).padStart(2, '0');
    a.href = url; a.download = `prematricula_${hoy.getFullYear()}-${dos(hoy.getMonth() + 1)}-${dos(hoy.getDate())}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 600);
    showToast(`Lista descargada: ${prospectosFiltrados.length} ${prospectosFiltrados.length === 1 ? 'persona' : 'personas'}.`, 'ok');
  };

  const tdHeadMat = { whiteSpace:'nowrap', verticalAlign:'middle', paddingTop:11, paddingBottom:11, paddingLeft:8, paddingRight:8, fontSize:10 };
  const actionHeadMat = {
    ...tdHeadMat,
    textAlign:'center',
    paddingLeft:6,
    paddingRight:6,
    borderLeft:'1px solid var(--line)',
  };
  const actionCellMat = {
    textAlign:'center',
    verticalAlign:'middle',
    padding:'8px 6px',
    borderLeft:'1px solid var(--line)',
    background:'color-mix(in srgb, var(--surface) 92%, var(--surface-2))',
  };
  const actionSlotMat = {
    width:'100%',
    minHeight:42,
    display:'flex',
    alignItems:'center',
    justifyContent:'center',
  };
  const actionBtnMat = {
    width:'100%',
    minHeight:36,
    boxSizing:'border-box',
    display:'inline-flex',
    alignItems:'center',
    justifyContent:'center',
    gap:4,
    padding:'7px 8px',
    lineHeight:1.1,
    textAlign:'center',
    whiteSpace:'normal',
    minWidth:0,
    fontSize:11.5,
  };
  const actionEmptyMat = <span style={{ color:'var(--ink-3)', fontSize:12, display:'inline-flex', alignItems:'center', justifyContent:'center', width:'100%', minHeight:34 }}>—</span>;
  const chipMat = (txt, cfg) => (
    <span style={{ display:'inline-flex', alignItems:'center', gap:6, padding:'4px 8px', borderRadius:'var(--r-pill)',
      fontSize:10.5, fontWeight:800, whiteSpace:'nowrap', background:cfg.bg, color:cfg.color, border:`1px solid ${cfg.border || 'transparent'}` }}>
      {cfg.dot ? <span style={{ width:8, height:8, borderRadius:'50%', background:cfg.dot, display:'inline-block' }} /> : null}
      {txt}
    </span>
  );

  return (
    <div>
      <PageHeader
        kicker="Gestión académica"
        title={<>Matrículas</>}
        sub="Registro de nuevos estudiantes y seguimiento del proceso de matrícula"
      />

      {/* KPIs */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(135px,1fr))', gap:12, marginBottom:20 }}>
        {[
          ['Total prospectos', prospectos.length, 'registros'],
          ['Activos', prospectos.filter(p=>p.ESTADO_CUENTA==='ACTIVO').length, 'estudiantes'],
          ['Pago pendiente', prospectos.filter(p=>p.ESTADO_CUENTA==='PENDIENTE_PAGO').length, 'por activar'],
          ['CONAPE', prospectos.filter(p=>p.ESTADO_CUENTA==='PENDIENTE_CONAPE').length, 'en proceso'],
        ].map(([l,n,s],i) => (
          <div key={i} className="card" style={{ padding:16 }}>
            <div style={{ fontSize:10, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--ink-3)' }}>{l}</div>
            <div style={{ fontFamily:'var(--f-serif)', fontSize:32, fontWeight:500, color:'var(--an-navy-ink)', letterSpacing:'-0.03em', marginTop:4 }}>{n}</div>
            <div style={{ fontSize:11, color:'var(--ink-3)' }}>{s}</div>
          </div>
        ))}
      </div>

      {/* Resumen de Matrículas: grupos abiertos · distribución prospectos/matriculados · asesores · comparativa (Cambio 6 + Fase 2) */}
      <window.MatResumenActivos resumen={resumen} prospectos={prospectos}
        filtroGrupo={filtroGrupo} filtroAsesor={filtroAsesor}
        onToggleGrupo={toggleGrupo} onToggleAsesor={toggleAsesor} />

      {/* Calendario de matrículas por día/vendedor (Fase 3.7) */}
      <window.CalendarioMatriculasAdmin />

      {/* Tabla */}
      <div className="card" style={{ padding:0, overflow:'hidden' }}>
        <div style={{ padding:'14px 20px', borderBottom:'1px solid var(--line)', display:'flex', justifyContent:'space-between', alignItems:'center', gap:12, flexWrap:'wrap' }}>
          <div style={{ display:'flex', alignItems:'center', gap:14, flexWrap:'wrap' }}>
            <div className="card-title">PRE MATRÍCULA</div>
            {(filtroGrupo || filtroAsesor || focusCed) && (
              <div className="mat-filtros">
                <span className="mat-filtros-lbl">Mostrando:</span>
                {focusCed && (
                  <span className="mat-chip">💵 Pago reportado · <b>{focusCed}</b>
                    <button onClick={() => setFocusCed(null)} aria-label="Quitar foco de cédula">×</button>
                  </span>
                )}
                {filtroGrupo && (
                  <span className="mat-chip">Grupo <b>{filtroGrupo}</b>
                    <button onClick={() => setFiltroGrupo(null)} aria-label="Quitar filtro de grupo">×</button>
                  </span>
                )}
                {filtroAsesor && (
                  <span className="mat-chip">Asesor <b>{filtroAsesor}</b>
                    <button onClick={() => setFiltroAsesor(null)} aria-label="Quitar filtro de asesor">×</button>
                  </span>
                )}
                <span className="mat-filtros-count">{prospectosFiltrados.length} de {prospectos.length}</span>
              </div>
            )}
          </div>
          <div style={{ display:'flex', gap:8 }}>
            <button className="btn btn-ghost" style={{ fontSize:12 }} onClick={exportarLista}
              disabled={loading || !!error || !prospectosFiltrados.length} title="Descarga la lista que estás viendo, para abrir en Excel">
              <Icon name="download" size={14} className="" /> Exportar
            </button>
          </div>
        </div>
        <div className="mat-pre-scroll" style={{ width:'100%' }}>
          <table className="table-soft mat-pre-tabla" style={{ width:'100%', tableLayout:'fixed', borderCollapse:'separate', borderSpacing:0 }}>
            {/* PRE MATRÍCULA: sin columna Programa, sin barra horizontal; acciones en columnas fijas. */}
            <colgroup>
              <col style={{ width:'6.5%' }} />
              <col style={{ width:'13%' }} />
              <col style={{ width:'7%' }} />
              <col style={{ width:'9%' }} />
              <col style={{ width:'6.5%' }} />
              <col style={{ width:'10%' }} />
              <col style={{ width:'10%' }} />
              <col style={{ width:'3.5%' }} />
              <col style={{ width:'5.5%' }} />
              <col style={{ width:'9%' }} />
              <col style={{ width:'10.5%' }} />
              <col style={{ width:'9.5%' }} />
            </colgroup>
            <thead>
              <tr>
                <th style={tdHeadMat}>Cédula</th>
                <th style={tdHeadMat}>Nombre</th>
                <th style={tdHeadMat}>Teléfono</th>
                <th style={tdHeadMat}>Grupo</th>
                <th style={tdHeadMat}>Financiam.</th>
                <th style={tdHeadMat}>Etapa</th>
                <th style={tdHeadMat}>Estado</th>
                <th style={tdHeadMat}>Días</th>
                <th style={actionHeadMat}>Ver</th>
                <th style={actionHeadMat}>Crear<br/>proforma</th>
                <th style={actionHeadMat}>Actualizar<br/>CONAPE</th>
                <th style={actionHeadMat}>Matrícula</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr><td colSpan={12} style={{ padding:'24px', textAlign:'center', color:'var(--ink-3)', fontSize:13 }}>⏳ Cargando prospectos…</td></tr>
              )}
              {!loading && error && (
                <tr><td colSpan={12} style={{ padding:'24px', textAlign:'center', color:'var(--an-granate)', fontSize:13, fontWeight:600 }}>⚠️ {error} <button className="btn btn-ghost" style={{ fontSize:12, marginLeft:8 }} onClick={reload}>Volver a intentar</button></td></tr>
              )}
              {!loading && !error && prospectos.length === 0 && (
                <tr><td colSpan={12} style={{ padding:'24px', textAlign:'center', color:'var(--ink-3)', fontSize:13 }}>Aún no hay prospectos registrados.</td></tr>
              )}
              {!loading && !error && prospectos.length > 0 && prospectosFiltrados.length === 0 && (
                <tr><td colSpan={12} style={{ padding:'24px', textAlign:'center', color:'var(--ink-3)', fontSize:13 }}>Ningún prospecto coincide con el filtro activo.</td></tr>
              )}
              {!loading && !error && prospectosFiltrados.map((p,i) => {
                const nombre = p.NOMBRE || p.nombre || '—';
                const cedula = p.CEDULA || p.cedula || '—';
                const grupo = p.GRUPO_TENTATIVO || p.grupo_tentativo || p.grupo || '—';
                const telefono = fmtTelMat(p);
                const cancel = cancelDe(p);
                const cancelado = esCancelado(p);
                const est = estadoVisualMat(p);
                const dias = diasDesdeMat(p.TIMESTAMP || p.timestamp || p.fecha_registro);
                const fin = labelFinMat(p);
                const finTone = fin.toUpperCase() === 'CONAPE'
                  ? { bg:'#E7F0FF', color:'#075DBE', border:'#D7E6FA' }
                  : fin.toUpperCase() === 'BECA'
                    ? { bg:'#F6EAFE', color:'#7A2CB8', border:'#E7D0F7' }
                    : { bg:'#F7F1E7', color:'#7B5B24', border:'#E6D7BD' };
                return (
                  <tr key={cedula || i} style={cancelado ? { background:'color-mix(in srgb, var(--an-red) 4%, transparent)' } : null}>
                    <td style={{ fontFamily:'var(--f-mono)', color:'var(--ink-2)', fontWeight:600, whiteSpace:'nowrap', fontSize:11.5 }}>{cedula}</td>
                    <td>
                      <div style={{ minWidth:0 }}>
                        <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
                          <span style={{ fontWeight:800, fontSize:12.2, color: cancelado ? 'var(--ink-2)' : 'var(--ink)', lineHeight:1.18 }}>{nombre}</span>
                          {!cancelado && pagosDe(p) > 0 && (
                            <span title={`${pagosDe(p)} comprobante(s) de pago reportado(s) — revisar en Solicitudes`}
                              style={{ display:'inline-flex', alignItems:'center', gap:4, padding:'2px 8px',
                                background:'#FFF4D6', color:'#8A5A00', border:'1px solid #F2D584',
                                borderRadius:'var(--r-pill)', fontSize:10.5, fontWeight:800, whiteSpace:'nowrap' }}>
                              💵 {pagosDe(p)} pago{pagosDe(p) === 1 ? '' : 's'}
                            </span>
                          )}
                        </div>
                        {cancelado && cancel && (
                          <div style={{ fontSize:11, color:'var(--ink-3)', marginTop:3, lineHeight:1.35 }}>
                            Cancelado por <b style={{ color:'var(--ink-2)' }}>{cancel.por || '—'}</b>
                            {cancel.fecha ? <> · {fechaDe(cancel.fecha)}</> : null}
                            {cancel.motivo ? <div style={{ fontStyle:'italic' }}>Motivo: {cancel.motivo}</div> : null}
                          </div>
                        )}
                      </div>
                    </td>
                    <td>
                      <div style={{ display:'inline-flex', alignItems:'center', gap:8, whiteSpace:'nowrap' }}>
                        <span style={{ width:24, height:24, borderRadius:'50%', background:'#22C55E', display:'inline-flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                          <span style={{ width:10, height:10, borderRadius:'50%', background:'#fff', opacity:.9 }} />
                        </span>
                        <span style={{ fontFamily:'var(--f-mono)', fontSize:11.2, lineHeight:1.1 }}>{telefono}</span>
                      </div>
                    </td>
                    <td title={grupo} style={{ fontFamily:'var(--f-mono)', color:'var(--ink-2)', fontWeight:700, whiteSpace:'nowrap', fontSize:11.2 }}>{compactGrupoMat(grupo)}</td>
                    <td>{chipMat(fin, finTone)}</td>
                    <td>{chipMat(labelEtapaMat(p), { bg:'#E7F2FC', color:'#2176B8', border:'#D4E8F8', dot:'#2B7FC1' })}</td>
                    <td>{chipMat(est.label, est)}</td>
                    <td style={{ fontFamily:'var(--f-mono)', fontSize:13, fontWeight:800, whiteSpace:'nowrap' }}>{dias != null ? <><b>{dias}</b> d</> : '—'}</td>
                    <td style={actionCellMat}>
                      <div style={actionSlotMat}>
                        <button className="mat-act-btn" style={actionBtnMat} onClick={() => MAT_DEMO ? previewReadOnly() : setVerProsp({ cedula, nombre })}>
                          Ver
                        </button>
                      </div>
                    </td>
                    <td style={actionCellMat}>
                      <div style={actionSlotMat}>
                        {verCrearProforma(p) ? (
                          <button className="mat-act-btn" style={actionBtnMat} onClick={() => MAT_DEMO ? previewReadOnly() : setProformaProsp({ cedula, nombre })}>Crear proforma</button>
                        ) : actionEmptyMat}
                      </div>
                    </td>
                    <td style={actionCellMat}>
                      <div style={actionSlotMat}>
                        {verActualizarConape(p) ? (
                          <button className={`mat-act-btn conape ${novClass(conapeNov[cedula])}`} style={actionBtnMat}
                            onClick={() => MAT_DEMO ? previewReadOnly() : setConapeProsp({ cedula, nombre })}>
                            Actualizar CONAPE
                          </button>
                        ) : actionEmptyMat}
                      </div>
                    </td>
                    <td style={actionCellMat}>
                      <div style={actionSlotMat}>
                        {verFicha(p) ? (
                          <button className="mat-act-btn" style={actionBtnMat} onClick={() => MAT_DEMO ? previewReadOnly() : setFichaProsp({ cedula, nombre, codigo: p.CODIGO_ESTUDIANTE || p.codigo_estudiante })}>
                            Ver ficha
                          </button>
                        ) : verGenerar(p) ? (
                          <button className="mat-act-btn" style={actionBtnMat} onClick={() => MAT_DEMO ? previewReadOnly() : setGenProsp({ cedula, nombre })}>
                            Generar matrícula
                          </button>
                        ) : actionEmptyMat}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modales admin (Cambios 8/9/10) */}
      {fichaProsp && !MAT_DEMO && (
        <window.MatFichaEstudianteModal cedula={fichaProsp.cedula} nombre={fichaProsp.nombre} codigo={fichaProsp.codigo}
          onClose={() => setFichaProsp(null)} onToast={showToast} />
      )}
      {verProsp && !MAT_DEMO && (
        <window.MatProspectoModal cedula={verProsp.cedula} nombre={verProsp.nombre}
          onClose={() => setVerProsp(null)} onToast={showToast} />
      )}
      {proformaProsp && !MAT_DEMO && (
        <window.MatProformasModal cedula={proformaProsp.cedula} nombre={proformaProsp.nombre}
          onClose={() => setProformaProsp(null)} onToast={showToast} />
      )}
      {conapeProsp && !MAT_DEMO && (
        <window.MatConapeModal cedula={conapeProsp.cedula} nombre={conapeProsp.nombre}
          onClose={() => setConapeProsp(null)} onToast={showToast}
          onResult={(nov) => setConapeNov(m => ({ ...m, [conapeProsp.cedula]: nov }))} />
      )}
      {genProsp && !MAT_DEMO && (
        <window.MatGenerarMatriculaModal cedula={genProsp.cedula} nombre={genProsp.nombre}
          gruposAbiertos={(resumen && resumen.grupos_abiertos) || []}
          onClose={() => setGenProsp(null)} onToast={showToast} onSuccess={handleGenSuccess} />
      )}
      <window.MatToast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}

Object.assign(window, { MatriculasView });
