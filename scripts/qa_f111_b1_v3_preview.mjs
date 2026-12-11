
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import cp from 'node:child_process';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),root=process.cwd();
const read=p=>fs.readFileSync(path.join(root,p),'utf8').replace(/\r\n/g,'\n');

const out=process.env.F111_QA_OUTPUT||path.join(path.dirname(root),'F111_WRITTEN_V2_QA_PRIVATE','QUIZZES_B1_V3_PREVIEW');fs.mkdirSync(out,{recursive:true});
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

 if(process.argv.includes('--pc03-history-only')){
  let checks=0;const t=(x,m)=>{assert.ok(x,m);checks++};
  await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/modulos/qz_b1_pc02_pc03_digital.html?leccion=13&grupo=SYN&review=1'});await wait(400);
  const snapshot=async(data,section)=>{await evaluate('window.postMessage('+JSON.stringify({type:'F111_PC23_TEACHER_REVIEW',leccion:13,grupo:'SYN',respuestas:data})+',location.origin);true');await wait(100);await evaluate('document.querySelectorAll("#nav button,#tabs button")['+section+'].click();true');return await evaluate('({archive:[...document.querySelectorAll(".f111-qz-archived")].map(x=>x.textContent),selected:[...document.querySelectorAll(".f111-qz-error-choice[aria-pressed=true]")].map(x=>x.textContent),enabled:document.querySelectorAll(".f111-qz-error-choice:not([disabled])").length})')};
  let h=await snapshot({E1:'b',F2:'have',F6:'2'},5);t(h.archive.some(x=>x.endsWith('have'))&&h.archive.some(x=>x.endsWith('2')),'historical raw text and numeric-looking value');t(h.selected.length===0,'no guessed historical position');t(h.enabled===0,'teacher readonly');
  h=await snapshot({E1:'b',F2:'have'},4);t(h.archive.some(x=>x.includes('E1: b')),'historical E1 visible');
  h=await snapshot({__f111_schema:'PC03_V3_POSITION',F2:'3'},5);t(h.selected.length===1&&h.selected[0]==='have','V3 explicit position');t(h.archive.length===0,'no stale student values');
  h=await snapshot({__f111_schema:'PC03_V3_POSITION',F2:'3'},4);t(h.archive.length===0,'V3 E1 not archived');
  t(exceptions.length===0,'no JS exceptions');fs.writeFileSync(path.join(out,'pc03_history_report.json'),JSON.stringify({checks,exceptions:exceptions.length,scope:'isolated teacher review UI'},null,2));console.log('PC03_HISTORY',JSON.stringify({checks,exceptions:exceptions.length}));
 }else{
 const results=[],failures=[];
 const lessons=[4,8,13,16,21,24,28,30];
 if(!process.argv.includes("--audio-only")) for(const width of [1280,390])for(let i=0;i<lessons.length;i++){
  const pc=i+1,lesson=lessons[i],file=pc===1?'qz_b1_pc01_digital.html':pc<=3?'qz_b1_pc02_pc03_digital.html':'qz_b1_pc04_pc08_digital.html';
  await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
  await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/modulos/'+file+'?leccion='+lesson});
  await wait(400);
  let n=await evaluate('document.querySelectorAll("#tabs button,#nav button").length').catch(()=>0);
  if(!n){failures.push({pc,width,error:'No navigation'});continue;}
  for(let j=0;j<n;j++){
   await evaluate('document.querySelectorAll("#tabs button,#nav button")['+j+'].click();true');await wait(90);
   const dom=await evaluate('({heading:document.querySelector(".f111-qz-section-head h2")?.textContent,items:!!document.querySelector(".f111-qz-items"),overflow:document.documentElement.scrollWidth>innerWidth+2,broken:[...document.querySelectorAll("img")].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.getAttribute("src")),pending:!!document.querySelector(".f111-qz-media-pending"),points:document.querySelector(".f111-qz-points")?.textContent})');
   if(!dom.heading||!dom.items||dom.overflow||dom.broken.length)failures.push({pc,width,section:j+1,...dom});
   const size=(await send('Page.getLayoutMetrics')).cssContentSize;const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width,height:Math.ceil(size.height),scale:1}});const filename='PC0'+pc+'_'+String.fromCharCode(65+j)+'_'+width+'.png';fs.writeFileSync(path.join(out,filename),Buffer.from(shot.data,'base64'));results.push({pc,width,section:String.fromCharCode(65+j),filename,...dom});
  }
  console.log('PC0'+pc,width,n+' sections');
 }
 let audioMock=null;
 if(process.argv.includes('--audio-only')){
 await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/modulos/qz_b1_pc01_digital.html?preview=1'});await wait(500);
 audioMock=await evaluate(`(async()=>{const wait=ms=>new Promise(r=>setTimeout(r,ms));const box=document.createElement('div');document.body.append(box);let calls=0,eligible=true;const audio=F111QuizUI.audio({pc:1,eligible:()=>eligible,request:async()=>{calls++;if(calls===1)return {ok:false,error:'quiz_no_habilitado_por_docente'};const bytes=new Uint8Array(await fetch('../media/qz32/b1_pc01_listening_track01.mp3').then(r=>r.arrayBuffer()));let raw='';for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));return {ok:true,quiz_id:'IC5_B1_WQ01',mime:'audio/mpeg',bytes:bytes.length,audio_base64:btoa(raw)}}});audio.mount(box);let start=performance.now();const first=audio.load();await wait(100);const preparing=audio.state().state==='loading';await first;const elapsed=performance.now()-start;const denied=audio.state().state==='error'&&box.textContent.includes('opened this quiz yet');box.querySelector('button').click();for(let i=0;i<100&&audio.state().state==='loading';i++)await wait(100);const ready=audio.state().state==='ready'&&box.querySelector('audio')?.src.startsWith('blob:');eligible=false;audio.mount(box);const cleared=!box.querySelector('audio');audio.dispose();return {calls,preparing,elapsed,denied,ready,cleared}})()`);
 assert.ok(audioMock.calls===2&&audioMock.preparing&&audioMock.elapsed>=590&&audioMock.denied&&audioMock.ready&&audioMock.cleared,JSON.stringify(audioMock));console.log('AUDIO_MOCK',JSON.stringify(audioMock));}
 const report={captures:results.length,failures,exceptions,results,audioMock,scope:'local preview; network HTTPS blocked; no real session or writes; media-pending intentional'};fs.writeFileSync(path.join(out,process.argv.includes('--audio-only')?'quiz_audio_mock_report.json':'quiz_preview_report.json'),JSON.stringify(report,null,2));console.log('RESULT',JSON.stringify({captures:results.length,failures,exceptions,out}));if(failures.length||exceptions.length)process.exitCode=1;
 }
}finally{if(ws)ws.close();browser.kill();server.close();try{fs.rmSync(profile,{recursive:true,force:true});}catch(_){}}
