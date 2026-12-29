/* global React, window */
// CALGRUPO_F59_20260618_SUPERADMIN_EDITOR_INSCRIPCION_TIPO_PAGINA_EDITABLE
// CALGRUPO_F55_20260618_SUPERADMIN_EDITOR_INSCRIPCION_PUBLICA_UI
// R75: quedan solo las partes con efecto. Los textos, imágenes y precios de equipo que se editaban acá
// no los lee la inscripción pública; lo guardado en el servidor no se toca.
const { useEffect: useEffectInsAdmin, useState: useStateInsAdmin } = React;

function _insAdminToken() {
  try { return window.getSessionToken ? window.getSessionToken() : ''; } catch (_) { return ''; }
}
async function postInsAdmin(fn, payload = {}) {
  const res = await fetch(`${window.APPS_SCRIPT_URL}?fn=${encodeURIComponent(fn)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ fn, token: _insAdminToken(), ...payload }),
  });
  const txt = await res.text();
  try { return JSON.parse(txt); } catch (_) { return { ok:false, error:'respuesta_no_json', raw:txt }; }
}
function insAdminSafeUserError(raw,fallback,context=''){
  try{console.error('[Inscripción pública admin]',context||'operacion',raw);}catch(_){}
  return String(fallback||'No se pudo completar la operación.').trim();
}
function moneyInsAdmin(n) {
  const v = Number(n) || 0;
  return `₡${v.toLocaleString('es-CR')}`;
}
function setDeepInsAdmin(obj, path, value) {
  const parts = path.split('.');
  const next = JSON.parse(JSON.stringify(obj || {}));
  let cur = next;
  for (let i = 0; i < parts.length - 1; i++) {
    cur[parts[i]] = cur[parts[i]] || {};
    cur = cur[parts[i]];
  }
  cur[parts[parts.length - 1]] = value;
  return next;
}
function getDeepInsAdmin(obj, path, fallback = '') {
  return path.split('.').reduce((acc, k) => (acc && acc[k] != null ? acc[k] : undefined), obj) ?? fallback;
}
function InscripcionAdminView({ toast }) {
  const [loading, setLoading] = useStateInsAdmin(true);
  const [saving, setSaving] = useStateInsAdmin(false);
  const [savingGrupo, setSavingGrupo] = useStateInsAdmin('');
  const [errorGrupo, setErrorGrupo] = useStateInsAdmin({});
  const [cfg, setCfg] = useStateInsAdmin(null);
  const [grupos, setGrupos] = useStateInsAdmin([]);
  const [filter, setFilter] = useStateInsAdmin('');
  const [error, setError] = useStateInsAdmin('');
  const [activeSection, setActiveSection] = useStateInsAdmin(() => { const s = window.__insSeccion; window.__insSeccion = ''; return s || 'grupos'; });

  const load = async () => {
    setLoading(true); setError('');
    try {
      const d = await postInsAdmin('getInscripcionAdminConfig');
      if (!d || d.ok === false) throw new Error(d?.mensaje || d?.error || 'No se pudo cargar la configuración');
      setCfg(d.config || {});
      setGrupos(Array.isArray(d.grupos) ? d.grupos : []);
    } catch (err) {
      setError(insAdminSafeUserError(err,'No se pudo cargar la configuración de inscripción.','cargar'));
    } finally { setLoading(false); }
  };
  useEffectInsAdmin(() => { load(); }, []);

  const setPath = (path, val) => setCfg(prev => setDeepInsAdmin(prev || {}, path, val));

  const saveConfig = async () => {
    setSaving(true); setError('');
    try {
      const d = await postInsAdmin('saveInscripcionAdminConfig', { config: cfg });
      if (!d || d.ok === false) throw new Error(d?.mensaje || d?.error || 'No se pudo guardar');
      setCfg(d.config || cfg);
      toast && toast('Configuración de inscripción guardada.');
    } catch (err) { setError(insAdminSafeUserError(err,'No se pudo guardar la configuración de inscripción.','guardar')); }
    finally { setSaving(false); }
  };

  const saveGrupoToeic = async (g) => {
    setError(''); setErrorGrupo({});
    const monto = Number(g.toeic_monto) || 0;
    if (g.toeic && monto <= 0) { setErrorGrupo({ codigo: g.codigo, texto: 'Si el grupo ofrece TOEIC, escribí un monto mayor a cero.' }); return; }
    const setErrorEnGrupo = texto => setErrorGrupo({ codigo: g.codigo, texto });
    setSavingGrupo(g.codigo);
    try {
      const d = await postInsAdmin('saveInscripcionGroupToeic', {
        codigo: g.codigo,
        toeic: !!g.toeic,
        toeic_monto: monto,
      });
      if (!d || d.ok === false) {
        setErrorEnGrupo(insAdminSafeUserError(d,'No se pudo guardar la configuración TOEIC del grupo.','toeic:respuesta'));
        return;
      }
      // Solo cambia el grupo guardado: lo que se esté escribiendo en los demás no se pierde.
      const guardado = (Array.isArray(d.grupos) ? d.grupos : []).find(x => x.codigo === g.codigo) || { toeic: !!g.toeic, toeic_monto: g.toeic ? monto : 0 };
      updateGrupoLocal(g.codigo, guardado);
      toast && toast(`TOEIC actualizado para ${g.codigo}.`);
    } catch (err) {
      setErrorEnGrupo(insAdminSafeUserError(err,'No se pudo guardar la configuración TOEIC del grupo.','toeic:conexion'));
    } finally { setSavingGrupo(''); }
  };

  const updateGrupoLocal = (codigo, patch) => {
    setGrupos(prev => prev.map(g => g.codigo === codigo ? { ...g, ...patch } : g));
  };

  const sections = [
    { id:'grupos', icon:'📝', title:'Prueba TOEIC', hint:'Precio por defecto y por grupo.' },
    { id:'padron', icon:'📇', title:'Padrón del TSE', hint:'De qué fecha es y cómo ponerlo al día.' },
    { id:'documentos_viejos', icon:'🔒', title:'Documentos viejos', hint:'Cerrar cédulas y papeles que quedaron con enlace abierto.' },
  ];

  const filtered = grupos.filter(g => {
    const q = filter.trim().toLowerCase();
    if (!q) return true;
    return [g.codigo, g.programa, g.modalidad, g.dias, g.nivel].join(' ').toLowerCase().includes(q);
  });

  if (loading) return <div className="admin-page"><div className="card"><b>Cargando configuración de inscripción…</b></div></div>;

  const toeicDefault = getDeepInsAdmin(cfg, 'precios.toeic_default', 0);
  const renderSection = () => {
    if (activeSection === 'padron') return <window.PadronAdminPanel />;
    if (activeSection === 'documentos_viejos') return <window.DocumentosViejosPanel />;
    return (
      <div className="insedit-section-body">
        <div className="insedit-section-title"><h2>Prueba TOEIC</h2><p>El monto que ve la persona es el de su grupo. El precio por defecto solo se usa si el grupo ofrece TOEIC y no tiene monto. Si TOEIC está apagado, no se ofrece.</p></div>
        <div className="insedit-default">
          <label className="insedit-money"><span>Precio por defecto</span><input type="number" min="0" value={toeicDefault || ''} onChange={e => setPath('precios.toeic_default', Number(e.target.value) || 0)} /><em>{moneyInsAdmin(toeicDefault)}</em></label>
          <button className="btn btn-primary" onClick={saveConfig} disabled={saving || !cfg}>{saving ? 'Guardando…' : 'Guardar precio por defecto'}</button>
        </div>
        <input className="insedit-search" aria-label="Buscar grupo" value={filter} onChange={e => setFilter(e.target.value)} placeholder="Buscar grupo, modalidad, programa…" />
        <div className="insedit-group-list">
          {filtered.map(g => (
            <div className="insedit-group-card" key={g.codigo}>
              <div>
                <b>{g.codigo}</b>
                <span>{g.nivel} · {g.programa} · {g.modalidad}</span>
                <small>{g.dias} · {g.hora_inicio}–{g.hora_fin}</small>
              </div>
              <label className="insedit-switch"><input type="checkbox" checked={!!g.toeic} onChange={e => updateGrupoLocal(g.codigo, { toeic: e.target.checked })} /> Ofrece TOEIC</label>
              <label className="insedit-money"><span>Monto</span><input type="number" min="0" value={Number(g.toeic_monto) || ''} onChange={e => updateGrupoLocal(g.codigo, { toeic_monto: Number(e.target.value)||0 })} /><em>{moneyInsAdmin(g.toeic_monto)}</em></label>
              <button className="btn btn-secondary" disabled={!!savingGrupo} onClick={() => saveGrupoToeic(g)}>{savingGrupo === g.codigo ? 'Guardando…' : 'Guardar grupo'}</button>
              {errorGrupo.codigo === g.codigo && <p className="insedit-group-error" role="alert">{errorGrupo.texto}</p>}
            </div>
          ))}
          {!filtered.length && <div className="empty">No hay grupos que coincidan con la búsqueda.</div>}
        </div>
      </div>
    );
  };

  return (
    <div className="admin-page insedit-page">
      <div className="insedit-head">
        <div>
          <div className="eyebrow">Superadmin</div>
          <h1>Inscripción pública</h1>
          <p>Prueba TOEIC, padrón del TSE y documentos viejos.</p>
        </div>
        <div className="insedit-actions">
          <button className="btn btn-secondary" onClick={load}>Recargar</button>
        </div>
      </div>

      {error && <div className="inline-alert warn" role="alert"><span>{error}</span></div>}

      <div className="insedit-shell">
        <aside className="insedit-nav">
          {sections.map(s => (
            <button key={s.id} className={activeSection === s.id ? 'active' : ''} onClick={() => setActiveSection(s.id)}>
              <span>{s.icon}</span>
              <b>{s.title}</b>
              <small>{s.hint}</small>
            </button>
          ))}
        </aside>
        <main className="insedit-main">
          {renderSection()}
        </main>
      </div>

      <style>{`
        .insedit-page{display:flex;flex-direction:column;gap:18px}.insedit-head{display:flex;justify-content:space-between;gap:16px;align-items:flex-start}.insedit-head h1{margin:4px 0 6px;font-size:30px}.insedit-head p{margin:0;color:var(--ink-3);font-size:13px}.insedit-actions{display:flex;gap:8px;flex-wrap:wrap}.insedit-shell{display:grid;grid-template-columns:310px minmax(0,1fr);gap:18px;align-items:start}.insedit-nav{position:sticky;top:16px;display:flex;flex-direction:column;gap:10px}.insedit-nav button{border:1px solid var(--line);background:#fff;border-radius:18px;padding:14px;text-align:left;display:grid;grid-template-columns:34px 1fr;gap:2px 10px;cursor:pointer;box-shadow:0 10px 24px rgba(15,35,70,.04)}.insedit-nav button span{grid-row:1/3;width:34px;height:34px;border-radius:12px;background:#eff6ff;display:flex;align-items:center;justify-content:center}.insedit-nav button b{font-size:13px;color:var(--ink)}.insedit-nav button small{font-size:11px;line-height:1.35;color:var(--ink-3)}.insedit-nav button.active{border-color:#2B7FC1;box-shadow:0 0 0 3px rgba(43,127,193,.12);background:#f8fbff}.insedit-main{background:#fff;border:1px solid var(--line);border-radius:22px;padding:22px;box-shadow:0 18px 45px rgba(15,35,70,.06)}.insedit-section-body{display:flex;flex-direction:column;gap:16px}.insedit-section-title h2{margin:0 0 5px;font-size:22px}.insedit-section-title p{margin:0;color:var(--ink-3);font-size:13px}.insedit-search,.insedit-money input{width:100%;border:1px solid var(--line);border-radius:14px;padding:12px 14px;font-family:inherit;font-size:14px;background:#fbfdff;outline:none}.insedit-search:focus,.insedit-money input:focus{border-color:#2B7FC1;box-shadow:0 0 0 3px rgba(43,127,193,.10);background:#fff}.insedit-money em{font-style:normal;color:#0B7A32;font-size:12px;font-weight:900}.insedit-group-list{display:flex;flex-direction:column;gap:10px}.insedit-group-card{display:grid;grid-template-columns:minmax(0,1fr) 125px 140px auto;gap:12px;align-items:center;border:1px solid var(--line);border-radius:16px;padding:12px;background:#fff}.insedit-group-card b,.insedit-group-card span,.insedit-group-card small{display:block}.insedit-group-card span{font-size:12px;color:var(--ink-2)}.insedit-group-card small{font-size:11px;color:var(--ink-3)}.insedit-switch{font-size:12px;font-weight:900;display:flex;align-items:center;gap:8px}.insedit-money{display:grid;gap:5px;font-size:11px;font-weight:900;color:var(--ink-3)}.empty{padding:20px;text-align:center;color:var(--ink-3);border:1px dashed var(--line);border-radius:16px}.insedit-default{display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap;border:1px solid var(--line);border-radius:16px;padding:14px;background:#f8fbff}.insedit-default .insedit-money{width:210px}.insedit-group-card .btn{white-space:nowrap}.insedit-default .btn{margin-bottom:22px}.insedit-group-error{grid-column:1/-1;margin:0;color:#9C1F15;font-size:12.5px;font-weight:700}@media(max-width:1050px){.insedit-shell{grid-template-columns:1fr}.insedit-nav{position:relative;top:auto;display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.insedit-group-card{grid-template-columns:1fr}}@media(max-width:680px){.insedit-head{flex-direction:column}.insedit-nav{grid-template-columns:1fr}.insedit-main{padding:16px}}
      `}</style>
    </div>
  );
}

Object.assign(window, { InscripcionAdminView });
