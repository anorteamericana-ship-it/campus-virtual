// TOEIC Lab · pantalla del estudiante con TOEIC pagado.
// El servidor verifica el pago y entrega solo el enlace propio (window.anToeicLab).
(function(){
  const TEXTO = {
    NUEVA:     { chip:'Sin empezar',  boton:'Comenzar simulacro' },
    EN_CURSO:  { chip:'En curso',     boton:'Continuar donde quedé' },
    TERMINADA: { chip:'Terminada' },
    BLOQUEADA: { chip:'Se abre al terminar la Forma A' },
    CERRADA:   { chip:'Acceso cerrado' },
  };
  const T=x=>window.AN_I18N?.t?.(x)||x;
  function ToeicLabView(){
    const [estado,setEstado]=React.useState({ loading:true, error:'', data:null });
    const vivo=React.useRef(true);
    const cargar=React.useCallback(async silencioso=>{
      if(!silencioso)setEstado({ loading:true, error:'', data:null });
      const r=await window.anToeicLab({}).catch(()=>null);
      if(!vivo.current)return;
      if(r?.ok)setEstado({ loading:false, error:'', data:r });
      else if(!silencioso)setEstado({ loading:false, error:r?.mensaje||'No pudimos abrir TOEIC Lab en este momento. Intentá de nuevo en unos minutos.', data:null });
    },[]);
    React.useEffect(()=>{
      vivo.current=true; cargar(false);
      // La prueba se abre en otra pestaña: al volver, se actualiza el estado.
      const volver=()=>{ if(document.visibilityState==='visible')cargar(true); };
      document.addEventListener('visibilitychange',volver);
      return()=>{ vivo.current=false; document.removeEventListener('visibilitychange',volver); };
    },[cargar]);

    const caja={ background:'#fff', border:'1px solid var(--line,#E3E0D8)', borderRadius:16, padding:20 };
    if(estado.loading)return <div style={caja} role="status">{T('Cargando TOEIC Lab…')}</div>;
    if(estado.error)return <div style={caja} role="alert"><p style={{marginTop:0}}>{T(estado.error)}</p><button type="button" className="btn btn-primary" style={{minHeight:44}} onClick={()=>cargar(false)}>{T('Intentar de nuevo')}</button></div>;
    if(!estado.data.disponible)return <div style={caja}>{T('TOEIC Lab se activa cuando la prueba TOEIC está pagada. Si ya la pagaste, escribile a la Academia.')}</div>;

    return <section style={{...caja,maxWidth:860}}>
      <h1 style={{margin:'0 0 6px',color:'var(--an-navy-ink,#001E47)'}}>TOEIC Lab</h1>
      <p style={{margin:'0 0 18px',color:'var(--ink-3,#5B6475)'}}>{T('Simulacro de Listening y Reading, 200 preguntas. Tus respuestas se guardan: podés salir y continuar después.')}</p>
      <div style={{display:'grid',gap:14,gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,280px),1fr))'}}>
        {estado.data.formas.map(f=>{
          const t=TEXTO[f.estado]||TEXTO.CERRADA;
          return <article key={f.forma} data-toeic-forma={f.forma} style={{...caja,opacity:f.estado==='BLOQUEADA'?.7:1}}>
            <h2 style={{margin:'0 0 4px',fontSize:18,color:'var(--an-navy-ink,#001E47)'}}>{T('Forma')} {f.forma}</h2>
            <div style={{fontWeight:700,fontSize:13,color:'var(--ink-3,#5B6475)'}}>{T(t.chip)}</div>
            {f.estado==='TERMINADA'&&<p style={{margin:'12px 0 0',fontSize:22,fontWeight:800,color:'var(--an-navy,#002F6C)'}}>{f.total} / 200 {T('correctas')}</p>}
            {f.url&&t.boton&&<a className="btn btn-primary" style={{marginTop:14,minHeight:44,display:'inline-flex',alignItems:'center',textDecoration:'none'}} href={f.url} target="_blank" rel="noopener noreferrer">{T(t.boton)}</a>}
            {f.estado==='CERRADA'&&<p style={{margin:'12px 0 0'}}>{T('Escribile a la Academia para habilitarla de nuevo.')}</p>}
          </article>;
        })}
      </div>
      <p style={{margin:'18px 0 0',fontSize:13,color:'var(--ink-3,#5B6475)'}}>{T('Es práctica de la Academia: no es el examen oficial ni cuenta como nota. El enlace es personal, no lo compartás.')}</p>
    </section>;
  }
  window.ToeicLabView=ToeicLabView;
})();
