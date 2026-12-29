// R76 · English LAB y salas: abre en iPhones viejos, los avisos dicen lo que pasa y las salas no lanzan dos veces la misma pregunta.
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert'), Babel = require('../vendor/babel.js');
const raiz = path.join(__dirname, '..'), lee = f => fs.readFileSync(path.join(raiz, f), 'utf8').replace(/\r\n/g, '\n'), M = require('../src/academia_play_motor.js');

// 1. Ningún archivo de la web usa expresiones que Safari no entiende antes de iOS 16.4: el archivo entero dejaría de abrir
const mira = d => fs.readdirSync(path.join(raiz, d), { withFileTypes: true }).flatMap(x => x.isDirectory() ? mira(d + '/' + x.name) : /\.(js|jsx|html)$/.test(x.name) ? [d + '/' + x.name] : []);
for (const f of [...mira('src'), ...mira('dist'), ...mira('modulos'), ...fs.readdirSync(raiz).filter(x => /\.html$/.test(x))]) assert(!/\(\?<[=!]/.test(lee(f)), f + ' no abriría en un iPhone con iOS anterior a 16.4');
// Los cortes de frase son los mismos de siempre: de ellos sale el nombre de cada audio grabado
const F = (t, ...e) => assert.deepEqual(M.frases(t), e, t);
F('', ''); F('Hello.', 'Hello.'); F('Hi, Dr. Mora. It is 7 a.m. now! Ready?', 'Hi, Dr. Mora.', 'It is 7 a.m. now!', 'Ready?'); F('Mr. Lee and Mrs. Diaz left at 5 p.m. They ran.', 'Mr. Lee and Mrs. Diaz left at 5 p.m. They ran.');
F('She said "Stop." Then she left.', 'She said "Stop."', 'Then she left.'); F('Wait... no. 3 kites! "Yes?" he said.', 'Wait... no.', '3 kites!', '"Yes?" he said.'); F('Go now. and rest. "Fine." \'OK.\'', 'Go now. and rest.', '"Fine."', "'OK.'");

// 2. Avisos del laboratorio
const src = lee('src/academia_play.jsx'), trozo = (a, b) => { const i = src.indexOf(a); assert(i >= 0, a); return src.slice(i, src.indexOf(b, i)); };
const c = vm.createContext({}); vm.runInContext(trozo('const AP_AVISOS', 'async function apPaquete').replace(/^const /gm, 'var '), c); const aviso = c.apMensajeError;
assert(/internet/.test(aviso({ ok: false, red: true, error: 'Failed to fetch' })) && /internet/.test(aviso({})) && /internet/.test(aviso(null)));
for (const e of ['sesion_requerida', 'sesion_invalida']) assert(/sesión venció/.test(aviso({ ok: false, error: e }))); assert(/todavía no tiene ejercicios/.test(aviso({ ok: false, error: 'unidad_sin_ejercicios' })));
for (const r of [{ error: 'doPost_cs13_error', mensaje: 'Exception: Service Spreadsheets failed' }, { error: 'algo_raro' }]) { const t = aviso({ ok: false, ...r }); assert(!/internet|Exception|_/.test(t) && /Probá de nuevo/.test(t), t); }
assert.equal(aviso({ ok: false, error: 'busy', mensaje: 'Esperá un momento.' }), 'Esperá un momento.'); assert.equal(c.apCuantos(1, 'intento', 'intentos') + c.apCuantos('', 'intento', 'intentos'), '1 intento0 intentos');
const admin = src.slice(src.indexOf('// ── Administración')).replace(/apPost\('[^']+'/g, ''); assert(!/ACADEMIA_PLAY_|CS1\d|SIN_TIPO|GAME_ID|[Tt]emplates?<|intento\(s\)|juego\(s\)/.test(admin), 'palabras de programador en el panel');

// 3. Un guardado que el Campus rechaza no detiene a los demás; sin conexión sí se espera
(async () => {
  const correr = async contesta => { const enviados = [], x = vm.createContext({ prueba: false, enviando: { current: false }, rechazados: { current: {} }, ahora: { current: { games: Object.fromEntries(['a', 'b', 'c'].map(k => [k, { pendiente: true }])) } }, guardar: async id => { enviados.push(id); return contesta(id); } }); vm.runInContext(trozo('  async function reenviar() {', '  apUseEffect(() => { window.addEventListener(\'online\''), x); await x.reenviar(); await x.reenviar(); return enviados.join(''); };
  assert.equal(await correr(id => (id === 'a' ? { ok: false, error: 'nivel_no_autorizado' } : { ok: true })), 'abcbc', 'sigue con los demás y no repite el rechazado'); assert.equal(await correr(() => ({ ok: false, red: true })), 'aa', 'sin conexión se detiene');

  // 4. Salas: lo que ve cada quien. Los estados van en el orden de tests/qa_r48_pantalla_salas.cjs
  const codigo = Babel.transform(lee('src/english_lab_live.jsx'), { presets: ['react'] }).code;
  const vista = (nombre, estados, props = {}) => {
    let n = 0; const React = { createElement: (tipo, p, ...h) => ({ tipo, p: p || {}, h }), useState: i => { const k = n++; return [k in estados ? estados[k] : typeof i === 'function' ? i() : i, () => {}]; }, useEffect() {}, useRef: i => ({ current: i }), useCallback: f => f, Fragment: 'F' };
    const w = { location: new URL('https://ejemplo.test/campus.html') }, k = vm.createContext({ window: w, React, URL, URLSearchParams, localStorage: { getItem: () => null }, sessionStorage: { getItem: () => null }, document: { addEventListener() {} } }); vm.runInContext(codigo, k);
    const nodos = [], texto = []; const baja = x => { if (x == null || x === false || x === true) return; if (Array.isArray(x)) return x.forEach(baja); if (typeof x !== 'object') { texto.push(String(x)); return; } if (typeof x.tipo === 'function') return baja(x.tipo({ ...x.p, children: x.h })); if (x.tipo === 'style') return; nodos.push(x); baja(x.h.length ? x.h : x.p.children); };
    baja({ tipo: w[nombre], p: props, h: [] }); return { t: texto.join(' ').replace(/\s+/g, ' '), nodos, botones: nodos.filter(x => x.tipo === 'button').map(b => { const t = []; const j = x => Array.isArray(x) ? x.forEach(j) : x && typeof x === 'object' ? j(x.h) : typeof x === 'string' || typeof x === 'number' ? t.push(x) : 0; j(b.h); return t.join('').trim(); }) };
  };
  const q = i => ({ index: i, prompt: 'Pregunta número ' + i, options: ['a', 'b', 'c', 'd'].map(x => ({ value: 'op ' + x, label: 'op ' + x })), correct: 'op b', explanation: 'Porque sí.' }), qs = [q(1), q(2), q(3)];
  const sala = { room_id: 'R1', room_code: 'LAB-1212', status: 'LIVE', round_status: 'CLOSED', mode: 'INDIVIDUAL', unit: 'U3', nivel: 'B1', cod_grupo: '1127', game_label: 'Word Match', current_index: 3, question_count: 3, created_at: '2026-12-26 13:05:00' };
  const datos = { grupos: [{ code: 'B1-KJ18-C1-1127' }], rooms: [sala, { ...sala, room_id: 'R2', status: 'CLOSED' }], question_bank: { total: 640 } }, control = (r, cur, extra) => vista('EnglishLabLiveTeacherView', { 0: false, 3: datos, 10: sala, 11: false, 14: { room: { ...sala, ...r }, questions: qs, current_question: cur, events: [], leaderboard: [], team_leaderboard: [], stats: { players: 2, answers_current: 1 } }, ...extra });
  let v = control({}, qs[2]); assert(v.t.includes('Ya salieron todas') && v.botones.includes('Cerrar sala y ver resultados') && !v.botones.some(b => /Lanzar/.test(b)), 'después de la última no se vuelve a lanzar');
  v = control({ current_index: 1 }, qs[0]); assert(v.botones.includes('Lanzar pregunta 2')); v = control({ current_index: 2, round_status: 'OPEN' }, qs[1]); assert(v.botones.includes('Cerrar pregunta') && !v.botones.some(b => /Lanzar/.test(b)));
  v = control({ status: 'CREATED', round_status: 'READY', current_index: 0 }, null); assert(v.t.includes('Tus estudiantes todavía no la ven') && v.t.includes('Pregunta número 1')); v = control({ status: 'CREATED', round_status: 'READY', current_index: 0 }, null, { 15: true }); assert(!v.t.includes('Pregunta número 1') && v.t.includes('sale en un momento'), 'el proyector no adelanta la pregunta');
  v = control({}, qs[2], { 16: true }); assert(v.t.includes('Se cortó la conexión')); v = vista('EnglishLabLiveTeacherView', { 0: false, 3: datos }); assert.equal(v.botones.filter(b => b === 'Actualizar').length, 1); assert(v.botones.includes('Abrir sala') && v.botones.includes('Ver resultados'));
  const est = (r, extra, sel) => vista('EnglishLabLiveStudentView', { 0: 'LAB-1212', 1: '1', 2: true, 3: { room: { ...sala, current_index: 1, ...r }, question: q(1), leaderboard: [{ nombre: 'Ana', rank: 1, points: 100, correct: 1, answered: 1 }], team_leaderboard: [], my_rank: null, stats: { players: 1 }, ...extra } }, { usuario: { nombre: 'Ana Prueba', codigo: '1' } });
  assert(est({}, { reveal: true, answer: { answer_value: 'op b', is_correct: true, points: 100 } }).t.includes('Correcta · +100 puntos')); assert(est({}, { reveal: true, answer: { answer_value: 'op a', is_correct: false, points: 0 } }).t.includes('Incorrecta')); assert(est({}, { reveal: true }).t.includes('Sin responder'));
  v = est({ round_status: 'OPEN' }, { question: { ...q(1), correct: undefined }, answer: { answer_value: 'op a' } }); assert(v.t.includes('Respuesta enviada') && !/Correcta|Incorrecta/.test(v.t)); assert.deepEqual(v.nodos.filter(x => x.p['aria-pressed'] !== undefined).map(x => x.p['aria-pressed']), [true, false, false, false]);
  assert(!/setInterval/.test(codigo) && !/ENGLISH_LAB_LIVE_CS20/.test(codigo));
  // 5. Nada queda preguntando por piezas que el laboratorio ya no tiene
  assert(!/ap-progress-map|ap-bank-student-panel|ap-area-grid/.test(lee('src/prematricula_english_lab_ui_cs21a71.js')));
  console.log('OK R76 English LAB y salas');
})().catch(e => { console.error(e); process.exit(1); });
