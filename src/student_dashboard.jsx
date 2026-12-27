/* global React, Icon, Ring, Stat, Chip, AnimatedBar, LEVELS, SYLLABUS_BY_LEVEL, PRIORITY_BLOCK,
   useUsuario, useEstudiante, EmptyState, ErrorState, nombreAmable */

// URL del Apps Script: fuente única en data.jsx → window.APPS_SCRIPT_URL
const SCRIPT_URL_SD = window.APPS_SCRIPT_URL;
// F111: UI-only labels; never translate personal data, academic codes or server payloads.
const studentDashT = value => window.AN_I18N?.t(value) || value;
// F111: Academic "today" must use Costa Rica civil time, not UTC or device timezone.
// Pure and read-only: only determines which lesson is upcoming and how UI status is labeled.
function fechaHoyAcademiaF111(now = new Date()) {
  const tokens = new Intl.DateTimeFormat('en-US', {
    timeZone:'America/Costa_Rica', year:'numeric', month:'2-digit', day:'2-digit'
  }).formatToParts(now);
  const parts = Object.fromEntries(tokens.map(item => [item.type, item.value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

// FIX-ADMIN-CORE-POST-001: lectura sensible vía POST text/plain (token en body).
async function postStudentDash(fn, payload = {}) {
  const token = window.getSessionToken ? window.getSessionToken() : '';
  const res = await fetch(`${SCRIPT_URL_SD}?fn=${encodeURIComponent(fn)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ fn, token, ...payload }),
  });
  return await res.json();
}

// ─────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────

// Calcula nivel_activo a partir del objeto niveles devuelto por getEstudiante
function calcularNivelActivo(niveles, fallback) {
  if (!niveles) return fallback || '';
  const ORDEN = ['B1','B2','I1','I2'];
  const est = (n) => typeof niveles[n] === 'object' ? niveles[n]?.estatus : niveles[n];
  return ORDEN.find(n => est(n) === 'CA')
    || [...ORDEN].reverse().find(n => ['APR','CNV'].includes(est(n)))
    || fallback
    || '';
}

// STUDENT-DASHBOARD-002: infiere el nivel (B1/B2/I1/I2) desde el CÓDIGO del grupo
// cuando `niveles` aún no trae un estatus utilizable (p.ej. matrícula aplicada
// pero nivel sin marcar CA todavía). NO inventa datos: solo deriva el parámetro
// `nivel` para poder consultar getFechasGrupo. Caso estudiante 1794.
function inferirNivelDesdeGrupo(codGrupo) {
  const s = String(codGrupo || '').toUpperCase();
  if (s.includes('B1')) return 'B1';
  if (s.includes('B2')) return 'B2';
  if (s.includes('I1')) return 'I1';
  if (s.includes('I2')) return 'I2';
  return '';
}

// STUDENT-DASHBOARD-002: lectura UNIFICADA de "presente". El backend
// (getAsistenciaEstudiante) puede devolver `presente` (bool/'TRUE') o
// `estado:'P'`. Antes el KPI usaba `estado==='P'` y las insignias `presente`,
// dando resultados distintos. Una sola fuente de verdad:
function esPresente(a) {
  if (!a) return false;
  if (a.presente === true || a.presente === 1) return true;
  const e = String(a.estado || a.status || '').toUpperCase();
  const p = String(a.presente || '').toUpperCase();
  return e === 'P' || e === 'PRESENTE' || p === 'TRUE' || p === 'SI' || p === 'P';
}

// Nombre COMPLETO legible: los nombres llegan en MAYÚSCULAS desde el backend
// (ej. "ESTUDIANTE DE PRUEBA"). Capitalizamos cada palabra sin reordenar
// ni inventar. Si no hay nombre, devolvemos ''.
function nombreCompletoLegible(nombre) {
  if (!nombre || typeof nombre !== 'string') return '';
  return nombre.trim().split(/\s+/).filter(Boolean)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}

// Lectura defensiva de la nota de un nivel
function notaDeNivel(niveles, nivel) {
  if (!niveles || !nivel) return null;
  const v = niveles[nivel];
  if (typeof v === 'object' && v) return v.nota ?? v.NOTA ?? null;
  return null;
}

// F95.0 — un nivel seleccionado controla objetivo, cronograma, asistencia y nota.
function estatusDeNivelSD(niveles, nivel) {
  const v = niveles && niveles[nivel];
  return String((typeof v === 'object' && v ? (v.estatus ?? v.ESTATUS) : v) || 'PE').toUpperCase();
}
function grupoDeNivelSD(niveles, nivel, fallback) {
  const v = niveles && niveles[nivel];
  if (v && typeof v === 'object') {
    return v.grupo || v.GRUPO || v.cod_grupo || v.COD_GRUPO || v.codigo_grupo || v.CODIGO_GRUPO || fallback || '';
  }
  return fallback || '';
}
function sufijoGrupoSD(codGrupo) {
  const parts = String(codGrupo || '').trim().split('-').filter(Boolean);
  return parts.length ? parts[parts.length - 1] : '';
}
function horarioGrupoCompletoSD(grupo, codGrupo) {
  const dias = String(grupo?.DIAS_TEXT || grupo?.DIAS || grupo?.HORARIO_DIAS || grupo?.dias_text || '').trim();
  const hora = String(grupo?.HORA_TEXT || grupo?.HORA || grupo?.HORARIO || grupo?.hora_text || '').trim();
  const sufijo = sufijoGrupoSD(codGrupo);
  let base = '';
  if (dias || hora) {
    if (dias && hora) {
      const nd = dias.toLowerCase().replace(/\s+/g, ' ');
      const nh = hora.toLowerCase().replace(/\s+/g, ' ');
      base = nd.includes(nh) ? dias : `${dias} de ${hora}`;
    } else {
      base = dias || hora;
    }
  } else {
    const raw = String(codGrupo || '').trim().toUpperCase();
    const m = raw.match(/-(LM|KJ|LJ|L4|SA|SAB|L|K|M|J|V|D)(\d{2})-/) || raw.match(/-(LM|KJ|LJ|L4|SA|SAB|L|K|M|J|V|D)(\d{2})/);
    const day = ({LM:'Lunes y miércoles',KJ:'Martes y jueves',LJ:'Lunes y jueves',L4:'Lunes a jueves',SA:'Sábados',SAB:'Sábados',L:'Lunes',K:'Martes',M:'Miércoles',J:'Jueves',V:'Viernes',D:'Domingos'})[m?.[1]] || '';
    const hours = ({'69':'6pm a 9pm','94':'9am a 4pm','96':'9am a 12pm'})[m?.[2]] || '';
    base = `${day}${hours ? ' de ' + hours : ''}`.trim();
  }
  if (!base && !sufijo) return '';
  return `${base || 'Grupo'}${sufijo ? ' - ' + sufijo : ''}`;
}

function studentGrupoCodeInfo(codGrupo) {
  const raw = String(codGrupo || '').trim().toUpperCase();
  const m = raw.match(/-(LM|KJ|LJ|L4|SA|SAB|L|K|M|J|V|D)(\d{2})-/)
    || raw.match(/-(LM|KJ|LJ|L4|SA|SAB|L|K|M|J|V|D)(\d{2})/)
    || raw.match(/^(?:[A-Z0-9]+-)?(LM|KJ|LJ|L4|SA|SAB|L|K|M|J|V|D)(\d{2})-/);
  return { dayCode: m?.[1] || '', hourCode: m?.[2] || '' };
}
function studentDiaCompletoSD(code) {
  return ({
    LM:'Lunes y miércoles', KJ:'Martes y jueves', LJ:'Lunes a jueves', L4:'Lunes a jueves',
    SA:'Sábado', SAB:'Sábado', L:'Lunes', K:'Martes', M:'Miércoles', J:'Jueves', V:'Viernes', D:'Domingo'
  })[String(code || '').toUpperCase()] || '';
}
function studentHoraCompletaSD(code) {
  return ({
    '18':'6pm a 9pm', '69':'6pm a 9pm', '94':'9am a 4pm', '96':'9am a 12pm', '09':'9am a 12pm'
  })[String(code || '').toUpperCase()] || '';
}
function normalizarDiasTextoSD(raw, fallbackCode) {
  const txt = String(raw || '').trim();
  if (!txt) return studentDiaCompletoSD(fallbackCode);
  const up = txt.toUpperCase();
  const simple = { LM:'Lunes y miércoles', KJ:'Martes y jueves', LJ:'Lunes a jueves', L4:'Lunes a jueves', SA:'Sábado', SAB:'Sábado' };
  if (simple[up]) return simple[up];
  return txt
    .replace(/\bLUN\/?MIE\b/i, 'Lunes y miércoles')
    .replace(/\bMAR\/?JUE\b/i, 'Martes y jueves')
    .replace(/\bLUN\/?JUE\b/i, 'Lunes a jueves')
    .replace(/\bSAB(?:ADO)?S?\b/i, 'Sábado');
}
function inferirModalidadProgramaSD(est, grupo, codGrupo) {
  const raw = String(grupo?.MODALIDAD || est?.MODALIDAD || est?.modalidad || '').toUpperCase().trim();
  if (raw.includes('SUPER')) return 'SUPER INTENSIVO';
  if (raw.includes('INTENS')) return 'INTENSIVO';
  const info = studentGrupoCodeInfo(codGrupo);
  return (info.dayCode === 'L4' || info.dayCode === 'LJ') ? 'SUPER INTENSIVO' : 'INTENSIVO';
}
function buildProgramaFichaSD(est, grupo, codGrupo, horarioTexto) {
  const info = studentGrupoCodeInfo(codGrupo);
  const modalidad = inferirModalidadProgramaSD(est, grupo, codGrupo);
  const dias = normalizarDiasTextoSD(grupo?.DIAS_TEXT || grupo?.DIAS || grupo?.HORARIO_DIAS || grupo?.dias_text || '', info.dayCode);
  const hora = String(grupo?.HORA_TEXT || grupo?.HORA || grupo?.HORARIO || grupo?.hora_text || '').trim() || studentHoraCompletaSD(info.hourCode);
  let horario = [dias, hora].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
  if (!horario) {
    horario = String(horarioTexto || '').replace(/\s*-\s*\d{4}\s*$/, '').trim();
  }
  const horasSemanales = modalidad === 'SUPER INTENSIVO' ? '12 HORAS X SEMANA' : '6 HORAS X SEMANA';
  return {
    horario: horario || 'Pendiente',
    horasSemanales,
    modalidad,
    programaNombre: 'INGLES CONVERSACIONAL',
  };
}
function registrosAsistenciaNivelSD(asistencia, nivel, codGrupo) {
  const all = Array.isArray(asistencia?.asistencia) ? asistencia.asistencia : [];
  if (!all.length) return all;
  const n = String(nivel || '').toUpperCase();
  const g = String(codGrupo || '').toUpperCase();
  const hasNivel = all.some(a => String(a?.nivel || a?.NIVEL || '').trim());
  const hasGrupo = all.some(a => String(a?.cod_grupo || a?.COD_GRUPO || a?.grupo || a?.GRUPO || '').trim());
  const filtered = all.filter(a => {
    const an = String(a?.nivel || a?.NIVEL || '').toUpperCase();
    const ag = String(a?.cod_grupo || a?.COD_GRUPO || a?.grupo || a?.GRUPO || '').toUpperCase();
    return (!hasNivel || !n || an === n) && (!hasGrupo || !g || ag === g);
  });
  return filtered.length || hasNivel || hasGrupo ? filtered : all;
}

function useRetroalimentacion(codigo) {
  const [data, setData] = React.useState(null);
  React.useEffect(() => {
    if (!codigo) return;
    let cancelled = false;
    postStudentDash('getRetroalimentacionEstudiante', { codigo })
      .then(d => { if (!cancelled && d?.ok) setData(d); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [codigo]);
  return data;
}

// Asistencia: llamada directa al endpoint
function useAsistencia(codigo) {
  const [data, setData] = React.useState(null);
  React.useEffect(() => {
    if (!codigo) return;
    let cancelled = false;
    postStudentDash('getAsistenciaEstudiante', { codigo })
      .then(d => { if (!cancelled && d?.ok) setData(d); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [codigo]);
  return data;
}

// Evaluaciones reales (getEvaluacionesEstudiante) — para la tarjeta "Mis notas".
function useEvaluaciones(codigo) {
  const [data, setData] = React.useState(null); // null=cargando · []=sin datos
  React.useEffect(() => {
    if (!codigo) { setData([]); return; }
    let cancelled = false;
    postStudentDash('getEvaluacionesEstudiante', { codigo })
      .then(d => {
        if (cancelled) return;
        setData(d?.ok && Array.isArray(d.evaluaciones) ? d.evaluaciones : []);
      })
      .catch(() => { if (!cancelled) setData([]); });
    return () => { cancelled = true; };
  }, [codigo]);
  return data;
}

// Club I CAN (getICANEstudiante) — compartido por la tarjeta-módulo y el KPI.
function useICAN(codigo, enabled = true) {
  const [data, setData] = React.useState(null);
  React.useEffect(() => {
    if (!codigo || !enabled) return;
    let cancelled = false;
    postStudentDash('getICANEstudiante', { codigo })
      .then(d => { if (!cancelled && d?.ok) setData(d); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [codigo, enabled]);
  return data;
}

// Próximas lecciones: usa getFechasGrupo del nivel activo.
// STUDENT-DASHBOARD-002 (caso 1794): si falta codGrupo o nivel, devolvemos []
// (vacío honesto) en lugar de dejar el estado en `null` para siempre (que
// mostraba un skeleton infinito). Así distinguimos "cargando" de "sin publicar".
function useProximasLecciones(codGrupo, nivel) {
  const [lecciones, setLecciones] = React.useState(null);
  React.useEffect(() => {
    if (!codGrupo || !nivel) { setLecciones([]); return; }
    let cancelled = false;
    setLecciones(null);
    postStudentDash('getFechasGrupo', { cod_grupo: codGrupo, nivel, riel:'curso' })
      .then(d => {
        if (cancelled) return;
        if (d?.ok && Array.isArray(d.lecciones)) setLecciones(d.lecciones);
        else setLecciones([]);
      })
      .catch(() => { if (!cancelled) setLecciones([]); });
    return () => { cancelled = true; };
  }, [codGrupo, nivel]);
  return lecciones; // null = cargando · [] = sin datos/sin publicar · [...] = ok
}

const NIVEL_NOMBRE = { B1:'Básico I', B2:'Básico II', I1:'Intermedio I', I2:'Intermedio II' };
const NIVEL_LIBRO  = { B1:'Interchange Intro', B2:'Interchange 1', I1:'Interchange 2', I2:'Interchange 3' };
const NIVEL_COLOR  = { B1:'#E5A823', B2:'#E8372A', I1:'#2B7FC1', I2:'#4CAF50' };

const MES_CORTO_SD = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
function fmtFechaCorta(iso) {
  if (!iso) return '—';
  const d = new Date(iso + 'T00:00:00');
  if (isNaN(d)) return '—';
  return `${String(d.getDate()).padStart(2,'0')} ${window.AN_I18N?.getLang?.()==='en'?d.toLocaleDateString('en-US',{month:'short'}):MES_CORTO_SD[d.getMonth()]}`;
}
function diasEntreSD(iso) {
  if (!iso) return null;
  const d = new Date(iso + 'T00:00:00');
  if (isNaN(d)) return null;
  const h = new Date(); h.setHours(0,0,0,0);
  return Math.round((d - h) / 86400000);
}

function padLecSD(n) {
  const num = Number(n || 0);
  return Number.isFinite(num) && num > 0 ? String(num).padStart(2,'0') : '—';
}
function isoFechaSD(raw) {
  const v = String(raw || '').trim();
  if (!v) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
  const latam = v.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})/);
  if (latam) return `${latam[3]}-${String(latam[2]).padStart(2,'0')}-${String(latam[1]).padStart(2,'0')}`;
  const d = new Date(v);
  if (isNaN(d)) return '';
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function fechaDeItemSD(item) {
  return isoFechaSD(item?.fecha || item?.FECHA || item?.fecha_leccion || item?.FECHA_LECCION || item?.fecha_clase || item?.fechaClase || item?.fecha_programada || item?.fecha_original || item?.fechaAplicacion || item?.FECHA_APLICACION || item?.FECHA_ISO || item?.timestamp || item?.TIMESTAMP || '');
}
function normTipoEventoSD(raw) {
  const t = String(raw || '').trim().toUpperCase().replace(/[\s-]+/g, '_');
  if (!t) return '';
  if ((t.includes('EVAL') && t.includes('ORAL')) || /^ORAL_?[1-4]$/.test(t) || t.includes('REPOSICION_ORAL')) return 'EVAL_ORAL';
  if ((t.includes('EVAL') && (t.includes('ESCR') || t.includes('WRIT'))) || /^ESCRITO_?[1-2]$/.test(t) || t.includes('WRITTEN')) return 'EVAL_ESCRITO';
  if (t.includes('PROGRESS')) return 'PROGRESS_CHECK';
  if (t.includes('ICAN') || t === 'I_CAN' || t === 'I CAN') return 'ICAN';
  if (t.includes('SOCIAL')) return 'SOCIAL_SKILL';
  if (t.includes('FERIADO')) return 'FERIADO';
  if (t.includes('LECCION') || t === 'CLASE' || t === 'CURSO' || t === 'TEORICA' || t === 'PRACTICA') return 'LECCION';
  return t;
}
function tipoEventoPorLeccionSD(leccion, raw) {
  const n = Number(leccion || 0);
  if ([9,17,25,31].includes(n)) return 'EVAL_ORAL';
  if ([18,32].includes(n)) return 'EVAL_ESCRITO';
  return normTipoEventoSD(raw) || 'LECCION';
}
function labelTipoEventoSD(raw) {
  const t = normTipoEventoSD(raw);
  return ({
    LECCION:'Lección',
    ICAN:'I CAN',
    EVAL_ORAL:'Examen oral',
    EVAL_ESCRITO:'Examen escrito',
    PROGRESS_CHECK:'Progress Check',
    SOCIAL_SKILL:'Participación / Social Skill',
    FERIADO:'Feriado',
  })[t] || (raw ? String(raw).replace(/_/g,' ') : 'Actividad');
}
function estadoAsistenciaLabelSD(row) {
  if (!row) return 'Sin registro';
  if (esPresente(row)) return 'Presente';
  const presenteRaw = row.presente ?? row.PRESENTE;
  if (presenteRaw === false || presenteRaw === 0 || String(presenteRaw || '').toUpperCase() === 'FALSE' || String(presenteRaw || '').toUpperCase() === 'NO') return 'Ausente';
  const e = String(row.estado || row.status || '').toUpperCase();
  if (['A','AUSENTE','AUS'].includes(e)) return 'Ausente';
  if (['J','JUST','JUSTIFICADO'].includes(e)) return 'Justificado';
  if (['T','TARDE','TARDANZA'].includes(e)) return 'Tardanza';
  if (['PENDIENTE','PROGRAMADA'].includes(e)) return 'Pendiente';
  return e ? e : 'Sin registro';
}
function toneAsistenciaSD(label) {
  const v = String(label || '').toLowerCase();
  if (v.includes('presente')) return { bg:'color-mix(in srgb, var(--ok) 12%, white)', fg:'#25683B' };
  if (v.includes('ausente')) return { bg:'color-mix(in srgb, var(--danger) 10%, white)', fg:'#A03333' };
  if (v.includes('just')) return { bg:'color-mix(in srgb, var(--an-gold) 18%, white)', fg:'#7A5A00' };
  if (v.includes('tard')) return { bg:'color-mix(in srgb, var(--an-navy) 10%, white)', fg:'var(--an-navy)' };
  return { bg:'var(--bg-deep)', fg:'var(--ink-2)' };
}
function extraerLeccionNumSD(item) {
  const direct = Number(item?.leccion || item?.LECCION || item?.leccion_num || item?.LECCION_NUM || item?.lec || item?.Lec || item?.numero || item?.NUMERO || 0);
  if (Number.isFinite(direct) && direct > 0) return direct;
  const candidates = [item?.titulo, item?.nombre, item?.tipo, item?.descripcion, item?.detalle, item?.evaluacion, item?.label, item?.codigo].filter(Boolean);
  for (const c of candidates) {
    const s = String(c);
    let m = s.match(/\bL(?:EC)?\s*0?(\d{1,2})\b/i) || s.match(/\bLECCI[ÓO]N\s*0?(\d{1,2})\b/i);
    if (m) return Number(m[1]);
  }
  return 0;
}
function notaTextoSD(item) {
  if (!item) return '';
  const nota = item.nota_obtenida ?? item.NOTA_OBTENIDA ?? item.puntos ?? item.PUNTOS ?? item.nota_ponderada ?? item.NOTA_PONDERADA ?? item.weighted_score ?? item.WEIGHTED_SCORE ?? item.nota ?? item.NOTA ?? item.calificacion ?? item.CALIFICACION ?? item.puntaje ?? item.PUNTAJE ?? item.score ?? item.SCORE;
  const max = item.peso_maximo ?? item.PESO_MAXIMO ?? item.max_puntos ?? item.MAX_PUNTOS ?? item.weight_percent ?? item.WEIGHT_PERCENT ?? item.max ?? item.MAX ?? item.total ?? item.TOTAL ?? item.sobre ?? item.SOBRE;
  if (nota == null || nota === '') return '';
  return max != null && max !== '' ? `${nota}/${max}` : String(nota);
}
function buildEventoConsultaSD(item, forcedKind = '') {
  if (!item) return null;
  const fecha = fechaDeItemSD(item);
  const leccion = extraerLeccionNumSD(item);
  const tipo = forcedKind || normTipoEventoSD(item?.tipo || item?.TIPO || item?.riel || item?.RIEL || item?.tipo_evento);
  return {
    key: `${tipo || 'EVENTO'}-${fecha || 'sin-fecha'}-${leccion || '0'}`,
    kind: tipo || 'LECCION',
    title: labelTipoEventoSD(tipo || item?.tipo),
    fecha,
    leccion,
    leccionLabel: leccion ? `Lec ${padLecSD(leccion)}` : 'Actividad programada',
    estado: String(item?.estado || item?.ESTADO || '').toUpperCase(),
    raw: item,
  };
}
function buildICANEventoDesdeDataSD(data) {
  const sesiones = Array.isArray(data?.sesiones) ? data.sesiones : Array.isArray(data?.historial) ? data.historial : Array.isArray(data?.registros) ? data.registros : [];
  const futura = sesiones
    .map(s => ({ ...s, __fecha: fechaDeItemSD(s) }))
    .filter(s => s.__fecha)
    .sort((a,b) => String(a.__fecha).localeCompare(String(b.__fecha)))
    .find(s => diasEntreSD(s.__fecha) != null && diasEntreSD(s.__fecha) >= 0);
  return futura ? buildEventoConsultaSD({ ...futura, tipo:'ICAN', fecha:futura.__fecha }, 'ICAN') : null;
}
function esAsistenciaIcanSD(a) {
  return [a?.riel, a?.RIEL, a?.tipo_leccion, a?.TIPO_LECCION, a?.tipo, a?.TIPO].some(v => /^(CLUB)?ICAN$/.test(String(v || '').toUpperCase().replace(/[\s_-]/g, '')));
}
function buildRegistroAcademicoSD({ asistenciaRows, lecciones, evaluaciones, retroData, icanData, nivel, codGrupo, notaActiva, asistPct, asistPresentes, asistTotal }) {
  const todayIso = fechaHoyAcademiaF111();
  const retroItems = Array.isArray(retroData?.retroalimentacion) ? retroData.retroalimentacion : [];
  const leccionesArr = Array.isArray(lecciones) ? lecciones : [];
  const evalArr = Array.isArray(evaluaciones) ? evaluaciones : [];
  // R34: la lección 5 del curso y la sesión 5 de iCAN son registros distintos.
  const asistenciaTodas = Array.isArray(asistenciaRows) ? asistenciaRows : [];
  const asistenciaArr = asistenciaTodas.filter(a => !esAsistenciaIcanSD(a));
  const icanPorSesion = new Map();
  asistenciaTodas.filter(esAsistenciaIcanSD).forEach(a => {
    const n = extraerLeccionNumSD(a);
    if (n > 0 && n <= 16) icanPorSesion.set(n, a);
  });
  const sesionesICAN = icanPorSesion.size ? Array.from(icanPorSesion.keys()).sort((a,b) => a - b).map(n => icanPorSesion.get(n))
    : Array.isArray(icanData?.sesiones) ? icanData.sesiones : Array.isArray(icanData?.historial) ? icanData.historial : Array.isArray(icanData?.registros) ? icanData.registros : [];

  const lessonByNum = new Map();
  leccionesArr.forEach(l => {
    const n = extraerLeccionNumSD(l);
    if (n > 0 && n <= 32 && !lessonByNum.has(n)) lessonByNum.set(n, l);
  });

  const attendanceByNum = new Map();
  asistenciaArr.forEach(a => {
    const n = extraerLeccionNumSD(a);
    if (n > 0 && n <= 32 && !attendanceByNum.has(n)) attendanceByNum.set(n, a);
  });

  const evalByNum = new Map();
  evalArr.forEach(e => {
    const evNivel = String(e?.nivel || e?.NIVEL || '').toUpperCase();
    const evGrupo = String(e?.cod_grupo || e?.COD_GRUPO || e?.grupo || e?.GRUPO || '').toUpperCase();
    if (nivel && evNivel && evNivel !== String(nivel).toUpperCase()) return;
    if (codGrupo && evGrupo && evGrupo !== String(codGrupo).toUpperCase()) return;
    const n = extraerLeccionNumSD(e);
    if (n <= 0 || n > 32) return;
    const prev = evalByNum.get(n);
    if (!prev || (!notaTextoSD(prev) && notaTextoSD(e))) evalByNum.set(n, e);
  });

  const retroByNum = new Map();
  retroItems.forEach(r => {
    const rg = String(r?.cod_grupo || r?.COD_GRUPO || '').toUpperCase();
    if (codGrupo && rg && rg !== String(codGrupo).toUpperCase()) return;
    if (esAsistenciaIcanSD(r)) return;
    const n = extraerLeccionNumSD(r);
    if (n <= 0 || n > 32) return;
    if (!retroByNum.has(n)) retroByNum.set(n, []);
    retroByNum.get(n).push(r);
  });

  // El cuaderno siempre contiene las 32 lecciones oficiales. Los registros de
  // asistencia, comentarios y notas se integran sobre esa estructura, pero una
  // lección no desaparece porque todavía no tenga información docente.
  const lessonRows = Array.from({ length:32 }, (_, idx) => {
    const leccionNum = idx + 1;
    const lesson = lessonByNum.get(leccionNum) || null;
    const att = attendanceByNum.get(leccionNum) || null;
    const ev = evalByNum.get(leccionNum) || null;
    const retroList = retroByNum.get(leccionNum) || [];
    const fecha = fechaDeItemSD(lesson) || fechaDeItemSD(att) || fechaDeItemSD(ev);
    const tienePC = retroList.some(r => normTipoEventoSD(r?.tipo || r?.TIPO) === 'PROGRESS_CHECK') || normTipoEventoSD(lesson?.tipo || lesson?.TIPO) === 'PROGRESS_CHECK';
    const kind = tienePC ? 'PROGRESS_CHECK' : tipoEventoPorLeccionSD(leccionNum, lesson?.tipo || lesson?.TIPO || ev?.tipo_eval || ev?.TIPO_EVAL || ev?.tipo || ev?.TIPO || 'LECCION');
    const comentarios = [
      att?.comentario, att?.COMENTARIO, att?.observacion, att?.OBSERVACION,
      ev?.comentario, ev?.COMENTARIO, ev?.student_feedback, ev?.STUDENT_FEEDBACK,
      ev?.sugerencias, ev?.SUGERENCIAS,
    ].concat(retroList.map(r => r?.comentario || r?.COMENTARIO || ''))
      .map(v => String(v || '').trim()).filter(Boolean);
    const estadoLeccion = String(lesson?.estado || lesson?.ESTADO || '').toUpperCase();
    let asistenciaLabel = 'Sin registro';
    if (att) asistenciaLabel = estadoAsistenciaLabelSD(att);
    else if (fecha && fecha > todayIso) asistenciaLabel = 'Programada';
    else if (fecha && fecha === todayIso) asistenciaLabel = 'Programada';
    else if (estadoLeccion === 'CERRADA') asistenciaLabel = 'Pendiente';
    else if (fecha && fecha < todayIso) asistenciaLabel = 'Pendiente';

    return {
      key:`LEC-${leccionNum}`,
      fecha,
      leccion:leccionNum,
      actividad:`Lec ${padLecSD(leccionNum)}`,
      tipo:labelTipoEventoSD(kind),
      kind,
      asistencia:asistenciaLabel,
      comentario:Array.from(new Set(comentarios)).join(' · '),
      nota:notaTextoSD(ev),
      estado:estadoLeccion,
      isLesson:true,
    };
  });

  // I CAN no forma parte de las 32 lecciones. Solo se incorpora cuando existe
  // un registro real, respetando la regla de ocultarlo por completo si no aplica.
  const icanRows = sesionesICAN.map((s, idx) => ({
    key:`ICAN-${idx + 1}-${fechaDeItemSD(s) || idx}`,
    fecha:fechaDeItemSD(s),
    leccion:0,
    actividad:`I CAN ${extraerLeccionNumSD(s) || idx + 1}`,
    tipo:'I CAN',
    kind:'ICAN',
    asistencia:estadoAsistenciaLabelSD(s),
    comentario:String(s?.comentario || s?.COMENTARIO || s?.tema || s?.TEMA || '').trim(),
    nota:'',
    estado:String(s?.estado || s?.ESTADO || '').toUpperCase(),
    isLesson:false,
  })).filter(r => r.fecha || r.comentario || r.asistencia !== 'Sin registro');

  const rows = lessonRows.concat(icanRows).sort((a,b) => {
    if (a.fecha && b.fecha) return String(a.fecha).localeCompare(String(b.fecha)) || Number(a.leccion || 99) - Number(b.leccion || 99);
    if (a.fecha) return -1;
    if (b.fecha) return 1;
    return Number(a.leccion || 99) - Number(b.leccion || 99);
  });

  const commentCount = rows.filter(r => r.comentario).length;
  const evalCount = evalArr.filter(e => {
    const evNivel = String(e?.nivel || e?.NIVEL || '').toUpperCase();
    const evGrupo = String(e?.cod_grupo || e?.COD_GRUPO || e?.grupo || e?.GRUPO || '').toUpperCase();
    return (!nivel || !evNivel || evNivel === String(nivel).toUpperCase()) && (!codGrupo || !evGrupo || evGrupo === String(codGrupo).toUpperCase()) && !!notaTextoSD(e);
  }).length;

  return {
    rows,
    summary: {
      note: notaActiva,
      asistenciaPct: asistPct,
      asistenciaPresentes: asistPresentes,
      asistenciaTotal: asistTotal,
      comments: commentCount,
      evaluations: evalCount,
      ican: icanRows.length,
      totalRows: rows.length,
      totalLessons:32,
      presentCount: asistenciaArr.filter(esPresente).length,
    },
  };
}

// ─────────────────────────────────────────────────────────────────────────
// CONAPE (endpoint real)
// ─────────────────────────────────────────────────────────────────────────
function useEstadoConape(cedula) {
  const [estado, setEstado] = React.useState(null);
  React.useEffect(() => {
    if (!cedula) return;
    postStudentDash('getEstadoConape', { cedula })
      .then(d => { if (d?.ok) setEstado(d); })
      .catch(() => {});
  }, [cedula]);
  return estado;
}

// Dice lo que CONAPE registró, sin asegurar que la persona esté al día.
function textoConapeSD(estado) {
  const num = String(estado?.numDesembolso || '').trim();
  const mes = Number(estado?.periodoMes), anio = Number(estado?.periodoAnio);
  const en = window.AN_I18N?.getLang?.() === 'en';
  if (!num) return { principal: studentDashT('Aprobado — pendiente primer desembolso'), detalle: '' };
  const periodo = mes >= 1 && mes <= 12 && anio
    ? new Date(anio, mes - 1, 1).toLocaleDateString(en ? 'en-US' : 'es-CR', { month:'long', year:'numeric' }) : '';
  return {
    principal: `${studentDashT('Último desembolso registrado por CONAPE')}: ${num}`,
    detalle: periodo ? `${studentDashT('Período')}: ${periodo}` : ''
  };
}

function ConapeBannerDashboardF984({ estado }) {
  if (!estado || !estado.ok) return null;
  const { principal, detalle } = textoConapeSD(estado);
  return (
    <section className="card" aria-label={studentDashT('Financiamiento CONAPE')} style={{
      marginBottom:18, padding:'14px 18px', border:'1px solid color-mix(in srgb,#1565C0 28%,white)',
      background:'linear-gradient(135deg,color-mix(in srgb,#1565C0 10%,white),#fff)',
      display:'flex', alignItems:'center', gap:14, flexWrap:'wrap'
    }}>
      <div style={{ width:42, height:42, borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center', background:'#1565C0', color:'#fff', fontSize:21 }}>🏛️</div>
      <div style={{ flex:1, minWidth:230 }}>
        <div style={{ fontSize:10, fontWeight:900, letterSpacing:'.13em', textTransform:'uppercase', color:'#0D47A1' }}>{studentDashT('Financiamiento CONAPE')}</div>
        <div style={{ marginTop:3, fontSize:14.5, fontWeight:850, color:'var(--an-navy-ink)' }}>{principal}</div>
        {detalle && <div style={{ marginTop:2, fontSize:12, color:'var(--ink-3)' }}>{detalle}</div>}
      </div>
    </section>
  );
}

function CampusExecutiveHeaderD() {
  return (
    <header className="campus-d-header" aria-label="Cabecera institucional de Mi Campus">
      <img className="campus-d-header-logo" src="assets/logo_oficial_transparent.png" alt="Academia Norteamericana" />
    </header>
  );
}

function ExecutiveProgressRingD({ pct, cerradas, total }) {
  const safePct = Math.max(0, Math.min(100, Number(pct || 0)));
  const r = 45;
  const circumference = 2 * Math.PI * r;
  const dash = circumference * (1 - safePct / 100);
  return (
    <div className="campus-d-progress-ring" role="progressbar" aria-label="Avance del nivel"
      aria-valuemin={0} aria-valuemax={100} aria-valuenow={safePct}>
      <svg width="108" height="108" viewBox="0 0 108 108" aria-hidden="true">
        <circle cx="54" cy="54" r={r} fill="none" stroke="#EDEAE3" strokeWidth="8" />
        <circle cx="54" cy="54" r={r} fill="none" stroke="#002F6C" strokeWidth="8" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={dash} />
      </svg>
      <div className="campus-d-progress-center">
        <div className="campus-d-progress-pct">{safePct}<sup>%</sup></div>
        <div className="campus-d-progress-sub">{total ? `${cerradas}/${total} ${window.AN_I18N?.getLang?.() === 'en' ? 'les.' : 'lec.'}` : studentDashT('Pendiente')}</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// COMPONENTE PRINCIPAL
// ─────────────────────────────────────────────────────────────────────────
function StudentDashboard({ toast, onNavigate }) {
  const usr    = useUsuario();
  const go     = (t, opts = {}) => (onNavigate ? onNavigate(t, opts) : null);
  // BUG C fix → si `codigo` (REC_M) viene vacío de la sesión, fallback a cédula.
  const codigo = usr?.codigo || usr?.cedula || '';
  const { data, loading, error, reload } = useEstudiante(codigo);

  // ── Derivar todo lo necesario para los hooks ANTES de cualquier return.
  const est        = data?.estudiante  || {};
  const niveles    = data?.niveles     || {};
  const grupo      = data?.grupo       || {};
  const pendientes = data?.pendientes  || {};
  const contactosEstudiante = data?.contactos_estudiante || {};

  const codGrupo     = grupo.CODIGO_GRUPO || est.GRUPO || usr?.grupo || usr?.grupoActivo || '';
  // Nivel académico real y nivel que el estudiante está consultando en la ruta.
  const nivelReal    = calcularNivelActivo(niveles, usr?.nivel_activo);
  const nivelInicial = nivelReal || inferirNivelDesdeGrupo(codGrupo) || 'B1';
  const [nivelVista, setNivelVista] = React.useState('');
  const [mostrarPanelDatos, setMostrarPanelDatos] = React.useState(false);
  const [registroFocus, setRegistroFocus] = React.useState(null);
  React.useEffect(() => {
    setNivelVista(nivelInicial);
  }, [nivelReal, codGrupo]);
  const nivelSeleccionado = data?.academico_conape && estatusDeNivelSD(niveles,nivelVista) === "PE" ? nivelInicial : nivelVista || nivelInicial;
  const codGrupoSeleccionado = grupoDeNivelSD(niveles, nivelSeleccionado, codGrupo);
  React.useEffect(() => { setRegistroFocus(null); }, [nivelSeleccionado, codGrupoSeleccionado]);
  const esConape     = String(est.CONVENIO || est.convenio || '').trim().toUpperCase() === 'CONAPE';
  const cedula       = est.CEDULA || est.NUM_CEDULA || usr?.cedula || null;
  const programa     = String(grupo.PROGRAMA || grupo.programa || usr?.programa || usr?.PROGRAMA || 'SIN_INA').trim().toUpperCase().replace(/[\s-]+/g, '_');
  const esINA        = programa === 'INA' || programa === 'CON_INA';

  // Hooks que dependen de los datos derivados — siempre se ejecutan.
  const asistencia    = useAsistencia(codigo);
  const retroData     = useRetroalimentacion(codigo);
  const lecciones     = useProximasLecciones(codGrupoSeleccionado, nivelSeleccionado);
  const conapeEstado  = useEstadoConape(esConape ? cedula : null);
  const evaluaciones  = useEvaluaciones(codigo);
  const icanData      = useICAN(codigo, esINA);
  // F111 0826: la primera fila GRUPOS no es necesariamente el docente B1.
  // Resolver el docente del nivel vigente a través del endpoint institucional,
  // sin cambiar ninguna asignación académica.
  const [docenteVigenteF111, setDocenteVigenteF111] = React.useState({ grupo:'', nombre:'' });
  React.useEffect(() => {
    const actual = String(codGrupo || '').trim();
    let active = true;
    setDocenteVigenteF111({ grupo:'', nombre:'' });
    if (actual && codigo) {
      postCampusData('getGrupoInfo', { cod_grupo:actual })
        .then(r => {
          if (!active) return;
          setDocenteVigenteF111({
            grupo:actual,
            nombre:r?.ok ? String(r.teacherName || r.docente || '').trim() : ''
          });
        }).catch(() => { if(active) setDocenteVigenteF111({ grupo:'', nombre:'' }); });
    }
    return () => { active=false; };
  }, [codGrupo, codigo]);

  // Sin sesión activa
  if (!usr) {
    return (
      <div className="campus-d-root" data-screen-label="Estudiante · Mi Campus">
        <DashHeader title={studentDashT('Mi Campus')} />
        <EmptyState
          icon="👤"
          title={studentDashT('No hay sesión activa')}
          subtitle={studentDashT('Iniciá sesión nuevamente para cargar tu información académica.')}
        />
      </div>
    );
  }
  if (loading && !data) {
    return (
      <div className="campus-d-root" data-screen-label="Estudiante · Mi Campus">
        <DashHeader title={studentDashT('Cargando tu información…')} />
        <SkeletonDashboard />
      </div>
    );
  }
  if (error && !data) {
    return (
      <div className="campus-d-root" data-screen-label="Estudiante · Mi Campus">
        <DashHeader title={studentDashT('Mi Campus')} />
        <ErrorState message={error} onRetry={reload} />
      </div>
    );
  }

  // ── Datos derivados de presentación ─────────────────────────────────
  const nivelNombre  = NIVEL_NOMBRE[nivelSeleccionado] || '';
  const docente      = (nivelSeleccionado === nivelReal && docenteVigenteF111.grupo === String(codGrupo || '').trim())
    ? (docenteVigenteF111.nombre || 'Por confirmar')
    : 'Por confirmar';
  const docenteCorto = docente ? docente.split(' ').slice(0,2).join(' ') : '';
  const horarioCurso = horarioGrupoCompletoSD(grupo, codGrupo);

  // Nombre COMPLETO (no solo el primer nombre).
  const nombreCompleto = nombreCompletoLegible(est.NOMBRE || usr.nombre || '') || '—';

  // Asistencia y nota del nivel elegido en Ruta académica.
  let asistPresentes = null, asistTotal = null, asistPct = null;
  const asistenciaVista = registrosAsistenciaNivelSD(asistencia, nivelSeleccionado, codGrupoSeleccionado);
  if (Array.isArray(asistenciaVista)) {
    const asistCurso = asistenciaVista.filter(a => !esAsistenciaIcanSD(a));
    asistTotal     = asistCurso.length;
    asistPresentes = asistCurso.filter(esPresente).length;
    asistPct       = asistTotal ? Math.round((asistPresentes / asistTotal) * 100) : null;
  }

  const notaActiva = notaDeNivel(niveles, nivelSeleccionado);

  // Progreso del módulo / próximos eventos
  let cerradas = 0, totalLecciones = 0, progresoPct = 0;
  let proximas = [];
  let proximaLeccionEvento = null;
  let proximoIcanEvento = null;
  let proximoOralEvento = null;
  let proximoEscritoEvento = null;
  if (Array.isArray(lecciones) && lecciones.length) {
    const seen = new Set();
    const unicas = lecciones.filter(l => seen.has(l.leccion) ? false : (seen.add(l.leccion), true));
    totalLecciones = unicas.length;
    cerradas = unicas.filter(l => String(l.estado || '').toUpperCase() === 'CERRADA').length;
    progresoPct = totalLecciones ? Math.round((cerradas / totalLecciones) * 100) : 0;
    proximas = lecciones
      .filter(l => ['CALCULADA','HOY','PROGRAMADA'].includes(String(l.estado || '').toUpperCase()))
      .filter(l => {
        const f = fechaDeItemSD(l);
        const d = f ? diasEntreSD(f) : null;
        return d == null || d >= 0;
      })
      .sort((a,b) => String(fechaDeItemSD(a)).localeCompare(String(fechaDeItemSD(b))) || Number(extraerLeccionNumSD(a))-Number(extraerLeccionNumSD(b)));
    const firstUpcoming = (pred) => proximas.find(l => pred(l));
    proximaLeccionEvento = buildEventoConsultaSD(firstUpcoming(l => {
      const n = extraerLeccionNumSD(l);
      const t = tipoEventoPorLeccionSD(n, l.tipo || l.TIPO);
      return t === 'LECCION';
    }), 'LECCION');
    proximoIcanEvento = buildEventoConsultaSD(firstUpcoming(l => tipoEventoPorLeccionSD(extraerLeccionNumSD(l), l.tipo || l.TIPO) === 'ICAN'), 'ICAN');
    proximoOralEvento = buildEventoConsultaSD(firstUpcoming(l => tipoEventoPorLeccionSD(extraerLeccionNumSD(l), l.tipo || l.TIPO) === 'EVAL_ORAL'), 'EVAL_ORAL');
    proximoEscritoEvento = buildEventoConsultaSD(firstUpcoming(l => tipoEventoPorLeccionSD(extraerLeccionNumSD(l), l.tipo || l.TIPO) === 'EVAL_ESCRITO'), 'EVAL_ESCRITO');
  }
  if (!proximoIcanEvento) proximoIcanEvento = buildICANEventoDesdeDataSD(icanData);
  const cronoPublicado = Array.isArray(lecciones) && lecciones.length > 0;
  const registroAcademico = buildRegistroAcademicoSD({
    asistenciaRows: asistenciaVista,
    lecciones,
    evaluaciones,
    retroData,
    icanData,
    nivel: nivelSeleccionado,
    codGrupo: codGrupoSeleccionado,
    notaActiva,
    asistPct,
    asistPresentes,
    asistTotal,
  });

  // La ruta siempre muestra los cuatro niveles; los pendientes no desaparecen.
  const nivelesRuta = ['B1','B2','I1','I2'].map(n => {
    const raw = niveles && niveles[n];
    return {
      nivel:n,
      estatus:estatusDeNivelSD(niveles,n),
      nota:notaDeNivel(niveles,n),
      registro: raw && typeof raw === 'object' ? (raw.reg_certificados || raw.cert_num || '') : '',
      grupo: grupoDeNivelSD(niveles,n,codGrupo),
    };
  });

  // STUDENT-ACCESS-CALENDAR-001: el Dashboard se adapta al estado de acceso.
  // Derivado de los datos de getEstudiante (sin fetch extra). Solo cambia la
  // experiencia cuando el estado es DETERMINADO; si no, muestra el dashboard
  // completo de siempre (sin sobre-bloquear).
  const acc = (typeof window.deriveStudentAccess === 'function')
    ? window.deriveStudentAccess(data, { nivel: nivelReal }) : null;
  const accDet = !!(acc && acc.determinado);
  if (accDet && acc.flags.accountOnly) {
    return <DashboardBloqueoMora est={est} nombreCompleto={nombreCompleto} acc={acc}
                                 codGrupo={codGrupo} pendientes={pendientes} onNavigate={go} />;
  }
  if (accDet && !acc.flags.canCalendar && !acc.flags.accountOnly) {
    return <DashboardPreinscrito est={est} nombreCompleto={nombreCompleto} acc={acc}
                                 esConape={esConape} conapeEstado={conapeEstado}
                                 pendientes={pendientes} codGrupo={codGrupo} onNavigate={go} />;
  }
  const matriculaPagadaBanner = accDet && acc.flags.canCalendar && !acc.flags.canMateriales;

  return (
    <div className="campus-d-root" data-screen-label="Estudiante · Mi Campus">
      <CampusExecutiveHeaderD />

      {/* Material obligatorio se conserva íntegro y funcional. */}
      <AntesDeEmpezar codigo={codigo} onNavigate={go} />

      <DatosAcademicosInicio
        academicStatus={data?.academico_conape ? estatusDeNivelSD(niveles,nivelReal) : null}
        est={est}
        grupo={grupo}
        nombreCompleto={nombreCompleto}
        codigo={codigo}
        cedula={cedula}
        codGrupo={codGrupo}
        nivelReal={nivelReal}
        nivelSeleccionado={nivelSeleccionado}
        nivelNombre={nivelNombre}
        libroNivel={NIVEL_LIBRO[nivelSeleccionado]}
        docente={docente}
        horario={horarioCurso}
        programa={programa}
        contactos={contactosEstudiante}
        progresoPct={progresoPct}
        cerradas={cerradas}
        totalLecciones={totalLecciones}
        onNavigate={go}
        expanded={mostrarPanelDatos}
        onReload={reload}
      />

      {/* 3. CONAPE: una sola aparición, únicamente con convenio y respuesta real. */}
      {esConape && conapeEstado && <ConapeBannerDashboardF984 estado={conapeEstado} />}

      {/* 4. Accesos rápidos. */}
      <AccesosRapidosDashboard onNavigate={go} />

      {/* 5. Ruta académica interactiva. */}
      <RutaAcademicaDashboard
        niveles={nivelesRuta}
        nivelActivo={nivelReal}
        nivelSeleccionado={nivelSeleccionado}
        onSelect={setNivelVista}
        academicConape={data?.academico_conape === true}
      />

      {/* 6. Objetivo general y libro del nivel seleccionado. */}
      <ResumenAcademico nivelReal={nivelSeleccionado} programa={programa} />

      {/* Los indicadores se consolidan en el registro compacto para evitar duplicación visual. */}

      {/* 10. Registro académico detallado. */}
      <RegistroNotasAsistenciaCampus
        nivel={nivelSeleccionado}
        summary={registroAcademico.summary}
        rows={registroAcademico.rows}
        nombreCompleto={nombreCompleto}
        codigo={codigo}
        focusRequest={registroFocus}
        program={programa}
      />

      {/* 11. Resumen de próximos eventos con calendario focalizado. */}
      <ProximaAccionCampus
        proximaLeccion={proximaLeccionEvento}
        proximoICAN={proximoIcanEvento}
        proximoOral={proximoOralEvento}
        proximoEscrito={proximoEscritoEvento}
        cronoPublicado={cronoPublicado}
        onFocus={(ev) => setRegistroFocus({ key:ev?.key || '', leccion:ev?.leccion || 0, fecha:ev?.fecha || '', stamp:Date.now() })}
      />

      {/* 12. Tus módulos. Solo módulos operativos o con datos honestos. */}
      <DashSection title="Tu expediente" />
      <div className="grid-mods" style={{ marginBottom:20 }}>
        <ModInfoCurso nivelReal={nivelSeleccionado} codGrupo={codGrupoSeleccionado} grupo={grupo} programa={programa} onNavigate={go} />
        <ModEstadoCuenta pendientes={pendientes} niveles={niveles} esConape={esConape} conapeEstado={conapeEstado} onNavigate={go} />
        <ModCertificados niveles={niveles} onNavigate={go} />
        <ModRetro retroData={retroData} onNavigate={go} />
        {false && esINA && <ModICAN esINA={esINA} icanData={icanData} onNavigate={go} />}{/* F111: hide non-ready I CAN tile for student demo; keep underlying records. */}
      </div>

      {/* 13. Elementos adicionales útiles: bloqueo parcial, verificación y ayuda. */}
      {matriculaPagadaBanner && (
        <div style={{ marginBottom:18, padding:'14px 18px', display:'flex', alignItems:'center', gap:12, flexWrap:'wrap', background:'color-mix(in srgb, var(--an-gold) 12%, white)', border:'1px solid color-mix(in srgb, var(--an-gold) 35%, white)', borderRadius:'var(--r-lg)', color:'#6B4A00' }}>
          <span style={{ fontSize:22 }}>🗓️</span>
          <div style={{ flex:1, minWidth:220, fontSize:13, lineHeight:1.5 }}><strong style={{ color:'var(--an-navy-ink)' }}>{studentDashT("Tu cronograma ya está disponible.")}</strong>{' '}{studentDashT("El material se habilitará cuando se registre la primera cuota del nivel.")}</div>
          <button className="btn btn-ghost" style={{ fontSize:12 }} onClick={() => go('cronograma_grupo')}>{studentDashT("Ver cronograma")} →</button>
        </div>
      )}

      <OrientacionInicialCampus codigo={codigo} nombreCompleto={nombreCompleto} codGrupo={codGrupo}
        nivelReal={nivelReal} docente={docente} horario={horarioCurso} onNavigate={go} />
      <SoportePruebaViva nombreCompleto={nombreCompleto} codGrupo={horarioCurso || sufijoGrupoSD(codGrupo)} />
    </div>
  );
}

function AccInfoRow({ label, value }) {
  if (!value) return null;
  return (
    <div style={{ display:'flex', justifyContent:'space-between', gap:12, padding:'8px 0', borderBottom:'1px solid var(--line)' }}>
      <span style={{ fontSize:12, color:'var(--ink-3)' }}>{label}</span>
      <span style={{ fontSize:13, fontWeight:600, color:'var(--ink)', textAlign:'right' }}>{value}</span>
    </div>
  );
}
function AccDatosPersonales({ est, nombreCompleto, codGrupo }) {
  const cedula  = est.CEDULA || est.NUM_CEDULA || est.cedula || '';
  const codigo  = est.CODIGO || est.REC_M || est.rec_m || '';
  const correo  = est.CORREO || est.EMAIL || est.correo || est.email || '';
  const programa = est.PROGRAMA || '';
  return (
    <div className="card" style={{ padding:'16px 18px' }}>
      <Kicker>Datos personales</Kicker>
      <div style={{ marginTop:8 }}>
        <AccInfoRow label="Nombre" value={nombreCompleto !== '—' ? nombreCompleto : ''} />
        <AccInfoRow label="Cédula" value={cedula} />
        <AccInfoRow label="Código" value={codigo} />
        <AccInfoRow label="Grupo" value={codGrupo} />
        <AccInfoRow label="Correo" value={correo} />
        <AccInfoRow label="Programa" value={programa === 'INA' || programa === 'CON_INA' ? 'Programa INA' : programa ? 'Programa propio' : ''} />
      </div>
      {!cedula && !codigo && !codGrupo && (
        <div style={{ fontSize:12, color:'var(--ink-3)', marginTop:6 }}>Tus datos aparecerán cuando administración complete tu registro.</div>
      )}
    </div>
  );
}

function DashboardPreinscrito({ est, nombreCompleto, acc, esConape, conapeEstado, pendientes, codGrupo, onNavigate }) {
  return (
    <div data-screen-label="Estudiante · Dashboard (preinscrito)">
      <DashHeader title={<>Hola,&nbsp;<em style={{ fontStyle:'italic' }}>{nombreCompleto}</em></>} />

      <div style={{
        marginBottom:18, borderRadius:'var(--r-lg)', overflow:'hidden',
        border:'2px solid var(--an-granate)',
        background:'linear-gradient(135deg, color-mix(in srgb, var(--an-granate) 6%, white) 0%, #FBF8F2 100%)',
        padding:'18px 22px', display:'flex', alignItems:'center', gap:16, flexWrap:'wrap',
      }}>
        <div style={{ width:46, height:46, borderRadius:'50%', background:'var(--an-granate)', color:'white', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontSize:22 }}>⏳</div>
        <div style={{ flex:1, minWidth:240 }}>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--an-granate)' }}>{acc.label}</div>
          <div style={{ fontFamily:'var(--f-serif)', fontSize:21, fontWeight:500, color:'var(--an-navy-ink)', letterSpacing:'-0.02em', lineHeight:1.2, marginTop:2 }}>
            Tu acceso académico está en preparación
          </div>
          <div style={{ fontSize:13, color:'var(--ink-2)', marginTop:4, lineHeight:1.5 }}>{acc.mensaje}</div>
        </div>
      </div>

      <DashSection title="Tu inscripción" hint="Mientras se registra tu matrícula del nivel" />
      <div className="grid-mods" style={{ marginBottom:18 }}>
        <AccDatosPersonales est={est} nombreCompleto={nombreCompleto} codGrupo={codGrupo} />

        <div className="card" style={{ padding:'16px 18px' }}>
          <Kicker>Estado de inscripción</Kicker>
          <div style={{ marginTop:10, display:'inline-flex', alignItems:'center', gap:8, padding:'5px 12px', borderRadius:'var(--r-pill)', background:'color-mix(in srgb, var(--an-granate) 10%, white)', color:'var(--an-granate)', fontSize:12, fontWeight:700 }}>
            <span style={{ width:8, height:8, borderRadius:'50%', background:'var(--an-granate)' }} />
            {acc.label}
          </div>
          <div style={{ fontSize:12.5, color:'var(--ink-2)', marginTop:10, lineHeight:1.5 }}>
            El cronograma académico, la biblioteca y el material se habilitan cuando se registra la matrícula del nivel.
          </div>
        </div>

        <ModEstadoCuenta pendientes={pendientes} esConape={esConape} conapeEstado={conapeEstado} onNavigate={onNavigate} />

        {esConape && conapeEstado && (
          <div className="card" style={{ padding:'16px 18px', background:'linear-gradient(135deg, #1565C0 0%, #0D47A1 100%)', color:'white' }}>
            <div style={{ fontSize:10, opacity:0.8, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase' }}>{studentDashT('Financiamiento CONAPE')}</div>
            <div style={{ fontSize:16, fontWeight:700, marginTop:4 }}>{textoConapeSD(conapeEstado).principal}</div>
            {textoConapeSD(conapeEstado).detalle && <div style={{ fontSize:12, opacity:0.85, marginTop:4 }}>{textoConapeSD(conapeEstado).detalle}</div>}
          </div>
        )}
      </div>

      {typeof window.ContactoAdmin === 'function' && (
        <div className="card" style={{ padding:'14px 18px', display:'flex', alignItems:'center', gap:12, flexWrap:'wrap' }}>
          <div style={{ flex:1, minWidth:220, fontSize:13, color:'var(--ink-2)' }}>
            <strong style={{ color:'var(--ink)' }}>¿Dudas con tu matrícula?</strong> Contactá a administración.
          </div>
          <window.ContactoAdmin est={est} tipo="administracion" hideWhenPending />
        </div>
      )}
    </div>
  );
}

function DashboardBloqueoMora({ est, nombreCompleto, acc, codGrupo, pendientes, onNavigate }) {
  return (
    <div data-screen-label="Estudiante · Dashboard (acceso limitado)">
      <DashHeader title={<>Hola,&nbsp;<em style={{ fontStyle:'italic' }}>{nombreCompleto}</em></>} />

      <div style={{
        marginBottom:18, borderRadius:'var(--r-lg)', overflow:'hidden',
        border:'2px solid #B71C1C',
        background:'linear-gradient(135deg, #FDECEA 0%, #FBF6F4 100%)',
        padding:'20px 24px',
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:16, flexWrap:'wrap' }}>
          <div style={{ width:48, height:48, borderRadius:'50%', background:'#B71C1C', color:'white', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
          </div>
          <div style={{ flex:1, minWidth:240 }}>
            <div style={{ fontSize:11, fontWeight:800, letterSpacing:'0.1em', textTransform:'uppercase', color:'#B71C1C' }}>{acc.label}</div>
            <div style={{ fontFamily:'var(--f-serif)', fontSize:22, fontWeight:500, color:'var(--an-navy-ink)', letterSpacing:'-0.02em', lineHeight:1.2, marginTop:2 }}>
              Tu acceso académico está temporalmente limitado
            </div>
            <div style={{ fontSize:13.5, color:'var(--ink-2)', marginTop:6, lineHeight:1.55 }}>{acc.mensaje}</div>
          </div>
        </div>
        <div style={{ display:'flex', gap:10, marginTop:16, flexWrap:'wrap' }}>
          <button className="btn btn-primary" style={{ background:'#B71C1C', borderColor:'#B71C1C' }} onClick={() => onNavigate('pagos')}>
            Ver estado de cuenta
          </button>
          {typeof window.ContactoAdmin === 'function' && (
            <window.ContactoAdmin est={est} tipo="cobros" hideWhenPending />
          )}
        </div>
      </div>

      <div className="grid-mods" style={{ marginBottom:18 }}>
        <ModEstadoCuenta pendientes={pendientes} esConape={false} conapeEstado={null} onNavigate={onNavigate} />
        <AccDatosPersonales est={est} nombreCompleto={nombreCompleto} codGrupo={codGrupo} />
      </div>

      <div className="card" style={{ padding:'14px 18px', fontSize:12.5, color:'var(--ink-3)', lineHeight:1.55, borderStyle:'dashed' }}>
        El cronograma, la biblioteca, el material, las notas y los exámenes se reactivan automáticamente cuando cancelás al menos una cuota o regularizás tu estado con cobros.
      </div>
    </div>
  );
}


// ─────────────────────────────────────────────────────────────────────────
// F96.5 — Datos a la mano + cumplimiento INA en Mi Campus
// ─────────────────────────────────────────────────────────────────────────

function DatosAcademicosInicio({ academicStatus, est, grupo, nombreCompleto, codigo, cedula, codGrupo, nivelReal, nivelSeleccionado, nivelNombre, libroNivel, docente, horario, programa, contactos, progresoPct, cerradas, totalLecciones, onNavigate, expanded, onReload }) {
  const correoBase = est.CORREO || est.EMAIL || est.Email || est.correo || est.email || '';
  const telefonoBase = est.TEL1 || est.Tel1 || est.TELEFONO1 || est.TELEFONO_1 || est.TELEFONO || est.tel1 || '';
  const fotoInicial = est.FOTO_PERFIL_URL || est.foto_perfil_url || est.FOTO_URL || '';
  const programaFicha = React.useMemo(() => buildProgramaFichaSD(est, grupo, codGrupo, horario), [est, grupo, codGrupo, horario]);

  const contactosIniciales = React.useMemo(() => ({
    correo_principal: contactos?.correo_principal || correoBase || '',
    telefono_principal: contactos?.telefono_principal || telefonoBase || '',
    correos_adicionales: Array.isArray(contactos?.correos_adicionales) ? contactos.correos_adicionales : [],
    telefonos_adicionales: Array.isArray(contactos?.telefonos_adicionales) ? contactos.telefonos_adicionales : [],
  }), [contactos, correoBase, telefonoBase]);

  const [tab, setTab] = React.useState(null);
  const [editando, setEditando] = React.useState(false);
  const [guardando, setGuardando] = React.useState(false);
  const [mensaje, setMensaje] = React.useState(null);
  const [mensajeFoto, setMensajeFoto] = React.useState(null);
  const [subiendoFoto, setSubiendoFoto] = React.useState(false);
  const [cropFile, setCropFile] = React.useState(null);
  const [cedulaVisible, setCedulaVisible] = React.useState(false);
  const [contactosVista, setContactosVista] = React.useState(contactosIniciales);
  const [fotoUrl, setFotoUrl] = React.useState(fotoInicial);
  const fotoInputRef = React.useRef(null);
  const [form, setForm] = React.useState({
    correo_adicional:'', telefono_adicional:'',
    correo_como_principal:false, telefono_como_principal:false,
  });

  React.useEffect(() => { setContactosVista(contactosIniciales); }, [contactosIniciales]);
  React.useEffect(() => { setFotoUrl(fotoInicial); }, [fotoInicial]);

  const rawStatus = String(academicStatus || est.ESTATUS || est.estatus || est.ESTADO || est.estado ||
    est.niveles?.[nivelReal]?.estatus || grupo?.ESTATUS || '').trim().toUpperCase();
  const estadoReal = ['CA','ACTIVO'].includes(rawStatus) ? 'Activo'
    : ['RI','RJ','RET','RETIRADO'].includes(rawStatus) ? 'Retirado'
    : rawStatus === 'APR' ? 'Aprobado'
    : rawStatus === 'REP' ? 'Reprobado'
    : ['PE','PENDIENTE'].includes(rawStatus) ? 'Pendiente' : 'Estado pendiente';
  const programaReal = String(programa || est.PROGRAMA || est.programa || '').trim();
  const nivelVisible = nivelReal ? (NIVEL_NOMBRE[nivelReal] || nivelReal) : 'Nivel pendiente';
  const codigoVisible = String(codigo || est.REC_M || est.rec_m || est.CODIGO || est.codigo || '').trim();
  const ultimosCedula = String(cedula || '').replace(/\D/g,'').slice(-4);
  const cedulaSegura = ultimosCedula ? '•••-•••-'+ultimosCedula : 'Pendiente';
  const grupoLabel = codGrupo || 'Pendiente';
  const initials = (nombreCompleto || 'EE').split(/\s+/).filter(Boolean).slice(0,2).map(w => (w[0]||'')).join('').toUpperCase() || 'EE';

  const programaRows = [
    ['Código', codigoVisible || 'Pendiente'],
    ['Grupo', grupoLabel],
    ['Horario', programaFicha.horario, programaFicha.horasSemanales],
    ['Nivel', nivelReal ? (NIVEL_NOMBRE[nivelReal] || nivelReal) : 'Pendiente'],
    ['Teacher', docente || 'Pendiente'],
    ['Programa', programaReal || 'Programa pendiente', programaFicha.modalidad],
  ];

  const resetEdicion = () => {
    setEditando(false);
    setMensaje(null);
    setForm({ correo_adicional:'', telefono_adicional:'', correo_como_principal:false, telefono_como_principal:false });
  };

  const handleGuardar = async () => {
    const correoNuevo = String(form.correo_adicional || '').trim();
    const telefonoNuevo = String(form.telefono_adicional || '').trim();
    if (!correoNuevo && !telefonoNuevo) {
      setMensaje({ tipo:'err', texto:'Ingresá un correo electrónico adicional, un teléfono adicional o ambos.' });
      return;
    }
    setGuardando(true);
    setMensaje(null);
    try {
      const res = await postStudentDash('actualizarDatosPersonalesEstudiante', {
        codigo,
        correo_adicional: correoNuevo,
        telefono_adicional: telefonoNuevo,
        correo_como_principal: !!form.correo_como_principal,
        telefono_como_principal: !!form.telefono_como_principal,
      });
      if (res?.ok) {
        if (res.contactos) setContactosVista(res.contactos);
        setEditando(false);
        setForm({ correo_adicional:'', telefono_adicional:'', correo_como_principal:false, telefono_como_principal:false });
        setMensaje({ tipo:'ok', texto: res.mensaje || 'Información de contacto actualizada correctamente.' });
        if (onReload) setTimeout(() => onReload(), 350);
      } else {
        setMensaje({ tipo:'err', texto: res?.mensaje || res?.error || 'No se pudieron actualizar los datos.' });
      }
    } catch (err) {
      setMensaje({ tipo:'err', texto: err?.message || 'No se pudieron actualizar los datos.' });
    } finally {
      setGuardando(false);
    }
  };

  const handleFotoSeleccionada = (e) => {
    const file = e.target?.files?.[0];
    if (!file) return;
    e.target.value = '';
    if (!/^image\/(jpeg|png|webp)$/.test(String(file.type || ''))) {
      setMensajeFoto({ tipo:'err', texto:'Seleccioná una foto JPG, PNG o WebP.' });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setMensajeFoto({ tipo:'err', texto:'La imagen supera el máximo permitido de 5 MB.' });
      return;
    }
    setMensajeFoto(null);
    setCropFile(file);
  };
  const handleFotoRecortada = async (payload) => {
    setCropFile(null);
    setSubiendoFoto(true);
    setMensajeFoto(null);
    try {
      const res = await postStudentDash('uploadFotoPerfilEstudiante', {
        codigo,
        archivo_base64:payload.base64,
        archivo_mime:'image/jpeg',
        archivo_nombre:'foto_perfil_640.jpg',
      });
      if (res?.ok) {
        setFotoUrl(res.foto_url || fotoUrl || '');
        setMensajeFoto({ tipo:'ok', texto:res?.mensaje || 'Fotografía actualizada correctamente.' });
        if (onReload) setTimeout(() => onReload(),350);
      } else {
        setMensajeFoto({ tipo:'err', texto:res?.mensaje || res?.error || 'No se pudo actualizar la fotografía.' });
      }
    } catch (err) {
      setMensajeFoto({ tipo:'err', texto:err?.message || 'No se pudo actualizar la fotografía.' });
    } finally {setSubiendoFoto(false);}
  };

  const infoRowStyle = { display:'flex', justifyContent:'space-between', gap:12, fontSize:12.5, padding:'8px 0', borderBottom:'1px solid var(--line)' };
  const itemStyle = { border:'1px solid var(--line)', borderRadius:16, padding:'14px 15px', background:'#fff', minHeight:94 };
  const labelStyle = { fontSize:10, fontWeight:900, letterSpacing:'.12em', textTransform:'uppercase', color:'var(--ink-3)' };
  const valueStyle = { marginTop:7, fontSize:13.5, fontWeight:800, color:'var(--ink)', lineHeight:1.42, wordBreak:'break-word' };
  const subValueStyle = { marginTop:6, fontSize:11.5, fontWeight:700, color:'var(--ink-3)' };
  const panelGridStyle = { display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:12 };
  const inputStyle = { width:'100%', marginTop:7, border:'1px solid var(--line)', borderRadius:12, padding:'10px 11px', fontSize:13, fontWeight:600, color:'var(--ink)', outline:'none', background:'#fff' };
  const checkStyle = { display:'flex', alignItems:'flex-start', gap:8, marginTop:9, fontSize:11.5, lineHeight:1.4, color:'var(--ink-2)', cursor:'pointer' };

  const adicionales = (items, emptyText) => {
    const list = Array.from(new Set((items || []).filter(Boolean)));
    if (!list.length) return <div style={{ marginTop:7, fontSize:11.5, color:'var(--ink-3)' }}>{emptyText}</div>;
    return (
      <div style={{ marginTop:8, display:'flex', gap:6, flexWrap:'wrap' }}>
        {list.map(v => <span key={v} style={{ padding:'5px 8px', borderRadius:999, background:'color-mix(in srgb, var(--an-navy) 7%, white)', color:'var(--an-navy)', fontSize:10.5, fontWeight:750 }}>{v}</span>)}
      </div>
    );
  };

  return (
    <section id="panel-actualizar-datos" className="campus-d-student-section" aria-label={studentDashT('Ficha del estudiante')}>
      <div className="campus-d-intro">
        {window.AcademyIdentityHeader && React.createElement(window.AcademyIdentityHeader,{
          kind:'student',
          photo:(
            <aside className="campus-d-profile-card">
              <input ref={fotoInputRef} type="file" accept="image/jpeg,image/png,image/webp"
                hidden onChange={handleFotoSeleccionada} />
              <button type="button" className="campus-d-photo-button" title={studentDashT(fotoUrl ? 'Cambiar foto' : 'Subir foto')}
                aria-label={studentDashT(fotoUrl ? 'Cambiar foto' : 'Subir foto')} disabled={subiendoFoto}
                onClick={() => fotoInputRef.current?.click()}>
                <img className={fotoUrl ? '' : 'is-placeholder'}
                  src={fotoUrl || 'assets/foto_placeholder.svg'}
                  alt={studentDashT(fotoUrl ? 'Fotografía del estudiante' : 'Sin fotografía')} />
                <span className="campus-d-camera-icon" aria-hidden="true">
                  {window.AcademyCameraIcon && React.createElement(window.AcademyCameraIcon)}
                </span>
              </button>
              <span className="campus-d-photo-hint" role="status">
                {studentDashT(subiendoFoto ? 'Subiendo…' : fotoUrl ? 'Cambiar foto' : 'Subir foto')}
              </span>
            </aside>
          ),
          details:(
            <div className="campus-d-welcome-copy">
              <div className="campus-d-welcome-name">{nombreCompleto || studentDashT('Estudiante')}</div>
              <div className="campus-d-welcome-chips" aria-label={studentDashT('Estado de matrícula')}>
                <span className="campus-d-chip primary">{studentDashT(estadoReal)}</span>
                <span className="campus-d-chip">{codigoVisible ? studentDashT('Código') + ' ' + codigoVisible : studentDashT('Código pendiente')}</span>
                <span className="campus-d-chip">{studentDashT(nivelVisible)}</span>
                <span className="campus-d-chip">{programaReal || studentDashT('Programa pendiente')}</span>
              </div>
              {progresoPct !== null && progresoPct !== undefined && Number.isFinite(Number(progresoPct)) &&
                <div className="academy-id-progress">
                  <span className="academy-id-progress-label">{studentDashT('Avance del nivel')}</span>
                  <ExecutiveProgressRingD pct={progresoPct} cerradas={cerradas} total={totalLecciones} />
                </div>}
            </div>
          )
        })}
      </div>

      {mensajeFoto && (
        <div className={`campus-d-photo-message ${mensajeFoto.tipo === 'ok' ? 'ok' : 'err'}`}>
          {mensajeFoto.texto}
        </div>
      )}

      {cropFile && window.AcademyPhotoCrop && React.createElement(window.AcademyPhotoCrop,{
        file:cropFile,onAccept:handleFotoRecortada,onCancel:()=>setCropFile(null)
      })}
      <div className="campus-d-contact-strip">
        <div className="campus-d-contact-item">
          <div className="campus-d-contact-label">{studentDashT("Correo")}</div>
          <div className="campus-d-contact-value" title={contactosVista.correo_principal || ''}>{contactosVista.correo_principal || 'Pendiente'}</div>
        </div>
        <div className="campus-d-contact-item">
          <div className="campus-d-contact-label">{studentDashT("Teléfono")}</div>
          <div className="campus-d-contact-value">{contactosVista.telefono_principal || 'Pendiente'}</div>
        </div>
        <div className="campus-d-contact-item">
          <div className="campus-d-contact-label">{studentDashT("Cédula")}</div>
          <div className="campus-d-contact-value">
            <span>{cedulaVisible ? (cedula || 'Pendiente') : cedulaSegura}</span>
            <button type="button" className="campus-d-id-toggle" aria-pressed={cedulaVisible}
              onClick={()=>setCedulaVisible(v=>!v)}>{studentDashT(cedulaVisible ? 'Ocultar' : 'Mostrar')}</button>
          </div>
        </div>
        <div className="campus-d-actions">
          <button type="button" className="btn btn-primary" onClick={() => { setTab(tab === 'personal' ? null : 'personal'); setEditando(false); setMensaje(null); }}>
            {studentDashT('ACTUALIZAR DATOS')}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => { setTab(tab === 'programa' ? null : 'programa'); setEditando(false); setMensaje(null); }}>
            {studentDashT('DATOS DEL PROGRAMA')}
          </button>
        </div>
      </div>

      {tab === 'personal' && (
        <section className="campus-d-panel" aria-label={studentDashT('Datos personales')}>
          <div style={{ display:'flex', justifyContent:'space-between', gap:12, flexWrap:'wrap', alignItems:'center', marginBottom:12 }}>
            <div>
              <div style={{ fontSize:10, fontWeight:900, letterSpacing:'.12em', textTransform:'uppercase', color:'var(--an-navy)' }}>{studentDashT('Datos personales')}</div>
              <div style={{ fontSize:11.5, color:'var(--ink-3)', marginTop:3 }}>{studentDashT('Podés actualizar correo electrónico, teléfono y fotografía.')}</div>
            </div>
            <div style={{ display:'flex', gap:8, flexWrap:'wrap', alignItems:'center' }}>
              {!editando ? (
                <button className="btn btn-primary" type="button" style={{ fontSize:11 }} onClick={() => { setEditando(true); setMensaje(null); }}>{studentDashT('Editar contacto')}</button>
              ) : (
                <>
                  <button className="btn btn-primary" type="button" style={{ fontSize:11 }} onClick={handleGuardar} disabled={guardando}>{studentDashT(guardando ? 'Guardando…' : 'Guardar cambios')}</button>
                  <button className="btn btn-ghost" type="button" style={{ fontSize:11 }} onClick={resetEdicion} disabled={guardando}>{studentDashT('Cancelar')}</button>
                </>
              )}
            </div>
          </div>

          <div className="campus-d-panel-grid">
            <div className="campus-d-panel-item">
              <div style={labelStyle}>{studentDashT('Nombre completo')}</div>
              <div style={valueStyle}>{nombreCompleto || 'Pendiente'}</div>
            </div>
            <div className="campus-d-panel-item">
              <div style={labelStyle}>{studentDashT('Cédula')}</div>
              <div style={valueStyle}>{cedulaVisible ? (cedula || 'Pendiente') : cedulaSegura}</div>
            </div>
            <div className="campus-d-panel-item">
              <div style={labelStyle}>{studentDashT('Correo electrónico actual')}</div>
              <div style={{ ...valueStyle, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis', wordBreak:'normal', fontSize:12.25 }}>{contactosVista.correo_principal || 'Pendiente'}</div>
              {adicionales(contactosVista.correos_adicionales, studentDashT('No hay correos adicionales registrados.'))}
              {editando && (
                <div style={{ marginTop:10, paddingTop:10, borderTop:'1px dashed var(--line)' }}>
                  <label style={labelStyle} htmlFor="correo-adicional-estudiante">{studentDashT('Correo electrónico adicional')}</label>
                  <input id="correo-adicional-estudiante" type="email" value={form.correo_adicional} onChange={e => setForm(prev => ({ ...prev, correo_adicional:e.target.value, correo_como_principal:e.target.value ? prev.correo_como_principal : false }))} placeholder="nuevo@correo.com" style={inputStyle} />
                  <label style={{ ...checkStyle, opacity:form.correo_adicional ? 1 : .55 }}>
                    <input type="checkbox" checked={!!form.correo_como_principal} disabled={!form.correo_adicional} onChange={e => setForm(prev => ({ ...prev, correo_como_principal:e.target.checked }))} />
                    <span><strong>{studentDashT('Elegir como correo principal.')}</strong> {studentDashT('El correo actual se conserva como adicional.')}</span>
                  </label>
                </div>
              )}
            </div>
            <div className="campus-d-panel-item">
              <div style={labelStyle}>{studentDashT('Teléfono actual')}</div>
              <div style={valueStyle}>{contactosVista.telefono_principal || 'Pendiente'}</div>
              {adicionales(contactosVista.telefonos_adicionales, studentDashT('No hay teléfonos adicionales registrados.'))}
              {editando && (
                <div style={{ marginTop:10, paddingTop:10, borderTop:'1px dashed var(--line)' }}>
                  <label style={labelStyle} htmlFor="telefono-adicional-estudiante">{studentDashT('Teléfono adicional')}</label>
                  <input id="telefono-adicional-estudiante" type="tel" value={form.telefono_adicional} onChange={e => setForm(prev => ({ ...prev, telefono_adicional:e.target.value, telefono_como_principal:e.target.value ? prev.telefono_como_principal : false }))} placeholder="8888-8888" style={inputStyle} />
                  <label style={{ ...checkStyle, opacity:form.telefono_adicional ? 1 : .55 }}>
                    <input type="checkbox" checked={!!form.telefono_como_principal} disabled={!form.telefono_adicional} onChange={e => setForm(prev => ({ ...prev, telefono_como_principal:e.target.checked }))} />
                    <span><strong>{studentDashT('Elegir como teléfono principal.')}</strong> {studentDashT('El teléfono actual se conserva como adicional.')}</span>
                  </label>
                </div>
              )}
            </div>
          </div>

          {mensaje && (
            <div style={{ marginTop:12, padding:'10px 12px', borderRadius:4, border:`1px solid ${mensaje.tipo==='ok' ? 'color-mix(in srgb, var(--ok) 35%, white)' : 'color-mix(in srgb, var(--danger) 35%, white)'}`, background:mensaje.tipo==='ok' ? 'color-mix(in srgb, var(--ok) 8%, white)' : 'color-mix(in srgb, var(--danger) 8%, white)', color:mensaje.tipo==='ok' ? '#25683B' : '#9C2F2F', fontSize:11.5, lineHeight:1.5 }}>
              {mensaje.texto}
            </div>
          )}
        </section>
      )}

      {tab === 'programa' && (
        <section className="campus-d-panel" aria-label={studentDashT('Datos del programa')}>
          <div style={{ marginBottom:12, fontSize:10, fontWeight:900, letterSpacing:'.12em', textTransform:'uppercase', color:'var(--an-navy)' }}>{studentDashT('Datos del programa')}</div>
          <div className="campus-d-panel-grid">
            {programaRows.map(([label, value, sub]) => (
              <div key={label} className="campus-d-panel-item">
                <div style={labelStyle}>{studentDashT(label)}</div>
                <div style={valueStyle}>{value}</div>
                {sub ? <div style={subValueStyle}>{sub}</div> : null}
              </div>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}

function OrientacionInicialCampus({ codigo, nombreCompleto, codGrupo, nivelReal, docente, horario, onNavigate }) {
  const KEY = 'an_orientacion_inicial_v2_' + (codigo || 'anon');
  const [cerrado, setCerrado] = React.useState(() => {
    try { return localStorage.getItem(KEY) === '1'; } catch (_) { return false; }
  });
  if (cerrado) return null;
  const confirmar = () => {
    setCerrado(true);
    try { localStorage.setItem(KEY, '1'); } catch (_) {}
  };
  const datoStyle = { padding:'10px 12px', border:'1px solid var(--line)', borderRadius:12, background:'#fff' };
  const labelStyle = { fontSize:9.5, fontWeight:900, letterSpacing:'.12em', textTransform:'uppercase', color:'var(--ink-3)' };
  const valueStyle = { marginTop:3, fontSize:12.5, fontWeight:850, color:'var(--ink)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' };
  return (
    <section className="card" style={{ padding:0, marginBottom:18, overflow:'hidden', border:'2px solid color-mix(in srgb, var(--an-gold) 55%, white)' }} aria-label={studentDashT('Orientación inicial del campus')}>
      <div style={{ padding:'16px 20px', background:'linear-gradient(135deg, color-mix(in srgb, var(--an-gold) 16%, white), #fff)', borderBottom:'1px solid var(--line)' }}>
        <div style={{ fontSize:10.5, fontWeight:900, letterSpacing:'.14em', textTransform:'uppercase', color:'#7A4E00' }}>{studentDashT('Primer ingreso · orientación obligatoria')}</div>
        <div style={{ fontFamily:'var(--f-serif)', fontSize:22, fontWeight:600, color:'var(--an-navy-ink)', marginTop:2 }}>{studentDashT('Antes de avanzar, verificá tus datos')}</div>
        <div style={{ fontSize:12.5, color:'var(--ink-3)', lineHeight:1.5, marginTop:4 }}>
          {studentDashT('El Campus inicia en Mi Campus para que tengás a mano tu información académica, horario, grupo y material de lectura obligatorio solicitado para el programa. Esta guía aparece en el primer ingreso de este equipo y queda disponible desde el material del programa.')}
        </div>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:10, padding:16, background:'color-mix(in srgb, var(--bg-deep) 30%, white)' }}>
        <div style={datoStyle}><div style={labelStyle}>{studentDashT('Estudiante')}</div><div style={valueStyle}>{nombreCompleto || 'Pendiente'}</div></div>
        <div style={datoStyle}><div style={labelStyle}>{studentDashT('Grupo y horario')}</div><div style={valueStyle}>{horario || (sufijoGrupoSD(codGrupo) ? 'Grupo ' + sufijoGrupoSD(codGrupo) : 'Pendiente')}</div></div>
        <div style={datoStyle}><div style={labelStyle}>{studentDashT('Nivel')}</div><div style={valueStyle}>{nivelReal ? (NIVEL_NOMBRE[nivelReal] || nivelReal) : 'Pendiente'}</div></div>
        <div style={datoStyle}><div style={labelStyle}>Teacher</div><div style={valueStyle}>{docente || 'Pendiente'}</div></div>
        <div style={datoStyle}><div style={labelStyle}>{studentDashT('Horario')}</div><div style={valueStyle}>{horario || 'Pendiente'}</div></div>
      </div>
      <div style={{ padding:'14px 16px', display:'flex', gap:10, flexWrap:'wrap', alignItems:'center', justifyContent:'space-between', background:'#fff' }}>
        <div style={{ fontSize:12, color:'var(--ink-3)', lineHeight:1.45, maxWidth:620 }}>
          <strong style={{ color:'var(--ink)' }}>{studentDashT('Checklist inicial:')}</strong> {studentDashT('Verificá tus datos, abrí el material obligatorio y guardá esta información. Si algo no coincide con tu grupo real, reportalo antes de hacer exámenes o registrar asistencia.')}
        </div>
        <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
          <button className="btn btn-ghost" type="button" onClick={() => onNavigate && onNavigate('info_programa')}>{studentDashT('Ver material obligatorio')}</button>
          <button className="btn btn-primary" type="button" onClick={confirmar}>{studentDashT('Mis datos están a la mano')}</button>
        </div>
      </div>
    </section>
  );
}




function RegistroNotasAsistenciaCampus({ nivel, summary, rows, nombreCompleto, codigo, focusRequest, program }) {
  const showICAN = Number(summary?.ican || 0) > 0;
  const list = Array.isArray(rows) ? rows.filter(r => showICAN || r.kind !== 'ICAN') : [];
  const scrollRef = React.useRef(null);
  const positionedRef = React.useRef('');
  const [visibleRange, setVisibleRange] = React.useState({ start:0, end:0 });

  const todayIso = fechaHoyAcademiaF111();
  const nextIndex = React.useMemo(() => {
    const upcoming = list.findIndex(r => r.isLesson && r.fecha && r.fecha >= todayIso && String(r.estado || '').toUpperCase() !== 'CERRADA');
    if (upcoming >= 0) return upcoming;
    const pending = list.findIndex(r => r.isLesson && String(r.estado || '').toUpperCase() !== 'CERRADA');
    if (pending >= 0) return pending;
    const lastLesson = list.map((r,i) => r.isLesson ? i : -1).filter(i => i >= 0).pop();
    return lastLesson == null ? 0 : lastLesson;
  }, [list, todayIso]);

  const requestedIndex = React.useMemo(() => {
    if (!focusRequest) return -1;
    if (focusRequest.key) {
      const byKey = list.findIndex(r => String(r.key) === String(focusRequest.key));
      if (byKey >= 0) return byKey;
    }
    if (focusRequest.leccion) {
      const byLesson = list.findIndex(r => Number(r.leccion) === Number(focusRequest.leccion));
      if (byLesson >= 0) return byLesson;
    }
    if (focusRequest.fecha) {
      const byDate = list.findIndex(r => String(r.fecha || '') === String(focusRequest.fecha));
      if (byDate >= 0) return byDate;
    }
    return -1;
  }, [focusRequest, list]);

  const activeIndex = requestedIndex >= 0 ? requestedIndex : nextIndex;
  const activeRow = list[activeIndex] || null;

  const updateRange = React.useCallback(() => {
    const box = scrollRef.current;
    if (!box || !list.length) return;
    const mobile = box.clientWidth <= 620;
    const leftW = mobile ? 78 : 182;
    const colW = mobile ? 96 : 138;
    const usable = Math.max(colW, box.clientWidth - leftW);
    const start = Math.min(list.length - 1, Math.max(0, Math.floor(box.scrollLeft / colW)));
    const count = Math.max(1, Math.floor(usable / colW));
    setVisibleRange({ start:start + 1, end:Math.min(list.length, start + count) });
  }, [list.length]);

  React.useEffect(() => {
    const box = scrollRef.current;
    if (!box || !list.length || activeIndex < 0) return;
    const requestKey = focusRequest?.stamp || `${nivel}|${activeRow?.key || activeIndex}|${list.length}`;
    if (!focusRequest && positionedRef.current === requestKey) return;
    positionedRef.current = requestKey;
    requestAnimationFrame(() => {
      const mobile = box.clientWidth <= 620;
      const leftW = mobile ? 78 : 182;
      const col = box.querySelector('.campus-d-lesson-column');
      const colW = col?.offsetWidth || (mobile ? 96 : 138);
      const actualX = leftW + Math.max(0, activeIndex) * colW;
      // Igual que el cuaderno docente: la lección objetivo queda en la
      // penúltima posición visible y permanece una lección más adelante.
      const targetX = Math.max(leftW, box.clientWidth - (2 * colW));
      box.scrollTo({ left:Math.max(0, actualX - targetX), behavior:focusRequest ? 'smooth' : 'auto' });
      setTimeout(updateRange, focusRequest ? 380 : 30);
    });
  }, [nivel, activeIndex, activeRow?.key, list.length, focusRequest?.stamp, updateRange]);

  React.useEffect(() => {
    const box = scrollRef.current;
    if (!box) return;
    updateRange();
    const onScroll = () => updateRange();
    const onResize = () => updateRange();
    box.addEventListener('scroll', onScroll, { passive:true });
    window.addEventListener('resize', onResize);
    return () => {
      box.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [updateRange]);

  const scrollByBlock = (dir) => {
    const box = scrollRef.current;
    if (!box) return;
    const mobile = box.clientWidth <= 620;
    box.scrollBy({ left:dir * (mobile ? 288 : 828), behavior:'smooth' });
  };

  // Attendance "Tarde" means Late, never the Afternoon class shift.
  const studentAttendanceUiLabel = value => {
    if (window.AN_I18N?.getLang?.() !== 'en') return value;
    return {'Pres.':'Present','Tarde':'Late','Aus.':'Absent','Just.':'Excused','Reg.':'Recorded','Prog.':'Scheduled','Pend.':'Pending'}[value]
      || studentDashT(value);
  };
  const attendanceMeta = (label) => {
    const v = String(label || '').toLowerCase();
    if (v.includes('presente')) return { short:'Pres.', color:'#2E7D32' };
    if (v.includes('tard')) return { short:'Tarde', color:'#C67100' };
    if (v.includes('ausente')) return { short:'Aus.', color:'#B3261E' };
    if (v.includes('just')) return { short:'Just.', color:'#002F6C' };
    if (v.includes('registrada')) return { short:'Reg.', color:'#002F6C' };
    if (v.includes('program')) return { short:'Prog.', color:'#6B7280' };
    if (v.includes('pendiente')) return { short:'Pend.', color:'#6B7280' };
    return { short:label || '—', color:'#6B7280' };
  };
  const typeMeta = (row) => {
    const kind = String(row?.kind || '').toUpperCase();
    if (kind === 'PROGRESS_CHECK') return { label:'P. Check', cls:'progress' };
    if (kind === 'EVAL_ORAL') return { label:'Oral', cls:'oral' };
    if (kind === 'EVAL_ESCRITO') return { label:'Escrito', cls:'written' };
    if (kind === 'ICAN') return { label:'I CAN', cls:'ican' };
    return { label:'Lección', cls:'lesson' };
  };

  const summaryRows = [
    { label:'Asistencia', value:summary?.asistenciaPct != null ? `${summary.asistenciaPct}%` : '—' },
    { label:'Nota acumulada', value:summary?.note != null ? `${summary.note}` : '—', suffix:summary?.note != null ? '/100' : '' },
    { label:'Evaluaciones', value:summary?.evaluations != null ? String(summary.evaluations) : '0' },
    { label:'Comentarios', value:summary?.comments != null ? String(summary.comments) : '0', extra:true },
  ];
  if (showICAN) summaryRows.push({ label:'I CAN', value:String(summary?.ican || 0), extra:true });

  return (
    <section id="registro-notas-asistencia" className="campus-d-gradebook" aria-label={studentDashT("Registro de notas y asistencia")}>
      <div className="campus-d-gradebook-head">
        <div>
          <div className="campus-d-gradebook-title">{studentDashT('Registro de notas y asistencia')}</div>
          <div className="campus-d-gradebook-sub">{studentDashT('Las 32 lecciones permanecen en un único calendario movible. La próxima se marca en azul y queda en la penúltima posición visible.')}</div>
        </div>
        <div className="campus-d-gradebook-nav">
          <span className="campus-d-gradebook-range">{visibleRange.start || 0}–{visibleRange.end || 0} {studentDashT('de')} {list.length}</span>
          <button className="campus-d-arrow" type="button" onClick={() => scrollByBlock(-1)} disabled={!list.length} aria-label={studentDashT("Ver lecciones anteriores")}>←</button>
          <button className="campus-d-arrow" type="button" onClick={() => scrollByBlock(1)} disabled={!list.length} aria-label={studentDashT("Ver siguientes lecciones")}>→</button>
        </div>
      </div>

      {window.F111AttendanceLimit&&React.createElement(window.F111AttendanceLimit.Panel,{
        rows:list,program,label:studentDashT('Tu límite de ausencias del nivel')+' '+(nivel||studentDashT('actual'))
      })}
      <div className="campus-d-gradebook-body">
        <div ref={scrollRef} className="campus-d-ledger">
          {list.length ? (
            <div className="campus-d-ledger-inner">
              <div className="campus-d-ledger-labels">
                <div className="campus-d-ledger-student">
                  <div className="campus-d-ledger-student-name">{nombreCompleto || 'Estudiante'}</div>
                  <div className="campus-d-ledger-student-meta">{codigo ? studentDashT('Código')+' '+codigo : studentDashT('Código pendiente')} · {studentDashT('Nivel')} {nivel || '—'}</div>
                </div>
                <div className="campus-d-ledger-row-label attendance">{studentDashT('Asistencia')}</div>
                <div className="campus-d-ledger-row-label comment">{studentDashT('Comentario')}</div>
                <div className="campus-d-ledger-row-label grade">{studentDashT('Nota')}</div>
              </div>

              {list.map((row, idx) => {
                const type = typeMeta(row);
                const attendance = attendanceMeta(row.asistencia);
                const isActive = idx === activeIndex;
                const isNext = idx === nextIndex;
                return (
                  <div className={`campus-d-lesson-column ${isActive ? 'is-active' : ''} ${focusRequest && isActive ? 'is-focused' : ''}`} key={row.key || `${row.fecha}-${row.actividad}-${idx}`}>
                    <div className="campus-d-lesson-head">
                      <div className="campus-d-lesson-date">{row.fecha ? fmtFechaCorta(row.fecha) : studentDashT('Fecha pendiente')}</div>
                      <div className="campus-d-lesson-label">{row.actividad || studentDashT('Actividad')}</div>
                      <span className={`campus-d-type-tag ${type.cls}`}>{studentDashT(type.label)}</span>
                      {isActive ? <div className="campus-d-active-lesson-label">{studentDashT(focusRequest ? 'ENCONTRADA' : (isNext ? 'PRÓXIMA' : 'ACTIVA'))}</div> : null}
                    </div>
                    <div className="campus-d-lesson-attendance">
                      <span className="campus-d-attendance" style={{ color:attendance.color }}>
                        <i className="campus-d-attendance-dot" />{studentAttendanceUiLabel(attendance.short)}
                      </span>
                    </div>
                    <div className="campus-d-lesson-comment">
                      <div className="campus-d-comment-text" title={row.comentario || ''}>{row.comentario || '—'}</div>
                    </div>
                    <div className={`campus-d-lesson-grade ${row.nota ? '' : 'empty'}`}>{row.nota || '—'}</div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="campus-d-gradebook-empty">{studentDashT('Todavía no hay registros visibles de asistencia o calificaciones para este nivel.')}</div>
          )}
        </div>

        <aside className="campus-d-summary" aria-label={studentDashT("Resumen del nivel")}>
          <div className="campus-d-summary-title">{studentDashT('Resumen')} · {nivel || studentDashT('Nivel')}</div>
          {summaryRows.map(item => (
            <div className={`campus-d-summary-row ${item.extra ? 'extra' : ''}`} key={item.label}>
              <span className="campus-d-summary-label">{studentDashT(item.label)}</span>
              <span className="campus-d-summary-value">{item.value}{item.suffix ? <small>{item.suffix}</small> : null}</span>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}

function ProximaAccionCampus({ proximaLeccion, proximoICAN, proximoOral, proximoEscrito, onFocus }) {
  const items = [
    ['leccion', { title:'Próxima lección', data:proximaLeccion }],
    ['ican',    { title:'Próximo I CAN', data:proximoICAN, hidden:!proximoICAN }],
    ['escrito', { title:'Próximo examen escrito', data:proximoEscrito }],
    ['oral',    { title:'Próximo examen oral', data:proximoOral }],
  ].filter(([, meta]) => !meta.hidden);
  const [selected, setSelected] = React.useState('');

  React.useEffect(() => {
    if (selected && !items.some(([key, meta]) => key === selected && meta.data)) setSelected('');
  }, [selected, proximaLeccion, proximoICAN, proximoOral, proximoEscrito]);

  const focusEvent = (key, ev) => {
    if (!ev) return;
    setSelected(key);
    if (onFocus) onFocus(ev);
    setTimeout(() => document.getElementById('registro-notas-asistencia')?.scrollIntoView({ behavior:'smooth', block:'center' }), 60);
  };

  return (
    <section className="campus-d-events" aria-label={studentDashT("Resumen de próximos eventos")}>
      <div className="campus-d-events-head">{studentDashT('Próximos eventos')}</div>
      <div className={`campus-d-event-grid ${items.length <= 3 ? 'cols-3' : 'cols-4'}`}>
        {items.map(([key, meta]) => {
          const ev = meta.data;
          return (
            <button
              type="button"
              className={`campus-d-event-card simple ${selected === key ? 'active' : ''}`}
              key={key}
              disabled={!ev}
              onClick={() => focusEvent(key, ev)}
            >
              <span className="campus-d-event-title only">{studentDashT(meta.title)}</span>
              <span className="campus-d-event-action pill">{studentDashT('Buscar')}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function SoportePruebaViva({ nombreCompleto, codGrupo }) {
  const waUrl = 'https://wa.me/50686860097?text=' + encodeURIComponent('Hola, necesito soporte técnico con el Campus Virtual. Mi nombre es ' + (nombreCompleto || 'estudiante') + (codGrupo ? ' y mi grupo es ' + codGrupo + '.' : '.'));
  return (
    <section className="card" style={{ padding:'14px 18px', marginBottom:18, border:'1px solid color-mix(in srgb, var(--an-navy) 16%, white)', background:'linear-gradient(135deg, color-mix(in srgb, var(--an-navy) 5%, white), #fff)' }} aria-label={studentDashT('Soporte técnico')}>
      <div style={{ display:'flex', gap:12, alignItems:'center', flexWrap:'wrap' }}>
        <div style={{ width:38, height:38, borderRadius:12, background:'color-mix(in srgb, var(--an-navy) 12%, white)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:20 }}>🛠️</div>
        <div style={{ flex:1, minWidth:240 }}>
          <div style={{ fontSize:12, fontWeight:900, letterSpacing:'.12em', textTransform:'uppercase', color:'var(--an-navy)' }}>{studentDashT('Soporte técnico')}</div>
          <div style={{ fontSize:12.5, color:'var(--ink-2)', marginTop:3, lineHeight:1.5 }}>
            {studentDashT('Si tenés problemas de acceso, carga, exámenes o visualización, escribí directamente al soporte técnico por WhatsApp.')}
          </div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:10, flexWrap:'wrap' }}>
          <button className="btn btn-primary" type="button" style={{ fontSize:12.5 }} onClick={() => window.open(waUrl, '_blank', 'noopener')}>WhatsApp 8686-0097</button>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// F95.0 — Ruta académica interactiva y accesos rápidos fusionados en Mi Campus
// ─────────────────────────────────────────────────────────────────────────
function RutaAcademicaDashboard({ niveles, nivelActivo, nivelSeleccionado, onSelect, academicConape }) {
  const STATUS = { CA:'Cursando', APR:'Aprobado', CNV:'Convalidado', PE:'Pendiente', RPB:'Reprobado', REP:'Reprobado' };
  return (
    <section className="card" style={{ padding:0, marginBottom:18, overflow:'hidden' }} aria-label={studentDashT("Ruta académica")}>
      <div style={{ padding:'16px 20px', borderBottom:'1px solid var(--line)' }}>
        <div style={{ fontFamily:'var(--f-serif)', fontSize:20, fontWeight:600, color:'var(--an-navy-ink)' }}>{studentDashT("Ruta académica")}</div>
        <div style={{ fontSize:12, color:'var(--ink-3)', marginTop:2 }}>{studentDashT("Tocá un nivel para consultar su objetivo, nota, asistencia y calendario.")}</div>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))', gap:12, padding:16 }}>
        {(niveles || []).map(item => {
          const n=item.nivel, est=String(item.estatus||'PE').toUpperCase();
          const selected=n===nivelSeleccionado, active=n===nivelActivo;
          const locked=academicConape&&est==="PE";
          const color=NIVEL_COLOR[n] || 'var(--an-navy)';
          const pct=['APR','CNV'].includes(est)?100:est==='CA'?55:['RPB','REP'].includes(est)?100:locked?0:8;
          return (
            <button key={n} type="button" disabled={locked} onClick={()=>!locked && onSelect && onSelect(n)} aria-pressed={selected}
              style={{ appearance:'none', textAlign:'left', cursor:'pointer', fontFamily:'inherit', border:`2px solid ${selected?color:'var(--line)'}`, borderRadius:16, padding:14, background:selected?`color-mix(in srgb, ${color} 8%, white)`:'#fff', boxShadow:selected?'0 10px 24px rgba(0,30,71,.08)':'none', transition:'transform .16s ease,border-color .16s ease', minWidth:0 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', gap:8 }}>
                <strong style={{ color, fontSize:17, fontFamily:'var(--f-mono)' }}>{n}</strong>
                <span style={{ fontSize:9.5, fontWeight:900, color:['APR','CNV'].includes(est)?'var(--ok)':est==='CA'?'var(--an-navy)':est==='RPB'||est==='REP'?'var(--danger)':'var(--ink-3)', textTransform:'uppercase' }}>{active?studentDashT('ACTUAL')+' · ':''}{studentDashT(STATUS[est]||est)}</span>
              </div>
              <div style={{ fontSize:12, color:'var(--ink-2)', marginTop:5 }}>{studentDashT(NIVEL_NOMBRE[n])}</div>
              <div style={{ height:7, borderRadius:999, background:'var(--line)', overflow:'hidden', marginTop:12 }}><div style={{ width:`${pct}%`, height:'100%', background:color }} /></div>
              <div style={{ fontSize:12, color:'var(--ink-2)', marginTop:9 }}>{studentDashT('Nota:')} <strong>{item.nota != null ? item.nota : '—'}</strong></div>
              <div style={{ fontSize:10.5, color:'var(--ink-3)', marginTop:4, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
                {item.registro ? studentDashT('Certificado:')+' '+item.registro : (['APR','CNV'].includes(est) ? studentDashT('Certificado: sin registro oficial') : studentDashT('Certificado: no aplica aún'))}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function AccesosRapidosDashboard({ onNavigate }) {
  const translate = value => window.AN_I18N?.t(value) || value;
  const items = [
    ['cronograma_grupo',translate('Cronograma'),'🗓️',translate('Mi curso')],
    ['materiales',translate('Materiales'),'📚',translate('Mi curso')],
    ['examenes',translate('Evaluaciones'),'📝',translate('Próximas y activas')],
    ['notas',translate('Resultados'),'📊',translate('Notas y retroalimentación')],
  ];
  return (
    <section className="card" style={{ padding:0, marginBottom:18, overflow:'hidden' }} aria-label={translate("Accesos rápidos")}>
      <div style={{ padding:'16px 20px', borderBottom:'1px solid var(--line)' }}>
        <div style={{ fontFamily:'var(--f-serif)', fontSize:20, fontWeight:600, color:'var(--an-navy-ink)' }}>{translate("Entradas principales")}</div>

      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(165px,1fr))', gap:12, padding:16 }}>
        {items.map(([view,label,icon,hint])=><button key={view} type="button" onClick={()=>onNavigate && onNavigate(view)} style={{ minHeight:86, border:'1.5px solid var(--an-granate)', background:'linear-gradient(135deg, color-mix(in srgb, var(--an-granate) 7%, white), #fff)', borderRadius:16, padding:'13px 12px', cursor:'pointer', fontFamily:'inherit', display:'flex', alignItems:'center', gap:11, textAlign:'left' }}><span aria-hidden="true" style={{ fontSize:25 }}>{icon}</span><span style={{ display:'flex', flexDirection:'column', gap:2 }}><span style={{ fontSize:13, fontWeight:900, color:'var(--ink)' }}>{label}</span><span style={{ fontSize:10.5, color:'var(--ink-3)', fontWeight:700 }}>{hint}</span></span></button>)}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Documento privado del estudiante — siempre entrega la versión firmada más reciente.
// ─────────────────────────────────────────────────────────────────────────
async function _studentDashboardSignedEnrollmentPdf_() {
  const token = window.getSessionToken ? window.getSessionToken() : '';
  const url = window.APPS_SCRIPT_URL;
  if (!token || !url) return { ok:false, error:'sesion_no_disponible' };

  const res = await fetch(`${url}?fn=descargarMatriculaFirmadaPrivada`, {
    method:'POST',
    headers:{ 'Content-Type':'text/plain;charset=utf-8' },
    body:JSON.stringify({ fn:'descargarMatriculaFirmadaPrivada', token }),
  });
  const r = await res.json();
  if (!r?.ok) return r || { ok:false, error:'respuesta_no_disponible' };
  if (String(r.mime_type || '').toLowerCase() !== 'application/pdf') return { ok:false, error:'pdf_no_disponible' };

  const base64 = String(r.data_base64 || '').replace(/\s+/g, '');
  if (!base64) return { ok:false, error:'pdf_no_disponible' };
  let binary;
  try { binary = window.atob(base64); }
  catch (_) { return { ok:false, error:'pdf_no_disponible' }; }

  const bytes = new Uint8Array(binary.length);
  for (let i=0; i<binary.length; i++) bytes[i] = binary.charCodeAt(i);
  const expectedSize = Number(r.size_bytes || 0);
  if (!bytes.length || bytes.length > 9 * 1024 * 1024 || (expectedSize > 0 && expectedSize !== bytes.length)) {
    return { ok:false, error:'pdf_no_disponible' };
  }
  if (!(bytes[0] === 37 && bytes[1] === 80 && bytes[2] === 68 && bytes[3] === 70 && bytes[4] === 45)) {
    return { ok:false, error:'pdf_no_disponible' };
  }

  const expectedHash = String(r.sha256 || '').trim().toLowerCase();
  if (expectedHash && window.crypto?.subtle) {
    const digest = await window.crypto.subtle.digest('SHA-256', bytes);
    const digestHex = Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
    if (digestHex !== expectedHash) return { ok:false, error:'pdf_no_disponible' };
  }

  return {
    ok:true,
    nombre:String(r.nombre || 'matricula_firmada.pdf'),
    blob:new Blob([bytes], { type:'application/pdf' }),
  };
}

// ─────────────────────────────────────────────────────────────────────────
// Bloque obligatorio — Antes de empezar tu programa (6 recuadros, colapsable)
// ─────────────────────────────────────────────────────────────────────────
function AntesDeEmpezar({ codigo, onNavigate }) {
  const KEY = 'an_antes_oculto_' + (codigo || 'anon');
  const [oculto, setOculto] = React.useState(() => {
    try { return localStorage.getItem(KEY) === '1'; } catch { return false; }
  });
  // F111: Mandatory onboarding UI follows EN/ES from the first entry.
  // Document contents and local review/hide state remain unchanged.
  const textForRequired = label => studentDashT(label);
  const [signedBusy, setSignedBusy] = React.useState(false);
  const [signedError, setSignedError] = React.useState('');

  const abrirInscripcionFirmada = async () => {
    if (signedBusy) return;
    setSignedBusy(true);
    setSignedError('');
    const preview = window.open('', '_blank');
    if (preview) {
      try {
        preview.opener = null;
        preview.document.title = textForRequired('Verificando inscripción firmada…');
        preview.document.body.innerHTML = '<p style="font-family:system-ui;padding:24px"></p>';
        preview.document.body.querySelector('p').textContent = textForRequired('Verificando inscripción firmada…');
      } catch (_) {}
    }
    try {
      const r = await _studentDashboardSignedEnrollmentPdf_();
      if (!r?.ok || !r.blob) {
        const noFile = String(r?.error || '') === 'sin_pdf_firmado';
        throw new Error(noFile
          ? 'Tu inscripción firmada todavía no está disponible. Cuando Administración cargue la versión firmada, aparecerá aquí.'
          : 'No se pudo abrir tu inscripción firmada. Intentá de nuevo.');
      }
      const objectUrl = URL.createObjectURL(r.blob);
      if (preview && !preview.closed) preview.location.replace(objectUrl);
      else {
        const a = document.createElement('a');
        a.href = objectUrl;
        a.download = r.nombre || 'matricula_firmada.pdf';
        document.body.appendChild(a);
        a.click();
        a.remove();
      }
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 120000);
    } catch (e) {
      try { if (preview && !preview.closed) preview.close(); } catch (_) {}
      setSignedError(e?.message || 'No se pudo abrir tu inscripción firmada. Intentá de nuevo.');
    } finally {
      setSignedBusy(false);
    }
  };

  // NOTA: localStorage solo recuerda si el estudiante colapsó el bloque en ESTE
  // navegador. NO es un registro oficial de lectura (eso requeriría un endpoint
  // de backend). Por eso el bloque/título siempre queda visible.
  const toggle = () => {
    const next = !oculto;
    setOculto(next);
    try { localStorage.setItem(KEY, next ? '1' : '0'); } catch {}
  };
  const items = (typeof PRIORITY_BLOCK !== 'undefined' && Array.isArray(PRIORITY_BLOCK.items))
    ? PRIORITY_BLOCK.items : [];

  return (
    <div style={{
      marginBottom: 18, borderRadius: 'var(--r-lg)', overflow: 'hidden',
      border: '2px solid var(--an-granate)',
      background: 'linear-gradient(135deg, color-mix(in srgb, var(--an-granate) 6%, white) 0%, #FBF8F2 100%)',
    }}>
      <div style={{ display:'flex', alignItems:'center', gap:14, padding:'16px 20px', flexWrap:'wrap' }}>
        <div style={{ width:44, height:44, borderRadius:'50%', background:'var(--an-granate)', color:'white', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontSize:20 }}>📋</div>
        <div style={{ flex:1, minWidth:200 }}>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--an-granate)' }}>
            {textForRequired('Material obligatorio')}
          </div>
          <div style={{ fontFamily:'var(--f-serif)', fontSize:22, fontWeight:500, color:'var(--an-navy-ink)', letterSpacing:'-0.02em', lineHeight:1.15 }}>
            {textForRequired('Antes de empezar tu programa')}
          </div>

        </div>
        <button className="btn btn-ghost" style={{ fontSize:12 }} onClick={toggle}>
          {textForRequired(oculto ? 'Ver material' : 'Marcar revisado en este equipo')}
        </button>
      </div>

      <div className="grid-5" style={{ padding:'0 18px 18px', gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))' }}>
          <button
            key="signed-enrollment"
            className="before-card"
            onClick={abrirInscripcionFirmada}
            disabled={signedBusy}
            aria-label={textForRequired('Abrir inscripción firmada vigente')}
            style={{ opacity:signedBusy ? .72 : 1 }}
          >
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
              <span style={{
                width:30, height:30, borderRadius:8, flexShrink:0,
                background:'color-mix(in srgb, var(--an-granate) 12%, white)',
                color:'var(--an-granate)', display:'flex', alignItems:'center', justifyContent:'center',
              }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M8 15l2 2 5-5"/></svg>
              </span>
              <span style={{ fontFamily:'var(--f-mono)', fontSize:10, color:'var(--ink-3)' }}>1.0</span>
            </div>
            <div style={{ fontWeight:600, fontSize:13, color:'var(--ink)', lineHeight:1.3 }}>{textForRequired('Inscripción firmada')}</div>
            <div style={{ fontSize:11, color:'var(--ink-3)', lineHeight:1.4 }}>{textForRequired('Tu matrícula vigente.')}</div>
            <div style={{ marginTop:'auto', fontSize:9.5, fontWeight:700, letterSpacing:'0.06em', color:'var(--an-granate)' }}>
              {textForRequired(signedBusy ? 'VERIFICANDO…' : 'REQUERIDO · ~5 min')}
            </div>
          </button>
          {!oculto && items.map(item => (
            <button key={item.id} className="before-card" onClick={() => onNavigate('info_programa')}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <span style={{
                  width:30, height:30, borderRadius:8, flexShrink:0,
                  background: item.type==='video' ? 'color-mix(in srgb, var(--an-navy) 12%, white)' : 'color-mix(in srgb, var(--an-granate) 12%, white)',
                  color: item.type==='video' ? 'var(--an-navy)' : 'var(--an-granate)',
                  display:'flex', alignItems:'center', justifyContent:'center',
                }}>
                  {item.type === 'video'
                    ? <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                    : <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>}
                </span>
                <span style={{ fontFamily:'var(--f-mono)', fontSize:10, color:'var(--ink-3)' }}>{item.code}</span>
              </div>
              <div style={{ fontWeight:600, fontSize:13, color:'var(--ink)', lineHeight:1.3 }}>{textForRequired(item.title)}</div>
              <div style={{ fontSize:11, color:'var(--ink-3)', lineHeight:1.4 }}>{textForRequired(item.desc)}</div>
              <div style={{ marginTop:'auto', fontSize:9.5, fontWeight:700, letterSpacing:'0.06em', color: item.required ? 'var(--an-granate)' : 'var(--ink-3)' }}>
                {textForRequired(item.required ? 'REQUERIDO' : 'RECOMENDADO')} · ~{item.minutes} min
              </div>
            </button>
          ))}
        </div>
      {signedError ? (
        <div role="alert" style={{ margin:'-7px 18px 16px', padding:'10px 12px', borderRadius:10, background:'color-mix(in srgb, var(--danger) 7%, white)', color:'var(--danger)', fontSize:11.5, lineHeight:1.45 }}>
          {studentDashT(signedError)}
        </div>
      ) : null}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Resumen académico — Objetivo / Libro / Duración / Plataforma (dinámico)
// ─────────────────────────────────────────────────────────────────────────
function ResumenAcademico({ nivelReal, programa }) {
  const sylKey = nivelReal ? nivelReal.toLowerCase() : '';
  const syl = (typeof SYLLABUS_BY_LEVEL !== 'undefined' && sylKey) ? (SYLLABUS_BY_LEVEL[sylKey] || {}) : {};
  // Fallbacks NEUTROS — nunca quemar Básico I / Interchange Intro.
  // R34: sin texto oficial para el nivel no se muestra el de otro nivel.
  const objetivo  = syl.objective || '';
  const esINA     = programa === 'INA' || programa === 'CON_INA';
  const libro     = nivelReal ? (NIVEL_LIBRO[nivelReal] || syl.book || studentDashT('Libro del curso')) : studentDashT('Libro del curso');
  const cefr      = syl.cefr || '';
  const duracion  = nivelReal ? (esINA ? '128 h' : '96 h') : '—';
  const plataforma= syl.platform || 'Zoom';
  const nivelLbl  = nivelReal ? studentDashT(NIVEL_NOMBRE[nivelReal] || 'Nivel actual') : studentDashT('Nivel actual');
  const programaLbl = studentDashT(esINA ? 'Programa INA' : 'Programa propio');

  return (
    <div className="card" style={{ padding:'18px 22px', marginBottom:18 }}>
      <div style={{ display:'grid', gridTemplateColumns:objetivo ? '2fr 1fr 1fr 1fr' : '1fr 1fr 1fr', gap:20, alignItems:'start' }}>
        {objetivo && <div>
          <Kicker>{studentDashT('Objetivo general')} · {nivelLbl}</Kicker>
          <div style={{ fontSize:12.5, color:'var(--ink-2)', marginTop:5, lineHeight:1.5 }}>{objetivo}</div>
        </div>}
        <div>
          <Kicker>{studentDashT('Libro')}</Kicker>
          <div style={{ fontFamily:'var(--f-serif)', fontSize:16, fontWeight:500, color:'var(--an-navy-ink)', marginTop:4, lineHeight:1.2 }}>{libro}</div>
          {cefr && <div style={{ fontSize:11, color:'var(--ink-3)' }}>{studentDashT('Nivel')} {cefr} · {studentDashT('MCER')}</div>}
        </div>
        <div>
          <Kicker>{studentDashT('Duración')}</Kicker>
          <div style={{ fontFamily:'var(--f-serif)', fontSize:16, fontWeight:500, color:'var(--an-navy-ink)', marginTop:4 }}>{duracion}</div>
          <div style={{ fontSize:11, color:'var(--ink-3)' }}>{programaLbl}</div>
        </div>
        <div>
          <Kicker>{studentDashT('Plataforma')}</Kicker>
          <div style={{ fontFamily:'var(--f-serif)', fontSize:16, fontWeight:500, color:'var(--an-navy-ink)', marginTop:4 }}>{plataforma}</div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Tarjetas-módulo (estado real honesto)
// ─────────────────────────────────────────────────────────────────────────
const MOD_STATUS = {
  ok:      { cls:'status-ok',      label:'Disponible' },
  empty:   { cls:'status-empty',   label:'Sin registros' },
  soon:    { cls:'status-soon',    label:'Próximamente' },
  pending: { cls:'status-pending', label:'Pendiente de publicar' },
  admin:   { cls:'status-admin',   label:'Requiere administración' },
};
function StatusPill({ kind, label }) {
  const s = MOD_STATUS[kind] || MOD_STATUS.empty;
  return <span className={`status-pill ${s.cls}`}><i />{studentDashT(label || s.label)}</span>;
}
function ModTile({ icon, emoji, title, status, statusLabel, children, cta = 'Abrir', onClick }) {
  return (
    <div className="mod-tile" onClick={onClick} role="button" tabIndex={0}
         onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick && onClick(); } }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:10, marginBottom:10 }}>
        <div style={{ display:'flex', alignItems:'center', gap:9, minWidth:0 }}>
          <span style={{ width:30, height:30, borderRadius:8, background:'var(--bg-deep)', color:'var(--ink-2)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontSize:18 }}>
            {emoji ? <span aria-hidden="true">{emoji}</span> : <Icon name={icon} size={16} className="" />}
          </span>
          <span style={{ fontWeight:600, fontSize:14, color:'var(--ink)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{studentDashT(title)}</span>
        </div>
        <StatusPill kind={status} label={statusLabel} />
      </div>
      <div style={{ fontSize:12.5, color:'var(--ink-2)', lineHeight:1.5 }}>{children}</div>
      <div className="mod-tile-foot">{studentDashT(cta)} →</div>
    </div>
  );
}

function ModNotas({ niveles, nivelReal, notaActiva, evaluaciones, onNavigate }) {
  const evs = Array.isArray(evaluaciones) ? evaluaciones : [];
  const conNota = evs.filter(e => e.nota != null);
  const ultima = conNota.length ? conNota[conNota.length - 1] : null;
  const hay = notaActiva != null || conNota.length > 0;
  return (
    <ModTile icon="grades" title="Mis notas" status={hay ? 'ok' : 'empty'}
             statusLabel={hay ? 'Disponible' : 'Sin registros'} cta="Ver notas" onClick={() => onNavigate('notas')}>
      {hay ? (
        <>
          {notaActiva != null && (
            <div><strong style={{ color:'var(--ink)' }}>{notaActiva}/100</strong> · nota acumulada {nivelReal ? `(${nivelReal})` : ''}</div>
          )}
          {ultima
            ? <div style={{ marginTop:2 }}>Última: {ultima.titulo || ultima.tipo || 'evaluación'} {ultima.nota != null ? `· ${ultima.nota}${ultima.max ? '/'+ultima.max : ''}` : ''}</div>
            : <div style={{ marginTop:2, color:'var(--ink-3)' }}>{conNota.length} evaluación{conNota.length===1?'':'es'} registrada{conNota.length===1?'':'s'}.</div>}
        </>
      ) : (
        <span style={{ color:'var(--ink-3)' }}>{studentDashT("Aún no tenés evaluaciones registradas.")}</span>
      )}
    </ModTile>
  );
}

function ModTareas({ onNavigate }) {
  return (
    <ModTile icon="homework" title="Tareas" status="soon" cta="Abrir" onClick={() => onNavigate('tareas')}>
      <span style={{ color:'var(--ink-3)' }}>{studentDashT("Aún no hay tareas asignadas. Este módulo se habilitará pronto.")}</span>
    </ModTile>
  );
}

function ModInfoCurso({ nivelReal, codGrupo, grupo, programa, onNavigate }) {
  const docente  = grupo.DOCENTE || '';
  const horario  = horarioGrupoCompletoSD(grupo, codGrupo);
  const modalidad = studentDashT(programa === 'INA' || programa === 'CON_INA' ? 'INA' : 'Programa propio');
  const hay = !!(codGrupo || docente || horario);
  return (
    <ModTile icon="doc" emoji="📚" title="Mi curso" status={hay ? 'ok' : 'empty'}
             statusLabel={hay ? 'Disponible' : 'Sin registros'} cta="Abrir Mi curso" onClick={() => onNavigate('mi_curso')}>
      {hay ? (
        <div style={{ display:'flex', flexDirection:'column', gap:2 }}>
          <div>{nivelReal ? (studentDashT(NIVEL_NOMBRE[nivelReal] || nivelReal)) : studentDashT('Nivel actual')} · {modalidad}</div>
          {horario && <div style={{ color:'var(--ink-3)' }}>{horario}</div>}
          {docente && <div style={{ color:'var(--ink-3)' }}>Prof. {docente}</div>}
        </div>
      ) : (
        <span style={{ color:'var(--ink-3)' }}>{studentDashT("Los datos de tu grupo aparecerán cuando se asigne.")}</span>
      )}
    </ModTile>
  );
}

function ModICAN({ esINA, icanData, onNavigate }) {
  if (!esINA) {
    return (
      <ModTile icon="ican" emoji="🎤" title="Club I CAN" status="empty" statusLabel="No aplica" cta="Más info" onClick={() => onNavigate('ican')}>
        <span style={{ color:'var(--ink-3)' }}>El Club I CAN está disponible para el programa INA.</span>
      </ModTile>
    );
  }
  const asistidas  = icanData?.asistidas;
  const requeridas = icanData?.requeridas;
  const hay = asistidas != null || requeridas != null;
  return (
    <ModTile icon="ican" emoji="🎤" title="Club I CAN" status={hay ? 'ok' : 'empty'}
             statusLabel={hay ? 'Disponible' : 'Sin registros'} cta="Ver Club I CAN" onClick={() => onNavigate('ican')}>
      {hay ? (
        <div><strong style={{ color:'var(--ink)' }}>{asistidas ?? '—'}{requeridas ? `/${requeridas}` : ''}</strong> sesiones asistidas · asistencia flexible</div>
      ) : (
        <span style={{ color:'var(--ink-3)' }}>Aún no hay registros de Club I CAN para tu usuario.</span>
      )}
    </ModTile>
  );
}

function ModMensajes({ onNavigate }) {
  return (
    <ModTile icon="messages" title="Mensajes" status="soon" cta="Abrir" onClick={() => onNavigate('mensajes')}>
      <span style={{ color:'var(--ink-3)' }}>{studentDashT("No hay mensajes por el momento. Módulo de mensajería pendiente.")}</span>
    </ModTile>
  );
}

function ModEstadoCuenta({ pendientes, niveles = {}, esConape, conapeEstado, onNavigate }) {
  const saldo = window.anSaldoEstudiante(pendientes);
  const matPend = saldo.matricula > 0, certPend = saldo.certificado > 0;
  const total = saldo.conceptos;
  const saldoVerificado = ['matricula','cuotas_pendiente','certificado'].every(k => pendientes && Number.isFinite(Number(pendientes[k])) && pendientes[k] != null);
  const certNivel = String(pendientes?.nivel_activo || '');
  const certEstado = String(niveles?.[certNivel]?.estatus || niveles?.[certNivel]?.ESTATUS || '').trim().toUpperCase();
  const certExigible = certEstado
    ? (certEstado === 'APR' || (certNivel === 'I2' && certEstado === 'CA'))
    : pendientes?.por_nivel?.[certNivel]?.certificado_exigible === true;
  const alDia = saldoVerificado && total === 0;
  const fmt = n => '₡' + Number(n||0).toLocaleString('es-CR');
  return (
    <ModTile icon="payments" emoji="💳" title="Pagos y estado de cuenta" status={alDia ? 'ok' : !saldoVerificado ? 'empty' : 'pending'}
             statusLabel={!saldoVerificado ? 'Saldo por verificar' : alDia ? 'Sin saldo' : `${total} ${studentDashT('por cubrir')}`} cta="Ver detalle" onClick={() => onNavigate('pagos')}>
      {!saldoVerificado ? (
        <div style={{ color:'var(--ink-3)' }}>{studentDashT('No se pudo verificar el saldo contractual. Intentá actualizar el perfil.')}</div>
      ) : alDia ? (
        <div style={{ color:'var(--ok)', fontWeight:600 }}>✓ {studentDashT('Sin saldo contractual pendiente.')}</div>
      ) : (
        <div style={{ display:'flex', flexDirection:'column', gap:2 }}>
          {matPend && <div>{studentDashT('Matrícula')} — {fmt(pendientes.matricula)}</div>}
          {saldo.cuotas > 0 && <div>{saldo.numCuotas ? `${saldo.numCuotas} ${studentDashT(saldo.numCuotas===1?'cuota':'cuotas')} ${studentDashT('del plan')}` : studentDashT('Saldo de cuotas')} — {fmt(saldo.cuotas)} ({studentDashT('vencimientos por verificar')})</div>}
          {certPend && <div>{studentDashT('Certificado')} — {fmt(pendientes.certificado)}{!certExigible?' ('+studentDashT('futuro; aún no exigible')+')':''}</div>}
          {saldo.titulo > 0 && <div>{studentDashT('Título de Programa Completo')} — {fmt(saldo.titulo)}</div>}
          {saldo.toeic > 0 && <div>TOEIC — {fmt(saldo.toeic)}</div>}
          <div style={{fontWeight:700}}>{studentDashT('Total por cubrir')} — {fmt(saldo.total)}</div>
          <div style={{marginTop:5,fontSize:11,color:'var(--ink-3)'}}>{studentDashT('Saldo contractual por cubrir; no equivale necesariamente a morosidad.')}</div>
        </div>
      )}
    </ModTile>
  );
}

function ModCertificados({ niveles, onNavigate }) {
  const ORDEN = ['B1','B2','I1','I2'];
  const rows = ORDEN.map(n => ({ n, raw: niveles?.[n] || {}, estatus: estatusDeNivelSD(niveles,n) }));
  const registrados = rows.filter(x => typeof x.raw === 'object' && (x.raw.reg_certificados || x.raw.cert_num));
  const elegibles = rows.filter(x => ['APR','CNV'].includes(x.estatus) && !registrados.includes(x));
  const status = registrados.length ? 'ok' : elegibles.length ? 'pending' : 'empty';
  const label = registrados.length ? `${registrados.length} ${studentDashT(registrados.length===1?'registrado':'registrados')}` : elegibles.length ? 'Revisar emisión' : 'Sin registros';
  return (
    <ModTile icon="certificates" emoji="📄" title="Certificados" status={status} statusLabel={label} cta="Consultar estado" onClick={() => onNavigate('certificados')}>
      {registrados.length > 0
        ? <div>{studentDashT(registrados.length===1?'Existe':'Existen')} <strong>{registrados.length}</strong> {studentDashT(registrados.length===1?'número oficial registrado':'números oficiales registrados')}. {studentDashT('La pantalla de certificados verificará si existe PDF y enlace.')}</div>
        : elegibles.length > 0
          ? <div>{elegibles.map(x=>x.n).join(', ')} {studentDashT('aprobado/convalidado')}. {studentDashT('La elegibilidad y disponibilidad se verifican por separado.')}</div>
          : <span style={{ color:'var(--ink-3)' }}>{studentDashT('Aún no hay niveles aprobados o convalidados con registro oficial.')}</span>}
    </ModTile>
  );
}

function ModInsignias({ onNavigate }) {
  return (
    <ModTile icon="certificates" title="Insignias y retos" status="soon" statusLabel="En diseño" cta="Ver próximamente" onClick={() => onNavigate('dashboard')}>
      <span style={{ color:'var(--ink-3)' }}>Aquí aparecerán los logros de retos, juegos de inglés y competencias entre estudiantes o grupos. No se muestran premios ficticios antes de definir las reglas.</span>
    </ModTile>
  );
}

function ModRetro({ retroData, onNavigate }) {
  const items = Array.isArray(retroData?.retroalimentacion) ? retroData.retroalimentacion : [];
  const hay = items.length > 0;
  const ultimo = hay ? items[items.length - 1] : null;
  return (
    <ModTile icon="messages" emoji="💬" title="Retroalimentación" status={hay ? 'ok' : 'empty'}
             statusLabel={hay ? 'Disponible' : 'Sin registros'} cta="Ver notas" onClick={() => onNavigate('notas')}>
      {hay ? (
        <div>
          <div style={{ color:'var(--ink-3)', fontSize:11, marginBottom:2 }}>{retroData.total || items.length} {studentDashT((retroData.total||items.length)===1?'comentario':'comentarios')} {studentDashT('de tu profe')}</div>
          <div style={{ display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>“{ultimo.comentario}”</div>
        </div>
      ) : (
        <span style={{ color:'var(--ink-3)' }}>{studentDashT('Aún no hay retroalimentación registrada.')}</span>
      )}
    </ModTile>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Pequeños subcomponentes
// ─────────────────────────────────────────────────────────────────────────
function Kicker({ children }) {
  return <div style={{ fontSize:10, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--ink-3)' }}>{children}</div>;
}
function DashSection({ title, hint }) {
  return (
    <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', gap:12, margin:'4px 2px 12px' }}>
      <h2 style={{ fontFamily:'Poppins, system-ui, sans-serif', fontSize:20, fontWeight:800, letterSpacing:'-0.01em', margin:0, color:'#002F6C' }}>{studentDashT(title)}</h2>
      {hint && <span style={{ fontSize:11, color:'var(--ink-3)' }}>{hint}</span>}
    </div>
  );
}

function ICANStat({ icanData }) {
  const asistidas = icanData?.asistidas;
  const requeridas = icanData?.requeridas;
  return (
    <Stat
      label="I CAN asistidas"
      num={asistidas != null ? String(asistidas) : '—'}
      suffix={requeridas ? `/${requeridas}` : ''}
      sub={asistidas != null ? 'Club de conversación' : 'Sin registros aún'}
      subTone={asistidas != null && requeridas && asistidas >= requeridas * 0.8 ? 'ok' : ''}
      pct={asistidas && requeridas ? (asistidas/requeridas)*100 : 0}
      color="var(--an-gold)"
    />
  );
}

function NivelChip({ nivel, estatus, activo }) {
  const c = NIVEL_COLOR[nivel] || 'var(--ink-3)';
  const ESTATUS_LABEL = { CA:'Cursando', APR:'Aprobado', CNV:'Convalidado', PE:'Pendiente', RPB:'Reprobado' };
  const label = ESTATUS_LABEL[estatus] || estatus;
  const bg = activo ? c : 'transparent';
  const fg = activo ? 'white' : c;
  return (
    <span style={{ display:'inline-flex', alignItems:'center', gap:6, padding:'4px 10px', borderRadius:'var(--r-pill)', background:bg, border:`1.5px solid ${c}`, color:fg, fontSize:11, fontWeight:700, letterSpacing:'0.04em' }}>
      <strong style={{ fontFamily:'var(--f-mono)' }}>{nivel}</strong>
      <span style={{ opacity: activo ? 1 : 0.85 }}>· {studentDashT(label)}</span>
    </span>
  );
}

function DashHeader({ title }) {
  return (
    <div style={{ marginBottom:24 }}>
      <h1 style={{ fontFamily:'var(--f-serif)', fontSize:40, fontWeight:400, letterSpacing:'-0.035em', lineHeight:1.05, margin:0, color:'var(--an-navy-ink)' }}>{title}</h1>
    </div>
  );
}

function SkeletonDashboard() {
  const ln = { background:'var(--bg-deep)', borderRadius:6, height:14 };
  return (
    <div>
      <div className="hero" style={{ minHeight:240 }}>
        <div className="hero-grid">
          <div>
            <div style={{ ...ln, width:120, height:10, marginBottom:14 }} />
            <div style={{ ...ln, width:280, height:48, marginBottom:14 }} />
            <div style={{ ...ln, width:240 }} />
          </div>
          <div style={{ display:'flex', justifyContent:'center' }}>
            <div style={{ width:210, height:210, borderRadius:'50%', background:'var(--bg-deep)' }} />
          </div>
        </div>
      </div>
      <div className="grid-4" style={{ marginTop:20 }}>
        {[0,1,2,3].map(i => (
          <div key={i} className="card" style={{ height:90 }}>
            <div style={{ ...ln, width:80, height:9, marginBottom:10 }} />
            <div style={{ ...ln, width:60, height:24 }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function SkeletonList({ rows = 3 }) {
  return (
    <div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 4px', borderBottom: i < rows-1 ? '1px solid var(--line)' : 'none' }}>
          <div style={{ width:50, height:46, borderRadius:6, background:'var(--bg-deep)' }} />
          <div style={{ flex:1 }}>
            <div style={{ background:'var(--bg-deep)', height:12, width:'60%', borderRadius:4, marginBottom:6 }} />
            <div style={{ background:'var(--bg-deep)', height:10, width:'40%', borderRadius:4 }} />
          </div>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { StudentDashboard });
