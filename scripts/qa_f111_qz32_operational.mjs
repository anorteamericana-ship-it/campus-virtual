
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import cp from 'node:child_process';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),root=process.cwd();
const read=p=>fs.readFileSync(path.join(root,p),'utf8').replace(/\r\n/g,'\n');

const out=process.env.F111_QA_OUTPUT||path.join(path.dirname(root),'F111_WRITTEN_V2_QA_PRIVATE','QZ32_OPERATIONAL_QA');fs.mkdirSync(out,{recursive:true});
const {server,bridge,models}=require('./qz32_operational_server.cjs').create(root,path.join(path.dirname(root),'F111_QUIZZES_B1_V3_BE'));
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'f111-v2-qa-'));
const edge='C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const browser=cp.spawn(edge,['--headless=new','--disable-gpu','--disable-background-networking','--no-first-run','--no-default-browser-check','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore',windowsHide:true});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let ws;
try{
 const portFile=path.join(profile,'DevToolsActivePort');for(let i=0;i<100&&!fs.existsSync(portFile);i++)await wait(100);
 assert.ok(fs.existsSync(portFile),'isolated browser start');
 const port=Number(fs.readFileSync(portFile,'utf8').split(/\r?\n/)[0]);const tabs=await fetch('http://127.0.0.1:'+port+'/json/list').then(r=>r.json());
 ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{ws.addEventListener('open',resolve,{once:true});ws.addEventListener('error',reject,{once:true});});
 let seq=0;const pending=new Map(),exceptions=[];
 ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result);}}else if(m.method==='Runtime.exceptionThrown')exceptions.push(m.params.exceptionDetails.text);});
 const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));});
 const evaluate=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value;};
 await send('Page.enable');await send('Runtime.enable');await send('Network.enable');
 await send('Network.setBlockedURLs',{urls:['https://*']});

 let checks=0,flows=0,blocked=0,history=0,fields=0;const reports=[];const t=(x,m)=>{assert.ok(x,m);checks++};
 await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/qa/f111_qz32_operational/index.html'});
 async function until(expr){for(let i=0;i<100;i++){if(await evaluate(expr))return;await wait(40)}throw Error('Timed out '+expr+' status='+await evaluate('document.getElementById("status").textContent'));}
 await until('document.body.dataset.ready==="1"');
 async function open(id,role,actor){await evaluate('(()=>{document.getElementById("model").value='+JSON.stringify(id)+';document.getElementById("role").value='+JSON.stringify(role)+';document.getElementById("actor").value='+JSON.stringify(actor)+';document.getElementById("open").click();return true})()');await until('!document.getElementById("open").disabled');}
 async function action(id){await evaluate('document.getElementById('+JSON.stringify(id)+').click();true');await until('!document.getElementById("open").disabled');}
 const msg=()=>evaluate('document.getElementById("status").textContent');
 for(const m of models){const id=m.id,gate=['IC5_I1_WQ02','IC5_I1_WQ04'].includes(id),old=bridge.raw(id,'QA-HISTORY'),spec=bridge.specs[id];
 await open(id,'student','QA-HISTORY');t((await msg()).includes('LEGACY'),'legacy student '+id);t(await evaluate('document.querySelectorAll("[data-archive]").length')===bridge.legacy[id].length,'legacy fields');t(await evaluate('document.getElementById("save").disabled&&document.getElementById("submit").disabled'),'legacy readonly');
 const hist=await evaluate('Object.fromEntries([...document.querySelectorAll("[data-archive]")].map(x=>[x.dataset.archive,x.querySelector(".raw").textContent]))');t(JSON.stringify(hist)===old,'legacy exact text');
 await open(id,'teacher','QA-HISTORY');t(await evaluate('document.querySelectorAll("[data-review-field]").length')===bridge.legacy[id].length,'legacy teacher fields');
 const hr=await evaluate('Object.fromEntries([...document.querySelectorAll("[data-review-field]")].map(x=>[x.dataset.reviewField,x.querySelector(".raw").textContent]))');t(Object.keys(JSON.parse(old)).every(k=>hr[k]===JSON.parse(old)[k]),'legacy teacher exact');
 await evaluate('(()=>{const g=document.getElementById("grade"),r=document.getElementById("result");if(g)g.value="75";if(r)r.value="LOGRADO";document.getElementById("comment").value="Synthetic historical review";return true})()');await action('review');t((await msg()).includes('REVISADO'),'history review');t(bridge.raw(id,'QA-HISTORY')===old,'raw history unchanged');history++;
 await open(id,'student','QA-STUDENT');if(gate){t((await msg()).includes('V3 unavailable'),'editorial gate');t(await evaluate('document.getElementById("submit").disabled'),'blocked submit');t(!bridge.raw(id,'QA-STUDENT'),'no blocked writes');blocked++;reports.push({id,history:true,blocked:true});continue;}
 t((await msg()).includes('SIN_INICIAR')&&(await msg()).includes(bridge.versions[id]),'version handshake '+id);t(await evaluate('document.querySelectorAll("[data-key]").length')===Object.keys(spec).length,'all field controls');
 const entered=await evaluate('(()=>{const spec='+JSON.stringify(spec)+',used={},out={};for(const row of document.querySelectorAll("[data-key]")){const k=row.dataset.key,d=spec[k],controls=[...row.querySelectorAll("[data-field]")].filter(x=>!x.disabled);if(!controls.length)continue;const first=controls[0];if(first.tagName==="INPUT"){first.value="synthetic "+k;first.dispatchEvent(new Event("input",{bubbles:true}));out[k]=first.value;}else{const count=d.k==="M"?d.m:1;const group=d.u||(d.k==="L"?"PC03E":null);let from=group?(used[group]||0):0;for(let i=0;i<count;i++)controls[from+i].click();if(group)used[group]=from+1;out[k]=controls.slice(from,from+count).map(x=>x.dataset.value).join(",");}}return out;})()');
 t(Object.keys(entered).length===Object.keys(spec).length-(['IC5_B1_WQ01','IC5_B1_WQ06'].includes(id)?4:0),'entered field coverage');fields+=Object.keys(entered).length;
 await action('save');t((await msg()).includes('BORRADOR'),'save '+id);const raw=JSON.parse(bridge.raw(id,'QA-STUDENT'));t(Object.keys(entered).every(k=>raw[k]===entered[k]),'actual backend values');
 await open(id,'student','QA-STUDENT');t((await msg()).includes('BORRADOR'),'recover');const actual=await evaluate('(()=>{const out={};for(const row of document.querySelectorAll("[data-key]")){const i=row.querySelector("input[data-field]");if(i&&i.value)out[row.dataset.key]=i.value;else{const v=[...row.querySelectorAll("[aria-pressed=true]")].map(x=>x.dataset.value);if(v.length)out[row.dataset.key]=v.join(",");}}return out;})()');t(Object.keys(entered).every(k=>actual[k]===entered[k]),'recovered exact');
 await action('submit');t((await msg()).includes('ENTREGADO'),'submit');t(await evaluate('[...document.querySelectorAll("[data-field]")].every(x=>x.disabled)&&document.getElementById("submit").disabled'),'submitted readonly');
 await open(id,'teacher','QA-STUDENT');t((await msg()).includes(bridge.versions[id]),'teacher version');t(await evaluate('document.querySelectorAll("[data-review-field]").length')===Object.keys(spec).length,'teacher typed fields');
 const rr=await evaluate('Object.fromEntries([...document.querySelectorAll("[data-review-field]")].map(x=>[x.dataset.reviewField,x.querySelector(".raw").textContent]))');t(Object.keys(entered).every(k=>rr[k]===entered[k]),'teacher sees exact answers');
 const decoded=await evaluate('Object.fromEntries([...document.querySelectorAll("[data-review-field]")].filter(x=>x.querySelector("[data-decoded]")).map(x=>[x.dataset.reviewField,x.querySelector("[data-decoded]").textContent]))');const optionRows=m.sections.flatMap(s=>s.rows).filter(r=>r.options&&entered[r.key]);t(optionRows.every(r=>decoded[r.key]===entered[r.key].split(',').map(v=>typeof r.options[0]==='object'?r.options.find(o=>o.value===v).label:r.options[+v-1]).join(' ? ')),'teacher decodes displayed choice labels');
 await evaluate('(()=>{const g=document.getElementById("grade"),r=document.getElementById("result");if(g)g.value="80";if(r)r.value="LOGRADO";document.getElementById("comment").value="Synthetic diagnostic review";return true})()');await action('review');t((await msg()).includes('REVISADO'),'close review');t(JSON.stringify(JSON.parse(bridge.raw(id,'QA-STUDENT')))===JSON.stringify(raw),'review answer preservation');
 await open(id,'student','QA-STUDENT');t((await msg()).includes('REVISADO'),'student reviewed');t(await evaluate('document.getElementById("save").disabled'),'closed readonly');flows++;reports.push({id,history:true,flow:true,fields:Object.keys(entered).length});
 if(['IC5_B1_WQ04','IC5_B2_WQ01','IC5_I1_WQ01','IC5_I2_WQ01'].includes(id)){await send('Emulation.setDeviceMetricsOverride',{width:390,height:900,deviceScaleFactor:1,mobile:false});t(await evaluate('document.documentElement.scrollWidth<=document.documentElement.clientWidth+1'),'mobile overflow');const s=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(out,id+'_390.png'),Buffer.from(s.data,'base64'));await send('Emulation.clearDeviceMetricsOverride');}
 }
 t(flows===30&&blocked===2&&history===32,'all paths');t(exceptions.length===0,'no browser exceptions');fs.writeFileSync(path.join(out,'report.json'),JSON.stringify({checks,flows,blocked,history,fields,writes:bridge.writes(),exceptions,reports},null,2));console.log(JSON.stringify({checks,flows,blocked,history,fields,writes:bridge.writes(),exceptions:exceptions.length}));
}finally{if(ws)ws.close();browser.kill();server.close();try{fs.rmSync(profile,{recursive:true,force:true});}catch(_){}}
