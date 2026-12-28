// R66 · Consulta individual / Estudiantes: guardar una sola vez, documentos que abren, bitácora sin engaños.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const s = fs.readFileSync('src/admin_students.jsx', 'utf8').replace(/\r\n/g, '\n');
const trozo = n => { const m = s.match(new RegExp('^(?:async )?function ' + n + '\\([\\s\\S]*?^\\}\\n', 'm')); assert.ok(m, 'falta ' + n); return m[0]; };
const consts = s.match(/^const AK_(?:ESPERA_GUARDADO_MS|ESPERA_LOTE_MS|SIN_CONFIRMACION) = .*$/gm); assert.equal(consts.length, 3);

// 1 · un guardado se envía una vez; una consulta puede repetirse
let envios = 0, espera = [], responde = () => { throw new TypeError('Failed to fetch'); };
const ctx = vm.createContext({ console: { warn() {}, log() {} }, AbortController, encodeURIComponent, JSON, Error, TypeError, Math, String,
  window: { getSessionToken: () => 'inventado' }, SCRIPT_URL_AS: 'https://local.test',
  setTimeout: (f, ms) => { espera.push(ms); return 1; }, clearTimeout() {},
  fetch: async () => { envios += 1; return responde(); } });
vm.runInContext(consts.join('\n') + trozo('adminStudentsTipoPedido') + trozo('postAdminStudents') + trozo('adminStudentsSafeUserError')
  + trozo('adminStudentsConapePendiente') + ';Object.assign(globalThis,{postAdminStudents,adminStudentsSafeUserError,adminStudentsConapePendiente,AK_SIN_CONFIRMACION})', ctx);
const pide = async (fn, p) => { envios = 0; espera = []; let error = null, ok = null; try { ok = await ctx.postAdminStudents(fn, p); } catch (e) { error = e.message; } return { envios, espera, error, ok }; };

const usadas = [...new Set([...s.matchAll(/postAdminStudents\('([A-Za-z]+)'/g)].map(m => m[1]))].concat('generarCartaIntegralConape');
const consultas = usadas.filter(f => /^(get|buscar|listar|simular|descargar)/.test(f)), guardados = usadas.filter(f => !consultas.includes(f));
for (const f of ['registrarSeguimientoEstudiante', 'eliminarSeguimientoEstudiante', 'actualizarEstatus', 'generarCertificado', 'generarCertificadosNivel', 'generarCertificadoProgramaCompleto',
  'ejecutarCierreAcademicoNivel', 'registrarNotaComponenteOficial', 'registrarNotaEstatus', 'ejecutarCambioGrupo', 'revertirCambioGrupo', 'aprobarAplicarCambioConape', 'cerrarCambioConapeNoContinuo',
  'subirMatriculaFirmadaVentas', 'guardarComentarioAdminEstudiante', 'sincronizarCONAPE']) assert.ok(guardados.includes(f), f);
for (const f of guardados) {
  const r = await pide(f, {});
  assert.equal(r.envios, 1, f + ' se repite'); assert.ok(r.espera[0] >= 120000, f + ' espera poco');
  assert.equal(r.error, ctx.AK_SIN_CONFIRMACION, f);
  assert.equal(ctx.adminStudentsSafeUserError(r.error, 'otro'), r.error, 'el aviso llega a la pantalla');
}
for (const f of consultas) assert.equal((await pide(f, {})).envios, 2, f);
const previa = await pide('generarCertificadosNivel', { dry_run: true });
assert.equal(previa.envios, 1); assert.notEqual(previa.error, ctx.AK_SIN_CONFIRMACION, 'la vista previa no guarda nada');
assert.equal((await pide('sincronizarCONAPE', { accion_grupo: 'CONTINUAR' })).envios, 2);
responde = () => ({ ok: false, status: 500, text: async () => '{"ok":false,"mensaje":"Motivo claro"}' });
assert.equal((await pide('actualizarEstatus', {})).error, 'Motivo claro', 'si el servidor contestó, se muestra su motivo');
responde = () => ({ ok: true, status: 200, text: async () => '<html>' });
assert.equal((await pide('actualizarEstatus', {})).error, ctx.AK_SIN_CONFIRMACION);
responde = () => ({ ok: true, status: 200, text: async () => '{"ok":true}' });
assert.equal((await pide('actualizarEstatus', {})).ok.ok, true);

// 2 · documentos: la pestaña se reserva en el clic y nunca con noopener, que siempre devuelve null
assert.ok(!/window\.open\([^)]*noopener/.test(s.replace(/^\s*\/\/.*$/gm, '')));
let pestana, bajados = [], revocar = 0;
const doc = vm.createContext({ console: { warn() {} }, atob, Uint8Array, Blob, String, Error, setTimeout: () => { revocar += 1; },
  URL: { createObjectURL: () => 'blob:x', revokeObjectURL() { throw Error('se destruyó antes de verlo'); } },
  document: { body: { appendChild() {} }, createElement: () => ({ click() { bajados.push(this.download); }, remove() {} }) },
  window: { open: (u, d, f) => { assert.equal(f, undefined); return pestana; } } });
vm.runInContext(trozo('adminReservarPestanaPdf') + trozo('adminCerrarPestanaPdf') + trozo('adminMostrarPdf') + trozo('abrirPdfBackend') + ';Object.assign(globalThis,{abrirPdfBackend,adminReservarPestanaPdf})', doc);
const pdf = Buffer.from('%PDF-1.4 inventado').toString('base64');
let fue = ''; pestana = { closed: false, opener: {}, document: { body: { firstChild: {} } }, location: { replace: u => { fue = u; } } };
assert.equal(doc.adminReservarPestanaPdf(), pestana); assert.equal(pestana.opener, null);
assert.equal(doc.abrirPdfBackend({ pdf_base64: pdf, pdf_mime: 'application/pdf', pestana }), true); assert.equal(fue, 'blob:x'); assert.equal(bajados.length, 0);
assert.equal(doc.abrirPdfBackend({ pdf_base64: pdf, nombre: 'carta.pdf', pestana: null }), true); assert.deepEqual(bajados, ['carta.pdf']);
assert.equal(doc.abrirPdfBackend({ pdf_base64: Buffer.from('<html>').toString('base64') }), false); assert.equal(revocar, 2);
assert.equal((s.match(/= ?adminReservarPestanaPdf\(/g) || []).length, 7, 'matrícula, constancia, documento, carta y tres botones de certificado');
const recalcula = s.slice(s.indexOf('async function regenerarCarta('), s.indexOf('async function descargarFormularioConape('));
assert.ok(recalcula.indexOf('abrirPdfBackend(') < recalcula.indexOf('Carta recalculada y lista'), 'primero el PDF, después el aviso');

// 3 · deshacer un cambio nunca deja el botón trabado
const deshacer = s.slice(s.indexOf('async function revertir('), s.indexOf('async function abrirDocumento('));
assert.match(deshacer, /try\{r=await postAdminStudents\('revertirCambioGrupo'[\s\S]*?catch\(e\)[\s\S]*?finally\{setBusy\(''\);\}/);

// 4 · bitácora: nada se da por guardado ni por borrado si el servidor no lo confirmó
const bit = trozo('TabSeguimientoPanel');
assert.ok(!/localStorage|guardarBitacoraLocal|Guardado temporalmente|eliminado localmente/.test(bit));
assert.ok(bit.includes('...leerBitacoraLocal(est)') && bit.includes('SOLO EN ESTE NAVEGADOR'), 'las notas viejas que quedaron en el navegador se ven');
assert.equal((bit.match(/setNota\(''\)/g) || []).length, 2, 'el cuadro se vacía al cambiar de persona o al guardar bien');

// 5 · CONAPE pendiente se dice solo a quien es de CONAPE
assert.equal(ctx.adminStudentsConapePendiente({ conape_sync: false }, 'CONAPE'), true);
for (const [r, c] of [[{ conape_sync: false }, 'PRIVADO'], [{ conape_sync: true }, 'CONAPE'], [{ ok: true }, 'CONAPE'], [undefined, 'CONAPE']]) assert.equal(ctx.adminStudentsConapePendiente(r, c), false);
assert.equal((s.match(/adminStudentsConapePendiente\(r,/g) || []).length, 2);

// 6 · al actualizar no se borra lo que se está viendo, y nunca se mezcla con otra persona o grupo
const ind = trozo('AdminEstudianteResumenIndividual');
assert.ok(ind.includes('v.codigo===codigo?') && ind.includes('if (estado.loading && !estado.detalle)') && ind.includes('key={estado.version}'));
assert.ok(trozo('useRadiografia').includes('if (grupoRef.current !== codGrupo) setData(null);') && s.includes('{loadingRad && !data ? ('));

// 7 · teléfono: la ficha y los avisos van fuera del marco
const panel = trozo('PanelEstudianteDrawer');
assert.ok(panel.includes('<AkVentana>') && panel.includes('aria-label="Cerrar ficha"') && !panel.includes('zIndex:900'));
assert.equal((s.match(/className="ak-aviso"/g) || []).length, 3);
for (const r of ['.ak-ficha{width:100%!important}', '.ak-ficha-tabs{flex-wrap:wrap}', '.ak-aviso{left:12px!important']) assert.ok(s.includes(r), r);
assert.ok(ind.includes("className={vistaCompartir?undefined:'ak-ci-fila'}") && s.includes('.ak-ci-ancho{min-width:0!important}'), 'los niveles no se corren de lado');
for (const r of ['Convenio', 'Estado', 'Finanzas', 'Certificado', 'Nota', 'Asistencia']) assert.ok(ind.includes('data-r="' + r + '"'), r);

console.log('PASS R66 consulta individual · ' + guardados.length + ' guardados una sola vez, ' + consultas.length + ' consultas');
