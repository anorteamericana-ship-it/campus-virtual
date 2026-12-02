const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const root=process.argv[2]||path.join(__dirname,'..','src'),s=fs.readFileSync(path.join(root,'teacher_views.jsx'),'utf8'),a=fs.readFileSync(path.join(root,'teacher_cs21a.jsx'),'utf8'),b=fs.readFileSync(path.join(root,'att77_helpers.js'),'utf8');
const ctx=vm.createContext({window:{}});vm.runInContext(b,ctx);const grade=ctx.window.ANAtt77.grade;
let count=0;async function check(k,f){await f();count++;console.log('PASS '+k);}
(async()=>{
await check('null sin falso cero',()=>assert.equal(grade(null),null));
await check('null canonico no cae a total antiguo',()=>assert.equal(grade({nota_total:null,total:70}),null));
await check('cero legitimo',()=>assert.equal(grade({tiene_notas:true,nota_total:0}),0));
await check('conciliacion oculta nota',()=>assert.equal(grade({requiere_conciliacion:true,nota_total:80}),null));
await check('sin notas oculta total',()=>assert.equal(grade({tiene_notas:false,nota_total:0}),null));
await check('booleano no es nota',()=>assert.equal(grade({nota_total:false}),null));
const i=s.indexOf('async function cargarPanelDocenteF80('),j=s.indexOf('\n//',i);let calls=[];
const c=vm.createContext({postTeacher:async(fn)=>{calls.push(fn);return{ok:false,error:'F80_PROGRAMA_NO_VERIFICADO'};},tvLessonSortF97:()=>0,Date,Promise});
vm.runInContext(s.slice(i,j),c);
await check('rechazo explicito no usa fallback',async()=>{await assert.rejects(c.cargarPanelDocenteF80('G','B1'),/F80_PROGRAMA_NO_VERIFICADO/);assert.equal(calls.length,1);});
await check('fallback red mantiene notas nulas',async()=>{calls=[];c.postTeacher=async(fn)=>{calls.push(fn);if(fn==='getDocenteGrupoPanelF80')throw Error('network');return {ok:true,estudiantes:[]};};const r=await c.cargarPanelDocenteF80('G','B1');assert.equal(r.parcial,true);assert.equal(r.promedio_grupo,null);assert.equal(calls.length,7);});
const k=a.indexOf('  function f111Cs21aExactLevel('),l=a.indexOf('  function levelIdFromCode(',k),c2=vm.createContext({groupCode:g=>g.code});vm.runInContext(a.slice(k,l),c2);
await check('grupo B1 origen nivel I2 actual',()=>assert.equal(c2.f111Cs21aExactLevel([{code:'B1-G',nivelId:'I2'}],'B1-G'),'I2'));
await check('nivel ambiguo no se infiere',()=>assert.equal(c2.f111Cs21aExactLevel([{code:'G',nivelId:'B1'},{code:'G',nivelId:'B2'}],'G'),''));
await check('sin metadata no se infiere',()=>assert.equal(c2.f111Cs21aExactLevel([{code:'B1-G'}],'B1-G'),''));
console.log('TOTAL '+count+'/'+count);
})().catch(e=>{console.error(e);process.exitCode=1;});
