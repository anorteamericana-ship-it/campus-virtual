const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const base=path.resolve(__dirname,'../prototipos/exam_prep_lab');
test('no public bank files and public demo cannot load them',()=>{
 for(const f of ['forms/form_a.js','forms/form_b.js','forms/form_a.json','forms/form_b.json','content/form_a_1_listening.src.js'])assert(!fs.existsSync(path.join(base,f)));
 const html=fs.readFileSync(path.join(base,'index.html'),'utf8');assert(!html.includes("'forms/form_a.js'"));assert(html.includes('Piloto privado'));
});
test('privateClip verifies hash and refuses access denial or corrupt bytes',async()=>{
 const context={window:{},crypto:crypto.webcrypto,Uint8Array,atob,URL,Blob};vm.runInNewContext(fs.readFileSync(path.join(base,'epl_apps_script_adapter.js'),'utf8'),context);
 const A=context.window.EPLAppsScript;const bytes=Buffer.from('fixture');const r={ok:true,clip_id:'A-G3-01',mime:'audio/mpeg',sha256:crypto.createHash('sha256').update(bytes).digest('hex'),seconds:10,questions_at:7,base64:bytes.toString('base64')};
 const c=await A.privateClip({call:async()=>r},r.clip_id);assert(c.url.startsWith('blob:'));assert.equal(c.questions_at,7);URL.revokeObjectURL(c.url);
 await assert.rejects(()=>A.privateClip({call:async()=>({ok:false,error:'sin_acceso'})},r.clip_id));
 await assert.rejects(()=>A.privateClip({call:async()=>({...r,base64:'YQ=='})},r.clip_id));
});
test('student menu depends on server access; pilot warning present',()=>{
 const src=fs.readFileSync(path.resolve(__dirname,'../src/app.jsx'),'utf8'),side=fs.readFileSync(path.resolve(__dirname,'../src/sidebar.jsx'),'utf8'),app=fs.readFileSync(path.join(base,'epl_app.js'),'utf8');
 assert(src.includes("action:'pilotAccess'"));assert(side.includes('prepAccess?'));assert(app.includes('no certifica competencias'));
});
