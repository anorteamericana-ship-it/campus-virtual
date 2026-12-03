const fs=require('fs'),path=require('path');const dir=__dirname,root=path.resolve(process.env.INS_QA_OUT||path.join(require('os').tmpdir(),'campus-ins830-b3-qa'));fs.mkdirSync(root,{recursive:true});
for(const name of ['qa_ins830a_claude.cjs','qa_ins830a_regression.cjs','qa_ins830a_supplement.cjs','qa_ins830a2.cjs','qa_ins830a_scan.cjs','qa_ins830b1_browser.cjs','qa_ins830b2_browser.cjs']){
 let s=fs.readFileSync(path.join(dir,name),'utf8').replaceAll('INS830A_ON.html','INS830B3_ON.html').replaceAll('INS830A_OFF.html','INS830B3_OFF.html').replaceAll('INS830B1_ON.html','INS830B3_ON.html').replaceAll('INS830B1_OFF.html','INS830B3_OFF.html').replaceAll('INS830B2_ON.html','INS830B3_ON.html').replaceAll('INS830B2_OFF.html','INS830B3_OFF.html').replaceAll('campus-ins830-b2-qa','campus-ins830-b3-qa').replaceAll('campus-ins830-a2-qa','campus-ins830-b3-qa').replaceAll('campus-ins830-b1-qa','campus-ins830-b3-qa');
 s=s.replaceAll('2012-05-01','2010-05-01').replaceAll('edad de 12 a 100 años','Ingresá una fecha de nacimiento válida.');
 s=s.replace("Object.keys(pl).some(k=>/^confirm|consent/i.test(k)),'pendiente Bloque B, evidencia de consentimiento no viaja'","pl.confirmaciones_inscripcion?.version==='INS830-B1-20261202-v1'&&pl.confirmaciones_inscripcion?.ina===true&&pl.confirmaciones_inscripcion?.academico===true,'B1 versioned declaration preserved'");
 // S25 intentionally changes navigation after a scholarship rejection. Assert return to payment and preserve the original message.
 if(name==='qa_ins830a_supplement.cjs'){
  const i=s.indexOf(" await scenario('INS11 codes'"),j=s.indexOf("\n await scenario('INS02/20",i);
  if(i<0||j<0)throw Error('INS11 anchors');
  s=s.slice(0,i)+String.raw` await scenario('INS11 codes',['S22','S23','S24','S25','S26','S27'],async()=>{const cases=[['cedula_duplicada_datos','Ya existe una solicitud'],['cedula_duplicada_usuario','Ya existe una solicitud'],['grupo_cerrado','horario ya no está disponible'],['lista_espera','lista de espera'],['beca_sin_cupo','beca ya no tiene cupos'],['documentos_no_guardados','No pudimos guardar los documentos']];for(let i=0;i<cases.length;i++){const [code,msg]=cases[i],a=await finance(),p=a.p;await review(p,code!=='beca_sin_cupo');await p.evaluate(k=>window.__mock.submitKind=k,code);await submit(p);await p.waitForSelector('.ins-alert.error',{timeout:3000});rec('S'+(i+22),(await text(p,'.ins-alert.error')).includes(msg)&&(code!=='beca_sin_cupo'||await p.evaluate(()=>window.__insTest.getStep())===3));await close(a);}});`+s.slice(j);
 }

 fs.writeFileSync(path.join(root,'B3_'+name),s.trimEnd()+'\n');
}
console.log('B3 regressions prepared, no historical results overwritten');
