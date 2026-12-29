// R75 · Inscripción, ingreso y recuperación: distritos, teléfono, respuesta perdida, cédula con guiones y pantallas internas.
import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert';
const leer = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const ins = leer('src/inscripcion.jsx');
const saca = (src, ini, fin) => { const a = src.indexOf(ini); assert(a >= 0, 'falta ' + ini); return src.slice(a, src.indexOf(fin, a) + fin.length); };

// 1. Los 84 cantones del formulario tienen sus distritos y «Otro» queda siempre al final.
const c = vm.createContext({ window: {}, setTimeout: f => f(), Promise });
vm.runInContext(leer('src/distritos_cr.js'), c);
vm.runInContext(saca(ins, 'const LOCATION_DATA = {', '\n};').replace('const ', 'var ') + saca(ins, 'function districtOptionsFor(', '\n}\n') + saca(ins, 'function clean(', '\n') + saca(ins, 'function insNormPhone(', '\n'), c);
let cantones = 0, distritos = 0;
for (const [p, lista] of Object.entries(c.LOCATION_DATA)) for (const k of lista) {
  const d = c.districtOptionsFor(p, k); cantones++; distritos += d.length - 1;
  assert(d.length > 1, `${p} / ${k} sin distritos`); assert.equal(d.at(-1), 'Otro'); assert.equal(new Set(d).size, d.length);
}
assert.equal(cantones, 84); assert.equal(distritos, 490);
assert(c.districtOptionsFor('Puntarenas', 'Puntarenas').includes('Cóbano'));
assert.deepEqual([...c.districtOptionsFor('San José', '')], []);
c.window.CR_DISTRITOS = undefined; assert.deepEqual([...c.districtOptionsFor('San José', 'Escazú')], ['Otro']);

// 2. WhatsApp con 506 delante, con o sin signo; lo demás queda como está.
for (const [a, b] of [['506 8000 0001', '+50680000001'], ['50680000001', '+50680000001'], ['0050680000001', '+50680000001'], ['+506 8000-0001', '+50680000001'], ['8000-0001', '80000001'], ['5068000', '5068000']]) assert.equal(c.insNormPhone(a), b, a);

// 3. Respuesta perdida: se pregunta por la cédula y nunca se reenvía sola.
vm.runInContext('var guion=[],pedidos=[];async function insPostOnce(fn){pedidos.push(fn);const r=guion.shift();if(r===0)throw new Error("corte");return r}\n' + saca(ins, 'async function insSolicitudLlego(', '\n}\n'), c);
const llego = async g => { c.guion = g; c.pedidos = []; const r = await c.insSolicitudLlego('900000001'); assert(c.pedidos.every(x => x === 'verificarCedulaInscripcion')); return r; };
const si = { puedeContinuar: false }, no = { puedeContinuar: true };
assert.equal(await llego([no, si]), true); assert.equal(await llego([no, no, no, no]), false);
assert.equal(await llego([0, 0, 0, 0]), null); assert.equal(await llego([no, no, no, 0]), null);
const envio = ins.slice(ins.search(/async function submit\(/), ins.indexOf('return <main className="ins-page">'));
assert.equal(envio.split("insPost('crearInscripcionPublica'").length, 2, 'un solo envío');

// 4. Primero lo que falta, después lo que está mal; cada paso arranca arriba.
const datos = ins.slice(ins.indexOf('function DatosStep('), ins.indexOf('function FinanceStep('));
assert(datos.indexOf("missing.push('nombre completo')") < datos.indexOf('const invalid=insPersonalError(form)'));
assert(ins.includes("scrollIntoView({block:'start',behavior:'instant'})"));
assert(!/function (?:BecaCard|LoadingPage|normalizeBeca)\(/.test(ins));

// 5. Ingreso: guiones y espacios fuera de una cédula; un usuario con letras no se toca.
const login = leer('src/login.jsx'); vm.runInContext(saca(login, 'function limpiarUsuarioLogin(', '\n}\n'), c);
for (const [a, b] of [['1-2345-6789', '123456789'], [' 1 2345 6789 ', '123456789'], ['Ana-Maria', 'ana-maria'], ['asesora.1', 'asesora.1'], ['', '']]) assert.equal(c.limpiarUsuarioLogin(a), b);
assert(!/GroupModal|pendingMulti|pickGroup/.test(login)); assert(login.includes('role="alert"'));
const rec = leer('src/recovery.jsx'); for (const id of ['identificador', 'codigo-recuperacion', 'nueva-clave', 'confirmar-clave']) { assert(rec.includes(`htmlFor="${id}"`)); assert(rec.includes(`id="${id}"`)); }

// 6. Matrículas: sin el asistente viejo, con lista descargable y sin repetir una matrícula cortada.
const mat = leer('src/matriculas.jsx'), adm = leer('src/matriculas_admin.jsx');
assert(!/WizardMatricula|ESTUDIANTES_DB|actualizarEstatus/.test(mat)); assert(mat.includes('onClick={exportarLista}'));
vm.runInContext('var celda=' + saca(mat, 'const celda = ', '; };').replace('const celda = ', ''), c);
assert.equal(c.celda('=SUMA(1)'), `"'=SUMA(1)"`); assert.equal(c.celda('a"b'), '"a""b"'); assert.equal(c.celda(null), '""');
vm.runInContext('var lecturas=[];async function getDetalle(){const r=lecturas.shift();if(r===0)throw new Error("corte");return r};var flatten=x=>x,cedula="1";var makeGet=o=>(...k)=>k.map(x=>o[x]).find(Boolean);var codigoYaGenerado=' + saca(adm, 'const codigoYaGenerado = ', '\n    };').replace('const codigoYaGenerado = ', ''), c);
const codigo = async l => { c.lecturas = l; return c.codigoYaGenerado(); }; const con = { prospecto: { CODIGO_ESTUDIANTE: '99100' } }, sin = { prospecto: { x: 1 } };
assert.equal(await codigo([sin, con]), '99100'); assert.equal(await codigo([sin, sin, sin]), ''); assert.equal(await codigo([0, 0, 0]), null); assert.equal(await codigo([sin, sin, { ok: false }]), null);

// 7. Editor interno: solo lo que tiene efecto; las páginas cargan lo nuevo.
const ed = leer('src/inscripcion_admin.jsx');
assert(!/textos\.|imagenes\.|precios\.equipo/.test(ed)); assert(ed.includes("'precios.toeic_default'")); assert(ed.includes('window.__insSeccion'));
const pag = leer('inscripcion.html'); assert(pag.indexOf('src/distritos_cr.js?v=R75') > 0 && pag.indexOf('src/distritos_cr.js') < pag.indexOf('src/inscripcion.compiled.js'));
console.log('R75 ingreso OK');
