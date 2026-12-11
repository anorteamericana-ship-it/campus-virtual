
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),root=process.cwd(),home=path.dirname(root);
const qa=path.join(home,'F111_WRITTEN_V2_QA_PRIVATE'),priv=path.join(qa,'INTEGRACION_PRIVADA_NO_INSTALAR'),retained=path.join(home,'HOTFIX_R57_EXACT_ACCESS_CORE520_20261209','CORE521_READONLY');
const read=(d,n)=>fs.readFileSync(path.join(d,n),'utf8').replace(/\r\n/g,'\n');
const extract=(s,n)=>{const i=s.indexOf('function '+n+'('),end=s.indexOf('\n}',i);assert.ok(i>=0&&end>i,n);return s.slice(i,end+2);};
const extractAsync=(s,n)=>{const i=s.indexOf('async function '+n+'('),end=s.indexOf('\n}',i);assert.ok(i>=0&&end>i,n);return s.slice(i,end+2);};
const source=read(priv,'13_Examenes.js'),auth=read(priv,'02_Auth_Sesiones_Usuarios.js'),router=read(retained,'01_Router.js'),app=read(root,'src/examenes_app.jsx'),modes=read(root,'src/examenes_modes.jsx'),data=read(root,'src/examenes_data.jsx');
const line=auth.split('\n').find(x=>x.startsWith('var EXAM_PUBLIC_BANK_V10G = ')),bank=JSON.parse(line.slice(line.indexOf('{')).replace(/;\s*$/,''));
const models=Object.fromEntries([...data.matchAll(/^const EXAM_[A-Z0-9_]+ = (\{.*\});$/gm)].map(x=>{const m=JSON.parse(x[1]);return [m.id,m]}));
const banned=read(retained,'11_Docentes_Clases.js').match(/function _examSensitivePublicKeys_\(\) \{[\s\S]*?\n\}/)[0];
const activationMap={},attemptMap={};
const c=vm.createContext({EXAM_PUBLIC_BANK_V10G:JSON.parse(JSON.stringify(bank))});
vm.runInContext(banned+'\n'+source,c);
Object.assign(c,{_examClean_:x=>String(x??'').trim(),_examUpper_:x=>String(x??'').trim().toUpperCase(),_f111R57TimestampMs_:x=>Date.parse(x)||null,_examActivationById_:id=>activationMap[id]||null,_examTeacherCanAttempt_:(actor,a)=>({ok:actor.role==='admin'||actor.role==='superadmin'||actor.group===a.COD_GRUPO})});
let parity=0,checks=0,roles=0,resume=0,ui=0,privateCheck=0;
const test=(v,msg)=>{assert.ok(v,msg);checks++;};
const stable=x=>Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;
for(const id of Object.keys(models)){
 const m=c._f111WrittenV2Project_(c._examPublicExamById_(id,'SIN_INA')).public_model;
 for(const s of m.sections){test(JSON.stringify(stable(s))===JSON.stringify(stable(models[id].sections.find(f=>f.letter===s.letter))),id+' '+s.letter);parity++;}
}
test(parity===172,'172 sections');
const B1='B1_WRITTEN_L18_TEST1_A';
test(!Object.hasOwn(c._f111WrittenV2Project_(c._examPublicExamById_(B1,'SIN_INA')).public_model.sections.find(s=>s.letter==='D'),'note'),'V2 source note absent');
test(Object.hasOwn(c._examPublicExamById_(B1,'SIN_INA').sections.find(s=>s.letter==='D'),'note'),'historical source untouched');
const V='F111_WRITTEN_V2';
const model='I1_WRITTEN_L32_TEST2_A',a={ACTIVATION_ID:'QA-A',EXAM_ID:model,CONTENT_VERSION:V,COD_GRUPO:'QA-GROUP',NIVEL:'I1',PLAN:'SIN_INA',CREATED_AT:'2026-12-10T00:00:00Z'};
activationMap[a.ACTIVATION_ID]=a;
const t={ATTEMPT_ID:'QA-T',ACTIVATION_ID:a.ACTIVATION_ID,EXAM_ID:a.EXAM_ID,CONTENT_VERSION:V,COD_GRUPO:a.COD_GRUPO,NIVEL:a.NIVEL,CODIGO:'QA-S',STATUS:'STARTED',ANSWERS_JSON:JSON.stringify({I5:{word_index:1,correction:'synthetic'}}),WEIGHT_PERCENT:15};
const pub=c._examPublicPayloadByActivation_(a);
const context=vm.createContext({});
const start=app.indexOf('const F111_EX04_FORBIDDEN_PUBLIC_KEYS'),end=app.indexOf('function r57ReadExactRequest',start);
assert.ok(start>=0&&end>start);vm.runInContext(app.slice(start,end),context);
let calls=[];
const panel={ok:true,assigned:true,activation:a,current_attempt:t,public_exam:pub};
const get=(response)=>(fn,body)=>{calls.push({fn,body});return Promise.resolve(response);};
let out=await context.f111WrittenV2RecoverStarted(get(panel),a,t.ATTEMPT_ID,{codigo:'QA-S'});
test(out?.attempt.ATTEMPT_ID===t.ATTEMPT_ID&&out.answers.I5.correction==='synthetic','resume exact answers');resume++;
test(calls[0].fn==='examGetStudentLivePanel'&&calls[0].body.activation_id===a.ACTIVATION_ID,'student route exact activation');resume++;
for(const response of [
 {...panel,ok:false},{...panel,assigned:false},{...panel,activation:{...a,ACTIVATION_ID:'wrong'}},{...panel,activation:{...a,CONTENT_VERSION:''}},
 {...panel,current_attempt:{...t,ATTEMPT_ID:'wrong'}},{...panel,current_attempt:{...t,CODIGO:'wrong'}},{...panel,current_attempt:{...t,EXAM_ID:'wrong'}},{...panel,current_attempt:{...t,COD_GRUPO:'wrong'}},{...panel,current_attempt:{...t,NIVEL:'B1'}},{...panel,current_attempt:{...t,STATUS:'SUBMITTED'}},{...panel,current_attempt:{...t,CONTENT_VERSION:''}},{...panel,current_attempt:{...t,ANSWERS_JSON:'invalid'}},{...panel,current_attempt:{...t,ANSWERS_JSON:'[]'}},{...panel,public_exam:{...pub,incorrect_index:1}}]){
  test(await context.f111WrittenV2RecoverStarted(get(response),a,t.ATTEMPT_ID,{codigo:'QA-S'})===null,'invalid readback rejected');resume++;
}
test(await context.f111WrittenV2RecoverStarted(get(panel),a,t.ATTEMPT_ID,{})===null,'no session code');resume++;
const rc=vm.createContext({});
vm.runInContext(extract(router,'_an4406_rolesPorEndpoint_')+'\n'+extract(router,'_an4406AutorizarPost_'),rc);
const sessions={S:{ok:true,rol:'student',codigo:'QA-S'},T:{ok:true,rol:'teacher'},A:{ok:true,rol:'admin'},X:{ok:false,error:'sesion_invalida'}};
Object.assign(rc,{_an4406PublicPostEndpoint_:()=>false,_an4406_norm_:x=>String(x||'').trim(),_an4406_rolesIncluye_:(list,r)=>list.includes(r),validarSesion:token=>sessions[token]||null,_an4406_validarPropiedadPost_:()=>({ok:true})});
for(const [fn,token,want] of [
 ['examGetStudentLivePanel','S',true],['examGetAttempt','S',false],['examGetAttempt','T',true],['examGetAttempt','A',true],['examGetStudentLivePanel','T',false],['examStartAttempt','S',true],['examSaveAttemptDraft','S',true],['examSubmitAttempt','S',true],['examCloseReview','S',false],['examCloseReview','T',true],['examGetStudentLivePanel','',false],['examGetStudentLivePanel','X',false]]){
 test(rc._an4406AutorizarPost_(fn,{token}).ok===want,'retained router role '+fn+' '+token);roles++;
}
// Targeted actual source endpoint, not a live login.
vm.runInContext(extract(router,'examGetAttempt'),c);
Object.assign(c,{_examActor_:body=>body.token==='S'?{role:'student',codigo:'QA-S'}:body.token==='T'?{role:'teacher',group:'QA-GROUP'}:body.token==='O'?{role:'teacher',group:'OTHER'}:{role:''},_examSetupSheetsInternal_:()=>{},_examFindAttempt_:()=>({obj:{...t,STATUS:'SUBMITTED'}}),_examValidateAttemptOwnership_:()=>({ok:true}),_examAudit_:()=>{}});
for(const [token,want] of [['S',false],['T',true],['O',false],['',false]]){const q=c.examGetAttempt({token,attempt_id:t.ATTEMPT_ID});test(Boolean(q.review_private)===want,'private review isolation');privateCheck++;}
const Babel=require(path.join(root,'vendor','babel.js'));const render=read(root,'src/examenes_render.jsx');
const ctx=vm.createContext({React:{createElement:(type,props,...children)=>({type,props:props||{},children}),Fragment:'fragment'},ExamShell:'ExamShell'});
vm.runInContext(Babel.transform(extract(modes,'planValor')+'\n'+extract(modes,'AssignmentCard')+'\n'+extract(modes,'SentCard'),{presets:['react'],sourceType:'script'}).code,ctx);
const flat=x=>x==null||typeof x==='boolean'?'':typeof x==='object'?(Array.isArray(x)?x.map(flat).join(' '):flat(x.children)):String(x);
const tema={code:'I1',nombre:'Intermedio I',color:'#000',soft:'#fff',ink:'#000'};
const v2=models[model],legacy={...v2,item_schema_version:''};
for(const [exam,english] of [[v2,true],[legacy,false]]){
 const lobby=flat(ctx.AssignmentCard({exam,tema,opcion:'A',plan:'sin_ina'}));const sent=flat(ctx.SentCard({exam,tema,opcion:'A',plan:'sin_ina',attemptId:'QA-T'}));
 for(const label of english?['Start exam','Units','Lesson','Weight','Points','One submission only']:['Iniciar examen','Unidades','Lección','Valor','Puntos','Un solo envío']){test(lobby.includes(label),'lobby '+label);ui++;}
 for(const label of english?['Exam submitted','Submission received','Awaiting teacher review','Grade','Pending','Submitted answers']:['Examen enviado','Entrega recibida','En revisión docente','Nota','Pendiente','Respuestas enviadas']){test(sent.includes(label),'sent '+label);ui++;}
}
const result={checks,parity,roles,resume,ui,privateCheck,scope:'retained actual router role gate with synthetic session resolver and property mock; exact private projection, real UI component rendering; not live authenticated acceptance',production_writes:0};
fs.writeFileSync(path.join(qa,'acceptance_delta_result_private.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
