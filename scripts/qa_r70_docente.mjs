// R70 · Docente: la lista es siempre la del grupo de la clase, nada escrito se pierde y los teléfonos muestran lo mismo.
import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const leer=f=>fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n');
const tv=leer('src/teacher_views.jsx'),vd=leer('src/vista_docente.jsx'),app=leer('src/app.jsx'),css=leer('styles/teacher_unified.css');
const trozo=(s,desde)=>{const i=s.indexOf(desde);assert(i>=0,'falta '+desde);let n=0;for(let j=s.indexOf('{',s.indexOf(')',i));j<s.length;j++){if(s[j]==='{')n++;else if(s[j]==='}'&&!--n)return s.slice(i,j+1)}throw Error('sin fin '+desde)};
const nace=(codigo,extra={})=>{const c=vm.createContext({console:{warn(){}},String,...extra});vm.runInContext(codigo,c);return c};

// 1. Si se pierde la respuesta del cierre, se consulta la clase antes de decir que falló.
const cierre=trozo(tv,'const enviarCierre=async(body)=>').replace('const ','var ');
const probar=async(respuesta,real)=>{const c=nace(cierre,{tvUpper:x=>String(x||'').toUpperCase(),postTeacher:async()=>{if(respuesta==='caida')throw Error('red');return respuesta},consultarSesion:async()=>real});return c.enviarCierre({})};
assert.equal((await probar({ok:true},null)).ok,true);
assert.equal((await probar('caida',{ESTADO:'CERRADA'})).ok,true,'quedó cerrada aunque no llegó la respuesta');
assert.equal((await probar('caida',{ESTADO:'ABIERTA'})).error,'cierre_sin_confirmar');
assert.equal((await probar({ok:false,error:'asistencia_incompleta'},{ESTADO:'CERRADA'})).error,'asistencia_incompleta','un aviso del servidor se respeta');

// 2. El docente lee avisos claros, nunca el texto técnico.
const m=nace(trozo(vd,'function vistaDocenteSafeUserError(')+'\n'+trozo(vd,'function vdMensajeGuardado(')).vdMensajeGuardado;
assert.equal(m({mensaje:'Falta marcar la asistencia de 2 estudiante(s).'},'F'),'Falta marcar la asistencia de 2 estudiante(s).');
assert.equal(m({error:'Asistencia incompleta'},'F'),'Asistencia incompleta');
for(const error of ['Error de conexión: Failed to fetch','docente_sin_permiso_riel','Excepción en Progress Check. Rollback: OK','Error leyendo APOLLO.GRUPOS: x',''])assert.equal(m({error},'F'),'F',error);
assert.match(m({error:'Falla al cerrar lección',detalle:'Lección ya está CERRADA. Use reabrirLeccion'},'F'),/ya quedó cerrada/);
assert(!/setErr\(e\?\.message|setSubmitErr\(e\?\.message/.test(vd));

// 3. La lista del panel espera al grupo de la clase y, si no llega, ofrece reintentar.
for(const s of ['rosterReady={selected.cod_grupo===codGrupo&&panelListo}','onRetryRoster={recargarPanel}','Traer la versión guardada','¿Salir y perderlos?','sesionSeguida.current===sessionCode'])assert(tv.includes(s),s);
assert(tv.includes('{!panelListo?(loading&&<LoadingState'),'recargar no cierra la clase abierta');

// 4. Calendario: actualizar pide todo, el grupo que falla se nombra y los cambios sin enviar se preguntan.
for(const s of ['setAgendaReload(x=>x+1);setPlanReload(x=>x+1);','No se pudieron traer las fechas de ','sin enviar. ¿Descartarlos?','if(Array.isArray(x.feriados))setFeriadosPlan(x.feriados);'])assert(tv.includes(s),s);

// 5. Progress Check pendiente: marca a quien ya lo tiene y manda solo los que faltan.
const pc=trozo(vd,'function ModalCompletarProgressCheck(');
for(const s of ['pc_hechos','Ya tiene su Progress Check','Object.fromEntries(faltan.map(','¿Descartar los comentarios que escribiste?'])assert(pc.includes(s),s);
assert(!pc.includes('{pendiente.cod_grupo} ·'),'el código interno no se muestra');

// 6. Ventanas por encima de la barra, también en Mi Panel; en Administración quedan igual.
assert(tv.includes('ReactDOM.createPortal(')&&vd.includes("document.querySelector('main .teacher-page')"));
assert(css.includes('.app:has(.teacher-sb),\n.teacher-ventana {')&&css.includes('.teacher-page.teacher-ventana { display: contents; }'));
for(const s of ['.vd-cierre-tarjeta','.teacher-roster-avatar','.tv-corto'])assert(css.includes(s),s);

// 7. Si la clase cambia mientras se consulta, se vuelve a preguntar.
assert(app.includes('if(volverAPreguntar&&live){volverAPreguntar=false;void refresh();}'));

// 8. LJ son cuatro días en todas las pantallas del docente, y «Esta semana» cubre los siete días.
for(const f of ['app','sidebar','teacher_views','vista_docente','examenes_modes','examenes_bundle','cronograma_grupo'])assert(!leer(`src/${f}.jsx`).includes("LJ:'Lunes y jueves'"),f);
assert(vd.includes('else if (d <= semanaFin) out.esta_semana.push(lec);'));

// 9. Sin restos: ni avisos de desarrollo ni filas que parecen botones y no hacen nada.
assert(!/console\.log/.test(vd));assert(!vd.includes('estará disponible próximamente'));
for(const f of ['CalificarView','AsistenciaView','SesionClaseBox','calcularLeccionSugerida','tvSessionToneF88'])assert(!tv.includes(f),f);
console.log('QA_R70_DOCENTE_WEB_OK');
