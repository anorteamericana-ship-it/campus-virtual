// R79 · Todo archivo propio que piden las páginas o la carga diferida existe, y lo retirado no vuelve.
import assert from 'node:assert/strict';
import fs from 'node:fs';
const falta = [], visto = new Set();
const pide = (ruta, quien) => { if (!fs.existsSync(ruta)) falta.push(`${quien} → ${ruta}`); else if (!visto.has(ruta)) { visto.add(ruta); if (/\.(js|jsx)$/.test(ruta)) busca(ruta); } };
const busca = f => { const s = fs.readFileSync(f, 'utf8').replace(/^\s*\/\/.*$/gm, ''); for (const m of s.matchAll(/["'`]((?:src|styles|dist|modulos)\/[\w./~ ()-]+\.(?:jsx|js|css|html))(?:\?[^"'`]*)?["'`]/g)) pide(m[1], f); };
for (const h of ['campus.html', 'inscripcion.html', 'login.html', 'recovery.html', 'ventas.html']) busca(h);
assert(visto.size > 100, 'se recorrieron ' + visto.size); assert.deepEqual(falta, []);
for (const f of fs.readdirSync('src').concat(fs.readdirSync('styles'))) assert(!/~\d\.| \(\d\)\./.test(f), 'copia vieja: ' + f);
console.log('OK R79 archivos: ' + visto.size);
