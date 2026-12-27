// R57: el docente puede calificar una reposición oral autorizada; las del sistema anterior siguen frenadas.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const html = fs.readFileSync('modulos/examen_oral.html', 'utf8').replace(/\r\n/g, '\n');
const linea = n => { const i = html.indexOf('\nfunction ' + n + '('); assert.ok(i >= 0, 'falta ' + n); return html.slice(i + 1, html.indexOf('\n', i + 1)); };
const caja = { style: {}, textContent: '' };
const c = vm.createContext({ Date, Number, String, state: {}, document: { getElementById: () => caja }, location: { search: '' }, oralRetryEligibleF111: () => false, oralCanContinueSavedF111: () => false });
for (const n of ['oralRepoR57', 'oralRepoBloqueadaR57', 'oralRepoSinCierreR57', 'oralRepoIdentR57', 'oralRepoPlazoR57', 'oralNeedsReviewF111', 'oralCompletedF111', 'oralSyncWarningF111']) vm.runInContext(linea(n), c);
const ver = (panel, ev = {}) => { c.state = { panel, selected: { codigo: '1' } }; caja.textContent = ''; c.oralSyncWarningF111(ev); return { frena: c.oralRepoBloqueadaR57(), sinNota: c.oralRepoSinCierreR57(), ident: { ...c.oralRepoIdentR57() }, aviso: caja.textContent }; };
const nueva = { es_reposicion: true, reposicion_r57: true, reposicion_id: 'R57-PRUEBA01', editable: true, puede_cerrar: true, fecha_limite_reposicion: '2026-12-29T07:28:00.000Z' };

let r = ver(nueva);
assert.ok(!r.frena && !r.sinNota); assert.deepEqual(r.ident, { reposicion_id: 'R57-PRUEBA01' });
assert.match(r.aviso, /^Reposición autorizada \(hasta el martes.*29 de diciembre.*1:28/, 'el plazo sale en hora de Costa Rica');
r = ver({ ...nueva, puede_cerrar: false });
assert.ok(!r.frena && r.sinNota, 'sin permiso de notas solo se guarda el borrador'); assert.match(r.aviso, /todavía no está habilitado/);
r = ver({ ...nueva, editable: false });
assert.ok(r.frena && r.sinNota); assert.match(r.aviso, /48 horas terminó/);
r = ver(nueva, { ESTADO: 'PDF_GENERADO', NOTA_OFICIAL_ESTADO: 'SINCRONIZADA' });
assert.match(r.aviso, /ya está guardada/);
for (const vieja of [{ es_reposicion: true, reposicion_id: 'REP-1' }, { ...nueva, reposicion_id: 'REP-1' }, { ...nueva, reposicion_r57: undefined }]) {
  r = ver(vieja); assert.ok(r.frena && r.sinNota, 'una reposición del sistema anterior no se califica'); assert.deepEqual(r.ident, {}); assert.match(r.aviso, /sistema anterior/);
}
r = ver({ cod_grupo: 'G' });
assert.ok(!r.frena && !r.sinNota); assert.deepEqual(r.ident, {}, 'el examen ordinario queda igual'); assert.equal(r.aviso, '');

const i = html.indexOf('async function generatePdfAndCloseF90'), cierre = html.slice(i, html.indexOf('\nasync function f111FinalizarGuardadoR47', i));
const guarda = cierre.indexOf("api('oralSaveDraft',payload)"), cierra = cierre.indexOf("api('oralCloseEvaluacion',payload)");
assert.ok(guarda > 0 && guarda < cierra, 'la reposición se guarda antes de cerrar');
assert.ok(cierre.indexOf('if(oralRepoR57()){') < guarda, 'el examen ordinario no agrega otro guardado');
assert.equal(cierre.split('...oralRepoIdentR57()').length - 1, 2, 'el PDF y la comprobación piden el expediente de la reposición');
assert.ok(!/necesita expediente independiente|continúan bloqueadas|pendiente de habilitación/.test(html));
assert.ok(fs.readFileSync('src/student_modules.jsx', 'utf8').includes("params.set('repo','R57ORAL20261227')"), 'la página nueva no se queda con la copia vieja');
const tabla = fs.readFileSync('src/teacher_views.jsx', 'utf8');
assert.ok(tabla.includes("Number(c.puntos)>0&&openRepo||history") && tabla.includes("authorized.length===1?openRepo:null"), 'la nota de una reposición abre su propio expediente desde la tabla');
assert.ok(/repoOral=d\.kind==='oral'&&r57Verified\?/.test(tabla), 'solo con reposiciones verificadas de esa lección');
console.log('R57 REPOSICION ORAL OK');
