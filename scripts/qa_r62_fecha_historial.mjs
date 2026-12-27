// R62: el historial de cambios muestra día/mes/año en hora de Costa Rica y va del más reciente al más viejo.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const s = fs.readFileSync('src/admin_students.jsx', 'utf8').replace(/\r\n/g, '\n');
const tomar = n => { const i = s.indexOf('function ' + n + '('); assert.ok(i >= 0, 'falta ' + n); return s.slice(i, s.indexOf('\n}\n', i) + 3); };
const c = vm.createContext({ Date });
for (const n of ['agCambioHora12', 'akCambioFechaPartes', 'akCambioFechaVisible', 'akCambiosRecientesPrimero']) vm.runInContext(tomar(n), c);

const ver = c.akCambioFechaVisible;
assert.equal(ver('2026-10-27T00:07:00.857Z'), '26/10/2026, 6:07 p.m.', 'de noche no cambia de día');
assert.equal(ver('2026-07-04T18:08:12.908Z'), '04/07/2026, 12:08 p.m.');
assert.equal(ver('2026-07-01T06:00:00.000Z'), '01/07/2026', 'una fecha sin hora no inventa la hora');
assert.equal(ver('2026-10-07 11:04:00'), '07/10/2026, 11:04 a.m.', 'un texto sin zona ya es hora local');
assert.equal(ver('2026-10-07'), '07/10/2026');
assert.equal(ver('1/7/2026'), '01/07/2026');
assert.equal(ver('sin fecha'), 'sin fecha', 'lo que no es fecha queda igual');
assert.equal(ver(''), ''); assert.equal(ver(null), '');

const filas = [{ CAMBIO_ID: 'julio', FECHA: '2026-07-04T18:08:12.908Z' }, { CAMBIO_ID: 'sin' }, { CAMBIO_ID: 'octubre', FECHA: '2026-10-27T00:07:00.857Z' }, { CAMBIO_ID: 'corta', FECHA: '1/7/2026' }];
assert.equal(c.akCambiosRecientesPrimero(filas).map(r => r.CAMBIO_ID).join(), 'octubre,julio,corta,sin');
assert.equal(filas[0].CAMBIO_ID, 'julio', 'no altera la lista recibida');
assert.equal(c.akCambiosRecientesPrimero(undefined).length, 0);

const modal = tomar('AkHistorialCambiosModal');
assert.ok(modal.includes('akCambiosRecientesPrimero(r.historial)') && modal.includes('akCambioFechaVisible(r.FECHA)') && modal.includes('akCambioFechaVisible(r.REVERSADO_EN)'));
assert.ok(!/String\(r\.(FECHA|REVERSADO_EN)/.test(modal), 'ninguna fecha sale cruda');
console.log('R62 FECHA HISTORIAL OK');
