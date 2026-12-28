// R72 · Calendario, cronograma y grupos: un solo calendario general, exámenes reconocidos por su número,
// y correcciones que no abren en blanco ni dicen «guardado» sin confirmación.
import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict';
const leer = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const g = leer('src/cronograma_grupo.jsx'), t = leer('src/cronograma_todos.jsx'), d = leer('src/data.jsx'), app = leer('src/app.jsx'),
  html = leer('campus.html'), puente = leer('src/att77_bridge.js'), abrir = leer('src/admin_views.jsx'), aud = leer('src/auditoria_academica.jsx');
const trozo = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i + 1); assert.ok(i >= 0 && j > i, 'falta ' + a); return s.slice(i, j); };
const armar = (codigo, pide, env = {}) => { const c = vm.createContext({ console, Intl, ...env }); return vm.runInContext(`${codigo}\n;({${pide}})`, c); };
const igual = (a, b, m) => assert.deepEqual(JSON.parse(JSON.stringify(a)), b, m);

// 1. La hoja guarda los exámenes como PRACTICA: se reconocen por el número de lección, en todas las pantallas.
const base = trozo(g, 'const EVALUACION_LABEL_CG', 'function modalidadPeriodoCronoCG(') + trozo(g, 'const LECCIONES_CON_PC', 'function ModalEditarCerrada(')
  + trozo(g, 'function hoyCostaRicaCG(', 'function fmtDDMMM(') + trozo(g, 'function cgScheduleFromCode(', 'function cgHoraLabel(') + trozo(g, 'function cgNumeroGrupo(', 'function cgOrdenarPorNumero(');
const C = armar(base, 'cgTipoLeccion');
for (const [n, tipo] of [[9, 'EVAL_ORAL'], [17, 'EVAL_ORAL'], [25, 'EVAL_ORAL'], [31, 'EVAL_ORAL'], [18, 'EVAL_ESCRITO'], [32, 'EVAL_ESCRITO'], [5, 'CLASE']]) assert.equal(C.cgTipoLeccion({ leccion: n, tipo: n === 5 ? 'TEORICA' : 'PRACTICA', riel: 'curso' }), tipo);
assert.equal(C.cgTipoLeccion({ leccion: 9, tipo: 'ICAN', riel: 'ican' }), 'ICAN', 'la sesión 9 de I CAN no es un examen');
assert.equal(C.cgTipoLeccion({ leccion: 4, tipo: 'TEORICA' }, true), 'PROGRESS_CHECK'); assert.equal(C.cgTipoLeccion({ leccion: 4, tipo: 'TEORICA' }), 'CLASE', 'sin INA no hay Progress Check');
assert.match(g, /lecciones\.map\(l => \(\{ \.\.\.l, tipo: cgTipoLeccion\(l, conPC\) \}\)\)/);
const A = armar(trozo(aud, 'const AA_TIPO_LABEL', 'const AA_MES_CORTO'), 'aaTipo');
assert.equal(A.aaTipo({ leccion: 9, tipo: 'PRACTICA' }), 'Examen Oral'); assert.equal(A.aaTipo({ leccion: 3, tipo: 'TEORICA' }), 'Clase'); assert.equal(A.aaTipo({ leccion: 9, tipo: 'ICAN' }), 'I CAN');

// 2. Calendario general: un grupo por código, estados, orden, marcas de apertura, domingos y semana entre dos meses.
const T = armar(base + trozo(t, 'const TODOS_NIVEL_COLOR', 'function TodosBoton('), 'todosPreparar,todosContar,todosOrdenar,todosMapa,todosMarcasApertura,todosDiasClase,todosEtiqueta,todosTitulo,todosEstadoLeccion,todosTituloSemana,todosFecha,todosLunes,todosIso');
const lec = (leccion, fecha, mas = {}) => ({ leccion, fecha, tipo: 'TEORICA', estado: 'PROGRAMADA', ...mas }), hoy = '2026-07-14', H = T.todosFecha(hoy);
const grupos = T.todosPreparar([
  { code: 'C3-LM69-AA-0009', nivelId: 'B1', estadoCategoria: 'ACTIVO', dias: 'LUN/MIÉ', hora_i: '18:00', lecciones: [lec(9, '2026-07-15', { tipo: 'PRACTICA' }), lec(8, '2026-07-13', { estado: 'CERRADA' })] },
  { code: 'C3-LM69-AA-0009', nivelId: 'B2', estadoCategoria: 'COMPLETADO', lecciones: [] },
  { code: 'C3-KJ69-AA-0002', nivelId: 'Básico I', estadoCategoria: 'ACTIVO', hora_i: '18:00', lecciones: [lec(32, '2026-07-01')] },
  { code: 'C3-SA94-AA-0010', nivelId: 'B1', estadoCategoria: 'PROYECTADO', esApertura: true, aperturaFechaInicio: '2026-07-25', hora_i: '09:00', lecciones: [lec(1, '2026-07-25')] },
  { code: 'C1-LM69-AA-0001', nivelId: 'B2', estadoCategoria: 'COMPLETADO', hora_i: '18:00', lecciones: [lec(32, '2026-03-12')] },
], hoy);
igual(T.todosContar(grupos), { TODOS: 4, ACTIVO: 1, REVISAR: 1, APERTURA: 1, CERRADO: 1 }, 'uno de cada estado y sin repetidos');
igual(T.todosOrdenar(grupos, 'NUMERO').map(x => x.code.slice(-4)), ['0001', '0002', '0009', '0010']);
igual(T.todosOrdenar(['0126', '0325', '0226'].map(n => ({ code: `B1-LM69-ZZ-${n}`, estado: 'ACTIVO' })), 'NUMERO').map(x => x.code.slice(-4)), ['0325', '0126', '0226'], 'primero el año, después el número');
igual(T.todosOrdenar(grupos, 'ESTADO').map(x => x.estado), ['ACTIVO', 'REVISAR', 'APERTURA', 'CERRADO']);
igual(T.todosOrdenar(grupos, 'HORARIO').map(x => x.code.slice(-4)), ['0010', '0001', '0009', '0002'], 'por hora real: 9 a. m. va antes que 6 p. m.');
igual([T.todosDiasClase({ code: 'B2-L469-AA-0001' }), T.todosDiasClase({ code: 'X', dias: 'MAR/JUE' }), T.todosDiasClase({ code: 'X', dias: 'Lunes y miércoles' }), T.todosDiasClase({ code: 'X', dias: 'Lunes a jueves' }), T.todosDiasClase({ code: 'C3-SA94-AA-0010' })], [[1, 2, 3, 4], [2, 4], [1, 3], [1, 2, 3, 4], [6]]);
const abre = grupos.find(x => x.estado === 'APERTURA');
igual(T.todosMarcasApertura(abre, T.todosFecha('2026-06-29'), 42, H).map(x => x.fecha), ['2026-07-18'], 'ni en semanas pasadas ni encima de la primera lección');
const semana = T.todosMapa(grupos, T.todosLunes(H), 7, H);
igual([...semana.keys()].sort(), ['2026-07-13', '2026-07-15', '2026-07-18']);
const oral = semana.get('2026-07-15')[0].lec; assert.equal(T.todosEtiqueta(oral), 'L09 · Oral'); assert.equal(T.todosTitulo(oral), 'Lección 9 · 1.er Examen Oral');
assert.equal(T.todosEtiqueta({ leccion: 0, tipo: 'LIBRE', estado: 'LIBRE' }), 'Sin clase', 'nunca «L00»'); assert.equal(T.todosEtiqueta({ leccion: 5, tipo: 'ICAN' }), 'I CAN 05');
assert.equal(T.todosEstadoLeccion(lec(3, '2026-07-01'), hoy), 'Ya pasó y no se ha cerrado'); assert.equal(T.todosEstadoLeccion(lec(3, '2026-07-20'), hoy), 'Programada');
assert.equal(T.todosTituloSemana(T.todosFecha('2026-12-28'), 6), 'Semana del 28 de diciembre de 2026 al 2 de enero de 2027'); assert.equal(T.todosTituloSemana(T.todosFecha('2026-07-13'), 6), 'Semana del 13 al 18 de julio de 2026');
igual(T.todosPreparar(null, hoy), []);

// 3. Una sola pieza: no vuelven los 27 archivos sueltos ni los parches, y cada quien descarga lo suyo.
assert.ok(!fs.readdirSync(new URL('../src/', import.meta.url)).some(f => /^calendar88_|calendario_group_sort|calendar_integrity|calendar_superadmin_sourcefix/.test(f)));
assert.doesNotMatch(html, /calendar88_|calendario_group_sort/); assert.equal((t.match(/function TodosLosGruposView\(/g) || []).length, 1);
const cursoEst = trozo(app, '  student_course: [', '  ],'); assert.doesNotMatch(cursoEst, /vista_docente|cronograma_todos/); assert.match(cursoEst, /src\/cronograma_grupo\.jsx/);
assert.match(puente, /if\(rol==='teacher'\|\|rol==='docente'\)ensure\(\)/); assert.doesNotMatch(puente, /window\.CronogramaGrupo/);
assert.match(app, /asistencia:\s+<LazyRoute title="Asistencia" component="TeacherAttendanceAnalyticsCS21A77" files=\{F96_LAZY\.teacher_views\}/);

// 4. Guardar una sola vez; una consulta sí se repite.
const post = trozo(g, 'const CG_SIN_CONFIRMAR', 'function cronoSafeUserError(');
async function enviar(fn) {
  let n = 0; const P = armar(post, 'postCronoGrupo', { window: {}, SCRIPT_URL_CG: 'x', setTimeout: () => 1, clearTimeout() {}, AbortController, console: { warn() {} }, fetch: async () => { n += 1; throw new TypeError('Failed to fetch'); } });
  return P.postCronoGrupo(fn, {}).then(() => ({ n }), e => ({ n, m: e.message }));
}
const uno = await enviar('asignarCoberturaLeccion'); assert.equal(uno.n, 1); assert.match(uno.m, /Puede haber quedado guardado/); assert.equal((await enviar('getFechasGrupo')).n, 2);

// 5. Corregir una clase cerrada: dice qué quedó y qué no, sin códigos internos.
const corregir = trozo(d, 'async function guardarCorreccionLeccion(', '// Docentes activos');
const con = (a, r) => armar(corregir, 'guardarCorreccionLeccion', { fetchEditarAsistenciaNotaCerrada: async () => a, fetchEditarRetroPCCerrada: async x => (assert.equal(x.nivel, 'B1'), r) }).guardarCorreccionLeccion({ cod_grupo: 'G', nivel: 'B1', leccion: 3, asistencias: [1], retro: [1] });
igual(await con({ ok: true }, { ok: true }), { ok: true, guardado: ['la asistencia', 'la retroalimentación'] });
const medio = await con({ ok: true }, { ok: false, error: 'nivel_requerido' }); assert.equal(medio.ok, false); assert.match(medio.mensaje, /Ya se guardó la asistencia\. No se guardó la retroalimentación\./); assert.doesNotMatch(medio.mensaje, /nivel_requerido/);
const duda = await con({ ok: false, sin_confirmar: true }, { ok: true }); assert.equal(duda.sin_confirmar, true); assert.match(duda.mensaje, /puede haber quedado guardado/);
assert.doesNotMatch(g, /id: 'notas'/); assert.match(g, /window\.fetchDocentesActivos/);

// 6. «Mes actual» abre en el mes de la próxima clase, y abrir un grupo no pide datos que no se guardan.
assert.doesNotMatch(g, /meses\.slice\(0,\s*(n|mesesVista)\)/);
for (const campo of ['link_zoom', 'fecha_ican']) assert.ok(!abrir.includes(campo), campo);
assert.doesNotMatch(abrir, /\\u00[a-f0-9]{2}[^'"`\]/-]*</, 'ningún acento escrito como código');

// 7. Las acciones de la administración salen aunque no cargue el contenido, y en el teléfono la barra no tapa las ventanas.
const panel = trozo(g, 'Lo que hace la administración no depende', 'Editar lección cerrada'); assert.match(panel, /!isFeriado && !bloqueado && esAdmin/); assert.match(panel, /onPedirCobertura/); assert.match(panel, /onPedirEditarCerrada/);
assert.match(fs.readFileSync(new URL('../styles/campus.css', import.meta.url), 'utf8'), /\.app \.main:has\(\[role="dialog"\]\[aria-modal="true"\]\) \{ position: relative; z-index: 1350; \}/);
console.log('OK R72 calendario, cronograma y grupos');
