// COORD58: compile changed sources and exercise real React DOM using only synthetic responses.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url');
const root=path.join(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,'src',n),'utf8');
const b=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(root,'vendor/babel.js'),'utf8'),b);
const compile=s=>b.Babel.transform(s,{presets:['react'],plugins:['transform-block-scoping']}).code;
const names=['app.jsx','admin_students.jsx','docente_operativo.jsx','teacher_views.jsx','social_skill_docente_f111.jsx'];
for(const n of names)assert.ok(compile(read(n)));
const app=read('app.jsx'),admin=read('admin_students.jsx'),doc=read('docente_operativo.jsx'),teacher=read('teacher_views.jsx'),common=read('social_skill_docente_f111.jsx');
const staticResults=[];
function test(id,f){f();staticResults.push({id,pass:true})}
test('T01',()=>{for(const k of ['teacher_views','vista_docente','docente_operativo','admin_students','calendario_grupo','buscador'])assert.ok(app.includes(k+": ['src/social_skill_docente_f111.jsx?v=F111COORD58'"))});
test('T02',()=>assert.ok(admin.includes("SocialSkillScopedF111 grupo={grupoActual} nivel={nivelActivo} codigo={codigoEst}")));
test('T03',()=>assert.ok(doc.includes("SocialSkillScopedF111 grupo={grupo} nivel={nivel}")));
test('T04',()=>assert.ok(teacher.includes("SocialSkillScopedF111 grupo={codGrupo} nivel={socialNivel}")));
test('T05',()=>{for(const s of [admin,doc,teacher])assert.ok(s.includes("F111_SOCIALSKILL_V2_CANDIDATE_ENABLED===true&&['SOCIAL','SOCIAL_SKILL','S1'].includes("))});
test('T06',()=>assert.ok(admin.includes("tipoEval!=='SOCIAL'&&(!r ||")));
test('T07',()=>{assert.ok(admin.includes("filter(o=>!socialV2||o[0]!=='SOCIAL')"));assert.ok(doc.includes("filter(c=>!socialV2||c.id!=='SOCIAL_SKILL')"));assert.ok(teacher.includes("filter(ev=>!socialV2||ev.key!=='SOCIAL')"))});
test('T08',()=>assert.ok(common.includes("key={fixed?JSON.stringify([fixed.grupo,fixed.nivel,fixed.codigo])")));
const i=admin.indexOf('function TabNotasPanel('),j=admin.indexOf('\n}',i)+2;assert.ok(i>=0&&j>i);
const browser=process.argv[2],outdir=process.argv[3];assert.ok(browser&&outdir,'browser and isolated QA directory required');
const suffix='coord58-'+process.pid+'-'+Date.now(),html=path.join(outdir,suffix+'.html'),profile=path.join(outdir,suffix+'-profile');
const runtime=`
const root=ReactDOM.createRoot(document.getElementById('root'));
${admin.split('\n').filter(l=>/^const NIVEL_(COLOR|LABEL|ORDER)_P\s*=/.test(l)).join('\n')}
const qaProps={niveles:{B1:{grupo:'QA-G',estatus:'CA'}},nivelActivo:'B1',est:{codigo:'QA-A'},detalle:{}};
let calls=[],publishMode='ok',serverState='BORRADOR';
window.confirm=()=>true;
function postAdminStudents(fn,payload){calls.push({fn,payload});return Promise.resolve({ok:true,componentes:{}})}
function adminStudentsSafeUserError(e){return String(e)}
function postCampusData(fn,payload){
 calls.push({fn,payload});
 if(payload.modo==='padron')return Promise.resolve({ok:true,estudiantes:[{code:'QA-A',estatus:'CA',name:'QA A'},{code:'QA-B',estatus:'APR',name:'QA B'},{code:'QA-C',estatus:'RI',name:'QA C'}]});
 if(fn==='socialSkillConsultarF111')return Promise.resolve({ok:true,estado:serverState,esquema_preparado:true,requiere_conciliacion:false,puedeGuardar:true,puedePublicar:true,borrador:{event_id:'D1',puntos:0,comentario:'QA'},nota_oficial:null});
 if(fn==='socialSkillPublicarF111')return Promise.resolve(publishMode==='ok'?{ok:true,estado:'CONFIRMADA',puntos:0}:{ok:false,error:'red_o_tiempo_agotado'});
 throw Error('unexpected fixture route '+fn);
}
const results=[],pause=()=>new Promise(r=>setTimeout(r,30)),must=(x,m)=>{if(!x)throw Error(m)};
const section=()=>document.querySelector('[aria-label="Evaluación Social Skill"]');
const button=(txt,host=section())=>Array.from(host.querySelectorAll('button')).find(b=>b.textContent.trim()===txt);
async function click(b){must(b&&!b.disabled,'missing/disabled button');b.click();await pause()}
async function mount(props,flag,kind='scoped'){
 window.F111_SOCIALSKILL_V2_CANDIDATE_ENABLED=flag;
 ReactDOM.flushSync(()=>root.render(null));await pause();calls=[];
 ReactDOM.flushSync(()=>root.render(kind==='admin'?React.createElement(TabNotasPanel,props):React.createElement(SocialSkillScopedF111,props)));await pause();
}
async function open(){await click(section().querySelector('button'));await click(button('Cargar estudiantes'));}
async function choose(code){const e=section().querySelectorAll('select')[1];must(e,'student selector');e.value=code;e.dispatchEvent(new Event('change',{bubbles:true}));await pause();}
async function check(id,f){try{await f();results.push({id,pass:true})}catch(e){results.push({id,pass:false,error:String(e.message||e)})}}
(async()=>{
 await check('D01',async()=>{await mount({grupo:'QA-G',nivel:'B1'},false);must(!section()&&calls.length===0,'gate off')});
 await check('D02',async()=>{await mount({grupo:'QA-G',nivel:'UNKNOWN'},true);must(!section()&&calls.length===0,'invalid scope')});
 await check('D03',async()=>{await mount(qaProps,false,'admin');must(!section()&&document.querySelector('option[value="SOCIAL"]'),'legacy option preserved');must(!calls.some(x=>x.fn.startsWith('socialSkill')),'no social requests')});
 await check('D04',async()=>{await mount(qaProps,true,'admin');must(section()&&!document.querySelector('option[value="SOCIAL"]'),'admin mount and legacy option hidden');must(!calls.some(x=>x.fn.startsWith('socialSkill')),'no automatic requests')});
 await check('D05',async()=>{await open();const selects=section().querySelectorAll('select');must(selects[0].disabled&&selects[0].value==='QA-G|B1','locked scope');must(Array.from(selects[1].options).map(o=>o.value).join(',')===',QA-A','admin roster restricted');await choose('QA-A');must(section().querySelector('input').value==='0','zero displayed')});
 await check('D06',async()=>{await click(button('Confirmar nota oficial'));const p=calls.filter(x=>x.fn==='socialSkillPublicarF111');must(p.length===1&&p[0].payload.cod_estudiante==='QA-A'&&p[0].payload.borrador_event_id==='D1'&&p[0].payload.confirmar===true,'exact publish');must(button('Confirmar nota oficial').disabled&&section().textContent.includes('0/10'),'confirmed no duplicate')});
 await check('D07',async()=>{await mount({grupo:'QA-G',nivel:'B1'},true);await open();must(Array.from(section().querySelectorAll('select')[1].options).map(o=>o.value).join(',')===',QA-A,QA-B','CA/APR, exclude RI');await choose('QA-A');publishMode='uncertain';await click(button('Confirmar nota oficial'));must(button('Confirmar nota oficial').disabled&&button('Guardar borrador').disabled&&section().textContent.includes('Publicación no verificada'),'uncertainty blocked');must(calls.filter(x=>x.fn==='socialSkillPublicarF111').length===1,'no retry')});
 await check('D08',async()=>{let before=calls.length;ReactDOM.flushSync(()=>root.render(React.createElement(SocialSkillScopedF111,{grupo:'QA-G2',nivel:'B2'})));await pause();must(section()&&section().querySelectorAll('select').length===0&&calls.length===before,'scope changed resets state without requests')});
 document.getElementById('result').textContent=JSON.stringify({total:results.length,pass:results.filter(x=>x.pass).length,results});
})().catch(e=>document.getElementById('result').textContent=JSON.stringify({fatal:String(e)}));
`;
const esc=s=>s.replace(/<\/script/gi,'<\\/script');
const js=compile(common)+'\n'+compile(admin.slice(i,j))+'\n'+runtime;
const markup='<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\' \'unsafe-eval\' file:; style-src \'unsafe-inline\'; connect-src \'none\'; img-src \'none\'"></head><body><div id="root"></div><pre id="result">PENDING</pre><script src="'+pathToFileURL(path.join(root,'vendor/react.js')).href+'"></script><script src="'+pathToFileURL(path.join(root,'vendor/react-dom.js')).href+'"></script><script>'+esc(js)+'</script></body></html>';
fs.writeFileSync(html,markup,{flag:'wx'});
const proc=spawnSync(browser,['--headless','--disable-gpu','--no-first-run','--disable-background-networking','--disable-sync','--no-default-browser-check','--host-resolver-rules=MAP * ~NOTFOUND','--user-data-dir='+profile,'--virtual-time-budget=15000','--dump-dom',pathToFileURL(html).href],{encoding:'utf8',timeout:60000,maxBuffer:4*1024*1024,windowsHide:true});
const m=(proc.stdout||'').match(/<pre id="result">([\s\S]*?)<\/pre>/);
if(!m||m[1]==='PENDING'){console.log(JSON.stringify({static:staticResults,compiled:5,browserStatus:proc.status,error:proc.error?.message,dom:(proc.stdout||'').slice(-500),stderr:(proc.stderr||'').slice(-500)}));process.exit(1)}
const result=JSON.parse(m[1].replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"'));
console.log(JSON.stringify({static:staticResults,compiled:5,browser:result,total:staticResults.length+result.total,pass:staticResults.length+result.pass,productionWrites:0}));
if(result.pass!==result.total||result.total!==8)process.exitCode=1;
