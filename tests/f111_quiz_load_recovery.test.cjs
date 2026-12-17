const {test}=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const {chromium}=require('playwright');

const source=path.join(__dirname,'..','src','student_b1_progress_f111.js');
const edge=process.env.QA_BROWSER_CHANNEL==='chromium'?undefined:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const quiz=(nivel,grupo)=>({quiz_id:`IC5_${nivel}_WQ01`,nivel,grupo,leccion:4,peso_oficial:0,estado_intento:'SIN_INICIAR'});

async function fixture(browser,respond,unified=false){
 const page=await browser.newPage();
 await page.route('https://quiz.example.test/**',async route=>{
  const body=JSON.parse(route.request().postData());
  const answer=await respond(body);
  await route.fulfill({status:answer.status||200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(answer.data)});
 });
 await page.setContent('<div id="root"><div data-screen-label="Estudiante · Evaluaciones"></div></div>');
 await page.evaluate(()=>{
  window.testToken='A';window.getSesion=()=>({rol:'student'});
  window.getSessionToken=()=>window.testToken;
  window.F111_QZ_API_URL='https://quiz.example.test/api';
 });
 if(unified)await page.evaluate(()=>{const s=document.createElement('script');s.type='application/json';s.dataset.f111UnifiedQuiz='';document.head.append(s)});
 await page.addScriptTag({path:source});
 return page;
}

test('initial failure can retry and refresh failure retains cards',async()=>{
 const browser=await chromium.launch({executablePath:edge,headless:true});
 try{
 let calls=0;
 const page=await fixture(browser,async body=>{
  assert.equal(body.fn,'qzProgressStudentB1Active');
  calls++;
  if(calls===1||calls===3)return {status:503,data:{ok:false,error:'private server detail'}};
  return {data:{ok:true,codigo_estudiante:'17200',quizzes:[quiz('B2','B2-LM94-B6-0826')]}};
 });
 const area=page.locator('[data-f111-student-b1-pc-extra]');
 page.setDefaultTimeout(5000);
 await area.getByRole('alert').waitFor();
 assert.equal(await area.isVisible(),true);
 assert.doesNotMatch(await area.textContent(),/private server detail/);
 await area.getByRole('button',{name:'TRY AGAIN'}).click();
 await area.getByText('Quiz 1 · Basic II').waitFor();
 await page.getByRole('alertdialog').getByRole('button',{name:'LATER'}).click();
 await area.getByRole('button',{name:'REFRESH'}).click();
 await area.getByRole('alert').waitFor();
 assert.equal(await area.getByText('Quiz 1 · Basic II').count(),1);
 assert.equal(calls,3);
 }finally{await browser.close()}
});

test('unified pending and submitted lists, qualitative result and historical PC01 without duplicate',async()=>{
 const browser=await chromium.launch({executablePath:edge,headless:true});
 try{
  const group='B1-KJ18-C3-0826', upper='B2-LM94-B6-0826';
  const items=[{...quiz('B1',group),quiz_id:'IC5_B1_WQ02',leccion:8,estado_intento:'ENTREGADO'},
   {...quiz('B1',group),quiz_id:'IC5_B1_WQ03',leccion:13,estado_intento:'BORRADOR'},
   {...quiz('B2',upper),estado_intento:'REVISADO'},
   {...quiz('I1','I1-LM94-B6-0826'),estado_intento:'REVISADO'}];
  let fail=false, calls=[];
  const page=await fixture(browser,async body=>{
   calls.push(body);
   if(body.fn==='qzProgressStudentB1Active')return {data:{ok:true,codigo_estudiante:'QA-1',quizzes:items}};
   if(body.fn==='qzProgressStudentActive')return {data:{ok:true,...quiz('B1',group),disponible:false}};
   if(body.nivel==='B1')return {data:{ok:true,quiz_id:'IC5_B1_WQ01',estado:'REVISADO',peso_oficial:0,nota:87,comentario_docente:'Excellent progress.'}};
   if(body.nivel==='B2')return fail?{status:503,data:{ok:false}}:{data:{ok:true,quiz_id:'IC5_B2_WQ01',estado:'REVISADO',peso_oficial:0,nota:0,comentario_docente:'<b>Keep practicing</b>'}};
   return {data:{ok:true,quiz_id:'IC5_I1_WQ01',estado:'REVISADO',peso_oficial:0,nota:null,comentario_docente:''}};
  },true);
  const html=fs.readFileSync(path.join(__dirname,'..','campus.html'),'utf8');
  assert.ok(html.indexOf('src/student_b1_progress_f111.js')<html.indexOf('src/student_pc01_f111.js'));
  await page.addScriptTag({path:path.join(__dirname,'..','src','student_pc01_f111.js')});
  const area=page.locator('[data-f111-student-b1-pc-extra]');
  await area.getByRole('heading',{name:'Pending quizzes (1)'}).waitFor();
  await area.getByRole('heading',{name:'Submitted quizzes (4)'}).waitFor();
  await area.getByText('Progress Check grade: B+',{exact:true}).waitFor();
  await area.getByText('Progress Check grade: F',{exact:true}).waitFor();
  await area.getByText('Progress Check grade: not recorded').waitFor();
  assert.equal(await area.getByText('Quiz 1 · Basic I',{exact:true}).count(),1);
  assert.equal(await page.locator('[data-f111-student-pc01]').count(),0);
  assert.equal(await area.getByRole('button',{name:'CONTINUE QUIZ'}).count(),1);
  assert.equal(await area.getByRole('button',{name:'START QUIZ'}).count(),0);
  assert.equal(await area.getByText('Teacher comment: <b>Keep practicing</b>',{exact:true}).count(),1);
  assert.equal(await area.locator('b').count(),0);
  assert.equal(calls.filter(x=>x.fn==='qzProgressMyAttempt').length,3);
  await page.getByRole('alertdialog').getByRole('button',{name:'LATER'}).click();
  fail=true;await area.getByRole('button',{name:'REFRESH'}).click();
  await area.getByText('Result temporarily unavailable. Refresh to retry.').waitFor();
  assert.equal(await area.getByRole('heading',{name:'Submitted quizzes (4)'}).count(),1);
  assert.equal(await area.getByText('Progress Check grade: F',{exact:true}).count(),0);
  await page.evaluate(()=>{window.testToken='';window.dispatchEvent(new Event('an:session-changed'))});
  assert.equal(await area.isVisible(),false);
 }finally{await browser.close()}
});

test("old in-flight session cannot replace new student's cards",async()=>{
 const browser=await chromium.launch({executablePath:edge,headless:true});
 try{
  let releaseA;
  const waitA=new Promise(resolve=>{releaseA=resolve});
  const page=await fixture(browser,async body=>{
   if(body.token==='A')await waitA;
   return {data:{ok:true,codigo_estudiante:body.token==='A'?'17200':'17207',quizzes:[quiz(body.token==='A'?'B1':'I1','B1-LM94-B6-0826')]}};
  });
  const area=page.locator('[data-f111-student-b1-pc-extra]');
  await area.getByText('Loading quizzes…').waitFor();
  await page.evaluate(()=>{window.testToken='B';window.dispatchEvent(new Event('an:session-changed'))});
  await area.getByText('Quiz 1 · Intermediate I').waitFor();
  releaseA();
  await page.waitForTimeout(100);
  assert.equal(await area.getByText('Quiz 1 · Intermediate I').count(),1);
  assert.equal(await area.getByText('Quiz 1 · Basic I').count(),0);
  await page.evaluate(()=>{window.testToken='';window.dispatchEvent(new Event('an:session-changed'))});
  assert.equal(await area.isVisible(),false);
  await page.close();
 }finally{await browser.close()}
});
