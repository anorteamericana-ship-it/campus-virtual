// R41 · el nombre escrito contra el de la cédula: qué avisa, qué deja pasar y que las dos pantallas lo usen.
import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert';
const leer=f=>fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n');const c=vm.createContext({window:{}});vm.runInContext(leer('src/nombre_padron.js'),c);const ok=c.window.nombrePadronCoincide;
const P=(pila,apellidos)=>({encontrado:true,nombre:apellidos+' '+pila,nombre_pila:pila,apellidos});const ana=P('ANA STEPHANNY','MUÑOZ DE LA CRUZ');
for(const n of ['MUÑOZ CRUZ ANA STEPHANNY','Ana Muñoz','stephany munoz','Ana de la Cruz','STEPHANNY  CRUZ'])assert(ok(n,ana),n);
for(const n of ['PERSONA INVENTADA','MUÑOZ DE LA CRUZ PEDRO','Ana Rojas','Ana','de la','ANA STEPHANNY'])assert(!ok(n,ana),n);
assert(ok('Cualquiera',null));assert(ok('Cualquiera',{encontrado:false}));
assert(ok('Ana Muñoz',{nombre:'MUÑOZ CRUZ ANA'}));assert(!ok('Pedro Rojas',{nombre:'MUÑOZ CRUZ ANA'}));
const f=leer('src/inscripcion.jsx');assert(f.indexOf('if(nombreAjeno&&!nombreConfirmado)')<f.indexOf("missing.push('nombre completo')"));assert(f.includes("setPadronName('');setPadron(null);"));
for(const h of ['inscripcion.html','ventas.html'])assert(leer(h).includes('src/nombre_padron.js'),h);
const i=leer('inscripcion.html');assert(i.indexOf('nombre_padron.js')<i.indexOf('inscripcion.compiled.js'));
assert(leer('src/ventas_drawer.jsx').includes('<AvisoNombrePadron d={d} demo={demo} />'));console.log('R41 nombre y padrón OK');
