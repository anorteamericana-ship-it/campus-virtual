/* global React, window, DecompressionStream, CompressionStream */
// R40 · Actualizar el padrón del TSE desde el panel. El .zip se abre en esta computadora:
// se ordena por cédula, se quita lo que no se usa y se manda por partes. El servidor revisa y cambia todo junto.
const PADRON_URL_TSE = 'https://www.tse.go.cr/descarga_padron.html';

async function padronPost(fn, payload = {}) {
  const res = await fetch(`${window.APPS_SCRIPT_URL}?fn=${encodeURIComponent(fn)}`, {
    method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ fn, token: window.getSessionToken ? window.getSessionToken() : '', ...payload }),
  });
  try { return JSON.parse(await res.text()); } catch (_) { return { ok: false, error: 'respuesta_no_json' }; }
}
function padronAviso(texto) { const e = new Error(texto); e.paraUsuario = true; return e; }

// Busca el PADRON*.TXT dentro del .zip sin cargar el .zip entero.
async function padronAbrirZip(file) {
  const cola = new DataView(await file.slice(Math.max(0, file.size - 66000)).arrayBuffer());
  let p = cola.byteLength - 22;
  while (p >= 0 && cola.getUint32(p, true) !== 0x06054b50) p--;
  if (p < 0) throw padronAviso('Ese archivo no es el .zip del TSE o quedó a medio descargar.');
  const n = cola.getUint16(p + 10, true), tam = cola.getUint32(p + 12, true), ini = cola.getUint32(p + 16, true);
  const dir = new DataView(await file.slice(ini, ini + tam).arrayBuffer());
  let mejor = null;
  for (let i = 0, q = 0; i < n && q + 46 <= dir.byteLength; i++) {
    if (dir.getUint32(q, true) !== 0x02014b50) break;
    const ln = dir.getUint16(q + 28, true), lx = dir.getUint16(q + 30, true), lc = dir.getUint16(q + 32, true), f = dir.getUint16(q + 14, true);
    const nombre = new TextDecoder().decode(new Uint8Array(dir.buffer, q + 46, ln));
    const e = { nombre, metodo: dir.getUint16(q + 10, true), comp: dir.getUint32(q + 20, true), real: dir.getUint32(q + 24, true), pos: dir.getUint32(q + 42, true),
      fecha: `${1980 + (f >> 9)}-${String((f >> 5) & 15).padStart(2, '0')}-${String(f & 31).padStart(2, '0')}` };
    if (/padron[^/]*\.txt$/i.test(nombre) && (!mejor || e.real > mejor.real)) mejor = e;
    q += 46 + ln + lx + lc;
  }
  if (!mejor) throw padronAviso('Ese .zip no trae el padrón. Descargá «Padrón completo» en la página del TSE.');
  if (mejor.metodo !== 8 && mejor.metodo !== 0) throw padronAviso('Ese .zip viene en un formato que el navegador no puede abrir.');
  const loc = new DataView(await file.slice(mejor.pos, mejor.pos + 30).arrayBuffer());
  const desde = mejor.pos + 30 + loc.getUint16(26, true) + loc.getUint16(28, true);
  const flujo = file.slice(desde, desde + mejor.comp).stream();
  return { ...mejor, flujo: mejor.metodo === 8 ? flujo.pipeThrough(new DecompressionStream('deflate-raw')) : flujo };
}

// Devuelve { conteo, partes } con las líneas compactas por prefijo: cedula,,,,,NOMBRE,APELLIDO1,APELLIDO2
async function padronLeer(zip, avance) {
  const lector = zip.flujo.getReader(), grupos = {};
  let deco = null, resto = '', leidos = 0, malas = 0, vueltas = 0;
  const linea = l => {
    if (!l.trim()) return;
    const c = l.split(','), ced = (c[0] || '').replace(/^\uFEFF/, '').trim();
    const nom = (c[5] || '').trim();
    if (c.length !== 8 || !/^\d{9}$/.test(ced) || !nom) { malas++; return; }
    (grupos[ced.slice(0, 3)] = grupos[ced.slice(0, 3)] || []).push(`${ced},,,,,${nom},${c[6].trim()},${c[7].trim()}`);
  };
  for (;;) {
    const { done, value } = await lector.read();
    if (done) break;
    if (!deco) {
      // El TSE ha usado las dos codificaciones: se prueba UTF-8 estricto con un trozo que tenga tildes o eñes.
      const alto = value.some(b => b > 127);
      if (alto) { try { new TextDecoder('utf-8', { fatal: true }).decode(value, { stream: true }); deco = new TextDecoder('utf-8'); } catch (_) { deco = new TextDecoder('windows-1252'); } }
    }
    leidos += value.length;
    const partes = (resto + (deco || new TextDecoder('windows-1252')).decode(value, { stream: !!deco })).split('\n');
    resto = partes.pop();
    for (const l of partes) linea(l);
    if (++vueltas % 40 === 0) { avance(Math.min(99, Math.round(leidos * 100 / zip.real))); await new Promise(r => setTimeout(r)); }
  }
  linea(resto);
  if (malas > 200) throw padronAviso('El archivo no tiene el formato de siempre del TSE. No se cambió nada.');
  const conteo = {}, partes = {};
  for (const p of Object.keys(grupos).sort()) {
    const g = grupos[p].sort(); delete grupos[p];
    const u = g.filter((l, i) => !i || l.slice(0, 9) !== g[i - 1].slice(0, 9));
    conteo[p] = u.length; partes[p] = u.join('\n');
  }
  return { conteo, partes, malas };
}

async function padronComprimir(texto) {
  const b = await new Response(new Blob([texto]).stream().pipeThrough(new CompressionStream('gzip'))).blob();
  return await new Promise((ok, mal) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = mal; r.readAsDataURL(b); });
}

async function padronSubir(lote, partes, avance) {
  const cola = Object.keys(partes), total = cola.length;
  let hechas = 0, falla = null;
  const obrero = async () => {
    while (cola.length && !falla) {
      const p = cola.shift(), gz = await padronComprimir(partes[p]);
      let r = null;
      for (let i = 0; i < 3 && !(r && r.ok); i++) {
        if (i) await new Promise(x => setTimeout(x, 3000 * i));
        try { r = await padronPost('padronActualizarParte', { lote, prefijo: p, gz }); } catch (_) { r = null; }
        if (r && r.error === 'padron_lote') break;
      }
      if (!r || !r.ok) { falla = padronAviso((r && r.mensaje) || 'Se cortó la conexión. El Campus sigue con el padrón anterior.'); return; }
      delete partes[p]; avance(Math.round(++hechas * 100 / total));
    }
  };
  await Promise.all([obrero(), obrero(), obrero()]);
  if (falla) throw falla;
}

async function padronTerminar(lote) {
  let r = null;
  for (let i = 0, fallos = 0; i < 12 && fallos < 3; i++) {
    try { r = await padronPost('padronActualizarCerrar', { lote }); } catch (_) { r = null; }
    if (r && r.ok && !r.pendientes) return r;
    if (!r || !r.ok) { fallos++; if (r && /^padron_(lote|faltan)$/.test(r.error)) break; await new Promise(x => setTimeout(x, 3000)); }
  }
  throw padronAviso((r && r.mensaje) || 'Falta terminar. Tocá «Terminar» para seguir donde quedó.');
}

function padronFecha(f) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(f || '');
  return m ? `${+m[3]} de ${['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'setiembre', 'octubre', 'noviembre', 'diciembre'][m[2] - 1]} de ${m[1]}` : 'fecha desconocida';
}
const padronMiles = n => String(n || 0).replace(/\B(?=(\d{3})+$)/g, ' ');

function PadronAdminPanel() {
  const [estado, setEstado] = React.useState(null);
  const [paso, setPaso] = React.useState(null);      // { texto, pct }
  const [msg, setMsg] = React.useState(null);        // { ok, texto }
  const entrada = React.useRef(null), caja = React.useRef(null);
  const cargar = async () => {
    try { const r = await padronPost('padronEstado'); setEstado(r && r.ok ? r : { error: true }); } catch (_) { setEstado({ error: true }); }
  };
  React.useEffect(() => {
    cargar();
    // En el celular la sección queda debajo del menú: se baja sola después de que la página termina de abrir.
    const t = setTimeout(() => { const c = caja.current; if (c && c.getBoundingClientRect().top > window.innerHeight * 0.6) c.scrollIntoView(); }, 500);
    return () => clearTimeout(t);
  }, []);
  React.useEffect(() => {
    if (!paso) return undefined;
    const f = e => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', f); return () => window.removeEventListener('beforeunload', f);
  }, [!!paso]);

  const correr = async tarea => {
    setMsg(null);
    try {
      const r = await tarea();
      setMsg({ ok: true, texto: `Listo. El Campus ya usa el padrón que el TSE publicó el ${padronFecha(r.fecha)}, con ${padronMiles(r.personas)} personas.` });
    } catch (e) {
      try { console.error('[Padrón]', e); } catch (_) {}
      setMsg({ ok: false, texto: e && e.paraUsuario ? e.message : 'No se pudo leer ese archivo. No se cambió nada.' });
    } finally { setPaso(null); cargar(); }
  };
  const elegir = ev => {
    const file = ev.target.files && ev.target.files[0]; ev.target.value = '';
    if (!file) return;
    correr(async () => {
      if (typeof DecompressionStream === 'undefined') throw padronAviso('Este navegador es muy viejo para abrir el archivo. Usá Chrome o Edge actualizado.');
      setPaso({ texto: 'Abriendo el archivo', pct: 0 });
      const zip = await padronAbrirZip(file);
      const { conteo, partes } = await padronLeer(zip, pct => setPaso({ texto: 'Leyendo y ordenando', pct }));
      setPaso({ texto: 'Revisando que venga completo', pct: 0 });
      const ini = await padronPost('padronActualizarIniciar', { fecha: zip.fecha, conteo });
      if (!ini || !ini.ok) throw padronAviso((ini && ini.mensaje) || 'El servidor no respondió. No se cambió nada.');
      await padronSubir(ini.lote, partes, pct => setPaso({ texto: 'Subiendo', pct }));
      setPaso({ texto: 'Cambiando el padrón viejo por el nuevo', pct: 100 });
      return await padronTerminar(ini.lote);
    });
  };
  const terminar = () => { setPaso({ texto: 'Terminando', pct: 100 }); correr(() => padronTerminar('')); };

  return (
    <div className="insedit-section-body" ref={caja} style={{ scrollMarginTop: 80 }}>
      <div className="insedit-section-title"><h2>Padrón del TSE</h2><p>De aquí sale el nombre cuando alguien escribe su cédula en la inscripción.</p></div>
      {!estado && <p>Consultando la fecha del padrón…</p>}
      {estado && estado.error && <div className="inline-alert warn"><span>No se pudo consultar la fecha del padrón. <button className="btn btn-secondary" onClick={cargar}>Reintentar</button></span></div>}
      {estado && !estado.error && (
        <div className={estado.vencido ? 'inline-alert warn' : 'inline-alert'}><span>
          <b>El Campus usa el padrón que el TSE publicó el {padronFecha(estado.fecha)}</b>{estado.dias != null ? ` (hace ${estado.dias} días)` : ''}.
          {estado.personas ? ` Tiene ${padronMiles(estado.personas)} personas.` : ''}{estado.vencido ? ' Ya toca actualizarlo.' : ''}
        </span></div>)}
      <ol style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7 }}>
        <li>Entrá a la <a href={PADRON_URL_TSE} target="_blank" rel="noopener noreferrer">página del TSE</a> y tocá «Descargar» en «Padrón completo».</li>
        <li>Tocá «Actualizar padrón» y elegí ese archivo .zip, sin descomprimirlo.</li>
        <li>Dejá esta página abierta hasta que diga «Listo». Mientras tanto el Campus sigue funcionando con el padrón anterior.</li>
      </ol>
      <input ref={entrada} type="file" accept=".zip" onChange={elegir} style={{ display: 'none' }} data-padron-archivo />
      <div>
        {estado && estado.limpieza_pendiente
          ? <button className="btn btn-primary" disabled={!!paso} onClick={terminar}>Terminar</button>
          : <button className="btn btn-primary" disabled={!!paso || !estado || estado.error} onClick={() => entrada.current.click()}>{paso ? 'Actualizando…' : 'Actualizar padrón'}</button>}
      </div>
      {paso && <div role="status" aria-live="polite"><p style={{ margin: '0 0 6px' }}>{paso.texto}… {paso.pct ? `${paso.pct} %` : ''}</p><progress max="100" value={paso.pct} style={{ width: '100%' }} /></div>}
      {msg && <div className={msg.ok ? 'inline-alert' : 'inline-alert warn'} role="alert"><span>{msg.texto}</span></div>}
      <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-3)' }}>El padrón solo trae a quienes pueden votar: los menores de edad y las personas con DIMEX o pasaporte no aparecen.</p>
    </div>
  );
}
Object.assign(window, { PadronAdminPanel });
