// F98.4-Z6-CS21A124 · Cargador diferido con versión canónica del importador BCR.
// Base preservada: F98.4-Z6-CS21A122.
(function(){
  const loaded = new Set();
  const loading = new Map();
  const VERSION = 'F98.4-Z6-CS21A124';
  const normalize = (src) => {
    const value = String(src || '').trim();
    if (/^src\/importador_banco\.jsx(?:\?.*)?$/i.test(value)) {
      return 'src/importador_banco.jsx?v=F98.4Z6CS21A124';
    }
    return value;
  };

  function loadOne(src){
    src = normalize(src);
    if(!src) return Promise.resolve();
    if(loaded.has(src)) return Promise.resolve();
    if(loading.has(src)) return loading.get(src);
    // R33: se carga el archivo ya compilado (dist/); el celular no compila nada.
    const file = String(src).split('?')[0];
    const compiled = (window.AN_DIST || {})[file] || (/\.js$/i.test(file) ? src : '');
    const p = new Promise((resolve, reject) => {
      if (!compiled) { reject(new Error('Sin compilar: ' + src)); return; }
      const s = document.createElement('script');
      s.src = compiled;
      s.async = false; // se descargan a la vez y se ejecutan en orden
      s.onload = () => {
        loaded.add(src);
        loading.delete(src);
        try { window.dispatchEvent(new CustomEvent('an:lazy-module-loaded', { detail:{ src, version:VERSION } })); } catch(_){ }
        resolve();
      };
      s.onerror = () => { loading.delete(src); s.remove(); reject(new Error('No se pudo cargar ' + src)); };
      document.head.appendChild(s);
    });
    loading.set(src, p);
    return p;
  }

  async function loadMany(files){
    await Promise.all((files || []).map(loadOne));
  }

  function waitUntil(test, timeoutMs, label){
    const started = Date.now();
    return new Promise((resolve, reject) => {
      const tick = () => {
        let ready = false;
        try { ready = !!test(); } catch(_){ ready = false; }
        if (ready) { resolve(true); return; }
        if (Date.now() - started >= timeoutMs) {
          reject(new Error('No se pudo preparar ' + (label || 'la pantalla') + '.'));
          return;
        }
        setTimeout(tick, 20);
      };
      tick();
    });
  }

  function needsUnifiedMaterials(component){
    return component === 'MaterialesView' || component === 'StudentCourseView';
  }

  function needsClubICANEnhancer(component){
    return component === 'ICANViewNew' || component === 'ClubICANDocenteView';
  }

  // R56: «Libros y Audios» de administración se dibuja sobre la ruta del Panel Maestro. La capa que
  // cambia uno por otro (admin_resources_direct_cs21a74.js) se instala un instante después de cargarlo.
  function needsAdminResources(component){
    return component === 'AdminMasterDashboard';
  }

  function routeEnhancerReady(component){
    if (needsAdminResources(component)) {
      return typeof window.AdminMasterDashboard === 'function' && window.AdminMasterDashboard.__cs21a75DirectResources === true;
    }
    if (needsUnifiedMaterials(component)) {
      return typeof window.MaterialesView === 'function' && window.MaterialesView.__cs21a60UnitStarts === true;
    }
    if (component === 'ICANViewNew') {
      return typeof window.ICANViewNew === 'function' && window.ICANViewNew.__cs21a122 === true;
    }
    if (component === 'ClubICANDocenteView') {
      return typeof window.ClubICANDocenteView === 'function' && window.ClubICANDocenteView.__cs21a122 === true;
    }
    return true;
  }

  function waitForRouteEnhancers(component){
    // Con tope y sin error: si la capa no llega, el Panel Maestro se muestra igual.
    if (needsAdminResources(component)) {
      return waitUntil(() => routeEnhancerReady(component), 2000, 'Libros y Audios').catch(() => true);
    }
    if (!needsUnifiedMaterials(component) && !needsClubICANEnhancer(component)) return Promise.resolve(true);
    return waitUntil(() => routeEnhancerReady(component), 5000,
      needsClubICANEnhancer(component) ? 'Club I CAN' : 'Libros y Audios');
  }

  async function validateMap(map){
    const startedAt = Date.now();
    const groups = map || window.F96_LAZY_MAP || {};
    const files = [];
    Object.keys(groups).forEach(k => (groups[k] || []).forEach(f => { const normalized = normalize(f); if(files.indexOf(normalized) < 0) files.push(normalized); }));
    const ok = [];
    const errors = [];
    for (const f of files) {
      try { await loadOne(f); ok.push(f); }
      catch(e){ errors.push({ file:f, error:e && e.message ? e.message : String(e) }); }
    }
    return { version: VERSION, total: files.length, ok: ok.length, errors, ms: Date.now() - startedAt };
  }

  function getStatus(){
    return { version: VERSION, loaded: Array.from(loaded), loading: Array.from(loading.keys()) };
  }

  function LazyModuleView({ files, component, props, title }){
    const React = window.React;
    const list = (files || []).map(normalize);
    const safeError = 'No pudimos preparar esta pantalla. Recargá e intentá nuevamente.';
    const depsReady = () => list.every(f => loaded.has(f));
    const routeReady = () => routeEnhancerReady(component);
    const [state, setState] = React.useState(() => ({
      ready: typeof window[component] === 'function' && depsReady() && routeReady(),
      error:''
    }));
    React.useEffect(() => {
      let live = true;
      if (!depsReady() || !routeReady()) setState({ ready:false, error:'' });
      loadMany(list)
        .then(() => waitForRouteEnhancers(component))
        .then(() => {
          if(!live) return;
          if (typeof window[component] === 'function') setState({ ready:true, error:'' });
          else { console.warn('[LazyLoader] Componente no publicado.', { component, files:list }); setState({ ready:false, error:safeError }); }
        })
        .catch(e => { if(!live) return; console.warn('[LazyLoader] Error técnico preparando pantalla.', { component, files:list, error:e?.message || String(e) }); setState({ ready:false, error:safeError }); });
      return () => { live = false; };
    }, [component, JSON.stringify(list)]);
    // R54: el menú del docente cambia de material sin cambiar de ruta. Sin esto la pantalla
    // quedaba en Libros aunque se tocara Planeamiento, Syllabus o Audios.
    const [material, setMaterial] = React.useState('');
    React.useEffect(() => {
      if (component !== 'MaterialesView') return undefined;
      const cambiar = event => setMaterial(String(event?.detail?.tab || ''));
      window.addEventListener('an:teacher-material-tab', cambiar);
      return () => window.removeEventListener('an:teacher-material-tab', cambiar);
    }, [component]);
    if (!state.ready) {
      return React.createElement('div', { style:{ maxWidth:680, margin:'56px auto', padding:'26px 28px', border:'1px solid var(--line)', borderRadius:18, background:'var(--surface)', boxShadow:'var(--sh-1)', fontFamily:'var(--f-sans)', textAlign:'center' } },
        React.createElement('div', { style:{ fontSize:11, fontWeight:900, letterSpacing:'.14em', color:'var(--an-granate)', textTransform:'uppercase' } }, 'Cargando módulo'),
        React.createElement('div', { style:{ marginTop:8, fontFamily:'var(--f-serif)', fontSize:26, color:'var(--an-navy-ink)' } }, title || 'Campus Virtual'),
        state.error ? React.createElement('div', { style:{ marginTop:10, color:'#C0392B', fontSize:13, lineHeight:1.5 } }, state.error) : React.createElement('div', { style:{ marginTop:10, color:'var(--ink-3)', fontSize:13 } }, 'Preparando pantalla…'),
        state.error ? React.createElement('button', { type:'button', className:'btn btn-primary', style:{ marginTop:16 }, onClick:() => window.location.reload() }, 'Recargar') : null
      );
    }
    const C = window[component];
    return React.createElement(C, { ...(props || {}), key: component + material });
  }

  window.anLazyCampus = { loadOne, loadMany, validateMap, loaded, VERSION, getStatus };
  window.LazyModuleView = LazyModuleView;
})();
