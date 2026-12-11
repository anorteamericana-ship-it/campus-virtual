// Local QA contract only. No network, credentials or persistent storage.
(function(g){
'use strict';
const V='B1_V3_SLOTS_1',models=g.F111_B1_V3_FIELDS;
function schema(id){if(!Object.hasOwn(models,id))throw Error('Unknown B1 model');return JSON.parse(JSON.stringify(models[id]));}
function normalize(id,values){
 if(!values||typeof values!=='object'||Array.isArray(values))throw Error('Invalid responses');
 const fields=schema(id),out={};
 for(const [k,v0] of Object.entries(values)){
  if(!Object.hasOwn(fields,k)||typeof v0!=='string'||v0.length>240)throw Error('Invalid field');
  const d=fields[k];let v=v0;
  if(d.k==='P'&&v!==''&&(!/^[1-9][0-9]*$/.test(v)||Number(v)>d.n))throw Error('Invalid position');
  if(d.k==='M'&&v!==''){const a=v.split(',');if(a.length>d.m||new Set(a).size!==a.length||a.some(z=>!/^[1-9][0-9]*$/.test(z)||Number(z)>d.n))throw Error('Invalid selection');v=a.sort((a,b)=>Number(a)-Number(b)).join(',');}
  out[k]=v;
 }
 const used=new Set();for(const [k,v] of Object.entries(out)){const group=fields[k].u;if(group&&v){const x=group+':'+v;if(used.has(x))throw Error('Repeated matching option');used.add(x);}}
 if(JSON.stringify(out).length>11000)throw Error('Response length');
 return out;
}
function bind(id,record){
 schema(id);
 if(record?.ok!==true||record.quiz_id!==id||!['SIN_INICIAR','BORRADOR','ENTREGADO','REVISADO'].includes(record.estado))throw Error('Unverified attempt');
 if(record.quiz_schema_version==='LEGACY'){
  if(!record.respuestas||typeof record.respuestas!=='object'||Array.isArray(record.respuestas))throw Error('Invalid archived attempt');
  return {id,version:'LEGACY',readonly:true,archived:Object.assign({},record.respuestas)};
 }
 if(record.quiz_schema_version!==V)throw Error('Unknown quiz version');
 return {id,version:V,readonly:['ENTREGADO','REVISADO'].includes(record.estado),answers:normalize(id,record.respuestas)};
}
function payload(state,values){
 if(state?.version!==V||state.readonly)throw Error('Attempt not writable in V3');
 return {quiz_schema_version:V,respuestas:normalize(state.id,values)};
}
function confirm(state,response){
 if(response?.ok!==true||response.quiz_id!==state.id||response.quiz_schema_version!==state.version||!['BORRADOR','ENTREGADO','REVISADO'].includes(response.estado))throw Error('Unverified write');
 return {...state,readonly:['ENTREGADO','REVISADO'].includes(response.estado)};
}
g.F111_B1_V3_CONTRACT=Object.freeze({version:V,schema,normalize,bind,payload,confirm});
})(window);
