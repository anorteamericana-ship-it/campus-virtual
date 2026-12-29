/* global React, APMotor, APXJuego, APXTal, APXInstruccion, APXIcono, APX_HABILIDAD */
// English LAB: ruta del curso por nivel y unidad, portal gratuito y panel de administración (R51; repaso, práctica de prueba y portada R52).
// El contenido sale del banco en la hoja (academia_play_motor.js lo convierte en ejercicios) y las pantallas
// de cada ejercicio están en academia_play_ejercicios.jsx. Es práctica: nunca escribe notas ni asistencia.

const { useState: apUseState, useEffect: apUseEffect, useRef: apUseRef } = React;

function apNormCedula(v) {
  return String(v || '').replace(/[^0-9]/g, '');
}

function apRole(role, rolReal) {
  return String(rolReal || role || '').toLowerCase();
}

function apEsUsuarioGratis(usuario, role, rolReal) {
  const rol = apRole(role, rolReal);
  if (rol !== 'student') return false;
  const tipo = String(usuario?.tipoUsuario || usuario?.tipo_usuario || usuario?.origen || usuario?.ORIGEN || usuario?.etapa || usuario?.ETAPA || '').toLowerCase();
  const explicito = /gratis|free|prospect|prematric|lead|formulario/.test(tipo);
  const cod = String(usuario?.codigo || usuario?.CODIGO || usuario?.CODIGO_ESTUDIANTE || '').trim();
  const grupo = String(usuario?.grupo || usuario?.GRUPO || usuario?.grupo_actual || usuario?.GRUPO_ACTUAL || '').trim();
  const matricula = String(usuario?.matricula || usuario?.MATRICULA || usuario?.estadoAcademico || usuario?.ESTADO_ACADEMICO || '').trim();
  const nivel = String(usuario?.nivel_activo || usuario?.NIVEL_ACTIVO || usuario?.estatus_activo || usuario?.ESTATUS_ACTIVO || '').trim();
  const niveles = usuario?.niveles_estatus || usuario?.NIVELES_ESTATUS || null;
  const tieneNivelOficial = !!(nivel || (niveles && typeof niveles === 'object' && Object.values(niveles).some(v => String(v || '').trim())));
  return explicito || (!cod && !grupo && !matricula && !tieneNivelOficial);
}

// Quién entra al laboratorio dentro del Campus.
function apPuedeEntrar(role, rolReal) {
  return ['superadmin', 'admin', 'teacher', 'student'].includes(apRole(role, rolReal));
}

function apFirstName(usuario) {
  const raw = String(usuario?.nombre || usuario?.NOMBRE || 'Estudiante').trim();
  return raw.split(/\s+/)[0] || 'Estudiante';
}

// Juegos cortos del portal gratuito.
const AP_FLOWS = {
  vocabulary: {
    kind: 'choice', title: 'Vocabulary Sprint', h: 'VOCAB', categoria: 'Vocabulario', unit: 'Primeras palabras',
    intro: 'Elegí la traducción correcta.',
    questions: [
      { prompt: '¿Qué significa…?', stem: 'breakfast', options: ['Cena', 'Desayuno', 'Almuerzo', 'Merienda'], correct: 1, explain: 'Breakfast = desayuno.' },
      { prompt: 'Choose the greeting.', stem: 'Saludo para la mañana:', options: ['Good morning', 'I am twenty', 'Red table', 'She works'], correct: 0, explain: '“Good morning” es un saludo.' },
      { prompt: 'Choose the meaning.', stem: 'Classmate', options: ['Compañero de clase', 'Profesor', 'Horario', 'Cuaderno'], correct: 0, explain: 'Classmate es una persona que estudia con vos.' },
      { prompt: 'Complete the idea.', stem: 'My phone number is ____.', options: ['0000-0000', 'Monday', 'Costa Rica', 'Fine'], correct: 0, explain: 'Un número telefónico responde a “phone number”.' },
      { prompt: 'Choose the correct phrase.', stem: 'Para despedirte:', options: ['See you later', 'How old are you?', 'I live in', 'Open the book'], correct: 0, explain: '“See you later” se usa para despedirse.' },
      { prompt: 'Choose the classroom object.', stem: 'Cuaderno:', options: ['Notebook', 'Window', 'Teacher', 'Schedule'], correct: 0, explain: 'Notebook = cuaderno.' },
      { prompt: 'Choose the day.', stem: 'Martes:', options: ['Tuesday', 'Thursday', 'Saturday', 'Sunday'], correct: 0, explain: 'Tuesday = martes.' },
    ],
  },
  word_match: {
    kind: 'match', title: 'Word Match', h: 'VOCAB', categoria: 'Vocabulario', unit: 'Rutinas diarias',
    intro: 'Uní cada palabra en inglés con su significado en español.',
    pairs: [
      { en: 'to wake up', es: 'despertarse' },
      { en: 'breakfast', es: 'desayuno' },
      { en: 'to shower', es: 'ducharse' },
      { en: 'to brush', es: 'cepillarse' },
      { en: 'to get dressed', es: 'vestirse' },
      { en: 'to study', es: 'estudiar' },
      { en: 'class', es: 'clase' },
      { en: 'homework', es: 'tarea' },
    ],
  },
  daily: {
    kind: 'choice', title: 'Daily Challenge', h: 'MIX', categoria: 'Mixto', unit: 'Reto mixto',
    intro: 'Un reto corto con vocabulario, gramática y preguntas de clase.',
    questions: [
      { prompt: 'Choose the correct answer.', stem: 'How are you?', options: ['I am fine, thanks.', 'I am Costa Rica.', 'I am Monday.', 'I am English.'], correct: 0, explain: '“I am fine, thanks” responde cómo estás.' },
      { prompt: 'Complete.', stem: 'She ____ a student.', options: ['is', 'are', 'am', 'be'], correct: 0, explain: 'Con “she” usamos “is”.' },
      { prompt: 'Choose the question.', stem: 'Respuesta: I live in Guadalupe.', options: ['Where do you live?', 'How old are you?', 'What time is it?', 'Who is she?'], correct: 0, explain: 'Where pregunta por lugar.' },
      { prompt: 'Choose the classroom instruction.', stem: 'Abrí el libro.', options: ['Open your book.', 'Close your eyes.', 'Stand up.', 'Spell your name.'], correct: 0, explain: 'Open your book = abrí el libro.' },
      { prompt: 'Choose the correct sentence.', stem: 'Presentación:', options: ['My name is Camila.', 'My name are Camila.', 'I name Camila.', 'Name my is Camila.'], correct: 0, explain: 'My name is + nombre.' },
    ],
  },
  phrase_builder: {
    kind: 'choice', title: 'Phrase Builder', h: 'SPEAK', categoria: 'Speaking', unit: 'Respuestas cortas',
    intro: 'Practicá frases que sirven desde la primera clase y en prematrícula.',
    questions: [
      { prompt: 'Choose the best phrase.', stem: 'Querés decir tu nombre:', options: ['My name is Camila.', 'I have name Camila.', 'Name me Camila.', 'I am name Camila.'], correct: 0, explain: 'Para presentarte usamos “My name is…”.' },
      { prompt: 'Choose the best phrase.', stem: 'Querés decir tu país:', options: ['I am from Costa Rica.', 'I from Costa Rica am.', 'I have Costa Rica.', 'My country are Costa Rica.'], correct: 0, explain: 'I am from + país.' },
      { prompt: 'Choose the best phrase.', stem: 'Querés pedir repetición:', options: ['Can you repeat, please?', 'Repeat you can please?', 'I repeat teacher.', 'You repeat me.'], correct: 0, explain: '“Can you repeat, please?” es natural y educado.' },
      { prompt: 'Choose the best phrase.', stem: 'Querés decir que no entendiste:', options: ['I don’t understand.', 'I no understand.', 'I not understand.', 'Me understand no.'], correct: 0, explain: 'La forma correcta es “I don’t understand”.' },
      { prompt: 'Choose the best phrase.', stem: 'Querés confirmar horario:', options: ['The class is at 6 p.m.', 'Class are six.', 'The class have six.', 'At six class is.'], correct: 0, explain: 'The class is at + hora.' },
      { prompt: 'Choose the best phrase.', stem: 'Querés decir tu teléfono:', options: ['My phone number is 0000-0000.', 'My phone is years old.', 'Phone number my is.', 'I phone 8788.'], correct: 0, explain: 'My phone number is + número.' },
    ],
  },
  survival_english: {
    kind: 'choice', title: 'Survival English', h: 'SPEAK', categoria: 'Mixto', unit: 'Frases de clase',
    intro: 'Frases mínimas para sobrevivir en Zoom, pedir ayuda y seguir instrucciones.',
    questions: [
      { prompt: 'Choose the best phrase.', stem: 'No escuchás bien:', options: ['I can’t hear you.', 'I can’t see you.', 'I am not hear you.', 'You no sound.'], correct: 0, explain: 'I can’t hear you = no te escucho.' },
      { prompt: 'Choose the best phrase.', stem: 'No ves la pantalla:', options: ['I can’t see the screen.', 'I can’t listen the screen.', 'I no see screen.', 'Screen cannot me.'], correct: 0, explain: 'I can’t see the screen = no veo la pantalla.' },
      { prompt: 'Choose the best phrase.', stem: 'Querés preguntar significado:', options: ['What does it mean?', 'What is mean it?', 'Mean what does?', 'It mean what?'], correct: 0, explain: 'What does it mean? = ¿qué significa?' },
      { prompt: 'Choose the best phrase.', stem: 'Necesitás un minuto:', options: ['Give me a minute, please.', 'Give minute me.', 'I minute please.', 'Minute for I.'], correct: 0, explain: 'Give me a minute, please.' },
      { prompt: 'Choose the best phrase.', stem: 'Querés entrar a participar:', options: ['Can I answer?', 'I can answer?', 'Answer can I am?', 'Can answer me?'], correct: 0, explain: 'Can I answer? = ¿puedo responder?' },
      { prompt: 'Choose the best phrase.', stem: 'Te desconectaste:', options: ['I got disconnected.', 'I disconnected me.', 'I lose Zoom.', 'Zoom go out.'], correct: 0, explain: 'I got disconnected = se me cayó la conexión.' },
    ],
  },
};

const AP_SOUND_MANIFEST = {
  correct: 'assets/sounds/correct_chime.mp3',
  wrong: 'assets/sounds/wrong_soft.mp3',
  complete: 'assets/sounds/complete_win.mp3',
};

const AP_SOUND_FAILED = {};

function apTonePattern(name) {
  if (name === 'wrong') return [{ f: 180, d: .12, type: 'sine' }, { f: 135, d: .18, type: 'sine' }];
  if (name === 'complete') return [{ f: 392, d: .10 }, { f: 523.25, d: .12 }, { f: 659.25, d: .16 }, { f: 783.99, d: .22 }];
  return [{ f: 523.25, d: .10 }, { f: 659.25, d: .16 }];
}

function apPlayTone(name) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const now = ctx.currentTime;
    let offset = 0;
    apTonePattern(name).forEach((note) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = note.type || 'triangle';
      osc.frequency.setValueAtTime(note.f, now + offset);
      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.055, now + offset + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + note.d);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + note.d + 0.03);
      offset += note.d * .72;
    });
    window.setTimeout(() => { try { ctx.close(); } catch (_) {} }, Math.max(360, offset * 1000 + 220));
  } catch (_) {}
}

function apPlaySound(name, enabled) {
  if (enabled === false) return;
  const url = AP_SOUND_MANIFEST[name];
  if (!url || AP_SOUND_FAILED[name]) { apPlayTone(name); return; }
  try {
    const audio = new Audio(url);
    audio.volume = name === 'wrong' ? 0.22 : 0.28;
    const p = audio.play();
    if (p && typeof p.catch === 'function') p.catch(() => { AP_SOUND_FAILED[name] = true; apPlayTone(name); });
  } catch (_) { AP_SOUND_FAILED[name] = true; apPlayTone(name); }
}

function apStorageUserKey(usuario) {
  const ced = apNormCedula(usuario?.cedula || usuario?.CEDULA || usuario?.identificacion || usuario?.IDENTIFICACION || usuario?.documento || usuario?.DOCUMENTO || usuario?.id || usuario?.ID);
  const cod = String(usuario?.codigo || usuario?.CODIGO || usuario?.CODIGO_ESTUDIANTE || '').trim().toUpperCase();
  const name = String(usuario?.nombre || usuario?.NOMBRE || 'estudiante').trim().toLowerCase().replace(/\s+/g, '_');
  return ced || cod || name || 'guest';
}

function apReadState(userKey) {
  try {
    const raw = localStorage.getItem('an_academia_play_state_' + userKey);
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed && typeof parsed === 'object') {
      return {
        games: parsed.games && typeof parsed.games === 'object' ? parsed.games : {},
        celebrationEnabled: parsed.celebrationEnabled !== false,
      };
    }
  } catch (_) {}
  return { games: {}, celebrationEnabled: true };
}

function apWriteState(userKey, nextState) {
  try { localStorage.setItem('an_academia_play_state_' + userKey, JSON.stringify(nextState)); } catch (_) {}
}

function apMergeStates(localState, remoteState) {
  const local = localState && typeof localState === 'object' ? localState : { games:{}, celebrationEnabled:true };
  const remote = remoteState && typeof remoteState === 'object' ? remoteState : null;
  if (!remote) return local;
  const next = {
    ...local,
    games: { ...(local.games || {}) },
  };
  Object.entries(remote.games || {}).forEach(([gameId, item]) => {
    const cur = next.games[gameId] || {};
    next.games[gameId] = {
      ...cur,
      ...item,
      percent: Math.max(apSafePct(cur.percent || 0), apSafePct(item.percent || 0)),
      attempts: Math.max(Number(cur.attempts || 0), Number(item.attempts || 0)),
      synced: true,
    };
  });
  return next;
}

function apToken() {
  try { if (typeof window.getSessionToken === 'function') return window.getSessionToken() || ''; } catch (_) {}
  try { return localStorage.getItem('session_token') || localStorage.getItem('an_session_token') || localStorage.getItem('token') || ''; } catch (_) { return ''; }
}

function apBackendUrl() {
  const u = window.APPS_SCRIPT_URL || 'https://script.google.com/macros/s/AKfycbx8O8dxCNhHQQLdRFd4vqOY_yIzE0KUG7ljk7vkieHf9hKWeund_WC0ZpuKU-Toj8sYHQ/exec';
  if (!window.APPS_SCRIPT_URL) window.APPS_SCRIPT_URL = u;
  return u;
}

async function apPost(fn, payload = {}, timeoutMs = 18000) {
  const url = apBackendUrl();
  if (!url) return { ok:false, red:true, error:'backend_no_configurado' };
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? window.setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const res = await fetch(url, {
      method:'POST',
      headers:{'Content-Type':'text/plain;charset=utf-8'},
      body:JSON.stringify({ fn, token:apToken(), ...payload }),
      signal:controller?.signal,
    });
    const raw = await res.text();
    return raw ? JSON.parse(raw) : { ok:false, red:true, error:'respuesta_vacia' };
  } catch (err) {
    return { ok:false, red:true, error:err?.name === 'AbortError' ? 'timeout' : (err?.message || String(err)) }; // red: no llegó respuesta del Campus
  } finally { if (timer) window.clearTimeout(timer); }
}

function apStateFromRemote(items) {
  const games = {};
  (items || []).forEach(item => {
    const id = String(item.game_id || item.GAME_ID || '').trim();
    if (!id) return;
    games[id] = {
      title: item.game_title || item.GAME_TITLE || '',
      percent: apSafePct(item.percent || item.PERCENT || 0),
      attempts: Number(item.attempts || item.ATTEMPTS || 0) || 0,
      lastPlayedAt: item.last_played_at || item.LAST_PLAYED_AT || '',
      synced: true,
    };
  });
  return { games };
}

function apSafePct(v) { return Math.max(0, Math.min(100, Math.round(Number(v) || 0))); }

// ── Ruta del curso ─────────────────────────────────────────────────────────
const AP_NIVELES = { B1: 'Básico I', B2: 'Básico II', I1: 'Intermedio I', I2: 'Intermedio II' };
const AP_LECCION_PRUEBA = [9, 17, 25, 31]; // prueba oral que cierra las unidades 1–4, 5–8, 9–12 y 13–16
const AP_DIAS = [2, 7, 21];
const AP_PAQUETES = {}; // unidades ya bajadas en esta visita

const AP_AVISOS = {
  sesion_requerida: 'Tu sesión venció. Volvé a ingresar al Campus.', sesion_invalida: 'Tu sesión venció. Volvé a ingresar al Campus.', no_autorizado: 'Tu usuario no tiene acceso a esta parte.',
  nivel_no_autorizado: 'Esa unidad es de un nivel que todavía no tenés abierto.', unidad_sin_ejercicios: 'Esta unidad todavía no tiene ejercicios.', unidad_invalida: 'No encontramos esa unidad.',
};
function apMensajeError(res) {
  if (AP_AVISOS[res?.error]) return AP_AVISOS[res.error];
  if (!res?.error || res.red) return 'No pudimos conectar. Revisá tu internet y probá de nuevo.';
  // Lo que llega de un error interno no es para leerlo: se dice qué hacer.
  return res.mensaje && !/_error$/.test(res.error) ? res.mensaje : 'El Campus no pudo completar esto. Probá de nuevo en un momento.';
}
const apCuantos = (n, uno, varios) => (Number(n) || 0) + ' ' + (Number(n) === 1 ? uno : varios);
async function apPaquete(unidad) {
  if (AP_PAQUETES[unidad]) return { ok: true, paquete: AP_PAQUETES[unidad] };
  const res = await apPost('academiaPlayUnidad', { unit_id: unidad }, 40000);
  if (res?.ok) AP_PAQUETES[unidad] = res.paquete;
  return res || { ok: false };
}

function APGuardadoLocal(usuario) {
  const llave = apStorageUserKey(usuario);
  const [estado, setEstado] = apUseState(() => apReadState(llave));
  apUseEffect(() => { apWriteState(llave, estado); }, [llave, estado]);
  const anotar = (id, cambio) => setEstado(prev => {
    const antes = prev.games?.[id] || {};
    return { ...prev, games: { ...prev.games, [id]: { ...antes, ...cambio, percent: Math.max(apSafePct(antes.percent), apSafePct(cambio.percent)) } } };
  });
  return [estado, setEstado, anotar];
}
// Lo que se falla vuelve a los 2, 7 y 21 días; acertado las tres veces, sale. Vive en este equipo, aparte del avance.
function APRepaso(llave) {
  const [lista, setLista] = apUseState(() => { try { const v = JSON.parse(localStorage.getItem(llave)); return Array.isArray(v) ? v : []; } catch (_) { return []; } });
  apUseEffect(() => { try { localStorage.setItem(llave, JSON.stringify(lista)); } catch (_) {} }, [llave, lista]);
  const dentroDe = dias => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + dias); return d.getTime(); };
  const sumar = (unidad, preguntas) => setLista(prev => {
    const nuevas = preguntas.map(q => { const u = q.unidad || unidad; return { id: [u, APMotor.clave(q.correcta), APMotor.clave(q.enunciado)].join('|'), unidad: u, nivel: u.slice(0, 2), paso: 0, toca: dentroDe(AP_DIAS[0]), q }; });
    return nuevas.concat(prev.filter(x => !nuevas.some(n => n.id === x.id))).slice(0, 80);
  });
  const resolver = r => {
    const bien = r.acertadas.map(q => q.llave), mal = r.falladas.map(q => q.llave);
    setLista(prev => prev.map(x => (mal.includes(x.id) ? { ...x, paso: 0, toca: dentroDe(AP_DIAS[0]) } : !bien.includes(x.id) ? x : x.paso + 1 < AP_DIAS.length ? { ...x, paso: x.paso + 1, toca: dentroDe(AP_DIAS[x.paso + 1]) } : null)).filter(Boolean));
  };
  const deNivel = n => lista.filter(x => x.nivel === n), hoy = n => deNivel(n).filter(x => x.toca <= Date.now()).slice(0, 10);
  const faltan = n => Math.max(1, Math.round((Math.min(...deNivel(n).map(x => x.toca)) - dentroDe(0)) / 86400000));
  return { sumar, resolver, hoy, deNivel, faltan };
}
function APAnillo({ hechos, total }) {
  const v = total ? hechos / total : 0;
  return <svg className="apx-anillo" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" /><circle cx="18" cy="18" r="15" pathLength="100" strokeDasharray={v * 100 + ' 100'} className="lleno" /></svg>;
}
function APTarjeta({ h, v, titulo, etiqueta, onClick, children }) {
  return (
    <button type="button" className={'apx-ejercicio' + (v >= 100 ? ' completo' : '')} data-h={h} onClick={onClick}>
      <span className="apx-insignia"><APXIcono n={h} /></span>
      <span className="apx-ejercicio-t"><small>{etiqueta}</small><b lang="en"><APXTal t={titulo} /></b><span className="apx-tarea">{children}</span></span>
      <span className="apx-estado">{v >= 100 ? <><APXIcono n="bien" /><span>Completo</span></> : v > 0 ? <><i style={{ '--v': v + '%' }} aria-hidden="true" />{v}%</> : <span>Nuevo</span>}</span>
    </button>
  );
}
function APCargando({ children }) { return <div className="apx-cargando" role="status"><i aria-hidden="true" /><span>{children}</span></div>; }
function APFallo({ mensaje, onReintentar }) {
  return <div className="apx-panel apx-fallo" role="alert"><p>{mensaje}</p><button type="button" className="apx-btn apx-btn-fuerte" onClick={onReintentar}>Reintentar</button></div>;
}

// Un solo ejercicio del banco: baja la unidad si hace falta y lo arma en el momento, distinto en cada intento.
function APAbrir({ unidad, plantilla, ...resto }) {
  const nivel = unidad.slice(0, 2), [res, setRes] = apUseState(() => (AP_PAQUETES[unidad] ? { ok: true } : null));
  const traer = () => { setRes(null); apPaquete(unidad).then(setRes); };
  apUseEffect(() => { if (!res) traer(); }, []);
  if (!res) return <APCargando>Preparando el ejercicio…</APCargando>;
  const hacer = () => APMotor.armar(AP_PAQUETES[unidad], { id: APMotor.juegoId(unidad, plantilla), plantilla, nivel });
  if (!res.ok) return <><APFallo mensaje={apMensajeError(res)} onReintentar={traer} /><button type="button" className="apx-enlace" onClick={resto.onVolver}>Volver a la unidad</button></>;
  if (!hacer().total) return <><div className="apx-panel"><p>Este ejercicio todavía no tiene contenido.</p></div><button type="button" className="apx-enlace" onClick={resto.onVolver}>Volver a la unidad</button></>;
  return <APXJuego hacer={hacer} unidad={unidad} habilidad={plantilla.split('-')[0]} {...resto} />;
}
// Práctica de prueba: junta las unidades que entran y arma doce preguntas distintas cada vez.
function APPrueba({ unidades, ...resto }) {
  const [res, setRes] = apUseState(null), traer = () => { setRes(null); Promise.all(unidades.map(apPaquete)).then(l => setRes(l.find(x => !x?.ok) || { ok: true })); };
  apUseEffect(traer, []);
  if (!res) return <APCargando>Preparando la práctica…</APCargando>;
  if (!res.ok) return <><APFallo mensaje={apMensajeError(res)} onReintentar={traer} /><button type="button" className="apx-enlace" onClick={resto.onVolver}>Volver a la ruta</button></>;
  return <APXJuego hacer={() => APMotor.armarPrueba(unidades.map(u => AP_PAQUETES[u]))} unidad={unidades.join(',')} habilidad="prueba" volver="Volver a la ruta" {...resto} />;
}

function APRuta({ usuario, prueba }) {
  const M = window.APMotor, llave = 'an_academia_play_ruta_' + (prueba ? 'prueba_' : '') + apStorageUserKey(usuario);
  const [ruta, setRuta] = apUseState(() => { try { return JSON.parse(localStorage.getItem(llave) || 'null'); } catch (_) { return null; } });
  const [fallo, setFallo] = apUseState(null), [estado, setEstado, anotar] = APGuardadoLocal(prueba ? { id: 'prueba_' + apStorageUserKey(usuario) } : usuario);
  const [unidad, setUnidad] = apUseState(''), [juego, setJuego] = apUseState(null), [vez, setVez] = apUseState(0), [aviso, setAviso] = apUseState('');
  const sonido = estado.celebrationEnabled !== false, repaso = APRepaso('an_academia_play_repaso_' + (prueba ? 'prueba_' : '') + apStorageUserKey(usuario));

  const cargar = () => {
    setFallo(null);
    apPost('academiaPlayRuta', {}, 40000).then(res => {
      if (!res?.ok) { setFallo(res || {}); return; }
      setRuta(res);
      try { localStorage.setItem(llave, JSON.stringify(res)); } catch (_) {}
      if (prueba) return;
      setEstado(prev => apMergeStates(prev, { games: Object.fromEntries(res.hechos.map(id => [id, { percent: 100 }])) }));
      reenviar();
    });
  };
  apUseEffect(cargar, []);

  const niveles = ruta?.niveles || [], actual = ruta?.actual && ruta.actual.desde ? ruta.actual : null;
  const pct = id => apSafePct(estado.games?.[id]?.percent), hecho = id => pct(id) >= 100;
  const hechosDe = u => M.PLANTILLAS.filter(p => hecho(M.juegoId(u, p))).length;
  const falta = u => M.PLANTILLAS.find(p => !hecho(M.juegoId(u, p)));
  // La unidad de la próxima clase; si es una prueba, la primera del repaso que no esté completa. En otro nivel, la primera sin terminar.
  const claseEn = nivel => (actual && actual.nivel === nivel ? actual : null);
  const sugerida = nivel => {
    const todas = Array.from({ length: 16 }, (_, i) => M.unidadId(nivel, i + 1)), a = claseEn(nivel), tramo = a ? todas.slice(a.desde - 1, a.hasta) : todas;
    return tramo.find(falta) || tramo[0];
  };
  const elegida = unidad || (ruta ? sugerida(actual ? actual.nivel : niveles[prueba ? 0 : niveles.length - 1] || 'B1') : '');
  apUseEffect(() => { if (elegida && niveles.includes(elegida.slice(0, 2))) apPaquete(elegida); }, [elegida, niveles.length]); // se adelanta: abrir un ejercicio es inmediato

  // En celular las unidades van en una tira: se corre hasta la elegida.
  const tira = apUseRef(null);
  apUseEffect(() => { const b = tira.current?.querySelector('[aria-current]'), o = tira.current; if (b) o.scrollLeft = b.offsetLeft - o.offsetLeft - (o.clientWidth - b.offsetWidth) / 2; }, [elegida, !juego]);

  function guardar(id, g) {
    const [, u, plantilla] = id.match(/^(.{6})-(.+)$/);
    return apPost('academiaPlayMarkCompletion', {
      game_id: id, game_title: AP_NIVELES[u.slice(0, 2)] + ' ' + u.slice(3) + ' · ' + M.TITULOS[plantilla], level_id: u.slice(0, 2), unit_id: u,
      area_id: plantilla.split('-')[0], template_id: plantilla.replace('-', '_'), percent: 100, score: g.score, total: g.total, errors: g.errors, completed_100: true, tipo_usuario: 'ESTUDIANTE',
    }, 40000).then(res => { anotar(id, { pendiente: !res?.ok }); return res || { ok: false, red: true }; });
  }
  // Lo que se completó sin conexión se envía al entrar, al volver internet, al salir de un ejercicio y tras cada guardado que sí entró.
  const ahora = apUseRef(estado), enviando = apUseRef(false), rechazados = apUseRef({});
  ahora.current = estado;
  async function reenviar() {
    if (prueba || enviando.current) return;
    enviando.current = true;
    // Sin conexión se deja para después; si el Campus rechaza uno, se sigue con los demás y ese no se repite en esta visita.
    for (const [id, g] of Object.entries(ahora.current.games || {}).filter(([id, g]) => g.pendiente && !rechazados.current[id]).slice(0, 12)) {
      const res = await guardar(id, g);
      if (!res.ok && res.red) break;
      if (!res.ok) rechazados.current[id] = true;
    }
    enviando.current = false;
  }
  apUseEffect(() => { window.addEventListener('online', reenviar); return () => window.removeEventListener('online', reenviar); }, []);
  function completar(id, r) {
    if (r.falladas.length) repaso.sumar(id.slice(0, 6), r.falladas);
    anotar(id, { percent: 100, score: r.score, total: r.total, errors: r.errors, pendiente: !prueba, lastPlayedAt: Date.now() });
    if (prueba) { setAviso('Vista de prueba: no se guarda avance.'); return; }
    setAviso('Guardando tu avance…');
    guardar(id, r).then(res => { setAviso(res.ok ? 'Avance guardado.' : 'Quedó guardado en este equipo. ' + (res.red ? 'Lo enviamos cuando vuelva la conexión.' : 'El Campus todavía no lo recibió: ' + apMensajeError(res))); if (res.ok) reenviar(); });
  }
  const abrir = (u, p) => { setAviso(''); setUnidad(u); setJuego({ u, p }); setVez(vez + 1); };
  const abrirOtro = que => { setAviso(''); setJuego(que); setVez(vez + 1); };
  const cerrar = () => { setJuego(null); reenviar(); };

  if (!ruta) return <div className="ap-view ap-view-student">{fallo ? <APFallo mensaje={apMensajeError(fallo)} onReintentar={cargar} /> : <APCargando>Abriendo tu ruta…</APCargando>}</div>;
  if (!niveles.length) return <div className="ap-view ap-view-student"><div className="apx-panel"><h3>Tu English LAB se abre con tu nivel</h3><p>Todavía no tenés un nivel activo. Cuando tu matrícula quede lista vas a ver acá los ejercicios de tu curso.</p></div></div>;

  if (juego?.repaso) {
    const { repaso: lista } = juego;
    return <div className="ap-view ap-view-student"><APXJuego key={vez} hacer={() => M.armarRepaso(lista)} unidad={[...new Set(lista.map(x => x.unidad))].join(',')} habilidad="repaso" rotulo={AP_NIVELES[lista[0].nivel]} volver="Volver a la ruta" sinRepetir
      sonido={sonido} onCompleto={r => repaso.resolver(r)} onParcial={() => {}} onVolver={cerrar} /></div>;
  }
  if (juego?.prueba) {
    const { nivel: n, desde, hasta } = juego.prueba;
    return <div className="ap-view ap-view-student"><APPrueba key={vez} unidades={Array.from({ length: hasta - desde + 1 }, (_, i) => M.unidadId(n, desde + i))} rotulo={<><span>{AP_NIVELES[n]}</span> · <span>Unidades</span> {desde}–{hasta}</>}
      sonido={sonido} onCompleto={r => { anotar(['PRUEBA', n, desde, hasta].join('-'), { percent: Math.round(r.score / r.total * 100), lastPlayedAt: Date.now() }); if (r.falladas.length) repaso.sumar('', r.falladas); }} onParcial={() => {}} onVolver={cerrar} /></div>;
  }
  if (juego) {
    const { u, p } = juego, i = M.PLANTILLAS.indexOf(p), enOrden = M.PLANTILLAS.slice(i + 1).concat(M.PLANTILLAS.slice(0, i)), n = Number(u.slice(-2));
    const sig = enOrden.map(x => [u, x]).find(([a, b]) => !hecho(M.juegoId(a, b))) || (n < 16 ? [M.unidadId(u.slice(0, 2), n + 1), M.PLANTILLAS[0]] : null);
    return (
      <div className="ap-view ap-view-student">
        <APAbrir key={vez} unidad={u} plantilla={p} sonido={sonido} avisoGuardado={aviso}
          rotulo={<><span>{AP_NIVELES[u.slice(0, 2)]}</span> · <span>Unidad</span> {n}</>} siguiente={sig && (sig[0] === u ? '' : 'U' + sig[0].slice(-2) + ' · ') + M.TITULOS[sig[1]]}
          onSiguiente={() => abrir(sig[0], sig[1])} onCompleto={r => completar(M.juegoId(u, p), r)} onParcial={r => anotar(M.juegoId(u, p), r)} onVolver={cerrar} />
      </div>
    );
  }

  const nivel = elegida.slice(0, 2), lista = ruta.unidades[nivel] || [], info = lista.find(x => x.id === elegida) || { n: Number(elegida.slice(-2)), nombre: '', objetivo: '', lecciones: [] };
  const clase = claseEn(nivel), deClase = u => clase && u.n >= clase.desde && u.n <= clase.hasta;
  const deHoy = sugerida(nivel), infoHoy = lista.find(x => x.id === deHoy) || {}, sigue = falta(deHoy) || M.PLANTILLAS[0], completas = lista.filter(x => hechosDe(x.id) === 12).length;
  const semana = Object.values(estado.games || {}).filter(g => Number(g.lastPlayedAt) > Date.now() - 7 * 86400000).length;
  const cuarto = Math.floor((info.n - 1) / 4), examen = clase?.prueba ? { nivel, desde: clase.desde, hasta: clase.hasta } : { nivel, desde: cuarto * 4 + 1, hasta: cuarto * 4 + 4 };
  const mejor = pct(['PRUEBA', nivel, examen.desde, examen.hasta].join('-')), paraHoy = repaso.hoy(nivel);
  return (
    <div className="ap-view ap-view-student apx-ruta">
      {prueba && <p className="apx-cinta">Así lo ven tus estudiantes. Podés probar todo: acá no se guarda avance.</p>}
      {niveles.length > 1 && <div className="apx-niveles" role="tablist" aria-label="Niveles">
        {M.NIVELES.filter(n => niveles.includes(n)).map(n => <button key={n} type="button" role="tab" aria-selected={nivel === n} className={nivel === n ? 'activo' : ''} onClick={() => setUnidad(sugerida(n))}>{AP_NIVELES[n]}</button>)}
      </div>}

      <section className="apx-hoy">
        <div>
          <span className="apx-antetitulo"><span>{clase ? 'Tu próxima clase' : 'Seguí tu ruta'}</span> · <span>{AP_NIVELES[nivel]}</span></span>
          {clase?.prueba
            ? <><h2><span>Lección</span> {clase.leccion} · <APXTal t={clase.prueba} /></h2><p><span>Repasá las unidades</span> {clase.desde}–{clase.hasta}<span>. Seguí con la</span> {infoHoy.n}: <APXTal t={infoHoy.nombre || ''} /></p></>
            : <><h2>{clase && <><span>Lección</span> {clase.leccion} · </>}<span>Unidad</span> {Number(deHoy.slice(-2))}: <APXTal t={infoHoy.nombre || ''} /></h2><p><APXTal t={infoHoy.objetivo || ''} /></p></>}
          <button type="button" className="apx-btn apx-btn-fuerte grande" onClick={() => abrir(deHoy, sigue)}><span>{hechosDe(deHoy) ? <span>Continuar:</span> : <span>Empezar:</span>} <APXTal t={M.TITULOS[sigue]} /></span></button>
        </div>
        <div className="apx-hoy-avance"><div><APAnillo hechos={hechosDe(deHoy)} total={12} /><b>{hechosDe(deHoy)}/12</b></div>{semana > 0 && <small>{semana} <span>esta semana</span></small>}</div>
      </section>

      <div className="apx-atajos">
        <button type="button" className="apx-atajo" data-h="repaso" disabled={!paraHoy.length} onClick={() => abrirOtro({ repaso: paraHoy })}>
          <span className="apx-insignia"><APXIcono n="repaso" /></span>
          <span><b>Tu repaso</b><small>{paraHoy.length ? <>{paraHoy.length} <span>{paraHoy.length === 1 ? 'pregunta para hoy' : 'preguntas para hoy'}</span></>
            : repaso.deNivel(nivel).length ? <><span>Al día. El próximo toca en</span> {repaso.faltan(nivel)} <span>{repaso.faltan(nivel) === 1 ? 'día' : 'días'}</span></> : 'Lo que fallés vuelve acá a los 2, 7 y 21 días'}</small></span>
        </button>
        <button type="button" className="apx-atajo" data-h="prueba" onClick={() => abrirOtro({ prueba: examen })}>
          <span className="apx-insignia"><APXIcono n="prueba" /></span>
          <span><b>Práctica de prueba</b><small><span>Unidades</span> {examen.desde}–{examen.hasta} · {mejor ? <><span>tu mejor resultado:</span> {mejor}%</> : <span>12 preguntas, resultado al final</span>}</small></span>
        </button>
      </div>

      <div className="apx-mapa">
        <nav className="apx-unidades" aria-label="Unidades">
          <p className="apx-unidades-titulo"><b>{AP_NIVELES[nivel]}</b><small>{completas}/16 <span>unidades completas</span></small></p>
          <ol ref={tira}>
            {lista.map(u => { const h = hechosDe(u.id); return (
              <li key={u.id}><button type="button" aria-current={u.id === elegida ? 'true' : undefined} className={(u.id === elegida ? 'activa' : '') + (h === 12 ? ' completa' : '')} onClick={() => setUnidad(u.id)}>
                <span className="apx-unidad-n"><APAnillo hechos={h} total={12} /><b>{u.n}</b></span>
                <span className="apx-unidad-t"><b lang="en"><APXTal t={u.nombre} /></b><small>{deClase(u) ? <em>Tu clase</em> : <>{h}/12</>}</small></span>
              </button></li>); })}
          </ol>
        </nav>
        <section className="apx-unidad" aria-label={'Unidad ' + info.n}>
          <header>
            <span className="apx-antetitulo"><span>Unidad</span> {info.n}{info.lecciones.length > 0 && <> · <span>{info.lecciones.length > 1 ? 'Lecciones' : 'Lección'}</span> {info.lecciones[0]}{info.lecciones.length > 1 && '–' + info.lecciones[info.lecciones.length - 1]}</>}</span>
            <h3 lang="en"><APXTal t={info.nombre} /></h3>
            {elegida !== deHoy && <p><APXTal t={info.objetivo} /></p>}
          </header>
          {M.ETAPAS.map((e, i) => (
            <div key={e.id} className="apx-etapa">
              <h4><i aria-hidden="true">{i + 1}</i><span>{e.titulo}</span><small>{e.juegos.filter(p => hecho(M.juegoId(elegida, p))).length}/{e.juegos.length}</small></h4>
              <div className="apx-ejercicios">
                {e.juegos.map(p => <APTarjeta key={p} h={p.split('-')[0]} v={pct(M.juegoId(elegida, p))} titulo={M.TITULOS[p]} etiqueta={APX_HABILIDAD[p.split('-')[0]]} onClick={() => abrir(elegida, p)}><APXInstruccion nivel={nivel} t={M.tarea(p, nivel)} /></APTarjeta>)}
              </div>
            </div>
          ))}
        </section>
      </div>
      <footer className="apx-pie"><p>Es práctica: no cambia tus notas ni tu asistencia.</p><button type="button" className="apx-enlace" aria-pressed={sonido} onClick={() => setEstado({ ...estado, celebrationEnabled: !sonido })}>{sonido ? 'Sonidos: activados' : 'Sonidos: apagados'}</button></footer>
    </div>
  );
}

// Portal gratuito: cinco juegos cortos fijos, sin banco ni niveles.
function APGratis({ usuario, onNavigate }) {
  const [estado, setEstado, anotar] = APGuardadoLocal(usuario), [juego, setJuego] = apUseState(''), [vez, setVez] = apUseState(0), [aviso, setAviso] = apUseState('');
  const ids = Object.keys(AP_FLOWS), pct = id => apSafePct(estado.games?.[id]?.percent), listos = ids.filter(id => pct(id) >= 100).length, sonido = estado.celebrationEnabled !== false;
  apUseEffect(() => { apPost('academiaPlayGetProgress').then(res => { if (res?.ok) setEstado(prev => apMergeStates(prev, apStateFromRemote(res.items || []))); }); }, []);
  const abrir = id => { setAviso(''); setJuego(id); setVez(vez + 1); };
  const guardar = r => {
    const f = AP_FLOWS[juego];
    anotar(juego, r);
    apPost('academiaPlaySaveProgress', { game_id: juego, game_title: f.title, category: f.categoria, skill: f.title, percent: r.percent, score: r.score, total: r.total, errors: r.errors, completed: r.percent >= 100, tipo_usuario: 'PREMATRICULA' })
      .then(res => setAviso(res?.ok ? 'Avance guardado.' : 'Quedó guardado en este equipo.'));
  };
  if (juego) {
    const sig = ids.slice(ids.indexOf(juego) + 1).concat(ids).find(id => id !== juego && pct(id) < 100);
    return <div className="ap-view ap-view-student"><APXJuego key={vez} hacer={() => window.APMotor.armarFijo(AP_FLOWS[juego], juego)} habilidad={AP_FLOWS[juego].h} rotulo="Juego gratis" volver="Volver a los juegos" sonido={sonido} avisoGuardado={aviso}
      siguiente={sig && AP_FLOWS[sig].title} onSiguiente={() => abrir(sig)} onCompleto={guardar} onParcial={guardar} onVolver={() => setJuego('')} /></div>;
  }
  return (
    <div className="ap-view ap-view-student apx-ruta">
      <section className="apx-hoy">
        <div>
          <span className="apx-antetitulo">English LAB gratis</span>
          <h2><span>Hola,</span> {apFirstName(usuario)}</h2>
          <p>Cinco juegos cortos para empezar a practicar antes de matricularte.</p>
          <button type="button" className="apx-btn apx-btn-fuerte grande" onClick={() => abrir(ids.find(id => pct(id) < 100) || ids[0])}>{listos ? 'Seguir practicando' : 'Practicar ahora'}</button>
        </div>
        <div className="apx-hoy-avance"><div><APAnillo hechos={listos} total={ids.length} /><b>{listos}/{ids.length}</b></div></div>
      </section>
      <div className="apx-ejercicios">
        {ids.map(id => { const f = AP_FLOWS[id]; return <APTarjeta key={id} h={f.h} v={pct(id)} titulo={f.title} etiqueta={f.unit} onClick={() => abrir(id)}>{f.intro}</APTarjeta>; })}
      </div>
      <div className="apx-panel apx-invita"><p>Con tu matrícula se abren los ejercicios de tu nivel, unidad por unidad.</p><button type="button" className="apx-btn apx-btn-suave" onClick={() => onNavigate && onNavigate('dashboard')}>Solicitar contacto desde Mi Campus</button></div>
    </div>
  );
}

// ── Administración ─────────────────────────────────────────────────────────
const AP_TIPOS = { PREMATRICULA: 'Prematrícula', ESTUDIANTE: 'Estudiante' };
const apTipo = t => AP_TIPOS[String(t || '').toUpperCase()] || t || 'Sin tipo';
const apEstado = s => (s === 'cargando' ? 'cargando…' : s === 'sincronizado' ? 'al día' : 'sin datos');
function APBadge({ children, tone }) {
  return <span className={'ap-badge ' + (tone || '')}>{children}</span>;
}

function APSectionTitle({ eyebrow, title, children }) {
  return (
    <div className="ap-section-head">
      <span className="ap-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

function APStat({ label, value, sub, tone }) {
  return (
    <div className={'ap-stat ' + (tone || '')}>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{sub}</small>
    </div>
  );
}

function APProgress({ value, label }) {
  const safe = Math.max(0, Math.min(100, Number(value) || 0));
  return (
    <div className="ap-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={safe} aria-label={label || 'Progreso'}>
      <div style={{ width: safe + '%' }} />
    </div>
  );
}

function APAdminUserProfile({ profile, status, onClose, onRefresh }) {
  if (!profile && !status) return null;
  const summary = profile?.summary || {};
  const rows = profile?.games || [];
  const areas = profile?.areas || [];
  return (
    <div className="ap-panel ap-admin-profile-panel ap-enter">
      <div className="ap-table-title-row">
        <div>
          <APBadge tone="navy">Ficha de progreso</APBadge>
          <h3>{summary.nombre || summary.user_key || 'Usuario'}</h3>
          <p>{apTipo(summary.tipo_usuario)} · {summary.cedula || summary.codigo || summary.user_key || 'sin identificador'}</p>
        </div>
        <button type="button" className="ap-btn ap-btn-light" onClick={onClose}>Cerrar ficha</button>
      </div>
      {status && status !== 'sincronizado' && <p className="ap-demo-note" role="status">{status === 'cargando' ? 'Abriendo la ficha…' : status}</p>}
      {profile ? (
        <>
          <div className="ap-stats-grid ap-stats-grid-profile">
            <APStat label="Intentos" value={String(summary.total_attempts || 0)} sub="de práctica" tone="red" />
            <APStat label="Completos" value={String(summary.completed_games || 0)} sub="ejercicios al 100 %" />
            <APStat label="Promedio" value={String(summary.avg_percent || 0) + '%'} sub="no es nota" />
            <APStat label="Última actividad" value={summary.last_played_label || '—'} sub="English LAB" />
          </div>
          <div className="ap-profile-note">
            <strong>Para tener en cuenta:</strong>
            <span>{summary.admin_note || 'Sin recomendación todavía.'}</span>
          </div>
          <div className="ap-profile-layout">
            <div>
              <h4>Ejercicios</h4>
              <div className="ap-profile-game-list">
                {rows.length ? rows.map(item => (
                  <div key={item.game_id} className="ap-profile-game-row">
                    <span><strong>{item.game_title || item.game_id}</strong><small>{item.category || 'Sin área'} · {apCuantos(item.attempts, 'intento', 'intentos')}</small></span>
                    <div><APProgress value={item.percent || 0} label={'Progreso ' + (item.game_title || item.game_id)} /><em>{item.percent || 0}%</em></div>
                  </div>
                )) : <p className="ap-demo-note">Todavía no tiene práctica registrada.</p>}
              </div>
            </div>
            <div>
              <h4>Áreas</h4>
              <div className="ap-profile-area-list">
                {areas.length ? areas.map(area => (
                  <div key={area.category} className="ap-profile-area-row">
                    <strong>{area.category}</strong>
                    <small>{apCuantos(area.games, 'ejercicio', 'ejercicios')} · {area.completed} al 100 %</small>
                    <APProgress value={area.avg_percent || 0} label={'Área ' + area.category} />
                  </div>
                )) : <p className="ap-demo-note">Sin áreas registradas.</p>}
              </div>
              <div className="ap-hero-actions">
                <button type="button" className="ap-btn ap-btn-primary" onClick={onRefresh}>Actualizar ficha</button>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}

const AP_DEFAULT_BANK_SOURCE_ID = '1mabas6PES9aGeXBTF8a0LGzmAI2cgEhJUmDDYAZq3KU';

function APBankAdminPanel() {
  const [bank, setBank] = apUseState(null);
  const [status, setStatus] = apUseState('cargando');
  const [sourceId, setSourceId] = apUseState(AP_DEFAULT_BANK_SOURCE_ID);
  const [importStatus, setImportStatus] = apUseState('');
  const [importResult, setImportResult] = apUseState(null);
  const pasos = { '': 'sin revisar', validando: 'revisando…', validado: 'revisada', importando: 'importando…', importado: 'importada' };

  function loadBank() {
    setStatus('cargando');
    apPost('academiaPlayBankDashboard', {}, 22000).then(res => {
      if (res && res.ok) { setBank(res); setStatus('sincronizado'); }
      else { setBank(null); setStatus(apMensajeError(res)); }
    });
  }

  function validateSource() {
    setImportStatus('validando');
    setImportResult(null);
    apPost('academiaPlayBankValidateImport', { source_spreadsheet_id: sourceId }, 35000).then(res => {
      setImportResult(res);
      setImportStatus(res?.ok ? 'validado' : (res?.error || 'error_validacion'));
    });
  }

  function importSource() {
    const ok = window.confirm('Se reemplaza el contenido de los niveles que trae esta hoja; los demás quedan igual. No toca notas. ¿Continuar?');
    if (!ok) return;
    setImportStatus('importando');
    apPost('academiaPlayBankImport', { source_spreadsheet_id: sourceId }, 60000).then(res => {
      setImportResult(res);
      setImportStatus(res?.ok && res?.imported ? 'importado' : (res?.error || 'bloqueado'));
      if (res?.ok && res?.imported) loadBank();
    });
  }

  apUseEffect(() => {
    const t = window.setTimeout(loadBank, 700);
    return () => window.clearTimeout(t);
  }, []);

  const levels = bank?.by_level || [];
  const units = bank?.by_unit || [];
  const areas = bank?.by_area || [];
  const templates = bank?.by_template || [];
  const empty = bank && !Number(bank.total_items || 0);
  const resultErrors = importResult?.errors || [];
  const resultWarnings = importResult?.warnings || [];
  const resultOk = importResult?.ok && !resultErrors.length;

  return (
    <div className="ap-panel ap-bank-panel">
      <div className="ap-catalog-head ap-catalog-head-clean">
        <div>
          <APBadge tone={empty ? 'red' : 'navy'}>Banco curricular</APBadge>
          <h3>Contenido de los ejercicios</h3>
          <p>{empty ? 'Todavía no hay contenido. Importá la hoja de un nivel.' : 'Lo que ven los estudiantes, por nivel, unidad y área.'}</p>
          {bank === null && status !== 'cargando' && <p className="ap-demo-note" role="alert">{status}</p>}
        </div>
        <button type="button" className="ap-btn ap-btn-light" onClick={loadBank}>Actualizar banco</button>
      </div>

      <div className="ap-import-card">
        <div className="ap-import-head">
          <div>
            <APBadge tone={resultOk ? 'ok' : 'navy'}>Importar</APBadge>
            <h4>Cambiar el contenido de un nivel</h4>
            <p>Primero se revisa la hoja. Al importar se reemplaza solo el nivel que trae; los demás quedan igual.</p>
          </div>
          <span className="ap-import-status" role="status">{pasos[importStatus] || 'con errores'}</span>
        </div>
        <label className="ap-import-label">
          Enlace de la hoja de Google
          <input value={sourceId} onChange={e => { setSourceId(e.target.value); setImportResult(null); setImportStatus(''); }} placeholder="Pegá el enlace de la hoja" />
        </label>
        <div className="ap-hero-actions ap-import-actions">
          <button type="button" className="ap-btn ap-btn-light" onClick={validateSource} disabled={!sourceId.trim() || /ando$/.test(importStatus)}>Revisar hoja</button>
          <button type="button" className="ap-btn ap-btn-primary" onClick={importSource} disabled={!resultOk || importStatus === 'importando'}>Importar al banco</button>
        </div>
        {importResult ? (
          <div className={"ap-import-result " + (resultOk ? 'is-ok' : 'is-error')}>
            <strong>{importResult.message || (resultOk ? 'La hoja está lista para importar' : importResult.error ? apMensajeError(importResult) : 'Hay que corregir la hoja')}</strong>
            <div className="ap-import-metrics">
              <span>{apCuantos(importResult.total_items, 'pregunta', 'preguntas')}</span>
              <span>{apCuantos(importResult.total_games, 'ejercicio', 'ejercicios')}</span>
              <span>{apCuantos(importResult.total_units, 'unidad', 'unidades')}</span>
              <span>{apCuantos(resultErrors.length, 'error', 'errores')}</span>
              <span>{apCuantos(resultWarnings.length, 'aviso', 'avisos')}</span>
            </div>
            {resultErrors.length ? <div className="ap-import-list"><b>Errores</b>{resultErrors.slice(0, 5).map((x, i) => <small key={i}>{x}</small>)}</div> : null}
            {resultWarnings.length ? <div className="ap-import-list"><b>Avisos</b>{resultWarnings.slice(0, 5).map((x, i) => <small key={i}>{x}</small>)}</div> : null}
          </div>
        ) : null}
      </div>

      <div className="ap-stats-grid ap-stats-grid-compact">
        <APStat label="Preguntas" value={bank ? String(bank.total_items || 0) : '—'} sub={apEstado(bank ? 'sincronizado' : status)} tone="red" />
        <APStat label="Ejercicios" value={bank ? String(bank.total_games || 0) : '—'} sub="distintos" />
        <APStat label="Completos" value={bank ? String(bank.total_completions || 0) : '—'} sub="hechos por estudiantes" />
      </div>
      {/* Mientras carga no se dice que falta contenido. */}
      {bank && <div className="ap-bank-grid">
        <div>
          <h4>Niveles</h4>
          <div className="ap-mini-list">
            {levels.length ? levels.slice(0, 8).map(x => <span key={x.level_id}>{AP_NIVELES[x.level_id] || x.level_id || 'Sin nivel'} · {x.items} preguntas · {x.games} ejercicios</span>) : <span>Sin contenido importado.</span>}
          </div>
        </div>
        <div>
          <h4>Áreas</h4>
          <div className="ap-mini-list">
            {areas.length ? areas.map(x => <span key={x.area_id}>{APX_HABILIDAD[x.area_id] || x.area_id || 'Sin área'} · {x.items} preguntas · {x.games} ejercicios</span>) : <span>Sin áreas todavía.</span>}
          </div>
        </div>
        <div>
          <h4>Tipos de ejercicio</h4>
          <div className="ap-mini-list">
            {templates.length ? templates.slice(0, 12).map(x => <span key={x.template_id}>{APMotor.TITULOS[String(x.template_id).replace('_', '-')] || x.template_id || 'Sin tipo'} · {x.items} preguntas</span>) : <span>Sin ejercicios todavía.</span>}
          </div>
        </div>
      </div>}
      <div className="ap-bank-unit-strip">
        {units.slice(0, 16).map(x => <span key={x.unit_id}>{x.unit_id || 'Sin unidad'} <b>{x.games}</b></span>)}
      </div>
      <p className="ap-demo-note">Importar cambia solo este contenido. No toca notas, matrículas ni el avance de nadie.</p>
    </div>
  );
}

function APAdminView() {
  const [dash, setDash] = apUseState(null);
  const [status, setStatus] = apUseState('cargando');
  const [filter, setFilter] = apUseState('Todos');
  const [selected, setSelected] = apUseState(null);
  const [profile, setProfile] = apUseState(null);
  const [profileStatus, setProfileStatus] = apUseState('');

  function loadDashboard() {
    setStatus('cargando');
    apPost('academiaPlayAdminDashboard', { limit: 40 }, 20000).then(res => {
      if (res && res.ok) { setDash(res); setStatus('sincronizado'); }
      else { setDash(null); setStatus(apMensajeError(res)); }
    });
  }

  function loadProfile(item) {
    if (!item) return;
    setSelected(item);
    setProfileStatus('cargando');
    apPost('academiaPlayAdminUserProfile', {
      user_key:item.user_key || '', cedula:item.cedula || '', codigo:item.codigo || '', nombre:item.nombre || ''
    }, 20000).then(res => {
      if (res && res.ok) { setProfile(res); setProfileStatus('sincronizado'); }
      else { setProfile(null); setProfileStatus(apMensajeError(res)); }
    });
  }

  apUseEffect(() => {
    const t = window.setTimeout(loadDashboard, 450);
    return () => window.clearTimeout(t);
  }, []);

  const games = dash?.by_game || [];
  const recent = dash?.recent || [];
  const needs = dash?.needs_attention || [];
  const filteredRecent = recent.filter(item => filter === 'Todos' || String(item.category || '').toLowerCase() === filter.toLowerCase() || String(item.tipo_usuario || '').toLowerCase() === filter.toLowerCase());
  const filters = ['Todos', 'PREMATRICULA', 'ESTUDIANTE', 'Vocabulario', 'Speaking', 'Mixto', 'Gramática', 'Escucha', 'Lectura'];

  return (
    <div className="ap-view ap-view-admin">
      <APSectionTitle eyebrow="Administración" title="Panel English LAB">
        Juegos gratis y ejercicios del curso. Es práctica: no cuenta para la nota.
      </APSectionTitle>
      {!dash && status !== 'cargando' && <APFallo mensaje={status} onReintentar={loadDashboard} />}
      <div className="ap-stats-grid">
        <APStat label="Usuarios" value={dash ? String(dash.total_users || 0) : '—'} sub={dash ? 'con práctica registrada' : apEstado(status)} tone="red" />
        <APStat label="Intentos" value={dash ? String(dash.total_attempts || 0) : '—'} sub="entre todos" />
        <APStat label="Completos" value={dash ? String(dash.completed_records || 0) : '—'} sub="al 100 %" />
        <APStat label="Promedio" value={dash ? String(dash.avg_percent || 0) + '%' : '—'} sub="en los juegos gratis" />
      </div>

      <APBankAdminPanel />

      <div className="ap-admin-grid ap-admin-grid-live">
        <div className="ap-panel ap-admin-note-panel">
          <APBadge tone="navy">Seguimiento</APBadge>
          <h3>Quién está practicando</h3>
          <p>Tocá a una persona en «Actividad reciente» para ver su ficha.</p>
          <div className="ap-hero-actions">
            <button type="button" className="ap-btn ap-btn-primary" onClick={loadDashboard}>Actualizar panel</button>
            <button type="button" className="ap-btn ap-btn-ghost" onClick={() => setFilter('PREMATRICULA')}>Ver prematrícula</button>
          </div>
        </div>
        <div className="ap-panel ap-admin-note-panel">
          <APBadge tone={needs.length ? 'red' : 'ok'}>{needs.length ? 'Revisar' : 'OK'}</APBadge>
          <h3>{needs.length} sin llegar al 100 %</h3>
          <p>{needs.length ? 'Lo intentaron dos veces o más. Tocá un caso para ver su ficha.' : 'Nadie se quedó a medias.'}</p>
          <div className="ap-mini-list ap-mini-list-clickable">
            {needs.slice(0, 4).map(item => <button type="button" key={(item.user_key || item.nombre) + item.game_id} onClick={() => loadProfile(item)}>{item.nombre || item.user_key} · {item.game_title} · {item.percent}%</button>)}
          </div>
        </div>
      </div>

      <APAdminUserProfile profile={profile} status={profileStatus} onClose={() => { setProfile(null); setSelected(null); setProfileStatus(''); }} onRefresh={() => loadProfile(selected)} />

      <div className="ap-panel ap-admin-progress-panel">
        <div className="ap-catalog-head ap-catalog-head-clean">
          <div><h3>Juegos gratis</h3><p>{apCuantos(games.length, 'juego', 'juegos')} con práctica.</p></div>
        </div>
        <div className="ap-admin-game-grid">
          {games.length ? games.map(g => (
            <div key={g.game_id} className="ap-admin-game-card">
              <strong>{g.game_title || g.game_id}</strong>
              <small>{g.category || 'Sin categoría'} · {apCuantos(g.users, 'persona', 'personas')}</small>
              <APProgress value={g.avg_percent || 0} label={'Promedio ' + (g.game_title || g.game_id)} />
              <span>{apCuantos(g.completed, 'completo', 'completos')} · {apCuantos(g.attempts, 'intento', 'intentos')}</span>
            </div>
          )) : <p className="ap-demo-note">Todavía no hay práctica registrada.</p>}
        </div>
      </div>

      <div className="ap-panel ap-table-panel ap-admin-live-table">
        <div className="ap-table-title-row">
          <h3>Actividad reciente</h3>
          <div className="ap-filter-tabs" role="group" aria-label="Filtrar actividad English LAB">
            {filters.map(f => <button key={f} type="button" aria-pressed={filter === f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>{f === 'Speaking' ? 'Conversación' : apTipo(f)}</button>)}
          </div>
        </div>
        <div className="ap-table ap-table-rich ap-table-clickable">
          {filteredRecent.length ? filteredRecent.slice(0, 30).map((item, idx) => (
            <button type="button" key={(item.user_key || item.nombre || idx) + '-' + item.game_id + '-' + idx} onClick={() => loadProfile(item)}>
              <span><strong>{item.nombre || item.user_key || 'Usuario'}</strong><small>{apTipo(item.tipo_usuario)} · {item.game_title || item.game_id}</small></span>
              <strong>{item.percent || 0}%</strong>
              <em>{apCuantos(item.attempts, 'intento', 'intentos')}</em>
            </button>
          )) : <div><span>No hay registros para este filtro.</span><strong>—</strong></div>}
        </div>
      </div>
    </div>
  );
}

function AcademiaPlayView({ usuario, role, rolReal, onNavigate }) {
  const rol = apRole(role, rolReal), admin = rol === 'admin' || rol === 'superadmin';
  const [modo, setModo] = apUseState(admin ? 'admin' : 'ruta');
  if (!apPuedeEntrar(role, rolReal)) {
    return (
      <div className="aplay-shell ap-denied">
        <div className="apx-panel"><h2>English LAB no está disponible para tu usuario</h2><p>Pedí el acceso en administración.</p>
          <button type="button" className="apx-btn apx-btn-fuerte" onClick={() => onNavigate && onNavigate('dashboard')}>Volver al Campus</button></div>
      </div>
    );
  }
  return (
    <div className="aplay-shell" data-screen-label="English LAB · juegos">
      <div className="aplay-topbar">
        <div className="aplay-marca"><img src="assets/brand/logo_academia_norteamericana_hd.png" alt="Academia Norteamericana" /><b lang="en">English LAB</b></div>
        {admin && <div className="ap-mode-tabs" role="tablist" aria-label="Vistas de English LAB">
          {[['ruta', 'Estudiante'], ['admin', 'Admin']].map(([id, t]) => <button key={id} type="button" role="tab" aria-selected={modo === id} className={modo === id ? 'active' : ''} onClick={() => setModo(id)}>{t}</button>)}
        </div>}
      </div>
      {modo === 'admin' ? <APAdminView /> : apEsUsuarioGratis(usuario, role, rolReal) ? <APGratis usuario={usuario || {}} onNavigate={onNavigate} /> : <APRuta usuario={usuario || {}} prueba={rol !== 'student'} />}
    </div>
  );
}

window.AcademiaPlayView = AcademiaPlayView;
