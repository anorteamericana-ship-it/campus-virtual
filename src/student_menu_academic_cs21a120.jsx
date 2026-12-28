// F98.4-Z6-CS21A148 · Mi Perfil usa router React nativo; overlays quedan para rutas académicas especiales.
/* global React, ReactDOM, Sidebar, Icon */
(function(){
  'use strict';

  const VERSION = 'F111STUDENTDEMOEN20261104';
  const F111_HIDE_UNREADY_STUDENT_MODULES = true; // Presentation-only nav; route IDs and data preserved.
  const CUSTOM_ROUTES = new Set([
    'info_programa',
    'resumen_academico',
    'syllabus_estudiante',
    'planeamiento_estudiante',
    'plan_estudio_estudiante',
    'cronograma_general_estudiante',
    'libros_audios_estudiante',
    'recursos_adicionales',
  ]);
  const studentAcademicT = label => window.AN_I18N?.t(label) || label;
  const DOCS = {
    syllabus:{
      eyebrow:'Planificación Académica',
      title:'Syllabus',
      desc:'Syllabus oficial del Programa de Inglés Conversacional.',
      id:'1E_44EdPQOEL-DQpvzr59HLs1c8o4WR5F',
    },
    cronograma_general:{
      eyebrow:'Planificación Académica',
      title:'Cronograma general',
      desc:'Cronograma general oficial del programa.',
      id:'1cIx_oJCUN1uNE1xHij3dsm_1H49nMXZ9',
    },
  };

  let overlayRoot = null;
  let overlayBaseMain = null;
  let navigationApi = { setActive:null };

  function session(){
    try {
      return (typeof window.getSesion === 'function'
        ? window.getSesion()
        : JSON.parse(sessionStorage.getItem('an_usuario') || 'null')) || {};
    } catch (_) { return {}; }
  }

  function clean(value){ return String(value == null ? '' : value).replace(/\s+/g,' ').trim(); }
  function roleOf(user){ return clean(user?.rol || user?.role).toLowerCase(); }
  function currentGroup(user){ return clean(user?.grupoActivo || user?.grupo || user?.grupos?.[0]); }
  function isFreeStudent(user){
    const tipo = clean(user?.tipoUsuario || user?.tipo_usuario || user?.origen || user?.ORIGEN || user?.etapa || user?.ETAPA).toLowerCase();
    if (/gratis|free|prospect|prematric|lead|formulario/.test(tipo)) return true;
    const code = clean(user?.codigo || user?.CODIGO);
    const group = currentGroup(user);
    const level = clean(user?.nivel_activo || user?.NIVEL_ACTIVO || user?.estatus_activo || user?.ESTATUS_ACTIVO);
    return !code && !group && !level;
  }

  function studentAcademicSafeUserError(raw, fallback, context = '') {
    const msg = String(raw?.message ?? raw ?? '').trim();
    if (!msg) return fallback;
    const technicalCode = /^[a-z0-9.-]+(?:_[a-z0-9.-]+)+$/i.test(msg);
    const technicalText = /apps?\s*script|backend|endpoint|stack|exception|trace|typeerror|referenceerror|syntaxerror|rangeerror|networkerror|failed to fetch|network request failed|<html|\bjson\b|\btoken\b|unauthorized|forbidden|internal server|http\s*\d{3}|status\s*\d{3}|respuesta inv[aá]lida|request_id|file_id|base64|sha-?256|mime|anlazycampus|mountstudentacademicsummary|getbibliotecanivelestudiante|getaudiopistaestudiante|cargador del campus|no se encontr[oó] el componente/i.test(msg);
    if (technicalCode || technicalText) {
      console.warn('[StudentAcademic] Detalle técnico oculto al estudiante.', { context, error: msg });
      return fallback;
    }
    return msg;
  }

  function ensureCss(){
    if (document.getElementById('an-student-menu-academic-cs21a120-css')) return;
    const link = document.createElement('link');
    link.id = 'an-student-menu-academic-cs21a120-css';
    link.rel = 'stylesheet';
    link.href = 'styles/student_menu_academic_cs21a120.css?v=F98.4Z6CS21A148';
    document.head.appendChild(link);
  }

  function routeFromHash(){
    const route = String(location.hash || '').replace(/^#/,'').split('/')[0];
    return CUSTOM_ROUTES.has(route) ? route : '';
  }

  function dispatchRoute(route){
    try { window.dispatchEvent(new CustomEvent('an:student-custom-route-cs21a120', { detail:{ route } })); } catch (_) {}
  }

  function baseMainCS21A147(){
    const app = document.querySelector('.app');
    if (!app) return null;
    if (overlayBaseMain && overlayBaseMain.isConnected) return overlayBaseMain;
    overlayBaseMain = app.querySelector(':scope > .main:not(.an-student-academic-host-cs21a120)');
    return overlayBaseMain;
  }

  function setBaseMainHiddenCS21A147(hidden){
    const base = baseMainCS21A147();
    if (!base) return;
    if (hidden) {
      if (!base.hasAttribute('data-an-prev-display-cs21a147')) {
        base.setAttribute('data-an-prev-display-cs21a147', base.style.display || '');
      }
      base.hidden = true;
      base.setAttribute('aria-hidden', 'true');
      try { base.inert = true; } catch (_) {}
      base.style.display = 'none';
      return;
    }
    const previous = base.getAttribute('data-an-prev-display-cs21a147');
    base.hidden = false;
    base.removeAttribute('aria-hidden');
    try { base.inert = false; } catch (_) {}
    base.style.display = previous == null ? '' : previous;
    base.removeAttribute('data-an-prev-display-cs21a147');
  }

  function overlayHost(){
    let host = document.getElementById('an-student-academic-host-cs21a120');
    if (host) return host;
    const app = document.querySelector('.app');
    if (!app) return null;
    host = document.createElement('main');
    host.id = 'an-student-academic-host-cs21a120';
    host.className = 'main an-student-academic-host-cs21a120';
    host.style.background = 'var(--bg, #F7F4EF)';
    host.style.minHeight = '100vh';
    host.style.position = 'relative';
    host.style.zIndex = '1';
    const current = baseMainCS21A147();
    if (current) current.insertAdjacentElement('afterend', host);
    else app.appendChild(host);
    return host;
  }

  function closeOverlay(keepHistory=true){
    document.body.classList.remove('an-student-academic-route-open');
    if (overlayRoot) {
      try { overlayRoot.unmount(); } catch (_) {}
      overlayRoot = null;
    }
    document.getElementById('an-student-academic-host-cs21a120')?.remove();
    setBaseMainHiddenCS21A147(false);
    dispatchRoute('');
    if (!keepHistory && routeFromHash()) {
      try { history.replaceState({},'', '#dashboard'); } catch (_) {}
    }
  }

  function resolveStandardNavigation(target, opts={}){
    closeOverlay(true);
    let route = target;
    if (target === 'evaluaciones' && opts.tab === 'resultados') route = 'notas';
    if (target === 'mi_curso' && opts.tab === 'cronograma') route = 'cronograma_grupo';
    if (typeof navigationApi.setActive === 'function') navigationApi.setActive(route);
  }

  function openOverlay(route, push=true){
    if (!CUSTOM_ROUTES.has(route)) return;
    window.StudentContentAccessCS21A125?.close?.(true);
    window.StudentTasksMenuCS21A126?.close?.(false);
    ensureCss();
    // Aislar la ruta ANTES de montar su contenido. No dependemos de que el CSS
    // externo haya terminado de cargar para ocultar la pantalla anterior.
    setBaseMainHiddenCS21A147(true);
    const host = overlayHost();
    if (!host) { setBaseMainHiddenCS21A147(false); return; }
    document.body.classList.add('an-student-academic-route-open');
    document.body.classList.remove('an-mobile-nav-open');
    if (!overlayRoot) overlayRoot = ReactDOM.createRoot(host);
    const Resguardo = typeof VistaErrorBoundary === 'function' ? VistaErrorBoundary : React.Fragment; // aviso con reintento en vez de página en blanco
    overlayRoot.render(<Resguardo key={route}><StudentCustomRouteCS21A120 route={route} onNavigate={resolveStandardNavigation}/></Resguardo>);
    if (push && routeFromHash() !== route) {
      try { history.pushState({ anStudentAcademic:true, route },'', '#'+route); } catch (_) { location.hash = route; }
    }
    dispatchRoute(route);
    window.dispatchEvent(new Event('an:student-navigation'));
    try { window.scrollTo({top:0,left:0,behavior:'auto'}); } catch (_) { window.scrollTo(0,0); }
  }

  function ScreenHeader({ eyebrow, title, desc, right }){
    return <div className="sa120-header">
      <div>
        <div className="sa120-eyebrow">{studentAcademicT(eyebrow)}</div>
        <h1>{studentAcademicT(title)}</h1>
        {desc && <p>{studentAcademicT(desc)}</p>}
      </div>
      {right || null}
    </div>;
  }

  function LoadingCard({ text='Preparando pantalla…' }){
    return <div className="sa120-state"><strong>{studentAcademicT(text)}</strong></div>;
  }
  function ErrorCard({ text, onRetry }){
    return <div className="sa120-state sa120-error"><strong>{studentAcademicT("No se pudo cargar la información")}</strong><span>{studentAcademicT(text)}</span>{onRetry&&<button className="btn btn-primary" onClick={onRetry}>{studentAcademicT("Reintentar")}</button>}</div>;
  }

  function AsyncComponentRoute({ files, component, props={} }){
    const [state,setState] = React.useState({ loading:true, error:'' });
    const load = React.useCallback(()=>{
      setState({loading:true,error:''});
      const loader = window.anLazyCampus;
      if (!loader?.loadMany) { setState({loading:false,error:'No pudimos preparar esta pantalla. Intentá de nuevo.'}); return; }
      loader.loadMany(files || []).then(()=>{
        if (typeof window[component] !== 'function') throw new Error('No se encontró el componente '+component+'.');
        setState({loading:false,error:''});
      }).catch(error=>setState({loading:false,error:studentAcademicSafeUserError(error, 'No pudimos preparar esta pantalla. Intentá de nuevo.', 'cargar_pantalla')}));
    },[component,JSON.stringify(files||[])]);
    React.useEffect(load,[load]);
    if (state.loading) return <LoadingCard/>;
    if (state.error) return <ErrorCard text={state.error} onRetry={load}/>;
    const Component = window[component];
    return <Component {...props}/>;
  }

  function StudentSummaryRouteCS21A120({ onNavigate }){
    const ref = React.useRef(null);
    const [state,setState] = React.useState({loading:true,error:''});
    const load = React.useCallback(()=>{
      setState({loading:true,error:''});
      ensureCss();
      const cssId='an-student-academic-summary-cs21a113-css';
      if(!document.getElementById(cssId)){
        const l=document.createElement('link');l.id=cssId;l.rel='stylesheet';l.href='styles/student_academic_summary_cs21a113.css?v=F98.4Z6CS21A120&fb=F111STUDENTFEEDBACK20261104A';document.head.appendChild(l);
      }
      window.anLazyCampus.loadMany([
        'src/student_portal.jsx?v=F98.4Z6CS21A120&demo=F111STUDENTDEMO20261104',
        'src/student_academic_summary_core_cs21a113.js?v=F98.4Z6CS21A120&r71=A',
        'src/student_academic_summary_dom_cs21a113.js?v=F111PC01G1EVAL20261023&academic=F111ACADCONAPE20261203&demo=F111STUDENTDEMO20261104&fb=F111STUDENTFEEDBACK20261104A&r35=A&r53=A&r71=A'
      ]).then(()=>{
        if(typeof window.mountStudentAcademicSummaryCS21A113!=='function') throw new Error('No se pudo preparar Resumen Académico.');
        setState({loading:false,error:''});
      }).catch(error=>setState({loading:false,error:studentAcademicSafeUserError(error, 'No pudimos cargar tu resumen académico. Intentá de nuevo.', 'resumen_academico')}));
    },[]);
    React.useEffect(load,[load]);
    React.useEffect(()=>{
      if(state.loading||state.error||!ref.current)return undefined;
      return window.mountStudentAcademicSummaryCS21A113(ref.current,{onNavigate});
    },[state.loading,state.error,onNavigate]);
    if(state.loading)return <LoadingCard text={studentAcademicT("Cargando Resumen Académico…")}/>;
    if(state.error)return <ErrorCard text={state.error} onRetry={load}/>;
    return <div ref={ref}/>;
  }

  function DocumentViewerRouteCS21A120({ type }){
    const meta = DOCS[type];
    const preview = `https://drive.google.com/file/d/${meta.id}/preview`;
    const download = `https://drive.google.com/uc?export=download&id=${meta.id}`;
    return <section className="sa120-page">
      <ScreenHeader eyebrow={meta.eyebrow} title={meta.title} desc={meta.desc}/>
      <div className="sa120-doc">
        <div className="sa120-doc-head"><div><strong>{studentAcademicT(meta.title)}</strong><span>{studentAcademicT('Documento institucional oficial')}</span></div><button className="btn btn-primary" onClick={()=>window.open(download,'_blank','noopener,noreferrer')} >{studentAcademicT('Descargar')}</button></div>
        <iframe title={studentAcademicT(meta.title)} src={preview} allow="autoplay"/>
      </div>
    </section>;
  }

  // Planeamiento, Plan de Estudio, Libros y Recursos los pinta student_content_access; aquí solo se espera a que cargue.
  const CONTENT_ROUTES = new Set(['planeamiento_estudiante','plan_estudio_estudiante','libros_audios_estudiante','recursos_adicionales']);
  function StudentContentRouteCS21A120({ route }){
    const [error,setError]=React.useState('');
    const [intento,setIntento]=React.useState(0);
    React.useEffect(()=>{
      let vueltas=0;
      setError('');
      if(intento)window.anCargarContenidoEstudiante?.();
      const reloj=window.setInterval(()=>{
        const vista=window.StudentContentAccessCS21A125;
        if(vista?.open){window.clearInterval(reloj);vista.open(route,false);}
        else if(++vueltas>200){window.clearInterval(reloj);setError('No pudimos preparar esta pantalla. Intentá de nuevo.');}
      },100);
      return()=>window.clearInterval(reloj);
    },[route,intento]);
    return error?<ErrorCard text={error} onRetry={()=>setIntento(n=>n+1)}/>:<LoadingCard/>;
  }

  function StudentCustomRouteCS21A120({ route, onNavigate }){
    if(route==='info_programa'){
      const Component=window.ProgramInfoSharedCS21A119;
      return typeof Component==='function'?<Component/>:<ErrorCard text="No pudimos preparar Información General del Programa. Intentá de nuevo."/>;
    }
    if(route==='resumen_academico')return <StudentSummaryRouteCS21A120 onNavigate={onNavigate}/>;
    if(route==='syllabus_estudiante')return <DocumentViewerRouteCS21A120 type="syllabus"/>;
    if(CONTENT_ROUTES.has(route))return <StudentContentRouteCS21A120 route={route}/>;
    if(route==='cronograma_general_estudiante')return <DocumentViewerRouteCS21A120 type="cronograma_general"/>;
    return <ErrorCard text="La ruta académica solicitada no existe."/>;
  }

  const PreviousSidebar = window.Sidebar || (typeof Sidebar === 'function' ? Sidebar : null);
  const sectionStyle={padding:'14px 14px 7px',color:'var(--an-navy-ink,#001E47)',fontSize:14,fontWeight:950,letterSpacing:'.04em',textTransform:'none'};
  function iconNode(name){try{return name==='english_lab'&&window.SidebarMenuIcon?<window.SidebarMenuIcon name={name} size={18}/>:typeof Icon==='function'?<Icon name={name} size={18}/>:<span/>;}catch(_){return <span/>;}}

  // TOEIC Lab: el servidor decide por el pago registrado; aquí solo se pregunta.
  window.anToeicLab=async extra=>{
    const url=window.APPS_SCRIPT_URL||'';
    const token=typeof window.getSessionToken==='function'?window.getSessionToken():'';
    if(!url||!token)return {ok:false};
    const res=await fetch(url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({...extra,fn:'getToeicLab',token})});
    return res.json();
  };

  function StudentSidebarCS21A120(props){
    const [tieneToeic,setTieneToeic]=React.useState(false);
    React.useEffect(()=>{
      let cancel=false;
      const timer=setTimeout(()=>{window.anToeicLab({solo_menu:true}).then(r=>{if(!cancel)setTieneToeic(r?.ok===true&&r.disponible===true);}).catch(()=>{});},1200);
      return()=>{cancel=true;clearTimeout(timer);};
    },[]);
    const user=props.usuario||session();
    // The URL is shared by native routes and both academic renderers.
    const readRoute=()=>{
      const raw=String(location.hash||'#dashboard').slice(1).split('/')[0];
      return ({perfil:'dashboard',perfil_estudiante:'dashboard',cronograma_grupo:'mi_curso'})[raw]||raw;
    };
    const [activeRoute,setActiveRoute]=React.useState(()=>props.active==='dashboard'?'dashboard':readRoute());
    navigationApi.setActive=props.setActive;
    React.useEffect(()=>{
      const sync=()=>setActiveRoute(readRoute());
      const afterClick=()=>queueMicrotask(sync);
      window.addEventListener('an:student-navigation',sync);
      window.addEventListener('popstate',sync);
      window.addEventListener('hashchange',sync);
      document.addEventListener('click',afterClick,true);
      sync();
      return()=>{
        window.removeEventListener('an:student-navigation',sync);
        window.removeEventListener('popstate',sync);
        window.removeEventListener('hashchange',sync);
        document.removeEventListener('click',afterClick,true);
      };
    },[]);

    const nav=[
      {section:'Principal',items:[
        {id:'dashboard',label:'Mi Perfil',icon:'profile'},
        {id:'info_programa',label:'Información General del Programa',icon:'doc',custom:true},
      ]},
      {section:'Gestión Académica',items:[
        {id:'resumen_academico',label:'Resumen Académico',icon:'chart',custom:true},
        {id:'calendario_academico',target:'cronograma_grupo',activeTarget:'mi_curso',label:'Calendario académico',icon:'calendar'},
        {id:'evaluaciones',label:'Evaluaciones',icon:'check'},
        ...(F111_HIDE_UNREADY_STUDENT_MODULES ? [] : [{id:'ican',label:'Club I CAN',icon:'ican'}]),
        {id:'academia_play',label:'English LAB',icon:'english_lab'},
        ...(tieneToeic?[{id:'toeic_lab',label:'TOEIC Lab',icon:'check'}]:[]),
      ]},
      {section:'Planificación Académica',items:[
        {id:'syllabus_estudiante',label:'Syllabus',icon:'materials',custom:true},
        {id:'planeamiento_estudiante',label:'Planeamiento por lección',icon:'materials',custom:true},
        {id:'plan_estudio_estudiante',label:'Plan de Estudio',icon:'calendar',custom:true},
        {id:'cronograma_general_estudiante',label:'Cronograma general',icon:'calendar',custom:true},
      ]},
      {section:'Recursos Didácticos',items:[
        {id:'libros_audios_estudiante',label:'Libros y Audios',icon:'materials',custom:true,mode:'books'},
        {id:'recursos_adicionales',label:'Recursos adicionales',icon:'materials',custom:true,mode:'additional',domId:'an-additional-resources-nav-cs21a68-student'},
      ]},
      {section:'Gestión',items:[
        {id:'pagos',label:'Pagos y estado de cuenta',icon:'payments'},
        {id:'certificados',label:'Certificados',icon:'certificates'},
      ]},
    ];

    const name=clean(user?.nombre)||'—';
    const initials=name.split(' ').slice(0,2).map(word=>word[0]).join('').toUpperCase()||'AN';
    const code=clean(user?.codigo||user?.CODIGO);
    const isActive=item=>(activeRoute==='english_lab_live'?'academia_play':activeRoute)===(item.activeTarget||item.id);
    const go=item=>{
      if(item.mode){try{sessionStorage.setItem('an_resources_panel_mode_cs21a68',item.mode);window.dispatchEvent(new CustomEvent('an:resources-panel-mode',{detail:{mode:item.mode}}));}catch(_){}}
      if(item.custom){openOverlay(item.id,true);return;}
      closeOverlay(true);
      if(typeof props.setActive==='function')props.setActive(item.target||item.id);
    };

    const tr = label => window.AN_I18N?.t(label) || label;
    return <aside className="sb student-sb teacher-menu-layout" data-role="student" data-version={VERSION}>
      <div className="sb-brand"><div className="sb-logo"/><div className="sb-brand-text"><div className="sb-brand-t1">Norteamericana</div><div className="sb-brand-t2">Campus Virtual</div></div></div>
      {window.AN_I18N?.available && (
        <div role="group" aria-label="Language / Idioma" data-no-translate="true"
          style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8,padding:'9px 14px',borderBottom:'1px solid var(--line)'}}>
          <span style={{fontSize:12,fontWeight:800,color:'var(--ink-3)'}}>Idioma / Language</span>
          <div style={{display:'flex',gap:4}}>
            {['es','en'].map(lang => (
              <button key={lang} type="button" aria-label={lang==='es'?'Español':'English'}
                aria-pressed={window.AN_I18N.getLang()===lang}
                onClick={()=>window.AN_I18N.setLang(lang)}
                style={{padding:'5px 9px',minWidth:38,borderRadius:7,border:'1px solid var(--line)',
                  fontWeight:800,background:window.AN_I18N.getLang()===lang?'var(--an-navy,#002F6C)':'white',
                  color:window.AN_I18N.getLang()===lang?'#fff':'var(--an-navy-ink,#001E47)',cursor:'pointer'}}>
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}

      {nav.map(group=><React.Fragment key={group.section}>{<div className="sb-section teacher-sb-section student-sb-section" style={sectionStyle}>{tr(group.section)}</div>}{group.items.map(item=><button id={item.domId||undefined} key={item.id} type="button" data-nav-id={item.id} data-an-nav-label={item.label} className={'sb-item teacher-sb-item student-sb-item '+(isActive(item)?'active':'')} onClick={()=>go(item)}>{iconNode(item.icon)}<span className="sb-label" style={{fontSize:13,fontWeight:850}}>{tr(item.label)}</span></button>)}</React.Fragment>)}
      <div className="sb-user"><div className="sb-avatar">{initials}</div><div style={{flex:1,minWidth:0}}><div className="sb-user-t1">{name}</div><div className="sb-user-t2">{tr("Estudiante")}{code?' · '+code:''}</div></div><button title={tr("Cerrar sesión")} onClick={async()=>{try{if(typeof window.cerrarSesionServidor==='function')await window.cerrarSesionServidor();else sessionStorage.removeItem('an_usuario');}catch(_){}window.location.href='login.html';}} style={{background:'none',border:'none',cursor:'pointer',color:'var(--ink-3)',padding:4}}>⎋</button></div>
    </aside>;
  }

  function SidebarCS21A120(props){
    const user=props?.usuario||session();
    const role=clean(user?.rol||props?.rolReal||props?.role).toLowerCase();
    if(role==='student'&&!isFreeStudent(user))return <StudentSidebarCS21A120 {...props}/>;
    return PreviousSidebar?<PreviousSidebar {...props}/>:null;
  }

  function install(){
    ensureCss();
    window.Sidebar=SidebarCS21A120;
    try{Sidebar=SidebarCS21A120;}catch(_){}
    window.CS21A120_STUDENT_MENU={version:VERSION,open:openOverlay,close:closeOverlay,isCustomRoute:route=>CUSTOM_ROUTES.has(route)};
  }

  const restoreRoute=()=>{
    const route=routeFromHash();
    if(route&&!CONTENT_ROUTES.has(route))openOverlay(route,false);
    else if(document.body.classList.contains('an-student-academic-route-open'))closeOverlay(true);
  };
  window.addEventListener('popstate',restoreRoute);
  window.addEventListener('hashchange',restoreRoute);
  window.addEventListener('an:session-changed',()=>closeOverlay(true));
  install();
})();
