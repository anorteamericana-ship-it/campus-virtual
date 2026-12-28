// CAMPUS_F95_1_20260621_PAYLOAD_PUBLICO_MATCHING_SEGURO
// CALGRUPO_F51_20260617_INDICE_MAESTRO_CAMPUS_APP
// CALGRUPO_F50_20260617_CIERRE_TECNICO_EXAMENES_APP
// CALGRUPO_F49_20260617_CHECKLIST_QA_FINAL_EXAMENES_APP
// CALGRUPO_F48_20260617_CENTRO_DIAGNOSTICO_EXAMENES_APP
/* global React, ReactDOM, NIVEL_TEMA, StudentMode, TeacherMode, AdminMode, ExamShell */
// examenes_app.jsx — shell + barra de control (auditoría / tweaks)
// F95.0: no destructurar hooks en el ámbito global. examenes_modes.jsx ya
// declara esos nombres y los scripts clásicos comparten el mismo entorno léxico.

const VIEWS = [
  { k:'student', t:'Estudiante' },
  { k:'teacher', t:'Profesor' },
  { k:'teacher_preview', t:'Modelo docente' },
  { k:'admin',   t:'Administrador' },
  { k:'preview', t:'Preview' },
];

const VIEW_TITLES = VIEWS.reduce((m, v) => Object.assign(m, { [v.k]: v.t }), {});

function normalizeRole(rol) {
  const r = String(rol || '').trim().toLowerCase();
  if (r === 'superadmin' || r === 'admin') return 'admin';
  if (r === 'teacher') return 'teacher';
  if (r === 'student') return 'student';
  return '';
}

function getCampusParentSession() {
  try {
    if (!window.parent || window.parent === window) return null;
    if (typeof window.parent.getSesion !== 'function') return null;
    return window.parent.getSesion();
  } catch (_) {
    return null;
  }
}

function readRequestedView() {
  try {
    const params = new URLSearchParams(window.location.search || '');
    const raw = String(params.get('view') || '').trim().toLowerCase();
    return VIEWS.some(v => v.k === raw) ? raw : '';
  } catch (_) {
    return '';
  }
}

function readTeacherPreviewParams() {
  try {
    const p = new URLSearchParams(window.location.search || '');
    return {
      nivel: normalizeExamNivel(p.get('nivel')) || 'B1',
      test: normalizeExamTest(p.get('test')) || 'TEST1',
      opcion: normalizeExamOpcion(p.get('opcion')) || 'A',
      plan: normalizeExamPlan(p.get('plan')) || 'con_ina',
      grupo: String(p.get('grupo') || '').trim(),
    };
  } catch (_) {
    return { nivel:'B1', test:'TEST1', opcion:'A', plan:'con_ina', grupo:'' };
  }
}

function normalizeExamNivel(v) {
  const n = String(v || '').trim().toUpperCase();
  return ['B1','B2','I1','I2'].includes(n) ? n : '';
}

function normalizeExamTest(v) {
  const t = String(v || '').trim().toUpperCase();
  if (t === 'TEST1' || t === 'T1' || t === 'L18' || t === '18') return 'TEST1';
  if (t === 'TEST2' || t === 'T2' || t === 'L32' || t === '32') return 'TEST2';
  return '';
}

function normalizeExamOpcion(v) {
  const o = String(v || '').trim().toUpperCase();
  return o === 'A' || o === 'B' ? o : '';
}

function normalizeExamPlan(v) {
  const p = String(v || '').trim().toLowerCase();
  if (p === 'con_ina' || p === 'con ina' || p === 'ina' || p === 'conina') return 'con_ina';
  if (p === 'sin_ina' || p === 'sin ina' || p === 'sinina') return 'sin_ina';
  return '';
}

function resolveStudentAssignment(session) {
  if (!session || typeof session !== 'object') return null;

  // V6: no examen fijo de prueba. El estudiante solo carga contenido si la
  // sesión trae una asignación explícita desde el campus/backend futuro.
  // No se leen nivel/test/opción desde query params para evitar selección manual.
  const src = session.examenAsignado || session.examen_asignado || session.examAssignment || null;
  if (!src || typeof src !== 'object') return null;

  const nivel = normalizeExamNivel(src.nivel || src.level);
  const test = normalizeExamTest(src.test || src.prueba || src.leccion);
  const opcion = normalizeExamOpcion(src.opcion || src.option || src.variante);
  const plan = normalizeExamPlan(src.plan || src.programa || session.programa) || normalizeExamPlan(session.programa);

  if (!nivel || !test || !opcion || !plan) return null;
  return {
    nivel,
    test,
    opcion,
    plan,
    grupo: session.grupoActivo || session.grupo || '',
    codigo: session.codigo || '',
    nombre: session.nombre || '',
  };
}

function buildInitialViewConfig() {
  const requested = readRequestedView();
  const framed = (() => {
    try { return !!window.parent && window.parent !== window; }
    catch (_) { return false; }
  })();

  if (!framed) {
    return {
      authorized: false,
      view: 'blocked',
      role: '',
      requested,
      allowedViews: [],
      controls: false,
      locked: true,
      reason: 'Este módulo solo puede abrirse desde el campus principal.',
    };
  }

  const session = getCampusParentSession();
  const role = normalizeRole(session && session.rol);
  if (!role) {
    return {
      authorized: false,
      view: 'blocked',
      role: '',
      requested,
      allowedViews: [],
      controls: false,
      locked: true,
      reason: 'No se pudo validar una sesión activa del campus.',
    };
  }

  const allowedViewsByRole = {
    admin:   ['admin', 'preview'],
    teacher: ['teacher', 'teacher_preview'],
    student: ['student'],
  };
  const defaultViewByRole = {
    admin: 'admin',
    teacher: 'teacher',
    student: 'student',
  };

  const allowedViews = allowedViewsByRole[role] || [];
  const fallbackView = defaultViewByRole[role] || '';
  const view = requested || fallbackView;

  if (!allowedViews.includes(view)) {
    return {
      authorized: false,
      view: 'blocked',
      role,
      requested: view,
      allowedViews,
      controls: false,
      locked: true,
      reason: `La vista ${VIEW_TITLES[view] || view || 'solicitada'} no está autorizada para este rol.`,
    };
  }

  return {
    authorized: true,
    view,
    role,
    requested: view,
    allowedViews,
    controls: role === 'admin',
    locked: role !== 'admin',
    reason: '',
    studentAssignment: role === 'student' ? resolveStudentAssignment(session) : null,
  };
}

const INITIAL_VIEW_CONFIG = buildInitialViewConfig();


// CALGRUPO_F27_20260617_EXAMENES_ESTUDIANTE_LIVE_BACKEND
// CALGRUPO_F43_20260617_EXAMENES_ESTUDIANTE_QA_AUTOSAVE_TIMER
function examParentApiUrl() {
  try {
    if (window.parent && window.parent !== window && window.parent.APPS_SCRIPT_URL) return window.parent.APPS_SCRIPT_URL;
  } catch (_) {}
  try { return window.APPS_SCRIPT_URL || ''; } catch (_) { return ''; }
}
function examParentToken() {
  try {
    if (window.parent && window.parent !== window && typeof window.parent.getSessionToken === 'function') return window.parent.getSessionToken() || '';
  } catch (_) {}
  try { return window.getSessionToken ? window.getSessionToken() : ''; } catch (_) { return ''; }
}
async function examPostLive(fn, payload = {}) {
  const url = examParentApiUrl();
  if (!url) return { ok:false, error:'apps_script_url_no_disponible', mensaje:'No se encontró la URL del backend del campus.' };
  const token = examParentToken();
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutMs = fn==='examGetPublicExamPayload'&&payload.include_original_listening===true?90000:25000;
  const timeoutId = setTimeout(() => {
    try { if (controller) controller.abort(); } catch (_) {}
  }, timeoutMs);
  try {
    const res = await fetch(`${url}?fn=${encodeURIComponent(fn)}`, {
      method: 'POST',
      headers: { 'Content-Type':'text/plain;charset=utf-8' },
      body: JSON.stringify(Object.assign({ fn, token }, payload || {})),
      signal: controller ? controller.signal : undefined,
      cache: 'no-store',
    });
    const raw = await res.text();
    let data = null;
    try { data = raw ? JSON.parse(raw) : {}; }
    catch (_) {
      return {
        ok:false,
        error:'respuesta_backend_no_json',
        mensaje:`El backend respondió en un formato inválido (HTTP ${res.status}). Volvé a cargar el Campus; si continúa, revisá la implementación de Apps Script.`,
      };
    }
    if (!res.ok && data && data.ok !== false) {
      return Object.assign({}, data, {
        ok:false,
        error:data.error || `http_${res.status}`,
        mensaje:data.mensaje || `El backend respondió con HTTP ${res.status}.`,
      });
    }
    return data;
  } catch (err) {
    if (err && err.name === 'AbortError') {
      return {
        ok:false,
        error:'backend_timeout',
        mensaje:'El backend tardó más de 25 segundos en responder. No se dejó la pantalla congelada: presioná “Actualizar estado”.',
      };
    }
    return {
      ok:false,
      error:'backend_fetch_error',
      mensaje:String(err && err.message ? err.message : 'No se pudo conectar con Apps Script.'),
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
function parseExamAnswersJson(v) {
  if (!v) return {};
  if (typeof v === 'object') return v;
  try { return JSON.parse(String(v || '{}')); } catch (_) { return {}; }
}
function activationToStudentConfig(activation) {
  const a = activation || {};
  const nivel = normalizeExamNivel(a.NIVEL || a.nivel);
  const test = normalizeExamTest(a.TEST_CODE || a.test_code || a.LECCION || a.leccion);
  const opcion = normalizeExamOpcion(a.OPCION || a.opcion);
  const plan = normalizeExamPlan(a.PLAN || a.plan) || 'con_ina';
  return { nivel, test, opcion, plan };
}
function StudentLiveLoading() {
  return (
    <div style={{ maxWidth:620, margin:'72px auto', padding:'30px 32px', borderRadius:18, background:'#fff', border:'1px solid #E2D8C8', boxShadow:'0 18px 60px rgba(0,0,0,0.10)', fontFamily:'Poppins, system-ui, sans-serif', textAlign:'center', color:'#001E47' }}>
      <div style={{ fontSize:11, fontWeight:800, letterSpacing:'0.14em', textTransform:'uppercase', color:'#7A1E2C', marginBottom:12 }}>Consultando cronograma</div>
      <h2 style={{ margin:'0 0 8px', fontSize:26 }}>Buscando examen disponible…</h2>
      <p style={{ color:'#5A6472', fontSize:14 }}>El sistema valida tu grupo, nivel y la apertura oficial del examen.</p>
    </div>
  );
}
function StudentLiveStatusCard({ title, badge='Examen no disponible', children, tone='gold', onRefresh }) {
  const bg = tone === 'red' ? '#F7E8E9' : tone === 'blue' ? '#E2EFF8' : '#FFF5D6';
  const ink = tone === 'red' ? '#7A1E2C' : tone === 'blue' ? '#0C447C' : '#7A4A00';
  return (
    <div style={{ maxWidth:660, margin:'72px auto', padding:'30px 32px', borderRadius:18, background:'#fff', border:'1px solid #E2D8C8', boxShadow:'0 18px 60px rgba(0,0,0,0.10)', fontFamily:'Poppins, system-ui, sans-serif', textAlign:'center', color:'#001E47' }}>
      <div style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'5px 12px', borderRadius:999, background:bg, color:ink, fontSize:11, fontWeight:800, letterSpacing:'0.14em', textTransform:'uppercase', marginBottom:14 }}>{badge}</div>
      <h2 style={{ margin:'0 0 8px', fontSize:26, letterSpacing:'-0.03em' }}>{title}</h2>
      <div style={{ margin:'0 auto 18px', maxWidth:530, color:'#5A6472', fontSize:14, lineHeight:1.55 }}>{children}</div>
      {onRefresh && <button className="btn-primary" onClick={onRefresh}>Actualizar estado</button>}
    </div>
  );
}
// F111 PR-D2 E1 · contrato estricto para el payload oficial del estudiante.
// No revela claves; el servidor mantiene la autorización, asignación y calificación.
const F111_EX04_FORBIDDEN_PUBLIC_KEYS = new Set([
  'correct','accepted','answer','answers','answerkey','answerkeys','key',
  'audioscript','transcript','solution','solutions','markscheme',
  'privatekey','secret','gradingkey','teacherkey','correctanswer','u','htmlkey','incorrectindex','privatepositions','expectedwordindex'
]);
function f111ExamPublicContractSafe(publicExam, activation) {
  if (!publicExam || typeof publicExam !== 'object' || Array.isArray(publicExam)) return false;
  const id = String(activation && activation.EXAM_ID || '').trim().toUpperCase();
  const payloadId = String(publicExam.exam_id || publicExam.id || '').trim().toUpperCase();
  if (!id || !payloadId || payloadId !== id) return false;
  if (publicExam.id && publicExam.exam_id && String(publicExam.id).trim().toUpperCase() !== String(publicExam.exam_id).trim().toUpperCase()) return false;
  if (publicExam.payload_scope !== 'student_public_no_keys' || publicExam.public_payload_version !== 'V10H') return false;
  const contentVersion=publicExam.item_schema_version||'', pinnedVersion=activation?.CONTENT_VERSION||'';
  if((contentVersion||pinnedVersion)&&(contentVersion!=='F111_WRITTEN_V2'||pinnedVersion!==contentVersion))return false;
  if (!Array.isArray(publicExam.sections) || !publicExam.sections.length) return false;
  const visited = new WeakSet();
  const scan = value => {
    if (!value || typeof value !== 'object') return true;
    if (visited.has(value)) return false;
    visited.add(value);
    if (Array.isArray(value)) return value.every(scan);
    return Object.keys(value).every(k => {
      const normalized = k.toLowerCase().replace(/[\s_-]/g, '');
      return !F111_EX04_FORBIDDEN_PUBLIC_KEYS.has(normalized) && scan(value[k]);
    });
  };
  return scan(publicExam);
}

// V2 re-read uses the student-authorized route, never examGetAttempt.
async function f111WrittenV2RecoverStarted(post, activation, expectedAttemptId, ses){
  if(!activation||activation.CONTENT_VERSION!=='F111_WRITTEN_V2'||!expectedAttemptId||!ses?.codigo)return null;
  let panel;try{panel=await post('examGetStudentLivePanel',{activation_id:activation.ACTIVATION_ID,cod_grupo_hint:activation.COD_GRUPO,nivel_hint:activation.NIVEL,codigo_hint:ses.codigo,client_meta:{source:'f111_written_v2_resume_readback'}});}catch(_){return null;}
  const a=panel?.activation,t=panel?.current_attempt;
  if(!panel?.ok||panel.assigned!==true||!a||!t||!f111ExamPublicContractSafe(panel.public_exam,a)||a.ACTIVATION_ID!==activation.ACTIVATION_ID||a.CONTENT_VERSION!==activation.CONTENT_VERSION||a.EXAM_ID!==activation.EXAM_ID||a.COD_GRUPO!==activation.COD_GRUPO||a.NIVEL!==activation.NIVEL||a.PLAN!==activation.PLAN||t.ATTEMPT_ID!==expectedAttemptId||t.ACTIVATION_ID!==a.ACTIVATION_ID||t.CONTENT_VERSION!==a.CONTENT_VERSION||t.EXAM_ID!==a.EXAM_ID||t.COD_GRUPO!==a.COD_GRUPO||t.NIVEL!==a.NIVEL||String(t.CODIGO)!==String(ses.codigo)||String(t.STATUS).toUpperCase()!=='STARTED')return null;
  let answers;try{answers=typeof t.ANSWERS_JSON==='string'?JSON.parse(t.ANSWERS_JSON):t.ANSWERS_JSON;}catch(_){return null;}
  if(!answers||typeof answers!=='object'||Array.isArray(answers))return null;
  return {attempt:t,answers};
}

function r57ReadExactRequest(search){
  const p=new URLSearchParams(search||'');if(!p.has('r57'))return null;
  const id=p.get('r57')||'',group=p.get('rg')||'',level=p.get('rn')||'',lesson=Number(p.get('rl'));
  if(!/^R57-[A-Za-z0-9_-]{8,100}$/.test(id)||!group||!['B1','B2','I1','I2'].includes(level)||![18,32].includes(lesson))return {invalid:true};
  return {id,group,level,lesson,test:lesson===18?'TEST1':'TEST2',examId:level+'_WRITTEN_L'+lesson+'_'+(lesson===18?'TEST1':'TEST2')+'_B'};
}
function r57ExactResponseSafe(r,q,code,actId){
  const a=r?.activation,p=r?.public_exam;
  if(!q||q.invalid||!code||!a||!p)return false;
  const plan=String(a.PLAN||'');
  return a.REPOSICION_ID===q.id&&String(a.CODIGO_AUTORIZADO)===String(code)&&a.COD_GRUPO===q.group&&a.NIVEL===q.level&&Number(a.LECCION)===q.lesson&&a.TEST_CODE===q.test&&a.TIPO==='REPOSICION'&&a.OPCION==='B'&&a.EXAM_ID===q.examId&&!!a.ACTIVATION_ID&&(!actId||a.ACTIVATION_ID===actId)&&['SIN_INA','CON_INA'].includes(plan)&&p.plan===plan&&Number(p.weight_percent)===(plan==='SIN_INA'?15:5)&&f111ExamPublicContractSafe(p,a);
}
const F111_ORIGINAL_LISTENING_B = {"B1_WRITTEN_L18_TEST1_B":{"name":"ic5_intro_t1_8b_track10.mp3","size":1789449,"sha256":"dc48c3a1beda152e3e24788e114493362cc9471fe50925451f25755dbad91207"},"B1_WRITTEN_L32_TEST2_B":{"name":"ic5_intro_t9_16b_track12.mp3","size":1805725,"sha256":"6459903dcb4a832375e62a8e9d342134cca7355c7e6390cea832ea4edef7b440"},"B2_WRITTEN_L18_TEST1_B":{"name":"ic5_l1_t1_8b_track10.mp3","size":1897469,"sha256":"b3558d1a5eb66b728044a2f7c8831a4230b80e4acb3e36c82d29020e780a867c"},"B2_WRITTEN_L32_TEST2_B":{"name":"ic5_l1_t9_16b_track12.mp3","size":1901851,"sha256":"86605d829079401113ba0c5a0fb1ce659bb89cfd8e7223871172b0448b782e66"},"I1_WRITTEN_L18_TEST1_B":{"name":"ic5_l2_t1_8b_track10.mp3","size":1968473,"sha256":"88cc8cb51a4767c315af195dbd9bdbdf75eb140ae74807450d4fff3f47e56014"},"I1_WRITTEN_L32_TEST2_B":{"name":"ic5_l2_t9_16b_track12.mp3","size":2093998,"sha256":"387e2d6ed11597554054a9dc0992c08462c1e5627d8e2275bb899b8af432d0ec"},"I2_WRITTEN_L18_TEST1_B":{"name":"ic5_l3_t1_8b_track10.mp3","size":2328122,"sha256":"3802e8ffd4e5a7bbe75219d14763b796ae90d206b4afd489ed6742ceb54e9455"},"I2_WRITTEN_L32_TEST2_B":{"name":"ic5_l3_t9_16b_track12.mp3","size":2437672,"sha256":"6593f67460e12624af61ebed15118f4365b99b03cb5cbbd344115a6385487d5d"}};
function f111OriginalListeningSpec(examId){return F111_ORIGINAL_LISTENING_B[String(examId||'').toUpperCase()]||null;}
function f111OriginalListeningBytes(result,id,activationId=''){
  const a=result?.original_listening,s=f111OriginalListeningSpec(id);
  if(!s||result?.ok!==true||result.exam_id!==id||(activationId&&result.activation_id!==activationId)||a?.ok!==true||a.exam_id!==id||a.mime!=='audio/mpeg'||a.nombre!==s.name||a.size!==s.size||a.sha256!==s.sha256||typeof a.base64!=='string'||a.base64.length!==4*Math.ceil(s.size/3))throw Error('audio_no_conciliado');
  const raw=atob(a.base64);if(raw.length!==s.size)throw Error('audio_tamano_invalido');
  return {bytes:Uint8Array.from(raw,c=>c.charCodeAt(0)),meta:a};
}
async function f111FetchOriginalListening(id,activation){
  const spec=f111OriginalListeningSpec(id);if(!spec)throw Error('audio_no_configurado');
  const r=await examPostLive('examGetPublicExamPayload',{exam_id:id,include_original_listening:true,...(activation?{activation_id:activation.ACTIVATION_ID,reposicion_id:activation.REPOSICION_ID||'',cod_grupo:activation.COD_GRUPO,nivel:activation.NIVEL}: {})});
  const {bytes,meta}=f111OriginalListeningBytes(r,id,activation?.ACTIVATION_ID||'');
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');if(hash!==spec.sha256)throw Error('audio_hash_invalido');
  const url=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));
  try{await new Promise((resolve,reject)=>{const player=new Audio(),timer=setTimeout(()=>finish(Error('audio_timeout')),12000);function finish(e){clearTimeout(timer);player.onloadedmetadata=null;player.onerror=null;player.removeAttribute('src');player.load();e?reject(e):resolve();}player.onloadedmetadata=()=>Number.isFinite(player.duration)&&player.duration>0?finish():finish(Error('audio_duracion_invalida'));player.onerror=()=>finish(Error('audio_decode'));player.preload='metadata';player.src=url;});}finally{URL.revokeObjectURL(url);}
  return meta;
}
async function r57OpenDirect(r,exact,code,auto,readAudio,start,readPanel){
  if(!r||r.ok===false||r.assigned!==true)return {panel:r,model:null};
  if(!r57ExactResponseSafe(r,exact,code)||r.availability?.source!=='F111_R57_B6'||r.availability?.reposicion_id!==exact.id||String(r.student?.codigo)!==String(code))throw Error('r57_exact_mismatch');
  const a=r.current_attempt||null,status=String(a?.STATUS||'').toUpperCase();
  if(a&&!['STARTED','SUBMITTED','REVIEWED'].includes(status))throw Error('r57_attempt_status');
  let model=r.public_exam;
  if(!['SUBMITTED','REVIEWED'].includes(status)){const original=await readAudio(r.activation.EXAM_ID,r.activation);model={...model,videos:{},original_listening:original};}
  if(!auto||a)return {panel:r,model};
  const began=await start(r.activation);
  if(began?.ok!==true)throw Error(String(began?.error||'r57_inicio_no_confirmado'));
  if(!r57ExactResponseSafe(began,exact,code,r.activation.ACTIVATION_ID)||!began.attempt_id||!began.started_at)throw Error('r57_inicio_no_conciliado');
  // Re-read the authoritative attempt even after a concurrent start; never reset answers or time.
  const confirmed=await readPanel();
  if(!r57ExactResponseSafe(confirmed,exact,code,r.activation.ACTIVATION_ID)||confirmed.availability?.source!=='F111_R57_B6'||confirmed.availability?.reposicion_id!==exact.id||String(confirmed.student?.codigo)!==String(code)||confirmed.current_attempt?.ATTEMPT_ID!==began.attempt_id||!['STARTED','SUBMITTED','REVIEWED'].includes(String(confirmed.current_attempt?.STATUS||'').toUpperCase())||!confirmed.current_attempt?.STARTED_AT)throw Error('r57_intento_no_confirmado');
  return {panel:confirmed,model:{...confirmed.public_exam,videos:{},original_listening:model.original_listening}};
}
function r57SafeDiagnostic(error){const s=String(error?.message||error?.error||error||'');return /^[a-z0-9_]{1,90}$/i.test(s)?s:'r57_error_no_clasificado';}
// Último guardado al salir: el navegador lo termina de mandar aunque la página ya no esté.
function examPostOnLeave(fn, payload) {
  const url = examParentApiUrl(), token = examParentToken();
  if (!url || !token) return;
  try {
    fetch(`${url}?fn=${encodeURIComponent(fn)}`, { method:'POST', keepalive:true, headers:{ 'Content-Type':'text/plain;charset=utf-8' }, body:JSON.stringify(Object.assign({ fn, token }, payload)) }).catch(() => {});
  } catch (_) {}
}

// Segundos que faltan, con las dos horas puestas por el servidor.
function examServerRemaining(limitMin, startedAt, serverNow) {
  const start = examParseServerMs(startedAt), now = examParseServerMs(serverNow);
  return start && now ? (Number(limitMin) || 90) * 60 - Math.max(0, now - start) / 1000 : null;
}

function StudentLiveExamApp() {
  const exact=React.useMemo(()=>r57ReadExactRequest(window.location.search),[]);
  const direct=React.useMemo(()=>new URLSearchParams(window.location.search).get('inicio')==='1',[]);
  const opening=React.useRef(false);
  const [live, setLive] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const [attemptId, setAttemptId] = React.useState('');
  const [publicExam, setPublicExam] = React.useState(null);
  const [currentAttempt, setCurrentAttempt] = React.useState(null);
  const [remainingSec, setRemainingSec] = React.useState(null);

  const load = React.useCallback(() => {
    if(opening.current)return;opening.current=true;
    setLoading(true); setError('');setPublicExam(null);setLive(null);setAttemptId('');setCurrentAttempt(null);
    const ses = getCampusParentSession() || {};
    if(exact?.invalid){opening.current=false;setError('La referencia de reposición no es válida. Volvé a Reposiciones.');setLoading(false);return;}
    const exactPayload=exact?{reposicion_id:exact.id,cod_grupo:exact.group,nivel:exact.level}:{};
    const readPanel=()=>examPostLive('examGetStudentLivePanel', {
      ...exactPayload,
      cod_grupo_hint: ses.grupoActivo || ses.grupo || ses.cod_grupo || '',
      nivel_hint: ses.nivel_activo || ses.nivel || '',
      codigo_hint: ses.codigo || '',
      client_meta:{ source:'student_iframe_f95_runtime_group_resolution' }
    });
    readPanel().then(r => {
        if (!r || r.ok === false) {
          // CALGRUPO_F52_20260617_EXAMENES_BACKEND_DESFASADO_MSG
          // Compatibilidad: si el backend F27/F43+ aún no está instalado, intenta
          // el endpoint viejo. Si también falla, mostramos un mensaje accionable.
          const errTxt = String((r && (r.error || r.mensaje)) || '').toLowerCase();
          if (!exact && r && (errTxt.includes('desconocid') || errTxt.includes('no reconoc'))) {
            return examPostLive('examGetStudentAssignment', { client_meta:{ source:'student_iframe_f52_fallback_backend_desfasado' } });
          }
          throw r || { error:'respuesta_invalida' };
        }
        return r;
      })
      .then(async r => {
        if (!r || r.ok === false) throw r || { error:'respuesta_invalida' };
        if(exact){
          const result=await r57OpenDirect(r,exact,ses.codigo,direct,f111FetchOriginalListening,a=>examPostLive('examStartAttempt',{...exactPayload,activation_id:a.ACTIVATION_ID,client_meta:{source:'r57_oneclick_explicit'},user_agent:navigator.userAgent}),readPanel);
          const p=result.panel,a=p?.current_attempt||null;setLive(p);setCurrentAttempt(a);setAttemptId(a?.ATTEMPT_ID||'');setPublicExam(result.model);
          if(p?.assigned!==true&&!p?.preparing)console.warn('[R57 acceso]',r57SafeDiagnostic(p?.error));return;
        }
        setLive(r);
        const a = r.current_attempt || null;
        setRemainingSec(a ? examServerRemaining(r.activation && r.activation.TIME_LIMIT_MIN, a.STARTED_AT, r.server_now) : null);
        setCurrentAttempt(a);
        setAttemptId(a && a.ATTEMPT_ID || '');
        let model=r.public_exam||null;
        if(r.assigned===true&&f111OriginalListeningSpec(r.activation?.EXAM_ID)&&!['SUBMITTED','REVIEWED'].includes(String(a?.STATUS||'').toUpperCase())){
          if(!f111ExamPublicContractSafe(model,r.activation))throw Error('audio_exam_contract');
          const original=await f111FetchOriginalListening(r.activation.EXAM_ID,r.activation);model={...model,videos:{},original_listening:original};
        }
        setPublicExam(model);
      })
      .catch(e => {
        if(exact)console.warn('[R57 acceso]',r57SafeDiagnostic(e));
        setError('No se pudo cargar el examen. Actualizá o contactá a la Academia.');
      })
      .finally(() => {opening.current=false;setLoading(false);});
  }, [exact,direct]);
  React.useEffect(() => { load(); }, [load]);
  React.useEffect(() => {
    if (!(live && live.preparing)) return;
    const timer = window.setTimeout(load, 3500);
    return () => window.clearTimeout(timer);
  }, [live && live.preparing, load]);

  const activation = live && live.activation;
  const cfg = activationToStudentConfig(activation || {});
  const initialAnswers = parseExamAnswersJson(currentAttempt && (currentAttempt.ANSWERS_JSON || currentAttempt.answers_json));

  const startAttempt = async () => {
    const ses=getCampusParentSession()||{};
    if(exact&&!r57ExactResponseSafe(live,exact,ses.codigo))return {ok:false,mensaje:'No se pudo confirmar esta reposición.'};
    if(f111OriginalListeningSpec(activation?.EXAM_ID)&&publicExam?.original_listening?.exam_id!==activation.EXAM_ID)return {ok:false,mensaje:'El audio original no está disponible. No se inició el examen.'};
    const r = await examPostLive('examStartAttempt', { ...(exact?{reposicion_id:exact.id,cod_grupo:exact.group,nivel:exact.level}:{}), activation_id: activation && activation.ACTIVATION_ID, client_meta:{ source:'student_iframe_f43_start' }, user_agent: navigator.userAgent });
    if (r && r.ok) {
      if(exact&&!r57ExactResponseSafe(r,exact,ses.codigo,activation.ACTIVATION_ID))return {ok:false,mensaje:'No se pudo confirmar el inicio. Contactá a la Academia.'};
      if(activation?.CONTENT_VERSION&&(!r.activation||r.activation.ACTIVATION_ID!==activation.ACTIVATION_ID||!f111ExamPublicContractSafe(r.public_exam,r.activation)||r.activation.CONTENT_VERSION!==activation.CONTENT_VERSION||r.activation.EXAM_ID!==activation.EXAM_ID||r.activation.COD_GRUPO!==activation.COD_GRUPO||r.activation.NIVEL!==activation.NIVEL||r.activation.PLAN!==activation.PLAN||typeof r.attempt_id!=='string'||!r.attempt_id))return {ok:false,mensaje:'The exam version could not be verified. Contact the Academy.'};
      let recovered=null;
      if(activation?.CONTENT_VERSION&&r.resumed){
        const verified=await f111WrittenV2RecoverStarted(examPostLive,activation,r.attempt_id,ses);
        if(!verified)return {ok:false,mensaje:'Saved answers could not be recovered. Refresh before continuing.'};
        recovered=verified.attempt;
        r.initialAnswers=verified.answers;
      }
      setRemainingSec(examServerRemaining(activation && activation.TIME_LIMIT_MIN, r.started_at, r.server_now));
      setAttemptId(r.attempt_id || '');
      setPublicExam(prev=>r.public_exam?{...r.public_exam,...(prev?.original_listening&&prev.original_listening.exam_id===r.public_exam.exam_id?{videos:{},original_listening:prev.original_listening}:{})}:prev);
      setCurrentAttempt(recovered||{ ATTEMPT_ID:r.attempt_id, CONTENT_VERSION:activation?.CONTENT_VERSION||'', ...(activation?.CONTENT_VERSION?{ACTIVATION_ID:activation.ACTIVATION_ID,EXAM_ID:activation.EXAM_ID,COD_GRUPO:activation.COD_GRUPO,NIVEL:activation.NIVEL}:{}), STATUS:'STARTED', STARTED_AT:r.started_at || r.server_now || '', ANSWERS_JSON:'{}' });
    }
    return r;
  };
  const saveAttempt = async (answers, meta = {}) => {
    const source = meta && meta.source === 'auto' ? 'student_iframe_f95_auto_save' : 'student_iframe_f95_manual_save';
    return await examPostLive('examSaveAttemptDraft', { attempt_id: attemptId, answers, client_meta:{ source, answered:Object.keys(answers || {}).length } });
  };
  const submitAttempt = async (answers, meta = {}) => {
    const autoSubmit = !!(meta && meta.autoSubmit);
    const r = await examPostLive('examSubmitAttempt', {
      attempt_id: attemptId,
      answers,
      time_spent_sec: meta && meta.timeSpentSec != null ? meta.timeSpentSec : '',
      auto_submit: autoSubmit ? 'SI' : 'NO',
      client_meta:{ source:autoSubmit ? 'student_iframe_f43_auto_submit_timeout' : 'student_iframe_f43_submit', answered:Object.keys(answers || {}).length }
    });
    if (r && r.ok) setCurrentAttempt(Object.assign({}, currentAttempt || {}, { STATUS:'SUBMITTED', SUBMITTED_AT:r.server_now || '' }));
    return r;
  };
  const heartbeatAttempt = async () => {
    return await examPostLive('examHeartbeatAttempt', { attempt_id: attemptId, client_meta:{ source:'student_iframe_f43_heartbeat' } });
  };
  const leaveAttempt = answers => examPostOnLeave('examSaveAttemptDraft', { attempt_id: attemptId, answers, client_meta:{ source:'student_iframe_r69_leave', answered:Object.keys(answers || {}).length } });

  if (loading) return exact?<div role="status" style={{padding:30,textAlign:'center',fontWeight:700}}>Abriendo tu examen…</div>:<StudentLiveLoading />;
  if (error) return <StudentLiveStatusCard title="No se pudo abrir exámenes" badge="Error de conexión" tone="red" onRefresh={load}>{error}</StudentLiveStatusCard>;
  if (live && live.enabled === false) return <StudentLiveStatusCard title="Exámenes aún deshabilitados" badge="Configuración pendiente" tone="blue" onRefresh={load}>Examen no disponible.</StudentLiveStatusCard>;
  if (live && live.preparing) return <StudentLiveStatusCard title="Preparando tu examen" badge="Reintento automático" tone="blue" onRefresh={load}>Cargando examen.</StudentLiveStatusCard>;
  if (!live || live.assigned !== true || !activation) {
    const msg = live && (live.mensaje || (live.availability && live.availability.mensaje));
    return <StudentLiveStatusCard title="No hay examen disponible" onRefresh={load}>{msg || 'El escrito aparecerá cuando tu docente lo habilite para tu grupo y nivel.'}</StudentLiveStatusCard>;
  }
  if (!f111ExamPublicContractSafe(publicExam, activation) || (currentAttempt && (String(currentAttempt.CONTENT_VERSION||'')!==String(activation.CONTENT_VERSION||'')||(activation.CONTENT_VERSION&&(currentAttempt.ACTIVATION_ID!==activation.ACTIVATION_ID||currentAttempt.EXAM_ID!==activation.EXAM_ID||currentAttempt.COD_GRUPO!==activation.COD_GRUPO||currentAttempt.NIVEL!==activation.NIVEL))))) {
    return <StudentLiveStatusCard title="Contenido de examen no disponible" badge="Protección de examen" tone="red" onRefresh={load}>
      Contactá a la Academia.
    </StudentLiveStatusCard>;
  }
  return <StudentMode
    shell="premium" density="comfy"
    nivel={cfg.nivel} test={cfg.test} opcion={cfg.opcion} plan={cfg.plan}
    examOverride={publicExam}
    assignment={activation}
    backend={{
      attemptId,
      initialAnswers,
      initialStatus:currentAttempt && currentAttempt.STATUS || '',
      submittedAt:currentAttempt && currentAttempt.SUBMITTED_AT || '',
      onStart:startAttempt,
      onSave:saveAttempt,
      onSubmit:submitAttempt,
      onHeartbeat:heartbeatAttempt,
      onLeave:leaveAttempt,
      remainingSec,
      student:live.student || null,
      activation,
      timeLimitMin:Number(activation && activation.TIME_LIMIT_MIN || 90) || 90,
      startedAt:currentAttempt && currentAttempt.STARTED_AT || ''
    }}
  />;
}

// R29: el examen se pide al servidor con la sesión; nunca viaja en este archivo público.
function useExamModel(id, extra) {
  const [state, setState] = React.useState({ id:'', exam:null, loading:true, error:'' });
  const [attempt, setAttempt] = React.useState(0);
  const key = JSON.stringify(extra || {});
  React.useEffect(() => {
    let alive = true;
    if (!id) { setState({ id:'', exam:null, loading:false, error:'' }); return; }
    if (EXAMS[id]) { setState({ id, exam:EXAMS[id], loading:false, error:'' }); return; }
    setState({ id, exam:null, loading:true, error:'' });
    examPostLive('examGetPublicExamPayload', Object.assign({ exam_id:id }, JSON.parse(key))).then(r => {
      if (!alive) return;
      const exam = r && r.ok === true && r.exam_id === id && r.public_exam && Array.isArray(r.public_exam.sections) ? r.public_exam : null;
      if (exam) EXAMS[id] = exam;
      else console.warn('[R29][modelo]', r && (r.error || r.mensaje) || 'respuesta sin examen');
      setState({ id, exam, loading:false, error:exam ? '' : (/^(no_autorizado|sin_permiso)/.test(String(r && r.error)) ? 'No tenés acceso a este examen desde tu cuenta.' : 'No se pudo cargar el examen. Revisá tu conexión y volvé a intentar.') });
    });
    return () => { alive = false; };
  }, [id, key, attempt]);
  const same = state.id === id;
  return { exam:same ? state.exam : null, loading:!same || state.loading, error:same ? state.error : '', retry:() => setAttempt(n => n + 1) };
}

function TeacherPreviewLiveApp() {
  const cfg = React.useMemo(() => readTeacherPreviewParams(), []);
  const [showKey, setShowKey] = React.useState(false);
  const [scriptSec, setScriptSec] = React.useState(null);
  const model = useExamModel(window.examIdDe(cfg.nivel, cfg.test, cfg.opcion), { plan:cfg.plan, cod_grupo:cfg.grupo || undefined });
  // R32: las respuestas se piden al servidor solo cuando el docente las abre.
  const [keyState, setKeyState] = React.useState({ exam:null, busy:false, error:'' });
  const toggleKey = async () => {
    if (showKey) { setShowKey(false); return; }
    if (keyState.exam) { setShowKey(true); return; }
    setKeyState({ exam:null, busy:true, error:'' });
    const id = window.examIdDe(cfg.nivel, cfg.test, cfg.opcion);
    let r = null;
    try { r = await examPostLive('examGetPublicExamPayload', { exam_id:id, plan:cfg.plan, cod_grupo:cfg.grupo || undefined, include_answers:true }); } catch (_) {}
    if (r && r.ok === true && r.exam_id === id && r.model_exam && Array.isArray(r.model_exam.sections)) {
      setKeyState({ exam:r.model_exam, busy:false, error:'' }); setShowKey(true);
    } else setKeyState({ exam:null, busy:false, error:r && r.mensaje || 'No se pudieron cargar las respuestas. Intentá de nuevo.' });
  };
  const exam = showKey && keyState.exam ? keyState.exam : model.exam;
  // Los IDs públicos del listening para opción B no están certificados.
  // Solo se ocultan en el MODELO; nunca marcar audio B como listo.
  const safeModel = exam && cfg.opcion==='B'?{...exam,videos:{}}:exam;
  const tema = NIVEL_TEMA[cfg.nivel] || NIVEL_TEMA.B1;
  if (model.loading) return <StudentLiveStatusCard title="Cargando el examen" badge="Un momento">Estamos trayendo el modelo desde el Campus.</StudentLiveStatusCard>;
  if (model.error) return <StudentLiveStatusCard title="No se pudo cargar el examen" badge="Reintentar" tone="red" onRefresh={model.retry}>{model.error}</StudentLiveStatusCard>;
  if (!exam) return <StudentLiveStatusCard title="Modelo no disponible" badge="Revisar catálogo" tone="red">No existe contenido para {cfg.nivel} · {cfg.test} · Opción {cfg.opcion}.</StudentLiveStatusCard>;
  return (
    <div className="pvwrap" style={{paddingTop:0}}>
      <div style={{position:'sticky',top:0,zIndex:40,display:'flex',justifyContent:'space-between',alignItems:'center',gap:12,flexWrap:'wrap',padding:'12px 16px',background:'#fff',borderBottom:'1px solid #E2D8C8',boxShadow:'0 8px 20px rgba(0,30,71,.07)'}}>
        <div>
          <div style={{fontSize:10,fontWeight:900,letterSpacing:'.14em',color:'#7A1E2C'}}>MODELO DOCENTE · VISTA SEGURA</div>
          <div style={{fontSize:15,fontWeight:900,color:'#001E47',marginTop:2}}>{cfg.grupo || 'Grupo'} · {cfg.nivel} · {cfg.test==='TEST2'?'2.º examen escrito':'1.er examen escrito'} · Opción {cfg.opcion}</div>
          <div style={{fontSize:11.5,color:'#667085',marginTop:2}}>{showKey?'Las respuestas y guiones están visibles. No proyectés esta vista al estudiante.':'Así lo ve el estudiante, sin respuestas correctas ni guiones.'}</div>
        </div>
        <button type="button" onClick={toggleKey} disabled={keyState.busy} style={{border:`1.5px solid ${showKey?'#7A1E2C':'#003B7A'}`,background:showKey?'#F7E8E9':'#E7F1FA',color:showKey?'#7A1E2C':'#003B7A',padding:'10px 14px',borderRadius:10,fontWeight:900,cursor:'pointer',fontFamily:'inherit'}}>{keyState.busy?'CARGANDO…':showKey?'OCULTAR RESPUESTAS':'VER RESPUESTAS'}</button>
      </div>
      {keyState.error&&<div role="alert" style={{margin:'10px 14px',padding:'10px 13px',background:'#FBE5E8',borderRadius:10,color:'#8B1F1F',fontSize:12.5,fontWeight:700}}>{keyState.error}</div>}
      <div className="pv-banner" style={{'--lvl':tema.color,'--lvl-soft':tema.soft,'--lvl-ink':tema.ink,marginTop:12}}>
        <span className="pv-tag">{showKey?'CLAVE DOCENTE':'VISTA ESTUDIANTE'}</span>
        <span>{exam.id}</span>
        <span className="pv-dim">{cfg.opcion==='B'
          ?'· audio original MP3 · sujeto a disponibilidad'
          :'· la reproducción de audio requiere fuente válida · guion solo en modo docente'}</span>
      </div>
      {cfg.opcion==='B'&&<div role="status" style={{margin:'10px 14px',padding:'11px 13px',
        background:'#FFF7E6',border:'1px solid #CDAA6D',borderRadius:10,
        fontSize:12,color:'#77500E',fontWeight:800}}>
        Opción B: utilizá únicamente el audio original. Comprobá que el reproductor cargue antes de aplicar el examen.
      </div>}
      <ExamShell exam={safeModel} answers={{}} mode="preview" showKey={showKey} shell="premium" density="comfy" plan={cfg.plan}
        onOpenScript={setScriptSec}
        meta={{nombre:'Modelo para el docente',fecha:'',grupo:cfg.grupo,opcion:cfg.opcion,scoreLabel:'solo lectura'}} />
      <PvScript section={scriptSec} exam={exam} onClose={()=>setScriptSec(null)} />
    </div>
  );
}

function App() {
  const [view, setViewRaw] = React.useState(INITIAL_VIEW_CONFIG.view);
  const [nivel, setNivel] = React.useState('I2');
  const [test, setTest] = React.useState('TEST1'); // TEST1 (L18) | TEST2 (L32)
  const [opcion, setOpcion] = React.useState('A');
  const [shell, setShell] = React.useState('premium');
  const [density, setDensity] = React.useState('comfy');
  const [previewKey, setPreviewKey] = React.useState(false);
  const [previewExam, setPreviewExam] = React.useState(null);
  const [privateExam, setPrivateExam] = React.useState(null);
  const [privateBusy, setPrivateBusy] = React.useState(false);
  const [privateError, setPrivateError] = React.useState('');
  const previewIdRef = React.useRef('');
  const [plan, setPlan] = React.useState('con_ina'); // valor de preview; la ponderación real la define el servidor

  const canEnter = (target) => INITIAL_VIEW_CONFIG.allowedViews.includes(target);
  const setView = (target) => {
    if (!canEnter(target)) return;
    setViewRaw(target);
  };
  const requestPrivatePreview = async (entry) => {
    const id = entry && entry.id || '';
    if (!id || INITIAL_VIEW_CONFIG.role !== 'admin') return;
    setPrivateBusy(true);
    setPrivateError('');
    try {
      const result = await examPostLive('examGetPublicExamPayload', { exam_id:id, plan, include_answers:true });
      if (previewIdRef.current !== id) return;
      const model = result && result.ok === true && result.exam_id === id && result.model_exam;
      if (!model || model.id !== id || !Array.isArray(model.sections)) {
        console.warn('[R57][respuestas]', result && (result.error || result.mensaje) || 'sin modelo');
        setPreviewKey(false);
        setPrivateError('No se pudieron cargar las respuestas. Intentá nuevamente.');
        return;
      }
      setPrivateExam(model);
      setPreviewKey(true);
    } catch (_) {
      if (previewIdRef.current === id) { setPreviewKey(false); setPrivateError('No se pudieron cargar las respuestas. Intentá nuevamente.'); }
    } finally { setPrivateBusy(false); }
  };
  const goPreview = (entry, showKey = false) => {
    if (!canEnter('preview')) return;
    previewIdRef.current = entry && entry.id || '';
    setPreviewKey(false);
    setPrivateExam(null);
    setPrivateError('');
    setPreviewExam(entry);
    setViewRaw('preview');
    if (showKey) requestPrivatePreview(entry);
  };
  const togglePrivatePreview = () => {
    if (previewKey) { setPreviewKey(false); setPrivateError(''); return; }
    requestPrivatePreview(previewExam);
  };

  if (!INITIAL_VIEW_CONFIG.authorized) {
    return <AccessBlockedView config={INITIAL_VIEW_CONFIG} />;
  }

  // F27: estudiante conectado a Apps Script. Ya no depende de una asignación
  // manual en sesión: lee cronograma + activación oficial + intento real.
  if (INITIAL_VIEW_CONFIG.role === 'student') {
    return (
      <div className="exapp">
        <main className="exmain">
          <StudentLiveExamApp />
        </main>
      </div>
    );
  }

  // Docente: vista operativa limpia, sin mensajes técnicos ni controles de administrador.
  if (INITIAL_VIEW_CONFIG.role === 'teacher') {
    return (
      <div className="exapp">
        <main className="exmain">
          {INITIAL_VIEW_CONFIG.view === 'teacher_preview'
            ? <TeacherPreviewLiveApp />
            : <TeacherMode shell="premium" density="comfy" />}
        </main>
      </div>
    );
  }

  return (
    <div className="exapp">
      {INITIAL_VIEW_CONFIG.controls && (
        <ControlBar {...{
          view, setView, allowedViews: INITIAL_VIEW_CONFIG.allowedViews,
          nivel, setNivel, test, setTest, opcion, setOpcion,
          shell, setShell, density, setDensity, previewKey, onPrivateToggle:togglePrivatePreview, privateBusy, privateError, plan, setPlan
        }} />
      )}
      <main className="exmain">
        {view==='admin'   && <AdminMode shell={shell} density={density} onPreview={goPreview} />}
        {view==='preview' && <PreviewMode shell={shell} density={density} nivel={nivel} test={test} opcion={opcion} showKey={previewKey} entry={previewExam} plan={plan} privateExam={privateExam} />}
      </main>
    </div>
  );
}

function AccessBlockedView({ config }) {
  return (
    <div className="exapp">
      <main className="exmain">
        <div style={{
          maxWidth: 620, margin: '72px auto', padding: '30px 32px',
          borderRadius: 18, background: '#fff', border: '1px solid #E2D8C8',
          boxShadow: '0 18px 60px rgba(0,0,0,0.10)', fontFamily: 'Poppins, system-ui, sans-serif',
          textAlign: 'center', color: '#001E47',
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 12px',
            borderRadius: 999, background: '#F7E8E9', color: '#7A1E2C', fontSize: 11,
            fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 14,
          }}>Acceso restringido</div>
          <h2 style={{ margin: '0 0 8px', fontSize: 26, letterSpacing: '-0.03em' }}>Panel de exámenes no disponible</h2>
          <p style={{ margin: '0 auto 18px', maxWidth: 500, color: '#5A6472', fontSize: 14, lineHeight: 1.55 }}>
            {config.reason || 'Esta vista no está autorizada para la sesión actual.'}
          </p>
          <div style={{
            display: 'grid', gap: 8, maxWidth: 430, margin: '0 auto', padding: 12,
            borderRadius: 14, background: '#F8F6F1', color: '#4A413A', fontSize: 12.5,
            textAlign: 'left',
          }}>
            <div><b>Vista solicitada:</b> {VIEW_TITLES[config.requested] || config.requested || 'ninguna'}</div>
            <div><b>Rol detectado:</b> {config.role || 'sin validar'}</div>
            <div><b>Regla:</b> abrir siempre desde el campus principal y según rol.</div>
          </div>
        </div>
      </main>
    </div>
  );
}

function StudentNoAssignmentView() {
  return (
    <div style={{
      maxWidth: 640, margin: '72px auto', padding: '30px 32px',
      borderRadius: 18, background: '#fff', border: '1px solid #E2D8C8',
      boxShadow: '0 18px 60px rgba(0,0,0,0.10)', fontFamily: 'Poppins, system-ui, sans-serif',
      textAlign: 'center', color: '#001E47',
    }}>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 12px',
        borderRadius: 999, background: '#FFF5D6', color: '#7A4A00', fontSize: 11,
        fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 14,
      }}>Examen no asignado</div>
      <h2 style={{ margin: '0 0 8px', fontSize: 26, letterSpacing: '-0.03em' }}>No hay examen disponible</h2>
      <p style={{ margin: '0 auto 18px', maxWidth: 520, color: '#5A6472', fontSize: 14, lineHeight: 1.55 }}>
        El estudiante no puede escoger exámenes manualmente. Para mostrar un examen real,
        el campus debe recibir una asignación oficial desde cronograma/backend.
      </p>
      <div style={{
        display: 'grid', gap: 8, maxWidth: 460, margin: '0 auto', padding: 12,
        borderRadius: 14, background: '#F8F6F1', color: '#4A413A', fontSize: 12.5,
        textAlign: 'left',
      }}>
        <div><b>Regla:</b> sin asignación explícita no se carga ningún examen.</div>
        <div><b>Estado:</b> pendiente de activación real con backend.</div>
        <div><b>Seguridad:</b> se eliminó la asignación fija de demostración.</div>
      </div>
    </div>
  );
}


function ControlBar({ view, setView, allowedViews, previewKey, onPrivateToggle, privateBusy, privateError }) {
  return (
    <div className="cbar d1-cbar">
      <div className="cbar-row d1-cbar-row">
        <div className="cbar-brand">
          <img className="cbar-logo" src="../assets/logo_circular.jpg" alt="Academia Norteamericana" />
          <div><div className="cbar-t">Exámenes · Sistema Maestro</div><div className="cbar-s">Evaluación universitaria · Academia Norteamericana</div></div>
        </div>
        <div className="d1-top-actions">
          {view==='preview' && <>
            <button type="button" className="d1-cbar-control" onClick={()=>setView('admin')}>← Catálogo</button>
            <button type="button" disabled={!!privateBusy} className={'d1-cbar-control'+(previewKey?' warning':'')} aria-pressed={!!previewKey} onClick={onPrivateToggle}>{privateBusy?'Verificando permisos…':previewKey?'Ocultar respuestas':'Mostrar respuestas (personal autorizado)'}</button>
            <button type="button" className="d1-cbar-control" onClick={()=>window.print()}>Imprimir</button>
          </>}
        </div>
      </div>
      {view==='preview' && previewKey && <div className="d1-cbar-warning" role="alert">Respuestas a la vista. No proyectés esta pantalla.</div>}
      {view==='preview' && privateError && <div className="d1-cbar-warning" role="status">No se pudo mostrar la clave privada: {privateError}. El examen continúa sin respuestas.</div>}
    </div>
  );
}

// Preview/admin: el examen con o sin clave, tema por nivel
function PreviewMode({ shell, density, nivel, test='TEST1', opcion, showKey, entry, plan, privateExam }) {
  const [scriptSec, setScriptSec] = React.useState(null);
  const [interactive, setInteractive] = React.useState(false);
  const [practiceAnswers, setPracticeAnswers] = React.useState({});
  React.useEffect(() => { setInteractive(false); setPracticeAnswers({}); setScriptSec(null); }, [entry && entry.id]);
  // Si viene una entrada del catálogo, usa su nivel/test/opción; si no, los
  // controles de auditoría.
  const eNivel = entry ? entry.nivel : nivel;
  const eTest  = entry ? (entry.leccion === 18 ? 'TEST1' : 'TEST2') : test;
  const eOpcion = entry ? entry.opcion : opcion;
  const tema = NIVEL_TEMA[eNivel];
  const requestedId = entry ? entry.id : window.examIdDe(eNivel, eTest, eOpcion);
  const model = useExamModel(requestedId, { plan });
  const publicExam = model.exam;
  const exam = showKey && privateExam && privateExam.id === requestedId ? privateExam : publicExam;
  const esReal = !!exam;
  const esDemoTema = eNivel !== 'I2' && eNivel !== 'I1' && eNivel !== 'B2' && eNivel !== 'B1'; // tema visual de otro nivel
  const id = requestedId;
  if (!exam && model.loading) return <StudentLiveStatusCard title="Cargando el examen" badge="Un momento">Estamos trayendo el modelo desde el Campus.</StudentLiveStatusCard>;
  if (!exam && model.error) return <StudentLiveStatusCard title="No se pudo cargar el examen" badge="Reintentar" tone="red" onRefresh={model.retry}>{model.error}</StudentLiveStatusCard>;
  return (
    <div className="pvwrap">
      <div className="pv-banner" style={{ '--lvl':tema.color, '--lvl-soft':tema.soft, '--lvl-ink':tema.ink }}>
        <span className="pv-tag">PREVIEW / ADMIN</span>
        <span>{id}</span>
        <span className="pv-dim">· {esReal ? (showKey ? 'clave + corrección preliminar visibles' : 'clave oculta (vista estudiante)') : 'sin contenido real'}</span>
      </div>
      {!esReal && eOpcion === 'B' && (
        <div className="pv-demo">
          <b>Opción B pendiente de publicar.</b> Esta variante (reposición / casos autorizados)
          aún no tiene contenido. No se renderiza el examen de la Opción A bajo la etiqueta Opción B.
        </div>
      )}
      {!esReal && eOpcion === 'A' && esDemoTema && (
        <div className="pv-demo">
          <b>Solo demostración de tema visual.</b> No representa un examen real de {tema.nombre}.
          Los 16 exámenes escritos ya tienen contenido real: B1/B2/I1/I2 · Prueba 1/2 · Opción A/B.
        </div>
      )}
      {esReal && !showKey && <div className="d1-practice-bar" style={{margin:'12px 0',display:'flex',gap:10,alignItems:'center',flexWrap:'wrap',padding:'10px 14px',background:'#fff',border:'1px solid #DDE6EF',borderRadius:10}}>
        <button type="button" className="d1-primary" onClick={()=>{setInteractive(x=>!x);setPracticeAnswers({});}}>{interactive?'Salir de práctica':'Practicar este examen (sin guardar)'}</button>
        <span style={{fontSize:12,color:'#50627A'}}>{interactive?'Simulación interactiva · respuestas locales · 0 calificaciones oficiales':'Vista sin respuestas; podés practicar cada pregunta sin crear un intento.'}</span>
      </div>}
      {esReal
        ? <>
            <ExamShell exam={exam} answers={interactive&&!showKey ? practiceAnswers : {}} mode={interactive&&!showKey?'student':'preview'} onAnswer={interactive&&!showKey?(id,v)=>setPracticeAnswers(a=>({...a,[id]:v})):undefined} showKey={showKey}
                       shell={shell} density={density} plan={plan}
                       onOpenScript={setScriptSec}
                       meta={{ nombre:'— muestra —', fecha:'preview', grupo:'I2-LM-0625', opcion:eOpcion, scoreLabel:`muestra` }} />
            <PvScript section={scriptSec} exam={exam} onClose={()=>setScriptSec(null)} />
          </>
        : <div className="pv-empty">
            <div className="pv-empty-ic">⌛</div>
            <h3>Sin contenido para mostrar</h3>
            <p>{eOpcion === 'B'
                ? 'La Opción B aún no está publicada. No se carga contenido de la Opción A.'
                : `Solo demostración visual del nivel ${tema.nombre}. No hay examen real para esta combinación.`}</p>
          </div>}
    </div>
  );
}
function PvScript({ section, exam, onClose }) {
  if (!section) return null;
  const lines = exam && exam.audioScript && exam.audioScript[section] || [];
  return (
    <div className="exov" onClick={onClose}>
      <div className="exov-card" onClick={e=>e.stopPropagation()}>
        <div className="exov-h"><h3>Guion de audio · Sección {section}</h3><span className="exov-tag">solo docente</span><button className="exov-x" onClick={onClose}>✕</button></div>
        <div className="exov-body">{lines.map(([w,t],i)=><p key={i} className="exov-line">{w && <b>{w}:</b>} {t}</p>)}</div>
        <div className="exov-foot">El guion nunca es visible para el estudiante durante el examen oficial.</div>
      </div>
    </div>
  );
}

class ExamRuntimeBoundaryF950 extends React.Component {
  constructor(props) { super(props); this.state = { error:null }; }
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error) {
    try { console.error('F95 exam runtime error', error); } catch (_) {}
  }
  render() {
    if (!this.state.error) return this.props.children;
    const msg = this.state.error && this.state.error.message ? this.state.error.message : String(this.state.error || 'Error desconocido');
    const stamp = new Date().toLocaleString();
    return <div className="exapp"><main className="exmain"><StudentLiveStatusCard title="No fue posible cargar el módulo de exámenes" badge="Soporte" tone="red" onRefresh={()=>window.location.reload()}>El sistema evitó una pantalla en blanco. Presioná actualizar. Si continúa, enviá captura con tu nombre, grupo y hora. </StudentLiveStatusCard></main></div>;
  }
}

const EXAM_ROOT_F950 = document.getElementById('root');
ReactDOM.createRoot(EXAM_ROOT_F950).render(<ExamRuntimeBoundaryF950><App /></ExamRuntimeBoundaryF950>);
(function confirmExamMountF950(tries) {
  try {
    if (EXAM_ROOT_F950 && EXAM_ROOT_F950.querySelector('.exapp')) {
      window.__EXAMENES_BOOT_OK__ = true;
      EXAM_ROOT_F950.setAttribute('data-exam-boot', 'F98.4L');
      return;
    }
  } catch (_) {}
  if (tries < 35) window.setTimeout(() => confirmExamMountF950(tries + 1), 100);
})(0);
