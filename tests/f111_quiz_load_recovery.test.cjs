const {test}=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright');

const source=path.join(__dirname,'..','src','student_b1_progress_f111.js');
const edge=process.env.QA_BROWSER_CHANNEL==='chromium'?undefined:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const quiz=(nivel,grupo)=>({quiz_id:`IC5_${nivel}_WQ01`,nivel,grupo,leccion:4,peso_oficial:0,estado_intento:'SIN_INICIAR'});

async function fixture(browser,respond){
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
