const fs=require('fs'),path=require('path');
const dir=__dirname,root=path.resolve(process.env.INS_QA_OUT||path.join(require('os').tmpdir(),'campus-ins830-b1-qa'));
fs.mkdirSync(root,{recursive:true});
const names=['qa_ins830a_claude.cjs','qa_ins830a_regression.cjs','qa_ins830a_supplement.cjs','qa_ins830a2.cjs','qa_ins830a_scan.cjs'];
for(const name of names){
 let s=fs.readFileSync(path.join(dir,name),'utf8').replaceAll('INS830A_ON.html','INS830B1_ON.html').replaceAll('INS830A_OFF.html','INS830B1_OFF.html').replaceAll('campus-ins830-a2-qa','campus-ins830-b1-qa');
 // Changed policy: the old 14-year-old fixtures must be eligible 15–17-year-olds.
 s=s.replaceAll('2012-05-01','2010-05-01').replaceAll('edad de 12 a 100 años','Ingresá una fecha de nacimiento válida.');
 // Keep all other assertions. ENV-5 now checks the explicit versioned contract; persistence independently verified against the writer.
 s=s.replace("Object.keys(pl).some(k=>/^confirm|consent/i.test(k)),'pendiente Bloque B, evidencia de consentimiento no viaja'","pl.confirmaciones_inscripcion?.version==='INS830-B1-20261202-v1'&&pl.confirmaciones_inscripcion?.ina===true&&pl.confirmaciones_inscripcion?.academico===true,'B1 versioned declaration; persistence checked by B1 browser bridge'");
 fs.writeFileSync(path.join(root,'B1_'+name),s.trimEnd()+'\n');
}
console.log('Adapted five regression scripts; originals preserved except R03');
