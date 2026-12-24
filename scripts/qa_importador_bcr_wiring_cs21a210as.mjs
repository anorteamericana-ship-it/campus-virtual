import fs from 'node:fs';

const APP='src/app.jsx';
const LAZY='src/lazy_loader.jsx';
const BASE='src/importador_banco.jsx';
const SAFE='src/importador_banco_integridad_cs21a114.jsx';
const AH='scripts/qa_importador_bcr_safe_errors_cs21a210ah.mjs';
const OLD="  banco: ['src/importador_banco.jsx?v=F96.5G'],";
const NEW="  banco: ['src/importador_banco.jsx?v=F96.5G','src/importador_banco_integridad_cs21a114.jsx?v=F98.4Z6CS21A114'],";
// La versión de caché de Aplicar Pago puede cambiar sin alterar la ruta bancaria.

function must(ok,msg){if(!ok)throw new Error(msg);}
const app=fs.readFileSync(APP,'utf8').replace(/\r\n/g,'\n');
const AFTER=(app.match(/^  aplicar_pago: \['src\/aplicar_pago\.jsx\?v=[^']+'\],$/m)||[])[0];

const lazy=fs.readFileSync(LAZY,'utf8');
const base=fs.readFileSync(BASE,'utf8');
const safe=fs.readFileSync(SAFE,'utf8');
const ah=fs.readFileSync(AH,'utf8');

const beforeMatches=app.match(/^  buscador: \['src\/admin_students\.jsx\?v=[^']+','src\/buscador\.jsx\?v=F98\.4Z6AS'\],$/gm) || [];
must(beforeMatches.length===1,'AS buscador neighbor route changed unexpectedly.');
const BEFORE=beforeMatches[0];
const EFFECTIVE_BLOCK=[BEFORE,NEW,AFTER].join('\n');
const PRE_AS_BLOCK=[BEFORE,OLD,AFTER].join('\n');

must((app.split(NEW).length-1)===1,'AS route must load base + integrity exactly once.');
must(!app.includes(OLD),'Old banco route without integrity file remains.');
must(!!AFTER && app.split(AFTER).length-1===1,'Aplicar Pago route must remain unique and versioned.');
must(app.includes(EFFECTIVE_BLOCK),'AS bank route neighborhood changed unexpectedly.');
must(EFFECTIVE_BLOCK.replace(NEW,OLD)===PRE_AS_BLOCK,'AS local route reversal is not exact.');
must(app.includes('<LazyRoute title="Importar Banco" component="ImportadorBancario" files={F96_LAZY.banco} />'),'Bank route component contract changed.');
must(!app.includes("banco: ['src/importador_banco.jsx?v=F96.5G','src/importador_banco_loader_cs21a114.js"),'Async loader must not be placed in route dependency list.');

// R33: se descargan a la vez pero se ejecutan en orden (async=false), so SAFE executes before component resolution/render.
must(lazy.includes('await Promise.all((files || []).map(loadOne));') && lazy.includes('s.async = false;'),'Lazy loader no longer executes in order.');
must(lazy.includes("return 'src/importador_banco.jsx?v=F98.4Z6CS21A124';"),'Canonical base importer normalization changed.');
must(base.includes('function ImportadorBancario()'),'Base importer component contract missing.');
must(safe.includes('function ImportadorBancarioCS21A114()'),'Integrity importer component missing.');
must(safe.includes('window.ImportadorBancarioCS21A114 = ImportadorBancarioCS21A114;'),'Integrity implementation is not exposed.');
must(safe.includes('window.ImportadorBancario = window.ImportadorBancarioCS21A114;'),'Integrity implementation no longer overrides canonical component.');
must(safe.includes("if (typeof window.ImportadorBancario === 'function') bank114Install();"),'Integrity implementation no longer installs immediately after base load.');
must(safe.includes('function bank114SafeUserError('),'AH safe-error helper missing from effective importer.');
must(ah.includes("const FILE='src/importador_banco_integridad_cs21a114.jsx';"),'AH guard no longer targets integrity importer.');

// Preserve bank endpoints/auth/integrity semantics.
for(const invariant of [
  "const token = window.getSessionToken ? window.getSessionToken() : '';",
  "bank114Post('previsualizarExtractoBanco', { filas:movs })",
  "bank114Post('importarExtracto',{ filas })",
  "data?.error === 'conflictos_bancarios'",
  "const bank114New = m => m.estado === 'NUEVO';",
]) must(safe.includes(invariant),`CS21A114 invariant changed: ${invariant}`);

console.log('QA IMPORTADOR BCR WIRING CS21A210AS PASS · descendant-safe route-local contract');
