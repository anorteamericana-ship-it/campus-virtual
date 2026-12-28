// R73 · Notas, cierres y certificados: la ficha muestra la nota que manda el servidor, los errores dicen qué pasó
// y el aviso de un lote de certificados nombra a quién le faltó.
import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict';
const leer = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const s = leer('src/admin_students.jsx'), aud = leer('src/auditoria_academica.jsx');
const trozo = (a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i + 1); assert.ok(i >= 0 && j > i, 'falta ' + a); return s.slice(i, j); };
const seguro = trozo('function adminStudentsSafeUserError(', '\n}\n') + '\n}\n';
const F = vm.runInContext(`${seguro}${trozo('const AK_COMPONENTES_NOTA', 'function TabNotasPanel(')}${trozo('function certPorRevisar(', 'function AdminEstudiantesView(')};({adminErrorNota,certPorRevisar,AK_COMPONENTES_NOTA})`, vm.createContext({ console: { warn() { } } }));
const plano = x => JSON.parse(JSON.stringify(x));

// 1. Pestaña «Notas» de la ficha: total y componentes salen del resumen oficial, no de campos que la ficha no trae.
const tab = trozo('function TabNotasPanel(', 'function TabAsistenciaPanel(');
assert.match(tab, /const totalActual = Number\(resumenF29 \? resumenF29\.nota_total : hActivo\.nota\) \|\| 0;/);
assert.match(tab, /const esINA = resumenF29 \? resumenF29\.programa === 'INA'/);
assert.ok(!/\bh(Activo)?\.(o[1-4]|e[12]|s1)\b/.test(tab), 'la ficha no trae los componentes sueltos');
assert.equal((tab.match(/'registrarNota\w+'/g) || []).join(), "'registrarNotaComponenteOficial'", 'una sola puerta para guardar');
assert.deepEqual(Object.values(plano(F.AK_COMPONENTES_NOTA)), ['Oral 1', 'Oral 2', 'Oral 3', 'Oral 4', 'Escrito 1', 'Escrito 2', 'Social', 'I CAN']);

// 2. Guardar una nota que ya existe no dice «intentá de nuevo»: el servidor nunca la va a aceptar.
const ya = F.adminErrorNota({ ok: false, error: 'nota_ya_registrada_requiere_rectificacion_autorizada', nota_existente: 13.5 });
assert.match(ya, /13\.5 puntos/); assert.ok(!/Intentá de nuevo/.test(ya));
assert.match(F.adminErrorNota({ error: 'matricula_no_evaluable' }), /no está cursando/);
assert.equal(F.adminErrorNota({ error: 'grupo_nivel_no_verificado' }), 'No se pudo guardar. Intentá de nuevo.'); assert.equal(F.adminErrorNota(null), 'No se pudo guardar. Intentá de nuevo.');

// 3. Lote de certificados: quién quedó pendiente, sin textos técnicos, y el aviso no se va solo.
const r = { detalle: [{ nombre: 'PERSONA UNO', estado: 'generado' }, { nombre: 'PERSONA DOS', estado: 'error', error: 'Exception: Service Drive failed' }, { nombre: 'PERSONA TRES', estado: 'sin_pdf', registro: 'SJ01-0009-2026' }, { nombre: 'PERSONA CUATRO', estado: 'omitido_no_seleccionado' }], registros_no_encontrados: ['SJ01-0999-2026'] };
assert.deepEqual(plano(F.certPorRevisar(r)), ['PERSONA DOS: no se pudo crear el PDF.', 'PERSONA TRES: tiene número (SJ01-0009-2026), pero no se encontró su PDF.', 'SJ01-0999-2026: ese número no está en este grupo y nivel.']);
assert.deepEqual(plano(F.certPorRevisar({ detalle: [{ estado: 'generado' }, { estado: 'no_apto' }] })), []); assert.deepEqual(plano(F.certPorRevisar(null)), []);
assert.equal((s.match(/if \(!certPorRevisar\(data\)\.length\) setTimeout/g) || []).length, 2);
assert.match(s, /aria-label="Cerrar aviso"/); assert.match(s, /certEstado\.cancelado \? certEstado\.mensaje/);

// 4. En teléfono los cuadros bajan de línea en vez de aplastarse o salirse.
assert.match(trozo('function CierreAcademicoNivelPanel(', 'function certPorRevisar('), /repeat\(auto-fit, minmax\(104px,1fr\)\)/);
assert.match(aud, /repeat\(auto-fit, minmax\(min\(100%, 260px\), 1fr\)\)/);
console.log('R73 notas, cierres y certificados: todo bien');
