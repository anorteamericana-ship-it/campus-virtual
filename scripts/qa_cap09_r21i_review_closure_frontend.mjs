import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const state=read('src/admin_master_conape_review_state_cs21a96.jsx'),a=state.indexOf(' async function confirmClosedReview('),b=state.indexOf(' return{reviewSteps,',a);
const factory=new Function('clean','eligible','reviewBusy','closeRef','window','setReviewBusy','setMsg','post','localRef','setReviewSteps','onRefresh',state.slice(a,b)+'\nreturn confirmClosedReview;');
let pass=0;
async function scenario({row={id:'QA',appliedInSystem:true,reviewClosePending:true},accepted=true,result={ok:true,reinicio_persistido:true,cerrado:true,movimiento_id:'QA',paso:0},refresh=true,locked=false}={}){
 const calls=[],messages=[],busy=[],steps={},ref={current:locked};
 const fn=factory(v=>String(v??'').trim(),()=>true,'',ref,{confirm:()=>accepted},x=>busy.push(x),x=>messages.push(x),async(...args)=>{calls.push(args);return result;},{current:{}},fn=>Object.assign(steps,fn(steps)),async()=>refresh);
 await fn(row);return {calls,messages,busy,steps,ref};
}
let x=await scenario();assert.deepEqual(x.calls,[['setConapeRevisionSemaforo',{movimiento_id:'QA',paso:0,confirmar_cierre:true}]]);assert.equal(x.steps.QA,0);assert.match(x.messages.at(-1),/Historial conservado/);pass++;
x=await scenario({accepted:false});assert.equal(x.calls.length,0);pass++;
x=await scenario({row:{id:'QA',appliedInSystem:false,reviewClosePending:true}});assert.equal(x.calls.length,0);pass++;
x=await scenario({row:{id:'QA',appliedInSystem:true,reviewClosePending:false}});assert.equal(x.calls.length,0);pass++;
x=await scenario({locked:true});assert.equal(x.calls.length,0);pass++;
x=await scenario({result:{ok:true,paso:0}});assert.match(x.messages.at(-1),/No se confirmó/);assert.equal(x.steps.QA,undefined);pass++;
x=await scenario({refresh:false});assert.match(x.messages.at(-1),/Recargá el panel/);pass++;
const html=read('campus.html');
assert.ok(html.includes('src/admin_master_conape_review_core_cs21a96.jsx?v=CAP09R21J'));for(const p of ['review_state_cs21a96','table_cs21a96','data_cs21a96','panel_cs21a96'])assert.ok(html.includes('src/admin_master_conape_'+p+'.jsx?v=CAP09R21I'));pass++;
assert.match(read('src/admin_master_conape_table_cs21a96.jsx'),/closures\.map.*Confirmar reinicio/);assert.match(read('src/admin_master_conape_panel_cs21a96.jsx'),/onConfirmClose:r\.confirmClosedReview/);pass++;
assert.match(read('src/admin_master_conape_data_cs21a96.jsx'),/reviewClosePending:!!\(applied&&Number\(row\.reviewStoredStep/);pass++;
console.log(JSON.stringify({pass,external_calls:0,production_writes:0}));
