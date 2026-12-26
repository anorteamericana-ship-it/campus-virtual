/* global React, APMotor, apPlaySound */
// English LAB · ejercicios (R51; conversaciones, papeles, escritura abierta y grabarse R52). Reciben el ejercicio ya armado por academia_play_motor.js y devuelven el resultado.
// No saben de usuarios, niveles autorizados ni guardado: eso vive en academia_play.jsx.

const { useState: apxState, useEffect: apxEffect, useLayoutEffect: apxLayout, useRef: apxRef, useCallback: apxCallback } = React;

// Texto del ejercicio: nunca pasa por el traductor de la pantalla.
function APXTal({ t }) { return <React.Fragment>{t}</React.Fragment>; }
// Instrucción: en Básico I siempre en español; desde Básico II sigue el idioma que eligió el estudiante.
function APXInstruccion({ nivel, t }) { return nivel === 'B1' ? <APXTal t={t} /> : <span>{t}</span>; }
const apxEsIngles = q => (q.idioma === 'en' ? { lang: 'en' } : {});

// ── Voz ────────────────────────────────────────────────────────────────────
// Nunca suena sola. Primero la voz grabada de la unidad, si existe; después la del equipo; si no hay ninguna se ofrece leer el texto.
const APX_HABLA = { dichos: [], turno: 0, audio: null };
// Audios grabados: voces/unidades.json dice qué unidades tienen, y voces/<unidad>/indice.json qué archivo le toca a cada texto
// (la llave sale de APMotor.huella). Los dos los escribe scripts/voces_english_lab.mjs a partir de los archivos que existan.
const APX_GRABADAS = {};
let apxUnidadesConVoz = null;
const apxJson = (url, vacio) => fetch(url).then(r => (r.ok ? r.json() : vacio)).catch(() => vacio);
function apxCargarVoces(unidad) {
  if (!unidad) return Promise.resolve(false);
  if (unidad.includes(',')) return Promise.all(unidad.split(',').map(apxCargarVoces)).then(r => r.some(Boolean));
  if (!apxUnidadesConVoz) apxUnidadesConVoz = apxJson('voces/unidades.json', []);
  if (!APX_GRABADAS[unidad]) APX_GRABADAS[unidad] = apxUnidadesConVoz.then(lista => (lista.includes(unidad) ? apxJson('voces/' + unidad + '/indice.json', {}) : {})).then(indice => {
    Object.entries(indice).forEach(([h, archivo]) => { APX_HABLA.archivos[h] = 'voces/' + archivo.slice(0, 6) + '/' + archivo + '.mp3'; });
    return Object.keys(indice).length > 0;
  });
  return APX_GRABADAS[unidad];
}
APX_HABLA.archivos = {};
function apxReproducir(archivos, lento, alTerminar, alFallar, alHablar) {
  apxCallar();
  // Un solo reproductor: el iPhone solo deja sonar el que se activó con el toque.
  const turno = APX_HABLA.turno, a = APX_HABLA.audio || (APX_HABLA.audio = new window.Audio());
  let i = 0;
  const falla = () => { if (turno === APX_HABLA.turno) { APX_HABLA.turno++; alFallar(); } };
  const sigue = () => {
    if (turno !== APX_HABLA.turno) return;
    if (i >= archivos.length) { alTerminar(); return; }
    alHablar && alHablar(i);
    a.src = archivos[i++];
    a.preservesPitch = true;
    a.defaultPlaybackRate = a.playbackRate = lento ? 0.78 : 1;
    const p = a.play();
    if (p && p.catch) p.catch(e => { if (e.name !== 'AbortError') falla(); });
  };
  a.onended = () => { if (turno === APX_HABLA.turno) window.setTimeout(sigue, i < archivos.length ? 280 : 0); };
  a.onerror = falla;
  sigue();
}
function apxVocesIngles() {
  try {
    const orden = v => (/^en[-_]US/i.test(v.lang) ? 0 : 2) + (/natural|google|samantha|aria|jenny/i.test(v.name) ? 0 : 1);
    return window.speechSynthesis.getVoices().filter(v => /^en([-_]|$)/i.test(v.lang)).sort((a, b) => orden(a) - orden(b));
  } catch (_) { return []; }
}
function apxCallar() { APX_HABLA.turno++; try { APX_HABLA.audio && APX_HABLA.audio.pause(); } catch (_) {} try { window.speechSynthesis.cancel(); } catch (_) {} }
// A cada persona de una conversación le toca una voz: la 0 habla primero y la 1 es la otra.
function apxPartes(partes) {
  const lista = (Array.isArray(partes) ? partes : window.APMotor.frases(partes).map(t => ({ quien: '', t }))).filter(p => p && p.t), quienes = [...new Set(lista.map(p => p.quien))];
  return lista.map(p => ({ ...p, voz: p.voz != null ? p.voz : quienes.indexOf(p.quien) % 2 }));
}
function apxHablar(partes, lento, alTerminar, alFallar, alHablar) {
  const lista = apxPartes(partes), archivos = lista.map(p => APX_HABLA.archivos[window.APMotor.huella(p.voz, p.t)]);
  const equipo = () => apxHablarEquipo(lista, lento, alTerminar, alFallar, alHablar);
  if (lista.length && archivos.every(Boolean)) apxReproducir(archivos, lento, alTerminar, equipo, alHablar);
  else equipo();
}
function apxHablarEquipo(lista, lento, alTerminar, alFallar, alHablar) {
  const voces = apxVocesIngles();
  if (!lista.length || !voces.length) { alFallar(); return; }
  apxCallar();
  const turno = APX_HABLA.turno;
  // Hay navegadores que dicen tener voz y terminan al instante sin sonar: ahí se muestra el texto.
  let empezo = false, pedido = 0;
  APX_HABLA.dichos = lista.map((p, i) => {
    const u = new window.SpeechSynthesisUtterance(p.t), n = p.voz;
    u.voice = voces[n % Math.min(voces.length, 2)] || voces[0];
    u.lang = u.voice.lang;
    u.rate = lento ? 0.65 : 0.92;
    u.pitch = n % 2 ? 0.8 : 1.05;
    u.onerror = e => { if (turno === APX_HABLA.turno && !/interrupted|canceled/.test(e.error || '')) alFallar(); };
    u.onstart = () => { empezo = true; if (turno === APX_HABLA.turno && alHablar) alHablar(i); };
    if (i === lista.length - 1) u.onend = () => { if (turno === APX_HABLA.turno) (empezo || Date.now() - pedido > 400 ? alTerminar : alFallar)(); };
    return u;
  });
  window.setTimeout(() => { if (turno !== APX_HABLA.turno) return; pedido = Date.now(); APX_HABLA.dichos.forEach(u => window.speechSynthesis.speak(u)); }, 60);
}
// 'buscando' mientras el navegador carga sus voces · 'si' · 'no'
function useApxVoz(unidad) {
  const [hay, setHay] = apxState(() => (!window.speechSynthesis || !window.SpeechSynthesisUtterance ? 'no' : apxVocesIngles().length ? 'si' : 'buscando'));
  apxEffect(() => {
    if (hay !== 'buscando') return undefined;
    const ver = () => { if (apxVocesIngles().length) setHay('si'); };
    const t = window.setTimeout(() => setHay(h => (h !== 'buscando' ? h : apxVocesIngles().length ? 'si' : 'no')), 2500);
    window.speechSynthesis.addEventListener?.('voiceschanged', ver);
    return () => { window.clearTimeout(t); window.speechSynthesis.removeEventListener?.('voiceschanged', ver); };
  }, [hay]);
  apxEffect(() => { let vive = true; apxCargarVoces(unidad).then(ok => { if (ok && vive) setHay('si'); }); return () => { vive = false; }; }, [unidad]);
  return [hay, () => setHay('no')];
}

function APXIcono({ n }) {
  const d = {
    audio: 'M4 9v6h4l5 4V5L8 9H4zm12.5 3a4 4 0 0 0-2-3.5v7a4 4 0 0 0 2-3.5zm-2-8v2.1a6 6 0 0 1 0 11.8V20a8 8 0 0 0 0-16z',
    alto: 'M6 6h12v12H6z', bien: 'M9.5 16.6 4.9 12l-1.4 1.4 6 6L21 8l-1.4-1.4z', mal: 'M18.3 7.1 16.9 5.7 12 10.6 7.1 5.7 5.7 7.1l4.9 4.9-4.9 4.9 1.4 1.4 4.9-4.9 4.9 4.9 1.4-1.4-4.9-4.9z',
    volver: 'M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z',
    VOCAB: 'M21.4 11.6l-9-9A2 2 0 0 0 11 2H4a2 2 0 0 0-2 2v7c0 .5.2 1 .6 1.4l9 9a2 2 0 0 0 2.8 0l7-7a2 2 0 0 0 0-2.8zM6.5 8a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z',
    GRAM: 'M3 17.2V21h3.8L17.8 9.9l-3.7-3.7L3 17.2zM20.7 7a1 1 0 0 0 0-1.4l-2.3-2.3a1 1 0 0 0-1.4 0l-1.9 1.8 3.8 3.8L20.7 7z',
    SPEAK: 'M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM7 11.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z',
    LISTEN: 'M12 2a9 9 0 0 0-9 9v7a3 3 0 0 0 3 3h3v-8H5v-2a7 7 0 0 1 14 0v2h-4v8h3a3 3 0 0 0 3-3v-7a9 9 0 0 0-9-9z',
    READ: 'M12 6.5C10.5 5.3 8 4.5 5 4.5c-1 0-2 .1-3 .4v14c1-.3 2-.4 3-.4 3 0 5.5.8 7 2 1.5-1.2 4-2 7-2 1 0 2 .1 3 .4v-14c-1-.3-2-.4-3-.4-3 0-5.5.8-7 2z',
    MIX: 'M12 17.3 18.2 21l-1.7-7L22 9.2l-7.2-.6L12 2 9.2 8.6 2 9.2 7.5 14l-1.7 7z',
    micro: 'M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1a7 7 0 0 0 6-6.9h-2z',
    repaso: 'M12 5V1L7 6l5 5V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z',
    prueba: 'M19 3h-4.2a3 3 0 0 0-5.6 0H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-2 14-4-4 1.4-1.4 2.6 2.6 6.6-6.6L18 9z',
  }[n];
  return <svg className="apx-icono" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;
}

function APXEscuchar({ partes, voz, sinVoz, chico, texto, alHablar }) {
  const [suena, setSuena] = apxState(''), [linea, setLinea] = apxState(-1);
  const personas = !chico && Array.isArray(partes) ? partes.filter((p, i) => p.quien.length > 1 && partes.findIndex(x => x.quien === p.quien) === i) : [];
  const habla = i => { setLinea(i); alHablar && alHablar(i); }, fin = () => { setSuena(''); habla(-1); };
  const tocar = lento => {
    if (suena) { apxCallar(); fin(); return; }
    setSuena(lento ? 'lento' : 'normal');
    apxHablar(partes, lento, fin, () => { fin(); sinVoz && sinVoz(); }, habla);
  };
  apxEffect(() => () => apxCallar(), []);
  if (voz === 'no') return null;
  return (
    <div className={'apx-escuchar' + (chico ? ' chico' : '')}>
      {personas.length > 1 && <div className="apx-personas" aria-hidden="true">{personas.map((p, i) => <span key={p.quien} className={(i ? 'otra' : '') + (linea >= 0 && partes[linea].quien === p.quien ? ' habla' : '')}><i><APXTal t={p.quien[0]} /></i><APXTal t={p.quien} /></span>)}</div>}
      <button type="button" className="apx-btn apx-btn-audio" aria-pressed={suena === 'normal'} onClick={() => tocar(false)}>
        <APXIcono n={suena === 'normal' ? 'alto' : 'audio'} />{suena === 'normal' ? 'Detener' : (texto || 'Escuchar')}
      </button>
      <button type="button" className="apx-btn apx-btn-suave" aria-pressed={suena === 'lento'} onClick={() => tocar(true)}>{suena === 'lento' ? 'Detener' : 'Más lento'}</button>
    </div>
  );
}

// ── Pareo ──────────────────────────────────────────────────────────────────
// Cada línea va del borde de una tarjeta al borde de la otra, con las posiciones reales de la pantalla.
const APX_COLORES = ['#06366E', '#8A4B00', '#0E7490', '#7A2E8E', '#1F7A3D', '#B0306A'];
function APXPareo({ tablero, nivel, sonido, voz, sinVoz, onListo }) {
  const M = window.APMotor, pares = tablero.pares, total = pares.length;
  const [derechas] = apxState(() => { let m = M.barajar(pares); for (let i = 0; i < 20 && m.some((p, k) => p.id === pares[k].id); i++) m = M.barajar(pares); return m; });
  const [unidos, setUnidos] = apxState({});          // tarjeta izquierda → tarjeta derecha
  const [sel, setSel] = apxState(null);               // { lado, id }
  const [mira, setMira] = apxState(null);             // tarjeta señalada del otro lado: línea de prueba
  const [error, setError] = apxState(null);           // { izq, der, fallos }
  const [fallos, setFallos] = apxState({});
  const [verTextos, setVerTextos] = apxState(false);
  const [lineas, setLineas] = apxState({ w: 0, h: 0, lista: [] });
  const caja = apxRef(null), nodos = apxRef({}), titulo = apxRef(null);
  apxEffect(() => { titulo.current?.focus({ preventScroll: true }); }, []);
  const conAudio = !!tablero.audio && voz !== 'no', listo = Object.keys(unidos).length === total;
  const numero = id => Object.keys(unidos).indexOf(id);
  const izqDe = der => Object.keys(unidos).find(k => unidos[k] === der);

  const medir = apxCallback(() => {
    const c = caja.current;
    if (!c) return;
    const linea = (izq, der, clase, color) => {
      const a = nodos.current['i-' + izq], b = nodos.current['d-' + der];
      return a && b ? { x1: a.offsetLeft + a.offsetWidth, y1: a.offsetTop + a.offsetHeight / 2, x2: b.offsetLeft, y2: b.offsetTop + b.offsetHeight / 2, clase, color, k: clase + izq + der } : null;
    };
    const lista = Object.keys(unidos).map((k, i) => linea(k, unidos[k], 'unida', APX_COLORES[i % APX_COLORES.length]));
    if (error) lista.push(linea(error.izq, error.der, 'error', '#B42318'));
    else if (sel && mira && mira.lado !== sel.lado) lista.push(linea(sel.lado === 'i' ? sel.id : mira.id, sel.lado === 'i' ? mira.id : sel.id, 'prueba', '#6D7A8C'));
    setLineas({ w: c.offsetWidth, h: c.offsetHeight, lista: lista.filter(Boolean) });
  }, [unidos, sel, mira, error]);
  apxLayout(medir, [medir, verTextos]);
  apxEffect(() => {
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(medir) : null;
    if (ro) { ro.observe(caja.current); Object.values(nodos.current).forEach(n => n && ro.observe(n)); }
    window.addEventListener('resize', medir);
    document.fonts?.ready?.then(medir);
    return () => { ro && ro.disconnect(); window.removeEventListener('resize', medir); };
  }, [medir]);
  apxEffect(() => {
    if (!error) return undefined;
    const t = window.setTimeout(() => setError(null), 1500);
    return () => window.clearTimeout(t);
  }, [error]);

  function probar(izq, der) {
    const a = pares.find(p => p.id === izq), b = pares.find(p => p.id === der);
    setSel(null); setMira(null);
    if (M.clave(a.der) === M.clave(b.der)) { setError(null); setUnidos({ ...unidos, [izq]: der }); apPlaySound('correct', sonido); return; }
    setFallos({ ...fallos, [izq]: (fallos[izq] || 0) + 1 });
    setError({ izq, der, a, b, veces: (fallos[izq] || 0) + 1 });
    apPlaySound('wrong', sonido);
  }
  function tocar(lado, id) {
    if (lado === 'i' ? unidos[id] : izqDe(id)) return;
    // Con audio siempre se oye primero y después se elige la pareja.
    if (conAudio && lado === 'i') { apxHablar(pares.find(p => p.id === id).izq, false, () => {}, sinVoz); setSel({ lado, id }); return; }
    if (!sel || sel.lado === lado) { setSel(sel && sel.id === id ? null : { lado, id }); return; }
    probar(lado === 'i' ? id : sel.id, lado === 'i' ? sel.id : id);
  }
  apxEffect(() => { if (listo) { apxCallar(); apPlaySound('complete', sonido); } }, [listo]);

  const tarjeta = (lado, p, i) => {
    const par = lado === 'i' ? (unidos[p.id] ? p.id : null) : izqDe(p.id), n = par ? numero(par) : -1;
    const escogida = sel && sel.lado === lado && sel.id === p.id, mal = error && error[lado === 'i' ? 'izq' : 'der'] === p.id;
    const oculto = lado === 'i' && conAudio && !par && !verTextos;
    return (
      <button key={p.id} ref={el => { nodos.current[lado + '-' + p.id] = el; }} type="button" className={'apx-tarjeta' + (escogida ? ' escogida' : '') + (par ? ' unida' : '') + (mal ? ' mal' : '')}
        style={par ? { '--par': APX_COLORES[n % APX_COLORES.length] } : null} aria-pressed={!!escogida} aria-disabled={!!par}
        aria-label={oculto ? 'Audio ' + (i + 1) : undefined} onClick={() => tocar(lado, p.id)} onMouseEnter={() => setMira({ lado, id: p.id })} onMouseLeave={() => setMira(null)} onFocus={() => setMira({ lado, id: p.id })}>
        {par && <b className="apx-num" aria-hidden="true">{n + 1}</b>}
        {oculto ? <span className="apx-tarjeta-audio"><APXIcono n="audio" />{'Audio ' + (i + 1)}</span> : <span {...(lado === 'i' ? { lang: 'en' } : {})}><APXTal t={lado === 'i' ? p.izq : p.der} /></span>}
      </button>
    );
  };
  return (
    <div className="apx-pregunta">
      <p className="apx-consigna" ref={titulo} tabIndex={-1}><APXInstruccion nivel={nivel} t={conAudio ? 'Tocá un audio y después lo que corresponde' : 'Tocá una tarjeta y después su pareja'} /></p>
      <div className="apx-pareo" ref={caja}>
        <svg className="apx-lineas" width={lineas.w} height={lineas.h} aria-hidden="true">
          {lineas.lista.map(l => <g key={l.k} className={l.clase}><path d={`M${l.x1} ${l.y1}C${(l.x1 + l.x2) / 2} ${l.y1} ${(l.x1 + l.x2) / 2} ${l.y2} ${l.x2} ${l.y2}`} stroke={l.color} /><circle cx={l.x1} cy={l.y1} r="4" fill={l.color} /><circle cx={l.x2} cy={l.y2} r="4" fill={l.color} /></g>)}
        </svg>
        <div className="apx-col" role="group" aria-label={tablero.tituloIzq}><span className="apx-col-titulo">{tablero.audio && !conAudio ? 'Inglés' : tablero.tituloIzq}</span>{pares.map((p, i) => tarjeta('i', p, i))}</div>
        <div className="apx-col" role="group" aria-label={tablero.tituloDer}><span className="apx-col-titulo">{tablero.tituloDer}</span>{derechas.map((p, i) => tarjeta('d', p, i))}</div>
      </div>
      <div className="apx-pareo-pie" role="status" aria-live="polite">
        {error ? <p className="apx-aviso mal">{conAudio ? <span>Esa no calza. Escuchala otra vez y probá con otra.</span>
          : <><APXTal t={'«' + error.a.izq + '» '} /><span>no va con</span><APXTal t={' «' + error.b.der + '». '} />{error.veces > 1 ? <><span>Pista: empieza con</span><APXTal t={' «' + error.a.der.slice(0, 2) + '…».'} /></> : <span>Probá con otra.</span>}</>}</p>
          : listo ? <p className="apx-aviso bien">¡Listo! Uniste todos los pares.</p>
            : <p className="apx-aviso">{Object.keys(unidos).length} / {total}</p>}
      </div>
      {tablero.audio && !listo && <div className="apx-pie-audio">
        {voz === 'no' ? <p className="apx-nota">Este equipo no tiene voz en inglés: te mostramos el texto.</p> : <button type="button" className="apx-enlace" onClick={() => setVerTextos(!verTextos)}>{verTextos ? 'Ocultar textos' : 'No puedo escuchar ahora: ver textos'}</button>}
      </div>}
      {listo && <div className="apx-acciones"><button type="button" autoFocus className="apx-btn apx-btn-fuerte" onClick={() => onListo({ primera: total - Object.keys(fallos).length, errores: Object.values(fallos).reduce((a, b) => a + b, 0), falladas: M.deParejas(tablero, Object.keys(fallos)), acertadas: [], repasar: pares.filter(p => fallos[p.id]).map(p => ({ en: p.izq, nota: p.der })) })}>Continuar</button></div>}
    </div>
  );
}

// ── Piezas de una pregunta ─────────────────────────────────────────────────
function APXCharla({ lineas, linea = -1 }) {
  const primera = lineas[0].quien;
  return <div className="apx-chat charla" lang="en">{lineas.map((p, i) => <p key={i} className={((p.voz != null ? p.voz : p.quien !== primera) ? 'otra' : '') + (p.turno ? ' turno' : '') + (i === linea ? ' habla' : '')}><b><APXTal t={p.quien} /></b><span><APXTal t={p.t} /></span></p>)}</div>;
}
function APXTexto({ q, tapado, setTapado }) {
  if (q.mensajes) return <div className="apx-chat" lang="en">{q.mensajes.map((m, i) => <p key={i}><b><APXTal t={m.quien} /></b><span><APXTal t={m.t} /></span></p>)}</div>;
  if (!q.texto) return null;
  if (!q.tapar) return <p className="apx-lectura" lang="en"><APXTal t={q.texto} /></p>;
  return tapado
    ? <button type="button" className="apx-enlace" onClick={() => setTapado(false)}>Volver a leer</button>
    : <div className="apx-lectura"><p lang="en"><APXTal t={q.texto} /></p><button type="button" className="apx-btn apx-btn-fuerte" onClick={() => setTapado(true)}>Ya lo leí, taparlo</button></div>;
}
// Oración con un espacio: el espacio muestra lo que va eligiendo o escribiendo.
function APXHueco({ q, children }) {
  return <p className="apx-hueco" lang="en"><APXTal t={q.antes ? q.antes + ' ' : ''} />{q.tachada && <s><APXTal t={q.tachada} /></s>}{children}<APXTal t={q.pegado ? q.despues : q.despues ? ' ' + q.despues : ''} /></p>;
}
function APXElegir({ q, r, setR, visto, comprobar }) {
  return (
    <div className="apx-opciones" role="radiogroup" aria-label="Opciones">
      {q.opciones.map((o, i) => {
        const estado = visto ? (o.ok ? ' buena' : r === i ? ' mala' : ' apagada') : r === i ? ' escogida' : '';
        return <button key={i} type="button" role="radio" aria-checked={r === i} aria-disabled={visto} className={'apx-opcion' + estado}
          onClick={() => !visto && setR(i)} onKeyDown={e => { if (e.key === 'Enter' && r === i && !visto) { e.preventDefault(); comprobar(); } }}>
          <kbd aria-hidden="true">{visto && o.ok ? <APXIcono n="bien" /> : visto && r === i ? <APXIcono n="mal" /> : i + 1}</kbd><span><APXTal t={o.t} /></span>
        </button>;
      })}
    </div>
  );
}
function APXOrdenar({ q, r, setR, visto }) {
  const puestas = r || [], ficha = id => q.fichas.find(f => f.id === id), bien = visto ? window.APMotor.partir(q.correcta).palabras : [];
  return (
    <div className="apx-ordenar">
      <div className="apx-renglon" lang="en" aria-label="Tu oración">
        {puestas.map((id, i) => <button key={id} type="button" aria-disabled={visto} className={'apx-ficha puesta' + (visto ? (window.APMotor.clave(ficha(id).t) === window.APMotor.clave(bien[i]) ? ' buena' : ' mala') : '')} onClick={() => !visto && setR(puestas.filter(x => x !== id))}><APXTal t={ficha(id).t} /></button>)}
        {!puestas.length && <span className="apx-vacio">Tocá las palabras en orden</span>}
        {q.cierre && <b className="apx-cierre" aria-hidden="true"><APXTal t={q.cierre} /></b>}
      </div>
      {!visto && <div className="apx-fichas" lang="en">
        {q.fichas.map(f => <button key={f.id} type="button" className="apx-ficha" disabled={visto || puestas.includes(f.id) || puestas.length >= q.cuantas} aria-hidden={puestas.includes(f.id)} data-usada={puestas.includes(f.id)} onClick={() => setR([...puestas, f.id])}><APXTal t={f.t} /></button>)}
      </div>}
      {!visto && puestas.length > 0 && <button type="button" className="apx-enlace" onClick={() => setR([])}>Empezar de nuevo</button>}
    </div>
  );
}
function APXEscribir({ q, r, setR, visto, comprobar }) {
  const campo = apxRef(null);
  apxEffect(() => { if (window.matchMedia?.('(pointer:fine)').matches) campo.current?.focus(); }, []);
  const comun = {
    ref: campo, value: r || '', readOnly: visto, lang: 'en', autoComplete: 'off', autoCapitalize: 'none', autoCorrect: 'off', spellCheck: false, enterKeyHint: 'done', 'aria-label': 'Tu respuesta',
    onChange: e => setR(e.target.value.replace(/\n/g, ' ')), onKeyDown: e => { if (e.key === 'Enter') { e.preventDefault(); if (!visto) comprobar(); } },
  };
  if (q.largo) return <textarea {...comun} rows={2} className="apx-campo largo" placeholder="Escribí la oración" />;
  const caja = <input {...comun} type="text" className="apx-campo" size={Math.max(8, (q.respuesta || q.correcta).length + 2)} placeholder={q.antes || q.despues ? '' : 'Escribí en inglés'} />;
  return q.antes || q.despues ? <APXHueco q={q}>{caja}</APXHueco> : <div className="apx-escribir">{q.molde && <span className="apx-molde" lang="en" aria-hidden="true"><APXTal t={q.molde} /></span>}{caja}</div>;
}
function APXTocar({ q, r, setR, visto }) {
  return (
    <p className="apx-tocar" lang="en">
      {q.palabras.map((w, i) => <button key={i} type="button" aria-pressed={r === i} aria-disabled={visto} className={'apx-palabra' + (visto ? (q.aceptadas[0] === i ? ' arreglo' : r === i ? (q.aceptadas.includes(i) ? ' buena' : ' mala') : '') : r === i ? ' escogida' : '')} onClick={() => !visto && setR(i)}>
        {visto && q.aceptadas[0] === i ? <><s><APXTal t={w} /></s> <b><APXTal t={q.cambio.bien} /></b></> : <APXTal t={w} />}
      </button>)}<APXTal t={q.cierre} />
    </p>
  );
}

// Escritura abierta: cuenta las palabras y marca qué expresiones de la unidad ya usó. No hay nota.
function APXAbierta({ q, r, setR, visto }) {
  const M = window.APMotor, n = M.palabrasEscritas(r), usadas = M.usadas(q, r || '');
  return (
    <div className="apx-escribir">
      <ul className="apx-ayudas" aria-label="Expresiones que te ayudan">{q.usar.map((x, i) => <li key={x} className={usadas[i] ? 'usada' : ''}>{usadas[i] && <APXIcono n="bien" />}<span lang="en"><APXTal t={x} /></span></li>)}</ul>
      <textarea className="apx-campo largo" rows={5} lang="en" value={r || ''} readOnly={visto} aria-label="Tu respuesta" placeholder="Escribí en inglés" onChange={e => setR(e.target.value)} />
      <p className={'apx-aviso' + (n >= q.minimo ? ' bien' : '')}>{n} / {q.minimo} <span>palabras</span></p>
    </div>
  );
}
// Grabarse y compararse con el modelo. El audio queda en el equipo: no se envía ni se guarda, y se borra al seguir.
function APXGrabar({ modelo, voz, sinVoz }) {
  const [estado, setEstado] = apxState(''), propio = apxRef({ url: '', vive: true, grabadora: null, tope: 0 });
  apxEffect(() => { const p = propio.current; p.vive = true; return () => { p.vive = false; window.clearTimeout(p.tope); if (p.grabadora?.state === 'recording') p.grabadora.stop(); if (p.url) URL.revokeObjectURL(p.url); }; }, []);
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return null;
  const parar = () => { window.clearTimeout(propio.current.tope); if (propio.current.grabadora?.state === 'recording') propio.current.grabadora.stop(); };
  async function grabar() {
    const p = propio.current;
    apxCallar(); setEstado('pide');
    try {
      const micro = await navigator.mediaDevices.getUserMedia({ audio: true }), soltar = () => micro.getTracks().forEach(t => t.stop());
      if (!p.vive) { soltar(); return; }
      const g = p.grabadora = new window.MediaRecorder(micro), trozos = [];
      g.ondataavailable = e => trozos.push(e.data);
      g.onstop = () => { soltar(); if (!p.vive) return; if (p.url) URL.revokeObjectURL(p.url); p.url = URL.createObjectURL(new Blob(trozos, { type: g.mimeType })); setEstado('lista'); };
      g.start(); setEstado('graba');
      p.tope = window.setTimeout(parar, 15000);
    } catch (_) { if (p.vive) setEstado('sin'); }
  }
  return (
    <div className="apx-grabar">
      {estado === 'graba' ? <button type="button" className="apx-btn apx-btn-graba" onClick={parar}><APXIcono n="alto" />Terminar</button>
        : <button type="button" className="apx-btn apx-btn-suave" disabled={estado === 'pide'} onClick={grabar}><APXIcono n="micro" />{estado === 'lista' ? 'Grabarme otra vez' : 'Grabarme'}</button>}
      {estado === 'lista' && <button type="button" className="apx-btn apx-btn-suave" onClick={() => apxReproducir([propio.current.url], false, () => {}, () => setEstado('sin'))}><APXIcono n="audio" />Oírme</button>}
      {estado === 'lista' && voz === 'si' && <button type="button" className="apx-btn apx-btn-suave" onClick={() => apxHablar(modelo, false, () => {}, sinVoz)}><APXIcono n="audio" />Oír el modelo</button>}
      <p className="apx-nota">{estado === 'sin' ? 'No pudimos usar el micrófono. Decila en voz alta igual: también sirve.' : estado === 'graba' ? 'Grabando… hablá con calma.' : 'Tu grabación queda en este equipo y no se califica.'}</p>
    </div>
  );
}
function APXCopiar({ texto }) {
  const [listo, setListo] = apxState(false);
  if (!navigator.clipboard) return null;
  return <button type="button" className="apx-btn apx-btn-suave" onClick={() => navigator.clipboard.writeText(texto).then(() => setListo(true), () => {})}>{listo ? 'Copiado' : 'Copiar mi texto para mi profe'}</button>;
}

function APXDevolucion({ q, r, estado, voz, sinVoz }) {
  const M = window.APMotor, bien = estado === 'bien', nota = q.tipo === 'elegir' && !bien && q.opciones[r] ? q.opciones[r].nota : '';
  const elegida = q.tipo === 'elegir' ? (q.hueco ? null : q.opciones[r]?.t) : q.tipo === 'ordenar' ? null : q.largo ? r : null;
  const completa = q.oracion || q.correcta;
  const mostrar = !bien || q.hueco || q.papel || q.tipo === 'ordenar' || q.tipo === 'tocar';
  if (q.tipo === 'abierta') return (
    <div className="apx-devolucion bien">
      <strong><APXIcono n="bien" />¡Bien! Escribiste con tus palabras.</strong>
      {M.usadas(q, r).includes(false) && <p><span>Probá usar también:</span> <b lang="en"><APXTal t={q.usar.filter((x, i) => !M.usadas(q, r)[i]).join(' · ')} /></b></p>}
      <p>Comparala con este ejemplo. La tuya puede ser distinta.</p>
      <p className="apx-ejemplo" lang="en"><APXTal t={q.correcta} /></p>
      <APXCopiar texto={r} />
    </div>
  );
  return (
    <div className={'apx-devolucion ' + (bien ? 'bien' : 'mal')}>
      <strong><APXIcono n={bien ? 'bien' : 'mal'} />{bien ? '¡Bien!' : 'Todavía no. Así va:'}</strong>
      {mostrar && <p className="apx-correcta" {...(q.idioma === 'es' && q.tipo === 'elegir' && !q.hueco && !q.audioAlFinal ? {} : { lang: 'en' })}>
        {!bien && elegida && (q.comparar || q.largo) ? M.comparar(completa, elegida).map((w, i) => <React.Fragment key={i}>{i ? ' ' : ''}{w.nuevo ? <mark><APXTal t={w.t} /></mark> : <APXTal t={w.t} />}</React.Fragment>) : <APXTal t={completa} />}
      </p>}
      {nota && <p><APXTal t={nota} /></p>}
      {q.explica && <p><APXTal t={q.explica} /></p>}
      {q.tambien && q.tambien.length > 0 && <p className="apx-tambien"><b>También se dice:</b> <span lang="en"><APXTal t={q.tambien.join(' · ')} /></span></p>}
      {bien && q.decir && <p className="apx-decila"><b>Ahora decila en voz alta.</b> <span>Escuchala, grabate y compará.</span></p>}
      {q.audioAlFinal && voz === 'si' && <APXEscuchar chico partes={q.audioAlFinal} voz={voz} sinVoz={sinVoz} texto="Oír cómo suena" />}
      {bien && q.decir && <APXGrabar modelo={q.audioAlFinal} voz={voz} sinVoz={sinVoz} />}
      {!bien && <p className="apx-nota">Esta vuelve al final para que la saqués.</p>}
    </div>
  );
}

// ── Un ejercicio de principio a fin ────────────────────────────────────────
// Lo que se falla vuelve al final, mezclado de nuevo, hasta resolverlo. Terminar es resolverlo todo;
// cuántas salieron a la primera se muestra aparte y equivocarse no quita nada.
function APXPasos({ ej, sonido, voz, sinVoz, sinAudio, setSinAudio, onAvance, onListo }) {
  const M = window.APMotor;
  const [cola, setCola] = apxState(ej.pasos), [i, setI] = apxState(0);
  const [r, setR] = apxState(null), [estado, setEstado] = apxState(''), [tapado, setTapado] = apxState(false), [verTexto, setVerTexto] = apxState(false), [linea, setLinea] = apxState(-1);
  const [falladas, setFalladas] = apxState({}), [resueltas, setResueltas] = apxState([]);
  const titulo = apxRef(null), boton = apxRef(null);
  const q = cola[i], visto = estado === 'bien' || estado === 'mal', repaso = i >= ej.pasos.length;
  // Sin audio: en vez de oír, lee, tapa y responde con lo que recuerda.
  const leer = !!q.soloAudio && (sinAudio || voz === 'no'), esperando = (q.tapar || leer) && !tapado && !visto;
  const lleno = q.tipo === 'ordenar' ? (r || []).length === q.cuantas : q.tipo === 'escribir' || q.tipo === 'abierta' ? !!M.clave(r) : r !== null;
  // Práctica de prueba: no dice si estuvo bien hasta el final, y no se devuelve.
  const prueba = !!ej.simulacro;

  function comprobar() {
    if (visto || !lleno || esperando) return;
    const e = M.revisar(q, r);
    if (prueba) { const mal = e === 'mal' ? { ...falladas, [q.id]: 1 } : falladas; apxCallar(); setFalladas(mal); onAvance({ resueltas: i + 1, primera: i + 1 - Object.keys(mal).length, errores: Object.keys(mal).length }); avanzar(mal); return; }
    if (e === 'casi' || e === 'vacio' || e === 'corto') { setEstado(e); return; }
    apxCallar(); setEstado(e); apPlaySound(e === 'bien' ? 'correct' : 'wrong', sonido);
    if (e === 'bien') { const n = [...resueltas, q.id]; setResueltas(n); onAvance({ resueltas: n.length, primera: n.filter(id => !falladas[id]).length, errores: Object.values(falladas).reduce((a, b) => a + b, 0) }); }
    else { setFalladas({ ...falladas, [q.id]: (falladas[q.id] || 0) + 1 }); setCola([...cola, M.remezclar(q)]); }
  }
  const seguir = () => { apxCallar(); avanzar(falladas); };
  function avanzar(malas) {
    if (i + 1 >= cola.length) {
      const fallo = ej.pasos.filter(p => malas[p.id]);
      onListo({ primera: ej.pasos.length - fallo.length, errores: Object.values(malas).reduce((a, b) => a + b, 0), falladas: M.repasables(fallo), acertadas: ej.pasos.filter(p => !malas[p.id]), repasar: fallo.map(p => ({ en: p.oracion || p.correcta, nota: p.explica })) });
      return;
    }
    setI(i + 1); setR(null); setEstado(''); setTapado(false); setVerTexto(false); setLinea(-1);
  }
  apxEffect(() => { if (visto) { boton.current?.focus({ preventScroll: true }); boton.current?.scrollIntoView({ block: 'nearest' }); } }, [visto]);
  apxEffect(() => { if (!/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)) titulo.current?.focus({ preventScroll: true }); }, [i]);
  apxEffect(() => {
    const tecla = e => {
      if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || visto || esperando) return;
      if (q.tipo === 'elegir' && /^[1-4]$/.test(e.key) && q.opciones[e.key - 1]) setR(Number(e.key) - 1);
      else if (q.tipo === 'ordenar' && e.key === 'Backspace') setR((r || []).slice(0, -1));
      else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') { e.preventDefault(); comprobar(); } // sin esto el mismo Enter saltaba la explicación
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  });

  const cuerpo = { q, r, setR: v => { setR(v); if (estado) setEstado(''); }, visto, comprobar };
  return (
    <div className="apx-pregunta" key={i}>
      {repaso && !prueba && <p className="apx-repaso">Repaso: esta la fallaste antes</p>}
      <p className="apx-consigna" ref={titulo} tabIndex={-1}><APXInstruccion nivel={ej.nivel} t={leer ? 'Leé, tapá y respondé' : q.consigna} /></p>
      {q.enunciado && <h3 className={'apx-enunciado' + (q.enunciado.length > 44 ? ' largo' : '')} {...apxEsIngles(q)}><APXInstruccion nivel={ej.nivel} t={q.enunciado} /></h3>}
      {q.audio && !leer && <APXEscuchar partes={q.audio} voz={voz} sinVoz={sinVoz} alHablar={setLinea} />}
      {q.dialogo && (q.papel || verTexto || visto || voz === 'no' || sinAudio) && <APXCharla lineas={visto && q.papel ? q.dialogo.map(p => (p.turno ? { ...p, t: q.correcta } : p)) : q.dialogo} linea={linea} />}
      {q.dialogo && !q.papel && !verTexto && !visto && voz !== 'no' && !sinAudio && <button type="button" className="apx-enlace" onClick={() => setVerTexto(true)}>No puedo escuchar ahora: ver el texto</button>}
      {q.soloAudio && !leer && !visto && <button type="button" className="apx-enlace" onClick={() => { apxCallar(); setSinAudio(true); }}>No puedo escuchar ahora: leer</button>}
      {leer && !visto && <APXTexto q={{ texto: q.textoAudio, tapar: true }} tapado={tapado} setTapado={setTapado} />}
      {!(q.tapar && visto) && <APXTexto q={q} tapado={tapado} setTapado={setTapado} />}
      {!esperando && <>
        {q.tipo === 'elegir' && q.hueco && <APXHueco q={q}><span className={'apx-espacio' + (r !== null ? ' lleno' : '')}><APXTal t={r !== null ? q.opciones[r].t : ' '} /></span></APXHueco>}
        {q.tipo === 'elegir' && <APXElegir {...cuerpo} />}
        {q.tipo === 'ordenar' && <APXOrdenar {...cuerpo} />}
        {q.tipo === 'escribir' && <APXEscribir {...cuerpo} />}
        {q.tipo === 'tocar' && <APXTocar {...cuerpo} />}
        {q.tipo === 'abierta' && <APXAbierta {...cuerpo} />}
      </>}
      <div role="status" aria-live="polite">
        {estado === 'casi' && <p className="apx-aviso casi">¡Casi! Revisá una letra y volvé a comprobar.</p>}
        {estado === 'corto' && <p className="apx-aviso casi"><span>Vas bien. Contá un poco más. Palabras que faltan:</span> {q.minimo - M.palabrasEscritas(r)}</p>}
        {visto && <APXDevolucion q={q} r={r} estado={estado} voz={voz} sinVoz={sinVoz} />}
      </div>
      {!esperando && <div className="apx-acciones">
        {visto ? <button type="button" ref={boton} className="apx-btn apx-btn-fuerte" onClick={seguir}>Continuar</button>
          : <button type="button" className="apx-btn apx-btn-fuerte" disabled={!lleno} onClick={comprobar}>{!prueba ? 'Comprobar' : i + 1 < cola.length ? 'Siguiente' : 'Ver resultado'}</button>}
      </div>}
    </div>
  );
}

const APX_HABILIDAD = { VOCAB: 'Vocabulario', GRAM: 'Gramática', SPEAK: 'Conversación', LISTEN: 'Escucha', READ: 'Lectura', MIX: 'Todo junto' };
function APXPorHabilidad({ pasos, fin }) {
  const bien = new Set(fin.acertadas.map(p => p.id)), grupos = [...new Set(pasos.map(p => p.habilidad))].map(h => { const g = pasos.filter(p => p.habilidad === h); return { h, si: g.filter(p => bien.has(p.id)).length, de: g.length }; });
  return <ul className="apx-habilidades">{grupos.map(g => <li key={g.h} data-h={g.h}><span className="apx-insignia"><APXIcono n={g.h} /></span><span>{APX_HABILIDAD[g.h]}</span><i aria-hidden="true" style={{ '--v': g.si / g.de * 100 + '%' }} /><b>{g.si}/{g.de}</b></li>)}</ul>;
}
function APXFinal({ ej, fin, siguiente, onSiguiente, onRepetir, onVolver, avisoGuardado, volver }) {
  const perfecto = fin.primera === ej.total, prueba = !!ej.simulacro;
  return (
    <div className="apx-final">
      <span className="apx-sello" aria-hidden="true"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="16" /><circle cx="18" cy="18" r="16" pathLength="100" strokeDasharray={fin.primera / ej.total * 100 + ' 100'} className="lleno" /></svg><APXIcono n={prueba && !perfecto ? 'prueba' : 'bien'} /></span>
      <h3>{perfecto ? '¡Perfecto!' : prueba ? 'Así vas para la prueba' : '¡Ejercicio completo!'}</h3>
      <p className="apx-marcador"><b>{fin.primera} / {ej.total}</b> <span>{prueba ? 'correctas' : 'a la primera'}</span></p>
      {!perfecto && !prueba && <p>Corregiste todas las que faltaban. Eso también cuenta.</p>}
      {prueba && <APXPorHabilidad pasos={ej.pasos} fin={fin} />}
      {fin.falladas.length > 0 && <p className="apx-nota">Las que fallaste vuelven en tu repaso.</p>}
      {avisoGuardado && <p className="apx-nota">{avisoGuardado}</p>}
      {fin.repasar.length > 0 && <div className="apx-repasar"><b>{prueba ? 'Así eran' : 'Para repasar'}</b><ul>{fin.repasar.map((x, i) => <li key={i}><span lang="en"><APXTal t={x.en} /></span>{x.nota && <small><APXTal t={x.nota} /></small>}</li>)}</ul></div>}
      <div className="apx-acciones">
        {siguiente && <button type="button" autoFocus className="apx-btn apx-btn-fuerte" onClick={onSiguiente}><span>Siguiente:</span>&nbsp;<APXTal t={siguiente} /></button>}
        {onRepetir && <button type="button" className="apx-btn apx-btn-suave" onClick={onRepetir}>{prueba ? 'Hacer otra' : 'Repetir'}</button>}
        <button type="button" className="apx-btn apx-btn-suave" onClick={onVolver}>{volver || 'Volver a la unidad'}</button>
      </div>
    </div>
  );
}

function APXJuego({ hacer, unidad, habilidad, rotulo, sonido, siguiente, avisoGuardado, volver, sinRepetir, onSiguiente, onCompleto, onParcial, onVolver }) {
  const [ej, setEj] = apxState(hacer), [vuelta, setVuelta] = apxState(0), [fin, setFin] = apxState(null);
  const [avance, setAvance] = apxState({ resueltas: 0, primera: 0, errores: 0 });
  const [sinAudio, setSinAudio] = apxState(false), [voz, sinVoz] = useApxVoz(unidad);
  const arriba = apxRef(null);
  apxEffect(() => { arriba.current?.scrollIntoView({ block: 'start' }); return apxCallar; }, []);
  const terminar = res => { const x = { ...res, percent: 100, score: res.primera, total: ej.total, errors: res.errores }; setFin(x); onCompleto(x); };
  const salir = () => { if (!fin && avance.resueltas) onParcial({ percent: Math.floor(avance.resueltas / ej.total * 100), score: avance.primera, total: ej.total, errors: avance.errores }); onVolver(); };
  const repetir = () => { setEj(hacer()); setFin(null); setAvance({ resueltas: 0, primera: 0, errores: 0 }); setVuelta(vuelta + 1); };
  const hechas = fin ? ej.total : avance.resueltas;
  return (
    <section className="apx-juego" ref={arriba} aria-label={ej.titulo}>
      <header className="apx-juego-cabeza">
        <button type="button" className="apx-btn apx-btn-suave" onClick={salir}><APXIcono n="volver" />Salir</button>
        {habilidad && <span className="apx-insignia" data-h={habilidad}><APXIcono n={habilidad} /></span>}
        <div><b lang="en"><APXTal t={ej.titulo} /></b><small>{rotulo}</small></div>
        {ej.clase === 'pasos' && <span className="apx-cuenta">{hechas} / {ej.total}</span>}
      </header>
      {ej.clase === 'pasos' && <div className="apx-barra" role="progressbar" aria-valuemin="0" aria-valuemax={ej.total} aria-valuenow={hechas} aria-label="Avance"><i style={{ width: hechas / ej.total * 100 + '%' }} /></div>}
      {fin ? <APXFinal ej={ej} fin={fin} siguiente={siguiente} onSiguiente={onSiguiente} onRepetir={sinRepetir ? null : repetir} onVolver={onVolver} avisoGuardado={avisoGuardado} volver={volver} />
        : ej.clase === 'parear' ? <APXPareo key={vuelta} tablero={ej.tablero} nivel={ej.nivel} sonido={sonido} voz={voz} sinVoz={sinVoz} onListo={terminar} />
          : <APXPasos key={vuelta} ej={ej} sonido={sonido} voz={voz} sinVoz={sinVoz} sinAudio={sinAudio} setSinAudio={setSinAudio} onAvance={setAvance} onListo={terminar} />}
    </section>
  );
}
