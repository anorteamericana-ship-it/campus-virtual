/* global React, ReactDOM */
// F98.4-Z6-IP3J · descripciones públicas de beca
// Revisión orientada a experiencia comercial, guiado visual y mobile-first.

const CONAPE_INSCRIPCION_ACTIVA = false;
const INS_DECLARACIONES_VERSION = 'INS830-B1-20261202-v1';
const INS_TARIFA_VERSION = 'INS830-B2-20261202-v1';
const INS_TX_VERSION='INS830-B3-20261202-v1';
const INS_SECURITY_VERSION='INS830-C-20261202-v1';
let insTurnstileLoading=null;
function insLoadTurnstile(){
  if(window.turnstile&&typeof window.turnstile.render==='function')return Promise.resolve(window.turnstile);
  if(insTurnstileLoading)return insTurnstileLoading;
  insTurnstileLoading=new Promise((resolve,reject)=>{
    const script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.async=true;
    const fail=()=>{clearTimeout(timer);script.remove();reject(new Error('challenge unavailable'));};
    const timer=setTimeout(fail,15000);
    script.onload=()=>{clearTimeout(timer);if(window.turnstile&&typeof window.turnstile.render==='function')resolve(window.turnstile);else fail();};
    script.onerror=fail;document.head.appendChild(script);
  }).catch(e=>{insTurnstileLoading=null;throw e;});
  return insTurnstileLoading;
}
function InsSecurityChallenge({config,epoch,onToken}){
  const slot=React.useRef(null),[problem,setProblem]=React.useState(false),[retry,setRetry]=React.useState(0);
  const ready=config?.ins830_c_version===INS_SECURITY_VERSION&&config?.ins830_c_ready===true&&!!config?.ins830_c_sitekey;
  const sitekey=config?.ins830_c_sitekey||'';
  React.useEffect(()=>{
    onToken('');setProblem(false);
    if(!ready)return;
    let active=true,api=null,widget=null;
    insLoadTurnstile().then(t=>{
      if(!active||!slot.current)return;api=t;
      widget=t.render(slot.current,{sitekey,action:'inscripcion_submit',size:'flexible',callback:v=>{if(active){setProblem(false);onToken(typeof v==='string'?v:'');}},'expired-callback':()=>{if(active){onToken('');setProblem(true);}},'error-callback':()=>{if(active){onToken('');setProblem(true);}},'timeout-callback':()=>{if(active){onToken('');setProblem(true);}}});
    }).catch(()=>{if(active)setProblem(true);});
    return()=>{active=false;onToken('');if(api&&widget!==null)try{api.remove(widget);}catch(_){}};
  },[ready,sitekey,epoch,retry,onToken]);
  return <div className="ins-security-challenge" aria-label="Verificación de seguridad">
    <strong>Verificación de seguridad</strong>
    {ready?<><div ref={slot} className="ins-security-slot"/>{problem&&<><Alert type="error">No pudimos completar la verificación. Intentá nuevamente.</Alert><button type="button" className="ins-btn ghost" onClick={()=>setRetry(v=>v+1)}>Reiniciar verificación</button></>}</>:<Alert>El servicio de seguridad no está disponible. Contactá a admisiones.</Alert>}
    <small>La verificación evita solicitudes automatizadas; no verifica tu identidad ni confirma la matrícula.</small>
  </div>;
}
const INS_TX_SESSION_KEY='anorteam_ins830_solicitud';
function insNewRequestId(){
  if(typeof crypto?.randomUUID==='function')return crypto.randomUUID();
  const bytes=crypto.getRandomValues(new Uint8Array(16));bytes[6]=(bytes[6]&15)|64;bytes[8]=(bytes[8]&63)|128;
  const h=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
  return [h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20)].join('-');
}
function insRequestId(){
  try{const old=sessionStorage.getItem(INS_TX_SESSION_KEY);if(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(old||''))return old;}catch(_){}
  const id=insNewRequestId();
  try{sessionStorage.setItem(INS_TX_SESSION_KEY,id);}catch(_){}
  return id;
}
function insClearRequestId(){try{sessionStorage.removeItem(INS_TX_SESSION_KEY);}catch(_){}}
const INS_TX_FINAL_REJECTIONS=new Set(['cedula_duplicada_prospecto','cedula_duplicada_datos','cedula_duplicada_usuario','grupo_cerrado','grupo_no_disponible','grupo_no_resuelto','lista_espera','beca_sin_cupo','beca_requerida','beca_config_no_disponible','beca_invalida','tarifa_ordinaria_no_confirmada','montos_financiamiento_no_coinciden','programa_grupo_no_coincide','ina_identificacion_no_elegible','conape_no_disponible','financiamiento_invalido','documentos_no_guardados','documento_identidad_requerido','titulo_requerido','documento_identidad_modo_ambiguo','titulo_modo_ambiguo','documentos_fuente_no_admitidos','transaccion_revertida','solicitud_invalida','documento_invalido','solicitud_demasiado_grande','edad_minima','fecha_nacimiento_invalida','consentimiento_version_invalida','requisito_academico','consentimiento_ina_requerido','encargado_requerido','identificacion_invalida']);
const INS_VERSION = 'F98.4-Z6-IP5C-HOTFIX-SUPER94';
const INS_STORAGE_KEY = 'anorteam_inscripcion_ip5_draft';
const INS_LEGACY_STORAGE_KEYS = Object.freeze(['anorteam_inscripcion_ip3_draft']);
const INS_DRAFT_FIELDS = Object.freeze([
  'programa','modalidad','financiamiento','beca','beca_propio',
  'grupo_tentativo','conape_equipo','conape_toeic','conape_toeic_monto',
  'toeic_monto','conape_sostenimiento','como_entero','asesor_ref',
  'conocimientos_previos','aceptar_lista_espera','conape_resp_equipo','conape_resp_sost','conape_resp_toeic'
]);

function pickDraftFields(value){
  const source=value && typeof value==='object' ? value : {};
  const out={};
  INS_DRAFT_FIELDS.forEach(key=>{
    if(Object.prototype.hasOwnProperty.call(source,key)) out[key]=source[key];
  });
  return out;
}

function insUrl(){
  const u = window.APPS_SCRIPT_URL || 'https://script.google.com/macros/s/AKfycbx8O8dxCNhHQQLdRFd4vqOY_yIzE0KUG7ljk7vkieHf9hKWeund_WC0ZpuKU-Toj8sYHQ/exec';
  if(!window.APPS_SCRIPT_URL) window.APPS_SCRIPT_URL = u;
  return u;
}

const INS_TIMEOUT_MSG='El servicio tardó demasiado. Revisá tu conexión e intentá de nuevo.';
const INS_ERROR_MESSAGES={
 cedula_duplicada_prospecto:'Ya existe una solicitud o matrícula con esta identificación. Admisiones te va a contactar; si tenés dudas escribinos por WhatsApp.',
 grupo_cerrado:'El horario ya no está disponible. Volvé a elegir un grupo.',
 grupo_no_disponible:'El horario ya no está disponible. Volvé a elegir un grupo.',
 lista_espera:'Este horario está en lista de espera. Confirmá la aceptación o elegí otro horario.',
 beca_sin_cupo:'La beca ya no tiene cupos disponibles. Consultá con admisiones.',
 documentos_no_guardados:'No pudimos guardar los documentos. Revisá las fotos e intentá nuevamente.',
 edad_minima:'La edad mínima para inscribirte es de 15 años cumplidos.',
 fecha_nacimiento_invalida:'Ingresá una fecha de nacimiento válida.',
 consentimiento_version_invalida:'La versión de las declaraciones cambió. Recargá y confirmalas nuevamente.',
 requisito_academico:'Confirmá el requisito académico.',
 consentimiento_ina_requerido:'Confirmá la autorización INA.',
 encargado_requerido:'Completá los datos del encargado legal y confirmá su autorización.',
 consentimiento_almacenamiento_no_disponible:'No pudimos registrar las autorizaciones. Contactá a admisiones.',
 programa_grupo_no_coincide:'El programa del horario cambió. Volvé a elegirlo.',
 grupo_no_resuelto:'El horario ya no está disponible. Volvé a elegir un grupo.',
 financiamiento_invalido:'Seleccioná una opción de pago válida.',
 conape_no_disponible:'El financiamiento CONAPE no está disponible en esta inscripción.',
 ina_identificacion_no_elegible:'Los cursos con INA requieren cédula costarricense.',
 beca_config_no_disponible:'No pudimos verificar Beca Impacta. Contactá a admisiones.',
 beca_requerida:'Beca Impacta vuelve a estar disponible. Revisá las opciones de pago.',
 tarifa_ordinaria_no_confirmada:'Los montos cambiaron. Confirmá nuevamente la tarifa ordinaria.',
 beca_invalida:'Revisá la selección de beca.',
 montos_financiamiento_no_coinciden:'Los montos cambiaron. Revisá las opciones de pago.',
 inscripcion_ocupada:'Hay una inscripción en proceso. Reintentá la misma solicitud sin modificar sus datos.',
 transaccion_revertida:'La solicitud no se guardó. Los efectos del intento fueron revertidos. Podés intentar nuevamente.',
 transaccion_revision:'No pudimos confirmar el resultado. No cambiés los datos ni creés otra solicitud; contactá a admisiones si persiste.',
 transaccion_almacenamiento_no_disponible:'El registro seguro no está disponible. Contactá a admisiones.',
 solicitud_id_conflicto:'La solicitud anterior contiene otros datos. Contactá a admisiones antes de enviar otra.',
 seguridad_no_disponible:'La verificación de seguridad no está disponible. Contactá a admisiones.',
 verificacion_seguridad_requerida:'Completá una nueva verificación de seguridad para enviar la misma solicitud.',
 limite_solicitudes:'Hay muchas solicitudes en este momento. Intentá más tarde sin cambiar tus datos.',
 solicitud_invalida:'Revisá los datos: hay campos inválidos o demasiado extensos.',
 documento_invalido:'Revisá que los documentos finales sean imágenes JPEG válidas de hasta 3 MB.',
 solicitud_demasiado_grande:'Los documentos exceden el límite total. Volvé a cargarlos con menor tamaño.',
 identificacion_invalida:'Ingresá una identificación con formato válido.',
 consulta_privada:'Por privacidad, esta consulta requiere atención de admisiones.'
};
async function insPost(fn,payload={}){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),fn==='crearInscripcionPublica'?90000:45000);
 try{
  const res=await fetch(insUrl(),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn,...payload}),signal:controller.signal});
  let json;try{json=JSON.parse(await res.text());}catch(e){if(controller.signal.aborted)throw e;throw new Error('Respuesta inválida del servidor.');}
  if(!json||json.ok===false){const e=new Error('Solicitud rechazada');e.codes=[json?.error,json?.mensaje,json?.estado_cupo].map(v=>String(v||'').trim().toLowerCase());throw e;}return json;
 }catch(e){if(controller.signal.aborted){const error=new Error(INS_TIMEOUT_MSG);error.timeout=true;throw error;}throw e;}finally{clearTimeout(timer);}
}
function inscripcionSafeUserError(raw,fallback,context){
 if(raw?.timeout)return INS_TIMEOUT_MSG;
 for(const code of raw?.codes||[]){
  if(['cedula_duplicada_prospecto','cedula_duplicada_datos','cedula_duplicada_usuario'].includes(code))return INS_ERROR_MESSAGES.cedula_duplicada_prospecto;
  if(Object.prototype.hasOwnProperty.call(INS_ERROR_MESSAGES,code))return INS_ERROR_MESSAGES[code];
  if(/grupo.*(?:cerrad|no.disponible)|horario.*cerrad/.test(code))return INS_ERROR_MESSAGES.grupo_cerrado;
  if(/lista.de.espera|lista_espera|reservas/.test(code))return INS_ERROR_MESSAGES.lista_espera;
  if(/beca.*(?:sin.cupo|agotad)/.test(code))return INS_ERROR_MESSAGES.beca_sin_cupo;
 }
 console.warn('[inscripcion] '+context+' request failed');return fallback;
}

function clean(v){ return String(v == null ? '' : v).trim(); }
function upper(v){ return clean(v).toUpperCase(); }
function cedClean(v){ return clean(v).replace(/[^0-9A-Za-z]/g,'').toUpperCase(); }
function first(v){ return clean(v).split(/\s+/)[0] || 'estudiante'; }
function isTruthy(v){ return v === true || String(v).trim().toUpperCase() === 'TRUE' || String(v).trim().toUpperCase() === 'SI' || String(v).trim() === '1'; }
function optionLabel(value, fallback){ return clean(value) || fallback || 'Por confirmar'; }
function onlyDigits(v){ return clean(v).replace(/\D/g,''); }
function fmtMoney(v){
  const n = Number(v || 0);
  if(!n) return 'Por confirmar';
  try { return new Intl.NumberFormat('es-CR',{style:'currency',currency:'CRC',maximumFractionDigits:0}).format(n); }
  catch(_){ return '₡' + Math.round(n).toLocaleString('es-CR'); }
}
function fmtMoneyShort(v){
  const n = Number(v || 0);
  if(!n) return 'Sin costo adicional';
  return fmtMoney(n);
}
function conapeToeicAmount(group){return Number(group?.toeic_monto)||0;}
function conapeToeicAvailable(group){return group?.toeic_disponible===true && conapeToeicAmount(group)>0;}
const SOSTENIMIENTO_OPTIONS = [
  { value:'NO', label:'No solicito sostenimiento', amount:0 },
  { value:'10000', label:'Sí solicito ₡10.000 mensuales', amount:10000 },
  { value:'20000', label:'Sí solicito ₡20.000 mensuales', amount:20000 },
  { value:'30000', label:'Sí solicito ₡30.000 mensuales', amount:30000 },
  { value:'40000', label:'Sí solicito ₡40.000 mensuales', amount:40000 },
  { value:'50000', label:'Sí solicito ₡50.000 mensuales', amount:50000 },
  { value:'60000', label:'Sí solicito ₡60.000 mensuales', amount:60000 }
];
const CONAPE_EQUIPO_OPTIONS = [
  { value:'LAPTOP_319', label:'Financia tu equipo 319', amount:319000, plan:'Plan Básico', detalle:'Laptop HP 15 pulgadas · Core i3 N305 · 8 GB RAM · 256 GB SSD · Este plan incluye únicamente la laptop.', img:'assets/inscripcion/financia_equipo_319_thumb.webp' },
  { value:'LAPTOP_360', label:'Financia tu equipo 360', amount:360000, plan:'Plan Premium', detalle:'Laptop HP 15 pulgadas · Core i3 N305 · 8 GB RAM · 256 GB SSD · Headset · Mouse · Licencias · Programas básicos', img:'assets/inscripcion/financia_equipo_360_thumb.webp' }
];
function conapeEquipoLabel(v){
  const found = CONAPE_EQUIPO_OPTIONS.find(o => o.value === upper(v));
  if(found) return `${found.label} · ${fmtMoney(found.amount)}`;
  if(upper(v) === 'LAPTOP') return 'Laptop solicitada';
  return 'No solicitada';
}
function isConapeEquipoSelected(v){
  const k = upper(v);
  return k === 'LAPTOP' || k === 'LAPTOP_319' || k === 'LAPTOP_360';
}
function timeTo12h(v){
  const s = clean(v);
  if(!s) return '';
  const m = s.match(/(\d{1,2})(?::(\d{2}))?/);
  if(!m) return s;
  let h = Number(m[1]);
  const min = m[2] && m[2] !== '00' ? ':' + m[2] : '';
  const ap = h >= 12 ? 'pm' : 'am';
  h = h % 12 || 12;
  return `${h}${min}${ap}`;
}
function rangeTo12h(inicio, fin){
  const a = timeTo12h(inicio);
  const b = timeTo12h(fin);
  return a && b ? `${a} a ${b}` : '';
}
function normalizeHorarioFromGroup(g){return clean(g.hora_label||g.hora||g.HORA||'')||rangeTo12h(g.hora_inicio||g.HORA_INICIO||'',g.hora_fin||g.HORA_FIN||'')||'Por confirmar';}
function becaKey(v){
  return upper(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Z0-9]+/g,'_').replace(/^_|_$/g,'');
}
function conapeSostenimientoLabel(v){
  const k = clean(v);
  const found = SOSTENIMIENTO_OPTIONS.find(o => o.value === k);
  if(found) return found.label;
  if(upper(v) === 'SI') return 'Solicitado';
  return 'No solicitado';
}
function isSostenimientoSelected(v){
  const k = clean(v);
  return k !== '' && k !== 'NO';
}
function paymentLabel(v){
  return upper(v) === 'CONAPE' ? 'Financiado por CONAPE' : 'Matrícula con la Academia';
}
const ENGLISH_EXPERIENCE_OPTIONS = [
  'Nunca he llevado un curso o practicado el ingles',
  'Tengo el ingles básico del colegio',
  'He matriculado antes un curso de ingles, pero no aprendí nada',
  'Tengo conocimientos suficientes para aplicar prueba de ubicación'
];
function formatPercent(v){
  const n = Number(v || 0);
  if(!n) return '';
  const pct = n > 0 && n <= 1 ? n * 100 : n;
  const rounded = Math.round(pct * 100) / 100;
  return String(Number.isInteger(rounded) ? rounded.toFixed(0) : rounded.toFixed(2)).replace(/\.00$/,'').replace(/(\.[1-9]*)0+$/,'$1') + '%';
}
function simplifyTimeLabel(v){
  const raw = clean(v).toLowerCase();
  if(!raw) return 'Horario por confirmar';
  return raw
    .replace(/\./g,'')
    .replace(/\s+/g,' ')
    .replace(/:00/g,'')
    .replace(/ a m/g,'am')
    .replace(/ p m/g,'pm')
    .replace(/a\.m\.?/g,'am')
    .replace(/p\.m\.?/g,'pm')
    .replace(/am /g,'am ')
    .replace(/pm /g,'pm ')
    .replace(/^\s+|\s+$/g,'');
}
function toShortDayLabel(v){
  const raw = upper(v)
    .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/\s+/g,' ');
  const map = {
    'LUNES Y MIERCOLES':'LUN/MIE',
    'LUNES Y MIERCOLES ':'LUN/MIE',
    'LUNES / MIERCOLES':'LUN/MIE',
    'LUNES Y JUEVES':'LUN/JUE',
    'MARTES Y JUEVES':'MAR/JUE',
    'LUNES MARTES MIERCOLES Y JUEVES':'LUN-JUE',
    'LUNES, MARTES, MIERCOLES Y JUEVES':'LUN-JUE',
    'LUNES A JUEVES':'LUN-JUE',
    'SABADO':'SAB',
    'MIERCOLES Y VIERNES':'MIE/VIE',
    'LUNES Y VIERNES':'LUN/VIE',
    'MARTES Y VIERNES':'MAR/VIE',
    'DOMINGO':'DOM'
  };
  return map[raw] || clean(v) || 'Horario';
}
function formatScheduleShort(group){
  return `${toShortDayLabel(group?.dias_label)} ${simplifyTimeLabel(group?.hora_label)}`.trim();
}
function normalizeDateLabel(v){
  const raw = clean(v);
  return raw || 'Por confirmar';
}
function levelOrderKey(levelId){
  const key = upper(levelId);
  if(key.includes('B1')) return 1;
  if(key.includes('B2')) return 2;
  if(key.includes('I1')) return 3;
  if(key.includes('I2')) return 4;
  return 99;
}
function levelClass(g){
  const k = upper(g?.nivelId || g?.nivel || '');
  if(k.includes('B2') || k.includes('BÁSICO II') || k.includes('BASICO II')) return 'lvl-b2';
  if(k.includes('I1') || k.includes('INTERMEDIO I')) return 'lvl-i1';
  if(k.includes('I2') || k.includes('INTERMEDIO II')) return 'lvl-i2';
  return 'lvl-b1';
}
function modalityKey(group){
  const raw = upper(group?.modalidad || group?.modalidad_label || '');
  if(raw.includes('SUPER')) return 'SUPERINTENSIVO';
  if(raw.includes('INTENSIVO')) return 'INTENSIVO';
  if(raw.includes('LUNES') || raw.includes('MARTES')) return 'INTENSIVO';
  return 'INTENSIVO';
}
function groupStatusLabel(g){
  return upper(g?.estado_cupo) === 'LISTA_ESPERA' ? 'Lista de espera' : 'Disponible';
}

const COURSE_TYPES = [
  {
    key:'INTENSIVO',
    title:'Curso intensivo',
    subtitle:'Horario según grupo',
    detail:'Elegí el horario disponible que mejor se ajuste a tu rutina.',
    badge:'Consultá los horarios disponibles',
    icon:'⚡'
  },
  {
    key:'SUPERINTENSIVO',
    title:'Curso súper intensivo',
    subtitle:'Horario según grupo',
    detail:'Para avanzar más rápido con mayor práctica semanal.',
    badge:'Consultá los horarios disponibles',
    icon:'🚀'
  }
];

const LOCATION_DATA = {
  'San José':['San José','Escazú','Desamparados','Puriscal','Tarrazú','Aserrí','Mora','Goicoechea','Santa Ana','Alajuelita','Vázquez de Coronado','Acosta','Tibás','Moravia','Montes de Oca','Turrubares','Dota','Curridabat','Pérez Zeledón','León Cortés Castro'],
  'Alajuela':['Alajuela','San Ramón','Grecia','San Mateo','Atenas','Naranjo','Palmares','Poás','Orotina','San Carlos','Zarcero','Sarchí','Upala','Los Chiles','Guatuso','Río Cuarto'],
  'Cartago':['Cartago','Paraíso','La Unión','Jiménez','Turrialba','Alvarado','Oreamuno','El Guarco'],
  'Heredia':['Heredia','Barva','Santo Domingo','Santa Bárbara','San Rafael','San Isidro','Belén','Flores','San Pablo','Sarapiquí'],
  'Guanacaste':['Liberia','Nicoya','Santa Cruz','Bagaces','Carrillo','Cañas','Abangares','Tilarán','Nandayure','La Cruz','Hojancha'],
  'Puntarenas':['Puntarenas','Esparza','Buenos Aires','Montes de Oro','Osa','Quepos','Golfito','Coto Brus','Parrita','Corredores','Garabito','Monteverde','Puerto Jiménez'],
  'Limón':['Limón','Pococí','Siquirres','Talamanca','Matina','Guácimo']
};

const GENERIC_DISTRICTS = ['Central','San José','San Juan','San Rafael','San Pedro','Mercedes','Concepción','San Antonio','San Isidro','Guadalupe','San Francisco','Otro'];

function districtOptionsFor(canton){
  const base = canton ? [canton, 'Central'] : [];
  return Array.from(new Set(base.concat(GENERIC_DISTRICTS)));
}

function publicBecaDescription(key, pct, rawDescription){
  const desc = clean(rawDescription || '');
  if(key === 'BECA_IMPACTA'){
    return pct ? `Beca del ${pct} en todas las mensualidades` : 'Beca en todas las mensualidades';
  }
  if(key === 'BECA_MUJER'){
    return 'Beca para mujeres amas de casa, trabajadoras, estudiantes y mamas solteras.';
  }
  if(pct && /\d+\s*%/.test(desc) && !desc.includes(pct)){
    return `Beca del ${pct}`;
  }
  return desc;
}

function normalizeBeca(raw){
  if(!raw) return null;
  const name = clean(raw.nombre || raw.NOMBRE || raw.id || raw.ID);
  if(!name) return null;
  const key = becaKey(name);
  const pctRaw = raw.porcentaje_publico ?? raw.PORCENTAJE_PUBLICO ?? raw.pct_cuota ?? raw.PCT_CUOTA ?? raw.pct_matricula ?? raw.PCT_MATRICULA ?? raw.porcentaje ?? raw.PORCENTAJE ?? raw.pct_total ?? raw.PCT_TOTAL ?? 0;
  const pct = formatPercent(pctRaw);
  const cupoTotal = Number(raw.cupo_total ?? raw.CUPO_TOTAL ?? 0);
  const cupo = Number(raw.cupo_disponible ?? raw.CUPO_DISPONIBLE ?? 0);
  const activa = raw.activa === undefined ? true : !!raw.activa;
  const visible = raw.visible_inscripcion === undefined ? true : !!raw.visible_inscripcion;
  const disponibleRaw = raw.disponible;
  const disponible = disponibleRaw === undefined ? (activa && visible && (cupo > 0 || cupoTotal === 0)) : !!disponibleRaw;
  return {
    id: clean(raw.id || raw.ID || name).toUpperCase(),
    key,
    nombre: key === 'BECA_IMPACTA' ? 'BECA IMPACTA' : (key === 'BECA_MUJER' ? 'BECA MUJER' : name),
    porcentaje: pct,
    cupo_disponible: cupo,
    cupo_total:cupoTotal,
    compatible_ina:raw.compatible_ina!==false,
    compatible_sin_ina:raw.compatible_sin_ina!==false,
    agotada:typeof raw.agotada==='boolean'?raw.agotada:activa&&visible&&raw.vigente!==false&&cupoTotal>0&&cupo===0&&disponible===false,
    pct_cuota:raw.pct_cuota===undefined?Number(clean(pct).replace('%','')):Number(raw.pct_cuota),
    pct_matricula:raw.pct_matricula===undefined?0:Number(raw.pct_matricula),
    disponible,
    descripcion: publicBecaDescription(key, pct, raw.descripcion || raw.DESCRIPCION || '')
  };
}

function insImpactaForGroup(becas,group){
  const all=(becas||[]).filter(b=>b?.key==='BECA_IMPACTA');
  if(all.length!==1||!group)return null;
  const b=all[0];
  return (upper(group.programa)==='INA'?b.compatible_ina:b.compatible_sin_ina)!==false?b:null;
}
function insOrdinaryQuote(group){
  const matricula=Number(group?.precio_matricula),cuota=Number(group?.precio_cuota);
  return group?.codigo&&Number.isFinite(matricula)&&matricula>=0&&Number.isFinite(cuota)&&cuota>0?{version:INS_TARIFA_VERSION,aceptada:true,grupo:group.codigo,matricula,cuota}:null;
}
function insOrdinaryAccepted(form,group){
  const q=insOrdinaryQuote(group),a=form.tarifa_ordinaria_aceptada;
  return !form.beca&&!form.beca_propio&&!!q&&!!a&&Object.keys(q).every(k=>a[k]===q[k]);
}
function normalizeGroup(g){
  const code = clean(g.code || g.codigo || g.cod || g.CODIGO_GRUPO);
  const nivelId = clean(g.nivelId || g.nivel_id || g.NIVEL_ID || '');
  const modalidad = clean(g.modalidad || '');
  const horaLabel = normalizeHorarioFromGroup(g);
  const diasLabel = clean(g.dias_label || g.dias || g.dias_raw || '') || 'Por confirmar';
  const group = {
    ...g,
    code,
    codigo: code,
    nivel: clean(g.nivel || g.nivel_label || nivelId || 'Grupo disponible'),
    nivelId,
    programa: upper(g.programa || 'INA'),
    modalidad,
    modalidad_key: modalityKey(g),
    modalidad_label: clean(g.modalidad_label || modalidad || 'Modalidad por confirmar'),
    dias_label: diasLabel,
    dias_short: toShortDayLabel(diasLabel),
    hora_label: horaLabel,
    hora_short: simplifyTimeLabel(horaLabel),
    schedule_short: [diasLabel,horaLabel].join(' · '),
    fecha_inicio_label: normalizeDateLabel(g.fecha_inicio_label || g.fecha_inicio),
    estado_cupo: upper(g.estado_cupo || 'DISPONIBLE'),
    cupo_disponible: Number(g.cupo_disponible ?? g.cupos ?? g.cupo ?? 0),
    precio_matricula: Number(g.precio_matricula || 0),
    precio_cuota: Number(g.precio_cuota || 0),
    precio_certificado: Number(g.precio_certificado || 0),
    precio_titulo: Number(g.precio_titulo || 0),
    toeic_disponible: isTruthy(g.toeic_disponible),
    toeic_monto: Number(g.toeic_monto || 0),
    ican_aplica: isTruthy(g.ican_aplica),
    ican_dias_label: clean(g.ican_dias_label || g.ican_dias || ''),
    ican_horario: clean(g.ican_horario || '')
  };
  return group;
}

function useDraft(initial){
  const [form,setFormRaw]=React.useState(()=>{
    try{
      INS_LEGACY_STORAGE_KEYS.forEach(key=>{
        try{ localStorage.removeItem(key); }catch(_){}
      });
      const saved=JSON.parse(localStorage.getItem(INS_STORAGE_KEY)||'{}');
      const draft=pickDraftFields(saved);
      const pastBeca=clean(draft.beca || draft.beca_propio);
      const keepImpacta=['IMPACTA','BECA_IMPACTA'].includes(becaKey(pastBeca));
      const keepConape=CONAPE_INSCRIPCION_ACTIVA && draft.financiamiento==='CONAPE';
      const equipoRespondido=keepConape && draft.conape_resp_equipo===true && ['NINGUNO',...CONAPE_EQUIPO_OPTIONS.map(o=>o.value)].includes(draft.conape_equipo);
      const sostRespondido=keepConape && draft.conape_resp_sost===true && SOSTENIMIENTO_OPTIONS.some(o=>o.value===draft.conape_sostenimiento);
      const toeicRespondido=keepConape && draft.conape_resp_toeic===true && typeof draft.conape_toeic==='boolean';
      return {
        ...initial,
        ...draft,
        financiamiento:keepConape?'CONAPE':'PROPIO',
        beca:keepImpacta ? pastBeca : '',
        beca_propio:keepImpacta ? pastBeca : '',
        conape_toeic:toeicRespondido && draft.conape_toeic,
        conape_equipo:equipoRespondido ? draft.conape_equipo : 'NINGUNO',
        conape_sostenimiento:sostRespondido ? draft.conape_sostenimiento : 'NO',
        conape_resp_equipo:equipoRespondido,
        conape_resp_sost:sostRespondido,
        conape_resp_toeic:toeicRespondido,
        ...(!toeicRespondido||!draft.conape_toeic ? {conape_toeic_monto:0,toeic_monto:0} : {}),
        clave:'',
        foto_ced_frente:'',
        foto_ced_dorso:'',
        foto_titulo:''
      };
    }catch(_){
      return {...initial};
    }
  });

  const setForm=React.useCallback((patch)=>{
    setFormRaw(prev=>{
      const next=typeof patch==='function' ? patch(prev) : {...prev,...patch};
      const age=insAge(next.fecha_nac);next.es_menor=age!==null&&age>=15&&age<18;
      if(['tipo_id','cedula','grupo_tentativo','financiamiento','beca','beca_propio'].some(k=>next[k]!==prev[k])&&next.tarifa_ordinaria_aceptada===prev.tarifa_ordinaria_aceptada)next.tarifa_ordinaria_aceptada=null;
      if(!next.es_menor||['fecha_nac','nombre','tutor_nombre','tutor_cedula','tutor_tel','tutor_correo','confirm_academico','confirm_crediticio','confirm_ina'].some(k=>next[k]!==prev[k]))next.confirm_encargado=false;
      if(next.financiamiento==='CONAPE' && (!CONAPE_INSCRIPCION_ACTIVA || next.tipo_id!=='CEDULA_NACIONAL')) next.financiamiento='PROPIO';
      if(prev.financiamiento==='CONAPE' && next.financiamiento!=='CONAPE'){
        Object.assign(next,{conape_equipo:'NINGUNO',conape_sostenimiento:'NO',conape_toeic:false,conape_toeic_monto:0,toeic_monto:0,conape_resp_equipo:false,conape_resp_sost:false,conape_resp_toeic:false});
      }
      try{
        localStorage.setItem(
          INS_STORAGE_KEY,
          JSON.stringify(pickDraftFields(next))
        );
      }catch(_){}
      return next;
    });
  },[]);

  return [form,setForm];
}



const INITIAL_FORM = {
  tipo_id:'CEDULA_NACIONAL', cedula:'', nombre:'', clave:'', correo:'', whatsapp:'', telefono:'',
  sexo:'', provincia:'', canton:'', distrito:'', distrito_otro:'', direccion:'', fecha_nac:'', es_menor:false,
  tutor_nombre:'', tutor_cedula:'', tutor_correo:'', tutor_tel:'',
  programa:'INA', modalidad:'', financiamiento:'PROPIO', beca:'', beca_propio:'',
  grupo_tentativo:'', conape_equipo:'NINGUNO', conape_toeic:false, conape_toeic_monto:0, toeic_monto:0,
  conape_sostenimiento:'NO', conape_resp_equipo:false, conape_resp_sost:false, conape_resp_toeic:false, como_entero:'', asesor_ref:'', conocimientos_previos:'', aceptar_lista_espera:false,
  confirm_academico:false, confirm_crediticio:false, confirm_ina:false, confirm_encargado:false, tarifa_ordinaria_aceptada:null,
  foto_ced_frente:'', foto_ced_dorso:'', foto_titulo:''
};

const STEPS = [
  ['cedula','Cédula'], ['grupo','Curso y horario'], ['datos','Datos'], ['finanzas','Opciones de pago'], ['docs','Documentos'], ['resumen','Resumen']
];

function Header({scrollToForm}){
  return <header className="ins-hero ins-hero-compact">
    <nav className="ins-topbar" aria-label="Encabezado">
      <div className="ins-brand">
        <div className="ins-brand-mark">AN</div>
        <div><strong>Academia Norteamericana</strong><span>Inglés Conversacional · Costa Rica</span></div>
      </div>
      <div className="ins-top-actions">
        <button type="button" className="ins-top-link ins-top-button" onClick={scrollToForm}>Iniciar solicitud</button>
        <a className="ins-top-link" href="campus.html">Ya tengo acceso</a>
      </div>
    </nav>
  </header>;
}

function Stepper({step}){
  return <div className="ins-stepper" aria-label="Progreso del formulario">
    {STEPS.map((s,i)=><div key={s[0]} className={`ins-step ${i===step?'active':''} ${i<step?'done':''}`}>
      <b>{i<step?'✓':i+1}</b><span>{s[1]}</span>
    </div>)}
  </div>;
}

function Alert({type='info', children}){ return <div className={`ins-alert ${type}`} role={type==='error'?'alert':'status'}>{children}</div>; }
function Field({label, children, hint, required}){ return <label className="ins-field"><span>{label}{required && <em>*</em>}</span>{children}{hint && <small>{hint}</small>}</label>; }
function TextInput({value,onChange, ...props}){ return <input {...props} value={value || ''} onChange={e=>onChange(e.target.value)} />; }
function SelectInput({value,onChange,children,...props}){ return <select {...props} value={value || ''} onChange={e=>onChange(e.target.value)}>{children}</select>; }
function TextArea({value,onChange,...props}){ return <textarea {...props} value={value || ''} onChange={e=>onChange(e.target.value)} />; }

function captureDefaultPoints(kind){
  return kind==='title'
    ? [{x:.14,y:.08},{x:.86,y:.08},{x:.86,y:.92},{x:.14,y:.92}]
    : [{x:.10,y:.18},{x:.90,y:.18},{x:.90,y:.82},{x:.10,y:.82}];
}

function captureErrorMessage(code){
  const map={
    scanner_puntos_cruzados:'Mantené cada punto en su esquina sin cruzar las líneas.',
    scanner_cuadrilatero_no_convexo:'Revisá la posición de las cuatro esquinas.',
    scanner_geometria_degenerada:'Separá un poco más las esquinas.',
    scanner_puntos_duplicados:'Dos esquinas están demasiado juntas.',
    scanner_esquina_fuera_rango:'Mantené las esquinas dentro de la foto.',
    scanner_coordenada_no_finita:'Reiniciá las esquinas e intentá nuevamente.',
    scanner_geometria_invalida:'Reiniciá las esquinas e intentá nuevamente.'
  };
  return map[String(code||'')] ||
    'No pudimos preparar esta foto. Revisá las esquinas e intentá nuevamente.';
}

function DocumentCapture({label,value,onChange,kind='identity'}){
  const [mode,setMode]=React.useState(value?'confirmed':'empty');
  const [source,setSource]=React.useState('');
  const [points,setPointsState]=React.useState(()=>captureDefaultPoints(kind));
  const [preview,setPreview]=React.useState(null);
  const [busy,setBusy]=React.useState(false);
  const [err,setErr]=React.useState('');
  const [magnifier,setMagnifier]=React.useState(null);

  const cameraRef=React.useRef(null);
  const fileRef=React.useRef(null);
  const stageRef=React.useRef(null);
  const draggingRef=React.useRef(-1);
  const pointsRef=React.useRef(points);

  function setPoints(next){
    pointsRef.current=next;
    setPointsState(next);
  }

  function scanner(){
    if(!window.ANDocumentScanner){
      throw new Error('El editor de documentos no está disponible. Recargá la página.');
    }
    return window.ANDocumentScanner;
  }

  function reset(){
    setPoints(captureDefaultPoints(kind));
    setMagnifier(null);
    setErr('');
  }

  async function handleFile(file){
    if(!file) return;
    setBusy(true);
    setErr('');
    try{
      const data=await scanner().readFileDataUrl(file);
      onChange('');
      setSource(data);
      setPreview(null);
      setPoints(captureDefaultPoints(kind));
      setMagnifier(null);
      setMode('editor');
    }catch(e){
      setErr(captureErrorMessage(e&&e.message));
    }finally{
      setBusy(false);
    }
  }

  function pointerPosition(e){
    const stage=stageRef.current;
    if(!stage) return null;
    const r=stage.getBoundingClientRect();
    return {
      x:Math.max(0,Math.min(1,(e.clientX-r.left)/Math.max(1,r.width))),
      y:Math.max(0,Math.min(1,(e.clientY-r.top)/Math.max(1,r.height)))
    };
  }

  function showMagnifier(point){
    const stage=stageRef.current;
    if(!stage || !source) return;
    const r=stage.getBoundingClientRect();
    const zoom=3;
    const size=112;
    setMagnifier({
      backgroundImage:'url("' + source.replace(/"/g,'%22') + '")',
      backgroundSize:(r.width*zoom)+'px '+(r.height*zoom)+'px',
      backgroundPosition:
        (size/2-point.x*r.width*zoom)+'px '+
        (size/2-point.y*r.height*zoom)+'px'
    });
  }

  function tryMove(index,next){
    const current=pointsRef.current;
    const candidate=current.map((p,i)=>i===index?next:p);
    const result=scanner().validateQuad(candidate,kind);

    if(!result.valid){
      setErr(captureErrorMessage(result.code));
      return false;
    }

    setErr('');
    setPoints(candidate);
    showMagnifier(next);
    return true;
  }

  function pointerDown(index,e){
    e.preventDefault();
    draggingRef.current=index;
    showMagnifier(pointsRef.current[index]);
    try{ stageRef.current.setPointerCapture(e.pointerId); }catch(_){}
  }

  function pointerMove(e){
    if(draggingRef.current<0) return;
    const next=pointerPosition(e);
    if(next) tryMove(draggingRef.current,next);
  }

  function pointerEnd(){
    draggingRef.current=-1;
    setMagnifier(null);
  }

  function keyboardMove(index,e){
    const dirs={
      ArrowLeft:[-1,0],
      ArrowRight:[1,0],
      ArrowUp:[0,-1],
      ArrowDown:[0,1]
    };
    const d=dirs[e.key];
    if(!d) return;

    e.preventDefault();
    const step=e.shiftKey?.02:.005;
    const p=pointsRef.current[index];

    tryMove(index,{
      x:Math.max(0,Math.min(1,p.x+d[0]*step)),
      y:Math.max(0,Math.min(1,p.y+d[1]*step))
    });
  }

  async function rotate(){
    setBusy(true);
    setErr('');
    try{
      const r=await scanner().rotateSource90(source);
      setSource(r.dataUrl);
      setPreview(null);
      setPoints(captureDefaultPoints(kind));
      setMagnifier(null);
    }catch(e){
      setErr(captureErrorMessage(e&&e.message));
    }finally{
      setBusy(false);
    }
  }

  async function makePreview(){
    const geometry=scanner().validateQuad(pointsRef.current,kind);
    if(!geometry.valid){
      setErr(captureErrorMessage(geometry.code));
      return;
    }

    setBusy(true);
    setErr('');

    try{
      const r=await scanner().normalizeWithCorners(
        source,
        pointsRef.current,
        kind
      );

      setPreview(r);
      setMode('preview');

      if(r.requiresRetake){
        setErr('La foto quedó demasiado pequeña. Tomá otra más cerca del documento.');
      }
    }catch(e){
      setErr(captureErrorMessage(e&&e.message));
    }finally{
      setBusy(false);
    }
  }

  function confirm(){
    if(!preview || !preview.finalImage || preview.requiresRetake) return;

    onChange(preview.finalImage);

    setSource('');
    setPreview(null);
    setPoints(captureDefaultPoints(kind));
    setMagnifier(null);
    setErr('');
    setMode('confirmed');
  }

  function replace(){
    onChange('');
    setSource('');
    setPreview(null);
    setPoints(captureDefaultPoints(kind));
    setMagnifier(null);
    setErr('');
    setMode('empty');
  }

  let geometry={valid:true,borderRisk:false};
  if(mode==='editor' && source){
    try{
      geometry=scanner().validateQuad(points,kind);
    }catch(_){
      geometry={valid:false,borderRisk:false};
    }
  }

  return <div className={'ins-capture ins-capture-'+mode}>

    {mode==='empty' && <div className="ins-capture-empty-body">
      <span className="ins-capture-icon">📷</span>
      <strong>{label}</strong>
      <small>{busy?'Preparando foto…':'JPG, PNG o WebP · máximo 10 MB'}</small>

      <div className="ins-upload-choices">
        <button
          type="button"
          className="ins-upload-choice"
          onClick={()=>cameraRef.current?.click()}
          disabled={busy}
        >📷 Tomar foto</button>

        <button
          type="button"
          className="ins-upload-choice"
          onClick={()=>fileRef.current?.click()}
          disabled={busy}
        >📁 Subir archivo</button>
      </div>
    </div>}

    {mode==='editor' && <div>
      <div className="ins-capture-title">
        <div>
          <strong>Ajustá el documento</strong>
          <small>{label}</small>
        </div>
        <span>4 esquinas</span>
      </div>

      <p className="ins-capture-help">
        Alineá los puntos con las cuatro esquinas.
      </p>

      {err &&
        <div className="ins-capture-message error" role="alert">{err}</div>
      }

      {!err && geometry.borderRisk &&
        <div className="ins-capture-message warn">
          Revisá que los cuatro bordes del documento se vean completos.
        </div>
      }

      <div
        ref={stageRef}
        className="ins-capture-stage"
        onPointerMove={pointerMove}
        onPointerUp={pointerEnd}
        onPointerCancel={pointerEnd}
      >
        <img src={source} alt={label}/>

        <svg
          className="ins-capture-poly"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon
            points={points.map(p=>(p.x*100)+','+(p.y*100)).join(' ')}
          />
        </svg>

        {points.map((p,i)=>
          <button
            type="button"
            key={i}
            className="ins-capture-handle"
            style={{left:(p.x*100)+'%',top:(p.y*100)+'%'}}
            aria-label={'Esquina '+(i+1)+' de 4'}
            onPointerDown={e=>pointerDown(i,e)}
            onKeyDown={e=>keyboardMove(i,e)}
          >{i+1}</button>
        )}

        {magnifier &&
          <div
            className="ins-capture-magnifier"
            style={magnifier}
            aria-hidden="true"
          />
        }
      </div>

      <div className="ins-capture-actions">
        <button type="button" className="ins-btn ghost compact" onClick={rotate} disabled={busy}>↻ Rotar</button>
        <button type="button" className="ins-btn ghost compact" onClick={reset} disabled={busy}>Reiniciar</button>
        <button type="button" className="ins-btn ghost compact" onClick={()=>fileRef.current?.click()} disabled={busy}>Tomar otra</button>
        <button type="button" className="ins-btn primary compact" onClick={makePreview} disabled={busy || !geometry.valid}>{busy?'Preparando…':'Ver foto'}</button>
      </div>
    </div>}

    {mode==='preview' && preview && <div>
      <div className="ins-capture-title">
        <div>
          <strong>Revisá tu foto</strong>
          <small>{label}</small>
        </div>
        <span>Vista final</span>
      </div>

      <div className="ins-capture-preview">
        <img src={preview.finalImage} alt={'Vista final de '+label}/>
      </div>

      <p className="ins-capture-help">
        Verificá que el documento se vea completo y que el texto sea legible.
      </p>

      {preview.borderRisk && !err &&
        <div className="ins-capture-message warn">
          Revisá especialmente los bordes antes de continuar.
        </div>
      }

      {err &&
        <div className="ins-capture-message error" role="alert">{err}</div>
      }

      <div className="ins-capture-actions">
        <button type="button" className="ins-btn ghost compact" onClick={()=>{setErr('');setMode('editor');}}>Volver a ajustar</button>
        <button type="button" className="ins-btn ghost compact" onClick={()=>fileRef.current?.click()}>Tomar otra</button>
        <button type="button" className="ins-btn primary compact" onClick={confirm} disabled={preview.requiresRetake}>Usar esta foto</button>
      </div>
    </div>}

    {mode==='confirmed' && value && <div>
      <div className="ins-capture-ready-head">
        <div>
          <strong>✓ Documento listo</strong>
          <small>{label}</small>
        </div>
        <button type="button" onClick={replace}>Reemplazar</button>
      </div>

      <img
        className="ins-capture-thumb"
        src={value}
        alt={'Documento confirmado: '+label}
      />
    </div>}

    <input
      ref={cameraRef}
      className="ins-file-hidden"
      type="file"
      accept="image/jpeg,image/png,image/webp"
      capture="environment"
      onChange={e=>{
        handleFile(e.target.files&&e.target.files[0]);
        e.target.value='';
      }}
    />

    <input
      ref={fileRef}
      className="ins-file-hidden"
      type="file"
      accept="image/jpeg,image/png,image/webp"
      onChange={e=>{
        handleFile(e.target.files&&e.target.files[0]);
        e.target.value='';
      }}
    />

    {mode==='empty' && err &&
      <div className="ins-capture-message error" role="alert">{err}</div>
    }
  </div>;
}



const INS_REQUIREMENTS = [
  {key:'confirm_academico',title:'Requisito académico',text:'Confirmo que cuento con noveno año aprobado o un grado académico superior.',hint:'Obligatorio para continuar.'},
  {key:'confirm_crediticio',title:'Requisito de financiamiento',text:'Confirmo que no cuento con manchas crediticias (aplica para quienes soliciten financiamiento).',hint:'Se requiere si solicitás financiamiento CONAPE.'},
  {key:'confirm_ina',title:'Requisito acreditación INA',text:'Autorizo que mis datos personales y resultados del curso sean compartidos con el INA para fines de acreditación, conforme a la Ley N.º 8968.',hint:'Se requiere para un curso acreditado por el INA.'}
];
function insAge(value){
  const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(clean(value));if(!m)return null;
  const y=+m[1],mo=+m[2],day=+m[3],date=new Date(Date.UTC(y,mo-1,day));
  if(date.getUTCFullYear()!==y||date.getUTCMonth()+1!==mo||date.getUTCDate()!==day)return null;
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Costa_Rica',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  return +p.year-y-((+p.month<mo||(+p.month===mo&&+p.day<day))?1:0);
}
function insNormId(type,value){return type==='PASAPORTE'?upper(value).replace(/[\s-]/g,''):onlyDigits(value);}
function insNormTutorId(value){return upper(value).replace(/[\s-]/g,'');}
function insValidTutorId(value){const v=insNormTutorId(value);return ['CEDULA_NACIONAL','DIMEX','PASAPORTE'].some(type=>insValidId(type,v));}
function insValidId(type,value){const v=clean(value);return type==='CEDULA_NACIONAL'?/^\d{9}$/.test(v):type==='DIMEX'?/^\d{11,12}$/.test(v):type==='PASAPORTE'?/^[A-Za-z0-9]{5,20}$/.test(v):false;}
function insValidEmail(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(v));}
function insNormPhone(v){return clean(v).replace(/[\s().-]/g,'');}
function insValidPhone(v){return /^(?:\d{8}|\+\d{8,15})$/.test(insNormPhone(v));}
function insPhonePayload(v){const n=insNormPhone(v);return /^\+506\d{8}$/.test(n)?n.slice(4):onlyDigits(n);}
function insPersonalError(form){
  const age=insAge(form.fecha_nac);
  if(age===null||age<0||age>100)return 'Ingresá una fecha de nacimiento válida.';
  if(age<15)return 'La edad mínima para inscribirte es de 15 años cumplidos.';
  if(!insValidEmail(form.correo))return 'Ingresá un correo electrónico válido.';
  if(!insValidPhone(form.whatsapp))return 'Ingresá un WhatsApp válido: 8 dígitos o + seguido de 8 a 15 dígitos.';
  if(clean(form.telefono)&&!insValidPhone(form.telefono))return 'Ingresá un teléfono adicional válido.';
  if(age<18&&(!clean(form.tutor_nombre)||!insValidTutorId(form.tutor_cedula)||insNormTutorId(form.tutor_cedula)===cedClean(form.cedula)||!insValidPhone(form.tutor_tel)||form.confirm_encargado!==true))return 'Completá los datos válidos del encargado legal y confirmá su autorización.';
  return '';
}
function insGroupEligible(g,form){return !!g&&(upper(g.programa)!=='INA'||form.tipo_id==='CEDULA_NACIONAL');}
function RequirementCard({req,form,setForm,onChange}){
 return <label className={'ins-requirement '+(form[req.key]===true?'confirmed':'')}><input type="checkbox" checked={form[req.key]===true} onChange={e=>{setForm({[req.key]:e.target.checked});onChange?.();}}/><span className="ins-requirement-copy"><strong>{req.title}</strong><span>{req.text}</span>{req.hint&&<small>{req.hint}</small>}</span><span className="ins-requirement-state" aria-hidden="true">{form[req.key]===true?'✓ Confirmado':'Pendiente'}</span></label>;
}
const INS_GUARDIAN_REQUIREMENT={key:'confirm_encargado',title:'Confirmación del encargado legal',text:'Como encargado legal, declaro que estoy autorizado para representar al estudiante y confirmo las declaraciones y autorizaciones del Paso 1.'};

function CedulaStep({form,setForm,cedulaStatus,setCedulaStatus,setStep,setPadronName,lastVerified}){
  const [busy,setBusy]=React.useState(false);
  const [err,setErr]=React.useState('');
  const busyRef=React.useRef(false),latest=React.useRef(form),mounted=React.useRef(true);
  React.useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;};},[]);
  const [identityNotice,setIdentityNotice]=React.useState('');
  const [pendingIdentity,setPendingIdentity]=React.useState(null);
  const identityDataFields=['nombre','correo','whatsapp','telefono','sexo','provincia','canton','distrito','distrito_otro','direccion','fecha_nac','tutor_nombre','tutor_cedula','tutor_correo','tutor_tel','foto_ced_frente','foto_ced_dorso','foto_titulo'];
  latest.current=form;
  const identityKey=(type,id)=>type+':'+cedClean(id);
  function changeIdentity(patch){
    if(busyRef.current)return;
    const type=patch.tipo_id||latest.current.tipo_id;
    if(Object.prototype.hasOwnProperty.call(patch,'cedula')||Object.prototype.hasOwnProperty.call(patch,'tipo_id'))patch.cedula=insNormId(type,patch.cedula??latest.current.cedula);
    const next={...latest.current,...patch},oldKey=identityKey(latest.current.tipo_id,latest.current.cedula),newKey=identityKey(next.tipo_id,next.cedula);
    if(oldKey===newKey)return;
    const changed=lastVerified.current&&lastVerified.current!==newKey;
    if(changed){
      Object.assign(patch,{confirm_academico:false,confirm_crediticio:false,confirm_ina:false,confirm_encargado:false});
      setIdentityNotice('Cambiaste la identificación: confirmá de nuevo las declaraciones.');
    }else setIdentityNotice('');
    setPendingIdentity(null);
    latest.current={...latest.current,...patch};setForm(patch);setCedulaStatus(null);setErr('');
  }
  async function verify(confirmedKey=null){
    if(busyRef.current)return;
    const cedula=insNormId(form.tipo_id,form.cedula),type=form.tipo_id,key=identityKey(type,cedula);
    if(!insValidId(type,cedula)){setErr('Ingresá una identificación válida para el tipo seleccionado.');return;}
    if(form.confirm_academico!==true){setErr('Confirmá el requisito académico para continuar.');return;}
    const changedIdentity=lastVerified.current&&lastVerified.current!==key;
    if(changedIdentity&&identityDataFields.some(k=>clean(latest.current[k]))&&confirmedKey!==key){
      setPendingIdentity(key);setErr('');return;
    }
    if(confirmedKey&&confirmedKey!==key){setPendingIdentity(null);return;}
    setPendingIdentity(null);
    if(changedIdentity){
      const reset=Object.fromEntries(identityDataFields.map(k=>[k,'']));
      lastVerified.current=null;setPadronName('');
      latest.current={...latest.current,...reset,confirm_encargado:false};
      setForm({...reset,confirm_encargado:false});
    }
    busyRef.current=true;setBusy(true);setErr('');setCedulaStatus(null);
    const current=()=>mounted.current&&identityKey(latest.current.tipo_id,latest.current.cedula)===key;
    try{
      const r=await insPost('verificarCedulaInscripcion',{cedula:cedClean(cedula),tipo_id:latest.current.tipo_id});
      if(!current())return;
      if(r.formatoValido!==true||r.puedeContinuar!==true){setErr('No pudimos confirmar el formato de la identificación. Contactá a admisiones.');return;}
      if(!current())return;
      lastVerified.current=key;setCedulaStatus({...r,verifiedKey:key});setStep(1);
    }catch(e){if(current())setErr(inscripcionSafeUserError(e,'No pudimos verificar la identificación. Intentá nuevamente.','verificarCedulaInscripcion'));}
    finally{busyRef.current=false;if(mounted.current)setBusy(false);}
  }

  const motivo = upper(cedulaStatus?.motivo);
  return <section className="ins-card ins-step-card" id="inscripcion-form">
    <div className="ins-card-head"><span>Paso 1</span><h2>Verificá tu identificación</h2><p>Validamos el formato de tu identificación. Por privacidad, admisiones revisará si ya existe una solicitud al recibirla.</p></div>
    <div className="ins-grid two">
      <Field label="Tipo de identificación" required>
        <SelectInput value={form.tipo_id} disabled={busy} onChange={v=>changeIdentity({tipo_id:v})}>
          <option value="CEDULA_NACIONAL">Cédula nacional</option>
          <option value="DIMEX">DIMEX</option>
          <option value="PASAPORTE">Pasaporte</option>
        </SelectInput>
      </Field>
      <Field label="Número de identificación" required hint={form.tipo_id==='PASAPORTE'?'Ejemplo: AB123456':form.tipo_id==='DIMEX'?'11 o 12 dígitos, sin guiones':'9 dígitos, sin guiones. Ejemplo: 102340567'}>
        <TextInput inputMode={form.tipo_id==='PASAPORTE'?'text':'numeric'} disabled={busy} autoComplete="off" value={form.cedula} onChange={v=>changeIdentity({cedula:v})} onKeyDown={e=>{if(e.key==='Enter'&&!busyRef.current)verify();}} />
      </Field>
    </div>
    {err && <Alert type="error">{err}</Alert>}
    {identityNotice && <Alert>{identityNotice}</Alert>}
    {pendingIdentity && <div className="ins-subcard" role="alert" aria-label="Confirmar cambio de identificación"><strong>Esta identificación es distinta a la que ya verificaste. Si continuás, se borrarán los datos y documentos cargados.</strong><div className="ins-actions"><button type="button" className="ins-btn ghost" onClick={()=>setPendingIdentity(null)}>Cancelar</button><button type="button" className="ins-btn primary" onClick={()=>verify(pendingIdentity)} disabled={busy}>Sí, borrar y continuar</button></div></div>}
    <fieldset className="ins-requirements"><legend>Confirmaciones de requisitos</legend><p>Marcá las declaraciones que correspondan a tu solicitud.</p>
      {INS_REQUIREMENTS.map(req=><RequirementCard key={req.key} req={req} form={form} setForm={setForm} onChange={()=>setErr('')}/>)}
    </fieldset>
    {cedulaStatus && cedulaStatus.puedeContinuar && <Alert type="ok">Formato de identificación válido. Ahora elegí tu curso y horario.</Alert>}
    <div className="ins-actions right"><button type="button" className="ins-btn primary" onClick={()=>verify()} disabled={busy||!!pendingIdentity}>{busy?'Verificando…':'Verificar y continuar'}</button></div>
  </section>;
}

function CourseTypeCard({type,selected,count,onSelect,includeICAN=false}){
  return <button type="button" className={`ins-course-card ${selected?'selected':''}`} onClick={()=>onSelect(type.key)}>
    <div className="ins-course-head"><span>{type.icon}</span><b>{count || 0} horarios</b></div>
    <h3>{type.title}</h3>
    <p>{type.subtitle}</p>
    <small>{type.detail}</small>
    <strong>{type.badge}</strong>
  </button>;
}

function GroupCard({group,selected,onSelect,disabled=false}){
  const withINA = upper(group.programa) === 'INA';
  const icanDay = {'V':'viernes','S':'sábado','L':'lunes','K':'martes','M':'miércoles','J':'jueves','D':'domingo'}[upper(group.ican_dias_label)] || clean(group.ican_dias_label);
  return <button type="button" className={`ins-group-card ${levelClass(group)} ${selected?'selected':''}`} disabled={disabled} aria-disabled={disabled} onClick={()=>{if(!disabled)onSelect(group);}}>
    <div className="ins-group-top"><span>{group.nivel}</span><b>{groupStatusLabel(group)}</b></div>
    <h3>{group.dias_label || 'Por confirmar'} · {group.hora_label || 'Por confirmar'}</h3>
    {disabled && <small>Los cursos con INA requieren cédula costarricense</small>}
    {(withINA || group.ican_aplica) && <small className="ins-group-ican-day">Club iCAN: {icanDay || 'Por confirmar'}{group.ican_horario ? ' · '+group.ican_horario : ''}</small>}
    <p>{group.modalidad_label || 'Por confirmar'}</p>
    {withINA && <div className="ins-group-ina"><b>CON INA</b></div>}
    <dl>
      <div><dt>Inicio</dt><dd>{group.fecha_inicio_label}</dd></div>
      <div><dt>Cupos</dt><dd>{group.estado_cupo === 'LISTA_ESPERA'?'Reserva':'Disponible'}</dd></div>
    </dl>
    <small>Código: {group.codigo}</small>
  </button>;
}

function GroupStep({groups,loading,error,form,setForm,selectedGroup,setSelectedGroup,setStep,reloadGroups}){
  const [requirementError,setRequirementError]=React.useState('');
  const [courseType,setCourseType]=React.useState(form.modalidad ? modalityKey({modalidad:form.modalidad}) : '');
  const onlyINA = groups.length > 0 && groups.every(g => upper(g.programa) === 'INA');
  const counts = React.useMemo(()=>{
    const acc = {INTENSIVO:0, SUPERINTENSIVO:0};
    groups.forEach(g=>{ const key = modalityKey(g); acc[key] = (acc[key] || 0) + 1; });
    return acc;
  }, [groups]);
  const filtered = React.useMemo(()=>{
    const base = groups.filter(g=>!courseType || modalityKey(g) === courseType);
    return base.slice().sort((a,b)=>{
      const lv = levelOrderKey(a.nivelId || a.nivel) - levelOrderKey(b.nivelId || b.nivel);
      if(lv !== 0) return lv;
      return (a.schedule_short || '').localeCompare(b.schedule_short || '');
    });
  }, [groups, courseType]);
  const grouped = React.useMemo(()=>{
    const map = {};
    filtered.forEach(g=>{
      const key = g.nivel || 'Grupo disponible';
      if(!map[key]) map[key] = [];
      map[key].push(g);
    });
    return map;
  }, [filtered]);

  function chooseCourseType(key){
    if(courseType===key)return;
    setCourseType(key);
    setForm({ modalidad: key === 'SUPERINTENSIVO' ? 'SUPERINTENSIVO' : 'INTENSIVO', grupo_tentativo:'',conape_toeic:false,conape_resp_toeic:false,conape_toeic_monto:0,toeic_monto:0 });
    if(selectedGroup){
      setSelectedGroup(null);
    }
  }

  function chooseGroup(g){
    if(!insGroupEligible(g,form))return;
    setSelectedGroup(g);
    setForm({
      grupo_tentativo:g.codigo,
      programa:g.programa || form.programa,
      modalidad:g.modalidad || courseType,
      conape_toeic:form.grupo_tentativo===g.codigo && conapeToeicAvailable(g) && form.conape_resp_toeic===true ? !!form.conape_toeic : false,
      conape_resp_toeic:form.grupo_tentativo===g.codigo && form.conape_resp_toeic===true && (!form.conape_toeic||conapeToeicAvailable(g)),
      conape_toeic_monto:form.grupo_tentativo===g.codigo && form.conape_toeic && conapeToeicAvailable(g)?conapeToeicAmount(g):0,
      toeic_monto:form.grupo_tentativo===g.codigo && form.conape_toeic && conapeToeicAvailable(g)?conapeToeicAmount(g):0,
      aceptar_lista_espera: g.estado_cupo === 'DISPONIBLE' ? false : form.aceptar_lista_espera
    });
  }

  return <section className="ins-card ins-step-card">
    <div className="ins-card-head"><span>Paso 2</span><h2>Elegí tu curso y tu horario</h2><p>Primero elegí el tipo de curso. Después te mostramos únicamente los horarios disponibles para esa opción.</p></div>
    {onlyINA && <div className="ins-ina-banner" role="note">
      <div className="ins-ina-copy">
        <span>Programa acreditado por el INA</span>
        <h3>Inglés Conversacional <em>CON INA</em></h3>
        <p><strong>Incluye Club iCAN:</strong> Consultá los días y horarios de cada grupo.</p>
      </div>
      <img src="assets/inscripcion/logo-ina-acreditacion-2027.webp?v=F111INAINSC20261029R2" alt="Unidad de Acreditación e Instituto Nacional de Aprendizaje (INA)" loading="eager" />
    </div>}
    <div className="ins-course-grid">
      {COURSE_TYPES.map(type=><CourseTypeCard key={type.key} type={type} selected={courseType===type.key} count={counts[type.key]} includeICAN={onlyINA} onSelect={chooseCourseType} />)}
    </div>
    {loading && <div className="ins-skeleton-list"><span></span><span></span><span></span></div>}
    {error && <Alert type="error">{error}</Alert>}
    {!courseType && !loading && <Alert>Seleccioná uno de los dos tipos de curso para ver tus horarios disponibles.</Alert>}
    {!loading && !error && courseType && filtered.length===0 && <Alert>No encontramos horarios activos para esta modalidad. Probá la otra opción o actualizá la lista.</Alert>}
    {courseType && Object.keys(grouped).map(level=><div key={level} className="ins-level-block">
      <div className="ins-level-title"><span className={`ins-level-dot ${levelClass(grouped[level][0])}`}></span><strong>{level}</strong></div>
      <div className="ins-groups-grid">{grouped[level].map(g=><GroupCard key={g.codigo} group={g} selected={selectedGroup?.codigo===g.codigo} onSelect={chooseGroup} disabled={!insGroupEligible(g,form)} />)}</div>
    </div>)}
    <button type="button" className="ins-btn ghost" disabled={loading} onClick={reloadGroups}>Actualizar horarios</button>
    {!loading && groups.length>0 && !groups.some(g=>insGroupEligible(g,form)) && <Alert>Los cursos con INA requieren cédula costarricense. No hay horarios elegibles; contactá a admisiones.</Alert>}
    {requirementError && <Alert type="error">{requirementError}</Alert>}
    {selectedGroup && insGroupEligible(selectedGroup,form) && upper(selectedGroup.programa)==='INA' && <RequirementCard req={INS_REQUIREMENTS[2]} form={form} setForm={setForm} onChange={()=>setRequirementError('')}/> }
    {selectedGroup && insGroupEligible(selectedGroup,form) && <div className="ins-selected-box">
      <div><span>Horario seleccionado</span><strong>{selectedGroup.nivel} · {selectedGroup.schedule_short}</strong><small>Inicio {selectedGroup.fecha_inicio_label} · {groupStatusLabel(selectedGroup)}</small></div>
      <button type="button" className="ins-btn primary" onClick={()=>{if(upper(selectedGroup?.programa)==='INA' && form.confirm_ina!==true){setRequirementError('Para este programa acreditado por el INA, confirmá la autorización de acreditación INA.');return;}setRequirementError('');setStep(2);}}>Continuar</button>
    </div>}
  </section>;
}

function DatosStep({form,setForm,setStep,padronName}){
  const [err,setErr]=React.useState('');
  const cantons = React.useMemo(()=> LOCATION_DATA[form.provincia] || [], [form.provincia]);
  const districtOptions = React.useMemo(()=> districtOptionsFor(form.canton), [form.canton]);

  function updateProvince(v){
    setForm({provincia:v, canton:'', distrito:'', distrito_otro:''});
  }
  function updateCanton(v){
    setForm({canton:v, distrito:'', distrito_otro:''});
  }
  function updateDistrict(v){
    setForm({distrito:v, distrito_otro: v==='Otro' ? form.distrito_otro : ''});
  }
  function next(){
    const invalid=insPersonalError(form);if(invalid){setErr(invalid);return;}
    const missing=[];
    if(!clean(form.nombre)) missing.push('nombre completo');
    if(!clean(form.correo)) missing.push('correo electrónico');
    if(!clean(form.whatsapp)) missing.push('WhatsApp principal');
    if(!clean(form.fecha_nac)) missing.push('fecha de nacimiento');
    if(!clean(form.sexo)) missing.push('sexo');
    if(!clean(form.provincia)) missing.push('provincia');
    if(!clean(form.canton)) missing.push('cantón');
    if(!clean(form.distrito)) missing.push('distrito');
    if(upper(form.distrito)==='OTRO' && !clean(form.distrito_otro)) missing.push('detalle del distrito');
    if(!clean(form.direccion)) missing.push('dirección exacta');
    if(form.es_menor && (!clean(form.tutor_nombre) || !clean(form.tutor_cedula) || !clean(form.tutor_tel))) missing.push('datos del encargado');
    if(missing.length){ setErr('Falta completar: ' + missing.join(', ') + '.'); return; }
    setErr('');
    setStep(3);
  }

  return <section className="ins-card ins-step-card">
    <div className="ins-card-head"><span>Paso 3</span><h2>Datos personales</h2><p>Completá esta información para que admisiones pueda revisar y dar continuidad a tu solicitud.</p></div>
    <Alert>Ingresá tu nombre tal como aparece en tu documento de identificación.</Alert>
    <div className="ins-grid two">
      <Field label="Nombre completo" required><TextInput value={form.nombre} onChange={v=>setForm({nombre:v})} autoComplete="name" /></Field>
      <Field label="Correo electrónico" required><TextInput type="email" value={form.correo} onChange={v=>setForm({correo:v})} autoComplete="email" /></Field>
      <Field label="WhatsApp principal" required><TextInput inputMode="tel" value={form.whatsapp} onChange={v=>setForm({whatsapp:v})} autoComplete="tel" /></Field>
      <Field label="Teléfono adicional"><TextInput inputMode="tel" value={form.telefono} onChange={v=>setForm({telefono:v})} /></Field>
      <Field label="Fecha de nacimiento" required><TextInput type="date" value={form.fecha_nac} onChange={v=>setForm({fecha_nac:v})} /></Field>
      <Field label="Sexo" required><SelectInput value={form.sexo} onChange={v=>setForm({sexo:v})}><option value="">Seleccionar</option><option value="F">Femenino</option><option value="M">Masculino</option><option value="NO_INDICA">Prefiero no indicar</option></SelectInput></Field>
      <Field label="Provincia" required><SelectInput value={form.provincia} onChange={updateProvince}><option value="">Seleccionar</option>{Object.keys(LOCATION_DATA).map(p=><option key={p} value={p}>{p}</option>)}</SelectInput></Field>
      <Field label="Cantón" required><SelectInput value={form.canton} onChange={updateCanton} disabled={!form.provincia}><option value="">{form.provincia ? 'Seleccionar' : 'Primero elegí provincia'}</option>{cantons.map(c=><option key={c} value={c}>{c}</option>)}</SelectInput></Field>
      <Field label="Distrito" required><SelectInput value={form.distrito} onChange={updateDistrict} disabled={!form.canton}><option value="">{form.canton ? 'Seleccionar' : 'Primero elegí cantón'}</option>{districtOptions.map(d=><option key={d} value={d}>{d}</option>)}</SelectInput></Field>
      <p className="ins-note">Tu acceso al Campus se activará mediante el correo electrónico confirmado, cuando corresponda crear tu cuenta. No necesitás contraseña en esta inscripción.</p>
    </div>
    {upper(form.distrito)==='OTRO' && <Field label="Escribí tu distrito" required><TextInput value={form.distrito_otro} onChange={v=>setForm({distrito_otro:v})} /></Field>}
    <Field label="Dirección exacta" required><TextArea rows="3" value={form.direccion} onChange={v=>setForm({direccion:v})} placeholder="Ejemplo: de la iglesia 200 norte y 50 este, casa blanca portón negro." /></Field>
    <label className="ins-check"><input type="checkbox" checked={!!form.es_menor} disabled aria-label="Menor de edad calculado por fecha de nacimiento" /><span>El estudiante es menor de edad</span></label>
    {form.es_menor && <div className="ins-subcard"><h3>Datos del encargado</h3><div className="ins-grid two">
      <Field label="Nombre del encargado" required><TextInput value={form.tutor_nombre} onChange={v=>setForm({tutor_nombre:v})} /></Field>
      <Field label="Identificación del encargado (cédula, DIMEX o pasaporte)" required><TextInput value={form.tutor_cedula} onChange={v=>setForm({tutor_cedula:insNormTutorId(v)})} /></Field>
      <Field label="Teléfono del encargado" required><TextInput inputMode="tel" value={form.tutor_tel} onChange={v=>setForm({tutor_tel:v})} /></Field>
      <Field label="Correo del encargado"><TextInput type="email" value={form.tutor_correo} onChange={v=>setForm({tutor_correo:v})} /></Field>
    </div><RequirementCard req={INS_GUARDIAN_REQUIREMENT} form={form} setForm={setForm} onChange={()=>setErr('')}/></div>}
    {err && <Alert type="error">{err}</Alert>}
    <div className="ins-actions"><button type="button" className="ins-btn ghost" onClick={()=>setStep(1)}>Atrás</button><button type="button" className="ins-btn primary" onClick={next}>Continuar</button></div>
  </section>;
}


const CONAPE_QUESTIONS = [
  {flag:'conape_resp_equipo',label:'Laptop',title:'¿Querés financiar una laptop?',help:'Elegí el paquete de equipo que querés incluir.'},
  {flag:'conape_resp_sost',label:'Sostenimiento',title:'¿Querés solicitar sostenimiento mensual?',help:'Elegí el monto mensual que necesitás.'},
  {flag:'conape_resp_toeic',label:'TOEIC',title:'¿Querés incluir la certificación TOEIC?',help:'Elegí si querés agregar la certificación a tu propuesta.'}
];
function conapeMissing(form){
  return CONAPE_QUESTIONS.filter(q=>form[q.flag]!==true);
}
function conapeExtrasTotal(form,group){
  const equipo=CONAPE_EQUIPO_OPTIONS.find(o=>o.value===upper(form.conape_equipo));
  return (form.conape_resp_equipo===true ? (equipo?.amount || 0) : 0) +
    (form.conape_resp_toeic===true && form.conape_toeic && conapeToeicAvailable(group) ? conapeToeicAmount(group) : 0);
}
function conapeExtrasMoney(n){ return n ? fmtMoney(n) : '₡0'; }

function ProformaDetails({summaries,form,group,lastChange,showNotice=true}){
  return <>
    <div className="ins-conape-chips">{summaries.map(s=><span key={s.flag} className={'ins-conape-chip '+(form[s.flag]!==true?'pending':s.chip?'added':'none')}>{form[s.flag]!==true?s.label+' · pendiente':s.chip?'✓ '+s.chip:s.label+' · no'}</span>)}</div>
    <div className="ins-conape-course">Curso: matrícula {fmtMoney(group?.precio_matricula)} · mensualidad {fmtMoney(group?.precio_cuota)}</div>
    <div className="ins-conape-change" aria-live="polite">{lastChange || 'Elegí las opciones para actualizar tu propuesta.'}</div>
    {showNotice&&<small>Preliminar · no es la proforma oficial; admisiones la emite después de revisar</small>}
  </>;
}
function ConapeWizard({form,setForm,group,question,setQuestion,lastChange,setLastChange,toeicAvailable,toeicAmount}){
  const titleRef=React.useRef(null);
  const [editMode,setEditMode]=React.useState(false);
  const [detailOpen,setDetailOpen]=React.useState(false);
  React.useEffect(()=>{titleRef.current?.focus({preventScroll:true});},[question]);
  const equipo=CONAPE_EQUIPO_OPTIONS.find(o=>o.value===upper(form.conape_equipo));
  const sost=SOSTENIMIENTO_OPTIONS.find(o=>o.value===String(form.conape_sostenimiento));
  const summaries=[
    {label:'Laptop',answer:equipo ? equipo.plan+' · '+fmtMoney(equipo.amount) : 'No solicitada',chip:equipo ? 'Laptop '+equipo.plan.replace('Plan ','')+' '+fmtMoney(equipo.amount) : '',flag:'conape_resp_equipo'},
    {label:'Sostenimiento',answer:sost?.amount ? fmtMoney(sost.amount)+' por mes' : 'No solicitado',chip:sost?.amount ? 'Sostenimiento '+fmtMoney(sost.amount)+'/mes' : '',flag:'conape_resp_sost'},
    {label:'TOEIC',answer:form.conape_toeic ? fmtMoney(toeicAmount) : 'No solicitado',chip:form.conape_toeic ? 'TOEIC '+fmtMoney(toeicAmount) : '',flag:'conape_resp_toeic'}
  ];
  const active=question===null ? null : CONAPE_QUESTIONS[question];
  const options=question===0 ? [
    {value:'NINGUNO',title:'No, gracias',amount:0},
    ...CONAPE_EQUIPO_OPTIONS.map(o=>({...o,title:o.plan}))
  ] : question===1 ? SOSTENIMIENTO_OPTIONS.map(o=>({...o,title:o.amount ? fmtMoney(o.amount)+' por mes' : 'No, gracias'})) :
    [{value:false,title:'No, gracias',amount:0},{value:true,title:'Sí, incluir TOEIC',amount:toeicAmount,disabled:!toeicAvailable}];
  function selected(o){
    if(!active || form[active.flag]!==true) return false;
    return question===0 ? upper(form.conape_equipo)===o.value : question===1 ? String(form.conape_sostenimiento)===o.value : !!form.conape_toeic===o.value;
  }
  function choose(o){
    if(o.disabled) return;
    if(question===0) setForm({conape_equipo:o.value,conape_resp_equipo:true});
    if(question===1) setForm({conape_sostenimiento:o.value,conape_resp_sost:true});
    if(question===2) setForm({conape_toeic:o.value,conape_toeic_monto:o.value?toeicAmount:0,toeic_monto:o.value?toeicAmount:0,conape_resp_toeic:true});
    setLastChange(o.amount ? '+ '+fmtMoney(o.amount)+(question===1?'/mes':'')+' · '+active.label+(question===0?' agregada':' agregado') : active.label+(question===0?': no solicitada':': no solicitado'));
    if(editMode){setEditMode(false);setQuestion(null);}
  }
  function forward(){
    if(!active || form[active.flag]!==true) return;
    if(question<2) setQuestion(question+1);
    else {
      const missing=CONAPE_QUESTIONS.findIndex(q=>form[q.flag]!==true);
      setQuestion(missing<0 ? null : missing);
    }
  }
  return <div className="ins-subcard conape-panel">
    <div className="ins-conape-title">
      <div><h3>Opciones CONAPE</h3><p>Armá tu propuesta. Admisiones confirma condiciones, montos y disponibilidad antes de formalizar.</p></div>
      <span>{group?.codigo || 'Grupo por confirmar'}</span>
    </div>
    {active ? <div className="ins-conape-wizard">
      <div className="ins-conape-progress" aria-live="polite"><strong>Pregunta {question+1} de 3</strong><div className="ins-conape-segments" aria-hidden="true">{CONAPE_QUESTIONS.map((q,i)=><span key={q.flag} className={i===question?'current':form[q.flag]===true?'done':''}/>)}</div></div>
      <h4 ref={titleRef} tabIndex={-1}>{active.title}</h4><p>{active.help}</p><div className="ins-conape-option-label">ELEGÍ TU OPCIÓN</div>
      <div className="ins-conape-options">
        {options.map(o=><button key={String(o.value)} type="button" aria-pressed={selected(o)} disabled={!!o.disabled} className="ins-conape-choice" onClick={()=>choose(o)}>
          {o.img && <span className="ins-conape-equipment-photo"><img src={o.img} alt={o.plan+' · equipo y accesorios'}/></span>}
          <span className="ins-conape-choice-copy"><strong>{o.title}</strong>{question!==1&&o.amount>0&&<span className="ins-conape-price">{fmtMoney(o.amount)}</span>}{o.detalle&&<span className="ins-conape-detail">{o.detalle}</span>}{o.disabled&&<span>No disponible para este grupo</span>}</span>
          <span className="ins-conape-choice-status">{o.disabled?'No disponible':selected(o)?(o.amount?'En tu proforma ✓':'Elegido'):'Elegir'}</span>
        </button>)}
      </div>
      {question===1&&<p className="ins-conape-note">Sujeto a requisitos y aprobación de CONAPE. No se aprueba desde este formulario.</p>}
      <div className="ins-conape-nav">{question>0&&<button type="button" className="ins-btn ghost" onClick={()=>setQuestion(question-1)}>Atrás</button>}<button type="button" className="ins-btn primary" disabled={form[active.flag]!==true} onClick={forward}>{question===2?'Listo':'Siguiente'}</button></div>
    </div> : <div className="ins-conape-summary"><h4>Extras elegidos</h4>{summaries.map((s,i)=><div key={s.flag}><span><b>{s.label}</b> · {s.answer}</span><button type="button" className="ins-btn ghost" onClick={()=>{setEditMode(true);setQuestion(i);}} aria-label={'Cambiar '+s.label}>Cambiar</button></div>)}</div>}
    <div className="ins-conape-proforma">
      <div className="ins-conape-proforma-top"><strong>Tu proforma</strong><div className="ins-conape-total"><span>Extras pago único</span><b>{conapeExtrasMoney(conapeExtrasTotal(form,group))}</b></div></div>
      <div className="ins-conape-mobile-line"><strong>Tu proforma · {conapeExtrasMoney(conapeExtrasTotal(form,group))} · {3-conapeMissing(form).length} de 3</strong><button type="button" aria-expanded={detailOpen} aria-controls="ins-conape-mobile-details" onClick={()=>setDetailOpen(v=>!v)}>{detailOpen?'Ocultar':'Ver detalle'}</button></div>
      <div className="ins-conape-desktop-detail"><ProformaDetails summaries={summaries} form={form} group={group} lastChange={lastChange}/></div>
    </div>
    <p className="ins-conape-mobile-notice">Preliminar · no es la proforma oficial; admisiones la emite después de revisar</p>
    <div className="ins-conape-mobile-detail" id="ins-conape-mobile-details" hidden={!detailOpen}><ProformaDetails summaries={summaries} form={form} group={group} lastChange={lastChange} showNotice={false}/></div>
    <Alert>Estas opciones quedan como solicitud inicial. La propuesta final se confirma con admisiones antes de formalizar el proceso.</Alert>
  </div>;
}


function BecaCard({beca,selected,onSelect,onUnavailable}){
  const disabled = beca && beca.disponible===false;
  const mujer = beca && beca.key === 'BECA_MUJER';
  function handleClick(){
    if(disabled){
      if(onUnavailable) onUnavailable(beca);
      return;
    }
    if(beca) onSelect(beca.id);
  }
  return <button type="button" className={`ins-beca-card ${mujer?'mujer':''} ${selected?'selected':''} ${disabled?'disabled':''}`} onClick={handleClick}>
    <div className="ins-beca-top"><span>{disabled ? 'Sin cupos' : 'Beca activa'}</span>{beca && <b>{beca.porcentaje || 'Por confirmar'}</b>}</div>
    <h4>{beca ? beca.nombre : ''}</h4>
    <small>{beca ? (beca.descripcion || 'Aplicación sujeta a revisión de admisiones.') : ''}</small>
  </button>;
}

function FinanceStep({form,setForm,setStep,selectedGroup,becas,asesores,financialNotice='',reloadFinancial}){
  const [err,setErr]=React.useState('');
  const [becaNotice,setBecaNotice]=React.useState('');
  const propio = upper(form.financiamiento) === 'PROPIO';
  const conape = upper(form.financiamiento) === 'CONAPE';
  const becasActivas = (becas || []).filter(Boolean);
  const becasMap = {};
  becasActivas.forEach(b => { becasMap[b.key] = b; });
  const impacta = insImpactaForGroup(becas,selectedGroup);
  const ordinary=insOrdinaryQuote(selectedGroup);
  const ordinaryAccepted=impacta?.agotada===true&&insOrdinaryAccepted(form,selectedGroup);
  const selectedImpacta = !!impacta && impacta.disponible !== false &&
    (form.beca === impacta.id || form.beca_propio === impacta.id);
  const impactaPct = Number(impacta?.pct_cuota);
  const precioFinal = selectedImpacta && impactaPct > 0 && impactaPct < 100 && Number(selectedGroup?.precio_cuota) > 0
    ? Math.round(Number(selectedGroup.precio_cuota) * (1 - impactaPct / 100)) : null;
  const toeicAmount = conapeToeicAmount(selectedGroup);
  const toeicAvailable = conapeToeicAvailable(selectedGroup);
  const canConape=CONAPE_INSCRIPCION_ACTIVA && form.tipo_id==='CEDULA_NACIONAL' && !form.es_menor;
  const [question,setQuestion]=React.useState(()=>{const i=CONAPE_QUESTIONS.findIndex(q=>form[q.flag]!==true);return i<0?null:i;});
  const [lastChange,setLastChange]=React.useState('');
  React.useEffect(()=>{if(form.conape_toeic&&!toeicAvailable){setForm({conape_toeic:false,conape_resp_toeic:false,conape_toeic_monto:0,toeic_monto:0});setQuestion(2);}},[form.conape_toeic,toeicAvailable,setForm]);
  React.useEffect(()=>{if(conape&&!canConape)setForm({financiamiento:'PROPIO'});},[conape,canConape,setForm]);

  function next(){
    const missing=[];
    if(conape && canConape){
      const unanswered=conapeMissing(form);
      if(unanswered.length){setErr('Falta responder: '+unanswered.map(q=>q.label).join(', ')+'.');setQuestion(CONAPE_QUESTIONS.indexOf(unanswered[0]));return;}
      if(form.confirm_crediticio!==true){setErr('Confirmá el requisito de financiamiento.');return;}
    }else{
      if(!propio) missing.push('matrícula con la Academia');
      if(!selectedImpacta&&!ordinaryAccepted) missing.push(impacta?.agotada?'aceptación de la tarifa ordinaria':'Beca Impacta');
    }
    if(!clean(form.como_entero)) missing.push('cómo se enteró');
    if(!clean(form.conocimientos_previos)) missing.push('experiencia con el inglés');
    if(selectedGroup?.estado_cupo === 'LISTA_ESPERA' && !form.aceptar_lista_espera) missing.push('aceptación de lista de espera');
    if(missing.length){ setErr('Falta completar: ' + missing.join(', ') + '.'); return; }
    setErr(''); setStep(4);
  }

  return <section className="ins-card ins-step-card">
    <div className="ins-card-head"><span>Paso 4</span><h2>Opciones de pago</h2><p>{canConape && conape ? 'Armá tu propuesta de financiamiento CONAPE.' : 'Revisá las opciones de pago y sus tarifas vigentes.'}</p></div>
    <div className="ins-choice-grid finance-grid">
      <button type="button" className={`ins-choice finance academy-pay ${propio?'selected':''}`} onClick={()=>setForm({financiamiento:'PROPIO'})}><i>🎓</i><strong>Matrícula con la Academia</strong><span>Beca Impacta o tarifa ordinaria si se agota.</span></button>
      <button type="button" className={'ins-choice finance conape-pay '+(!canConape?'is-disabled':conape?'selected':'')} disabled={!canConape} aria-disabled={!canConape} onClick={()=>{if(!conape){const i=CONAPE_QUESTIONS.findIndex(q=>form[q.flag]!==true);setQuestion(i<0?null:i);setLastChange('');}setForm({financiamiento:'CONAPE'});}}><i>🏦</i><strong>Financiamiento CONAPE</strong><span>{form.tipo_id!=='CEDULA_NACIONAL'?'CONAPE requiere cédula costarricense':!CONAPE_INSCRIPCION_ACTIVA?'Temporalmente no disponible':form.es_menor?'CONAPE requiere mayoría de edad':'Armá tu propuesta de financiamiento.'}</span></button>
    </div>

    {canConape && conape && <RequirementCard req={INS_REQUIREMENTS[1]} form={form} setForm={setForm} onChange={()=>setErr('')}/>}
    {canConape && conape && <ConapeWizard form={form} setForm={setForm} group={selectedGroup} question={question} setQuestion={setQuestion} lastChange={lastChange} setLastChange={setLastChange} toeicAvailable={toeicAvailable} toeicAmount={toeicAmount}/>}

    {propio && <div className="ins-subcard">
      <h3>Beca Impacta</h3>
      {impacta && impacta.disponible !== false
        ? <BecaCard beca={impacta} selected={selectedImpacta} onSelect={id=>{setBecaNotice('');setForm({beca:id,beca_propio:id,tarifa_ordinaria_aceptada:null});}}/>
        : impacta?.agotada===true&&ordinary
          ? <div className="ins-beca-precio"><strong>Beca Impacta sin cupos disponibles.</strong><span>Matrícula ordinaria: {ordinary.matricula===0?'₡0':fmtMoney(ordinary.matricula)}</span><span>Mensualidad ordinaria: {fmtMoney(ordinary.cuota)}</span><label className="ins-check"><input type="checkbox" checked={ordinaryAccepted} onChange={e=>setForm({beca:'',beca_propio:'',tarifa_ordinaria_aceptada:e.target.checked?ordinary:null})}/><span>Acepto continuar sin beca, con la matrícula y mensualidad ordinarias indicadas.</span></label></div>
          : <Alert type="error">No pudimos confirmar disponibilidad de Beca Impacta para este grupo. Consultá con admisiones.</Alert>}
      {financialNotice && <Alert type="error">{financialNotice}</Alert>}
      {reloadFinancial&&<button type="button" className="ins-btn ghost" onClick={reloadFinancial}>Actualizar opciones de pago</button>}
      {precioFinal !== null && <div className="ins-beca-precio">
        <span>Mensualidad con Beca Impacta ({impactaPct}% de descuento)</span>
        <strong>{fmtMoney(precioFinal)}</strong>
        <small>Matrícula: {fmtMoney(Math.round(Number(selectedGroup?.precio_matricula||0)*(1-Number(impacta?.pct_matricula||0)/100)))}.</small>
      </div>}
      {becaNotice && <Alert type="error">{becaNotice}</Alert>}
    </div>}

    <div className="ins-grid two">
      <Field label="¿Cómo se enteró?" required><SelectInput value={form.como_entero} onChange={v=>setForm({como_entero:v})}><option value="">Seleccionar</option><option>Facebook / Instagram</option><option>WhatsApp</option><option>Recomendación</option><option>CONAPE</option><option>Google</option><option>Otro</option></SelectInput></Field>
      <Field label="Asesor de referencia"><SelectInput value={form.asesor_ref} onChange={v=>setForm({asesor_ref:v})}><option value="">Sin asesor específico</option>{asesores.map(a=><option key={a.cedula || a.nombre} value={a.nombre}>{a.nombre}</option>)}</SelectInput></Field>
    </div>
    <Field label="Contanos tu experiencia con el ingles" required>
      <SelectInput value={form.conocimientos_previos} onChange={v=>setForm({conocimientos_previos:v})}>
        <option value="">Seleccionar</option>
        {ENGLISH_EXPERIENCE_OPTIONS.map(o=><option key={o} value={o}>{o}</option>)}
      </SelectInput>
    </Field>
    {selectedGroup?.estado_cupo === 'LISTA_ESPERA' && <label className="ins-check danger"><input type="checkbox" checked={!!form.aceptar_lista_espera} onChange={e=>setForm({aceptar_lista_espera:e.target.checked})} /><span>Acepto quedar en lista de espera para este horario si no hay cupo inmediato.</span></label>}
    {err && <Alert type="error">{err}</Alert>}
    <div className="ins-actions"><button type="button" className="ins-btn ghost" onClick={()=>setStep(2)}>Atrás</button><button type="button" className="ins-btn primary" onClick={next}>Continuar</button></div>
  </section>;
}

function DocsStep({form,setForm,setStep}){
  const idLabel=({CEDULA_NACIONAL:'Cédula',DIMEX:'DIMEX',PASAPORTE:'Pasaporte'})[form.tipo_id]||'Identificación';
  const [err,setErr]=React.useState('');

  function next(){
    const missing=[];
    if(!form.foto_ced_frente) missing.push(idLabel+' frente');
    if(!form.foto_ced_dorso) missing.push(idLabel+' dorso');
    if(!form.foto_titulo) missing.push('título o último grado');

    if(missing.length){
      setErr('Falta completar: '+missing.join(', ')+'.');
      return;
    }

    setErr('');
    setStep(5);
  }

  return <section className="ins-card ins-step-card">
    <div className="ins-card-head">
      <span>Paso 5</span>
      <h2>Documentación importante</h2>
      <p>Tomá las fotos ahora o elegí imágenes que ya tengas guardadas.</p>
    </div>

    <div className="ins-doc-panel">
      <div className="ins-doc-panel-head">
        <span>Documento de identidad del solicitante</span>
        <strong>
          {form.foto_ced_frente && form.foto_ced_dorso ? '✓ Listo' : 'Obligatorio'}
        </strong>
      </div>

      <p>Antes de usar cada foto vas a poder encuadrarla y revisar el resultado.</p>

      <div className="ins-id-sides">
        <DocumentCapture
          kind="identity"
          label={idLabel+' · frente'}
          value={form.foto_ced_frente}
          onChange={v=>setForm({foto_ced_frente:v})}
        />
        <DocumentCapture
          kind="identity"
          label={idLabel+' · dorso'}
          value={form.foto_ced_dorso}
          onChange={v=>setForm({foto_ced_dorso:v})}
        />
      </div>
    </div>

    <div className="ins-doc-panel">
      <div className="ins-doc-panel-head">
        <span>Título / último grado</span>
        <strong>{form.foto_titulo ? '✓ Listo' : 'Obligatorio'}</strong>
      </div>

      <p>Encuadrá el documento completo y confirmá la foto antes de continuar.</p>

      <DocumentCapture
        kind="title"
        label="Título / último grado"
        value={form.foto_titulo}
        onChange={v=>setForm({foto_titulo:v})}
      />
    </div>

    <Alert>
      Solo se envía la foto final que confirmes. {form.financiamiento==='CONAPE' && 'El frente y dorso de la identificación se unirán después en un PDF interno para CONAPE.'}
    </Alert>

    {err && <Alert type="error">{err}</Alert>}

    <div className="ins-actions">
      <button type="button" className="ins-btn ghost" onClick={()=>setStep(3)}>Atrás</button>
      <button type="button" className="ins-btn primary" onClick={next}>Ver resumen</button>
    </div>
  </section>;
}



function SummaryRow({label,value}){ return <div className="ins-summary-row"><span>{label}</span><strong>{optionLabel(value)}</strong></div>; }

function ReviewPanel({title,editLabel,onEdit,children}){
  return <div className="ins-review-panel">
    <div className="ins-review-head"><h3>{title}</h3><button type="button" onClick={onEdit}>{editLabel || 'Editar'}</button></div>
    {children}
  </div>;
}

function ReviewStep({form,selectedGroup,setStep,onSubmit,submitting,error,becas,receiptUncertain=false,securityConfig,securityEpoch,onSecurityToken}){
  const conape = upper(form.financiamiento)==='CONAPE';
  const wait = selectedGroup?.estado_cupo === 'LISTA_ESPERA';
  const canSubmit = !wait || form.aceptar_lista_espera;
  const impacta=insImpactaForGroup(becas,selectedGroup);
  const becaSel=impacta?.disponible===true&&impacta.id===(form.beca||form.beca_propio)?impacta:null;
  return <section className="ins-card ins-step-card">
    <div className="ins-card-head"><span>Paso 6</span><h2>Revisá antes de enviar</h2><p>Confirmá tus datos antes de registrar la solicitud. Aún no es matrícula activa.</p></div>
    <div className="ins-review-grid">
      <ReviewPanel title="Estudiante" onEdit={()=>setStep(2)}>
        <SummaryRow label="Nombre" value={form.nombre}/>
        <SummaryRow label="Cédula" value={form.cedula}/>
        <SummaryRow label="Correo" value={form.correo}/>
        <SummaryRow label="WhatsApp" value={form.whatsapp}/>
        <SummaryRow label="Ubicación" value={[form.provincia, form.canton, upper(form.distrito)==='OTRO' ? form.distrito_otro : form.distrito].filter(Boolean).join(' · ')}/>
      </ReviewPanel>
      <ReviewPanel title="Curso" onEdit={()=>setStep(1)}>
        <SummaryRow label="Nivel" value={selectedGroup?.nivel}/>
        <SummaryRow label="Horario" value={selectedGroup?.schedule_short}/>
        <SummaryRow label="Inicio" value={selectedGroup?.fecha_inicio_label}/>
        <SummaryRow label="Código" value={selectedGroup?.codigo}/>
      </ReviewPanel>
      <ReviewPanel title="Opciones de pago" onEdit={()=>setStep(3)}>
        <SummaryRow label="Tipo" value={paymentLabel(form.financiamiento)}/>
        {conape && <SummaryRow label="Laptop" value={conapeEquipoLabel(form.conape_equipo)}/>}
        {conape && <SummaryRow label="Sostenimiento" value={conapeSostenimientoLabel(form.conape_sostenimiento)}/>}
        {conape && <SummaryRow label="TOEIC" value={form.conape_toeic ? `Solicitado · ${fmtMoney(conapeToeicAmount(selectedGroup))}` : 'No solicitado'}/>}
        {conape && <SummaryRow label="Extras pago único" value={conapeExtrasMoney(conapeExtrasTotal(form,selectedGroup))}/>}
        {!conape && <SummaryRow label="Beca" value={becaSel ? `${becaSel.nombre}${becaSel.porcentaje ? ` · ${becaSel.porcentaje}` : ''}` : 'No solicitada · matrícula regular'}/>}
        {!conape&&!becaSel&&insOrdinaryAccepted(form,selectedGroup)&&<><SummaryRow label="Matrícula ordinaria" value={selectedGroup.precio_matricula===0?'₡0':fmtMoney(selectedGroup.precio_matricula)}/><SummaryRow label="Mensualidad ordinaria" value={fmtMoney(selectedGroup.precio_cuota)}/><SummaryRow label="Tarifa ordinaria" value="Aceptada expresamente"/></>}
        <SummaryRow label="Experiencia" value={form.conocimientos_previos}/>
      </ReviewPanel>
    </div>
    <div className="ins-legal"><strong>Importante:</strong> tu solicitud queda sujeta a revisión de admisiones. La matrícula se confirma cuando el proceso quede validado.</div>
    <InsSecurityChallenge config={securityConfig} epoch={securityEpoch} onToken={onSecurityToken}/>
    {!canSubmit && <Alert type="error">Este horario está en lista de espera. Marcá la aceptación en el paso anterior o elegí otra opción.</Alert>}
    {error && <Alert type="error">{error}</Alert>}
    <div className="ins-actions"><button type="button" className="ins-btn ghost" onClick={()=>setStep(4)}>Atrás</button><button type="button" className="ins-btn primary" onClick={onSubmit} disabled={submitting || receiptUncertain || !canSubmit}>{receiptUncertain?'Revision pendiente':submitting?'Enviando…':'Enviar solicitud'}</button></div>
  </section>;
}

function SuccessTicket({result,form,selectedGroup}){
  return <section className="ins-success">
    <div className="ins-ticket">
      <span>Solicitud recibida para revisión</span>
      <h2>Admisiones debe confirmar tu solicitud.</h2>
      <p>Guardá esta referencia para consultar con admisiones. No confirma una matrícula, un cupo, una beca ni la creación de una cuenta.</p>
      <div className="ins-ticket-grid">
        <SummaryRow label="Referencia del envío" value={result?.solicitud_id}/>
        <SummaryRow label="Horario solicitado" value={selectedGroup?.schedule_short}/>
        <SummaryRow label="Opción solicitada" value={paymentLabel(form.financiamiento)}/>
      </div>
      <div className="ins-success-actions">
        <a className="ins-btn primary" href="index.html">Volver al inicio</a>
        <button type="button" className="ins-btn ghost" onClick={()=>window.print()}>Guardar referencia</button>
      </div>
    </div>
  </section>;
}

function Timeline({active=0}){
  const items = ['Solicitud recibida','Validación de datos','Documentos / pago / CONAPE','Activación de matrícula','Acceso completo al Campus'];
  return <div className="ins-timeline">{items.map((t,i)=><div key={t} className={`${i<active?'done':''} ${i===active?'active':''}`}><b>{i<active?'✓':i+1}</b><span>{t}</span></div>)}</div>;
}

function LoadingPage(){
  const messages = ['Cargando configuración de la academia…','Consultando horarios disponibles…','Revisando becas activas y opciones de ingreso…'];
  const [index,setIndex]=React.useState(0);
  React.useEffect(()=>{
    const timer = setInterval(()=>setIndex(prev=>(prev+1)%messages.length), 1400);
    return ()=>clearInterval(timer);
  },[]);
  return <main className="ins-page"><div className="ins-loading">
    <div className="ins-loader-mark"><span></span><span></span><span></span></div>
    <h1>Preparando tu inscripción</h1>
    <p>{messages[index]}</p>
    <a className="ins-btn primary" href="https://wa.me/50686860097">Contactar a Admisiones</a>
    <div className="ins-loader-rail"><i></i></div>
    <div className="ins-loader-cards"><em></em><em></em><em></em></div>
  </div></main>;
}

async function insLoadStartup(post,loadGroups){
  const [cfg,becas,groups]=await Promise.allSettled([post('getInscripcionPublicConfig',{}),post('getBecasInscripcion',{solo_visibles:true}),loadGroups()]);
  const c=cfg.status==='fulfilled'?cfg.value.config:null;
  const compatible=c?.ins830_b1_version===INS_DECLARACIONES_VERSION&&c?.ins830_b1_ready===true&&c?.ins830_b2_version===INS_TARIFA_VERSION&&c?.ins830_b3_version===INS_TX_VERSION&&c?.ins830_b3_ready===true&&c?.ins830_c_version===INS_SECURITY_VERSION&&c?.ins830_c_ready===true&&!!c?.ins830_c_sitekey;
  return {config:c,becas:becas.status==='fulfilled'&&Array.isArray(becas.value.becas)?becas.value.becas:null,groupsOk:groups.status==='fulfilled'&&groups.value===true,compatible:!!compatible};
}

function InscripcionApp(){
  const [config,setConfig]=React.useState(null);
  const [groups,setGroups]=React.useState([]);
  const [becas,setBecas]=React.useState([]);
  const [asesores,setAsesores]=React.useState([]);
  const [loading,setLoading]=React.useState(true);
  const [groupsLoading,setGroupsLoading]=React.useState(true);
  const [groupsError,setGroupsError]=React.useState('');
  const [globalError,setGlobalError]=React.useState('');
  const [startupReady,setStartupReady]=React.useState(false);
  const [startupEpoch,setStartupEpoch]=React.useState(0);
  const [step,setStep]=React.useState(0);
  const [form,setForm]=useDraft(INITIAL_FORM);
  const [cedulaStatus,setCedulaStatus]=React.useState(null);
  const [selectedGroup,setSelectedGroup]=React.useState(null);
  const [padronName,setPadronName]=React.useState('');
  const [submitting,setSubmitting]=React.useState(false);
  const [submitError,setSubmitError]=React.useState('');
  const [financialNotice,setFinancialNotice]=React.useState('');
  const [success,setSuccess]=React.useState(null);
  const [consentReceiptUncertain,setConsentReceiptUncertain]=React.useState(false);
  const lastVerified=React.useRef(null);
  const submittingRef=React.useRef(false);
  const requestRef=React.useRef(null);
  const [securityToken,setSecurityToken]=React.useState('');
  const [securityEpoch,setSecurityEpoch]=React.useState(0);

  const reloadGroups = React.useCallback(async()=>{
    setGroupsLoading(true); setGroupsError('');
    try{
      const r = await insPost('getGruposDisponibles', {});
      const list = (Array.isArray(r.grupos) ? r.grupos : []).map(normalizeGroup);
      setGroups(list);
      const groupCode = form.grupo_tentativo;
      if(groupCode){
        const found = list.find(g=>g.codigo === groupCode);
        setSelectedGroup(found||null);
      }
      if(!Array.isArray(r.grupos))throw new Error('Catálogo inválido');
      return true;
    }catch(e){ setGroupsError(inscripcionSafeUserError(e, 'No pudimos cargar los grupos disponibles. Intentá nuevamente.', 'getGruposInscripcion')); return false; }
    finally{ setGroupsLoading(false); }
  },[form.grupo_tentativo]);

  const reloadFinancial=React.useCallback(async()=>{
    setForm({tarifa_ordinaria_aceptada:null});
    try{const r=await insPost('getBecasInscripcion',{solo_visibles:true});setBecas((Array.isArray(r.becas)?r.becas:[]).map(normalizeBeca).filter(Boolean));await reloadGroups();}
    catch(_){setBecas([]);setFinancialNotice('No pudimos actualizar las opciones de pago. Intentá nuevamente.');}
  },[reloadGroups,setForm]);
  React.useEffect(()=>{
    let mounted=true;
    async function load(){
      setLoading(true); setGlobalError(''); setStartupReady(false);
      // Advisor attribution is optional; it must not delay enrollment.
      insPost('getAsesoresActivos',{}).then(r=>{if(mounted)setAsesores(Array.isArray(r.asesores)?r.asesores:[]);}).catch(()=>{});
      try{
        const r=await insLoadStartup(insPost,reloadGroups);
        if(!mounted)return;
        setConfig(r.config);setBecas((r.becas||[]).map(normalizeBeca).filter(Boolean));
        if(!r.compatible||!r.groupsOk||r.becas===null){setGlobalError('No pudimos confirmar los horarios, las opciones de pago o el servicio de inscripción. Intentá nuevamente.');return;}
        setStartupReady(true);
      }catch(_){if(mounted)setGlobalError('No pudimos cargar la inscripción. Intentá nuevamente.');}
      finally{if(mounted)setLoading(false);}
    }
    load();
    return ()=>{mounted=false;};
  },[startupEpoch]);

  function scrollToForm(){ document.getElementById('inscripcion-form')?.scrollIntoView({behavior:'smooth', block:'start'}); }

  function validateBeforeSubmit(){
    if(config?.ins830_b1_version!==INS_DECLARACIONES_VERSION||config?.ins830_b1_ready!==true) return 'El registro seguro de autorizaciones no está disponible. Recargá o contactá a admisiones.';
    if(config?.ins830_b2_version!==INS_TARIFA_VERSION)return 'El motor financiero no está disponible. Recargá o contactá a admisiones.';
    if(config?.ins830_b3_version!==INS_TX_VERSION||config?.ins830_b3_ready!==true)return 'El registro transaccional no está disponible. Recargá o contactá a admisiones.';
    if(config?.ins830_c_version!==INS_SECURITY_VERSION||config?.ins830_c_ready!==true||!config?.ins830_c_sitekey)return INS_ERROR_MESSAGES.seguridad_no_disponible;
    if(!securityToken)return INS_ERROR_MESSAGES.verificacion_seguridad_requerida;
    if(!cedulaStatus?.puedeContinuar || cedulaStatus.verifiedKey!==form.tipo_id+':'+cedClean(form.cedula) || !insValidId(form.tipo_id,form.cedula)) return 'Primero verificá la identificación.';
    if(!selectedGroup?.codigo || selectedGroup.codigo!==form.grupo_tentativo) return 'Seleccioná un horario.';
    if(!insGroupEligible(selectedGroup,form))return 'Los cursos con INA requieren cédula costarricense.';
    const invalid=insPersonalError(form);if(invalid)return invalid;
    if(form.confirm_academico!==true) return 'Confirmá el requisito académico en el Paso 1.';
    if(upper(selectedGroup.programa)==='INA' && form.confirm_ina!==true) return 'Confirmá la autorización INA.';
    if(!clean(form.nombre) || !clean(form.cedula)) return 'Faltan nombre o cédula.';
    if(!clean(form.correo) || !clean(form.whatsapp)) return 'Faltan correo o WhatsApp.';
    if(!clean(form.provincia) || !clean(form.canton) || !clean(form.distrito)) return 'Completá provincia, cantón y distrito.';
    if(upper(form.distrito)==='OTRO' && !clean(form.distrito_otro)) return 'Escribí el distrito.';
    if(!clean(form.direccion) || !clean(form.fecha_nac) || !clean(form.sexo)) return 'Completá los datos personales obligatorios.';
    if(form.es_menor && (!clean(form.tutor_nombre) || !clean(form.tutor_cedula) || !clean(form.tutor_tel))) return 'Completá los datos del representante legal.';
    if(upper(form.financiamiento)==='CONAPE'){
      if(form.conape_toeic&&!conapeToeicAvailable(selectedGroup))return 'TOEIC no disponible para este grupo.';
      if(!CONAPE_INSCRIPCION_ACTIVA || form.tipo_id!=='CEDULA_NACIONAL' || form.es_menor) return 'El financiamiento CONAPE no está disponible en esta inscripción.';
      if(form.confirm_crediticio!==true) return 'Confirmá el requisito de financiamiento.';
      const unanswered=conapeMissing(form);
      if(unanswered.length) return 'Falta responder: '+unanswered.map(q=>q.label).join(', ')+'.';
    }else{
      if(upper(form.financiamiento)!=='PROPIO') return 'El financiamiento CONAPE no está disponible en esta inscripción.';
      const impacta=insImpactaForGroup(becas,selectedGroup);
      const impactaElegible=impacta?.disponible===true&&impacta.id===(form.beca||form.beca_propio);
      if(!impactaElegible&&!(impacta?.agotada===true&&insOrdinaryAccepted(form,selectedGroup))) return 'Revisá las opciones de pago: seleccioná Beca Impacta o confirmá la tarifa ordinaria si se agotó.';
    }
    if(!clean(form.como_entero)) return 'Indicá cómo te enteraste.';
    if(!clean(form.conocimientos_previos)) return 'Seleccioná tu experiencia con el inglés.';
    if(!form.foto_ced_frente || !form.foto_ced_dorso || !form.foto_titulo) return 'Subí los tres documentos requeridos.';
    if(selectedGroup.estado_cupo === 'LISTA_ESPERA' && !form.aceptar_lista_espera) return 'Debés aceptar lista de espera o elegir otro horario.';
    return '';
  }

  async function submit(){
    if(submittingRef.current||consentReceiptUncertain)return;
    const msg = validateBeforeSubmit();
    if(msg){ setSubmitError(msg); return; }
    submittingRef.current=true;setSubmitting(true); setSubmitError('');
    try{
      const finalDistrict = upper(form.distrito)==='OTRO' ? clean(form.distrito_otro) : form.distrito;
      const selectedBecaId = clean(form.beca || form.beca_propio);
      const impacta=insImpactaForGroup(becas,selectedGroup);
      const selectedBeca=impacta?.disponible===true&&impacta.id===selectedBecaId?impacta:null;
      const becaVigente = upper(form.financiamiento)==='PROPIO' && selectedBeca ? selectedBeca.id : '';
      const payload = {
        ...form,
        beca: becaVigente,
        beca_propio: becaVigente,
        distrito: finalDistrict,
        cedula: cedClean(form.cedula),
        nombre: upper(form.nombre),
        correo: clean(form.correo).toLowerCase(),
        whatsapp: insPhonePayload(form.whatsapp),
        telefono: insPhonePayload(form.telefono),
        tutor_tel: insPhonePayload(form.tutor_tel),
        tutor_cedula: insNormTutorId(form.tutor_cedula),
        tipo_id: form.tipo_id,
        programa: selectedGroup.programa || form.programa,
        modalidad: selectedGroup.modalidad || form.modalidad,
        grupo_tentativo: selectedGroup.codigo,
        conape_toeic: !!form.conape_toeic,
        conape_toeic_monto: form.conape_toeic && conapeToeicAvailable(selectedGroup) ? conapeToeicAmount(selectedGroup) : 0,
        toeic_monto: form.conape_toeic && conapeToeicAvailable(selectedGroup) ? conapeToeicAmount(selectedGroup) : 0,
        conape_equipo_paquete: conapeEquipoLabel(form.conape_equipo),
        conape_sostenimiento_monto: Number(form.conape_sostenimiento || 0) || 0,
        aceptar_lista_espera: !!form.aceptar_lista_espera,
        origen_web: 'INSCRIPCION_PUBLICA_IP5A',
        generar_pdf_identidad_conape: true,
        version_frontend: INS_VERSION
      };
      // Evitar que una clave de versiones anteriores viaje en la solicitud.
      delete payload.clave;
      delete payload.claveConf;
      delete payload.conape_resp_equipo;
      delete payload.conape_resp_sost;
      delete payload.conape_resp_toeic;
      // Nuevo contrato B1: solo afirmaciones explícitas y versión; identidad y fecha se resuelven en servidor.
      payload.confirmaciones_inscripcion={version:INS_DECLARACIONES_VERSION,academico:form.confirm_academico===true,credito:form.confirm_crediticio===true,ina:form.confirm_ina===true,encargado:form.es_menor===true&&form.confirm_encargado===true};
      delete payload.confirm_academico;
      delete payload.confirm_crediticio;
      delete payload.confirm_ina;
      delete payload.confirm_encargado;
      if(upper(form.financiamiento)!=='PROPIO'||becaVigente)delete payload.tarifa_ordinaria_aceptada;
      const signature=JSON.stringify(payload);
      if(requestRef.current&&requestRef.current.signature!==signature){setSubmitError('Hay una solicitud anterior sin confirmar. Restaurá los datos originales o contactá a admisiones.');return;}
      if(!requestRef.current)requestRef.current={id:insRequestId(),signature};
      payload.solicitud_id=requestRef.current.id;
      payload.seguridad_token=securityToken;
      setSecurityToken('');
      const r = await insPost('crearInscripcionPublica', payload);
      if(r.seguridad_version!==INS_SECURITY_VERSION||r.solicitud_id!==requestRef.current.id||r.recepcion!=='RECIBIDA_PARA_REVISION'){
        setConsentReceiptUncertain(true);
        setSubmitError('No pudimos confirmar la recepción. No enviés otra solicitud; contactá a admisiones.');
        return;
      }
      setSuccess(r);requestRef.current=null;insClearRequestId();
      try{ localStorage.removeItem(INS_STORAGE_KEY); }catch(_){ }
      window.scrollTo({top:0, behavior:'smooth'});
    }catch(e){
      const codes=e?.codes||[];
      const definitive=codes.some(c=>INS_TX_FINAL_REJECTIONS.has(c))||codes.some(c=>/beca.*(?:sin.cupo|agotad)/.test(c));
      if(definitive){requestRef.current=null;insClearRequestId();}
      const message=inscripcionSafeUserError(e, 'No pudimos confirmar el envío. Reintentá la misma solicitud sin cambiar los datos o contactá a admisiones.', 'crearInscripcionPublica');
      if(codes.includes('solicitud_id_conflicto'))setConsentReceiptUncertain(true);
      if((e?.codes||[]).some(c=>['beca_sin_cupo','beca_requerida','tarifa_ordinaria_no_confirmada','montos_financiamiento_no_coinciden'].includes(c)||/beca.*(?:sin.cupo|agotad)/.test(c))){
        setForm({beca:'',beca_propio:'',tarifa_ordinaria_aceptada:null});setFinancialNotice(message);setStep(3);await reloadFinancial();
      }else setSubmitError(message);
    }
    finally{ submittingRef.current=false;setSubmitting(false);setSecurityEpoch(v=>v+1); }
  }

  if(loading) return <LoadingPage/>;
  if(!startupReady) return <main className="ins-page"><div className="ins-main"><Alert type="error">{globalError||"La inscripción no está disponible en este momento."}</Alert><button type="button" className="ins-btn primary" onClick={()=>setStartupEpoch(v=>v+1)}>Reintentar carga</button><a className="ins-btn ghost" href="https://wa.me/50686860097">Contactar a Admisiones</a></div></main>;

  return <main className="ins-page">
    <Header config={config} scrollToForm={scrollToForm}/>
    {globalError && <div className="ins-main"><Alert type="error">{globalError}</Alert></div>}
    {!success && <div className="ins-main">
      <Stepper step={step} />
      {step===0 && <CedulaStep form={form} setForm={setForm} cedulaStatus={cedulaStatus} setCedulaStatus={setCedulaStatus} setStep={setStep} setPadronName={setPadronName} lastVerified={lastVerified}/>}
      {step===1 && <GroupStep groups={groups} loading={groupsLoading} error={groupsError} form={form} setForm={setForm} selectedGroup={selectedGroup} setSelectedGroup={setSelectedGroup} setStep={setStep} reloadGroups={reloadGroups}/>}
      {step===2 && <DatosStep form={form} setForm={setForm} setStep={setStep} padronName={padronName}/>}
      {step===3 && <FinanceStep form={form} setForm={setForm} setStep={setStep} selectedGroup={selectedGroup} becas={becas} asesores={asesores} financialNotice={financialNotice} reloadFinancial={reloadFinancial}/>}
      {step===4 && <DocsStep form={form} setForm={setForm} setStep={setStep}/>}
      {step===5 && <ReviewStep form={form} selectedGroup={selectedGroup} setStep={setStep} onSubmit={submit} submitting={submitting} receiptUncertain={consentReceiptUncertain} error={submitError} becas={becas} securityConfig={config} securityEpoch={securityEpoch} onSecurityToken={setSecurityToken}/>}
    </div>}
    {success && <div className="ins-main"><SuccessTicket result={success} form={form} selectedGroup={selectedGroup}/></div>}
    <footer className="ins-footer">
      <strong>Academia Norteamericana</strong><span>Inglés Conversacional · Costa Rica</span><small>Tu solicitud será revisada por admisiones para confirmar el siguiente paso.</small>
    </footer>
  </main>;
}

ReactDOM.render(<InscripcionApp/>, document.getElementById('root'));
