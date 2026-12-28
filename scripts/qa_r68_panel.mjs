// R68 · Panel Maestro, Cobranza y Seguimiento: cuentas de todo el curso, avisos con nombre, un solo envío por guardado y la ventana del grupo.
import fs from 'node:fs'; import assert from 'node:assert/strict';
const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const d = read('src/admin_master_dashboard.jsx'), t = read('src/cronograma_todos.jsx'), g = read('src/calendario_grupo.jsx'), ch = read('src/admin_master_charts.jsx'), html = read('campus.html');
const trozo = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); assert.ok(i >= 0 && j > i, 'falta ' + a); return s.slice(i, j); };
const armar = (codigo, pide, env = {}) => new Function(...Object.keys(env), codigo + `;return{${pide}}`)(...Object.values(env));

// 1. Cierre, asistencia y Progress Check cuentan todo el curso, y las clases adelantadas de un grupo no tapan las atrasadas de otro.
const sumas = trozo(d, 'function masterSumArrays(', 'function masterBlockMonthly(') + trozo(d, 'function masterYearTotal(', 'function masterPercent(');
const A = armar(sumas + trozo(d, 'function masterAcademicYearBlock(', 'function masterAcademicAlerts('), 'masterAcademicTotals,masterAcademicTeacherRanking,masterAcademicAttendance,masterAcademicGroupRows');
const grupo = (code, teacher, current, att) => ({ code, level: 'B1', teacher, students: 10, current, attendance: { course: { present: att, total: att ? 100 : 0 } }, progress: { expected: 4, completed: 2 }, exams: {}, byYear: { 2026: { courseScheduled: [20], courseClosed: [20] } } });
const grupos = [grupo('G1', 'UNO', { due: 20, closedDue: 10, pastDue: 10 }, 80), grupo('G2', 'DOS', { due: 11, closedDue: 10, pastDue: 0 }, 95), grupo('G3', 'TRES', {}, 0)];
for (const anio of ['2026', '2027']) { const x = A.masterAcademicTotals(grupos, anio); assert.equal(x.closurePct, 67); assert.equal(x.pastDueTotal, 10); }
assert.deepEqual(A.masterAcademicTeacherRanking(grupos).map(x => [x.name, x.value]), [['DOS', 100], ['UNO', 50]], 'la clase de hoy no resta y quien no tiene clases vencidas no sale con 0 %');
assert.equal(A.masterAcademicAttendance(grupos).pct, 88); assert.equal(A.masterAcademicGroupRows(grupos).find(x => x.code === 'G3')._closurePct, null);

// 2. Exámenes: Social Skill e I CAN no rellenan los orales y escritos que faltan; en enero sigue contando lo de diciembre.
const E = armar(sumas + trozo(d, 'function masterPct(', 'function masterAcademicAttendance(') + trozo(d, 'function masterExamCurso(', 'function masterExamLevelRanking('), 'masterExamFiltered,masterExamAggregate');
const examenes = { exams: { groupRows: [{ code: 'G1', active: true, byYear: { 2026: { expected: 20, applied: 23, milestoneApplied: 14, monthlyApplied: [1] } } }, { code: 'V', active: false, byYear: { 2025: { expected: null, applied: 3 } } }], results: [] } };
for (const anio of ['2026', '2027']) { const f = E.masterExamFiltered(examenes, anio), s = E.masterExamAggregate(f, [], anio); assert.deepEqual(f.map(x => x.code), ['G1']); assert.equal(s.completionRate, 70); assert.equal(s.groupsWithGap, 1); }

// 3. Alertas: en enero siguen las del último año; las viejas no.
const al = armar(trozo(d, 'function masterAlertFiltered(', 'function MasterAlertLevel('), 'masterAlertFiltered').masterAlertFiltered;
assert.equal(al({ institutionalAlerts: { items: [{ year: 2026, ageDays: 12 }, { year: 2024, ageDays: 800 }, { year: 2027, ageDays: 1 }] } }, '2027').length, 2);
assert.match(d, /areaItems\.map\(x=>\(\{name:x\.label,value/); assert.match(d, /areaItems\.map\(x=>\(\{name:x\.label,values/);

// 4. El Panel abre en Cobranza sin parches aparte y siempre en el año en curso.
assert.match(d, /const MASTER_SECTIONS = \[\n  \{id:'cobranza'/); assert.match(d, /useState\('cobranza'\)/); assert.match(d, /const selectedYear=calendarYear;/);
assert.doesNotMatch(html, /admin_master_cobranza_(first|collapse)/); assert.match(d, /section==='cobranza'&&<><button type="button" className="an-master-cobranza-toggle" aria-expanded/);
assert.match(d, /formatValue=\{MasterFmtMoney\}\/>/); assert.match(ch, /function MasterDonut\(\{[^}]*formatValue = MasterFmtNumber/);
assert.match(d, /!state\.loading&&!state\.error\)load\(false\)/, 'si Seguimiento falla no vuelve a preguntar solo');

// 5. Guardar un contacto se manda una sola vez y espera; las consultas sí se repiten.
const post = trozo(t, 'const TODOS_SIN_CONFIRMACION', '// Formatea el campo `actualizado`');
async function enviar(fn, contesta) {
  const espera = []; let n = 0;
  const env = { window: {}, TODOS_SCRIPT_URL: 'x', console: { warn() {} }, setTimeout: (f, ms) => { espera.push(ms); return 1; }, clearTimeout() {}, fetch: async () => { n++; return contesta(n); } };
  const r = await armar(post, 'todosPost', env).todosPost(fn, {}, 40000).then(x => ({ ok: x }), e => ({ error: e.message, sin: e.sinConfirmar })); return { ...r, n, ms: espera[0] };
}
const corte = () => { throw new TypeError('Failed to fetch'); }, bien = { ok: true, text: async () => '{"ok":true}' };
let r = await enviar('registrarSeguimientoOperativo', corte); assert.equal(r.n, 1); assert.equal(r.ms, 120000); assert.equal(r.sin, true); assert.match(r.error, /puede haber quedado guardado/i);
r = await enviar('actualizarSeguimientoGrupoConapeAhora', corte); assert.equal(r.n, 1);
r = await enviar('getSeguimientoGrupoCasos', n => n === 1 ? corte() : bien); assert.equal(r.n, 2); assert.deepEqual(r.ok, { ok: true });
r = await enviar('getSeguimientoGrupoCasos', corte); assert.equal(r.n, 2); assert.doesNotMatch(r.error, /fetch|backend/i);
assert.match(t, /historial_reciente\|\|\[\]:\[\];\n\s*if\(hechos\.some/, 'si no llegó la confirmación, se revisa el historial antes de avisar');

// 6. La ventana del grupo abre desde el Panel, sale sobre la barra del teléfono y sus botones se ven.
assert.match(t, /Object\.assign\(window, \{ TodosLosGruposView, SeguimientoRosterModal \}\)/); assert.match(g, /seguimiento&&<SeguimientoRosterModal grupo=\{seguimiento\}/);
assert.match(t, /ReactDOM\.createPortal\(\n[^\n]*\n\s*position:'fixed',inset:0,zIndex:2200/);
const colores = fs.readdirSync(new URL('../styles/', import.meta.url)).filter(f => f.endsWith('.css')).map(f => read('styles/' + f)).join('\n');
for (const s of [t, d, ch, g]) for (const v of new Set([...s.matchAll(/var\((--[a-z0-9-]+)\)/g)].map(x => x[1]))) assert.ok(new RegExp(v + '\\s*:').test(colores), 'color sin definir ' + v);
assert.match(t, /String\(currentCase\?\.fecha_proxima\|\|''\)>=ciDatePlus\(0\)/, 'una fecha vencida no traba el guardado');
assert.match(t, /form\.nota\.trim\(\)&&!window\.confirm\(/); assert.match(t, /if \(hayEncima\) return;/); assert.match(t, /\{!loading && data && \(/);
// 7. Palabras de adentro que no le dicen nada a quien usa la pantalla.
for (const s of [d, t]) assert.doesNotMatch(s, /Fase \d ·|roster CA|7-morosidad|Rendimiento del endpoint|CONAPE_SYNC|crean ni administran triggers/);
console.log('OK R68 panel, cobranza y seguimiento');
