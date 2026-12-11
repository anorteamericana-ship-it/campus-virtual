// Isolated QZ V3 adapter. No endpoint, credentials, external URL or real audio source.
(function(g){
'use strict';
function create({quizId,track,eligible,request,makeUrl,revokeUrl}){
 if(!/^IC5_(B2|I1|I2)_WQ0[1-8]$/.test(quizId)||track!==Number(quizId.slice(-2))+1)throw Error('Invalid quiz audio identity');
 let generation=0,url='',state='idle',disposed=false;
 const clear=()=>{generation++;if(url)revokeUrl(url);url='';state='idle';};
 async function load(){
  if(disposed||!eligible()){clear();return {ok:false,error:'audio_not_authorized'};}
  if(state==='loading')return {ok:false,error:'audio_loading'};
  if(url)return {ok:true,url};
  const own=++generation;state='loading';
  try{
   const r=await request();
   if(disposed||own!==generation)return {ok:false,error:'audio_context_changed'};
   if(!eligible())throw Error('audio_context_changed');
   if(!r||r.ok!==true||r.quiz_id!==quizId||r.pista!==track||r.mime!=='audio/mpeg'||r.peso_oficial!==0||typeof r.audio_base64!=='string')throw Error('audio_identity_invalid');
   const bytes=Uint8Array.from(atob(r.audio_base64),x=>x.charCodeAt(0));
   if(bytes.length<1024||bytes.length>4*1024*1024||r.bytes!==bytes.length||!((bytes[0]===73&&bytes[1]===68&&bytes[2]===51)||(bytes[0]===255&&(bytes[1]&224)===224)))throw Error('audio_bytes_invalid');
   url=makeUrl(new Blob([bytes],{type:'audio/mpeg'}));state='ready';return {ok:true,url};
  }catch(e){if(own===generation){clear();state='error';}return {ok:false,error:'audio_unavailable'};}
 }
 function current(){if(disposed||!eligible()){clear();return '';}return url;}
 function dispose(){clear();disposed=true;}
 return {load,current,dispose,state:()=>state};
}
g.F111AdvancedQuizAudio=Object.freeze({create});
})(window);
