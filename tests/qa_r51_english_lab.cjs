// R51 · English LAB: los 12 ejercicios se arman bien en los cuatro niveles. Usa una unidad inventada:
// el banco real vive en la hoja y no se publica en este repositorio.
const fs = require('fs'), path = require('path'), assert = require('assert');
const raiz = path.join(__dirname, '..'), M = require(path.join(raiz, 'src', 'academia_play_motor.js'));
const lee = f => fs.readFileSync(path.join(raiz, f), 'utf8').replace(/\r\n/g, '\n');

const mcq = (t, x) => ({ template_id: t, correct_option: 'A', ...x });
const palabras = [['kite', 'cometa'], ['ladder', 'escalera'], ['bucket', 'balde'], ['blanket', 'cobija'], ['whistle', 'silbato'], ['pillow', 'almohada'], ['candle', 'candela'], ['drawer', 'gaveta'], ['shelf', 'estante'], ['broom', 'escoba']];
const gram = [['She repairs old kites.', 'She repair old kites.', 'She repairing old kites.', 'She is repairs old kites.', 'contar una rutina'], ['They are painting the ladder.', 'They is painting the ladder.', 'They painting the ladder.', 'They are paint the ladder.', 'decir qué pasa ahora'],
  ['Does Marta need a bucket?', 'Do Marta need a bucket?', 'Does Marta needs a bucket?', 'Need Marta a bucket?', 'preguntar por algo'], ['We cleaned the shelf yesterday.', 'We clean the shelf yesterday.', 'We cleaning the shelf yesterday.', 'We did cleaned the shelf yesterday.', 'contar algo pasado'],
  ['There are two candles here.', 'There is two candles here.', 'There are two candle here.', 'There two candles are here.', 'decir qué hay']];
const frases = [['Can you hand me the broom?', 'pedir un objeto', 'Can you to hand me the broom?', 'Can you hands me the broom?', 'Could you hand me the broom?'], ['I left my blanket at home.', 'explicar un olvido', 'I leaved my blanket at home.', 'I left my blanket in home.', 'I forgot my blanket at home.'],
  ['The drawer is stuck again.', 'avisar un problema', 'The drawer are stuck again.', 'The drawer is sticks again.', 'The drawer will not open again.'], ['Let us carry the ladder together.', 'ofrecer ayuda', 'Let us to carry the ladder together.', 'Let us carrying the ladder together.', 'We can carry the ladder together.'],
  ['Where do you keep the candles?', 'preguntar por un lugar', 'Where you keep the candles?', 'Where do you keeps the candles?', 'Where are the candles?']];
const texto = 'Marta repairs kites on Sunday. She keeps a blue ladder in the garage. Her brother Leo paints every kite.';
const preg = [['¿Qué día trabaja Marta?', 'Sunday', 'Monday', 'Friday', 'Tuesday'], ['¿De qué color es la escalera?', 'Blue', 'Red', 'Green', 'White'], ['¿Quién pinta?', 'Leo', 'Marta', 'Carlos', 'Nobody'], ['¿Dónde está la escalera?', 'In the garage', 'In the kitchen', 'At school', 'On the bus'], ['¿Qué repara Marta?', 'Kites', 'Shelves', 'Cars', 'Phones']];
const ops = ([a, b, c, d]) => ({ option_a: a, option_b: b, option_c: c, option_d: d });
const unidad = nivel => ({
  nivel, unidad: nivel + '-U01',
  items: [].concat(
    palabras.slice(0, 5).map(([en, es], i) => mcq('VOCAB_01', { stem: en, ...ops([es, palabras[i + 1][1], palabras[i + 2][1], palabras[i + 3][1]]), explanation_es: `'${en}' significa '${es}'.` })),
    palabras.slice(5).map(([en, es]) => ({ template_id: 'VOCAB_02', match_left: en, match_right: es })),
    gram.map(g => mcq('GRAM_01', { prompt_es: g[4], stem: g[4], ...ops(g), explanation_es: 'La opción A es correcta.' })), gram.map(g => ({ template_id: 'GRAM_02', stem: g[4], correct_sentence: g[0] })),
    frases.map(f => ({ template_id: 'SPEAK_01', stem: f[1], correct_sentence: f[0] })), frases.map(f => mcq('SPEAK_02', { stem: 'En el taller', ...ops([f[0], f[4], f[2], f[3]]) })),
    preg.map(p => mcq('LISTEN_01', { prompt_es: p[0], stem: p[0], ...ops(p.slice(1)), mini_text_or_dialogue: 'A: Who paints? B: Leo paints on Sunday.' })), frases.map(f => ({ template_id: 'LISTEN_02', match_left: f[0], match_right: f[1], mini_text_or_dialogue: 'A: ' + f[0] + ' B: Sure.' })),
    ['READ_01', 'READ_02'].flatMap(t => preg.map(p => mcq(t, { stem: p[0], ...ops(p.slice(1)), mini_text_or_dialogue: texto }))),
    palabras.slice(0, 5).map(([en, es], i) => mcq('MIX_01', { stem: en, ...ops([es, palabras[i + 1][1], palabras[i + 2][1], palabras[i + 3][1]]) })), frases.map(f => mcq('MIX_02', { stem: 'En el taller', ...ops([f[0], f[4], f[2], f[3]]) }))),
  frases: frases.map(f => ({ unidad: nivel + '-U01', en: f[0], situacion: 'En el taller', proposito: f[1], validas: [f[4]], malas: [f[2], f[3]] })),
  otras: [{ en: 'What time does the train leave?', proposito: 'preguntar un horario' }, { en: 'My phone battery died.', proposito: 'contar un problema' }, { en: 'I would like some tea.', proposito: 'pedir una bebida' }],
});

let ejercicios = 0, preguntas = 0; const lugar = [0, 0, 0, 0];
for (const nivel of M.NIVELES) for (const plantilla of M.PLANTILLAS) for (let vez = 0; vez < 25; vez++) {
  const id = M.juegoId(M.unidadId(nivel, 1), plantilla), ej = M.armar(unidad(nivel), { id, plantilla, nivel }), donde = id + ' ';
  ejercicios++;
  assert.equal(ej.total, 5, donde + 'debe tener 5 pasos');
  if (ej.clase === 'parear') {
    const { pares } = ej.tablero;
    assert.equal(new Set(pares.map(p => p.id)).size, 5, donde + 'pares repetidos'); assert.equal(new Set(pares.map(p => M.clave(p.izq))).size, 5, donde + 'dos tarjetas iguales a la izquierda');
    pares.forEach(p => assert(p.izq && p.der && M.clave(p.izq) !== M.clave(p.der), donde + 'par sin sentido'));
    continue;
  }
  for (const q0 of ej.pasos) for (const q of [q0, M.remezclar(q0)]) {
    preguntas++;
    assert(q.consigna && q.correcta, donde + 'pregunta incompleta');
    assert(!/undefined|null|\[object/.test(JSON.stringify(q).replace(/:null/g, '')), donde + 'texto roto');
    assert(!/\b(opci[oó]n|respuesta) [A-D]\b/.test(q.explica || ''), donde + 'la explicación nombra una letra y las opciones se mezclan');
    if (q.tipo === 'elegir') {
      const buenas = q.opciones.map((o, i) => (o.ok ? i : -1)).filter(i => i >= 0);
      assert.equal(buenas.length, 1, donde + 'una sola correcta'); lugar[buenas[0]]++;
      assert(q.opciones.length >= 2 && new Set(q.opciones.map(o => M.clave(o.t))).size === q.opciones.length, donde + 'opciones repetidas');
      q.opciones.forEach((o, i) => assert.equal(M.revisar(q, i), o.ok ? 'bien' : 'mal', donde + o.t));
    } else if (q.tipo === 'ordenar') {
      const libres = q.fichas.slice(), orden = M.partir(q.correcta).palabras.map(w => { const i = libres.findIndex(f => M.clave(f.t) === M.clave(w)); assert(i >= 0, donde + 'falta una ficha: ' + w); return libres.splice(i, 1)[0].id; });
      assert.equal(M.revisar(q, orden), 'bien', donde + 'no se puede ganar: ' + q.correcta); assert.equal(M.revisar(q, orden.slice().reverse()), 'mal', donde + 'acepta el orden al revés');
      assert.notEqual(q.fichas.map(f => f.t).join(' '), M.partir(q.correcta).palabras.join(' '), donde + 'ya viene ordenada');
    } else if (q.tipo === 'escribir') {
      const r = q.respuesta || q.correcta;
      assert.equal(M.revisar(q, r), 'bien', donde + r); assert.equal(M.revisar(q, '  ' + r.toUpperCase() + ' '), 'bien', donde + 'mayúsculas y espacios'); assert.equal(M.revisar(q, 'zzzz zzzz'), 'mal', donde); assert.equal(M.revisar(q, ' '), 'vacio', donde);
    } else if (q.tipo === 'tocar') {
      assert(q.aceptadas.length && q.cambio.bien && M.clave(q.cambio.mal) !== M.clave(q.cambio.bien), donde + 'sin arreglo'); q.palabras.forEach((w, i) => assert.equal(M.revisar(q, i), q.aceptadas.includes(i) ? 'bien' : 'mal', donde + w));
    } else assert.fail(donde + 'tipo desconocido ' + q.tipo);
  }
}
const suma = lugar.reduce((a, b) => a + b); lugar.slice(0, 2).forEach(n => assert(n / suma > 0.2 && n / suma < 0.4, 'la correcta no puede caer siempre en la misma posición: ' + lugar));

// Las oraciones mal escritas del banco no se enseñan.
const mala = unidad('I2'); mala.items.push(mcq('GRAM_01', { stem: 'x', ...ops(['We was late.', 'We were late.', 'We is late.', 'We be late.']) }));
assert(!M.material(mala).oraciones.some(o => /We was/.test(o.en)));
// Un dedazo de una letra se deja corregir; una forma gramatical distinta es error.
const w = { tipo: 'escribir', correcta: 'blanket', respuesta: 'blanket', aceptadas: ['blanket'] };
assert.equal(M.revisar(w, 'blankot'), 'casi'); assert.equal(M.revisar(w, 'blankets'), 'mal');
// Las 12 plantillas están en la ruta, una sola vez, con título y tarea por nivel.
const enRuta = M.ETAPAS.flatMap(e => e.juegos); assert.deepEqual(enRuta.slice().sort(), M.PLANTILLAS.slice().sort()); assert.equal(new Set(enRuta).size, 12);
M.PLANTILLAS.forEach(p => { assert(M.TITULOS[p]); M.NIVELES.forEach(n => assert(M.tarea(p, n))); });
assert.equal(M.juegoId('B2-U03', 'VOCAB-01'), 'B2-U03-VOCAB-01'); // el avance guardado depende de este nombre

// Pantalla: el motor se carga antes que los ejercicios, y las líneas del pareo salen de medidas reales.
const app = lee('src/app.jsx'), ruta = app.match(/academia_play: \[([^\]]+)\]/)[1];
assert(ruta.indexOf('academia_play_motor.js') < ruta.indexOf('academia_play_ejercicios.jsx') && ruta.indexOf('academia_play_ejercicios.jsx') < ruta.indexOf('academia_play.jsx'));
const pant = lee('src/academia_play_ejercicios.jsx'), vista = lee('src/academia_play.jsx');
assert(/x1: a\.offsetLeft \+ a\.offsetWidth/.test(pant) && /x2: b\.offsetLeft/.test(pant) && /ResizeObserver/.test(pant), 'las líneas del pareo deben medirse en pantalla');
assert(!/setInterval|cuenta regresiva/i.test(pant), 'el tiempo no decide');
assert(/hacer=\{hacer\}/.test(vista) && /if \(prueba\) \{ setAviso/.test(vista), 'la vista de prueba no guarda');
// Todo lo que se muestra al estudiante en inglés tiene traducción desde Básico II.
const v = {}; require('vm').runInNewContext(lee('src/i18n_student_ui_r34.js'), { window: v });
const faltan = new Set(); M.PLANTILLAS.forEach(p => ['B2', 'I1', 'I2'].forEach(n => { const t = M.tarea(p, n); if (!v.AN_I18N_UI[t]) faltan.add(t); })); M.ETAPAS.forEach(e => v.AN_I18N_UI[e.titulo] || faltan.add(e.titulo)); assert.deepEqual([...faltan], []);
console.log(`R51 English LAB OK · ${ejercicios} ejercicios · ${preguntas} preguntas · posición de la correcta ${lugar.join('/')}`);
