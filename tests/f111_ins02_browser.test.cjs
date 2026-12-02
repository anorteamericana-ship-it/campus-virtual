// INS02: actual JSX with local Chrome, synthetic props and zero network.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),{pathToFileURL}=require('node:url');
const root=process.cwd(),read=n=>fs.readFileSync(n,'utf8'),s=read('src/inscripcion.jsx');
const b=vm.createContext({});vm.runInContext(read('vendor/babel.js'),b);
const compile=x=>b.Babel.transform(x,{presets:['react'],plugins:['transform-block-scoping']}).code;
for(const n of ['src/inscripcion.jsx','src/app.jsx','src/matriculas_admin.jsx','src/ventas_data.jsx'])assert.ok(compile(read(n)));
const stat=[];function t(id,f){f();stat.push({id,pass:true})}
t('F01',()=>{assert.equal((s.match(/const STEPS = \[[\s\S]*?\];/)[0].match(/\['/g)||[]).length,6)});
t('F02',()=>{assert.ok(s.includes("financiamiento:'CONAPE'"));assert.ok(s.includes("beca: becaVigente"));assert.ok(s.includes("const becaVigente = ''"));assert.ok(!s.includes('false && conape'))});
t('F03',()=>{for(const k of ['noveno_aprobado','nivel_academico','ocupacion_actual','estudio_actual','trabajo_actual'])assert.ok(!s.match(/const INS_DRAFT_FIELDS = Object.freeze\(\[[\s\S]*?\]\);/)[0].includes(k))});
t('F04',()=>{for(const k of ['NOVENO_APROBADO','NIVEL_ACADEMICO','OCUPACION_ACTUAL','ESTUDIO_ACTUAL','TRABAJO_ACTUAL']){assert.ok(read('src/ventas_data.jsx').includes(k));assert.ok(read('src/matriculas_admin.jsx').includes(k))}});
t('F05',()=>{assert.ok(read('inscripcion.html').includes('F111INS2027INS02'));assert.ok(s.includes("const r = await insPost('crearInscripcionPublica', payload)"));assert.ok(s.includes('generar_pdf_identidad_conape: true'))});
const app=s.replace('ReactDOM.render(<InscripcionApp/>, document.getElementById(\'root\'));','');assert.notEqual(app,s);
const runtime=`
let stage='cedula', form={...INITIAL_FORM}, transitions=[], requests=[];
const group={codigo:'QA-G',programa:'INA',modalidad:'INTENSIVO',toeic_disponible:true,toeic_monto:137000,estado_cupo:'DISPONIBLE'};
const root=ReactDOM.createRoot(document.getElementById('root'));
window.fetch=async (u,o)=>{const body=JSON.parse(o.body);requests.push(body.fn);if(body.fn==='verificarCedulaInscripcion')return {text:async()=>JSON.stringify({ok:true,puedeContinuar:true})};if(body.fn==='buscarEnPadron')return {text:async()=>JSON.stringify({ok:true,encontrado:false})};throw Error('unexpected fixture request')};
function render(){const props={form,setForm:patch=>{form=typeof patch==='function'?patch(form):{...form,...patch};render()},setStep:x=>transitions.push(x),selectedGroup:group,becas:[],asesores:[],cedulaStatus:null,setCedulaStatus:()=>{},setPadronName:()=>{},padronName:''};
root.render(React.createElement({cedula:CedulaStep,datos:DatosStep,finance:FinanceStep,docs:DocsStep,review:ReviewStep}[stage],props));}
const pause=()=>new Promise(r=>setTimeout(r,35)),must=(v,m)=>{if(!v)throw Error(m)},txt=()=>document.getElementById('root').textContent;
const field=label=>Array.from(document.querySelectorAll('.ins-field')).find(e=>e.textContent.trim().startsWith(label))?.querySelector('input,select,textarea');
const btn=t=>Array.from(document.querySelectorAll('button')).find(b=>b.textContent.trim()===t);
async function click(b){must(b&&!b.disabled,'button unavailable');b.click();await pause()}
async function select(e,v){must(e,'select unavailable');e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}));await pause()}
async function mount(s,p={}){root.render(null);await pause();stage=s;form={...INITIAL_FORM,...p};transitions=[];requests=[];render();await pause()}
const valid={noveno_aprobado:true,nivel_academico:'Noveno año aprobado',ocupacion_actual:'Estudio y trabajo',estudio_actual:'QA STUDY',trabajo_actual:'QA WORK',nombre:'QA STUDENT',correo:'qa@example.test',whatsapp:'88888888',fecha_nac:'2000-01-01',sexo:'F',provincia:'San José',canton:'San José',distrito:'Carmen',direccion:'QA',cedula:'QA-123'};
const results=[];async function test(id,f){try{await f();results.push({id,pass:true})}catch(e){results.push({id,pass:false,error:String(e.message||e)})}}
(async()=>{
 await test('D01',async()=>{await mount('cedula',{cedula:'QA-123'});await click(btn('Verificar y continuar'));must(requests.length===0&&txt().includes('noveno año aprobado'),'eligibility blocked before API')});
 await test('D02',async()=>{await mount('cedula',{cedula:'QA-123',noveno_aprobado:true});await click(btn('Verificar y continuar'));must(requests.join(',')==='verificarCedulaInscripcion,buscarEnPadron'&&transitions[0]===1,'eligible verification')});
 await test('D03',async()=>{await mount('datos',valid);must(field('¿Qué estás estudiando?')&&field('¿En qué trabajás actualmente?'),'both fields');await select(field('¿Cuál es tu ocupación actual?'),'Estudio');must(field('¿Qué estás estudiando?')&&!field('¿En qué trabajás actualmente?')&&form.trabajo_actual==='','study only');await select(field('¿Cuál es tu ocupación actual?'),'Trabajo');must(!field('¿Qué estás estudiando?')&&field('¿En qué trabajás actualmente?')&&form.estudio_actual==='','work only');await select(field('¿Cuál es tu ocupación actual?'),'Buscando empleo');must(!field('¿Qué estás estudiando?')&&!field('¿En qué trabajás actualmente?'),'no details')});
 await test('D04',async()=>{await mount('datos',{...valid,estudio_actual:''});await click(btn('Continuar'));must(transitions.length===0&&txt().includes('Indicá qué estás estudiando'),'required detail')});
 await test('D05',async()=>{await mount('datos',valid);await click(btn('Continuar'));must(transitions[0]===3,'profile accepted')});
 await test('D06',async()=>{await mount('finance',{...valid,como_entero:'Google',conocimientos_previos:'QA'});must(txt().includes('disponibilidad presupuestaria')&&txt().includes('Única modalidad de pago')&&!txt().includes('Beca Impacta')&&txt().includes('No solicito equipo'),'CONAPE only');await click(btn('Continuar'));must(transitions[0]===4,'no scholarship needed')});
 await test('D07',async()=>{await mount('finance',{...valid,conape_equipo:'LAPTOP_319'});await click(btn('No solicito equipo'));must(form.conape_equipo==='NINGUNO','optional equipment reset');must(conapeToeicAmount({...group,toeic_disponible:false},form)===0,'no fallback TOEIC')});
 await test('D08',async()=>{await mount('docs',valid);must(txt().includes('No se acepta sexto grado')&&txt().includes('noveno año aprobado o superior'),'documents text');await click(btn('Ver resumen'));must(transitions.length===0,'docs required')});
 await test('D09',async()=>{await mount('review',{...valid,foto_ced_frente:'QA',foto_ced_dorso:'QA',foto_titulo:'QA'});must(txt().includes('QA STUDY')&&txt().includes('QA WORK')&&txt().includes('Noveno año aprobado')&&!txt().includes('Beca Impacta'),'review profile')});
 document.getElementById('result').textContent=JSON.stringify({total:results.length,pass:results.filter(x=>x.pass).length,results});
})().catch(e=>document.getElementById('result').textContent=JSON.stringify({fatal:String(e)}));
`;
const browser=process.argv[2],out=process.argv[3],id='ins02-'+process.pid+'-'+Date.now(),html=path.join(out,id+'.html'),profile=path.join(out,id+'-profile');
const esc=x=>x.replace(/<\/script/gi,'<\\/script');
fs.writeFileSync(html,'<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\' file:; style-src \'unsafe-inline\'; connect-src \'none\'; img-src data: file:"><div id="root"></div><pre id="result">PENDING</pre><script src="'+pathToFileURL(path.join(root,'vendor/react.js')).href+'"></script><script src="'+pathToFileURL(path.join(root,'vendor/react-dom.js')).href+'"></script><script>'+esc(compile(app)+'\n'+runtime)+'</script>',{flag:'wx'});
const proc=spawnSync(browser,['--headless','--disable-gpu','--no-first-run','--disable-background-networking','--disable-sync','--no-default-browser-check','--host-resolver-rules=MAP * ~NOTFOUND','--user-data-dir='+profile,'--virtual-time-budget=16000','--dump-dom',pathToFileURL(html).href],{encoding:'utf8',timeout:60000,maxBuffer:4*1024*1024,windowsHide:true});
const m=(proc.stdout||'').match(/<pre id="result">([\s\S]*?)<\/pre>/);
if(!m||m[1]==='PENDING'){console.log(JSON.stringify({static:stat,compiled:4,browserStatus:proc.status,error:proc.error?.message,stderr:(proc.stderr||'').slice(-500)}));process.exit(1)}
const result=JSON.parse(m[1].replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"'));
console.log(JSON.stringify({static:stat,compiled:4,browser:result,total:stat.length+result.total,pass:stat.length+result.pass,productionWrites:0}));
if(result.pass!==result.total||result.total!==9)process.exitCode=1;
