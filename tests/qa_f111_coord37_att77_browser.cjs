const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const root=process.argv[2]||path.join(__dirname,'..'),pw=process.argv[3]?require(process.argv[3]):require('playwright'),babel=require(path.join(root,'vendor/babel.js'));
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
(async()=>{
const browser=await pw.chromium.launch({...(process.env.F111_BROWSER_CHANNEL?{channel:process.env.F111_BROWSER_CHANNEL}:{}),headless:true,args:['--disable-background-networking','--no-first-run']});
try{
 const ctx=await browser.newContext({offline:true}),page=await ctx.newPage();
 await page.route('**/*',r=>r.abort());await page.setContent('<div id="root"></div>');
 for(const f of ['vendor/react.js','vendor/react-dom.js','src/att77_helpers.js'])await page.addScriptTag({content:read(f)});
 for(const f of ['src/att77_data.jsx','src/att77_widgets.jsx','src/att77_view_top.jsx'])await page.addScriptTag({content:babel.transform(read(f),{presets:['react'],filename:f}).code});
 await page.evaluate(()=>{window.testPanel={};window.useTeacherSession=()=>window.testPanel;window.testRoot=ReactDOM.createRoot(document.getElementById('root'));window.Test=function(){const v=window.ANAtt77.useAttendance77();return React.createElement(window.ANAtt77.AttendanceTop77,{v})};});
 const render=async(notes,expected,registered)=>{
  await page.evaluate(({notes})=>{window.testPanel={codGrupo:'QA-G',nivel:'B1',nombre:'QA',grupos:[],roster:Object.keys(notes).map(code=>({code,name:code})),notasGrupo:notes,asistenciaGrupo:{},asistenciaDetalle:{},comentariosDetalle:{},lecciones:[],resumenGrupo:{}};window.testRoot.render(React.createElement(window.Test));},{notes});
  const metric=page.locator('.a77k').locator('> *').nth(2);
  await metric.waitFor();await page.waitForFunction(n=>document.querySelector('.a77k')?.children[2]?.innerText.includes(n+' con componentes'),registered);
  const text=await metric.innerText();assert(text.toUpperCase().includes('NOTA PROMEDIO'),text);const lines=text.split('\n').map(v=>v.trim()).filter(Boolean);assert(lines.includes(expected),JSON.stringify({expected,text}));assert(text.includes(registered+' con componentes'));
 };
 let n=0,bad=0;for(const [name,notes,value,count] of [
 ['no grade from null',{QA1:{nota_total:null,tiene_notas:false}},'\u2014',0],
 ['registered zero rendered',{QA1:{nota_total:0,tiene_notas:true}},'0',1],
 ['conflict excluded from mean',{QA1:{nota_total:0,tiene_notas:true},QA2:{nota_total:100,tiene_notas:true,requiere_conciliacion:true}},'0',1],
 ['zero and 80 average 40',{QA1:{nota_total:0,tiene_notas:true},QA2:{nota_total:80,tiene_notas:true}},'40',2]
 ]){try{await render(notes,value,count);console.log('PASS '+name);n++}catch(e){console.log('FAIL '+name+' '+e.message);bad++}}
 console.log('TOTAL '+n+'/'+(n+bad));process.exitCode=bad?1:0;
 await ctx.close();
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
