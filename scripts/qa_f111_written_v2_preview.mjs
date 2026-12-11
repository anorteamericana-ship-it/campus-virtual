
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import cp from 'node:child_process';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),root=process.cwd();
const read=p=>fs.readFileSync(path.join(root,p),'utf8').replace(/\r\n/g,'\n');
const data=read('src/examenes_data.jsx'),render=read('src/examenes_render.jsx');
const models=Object.fromEntries([...data.matchAll(/^const EXAM_[A-Z0-9_]+ = (\{.*\});$/gm)].map(x=>{const m=JSON.parse(x[1]);return [m.id,m]}));
const old=cp.execFileSync('git',['show','ee64e05e6cdf00f545656c19d779905851febe4e:src/examenes_data.jsx'],{encoding:'utf8',maxBuffer:2e7});
const before=Object.fromEntries([...old.matchAll(/^const EXAM_[A-Z0-9_]+ = (\{.*\});\r?$/gm)].map(x=>{const m=JSON.parse(x[1]);return [m.id,m]}));
const names=['examenes_css.jsx','examenes_appcss.jsx','examenes_data.jsx','examenes_render.jsx','examenes_modes.jsx','examenes_app.jsx'];
const bundle=read('src/examenes_bundle.jsx'),header=bundle.slice(0,bundle.indexOf('// ===== '+names[0]+' ====='));
let checks=0;
const test=(v,msg)=>{assert.ok(v,msg);checks++};
const ids=s=>s.type==='matching'?(s.left||[]).map(q=>s.letter+q.n):s.type==='table-fill'?(s.rows||[]).filter(q=>!q.fixed).map(q=>q.id):(s.questions||s.blanks||[]).map(q=>q.id);
test(Object.keys(models).length===16,'16 models');
let dialogs=0,errors=0,matching=0,phrases=0,words=0,arrange=0,readings=0;
for(const [id,m] of Object.entries(models)){
 test(m.item_schema_version==='F111_WRITTEN_V2','version');
 test(JSON.stringify(before[id].sections.flatMap(ids))===JSON.stringify(m.sections.flatMap(ids)),'IDs');
 test(m.sections.reduce((n,s)=>n+Number(s.points||0),0)===50,'50 points');
 for(const s of m.sections){
  if(s.dialogue_lines){dialogs++;test(s.questions.every(q=>!q.a&&!q.b&&q.blank_count>0),'no fragments');}
  if(s.type==='error-correction')for(const q of s.questions){errors++;test(Array.isArray(q.tokens)&&!q.html&&!Object.hasOwn(q,'incorrect_index')&&!Object.hasOwn(q,'correct')&&!Object.hasOwn(q,'accepted'),'no key marker');}
  if(s.type==='matching')s.v2_phrase_bank?phrases++:matching++;
  if(s.v2_word_bank)words++;
  if(s.type==='arrange')arrange++;
  if(s.type==='reading-tf')readings++;
 }
}
test(JSON.stringify([dialogs,errors,matching,phrases,words,arrange,readings])===JSON.stringify([10,56,12,2,8,6,12]),'counts');
test(bundle===header+names.map(n=>'// ===== '+n+' =====\n\n'+read('src/'+n)+'\n').join(''),'bundle 6/6');
const Babel=require(path.join(root,'vendor','babel.js'));
Babel.transform(bundle,{presets:['react'],sourceType:'script'});checks++;
console.log(JSON.stringify({static_checks:checks,models:16,dialogs,errors,matching,phrases,words,arrange,readings,bundle:'6/6'}));
if(!process.argv.includes('--browser'))process.exit(0);
const out=process.env.F111_QA_OUTPUT||path.join(path.dirname(root),'F111_WRITTEN_V2_QA_PRIVATE');
fs.mkdirSync(out,{recursive:true});
const fixture=[
'ListeningMedia=function({sec}){return <div className="exs-listen">Local QA: original audio not exercised (section {sec.listening})</div>};',
'const qaRoot=ReactDOM.createRoot(document.getElementById("root"));',
'function QAFixture({id}){const [answers,setAnswers]=React.useState({});window.qaAnswers=answers;return <ExamShell exam={window.EXAMS[id]} answers={answers} mode="student" onAnswer={(k,v)=>setAnswers(a=>({...a,[k]:v}))} meta={{nombre:"Synthetic QA",fecha:"2026-12-10",grupo:"QA ONLY"}}/>;}',
'window.qaSetModel=id=>{qaRoot.render(<QAFixture key={id} id={id}/>);};',
'window.qaReady=true;'
].join('\n');
const js=Babel.transform(read('src/examenes_css.jsx')+'\n'+data+'\n'+render+'\n'+fixture,{presets:['react'],sourceType:'script'}).code;
const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/styles/tokens.css"><link rel="stylesheet" href="/styles/f111_items.css"><style>body{margin:0;padding:12px;background:#f5f7fa}#root{max-width:1100px;margin:auto}*{box-sizing:border-box}</style></head><body><div id="root"></div><script src="/vendor/react.js"></script><script src="/vendor/react-dom.js"></script><script src="/qa.js"></script></body></html>';
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://127.0.0.1');
 if(u.pathname==='/'){res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(html);}
 if(u.pathname==='/qa.js'){res.setHeader('Content-Type','application/javascript; charset=utf-8');return res.end(js);}
 const rel=decodeURIComponent(u.pathname).replace(/^\/+/,'');const p=path.resolve(root,rel);
 if(!p.startsWith(root+path.sep)||!fs.existsSync(p)||!fs.statSync(p).isFile()){res.statusCode=404;return res.end();}
 const types={'.js':'application/javascript','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2'};
 res.setHeader('Content-Type',(types[path.extname(p)]||'application/octet-stream')+(p.endsWith('.css')?'; charset=utf-8':''));fs.createReadStream(p).pipe(res);
});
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
 await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/'});
 for(let i=0;i<100&&!await evaluate('!!window.qaReady').catch(()=>false);i++)await wait(100);
 assert.ok(await evaluate('!!window.qaReady'),'fixture ready');
 const results=[];
 for(const [id,m] of Object.entries(models).filter(([id])=>!process.env.F111_QA_MODELS||process.env.F111_QA_MODELS.split(',').includes(id)))for(const width of [1280,390]){
   await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
   await evaluate('window.qaSetModel('+JSON.stringify(id)+'); true');
   await wait(180);
   const dom=await evaluate('({sections:document.querySelectorAll(".exs").length,overflow:document.documentElement.scrollWidth>innerWidth+2,rendered:!!document.querySelector(".ex-shell"),width:innerWidth})');
   if(!dom.rendered||dom.sections!==m.sections.length)throw Error('model render failed '+id+' '+width+' '+JSON.stringify(dom));
   const size=(await send('Page.getLayoutMetrics')).cssContentSize;
   const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width,height:Math.ceil(size.height),scale:1}});
   const filename=id+'_'+width+'.png';fs.writeFileSync(path.join(out,filename),Buffer.from(shot.data,'base64'));
   const targets=process.env.F111_QA_SECTION_TARGETS?JSON.parse(process.env.F111_QA_SECTION_TARGETS):{};
   for(const letter of (targets[id]||[])){
     const index=m.sections.findIndex(s=>s.letter===letter);assert.ok(index>=0,'target section');
     if(process.env.F111_QA_READING_PHOTOS==='YES'){
       const photo=m.sections[index].reading_photo;assert.ok(photo,'target reading photo');
       await evaluate('(()=>{const img=document.querySelectorAll(".exs")['+index+'].querySelector(".f111-reading img");if(!img)throw Error("missing image");img.scrollIntoView();return true})()');
       let media=null;for(let poll=0;poll<30;poll++){media=await evaluate('(()=>{const img=document.querySelectorAll(".exs")['+index+'].querySelector(".f111-reading img");return {complete:img.complete,w:img.naturalWidth,h:img.naturalHeight,alt:img.alt,src:img.getAttribute("src")}})()');if(media.complete&&media.w)break;await wait(100);}
       assert.ok(media.complete&&media.w===1200&&media.h===800&&media.alt&&media.src===photo,'reading photo loaded '+id+' '+width);console.log('PHOTO_PASS',id,letter,width);
     }
     const rect=await evaluate('(()=>{const e=document.querySelectorAll(".exs")['+index+'];const r=e.getBoundingClientRect();return {x:r.x+scrollX,y:r.y+scrollY,width:r.width,height:r.height};})()');
     assert.ok(rect.width>0&&rect.height>0,'section visible');
     const sectionShot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:Math.max(0,Math.floor(rect.x)),y:Math.max(0,Math.floor(rect.y)),width:Math.ceil(rect.width),height:Math.ceil(rect.height),scale:1}});
     fs.writeFileSync(path.join(out,id+'_'+letter+'_'+width+'.png'),Buffer.from(sectionShot.data,'base64'));
     console.log('SECTION',id,letter,width);
   }
   if(process.env.F111_QA_FOCUS==='YES'&&id==='B1_WRITTEN_L18_TEST1_A'){
     const focus=await evaluate('(()=>{const slot=document.querySelector("[data-question-id=F1] .f111-slot");slot.click();return true;})()');assert.ok(focus);await wait(100);
     await evaluate('(()=>{const section=document.querySelector("[data-question-id=F1]").closest(".f111-bank");const choice=[...section.querySelectorAll(".f111-bank-options button")].find(b=>!b.disabled);choice.click();return true;})()');await wait(100);
     const advanced=await evaluate('document.activeElement.closest("[data-question-id]")?.dataset.questionId==="F2"&&!!window.qaAnswers.F1');assert.ok(advanced,'word bank keyboard focus advances');console.log('WORD_BANK_FOCUS',width,'PASS');
   }
   results.push({id,width,sections:dom.sections,overflow:dom.overflow,filename});
   console.log('CAPTURE',id,width,'overflow='+dom.overflow);
 }
 const report={captures:results.length,overflow:results.filter(x=>x.overflow).length,exceptions:exceptions.length,results,scope:'offline synthetic candidate; no authenticated acceptance or audio'};
 fs.writeFileSync(path.join(out,'preview_report.json'),JSON.stringify(report,null,2));console.log('BROWSER_RESULT',JSON.stringify({captures:report.captures,overflow:report.overflow,exceptions:report.exceptions,out}));
}finally{if(ws)ws.close();browser.kill();server.close();try{fs.rmSync(profile,{recursive:true,force:true});}catch(_){}}
