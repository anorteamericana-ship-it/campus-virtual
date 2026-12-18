// QA E1: módulo de revisión de borradores visible únicamente en ruta Superadmin.
// Ejecuta un servidor HTTP localhost con datos ficticios. Nunca consulta Apps Script ni producción.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFileSync,existsSync,statSync,mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {createHash} from 'node:crypto';
import os from 'node:os';
import vm from 'node:vm';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
const repo=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..','..');
const mime={'.html':'text/html','.js':'text/javascript','.jsx':'text/plain','.css':'text/css','.json':'application/json','.mp3':'audio/mpeg','.svg':'image/svg+xml'};
const server=createServer((req,res)=>{
 let full;
 try{ full=path.resolve(repo,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname)); }
 catch{res.writeHead(400);return res.end();}
 if(!full.startsWith(repo+path.sep)||!existsSync(full)||!statSync(full).isFile()){res.writeHead(404);return res.end();}
 res.writeHead(200,{'content-type':mime[path.extname(full)]||'application/octet-stream'});
 res.end(readFileSync(full));
}).listen(0);
const origin='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--autoplay-policy=no-user-gesture-required']});
const page=await browser.newPage();
const results=[];
async function t(name,fn){
 try{await fn();results.push(['PASS',name]);}
 catch(e){results.push(['FAIL',name,String(e.message).slice(0,250)]);}
 console.log(results.at(-1).join(' '));
}
try{
 await t('01 La entrada directa de revisión no muestra preguntas',async()=>{
  await page.goto(origin+'/prototipos/exam_prep_lab/index.html?review=superadmin');
  await page.getByText(/banco de práctica público ha sido retirado/).waitFor();
  for(const name of ['form_a.json','form_b.json']){const response=await page.request.get(origin+'/prototipos/exam_prep_lab/forms/'+name);assert.equal(response.status(),404,'public bank must remain removed');}
  assert.equal(await page.locator('button[data-demo]').count(),0);
 });
 await page.goto(origin+'/login.html');
 await page.setContent('<div id="root"></div>');
 await page.addScriptTag({url:origin+'/vendor/react.js'});
 await page.addScriptTag({url:origin+'/vendor/react-dom.js'});
 await page.addScriptTag({url:origin+'/vendor/babel.js'});
 await page.evaluate(async()=>{
   const source=await fetch('/src/exam_prep_lab.jsx').then(r=>r.text());
   const js=Babel.transform(source,{presets:['react']}).code;
   (0,eval)(js);
 });
 for(const role of ['student','teacher','admin']){
  await t('02 Rol '+role+' no puede montar laboratorio',async()=>{
   await page.evaluate((role)=>{
    window.getSesion=()=>({rol:role});
    ReactDOM.render(React.createElement(ExamPrepLabView,{usuario:{rol:role},rolReal:role,previewMode:'superadmin'}),document.getElementById('root'));
   },role);
   await page.getByText('Acceso restringido').waitFor();
   assert.equal(await page.locator('iframe[data-epl-preview-frame]').count(),0);
   assert.equal(await page.locator('input[webkitdirectory]').count(),0);
  });
 }
 await t('03 Superadmin conserva únicamente el aviso de vista retirada',async()=>{
   await page.evaluate(()=>{
    window.getSesion=()=>({rol:'superadmin'});
    ReactDOM.render(React.createElement(ExamPrepLabView,{usuario:{rol:'superadmin'},rolReal:'superadmin',previewMode:'superadmin'}),document.getElementById('root'));
   });
   await page.locator('iframe[data-epl-preview-frame]').waitFor();
   const frame=page.frameLocator('iframe[data-epl-preview-frame]');
   await frame.getByText(/banco de práctica público ha sido retirado/).waitFor({timeout:25000});
   assert.equal(await frame.locator('button[data-demo], input, audio').count(),0);
 });
 await t('05 Azure local-only: catalog, SHA-256 and playback URL',async()=>{
   let folder=process.env.EPL_AZURE_FOLDER, temp;
   if(!folder){
     temp=mkdtempSync(path.join(os.tmpdir(),'epl-azure-qa-'));folder=temp;
     const ids=['DIR-P1','DIR-P2','DIR-P3','DIR-P4'];
     for(const form of ['A','B'])for(const [part,n] of [['P1',6],['P2',25],['G3',13],['G4',10]])for(let i=1;i<=n;i++)ids.push(`${form}-${part}-${String(i).padStart(2,'0')}`);
     const bytes=Buffer.from('local QA fixture, not production audio'),sha=createHash('sha256').update(bytes).digest('hex');
     const env={window:{}};vm.runInNewContext(readFileSync(path.join(repo,'prototipos/exam_prep_lab/audio_manifest.js'),'utf8'),env);
     const clips={};ids.forEach((id,i)=>{mkdirSync(path.join(folder,id));writeFileSync(path.join(folder,id,id+'.mp3'),bytes);clips[id]={audio_asset:id+'/'+id+'.mp3',duration:1,status:i<28?'PASS':'FAIL',sha256:sha,draft:true,source_text_sha:env.window.EPL_AUDIO.clips[id].text_sha};});
     writeFileSync(path.join(folder,'audio_manifest_azure_draft.json'),JSON.stringify({schema:'azure-draft-v1',complete:true,clips}));
   }
   try{
    const panel=page.getByRole('region',{name:'Revisión interna de audio Azure'});
    await panel.locator('input[type=file]').setInputFiles(folder);
    await panel.getByText(/112 pistas localizadas · 28 PASS/).waitFor({timeout:30000});
    await panel.getByRole('button',{name:'Verificar y escuchar'}).click();
    await panel.getByText(/SHA-256 coincide/).waitFor();
    assert.match(await panel.locator('audio').getAttribute('src'),/^blob:/);
    if(process.env.EPL_AZURE_FOLDER){
      for(const id of ['A-P1-01','A-P2-05','A-G3-01','A-G4-01','B-G3-02','B-G4-01']){
        await panel.locator('select').selectOption(id);await panel.getByRole('button',{name:'Verificar y escuchar'}).click();
        await panel.getByText(new RegExp(id+' · .*SHA-256 coincide')).waitFor();
        await panel.locator('audio').evaluate(a=>new Promise((resolve,reject)=>{if(a.readyState>=1&&a.duration>0)return resolve();a.onloadedmetadata=()=>a.duration>0?resolve():reject(Error('duration'));a.onerror=()=>reject(Error('audio decode'));}));
      }
    }
    await panel.getByRole('button',{name:'Usar Azure DRAFT en simulacro local'}).click();
    await panel.getByText(/112\/112 huellas verificadas/).waitFor({timeout:60000});
    const frame=page.frameLocator('iframe[data-epl-preview-frame]');
    await frame.getByText(/banco de práctica público ha sido retirado/).waitFor({timeout:30000});
    assert.equal(await page.evaluate(()=>Object.keys(window.EPL_AZURE_LOCAL_REVIEW||{}).length),112);
    assert.equal(await frame.locator('audio, input, button[data-demo]').count(),0);
    await panel.getByRole('button',{name:'Volver a Kokoro'}).click();
    await panel.getByText(/Kokoro restaurado/).waitFor();
    await frame.getByText(/banco de práctica público ha sido retirado/).waitFor({timeout:30000});
    assert.equal(await page.evaluate(()=>Object.keys(window.EPL_AZURE_LOCAL_REVIEW||{}).length),0);
   }finally{if(temp&&path.dirname(path.resolve(temp))===path.resolve(os.tmpdir())&&path.basename(temp).startsWith('epl-azure-qa-'))rmSync(temp,{recursive:true,force:true});}
 });
 await t('04 Separación de menú y rutas por rol real',async()=>{
   const app=readFileSync(path.join(repo,'src','app.jsx'),'utf8');
   const side=readFileSync(path.join(repo,'src','sidebar.jsx'),'utf8');
   assert.match(side,/esSuperadmin\s*\?\s*\[\{\s*id:\s*'exam_prep_lab'/);
   assert.match(app,/exam_prep_lab:\s*rolReal\s*===\s*'superadmin'/);
   assert.match(app,/F96_LAZY\.exam_prep_lab/);
   assert.match(app,/ExamPrepLabView/);
 });
}finally{await browser.close();server.close();}
const fail=results.filter(r=>r[0]==='FAIL').length;
console.log((results.length-fail)+'/'+results.length+' PASS');
process.exitCode=fail?1:0;
