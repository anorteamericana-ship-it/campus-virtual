
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import cp from 'node:child_process';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),root=process.cwd();
const read=p=>fs.readFileSync(path.join(root,p),'utf8').replace(/\r\n/g,'\n');

const out=process.env.F111_QA_OUTPUT||path.join(path.dirname(root),'F111_WRITTEN_V2_QA_PRIVATE','QZ32_ORIGINAL_HOST_QA');fs.mkdirSync(out,{recursive:true});
const {server,bridge,models,logs,seedV3,group}=require('./qz32_original_server.cjs').create(root,path.join(path.dirname(root),'F111_QUIZZES_B1_V3_BE'));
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

 let checks=0;const t=(x,m)=>{assert.ok(x,m);checks++};await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/qa/original-parent'});await wait(250);
 const frame=expr=>evaluate('(()=>{const w=document.getElementById("quiz").contentWindow,d=w.document;return '+expr+'})()');
 async function open(m,actor,path,more={}){const qs=new URLSearchParams({grupo:group,nivel:m.level,leccion:String(m.lesson),live:'1',...more});await evaluate('(()=>{window.qaActor='+JSON.stringify(actor)+';document.getElementById("quiz").src='+JSON.stringify('/modulos/'+path+'?'+qs)+';return true})()');await wait(400);}
 async function until(expr){for(let i=0;i<80;i++){if(await frame(expr))return;await wait(40)}throw Error('timeout '+expr+' '+await frame('d.body.innerText.slice(-350)'));}
 for(const id of ['IC5_B1_WQ02','IC5_I2_WQ01']){const m=models.find(x=>x.id===id);seedV3(id);await open(m,'QA-TEACHER','quiz_progress_docente.html',{estudiante:'QA-STUDENT'});await until('d.getElementById("selected").textContent==="QA-STUDENT"');t(await frame('d.querySelectorAll("[data-qz-v3-review]").length')===Object.keys(bridge.specs[id]).length,'explicit requested student');const raw=bridge.raw(id,'QA-STUDENT');
 await frame('(()=>{const g=d.getElementById("qzV3Grade");if(!g.hidden)g.value="80";else d.getElementById("outcome").value="LOGRADO";d.getElementById("comments").value="Synthetic targeted review";d.getElementById("save").click();return true})()');await until('d.getElementById("state").textContent==="REVISADO"');t(bridge.raw(id,'QA-STUDENT')===raw,'review raw preserved');
 const w=bridge.writes();await open(m,'QA-TEACHER','quiz_progress_docente.html',{estudiante:'OTHER'});await until('d.getElementById("error").textContent.includes("no pertenece")');t(await frame('d.getElementById("save").disabled'),'unknown selected student denied');t(bridge.writes()===w,'no write wrong selection');}
 const m=models.find(x=>x.id==='IC5_B2_WQ01');await open(m,'QA-STUDENT','qz_levels_digital.html');await until('!!d.querySelector("[data-qz-version]")');const w=bridge.writes();await evaluate('window.qaActor="QA-HISTORY";true');await frame('(()=>{const row=d.querySelector("[data-qz-v3-field]");row.querySelector("button").click();d.getElementById("save").click();return true})()');await wait(300);t(bridge.writes()===w,'changed session no write');t(await frame('d.getElementById("save").disabled'),'uncertain save locked');
 t(exceptions.length===0,'zero browser exceptions');fs.writeFileSync(path.join(out,'delta_report.json'),JSON.stringify({checks,exceptions,scope:'targeted requested-student and session-identity delta'},null,2));console.log(JSON.stringify({checks,exceptions:exceptions.length}));
}finally{if(ws)ws.close();browser.kill();server.close();try{fs.rmSync(profile,{recursive:true,force:true});}catch(_){}}
