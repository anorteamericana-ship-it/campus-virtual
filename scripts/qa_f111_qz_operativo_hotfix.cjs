const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const puppeteer=require(process.env.QZ_PUPPETEER||'puppeteer');
const root=process.cwd(),audio=fs.readFileSync(path.join(root,'media/qz32/b1_pc02_listening_track02.mp3')).toString('base64');
(async()=>{
 const browser=await puppeteer.launch({headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
 try{
 for(const [lesson,no,file] of [[13,3,'qz_b1_pc02_pc03_digital.html'],[16,4,'qz_b1_pc04_pc08_digital.html']]){
  let state='BORRADOR',answers={A1:'draft'},calls=[],audioCalls=0,errors=[];
  const p=await browser.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());
  await p.evaluateOnNewDocument(()=>{window.getSessionToken=()=> 'SYNTHETIC';sessionStorage.setItem('an_usuario',JSON.stringify({token:'SYNTHETIC'}));window.F111_QZ_API_URL='https://synthetic.invalid/exec'});
  await p.setRequestInterception(true);
  p.on('request',async req=>{
   if(req.url().startsWith('https://synthetic.invalid/')){
    const d=JSON.parse(req.postData()||'{}'),id='IC5_B1_WQ0'+no;calls.push(d.fn);let out={ok:true,quiz_id:id};
    if(d.fn==='qzProgressGet')Object.assign(out,{nivel:'B1',leccion:lesson,peso_oficial:0,disponible_hoy:true});
    else if(d.fn==='qzProgressMyAttempt')Object.assign(out,{estado:state,respuestas:answers});
    else if(d.fn==='qzProgressAudio'){audioCalls++;if(audioCalls===1)out={ok:false,error:'synthetic_audio_error'};else Object.assign(out,{mime:'audio/mpeg',audio_base64:audio});}
    else if(d.fn==='qzProgressSaveDraft'){await new Promise(r=>setTimeout(r,1800));if(state!=='ENTREGADO'){answers=d.respuestas;state='BORRADOR'};Object.assign(out,{estado:state});}
    else if(d.fn==='qzProgressSubmit'){answers=d.respuestas;state='ENTREGADO';Object.assign(out,{estado:state});}
    else out={ok:false};
    return req.respond({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(out)});
   }else if(req.url().startsWith('file:')||req.url().startsWith('blob:'))return req.continue();else return req.abort();
  });
  await p.goto('file:///'+path.join(root,'modulos',file).replaceAll('\\','/')+'?live=1&leccion='+lesson+'&grupo=QA-SYNTH-GROUP',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>{const x=document.querySelector('[data-voice-retry]');return x&&!x.hidden});
  assert.equal(await p.$eval('audio',e=>e.hasAttribute('src')),false);
  await p.click('[data-voice-retry]');
  await p.waitForFunction(()=>{const a=document.querySelector('audio');return a&&a.duration>0},{timeout:15000});
  await p.evaluate(()=>{const e=document.querySelector('#panel input[type=text]');if(e){e.value='latest answer';e.dispatchEvent(new Event('input',{bubbles:true}))}else{const r=document.querySelector('#panel input[type=radio]');r.click()}});
  await p.evaluate(()=>Array.from(document.querySelectorAll('.actions button')).find(b=>b.textContent.includes('GUARDAR BORRADOR')).click());
  await p.waitForFunction(()=>document.querySelector('.actions button').disabled||document.querySelectorAll('.actions button')[1].disabled);
  await p.evaluate(()=>Array.from(document.querySelectorAll('#nav button')).at(-1).click());
  assert.equal(await p.$eval('#finish',e=>e.disabled),false,'submit available while saving draft');
  await p.click('#finish');
  await p.waitForFunction(()=>document.querySelector('.notice').textContent.includes('QUIZ ENTREGADO'),{timeout:15000});
  assert.equal(calls.filter(x=>x==='qzProgressSubmit').length,1);assert.ok(calls.indexOf('qzProgressSaveDraft')<calls.indexOf('qzProgressSubmit'));
  assert.equal(state,'ENTREGADO');assert.equal(audioCalls,2);assert.deepEqual(errors,[]);
  console.log('PASS PC0'+no+' audio retry + playable sample + draft queue + one submit + readback');
  await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

