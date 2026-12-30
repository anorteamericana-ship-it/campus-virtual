// R78 · Aviso único de sesión vencida.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const s = fs.readFileSync('src/data.jsx', 'utf8').replace(/\r\n/g, '\n');
const i = s.indexOf('(function anAvisoSesion() {'), bloque = s.slice(i, s.indexOf('\n})();', i) + 6); assert(i > 0);
const G = 'https://script.google.com/macros/s/x/exec';
function mundo({ respuesta, servidor, sesion = { rol: 'student', token: 't' }, tipo = 'json' }) {
  const puestos = []; let validaciones = 0;
  const nodo = () => ({ style: {}, setAttribute() {}, append(...h) { (this.hijos = this.hijos || []).push(...h); }, addEventListener(_, f) { this.toca = f; } });
  const c = vm.createContext({ console, Date, JSON, String, setSesion(v) { c.quitada = v === null; }, getSesion: () => sesion, validarSesionServidor: async () => { validaciones++; return servidor; },
    document: { body: { appendChild: x => puestos.push(x) }, querySelector: () => puestos[0] || null, createElement: nodo } });
  c.window = c; c.location = {}; c.fetch = async () => ({ ok: true, json: async () => respuesta, text: async () => JSON.stringify(respuesta) });
  vm.runInContext(bloque, c);
  return { c, puestos, get validaciones() { return validaciones; }, pide: async (url = G) => { const d = await (await c.fetch(url, {}))[tipo](); await new Promise(r => setTimeout(r, 5)); return d; } };
}
for (const tipo of ['json', 'text']) {
  const m = mundo({ respuesta: { ok: false, error: 'sesion_expirada' }, servidor: { ok: false, error: 'sesion_expirada' }, tipo });
  const d = await m.pide(); await m.pide();
  assert.deepEqual(tipo === 'json' ? d : JSON.parse(d), { ok: false, error: 'sesion_expirada' }, 'la pantalla recibe lo mismo');
  assert.equal(m.puestos.length, 1, 'un solo aviso'); m.puestos[0].hijos[1].toca(); assert.equal(m.c.location.href, 'login.html'); assert.equal(m.c.quitada, true);
}
const sin = async (o, url) => { const m = mundo(o); await m.pide(url); assert.equal(m.puestos.length, 0); return m; };
await sin({ respuesta: { ok: false, error: 'sesion_invalida' }, servidor: { ok: true } });
await sin({ respuesta: { ok: false, error: 'sesion_expirada' }, servidor: { ok: false, network_error: true, error: 'validacion_no_disponible' } });
await sin({ respuesta: { ok: false, error: 'sesion_requerida' }, servidor: { ok: false, error: 'sesion_requerida' }, sesion: null });
assert.equal((await sin({ respuesta: { ok: false, error: 'no_autorizado' }, servidor: {} })).validaciones, 0);
assert.equal((await sin({ respuesta: { ok: false, error: 'sesion_expirada' }, servidor: { ok: false, error: 'sesion_expirada' } }, 'https://otro.sitio/x')).validaciones, 0);
console.log('OK R78 aviso de sesión');
