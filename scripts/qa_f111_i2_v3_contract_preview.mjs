
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import cp from 'node:child_process';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),root=process.cwd();
const read=p=>fs.readFileSync(path.join(root,p),'utf8').replace(/\r\n/g,'\n');

const out=process.env.F111_QA_OUTPUT||path.join(path.dirname(root),'F111_WRITTEN_V2_QA_PRIVATE','QUIZZES_I2_V3_CONTRACT_DELTA_QA');fs.mkdirSync(out,{recursive:true});
const server=http.createServer((req,res)=>{const p=path.resolve(root,decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname).replace(/^\/+/,''));if(!p.startsWith(root+path.sep)||!fs.existsSync(p)||!fs.statSync(p).isFile()){res.statusCode=404;return res.end()}const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2'};res.setHeader('Content-Type',types[path.extname(p)]||'application/octet-stream');fs.createReadStream(p).pipe(res)});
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

 let checks=0;const t=(x,m)=>{assert.ok(x,m);checks++};
 for(let pc=1;pc<=8;pc++){await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/qa/f111_i2_v3/index.html?pc='+pc});await wait(300);
 t(await evaluate('!!window.F111_I2_V3_CONTRACT'),'adapter present');
 await evaluate('document.querySelector("button[data-answer]").click();true');t(await evaluate('document.querySelectorAll("[data-answer][aria-pressed=true]").length===1'),'single selection');
 t(await evaluate('(()=>{const c=window.F111_I2_V3_CONTRACT,m=window.F111_I2_V3_DRAFT['+(pc-1)+'];try{c.bind(m.id,{ok:true,quiz_id:m.id,estado:"BORRADOR",quiz_schema_version:"I1_V3_SLOTS_1",respuestas:{}});return false}catch(e){return true}})()'),'cross-level rejected');
 }
 await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/qa/f111_i2_v3/index.html?pc=1'});await wait(300);await evaluate('document.querySelectorAll("#nav button")[1].click();true');
 await evaluate('(()=>{const x=document.querySelector("input[data-answer]");x.value="synthetic";x.dispatchEvent(new Event("input",{bubbles:true}));document.querySelector("button[data-answer]").click();return true})()');
 await evaluate('document.querySelectorAll("#nav button")[2].click();document.querySelectorAll("#nav button")[1].click();true');t(await evaluate('document.querySelector("input[data-answer]").value==="synthetic"&&document.querySelectorAll("[data-answer][aria-pressed=true]").length===1'),'mixed slots resume');
 await evaluate('document.querySelectorAll("#nav button")[5].click();true');await evaluate('(()=>{const a=document.querySelectorAll("button[data-answer]");a[5].click();a[2].click();a[0].click();return true})()');t(await evaluate('document.querySelectorAll("[data-answer][aria-pressed=true]").length===3&&document.querySelectorAll("[data-answer][disabled]").length===3'),'cap three');
 await evaluate('document.querySelectorAll("button[data-answer]")[2].click();true');t(await evaluate('document.querySelectorAll("[data-answer][disabled]").length===0'),'deselect');
 t(exceptions.length===0,'no exceptions');fs.writeFileSync(path.join(out,'i2_contract_delta_report.json'),JSON.stringify({checks,exceptions},null,2));console.log(JSON.stringify({checks,exceptions:exceptions.length}));
}finally{if(ws)ws.close();browser.kill();server.close();try{fs.rmSync(profile,{recursive:true,force:true});}catch(_){}}
