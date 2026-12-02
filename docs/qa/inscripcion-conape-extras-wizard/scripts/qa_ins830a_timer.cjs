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
 browser=await puppeteer.launch({executablePath:chrome,headless:true,args:['--disable-background-networking','--disable-sync','--host-resolver-rules=MAP * ~NOTFOUND','--no-first-run'],userDataDir:path.join(root,'INS830A_TIMER_BROWSER')});
 try{
 await Promise.all([
 scenario('verify timeout',['T01'],async()=>{const a=await newPage(),p=a.p;await fill(p,'#inscripcion-form input[autocomplete="off"]','900000101');await checkBoxes(p,[0]);await p.evaluate(()=>window.__mock.verifyDelay=100000);const start=Date.now();await p.click('.ins-actions .primary');await p.waitForFunction(()=>document.querySelector('.ins-alert.error')?.innerText.includes('El servicio tardó demasiado'),{timeout:52000});const ms=Date.now()-start;rec('T01',ms>=44000&&ms<52000&&!(await p.$eval('#inscripcion-form input[autocomplete="off"]',x=>x.disabled)),{ms});await close(a);}),
 scenario('submit timeout',['T02'],async()=>{const a=await finance(),p=a.p;await review(p);await p.evaluate(()=>window.__mock.submitDelay=100000);const start=Date.now();await clickText(p,'Enviar solicitud');await p.waitForFunction(()=>document.querySelector('.ins-alert.error')?.innerText.includes('El servicio tardó demasiado'),{timeout:98000});const ms=Date.now()-start;rec('T02',ms>=89000&&ms<98000&&await p.evaluate(()=>window.__mock.calls.filter(x=>x==='crearInscripcionPublica').length)===1,{ms});await close(a);})
 ]);
 }finally{await browser.close();}
 const out={suite:'real wall-time AbortController in Chrome, delayed mock 100 seconds, no external request',total:results.length,pass:results.filter(x=>x.status==='PASS').length,fail:results.filter(x=>x.status==='FAIL').length,results,errors};fs.writeFileSync(path.join(root,'INS830A_TIMER_RESULT.json'),JSON.stringify(out,null,2));console.log(JSON.stringify(out));
})().catch(e=>{console.log(String(e.stack||e));process.exitCode=1});
