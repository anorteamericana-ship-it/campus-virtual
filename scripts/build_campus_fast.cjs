'use strict';
// R33: compila el Campus y Ventas antes de publicar, para que el celular no tenga que hacerlo.
// Los .jsx de src/ son la única fuente editable; dist/ y las etiquetas data-src son generadas.
//   node scripts/build_campus_fast.cjs           compila
//   node scripts/build_campus_fast.cjs --check   falla si algo quedó sin compilar
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const Babel = require('../vendor/babel.js');

const root = path.resolve(__dirname, '..');
const check = process.argv.includes('--check');
const PAGES = ['campus.html', 'ventas.html'];
const REFS = /src\/([A-Za-z0-9_]+\.jsx)/g;
const read = f => fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n');
const outName = f => path.basename(f).replace(/\.jsx?$/, '') + '.js';

// Como en el navegador: una clase del nivel superior puede volver a declararse y verse desde otro archivo.
const topLevelClassToVar = ({ types: t }) => ({
  visitor: {
    Program(program) {
      program.get('body').forEach(node => {
        if (!node.isClassDeclaration()) return;
        const { id, superClass, body, decorators } = node.node;
        node.replaceWith(t.variableDeclaration('var', [t.variableDeclarator(id, t.classExpression(id, superClass, body, decorators || []))]));
      });
    },
  },
});

function sources() {
  const found = new Set();
  const seen = new Set();
  const visit = file => {
    if (seen.has(file) || !fs.existsSync(path.join(root, file))) return;
    seen.add(file);
    const text = read(file);
    for (const m of text.matchAll(REFS)) {
      const f = 'src/' + m[1];
      if (fs.existsSync(path.join(root, f))) { found.add(f); visit(f); }
    }
    if (file.endsWith('.html')) for (const m of text.matchAll(/<script\b[^>]*>/g)) {
      const src = (m[0].match(/(?:data-src|\ssrc)="(src\/[^"?]+)/) || [])[1];
      if (!src) continue;
      if (/text\/babel|data-src=/.test(m[0])) found.add(src);
      visit(src);
    }
  };
  [...PAGES, 'modulos/examenes.html'].forEach(visit);
  return [...found].sort();
}

const files = {};
const manifest = {};
for (const file of sources()) {
  const code = Babel.transform(read(file), {
    filename: file, sourceType: 'script', presets: ['react'],
    plugins: [topLevelClassToVar, 'transform-block-scoping'], comments: false, compact: true,
  }).code;
  // El módulo de exámenes siempre corrió aislado dentro de su marco.
  const body = file === 'src/examenes_bundle.jsx' ? `(function(){${code}\n})();` : code;
  const out = 'dist/' + outName(file);
  if (files[out]) throw new Error('Dos fuentes generan ' + out);
  files[out] = body + '\n';
  manifest[file] = out + '?v=' + crypto.createHash('sha256').update(files[out]).digest('hex').slice(0, 10);
}
files['dist/manifest.js'] = 'window.AN_DIST=' + JSON.stringify(manifest) + ';\n';
const manifestTag = `<script src="dist/manifest.js?v=${crypto.createHash('sha256').update(files['dist/manifest.js']).digest('hex').slice(0, 10)}"></script>`;

for (const page of PAGES) {
  let html = read(page);
  html = html.replace(/<script\b[^>]*(?:text\/babel|data-src=)[^>]*><\/script>/g, tag => {
    const src = tag.match(/(?:data-src|\ssrc)="(src\/[^"]+)"/)[1];
    return `<script defer src="${manifest[src.split('?')[0]]}" data-src="${src}"></script>`;
  });
  html = html.replace(/<script src="dist\/manifest\.js[^>]*><\/script>/, manifestTag);
  if (!html.includes(manifestTag)) throw new Error(page + ' no carga dist/manifest.js');
  files[page] = html;
}

let failed = false;
const dist = path.join(root, 'dist');
if (!check) fs.mkdirSync(dist, { recursive: true });
const extra = (fs.existsSync(dist) ? fs.readdirSync(dist) : []).filter(f => !files['dist/' + f]);
for (const [out, text] of Object.entries(files)) {
  const target = path.join(root, out);
  if (!check) { fs.writeFileSync(target, text, 'utf8'); continue; }
  if (!fs.existsSync(target) || read(out) !== text) { console.error('SIN COMPILAR: ' + out); failed = true; }
}
for (const f of extra) {
  if (check) { console.error('SOBRA: dist/' + f); failed = true; } else fs.unlinkSync(path.join(dist, f));
}
if (failed) { console.error('Ejecutar: node scripts/build_campus_fast.cjs'); process.exitCode = 1; }
else console.log((check ? 'AL DÍA ' : 'COMPILADO ') + Object.keys(manifest).length + ' archivos');
