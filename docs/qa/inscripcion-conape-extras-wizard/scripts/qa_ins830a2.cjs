const fs=require('fs'),path=require('path'),puppeteer=require(process.env.INS_PUPPETEER_MODULE||'puppeteer'),{pathToFileURL}=require('url');
const root=path.resolve(process.env.INS_QA_OUT||path.join(require('os').tmpdir(),'campus-ins830-a2-qa')),chrome=process.env.INS_CHROME||puppeteer.executablePath();
const results=[],errors=[],captures=[],DATOS={nombre:'PERSONA PRUEBA',correo:'prueba@example.test',whatsapp:'88888888',fecha_nac:'1990-01-01',sexo:'F',provincia:'San José',canton:'Escazú',distrito:'Central',direccion:'Dirección ficticia',como_entero:'Google',conocimientos_previos:'Nunca he llevado un curso o practicado el ingles'};
const FOTOS={foto_ced_frente:'data:image/jpeg;base64,/9j/AA==',foto_ced_dorso:'data:image/jpeg;base64,/9j/AA==',foto_titulo:'data:image/jpeg;base64,/9j/AA=='};
const G1='B1-LM18-C1-0127',G2='B1-KJ18-C1-0227';
const pause=ms=>new Promise(r=>setTimeout(r,ms));
function rec(id,ok,observed=''){results.push({id,status:ok?'PASS':'FAIL',observed});console.log((ok?'PASS ':'FAIL ')+id+' '+JSON.stringify(observed));}
async function scenario(name,ids,fn){try{await fn();}catch(e){errors.push({name,error:String(e.stack||e).slice(0,1500)});for(const id of ids)if(!results.some(r=>r.id===id))results.push({id,status:'FAIL',observed:'scenario '+name+': '+e.message});console.log('SCENARIO '+name+' '+e.message);}}
let browser;
async function newPage(mode='on',width=1280,height=900,storage=null){
 const ctx=await browser.createBrowserContext(),p=await ctx.newPage();
 await p.setViewport({width,height,deviceScaleFactor:1});await p.setRequestInterception(true);p.on('request',r=>{if(/^(file:|data:|blob:)/.test(r.url()))r.continue().catch(()=>{});else r.abort().catch(()=>{});});
 if(storage)await p.evaluateOnNewDocument(v=>{try{localStorage.setItem('anorteam_inscripcion_ip5_draft',JSON.stringify(v))}catch(e){}},storage);
 await p.goto(pathToFileURL(path.join(root,mode==='on'?'INS830A_ON.html':'INS830A_OFF.html')).href);
 await p.waitForSelector('#inscripcion-form',{timeout:12000});
 await p.evaluate(()=>document.documentElement.style.scrollBehavior='auto');return {ctx,p};
}
async function form(p){return p.evaluate(()=>window.__insTest.getForm());}
async function set(p,patch){await p.evaluate(v=>window.__insTest.setForm(v),patch);await pause(100);}
async function step(p,n){await p.waitForFunction(x=>window.__insTest.getStep()===x,{},n);}
async function jump(p,n){await p.evaluate(x=>window.__insTest.setStep(x),n);await step(p,n);await pause(100);}
async function text(p,selector='body'){return p.$eval(selector,x=>x.innerText);}
async function clickText(p,label,selector='button'){const found=await p.evaluateHandle((s,t)=>[...document.querySelectorAll(s)].find(b=>b.innerText.trim()===t),selector,label);const el=found.asElement();if(!el)throw Error('missing button '+label);await el.click();await pause(100);}
async function choose(p,label){const handle=await p.evaluateHandle(t=>[...document.querySelectorAll('.ins-conape-choice')].find(x=>x.innerText.includes(t)),label);const el=handle.asElement();if(!el)throw Error('missing option '+label);await el.evaluate(x=>x.scrollIntoView({block:'center',behavior:'instant'}));await pause(100);await el.click();await pause(100);}
async function next(p){await p.click('.ins-conape-nav .ins-btn.primary');await pause(120);}
async function checkBoxes(p,indices=[0,1,2]){const boxes=await p.$$('.ins-requirement input[type=checkbox]');for(const i of indices){if(!await boxes[i].evaluate(x=>x.checked))await boxes[i].click();}await pause(100);}
async function fill(p,selector,value){await p.$eval(selector,(x,v)=>{const proto=x.tagName==='SELECT'?HTMLSelectElement.prototype:x.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(x,v);x.dispatchEvent(new Event(x.tagName==='SELECT'?'change':'input',{bubbles:true}));},value);await pause(100);}
async function step1(p,ced='900000101',indices=[0,1,2],type='CEDULA_NACIONAL'){if(type!=='CEDULA_NACIONAL')await p.select('#inscripcion-form select',type);await fill(p,'#inscripcion-form input[autocomplete="off"]',ced);await checkBoxes(p,indices);await clickText(p,'Verificar y continuar');await step(p,1);}
async function group(p,code=G1,go=true){const course=await p.$$('.ins-course-card');if(!await p.$('.ins-group-card'))await course[0].click();await p.waitForSelector('.ins-group-card');const handle=await p.evaluateHandle(t=>[...document.querySelectorAll('.ins-group-card')].find(x=>x.innerText.includes(t)),code);if(!handle.asElement())throw Error('group missing '+code);await handle.asElement().click();await pause(100);if(go){await p.click('.ins-selected-box button');await step(p,2);}}
async function profile(p){await set(p,DATOS);await clickText(p,'Continuar','.ins-actions button');await step(p,3);}
async function finance(mode='on',width=1280,height=900,code=G1,indices=[0,1,2]){const a=await newPage(mode,width,height);await step1(a.p,'900000101',indices);await group(a.p,code);await profile(a.p);return a;}
async function openConape(p){await p.$eval('.conape-pay',x=>x.scrollIntoView({block:'center',behavior:'instant'}));await pause(150);const hit=await p.$eval('.conape-pay',b=>{const r=b.getBoundingClientRect();return b.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));});if(!hit)throw Error('CONAPE button not hittable');await p.click('.conape-pay');await p.waitForSelector('.ins-conape-choice',{timeout:4000});}
async function conape(p,labels=['Plan Premium','40','Sí, incluir TOEIC']){await openConape(p);for(const l of labels){await choose(p,l);await next(p);}}
async function review(p,con=true){if(con)await conape(p);else await p.click('.ins-beca-card');await set(p,FOTOS);await clickText(p,'Continuar','.ins-actions button');await step(p,4);await clickText(p,'Ver resumen');await step(p,5);}
async function submit(p){await clickText(p,'Enviar solicitud');await pause(400);}
async function getPayload(p){return p.evaluate(()=>window.__mock.payloads[0]||{});}
async function close(a){await a.ctx.close();}
(async()=>{
 browser=await puppeteer.launch({executablePath:chrome,headless:true,args:['--disable-background-networking','--disable-sync','--host-resolver-rules=MAP * ~NOTFOUND','--no-first-run'],userDataDir:path.join(root,'INS830A2_BROWSER')});
 const expected=['A2-1','A2-2-cancel','A2-2-confirm','A2-3-hyphen','A2-3-space','A2-3-parens','A2-3-cr','A2-3-intl','A2-3-invalid','A2-4-cedula','A2-4-passport','A2-5-dimex','A2-5-invalid','A2-6'];
 const idInput='#inscripcion-form input[autocomplete="off"]';
 const saved={...DATOS,...FOTOS,tutor_nombre:'ENCARGADO FICTICIO',tutor_cedula:'900000201',tutor_tel:'88888888'};
 const intact=f=>Object.keys(saved).every(k=>f[k]===saved[k]);
 const mockCount=p=>p.evaluate(()=>window.__mock.calls.filter(x=>x==='verificarCedulaInscripcion').length);
 const warning='Esta identificación es distinta a la que ya verificaste. Si continuás, se borrarán los datos y documentos cargados.';
 try{
 await scenario('A2-1',['A2-1'],async()=>{const a=await finance(),p=a.p;await set(p,saved);await jump(p,0);await fill(p,idInput,'90000010');const first=intact(await form(p));await fill(p,idInput,'900000101');const second=intact(await form(p));await checkBoxes(p);await clickText(p,'Verificar y continuar');await step(p,1);rec('A2-1',first&&second&&intact(await form(p))&&!(await text(p)).includes(warning),{afterDelete:first,afterRetype:second});await close(a);});
 await scenario('A2-2',['A2-2-cancel','A2-2-confirm'],async()=>{const a=await finance(),p=a.p;await set(p,saved);await jump(p,0);await fill(p,idInput,'900000109');await checkBoxes(p);const n=await mockCount(p);await clickText(p,'Verificar y continuar');const alerted=(await text(p)).includes(warning);await clickText(p,'Cancelar');rec('A2-2-cancel',alerted&&intact(await form(p))&&await p.evaluate(()=>window.__insTest.getStep())===0&&await mockCount(p)===n);await clickText(p,'Verificar y continuar');await clickText(p,'Sí, borrar y continuar');await step(p,1);const f=await form(p);rec('A2-2-confirm',f.cedula==='900000109'&&Object.keys(saved).filter(k=>!['nombre','como_entero','conocimientos_previos'].includes(k)).every(k=>!f[k])&&await mockCount(p)===n+1&&f.nombre==='PERSONA FICTICIA DEMO',{cedula:f.cedula,photosCleared:!f.foto_ced_frente&&!f.foto_ced_dorso&&!f.foto_titulo});await close(a);});
 const cases=[['hyphen','8888-8888','88888888'],['space','8888 8888','88888888'],['parens','(8888) 8888','88888888'],['cr','+506 8888 8888','88888888'],['intl','+1 305 555 0101','13055550101'],['invalid','12',null]];
 await scenario('A2-3',cases.map(x=>'A2-3-'+x[0]),async()=>{const a=await finance('off'),p=a.p;await p.evaluate(()=>window.__mock.submitKind='grupo_cerrado');await p.click('.ins-beca-card');await set(p,FOTOS);
 for(const [id,input,want] of cases){await jump(p,2);await fill(p,'input[autocomplete="tel"]',input);await clickText(p,'Continuar','.ins-actions button');await pause(150);
 if(!want){rec('A2-3-'+id,await p.evaluate(()=>window.__insTest.getStep())===2&&(await text(p)).includes('WhatsApp válido'));continue;}
 await step(p,3);await clickText(p,'Continuar','.ins-actions button');await step(p,4);await clickText(p,'Ver resumen');await step(p,5);const count=await p.evaluate(()=>window.__mock.payloads.length);await submit(p);const pl=await p.evaluate(()=>window.__mock.payloads.at(-1));rec('A2-3-'+id,await p.evaluate(()=>window.__mock.payloads.length)===count+1&&pl.whatsapp===want,{input,actual:pl.whatsapp,expected:want});
 }await close(a);});
 await scenario('A2-4',['A2-4-cedula','A2-4-passport'],async()=>{for(const [type,input,want,id] of [['CEDULA_NACIONAL','1-0234-0567','102340567','cedula'],['PASAPORTE','ab-123 456','AB123456','passport']]){const a=await newPage(),p=a.p;if(type!=='CEDULA_NACIONAL')await p.select('#inscripcion-form select',type);await fill(p,idInput,input);const f=await form(p);await checkBoxes(p);await clickText(p,'Verificar y continuar');await step(p,1);const st=await p.evaluate(()=>window.__insTest.getCedulaStatus());rec('A2-4-'+id,f.cedula===want&&st.verifiedKey===type+':'+want,{normalized:f.cedula});await close(a);}});
 await scenario('A2-5',['A2-5-dimex','A2-5-invalid'],async()=>{const a=await newPage(),p=a.p;await step1(p);await group(p);await set(p,{...DATOS,fecha_nac:'2012-05-01',tutor_nombre:'ENCARGADO FICTICIO',tutor_cedula:'12',tutor_tel:'+506 8888 8888'});await p.click('.ins-requirement input');await clickText(p,'Continuar','.ins-actions button');rec('A2-5-invalid',await p.evaluate(()=>window.__insTest.getStep())===2&&(await text(p)).includes('datos válidos del encargado'));await set(p,{tutor_cedula:'900000000012'});await p.click('.ins-requirement input');await clickText(p,'Continuar','.ins-actions button');await step(p,3);rec('A2-5-dimex',(await form(p)).es_menor&&await p.evaluate(()=>window.__insTest.getStep())===3);await close(a);});
 await scenario('A2-6',['A2-6'],async()=>{const a=await finance(),p=a.p;await p.evaluate(()=>window.__mock.submitKind={ok:false,error:'Grupo X lleno de reservas (1.5× cupo)…',estado_cupo:'LISTA_ESPERA'});await review(p);await submit(p);rec('A2-6',(await text(p,'.ins-alert.error')).includes('lista de espera'));await close(a);});
 }finally{await browser.close();}
 for(const id of expected)if(!results.some(x=>x.id===id))results.push({id,status:'FAIL',observed:'missing'});
 const out={suite:'A2 six cases with fixed 14 subcontrols; real Chrome / mock transport',expected:expected.length,total:results.length,pass:results.filter(x=>x.status==='PASS').length,fail:results.filter(x=>x.status==='FAIL').length,results,errors};
 fs.writeFileSync(path.join(root,'INS830A2_RESULT.json'),JSON.stringify(out,null,2));console.log(JSON.stringify(out));if(out.fail)process.exitCode=1;
})().catch(e=>{console.log(String(e.stack||e));process.exitCode=1});
