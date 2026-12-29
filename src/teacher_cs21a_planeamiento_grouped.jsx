// F98.4-Z6-CS21A140 · Planeamiento por lección con navegación 2 x 16
// R54: cada PDF es privado. Lo entrega el servidor con la sesión del docente; aquí no hay enlaces de Drive.
/* global React, getSesion, MaterialesView */
(function(){
  const VERSION = 'F98.4-Z6-CS21A140';
  const BLUE = 'var(--an-navy-ink,#001E47)';

  function session(){ try { return (typeof getSesion === 'function' ? getSesion() : JSON.parse(sessionStorage.getItem('an_usuario') || 'null')) || {}; } catch(_) { return {}; } }
  function pad(n){ return String(n).padStart(2,'0'); }

  const LESSONS = Array.from({ length:32 }, (_, i) => i + 1);

  const LEVELS = [
    { code:'B1', name:'Básico I', color:'#F2C94C' },
    { code:'B2', name:'Básico II', color:'#DA291C' },
    { code:'I1', name:'Intermedio I', color:'#2F6BE0' },
    { code:'I2', name:'Intermedio II', color:'#2E7D32' },
  ];

  function lessonDoc(level, n){
    return {
      code: level.code + '-L' + pad(n), level: level.code, n,
      title: 'Lección ' + pad(n) + ' · ' + level.name,
      desc: 'Planeamiento docente del nivel ' + level.name + '.',
    };
  }

  // PDF ya abiertos en esta visita: volver a una lección no la pide de nuevo.
  const abiertos = new Map();
  function guardarAbierto(code, pdf){
    abiertos.set(code, pdf);
    if (abiertos.size > 8) {
      const viejo = abiertos.keys().next().value;
      URL.revokeObjectURL(abiertos.get(viejo).url);
      abiertos.delete(viejo);
    }
  }

  async function pedirPdf(doc, signal){
    const token = typeof window.getSessionToken === 'function' ? window.getSessionToken() : '';
    const fn = 'descargarPlaneamientoDocenteR54';
    const response = await fetch(window.APPS_SCRIPT_URL + '?fn=' + fn, {
      method:'POST', headers:{ 'Content-Type':'text/plain;charset=utf-8' }, signal,
      body:JSON.stringify({ fn, token, nivel:doc.level, leccion:doc.n }),
    });
    const data = await response.json();
    if (!data || data.ok !== true) throw new Error(data?.error || 'sin_respuesta');
    const bytes = Uint8Array.from(window.atob(data.data_base64 || ''), char => char.charCodeAt(0));
    if (!bytes.length || bytes.length !== Number(data.size_bytes)) throw new Error('documento_incompleto');
    return { url:URL.createObjectURL(new Blob([bytes], { type:'application/pdf' })), nombre:data.nombre || doc.code + '.pdf' };
  }

  function mensajeError(error){
    return /sesion|token/i.test(String(error?.message || ''))
      ? 'Tu sesión venció. Salí del Campus y volvé a ingresar.'
      : 'No se pudo abrir el planeamiento. Intentá de nuevo.';
  }

  // R77: los botones «Ver planeamiento» de clase y calendario usan esta misma entrega privada, no el enlace de Drive.
  window.anPlaneamientoDocente = async function(nivel, leccion){
    const code = String(nivel || '').toUpperCase() + '-L' + String(leccion).padStart(2, '0');
    const listo = abiertos.get(code);
    if (listo) return listo;
    try {
      const nuevo = await pedirPdf({ level:String(nivel || '').toUpperCase(), n:Number(leccion), code });
      guardarAbierto(code, nuevo);
      return nuevo;
    } catch (e) {
      console.error('[Planeamiento docente]', code, e);
      throw new Error(mensajeError(e));
    }
  };

  function Header(){
    return <div style={{ background:'linear-gradient(135deg,#fff 0%,#F8F4EE 100%)', border:'1px solid var(--line,#e5e0d8)', borderRadius:18, padding:'18px 20px', boxShadow:'var(--sh-1,0 6px 22px rgba(0,0,0,.06))', marginBottom:14 }}>
      <div style={{ fontSize:11, fontWeight:950, letterSpacing:'.16em', textTransform:'uppercase', color:'var(--an-granate,#7A1E2C)' }}>Planificación Académica</div>
      <div style={{ fontSize:31, fontWeight:950, lineHeight:1.08, color:BLUE, marginTop:4 }}>Planeamiento por lección</div>
      <div style={{ fontSize:13, color:'var(--ink-3,#6f6a63)', marginTop:7, maxWidth:900, lineHeight:1.5 }}>Seleccioná un nivel y una lección. El planeamiento se abre debajo y también lo podés descargar.</div>
    </div>;
  }

  function LevelButton({ level, active, onClick }){
    return <button type="button" onClick={onClick} aria-pressed={active} title={level.code + ' · ' + level.name} className={active ? 'btn btn-primary' : 'btn'} style={{ minHeight:42, padding:'0 12px', borderRadius:10, border:active ? '2px solid ' + level.color : '1px solid #CCD6E2', background:active ? BLUE : '#fff', color:active ? '#fff' : BLUE, fontWeight:950, whiteSpace:'nowrap' }}>
      <span style={{ display:'inline-block', width:10, height:10, borderRadius:99, background:level.color, marginRight:8, flex:'0 0 auto', boxShadow:active ? '0 0 0 2px rgba(255,255,255,.45)' : 'none' }}></span>
      <span>{level.code} · {level.name}</span>
    </button>;
  }

  function LessonButton({ doc, active, onClick }){
    const number = doc.code.slice(-2);
    return <button type="button" onClick={onClick} aria-label={'Lección ' + number} aria-pressed={active} title={'Lección ' + number} style={{ minWidth:52, height:38, padding:'4px 3px', border:active ? '2px solid #F2C94C' : '1px solid #D7B34A', borderRadius:8, background:active ? '#0B4A8B' : '#FFF7D6', color:active ? '#fff' : '#674D00', boxShadow:active ? '0 4px 10px rgba(11,74,139,.24)' : 'none', fontFamily:'var(--f-mono,monospace)', fontWeight:950, fontSize:10.5, cursor:'pointer' }}>
      <span>L{number}</span>
    </button>;
  }

  function PlaneamientoGroupedView(){
    const [levelCode, setLevelCode] = React.useState('B1');
    const [lessonIndex, setLessonIndex] = React.useState(0);
    const level = LEVELS.find(x=>x.code===levelCode) || LEVELS[0];
    const docs = LESSONS.map(n=>lessonDoc(level,n));
    const doc = docs[lessonIndex] || docs[0];
    const [pdf, setPdf] = React.useState(null);
    const [error, setError] = React.useState('');
    const [intento, setIntento] = React.useState(0);
    React.useEffect(()=>{
      setError('');
      const listo = abiertos.get(doc.code);
      setPdf(listo ? { code:doc.code, ...listo } : null);
      if (listo) return undefined;
      const control = new AbortController();
      let vivo = true;
      // Espera breve: al pasar rápido por varias lecciones solo se pide la última.
      const espera = setTimeout(()=>{
        pedirPdf(doc, control.signal).then(nuevo=>{
          if (!vivo) { URL.revokeObjectURL(nuevo.url); return; }
          guardarAbierto(doc.code, nuevo);
          setPdf({ code:doc.code, ...nuevo });
        }).catch(e=>{
          if (!vivo) return;
          console.error('[Planeamiento docente]', doc.code, e);
          setError(mensajeError(e));
        });
      }, 250);
      return ()=>{ vivo = false; clearTimeout(espera); control.abort(); };
    }, [doc.code, intento]);
    const visible = pdf && pdf.code === doc.code ? pdf : null;
    function chooseLevel(code){ setLevelCode(code); setLessonIndex(0); }
    return <section data-screen-label="Docente · CS21A140 · planeamiento" style={{ padding:18 }}>
      <Header />
      <div style={{ background:'#fff', border:'1px solid var(--line,#e5e0d8)', borderRadius:16, overflow:'hidden' }}>
        <div data-planeamiento-levels="top" style={{ padding:'11px 14px', borderBottom:'1px solid var(--line,#e5e0d8)', background:'var(--surface-2,#FAF8F4)', display:'flex', gap:7, flexWrap:'wrap', alignItems:'center' }}>
          {LEVELS.map(l=><LevelButton key={l.code} level={l} active={l.code===level.code} onClick={()=>chooseLevel(l.code)} />)}
        </div>
        <div style={{ padding:'14px 16px', borderBottom:'1px solid var(--line,#e5e0d8)' }}>
          <div style={{ fontSize:22, fontWeight:950, color:BLUE, lineHeight:1.15 }}>Planeamiento por lección · {level.name}</div>
          <div style={{ fontSize:12, color:'var(--ink-3,#6f6a63)', marginTop:4 }}>{docs.length} lecciones en este nivel.</div>
          <div data-planeamiento-lessons="2x16" style={{ overflowX:'auto', marginTop:12, paddingBottom:2 }}>
            <div data-lesson-grid="2x16" style={{ display:'grid', gridTemplateColumns:'repeat(16,minmax(52px,1fr))', gap:5, minWidth:907 }}>
              {docs.map((d,i)=><LessonButton key={d.code} doc={d} active={i===lessonIndex} onClick={()=>setLessonIndex(i)} />)}
            </div>
          </div>
        </div>
        {doc && <div data-planeamiento-pdf="selected">
          <div style={{ padding:'14px 16px', borderBottom:'1px solid var(--line,#e5e0d8)', display:'flex', alignItems:'center', justifyContent:'space-between', gap:10, flexWrap:'wrap' }}>
            <div>
              <div style={{ fontSize:20, fontWeight:950, color:BLUE }}>{doc.title}</div>
              <div style={{ fontSize:12, color:'var(--ink-3,#6f6a63)', marginTop:4 }}>{doc.desc}</div>
            </div>
            {visible && <a className="btn btn-primary" href={visible.url} download={visible.nombre} style={{ fontWeight:900, textDecoration:'none' }}>Descargar PDF</a>}
          </div>
          {!visible && <div role={error ? 'alert' : 'status'} style={{ minHeight:260, padding:24, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:12, textAlign:'center', color:BLUE, background:'#f7f4ef' }}>
            <strong>{error || 'Abriendo el planeamiento…'}</strong>
            {error && <button type="button" className="btn btn-primary" onClick={()=>setIntento(x=>x+1)}>Reintentar</button>}
          </div>}
          {visible && window.navigator.pdfViewerEnabled === false && <div style={{ minHeight:200, padding:24, display:'flex', alignItems:'center', justifyContent:'center', textAlign:'center', color:BLUE, background:'#f7f4ef' }}>
            <strong>Este dispositivo no muestra PDF dentro de la página. Tocá «Descargar PDF» para abrirlo.</strong>
          </div>}
          {visible && window.navigator.pdfViewerEnabled !== false && <iframe title={doc.title} src={visible.url} style={{ width:'100%', height:'72vh', minHeight:520, border:0, display:'block', background:'#f7f4ef' }}></iframe>}
        </div>}
      </div>
    </section>;
  }

  function getScreen(){ return sessionStorage.getItem('an_teacher_materiales_tab') || 'info'; }

  function install(){
    if (!window.MaterialesView || window.MaterialesView.__cs21a9) return;
    const Base = window.MaterialesView;
    const Wrapped = function MaterialesViewCS21A9(props){
      const u = session();
      if (!u || u.rol !== 'teacher') return <Base {...props}/>;
      const [screen, setScreen] = React.useState(getScreen());
      React.useEffect(()=>{
        const h = e => { if(e?.detail?.tab) setScreen(e.detail.tab); else setScreen(getScreen()); };
        window.addEventListener('an:teacher-material-tab', h);
        window.addEventListener('storage', h);
        return ()=>{ window.removeEventListener('an:teacher-material-tab', h); window.removeEventListener('storage', h); };
      }, []);
      if (screen === 'planeamiento') return <PlaneamientoGroupedView />;
      return <Base {...props}/>;
    };
    Wrapped.__cs21a9 = true;
    Wrapped.__base = Base;
    window.MaterialesView = Wrapped;
    try { MaterialesView = Wrapped; } catch(_) {}
  }

  window.PlaneamientoDocenteR54 = PlaneamientoGroupedView;
  window.addEventListener('an:lazy-module-loaded', install);
  setTimeout(install, 0);
  window.__AN_TEACHER_PLANEAMIENTO_GROUPED_VERSION__ = VERSION;
})();
