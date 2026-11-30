// CAP09-R3: isolated actual Chromium UI test; no Campus URL, no bank data.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
const require=createRequire(import.meta.url),root=path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(.:\/)/,'$1')),'..');
const src=fs.readFileSync(path.join(root,'src/admin_students_inline_payment_cs21a36.jsx'),'utf8');
const B=require('../vendor/babel.js');
const cut=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);if(i<0||j<0)throw Error('source anchor');return src.slice(i,j);};
const component=cut('const BUILD=','function ruleFor(')+cut('function AgIndAnticipoConape(','function AdminEstudianteResumenIndividualCS21A36(');
const harness=`
let variant='included',decision=false,requests=[],checks=[],mounted=null,errors=[];
window.APPS_SCRIPT_URL='https://qa.invalid/never-network';
window.getSessionToken=()=> 'QA-SYNTHETIC-TOKEN';
window.confirm=message=>message.includes('actualizar CONAPE')?decision:true;
window.fetch=async(url,options)=>{
 const body=JSON.parse(options.body);requests.push(body);
 if(!String(url).startsWith('https://qa.invalid/'))throw Error('external fetch forbidden');
 let payload;
 if(body.fn==='getEstudiante')payload={ok:true,estudiante:{CONVENIO:'CONAPE'},niveles:{I1:{estatus:'CA'},I2:{estatus:'PE',grupo:'QA-G'}},pendientes:{por_nivel:{I2:{grupo:'QA-G',n_cuotas_periodo:4,precio_matricula:100,precio_cuota:100,precio_certificado:100,precio_programa_completo:100,precio_toeic:variant==='excluded'?0:150,toeic_aplica:variant!=='excluded',toeic_incluido_proforma:variant==='included',proforma_toeic_confirmado:variant!=='missing'}}}};
 else if(body.fn==='getComprobantes')payload={ok:true,comprobantes:[{doc:'123456',saldo:10000}]};
 else if(body.fn==='aplicarPago')payload={ok:true,operacion_id:'QA-PAY',recibos:['QA-R']};
 else if(body.fn==='sincronizarConapePuestaAlDia')payload={ok:true,drive_confirmado:true,replica_postgres_verificada:false};
 else throw Error('unexpected call '+body.fn);
 return {ok:true,text:async()=>JSON.stringify(payload)};
};
const wait=ms=>new Promise(r=>setTimeout(r,ms)),must=(v,msg)=>{if(!v)throw Error(msg)};
async function until(fn,label){for(let i=0;i<100;i++){if(fn())return;await wait(25)}throw Error('timeout '+label)}
function button(text){return Array.from(document.querySelectorAll('button')).find(b=>b.textContent.includes(text))}
async function mount(v,d){if(mounted){mounted.unmount();await wait(50)}variant=v;decision=d;requests=[];const host=document.getElementById('fixture');mounted=ReactDOM.createRoot(host);mounted.render(<InlinePaymentContext.Provider value={{openLevel:'I2',refresh:()=>{}}}><AgIndAnticipoConape codigo="QA1" nivel="I2" color="#123456"/></InlinePaymentContext.Provider>);await until(()=>document.body.textContent.includes(v==='missing'?'Vincular proforma historica':'Anticipo completo:'),'load');}
async function pay(){
 const input=document.querySelector('input[placeholder="N.º comprobante bancario"]');must(input,'input missing');
 Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'123456');input.dispatchEvent(new Event('input',{bubbles:true}));await wait(50);
 button('Buscar comprobante').click();await until(()=>document.querySelector('input[type=checkbox]'),'receipt');
 document.querySelector('input[type=checkbox]').click();await until(()=>button('Aplicar')&&!button('Aplicar').disabled,'accept');
 button('Aplicar').click();await until(()=>document.body.textContent.includes('Anticipo I2 registrado'),'apply');
 const payments=requests.filter(r=>r.fn==='aplicarPago');must(payments.length===1,'payment exactly once');must(payments[0].sincronizar_conape===false&&payments[0].anticipo_futuro===true,'local first');return payments[0];
}
(async()=>{try{
 await mount('missing',false);must(!document.querySelector('input[placeholder="N.º comprobante bancario"]'),'proforma missing permits charge');must(!requests.some(r=>r.fn==='aplicarPago'),'unexpected payment');checks.push('missing proforma blocks charge');
 await mount('included',false);let p=await pay();must(p.monto_total===850&&p.rubros.some(r=>r.tipo==='TOEIC'&&r.monto===150),'included TOEIC wrong total');must(!requests.some(r=>r.fn==='sincronizarConapePuestaAlDia'),'NO exported');checks.push('I2 included TOEIC and admin NO');
 await mount('excluded',true);p=await pay();must(p.monto_total===700&&!p.rubros.some(r=>r.tipo==='TOEIC'),'excluded TOEIC wrong total');const sync=requests.filter(r=>r.fn==='sincronizarConapePuestaAlDia');must(sync.length===1&&sync[0].operacion_id==='QA-PAY','authorized export missing');must(document.body.textContent.includes('réplica pendiente'),'false final confirmation');checks.push('I2 excluded TOEIC and admin YES with Drive only');
 document.getElementById('result').textContent='CAP09_BROWSER_PASS '+JSON.stringify(checks);
 }catch(e){document.getElementById('result').textContent='CAP09_BROWSER_FAIL '+e.message;}})();
`;
const transformed=B.transform(component+'\n'+harness,{presets:['react']}).code;
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'CAP09_R3_BROWSER_'));
const html=path.join(dir,'fixture.html');
const script=path.join(dir,'fixture.js');fs.writeFileSync(script,transformed);
fs.writeFileSync(html,'<!doctype html><meta charset="utf-8"><div id="fixture"></div><pre id="result">WAIT</pre><script src="'+pathToFileURL(path.join(root,'vendor/react.js')).href+'"></script><script src="'+pathToFileURL(path.join(root,'vendor/react-dom.js')).href+'"></script><script src="fixture.js"></script>');
const browser=process.env.CAP09_CHROMIUM;
if(!browser||!fs.existsSync(browser))throw Error('Set CAP09_CHROMIUM to an installed browser');
const result=spawnSync(browser,['--headless=new','--disable-gpu','--disable-background-networking','--disable-extensions','--disable-default-apps','--no-first-run','--no-default-browser-check','--host-resolver-rules=MAP * ~NOTFOUND','--user-data-dir='+path.join(dir,'profile'),'--virtual-time-budget=15000','--dump-dom',pathToFileURL(html).href],{encoding:'utf8',timeout:35000,maxBuffer:5*1024*1024});
const match=String(result.stdout||'').match(/<pre id="result">([^<]+)<\/pre>/);
if(!match||!match[1].startsWith('CAP09_BROWSER_PASS'))throw Error('Browser test unconfirmed: '+(match?.[1]||result.error?.message||result.status));
console.log(match[1]);console.log('EXTERNAL_CALLS=0 PRODUCTION_WRITES=0');
