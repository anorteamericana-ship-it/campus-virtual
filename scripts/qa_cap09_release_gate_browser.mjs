// CAP09 RELEASE GATE — real Chrome components with isolated synthetic fetch.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
import {spawnSync} from 'node:child_process';
const require=createRequire(import.meta.url),root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),B=require('../vendor/babel.js');
const inline=fs.readFileSync(path.join(root,'src/admin_students_inline_payment_cs21a36.jsx'),'utf8'),general=fs.readFileSync(path.join(root,'src/aplicar_pago.jsx'),'utf8');
const cut=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);if(i<0||j<0)throw Error('anchor '+a);return s.slice(i,j);};
const components="window.APPS_SCRIPT_URL='https://qa.invalid/never-network';\n"+cut(inline,'const BUILD=','function ruleFor(')+cut(inline,'function AgIndAnticipoConape(','function AdminEstudianteResumenIndividualCS21A36(')+cut(general,'const SCRIPT_URL_AP','function StepperA(')+cut(general,'function RubroRow(','function Paso1AP(')+cut(general,'function Paso4AP(','function AplicarPago(');
const harness=`
let decision=false,previewValid=true,requests=[],prompts=[],checks=[],mounted=null;
const hash='a'.repeat(64);
window.getSessionToken=()=> 'QA-SYNTHETIC';
window.confirm=message=>{prompts.push(message);return message.includes('actualizar CONAPE')?decision:true;};
window.fetch=async(url,options)=>{
 const body=JSON.parse(options.body);requests.push(body);
 if(!String(url).startsWith('https://qa.invalid/'))throw Error('external fetch forbidden');
 let payload;
 if(body.fn==='getEstudiante')payload={ok:true,estudiante:{CONVENIO:'CONAPE'},niveles:{I1:{estatus:'CA'},I2:{estatus:'PE',grupo:'QA-G'}},pendientes:{por_nivel:{I2:{grupo:'QA-G',n_cuotas_periodo:4,precio_matricula:100,precio_cuota:100,precio_certificado:100,precio_programa_completo:100,precio_toeic:150,toeic_aplica:true,toeic_incluido_proforma:true,proforma_toeic_confirmado:true}}}};
 else if(body.fn==='getComprobantes')payload={ok:true,comprobantes:[{doc:'123456',saldo:10000}]};
 else if(body.fn==='aplicarPago')payload={ok:true,operacion_id:'QA-PAY',recibos:['QA-R']};
 else if(body.fn==='previsualizarConapeR3')payload=previewValid?{ok:true,preview_hash:hash,changes:[{table:'7-morosidad',action:'ACTUALIZAR',before:['SI'],after:['NO']}]}:{ok:false,error:'QA_PREVIEW_CHANGED'};
 else if(body.fn==='sincronizarConapePuestaAlDia')payload={ok:true,drive_confirmado:true,replica_postgres_verificada:false};
 else throw Error('unexpected call '+body.fn);
 return {ok:true,text:async()=>JSON.stringify(payload)};
};
function GeneralFixture(){
 const [confirmed,setConfirmed]=React.useState(null);
 return <Paso4AP estSel={{CODIGO:'QA1',CONVENIO:'CONAPE'}} nivelSel="B1" comprSel={{doc:'123456',saldo:10000}} estData={{niveles:{B1:{estatus:'CA',grupo:'QA-G'}},pendientes:{por_nivel:{B1:{estatus:'CA',matricula_pend:100,precio_cuota:100,cuotas_pend:400,n_cuotas_periodo:4,precio_certificado:100}}}}}
 qMat={1} setQMat={()=>{}} qCuota={1} setQCuota={()=>{}} qCert={0} setQCert={()=>{}} qTitulo={0} setQTitulo={()=>{}} qToeic={0} setQToeic={()=>{}} qOtro={0} setQOtro={()=>{}}
 setTotalAplicarPanel={()=>{}} setComprobantes={()=>{}} setConfirmado={setConfirmed} confirmado={confirmed} setPaso={()=>{}} reiniciar={()=>{}}/>;
}
const wait=ms=>new Promise(r=>setTimeout(r,ms)),must=(v,msg)=>{if(!v)throw Error(msg)};
async function until(fn,label){for(let i=0;i<120;i++){if(fn())return;await wait(25)}throw Error('timeout '+label)}
function button(text){return Array.from(document.querySelectorAll('button')).find(b=>b.textContent.includes(text))}
async function mount(kind,d,valid){if(mounted){mounted.unmount();await wait(50)}decision=d;previewValid=valid;requests=[];prompts=[];mounted=ReactDOM.createRoot(document.getElementById('fixture'));mounted.render(kind==='general'?<GeneralFixture/>:<InlinePaymentContext.Provider value={{openLevel:'I2',refresh:()=>{}}}><AgIndAnticipoConape codigo="QA1" nivel="I2" color="#123456"/></InlinePaymentContext.Provider>);await until(()=>kind==='general'?!!button('APLICAR PAGO'):document.body.textContent.includes('Anticipo completo:'),'load');}
async function payGeneral(){button('APLICAR PAGO').click();await until(()=>document.body.textContent.includes('Pago aplicado'),'general payment');}
async function payI2(){
 const input=document.querySelector('input[placeholder="N.º comprobante bancario"]');must(input,'input missing');
 Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'123456');input.dispatchEvent(new Event('input',{bubbles:true}));await wait(50);
 button('Buscar comprobante').click();await until(()=>document.querySelector('input[type=checkbox]'),'receipt');
 document.querySelector('input[type=checkbox]').click();await until(()=>button('Aplicar')&&!button('Aplicar').disabled,'accept');
 button('Aplicar').click();await until(()=>document.body.textContent.includes('Anticipo I2 registrado'),'apply');
}
function verify(expected,total){
 const payments=requests.filter(r=>r.fn==='aplicarPago'),previews=requests.filter(r=>r.fn==='previsualizarConapeR3'),exports=requests.filter(r=>r.fn==='sincronizarConapePuestaAlDia');
 must(payments.length===1&&payments[0].sincronizar_conape===false&&payments[0].monto_total===total,'local payment must occur exactly once');
 must(previews.length===1&&previews[0].operacion_id==='QA-PAY','preview must follow local operation');
 must(requests.indexOf(payments[0])<requests.indexOf(previews[0]),'preview before local commit');
 must(exports.length===expected,'unexpected export count');
 if(expected){must(exports[0].confirmar_conape===true&&exports[0].preview_hash===hash&&exports[0].operacion_id==='QA-PAY','missing authorization hash');must(prompts.some(p=>p.includes('7-morosidad')&&p.includes('Antes:')&&p.includes('Después:')),'no visible delta');must(document.body.textContent.toLowerCase().includes('réplica')&&document.body.textContent.toLowerCase().includes('pendiente'),'false API confirmation');}
 if(!previewValid)must(!prompts.some(p=>p.includes('actualizar CONAPE')),'asked for authorization without valid preview');
 return payments[0];
}
(async()=>{try{
 await mount('general',false,true);await payGeneral();verify(0,200);checks.push('general payment NO with reviewed preview');
 await mount('general',true,true);await payGeneral();verify(1,200);checks.push('general payment YES includes exact preview hash');
 await mount('general',true,false);await payGeneral();verify(0,200);checks.push('general failed preview keeps local payment and no export');
 await mount('I2',true,true);await payI2();const p=verify(1,850);must(p.anticipo_futuro===true&&p.rubros.some(r=>r.tipo==='TOEIC'&&r.monto===150),'wrong I2 contract');checks.push('I2 TOEIC with reviewed preview and exact hash');
 await mount('I2',true,false);await payI2();verify(0,850);checks.push('I2 failed preview keeps advance local');
 document.getElementById('result').textContent='CAP09_RELEASE_BROWSER_PASS '+JSON.stringify(checks);
 }catch(e){document.getElementById('result').textContent='CAP09_RELEASE_BROWSER_FAIL '+e.message;}})();
`;
const transformed=B.transform(components+'\n'+harness,{presets:['react']}).code,dir=fs.mkdtempSync(path.join(os.tmpdir(),'CAP09_RELEASE_BROWSER_')),html=path.join(dir,'fixture.html');
fs.writeFileSync(path.join(dir,'fixture.js'),transformed);
fs.writeFileSync(html,'<!doctype html><meta charset="utf-8"><div id="fixture"></div><pre id="result">WAIT</pre><script src="'+pathToFileURL(path.join(root,'vendor/react.js')).href+'"></script><script src="'+pathToFileURL(path.join(root,'vendor/react-dom.js')).href+'"></script><script src="fixture.js"></script>');
const browser=process.env.CAP09_CHROMIUM;if(!browser||!fs.existsSync(browser))throw Error('Installed Chrome required');
const result=spawnSync(browser,['--headless=new','--disable-gpu','--disable-background-networking','--disable-extensions','--disable-default-apps','--no-first-run','--no-default-browser-check','--host-resolver-rules=MAP * ~NOTFOUND','--user-data-dir='+path.join(dir,'profile'),'--virtual-time-budget=20000','--dump-dom',pathToFileURL(html).href],{encoding:'utf8',timeout:45000,maxBuffer:5*1024*1024});
const match=String(result.stdout||'').match(/<pre id="result">([^<]+)<\/pre>/);
if(!match||!match[1].startsWith('CAP09_RELEASE_BROWSER_PASS'))throw Error('Browser test unconfirmed: '+(match?.[1]||result.error?.message||result.status));
console.log(match[1]);console.log('EXTERNAL_CALLS=0 PRODUCTION_WRITES=0');
