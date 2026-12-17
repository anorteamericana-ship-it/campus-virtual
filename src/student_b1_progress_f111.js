// PM2027: unified quiz list, including the historical PC01 through its own endpoint.
// No Cambridge keys or files. Session + enrollment + teacher opening resolved by Quiz API.
(function(){
'use strict';
const LESSONS={4:['01','1–2'],8:['02','3–4'],13:['03','5–6'],16:['04','7–8'],21:['05','9–10'],24:['06','11–12'],28:['07','13–14'],30:['08','15–16']};
const INTERVAL=60000;
const LEVEL_NAMES={B1:'Basic I',B2:'Basic II',I1:'Intermediate I',I2:'Intermediate II'};
const levelName=x=>LEVEL_NAMES[x&&x.nivel]||'Basic I';
const STATES=['SIN_INICIAR','BORRADOR','ENTREGADO','REVISADO'];
const pending=x=>x.open!==false&&['SIN_INICIAR','BORRADOR'].includes(x.state);
const submitted=x=>['ENTREGADO','REVISADO'].includes(x.state);
const letter=p=>p>=90?'A':p>=87?'B+':p>=80?'B':p>=77?'C+':p>=70?'C':p>=60?'D':'F';
const keyFor=x=>[x.grupo,x.nivel,x.quiz_id].join('|');
const historical='B1-KJ18-C3-0826';
const unified=!!document.querySelector('script[data-f111-unified-quiz]');
if(unified)window.F111_UNIFIED_QUIZ_PANEL=true;
let current=[],inFlight=false,lastToken='',lastAt=0,signature='',modal=null,studentCode='';
let loading=false,loadError=false,requestId=0;
const notifiedInPage=Object.create(null);
function el(tag,text,className){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(className)e.className;return e;}
function make(tag,text,className){const x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(className)x.className=className;return x;}
function studentSession(){
 try{const u=typeof window.getSesion==='function'?window.getSesion():JSON.parse(sessionStorage.getItem('an_usuario')||'null');return String(u?.rol||'').toLowerCase()==='student'}catch(_){return false}
}
const token=()=>studentSession()&&window.getSessionToken?String(window.getSessionToken()||''):'';
function quizInProgress(){return !!(modal||document.querySelector('.f111-pc01-modal,.f111-b1-extra-modal'))}
async function api(fn,body){
 const t=token(),url=String(window.F111_QZ_API_URL||'');
 if(!t||!url)throw Error('Sign in to the Campus to see your quizzes.');
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),25000);
 try{
  const res=await fetch(url+'?fn='+encodeURIComponent(fn),{
   method:'POST',signal:controller.signal,headers:{'Content-Type':'text/plain;charset=utf-8'},
   body:JSON.stringify({fn,token:t,...(body||{})})
  });
  let j;try{j=await res.json()}catch(_){throw Error('The quiz service sent an invalid response.')}
  if(!res.ok||!j||j.ok!==true||token()!==t)throw Error(String(j?.error||'Quiz not available'));
  return j;
 }finally{clearTimeout(timeout)}
}
function valid(item){
 const data=LESSONS[Number(item?.leccion)];
 return data&&LEVEL_NAMES[item?.nivel]&&item?.quiz_id==='IC5_'+item.nivel+'_WQ'+data[0]&&
  Number(item?.peso_oficial)===0&&/^[A-Z0-9-]{4,75}$/.test(String(item.grupo||''));
}
function host(){
 const screen=document.querySelector('[data-screen-label="Estudiante · Evaluaciones"]');
 if(!screen)return null;
 let section=screen.querySelector('[data-f111-student-b1-pc-extra]');
 if(!section){
  section=make('section',undefined,'f111-b1-extra');section.dataset.f111StudentB1PcExtra='true';
  section.setAttribute('aria-label','Progress checks opened by your teacher');
  const target=screen.querySelector('[role="tablist"],[role="tabpanel"]');
  if(target&&target.parentNode===screen)screen.insertBefore(section,target);else screen.append(section);
 }
 return section;
}
function openQuiz(item){
 if(modal||!token()||!current.some(x=>keyFor(x)===keyFor(item)&&pending(x)))return;
 modal=make('div',undefined,'f111-b1-extra-modal');
 modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');
 modal.setAttribute('aria-label',levelName(item)+' progress check quiz');
 const pane=make('div',undefined,'f111-b1-extra-inner');
 const bar=make('div',undefined,'f111-b1-extra-bar');
 bar.append(make('strong','Quiz '+Number(item.quiz_id.slice(-2))+' · '+levelName(item)));
 const close=make('button','Close');close.type='button';
 const dismiss=()=>{modal?.remove();modal=null;document.removeEventListener('keydown',onKey);void check(true)};
 function onKey(ev){if(ev.key==='Escape'){ev.preventDefault();dismiss()}}
 close.onclick=dismiss;
 document.addEventListener('keydown',onKey);
 bar.append(close);pane.append(bar);
 const frame=make('iframe');frame.title=levelName(item)+' progress check';
 const lesson=Number(item.leccion),earlyDigital=lesson===8||lesson===13;
 const pc01=lesson===4;const digital=pc01||earlyDigital||[16,21,24,28,30].includes(lesson);
 const upper=item.nivel!=='B1';
 const url=new URL(upper?'modulos/qz_levels_digital.html':pc01?'modulos/qz_b1_pc01_digital.html':earlyDigital?'modulos/qz_b1_pc02_pc03_digital.html':
   digital?'modulos/qz_b1_pc04_pc08_digital.html':'modulos/quiz_progress.html',
   new URL('./',location.href));
 url.searchParams.set('grupo',item.grupo);url.searchParams.set('nivel',upper?item.nivel:'B1');
 url.searchParams.set('leccion',String(item.leccion));
 if(digital||upper){url.searchParams.set('live','1');url.searchParams.set('v','CORE537QZ32_20261216');}
 frame.src=url.href;frame.setAttribute('referrerpolicy','same-origin');
 pane.append(frame);modal.append(pane);document.body.append(modal);
 close.focus();
}
function syncMenuBadge(){
 const button=document.querySelector('aside[data-role="student"] button[data-nav-id="evaluaciones"]')||
  document.querySelector('button.student-sb-item[data-nav-id="evaluaciones"]');
 if(!button)return;
 const count=current.filter(pending).length;
 let badge=button.querySelector('[data-f111-quiz-menu-badge]');
 if(!count){if(badge)badge.remove();return;}
 if(!badge){badge=make('span',undefined,'f111-quiz-menu-badge');badge.dataset.f111QuizMenuBadge='true';button.append(badge);}
 const label=count+(count!==1?' quizzes':' quiz')+' to do';
 if(badge.textContent!==label)badge.textContent=label;
 if(badge.getAttribute('role')!=='status')badge.setAttribute('role','status');
}
function maybeInvite(){
 if(modal||!token()||!studentCode||document.querySelector('.f111-b1-extra-invite'))return;
 const item=current.find(x=>pending(x)&&
   !notifiedInPage[[studentCode,x.grupo,x.quiz_id,x.invitacion_version||'abierto'].join('|')]&&
   !invitationWasSeen(x));
 if(!item)return;
 const key=[studentCode,item.grupo,item.quiz_id,item.invitacion_version||'abierto'].join('|');
 notifiedInPage[key]=true;
 try{sessionStorage.setItem('f111-invite-v2|'+key,'1')}catch(_){}
 const overlay=make('div',undefined,'f111-b1-extra-invite');
 overlay.setAttribute('role','alertdialog');overlay.setAttribute('aria-modal','true');
 overlay.setAttribute('aria-label','Quiz invitation from your teacher');
 const pane=make('section',undefined,'f111-b1-extra-invite-pane');
 pane.append(make('small','ACADEMIA NORTEAMERICANA · QUIZ OPEN'),
   make('h2',(item.state==='BORRADOR'?'Continue Quiz ':'Your teacher opened Quiz ')+Number(item.quiz_id.slice(-2))),
   make('p',levelName(item)+' · Units '+LESSONS[item.leccion][1]+
     ' · Practice quiz · does not count toward your grade.'));
 const actions=make('div',undefined,'f111-b1-extra-invite-actions');
 const later=make('button','LATER');
 const go=make('button','GO TO EVALUATIONS');
 const begin=make('button',item.state==='BORRADOR'?'CONTINUE QUIZ':'OPEN QUIZ');
 for(const b of [later,go,begin])b.type='button';
 const close=()=>overlay.remove();
 later.onclick=close;
 go.onclick=()=>{
   close();const nav=document.querySelector('aside[data-role="student"] button[data-nav-id="evaluaciones"]')||
     document.querySelector('button.student-sb-item[data-nav-id="evaluaciones"]');
   if(nav){nav.click();setTimeout(()=>document.querySelector('[data-f111-student-b1-pc-extra]')?.scrollIntoView({behavior:'smooth',block:'start'}),150);}
 };
 begin.onclick=()=>{close();openQuiz(item)};
 actions.append(later,go,begin);pane.append(actions);overlay.append(pane);
 overlay.onclick=e=>{if(e.target===overlay)close()};
 document.body.append(overlay);go.focus();
}
function invitationWasSeen(x){
 const key=[studentCode,x.grupo,x.quiz_id,x.invitacion_version||'abierto'].join('|');
 try{return sessionStorage.getItem('f111-invite-v2|'+key)==='1'}catch(_){return !!notifiedInPage[key]}
}
function render(){
 syncMenuBadge();
 const section=host();if(!section)return;
 const empty=current.length===0&&!loading&&!loadError;
 if(section.hidden!==empty)section.hidden=empty;
 const next=JSON.stringify([current,loading,loadError]);
 if(signature===next&&(empty?!section.hasChildNodes():section.hasChildNodes()))return;
 signature=next;
 if(section.hasChildNodes())section.replaceChildren();
 if(loading)section.append(make('p','Loading quizzes…'));
 if(loadError){
  const status=make('p','Quizzes could not be loaded. Please try again.');
  status.setAttribute('role','alert');section.append(status);
 }
 if(!current.length&&!loadError)return;
 if(!current.length){
  const retry=make('button','TRY AGAIN','f111-b1-extra-refresh');
  retry.type='button';retry.onclick=()=>void check(true);section.append(retry);return;
 }
 section.append(make('small','EVALUATIONS · PROGRESS CHECKS'));
 section.append(make('h3','Quizzes from your teacher'));

 const reload=make('button','REFRESH');
 reload.type='button';reload.className='f111-b1-extra-refresh';
 reload.onclick=()=>void check(true);
 section.append(reload);
 const groups=[['Pending quizzes',current.filter(pending)],['Submitted quizzes',current.filter(submitted)],['Checking availability',current.filter(x=>!pending(x)&&!submitted(x))]];
 for(const [title,items] of groups){
 if(title==='Checking availability'&&!items.length)continue;
 section.append(make('h4',title+' ('+items.length+')','f111-quiz-heading'));
 if(!items.length){section.append(make('p',title==='Pending quizzes'?'No pending quizzes.':'No submitted quizzes in this list.','f111-quiz-empty'));continue;}
 const list=make('div',undefined,'f111-b1-extra-list');
 for(const item of items){
  const card=make('div',undefined,'f111-b1-extra-card');
  card.append(make('strong','Quiz '+Number(item.quiz_id.slice(-2))+' · '+levelName(item)));
  card.append(make('p','Units '+LESSONS[item.leccion][1]+' · Practice quiz · does not count toward your grade'));
  const label=pending(item)?(item.state==='BORRADOR'?'CONTINUE QUIZ':'START QUIZ'):null;
  if(label){const b=make('button',label);b.type='button';b.addEventListener('click',()=>openQuiz(item));card.append(b)}
  else if(item.state==='REVISADO'){
   card.append(make('small','Reviewed by your teacher'));
   if(item.detail==='ready'){
    card.append(make('strong',item.grade==null?'Progress Check grade: not recorded':'Progress Check grade: '+item.grade,'f111-quiz-result'));
    card.append(make('p',item.comment?'Teacher comment: '+item.comment:'No teacher comment recorded.'));
   }else card.append(make('p',item.detail==='error'?'Result temporarily unavailable. Refresh to retry.':'Loading your Progress Check result.'));
  }else card.append(make('small',item.state==='ENTREGADO'?"Submitted · waiting for your teacher's review":'Checking availability. Refresh to retry.'));
  list.append(card);
 }
 section.append(list);
 }
}
function readAttempt(item,r){
 if(r.quiz_id!==item.quiz_id||Number(r.peso_oficial)!==0||!STATES.includes(r.estado))throw Error('Unexpected attempt');
 item.state=r.estado;item.attemptChecked=true;delete item.grade;delete item.comment;
 if(item.state==='REVISADO'){
  const n=r.nota;
  const score=n!=null&&typeof n!=='boolean'&&String(n).trim()!==''&&Number.isFinite(Number(n))&&Number(n)>=0&&Number(n)<=100?Number(n):null;
  const result=String(r.resultado??'').trim().toUpperCase();
  item.grade=score!==null?letter(score):(['A','B+','B','C+','C','D','F'].includes(result)?result:null);
  item.comment=String(r.comentario_docente||'').trim();item.detail='ready';
 }
}
async function check(force){
 const t=token();
 if(t!==lastToken){
  requestId++;inFlight=false;current=[];studentCode='';lastToken=t;
  lastAt=0;loading=false;loadError=false;signature='';render();
 }
 if(!t)return;
 if(inFlight||quizInProgress())return;
 if(!force&&t===lastToken&&Date.now()-lastAt<INTERVAL){render();return;}
 const id=++requestId;
 inFlight=true;lastAt=Date.now();loading=true;loadError=false;render();
 try{
  const list=await api('qzProgressStudentB1Active',{});
  if(id!==requestId||t!==token())return;
  loading=false;
  studentCode=/^[A-Za-z0-9-]{1,45}$/.test(String(list.codigo_estudiante||''))?
    String(list.codigo_estudiante):'';
  const dedup=new Map();
  for(const x of (Array.isArray(list.quizzes)?list.quizzes:[])){
   if(!valid(x))continue;
   const key=x.grupo+'|'+x.nivel+'|'+x.quiz_id;
   if(!dedup.has(key))dedup.set(key,{...x,open:x.estado_apertura!=='CERRADO',state:'DESCONOCIDO'});
  }
  // The deployed list omits historical PC01; its dedicated endpoint authorizes the exact group.
  if(unified&&!dedup.has(historical+'|B1|IC5_B1_WQ01')){
   try{
    const legacy=await api('qzProgressStudentActive',{});
    if(id!==requestId||t!==token())return;
    if(valid(legacy)&&legacy.grupo===historical&&legacy.nivel==='B1'&&Number(legacy.leccion)===4){
     const x={...legacy,open:legacy.disponible===true,state:'DESCONOCIDO'};
     const own=await api('qzProgressMyAttempt',{cod_grupo:x.grupo,nivel:x.nivel,leccion:x.leccion});
     if(id!==requestId||t!==token())return;
     readAttempt(x,own);
     if(x.open||submitted(x))dedup.set(keyFor(x),x);
    }
   }catch(_){if(id!==requestId||t!==token())return;loadError=true;
    const old=current.find(x=>x.grupo===historical&&x.quiz_id==='IC5_B1_WQ01');if(old)dedup.set(keyFor(old),{...old});}
  }
  const items=Array.from(dedup.values()).sort((a,b)=>a.grupo.localeCompare(b.grupo)||a.leccion-b.leccion);
  if(id!==requestId||t!==token())return;
  // Keep the authenticated list visible without fanning out unbounded requests.
  const previous=current;
  for(const x of items){
   if(!x.attemptChecked&&STATES.includes(x.estado_intento))x.state=x.estado_intento;
   else if(x.state==='DESCONOCIDO')x.state=previous.find(y=>keyFor(y)===keyFor(x))?.state||'DESCONOCIDO';
  }
  current=items;render();
  const queue=items.filter(x=>!x.attemptChecked&&(x.state==='REVISADO'||!STATES.includes(x.estado_intento)));
  async function worker(){while(queue.length&&id===requestId&&t===token()&&!quizInProgress()){
   const x=queue.shift();
   try{const r=await api('qzProgressMyAttempt',{cod_grupo:x.grupo,nivel:x.nivel,leccion:x.leccion});
    if(id!==requestId||t!==token())return;readAttempt(x,r);
   }catch(_){if(id!==requestId||t!==token())return;if(x.state==='REVISADO')x.detail='error';}
   render();
  }}
  await Promise.all([worker(),worker(),worker()]);
  if(id!==requestId||t!==token())return;
  current=items;render();if(!quizInProgress())maybeInvite();
 }catch(_){if(id===requestId&&t===token()){loading=false;loadError=true;render()}}
 finally{if(id===requestId)inFlight=false}
}
function install(){
 if(!document.getElementById('f111-b1-extra-style')){
  const style=make('style');style.id='f111-b1-extra-style';
  style.textContent=[
   '.f111-b1-extra{margin:14px 0;padding:16px;border:1px solid #dfcc7e;border-radius:13px;background:#fff9e9}',
   '.f111-b1-extra[hidden]{display:none!important}',
   '.f111-b1-extra>small{color:#8a6211;font-size:10px;font-weight:900;letter-spacing:.07em}',
   '.f111-b1-extra h3{color:#183d63;font-size:17px;margin:5px 0 12px}',
   '.f111-quiz-heading{font-size:14px;color:#183d63;margin:14px 0 8px}',
   '.f111-quiz-empty{font-size:12px;color:#61758a}',
   '.f111-b1-extra-card .f111-quiz-result{color:#176342;font-size:15px}',
   '.f111-b1-extra-card p{white-space:pre-wrap;overflow-wrap:anywhere}',
   '.f111-b1-extra-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}',
   '.f111-b1-extra-card{background:#fff;border:1px solid #e4dcbf;border-radius:9px;padding:12px;display:flex;flex-direction:column;gap:5px}',
   '.f111-b1-extra-card strong{color:#183d63;font-size:13px}',
   '.f111-b1-extra-card p,.f111-b1-extra-card small{color:#61758a;font-size:11px;line-height:1.45}',
   '.f111-b1-extra-card button,.f111-b1-extra-refresh{padding:9px;background:#eac040;border:1px solid #d3ac34;border-radius:7px;font-weight:900;color:#163958;cursor:pointer}',
   '.f111-b1-extra-refresh{margin:4px 0 12px;border-radius:7px}',
   '.f111-quiz-menu-badge{display:inline-flex;margin-left:auto;padding:2px 6px;border-radius:999px;background:#f8d75c;color:#123d6d;font-size:9px;font-weight:900;white-space:nowrap}',
   '.f111-b1-extra-invite{position:fixed;inset:0;z-index:50001;display:grid;place-items:center;background:rgba(6,24,52,.7);padding:16px}',
   '.f111-b1-extra-invite-pane{width:min(530px,100%);background:#fff;border-radius:17px;padding:22px;box-shadow:0 18px 55px #001d3d44}',
   '.f111-b1-extra-invite-pane small{font-size:10px;letter-spacing:.08em;font-weight:900;color:#835a16}',
   '.f111-b1-extra-invite-pane h2{color:#073B7A;font-size:21px;margin:12px 0}',
   '.f111-b1-extra-invite-pane p{font-size:13px;line-height:1.6;color:#40516A}',
   '.f111-b1-extra-invite-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}',
   '.f111-b1-extra-invite-actions button{border:1px solid #c7d4e5;background:#f3f7fc;color:#173d67;padding:9px 12px;border-radius:8px;font-weight:800;cursor:pointer}',
   '.f111-b1-extra-invite-actions button:last-child{background:#efc539;border-color:#e4b62c}',
   '.f111-b1-extra-modal{position:fixed;inset:0;z-index:49999;background:rgba(7,25,48,.75);display:grid;place-items:center;padding:12px}',
   '.f111-b1-extra-inner{display:flex;flex-direction:column;background:#f7f9fd;width:min(1150px,100%);height:96vh;border-radius:12px;overflow:hidden}',
   '.f111-b1-extra-bar{background:#fff;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 15px}',
   '.f111-b1-extra-bar button{border:1px solid #c8d4e2;background:#fff;border-radius:7px;padding:8px 14px;cursor:pointer}',
   '.f111-b1-extra-inner iframe{border:0;width:100%;flex:1;min-height:0}'
  ].join('\n');document.head.append(style);
 }
 render();void check(true);
 const root=document.getElementById('root');
 if(root){let pending=false;new MutationObserver(()=>{
  if(pending)return;pending=true;queueMicrotask(()=>{pending=false;render()});
 }).observe(root,{childList:true,subtree:true})}
 window.addEventListener('an:session-changed',()=>{
  if(modal)modal.querySelector('.f111-b1-extra-bar button')?.click();
  document.querySelector('.f111-b1-extra-invite')?.remove();
  void check(true);
 });
 window.addEventListener('focus',()=>void check(false));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)void check(false)});
 // Avisos nuevos mientras el alumno mantiene abierto el Campus.
 setInterval(()=>{if(!document.hidden&&token()&&!quizInProgress())void check(false)},INTERVAL);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();
