
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import cp from 'node:child_process';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),root=process.cwd();
const read=p=>fs.readFileSync(path.join(root,p),'utf8').replace(/\r\n/g,'\n');

const out=process.env.F111_QA_OUTPUT||path.join(path.dirname(root),'F111_WRITTEN_V2_QA_PRIVATE','QUIZZES_I2_V3_PREVIEW');fs.mkdirSync(out,{recursive:true});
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

 let checks=0,views=0;const t=(x,m)=>{assert.ok(x,m);checks++};const reports=[];
 if(process.argv.includes('--i1-contract-only')){
 await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/qa/f111_i1_v3/index.html?pc=3'});await wait(350);
 t(await evaluate('!!window.F111_I1_V3_CONTRACT'),'adapter loaded');await evaluate('document.querySelectorAll("#nav button")[5].click();true');
 await evaluate('document.querySelectorAll("button[data-answer]")[0].click();true');t(await evaluate('document.querySelectorAll("[aria-pressed=true]").length===1'),'I1 adapter choice');
 await evaluate('document.querySelectorAll("#nav button")[1].click();true');await evaluate('(()=>{const a=document.querySelector("input[data-answer]");a.value="synthetic";a.dispatchEvent(new Event("input",{bubbles:true}));return true})()');
 await evaluate('document.querySelectorAll("#nav button")[2].click();document.querySelectorAll("#nav button")[1].click();true');t(await evaluate('document.querySelector("input[data-answer]").value==="synthetic"'),'I1 adapter text resume');
 for(const pc of [2,4]){await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/qa/f111_i1_v3/index.html?pc='+pc});await wait(300);await evaluate('document.querySelectorAll("#nav button")['+(pc===2?6:5)+'].click();true');t(await evaluate('document.getElementById("panel").textContent.includes("Editorial acceptance pending")'),'blocked model warning');t(await evaluate('(()=>{const a=window.F111_I1_V3_CONTRACT,id=window.F111_I1_V3_DRAFT['+(pc-1)+'].id;try{a.bind(id,{ok:true,quiz_id:id,estado:"SIN_INICIAR",quiz_schema_version:a.version,respuestas:{}});return false}catch(e){return true}})()'),'blocked adapter');}
 t(exceptions.length===0,'no I1 delta exceptions');fs.writeFileSync(path.join(out,'i1_contract_delta_report.json'),JSON.stringify({checks,exceptions},null,2));console.log(JSON.stringify({checks,exceptions:exceptions.length}));
 }else{
 for(const width of [1280,390]){await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
 for(let pc=1;pc<=8;pc++){await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/qa/f111_i2_v3/index.html?pc='+pc});await wait(250);
 const n=await evaluate('document.querySelectorAll("#nav button").length');t(n>=6&&n<=7,'section count');t(await evaluate('document.getElementById("meta").textContent.includes("25 points")'),'exact model points');
 for(let i=0;i<n;i++){await evaluate('document.querySelectorAll("#nav button")['+i+'].click();true');await wait(25);
 const z=await evaluate('(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,rows:document.querySelectorAll("[data-row]").length,controls:document.querySelectorAll("[data-answer]").length,broken:[...document.images].filter(x=>!x.complete||!x.naturalWidth).length,title:document.querySelector("h2").textContent}))()');
 t(z.scroll<=z.width+1,'overflow '+pc+' '+i+' '+width);t(z.rows>0&&z.controls>0,'interactive section');t(z.broken===0,'logo');views++;reports.push({pc,width,section:i+1,...z});
 if(i===n-1){const shot=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(out,'I2_PC'+pc+'_'+width+'.png'),Buffer.from(shot.data,'base64'));}
 }}}
 await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/qa/f111_i2_v3/index.html?pc=1'});await wait(300);await evaluate('document.querySelectorAll("#nav button")[1].click();true');t(await evaluate('document.querySelectorAll("button[data-answer]").length===12&&document.querySelectorAll("input[data-answer]").length===4'),'choice plus rewrite');
 await evaluate('document.querySelectorAll("#nav button")[5].click();true');await evaluate('(()=>{const a=document.querySelectorAll("button[data-answer]");for(let i=0;i<3;i++)a[i].click();return true})()');t(await evaluate('document.querySelectorAll("[data-answer][aria-pressed=true]").length===3&&document.querySelectorAll("[data-answer][disabled]").length===3'),'three selection cap');
 await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/qa/f111_i2_v3/index.html?pc=3'});await wait(300);await evaluate('document.querySelectorAll("#nav button")[2].click();true');t(await evaluate('[...document.querySelectorAll("[data-row] strong")].filter(x=>["scratch","dented","leak","crack","stained"].includes(x.textContent)).length===5'),'five source emphasis words');
 await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/qa/f111_i2_v3/index.html?pc=7'});await wait(300);await evaluate('document.querySelectorAll("#nav button")[3].click();true');t(await evaluate('document.querySelectorAll("input[data-answer]").length===3'),'fixed example excluded');
 t(exceptions.length===0,'no I2 exceptions');fs.writeFileSync(path.join(out,'report.json'),JSON.stringify({checks,views,exceptions,reports},null,2));console.log(JSON.stringify({checks,views,exceptions:exceptions.length,screenshots:16}));
 }
}finally{if(ws)ws.close();browser.kill();server.close();try{fs.rmSync(profile,{recursive:true,force:true});}catch(_){}}
