/* global React, APMotor, apPlaySound */
// English LAB · ejercicios (R51). Reciben el ejercicio ya armado por academia_play_motor.js y devuelven el resultado.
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
// Unidades con voz grabada: voces/<unidad>/indice.json lista los audios; el nombre sale de APMotor.huella.
const APX_CON_VOZ = ['B1-U12'], APX_GRABADAS = {};
function apxCargarVoces(unidad) {
  if (!APX_CON_VOZ.includes(unidad)) return Promise.resolve(false);
  if (!APX_GRABADAS[unidad]) APX_GRABADAS[unidad] = fetch('voces/' + unidad + '/indice.json').then(r => (r.ok ? r.json() : [])).catch(() => []).then(lista => {
    if (!lista.length) { delete APX_GRABADAS[unidad]; return false; }
    lista.forEach(h => { APX_HABLA.archivos[h] = 'voces/' + unidad + '/' + h + '.mp3'; });
    return true;
  });
  return APX_GRABADAS[unidad];
}
APX_HABLA.archivos = {};
function apxReproducir(archivos, lento, alTerminar, alFallar) {
  apxCallar();
  // Un solo reproductor: el iPhone solo deja sonar el que se activó con el toque.
  const turno = APX_HABLA.turno, a = APX_HABLA.audio || (APX_HABLA.audio = new window.Audio());
  let i = 0;
  const falla = () => { if (turno === APX_HABLA.turno) { APX_HABLA.turno++; alFallar(); } };
  const sigue = () => {
    if (turno !== APX_HABLA.turno) return;
    if (i >= archivos.length) { alTerminar(); return; }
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
function apxHablar(partes, lento, alTerminar, alFallar) {
  const lista = (Array.isArray(partes) ? partes : [{ quien: '', t: partes }]).filter(p => p && p.t), quienes = [...new Set(lista.map(p => p.quien))];
  const archivos = lista.map(p => APX_HABLA.archivos[window.APMotor.huella(quienes.indexOf(p.quien) % 2, p.t)]);
  if (lista.length && archivos.every(Boolean)) apxReproducir(archivos, lento, alTerminar, () => apxHablarEquipo(partes, lento, alTerminar, alFallar));
  else apxHablarEquipo(partes, lento, alTerminar, alFallar);
}
function apxHablarEquipo(partes, lento, alTerminar, alFallar) {
  const lista = (Array.isArray(partes) ? partes : [{ quien: '', t: partes }]).filter(p => p && p.t), voces = apxVocesIngles();
  if (!lista.length || !voces.length) { alFallar(); return; }
  apxCallar();
  const turno = APX_HABLA.turno, quienes = [...new Set(lista.map(p => p.quien))];
  // Hay navegadores que dicen tener voz y terminan al instante sin sonar: ahí se muestra el texto.
  let empezo = false, pedido = 0;
  APX_HABLA.dichos = lista.map((p, i) => {
    const u = new window.SpeechSynthesisUtterance(p.t), n = quienes.indexOf(p.quien);
    u.voice = voces[n % Math.min(voces.length, 2)] || voces[0];
    u.lang = u.voice.lang;
    u.rate = lento ? 0.65 : 0.92;
    u.pitch = n % 2 ? 0.8 : 1.05;
    u.onerror = e => { if (turno === APX_HABLA.turno && !/interrupted|canceled/.test(e.error || '')) alFallar(); };
    u.onstart = () => { empezo = true; };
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
  }[n];
  return <svg className="apx-icono" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;
}

function APXEscuchar({ partes, voz, sinVoz, chico, texto }) {
  const [suena, setSuena] = apxState('');
  const tocar = lento => {
    if (suena) { apxCallar(); setSuena(''); return; }
    setSuena(lento ? 'lento' : 'normal');
    apxHablar(partes, lento, () => setSuena(''), () => { setSuena(''); sinVoz && sinVoz(); });
  };
  apxEffect(() => () => apxCallar(), []);
  if (voz === 'no') return null;
  return (
    <div className={'apx-escuchar' + (chico ? ' chico' : '')}>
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
      {listo && <div className="apx-acciones"><button type="button" autoFocus className="apx-btn apx-btn-fuerte" onClick={() => onListo({ primera: total - Object.keys(fallos).length, errores: Object.values(fallos).reduce((a, b) => a + b, 0), repasar: pares.filter(p => fallos[p.id]).map(p => ({ en: p.izq, nota: p.der })) })}>Continuar</button></div>}
    </div>
  );
}

// ── Piezas de una pregunta ─────────────────────────────────────────────────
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

function APXDevolucion({ q, r, estado, voz, sinVoz }) {
  const M = window.APMotor, bien = estado === 'bien', nota = q.tipo === 'elegir' && !bien && q.opciones[r] ? q.opciones[r].nota : '';
  const elegida = q.tipo === 'elegir' ? (q.hueco ? null : q.opciones[r]?.t) : q.tipo === 'ordenar' ? null : q.largo ? r : null;
  const completa = q.oracion || q.correcta;
  const mostrar = !bien || q.hueco || q.tipo === 'ordenar' || q.tipo === 'tocar';
  return (
    <div className={'apx-devolucion ' + (bien ? 'bien' : 'mal')}>
      <strong><APXIcono n={bien ? 'bien' : 'mal'} />{bien ? '¡Bien!' : 'Todavía no. Así va:'}</strong>
      {mostrar && <p className="apx-correcta" {...(q.idioma === 'es' && q.tipo === 'elegir' && !q.hueco && !q.audioAlFinal ? {} : { lang: 'en' })}>
        {!bien && elegida && (q.comparar || q.largo) ? M.comparar(completa, elegida).map((w, i) => <React.Fragment key={i}>{i ? ' ' : ''}{w.nuevo ? <mark><APXTal t={w.t} /></mark> : <APXTal t={w.t} />}</React.Fragment>) : <APXTal t={completa} />}
      </p>}
      {nota && <p><APXTal t={nota} /></p>}
      {q.explica && <p><APXTal t={q.explica} /></p>}
      {q.tambien && q.tambien.length > 0 && <p className="apx-tambien"><b>También se dice:</b> <span lang="en"><APXTal t={q.tambien.join(' · ')} /></span></p>}
      {bien && q.decir && <p className="apx-decila"><b>Ahora decila en voz alta.</b> <span>Escuchala y repetila las veces que querás. No se califica.</span></p>}
      {q.audioAlFinal && voz === 'si' && <APXEscuchar chico partes={q.audioAlFinal} voz={voz} sinVoz={sinVoz} texto="Oír cómo suena" />}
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
  const [r, setR] = apxState(null), [estado, setEstado] = apxState(''), [tapado, setTapado] = apxState(false), [verTexto, setVerTexto] = apxState(false);
  const [falladas, setFalladas] = apxState({}), [resueltas, setResueltas] = apxState([]);
  const titulo = apxRef(null), boton = apxRef(null);
  const q = cola[i], visto = estado === 'bien' || estado === 'mal', repaso = i >= ej.pasos.length;
  // Sin audio: en vez de oír, lee, tapa y responde con lo que recuerda.
  const leer = !!q.soloAudio && (sinAudio || voz === 'no'), esperando = (q.tapar || leer) && !tapado && !visto;
  const lleno = q.tipo === 'ordenar' ? (r || []).length === q.cuantas : q.tipo === 'escribir' ? !!M.clave(r) : r !== null;

  function comprobar() {
    if (visto || !lleno || esperando) return;
    const e = M.revisar(q, r);
    if (e === 'casi' || e === 'vacio') { setEstado(e); return; }
    apxCallar(); setEstado(e); apPlaySound(e === 'bien' ? 'correct' : 'wrong', sonido);
    if (e === 'bien') { const n = [...resueltas, q.id]; setResueltas(n); onAvance({ resueltas: n.length, primera: n.filter(id => !falladas[id]).length, errores: Object.values(falladas).reduce((a, b) => a + b, 0) }); }
    else { setFalladas({ ...falladas, [q.id]: (falladas[q.id] || 0) + 1 }); setCola([...cola, M.remezclar(q)]); }
  }
  function seguir() {
    apxCallar();
    if (i + 1 >= cola.length) {
      onListo({ primera: ej.pasos.length - Object.keys(falladas).length, errores: Object.values(falladas).reduce((a, b) => a + b, 0), repasar: ej.pasos.filter(p => falladas[p.id]).map(p => ({ en: p.oracion || p.correcta, nota: p.explica })) });
      return;
    }
    setI(i + 1); setR(null); setEstado(''); setTapado(false); setVerTexto(false);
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
      {repaso && <p className="apx-repaso">Repaso: esta la fallaste antes</p>}
      <p className="apx-consigna" ref={titulo} tabIndex={-1}><APXInstruccion nivel={ej.nivel} t={leer ? 'Leé, tapá y respondé' : q.consigna} /></p>
      {q.enunciado && <h3 className={'apx-enunciado' + (q.enunciado.length > 44 ? ' largo' : '')} {...apxEsIngles(q)}><APXInstruccion nivel={ej.nivel} t={q.enunciado} /></h3>}
      {q.audio && !leer && <APXEscuchar partes={q.audio} voz={voz} sinVoz={sinVoz} />}
      {q.dialogo && (verTexto || visto || voz === 'no' || sinAudio) && <div className="apx-chat" lang="en">{q.dialogo.map((p, k) => <p key={k}><b><APXTal t={p.quien} /></b><span><APXTal t={p.t} /></span></p>)}</div>}
      {q.dialogo && !verTexto && !visto && voz !== 'no' && !sinAudio && <button type="button" className="apx-enlace" onClick={() => setVerTexto(true)}>No puedo escuchar ahora: ver el texto</button>}
      {q.soloAudio && !leer && !visto && <button type="button" className="apx-enlace" onClick={() => { apxCallar(); setSinAudio(true); }}>No puedo escuchar ahora: leer</button>}
      {leer && !visto && <APXTexto q={{ texto: q.textoAudio, tapar: true }} tapado={tapado} setTapado={setTapado} />}
      {!(q.tapar && visto) && <APXTexto q={q} tapado={tapado} setTapado={setTapado} />}
      {!esperando && <>
        {q.tipo === 'elegir' && q.hueco && <APXHueco q={q}><span className={'apx-espacio' + (r !== null ? ' lleno' : '')}><APXTal t={r !== null ? q.opciones[r].t : ' '} /></span></APXHueco>}
        {q.tipo === 'elegir' && <APXElegir {...cuerpo} />}
        {q.tipo === 'ordenar' && <APXOrdenar {...cuerpo} />}
        {q.tipo === 'escribir' && <APXEscribir {...cuerpo} />}
        {q.tipo === 'tocar' && <APXTocar {...cuerpo} />}
      </>}
      <div role="status" aria-live="polite">
        {estado === 'casi' && <p className="apx-aviso casi">¡Casi! Revisá una letra y volvé a comprobar.</p>}
        {visto && <APXDevolucion q={q} r={r} estado={estado} voz={voz} sinVoz={sinVoz} />}
      </div>
      {!esperando && <div className="apx-acciones">
        {visto ? <button type="button" ref={boton} className="apx-btn apx-btn-fuerte" onClick={seguir}>Continuar</button>
          : <button type="button" className="apx-btn apx-btn-fuerte" disabled={!lleno} onClick={comprobar}>Comprobar</button>}
      </div>}
    </div>
  );
}

function APXFinal({ ej, fin, siguiente, onSiguiente, onRepetir, onVolver, avisoGuardado, volver }) {
  const perfecto = fin.primera === ej.total;
  return (
    <div className="apx-final">
      <span className="apx-sello" aria-hidden="true"><APXIcono n="bien" /></span>
      <h3>{perfecto ? '¡Perfecto!' : '¡Ejercicio completo!'}</h3>
      <p className="apx-marcador"><b>{fin.primera} / {ej.total}</b> <span>a la primera</span></p>
      {!perfecto && <p>Corregiste todas las que faltaban. Eso también cuenta.</p>}
      {avisoGuardado && <p className="apx-nota">{avisoGuardado}</p>}
      {fin.repasar.length > 0 && <div className="apx-repasar"><b>Para repasar</b><ul>{fin.repasar.map((x, i) => <li key={i}><span lang="en"><APXTal t={x.en} /></span>{x.nota && <small><APXTal t={x.nota} /></small>}</li>)}</ul></div>}
      <div className="apx-acciones">
        {siguiente && <button type="button" autoFocus className="apx-btn apx-btn-fuerte" onClick={onSiguiente}><span>Siguiente:</span>&nbsp;<APXTal t={siguiente} /></button>}
        <button type="button" className="apx-btn apx-btn-suave" onClick={onRepetir}>Repetir</button>
        <button type="button" className="apx-btn apx-btn-suave" onClick={onVolver}>{volver || 'Volver a la unidad'}</button>
      </div>
    </div>
  );
}

function APXJuego({ hacer, unidad, rotulo, sonido, siguiente, avisoGuardado, volver, onSiguiente, onCompleto, onParcial, onVolver }) {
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
        <div><b lang="en"><APXTal t={ej.titulo} /></b><small>{rotulo}</small></div>
        {ej.clase === 'pasos' && <span className="apx-cuenta">{hechas} / {ej.total}</span>}
      </header>
      {ej.clase === 'pasos' && <div className="apx-barra" role="progressbar" aria-valuemin="0" aria-valuemax={ej.total} aria-valuenow={hechas} aria-label="Avance"><i style={{ width: hechas / ej.total * 100 + '%' }} /></div>}
      {fin ? <APXFinal ej={ej} fin={fin} siguiente={siguiente} onSiguiente={onSiguiente} onRepetir={repetir} onVolver={onVolver} avisoGuardado={avisoGuardado} volver={volver} />
        : ej.clase === 'parear' ? <APXPareo key={vuelta} tablero={ej.tablero} nivel={ej.nivel} sonido={sonido} voz={voz} sinVoz={sinVoz} onListo={terminar} />
          : <APXPasos key={vuelta} ej={ej} sonido={sonido} voz={voz} sinVoz={sinVoz} sinAudio={sinAudio} setSinAudio={setSinAudio} onAvance={setAvance} onListo={terminar} />}
    </section>
  );
}
