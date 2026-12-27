// R57: el docente vuelve a abrir los escritos ya enviados, administración ve las respuestas y las horas salen en hora de Costa Rica.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const leer = n => fs.readFileSync('src/' + n, 'utf8').replace(/\r\n/g, '\n');
const modos = leer('examenes_modes.jsx'), app = leer('examenes_app.jsx'), paquete = leer('examenes_bundle.jsx'), solicitudes = leer('solicitudes_unificadas.jsx');
const tomar = (s, n) => { const i = s.indexOf('function ' + n + '('); assert.ok(i >= 0, 'falta ' + n); return s.slice(i, s.indexOf('\n}\n', i) + 3); };

for (const n of ['normalizeBackendDate', 'compactDate', 'examTeacherActionLabelF940', 'TeacherWrittenLiveInbox'])
  assert.equal(tomar(modos, n), tomar(paquete, n), n + ' es igual en la fuente y en el paquete');
const c = vm.createContext({ Date });
for (const n of ['normalizeBackendDate', 'compactDate', 'examTeacherActionLabelF940']) vm.runInContext(tomar(paquete, n), c);

assert.equal(c.normalizeBackendDate('2026-12-27T07:24:18.000Z'), '2026-12-27 01:24');
assert.equal(c.normalizeBackendDate('2026-12-27T03:00:00.000Z'), '2026-12-26 21:00', 'de noche no cambia de día');
assert.equal(c.normalizeBackendDate('2026-12-27T18:30'), '2026-12-27 18:30', 'lo que escribe administración queda igual');
assert.equal(c.normalizeBackendDate('2026-12-27 18:30:00'), '2026-12-27 18:30:00');
assert.equal(c.normalizeBackendDate(''), ''); assert.equal(c.compactDate(''), '—');
assert.equal(c.examTeacherActionLabelF940({ bucket: 'PUSHED' }), 'Ver examen');
assert.equal(c.examTeacherActionLabelF940({ bucket: 'CLOSED_NOT_PUSHED' }), 'Abrir y enviar nota');

const bandeja = tomar(paquete, 'TeacherWrittenLiveInbox');
assert.ok(bandeja.includes("queue:enviadas?'PUSHED':'NEEDS_ACTION'") && bandeja.includes('[grupo, enviadas]'), 'la bandeja puede pedir los ya enviados');
assert.ok(bandeja.includes("useState(false);\n  const [focus") , 'por defecto muestra lo que falta revisar');
const revision = tomar(paquete, 'TeacherWrittenBackendReviewF940');
assert.ok(revision.includes("attempt.EXAM_ID || '').toUpperCase().split('_').pop()"), 'la opción A o B sale del examen entregado');

for (const [nombre, s] of [['fuente', app], ['paquete', paquete]]) {
  const i = s.indexOf('const requestPrivatePreview'), f = s.slice(i, s.indexOf('const goPreview', i));
  assert.ok(f.includes("examPostLive('examGetPublicExamPayload', { exam_id:id, plan, include_answers:true })"), nombre + ': usa la función que existe');
  assert.ok(f.includes('model.id !== id') && f.includes("INITIAL_VIEW_CONFIG.role !== 'admin'"), nombre + ': solo administración y solo el examen pedido');
  assert.ok(!/examGetPrivatePreviewF111|Backend privado|Apps Script/.test(f), nombre + ': sin función inexistente ni frases técnicas');
}
assert.ok(/code:j\?\.error/.test(solicitudes) && solicitudes.includes("e?.code==='r57_oral_reposicion_no_habilitada'"), 'se explica por qué no se autoriza un oral');
// R60: en el teléfono la tabla del oral no se desliza de lado.
const oralR60 = fs.readFileSync(new URL('../modulos/examen_oral.html', import.meta.url), 'utf8');
assert.ok(!/\.rubric table\{min-width/.test(oralR60) && /\.rubric tr\{display:grid;grid-template-columns:repeat\(6,/.test(oralR60), 'tabla del oral en el teléfono');
// R61: fecha del oral en día/mes/año y PDF de la reposición escrita desde administración (solo consulta).
vm.runInContext(oralR60.match(/function oralFechaVisibleR61[^\r\n]*/)[0], c);
assert.deepEqual(['2026-11-12T06:00:00.000Z', '2026-11-12', 'Fecha pendiente de consulta', '', null].map(v => c.oralFechaVisibleR61(v)), ['12/11/2026', '12/11/2026', 'Fecha pendiente de consulta', '—', '—'], 'fecha visible del oral');
for (const n of ['examSaveWrittenPdfF111', 'examHasWrittenPdfF111', 'BackendOperationsPanel']) assert.equal(tomar(modos, n), tomar(paquete, n), n + ' es igual en la fuente y en el paquete');
vm.runInContext(tomar(paquete, 'examHasWrittenPdfF111'), c);
assert.deepEqual([['B1_WRITTEN_L18_TEST1_B', 'SI'], ['B1_WRITTEN_L18_TEST1_A', 'SI'], ['B1_WRITTEN_L18_TEST1_B', 'NO'], ['', '']].map(x => c.examHasWrittenPdfF111(...x)), [true, false, false, false], 'el botón sale solo en reposiciones ya enviadas');
const opsR61 = tomar(paquete, 'BackendOperationsPanel');
assert.ok(opsR61.includes("'reposConsultarPdfEscritoR57'") && !opsR61.includes('reposGenerarPdfEscritoR57'), 'administración consulta el PDF, no lo genera');
console.log('R57 EXAMENES OK');
