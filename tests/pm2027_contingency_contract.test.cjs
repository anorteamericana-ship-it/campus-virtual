const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'..');
const src=fs.readFileSync(path.join(root,'src/teacher_views.jsx'),'utf8').replace(/\r\n/g,'\n');
const between=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert.ok(i>=0&&j>i);return src.slice(i,j)};
const rowsFn=new Function('batch',between('  const batchParse=','  React.useEffect(()=>{\n    if(!batchDirty')+'\nreturn {batchChanges,batchInvalid};');
const batch={scope:'QA',key:'ESCRITO_1',max:5,eligible:{'1':null,'2':3},values:{'1':'0','2':'3'},comments:{'1':'Google Forms','2':'New comment'},priorComments:{'1':'','2':'Old comment'},commentEnabled:true};
test('contingency preserves zero and allows comment-only changes, with no grade fabricated',()=>{
 const r=rowsFn(batch);assert.equal(r.batchInvalid,false);assert.equal(r.batchChanges.length,2);
 assert.equal(r.batchChanges[0].puntos,0);assert.equal(r.batchChanges[1].comentario_previo,'Old comment');
 assert.equal(rowsFn({...batch,values:{'1':'','2':'3'}}).batchInvalid,true);
 assert.equal(rowsFn({...batch,values:{'1':'6','2':'3'}}).batchInvalid,true);
 assert.equal(rowsFn({...batch,commentEnabled:false}).batchChanges.length,1);
});
test('existing save route sends comments ONLY when backend advertises capability',async()=>{
 const source=between('  const saveBatch=','  const batchCell=');
 const create=new Function('batch','batchChanges','postTeacher','setBatchNotice',`const batchBusyRef={current:false},batchScopeRef={current:'QA'},batchInvalid=false,panelReady=true,groupCode='G',nivel='B1',tr=x=>x,window={confirm:()=>true},setBatchEdit=()=>{},recargarPanel=()=>{}; ${source};return saveBatch;`);
 for(const commentEnabled of [false,true]){
  let received,notice;
  const state={...batch,commentEnabled};
  const run=create(state,rowsFn(state).batchChanges,async(fn,body)=>{
   assert.equal(fn,'registrarNotaComponenteOficial');received=body;
   return {ok:true,version:'F112_NOTAS_LOTE_1',cod_grupo:'G',nivel:'B1',tipo_eval:'ESCRITO_1',rows:body.rows.map(r=>({...r,ok:true}))};
  },v=>notice=v);await run();
  assert.equal(received.confirmar,true);assert.equal(Object.hasOwn(received.rows[0],'comentario'),commentEnabled);
  assert.match(notice,/notas guardadas/);
 }
});
test('teacher workspace and app compile with the same bundled Babel used by Campus',()=>{
 const Babel=require(path.join(root,'vendor/babel.js'));
 for(const f of ['src/teacher_views.jsx','src/app.jsx'])assert.ok(Babel.transform(fs.readFileSync(path.join(root,f),'utf8'),{presets:['react'],plugins:['transform-block-scoping']}).code);
});
