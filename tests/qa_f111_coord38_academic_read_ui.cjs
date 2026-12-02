const fs=require('fs'),path=require('path'),assert=require('assert/strict'),vm=require('vm');
const root=process.argv[2]||path.join(__dirname,'..'),B=require(path.join(root,'vendor/babel.js'));
const s=fs.readFileSync(path.join(root,'src/student_portal.jsx'),'utf8'),d=fs.readFileSync(path.join(root,'src/docente_operativo.jsx'),'utf8');
for(const f of [s,d])B.transform(f,{presets:['react']});
const c=vm.createContext({});function extract(src,name){const i=src.indexOf('function '+name+'('),j=src.indexOf('\nfunction ',i+1);assert(i>=0&&j>i);return src.slice(i,j)}
vm.runInContext(extract(s,'_spNotaAcademicaF111')+'\n'+extract(d,'docOpAcademicTotalF111'),c);
const checks=[
 ['portal null not fallback',()=>assert.equal(c._spNotaAcademicaF111({ok:true,nivel:'B1',nota_academica:null,nota_total:95},'B1'),null)],
 ['portal error not fallback',()=>assert.equal(c._spNotaAcademicaF111({ok:false,nivel:'B1',nota_total:95},'B1'),null)],
 ['portal true zero',()=>assert.equal(c._spNotaAcademicaF111({ok:true,nivel:'B1',tiene_notas:true,nota_academica:0},'B1'),0)],
 ['portal different level not inferred',()=>assert.equal(c._spNotaAcademicaF111({ok:true,nivel:'B1',nota_academica:80},'B2'),null)],
 ['teacher null not zero',()=>assert.equal(c.docOpAcademicTotalF111({ok:true,nota_total:null}),null)],
 ['teacher zero visible',()=>assert.equal(c.docOpAcademicTotalF111({ok:true,nota_total:0}),0)],
 ['teacher conflict no score',()=>assert.equal(c.docOpAcademicTotalF111({ok:true,nota_total:100,requiere_conciliacion:true}),null)],
 ['portal no administrative fallback',()=>{assert(!s.includes('_spNotaNivel('));assert(s.includes('const notaFinal = _spNotaAcademicaF111(notasOficiales,nivel)'));assert(s.includes('const nota = _spNotaAcademicaF111(notasOficiales,n)'));}],
 ['teacher stale clear and null display',()=>{assert(d.includes('[est.code]: null'));assert(d.includes("docOpAcademicTotalF111(res)==null?'\\u2014'".replace('\\u2014','\u2014')));}]
];for(const [name,f] of checks){f();console.log('PASS '+name)}console.log('TOTAL '+checks.length+'/'+checks.length);
