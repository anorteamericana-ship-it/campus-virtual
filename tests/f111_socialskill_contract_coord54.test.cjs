// COORD54: inactive JSX contract, no transport calls.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(path.join(__dirname,'../src/social_skill_docente_f111.jsx'),'utf8');
const babel=fs.readFileSync(path.join(__dirname,'../vendor/babel.js'),'utf8');
const c=vm.createContext({React:{createElement:(...args)=>args}});vm.runInContext(babel,c);
const js=c.Babel.transform(source,{presets:['react'],filename:'social_skill_docente_f111.jsx'}).code;
vm.runInContext(js+'\nthis.cap=socialSkillCapabilitiesF111;this.view=SocialSkillDocenteF111;this.points=socialSkillPuntosValidosF111;',c);
let results=[];function test(id,f){try{f();results.push({id,pass:true})}catch(e){results.push({id,pass:false,error:e.message})}}
const good={ok:true,esquema_preparado:true,requiere_conciliacion:false,estado:'BORRADOR',puedeGuardar:true,puedePublicar:true};
test('FE01',()=>assert.equal(c.cap(good).publish,true));
test('FE02',()=>assert.equal(c.cap({...good,puedePublicar:false}).publish,false));
test('FE03',()=>assert.equal(c.cap({...good,requiere_conciliacion:true}).save,false));
test('FE04',()=>assert.equal(c.cap({...good,estado:'PREPARADA'}).publish,false));
test('FE05',()=>assert.equal(c.cap({...good,estado:'CONFIRMADA'}).save,false));
test('FE06',()=>assert.equal(c.cap({...good,puedeGuardar:undefined}).publish,false));
test('FE07',()=>assert.equal(c.cap({...good,estado:'PENDIENTE'}).publish,false));
test('FE08',()=>assert.equal(c.view({}),null));
test('FE09',()=>assert.equal(c.view({enabled:true}),null));
test('FE10',()=>assert.equal(c.points('0'),true));
test('FE11',()=>assert.equal(c.points('1.13'),true));
test('FE12',()=>assert.equal(c.points(''),false));
test('FE13',()=>assert.equal(c.points('10.01'),false));
test('FE14',()=>assert.equal(c.points('.5'),false));
test('FE15',()=>{assert.ok(source.includes("if(busy||!selected||!codigo||!caps.publish||!saved||dirty)return"));assert.ok(source.includes("Publicación no verificada. Consultá el estado"));assert.ok(!source.includes('await fetch('))});
console.log(JSON.stringify({total:results.length,pass:results.filter(x=>x.pass).length,results,compiled:true}));if(results.some(x=>!x.pass))process.exitCode=1;
