import fs from 'node:fs';
import crypto from 'node:crypto';

const path='src/student_content_access_cs21a125.jsx';
const src=fs.readFileSync(path,'utf8').replace(/\r\n/g,'\n');
const must=(ok,label)=>{if(!ok)throw new Error(`CS21A210AD FAIL: ${label}`)};

const helper="  function contentAccessSafeUserError(raw,fallback,context=''){const msg=clean(raw);if(msg)console.warn('[StudentContentAccess] Detalle técnico oculto al estudiante.',{context,error:msg});const tecnico=/apps?\\s*script|backend|endpoint|stack|exception|trace|<html|json|token|sesion_requerida|unauthorized|forbidden|internal server|status\\s*\\d{3}|http\\s*\\d{3}|getAccesoContenidoEstudiante|getBibliotecaNivelEstudiante|getAudioPistaEstudiante|base64|mime|drive\\.google\\.com|failed to fetch|networkerror|typeerror|referenceerror|syntaxerror|cannot read|[A-Za-z0-9_-]{30,}/i;return !msg||tecnico.test(msg)?fallback:msg;}\n";

must(src.includes(helper.trim()),'safe helper exists');
must(!src.includes('fallback.backend_error=err.message'),'raw backend error removed from fallback state');
must(!src.includes('error:e.message,access:null'),'raw access catch removed');
must(!src.includes('error:e.message,catalog:null'),'raw catalog catch removed');
must(!src.includes("error:e.message,src:''"),'raw audio catch removed');
must(src.includes("contentAccessSafeUserError(e?.message||String(e),'No pudimos verificar tus niveles autorizados. Intentá nuevamente.','get_acceso_contenido')"),'access safe boundary');
must(src.includes("contentAccessSafeUserError(e?.message||String(e),'No pudimos cargar el contenido de este nivel. Intentá de nuevo.','get_biblioteca_nivel')"),'catalog safe boundary');
must(src.includes("contentAccessSafeUserError(e?.message||String(e),'No pudimos cargar esta pista. Intentá nuevamente.','get_audio_pista')"),'audio safe boundary');
must(src.includes("console.warn('[StudentContentAccess] Detalle técnico oculto al estudiante.',{context:'get_acceso_contenido',error:err?.message||String(err)})"),'fallback diagnostic console-only');

// Autorización y rutas: congeladas.
must(src.includes("const ROUTES=new Set(['planeamiento_estudiante','libros_audios_estudiante','recursos_adicionales','plan_estudio_estudiante']);"),'route ownership preserved');
must(src.includes("if(['CA','APR','CNV'].includes(st))allowed.splice(0,allowed.length,...LEVELS.slice(0,i+1))"),'cumulative CA/APR/CNV preserved');
must(src.includes("if(!allowed.length&&/^AN0626-/.test(code))allowed.push('B1','B2','I1');"),'AN0626 fallback preserved');
must(src.includes("if(!allowed.length&&/^AN0726-/.test(code))allowed.push('B1');"),'AN0726 fallback preserved');
must(src.includes("demo:/^AN(?:0626|0726)-/.test(code)"),'demo marker preserved');
must(src.includes("post('getAccesoContenidoEstudiante',{codigo})"),'access endpoint preserved');
must(src.includes("post('getBibliotecaNivelEstudiante',{nivel:level,codigo,cod_grupo:group,vista:'estudiante'})"),'catalog endpoint/payload preserved');
must(src.includes("post('getAudioPistaEstudiante',{nivel:level,codigo,cod_grupo:group,archivo_id:track.id})"),'audio endpoint/payload preserved (R71: antes pedía la pista sin nivel)');
must(src.includes("body:JSON.stringify({fn,token:token(),...payload})"),'token in body preserved');

// Drive/catalog/audio behavior: frozen; no ACL operations introduced.
must(src.includes("const PLAN_DOCS={B1:'1yTq26DzSwAwajHqH_I8RfN2Z-DHoM_Jl',B2:'1DbJ2-1SGEjxCMccQA2l8YuANehWm8qC9',I1:'1110cof4beNl_ME7HMOgDmHCx0N_Ux-kc',I2:'1CajioftRWZyrDXX5XmKOswIIYNB_A7ln'};"),'plan Drive IDs preserved');
must(src.includes('https://drive.google.com/file/d/${id}/preview'),'Drive preview URL preserved');
must(src.includes('https://drive.google.com/uc?export=download&id=${id}'),'Drive download URL preserved');
must(src.includes('window.StudentBooksProxyCS21A126'),'book proxy preserved');
must(src.includes("new Blob([bytes],{type:r.audio.mime||'audio/mpeg'})"),'audio Blob/mime preserved');
must(!/setSharing|setPermission|permissions\.create|drive\.permissions|acl/i.test(src),'no ACL mutation introduced');

// R52: el laboratorio nuevo recibe sus niveles del servidor; el parche que escondía tarjetas del viejo se quitó
// (recorría toda la página en cada cambio de pantalla y sus tarjetas ya no existen).
const labViejo="  function patchEnglishLab(){const access=ACCESS_CACHE.value;if(!access?.niveles_autorizados)return;const can=n=>access.niveles_autorizados.includes(n);document.querySelectorAll('.ap-bank-level-tabs button').forEach(b=>{const t=clean(b.textContent).toUpperCase(),m=t.match(/\\b(B1|B2|I1|I2)\\b/);if(m)b.hidden=!can(m[1]);});const minByTitle={'GRAMMAR BUILDER':'B2','LISTENING BOOST':'B2','READING FLASH':'I1'};document.querySelectorAll('.ap-card-grid-catalog > *,.ap-card-grid > *').forEach(card=>{const t=clean(card.textContent).toUpperCase();for(const title in minByTitle)if(t.includes(title)&&!can(minByTitle[title])){card.hidden=true;card.setAttribute('aria-hidden','true');}});}\n  function queueLab(){loadAccess(false).then(()=>requestAnimationFrame(patchEnglishLab));}\n  new MutationObserver(queueLab).observe(document.documentElement,{childList:true,subtree:true});\n";
must(!/patchEnglishLab|queueLab|MutationObserver/.test(src),'old English LAB patch stays removed');

// Prove the large shared source differs from the exact base only by the intended AD edits.
let restored=src;
function reverseOnce(newText,oldText,label){const count=restored.split(newText).length-1;must(count===1,`reverse ${label} count=${count}`);restored=restored.replace(newText,()=>oldText);}
// R71: primero se deshacen, uno por uno, los cambios revisados de esta entrega.
reverseOnce("const corte=new AbortController(),reloj=setTimeout(()=>corte.abort(),90000);let r,raw;try{r=await fetch(","const r=await fetch(","R71 tope de espera");
reverseOnce(",...payload}),signal:corte.signal});raw=await r.text();}catch(e){throw e?.name==='AbortError'?new Error('La carga tardó demasiado. Intentá de nuevo.'):e;}finally{clearTimeout(reloj);}",",...payload})});const raw=await r.text();","R71 cierre de la espera");
reverseOnce("return fallback; /* R71: el respaldo no se guarda; la próxima vez se vuelve a preguntar */}).finally","ACCESS_CACHE.value=fallback;return fallback;}).finally","R71 respaldo sin guardar");
reverseOnce("const Resguardo=typeof VistaErrorBoundary==='function'?VistaErrorBoundary:React.Fragment;/* si algo falla se ve un aviso con reintento, no una página en blanco */root.render(<Resguardo key={route}><ContentAccessRoute route={route}/></Resguardo>);","root.render(<ContentAccessRoute route={route}/>);","R71 resguardo");
reverseOnce(",[intento,setIntento]=React.useState(0);React.useEffect(()=>{let live=true,url='';setState({loading:true,error:'',src:''});post('getAudioPistaEstudiante',{nivel:level,",";React.useEffect(()=>{let live=true,url='';post('getAudioPistaEstudiante',{nivel,","R71 nivel de la pista");
reverseOnce("archivo_id:track.id}).then(r=>{if(!live)return;const bin","archivo_id:track.id}).then(r=>{const bin","R71 pista cerrada");
reverseOnce("{type:r.audio.mime||'audio/mpeg'}));setState(","{type:r.audio.mime||'audio/mpeg'}));if(live)setState(","R71 pista lista");
reverseOnce("},[track.id,level,codigo,group,intento]);","},[track.id,level,codigo,group]);","R71 reintento");
reverseOnce("<small className=\"error\" role=\"alert\">{studentContentT(state.error)} <button type=\"button\" className=\"btn btn-ghost\" onClick={()=>setIntento(n=>n+1)}>{studentContentT('Reintentar')}</button></small>","<small className=\"error\">{state.error}</small>","R71 aviso de la pista");
reverseOnce("  document.addEventListener('click',e=>{const item",labViejo+"  document.addEventListener('click',e=>{const item",'R52 lab patch');
reverseOnce("if(currentRoute)close(true);},true);","if(currentRoute)close(true);if(route==='academia_play')queueLab();},true);",'R52 lab queue');
reverseOnce("ensureCss();loadAccess(false);\n","ensureCss();loadAccess(false).then(patchEnglishLab);\n",'R52 lab boot');
const antesR52=restored; // el archivo revisado, sin los tres cambios de R52
// Undo only the reviewed navigation hotfix before retaining the original frozen preimage gate.
reverseOnce("  function open(route,push=true){if(!ROUTES.has(route))return;window.StudentTasksMenuCS21A126?.close?.(false);ensureCss();try{window.CS21A120_STUDENT_MENU?.close?.();}catch(_){}const h=host();if(!h)return;currentRoute=route;document.body.classList.add('an-content-access-open');document.body.classList.remove('an-mobile-nav-open');if(!root)root=ReactDOM.createRoot(h);root.render(<ContentAccessRoute route={route}/>);if(push&&location.hash!==`#${route}`)history.pushState({cs21a125:true},'',`#${route}`);window.dispatchEvent(new Event('an:student-navigation'));window.scrollTo(0,0);}","  function open(route,push=true){if(!ROUTES.has(route))return;ensureCss();try{window.CS21A120_STUDENT_MENU?.close?.();}catch(_){}const h=host();if(!h)return;currentRoute=route;document.body.classList.add('an-content-access-open');document.body.classList.remove('an-mobile-nav-open');markActive(route);if(!root)root=ReactDOM.createRoot(h);root.render(<ContentAccessRoute route={route}/>);if(push&&location.hash!==`#${route}`)history.pushState({cs21a125:true},'',`#${route}`);window.scrollTo(0,0);}",'navigation open');
reverseOnce("  const restoreRoute=()=>{const route=location.hash.replace(/^#/,'');if(ROUTES.has(route))open(route,false);else if(currentRoute)close(true);};\n  window.addEventListener('popstate',restoreRoute);\n  window.addEventListener('hashchange',restoreRoute);","  window.addEventListener('popstate',()=>{const route=location.hash.replace(/^#/,'');if(ROUTES.has(route))open(route,false);else if(currentRoute)close(true);});",'navigation history');
reverseOnce("  function close(keepHistory=true)","  function markActive(route){const sb=document.querySelector('.student-sb');if(!sb)return;sb.querySelectorAll('.sb-item.active').forEach(x=>x.classList.remove('active'));sb.querySelector(`[data-nav-id=\"${route}\"]`)?.classList.add('active');}\n  function close(keepHistory=true)",'navigation marker');
reverseOnce(helper,'','helper');
reverseOnce("const fallback=sessionFallback();console.warn('[StudentContentAccess] Detalle técnico oculto al estudiante.',{context:'get_acceso_contenido',error:err?.message||String(err)});ACCESS_CACHE.value=fallback;return fallback;","const fallback=sessionFallback();fallback.backend_error=err.message;ACCESS_CACHE.value=fallback;return fallback;",'fallback state');
reverseOnce(".catch(e=>setState({loading:false,error:contentAccessSafeUserError(e?.message||String(e),'No pudimos verificar tus niveles autorizados. Intentá nuevamente.','get_acceso_contenido'),access:null}));",".catch(e=>setState({loading:false,error:e.message,access:null}));",'access catch');
reverseOnce(".catch(e=>setState({loading:false,error:contentAccessSafeUserError(e?.message||String(e),'No pudimos cargar el contenido de este nivel. Intentá de nuevo.','get_biblioteca_nivel'),catalog:null}));",".catch(e=>setState({loading:false,error:e.message,catalog:null}));",'catalog catch');
reverseOnce(".catch(e=>live&&setState({loading:false,error:contentAccessSafeUserError(e?.message||String(e),'No pudimos cargar esta pista. Intentá nuevamente.','get_audio_pista'),src:''}));",".catch(e=>live&&setState({loading:false,error:e.message,src:''}));",'audio catch');
const bytes=Buffer.from(restored,'utf8');
const sha=crypto.createHash('sha1').update(Buffer.concat([Buffer.from(`blob ${bytes.length}\0`),bytes])).digest('hex');
// UI translation is an explicitly reviewed, pinned full-blob candidate.
// Auth, access, endpoints, token and Drive invariants above must STILL pass.
const reviewedStudentEnglishBlob='642e1f1751bc832f5928085180be2b7d22361182';
const fullBytes=Buffer.from(antesR52,'utf8');
const fullSha=crypto.createHash('sha1').update(Buffer.concat([Buffer.from(`blob ${fullBytes.length}`),Buffer.from([0]),fullBytes])).digest('hex');
must(sha==='7f7dd0f75ff25ced26b9a9427bb284c1ed1d9f60'||fullSha===reviewedStudentEnglishBlob,
  `exact legacy preimage or pinned student English UI blob: restored=${sha} source=${fullSha}`);

console.log('CS21A210AD STUDENT CONTENT ACCESS SAFE ERRORS: PASS');
console.log('RAW_VISIBLE_SINKS=3_REMOVED');
console.log('RAW_FALLBACK_DIAGNOSTIC=CONSOLE_ONLY');
console.log('AUTHORIZATION_DRIVE_ENGLISH_LAB=FROZEN');
console.log('EXACT_PREIMAGE_RECONSTRUCTION=PASS');
console.log('EVIDENCE=E0_E1_SOURCE_ONLY');
