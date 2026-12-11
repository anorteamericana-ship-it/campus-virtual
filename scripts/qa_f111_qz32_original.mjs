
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

 let checks=0,drafts=0,legacy=0,teacher=0,closed=0,blocked=0;const reports=[];const t=(x,m)=>{assert.ok(x,m);checks++};
 await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/qa/original-parent'});await wait(300);
 const frame=expr=>evaluate('(()=>{const w=document.getElementById("quiz").contentWindow,d=w.document;return '+expr+'})()');
 async function open(m,actor,teacher=false){const pc=+m.id.slice(-2),file=teacher?'quiz_progress_docente.html':m.level!=='B1'?'qz_levels_digital.html':pc===1?'qz_b1_pc01_digital.html':pc<=3?'qz_b1_pc02_pc03_digital.html':'qz_b1_pc04_pc08_digital.html';const qs=new URLSearchParams({grupo:group,nivel:m.level,leccion:String(m.lesson),live:'1'});await evaluate('(()=>{window.qaActor='+JSON.stringify(actor)+';document.getElementById("quiz").src='+JSON.stringify('/modulos/'+file+'?'+qs)+';return true})()');await wait(450);}
 async function until(expr){for(let i=0;i<100;i++){if(await frame(expr))return;await wait(40)}throw Error('timeout '+expr+' '+await frame('d.body.innerText.slice(-400)'));}
 for(const m of models){const id=m.id,pc=+id.slice(-2),hard=m.level==='I1'&&[2,4].includes(pc),photo=m.level==='B1'&&[1,6].includes(pc),originalPc03=id==='IC5_B1_WQ03',old=bridge.raw(id,'QA-HISTORY'),w=bridge.writes();await open(m,'QA-HISTORY');
 const historical=await frame('!d.querySelector("[data-qz-version]")');t(historical,'legacy stays original '+id);t(bridge.raw(id,'QA-HISTORY')===old&&bridge.writes()===w,'legacy raw unchanged');const oldRead=logs.some(x=>x.id===id&&x.actor==='QA-HISTORY'&&x.fn==='qzProgressMyAttempt')||logs.some(x=>x.id===id&&x.actor==='QA-HISTORY'&&x.fn==='qzProgressGet');t(oldRead,'legacy negotiated '+id);legacy++;
 await open(m,'QA-STUDENT');if(hard||photo){t(!await frame('!!d.querySelector("[data-qz-version]")'),'missing evidence gate '+id);t(!bridge.raw(id,'QA-STUDENT'),'no attempt '+id);blocked++;}else if(originalPc03){t(logs.some(x=>x.id===id&&x.actor==='QA-STUDENT'&&x.fn==='qzProgressGet'),'PC03 original route');}else{await until('!!d.querySelector("[data-qz-version]")');t(await frame('d.querySelector("[data-qz-version]").dataset.qzVersion')===bridge.versions[id],'version negotiated '+id);
 const input=await frame('(()=>{const row=d.querySelector("[data-qz-v3-field]");const b=row.querySelector("button"),i=row.querySelector("input");if(b){b.click();return {k:row.dataset.qzV3Field,v:b.dataset.qzValue}}i.value="synthetic";i.dispatchEvent(new w.Event("input",{bubbles:true}));return {k:row.dataset.qzV3Field,v:i.value}})()');await frame('(()=>{const b=d.getElementById("save")||[...d.querySelectorAll("button")].find(x=>x.textContent==="SAVE DRAFT");b.click();return true})()');await wait(250);const raw=JSON.parse(bridge.raw(id,'QA-STUDENT'));t(raw[input.k]===input.v,'draft persisted '+id);t(logs.some(x=>x.id===id&&x.fn==='qzProgressSaveDraft'&&x.version===bridge.versions[id]),'explicit version sent');drafts++;
 await open(m,'QA-STUDENT');await until('!!d.querySelector("[data-qz-version]")');t(await frame('(()=>{const r=d.querySelector("[data-qz-v3-field]");return r.querySelector("[aria-pressed=true]")?.dataset.qzValue||r.querySelector("input")?.value})()')===input.v,'draft restored');t(await frame('(d.getElementById("submit")||d.getElementById("finish")).disabled'),'unverified audio blocks submit');}
 if(!hard){seedV3(id);await open(m,'QA-TEACHER',true);await until('d.querySelectorAll("#people button").length===2');await frame('(()=>{[...d.querySelectorAll("#people button")].find(b=>b.textContent.includes("QA-STUDENT")).click();return true})()');t(await frame('d.querySelectorAll("[data-qz-v3-review]").length')===Object.keys(bridge.specs[id]).length,'teacher exact fields '+id);teacher++;await frame('(()=>{const g=d.getElementById("qzV3Grade");if(!g.hidden)g.value="80";else d.getElementById("outcome").value="LOGRADO";d.getElementById("comments").value="Synthetic review only";d.getElementById("save").click();return true})()');await until('d.getElementById("state").textContent==="REVISADO"');t(await frame('d.getElementById("save").disabled'),'review locked '+id);closed++;}
 reports.push({id,legacy:true,draft:!hard&&!photo&&!originalPc03,teacher:!hard,blocked:hard||photo,pc03Original:originalPc03});
 }
 t(legacy===32&&drafts===27&&teacher===30&&closed===30&&blocked===4,'counts');fs.writeFileSync(path.join(out,'report.json'),JSON.stringify({checks,drafts,legacy,teacher,closed,blocked,exceptions,reports,syntheticWrites:bridge.writes()},null,2));console.log(JSON.stringify({checks,drafts,legacy,teacher,closed,blocked,exceptions:exceptions.length,syntheticWrites:bridge.writes()}));
}finally{if(ws)ws.close();browser.kill();server.close();try{fs.rmSync(profile,{recursive:true,force:true});}catch(_){}}
