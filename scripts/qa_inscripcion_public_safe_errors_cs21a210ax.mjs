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
const definitiveEntries=['src="src/inscripcion.jsx?v=INS830-PAYMENT-R1-20261203"','src="src/inscripcion.jsx?v=INS830-R6-20261203"','src="src/inscripcion.jsx?v=INS830-RECONCILED-R10-20261203"'];
const ins830=definitiveEntries.includes(entryRefs[0]);
if(!ins830) exactly(src,helper);

const replacements=[
  ["setErr(String(e&&e.message||'No se pudo abrir la foto.'));","setErr(captureErrorMessage(e&&e.message));"],
  ["}catch(e){ setErr(e.message); }","}catch(e){ setErr(inscripcionSafeUserError(e, 'No pudimos verificar la identificación. Intentá nuevamente.', 'verificarCedulaInscripcion')); }"],
  ["}catch(e){ setGroupsError(e.message); }","}catch(e){ setGroupsError(inscripcionSafeUserError(e, 'No pudimos cargar los grupos disponibles. Intentá nuevamente.', 'getGruposInscripcion')); }"],
  ["}catch(e){ if(mounted) setGlobalError(e.message); }","}catch(e){ if(mounted) setGlobalError(inscripcionSafeUserError(e, 'No pudimos cargar la información de inscripción. Intentá nuevamente.', 'cargaInicial')); }"],
  ["}catch(e){ setSubmitError(e.message); }","}catch(e){ setSubmitError(inscripcionSafeUserError(e, 'No pudimos enviar la inscripción. Revisá los datos e intentá nuevamente.', 'crearInscripcionPublica')); }"],
];
for(const [oldSink] of replacements) absent(src,oldSink);
// Both public entrypoints retain their exact independent safe-error contracts.
const noCtaEntry='src="src/inscripcion.jsx?v=INS830-EMERGENCY-NOCTA-20261203"';
const historicalStartup=replacements[3][1];
const emergencyStartup="}catch(e){ if(mounted){setStartupFailed(true);setGlobalError(inscripcionSafeUserError(e, 'No pudimos cargar la información de inscripción. Intentá nuevamente.', 'cargaInicial'));} }";
if(!ins830) for(const [,safeSink] of replacements.slice(1)){
  if(safeSink===historicalStartup && entryRefs[0]===noCtaEntry){
    exactly(src,emergencyStartup);
    absent(src,historicalStartup);
    exactly(src,"setGlobalError(inscripcionSafeUserError(e, 'No pudimos cargar la información de inscripción. Intentá nuevamente.', 'cargaInicial'));");
  }else exactly(src,safeSink);
}
if(ins830||entryRefs[0]===noCtaEntry) absent(src,'Contactar a Admisiones');
exactly(src,'setErr(captureErrorMessage(e&&e.message));',3);

for(const contract of [
  ...(ins830?["insPost('verificarCedulaInscripcion',{cedula:cedClean(cedula),tipo_id:latest.current.tipo_id})"]:["insPost('verificarCedulaInscripcion', {cedula})","insPost('buscarEnPadron', {cedula})"]),
  "insPost('getGruposDisponibles', {})",
  "insPost('crearInscripcionPublica', payload)",
  "origen_web: 'INSCRIPCION_PUBLICA_IP5A'",
  'generar_pdf_identidad_conape: true',
  'version_frontend: INS_VERSION'
]){
  if(!src.includes(contract)) throw new Error(`contract missing: ${contract}`);
}

if(ins830){
  assert(src.includes("const INS_PAYMENT_POLICY = 'DIRECT_CONAPE_NO_SCHOLARSHIPS_V1';"),'Explicit new payment policy');
  assert(src.includes("const CONAPE_INSCRIPCION_ACTIVA = true;"),'CONAPE enabled');
  assert(!/selectedImpacta|impactaElegible|becaVigente|setBecas/.test(src),'No mandatory scholarship path');
  assert(src.includes('c?.ins830_payment_policy===INS_PAYMENT_POLICY'),'New backend capability gate');
  const start=src.indexOf('const INS_TIMEOUT_MSG='),end=src.indexOf('\nfunction clean(v)',start);
  assert(start>=0&&end>start,'INS830 error boundary slice');
  const warnings=[],ctx=vm.createContext({console:{warn:(...args)=>warnings.push(args.join(' '))}});
  vm.runInContext(src.slice(start,end)+'\nthis.safe=inscripcionSafeUserError;this.messages=INS_ERROR_MESSAGES;this.timeout=INS_TIMEOUT_MSG;',ctx);
  const sentinel='PRIVATE_RAW_SENTINEL_731',fallback='Mensaje seguro de prueba';
  for(const raw of [new Error(sentinel),{message:sentinel},{codes:[sentinel]},{codes:['__proto__','constructor']},{codes:['grupo_cerrado '+sentinel]},{codes:['beca_sin_cupo '+sentinel]}]){
    const out=ctx.safe(raw,fallback,'QA');
    assert(typeof out==='string'&&!out.includes(sentinel),'No raw internal detail in user message');
  }
  assert.equal(ctx.safe({codes:[sentinel]},fallback,'QA'),fallback);
  assert.equal(ctx.safe({timeout:true},fallback,'QA'),ctx.timeout);
  for(const code of ['seguridad_no_disponible','verificacion_seguridad_requerida','solicitud_id_conflicto','transaccion_revision','beca_sin_cupo','grupo_cerrado']) assert.equal(ctx.safe({codes:[code]},fallback,'QA'),ctx.messages[code]);
  assert(!warnings.some(x=>x.includes(sentinel)),'No raw technical data in console');
  assert(!/insPost\(\s*['"](?:buscarEnPadron|verificarCedulaExiste)['"]/.test(src),'No public identity lookup');
  exactly(src,"if(current())setErr(inscripcionSafeUserError(e,'No pudimos verificar la identificación. Intentá nuevamente.','verificarCedulaInscripcion'));");
  exactly(src,"setGroupsError(inscripcionSafeUserError(e, 'No pudimos cargar los grupos disponibles. Intentá nuevamente.', 'getGruposInscripcion'));");
  exactly(src,"if(mounted)setGlobalError('No pudimos cargar la inscripción. Intentá nuevamente.');");
  exactly(src,"const message=inscripcionSafeUserError(e, 'No pudimos confirmar el envío. Reintentá la misma solicitud sin cambiar los datos o contactá a admisiones.', 'crearInscripcionPublica');");
  exactly(src,'setFinancialNotice(message);');exactly(src,'setSubmitError(message);');
  assert(!/\b(?:setErr|setGroupsError|setGlobalError|setSubmitError|setFinancialNotice)\s*\(\s*(?:e|err|error|raw)(?:\s*[,)]|\.)/.test(src),'No direct raw error sink');
  assert(src.includes('payload.seguridad_token=securityToken')&&src.includes('delete payload.clave')&&src.includes("insPost('crearInscripcionPublica', payload)"),'Challenge and credential removal preserved');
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
