// R71 · Estudiante: los audios suenan, Materiales abre, y lo que no cargó se dice en vez de mostrarse como «sin registros».
import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const leer=f=>fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n');
const contenido=leer('src/student_content_access_cs21a125.jsx'),curso=leer('src/student_experience.jsx'),perfil=leer('src/student_dashboard.jsx'),
  menu=leer('src/student_menu_academic_cs21a120.jsx'),guarda=leer('src/student_menu_academic_guard_cs21a120.js'),acceso=leer('src/student_access.jsx'),
  nucleo=leer('src/student_academic_summary_core_cs21a113.js'),resumen=leer('src/student_academic_summary_dom_cs21a113.js');

// 1. Libros y audios: la pista se pide con el nivel elegido, se puede reintentar y un fallo no deja la página en blanco.
const audio=contenido.slice(contenido.indexOf('function Audio('),contenido.indexOf('function',contenido.indexOf('function Audio(')+20));
assert(audio.includes("post('getAudioPistaEstudiante',{nivel:level,"));
assert(audio.includes('setIntento(n=>n+1)'));
assert(contenido.includes('<Resguardo key={route}>')&&menu.includes('<Resguardo key={route}>'));
assert(!contenido.includes('ACCESS_CACHE.value=fallback'),'el acceso de respaldo no se recuerda');

// 2. Materiales: una pantalla a la vez y ningún parche que borre piezas de la página.
const vista=curso.slice(curso.indexOf('function StudentCourseView('),curso.indexOf('function StudentEvaluationsView('));
assert(vista.includes('<window.MaterialesView initialLesson={initialLesson}')&&!vista.includes('student-tabs'));
assert(!fs.existsSync('src/student_calendar_cleanup_cs21a126.js')&&!guarda.includes('student_calendar_cleanup'));

// 3. Mi Perfil: cuatro lecturas con aviso y reintento; un permiso que falló se vuelve a pedir.
assert.equal((perfil.match(/= useLecturaSD\(/g)||[]).length,4);
for(const s of ['<AvisoLecturaSD lecturas={','errorSeguroSD(res?.mensaje || res?.error',"est==='CA'?item.avance:0"])assert(perfil.includes(s),s);
assert(!/err\?\.message \|\| 'No se pud/.test(perfil),'nunca el texto técnico');
assert(acceso.includes('delete _accessCache[codigo]'));

// 4. Resumen: fechas legibles vengan como vengan, y aviso con lo que faltó.
const fecha=(v,en)=>{const c=vm.createContext({isNaN,String,Date,window:{AN_I18N:{getLang:()=>en?'en':'es'}}});return vm.runInContext(nucleo.match(/const date=v=>\{.*?\};(?=\n|\s*const|\s*function)/s)[0].replace('const date','var date')+';date',c)(v)};
for(const v of ['2026-10-12','2026-10-12T06:00:00.000Z','12/10/2026','Mon Oct 12 2026 00:00:00 GMT-0600 (hora estándar central)'])assert.match(fecha(v),/^12.*oct.*2026$/i,v);
assert.match(fecha('2026-10-12',true),/Oct/);assert.equal(fecha(''),'—');assert.equal(fecha('sin fecha'),'sin fecha');
assert(resumen.includes('${aviso(faltan)}')&&resumen.includes('niveles:s.niveles_estatus'));

// 5. En el sitio público no queda la tabla vieja con nombres y tarifas.
for(const f of ['src/syllabus_views.jsx','src/syllabus_views (1).jsx'])assert(!/totalGiven\s*:\s*\d/.test(leer(f)),f);
console.log('qa_r71_estudiante: OK');
