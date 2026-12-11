// Only loopback, explicit files, synthetic bridge. Never opens production URLs.
const fs=require('fs'),p=require('path'),http=require('http'),vm=require('vm'),assert=require('assert/strict');
function create(root,be){
 const bridge=require(p.join(be,'tests/qz32_operational_bridge.cjs')).create(be),c=vm.createContext({window:{}});
 for(const n of ['src/b1_pc04_pc08_bank.js','src/b1_qz_v3_presentation.js','modulos/qz_ui_f111.js','qa/f111_b2_v3/bank.js','qa/f111_i1_v3/bank.js','qa/f111_i2_v3/bank.js'])vm.runInContext(fs.readFileSync(p.join(root,n),'utf8'),c);
 const h1=fs.readFileSync(p.join(root,'modulos/qz_b1_pc01_digital.html'),'utf8'),h2=fs.readFileSync(p.join(root,'modulos/qz_b1_pc02_pc03_digital.html'),'utf8');
 const grab=(s,name)=>{const x=s.indexOf(name+'=['),y=s.indexOf('];',x);assert(x>=0&&y>x);return vm.runInContext(s.slice(x+name.length+1,y+1),c)};
 const b1=[{number:1,sections:grab(h1,'sections')},{number:2,sections:grab(h2,'pc02Sections')},{number:3,sections:grab(h2,'pc03Sections')},...Object.values(c.window.F111_B1_PC_QUESTION_BANKS)],match2=grab(h2,'pc02MatchOptions'),match3=grab(h2,'pc03MatchOptions'),models=[];
 for(const m of b1){
  const id='IC5_B1_WQ0'+m.number,pc=m.number,fields=bridge.specs[id];c.window.F111QuizUI.decorate(pc,m.sections);
  const sections=m.sections.map(s=>{const rows=[];for(const [i,row] of s.items.entries()){
   if(pc===3&&row[0]==='E1')continue;
   const matching=s.matchOptions||(pc===3?match3:match2),keys=Object.keys(fields).filter(k=>fields[k].legacy[0]===row[0]);
   const tokens=(s.lines||[]).filter(line=>line.includes('[['+row[0]+']]')||line.includes('[['+row[0]+':'));
   for(const [j,k] of keys.entries()){const d=fields[k];let options=null;
    if(pc===3&&s.errorChoices)options=s.errorChoices[i].filter((_,idx)=>idx%2===1);
    else if(s.wordBank)options=Array.from(s.wordBank);
    else if(s.match||s.type==='select')options=Array.from(matching,x=>d.k==='L'?{label:x[0]+'. '+x[1],value:x[0]}:x[1]);
    else if(d.k!=='T'&&row[2])options=Array.from(row[2]);
    if(d.k==='L')options=options.filter(x=>x.value!=='b');
    if(d.k==='P'||d.k==='M')assert.equal(options.length,d.n,id+' '+k);
    const prompt=s.errorChoices?s.errorChoices[i].join(''):tokens.length?tokens.join('\n').replace(/\[\[[^\]]+\]\]/g,'_____'):row[1];
    rows.push({key:k,prompt,slot:keys.length>1?j+1:null,options,disabled:!!s.missingMedia,arrange:s.arrange?row[1].replace(/^\(|\)$/g,'').split(/\s*\/\s*/):null});
   }
  }return {id:s.id,title:s.title,help:s.help,points:s.points,reading:s.reading||'',example:s.example||'',rows};});
  models.push({id,level:'B1',lesson:bridge.schemas[id].leccion,points:25,sections});
 }
 for(const l of ['B2','I1','I2'])for(const m of c.window['F111_'+l+'_V3_DRAFT']){
  const fields=bridge.specs[m.id],sections=m.sections.map(s=>({id:s.id,title:s.title,help:s.help,points:s.points,reading:s.reading||'',example:s.example||'',wordBank:s.wordBank||[],rows:s.rows.flatMap(r=>{const n=r.max?1:Math.max(1,(r.text.match(/~/g)||[]).length);return Array.from({length:n},(_,j)=>{const key=r.previewId+'_'+(j+1),d=fields[key],options=r.slots?.[j]?.split('|')||r.options||null;assert(d);if(d.k!=='T')assert.equal(options.length,d.n);return {key,prompt:r.text.replace(/~/g,'_____'),slot:n>1?j+1:null,options,disabled:false};});})}));
  models.push({id:m.id,level:l,lesson:m.lesson,points:m.points,sections});
 }
 for(const m of models){const keys=m.sections.flatMap(s=>s.rows.map(r=>r.key));assert.equal(Array.from(keys).sort().join(","),Object.keys(bridge.specs[m.id]).sort().join(","));}
 const staticFiles=new Set(['qa/f111_qz32_operational/index.html','qa/f111_qz32_operational/host.js','qa/f111_qz32_operational/style.css','qa/f111_b1_v3/fields.js','qa/f111_b1_v3/contract.js',...['b2','i1','i2'].flatMap(l=>['qa/f111_'+l+'_v3/bank.js','qa/f111_'+l+'_v3/contract.js'])]);
 const send=(res,status,data)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(data));};
 const server=http.createServer(async(req,res)=>{try{
  const url=new URL(req.url,'http://127.0.0.1'),rel=url.pathname.slice(1);
  if(req.method==='GET'&&rel==='qa/models')return send(res,200,{models,specs:bridge.specs,versions:bridge.versions,legacy:bridge.legacy,scope:bridge.scope});
  if(req.method==='POST'&&rel==='qa/call'){
   if(req.headers.origin&&req.headers.origin!=='http://127.0.0.1:'+server.address().port)return send(res,403,{ok:false,error:'qa_origin_denied'});
   let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>32768)return send(res,413,{ok:false,error:'qa_size_denied'});}
   const x=JSON.parse(raw);return send(res,200,bridge.call(x.fn,x.body));
  }
  if(req.method!=='GET'||!staticFiles.has(rel))return send(res,404,{ok:false,error:'qa_path_denied'});
  const file=p.join(root,rel),type=rel.endsWith('.html')?'text/html':rel.endsWith('.css')?'text/css':'application/javascript';
  res.writeHead(200,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store','Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; form-action 'none'; base-uri 'none'; frame-ancestors 'none'",'X-Content-Type-Options':'nosniff'});fs.createReadStream(file).pipe(res);
 }catch(e){send(res,500,{ok:false,error:'qa_internal_error'});}});
 return {server,bridge,models};
}
module.exports={create};
