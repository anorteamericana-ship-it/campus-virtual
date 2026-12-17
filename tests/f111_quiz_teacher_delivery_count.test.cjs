const {test}=require('node:test');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const path=require('node:path');
const source=path.join(__dirname,'../src/teacher_quiz_review_f111.js');
const scope={quiz_id:'IC5_B1_WQ02',grupo:'QA-F111-B1',nivel:'B1',leccion:8,peso_oficial:0};
const row=(code,state)=>({QUIZ_ID:scope.quiz_id,COD_GRUPO:scope.grupo,NIVEL:scope.nivel,LECCION:8,COD_ESTUDIANTE:code,ESTADO:state,RESULTADO:state==='REVISADO'?'A':'',COMENTARIO_DOCENTE:state==='REVISADO'?'Good progress.':''});
const person=(codigo,estado)=>({codigo,nombre:'Student '+codigo,estado,elegible:true});
async function show(data,verify){
 const browser=await chromium.launch({headless:true,executablePath:process.env.QA_BROWSER_CHANNEL==='chromium'?undefined:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'});
 try{
  const page=await browser.newPage();
  await page.setContent('<main></main>');
  await page.evaluate(data=>{
   window.getSessionToken=()=> 'synthetic-session';window.F111_QZ_API_URL='https://quiz.invalid';
   window.fetch=async (_url,options)=>{const request=JSON.parse(options.body);if(request.fn!=='qzProgressTeacherList')throw Error('Unexpected action');return {ok:true,json:async()=>data};};
  },data);
  await page.addScriptTag({path:source});
  assert.equal(await page.evaluate(g=>window.F111_QZ_openR8Review(8,g,'B1'),scope.grupo),true);
  await verify(page.locator('[data-f111-qz-r8]'));
 }finally{await browser.close()}
}
test('real deliveries remain visible when none can be reviewed with the corrected schema',async()=>{
 const data={ok:true,...scope,puntos_total:25,padron_verificado:true,revision_r8_version:'QZ_R8_1',revision_r8:[],intentos:[row('A','ENTREGADO'),row('B','REVISADO')],estudiantes:[person('A','ENTREGADO'),person('B','REVISADO'),person('C','BORRADOR'),person('D','SIN_INICIAR')]};
 await show(data,async dialog=>{
  await dialog.getByText('2 estudiantes han entregado · 1 revisado · 1 por revisar').waitFor();
  await dialog.getByText('2 de 4 estudiantes habilitados han entregado · 2 pendientes de entregar').waitFor();
  await dialog.getByText('0 entregas compatibles con la revisión versionada').waitFor();
  await dialog.getByText('Progress Check: Good progress.').waitFor();
  assert.equal(await dialog.getByRole('button',{name:/Confirmar revisión diagnóstica/}).count(),0);
 });
});
test('unverified roster does not hide deliveries or invent pending students',async()=>{
 await show({ok:true,...scope,padron_verificado:false,revision_r8:[],intentos:[row('A','ENTREGADO')],estudiantes:[]},async dialog=>{
  await dialog.getByText('1 estudiante ha entregado · 0 revisados · 1 por revisar').waitFor();
  await dialog.getByText('Padrón no verificado; pendientes no determinables.').waitFor();
 });
});
test('wrong group is not counted as zero or shown',async()=>{
 await show({ok:true,...scope,grupo:'OTHER-GROUP',intentos:[]},async dialog=>{
  await dialog.getByText('Total de entregas no verificable. Volvé a abrir la consulta.').waitFor();
 });
});
