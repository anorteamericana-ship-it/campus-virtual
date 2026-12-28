// R67 · CONAPE: saldo que se cobra, verificación de mora compartida, periodo real del semáforo y tabla que cabe.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const raiz = process.env.R67_RAIZ || '.';
const lee = f => fs.readFileSync(`${raiz}/${f}`, 'utf8').replace(/\r\n/g, '\n');
const manifiesto = lee('campus.html');

// React mínimo: alcanza para correr los hooks de verdad, sin navegador.
const igual = (a, b) => a && b && a.length === b.length && a.every((x, i) => Object.is(x, b[i]));
let i = 0, casillas = [], efectos = [];
const React = {
  Fragment: 'fragment', createElement: (t, p, ...h) => ({ t, p: p || {}, h }),
  useState: v => { const k = i++; if (!(k in casillas)) casillas[k] = typeof v === 'function' ? v() : v; return [casillas[k], x => { casillas[k] = typeof x === 'function' ? x(casillas[k]) : x; }]; },
  useRef: v => { const k = i++; return casillas[k] || (casillas[k] = { current: v }); },
  useMemo: (f, d) => { const k = i++, p = casillas[k]; if (p && igual(p.d, d)) return p.v; const v = f(); casillas[k] = { d, v }; return v; },
  useCallback: (f, d) => React.useMemo(() => f, d),
  useEffect: (f, d) => { const k = i++, p = casillas[k]; if (p && igual(p.d, d)) return; casillas[k] = { d }; efectos.push(f); },
};
const usar = hook => { i = 0; efectos = []; const v = hook(); efectos.forEach(f => f()); return v; };

const envios = [], ritmos = []; let responde = () => ({ ok: true });
const ctx = vm.createContext({ React, ReactDOM: { createPortal: n => n }, console: { warn() {}, log() {} }, encodeURIComponent, setTimeout: () => 1, clearInterval() {},
  setInterval: (f, ms) => ritmos.push(ms), document: { getElementById: () => ({}), visibilityState: 'visible', body: {} }, addEventListener() {}, removeEventListener() {}, APPS_SCRIPT_URL: 'https://local.test', getSessionToken: () => 'inventado',
  fetch: async (u, o) => { const q = JSON.parse(o.body); envios.push(q); const r = await responde(q); return { ok: true, text: async () => JSON.stringify(r) }; } });
ctx.window = ctx;
for (const n of ['review_core_cs21a96', 'history_cs21a96', 'wa_cs21a96', 'table_cs21a96', 'view_cs21a96', 'multisort_cs21a109', 'review_state_cs21a96', 'data_cs21a96'])
  vm.runInContext(lee(`dist/admin_master_conape_${n}.js`), ctx);
const N = ctx.ANMasterConape96;

// 1 · El saldo recién leído manda, aunque sea 0; el del panel solo sirve si no se pudo leer la ficha.
const nivel = (m, c, e, estatus, mas) => ({ matricula_pend: m, cuotas_pend: c, cert_pend: e, estatus, ...mas }), ficha = por => ({ pendientes: { por_nivel: por } });
const viejo = { code: '99001', level: 'B1', pendingTotal: 74000 };
assert.equal(N.pendingAmount(ficha({ B1: nivel(0, 0, 0, 'CA') }), 'B1', viejo), 0, 'ya pagó: no se cobra el saldo viejo');
assert.equal(N.pendingAmount(ficha({ B1: nivel(10000, 20000, 5000, 'CA') }), 'B1', viejo), 35000);
assert.equal(N.pendingAmount(null, 'B1', viejo), 74000, 'sin ficha se usa el panel');
assert.equal(N.pendingAmount(ficha({ B2: nivel(1, 1, 1, 'CA') }), 'B1', viejo), 74000, 'ficha sin ese nivel: se usa el panel');
assert.equal(N.settledLevel(ficha({ B1: nivel(0, 0, 0, 'CA') }), 'B1'), true);
assert.equal(N.settledLevel(ficha({ B1: nivel(0, 1, 0, 'CA') }), 'B1'), false);
assert.equal(N.settledLevel(ficha({ B1: nivel(0, 0, 0, 'PE') }), 'B1'), false, 'un nivel que no arranca no está pagado');
assert.equal(N.settledLevel(ficha({ B1: nivel(0, 0, 0, 'CA', { proyectado: true }) }), 'B1'), false, 'sin grupo no hay cobro calculado');
assert.equal(N.settledLevel(null, 'B1'), false);

// 2 · El panel: respaldo por nivel, mora compartida y ritmos.
const fila = (id, code, level, month, tipo, historia) => ({ id, code, cedula: '9000' + code, name: 'PERSONA INVENTADA', level, disbursementNumber: 1, month, year: 2026, periodType: tipo, followupEligible: true, historySummary: historia || [] });
const datos = { conape: { movements: { rows: [fila('M1', '99001', 'B1', 9, 'C'), fila('M2', '99002', 'I1', 9, 'B', [{ level: 'I1', year: 2026, period: 5, periodType: 'B', sourceRow: 9 }])] } },
  collections: { rows: [{ code: '99001', level: 'B1', pendingTotal: 1 }, { code: '99002', level: 'B1', pendingTotal: 110000 }, { code: '99003', pendingTotal: 3 }] } };
let suelta; responde = q => q.fn === 'getConapeMoraStates' ? new Promise(r => { suelta = () => r({ ok: true, items: q.items.map(x => ({ id: x.id, state: 'NO' })) }); }) : { ok: true, paso: q.paso, changes: [] };
let panel = usar(() => N.useConapePanelData(datos, null));
assert.equal(panel.financeMap['99001|B1'].pendingTotal, 1);
assert.equal(panel.financeMap['99002'], undefined, 'el saldo de otro nivel no sirve de respaldo');
assert.equal(panel.financeMap['99003'].pendingTotal, 3, 'sin nivel sí es respaldo');
const manual = panel.refreshMora(false); // la automática ya va corriendo
await new Promise(r => setImmediate(r));
assert.equal(envios.filter(q => q.fn === 'getConapeMoraStates').length, 1, 'no se pregunta dos veces lo mismo');
suelta(); const r = await manual; assert.equal(r.ok, true, 'espera la que ya corría');
panel = usar(() => N.useConapePanelData(datos, null));
assert.equal(panel.msg, 'Morosidad verificada con el registro oficial.');
responde = () => ({ ok: false, error: 'TypeError interno' });
assert.equal((await panel.refreshMora(false)).ok, false);
assert.match(usar(() => N.useConapePanelData(datos, null)).msg, /No se pudo verificar la morosidad/);
assert.ok(ritmos.length && ritmos.every(ms => ms >= 60000), 'la mora no se consulta más de una vez por minuto');

// 2b · La marca «Revisado» no se pierde con la siguiente revisión de mora.
responde = q => q.fn === 'getComentarioAdminEstudiante' ? { ok: true, comentario_admin: '' } : q.fn === 'guardarComentarioAdminEstudiante' ? { ok: true, comentario_admin: q.comentario } : { ok: true, items: filasMora() };
const filasMora = () => datos.conape.movements.rows.map(x => ({ id: x.id, state: 'SI' })), pinta = () => usar(() => N.useConapePanelData(datos, null));
await pinta().openDetail(datos.conape.movements.rows[0], ''); panel = pinta(); panel.setEditor(x => ({ ...x, value: 'nota inventada' }));
await pinta().saveDetail(); await pinta().refreshMora(true); pinta();
assert.equal(pinta().details['99001'], 'nota inventada', 'lo guardado sigue marcado');

// 3 · El semáforo manda el periodo que se ve en pantalla.
casillas = []; ritmos.length = 0; envios.length = 0; responde = q => ({ ok: true, paso: q.paso, changes: [], server_seq: 1 });
const filas = datos.conape.movements.rows, revision = usar(() => N.useConapeReview(filas, () => {}));
await revision.saveReview(filas[1], 2);
const marca = envios.find(q => q.fn === 'setConapeRevisionSemaforo');
assert.deepEqual([marca.movimiento_id, marca.paso, marca.periodo], ['M2', 2, 5], 'setiembre bimestral es el periodo 5');
assert.ok(ritmos.reduce((s, ms) => s + 60000 / ms, 0) <= 5, 'máximo 5 consultas por minuto del semáforo');

// 4 · La ventana de seguimiento no se cierra con texto sin guardar.
const ventana = (value, base) => { let cierra = 0; const d = N.DetailModal({ editor: { row: {}, value, base }, setEditor: x => { if (x === null) cierra += 1; }, onSave() {} }); d.p.onMouseDown({ target: 1, currentTarget: 1 }); return cierra; };
assert.equal(ventana('nota nueva', ''), 0); assert.equal(ventana('igual', 'igual'), 1);

// 5 · La tabla cabe y el WhatsApp se alcanza; CONAPE y Cobranza no esconde filas ni muestra códigos.
const css = lee('styles/admin_master_conape_identity_cs21a39.css'), cob = lee('src/conape_cobranza.jsx');
assert.ok(!/month-table-wrap\{[^}]*overflow-x:hidden/.test(css), 'lo que no quepa se puede deslizar');
assert.match(css, /@media\(max-width:1240px\)\{[\s\S]*display:block/);
assert.match(manifiesto, /admin_master_conape_identity_cs21a39\.css\?v=F98\.4Z6CS21A109[^"]*r67=/);
assert.ok(!/(grupos|estudiantesFiltrados|asesores)\.slice\(/.test(cob), 'sin recortes escondidos');
assert.ok(!/proceso CONAPE \(\$\{p\.etapa/.test(cob), 'el mensaje no lleva el código interno');
assert.match(cob, /cargar\(true\);/); assert.match(cob, /\{data && \(/);
console.log('OK R67 CONAPE web');
