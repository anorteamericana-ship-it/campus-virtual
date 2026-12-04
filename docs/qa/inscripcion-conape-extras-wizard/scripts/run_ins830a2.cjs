const fs=require('fs'),os=require('os'),path=require('path'),cp=require('child_process');
const root=process.env.INS_QA_OUT?path.resolve(process.env.INS_QA_OUT):fs.mkdtempSync(path.join(os.tmpdir(),'campus-ins830-a2-'));
fs.mkdirSync(root,{recursive:true});
const steps=[
 ['build_ins830a.cjs'],
 ['qa_ins830a2.cjs','INS830A2_RESULT.json',14,14],
 ['qa_ins830a_claude.cjs','INS830A_CLAUDE_RESULT.json',31,30],
 ['qa_ins830a_regression.cjs','INS830A_REGRESSION_RESULT.json',33,33],
 ['qa_ins830a_supplement.cjs','INS830A_SUP_RESULT.json',31,31],
 ['qa_ins830a_timer.cjs','INS830A_TIMER_RESULT.json',2,2],
 ['qa_ins830a_scan.cjs','INS830A_SCAN_RESULT.json',2,2],
 ['compare_ins830a2.cjs','INS830A2_PAYLOAD_COMPARISON.json',5,5],
 ['qa_ins830a_capture.cjs','INS830A_CAPTURE_RESULT.json',16,null]
];
for(const [name,file,total,pass] of steps){
 if(file&&fs.existsSync(path.join(root,file)))throw Error('Use a fresh output directory: '+file);
 const child=cp.spawnSync(process.execPath,[path.join(__dirname,name)],{env:{...process.env,INS_QA_OUT:root},stdio:'inherit'});
 if(child.status!==0)throw Error(name+' exit '+child.status);
 if(file){
 const r=JSON.parse(fs.readFileSync(path.join(root,file),'utf8'));
 if(r.total!==total||(pass!==null&&r.pass!==pass)||(r.errors&&r.errors.length))throw Error('Unexpected result '+file);
 if(name==='qa_ins830a_claude.cjs'&&(r.results.filter(x=>x.status==='FAIL').length!==1||r.results.find(x=>x.status==='FAIL').id!=='ENV-5'))throw Error('Unexpected annex failure');
 }
}
console.log('A2 QA verified; evidence: '+root);
