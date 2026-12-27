// R56: administración abre Libros y Audios a la primera, aunque el Panel Maestro no se haya cargado antes.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = fs.readFileSync('src/lazy_loader.jsx', 'utf8');
const gate = fs.readFileSync('src/admin_resources_direct_cs21a74.js', 'utf8');
assert.ok(gate.includes('Wrapped.__cs21a75DirectResources = true;'), 'La capa de Libros conserva la marca que espera el cargador.');

const pause = ms => new Promise(resolve => setTimeout(resolve, ms));

async function abrir({ capaTrasMs }) {
  const Panel = function PanelMaestro() {};
  const Capa = function CapaLibros() {};
  Capa.__cs21a75DirectResources = true;
  const estados = [];
  let hook = 0;
  const React = {
    useState(initial) {
      const value = typeof initial === 'function' ? initial() : initial;
      const propio = hook++ === 0;
      return [value, next => { if (propio) estados.push({ ...next, dibuja: window.AdminMasterDashboard, en: Date.now() }); }];
    },
    useEffect(run) { run(); },
    createElement(type, props) { return { type, props }; },
  };
  const window = {
    React,
    AN_DIST: { 'src/panel.jsx': 'dist/panel.js' },
    dispatchEvent() { if (capaTrasMs != null) setTimeout(() => { window.AdminMasterDashboard = Capa; }, capaTrasMs); },
    addEventListener() {}, removeEventListener() {},
  };
  const document = {
    createElement: () => ({ remove() {} }),
    head: { appendChild(node) { setTimeout(() => { window.AdminMasterDashboard = Panel; node.onload(); }, 5); } },
  };
  vm.runInNewContext(source, {
    window, document, console, setTimeout, clearTimeout, Promise, Date, Set, Map, String, JSON, Array, Error,
    CustomEvent: class { constructor(type, init) { this.type = type; this.detail = init?.detail; } },
  });
  const inicio = Date.now();
  window.LazyModuleView({ files: ['src/panel.jsx'], component: 'AdminMasterDashboard', props: {}, title: 'Panel Maestro' });
  while (!estados.some(estado => estado.ready) && Date.now() - inicio < 4000) await pause(20);
  const listo = estados.find(estado => estado.ready);
  return { listo, Panel, Capa, ms: listo ? listo.en - inicio : null };
}

const [normal, sinCapa] = await Promise.all([abrir({ capaTrasMs: 80 }), abrir({ capaTrasMs: null })]);
assert.ok(normal.listo, 'La pantalla queda lista.');
assert.equal(normal.listo.dibuja, normal.Capa, 'Se dibuja después de instalar la capa de Libros, no el Panel Maestro suelto.');
assert.ok(normal.ms < 1000, 'La espera normal es corta.');
assert.ok(sinCapa.listo, 'Si la capa no llega, el Panel Maestro se muestra igual.');
assert.equal(sinCapa.listo.dibuja, sinCapa.Panel);
assert.equal(sinCapa.listo.error, '', 'Sin aviso de error.');
console.log('OK: Libros y Audios de administración abre a la primera; el Panel Maestro nunca queda bloqueado.');
