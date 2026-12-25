// R36 · el Panel se muestra antes de consultar CONAPE; la lista de estudiantes no pide el Panel completo.
import fs from 'node:fs'; import assert from 'node:assert/strict';
const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const d = read('src/admin_master_dashboard.jsx');
const body = d.slice(d.indexOf('const MASTER_SYNC_KEY'), d.indexOf('function MasterKpi('));
const flush = async () => { for (let i = 0; i < 60; i++) await null; };
function setup({ due, copy, failSync }) {
  const calls = [], store = { an_master_conape_sync_r36: due ? '0' : String(Date.now()) }; let token = 't1';
  const window = { setInterval: () => 1, clearInterval() {}, addEventListener() {}, removeEventListener() {} };
  const mount = () => { const v = {}; const React = { useState: s => { v.state = s; return [s, n => { v.state = n; }]; }, useEffect: f => { v.effect = f; } };
    const env = { React, window, localStorage: { getItem: k => store[k], setItem: (k, x) => { store[k] = x; } }, masterSafeUserError: (x, y) => y, masterToken: () => token,
      masterPost: async p => { calls.push(p.refresh ? 'nuevo' : 'copia'); return { ok: true, cache: { stale: copy === 'vieja' } }; },
      masterAction: async () => { calls.push('conape:' + (window.__anMasterShared.state.data ? 'visible' : 'vacio')); if (failSync) throw new Error('x'); return { ok: true, nuevos: 0 }; } };
    new Function(...Object.keys(env), body + ';return useMasterData')(...Object.values(env))(); v.off = v.effect(); return v; };
  return { calls, mount, otra: () => { token = 't2'; } };
}
async function run(o) { const s = setup(o), v = s.mount(); await flush(); v.off(); return { calls: s.calls, state: v.state }; }
let r = await run({ due: true, copy: 'vieja' });
assert.deepEqual(r.calls, ['copia', 'conape:visible', 'nuevo']); assert.equal(r.state.loading, false); assert.equal(r.state.updating, false);
assert.deepEqual((await run({ due: false, copy: 'fresca' })).calls, ['copia']);
assert.deepEqual((await run({ due: false, copy: 'vieja' })).calls, ['copia', 'nuevo']);
r = await run({ due: true, copy: 'fresca', failSync: true });
assert.ok(r.state.data && r.state.data.conapeAutoSync.error); assert.equal(r.state.updating, false);
// Volver a montar no repite la consulta, ni a media carga ni después; otra sesión no ve los datos anteriores.
const s = setup({ due: false, copy: 'vieja' }); s.mount().off(); let v = s.mount(); await flush();
assert.deepEqual(s.calls, ['copia', 'nuevo']); assert.ok(v.state.data); v.off();
v = s.mount(); await flush(); assert.equal(s.calls.length, 2); assert.ok(v.state.data); v.off();
s.otra(); v = s.mount(); assert.equal(v.state.data, null); await flush(); assert.equal(s.calls.length, 4);
assert.match(read('src/admin_students.jsx'), /'getSuperAdminMasterDashboard', \{ solo: 'desembolsos' \}/);
assert.match(read('src/aperturas_admin_cs21a20.jsx'), /niveles_en_curso \|\| \[\]\)\.length\)\.length/);
assert.doesNotMatch(read('src/admin_master_conape_panel_cs21a96.jsx'), /useMasterData\s*=/, 'una sola carga del Panel');
console.log('OK R36 pantalla');
