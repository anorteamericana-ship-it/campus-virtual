// R39 · la pantalla final no promete un acceso que aún no existe; resumen con encargado; barra de pasos a la vista.
import fs from 'node:fs';import assert from 'node:assert';
for(const f of ['src/inscripcion.jsx','src/inscripcion.compiled.js']){const s=fs.readFileSync(f,'utf8').replace(/\\(?:x([0-9a-f]{2})|u([0-9a-f]{4}))/gi,(_,a,b)=>String.fromCharCode(parseInt(a||b,16)));
 for(const malo of ['Usuario del portal','Desde el portal podrás','practicado el ingles'])assert(!s.includes(malo),f+': '+malo);
 for(const bueno of ['Todavía no podés entrar al Campus','Encargado','Fecha de la solicitud','Escribir a Admisiones','scrollLeft','found.plan'])assert(s.includes(bueno),f+': '+bueno);}
console.log('R39 inscripción OK');
