import fs from 'node:fs';

const views = fs.readFileSync('src/teacher_views.jsx', 'utf8');

function must(ok, label) {
  if (!ok) throw new Error(`CS21A187 FAIL: ${label}`);
}

must(views.includes('function teacherSessionSafeUserError'), 'shared safe-error helper preserved');
must(!views.includes('alert(e.message || String(e))'), 'raw spaced alert error removed');
must(!views.includes('alert(e.message||String(e))'), 'raw compact alert error removed');
must(!views.includes("setErrGlobal('Error de conexión: ' + e.message)"), 'raw connection error copy removed');
must(!views.includes("setErrGlobal(data.error || 'Error al registrar asistencia')"), 'raw attendance backend error removed');

// R70: las pantallas viejas de calificar, pasar asistencia y cerrar (nadie las abría) se retiraron;
// el aviso seguro se comprueba donde el docente inicia y cierra la clase hoy.
must(views.includes("teacherSessionSafeUserError(e?.message||String(e),'No se pudo iniciar la clase. Intentá de nuevo.'"), 'class-start uses shared sanitizer');
must(views.includes("error:'cierre_sin_confirmar',mensaje:'No se pudo confirmar el cierre."), 'class-close explains an unconfirmed close');
must(!/alert\((e|r|data)\??\.(message|error)/.test(views), 'no raw error reaches an alert');
for (const gone of ['function CalificarView', 'function AsistenciaView', 'function SesionClaseBox'])
  must(!views.includes(gone), gone + ' stays removed');

must(views.includes("if (!res.ok) throw new Error((data && (data.error || data.mensaje)) || `HTTP ${res.status}`);"), 'internal transport diagnostics preserved');

console.log('CS21A187 TEACHER ACTION SAFE ERRORS: PASS');
console.log('CLASS_START=SANITIZED');
console.log('CLASS_CLOSE=EXPLAINED');
