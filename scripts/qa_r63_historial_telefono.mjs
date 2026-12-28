// R63: en teléfono el historial de cambios pone los datos arriba y los botones debajo, y la barra superior no lo tapa.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const s = fs.readFileSync('src/admin_students.jsx', 'utf8').replace(/\r\n/g, '\n');
const i = s.indexOf('function AkHistorialCambiosModal('), modal = s.slice(i, s.indexOf('\n}\n', i));
const k = s.indexOf('const AK_HISTORIAL_CSS=`');
assert.ok(i >= 0 && k >= 0);
const css = vm.runInNewContext(s.slice(k, s.indexOf('`;', k) + 2) + 'AK_HISTORIAL_CSS');
const corte = css.indexOf('@media (max-width:760px){');
const pc = css.slice(0, corte), tel = css.slice(corte);
assert.ok(corte > 0);

// Computadora: mismas medidas de siempre.
for (const r of ['.ak-hist-fondo{padding:18px}', '.ak-hist-ventana{width:min(1080px,96vw);max-height:90vh}', '.ak-hist-cuerpo{padding:17px}', '.ak-hist-fila{grid-template-columns:minmax(0,1fr) auto}', '.ak-hist-botones{max-width:430px;gap:6px}']) assert.ok(pc.includes(r), r);
// Teléfono: una sola columna, encabezado siempre a la vista y botones cómodos para el dedo.
for (const r of ['.ak-hist-fila{grid-template-columns:minmax(0,1fr)}', '.ak-hist-cabeza{position:sticky;top:0', '.ak-hist-botones{max-width:none', 'min-height:44px', '.ak-hist-cerrar{flex:none;width:44px;height:44px']) assert.ok(tel.includes(r), r);

// Lo que cambia por tamaño no puede quedar fijo en el elemento: le ganaría a la hoja de estilos.
assert.ok(!/gridTemplateColumns|maxWidth:430|maxHeight:'90vh'/.test(modal));
for (const c of new Set([...css.matchAll(/\.(ak-hist-[a-z]+)/g)].map(m => m[1]))) assert.ok(modal.includes(`className="${c}"`), 'sin usar: ' + c);
assert.ok(modal.includes('return <AkVentana><div className="ak-hist-fondo"'), 'la ventana va por encima de la barra superior');
assert.ok(modal.includes('aria-label="Cerrar"'));
console.log('R63 HISTORIAL TELEFONO OK');
