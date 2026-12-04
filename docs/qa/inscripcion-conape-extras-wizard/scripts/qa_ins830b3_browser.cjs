const fs=require('fs'),path=require('path'),puppeteer=require(process.env.INS_PUPPETEER_MODULE||'puppeteer'),{pathToFileURL}=require('url');
const root=path.resolve(process.env.INS_QA_OUT||path.join(require('os').tmpdir(),'campus-ins830-b3-qa')),chrome=process.env.INS_CHROME||puppeteer.executablePath();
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
 await p.goto(pathToFileURL(path.join(root,mode==='on'?'INS830B3_ON.html':'INS830B3_OFF.html')).href+query);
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

const {environment}=require(process.env.INS_B1_BE_TEST);
const version='INS830-B3-20261202-v1',sessionKey='anorteam_ins830_solicitud';
const make=()=>environment({groups:[['B1-LM18-C1-0127','INA'],['B1-KJ18-C1-0227','INA','INTENSIVO',20,true,89000,20000,false,0],['DEMO-LIBRE-0127','LIBRE','SUPERINTENSIVO']]});
async function start(query=''){const a=await newPage('off',1280,900,null,query);await step1(a.p);await group(a.p);await profile(a.p);await review(a.p,false);return a;}
async function saved(p){return p.evaluate(k=>sessionStorage.getItem(k),sessionKey);}
async function send(p){await submit(p);await pause(100);}
async function bridge(p,e,loseFirst=false){const h=[];await p.exposeFunction('__b1Writer',body=>{const result=e.ctx.crearInscripcionPublica(body);h.push({result,body});if(loseFirst&&h.length===1)throw Error('QA simulated network loss after committed write');return result;});return h;}
(async()=>{
 browser=await puppeteer.launch({executablePath:chrome,headless:true,args:['--disable-background-networking','--disable-sync','--host-resolver-rules=MAP * ~NOTFOUND','--no-first-run'],userDataDir:path.join(root,'INS830B3_BROWSER')});
 try{
 await scenario('lost response actual writer',['FE-TX01','FE-TX02','FE-TX03','FE-TX04','FE-TX05','FE-TX06'],async()=>{
  const a=await start(),p=a.p,e=make(),h=await bridge(p,e,true);
  await send(p);const first=h[0],id=await saved(p);
  rec('FE-TX01',h.length===1&&first.result.ok&&e.rows.length===2&&e.becaRows[1][3]===1&&id===first.body.solicitud_id);
  rec('FE-TX02',await p.evaluate(()=>window.__insTest.getStep())===5&&(await text(p)).includes('Reintentá la misma solicitud'));
  const data=await p.evaluate(()=>({keys:Object.keys(sessionStorage),value:sessionStorage.getItem('anorteam_ins830_solicitud'),draft:localStorage.getItem('anorteam_inscripcion_ip5_draft')}));
  rec('FE-TX03',data.keys.includes(sessionKey)&&/^[0-9a-f-]{36}$/.test(data.value)&&!data.value.includes('900000101')&&!String(data.draft).includes('900000101')&&!String(data.draft).includes('data:image'));
  await set(p,{nombre:'PERSONA DISTINTA'});await send(p);rec('FE-TX04',h.length===1&&await saved(p)===id&&(await text(p)).includes('solicitud anterior sin confirmar'));
  await set(p,{nombre:DATOS.nombre});await send(p);
  rec('FE-TX05',h.length===2&&h[1].body.solicitud_id===id&&h[1].result.ok&&h[1].result.reintento===true&&h[1].result.consentimiento_recibo===first.result.consentimiento_recibo&&e.rows.length===2&&e.becaRows[1][3]===1);
  rec('FE-TX06',await saved(p)===null&&!(await text(p)).includes('Enviar solicitud'));
  await close(a);
 });
 await scenario('definite rejection clears token',['FE-TX07','FE-TX08'],async()=>{
  const a=await start(),p=a.p;await p.evaluate(()=>window.__mock.submitKind='documentos_no_guardados');await send(p);const first=await getPayload(p);
  rec('FE-TX07',!!first.solicitud_id&&await saved(p)===null&&(await text(p)).includes('No pudimos guardar los documentos'));
  await p.evaluate(()=>window.__mock.submitKind='ok');await send(p);const all=await p.evaluate(()=>window.__mock.payloads);rec('FE-TX08',all.length===2&&all[0].solicitud_id!==all[1].solicitud_id&&await saved(p)===null);await close(a);
 });
 await scenario('pending survives reload',['FE-TX09','FE-TX10','FE-TX11'],async()=>{
  const a=await start(),p=a.p;await p.evaluate(()=>window.__mock.submitKind='transaccion_revision');await send(p);const first=await saved(p);
  rec('FE-TX09',!!first&&(await text(p)).includes('No pudimos confirmar el resultado'));
  await p.reload();await p.waitForSelector('#inscripcion-form');rec('FE-TX10',await saved(p)===first);
  await step1(p);await group(p);await profile(p);await review(p,false);await send(p);rec('FE-TX11',(await getPayload(p)).solicitud_id===first&&await saved(p)===null);await close(a);
 });
 await scenario('wrong receipt and capability',['FE-TX12','FE-TX13','FE-TX14','FE-TX15'],async()=>{
  let a=await start(),p=a.p;await p.evaluate(()=>window.__mock.submitKind={ok:true,transaccion_version:'INS830-B3-20261202-v1',solicitud_id:'00000000-0000-4000-8000-000000000009',finanzas_registradas:true,finanzas_version:'INS830-B2-20261202-v1',consentimiento_registrado:true,consentimiento_version:'INS830-B1-20261202-v1',consentimiento_recibo:'00000000-0000-4000-8000-000000000001'});await send(p);
  rec('FE-TX12',(await text(p)).includes('La solicitud pudo haberse registrado')&&await saved(p)!==null&&await p.evaluate(()=>window.__insTest.getStep())===5);
  rec('FE-TX13',await p.evaluate(()=>[...document.querySelectorAll('button')].some(b=>b.innerText.toLowerCase().includes('pendiente')&&b.disabled)));await close(a);
  for(const [id,q] of [['FE-TX14','?notx'],['FE-TX15','?oldb3']]){a=await start(q);p=a.p;await send(p);rec(id,await p.evaluate(()=>window.__mock.payloads.length)===0&&(await text(p)).includes('registro transaccional no está disponible'));await close(a);}
 });
 await scenario('contended same key',['FE-TX16','FE-TX17'],async()=>{
  const a=await start(),p=a.p;await p.evaluate(()=>window.__mock.submitKind='inscripcion_ocupada');await send(p);const id=await saved(p);rec('FE-TX16',!!id&&(await text(p)).includes('Reintentá la misma solicitud'));
  await p.evaluate(()=>window.__mock.submitKind='ok');await send(p);const all=await p.evaluate(()=>window.__mock.payloads);rec('FE-TX17',all.length===2&&all[0].solicitud_id===id&&all[1].solicitud_id===id&&await saved(p)===null);await close(a);
 });
 }finally{await browser.close();}
 for(let i=1;i<=17;i++){const id='FE-TX'+String(i).padStart(2,'0');if(!results.some(x=>x.id===id))results.push({id,status:'FAIL',observed:'missing'});}
 const out={suite:'Chrome B3; simulated transport loss and actual writer VM shared across retry; no real services',total:results.length,pass:results.filter(x=>x.status==='PASS').length,fail:results.filter(x=>x.status==='FAIL').length,results,errors};fs.writeFileSync(path.join(root,'INS830B3_FE_RESULT.json'),JSON.stringify(out,null,2));console.log(JSON.stringify(out));if(out.fail)process.exitCode=1;
})().catch(e=>{console.log(String(e.stack||e));process.exitCode=1;});
