// Revisión general: corre todas las pruebas que no estén en la lista de históricas.
// Una prueba nueva entra sola. Uso: node scripts/pruebas_vigentes.mjs [--historicas]
import fs from 'node:fs';import path from 'node:path';import os from 'node:os';import {spawn} from 'node:child_process';
const LISTA='tests/pruebas_historicas.txt';
const historicas=new Set(fs.readFileSync(LISTA,'utf8').split(/\r?\n/).map(x=>x.split('#')[0].trim()).filter(Boolean));
const todas=[];for(const [dir,re] of [['scripts',/^(qa|test)_.*\.(mjs|cjs|js)$/],['tests',/\.(mjs|cjs|js)$/]])if(fs.existsSync(dir))for(const f of fs.readdirSync(dir))if(re.test(f))todas.push(dir+'/'+f);
for(const h of historicas)if(!todas.includes(h)){console.error('La lista de históricas nombra un archivo que no existe: '+h);process.exit(1);}
const ver=process.argv.includes('--historicas');const cola=todas.filter(x=>historicas.has(x)===ver).sort();const total=cola.length,malas=[];
// La lista de archivos cambiados solo existe en el flujo propio de source_truth; aquí las pruebas corren como en local.
const entorno={...process.env};delete entorno.GITHUB_ACTIONS;
const correr=f=>new Promise(ok=>{let out='';const p=spawn(process.execPath,[f],{env:entorno,stdio:['ignore','pipe','pipe']});const t=setTimeout(()=>{out+='\nTiempo agotado';p.kill('SIGKILL')},60000);p.stdout.on('data',d=>out+=d);p.stderr.on('data',d=>out+=d);p.on('close',c=>{clearTimeout(t);if(c!==0)malas.push([f,out.split('\n').filter(l=>/Error|FAIL|Tiempo/.test(l)).slice(0,3).join('\n   ')]);ok()})});
await Promise.all(Array.from({length:Math.min(4,os.cpus().length)},async()=>{while(cola.length)await correr(cola.shift())}));
for(const [f,e] of malas.sort())console.log('FALLA '+f+'\n   '+e);
console.log(`PRUEBAS ${ver?'HISTÓRICAS':'VIGENTES'}: ${total-malas.length}/${total}`);process.exit(!ver&&malas.length?1:0);
