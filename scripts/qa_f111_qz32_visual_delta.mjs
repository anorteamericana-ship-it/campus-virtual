
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import cp from 'node:child_process';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),root=process.cwd();
const read=p=>fs.readFileSync(path.join(root,p),'utf8').replace(/\r\n/g,'\n');

const out=process.env.F111_QA_OUTPUT||path.join(path.dirname(root),'F111_WRITTEN_V2_QA_PRIVATE','QZ32_VISUAL_DELTA_QA');fs.mkdirSync(out,{recursive:true});
const {server,bridge,models,logs,seedV3,group,visual}=require('./qz32_original_server.cjs').create(root,path.join(path.dirname(root),'F111_QUIZZES_B1_V3_BE'));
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

 let checks=0,sections=0,assets=0,slots=0,captures=0;const t=(x,m)=>{assert.ok(x,m);checks++},reports=[];await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/qa/original-parent'});await wait(250);
 const frame=expr=>evaluate('(()=>{const w=document.getElementById("quiz").contentWindow,d=w.document;return '+expr+'})()');
 async function until(expr){for(let i=0;i<80;i++){if(await frame(expr))return;await wait(35)}throw Error('timeout '+expr+' '+await frame('d.body.innerText.slice(-300)'));}
 t(visual.groups===128&&visual.slots===525&&visual.assets.length===7,'source mapping exact');
 const ids=['IC5_B1_WQ02','IC5_B1_WQ04','IC5_B1_WQ05','IC5_B1_WQ07','IC5_B1_WQ08','IC5_B2_WQ01','IC5_I1_WQ01','IC5_I2_WQ01'];
 for(const id of ids){const m=models.find(x=>x.id===id),pc=+id.slice(-2),file=m.level==='B1'?(pc===2?'qz_b1_pc02_pc03_digital.html':'qz_b1_pc04_pc08_digital.html'):'qz_levels_digital.html',qs=new URLSearchParams({grupo:group,nivel:m.level,leccion:String(m.lesson),live:'1'});await evaluate('window.qaActor="QA-STUDENT";document.getElementById("quiz").src='+JSON.stringify('/modulos/'+file+'?'+qs)+';true');await wait(450);await until('!!d.querySelector("[data-qz-version]")');
 for(const [i,s] of m.sections.entries()){if(!s.visualLines&&!s.photo&&!s.diagram)continue;await frame('(()=>{const n=d.getElementById("nav")||d.getElementById("tabs");n.children['+i+'].click();return true})()');const ids=s.visualLines?.flatMap(x=>Array.from(x.matchAll(/\[\[([^\]]+)\]\]/g),m=>m[1]))||[];if(ids.length){const rendered=await frame('[...d.querySelectorAll("[data-qz-visual-lines] [data-qz-v3-field]")].map(x=>x.dataset.qzV3Field)');t(JSON.stringify(rendered)===JSON.stringify(ids),'inline exact slots '+id+s.id+' expected='+JSON.stringify(ids)+' got='+JSON.stringify(rendered));t(await frame('!d.querySelector("[data-qz-visual-lines]").textContent.includes("[[")'),'no placeholder markers');slots+=ids.length;}t(await frame('d.querySelectorAll("[data-qz-v3-field]").length')===s.rows.length,'field count unchanged');
 for(const asset of [s.photo,s.diagram].filter(Boolean)){await until('Array.from(d.images).some(x=>x.getAttribute("src")==='+JSON.stringify('/'+asset)+'&&x.complete&&x.naturalWidth>0)');assets++;t(true,'asset actual load');}sections++;
 if((id==='IC5_B1_WQ07'&&s.diagram)||(m.level!=='B1'&&ids.length>=3&&captures<7)){await send('Emulation.setDeviceMetricsOverride',{width:390,height:900,deviceScaleFactor:1,mobile:false});await wait(40);t(await frame('d.documentElement.scrollWidth<=d.documentElement.clientWidth+1'),'mobile width '+id+s.id);const shot=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(out,id+'_'+s.id+'_390.png'),Buffer.from(shot.data,'base64'));captures++;await send('Emulation.clearDeviceMetricsOverride');}
 }reports.push({id,sections:m.sections.filter(s=>s.visualLines||s.photo||s.diagram).length});}
 // PC03/PC06 reading images remain gated for new starts where applicable, but seeded teacher review is allowed.
 for(const id of ['IC5_B1_WQ03','IC5_B1_WQ06']){const m=models.find(x=>x.id===id);seedV3(id);const qs=new URLSearchParams({grupo:group,nivel:'B1',leccion:String(m.lesson),estudiante:'QA-STUDENT'});await evaluate('window.qaActor="QA-TEACHER";document.getElementById("quiz").src='+JSON.stringify('/modulos/quiz_progress_docente.html?'+qs)+';true');await wait(450);await until('d.getElementById("selected").textContent==="QA-STUDENT"');const photo=m.sections.find(s=>s.photo)?.photo;await until('Array.from(d.images).some(x=>x.getAttribute("src")==='+JSON.stringify('/'+photo)+'&&x.complete&&x.naturalWidth>0)');t(true,'reading asset in teacher view');assets++;}
 t(exceptions.length===0,'zero browser exceptions');fs.writeFileSync(path.join(out,'report.json'),JSON.stringify({checks,sections,assets,slots,captures,visual,reports,exceptions},null,2));console.log(JSON.stringify({checks,sections,assets,slots,captures,visual,exceptions:exceptions.length}));
}finally{if(ws)ws.close();browser.kill();server.close();try{fs.rmSync(profile,{recursive:true,force:true});}catch(_){}}
