const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const c=vm.createContext({window:{},atob,Blob,Uint8Array});vm.runInContext(fs.readFileSync('qa/f111_b2_v3/protected_audio.js','utf8'),c);
const api=c.window.F111AdvancedQuizAudio;let checks=0;const t=(x,m)=>{assert.ok(x,m);checks++};
(async()=>{for(const level of ['B2','I1','I2'])for(let i=1;i<=8;i++){const quizId='IC5_'+level+'_WQ0'+i,track=i+1;let allowed=true,calls=0,urls=0,revokes=0,reply,resolve;
 const bytes=Buffer.alloc(1600);bytes.write('ID3');const correct={ok:true,quiz_id:quizId,pista:track,mime:'audio/mpeg',peso_oficial:0,bytes:1600,audio_base64:bytes.toString('base64')};
 const a=api.create({quizId,track,eligible:()=>allowed,request:()=>{calls++;return reply},makeUrl:b=>{assert.equal(b.size,1600);assert.equal(b.type,'audio/mpeg');return 'blob:synthetic-'+(++urls)},revokeUrl:()=>revokes++});
 allowed=false;t(!(await a.load()).ok&&calls===0,'unauthorized no request');allowed=true;
 for(const bad of [{...correct,quiz_id:'IC5_B1_WQ01'},{...correct,pista:1},{...correct,mime:'text/html'},{...correct,bytes:100},{...correct,audio_base64:Buffer.alloc(1600).toString('base64')},{...correct,peso_oficial:1}]){reply=bad;t(!(await a.load()).ok&&a.current()===''&&urls===0,'invalid payload');}
 reply=correct;t((await a.load()).ok&&a.current()==='blob:synthetic-1','valid synthetic');let before=calls;t((await a.load()).ok&&calls===before,'reuse');allowed=false;t(a.current()===''&&revokes===1,'session invalidation');
 allowed=true;reply=new Promise(r=>resolve=r);const pending=a.load();t(!(await a.load()).ok,'concurrent rejected');a.dispose();resolve(correct);t(!(await pending).ok&&urls===1,'late response discarded');t(!(await a.load()).ok,'disposed');}
 console.log(JSON.stringify({checks,models:24,scope:'mock response and blob lifecycle; no real playback'}));
})().catch(e=>{console.error(e);process.exitCode=1});
