// R50 · el panel recorre todas las tandas, reintenta y no se queda dando vueltas; nada abre por enlace de Drive.
import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert';
const leer=f=>fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n');const src=leer('src/documentos_viejos_admin.jsx');
let guion=[];const pedidos=[];const c=vm.createContext({window:{APPS_SCRIPT_URL:'https://x.test/exec',getSessionToken:()=>'T'},setTimeout:f=>f(),fetch:async(u,o)=>{assert(!u.includes('T='));const b=JSON.parse(o.body);assert.equal(b.token,'T');pedidos.push(b.accion+b.desde);const r=guion.shift();if(r==='corte')throw Error('red');return{text:async()=>r==='html'?'<html>':JSON.stringify(r)};}});
vm.runInContext(src.slice(src.indexOf('async function docvPost'),src.indexOf('function DocumentosViejosPanel')),c);
const T=(s,f,x={})=>({ok:true,total:50,siguiente:s,terminado:f,abiertos:0,privados:20,cambiados:5,por_reabrir:s,problemas:[],...x});
guion=[T(20,false),'corte','html',T(40,false,{problemas:[{numero:22,tipo:'extra',paso:'leer'}]}),T(50,true,{privados:10})];const av=[];
let r=await c.docvRecorrer('cerrar',p=>av.push(p));assert.equal(r.privados,50);assert.equal(r.cambiados,15);assert.equal(r.por_reabrir,50);assert.equal(r.problemas.length,1);assert.deepEqual(pedidos,['cerrar0','cerrar20','cerrar20','cerrar20','cerrar40']);assert.deepEqual(av,[40,80,100]);
guion=['corte','corte','corte'];await assert.rejects(()=>c.docvRecorrer('cerrar',()=>{}),/queda guardado/);guion=[T(0,false)];await assert.rejects(()=>c.docvRecorrer('revisar',()=>{}));
assert(leer('src/inscripcion_admin.jsx').includes("activeSection === 'documentos_viejos'"));assert(leer('src/app.jsx').includes("'src/documentos_viejos_admin.jsx?v=R50A'"));assert(fs.existsSync('dist/documentos_viejos_admin.js'));
console.log('R50 documentos viejos OK');
