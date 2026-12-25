// CS21A77 · Asistencia docente · puente estable
(function(){
'use strict';
const A=window.ANAtt77;
function att77SafeUserError(raw,fallback,context){
 const msg=String(raw==null?'':raw).trim();
 if(!msg)return fallback;
 const technicalCode=/^[a-z0-9.-]+(?:_[a-z0-9.-]+)+$/i.test(msg);
 const technicalText=/loader|cargador|fuente docente|apps?\s*script|backend|endpoint|stack|exception|trace|typeerror|referenceerror|syntaxerror|networkerror|failed to fetch|network request failed|<html|\bjson\b|\btoken\b|unauthorized|forbidden|internal server|http\s*\d{3}|status\s*\d{3}|sec00|policy_unbound/i.test(msg);
 if(technicalCode||technicalText){console.warn('[Attendance77] Detalle técnico oculto al docente.',{context,error:msg});return fallback;}
 return msg;
}
const DEPS=[
 'src/vista_docente.jsx?v=F104NEXTROSTER20261009&r27=A',
 'src/teacher_views.jsx?v=F111R56CONAPERO20261106A&rl=F111ROSTER20261104CLEAN&qz30=CORE536QZ32_20261216',
 'src/cronograma_todos.jsx?v=F98.4Z6CM',
 'src/cronograma_grupo.jsx?v=F99CALMOVE20261008&r28=A'
];
let booting=null;
function ensure(){
 if(typeof window.useTeacherSession==='function'&&typeof window.CronogramaGrupo==='function')return Promise.resolve(true);
 const loader=window.anLazyCampus;
 if(!loader||typeof loader.loadMany!=='function')return Promise.reject(new Error('El cargador del Campus todavía no está disponible.'));
 if(!booting)booting=loader.loadMany(DEPS).then(()=>true).catch(e=>{booting=null;throw e});
 return booting;
}
function Screen(){
 const [s,setS]=React.useState({ready:typeof window.useTeacherSession==='function',error:''});
 React.useEffect(()=>{if(s.ready)return;let live=true;ensure().then(()=>{if(live)setS(typeof window.useTeacherSession==='function'?{ready:true,error:''}:{ready:false,error:'No pudimos preparar el seguimiento académico. Intentá de nuevo.'})}).catch(e=>live&&setS({ready:false,error:att77SafeUserError(e?.message||String(e),'No pudimos preparar el seguimiento académico. Intentá de nuevo.','cargar_modulos')}));return()=>{live=false}},[]);
 if(s.error)return React.createElement('div',{className:'card',style:{padding:30,color:A.C.red}},s.error);
 if(!s.ready)return React.createElement('div',{className:'card',style:{padding:30,textAlign:'center'}},'Preparando seguimiento académico…');
 return React.createElement(A.TeacherAttendanceInnerCS21A77);
}
function role(p){const r=A.txt(p&&(p.rol||p.role)).toLowerCase();if(r)return r;try{return A.txt(window.getSesion&&window.getSesion().rol).toLowerCase()}catch(_){return''}}
function install(){
 const B=window.CronogramaGrupo;
 if(typeof B!=='function')return false;
 if(B.__a77)return true;
 const W=p=>(role(p)==='teacher'||role(p)==='docente')?React.createElement(Screen,p):React.createElement(B,p);
 W.__a77=true;W.__base=B;window.CronogramaGrupo=W;try{CronogramaGrupo=W}catch(_){}
 return true;
}
function boot(){
 if(!window.anLazyCampus)return false;
 // R33: el estudiante no usa estas pantallas del profesor; no se le descargan.
 if(role()==='student')return true;
 ensure().then(()=>install()).catch(()=>{});
 return true;
}
window.TeacherAttendanceAnalyticsCS21A77=Screen;
window.addEventListener('an:lazy-module-loaded',()=>setTimeout(install,0));
const ready=setInterval(()=>{if(boot())clearInterval(ready)},20);
setTimeout(()=>clearInterval(ready),10000);
const probe=setInterval(()=>{if(install())clearInterval(probe)},100);
setTimeout(()=>clearInterval(probe),30000);
window.__AN_TEACHER_ATTENDANCE_VERSION__='F98.4-Z6-CS21A77';
})();
