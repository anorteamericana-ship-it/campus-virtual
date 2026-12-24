'use strict';
// R33: falla si alguien edita un .jsx y olvida compilar, o si vuelve Babel al navegador.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..');
const r=cp.spawnSync(process.execPath,[path.join(__dirname,'build_campus_fast.cjs'),'--check'],{encoding:'utf8'});
assert.equal(r.status,0,r.stderr);
for(const p of ['campus.html','ventas.html','modulos/examenes.html']){
  const h=fs.readFileSync(path.join(root,p),'utf8');
  assert.doesNotMatch(h,/vendor\/babel\.js|text\/babel|Babel\.transform|vendor\/react(-dom)?\.js/,p);
}
console.log('PASS_R33_COMPILADO');
