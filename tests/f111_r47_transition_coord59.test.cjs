// COORD59: real extracted historical action; synthetic state and API only.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('modulos/examen_oral.html','utf8'),s=html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];new vm.Script(s);
const i=s.indexOf('function oralHistoricalDraftCloseAllowedF111('),j=s.indexOf('function renderArchivedPdfF111(',i);assert.ok(i>=0&&j>i);
const ev={ORAL_ID:'QA-O',COD_ESTUDIANTE:'QA-S',COD_GRUPO:'QA-G',NIVEL:'B2',LECCION:9,ESTADO:'BORRADOR',COMPREHENSION:4,FLUENCY:4,GRAMMAR:4,VOCABULARY:4,PRONUNCIATION:4,COMENTARIOS:'QA',SUGERENCIAS:'QA',PREGUNTAS_JSON:'{}',OTRAS_PREGUNTAS_JSON:'{}'};
let calls,confirmations,messages,original,locked,mode,state;
const btn={disabled:false,textContent:'',title:''};
const ctx=vm.createContext({state:null,r52CierreDocenteOriginalF111:()=>original,oralHistoryLockedF111:()=>locked,r50EsGrupoF111:()=>original,toast:m=>messages.push(m),confirm:()=>{confirmations++;return true},document:{getElementById:id=>id==='btn-finalize-saved'?btn:null},selectStudent:()=>{},pdfBlobUrlF90:()=>'',renderArchivedPdfF111:()=>{},api:async(fn,body)=>{calls.push({fn,body});if(fn==='r50CerrarOralConciliado'){if(mode==='uncertain')throw Error('QA timeout');return {evaluacion:{...ev,ESTADO:'CERRADO',NOTA_OFICIAL_ESTADO:'SINCRONIZADA'}}}if(fn==='oralGeneratePdf')return {evaluacion:{...ev,ESTADO:'PDF_GENERADO',NOTA_OFICIAL_ESTADO:'SINCRONIZADA'},file_id:'QA-F',backup_file_id:'QA-B'};if(fn==='oralGetEvaluacion'||fn==='oralGetPanelHistorico')return {};throw Error('unexpected endpoint '+fn)}});
vm.runInContext(s.slice(i,j)+'\nthis.run=f111FinalizarGuardadoR47;this.button=oralHistoricalRetainedButtonF111;',ctx);
function reset(e=ev){calls=[];confirmations=0;messages=[];original=false;locked=false;mode='ok';state={panel:{historico:true,modo_sin_ina:true,cod_grupo:'QA-G',nivel:'B2',leccion:9},selected:{codigo:'QA-S'},evaluations:{'QA-S':{...e}},reviewConflicts:{},busy:false,dirty:false};ctx.state=state;btn.disabled=false;btn.textContent='';btn.title=''}
const results=[];async function test(id,f){reset();await f();results.push({id,pass:true})}
(async()=>{
 await test('F01',async()=>{await ctx.run();assert.equal(calls.length,0);assert.equal(confirmations,0);assert.ok(messages[0].includes('retenido'))});
 await test('F02',()=>{ctx.button(btn,'BORRADOR');assert.equal(btn.disabled,true);assert.ok(btn.textContent.includes('EN REVISIÓN'))});
 await test('F03',()=>{original=true;ctx.button(btn,'BORRADOR');assert.equal(btn.disabled,false)});
 await test('F04',async()=>{original=true;await ctx.run();assert.equal(calls[0].fn,'r50CerrarOralConciliado');assert.equal(calls[0].body.cierre_docente_original,true);assert.equal(calls[0].body.confirmar_nota_oficial,true);assert.equal(calls[1].fn,'oralGeneratePdf');assert.equal(confirmations,1)});
 await test('F05',async()=>{original=true;mode='uncertain';await ctx.run();assert.equal(calls.filter(x=>x.fn==='r50CerrarOralConciliado').length,1);assert.equal(calls.filter(x=>x.fn==='oralGeneratePdf').length,0);assert.equal(calls[1].fn,'oralGetPanelHistorico')});
 await test('F06',async()=>{reset({...ev,ESTADO:'CERRADO',NOTA_OFICIAL_ESTADO:'SINCRONIZADA'});await ctx.run();assert.equal(calls[0].fn,'oralGeneratePdf');assert.equal(calls.filter(x=>x.fn==='r50CerrarOralConciliado').length,0)});
 await test('F07',async()=>{reset({...ev,ESTADO:'PDF_GENERADO',NOTA_OFICIAL_ESTADO:'SINCRONIZADA'});await ctx.run();assert.equal(calls[0].fn,'oralGeneratePdf');assert.equal(confirmations,0)});
 await test('F08',async()=>{locked=true;original=true;await ctx.run();assert.equal(calls.length,0);assert.equal(confirmations,0)});
 await test('F09',async()=>{original=true;state.dirty=true;await ctx.run();assert.equal(calls.length,0);assert.equal(confirmations,0)});
 await test('F10',()=>{assert.ok(!s.includes("api('oralFinalizarBorradorHistoricoR47'"));assert.ok(!s.includes(":'oralFinalizarBorradorHistoricoR47'"));assert.ok(s.includes('oralHistoricalRetainedButtonF111(finalizeSaved,status)'))});
 console.log(JSON.stringify({total:results.length,pass:results.length,results,productionWrites:0}));
})().catch(e=>{console.error(e);process.exitCode=1});
