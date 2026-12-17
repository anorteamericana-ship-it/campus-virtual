// Exam Prep Lab (preparación TOEIC® L&R) · vista del Campus · PREPARADA, NO PUBLICADA.
// Este archivo todavía no está en F96_LAZY ni en ningún menú de main: se conecta en una liberación autorizada
// (ver 00_DOCUMENTACION/EXAM_PREP_LAB_ESTADO.md, sección de integración).
// - Usa la sesión vigente del Campus (window.getSessionToken). No envía código, cédula ni grupo: el servidor
//   resuelve la identidad y decide si la persona tiene acceso (CERT_PREP_ACCESS), qué ve y qué puede hacer.
// - No carga el banco de preguntas en el navegador: las claves y explicaciones llegan solo cuando el servidor lo permite.
// - No escribe en notas, asistencias, ESTATUS, pagos, CONAPE ni certificados.
(function () {
  const EPL_BASE = 'prototipos/exam_prep_lab/';
  const EPL_VER = 'PM2027R77B';
  function loadScript(file) {
    return new Promise((resolve, reject) => {
      if (document.querySelector('script[data-epl="' + file + '"]')) return resolve();
      const s = document.createElement('script');
      s.src = EPL_BASE + file + '?v=' + EPL_VER; s.dataset.epl = file;
      s.onload = () => resolve(); s.onerror = () => reject(new Error('No se pudo cargar ' + file));
      document.head.appendChild(s);
    });
  }
  function loadCss() {
    if (document.querySelector('link[data-epl]')) return;
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = EPL_BASE + 'epl.css?v=' + EPL_VER; l.dataset.epl = 'css';
    document.head.appendChild(l);
  }

  function ExamPrepLabBackendView(props) {
    const ref = React.useRef(null);
    const [error, setError] = React.useState('');
    const [source,setSource]=React.useState('azure');
    React.useEffect(() => {
      let alive = true, mounted=null;
      loadCss();
      (async () => {
        try {
          for (const f of ['epl_engine.js', 'audio_manifest.js', 'epl_apps_script_adapter.js', 'epl_app.js']) await loadScript(f);
          if (!alive || !ref.current) return;
          const token = () => (typeof window.getSessionToken === 'function' ? window.getSessionToken() : '');
          const u = props.usuario || {};
          const api=window.EPLAppsScript.api(token);
          // Solo para mostrar el nombre; los permisos los decide certPrepApi en el servidor.
          const user = { usuario: String(u.usuario || ''), nombre: String(u.nombre || ''), rol: String(u.rol || '').toLowerCase() };
          mounted=window.EPLApp.mount(ref.current, {
            api, user, embedded: true, assetBase: EPL_BASE, privatePilot:true, audioSource:source, privateAudio:id=>window.EPLAppsScript.privateClip(api,id),
            activationBase: location.origin + location.pathname.replace(/[^/]*$/, '') + EPL_BASE + 'index.html?backend=apps-script'
          });mounted.route();
        } catch (e) { if (alive) setError(String((e && e.message) || e)); }
      })();
      return () => { alive = false; mounted?.destroy?.(); };
    }, [source]);
    return (
      <div className="epl-embedded">
        <header className="top"><div className="top-in">
          <div className="brand"><b>EXAM PREP LAB</b><small>Preparación para el test TOEIC® Listening and Reading</small></div>
          <nav className="tabs" id="epl-tabs" aria-label="Secciones de Exam Prep Lab"></nav>
          <div className="who" id="epl-who"></div>
        </div></header>
        <label>Audio de revisión <select value={source} onChange={e=>setSource(e.target.value)}><option value="azure">Azure</option><option value="kokoro">Kokoro (respaldo)</option></select></label>
        <div id="epl-offline" className="offline" role="status" hidden></div>
        {error ? <div className="note bad">No se pudo abrir Exam Prep Lab: {error}</div> : null}
        <main ref={ref} tabIndex="-1"></main>
        <div id="epl-live" className="sr" aria-live="polite"></div>
        <p className="small mute" style={{ marginTop: 16 }}>
          TOEIC® es una marca registrada de ETS. Este producto no está respaldado ni aprobado por ETS. Los resultados de práctica no son puntajes oficiales y no afectan notas, asistencia ni expedientes.
        </p>
      </div>
    );
  }
  // Azure F0: local-only internal review. No uploads, persistent storage or public audio URLs.
  function AzureMediaReview({onAudioChange}) {
    const [clips,setClips]=React.useState([]),[selected,setSelected]=React.useState(''),[url,setUrl]=React.useState(''),[status,setStatus]=React.useState('');
    const generation=React.useRef(0),playGeneration=React.useRef(0),activeUrls=React.useRef([]);
    const [active,setActive]=React.useState(false),[activating,setActivating]=React.useState(false);
    const clearActive=()=>{activeUrls.current.forEach(u=>URL.revokeObjectURL(u));activeUrls.current=[];delete window.EPL_AZURE_LOCAL_REVIEW;};
    React.useEffect(()=>()=>{generation.current++;playGeneration.current++;clearActive();},[]);
    React.useEffect(()=>()=>{if(url)URL.revokeObjectURL(url);},[url]);
    const importFolder=async event=>{
      const files=Array.from(event.target.files||[]),id=++generation.current;
      playGeneration.current++;clearActive();setActive(false);setActivating(false);onAudioChange();setClips([]);setSelected('');setUrl('');setStatus('Verificando catálogo local…');
      try{
        const qa41=files.filter(f=>f.name==='audio_manifest_azure_qa41.json');
        const manifests=qa41.length?qa41:files.filter(f=>f.name==='audio_manifest_azure_draft.json');
        if(manifests.length!==1)throw Error('Seleccioná la carpeta AZURE_TOEIC_BANCO_DRAFT completa.');
        const manifest=JSON.parse(await manifests[0].text());
        const entries=Object.entries(manifest.clips||{});
        if(!['azure-draft-v1','azure-qa41-review-v1'].includes(manifest.schema)||manifest.complete!==true||entries.length!==112)throw Error('Catálogo Azure incompleto o no reconocido.');
        const paths=new Map(files.map(f=>[String(f.webkitRelativePath).split('/').slice(1).join('/'),f]));
        const rows=entries.map(([key,c])=>{
          if(!/^(DIR-P[1-4]|[AB]-(P[12]|G[34])-\d{2})$/.test(key)||![key+'/'+key+'.mp3','QA41/'+key+'/'+key+'.mp3'].includes(c.audio_asset)||!['PASS','FAIL','OBSERVATION'].includes(c.status)||!/^[0-9a-f]{64}$/i.test(c.sha256)||c.draft!==true)throw Error('Entrada de catálogo inválida: '+key);
          const file=paths.get(c.audio_asset);if(!file)throw Error('Falta el archivo '+key);
          return {key,file,status:c.status,sha:c.sha256,duration:Number(c.duration),questions_at:c.questions_at,source_text_sha:c.source_text_sha,qa:c.qa41_status||c.status};
        });
        if(id!==generation.current)return;
        setClips(rows);setSelected(rows[0].key);setStatus(rows.length+' pistas localizadas · '+rows.filter(x=>x.status==='PASS').length+' PASS · '+rows.filter(x=>x.status==='FAIL').length+' FAIL'+(qa41.length?' · QA4.1 conciliado':'')+'. La huella de cada pista se verifica al reproducir.');
      }catch(e){if(id===generation.current)setStatus(String(e.message||e));}
    };
    const play=async()=>{
      const item=clips.find(x=>x.key===selected);if(!item)return;
      const id=++playGeneration.current;setUrl('');
      try{
        const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await item.file.arrayBuffer())),x=>x.toString(16).padStart(2,'0')).join('');
        if(id!==playGeneration.current)return;
        if(digest!==item.sha.toLowerCase())throw Error('El archivo no coincide con la huella del catálogo.');
        setUrl(URL.createObjectURL(item.file));setStatus(item.key+' · '+item.status+' · SHA-256 coincide. Revisión interna, no publicación.');
      }catch(e){if(id===playGeneration.current)setStatus(String(e.message||e));}
    };
    const toggle=async()=>{
      if(active){clearActive();setActive(false);onAudioChange();setStatus('Kokoro restaurado en la revisión.');return;}
      if(activating||clips.length!==112)return;
      const id=++generation.current,created=[];setActivating(true);
      try{
        const pack={};
        for(const item of clips){
          const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await item.file.arrayBuffer())),x=>x.toString(16).padStart(2,'0')).join('');
          if(id!==generation.current)throw Error('Importación reemplazada.');
          if(digest!==item.sha.toLowerCase()||!Number.isFinite(item.duration)||item.duration<=0||!/^[0-9a-f]{64}$/i.test(item.source_text_sha)||item.questions_at!=null&&(!Number.isFinite(item.questions_at)||item.questions_at<0||item.questions_at>=item.duration))throw Error('Catálogo o huella inválida: '+item.key);
          const blob=URL.createObjectURL(item.file);created.push(blob);pack[item.key]={url:blob,seconds:item.duration,questions_at:item.questions_at,source_text_sha:item.source_text_sha,qa:item.qa};
        }
        clearActive();activeUrls.current=created;window.EPL_AZURE_LOCAL_REVIEW=pack;
        setActive(true);setStatus('Audio Azure DRAFT activo en revisión local: 112/112 huellas verificadas.');onAudioChange();
      }catch(e){created.forEach(u=>URL.revokeObjectURL(u));if(id===generation.current)setStatus(String(e.message||e));}
      finally{if(id===generation.current)setActivating(false);}
    };
    return <section style={{padding:16,marginBottom:12,border:'1px solid #DCE4F0',borderRadius:12,background:'#fff'}} aria-label="Revisión interna de audio Azure">
      <h3 style={{margin:'0 0 8px',fontSize:16,color:'#001E47'}}>Listening · audios Azure</h3>
      <p style={{fontSize:13,margin:'0 0 12px'}}>Importá la carpeta local de evaluación Azure para escuchar las pistas nuevas sin subirlas a internet. Los audios no se publican ni se habilitan para estudiantes. Elegí el audio antes de iniciar el simulacro: cambiarlo reinicia la vista de revisión.</p>
      <label style={{display:'block',fontSize:13,fontWeight:700}}>Seleccionar carpeta AZURE_TOEIC_BANCO_DRAFT <input type="file" webkitdirectory="" directory="" multiple onChange={importFolder} style={{display:'block',marginTop:6}}/></label>
      {clips.length>0&&<div style={{display:'flex',alignItems:'center',flexWrap:'wrap',gap:8,marginTop:12}}><label>Pista <select value={selected} onChange={e=>{playGeneration.current++;setSelected(e.target.value);setUrl('');}}>{clips.map(c=><option key={c.key} value={c.key}>{c.key} · {c.status} · {c.duration}s</option>)}</select></label><button type="button" className="btn btn-primary" onClick={play}>Verificar y escuchar</button></div>}
      {status&&<p role="status" style={{fontSize:12,margin:'10px 0 0'}}>{status}</p>}
      {clips.length===112&&<button type="button" className="btn btn-primary" disabled={activating} onClick={toggle} style={{marginTop:10}}>{activating?'Verificando 112 audios…':active?'Volver a Kokoro':'Usar Azure DRAFT en simulacro local'}</button>}
      {url&&<audio key={url} controls autoPlay src={url} style={{width:'100%',marginTop:10}}/>}
    </section>;
  }
  // Revisión E1 dentro del menú Superadmin, reutilizando el prototipo sin copiar contenido.
  function ExamPrepLabReviewView({ usuario, rolReal }) {
    const [audioRevision,setAudioRevision]=React.useState(0);
    const current = (typeof window.getSesion === 'function' && window.getSesion()) || {};
    const effective = String(rolReal || usuario?.rol || '').trim().toLowerCase();
    const actual = String(current.rol || '').trim().toLowerCase();
    if (effective !== 'superadmin' || actual !== 'superadmin') {
      return <section role="alert" style={{padding:24}}><h2>Acceso restringido</h2><p>Esta revisión es exclusiva de Superadmin.</p></section>;
    }
    return <section className="epl-superadmin-review" data-epl-superadmin="true">
      <div style={{padding:'14px 18px',marginBottom:12,border:'1px solid #d7c8a4',borderRadius:12,background:'#fffaf0',color:'#654915'}}>
        <div style={{fontWeight:800,fontSize:16}}>Exam Prep Lab · TOEIC — revisión desde Superadmin</div>
        <p style={{margin:'5px 0 0',fontSize:13,lineHeight:1.5}}>
          Vista como estudiante ficticia <strong>Ana Demo</strong>. Banco: <strong>400 preguntas DRAFT</strong> y 112 audios
          sintéticos. No se registran notas, pagos ni estudiantes reales.
        </p>
      </div>
      <AzureMediaReview onAudioChange={()=>setAudioRevision(n=>n+1)} />
      <iframe
        key={audioRevision}
        title="Exam Prep Lab · revisión como estudiante ficticia"
        data-epl-preview-frame="true"
        src="prototipos/exam_prep_lab/index.html?review=superadmin&v=PM2027R76"
        loading="eager"
        sandbox="allow-scripts allow-same-origin"
        referrerPolicy="no-referrer"
        style={{width:'100%',minHeight:'min(1000px,85vh)',height:'calc(100vh - 210px)',border:'1px solid #e5e7eb',borderRadius:12,background:'#fff'}}
      />
      <p style={{fontSize:12,color:'#6b7280',marginTop:8}}>
        Modo E1 ficticio. Menú limitado a Superadmin; las preguntas estáticas no están protegidas por autorización backend.
        No habilitar candidatos reales antes de completar la liberación protegida.
      </p>
    </section>;
  }
  function ExamPrepLabView(props) {
    return <ExamPrepLabBackendView {...props} />;
  }
  window.ExamPrepLabView = ExamPrepLabView;
})();
