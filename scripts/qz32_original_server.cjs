// Local fixture only: actual candidate modules, synthetic token/context/metadata, no real media.
const fs=require('fs'),p=require('path'),http=require('http'),assert=require('assert/strict'),vm=require('vm');
function create(root,be){
 const q=require('./qz32_operational_server.cjs').create(root,be),bridge=q.bridge,models=q.models;
 const v=vm.createContext({window:{}});for(const n of ['src/b1_qz_v3_presentation.js','qa/f111_b2_v3/bank.js','qa/f111_i1_v3/bank.js','qa/f111_i2_v3/bank.js'])vm.runInContext(fs.readFileSync(p.join(root,n),'utf8'),v);
 const assets=new Set();let groups=0,slots=0;
 for(const m of models){const pc=Number(m.id.slice(-2));for(const s of m.sections){const fields=new Set(s.rows.map(r=>r.key)),lines=[];if(m.level==='B1'){const d=v.window.F111_B1_QZ_V3[pc][s.id];if(d.readingTitle&&s.reading){s.readingTitle=d.readingTitle;s.photo='media/qz32/readings/b1_pc'+String(pc).padStart(2,'0')+'_reading.jpg';s.alt=d.alt;assets.add(s.photo);}if(d.map){s.diagram='media/qz32/diagrams/b1_pc07_map.svg';assets.add(s.diagram);}if(d.lines&&pc!==3)for(const line of d.lines){const mapped=line.replace(/\[\[([^\]]+)\]\]/g,(_,key)=>{const [base,part]=key.split(':');const k=base+'_'+(part===undefined?1:Number(part)+1);assert(fields.has(k),m.id+' '+k);return '[['+k+']]';});lines.push(mapped);}}else{const model=v.window['F111_'+m.level+'_V3_DRAFT'].find(x=>x.id===m.id),original=model.sections.find(x=>x.id===s.id);for(const row of original.rows){let n=0;if(row.text.includes('~'))lines.push(row.text.replace(/~/g,()=>{const k=row.previewId+'_'+(++n);assert(fields.has(k));return '[['+k+']]';}));}}
 const ids=lines.flatMap(x=>Array.from(x.matchAll(/\[\[([^\]]+)\]\]/g),m=>m[1]));assert.equal(new Set(ids).size,ids.length,m.id+' '+s.id+' repeated slot');if(ids.length){s.visualLines=lines;groups++;slots+=ids.length;}}}
 for(const asset of assets)assert(fs.existsSync(p.join(root,asset)),asset);
 const group=bridge.scope.group,logs=[],tokens={'QA-STUDENT':['student','QA-STUDENT'],'QA-HISTORY':['student','QA-HISTORY'],'QA-TEACHER':['teacher','QA-TEACHER']};
 const scope=(id,actor)=>{const z=bridge.schemas[id],a=tokens[actor];return {quiz_id:id,nivel:z.nivel,leccion:z.leccion,cod_grupo:group,role:a[0],actor:a[1]};};
 function idOf(b){return Object.keys(bridge.schemas).find(id=>bridge.schemas[id].nivel===b.nivel&&bridge.schemas[id].leccion===Number(b.leccion));}
 function reply(fn,b){const id=idOf(b),z=bridge.schemas[id],token=tokens[b.token];if(!id||!token||b.cod_grupo!==group)return {ok:false,error:'fixture context denied'};
 const context={...b,...scope(id,b.token)},meta={ok:true,quiz_id:id,nivel:z.nivel,leccion:z.leccion,grupo:group,peso_oficial:0};
 logs.push({fn,id,actor:b.token,version:b.quiz_schema_version});
 if(fn==='qzProgressGet')return {...meta,disponible_hoy:true,secciones:z.secciones,listening:{grabacion_disponible:true},intento:bridge.call('qzProgressMyAttempt',context)};
 if(fn==='qzProgressQuestionBank'){const m=models.find(x=>x.id===id);const sections=z.secciones.map(s=>{const fields=bridge.legacy[id].filter(k=>k[0]===s.id);return {id:s.id,title:s.id,help:'Synthetic historical bank fixture',type:'text',points:s.puntos_referencia,items:fields.map(k=>[k,'Legacy fixture '+k])};});return {...meta,solo_docente:token[0]==='teacher',banco:{quiz:Number(id.slice(-2)),units:'Fixture',points:m.points,sections}};}
 if(fn==='qzProgressAudio')return {ok:false,error:'audio_original_no_disponible'};
 if(fn==='getEstudiantesParaCierre')return {ok:true,estudiantes:[]};
 return bridge.call(fn,context);
 }
 const files=new Set(['modulos/qz_b1_pc01_digital.html','modulos/qz_b1_pc02_pc03_digital.html','modulos/qz_b1_pc04_pc08_digital.html','modulos/qz_levels_digital.html','modulos/quiz_progress_docente.html','modulos/qz_ui_f111.js','modulos/qz_ui_f111.css','src/b1_qz_v3_presentation.js','src/b1_pc04_pc08_bank.js','qa/f111_qz32_original/candidate.js','qa/f111_b2_v3/protected_audio.js']);
 const send=(res,code,type,body)=>{res.writeHead(code,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(body);};
 const server=http.createServer(async(req,res)=>{try{const u=new URL(req.url,'http://127.0.0.1'),rel=u.pathname.slice(1);
 if(req.method==='GET'&&rel==='qa/original-parent'){return send(res,200,'text/html; charset=utf-8','<!doctype html><html><body><iframe id="quiz" style="width:100%;height:90vh;border:0"></iframe><script>window.F111_QZ32_ORIGINAL_QA=true;window.F111_QZ_API_URL=location.origin+"/qa/original-call";window.F111_QZ_QA_API_URL=window.F111_QZ_API_URL;window.qaActor="QA-STUDENT";window.getSessionToken=()=>window.qaActor;</script></body></html>');}
 if(req.method==='POST'&&rel==='qa/original-call'){if(req.headers.origin&&req.headers.origin!=='http://127.0.0.1:'+server.address().port)return send(res,403,'application/json','{}');let body='';for await(const chunk of req){body+=chunk;if(body.length>32768)throw Error('size');}const b=JSON.parse(body);return send(res,200,'application/json',JSON.stringify(reply(u.searchParams.get('fn'),b)));}
 if(req.method==='GET'&&rel==='qa/f111_qz32_original/public_models.js')return send(res,200,'application/javascript','window.F111_QZ32_ORIGINAL_MODELS='+JSON.stringify({models,spec:bridge.specs,versions:bridge.versions,legacy:bridge.legacy})+';');
 if(req.method==='GET'&&assets.has(rel))return send(res,200,rel.endsWith('.svg')?'image/svg+xml':'image/jpeg',fs.readFileSync(p.join(root,rel)));
 if(req.method==='GET'&&files.has(rel)){return send(res,200,rel.endsWith('.html')?'text/html; charset=utf-8':rel.endsWith('.css')?'text/css':'application/javascript',fs.readFileSync(p.join(root,rel)));}
 // No key, real audio, arbitrary repository path, or network routing.
 return send(res,404,'text/plain','QA fixture: unavailable');
 }catch(e){return send(res,500,'application/json',JSON.stringify({ok:false,error:'fixture error'}));}});
 function seedV3(id){const d=bridge.specs[id],k=Object.keys(d)[0],value=d[k].k==='T'?'synthetic':d[k].k==='L'?'a':'1';const body={...scope(id,'QA-STUDENT'),quiz_schema_version:bridge.versions[id],respuestas:{[k]:value}};const res=bridge.call('qzProgressSubmit',body);assert.equal(res.estado,'ENTREGADO',id+': '+JSON.stringify(res));}
 return {server,bridge,models,logs,seedV3,group,visual:{groups,slots,assets:Array.from(assets)}};
}
module.exports={create};
