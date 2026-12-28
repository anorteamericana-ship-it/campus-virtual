// R64: ninguna ventana de Consulta individual queda debajo de la barra superior del teléfono.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const leer = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const s = leer('src/admin_students.jsx'), fresco = leer('src/admin_students_status_fresh_cs21a42.jsx');
const nucleo = leer('src/admin_students_quick_update_core_cs21a99.js'), rapida = leer('src/admin_students_quick_update_modal_cs21a99.js');
const trozo = (t, n) => { const i = t.indexOf('function ' + n + '('); assert.ok(i >= 0, 'falta ' + n); return t.slice(i, t.indexOf('\n}\n', i)); };

const marco = trozo(s, 'AkVentana');
assert.ok(marco.includes('ReactDOM.createPortal(ventana,document.body)'));
for (const n of ['AkCambioAcademicoWizard', 'AkComentarioAdminModal', 'AkHistorialCambiosModal']) {
  const f = trozo(s, n);
  assert.equal((f.match(/position: ?'fixed'/g) || []).length, 1, n);
  assert.equal((f.match(/<AkVentana>/g) || []).length, 1, n);
  assert.ok(f.includes('</AkVentana>'), n);
}
for (const n of ['Modal', 'ReversalModal']) {
  const f = trozo(fresco, n);
  assert.ok(f.includes('window.AkVentana||React.Fragment') && f.includes('<Marco><div') && f.includes('</Marco>'), n);
  for (const c of ['ak-vent"', 'ak-vent-hoja"', 'ak-vent-cabeza"']) assert.ok(f.includes('className="' + c), n + ' ' + c);
}

// Los ajustes de tamaño valen solo en teléfono: en computadora no cambia nada.
const k = s.indexOf('const AK_VENTANA_CSS=`');
const css = vm.runInNewContext(s.slice(k, s.indexOf('`;', k) + 2) + 'AK_VENTANA_CSS');
assert.ok(css.startsWith('@media (max-width:760px){') && css.trim().endsWith('}'));
for (const r of ['max-height:100%!important', 'overflow-y:auto!important', '.ak-vent-cabeza{position:sticky;top:0', '.ak-vent-dos{grid-template-columns:minmax(0,1fr)!important}']) assert.ok(css.includes(r), r);
assert.equal((trozo(s, 'AkCambioAcademicoWizard').match(/className="ak-vent-dos"/g) || []).length, 3);

// «Poner al día» (botón Estado) usa el mismo arreglo y una versión nueva para que el navegador la baje.
assert.ok(rapida.includes('ReactDOM.createPortal(ventana,document.body)'));
assert.ok(nucleo.includes('@media(max-width:760px){.a99-backdrop{padding:10px}.a99-modal{width:100%;max-height:100%'));
const html = leer('campus.html');
for (const f of ['core', 'modal']) assert.ok(new RegExp(`admin_students_quick_update_${f}_cs21a99\\.js\\?v=[^"]*&r=64"`).test(html), f);
console.log('R64 VENTANAS TELEFONO OK');
