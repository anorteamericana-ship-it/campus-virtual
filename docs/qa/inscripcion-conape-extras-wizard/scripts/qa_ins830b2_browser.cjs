const fs=require('fs'),path=require('path'),puppeteer=require(process.env.INS_PUPPETEER_MODULE||'puppeteer'),{pathToFileURL}=require('url');
const root=path.resolve(process.env.INS_QA_OUT||path.join(require('os').tmpdir(),'campus-ins830-b2-qa')),chrome=process.env.INS_CHROME||puppeteer.executablePath();
const results=[],errors=[],captures=[],DATOS={nombre:'PERSONA PRUEBA',correo:'prueba@example.test',whatsapp:'88888888',fecha_nac:'1990-01-01',sexo:'F',provincia:'San José',canton:'Escazú',distrito:'Central',direccion:'Dirección ficticia',como_entero:'Google',conocimientos_previos:'Nunca he llevado un curso o practicado el ingles'};
const FOTOS={foto_ced_frente:'data:image/jpeg;base64,/9j/AA==',foto_ced_dorso:'data:image/jpeg;base64,/9j/AA==',foto_titulo:'data:image/jpeg;base64,/9j/AA=='};
const G1='B1-LM18-C1-0127',G2='B1-KJ18-C1-0227';
const pause=ms=>new Promise(r=>setTimeout(r,ms));
function rec(id,ok,observed=''){results.push({id,status:ok?'PASS':'FAIL',observed});console.log((ok?'PASS ':'FAIL ')+id+' '+JSON.stringify(observed));}
async function scenario(name,ids,fn){try{await fn();}catch(e){errors.push({name,error:String(e.stack||e).slice(0,1500)});for(const id of ids)if(!results.some(r=>r.id===id))results.push({id,status:'FAIL',observed:'scenario '+name+': '+e.message});console.log('SCENARIO '+name+' '+e.message);}}
let browser;
async function newPage(mode='on',width=1280,height=900,storage=null,query=''){
 const ctx=await browser.createBrowserContext(),p=await ctx.newPage();
 await p.setViewport({width,height,deviceScaleFactor:1});await p.setRequestInterception(true);p.on('request',r=>{if(/^(file:|data:|blob:)/.test(r.url()))r.continue().catch(()=>{});else r.abort().catch(()=>{});});
 if(storage)await p.evaluateOnNewDocument(v=>{try{localStorage.setItem('anorteam_inscripcion_ip5_draft',JSON.stringify(v))}catch(e){}},storage);
 await p.goto(pathToFileURL(path.join(root,mode==='on'?'INS830B2_ON.html':'INS830B2_OFF.html')).href+query);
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

const {runRaw}=require(process.env.INS_B1_BE_TEST);
async function start(query=''){const a=await newPage('off',1280,900,null,query);await step1(a.p);await group(a.p);await profile(a.p);return a;}
async function bridge(p,options){const h=[];await p.exposeFunction('__b1Writer',body=>{const x=runRaw(body,options());h.push(x);return x.result;});return h;}
async function ownReview(p){await set(p,FOTOS);await clickText(p,'Continuar','.ins-actions button');await step(p,4);await clickText(p,'Ver resumen');await step(p,5);}
async function accept(p){const handle=await p.evaluateHandle(()=>[...document.querySelectorAll('label')].find(x=>x.innerText.includes('Acepto continuar sin beca'))?.querySelector('input'));if(!handle.asElement())throw Error('ordinary checkbox missing');await handle.asElement().click();await pause(120);}
async function checkbox(p){return p.evaluate(()=>[...document.querySelectorAll('label')].find(x=>x.innerText.includes('Acepto continuar sin beca'))?.querySelector('input')?.checked);}
(async()=>{
 browser=await puppeteer.launch({executablePath:chrome,headless:true,args:['--disable-background-networking','--disable-sync','--host-resolver-rules=MAP * ~NOTFOUND','--no-first-run'],userDataDir:path.join(root,'INS830B2_BROWSER')});
 try{
 await scenario('ordinary exhausted',['FE-B2-01','FE-B2-02','FE-B2-03','FE-B2-04','FE-B2-05','FE-B2-06'],async()=>{const a=await start('?agotada'),p=a.p,h=await bridge(p,()=>({used:20}));
 const txt=await text(p);rec('FE-B2-01',txt.includes('Beca Impacta sin cupos disponibles')&&txt.includes('Matrícula ordinaria')&&txt.replace(/[\s.,]/g,'').includes('89000')&&txt.replace(/[\s.,]/g,'').includes('20000')&&await checkbox(p)===false);
 await clickText(p,'Continuar','.ins-actions button');rec('FE-B2-02',await p.evaluate(()=>window.__insTest.getStep())===3&&(await text(p)).includes('aceptación de la tarifa ordinaria'));
 await accept(p);const f=await form(p);rec('FE-B2-03',f.tarifa_ordinaria_aceptada?.cuota===89000&&f.tarifa_ordinaria_aceptada.matricula===20000&&f.tarifa_ordinaria_aceptada.aceptada===true&&!f.beca);
 await ownReview(p);rec('FE-B2-04',(await text(p)).includes('Aceptada expresamente')&&(await text(p)).includes('Mensualidad ordinaria'));
 await submit(p);const r=h[0],pl=await getPayload(p);rec('FE-B2-05',h.length===1&&r.result.ok&&r.evidence.evento.finanzas.tarifa_ordinaria_aceptada&&r.row.BECA===''&&r.row.BECA_ESTADO===''&&pl.tarifa_ordinaria_aceptada.cuota===89000&&!r.writes.includes('cell:CONFIG_BECAS'));
 rec('FE-B2-06',!await p.$('#inscripcion-form button.ins-btn.primary')||!(await text(p)).includes('Enviar solicitud'));await close(a);});
 await scenario('exhaustion race',['FE-B2-07','FE-B2-08','FE-B2-09','FE-B2-10'],async()=>{const a=await start(),p=a.p,h=await bridge(p,()=>({used:20}));await p.click('.ins-beca-card');await ownReview(p);
 await p.evaluate(()=>{window.__mock.becas=window.__mock.becas.map(b=>({...b,cupo_disponible:0,disponible:false}));});await submit(p);await step(p,3);await p.waitForFunction(()=>document.body.innerText.includes('Acepto continuar sin beca'));
 rec('FE-B2-07',h.length===1&&!h[0].result.ok&&h[0].result.error==='beca_sin_cupo'&&h[0].writes.length===0);
 rec('FE-B2-08',await checkbox(p)===false&&!(await form(p)).beca&&(await form(p)).foto_titulo===FOTOS.foto_titulo);
 await clickText(p,'Continuar','.ins-actions button');rec('FE-B2-09',await p.evaluate(()=>window.__insTest.getStep())===3&&h.length===1);
 await accept(p);await ownReview(p);await submit(p);rec('FE-B2-10',h.length===2&&h[1].result.ok&&h[1].evidence.evento.finanzas.tarifa_ordinaria_aceptada===true);await close(a);});
 await scenario('price refresh',['FE-B2-11','FE-B2-12','FE-B2-13'],async()=>{const a=await start('?agotada'),p=a.p;await accept(p);await p.evaluate(()=>{window.__mock.groups=window.__mock.groups.map(g=>g.codigo==='B1-LM18-C1-0127'?{...g,precio_cuota:91000}:g);});
 await clickText(p,'Actualizar opciones de pago');await p.waitForFunction(()=>window.__insTest.getGroup()?.precio_cuota===91000);rec('FE-B2-11',await checkbox(p)===false&&!(await form(p)).tarifa_ordinaria_aceptada);
 await accept(p);rec('FE-B2-12',(await form(p)).tarifa_ordinaria_aceptada.cuota===91000);
 await set(p,{grupo_tentativo:'B1-KJ18-C1-0227'});rec('FE-B2-13',!(await form(p)).tarifa_ordinaria_aceptada);await close(a);});
 await scenario('unknown scholarship and version',['FE-B2-14','FE-B2-15','FE-B2-16'],async()=>{let a=await start('?sinconfig'),p=a.p;rec('FE-B2-14',await checkbox(p)===undefined&&(await text(p)).includes('No pudimos confirmar disponibilidad'));await clickText(p,'Continuar','.ins-actions button');rec('FE-B2-15',await p.evaluate(()=>window.__insTest.getStep())===3);await close(a);
 a=await start('?oldb2');p=a.p;await p.click('.ins-beca-card');await ownReview(p);await submit(p);rec('FE-B2-16',await p.evaluate(()=>window.__mock.payloads.length)===0&&(await text(p)).includes('motor financiero no está disponible'));await close(a);});
 await scenario('own scholarship unchanged',['FE-B2-17','FE-B2-18','FE-B2-19'],async()=>{const a=await start(),p=a.p,h=await bridge(p,()=>({}));rec('FE-B2-17',await checkbox(p)===undefined&&await p.$eval('.conape-pay',b=>b.disabled));await p.click('.ins-beca-card');await ownReview(p);await submit(p);const pl=await getPayload(p);rec('FE-B2-18',h.length===1&&h[0].result.ok&&h[0].row.BECA_ESTADO==='SOLICITADA'&&!Object.hasOwn(pl,'tarifa_ordinaria_aceptada')&&h[0].evidence.evento.finanzas.descuento_cuota_solicitado===25);rec('FE-B2-19',pl.confirmaciones_inscripcion.version==='INS830-B1-20261202-v1'&&pl.confirmaciones_inscripcion.ina===true&&h[0].result.finanzas_version==='INS830-B2-20261202-v1');await close(a);});
 }finally{await browser.close();}
 for(let i=1;i<=19;i++){const id='FE-B2-'+String(i).padStart(2,'0');if(!results.some(x=>x.id===id))results.push({id,status:'FAIL',observed:'missing'});}
 const out={suite:'actual Chrome B2, extracted backend writer via isolated Node VM, no actual data',total:results.length,pass:results.filter(x=>x.status==='PASS').length,fail:results.filter(x=>x.status==='FAIL').length,results,errors};fs.writeFileSync(path.join(root,'INS830B2_FE_RESULT.json'),JSON.stringify(out,null,2));console.log(JSON.stringify(out));if(out.fail)process.exitCode=1;
})().catch(e=>{console.log(String(e.stack||e));process.exitCode=1;});
