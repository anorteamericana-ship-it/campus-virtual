// R69 · Exámenes y quizzes: el reloj va con la hora del servidor, lo que se marca queda guardado y nadie pierde una revisión.
import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const leer=f=>fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n');
const modos=leer('src/examenes_modes.jsx'),app=leer('src/examenes_app.jsx'),junto=leer('src/examenes_bundle.jsx'),quiz=leer('modulos/qz_levels_digital.html'),doc=leer('src/teacher_quiz_review_f111.js');
const docTexto=doc.replace(/\\u([0-9a-f]{4})/gi,(_,h)=>String.fromCharCode(parseInt(h,16)));
const trozo=(s,desde)=>{const i=s.indexOf(desde);assert(i>=0,'falta '+desde);let n=0,k=s.indexOf('{',s.indexOf(')',i));for(let j=k;j<s.length;j++){if(s[j]==='{')n++;else if(s[j]==='}'&&!--n)return s.slice(i,j+1)}throw Error('sin cierre '+desde)};

// 1. La hora del servidor se lee igual en cualquier teléfono y zona.
const fuente=[trozo(modos,'function examParseServerMs('),trozo(app,'function examServerRemaining(')].join('\n');
for(const tz of ['America/Costa_Rica','America/Panama','Europe/Madrid']){
  process.env.TZ=tz;const c=vm.createContext({Date,Number,String,Math,isNaN,isFinite,Number});vm.runInContext(fuente,c);
  const cr=Date.UTC(2026,11,10,0,30,0);
  assert.equal(c.examParseServerMs('2026-12-09 18:30:00'),cr,tz);assert.equal(c.examParseServerMs('2026-12-10T00:30:00.000Z'),cr,tz);
  assert.equal(c.examServerRemaining(90,'2026-12-09 18:30:00','2026-12-09 19:00:00'),3600,'a los 30 min quedan 60 en '+tz);
  assert.equal(c.examServerRemaining(90,'2026-12-10T00:30:00.000Z','2026-12-09 19:59:20'),40,'con marca Z, 40 s en '+tz);
  assert(c.examServerRemaining(90,'2026-12-09 18:30:00','2026-12-09 21:00:00')<=0,'vencido');assert.equal(c.examServerRemaining(90,'2026-12-09 18:30:00',''),null,'sin hora del servidor no se inventa');
}
assert(!modos.includes('examParseLocalMs')&&!junto.includes('examParseLocalMs'),'no vuelve la hora del teléfono');

// 2. Las piezas y el archivo que se publica dicen lo mismo.
for(const f of ['function examParseServerMs(','function StudentMode(','function examStatusText('])assert.equal(trozo(modos,f),trozo(junto,f),f);
for(const f of ['function examServerRemaining(','function examPostOnLeave('])assert.equal(trozo(app,f),trozo(junto,f),f);

// 3. Al salir se manda lo pendiente; al acabarse el tiempo se pregunta antes de entregar.
const alumno=trozo(junto,'function StudentMode(');
for(const s of ['pagehide','visibilitychange','backend.onLeave','backend.onHeartbeat','retryRef'])assert(alumno.includes(s),s);
assert(trozo(junto,'function examPostOnLeave(').includes('keepalive'));

// 4. Quiz: marcar durante un guardado no se bloquea, el fallo se reintenta y la entrega dudosa se comprueba.
for(const s of ['checkSubmission','saveOnLeave','scheduleSave','restoreChoice','CHECK SUBMISSION','keepalive:true','YOUR QUIZ HAS NOT BEEN SUBMITTED YET'])assert(quiz.includes(s),'quiz: '+s);
assert(!quiz.includes('Do not submit again yet: reload'),'el quiz ya no se queda trabado');

// 5. Revisión del docente: pregunta antes de perder marcas y comprueba si quedó guardado.
for(const s of ['mayLeave','verify(','beforeunload','Comprobar si se guardó','Tus marcas siguen acá'])assert(docTexto.includes(s),'docente: '+s);
new vm.Script(doc);
for(const m of quiz.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);

// 6. Nada de palabras técnicas en lo que ve el personal, y las opciones se alcanzan con teclado.
for(const s of ['Backend V10F','CAMPUS_OPERATIVO. No','24 de niveles superiores pendientes'])assert(!junto.includes(s),s);
assert(!junto.includes('.exopt input{ display:none; }'));assert(junto.includes('.exopt:focus-within'));
assert(!leer('modulos/examenes.html').includes('versión publicada de GitHub'));
console.log('QA_R69_EXAMENES_WEB_OK');
