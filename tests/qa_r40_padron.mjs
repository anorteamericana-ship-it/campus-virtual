// R40 · el .zip del TSE se abre en el navegador: orden, eñes, repetidos y archivos que no sirven.
import fs from 'node:fs';import vm from 'node:vm';import zlib from 'node:zlib';import assert from 'node:assert';
const src=fs.readFileSync('src/padron_admin.jsx','utf8').replace(/\r\n/g,'\n');
const c=vm.createContext({window:{},console,Blob,Response,TextDecoder,DataView,Uint8Array,DecompressionStream,CompressionStream,setTimeout});
vm.runInContext(src.slice(src.indexOf('function padronAviso'),src.indexOf('async function padronComprimir'))+';globalThis.x={padronAbrirZip,padronLeer}',c);
const zip=(nombre,datos)=>{const n=Buffer.from(nombre),z=zlib.deflateRawSync(datos),f=((2026-1980)<<9)|(12<<5)|15,h=Buffer.alloc(30),d=Buffer.alloc(46),e=Buffer.alloc(22);
 h.writeUInt32LE(0x04034b50,0);h.writeUInt16LE(8,8);h.writeUInt16LE(n.length,26);
 d.writeUInt32LE(0x02014b50,0);d.writeUInt16LE(8,10);d.writeUInt16LE(f,14);d.writeUInt32LE(z.length,20);d.writeUInt32LE(datos.length,24);d.writeUInt16LE(n.length,28);
 e.writeUInt32LE(0x06054b50,0);e.writeUInt16LE(1,10);e.writeUInt32LE(46+n.length,12);e.writeUInt32LE(30+n.length+z.length,16);return new Blob([h,n,z,d,n,e]);};
const l=(ced,ap)=>`${ced},101001, ,20300101,00000,ANA                 ,${ap}      ,DOS      \r\n`;
const texto=l('200000002','PEÑA')+l('101000002','UNO')+l('101000001','MUÑOZ')+l('101000002','UNO');
for(const cod of ['latin1','utf8']){const z=await c.x.padronAbrirZip(zip('PADRON_COMPLETO.txt',Buffer.from(texto,cod)));assert.equal(z.fecha,'2026-12-15');
 const r=await c.x.padronLeer(z,()=>{});assert.equal(JSON.stringify(r.conteo),'{"101":2,"200":1}');assert.equal(r.partes['101'],'101000001,,,,,ANA,MUÑOZ,DOS\n101000002,,,,,ANA,UNO,DOS');assert.equal(r.partes['200'],'200000002,,,,,ANA,PEÑA,DOS');}
await assert.rejects(c.x.padronAbrirZip(zip('fotos.txt',Buffer.from('x'))),/no trae el padr/);
await assert.rejects(c.x.padronAbrirZip(new Blob(['esto no es un zip, pero tiene más de veintidós letras'])),/no es el .zip/);
await assert.rejects(c.x.padronAbrirZip(zip('PADRON.txt',Buffer.from('a;b\n'.repeat(300)))).then(z=>c.x.padronLeer(z,()=>{})),/formato de siempre/);
const app=fs.readFileSync('src/app.jsx','utf8');assert(app.includes("inscripcion_admin: ['src/padron_admin.jsx"));assert(fs.existsSync('dist/padron_admin.js'));
console.log('R40 padrón (pantalla) OK');
