const assert=require('node:assert/strict'),fs=require('node:fs');
const puppeteer=require(process.env.QZ_PUPPETEER||'puppeteer');
const sources=['src/student_b1_progress_f111.js','src/student_pc01_f111.js'].map(x=>fs.readFileSync(x,'utf8'));
(async()=>{
 const b=await puppeteer.launch({headless:true,args:['--no-sandbox']});
 try{
 const p=await b.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.setContent('<div id="root"><aside data-role="student"><button data-nav-id="evaluaciones">Evaluaciones</button></aside><section data-screen-label="Estudiante · Evaluaciones"><div role="tablist"></div></section></div>');
 await p.evaluate(()=>{window.qaRole='teacher';window.getSesion=()=>({rol:window.qaRole});window.getSessionToken=()=> 'SYNTHETIC';window.F111_QZ_API_URL='https://synthetic.invalid';window.calls=[];window.running=0;window.maxAttempt=0;window.fetch=async(url,opts)=>{const q=JSON.parse(opts.body);window.calls.push(q.fn);let result={ok:true};if(q.fn==='qzProgressStudentActive')result={ok:true,disponible:false};else if(q.fn==='qzProgressStudentB1Active')result={ok:true,codigo_estudiante:'QA',quizzes:[{quiz_id:'IC5_B1_WQ02',grupo:'QA-GROUP',nivel:'B1',leccion:8,peso_oficial:0},{quiz_id:'IC5_B1_WQ03',grupo:'QA-GROUP',nivel:'B1',leccion:13,peso_oficial:0}]};else if(q.fn==='qzProgressMyAttempt'){window.running++;window.maxAttempt=Math.max(window.maxAttempt,window.running);await new Promise(r=>setTimeout(r,150));window.running--;result={ok:true,quiz_id:q.leccion===8?'IC5_B1_WQ02':'IC5_B1_WQ03',estado:'BORRADOR'}};return {ok:true,json:async()=>result}}});
 for(const source of sources)await p.addScriptTag({content:source});
 await new Promise(r=>setTimeout(r,200));assert.deepEqual(await p.evaluate(()=>calls),[]);
 await p.evaluate(()=>{window.qaRole='student';window.dispatchEvent(new Event('an:session-changed'))});
 await p.waitForFunction(()=>document.querySelectorAll('.f111-b1-extra-card').length===2&&window.calls.filter(x=>x==='qzProgressMyAttempt').length===2&&window.running===0);
 assert.equal(await p.evaluate(()=>window.maxAttempt),1);
 await p.evaluate(()=>{const modal=document.createElement('div');modal.className='f111-b1-extra-modal';document.body.append(modal);window.callsBefore=window.calls.length;window.dispatchEvent(new Event('an:session-changed'));window.dispatchEvent(new Event('focus'))});
 await new Promise(r=>setTimeout(r,200));assert.equal(await p.evaluate(()=>window.calls.length),await p.evaluate(()=>window.callsBefore));
 await p.evaluate(()=>{document.querySelector('.f111-b1-extra-modal').remove();window.dispatchEvent(new Event('an:session-changed'))});
 await p.waitForFunction(()=>window.calls.length>window.callsBefore);assert.deepEqual(errors,[]);
 console.log('PASS: no teacher calls, student invitations visible, attempt queries serial, pause during quiz, resume after close');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

