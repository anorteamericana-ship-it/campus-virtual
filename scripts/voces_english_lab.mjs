// Conecta los audios grabados con el English LAB.
//   node scripts/voces_english_lab.mjs <audios.csv>
// audios.csv dice qué texto va en cada archivo y no se sube a este repo (es público).
// Lee voces/<unidad>/<archivo>.mp3 y escribe voces/<unidad>/indice.json y voces/unidades.json, sin textos: solo llaves y nombres.
// Los audios que falten no rompen nada: esa frase sigue sonando con la voz del equipo.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const M = createRequire(import.meta.url)('../src/academia_play_motor.js');
const raiz = path.resolve(process.env.VOCES || new URL('../voces', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
if (!process.argv[2]) { console.error('Falta el archivo: node scripts/voces_english_lab.mjs <audios.csv>'); process.exit(2); }

function leerCsv(texto) {
  const filas = [[]]; let celda = '', dentro = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (dentro) { if (c === '"' && texto[i + 1] === '"') { celda += '"'; i++; } else if (c === '"') dentro = false; else celda += c; }
    else if (c === '"') dentro = true;
    else if (c === ',') { filas.at(-1).push(celda); celda = ''; }
    else if (c === '\n') { filas.at(-1).push(celda.replace(/\r$/, '')); celda = ''; filas.push([]); }
    else celda += c;
  }
  if (celda || filas.at(-1).length) filas.at(-1).push(celda);
  const [cabeza, ...resto] = filas.filter(f => f.length > 1);
  return resto.map(f => Object.fromEntries(cabeza.map((k, i) => [k, f[i] ?? ''])));
}

const filas = leerCsv(fs.readFileSync(process.argv[2], 'utf8').replace(/^\ufeff/, ''));
const indices = {}, faltan = [], raros = [], nombrados = new Set();
for (const f of filas) {
  if (!/^(B1|B2|I1|I2)-U\d\d-\d{3}$/.test(f.archivo)) throw new Error('Nombre de archivo no válido: ' + f.archivo);
  const mp3 = path.join(raiz, f.archivo.slice(0, 6), f.archivo + '.mp3');
  nombrados.add(f.archivo);
  if (!fs.existsSync(mp3)) { faltan.push(f.archivo); continue; }
  const b = fs.readFileSync(mp3), esMp3 = b.subarray(0, 3).toString('latin1') === 'ID3' || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0);
  // Muy corto o muy pesado para lo que dice: casi siempre es un audio vacío, cortado o cambiado. No se usa.
  if (!esMp3 || b.length < 1500 || b.length < f.texto.length * 120 || b.length > 60000 + f.texto.length * 2500) { raros.push(f.archivo); continue; }
  for (const u of f.unidades.split(' ')) (indices[u] = indices[u] || {})[M.huella(Number(f.turno), f.texto)] = f.archivo;
}
const carpetas = fs.existsSync(raiz) ? fs.readdirSync(raiz, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name) : [];
const sobran = carpetas.flatMap(c => fs.readdirSync(path.join(raiz, c)).filter(a => a !== 'indice.json' && !(a.endsWith('.mp3') && nombrados.has(a.slice(0, -4)))).map(a => c + '/' + a));
for (const c of carpetas) if (!indices[c] && fs.existsSync(path.join(raiz, c, 'indice.json'))) fs.unlinkSync(path.join(raiz, c, 'indice.json'));
for (const [u, x] of Object.entries(indices)) { fs.mkdirSync(path.join(raiz, u), { recursive: true }); fs.writeFileSync(path.join(raiz, u, 'indice.json'), JSON.stringify(x) + '\n'); }
fs.writeFileSync(path.join(raiz, 'unidades.json'), JSON.stringify(Object.keys(indices).sort()) + '\n');
const di = (t, l) => l.length && console.log(t + ' (' + l.length + '): ' + l.slice(0, 40).join(', ') + (l.length > 40 ? '…' : ''));
console.log('Audios conectados: ' + (filas.length - faltan.length - raros.length) + ' de ' + filas.length + ' · unidades con voz: ' + Object.keys(indices).length);
di('Faltan', faltan); di('Revisar, no parecen correctos', raros); di('Sobran, no están en la lista', sobran);
if (raros.length || sobran.length) process.exitCode = 1;
