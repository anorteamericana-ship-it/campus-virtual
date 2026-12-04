const fs=require('fs'),path=require('path'),vm=require('vm'),cp=require('child_process');
const w=path.resolve(__dirname,'../../../..'),root=path.resolve(process.env.INS_QA_OUT||path.join(require('os').tmpdir(),'campus-ins830-a2-qa')),rd=p=>fs.readFileSync(p,'utf8');fs.mkdirSync(root,{recursive:true});
const baseline=cp.execFileSync('git',['show','7802955abf875a82ce45d1e6461a0c8737ef93d1:src/inscripcion.jsx'],{cwd:w,encoding:'utf8'});
const candidate=rd(path.join(w,'src/inscripcion.jsx'));
const b=vm.createContext({});vm.runInContext(rd(path.join(w,'vendor/babel.js')),b);
function pick(s,n){const ast=b.Babel.packages.parser.parse(s,{sourceType:'script',plugins:['jsx']}).program.body;for(const x of ast){if(x.type==='FunctionDeclaration'&&x.id.name===n)return s.slice(x.start,x.end);if(x.type==='VariableDeclaration'&&x.declarations.some(y=>y.id?.name===n))return s.slice(x.start,x.end);}throw Error(n);}
const names=['INS_VERSION','INITIAL_FORM','clean','upper','cedClean','fmtMoney','conapeToeicAmount','conapeToeicAvailable','onlyDigits','CONAPE_EQUIPO_OPTIONS','conapeEquipoLabel'];
const g={codigo:'B1-LM18-C1-0127',programa:'INA',modalidad:'INTENSIVO',toeic_disponible:true,toeic_monto:136730};
const patch={tipo_id:'CEDULA_NACIONAL',cedula:'900000101',nombre:'PERSONA FICTICIA DEMO',correo:'demo@example.test',whatsapp:'88888888',telefono:'',grupo_tentativo:g.codigo,provincia:'San José',canton:'Coronado',distrito:'San Rafael',direccion:'FICTICIA',fecha_nac:'2000-01-01',sexo:'F',como_entero:'Google',conocimientos_previos:'DEMO',foto_ced_frente:'FICTICIO1',foto_ced_dorso:'FICTICIO2',foto_titulo:'FICTICIO3',confirm_academico:true,confirm_crediticio:true,confirm_ina:true};
const conape={financiamiento:'CONAPE',conape_equipo:'LAPTOP_360',conape_sostenimiento:'40000',conape_toeic:true,conape_toeic_monto:136730,toeic_monto:136730,conape_resp_equipo:true,conape_resp_sost:true,conape_resp_toeic:true};
const propio={financiamiento:'PROPIO',beca:'BECA_IMPACTA',beca_propio:'BECA_IMPACTA'};
function payload(s,isNew,fixture,group){const i=s.indexOf('const finalDistrict = upper(form.distrito)'),j=s.indexOf("const r = await insPost('crearInscripcionPublica', payload);",i);if(i<0||j<0)throw Error('payload anchor');const ctx=vm.createContext({fixture,selectedGroup:group,becas:[{key:'BECA_IMPACTA',id:'BECA_IMPACTA',disponible:true}]});return vm.runInContext([...names,...(isNew?['insNormPhone','insPhonePayload','insNormTutorId']:[])].map(n=>pick(s,n)).join('\n')+'\n(()=>{const form={...INITIAL_FORM,...fixture'+(isNew?',confirm_encargado:false':'')+'};'+s.slice(i,j)+'return JSON.parse(JSON.stringify(payload));})()',ctx);}
const tests=[
 ['CONAPE disponible',{...patch,...conape},g,{}],
 ['PROPIO Impacta',{...patch,...propio},g,{}],
 ['CONAPE sin TOEIC',{...patch,...conape,conape_toeic:false,conape_toeic_monto:0,toeic_monto:0},{...g,toeic_disponible:false,toeic_monto:0},{}],
 ['WhatsApp con guion',{...patch,...propio,whatsapp:'8888-8888'},g,{whatsapp:'88888888'}],
 ['Telefonos formateados',{...patch,...propio,whatsapp:'+506 8888 8888',telefono:'+1 305 555 0101',tutor_tel:'+506 8777.7777'},g,{whatsapp:'88888888',telefono:'13055550101',tutor_tel:'87777777'}]
];
const cases=tests.map(([name,fixture,group,expected])=>{
 const old=payload(baseline,false,fixture,group),now=payload(candidate,true,fixture,group),keys=[...new Set([...Object.keys(old),...Object.keys(now)])].sort(),diff=keys.filter(k=>JSON.stringify(old[k])!==JSON.stringify(now[k])),allowed=Object.keys(expected).sort();
 return {name,fields:keys.length,differences:diff,changes:Object.fromEntries(diff.map(k=>[k,{before:old[k],after:now[k]}])),pass:keys.length===41&&JSON.stringify(diff)===JSON.stringify(allowed)&&allowed.every(k=>now[k]===expected[k])&&!keys.some(k=>/^(confirm_|conape_resp_)/.test(k))};
});
const result={base:'7802955',cases,total:cases.length,pass:cases.filter(x=>x.pass).length,scope:'source payload extraction with same synthetic inputs; no live calls'};
fs.writeFileSync(path.join(root,'INS830A2_PAYLOAD_COMPARISON.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));if(result.pass!==result.total)process.exitCode=1;
