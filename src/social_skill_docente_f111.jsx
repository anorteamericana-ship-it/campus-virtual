// COORD58: common SocialSkill V2 form. No automatic requests or implicit activation.
function socialSkillMensajeF111(code) {
  const map = {
    socialskill_usar_flujo_v2:'Esta matrícula pertenece a Social Skill V2. No reenviés la nota por el formulario anterior.',
    socialskill_no_habilitado:'Social Skill V2 todavía no está habilitado en este entorno.',
    social_esquema_no_preparado:'Administración debe habilitar primero el registro Social Skill.',
    nota_social_ya_oficial:'La calificación oficial ya existe. No se puede reemplazar desde este formulario.',
    social_ya_cerrada_o_pendiente:'Hay una publicación o conciliación pendiente. Consultá a Administración.',
    conciliacion_superadmin_requerida:'Registro pendiente de conciliación por superadmin. No reenviés la nota.',
    publicacion_pendiente_conciliacion:'Guardado incierto. Administración debe conciliar antes de continuar.',
    readback_inconsistente_conciliar:'La comprobación oficial no coincidió. Requiere conciliación.',
    borrador_modificado_recargar:'El borrador cambió. Volvé a consultar el estudiante antes de publicar.',
    sesion_invalida:'Tu sesión expiró. Ingresá nuevamente.',
    docente_sin_permiso_grupo:'No tenés permiso para calificar este grupo.',
    estatus_no_evaluable:'Esta matrícula no permite evaluación (solo CA/APR).',
    nota_social_ya_oficial:'Ya hay una nota oficial. No se permite duplicarla.',
  };
  return map[code] || 'No se pudo completar la operación. Revisá el estado antes de reintentar.';
}
function socialSkillPuntosValidosF111(value) {
  const raw=String(value??'').trim();
  return /^\d{1,2}(?:\.\d{1,2})?$/.test(raw)
    && Number(raw)>=0 && Number(raw)<=10;
}
function socialSkillCapabilitiesF111(r) {
  const eligible=r?.ok===true && r?.esquema_preparado===true && r?.requiere_conciliacion===false && ['PENDIENTE','BORRADOR'].includes(r?.estado);
  return {save:eligible&&r.puedeGuardar===true,publish:eligible&&r.estado==='BORRADOR'&&r.puedeGuardar===true&&r.puedePublicar===true};
}
function SocialSkillDocenteV2F111({calendario,pendientes,transport,rosterProvider,fixedScope}) {
  const socialSkillPostF111=async(fn,data)=>{try {const r=await transport(fn,data);return r&&typeof r==='object'?r:{ok:false,error:'respuesta_invalida'};} catch(_){return {ok:false,error:'red_o_tiempo_agotado'};}};
  const [abierto,setAbierto] = React.useState(false);
  const grupos = React.useMemo(() => {
    if(fixedScope)return [{grupo:fixedScope.grupo,nivel:fixedScope.nivel}];
    const map=new Map();
    const listas=[calendario?.programadas,calendario?.cerradas,calendario?.historico,pendientes?.sin_cerrar];
    listas.forEach(list => (list||[]).forEach(l => {
      const grupo=String(l.cod_grupo||l.grupo||'').trim();
      const nivel=String(l.nivel||'').trim().toUpperCase();
      if(grupo && ['B1','B2','I1','I2'].includes(nivel))
        map.set(grupo+'|'+nivel,{grupo,nivel});
    }));
    return [...map.values()].sort((a,b)=>(a.grupo+a.nivel).localeCompare(b.grupo+b.nivel));
  },[calendario,pendientes,fixedScope]);
  const [grupoKey,setGrupoKey]=React.useState(()=>fixedScope?fixedScope.grupo+'|'+fixedScope.nivel:'');
  const [roster,setRoster]=React.useState(null);
  const [codigo,setCodigo]=React.useState('');
  const [registro,setRegistro]=React.useState(null);
  const [puntos,setPuntos]=React.useState('');
  const [comentario,setComentario]=React.useState('');
  const [dirty,setDirty]=React.useState(false);
  const [busy,setBusy]=React.useState(false);
  const [mensaje,setMensaje]=React.useState('');
  const requestRef=React.useRef('');
  const selected=grupos.find(g=>g.grupo+'|'+g.nivel===grupoKey);
  const alumno=(roster||[]).find(e=>String(e.code||e.codigo)===codigo);
  const caps=socialSkillCapabilitiesF111(registro);
  const readonly=!caps.save;
  const saved = registro?.estado==='BORRADOR' && Boolean(registro?.borrador?.event_id);
  const official = registro?.nota_oficial!==null && registro?.nota_oficial!==undefined;

  const loadRoster=async() => {
    if(!selected || busy)return;
    setBusy(true);setMensaje('');setRegistro(null);setCodigo('');setRoster(null);requestRef.current='';
    try {
      const data=await rosterProvider(selected.grupo,selected.nivel);
      if(!data?.ok)throw Error('roster_no_disponible');
      const allowed=(Array.isArray(data.estudiantes)?data.estudiantes:[]).filter(e=>['CA','APR'].includes(String(e.estatus||'').toUpperCase())&&(!fixedScope?.codigo||String(e.code||e.codigo)===fixedScope.codigo));
      setRoster(allowed);
      if(!allowed.length)setMensaje(fixedScope?.codigo?'La matrícula seleccionada no figura en el padrón CA/APR autorizado.':'Este grupo no tiene matrículas CA/APR elegibles.');
    }catch(_){setMensaje('No se pudo cargar el padrón del grupo.');}
    finally{setBusy(false);}
  };
  const selectStudent=async(nextCode) => {
    if(busy||nextCode&&!((roster||[]).some(e=>String(e.code||e.codigo)===nextCode)))return;
    if(dirty && !window.confirm('Tenés cambios sin guardar. ¿Descartarlos?'))return;
    setCodigo(nextCode);setRegistro(null);setPuntos('');setComentario('');setDirty(false);
    setMensaje('');requestRef.current='';
    if(!selected||!nextCode)return;
    setBusy(true);
    const r=await socialSkillPostF111('socialSkillConsultarF111',{
      cod_grupo:selected.grupo,nivel:selected.nivel,cod_estudiante:nextCode
    });
    if(r.ok){
      setRegistro(r);
      if(r.borrador){setPuntos(String(r.borrador.puntos));setComentario(r.borrador.comentario||'');}
      else if(r.nota_oficial!==null && r.nota_oficial!==undefined)setPuntos(String(r.nota_oficial));
      if(!r.esquema_preparado && r.estado!=='CONFIRMADA')
        setMensaje('El registro Social Skill todavía no fue habilitado por superadmin.');
    }else setMensaje(socialSkillMensajeF111(r.error));
    setBusy(false);
  };
  const saveDraft=async() => {
    if(busy || !selected || !codigo || !caps.save)return;
    if(!socialSkillPuntosValidosF111(puntos)){setMensaje('Ingresá un puntaje entre 0 y 10, con máximo dos decimales.');return;}
    setBusy(true);setMensaje('');
    const r=await socialSkillPostF111('socialSkillGuardarBorradorF111',{
      cod_grupo:selected.grupo,nivel:selected.nivel,cod_estudiante:codigo,
      puntos:Number(puntos),comentario:comentario.trim()
    });
    if(r.ok===true && r.estado==='BORRADOR' && typeof r.event_id==='string' && r.puntos===Number(puntos) && r.comentario===comentario.trim()){
      setRegistro(prev=>({...prev,ok:true,estado:'BORRADOR',puedeGuardar:r.puedeGuardar===true,puedePublicar:r.puedePublicar===true,borrador:{event_id:r.event_id,puntos:r.puntos,comentario:r.comentario}}));
      setDirty(false);requestRef.current='';
      setMensaje('Borrador guardado y confirmado por el servidor. Todavía no es nota oficial.');
    }else {setRegistro(prev=>({...prev,estado:'REVISION_INTEGRIDAD',puedeGuardar:false,puedePublicar:false,requiere_conciliacion:true}));setMensaje('Guardado no verificado. Consultá el estado antes de continuar.');}
    setBusy(false);
  };
  const publish=async() => {
    if(busy||!selected||!codigo||!caps.publish||!saved||dirty)return;
    if(!window.confirm('¿Confirmar la nota Social Skill como OFICIAL? Esta operación no se puede deshacer desde el docente.'))return;
    if(!requestRef.current)requestRef.current='SOCIAL-'+(window.crypto?.randomUUID?.() || Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));
    setBusy(true);setMensaje('');
    const r=await socialSkillPostF111('socialSkillPublicarF111',{
      cod_grupo:selected.grupo,nivel:selected.nivel,cod_estudiante:codigo,
      borrador_event_id:registro.borrador.event_id,
      confirmar:true,request_id:requestRef.current
    });
    if(r.ok===true && r.estado==='CONFIRMADA' && typeof r.puntos==='number' && r.puntos===registro.borrador.puntos){
      setRegistro(prev=>({...prev,estado:'CONFIRMADA',nota_oficial:r.puntos,borrador:null,puedeGuardar:false,puedePublicar:false}));
      setMensaje('Nota Social Skill confirmada por el servidor.');
      setDirty(false);requestRef.current='';
    }else{
      setMensaje(socialSkillMensajeF111(r.error));
      setRegistro(prev=>({...prev,estado:'REVISION_INTEGRIDAD',puedeGuardar:false,puedePublicar:false,requiere_conciliacion:true}));
      setMensaje('Publicación no verificada. Consultá el estado antes de continuar; no reenviés la nota.');
    }
    setBusy(false);
  };
  const card={border:'1px solid var(--line)',borderRadius:'var(--r-md)',padding:16,background:'var(--surface)',marginBottom:16};
  const control={padding:'9px 10px',border:'1px solid var(--line-2)',borderRadius:8,width:'100%',background:'var(--surface)',font:'inherit',boxSizing:'border-box'};
  return <section style={card} aria-label="Evaluación Social Skill">
    <button type="button" onClick={()=>setAbierto(v=>!v)} style={{width:'100%',border:0,background:'transparent',cursor:'pointer',display:'flex',justifyContent:'space-between',alignItems:'center',textAlign:'left',color:'var(--ink)',font:'inherit'}}>
      <span><strong>Social Skill · 10 puntos</strong><span style={{display:'block',fontSize:12,color:'var(--ink-3)',marginTop:3}}>Borrador y nota oficial por estudiante · INA y SIN INA</span></span>
      <span aria-hidden="true">{abierto?'−':'+'}</span>
    </button>
    {abierto && <div style={{marginTop:14,borderTop:'1px solid var(--line)',paddingTop:14}}>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:10}}>
        <label style={{fontSize:12,fontWeight:600}}>Grupo y nivel
          <select style={{...control,marginTop:5}} value={grupoKey} disabled={busy||!!fixedScope}
            onChange={e=>{setGrupoKey(e.target.value);setRoster(null);setCodigo('');setRegistro(null);setMensaje('');setDirty(false);requestRef.current='';}}>
            <option value="">Seleccioná grupo / nivel</option>
            {grupos.map(g=><option key={g.grupo+'|'+g.nivel} value={g.grupo+'|'+g.nivel}>{g.grupo} · {g.nivel}</option>)}
          </select>
        </label>
        <div style={{display:'flex',alignItems:'end'}}><button type="button" className="btn btn-ghost" disabled={!selected||busy} onClick={loadRoster}>Cargar estudiantes</button></div>
      </div>
      {!grupos.length && <p style={{fontSize:12,color:'var(--ink-3)'}}>No hay grupos asignados con nivel confirmado en el calendario docente.</p>}
      {roster && <label style={{display:'block',fontSize:12,fontWeight:600,marginTop:12}}>Estudiante CA/APR
        <select style={{...control,marginTop:5}} value={codigo} disabled={busy} onChange={e=>selectStudent(e.target.value)}>
          <option value="">Seleccioná estudiante</option>
          {roster.map(e=><option key={e.code||e.codigo} value={e.code||e.codigo}>{e.name||e.nombre||e.code} · {e.estatus}</option>)}
        </select>
      </label>}
      {registro && alumno && <div style={{marginTop:14,display:'grid',gap:10}}>
        <div style={{fontSize:12}}>Estado servidor: <strong>{registro.estado}</strong>
          {official && <span style={{marginLeft:9}}>Nota oficial: <strong>{registro.nota_oficial}/10</strong></span>}
          {!registro.esquema_preparado && <span style={{display:'block',color:'#A25A00'}}>Pendiente preparación del registro por superadmin.</span>}
        </div>
        <label style={{fontSize:12,fontWeight:600}}>Puntaje /10
          <input style={{...control,marginTop:5,maxWidth:160}} inputMode="decimal" value={puntos} disabled={busy||readonly||!registro.esquema_preparado} onChange={e=>{setPuntos(e.target.value);setDirty(true);}} placeholder="0 a 10"/>
        </label>
        <label style={{fontSize:12,fontWeight:600}}>Comentario de evaluación
          <textarea style={{...control,marginTop:5}} rows={3} maxLength={1000} value={comentario} disabled={busy||readonly||!registro.esquema_preparado} onChange={e=>{setComentario(e.target.value);setDirty(true);}} placeholder="Observación individual (opcional)"/>
        </label>
        <div style={{display:'flex',gap:9,flexWrap:'wrap'}}>
          <button type="button" className="btn btn-ghost" disabled={busy||readonly||!registro.esquema_preparado} onClick={saveDraft}>Guardar borrador</button>
          <button type="button" className="btn btn-primary" disabled={busy||!caps.publish||!saved||dirty||!registro.esquema_preparado} onClick={publish}>Confirmar nota oficial</button>
          <button type="button" className="btn btn-ghost" disabled={busy} onClick={()=>selectStudent(codigo)}>Consultar estado</button>
        </div>
        {dirty && <span style={{fontSize:12,color:'#A25A00'}}>Cambios sin guardar: primero guardá el borrador.</span>}
      </div>}
      {mensaje && <p role="status" aria-live="polite" style={{fontSize:12,marginTop:12,color:'var(--ink-2)'}}>{mensaje}</p>}
      {busy && <p aria-live="polite" style={{fontSize:12,color:'var(--ink-3)'}}>Consultando servidor…</p>}
    </div>}
  </section>;
}
function socialSkillScopeF111(grupo,nivel,codigo){
  if(typeof grupo!=='string'||!grupo.trim()||grupo.trim()!==grupo||!['B1','B2','I1','I2'].includes(nivel)||codigo!==undefined&&(typeof codigo!=='string'||!codigo.trim()||codigo.trim()!==codigo))return null;
  return {grupo,nivel,...(codigo!==undefined?{codigo}:{})};
}
function SocialSkillDocenteF111(props){
  if(props?.enabled!==true||typeof props.transport!=='function'||typeof props.rosterProvider!=='function')return null;
  const fixed=props.fixedScope;
  if(fixed&&!socialSkillScopeF111(fixed.grupo,fixed.nivel,fixed.codigo))return null;
  return <SocialSkillDocenteV2F111 key={fixed?JSON.stringify([fixed.grupo,fixed.nivel,fixed.codigo]):'calendar'} {...props}/>;
}
// COORD58: scope-specific transition; no automatic writes or legacy fallback.
function SocialSkillScopedF111({grupo,nivel,codigo}){
  if(window.F111_SOCIALSKILL_V2_CANDIDATE_ENABLED!==true)return null;
  const scope=socialSkillScopeF111(grupo,nivel,codigo);
  if(!scope)return <p role="status">Social Skill V2: seleccioná una matrícula o un grupo con nivel confirmado.</p>;
  return <SocialSkillDocenteF111 enabled={true} fixedScope={scope} transport={postSocialSkillCandidateF111} rosterProvider={fetchSocialSkillRosterCandidateF111}/>;
}
// COORD56 candidate transport. No automatic requests, no client-supplied token or route.
async function postSocialSkillCandidateF111(fn,data){
  if(window.F111_SOCIALSKILL_V2_CANDIDATE_ENABLED!==true||!['socialSkillConsultarF111','socialSkillGuardarBorradorF111','socialSkillPublicarF111'].includes(fn)||typeof postCampusData!=='function')return {ok:false,error:'socialskill_no_habilitado'};
  const safe={};
  for(const k of ['cod_grupo','nivel','cod_estudiante','modo','puntos','comentario','confirmar','request_id','borrador_event_id'])if(Object.prototype.hasOwnProperty.call(data||{},k))safe[k]=data[k];
  try{return await postCampusData(fn,safe);}catch(_){return {ok:false,error:'red_o_tiempo_agotado'};}
}
function fetchSocialSkillRosterCandidateF111(grupo,nivel){
  return postSocialSkillCandidateF111('socialSkillConsultarF111',{cod_grupo:grupo,nivel,modo:'padron'});
}
