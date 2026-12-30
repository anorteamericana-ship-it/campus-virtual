// R79 · Todo archivo propio que piden las páginas o la carga diferida existe, y lo retirado no vuelve.
import assert from 'node:assert/strict';
import fs from 'node:fs';
const falta = [], visto = new Set();
const pide = (ruta, quien) => { if (!fs.existsSync(ruta)) falta.push(`${quien} → ${ruta}`); else if (!visto.has(ruta)) { visto.add(ruta); if (/\.(js|jsx)$/.test(ruta)) busca(ruta); } };
const busca = f => { const s = fs.readFileSync(f, 'utf8').replace(/^\s*\/\/.*$/gm, ''); for (const m of s.matchAll(/["'`]((?:src|styles|dist|modulos)\/[\w./~ ()-]+\.(?:jsx|js|css|html))(?:\?[^"'`]*)?["'`]/g)) pide(m[1], f); };
for (const h of ['campus.html', 'inscripcion.html', 'login.html', 'recovery.html', 'ventas.html']) busca(h);
assert(visto.size > 100, 'se recorrieron ' + visto.size); assert.deepEqual(falta, []);
for (const f of fs.readdirSync('src').concat(fs.readdirSync('styles'))) assert(!/~\d\.| \(\d\)\./.test(f), 'copia vieja: ' + f);
// R81 · Los audios del TOEIC no vuelven al sitio público; la práctica de Writing tiene sus dibujos.
assert(!fs.existsSync('prototipos/exam_prep_lab'));
const tareas = fs.readFileSync('toeic-4-skills/tasks.js', 'utf8'), dibujos = [...tareas.matchAll(/[\w-]+\.(?:svg|jpg|png)/g)].map(m => m[0]);
assert(dibujos.length > 0 && /['"`]img\//.test(tareas)); for (const d of dibujos) assert(fs.existsSync('toeic-4-skills/img/' + d), d);
console.log('OK R79 archivos: ' + visto.size);
