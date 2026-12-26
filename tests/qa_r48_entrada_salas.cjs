// R48 · Entrada a las salas en vivo: botón del docente y enlace que sobrevive al ingreso.
const fs=require('fs'),vm=require('vm'),assert=require('assert');const lee=f=>fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n');
const app=lee('src/app.jsx'),doc=lee('src/teacher_cs21a.jsx'),live=lee('src/english_lab_live.jsx'),login=lee('src/login.jsx');
assert(/\{ id:'english_lab_live', label:'English LAB Live'/.test(doc),'falta el botón del docente');
assert(/english_lab_live: <LazyRoute[^\n]*EnglishLabLiveTeacherView/.test(app)&&/english_lab_live: <LazyRoute[^\n]*EnglishLabLiveStudentView/.test(app),'falta una pantalla');
assert(/english_lab_live: \['english_lab_live', null\]/.test(app),'el estudiante vuelve a su inicio');
assert(live.includes("url.searchParams.set('room', code)")&&live.includes("url.hash = 'english_lab_live'"),'cambió la forma del enlace');
const ini=app.indexOf("const SALA_ENLACE_KEY"),fin=app.indexOf('function esUsuarioGratisSesion',ini);
// Junto a las rutas del estudiante: scripts/qa_student_dashboard_menu.cjs las toma de ahí.
assert(ini>app.indexOf('const STUDENT_ROUTE_ALIASES_F984')&&fin>ini);
const abre=(search,hash)=>{const m=new Map();const c={location:{search,hash},URLSearchParams,sessionStorage:{getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v))}};vm.runInNewContext(app.slice(ini,fin)+';this.r=salaDelEnlace()',c);return c.r};
assert.equal(abre('?room=LAB-1212','#english_lab_live'),'LAB-1212');
assert.equal(abre('?room=lab-1212','#english_lab_live'),'LAB-1212');
for(const [s,h] of [['?room=LAB-1212',''],['?room=LAB-1212','#dashboard'],['','#english_lab_live'],['?room=','#english_lab_live'],['?room=%22%3E%3Cb%3E','#english_lab_live'],['?room='+'A'.repeat(40),'#english_lab_live']])assert.equal(abre(s,h),'',s+h);
assert(/if \(role === 'student' && salaDelEnlace\(\) && !esUsuarioGratisSesionF984Z6CS\(usuario, role\)\) return 'english_lab_live';\s*if \(role === 'student'\) return 'dashboard'/.test(app),'solo con enlace y matriculado; si no, su perfil');
assert(app.includes('sessionStorage.removeItem(SALA_ENLACE_KEY)'),'el código se usa una sola vez');
assert(app.includes("!dismissed && active !== 'english_lab_live'"),'la bienvenida tapa la sala');
const limpia=login.slice(login.indexOf('function clearLocalLoginSession'),login.indexOf('function clearLocalLoginSession')+900);
assert(!/sessionStorage\.clear\(/.test(login)&&!limpia.includes('an_sala_enlace'),'el ingreso borra el código');
console.log('OK entrada a las salas');
