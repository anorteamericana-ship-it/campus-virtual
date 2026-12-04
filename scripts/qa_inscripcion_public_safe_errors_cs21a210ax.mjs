import fs from 'node:fs';
import crypto from 'node:crypto';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';

const sourcePath='src/inscripcion.jsx';
const htmlPath='inscripcion.html';
const frozenBase='186e2e76fada311ee9bfe9cfc620cdaaa3edc927';
const expectedPreimage='310d7b6e888836baca1bd0da0ccc0730c23ca9c3';
const src=fs.readFileSync(sourcePath,'utf8').replace(/\r\n/g,'\n');
const html=fs.readFileSync(htmlPath,'utf8').replace(/\r\n/g,'\n');

function count(text, needle){ return text.split(needle).length-1; }
function exactly(text, needle, n=1){
  const got=count(text,needle);
  if(got!==n) throw new Error(`expected ${n} occurrence(s), got ${got}: ${needle}`);
}
function absent(text, needle){ exactly(text,needle,0); }
function gitBlobSha(text){
  const body=Buffer.from(text,'utf8');
  return crypto.createHash('sha1')
    .update(Buffer.concat([Buffer.from(`blob ${body.length}\0`),body]))
    .digest('hex');
}

const entryRefs=html.match(/src="src\/inscripcion\.jsx\?v=[^"]+"/g) || [];
if(entryRefs.length!==1) throw new Error(`expected exactly one effective inscripcion.jsx entry, got ${entryRefs.length}`);

const helper=`\nfunction inscripcionSafeUserError(raw, fallback, context){\n  const detail=String(raw&&raw.message||raw||'').trim();\n  if(detail) console.warn('[inscripcion] '+context, detail);\n  return fallback;\n}\n`;
const r7=entryRefs[0]==='src="src/inscripcion.jsx?v=MAT2027-R7"'||entryRefs[0]==='src="src/inscripcion.jsx?v=MAT2027-CM03-P1"';
const compat=entryRefs[0]==='src="src/inscripcion.jsx?v=INS830-COMPAT-CONAPE-20261203"'||r7;
if(!compat) exactly(src,helper);

const replacements=[
  ["setErr(String(e&&e.message||'No se pudo abrir la foto.'));","setErr(captureErrorMessage(e&&e.message));"],
  ["}catch(e){ setErr(e.message); }","}catch(e){ setErr(inscripcionSafeUserError(e, 'No pudimos verificar la identificación. Intentá nuevamente.', 'verificarCedulaInscripcion')); }"],
  ["}catch(e){ setGroupsError(e.message); }","}catch(e){ setGroupsError(inscripcionSafeUserError(e, 'No pudimos cargar los grupos disponibles. Intentá nuevamente.', 'getGruposInscripcion')); }"],
  ["}catch(e){ if(mounted) setGlobalError(e.message); }","}catch(e){ if(mounted) setGlobalError(inscripcionSafeUserError(e, 'No pudimos cargar la información de inscripción. Intentá nuevamente.', 'cargaInicial')); }"],
  ["}catch(e){ setSubmitError(e.message); }","}catch(e){ setSubmitError(inscripcionSafeUserError(e, 'No pudimos enviar la inscripción. Revisá los datos e intentá nuevamente.', 'crearInscripcionPublica')); }"],
];
for(const [oldSink] of replacements) absent(src,oldSink);
// Preserve historical reconstruction; recognize the exact P0 startup-failure handler only for the new entry.
const noCtaEntry='src="src/inscripcion.jsx?v=INS830-EMERGENCY-NOCTA-20261203"';
const historicalStartup=replacements[3][1];
const emergencyStartup="}catch(e){ if(mounted){setStartupFailed(true);setGlobalError(inscripcionSafeUserError(e, 'No pudimos cargar la información de inscripción. Intentá nuevamente.', 'cargaInicial'));} }";
if(!compat) for(const [,safeSink] of replacements.slice(1)){
  if(safeSink===historicalStartup && entryRefs[0]===noCtaEntry){
    exactly(src,emergencyStartup);
    absent(src,historicalStartup);
    exactly(src,"setGlobalError(inscripcionSafeUserError(e, 'No pudimos cargar la información de inscripción. Intentá nuevamente.', 'cargaInicial'));");
    absent(src,'Contactar a Admisiones');
  }else exactly(src,safeSink);
}
exactly(src,'setErr(captureErrorMessage(e&&e.message));',3);
if(compat) absent(src,'Contactar a Admisiones');

for(const contract of [
  ...(compat?["insPost('verificarCedulaInscripcion',{cedula:cedClean(cedula)})","insPost('buscarEnPadron',{cedula:cedClean(cedula)})"]:["insPost('verificarCedulaInscripcion', {cedula})","insPost('buscarEnPadron', {cedula})"]),
  "insPost('getGruposDisponibles', {})",
  "insPost('crearInscripcionPublica', payload)",
  "origen_web: 'INSCRIPCION_PUBLICA_IP5A'",
  'generar_pdf_identidad_conape: true',
  'version_frontend: INS_VERSION'
]){
  if(!src.includes(contract)) throw new Error(`contract missing: ${contract}`);
}

if(compat){
  // INS830-COMPAT: nuevo formulario compatible con el Apps Script vigente; mismas fronteras de error seguro.
  const start=src.indexOf('const INS_TIMEOUT_MSG='),end=src.indexOf('\nfunction clean(v)',start);
  assert(start>=0&&end>start,'INS830-COMPAT error boundary slice');
  const warnings=[],ctx=vm.createContext({console:{warn:(...args)=>warnings.push(args.join(' '))}});
  vm.runInContext(src.slice(start,end)+'\nthis.safe=inscripcionSafeUserError;this.messages=INS_ERROR_MESSAGES;this.timeout=INS_TIMEOUT_MSG;',ctx);
  const sentinel='PRIVATE_RAW_SENTINEL_731',fallback='Mensaje seguro de prueba';
  for(const raw of [new Error(sentinel),{message:sentinel},{codes:[sentinel]},{codes:['__proto__','constructor']},{codes:['grupo_cerrado '+sentinel]},{codes:['beca_sin_cupo '+sentinel]}]){
    const out=ctx.safe(raw,fallback,'QA');
    assert(typeof out==='string'&&!out.includes(sentinel),'No raw internal detail in user message');
  }
  assert.equal(ctx.safe({codes:[sentinel]},fallback,'QA'),fallback);
  assert.equal(ctx.safe({timeout:true},fallback,'QA'),ctx.timeout);
  for(const code of ['grupo_cerrado','lista_espera','beca_sin_cupo']) assert.equal(ctx.safe({codes:[code]},fallback,'QA'),ctx.messages[code]);
  assert(!warnings.some(x=>x.includes(sentinel)),'No raw technical data in console');
  exactly(src,"setGroupsError(inscripcionSafeUserError(e, 'No pudimos cargar los grupos disponibles. Intentá nuevamente.', 'getGruposInscripcion'));");
  exactly(src,"setSubmitError(inscripcionSafeUserError(e, 'No pudimos enviar la inscripción. Revisá los datos e intentá nuevamente.', 'crearInscripcionPublica'));");
  assert(!/\b(?:setErr|setGroupsError|setGlobalError|setSubmitError)\s*\(\s*(?:e|err|error|raw)(?:\s*[,)]|\.)/.test(src),'No direct raw error sink');
  assert(src.includes('delete payload.clave'),'Credential removal preserved');
  exactly(src,"if(!attempts)return insPostOnce(fn,payload,fn==='crearInscripcionPublica'?90000:45000);");
  const readSet=(src.match(/const INS_READ_ATTEMPTS=\{([\s\S]*?)\n\};/)||[])[1]||'';
  assert(readSet&&!readSet.includes('crearInscripcionPublica'),'Writer never retried');
  assert(!readSet.includes('getBecasDisponibles'),'No inactive scholarship catalog');
  for(const name of ['selectedImpacta','impactaElegible','becaVigente','loadBecas','keepImpacta']) absent(src,name);
  const finance=src.slice(src.indexOf('function FinanceStep('),src.indexOf('function DocsStep('));
  assert(finance.includes('Pago directo')&&finance.includes('selectedGroup.precio_cuota'),'Direct payment uses group price');
  absent(finance,'Beca Impacta');
  const submit=src.slice(src.indexOf('async function submit(){'),src.indexOf('if(loading) return <LoadingPage/>;'));
  assert(submit.includes("beca: '',")&&submit.includes("beca_propio: '',"),'Writer always sends empty scholarship fields');
  const eligibility=src.match(/^function insConapeEligible\(form\)\{[^\n]+\}$/m)?.[0];
  assert(eligibility,'CONAPE eligibility function exists');
  const policy=vm.createContext({CONAPE_INSCRIPCION_ACTIVA:true,insAge:v=>v});
  vm.runInContext(eligibility+'\nthis.eligible=insConapeEligible;',policy);
  for(const [id,age,expected] of [['CEDULA_NACIONAL',18,true],['CEDULA_NACIONAL',40,true],['CEDULA_NACIONAL',17,false],['CEDULA_NACIONAL',null,false],['CEDULA_NACIONAL',101,false],['DIMEX',30,false],['PASAPORTE',30,false]]) assert.equal(policy.eligible({tipo_id:id,fecha_nac:age}),expected);
  assert(src.includes('const CONAPE_INSCRIPCION_ACTIVA = true;'),'CONAPE enabled');
  for(const token of ['LAPTOP_319','LAPTOP_360','conape_sostenimiento_monto','conape_toeic_monto','form.confirm_crediticio!==true']) assert(src.includes(token),'Preserve '+token);
}

if(r7){
  assert(src.includes("['referencia','Referencias']"),'R7 references step exists');
  assert(src.includes('step===6 && <ReviewStep'),'R7 review follows references');
  assert(src.includes('function ReferencesStep('),'R7 separate references component');
  assert(src.includes('function catalogRangeLabel('),'R7 formatted clock labels');
  assert(src.includes('TOEIC · Incluido'),'R7 conditional TOEIC chip');
  absent(src,'className="ins-conape-proforma"');
  absent(src,'Estas opciones quedan como solicitud inicial.');
}

const preimage=execFileSync('git',['show',`${frozenBase}:${sourcePath}`],{encoding:'utf8',maxBuffer:20*1024*1024});
const preimageSha=gitBlobSha(preimage);
if(preimageSha!==expectedPreimage) throw new Error(`preimage mismatch ${preimageSha}`);
let rebuilt=preimage;
const anchor="\nfunction clean(v){ return String(v == null ? '' : v).trim(); }";
exactly(rebuilt,anchor);
rebuilt=rebuilt.replace(anchor,helper+anchor);
for(const [oldSink,safeSink] of replacements){
  exactly(rebuilt,oldSink);
  rebuilt=rebuilt.replace(oldSink,safeSink);
}
const historicalCandidateSha=gitBlobSha(rebuilt);
const currentSha=gitBlobSha(src);
const mode=currentSha===historicalCandidateSha ? 'EXACT_HISTORICAL' : 'DESCENDANT_SAFE';
if(mode==='EXACT_HISTORICAL' && rebuilt!==src) throw new Error('historical AX candidate no longer reconstructs exactly');

console.log('CS21A210AX PASS');
console.log(`MODE=${mode}`);
console.log(`public_entry=${entryRefs[0]}`);
console.log(`source=${sourcePath}`);
console.log(`frozen_preimage=${preimageSha}`);
console.log(`historical_candidate=${historicalCandidateSha}`);
console.log(`current_blob=${currentSha}`);
