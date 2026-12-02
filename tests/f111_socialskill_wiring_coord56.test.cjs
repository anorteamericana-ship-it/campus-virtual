// COORD56: compiled JSX, lazy mounting and transport boundary.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const read=n=>fs.readFileSync(path.join(__dirname,'../src',n),'utf8');
const source=read('social_skill_docente_f111.jsx'),app=read('app.jsx'),view=read('vista_docente.jsx');
let calls=[],window={};const c=vm.createContext({window,React:{createElement:(...a)=>a},postCampusData:async(fn,body)=>{calls.push({fn,body});return {ok:true}}});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../vendor/babel.js'),'utf8'),c);
for(const [name,s] of [['social',source],['app',app],['vista',view]])assert.ok(c.Babel.transform(s,{presets:['react'],filename:name+'.jsx'}).code);
vm.runInContext(c.Babel.transform(source,{presets:['react']}).code+'\nthis.send=postSocialSkillCandidateF111;this.roster=fetchSocialSkillRosterCandidateF111;',c);
const results=[];async function test(id,f){try{calls=[];window.F111_SOCIALSKILL_V2_CANDIDATE_ENABLED=true;await f();results.push({id,pass:true})}catch(e){results.push({id,pass:false,error:e.message})}}
(async()=>{
 await test('F01',async()=>{delete window.F111_SOCIALSKILL_V2_CANDIDATE_ENABLED;assert.equal((await c.send('socialSkillPublicarF111',{})).ok,false);assert.equal(calls.length,0)});
 await test('F02',async()=>{assert.equal((await c.send('socialSkillPrepararEsquemaF111',{})).ok,false);assert.equal(calls.length,0)});
 await test('F03',async()=>{await c.send('socialSkillPublicarF111',{token:'FAKE',fn:'OTHER',_auth_session:{},request_id:'QA',confirmar:true});assert.equal(calls[0].fn,'socialSkillPublicarF111');assert.equal(Object.hasOwn(calls[0].body,'token'),false);assert.equal(Object.hasOwn(calls[0].body,'fn'),false);assert.equal(calls[0].body.request_id,'QA')});
 await test('F04',async()=>{await c.roster('QA-G','B1');assert.equal(calls[0].fn,'socialSkillConsultarF111');assert.equal(calls[0].body.modo,'padron')});
 await test('F05',()=>{for(const k of ['teacher_views','vista_docente','docente_operativo'])assert.ok(app.includes(k+": ['src/social_skill_docente_f111.jsx?v=F111COORD56'"))});
 await test('F06',()=>{assert.ok(view.includes('window.F111_SOCIALSKILL_V2_CANDIDATE_ENABLED===true && !cedulaOverride && !nombreOverride'));assert.ok(view.includes('rosterProvider={fetchSocialSkillRosterCandidateF111}'))});
 await test('F07',()=>assert.equal(calls.length,0));
 console.log(JSON.stringify({total:results.length,pass:results.filter(x=>x.pass).length,results,compiled:3}));if(results.some(x=>!x.pass))process.exitCode=1;
})();
