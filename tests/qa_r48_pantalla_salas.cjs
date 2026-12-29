// R48 · Pantalla de las salas en vivo: arma cada vista con datos inventados y revisa lo que lee la persona.
// Es la prueba propia que pide el candado (scripts/contrato_english_lab_live.json).
const fs=require('fs'),vm=require('vm'),assert=require('assert');const Babel=require('../vendor/babel.js');
const codigo=Babel.transform(fs.readFileSync('src/english_lab_live.jsx','utf8'),{presets:['react']}).code;
const enlace='https://ejemplo.test/campus.html?x=1#perfil';
function vista(nombre,estados,props={}){
  let n=0;const React={createElement:(tipo,p,...h)=>({tipo,p:p||{},h}),useState:i=>{const k=n++;return [estados&&k in estados?estados[k]:(typeof i==='function'?i():i),()=>{}]},useEffect(){},useRef:i=>({current:i}),useCallback:f=>f,Fragment:'F'};
  const w={location:new URL(enlace)};const c=vm.createContext({window:w,React,URL,URLSearchParams,localStorage:{getItem:()=>null},sessionStorage:{getItem:()=>null},console});
  vm.runInContext(codigo,c);
  const nodos=[],texto=[];const baja=x=>{if(x==null||x===false||x===true)return;if(Array.isArray(x))return x.forEach(baja);if(typeof x!=='object'){texto.push(String(x));return;}
    if(typeof x.tipo==='function')return baja(x.tipo({...x.p,children:x.h}));if(x.tipo==='style')return;nodos.push(x);baja(x.h.length?x.h:x.p.children)};
  baja({tipo:w[nombre],p:props,h:[]});return {t:texto.join(' ').replace(/\s+/g,' '),nodos};
}
const TECNICO=/CS20|F98|backend|\bdemo\b|diagn[oó]stico|cobertura|endpoint|QUESTION_|ROOM_|PLAYER_|ANSWER_|INDIVIDUAL|TEAMS|\bchoice\b|\blive\b(?!$)/;
const limpio=(v,cual)=>{const t=v.t.replace(/English LAB Live/g,'');assert(!TECNICO.test(t),cual+': '+(t.match(TECNICO)||[''])[0]);assert(!/undefined|NaN|\[object/.test(t),cual);assert(!/Campus Virtual ?>/.test(t),cual+' manda a un botón que el estudiante no tiene')};
const q={index:1,prompt:'¿Cómo pedís la hora?',options:['a','b','c','d'].map(x=>({value:'op '+x,label:'op '+x})),correct:'op b',explanation:'Porque sí.'};
const sala={room_id:'R1',room_code:'LAB-1212',status:'LIVE',round_status:'OPEN',mode:'INDIVIDUAL',unit:'U3',nivel:'B1',cod_grupo:'1127',game_label:'Word Match',current_index:1,question_count:8,created_at:'2026-12-26 13:05:00'};
const tabla=[{cod_estudiante:'1',nombre:'Ana',rank:1,points:140,correct:1,answered:1}],equipos=[{team:'Sin equipo',players:1,points:140,correct:1}];
const usuario={nombre:'Ana Prueba',codigo:'1'};

// Estudiante: entrar
let v=vista('EnglishLabLiveStudentView',{0:'LAB-1212'},{usuario});limpio(v,'entrada');assert(v.t.includes('Entrás como Ana Prueba')&&v.t.includes('Entrar a sala'));
const campos=v.nodos.filter(x=>x.tipo==='input');assert.equal(campos.length,1,'solo se pide el código');
assert(campos[0].p.style.width==='100%'&&campos[0].p.style.minWidth===0&&campos[0].p.style.boxSizing==='border-box','el campo empuja la tarjeta');
assert.equal(v.nodos.find(x=>/elive-join-form/.test(x.p.className||'')).p.style.gridTemplateColumns,'minmax(0,1fr)');
assert(/\.elive-join-form\{order:-1\}/.test(codigo),'en teléfono va primero lo que hay que tocar');

// Estudiante: contestar. Estados: 0 código, 1 jugador, 2 adentro, 3 datos
const est=(r,extra)=>vista('EnglishLabLiveStudentView',{0:'LAB-1212',1:'1',2:true,3:{room:{...sala,...r},question:{...q,correct:undefined,explanation:undefined},leaderboard:tabla,team_leaderboard:equipos,my_rank:tabla[0],can_answer:true,stats:{players:3},...extra}},{usuario});
v=est({});limpio(v,'pregunta');assert(v.t.indexOf(q.prompt)>0&&v.t.indexOf(q.prompt)<v.t.indexOf('Marcador'),'la pregunta va antes del marcador');
assert(v.t.includes('Los puntos se suman cuando tu docente cierra la pregunta')&&!v.t.includes('Sin equipo')&&!v.t.includes('Porque sí'));
v=est({round_status:'CLOSED'},{question:q,reveal:true,answer:{answer_value:'op b'}});limpio(v,'respuesta');assert(v.t.includes('Porque sí.'));
v=est({status:'CLOSED',round_status:'CLOSED'},{question:q,reveal:true});limpio(v,'final');assert(v.t.includes('Ganó Ana')&&!v.t.includes(q.prompt));
v=est({status:'CLOSED',round_status:'CLOSED',mode:'TEAMS'},{question:q,reveal:true});assert(v.t.includes('Ganó Ana')&&!v.t.includes('Sin equipo'),'nadie gana como «Sin equipo»');
v=est({round_status:''},{question:null});limpio(v,'espera');assert(v.t.includes('tu docente está por abrir una pregunta'));

// Equipos y empates
const ana={...tabla[0],points:100},luis={cod_estudiante:'2',nombre:'Luis',rank:1,points:100,correct:1,answered:1},cero=x=>({...x,points:0,correct:0});
const azul={team:'Equipo Azul',players:2,points:100,correct:2,rank:1},rojo={team:'Equipo Rojo',players:1,points:50,correct:1,rank:2};
v=est({mode:'TEAMS'},{leaderboard:[{...ana,team:'Equipo Azul'}],team_leaderboard:[azul,rojo],my_rank:{...ana,team:'Equipo Azul'}});limpio(v,'equipos');assert(v.t.indexOf('Equipo Azul')<v.t.indexOf(q.prompt),'arriba dice en qué equipo está');assert(v.t.includes('puntos por jugador')&&v.t.includes('1 jugador ')&&v.t.includes('2 jugadores'));
const fin=(mode,rows,teams)=>est({status:'CLOSED',round_status:'CLOSED',mode},{question:q,reveal:true,leaderboard:rows,team_leaderboard:teams||[],my_rank:rows[0]}).t;
assert(fin('TEAMS',[ana],[azul,rojo]).includes('Ganó Equipo Azul'));assert(fin('TEAMS',[ana],[azul,{...rojo,points:100,rank:1}]).includes('Empate: Equipo Azul y Equipo Rojo'));
assert(fin('INDIVIDUAL',[ana,luis]).includes('Empate: Ana y Luis'));assert(fin('INDIVIDUAL',[1,2,3,4].map(k=>({...ana,cod_estudiante:k}))).includes('Empate de 4 jugadores'));
{const t=fin('INDIVIDUAL',[cero(ana),cero(luis)]);assert(t.includes('Sala terminada')&&!/Ganó|Empate|posición/.test(t),'nadie gana con cero');}
v=est({round_status:'CLOSED'},{question:q,reveal:true});assert(v.t.includes('La rapidez no cuenta'));

// Docente. Estados: 0 cargando, 1 ocupado, 2 error, 3 datos, 4 grupo, 5 juego, 6 modo, 7 unidad, 8 cantidad, 9 creada, 10 sala abierta; después los del control
const datos={grupos:[{code:'B1-KJ18-C1-1127'}],rooms:[sala],question_bank:{total:640,sources:{'Preguntas nuevas (falta revisión docente)':640},missing_exact_combos:0,quality_warnings:0}};
v=vista('EnglishLabLiveTeacherView',{0:false,3:datos,9:sala});limpio(v,'docente');assert(v.t.includes('640 disponibles')&&v.t.includes('26/12 1:05 p. m.')&&v.t.includes('Copiar enlace'));
v=vista('EnglishLabLiveTeacherView',{0:false,3:datos,6:'TEAMS'});limpio(v,'docente equipos');assert(v.t.includes('Dos equipos, Azul y Rojo'));
v=vista('EnglishLabLiveTeacherView',{0:false,3:{...datos,question_bank:{total:639,missing_exact_combos:1}}});assert(v.t.includes('preguntas incompletas'));
const control={room:sala,questions:[q],current_question:q,events:[{event_type:'QUESTION_OPENED',created_at:'2026-12-26 09:07:00'},{event_type:'OTRA_COSA',created_at:''}],leaderboard:tabla,team_leaderboard:equipos,stats:{players:3,answers_current:2}};
v=vista('EnglishLabLiveTeacherView',{0:false,3:datos,10:sala,11:false,14:control});limpio(v,'control');assert(v.t.includes('Pregunta abierta')&&v.t.includes('9:07 a. m.')&&v.t.includes('Cambio en la sala')&&v.t.includes('Cerrar pregunta')&&!v.t.includes('Porque sí'));
v=vista('EnglishLabLiveTeacherView',{0:false,3:datos,10:sala,11:false,14:control,15:true});limpio(v,'proyector');assert(v.t.includes('LAB-1212')&&v.t.includes('Entrá con el enlace que mandó tu docente')&&v.t.includes(q.prompt)&&!v.t.includes('Porque sí'));

// Mensaje que se copia
const msj=codigo.slice(codigo.indexOf('function liveShareText'),codigo.indexOf('async function copyLiveText'));assert(msj.includes('Entrá a la sala con este enlace')&&!/Campus Virtual >/.test(msj));
console.log('OK pantalla de las salas');
