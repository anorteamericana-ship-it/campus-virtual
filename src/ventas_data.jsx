/* global React, window */
/* ============================================================================
   VENTAS — Datos, constantes y endpoints
   Dashboard de prospectos para asesores de ventas y superadmin.
   Exporta todo a window para que ventas_parts.jsx y ventas_dashboard.jsx
   lo consuman (cada <script type="text/babel"> tiene su propio scope).
   ============================================================================ */

const SCRIPT_URL_V = window.APPS_SCRIPT_URL || 'https://script.google.com/macros/s/AKfycbx8O8dxCNhHQQLdRFd4vqOY_yIzE0KUG7ljk7vkieHf9hKWeund_WC0ZpuKU-Toj8sYHQ/exec';
if (!window.APPS_SCRIPT_URL) window.APPS_SCRIPT_URL = SCRIPT_URL_V;
const WA_NUMBER_V = '50686860097';

// ── EMBUDO DEL VENDEDOR — 7 etapas, orden fijo (Fase 3) ───────────────────
// El backend (getDashboardVentas) ya calcula `etapa` con esta lógica + decay
// de semana calendario. CONAPE_DOCUMENTOS es un placeholder permanente en 0.
// `accion` = sugerencia que se muestra en el panel lateral del prospecto.
const EMBUDO_ETAPAS = [
  { key: 'LEAD',                  label: 'Lead',                          color: '#94A3B8', accion: 'Llamada de seguimiento inicial' },
  { key: 'CONAPE_SOLICITUD',      label: 'CONAPE Solicitud',              color: '#2B7FC1', accion: 'Verificar avance en CONAPE' },
  { key: 'CONAPE_DOCUMENTOS',     label: 'CONAPE Documentos pendientes',  color: '#B6BDC9', placeholder: true, accion: '' },
  { key: 'CONAPE_ANALISIS',       label: 'CONAPE Análisis',               color: '#2B7FC1', accion: 'Dar seguimiento al análisis' },
  { key: 'CONAPE_BPM',            label: 'CONAPE BPM',                    color: '#406EB4', accion: 'Dar seguimiento al trámite CONAPE' },
  { key: 'CONAPE_APROBADO_FIRMA', label: 'CONAPE Aprobado para firma',    color: '#6366F1', accion: 'Contactar y enviar a formalizar' },
  { key: 'CONAPE_FORMALIZADO',    label: 'CONAPE Formalizado',            color: '#7C5FD6', accion: 'Esperar y vigilar el primer desembolso' },
  { key: 'CONAPE_DESEMBOLSO',     label: 'CONAPE Depósito detectado',     color: '#DA291C', accion: 'MATRICULAR AHORA · seguimiento prioritario' },
  { key: 'CONAPE_MATRICULA',      label: 'CONAPE Matriculado',            color: '#10B981', decay: true, accion: 'Matrícula completada' },
  { key: 'PAGO_ACADEMIA',         label: 'Pago Academia',                 color: '#E5A823', decay: true, accion: 'Ya pagó propio — confirmar inicio de clases' },
];
// ETAPAS = alias para el código que aún itera window.ETAPAS (FilterBar).
const ETAPAS = EMBUDO_ETAPAS;
// Mapa de TODAS las etapas para badges. Incluye ACTIVO/CANCELADO y el alias
// legacy CONAPE_APROBADO por si una fila vieja todavía los trae.
const ETAPA_MAP = Object.fromEntries([
  ...EMBUDO_ETAPAS,
  { key: 'CONAPE_ANALISIS',    label: 'CONAPE Análisis',    color: '#2B7FC1' },
  { key: 'CONAPE_BPM',         label: 'CONAPE BPM',         color: '#406EB4' },
  { key: 'CONAPE_APROBADO',    label: 'CONAPE Aprobado',    color: '#6366F1' },
  { key: 'CONAPE_FORMALIZADO', label: 'CONAPE Formalizado', color: '#7C5FD6' },
  { key: 'ACTIVO',             label: 'Activo',              color: '#10B981' },
  { key: 'CANCELADO',          label: 'Cancelado',           color: '#EF4444' },
].map(e => [e.key, e]));
// Acción sugerida por etapa (para el drawer).
const ACCION_ETAPA = Object.fromEntries(EMBUDO_ETAPAS.map(e => [e.key, e.accion]));
const ETAPAS_CONAPE = ['CONAPE_SOLICITUD','CONAPE_DOCUMENTOS','CONAPE_ANALISIS','CONAPE_BPM','CONAPE_APROBADO','CONAPE_APROBADO_FIRMA','CONAPE_FORMALIZADO','CONAPE_DESEMBOLSO','CONAPE_MATRICULA'];

const ASESORES_V = ['Asesora Demo 1','Asesor Demo 2','Asesor Demo 3','Asesora Demo 4','Administrador Demo'];

const FIN_MAP = {
  CONAPE: { label: 'CONAPE', tone: 'blue' },
  BECA:   { label: 'Beca 25%', tone: 'green' },
  PROPIO: { label: 'Pago propio', tone: 'amber' },
};

const PROG_MAP = {
  INA:     { label: 'INA Acreditado', short: 'INA' },
  SIN_INA: { label: 'Programa Libre', short: 'Libre' },
};

// ── HELPERS DE FORMATO ───────────────────────────────────────────────────
const fmtTelV = t => {
  const d = String(t || '').replace(/\D/g, '').slice(-8);
  return d.length === 8 ? `${d.slice(0,4)}-${d.slice(4)}` : (t || '');
};
const waLink = (t, msg) => {
  const d = String(t || '').replace(/\D/g, '').slice(-8);
  const base = `https://wa.me/506${d}`;
  return msg ? `${base}?text=${encodeURIComponent(msg)}` : base;
};
const diasDesde = fecha => {
  if (!fecha) return null;
  const f = new Date(fecha); if (Number.isNaN(f.getTime())) return null;
  return Math.max(0, Math.floor((Date.now() - f.getTime()) / 86400000));
};
const fmtFechaCorta = f => {
  if (!f) return '—';
  const meses = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  const [y,m,d] = String(f).split(/[-T]/).map(Number);
  if (!y || !m || !d) return String(f);
  return `${d} ${meses[m-1]} ${y}`;
};
// Formato DD-mmm-YYYY (ej. 14-sep-2026) para la lista de grupos disponibles.
const fmtFechaDDMon = f => {
  if (!f) return '—';
  const meses = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  const [y,m,d] = String(f).split(/[-T]/).map(Number);
  if (!y || !m || !d) return String(f);
  return `${String(d).padStart(2,'0')}-${meses[m-1]}-${y}`;
};
const fmtColones = n => {
  const num = Number(String(n).replace(/[^\d.]/g,''));
  if (Number.isNaN(num) || !num) return String(n || '');
  return '₡' + num.toLocaleString('es-CR');
};
const nombrePila = nombre => {
  if (!nombre) return '';
  const t = nombre.trim().split(/\s+/);
  const pick = t[2] || t[0];
  return pick.charAt(0) + pick.slice(1).toLowerCase();
};

const CONAPE_STAGE_RANK = Object.freeze({
  LEAD:0,
  CONAPE_SOLICITUD:10,
  CONAPE_DOCUMENTOS:15,
  CONAPE_ANALISIS:20,
  CONAPE_BPM:30,
  CONAPE_APROBADO:40,
  CONAPE_APROBADO_FIRMA:40,
  CONAPE_FORMALIZADO:50,
  CONAPE_DESEMBOLSO:60,
  CONAPE_MATRICULA:70,
});

function conapeEstadoNormalizado(v) {
  return String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/\s+/g, ' ').trim();
}

function etapaDesdeFilaConape(row) {
  if (!row || typeof row !== 'object') return '';
  if (String(row.ultimo_desembolso || '').trim()) return 'CONAPE_DESEMBOLSO';
  if (String(row.formalizacion || '').trim()) return 'CONAPE_FORMALIZADO';
  if (String(row.aprobacion || '').trim()) return 'CONAPE_APROBADO';
  const estado = conapeEstadoNormalizado(row.estado);
  if (estado.includes('BPM')) return 'CONAPE_BPM';
  if (estado.includes('ANAL')) return 'CONAPE_ANALISIS';
  if (estado.includes('INICIO') || estado.includes('SOLICITUD') || estado.includes('RECLUT')) return 'CONAPE_SOLICITUD';
  return '';
}

function mergeConapeStatusVentas(prospecto, row) {
  if (!prospecto || typeof prospecto !== 'object' || !row || typeof row !== 'object') return prospecto;
  // V2 ya viene derivado en el backend con Prospectación persistida. El bridge
  // temporal no debe volver a pisar ETAPA / ESTADO / CONAPE.
  if (String(prospecto.conape_motor || '').toUpperCase() === 'PROSPECTACION_V2') return prospecto;
  if (String(prospecto.financiamiento || prospecto.FINANCIAMIENTO || '').toUpperCase() !== 'CONAPE') return prospecto;
  const rawEstado = String(row.estado || '').trim();
  const current = String(prospecto.etapa || prospecto.ETAPA || '').toUpperCase().trim();
  const codigo = String(prospecto.codigo || prospecto.codigo_estudiante || prospecto.CODIGO_ESTUDIANTE || prospecto.rec_m || prospecto.REC_M || '').trim();
  const matriculado = !!codigo || current === 'ACTIVO' || current === 'MATRICULADO';
  const candidate = etapaDesdeFilaConape(row);
  const currentRank = CONAPE_STAGE_RANK[current] ?? 0;
  const candidateRank = CONAPE_STAGE_RANK[candidate] ?? 0;
  const etapa = matriculado ? current : (candidate && candidateRank >= currentRank ? candidate : current);
  return {
    ...prospecto,
    etapa,
    etapa_conape_ui: matriculado ? '' : etapa,
    estado_conape_raw: rawEstado,
    estado_conape: rawEstado,
    fecha_etapa: String(row.fecha_estado || '').trim() || prospecto.fecha_etapa || '',
    conape_aprobacion: String(row.aprobacion || '').trim(),
    conape_formalizacion: String(row.formalizacion || '').trim(),
    conape_ultimo_desembolso: String(row.ultimo_desembolso || '').trim(),
    conape_proximo_desembolso: String(row.proximo_desembolso || '').trim(),
    conape_reclutado: true,
  };
}

// ── VENTAS-UX-001-A · SEMÁFORO DE PRIORIDAD ────────────────────────────────
// Helper CENTRAL que clasifica cada prospecto en un nivel de prioridad visual
// usando SOLO campos reales que ya trae el prospecto del dashboard:
//   · etapa            (LEAD, CONAPE_*, PAGO_ACADEMIA, ACTIVO, CANCELADO…)
//   · fecha_etapa      (último cambio de etapa; fallback a fecha_registro/f_lead)
//   · codigo / codigo_estudiante (si existe → ya matriculado por admin)
// No inventa campos: si alguno falta, cae a un fallback seguro y NO rompe la UI.
//
// Niveles (peso = orden, 1 sube primero):
//   rojo (1)     → atender hoy: pagó (propio/CONAPE) y falta revisar/activar,
//                  CONAPE desembolsado listo para matricular, seguimiento vencido
//                  o lead frío sin contacto.
//   amarillo (2) → seguimiento pendiente: trámite CONAPE en proceso sin atraso
//                  fuerte, o lead por confirmar.
//   verde (3)    → al día: contacto/avance reciente, proceso normal.
//   gris (4)     → sin acción inmediata: ya matriculado/activo o cerrado.
//
// Devuelve { nivel:'rojo'|'amarillo'|'verde'|'gris', peso:1|2|3|4, texto:'…' }.
const PRIO_LEAD_FRIO_DIAS      = 14;  // lead sin avance largo → llamar hoy (rojo)
const PRIO_LEAD_TIBIO_DIAS     = 4;   // lead que ya pide seguimiento (amarillo)
const PRIO_CONAPE_ESTANCADO_DIAS = 30; // trámite CONAPE sin movimiento → sin avance (rojo)

function calcularPrioridadProspecto(p) {
  const ROJO     = { nivel: 'rojo',     peso: 1 };
  const AMARILLO = { nivel: 'amarillo', peso: 2 };
  const VERDE    = { nivel: 'verde',    peso: 3 };
  const GRIS     = { nivel: 'gris',     peso: 4 };
  if (!p || typeof p !== 'object') return { ...VERDE, texto: 'Al día' };

  const etapa  = String(p.etapa || p.ETAPA || '').toUpperCase();
  const codigo = String(p.codigo || p.codigo_estudiante || p.CODIGO_ESTUDIANTE || '').trim();
  const motorConape = String(p.conape_motor || '').toUpperCase() === 'PROSPECTACION_V2';
  const prioridadConape = String(p.conape_prioridad || '').toUpperCase();

  // Prospectación V2 es autoridad para CONAPE: tener un código de estudiante
  // sin la matrícula B1 aplicada ya no convierte por sí solo el caso en cerrado.
  if (motorConape) {
    if (String(p.estado_ventas || '').toUpperCase() === 'MATRICULADO' || prioridadConape === 'CERRADO') {
      return { ...GRIS, texto: 'Matriculado' };
    }
    if (prioridadConape === 'ALTA') return { ...ROJO, texto: p.conape_accion || 'Atender hoy' };
    if (prioridadConape === 'MEDIA') return { ...AMARILLO, texto: p.conape_accion || 'Seguimiento' };
  }
  // Días desde el último cambio de etapa; fallback a la fecha de lead/registro.
  const ref  = p.fecha_etapa || p.fecha_registro || p.f_lead || '';
  const dias = diasDesde(ref);
  const d    = dias == null ? 0 : dias;

  // ── GRIS · sin acción inmediata ──
  if (etapa === 'CANCELADO') return { ...GRIS, texto: 'Cerrado' };
  if (etapa === 'ACTIVO' || codigo) return { ...GRIS, texto: 'Matriculado' };

  // ── ROJO · atender hoy ──
  // Ya pagó (propio o CONAPE) → falta revisar/activar: lo más urgente.
  if (etapa === 'PAGO_ACADEMIA')    return { ...ROJO, texto: 'Pago reportado' };
  if (etapa === 'CONAPE_MATRICULA') return { ...ROJO, texto: 'Pago CONAPE' };
  // CONAPE desembolsó → listo para matricular y coordinar horario.
  if (etapa === 'CONAPE_DESEMBOLSO') return { ...ROJO, texto: 'Matricular ya' };
  // Lead frío (sin avance largo, aún no matriculado).
  if (etapa === 'LEAD' && d >= PRIO_LEAD_FRIO_DIAS) return { ...ROJO, texto: 'Llamar hoy' };

  const enProcesoConape = etapa.indexOf('CONAPE') === 0; // solicitud/docs/firma/aprobado/desembolso/matrícula
  // Trámite CONAPE estancado mucho tiempo → sin avance.
  if (enProcesoConape && d >= PRIO_CONAPE_ESTANCADO_DIAS) return { ...ROJO, texto: 'Sin avance' };

  // ── AMARILLO · seguimiento pendiente ──
  if (enProcesoConape) return { ...AMARILLO, texto: 'Seguimiento' };
  if (etapa === 'LEAD' && d >= PRIO_LEAD_TIBIO_DIAS) return { ...AMARILLO, texto: 'Contactar' };

  // ── VERDE · al día ──
  return { ...VERDE, texto: 'Al día' };
}

// ── VENTAS-DASHBOARD-002 · ESTADO DEL ESTUDIANTE (reemplaza la "Prioridad" visual) ──
// Helper CENTRAL que clasifica al estudiante en una de las 3 etapas del proceso
// comercial, usando SOLO campos reales que ya trae el prospecto:
//   · codigo / codigo_estudiante / CODIGO_ESTUDIANTE / rec_m  (→ admin matriculó)
//   · etapa / ETAPA  (LEAD, CONAPE_*, PAGO_ACADEMIA, ACTIVO, MATRICULADO…)
//   · estado_cuenta / ESTADO  (ACTIVO…)
// Devuelve { estado, color, razon }:
//   SEGUIMIENTO   (rojo)     → trámite CONAPE / faltan documentos / en proceso, sin pago aún.
//   PRE MATRICULA (amarillo) → pago reportado, esperando que admin confirme/aplique.
//   MATRICULADO   (verde)    → admin aplicó la matrícula (hay código / ACTIVO / MATRICULADO).
const MATRICULADO_TOKENS = ['ACTIVO', 'MATRICULADO'];
function calcularEstadoEstudianteVentas(p) {
  const SEGUIMIENTO = { estado: 'SEGUIMIENTO',   color: 'rojo',     razon: 'En trámite · seguimiento pendiente' };
  const PRE         = { estado: 'PRE MATRICULA', color: 'amarillo', razon: 'Pago reportado · esperando admin' };
  const MATRIC      = { estado: 'MATRICULADO',   color: 'verde',    razon: 'Matrícula aplicada' };
  if (!p || typeof p !== 'object') return SEGUIMIENTO;

  // Prospectación V2 ya resolvió el estado con la matrícula real B1.
  if (String(p.conape_motor || '').toUpperCase() === 'PROSPECTACION_V2') {
    const explicit = String(p.estado_ventas || '').toUpperCase().trim();
    const color = String(p.estado_ventas_color || '').toLowerCase().trim();
    const razon = String(p.estado_ventas_razon || p.conape_accion || '').trim();
    if (explicit === 'MATRICULADO') return { estado:'MATRICULADO', color:color || 'verde', razon:razon || 'Matrícula aplicada' };
    if (explicit === 'PRE MATRICULA') return { estado:'PRE MATRICULA', color:color || 'amarillo', razon:razon || PRE.razon };
    if (explicit) return { estado:explicit, color:color || 'rojo', razon:razon || SEGUIMIENTO.razon };
  }

  // 1) ¿YA matriculado? Código real de estudiante, o etapa/estado ACTIVO/MATRICULADO.
  const codigo = String(
    p.codigo || p.codigo_estudiante || p.CODIGO_ESTUDIANTE || p.rec_m || p.REC_M || ''
  ).trim();
  const etapa  = String(p.etapa || p.ETAPA || '').toUpperCase().trim();
  const estadoCuenta = String(p.estado_cuenta || p.ESTADO || p.estado || '').toUpperCase().trim();
  if (codigo || MATRICULADO_TOKENS.includes(etapa) || MATRICULADO_TOKENS.includes(estadoCuenta)) {
    return MATRIC;
  }

  // 2) ¿Pago reportado / esperando aplicar? → PRE MATRÍCULA.
  //    PAGO_ACADEMIA = pagó propio reportado; CONAPE_MATRICULA = CONAPE desembolsado/pagado.
  //    También cualquier marca de pago pendiente de aplicar que el backend pueda enviar.
  const pagoReportado = siNoV(p.pago_reportado || p.PAGO_REPORTADO)
    || siNoV(p.solicitud_pendiente || p.SOLICITUD_PENDIENTE)
    || String(p.pago_estado || p.PAGO_ESTADO || '').toUpperCase().indexOf('PENDIENTE') !== -1;
  if (etapa === 'PAGO_ACADEMIA' || etapa === 'CONAPE_MATRICULA' || pagoReportado) {
    return PRE;
  }

  // 3) Todo lo demás (LEAD, CONAPE solicitud/documentos/firma/desembolso, CANCELADO) → SEGUIMIENTO.
  if (etapa === 'CANCELADO') return { estado: 'SEGUIMIENTO', color: 'rojo', razon: 'Prospecto cancelado' };
  return SEGUIMIENTO;
}

// ── VENTAS-DASHBOARD-002 · HORARIO COMPLETO DE GRUPO (sin abreviaciones) ────
// Deriva "LUNES Y MIÉRCOLES DE 18:00 A 21:00" a partir de los datos del grupo.
// Prefiere SIEMPRE campos reales del backend si existen (g.dias/g.horario/g.hora_*);
// si no, decodifica desde el código (ej. B1-LM18-C3-0726 → LM=Lun/Mié, 18=18:00).
// NUNCA texto quemado por grupo: todo se calcula.
const DIA_LETRA = { L:'LUNES', K:'MARTES', M:'MIÉRCOLES', J:'JUEVES', V:'VIERNES', S:'SÁBADO', D:'DOMINGO' };
// Tokens de días conocidos (incluye rangos y plurales) → etiqueta completa.
const DIA_TOKEN = {
  LM:'LUNES Y MIÉRCOLES', KJ:'MARTES Y JUEVES', MJ:'MIÉRCOLES Y JUEVES', MV:'MIÉRCOLES Y VIERNES',
  LV:'LUNES A VIERNES', LJ:'LUNES A JUEVES', LMV:'LUNES, MIÉRCOLES Y VIERNES', KJV:'MARTES, JUEVES Y VIERNES',
  SA:'SÁBADOS', SD:'SÁBADOS Y DOMINGOS', S:'SÁBADOS', D:'DOMINGOS',
};
function diasCompletos(token) {
  const t = String(token || '').toUpperCase().replace(/[^A-Z]/g, '');
  if (!t) return '';
  if (DIA_TOKEN[t]) return DIA_TOKEN[t];
  // Fallback: letra por letra (solo las reconocidas), unidas con " Y ".
  const dias = t.split('').map(c => DIA_LETRA[c]).filter(Boolean);
  if (!dias.length) return '';
  if (dias.length === 1) return dias[0] + 'S';                 // un solo día → plural (SÁBADOS)
  return dias.slice(0, -1).join(', ') + ' Y ' + dias[dias.length - 1];
}
const pad2 = n => String(n).padStart(2, '0');
// Extrae hora de inicio del token de horas del código (18 / 8 / 94→9). Devuelve 0–23 o null.
function horaDesdeToken(htok) {
  const dig = String(htok || '').replace(/\D/g, '');
  if (!dig) return null;
  const dos = parseInt(dig.slice(0, 2), 10);
  if (dig.length >= 2 && dos >= 0 && dos <= 23) return dos;   // "18" → 18
  const uno = parseInt(dig.slice(0, 1), 10);
  return (uno >= 0 && uno <= 23) ? uno : null;                // "94" → 9
}
// Duración estimada de la sesión por modalidad (cuando el backend no da hora_fin).
function duracionPorModalidad(mod) {
  const m = String(mod || '').toUpperCase();
  if (m.indexOf('SUPER') !== -1) return 7;   // super intensivo (jornada larga)
  return 3;                                   // intensivo (sesión de tarde/noche)
}
function formatHorarioGrupo(g) {
  if (!g || typeof g !== 'object') return '';
  // 1) String de horario ya armado por el backend.
  if (g.horario && /[a-z]/i.test(String(g.horario))) return String(g.horario).toUpperCase();

  // 2) Días: g.dias (texto o token) → si no, decodificar del código.
  let dias = '';
  if (g.dias) dias = /[a-z]{3,}/i.test(String(g.dias)) ? String(g.dias).toUpperCase() : diasCompletos(g.dias);
  let htok = '';
  if (!dias || !g.hora_inicio) {
    // Segmento 2 del código: <nivel>-<DIAS><HORA>-...  (ej. B1-LM18-C3-0726 → "LM18")
    const seg = String(g.codigo || '').split('-')[1] || '';
    const mDias = seg.match(/^[A-Za-z]+/);
    const mHora = seg.match(/\d+/);
    if (!dias && mDias) dias = diasCompletos(mDias[0]);
    if (mHora) htok = mHora[0];
  }

  // 3) Horas: prefiere hora_inicio/hora_fin del backend; si no, deriva del token.
  let ini = (g.hora_inicio != null && g.hora_inicio !== '') ? horaDesdeToken(g.hora_inicio) : horaDesdeToken(htok);
  let fin = (g.hora_fin != null && g.hora_fin !== '') ? horaDesdeToken(g.hora_fin) : null;
  if (ini != null && fin == null) fin = Math.min(ini + duracionPorModalidad(g.modalidad), 22);

  const horas = (ini != null && fin != null) ? `DE ${pad2(ini)}:00 A ${pad2(fin)}:00` : '';
  return [dias, horas].filter(Boolean).join(' ').trim();
}

// Fecha larga en mayúsculas: "18 DE MAYO 2026".
const MESES_LARGO = ['ENERO','FEBRERO','MARZO','ABRIL','MAYO','JUNIO','JULIO','AGOSTO','SEPTIEMBRE','OCTUBRE','NOVIEMBRE','DICIEMBRE'];
function fmtFechaLarga(f) {
  if (!f) return '';
  const [y, m, d] = String(f).split(/[-T]/).map(Number);
  if (!y || !m || !d) return String(f).toUpperCase();
  return `${d} DE ${MESES_LARGO[m - 1]} ${y}`;
}
// Cuenta regresiva al inicio del grupo, recalculada contra la fecha REAL de hoy.
function diasParaIniciar(fecha) {
  if (!fecha) return '';
  const [y, m, d] = String(fecha).split(/[-T]/).map(Number);
  if (!y || !m || !d) return '';
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const ini = new Date(y, m - 1, d); ini.setHours(0, 0, 0, 0);
  const n = Math.round((ini - hoy) / 86400000);
  if (n < 0)  return 'Curso iniciado';
  if (n === 0) return 'Inicia hoy';
  if (n === 1) return '1 día para iniciar';
  return `${n} días para iniciar`;
}

// ── NORMALIZACIÓN DE FORMA (Bug A) ─────────────────────────────────────
// El backend (APOLLO/PROSPECTOS) devuelve las columnas en MAYÚSCULAS: CEDULA,
// NOMBRE, ETAPA, FINANCIAMIENTO, GRUPO_TENTATIVO, ASESOR_REF, COMISION_PAGADA,
// TIMESTAMP… pero TODO el frontend de ventas (tabla, tarjetas, embudo, calcResumen
// y el drawer) lee minúsculas: p.cedula, p.etapa, p.financiamiento, p.fecha_registro…
// Por eso el panel de la Asesora Demo 1 salía en CERO aunque la respuesta traía 5 prospectos:
// las filas quedaban en blanco, el embudo agrupaba todo bajo `undefined` y calcResumen
// contaba 0. Este normalizador traduce la forma del backend a la que espera la UI.
const siNoV = v => v === true || /^(s[ií]|true|1)$/i.test(String(v == null ? '' : v).trim());
function fmtCedulaV2(raw) {
  const d = String(raw == null ? '' : raw).replace(/\D/g, '');
  if (d.length === 9) return `${d[0]}-${d.slice(1, 5)}-${d.slice(5)}`;   // 000000000 → 0-0000-0000
  return String(raw == null ? '' : raw);
}
function normalizarProspecto(P) {
  if (!P || typeof P !== 'object') return P;

  // HOTFIX 2026-09-19 B: getProspectoDetalle puede devolver una forma mixta:
  // algunos campos ya normalizados en minúscula (cedula/nombre) y otros todavía
  // con encabezado de PROSPECTOS en mayúscula. La salida debe ser canónica aunque
  // exista solo una parte en minúscula; por eso ya no hacemos early-return.
  const ci = {};
  Object.entries(P).forEach(([rawKey, value]) => {
    const key = String(rawKey || '').toLowerCase();
    if (!key) return;
    const current = ci[key];
    const valueHasData = value != null && value !== '';
    const rawIsLower = rawKey === key;
    if (!(key in ci) || current == null || current === '' || (rawIsLower && valueHasData)) {
      ci[key] = value;
    }
  });
  const g = (...ks) => {
    for (const k of ks) {
      const v = ci[String(k || '').toLowerCase()];
      if (v != null && v !== '') return v;
    }
    return '';
  };

  const esMenor = siNoV(g('ES_MENOR'));
  const tutorNombre = g('TUTOR_NOMBRE');
  const tutorActual = P.tutor && typeof P.tutor === 'object' ? P.tutor : null;
  const equipo = g('CONAPE_EQUIPO');
  const fin = g('FINANCIAMIENTO');
  const etapa = g('ETAPA');
  const conapeActual = P.conape && typeof P.conape === 'object' ? P.conape : null;
  const notasRaw = g('NOTAS');
  const eventosRaw = g('CONAPE_EVENTOS');
  const docsExtraRaw = g('DOCS_EXTRA');
  const comisionPendienteRaw = g('COMISION_PENDIENTE');

  return {
    ...P,
    cedula: fmtCedulaV2(g('CEDULA')),
    nombre: g('NOMBRE'),
    correo: g('CORREO', 'EMAIL', 'CORREO_ELECTRONICO'),
    telefono: g('TELEFONO', 'TEL1', 'TELEFONO_1', 'WHATSAPP'),
    whatsapp: g('WHATSAPP', 'TELEFONO', 'TEL1', 'TELEFONO_1'),
    tipo_id: g('TIPO_ID'),
    sexo: g('SEXO'),
    provincia: g('PROVINCIA'),
    canton: g('CANTON'),
    distrito: g('DISTRITO'),
    direccion: g('DIRECCION'),
    fecha_nac: g('FECHA_NAC'),
    es_menor: esMenor,
    tutor: tutorActual || ((esMenor || tutorNombre)
      ? { nombre: tutorNombre, cedula: g('TUTOR_CEDULA'), correo: g('TUTOR_CORREO'), tel: g('TUTOR_TEL') }
      : null),
    programa: g('PROGRAMA'),
    modalidad: g('MODALIDAD'),
    financiamiento: fin,
    beca: g('BECA'),
    beca_estado: g('BECA_ESTADO'),
    grupo_tentativo: g('GRUPO_TENTATIVO'),
    conape: conapeActual || ((/conape/i.test(fin) || (equipo && equipo !== 'NINGUNO'))
      ? { equipo: equipo || 'NINGUNO', toeic: siNoV(g('CONAPE_TOEIC')), sostenimiento: g('CONAPE_SOSTENIMIENTO') }
      : null),
    como_entero: g('COMO_ENTERO'),
    asesor_ref: g('ASESOR_REF'),
    conocimientos_previos: g('CONOCIMIENTOS_PREVIOS'),
    estado_cuenta: g('ESTADO_CUENTA'),
    notas: Array.isArray(notasRaw) ? notasRaw : [],
    etapa: etapa,
    fecha_registro: g('FECHA_REGISTRO', 'TIMESTAMP', 'F_LEAD'),
    fecha_activacion: g('FECHA_ACTIVACION', 'F_ACTIVO'),
    foto_ced_frente: g('FOTO_CED_FRENTE'),
    foto_ced_dorso: g('FOTO_CED_DORSO'),
    foto_titulo: g('FOTO_TITULO'),
    // HOTFIX 2026-09-19 A: las inscripciones nuevas guardan documentos privados
    // por FILE_ID y dejan vacías las columnas FOTO_* legacy. Exponer los IDs
    // normalizados permite que el drawer distinga "guardado" de "sin archivo"
    // sin convertir documentos privados en enlaces públicos.
    ced_frente_file_id: g('CED_FRENTE_FILE_ID'),
    ced_dorso_file_id: g('CED_DORSO_FILE_ID'),
    doc_identidad_file_id: g('DOC_IDENTIDAD_FILE_ID'),
    titulo_file_id: g('TITULO_FILE_ID'),
    doc_identidad_modo: g('DOC_IDENTIDAD_MODO'),
    titulo_modo: g('TITULO_MODO'),
    // Comisión pendiente solo aplica a estudiantes ya ACTIVOS sin comisión pagada,
    // salvo que el backend ya haya enviado explícitamente el valor canónico.
    comision_pendiente: comisionPendienteRaw !== ''
      ? siNoV(comisionPendienteRaw)
      : etapa === 'ACTIVO' && !siNoV(g('COMISION_PAGADA')),
    codigo: g('CODIGO', 'CODIGO_ESTUDIANTE', 'REC_M'),
    proforma_url: g('PROFORMA_URL'),
    proforma_equipo_url: g('PROFORMA_EQUIPO_URL'),
    conape_eventos: Array.isArray(eventosRaw) ? eventosRaw : [],
    docs_extra: Array.isArray(docsExtraRaw) ? docsExtraRaw : [],
  };
}
// Mapea el resumen del backend ({ total_prospectos, por_etapa, activados_mes,
// comisiones_pendientes… }) a la forma que consume KPIRow. pago_propio_pendiente
// no lo da el backend → se deriva de la lista ya normalizada.
function mapResumenVentas(rs, lista) {
  if (!rs || rs.ok === false || typeof rs.total_prospectos !== 'number') return null;
  const pe = rs.por_etapa || {};
  const esperando = ETAPAS_CONAPE.reduce((s, k) => s + (pe[k] || 0), 0);
  const base = calcResumen(lista || []);
  return {
    total: rs.total_prospectos,
    activados_mes: rs.activados_mes || 0,
    esperando_conape: esperando,
    pago_propio_pendiente: base.pago_propio_pendiente,
    comisiones_pendientes: rs.comisiones_pendientes || 0,
  };
}

// ── ENDPOINTS GET ─────────────────────────────────────────────────────────
// Fase 3: UNA sola llamada trae todo el panel del vendedor (semana, embudo,
// prospectos ya filtrados+en una etapa, grupos con cupo). Reemplaza el viejo
// par getProspectosAsesor + getResumenVentas. FIX-VENTAS-001: ahora el fn y el
// asesor viajan en el body JSON (text/plain) — antes era POST sin body, lo que
// dejaba e.postData undefined en Apps Script ("Cannot read ... 'contents'").
// text/plain;charset=utf-8 sigue esquivando el preflight CORS. Los prospectos
// vienen en MINÚSCULAS, sin normalizar.
// F98.4-Z6-CS-PERF1: cache corto local para que el panel de ventas no quede
// bloqueado esperando Apps Script en cada recarga/navegación. El backend sigue
// siendo la fuente de verdad; las acciones del drawer limpian este cache.
const VENTAS_DASH_CACHE_TTL_MS = 90 * 1000;
function ventasDashCacheKey(asesor) {
  const u = (window.getSesion && window.getSesion()) || {};
  return 'an_ventas_dash_v1_' + String(asesor || u.nombre || u.usuario || '').trim().toUpperCase();
}
function ventasDashCacheGet(asesor) {
  try {
    const raw = sessionStorage.getItem(ventasDashCacheKey(asesor));
    if (!raw) return null;
    const obj = JSON.parse(raw);
    if (!obj || !obj.ts || (Date.now() - obj.ts) > VENTAS_DASH_CACHE_TTL_MS) return null;
    return obj.data || null;
  } catch (_) { return null; }
}
function ventasDashCachePut(asesor, data) {
  try {
    if (data && data.ok) sessionStorage.setItem(ventasDashCacheKey(asesor), JSON.stringify({ ts: Date.now(), data }));
  } catch (_) {}
}
function ventasDashCacheClear() {
  try {
    Object.keys(sessionStorage).forEach(k => { if (k.indexOf('an_ventas_dash_v1_') === 0) sessionStorage.removeItem(k); });
  } catch (_) {}
}
async function getDashboardVentas(asesor, opts = {}) {
  if (!opts.force) {
    const cached = ventasDashCacheGet(asesor);
    if (cached) return { ...cached, cache_local: true };
  }
  const res = await fetch(SCRIPT_URL_V, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      fn: 'getDashboardVentas',
      token: window.getSessionToken ? window.getSessionToken() : '',
      asesor: asesor || '',
    }),
  });
  const raw = await res.text();
  const cleaned = String(raw || '').trim();
  if (cleaned.charAt(0) === '<') {
    console.error('[Ventas] Respuesta inesperada del servicio.', { tipo: 'html', longitud: cleaned.length });
    throw new Error('No pudimos cargar el panel. Recargá la página e intentá nuevamente.');
  }
  const data = cleaned ? JSON.parse(cleaned) : { ok:false, error:'No recibimos respuesta del servicio. Intentá nuevamente.' };
  ventasDashCachePut(asesor, data);
  return data;
}
// Adaptador LIGERO (no normalizador): los campos ya vienen en minúsculas; solo
// rellenamos los alias que la tabla/drawer existentes esperan con otro nombre
// (telefono ← whatsapp, fecha_registro ← f_lead, codigo ← codigo_estudiante).
function adaptProspectoDash(p) {
  if (!p || typeof p !== 'object') return p;
  return {
    ...p,
    telefono: p.telefono || p.whatsapp || '',
    fecha_registro: p.fecha_registro || p.f_lead || '',
    codigo: p.codigo || p.codigo_estudiante || '',
  };
}

async function getProspectosAsesor(asesor) {
  // FIX-VENTAS-DATA-POST-001: POST text/plain (postVentasData), sin token ni
  // datos en la URL. El ?fn= se conserva solo como enrutador; token + asesor
  // viajan en el body JSON. Mismo shape de respuesta que antes.
  const d = await postVentasData('getProspectosAsesor', { asesor: asesor || '' });
  // Normalizar la forma MAYÚSCULAS del backend → minúsculas que espera la UI.
  if (d && Array.isArray(d.prospectos)) d.prospectos = d.prospectos.map(normalizarProspecto);
  return d;
}
function normalizarDocsExtraVentas(docs) {
  if (!Array.isArray(docs)) return [];
  return docs.map((doc, index) => {
    const d = doc && typeof doc === 'object' ? doc : {};
    const nombre = String(d.nombre_archivo || d.nombre || d.name || `Documento ${index + 1}`).trim();
    const mime = String(d.mime_type || d.mime || d.tipo || '').trim().toLowerCase()
      || (/\.pdf$/i.test(nombre) ? 'application/pdf' : '');
    return {
      ...d,
      nombre_archivo: nombre,
      mime_type: mime,
      file_id: String(d.file_id || d.fileId || d.id || '').trim(),
      size_bytes: Number(d.size_bytes || d.size || 0),
      fecha: d.fecha || d.created_at || d.fecha_subida || '',
    };
  });
}

// R30: el servidor guarda las notas en su propia hoja (FECHA, ASESOR, TEXTO).
function normalizarNotasVentas(notas) {
  return (Array.isArray(notas) ? notas : []).map(n => ({
    fecha: String(n?.FECHA || n?.fecha || '').slice(0, 10),
    autor: String(n?.ASESOR || n?.autor || ''),
    texto: String(n?.TEXTO || n?.texto || ''),
  })).filter(n => n.texto);
}
async function getProspectoDetalle(cedula) {
  // FIX-VENTAS-DOC-001: ahora va por POST text/plain (mismo patrón que postVentas),
  // NO por GET con query string. El backend v4.39.6 soporta getProspectoDetalle por
  // POST; esto elimina el Error CORS al abrir "Documentos del estudiante". El fn,
  // token y cédula viajan en el body JSON — el token ya no va en la URL.
  const d = await postVentas({
    fn:     'getProspectoDetalle',
    token:  window.getSessionToken ? window.getSessionToken() : '',
    cedula: cedula,
  });
  const p = d && (d.prospecto || (d.ok !== false ? d : null));
  if (p && typeof p === 'object') {
    const docsExtra = normalizarDocsExtraVentas(
      Array.isArray(d?.docs_extra) ? d.docs_extra : p.docs_extra
    );
    const mfRaw = d?.matricula_firmada || p.matricula_firmada || {};
    const norm = {
      ...normalizarProspecto(p),
      notas: normalizarNotasVentas(Array.isArray(d?.notas) ? d.notas : p.notas),
      docs_extra: docsExtra,
      matricula_firmada: {
        existe: mfRaw?.existe === true || String(mfRaw?.existe || '').toUpperCase() === 'TRUE',
        nombre: String(mfRaw?.nombre || '').trim(),
      },
    };
    if (d.prospecto) { d.prospecto = norm; return d; }
    return { ...d, ok: d.ok !== false, prospecto: norm };
  }
  return d;
}
function _ventasPrivateDocSafeName(name) {
  const clean = String(name || 'documento').trim().replace(/[\\/:*?"<>|]+/g, '_');
  return clean || 'documento';
}

async function _ventasPrivateDocSha256Hex(bytes) {
  if (!window.crypto?.subtle || !bytes) return '';
  const digest = await window.crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function _ventasPrivateDecodeBase64(base64) {
  const clean = String(base64 || '').replace(/\s+/g, '');
  if (!clean) return null;
  let binary;
  try { binary = window.atob(clean); }
  catch (_) { return null; }
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function descargarDocumentoExtraPrivado(cedula, fileId) {
  const ced = String(cedula || '').trim();
  const id = String(fileId || '').trim();
  if (!ced || !id) return { ok:false, error:'cedula_file_id_requeridos' };
  const r = await postVentasData('descargarDocumentoExtraPrivado', { cedula:ced, file_id:id });
  if (!r?.ok) return r || { ok:false, error:'respuesta_vacia' };
  const bytes = _ventasPrivateDecodeBase64(r.data_base64);
  const expectedSize = Number(r.size_bytes || 0);
  if (!bytes?.length || bytes.length > 5 * 1024 * 1024 || (expectedSize > 0 && expectedSize !== bytes.length)) {
    return { ok:false, error:'documento_incompleto_o_grande' };
  }
  const expectedHash = String(r.sha256 || '').trim().toLowerCase();
  if (expectedHash && window.crypto?.subtle) {
    const digestHex = await _ventasPrivateDocSha256Hex(bytes);
    if (!digestHex || digestHex !== expectedHash) return { ok:false, error:'integridad_documento_invalida' };
  }
  const mime = String(r.mime_type || 'application/octet-stream').trim().toLowerCase() || 'application/octet-stream';
  return {
    ok:true,
    private_delivery:true,
    nombre:_ventasPrivateDocSafeName(r.nombre || 'documento'),
    mime_type:mime,
    size_bytes:bytes.length,
    sha256:expectedHash,
    blob:new Blob([bytes], { type:mime }),
  };
}


const _ventasProspectPrivateDocCache = new Map();

async function descargarDocumentoProspectoPrivado(cedula, tipo, fileId = '') {
  const ced = String(cedula || '').trim();
  const kind = String(tipo || '').trim().toUpperCase();
  const id = String(fileId || '').trim();
  if (!ced || !kind) return { ok:false, error:'cedula_tipo_requeridos' };
  const cacheKey = `${ced}|${kind}|${id}`;
  const cached = _ventasProspectPrivateDocCache.get(cacheKey);
  if (cached?.ok && cached.blob) return cached;
  const r = await postVentasData('descargarDocumentoProspectoPrivado', {
    cedula: ced,
    tipo: kind,
    file_id: id,
  });
  if (!r?.ok) return r || { ok:false, error:'respuesta_vacia' };
  const bytes = _ventasPrivateDecodeBase64(r.data_base64);
  const expectedSize = Number(r.size_bytes || 0);
  if (!bytes?.length || bytes.length > 15 * 1024 * 1024 || (expectedSize > 0 && expectedSize !== bytes.length)) {
    return { ok:false, error:'documento_incompleto_o_grande' };
  }
  const expectedHash = String(r.sha256 || '').trim().toLowerCase();
  if (expectedHash && window.crypto?.subtle) {
    const digestHex = await _ventasPrivateDocSha256Hex(bytes);
    if (!digestHex || digestHex !== expectedHash) return { ok:false, error:'integridad_documento_invalida' };
  }
  const mime = String(r.mime_type || 'application/octet-stream').trim().toLowerCase();
  if (!(mime === 'application/pdf' || /^image\//.test(mime))) {
    return { ok:false, error:'tipo_documento_privado_no_permitido' };
  }
  const result = {
    ok:true,
    private_delivery:true,
    tipo:String(r.tipo || kind),
    nombre:_ventasPrivateDocSafeName(r.nombre || 'documento'),
    mime_type:mime,
    size_bytes:bytes.length,
    sha256:expectedHash,
    blob:new Blob([bytes], { type:mime }),
  };
  _ventasProspectPrivateDocCache.set(cacheKey, result);
  return result;
}

async function getResumenVentas(asesor) {
  // FIX-VENTAS-DATA-POST-001: POST text/plain (postVentasData), sin token ni
  // datos en la URL. token + asesor viajan en el body JSON; ?fn= solo enruta.
  return await postVentasData('getResumenVentas', { asesor: asesor || '' });
}
async function getGruposVentas(programa) {
  const res = await fetch(`${SCRIPT_URL_V}?fn=getGruposDisponibles&programa=${encodeURIComponent(programa)}`);
  return await res.json();
}

// ── ENDPOINTS POST (text/plain para esquivar el preflight CORS) ────────────
async function postVentas(payload = {}) {
  const token = window.getSessionToken ? window.getSessionToken() : '';
  const res = await fetch(SCRIPT_URL_V, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ ...payload, token }),
  });
  return await res.json();
}
// FIX-VENTAS-DATA-POST-001: helper SEGURO para lecturas de ventas que antes iban
// por GET con token/datos en la URL. El ?fn= se conserva como enrutador (el Apps
// Script enruta por e.parameter.fn); el token se inyecta SIEMPRE en el body JSON
// y NUNCA en la URL. text/plain;charset=utf-8 esquiva el preflight CORS.
async function postVentasData(fn, payload = {}) {
  const token = window.getSessionToken ? window.getSessionToken() : '';
  const res = await fetch(`${SCRIPT_URL_V}?fn=${encodeURIComponent(fn)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ fn, token, ...payload }),
  });
  return await res.json();
}
const agregarNotaProspecto    = (cedula, asesor, texto)               => { ventasDashCacheClear(); return postVentas({ fn:'agregarNotaProspecto', cedula, asesor, texto }); };
const subirDocumentoExtra     = (cedula, nombre_archivo, mime_type, base64) => { ventasDashCacheClear(); return postVentasData('subirDocumentoExtra', { cedula, nombre_archivo, mime_type, base64 }); };
const marcarEtapaProspecto    = (cedula, etapa, asesor)               => { ventasDashCacheClear(); return postVentas({ fn:'marcarEtapaProspecto', cedula, etapa, asesor }); };
const getGruposParaCambioV    = ()                                    => postVentasData('getGruposDisponibles', {});
const actualizarProspectoGrupo= (payload)                             => { ventasDashCacheClear(); return postVentas({ ...payload, fn:'actualizarProspectoGrupo' }); };
const cobrarMatriculaProspecto= (cedula, grupo, monto, comprobante, asesor) => { ventasDashCacheClear(); return postVentas({ fn:'cobrarMatriculaProspecto', cedula, grupo, monto, comprobante, asesor }); };
const activarEstudiante       = (cedula, grupo, asesor)               => { ventasDashCacheClear(); return postVentas({ fn:'activarEstudiante', cedula, grupo, asesor }); };

// ── VENTAS-DOC-002-B: documentos PDF del estudiante (hoja de matrícula / CONAPE) ──
// Llama al endpoint SEGURO de ventas (generarDocumentoVentas, VENTAS-DOC-002-A).
// El backend deriva el asesor del token y valida que el prospecto sea PROPIO y
// esté finalizado/activo antes de devolver la URL del PDF. NUNCA se llama
// generarDocumento directo desde ventas (eso es admin-only, sin chequeo de
// propiedad). tipo: 'CERTIFICADO' (hoja de matrícula) | 'MATRICULA_2' (CONAPE).
function f112EphemeralPdfUrl(data){
  if(!data||data.storage_mode!=='EPHEMERAL_DOWNLOAD'||data.pdf_mime!=='application/pdf'||typeof data.pdf_base64!=='string'||data.pdf_base64.length>12*1024*1024)throw Error('documento_temporal_invalido');
  const raw=window.atob(data.pdf_base64),bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  if(bytes.length<1000||bytes[0]!==37||bytes[1]!==80||bytes[2]!==68||bytes[3]!==70)throw Error('documento_temporal_invalido');
  const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
  setTimeout(()=>URL.revokeObjectURL(url),15*60*1000);
  return url;
}

async function generarDocumentoVentasSeguro({ cedula, codigo, nivel, tipo }) {
  const result=await postVentas({
    fn:     'generarDocumentoVentas',
    token:  window.getSessionToken ? window.getSessionToken() : '',
    cedula: cedula || '',
    codigo: codigo || '',
    nivel:  nivel  || 'B1',
    tipo,
    document_delivery_contract:'F112_EPHEMERAL_PDF',
  });
  if(result?.ok&&result.storage_mode==='EPHEMERAL_DOWNLOAD'){
    const url=f112EphemeralPdfUrl(result),out={...result,url};delete out.pdf_base64;return out;
  }
  return result;
}

// ── Matrícula firmada: subir PDF al expediente y notificar ─────────────────
async function subirMatriculaFirmadaVentasSeguro({ cedula, codigo, nivel, nombre_archivo, mime_type, base64, enviar_correo = false, crear_alerta = false, email = '' }) {
  return postVentasData('subirMatriculaFirmadaVentas', {
    cedula: cedula || '',
    codigo: codigo || '',
    nivel:  nivel  || 'B1',
    nombre_archivo: nombre_archivo || 'matricula_firmada.pdf',
    mime_type: mime_type || 'application/pdf',
    base64: base64 || '',
    enviar_correo,
    crear_alerta,
    email,
  });
}

async function notificarMatriculaFirmadaVentasSeguro({ cedula, codigo, canal, file_id = '', email = '' }) {
  return postVentasData('notificarMatriculaFirmadaVentas', {
    cedula: cedula || '',
    codigo: codigo || '',
    canal: canal || '',
    file_id,
    email,
  });
}

async function descargarMatriculaFirmadaPrivadaVentasSeguro({ cedula, codigo, file_id = '' }) {
  const r = await postVentasData('descargarMatriculaFirmadaPrivada', {
    cedula: cedula || '',
    codigo: codigo || '',
    file_id,
  });
  if (!r?.ok) return r || { ok:false, error:'respuesta_vacia' };
  if (String(r.mime_type || '').toLowerCase() !== 'application/pdf') return { ok:false, error:'matricula_firmada_mime_invalido' };
  const bytes = _ventasPrivateDecodeBase64(r.data_base64);
  const expectedSize = Number(r.size_bytes || 0);
  if (!bytes?.length || bytes.length > 9 * 1024 * 1024 || (expectedSize > 0 && expectedSize !== bytes.length)) {
    return { ok:false, error:'matricula_firmada_incompleta_o_grande' };
  }
  if (!(bytes[0] === 37 && bytes[1] === 80 && bytes[2] === 68 && bytes[3] === 70 && bytes[4] === 45)) {
    return { ok:false, error:'contenido_pdf_firmado_invalido' };
  }
  const expectedHash = String(r.sha256 || '').trim().toLowerCase();
  if (expectedHash && window.crypto?.subtle) {
    const digestHex = await _ventasPrivateDocSha256Hex(bytes);
    if (!digestHex || digestHex !== expectedHash) return { ok:false, error:'integridad_matricula_firmada_invalida' };
  }
  return {
    ok:true,
    private_delivery:true,
    nombre:_ventasPrivateDocSafeName(r.nombre || 'matricula_firmada.pdf'),
    mime_type:'application/pdf',
    size_bytes:bytes.length,
    sha256:expectedHash,
    blob:new Blob([bytes], { type:'application/pdf' }),
  };
}

// ── ENDPOINTS v4.27.1 (becas + proformas CONAPE) ───────────────────────────
async function getBecasDisponiblesV() {
  const res = await fetch(`${SCRIPT_URL_V}?fn=getBecasDisponibles`);
  return await res.json();
}
async function generarProformaProspecto(cedula, tipo = 'ambas') {
  // F98.4-Z6-V: la cédula y el tipo viajan por POST junto al token real.
  // tipo: 'curso' | 'equipo' | 'ambas'. El backend valida que el prospecto
  // pertenezca al asesor cuando la sesión tiene rol ventas.
  const tipoSeguro = ['curso','equipo','ambas'].includes(String(tipo || '').toLowerCase())
    ? String(tipo).toLowerCase()
    : 'ambas';
  return await postVentasData('generarProformaProspecto', {
    cedula: cedula || '',
    tipo: tipoSeguro,
  });
}
const aprobarBecaProspecto = (cedula, decision, admin) =>
  postVentas({ fn:'aprobarBecaProspecto', cedula, decision, admin });

// Convierte un File a base64 con prefijo data: (para subirDocumentoExtra)
function fileToBase64V(file) {
  return new Promise((resolve, reject) => {
    if (!file) { resolve(''); return; }
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(r.error);
    r.readAsDataURL(file);
  });
}

// ── PLACEHOLDER DE DOCUMENTO (SVG data-URI, para demo) ─────────────────────
function docPlaceholder(label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
    <defs><pattern id="s" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="14" height="14" fill="#eef1f6"/><rect width="7" height="14" fill="#e3e8f0"/></pattern></defs>
    <rect width="640" height="400" fill="url(#s)"/>
    <rect x="40" y="40" width="560" height="320" rx="16" fill="#fff" stroke="#cfd6e2" stroke-width="2"/>
    <rect x="70" y="80" width="150" height="190" rx="10" fill="#dde3ec"/>
    <rect x="250" y="95" width="300" height="20" rx="6" fill="#c2cad8"/>
    <rect x="250" y="135" width="240" height="14" rx="6" fill="#d6dce6"/>
    <rect x="250" y="165" width="280" height="14" rx="6" fill="#d6dce6"/>
    <rect x="250" y="195" width="200" height="14" rx="6" fill="#d6dce6"/>
    <text x="320" y="330" font-family="monospace" font-size="22" fill="#8b95a7" text-anchor="middle" letter-spacing="2">${label}</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

// ── DATOS DEMO (fallback cuando no hay backend / sesión) ───────────────────
// Claramente etiquetados como demo en la UI. Cero datos reales.
const HOY = '2026-05-29';
const D_FRENTE = docPlaceholder('CÉDULA · FRENTE');
const D_DORSO  = docPlaceholder('CÉDULA · DORSO');
const D_TITULO = docPlaceholder('TÍTULO ACADÉMICO');

const DEMO_PROSPECTOS = [
  {
    cedula:'990220004', nombre:'Persona QA 04', telefono:'00000001', whatsapp:'00000001',
    correo:'persona.qa1@example.invalid', programa:'INA', financiamiento:'CONAPE', etapa:'CONAPE_DOCUMENTOS',
    grupo_tentativo:'B1-LM18-1426', asesor_ref:'Asesora Demo 1', fecha_registro:'2026-05-02', comision_pendiente:false,
    provincia:'San José', canton:'Desamparados', direccion:'Barrio San Antonio, 200m sur de la iglesia, casa verde.',
    fecha_nac:'2001-03-14', sexo:'F', es_menor:false, tutor:null,
    conape:{ equipo:'BASICO', toeic:true, sostenimiento:'₡60,000 por mes' },
    foto_ced_frente:D_FRENTE, foto_ced_dorso:D_DORSO, foto_titulo:D_TITULO,
    notas:[
      { fecha:'2026-05-18', autor:'Asesora Demo 1', texto:'Subió los documentos de CONAPE. Le falta el comprobante de ingresos del tutor solidario.' },
      { fecha:'2026-05-04', autor:'Asesora Demo 1', texto:'Primer contacto por WhatsApp. Muy interesada en el programa INA, quiere el plan básico de equipo.' },
    ],
    docs_extra:[ { nombre_archivo:'orden_patronal.pdf', mime_type:'application/pdf', url:'#', fecha:'2026-05-18' } ],
    conape_eventos:[
      { fecha:'2026-05-16', titulo:'Solicitud recibida por CONAPE', detalle:'Expediente #CNP-2026-44821 asignado.' },
      { fecha:'2026-05-10', titulo:'Solicitud enviada', detalle:'Formulario en línea completado con la asesora.' },
    ],
  },
  {
    cedula:'990220005', nombre:'Persona QA 05', telefono:'00000002', whatsapp:'00000002',
    correo:'persona.qa2@example.invalid', programa:'INA', financiamiento:'CONAPE', etapa:'CONAPE_DESEMBOLSO',
    grupo_tentativo:'B1-KJ18-1426', asesor_ref:'Asesora Demo 1', fecha_registro:'2026-04-12', comision_pendiente:true,
    provincia:'Cartago', canton:'La Unión', direccion:'Tres Ríos, Urbanización Florencia, casa 12B.',
    fecha_nac:'1999-11-02', sexo:'M', es_menor:false, tutor:null,
    conape:{ equipo:'PREMIUM', toeic:false, sostenimiento:'No' },
    foto_ced_frente:D_FRENTE, foto_ced_dorso:D_DORSO, foto_titulo:D_TITULO,
    notas:[
      { fecha:'2026-05-20', autor:'Asesora Demo 1', texto:'CONAPE confirmó el desembolso. Listo para activar — coordinar grupo de inicio.' },
    ],
    docs_extra:[],
    conape_eventos:[
      { fecha:'2026-05-20', titulo:'Desembolso aprobado', detalle:'Monto girado a la academia. Pendiente activar como estudiante.' },
      { fecha:'2026-05-06', titulo:'Crédito aprobado', detalle:'CONAPE aprueba el financiamiento al 100%.' },
      { fecha:'2026-04-20', titulo:'Documentos completos', detalle:'Expediente cerrado para análisis.' },
    ],
  },
  {
    cedula:'990220006', nombre:'Persona QA 06', telefono:'00000003', whatsapp:'00000003',
    correo:'persona.qa3@example.invalid', programa:'SIN_INA', financiamiento:'PROPIO', etapa:'LEAD',
    grupo_tentativo:'B1-SA8-1426', asesor_ref:'Asesora Demo 1', fecha_registro:'2026-05-26', comision_pendiente:false,
    provincia:'San José', canton:'Curridabat', direccion:'Granadilla Norte, condominio Vistas del Este, apto 3.',
    fecha_nac:'2003-07-19', sexo:'F', es_menor:false, tutor:null,
    conape:null, foto_ced_frente:D_FRENTE, foto_ced_dorso:D_DORSO, foto_titulo:'',
    notas:[ { fecha:'2026-05-26', autor:'Asesora Demo 1', texto:'Quiere pagar matrícula esta semana. Prefiere sábados.' } ],
    docs_extra:[], conape_eventos:[],
  },
  {
    cedula:'990220007', nombre:'Persona QA 07', telefono:'00000004', whatsapp:'00000004',
    correo:'persona.qa4@example.invalid', programa:'INA', financiamiento:'CONAPE', etapa:'CONAPE_SOLICITUD',
    grupo_tentativo:'B1-LM18-1426', asesor_ref:'Asesora Demo 1', fecha_registro:'2026-05-21', comision_pendiente:false,
    provincia:'Heredia', canton:'San Rafael', direccion:'Los Ángeles, de la escuela 300m este.',
    fecha_nac:'2002-01-30', sexo:'M', es_menor:false, tutor:null,
    conape:{ equipo:'NINGUNO', toeic:true, sostenimiento:'₡40,000 por mes' },
    foto_ced_frente:D_FRENTE, foto_ced_dorso:'', foto_titulo:'',
    notas:[ { fecha:'2026-05-22', autor:'Asesora Demo 1', texto:'Inició la solicitud. Falta cargar dorso de cédula y título.' } ],
    docs_extra:[], conape_eventos:[ { fecha:'2026-05-22', titulo:'Solicitud iniciada', detalle:'Registro creado desde inscripción pública.' } ],
  },
  {
    cedula:'990220008', nombre:'Persona QA 08', telefono:'00000005', whatsapp:'00000005',
    correo:'persona.qa5@example.invalid', programa:'SIN_INA', financiamiento:'BECA', etapa:'PAGO_ACADEMIA',
    grupo_tentativo:'B1-SA8-1426', asesor_ref:'Asesora Demo 1', fecha_registro:'2026-05-08', comision_pendiente:false,
    provincia:'San José', canton:'Goicoechea', direccion:'Guadalupe, Barrio La Floresta, casa esquinera.',
    fecha_nac:'2008-09-12', sexo:'F', es_menor:true,
    tutor:{ nombre:'Persona QA 09', cedula:'990220009', correo:'persona.qa6@example.invalid', tel:'00000006' },
    conape:null, foto_ced_frente:D_FRENTE, foto_ced_dorso:D_DORSO, foto_titulo:D_TITULO,
    notas:[ { fecha:'2026-05-24', autor:'Asesora Demo 1', texto:'Beca 25% aprobada. Pendiente el pago de matrícula con descuento.' } ],
    docs_extra:[], conape_eventos:[],
  },
  {
    cedula:'990220010', nombre:'Persona QA 10', telefono:'00000007', whatsapp:'00000007',
    correo:'persona.qa7@example.invalid', programa:'INA', financiamiento:'CONAPE', etapa:'ACTIVO',
    grupo_tentativo:'B1-LM18-1426', asesor_ref:'Asesora Demo 1', fecha_registro:'2026-03-02', comision_pendiente:true,
    provincia:'Alajuela', canton:'Central', direccion:'Barrio San José, 100m norte del parque.',
    fecha_nac:'2000-05-22', sexo:'M', es_menor:false, tutor:null,
    conape:{ equipo:'BASICO', toeic:true, sostenimiento:'₡60,000 por mes' },
    foto_ced_frente:D_FRENTE, foto_ced_dorso:D_DORSO, foto_titulo:D_TITULO,
    codigo:'C17402',
    notas:[ { fecha:'2026-04-28', autor:'Asesora Demo 1', texto:'Activado como estudiante. Código C17402 generado.' } ],
    docs_extra:[], conape_eventos:[ { fecha:'2026-04-28', titulo:'Estudiante activado', detalle:'Matriculado en B1-LM18-1426.' } ],
  },
  {
    cedula:'990220011', nombre:'Persona QA 11', telefono:'00000008', whatsapp:'00000008',
    correo:'persona.qa8@example.invalid', programa:'SIN_INA', financiamiento:'PROPIO', etapa:'CANCELADO',
    grupo_tentativo:'', asesor_ref:'Asesora Demo 1', fecha_registro:'2026-04-30', comision_pendiente:false,
    provincia:'San José', canton:'Tibás', direccion:'Cinco Esquinas, de la plaza 50m sur.',
    fecha_nac:'1998-02-08', sexo:'F', es_menor:false, tutor:null,
    conape:null, foto_ced_frente:'', foto_ced_dorso:'', foto_titulo:'',
    notas:[ { fecha:'2026-05-12', autor:'Asesora Demo 1', texto:'Desistió por motivos laborales. Reintentar en el próximo cuatrimestre.' } ],
    docs_extra:[], conape_eventos:[],
  },
  {
    cedula:'990220012', nombre:'Persona QA 12', telefono:'00000009', whatsapp:'00000009',
    correo:'persona.qa9@example.invalid', programa:'INA', financiamiento:'CONAPE', etapa:'CONAPE_APROBADO',
    grupo_tentativo:'B1-KJ18-1426', asesor_ref:'Asesor Demo 2', fecha_registro:'2026-04-18', comision_pendiente:true,
    provincia:'Limón', canton:'Central', direccion:'Limón centro, Barrio Roosevelt.',
    fecha_nac:'2001-12-01', sexo:'M', es_menor:false, tutor:null,
    conape:{ equipo:'PREMIUM', toeic:true, sostenimiento:'₡60,000 por mes' },
    foto_ced_frente:D_FRENTE, foto_ced_dorso:D_DORSO, foto_titulo:D_TITULO,
    notas:[ { fecha:'2026-05-15', autor:'Asesor Demo 2', texto:'CONAPE aprobó. Esperando fecha de desembolso.' } ],
    docs_extra:[], conape_eventos:[ { fecha:'2026-05-15', titulo:'Crédito aprobado', detalle:'Pendiente desembolso.' } ],
  },
  {
    cedula:'990220013', nombre:'Persona QA 13', telefono:'00000010', whatsapp:'00000010',
    correo:'persona.qa10@example.invalid', programa:'SIN_INA', financiamiento:'PROPIO', etapa:'LEAD',
    grupo_tentativo:'', asesor_ref:'Asesor Demo 2', fecha_registro:'2026-05-27', comision_pendiente:false,
    provincia:'Puntarenas', canton:'Central', direccion:'El Roble, frente al super La Económica.',
    fecha_nac:'2004-04-04', sexo:'F', es_menor:false, tutor:null,
    conape:null, foto_ced_frente:D_FRENTE, foto_ced_dorso:'', foto_titulo:'',
    notas:[], docs_extra:[], conape_eventos:[],
  },
  {
    cedula:'990220014', nombre:'Persona QA 14', telefono:'00000011', whatsapp:'00000011',
    correo:'persona.qa11@example.invalid', programa:'INA', financiamiento:'CONAPE', etapa:'CONAPE_SOLICITUD',
    grupo_tentativo:'B1-LM18-1426', asesor_ref:'Asesor Demo 3', fecha_registro:'2026-05-19', comision_pendiente:false,
    provincia:'Guanacaste', canton:'Liberia', direccion:'Barrio Los Ángeles, casa 8.',
    fecha_nac:'2002-08-25', sexo:'F', es_menor:false, tutor:null,
    conape:{ equipo:'BASICO', toeic:false, sostenimiento:'No' },
    foto_ced_frente:D_FRENTE, foto_ced_dorso:D_DORSO, foto_titulo:'',
    notas:[], docs_extra:[], conape_eventos:[ { fecha:'2026-05-19', titulo:'Solicitud iniciada', detalle:'Registro desde inscripción pública.' } ],
  },
  {
    cedula:'990220015', nombre:'Persona QA 15', telefono:'00000012', whatsapp:'00000012',
    correo:'persona.qa12@example.invalid', programa:'SIN_INA', financiamiento:'PROPIO', etapa:'PAGO_ACADEMIA',
    grupo_tentativo:'B1-KJ18-1426', asesor_ref:'Asesor Demo 3', fecha_registro:'2026-05-11', comision_pendiente:false,
    provincia:'Heredia', canton:'Central', direccion:'Mercedes Norte, de la iglesia 200m oeste.',
    fecha_nac:'1997-06-15', sexo:'M', es_menor:false, tutor:null,
    conape:null, foto_ced_frente:D_FRENTE, foto_ced_dorso:D_DORSO, foto_titulo:D_TITULO,
    notas:[ { fecha:'2026-05-23', autor:'Asesor Demo 3', texto:'Acordó pagar matrícula el viernes. Quiere horario martes y jueves.' } ],
    docs_extra:[], conape_eventos:[],
  },
  {
    cedula:'990220016', nombre:'Persona QA 16', telefono:'00000013', whatsapp:'00000013',
    correo:'persona.qa13@example.invalid', programa:'SIN_INA', financiamiento:'BECA', etapa:'LEAD',
    grupo_tentativo:'', asesor_ref:'Asesora Demo 4', fecha_registro:'2026-05-28', comision_pendiente:false,
    provincia:'San José', canton:'Montes de Oca', direccion:'San Pedro, Barrio Dent, casa 22.',
    fecha_nac:'2009-01-18', sexo:'F', es_menor:true,
    tutor:{ nombre:'Persona QA 17', cedula:'990220017', correo:'persona.qa14@example.invalid', tel:'00000014' },
    conape:null, foto_ced_frente:D_FRENTE, foto_ced_dorso:'', foto_titulo:'',
    notas:[], docs_extra:[], conape_eventos:[],
  },
  {
    cedula:'990220018', nombre:'Persona QA 18', telefono:'00000015', whatsapp:'00000015',
    correo:'persona.qa15@example.invalid', programa:'INA', financiamiento:'CONAPE', etapa:'CONAPE_DESEMBOLSO',
    grupo_tentativo:'B1-LM18-1426', asesor_ref:'Asesora Demo 4', fecha_registro:'2026-04-08', comision_pendiente:true,
    provincia:'Cartago', canton:'Central', direccion:'Barrio El Molino, de la escuela 100m norte.',
    fecha_nac:'2000-10-09', sexo:'M', es_menor:false, tutor:null,
    conape:{ equipo:'BASICO', toeic:true, sostenimiento:'₡60,000 por mes' },
    foto_ced_frente:D_FRENTE, foto_ced_dorso:D_DORSO, foto_titulo:D_TITULO,
    notas:[ { fecha:'2026-05-21', autor:'Asesora Demo 4', texto:'Desembolso confirmado. Listo para activar.' } ],
    docs_extra:[], conape_eventos:[ { fecha:'2026-05-21', titulo:'Desembolso aprobado', detalle:'Monto girado a la academia.' } ],
  },
  {
    cedula:'990220019', nombre:'Persona QA 19', telefono:'00000016', whatsapp:'00000016',
    correo:'persona.qa16@example.invalid', programa:'INA', financiamiento:'CONAPE', etapa:'ACTIVO',
    grupo_tentativo:'B1-KJ18-1426', asesor_ref:'Administrador Demo', fecha_registro:'2026-02-20', comision_pendiente:false,
    provincia:'San José', canton:'Escazú', direccion:'San Rafael de Escazú, condominio Avalon.',
    fecha_nac:'1999-03-03', sexo:'F', es_menor:false, tutor:null,
    conape:{ equipo:'PREMIUM', toeic:true, sostenimiento:'₡60,000 por mes' },
    foto_ced_frente:D_FRENTE, foto_ced_dorso:D_DORSO, foto_titulo:D_TITULO, codigo:'C17188',
    notas:[ { fecha:'2026-04-02', autor:'Administrador Demo', texto:'Activada. Código C17188.' } ],
    docs_extra:[], conape_eventos:[ { fecha:'2026-04-02', titulo:'Estudiante activada', detalle:'Matriculada en B1-KJ18-1426.' } ],
  },
];

const DEMO_GRUPOS = [
  { codigo:'B1-LM18-1426', etiqueta:'Básico I · Lun y Mié · 6:00 p.m. · inicia 14 jul' },
  { codigo:'B1-KJ18-1426', etiqueta:'Básico I · Mar y Jue · 6:00 p.m. · inicia 15 jul' },
  { codigo:'B1-SA8-1426',  etiqueta:'Básico I · Sábados · 8:00 a.m. · inicia 19 jul' },
  { codigo:'B1-LJ18-1426', etiqueta:'Básico I · Lun a Jue · 6:00 p.m. · inicia 14 jul' },
];

// ── VISTA PREVIA DE DISEÑO (Fase 3) ────────────────────────────────────────
// NO es un fallback. Solo se activa con ?preview=fiorella | ?preview=roger en
// la URL, para revisar el rediseño sin sesión/backend. La sesión real NUNCA cae
// aquí: si getDashboardVentas falla, se muestra error + Reintentar (sin enmascarar).
// La forma replica EXACTAMENTE el contrato de getDashboardVentas.
const DEMO_DASHBOARD = {
  fiorella: {
    ok: true,
    asesor: 'ASESORA DEMO 1',
    semana_actual: { matriculas: 1, promedio_4s: 0.0 },
    embudo: [
      { etapa:'LEAD', count:0 }, { etapa:'CONAPE_SOLICITUD', count:4 },
      { etapa:'CONAPE_DOCUMENTOS', count:0 }, { etapa:'CONAPE_APROBADO_FIRMA', count:0 },
      { etapa:'CONAPE_DESEMBOLSO', count:0 }, { etapa:'CONAPE_MATRICULA', count:0 },
      { etapa:'PAGO_ACADEMIA', count:1 },
    ],
    prospectos: [
      { cedula:'990220020', nombre:'Persona QA 20', whatsapp:'00000017', correo:'persona.qa17@example.invalid', programa:'INA', modalidad:'INTENSIVO', financiamiento:'PROPIO', grupo_tentativo:'B1-LM18-C3-0726', codigo_estudiante:'99013', etapa:'PAGO_ACADEMIA', fecha_etapa:'2026-06-05', f_lead:'2026-06-04', notas:'' },
      { cedula:'990220021', nombre:'Persona QA 07', whatsapp:'00000004', correo:'persona.qa4@example.invalid', programa:'INA', modalidad:'INTENSIVO', financiamiento:'CONAPE', grupo_tentativo:'B1-LM18-C3-0726', codigo_estudiante:'', etapa:'CONAPE_SOLICITUD', fecha_etapa:'2026-05-22', f_lead:'2026-05-21', notas:'' },
      { cedula:'990220022', nombre:'Persona QA 04', whatsapp:'00000001', correo:'persona.qa1@example.invalid', programa:'INA', modalidad:'SUPER_INTENSIVO', financiamiento:'CONAPE', grupo_tentativo:'B1-KJ18-C3-0826', codigo_estudiante:'', etapa:'CONAPE_SOLICITUD', fecha_etapa:'2026-05-16', f_lead:'2026-05-02', notas:'' },
      { cedula:'990220023', nombre:'Persona QA 12', whatsapp:'00000009', correo:'persona.qa9@example.invalid', programa:'INA', modalidad:'INTENSIVO', financiamiento:'CONAPE', grupo_tentativo:'B1-KJ18-C3-0826', codigo_estudiante:'', etapa:'CONAPE_SOLICITUD', fecha_etapa:'2026-05-15', f_lead:'2026-04-18', notas:'' },
      { cedula:'990220024', nombre:'Persona QA 14', whatsapp:'00000011', correo:'persona.qa11@example.invalid', programa:'INA', modalidad:'SUPER_INTENSIVO', financiamiento:'CONAPE', grupo_tentativo:'B1-LM94-B3-0626', codigo_estudiante:'', etapa:'CONAPE_SOLICITUD', fecha_etapa:'2026-05-19', f_lead:'2026-05-19', notas:'' },
    ],
    grupos_disponibles: [
      { codigo:'B1-LM18-C3-0726', fecha_inicio:'2026-09-14', modalidad:'INTENSIVO', programa:'INA', capacidad:20 },
      { codigo:'B1-KJ18-C3-0826', fecha_inicio:'2026-09-17', modalidad:'INTENSIVO', programa:'INA', capacidad:20 },
      { codigo:'B1-LM94-B3-0626', fecha_inicio:'2026-05-18', modalidad:'SUPER_INTENSIVO', programa:'INA', capacidad:18 },
    ],
    total_prospectos: 5,
  },
  roger: {
    ok: true,
    asesor: 'ASESOR DEMO 2',
    semana_actual: { matriculas: 0, promedio_4s: 0.5 },
    embudo: [
      { etapa:'LEAD', count:2 }, { etapa:'CONAPE_SOLICITUD', count:1 },
      { etapa:'CONAPE_DOCUMENTOS', count:0 }, { etapa:'CONAPE_APROBADO_FIRMA', count:0 },
      { etapa:'CONAPE_DESEMBOLSO', count:0 }, { etapa:'CONAPE_MATRICULA', count:0 },
      { etapa:'PAGO_ACADEMIA', count:0 },
    ],
    prospectos: [
      { cedula:'990220025', nombre:'Persona QA 13', whatsapp:'00000010', correo:'persona.qa10@example.invalid', programa:'SIN_INA', modalidad:'INTENSIVO', financiamiento:'PROPIO', grupo_tentativo:'', codigo_estudiante:'', etapa:'LEAD', fecha_etapa:'2026-06-03', f_lead:'2026-06-03', notas:'' },
      { cedula:'990220026', nombre:'Persona QA 16', whatsapp:'00000013', correo:'persona.qa13@example.invalid', programa:'SIN_INA', modalidad:'INTENSIVO', financiamiento:'PROPIO', grupo_tentativo:'', codigo_estudiante:'', etapa:'LEAD', fecha_etapa:'2026-06-02', f_lead:'2026-06-02', notas:'' },
      { cedula:'990220027', nombre:'Persona QA 15', whatsapp:'00000012', correo:'persona.qa12@example.invalid', programa:'INA', modalidad:'SUPER_INTENSIVO', financiamiento:'CONAPE', grupo_tentativo:'B1-KJ18-C3-0826', codigo_estudiante:'', etapa:'CONAPE_SOLICITUD', fecha_etapa:'2026-05-28', f_lead:'2026-05-23', notas:'' },
    ],
    grupos_disponibles: [
      { codigo:'B1-LM18-C3-0726', fecha_inicio:'2026-09-14', modalidad:'INTENSIVO', programa:'INA', capacidad:20 },
      { codigo:'B1-KJ18-C3-0826', fecha_inicio:'2026-09-17', modalidad:'INTENSIVO', programa:'INA', capacidad:20 },
    ],
    total_prospectos: 3,
  },
};

// Calcula el resumen de KPIs a partir de la lista (usado en demo y como fallback)
function calcResumen(lista) {
  const esteMes = (HOY || '').slice(0,7);
  const total = lista.length;
  const activados_mes = lista.filter(p => p.etapa === 'ACTIVO' && (p.fecha_activacion || '').slice(0,7) === esteMes).length
    || lista.filter(p => p.etapa === 'ACTIVO').length; // demo: contamos activos
  const esperando_conape = lista.filter(p => ETAPAS_CONAPE.includes(p.etapa)).length;
  const pago_propio_pendiente = lista.filter(p =>
    (p.etapa === 'LEAD' || p.etapa === 'PAGO_ACADEMIA') &&
    (p.financiamiento === 'PROPIO' || p.financiamiento === 'BECA')).length;
  const comisiones_pendientes = lista.filter(p => p.comision_pendiente).length;
  return { total, activados_mes, esperando_conape, pago_propio_pendiente, comisiones_pendientes };
}

Object.assign(window, {
  SCRIPT_URL_V, WA_NUMBER_V,
  ETAPAS, EMBUDO_ETAPAS, ETAPA_MAP, ACCION_ETAPA, ETAPAS_CONAPE, ASESORES_V, FIN_MAP, PROG_MAP,
  fmtTelV, waLink, diasDesde, fmtFechaCorta, fmtFechaDDMon, fmtColones, nombrePila,
  calcularPrioridadProspecto,
  calcularEstadoEstudianteVentas,
  etapaDesdeFilaConape, mergeConapeStatusVentas,
  formatHorarioGrupo, fmtFechaLarga, diasParaIniciar, diasCompletos,
  normalizarProspecto, mapResumenVentas,
  getDashboardVentas, adaptProspectoDash,
  getProspectosAsesor, getProspectoDetalle, descargarDocumentoExtraPrivado, descargarDocumentoProspectoPrivado, getResumenVentas, getGruposVentas, ventasDashCacheClear,
  agregarNotaProspecto, subirDocumentoExtra, marcarEtapaProspecto,
  getGruposParaCambioV, actualizarProspectoGrupo,
  cobrarMatriculaProspecto, activarEstudiante, fileToBase64V,
  generarDocumentoVentasSeguro, subirMatriculaFirmadaVentasSeguro, notificarMatriculaFirmadaVentasSeguro, descargarMatriculaFirmadaPrivadaVentasSeguro,
  getBecasDisponiblesV, generarProformaProspecto, aprobarBecaProspecto,
  docPlaceholder, DEMO_PROSPECTOS, DEMO_GRUPOS, DEMO_DASHBOARD, calcResumen, HOY,
});
