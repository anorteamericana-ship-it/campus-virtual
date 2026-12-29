// R74 · Ventas: montos, teléfonos, días y horarios bien leídos; la lista se entera de los cambios
// y nada de lo que la asesora escribe se pierde. Datos inventados; no llama a ningún servidor.
import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict';
const leer = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const datos = leer('src/ventas_data.jsx'), tablero = leer('src/ventas_dashboard.jsx'), ficha = leer('src/ventas_drawer.jsx'), html = leer('ventas.html');

// Reloj fijo: 28 de diciembre de 2026, 8 p. m. en Costa Rica (ya es 29 en hora universal).
let ahora = Date.parse('2026-12-29T02:00:00Z'); const pedidos = [], caja = new Map();
class Fecha extends Date { constructor(...a) { super(...(a.length ? a : [ahora])); } static now() { return ahora; } }
const guarda = { getItem: k => caja.get(k) ?? null, setItem: (k, v) => { caja.set(k, String(v)); }, removeItem: k => { caja.delete(k); } };
const sessionStorage = new Proxy(guarda, { ownKeys: () => [...caja.keys()], getOwnPropertyDescriptor: (_, k) => ({ value: caja.get(k), enumerable: true, configurable: true }) });
const c = vm.createContext({ console: { log() { }, warn() { }, error() { } }, Date: Fecha, Intl, URLSearchParams, URL, setTimeout, clearTimeout, sessionStorage, location: { search: '' }, fetch: async (u, o) => { const b = JSON.parse(o?.body || '{}'); pedidos.push(b); const r = JSON.stringify({ ok: true, prospectos: [], embudo: [] }); return { ok: true, status: 200, text: async () => r, json: async () => JSON.parse(r) }; } });
c.window = c; c.getSessionToken = () => 'inventado';
vm.runInContext(datos, c);

// 1. Montos como se escriben acá: antes «20.000» se reportaba como 20.
for (const [t, n] of [['20000', 20000], ['20.000', 20000], ['20,000', 20000], ['20 000', 20000], ['₡ 45 500', 45500], ['₡45.500,00', 45500], ['45,500.50', 45500.5], ['1.250.000', 1250000], ['20000 colones', 20000], ['350', 350]]) assert.equal(c.montoPagoV(t), n, t);
for (const t of ['', '  ', 'veinte mil', '20.00.0', '20.0000', '-500', '20000/2', null, undefined]) assert.ok(!(c.montoPagoV(t) > 0), String(t));
assert.match(ficha, /const montoNum = window\.montoPagoV\(monto\);/); assert.match(ficha, /monto_reportado: montoNum,/);
assert.match(ficha, /f\.size > 5 \* 1024 \* 1024/, 'el servidor acepta 5 MB, no 8');

// 2. Teléfonos: sin número no hay botón; un número de otro país no se convierte en uno de Costa Rica.
assert.equal(c.waLink('8000-0001'), 'https://wa.me/50680000001'); assert.equal(c.waLink('+506 8000 0001'), 'https://wa.me/50680000001'); assert.equal(c.waLink('+1 305 555 0100'), 'https://wa.me/13055550100');
for (const t of ['', null, 'no tiene', '1234']) assert.equal(c.waLink(t), '');

// 3. Fechas: hoy es hoy en Costa Rica, y los días no suben uno después de las 6 p. m.
assert.equal(c.hoyISOV(), '2026-12-28'); assert.equal(c.diasDesde('2026-12-01'), 27); assert.equal(c.diasDesde('2026-12-28'), 0); assert.equal(c.diasDesde('2026-12-27 23:10:00'), 1); assert.equal(c.diasDesde(''), null);
assert.ok(!/2026-05-29|window\.HOY/.test(datos + ficha), 'ninguna fecha fija');

// 4. Horario del grupo: manda la hoja; si faltara, el código. Nunca se contradice.
const h = (codigo, resto = {}) => c.formatHorarioGrupo({ codigo, ...resto });
assert.equal(h('B1-LJ69-C1-0127', { dias: 'LJ', hora_inicio: '18:00', hora_fin: '21:00' }), 'LUNES A JUEVES · 6 A 9 P. M.');
assert.equal(h('B1-SA94-C1-0127', { dias: 'SA', hora_inicio: '09:00', hora_fin: '16:00' }), 'SÁBADOS · 9 A. M. A 4 P. M.');
assert.equal(h('B1-KJ69-C1-0127'), 'MARTES Y JUEVES · 6 A 9 P. M.'); assert.equal(h('B1-LM18-C1-0127'), 'LUNES Y MIÉRCOLES · 6 A 9 P. M.'); assert.equal(h('B1-SA94-C1-0127'), 'SÁBADOS · 9 A. M. A 4 P. M.');
assert.equal(h('B1-LM69-C1-0127', { dias: 'KJ', hora_inicio: '08:30', hora_fin: '12:00' }), 'MARTES Y JUEVES · 8:30 A. M. A 12 P. M.'); assert.equal(h('OTRO'), ''); assert.equal(c.formatHorarioGrupo(null), '');
assert.match(leer('src/ventas_group_display_cs21a20.js'), /LJ: 'LUN A JUE'/);

// 5. Después de un cambio, la lista se pide fresca también al servidor (que guarda copia 90 segundos).
await c.getDashboardVentas('ASESORA INVENTADA UNO'); assert.ok(!('force' in pedidos.at(-1)));
const antes = pedidos.length; await c.getDashboardVentas('ASESORA INVENTADA UNO'); assert.equal(pedidos.length, antes, 'sin cambios se usa la copia');
c.ventasDashCacheClear(); await c.getDashboardVentas('ASESORA INVENTADA UNO'); assert.equal(pedidos.at(-1).force, true);
ahora += 5 * 60000; await c.getDashboardVentas('ASESORA INVENTADA UNO'); assert.ok(!('force' in pedidos.at(-1)), 'pasado el cambio vuelve a lo normal');
assert.match(tablero, /vxDigitos\(p\.cedula\) === ced \? \{ \.\.\.p, \.\.\.campos \} : p/, 'la cédula se compara sin guiones');
for (const f of ["etapa: 'CANCELADO', _refrescar: true", "_refrescar: true }); }} />"]) assert.ok(ficha.includes(f), f);

// 6. El calendario del mes: solo semanas de ese mes, también en diciembre.
const cal = leer('src/ventas_calendario.jsx'), k = vm.createContext({ console, React: { useState() { }, useEffect() { } } }); k.window = k;
vm.runInContext(cal.slice(0, cal.indexOf('function MiMatriculasMes(')) + ';this.S=mmConstruirSemanas;this.X=mmExtraerPorFecha;', k);
for (let a = 2026; a <= 2028; a++) for (let m = 0; m < 12; m++) { const s = k.S(a, m); assert.ok(s.every(f => f.length === 7 && f.some(d => d.inMonth)), `${a}-${m + 1}`); assert.equal(s.flat().filter(d => d.inMonth).length, new Date(a, m + 1, 0).getDate()); }
assert.equal(k.S(2026, 11).length, 5); const mes = k.X({ ok: true, mes: '2026-12', por_fecha: { '2026-12-03': 2 }, semana_inicio: '2026-12-28', datos_por_asesor: [{ por_dia: { L: 1 } }] });
assert.equal(mes.soloUnaSemana, false); assert.equal(mes.porFecha['2026-12-03'], 2);

// 7. Entrar a Ventas: un corte de red no cierra la sesión; una sesión vencida lo dice.
assert.match(tablero, /if \(!r \|\| \(!r\.ok && !r\.network_error\)\)/); assert.match(tablero, /r\.error === 'sesion_expirada'/); assert.match(tablero, /No pudimos cargar la lista de asesores/);

// 8. Lo escrito en una ventana no se pierde por tocar afuera, y lo que se quitó no se sigue cargando.
assert.match(ficha, /const cerrar = \(\) => \{ if \(!conDatos && !ocupado\) onClose\(\); \};/); assert.equal((ficha.match(/<VentanaVx /g) || []).length, 3); assert.equal((ficha.match(/className="vx-modal-scrim"/g) || []).length, 1);
for (const f of html.matchAll(/(?:src|href)="((?:dist|src|styles)\/[^"?]+)/g)) assert.ok(fs.existsSync(new URL('../' + f[1], import.meta.url)), 'falta ' + f[1]);
assert.ok(!/reclutar_c3_3|conape_compare_ui/.test(html)); assert.ok(!/correcci\?n|BDBANCARIO|al admin/.test(ficha + leer('src/ventas_parts.jsx')));
console.log('R74 Ventas: todo bien');
