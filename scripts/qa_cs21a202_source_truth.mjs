// CS21A202 · Fail-closed source-truth guard for browser QA changes.
// Does not grant approval to English LAB code changes; those need a dedicated verified contract.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';

const changedPath='/tmp/source-truth-changed.txt';
const inCI=Boolean(process.env.GITHUB_ACTIONS);
if (inCI) assert(fs.existsSync(changedPath),'Missing CI changed-file manifest: fail closed');
const changes=fs.existsSync(changedPath)?fs.readFileSync(changedPath,'utf8').split(/\r?\n/).filter(Boolean):[];
// Única excepción (R48): la pantalla de las salas, con contrato propio. Vale solo para la versión
// exacta cuya huella está anotada y solo si su prueba pasa. Lo demás del English LAB sigue cerrado.
const SALAS='src/english_lab_live.jsx',PRUEBA_SALAS='tests/qa_r48_pantalla_salas.cjs';
const contrato=JSON.parse(fs.readFileSync('scripts/contrato_english_lab_live.json','utf8'));
const huella=createHash('sha256').update(fs.readFileSync(SALAS,'utf8').replace(/\r\n/g,'\n')).digest('hex');
const bloqueados=(lista,huellaActual)=>lista.filter(p=>/^(?:src|styles)\/english_lab/i.test(p)
  &&!(p===SALAS&&contrato.archivo===SALAS&&contrato.prueba===PRUEBA_SALAS&&contrato.sha256===huellaActual));
// El candado se prueba a sí mismo antes de decidir.
assert.deepEqual(bloqueados([SALAS,'src/app.jsx'],contrato.sha256),[]);
assert.deepEqual(bloqueados([SALAS],'otra version'),[SALAS]);
for(const p of ['src/english_lab_free_access_cs21a66.js','styles/english_lab.css','src/english_lab_live.jsx.bak','src/ENGLISH_LAB_LIVE.jsx'])
  assert.deepEqual(bloqueados([p],contrato.sha256),[p],'El candado dejó pasar '+p);
assert.deepEqual(bloqueados(changes,huella),[],
  'English LAB application/CSS changes require their own verified source-truth contract; do not reuse browser QA approval.');
if(changes.includes(SALAS)) execFileSync(process.execPath,[PRUEBA_SALAS],{stdio:'pipe',timeout:60000});
const browserChanges=changes.filter(p=>/^scripts\/.*browser.*\.mjs$/i.test(p));
assert(browserChanges.every(p=>p==='scripts/virtual_review_browser.mjs'),
  'Unknown browser test changed; extend strict contract after independent review.');

const path='scripts/virtual_review_browser.mjs';
const source=fs.readFileSync(path,'utf8');
execFileSync(process.execPath,['--check',path],{stdio:'pipe',timeout:20000});

function requireText(fragment,reason){assert(source.includes(fragment),reason);}
requireText("const baseURL = process.env.QA_BASE_URL || 'http://127.0.0.1:4173'",
  'Isolated local origin is the default');
requireText("const session = syntheticSession(scenario.role)","All test accounts are synthetic");
requireText("token: 'qa-readonly-token'","Never use real credentials in synthetic QA");
requireText("const page = await context.newPage()","Each scenario has isolated browser context");
requireText("await page.route('**/*', async route => {","Outbound Apps Script traffic must be intercepted");
requireText("/script\\.google\\.com\\/macros|script\\.googleusercontent\\.com/i.test(url)",
  'Required Apps Script redirection/hosts are mocked');
requireText("body: JSON.stringify(mockPayload(fn, session))","Only QA JSON fixtures may substitute backend data");
requireText("await page.goto(`${baseURL}/campus.html`","Browser must load actual served application");
requireText("await route.continue()","Other assets must load unmodified, not get replaced");
assert.equal((source.match(/\broute\.fulfill\s*\(/g)||[]).length,1,
  'Exactly one mock fulfill, inside Apps Script interception');
assert(!/\b(?:page|context)\.(?:addScriptTag|addStyleTag)\s*\(/.test(source),
  'No injection of a synthetic application in place of shipped code');
assert(!/\b(?:route|response)\.fulfill\s*\(\s*\{[^}]*contentType\s*:\s*['"]text\/html/s.test(source),
  'No HTML response substitution');
assert.equal((source.match(/sessionStorage\.setItem\(\s*['"]an_usuario['"]/g)||[]).length,1,
  'Exactly one synthetic session setup must exist');
requireText("sessionStorage.setItem('an_usuario', JSON.stringify(session))",
  'Session must be created only from synthetic JSON');

// Student navigation must test both the invariant route ID AND the visible language.
requireText('button[data-nav-id="','Nav must be selected by stable route ID');
requireText('scenario.expectedLabel','Visible EN/ES label must be asserted');
requireText("lang === 'es' || lang === 'en'","Selected UI locale must be testable");
requireText("state.icanStandaloneMenuCount","Unfinished I CAN navigation must stay hidden");
requireText("state.tasksStandaloneMenuCount","Unfinished Tasks navigation must stay hidden");
requireText("const findings = []","Browser review must retain failure tracking");
console.log('CS21A202 SOURCE TRUTH PASS: isolated synthetic sessions, Apps Script intercepted, no served HTML injection, route-ID + EN/ES assertions; English LAB unchanged or covered by its own contract.');
