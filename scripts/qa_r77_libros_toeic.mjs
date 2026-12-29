// R77 · Libros, audios, planeamiento docente y mensajes del TOEIC.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const lee = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const visor = lee('src/book_unit_starts_cs21a60.jsx'), audio = lee('src/book_inline_audio_cs21a63.js'), biblio = lee('src/syllabus_views.jsx');
const crono = lee('src/cronograma_grupo.jsx'), docente = lee('src/teacher_views.jsx'), estudiante = lee('src/student_experience.jsx'), toeic = lee('prueba-toeic/pilot.js');
const corta = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); assert(i >= 0 && j > i, a); return s.slice(i, j); };

// Una pista de Progress Check sale en sus dos unidades, en la barra del libro y en la biblioteca.
const c = vm.createContext({ console });
vm.runInContext(corta(audio, '  function unitFromAudioName', '  // El detalle técnico') + corta(biblio, 'function extraerUnitDeNombreAudio', '// R77: los PDF') + corta(audio, '  function unitsFromAudioName', '  // El detalle técnico').replace(/unitsFromAudioName/, 'copia'), c);
for (const f of ['unitsFromAudioName', 'unidadesDeNombreAudio']) {
  const u = n => Array.from(c[f](n));
  assert.deepEqual(u('Interchange Unit 05-06 PC Ex 2.mp3'), [5, 6], f);
  assert.deepEqual(u('Unit_15-16_Progress Check.mp3'), [15, 16], f);
  assert.deepEqual(u('Interchange Unit 05 Ex 1.mp3'), [5], f);
  assert.deepEqual(u('Unit 05-06 Conversation.mp3'), [5], f + ': solo Progress Check');
}
// Libros: primera hoja correcta, un solo visor, y gana el último libro pedido.
assert(visor.includes('fallbackSB: [8, 14, 22, 28, 36, 42, 50, 56, 64, 70, 78, 84, 92, 98, 106, 112],\n      SB: { id: \'13r'));
const hoja = corta(visor, '  function ImagePage', '    return (');
assert(!hoja.includes('useEffect') && visor.includes('<ImagePage key={`izq-') && visor.includes('<ImagePage key={`der-'), 'una hoja ya bajada no puede quedar en «Cargando»');
assert.equal(visor.split('if (request !== requestRef.current) return;').length, 5);
assert(estudiante.includes('studentMode initialType="SB"') && estudiante.includes('conVisorLibro=') && visor.includes('!props.conVisorLibro'));
assert(visor.includes('data-book-level={level}') && audio.includes("getAttribute('data-book-level')"));
// Nadie sin permiso recibe un enlace privado de Drive.
assert(!biblio.includes('Abrir pista en Drive') && !biblio.includes('audioSeleccionado.pista.url') && biblio.includes('abrirLibroEnCampus('));
assert(!crono.includes('detalle.pdf_drive_id') && crono.includes('window.anPlaneamientoDocente(nivel, leccion)') && docente.includes('window.anPlaneamientoDocente(nivel,lesson?.leccion)'));
// Errores entendibles.
assert(!/catalogError = String\(|showStatus\(state, String\(/.test(audio) && audio.includes("retry.textContent = 'Reintentar'"));
vm.runInContext(corta(toeic, 'const MSG=', 'async function requestOnce').replace(/const /g, 'var '), c);
for (const m of ['ocupado_reintentar', 'version_conflicto', 'base_no_configurada', 'Failed to fetch', 'Load failed', 'Unexpected token <']) { const t = c.human(new Error(m)); assert(t.length > 25 && !/_|fetch|token/i.test(t), m + ' → ' + t); }
assert.equal(c.human(new Error('Enlace inválido, vencido o revocado.')), 'Enlace inválido, vencido o revocado.');
assert(toeic.includes("'visibilitychange'") && toeic.includes('sin responder') && !toeic.includes("'error'),button('Reintentar',boot,'secondary')".replace("'error'", "e.message,'error'")));
console.log('OK R77 libros, audios, planeamiento docente y TOEIC');
