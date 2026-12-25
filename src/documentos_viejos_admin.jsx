/* global React, window */
// R50 · Cerrar los documentos personales viejos que quedaron con enlace abierto (solo superadmin).
// El servidor tiene la lista fija y trabaja por tandas; aquí solo se pide y se muestra el avance.
const DOCV_TIPOS = { identidad: 'cédula o título', comprobante: 'comprobante de pago', inscripcion: 'hoja de inscripción', matricula: 'matrícula firmada', extra: 'documento extra' };

async function docvPost(payload) {
  const res = await fetch(`${window.APPS_SCRIPT_URL}?fn=r50DocumentosViejos`, {
    method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ fn: 'r50DocumentosViejos', token: window.getSessionToken ? window.getSessionToken() : '', ...payload }),
  });
  try { return JSON.parse(await res.text()); } catch (_) { return { ok: false }; }
}

// Repetir una tanda no hace daño: el servidor solo toca lo que falta.
async function docvRecorrer(accion, avance) {
  const t = { total: 0, abiertos: 0, privados: 0, cambiados: 0, por_reabrir: 0, problemas: [] };
  for (let desde = 0; ;) {
    let r = null;
    for (let i = 0; i < 3 && !(r && r.ok); i++) {
      if (i) await new Promise(x => setTimeout(x, 3000 * i));
      try { r = await docvPost({ accion, desde }); } catch (_) { r = null; }
    }
    if (!r || !r.ok || !(r.siguiente > desde)) throw new Error((r && r.mensaje) || 'Se cortó la conexión. Lo que ya estaba hecho queda guardado; tocá «Revisar» para ver cómo quedó.');
    for (const k of ['abiertos', 'privados', 'cambiados']) t[k] += Number(r[k] || 0);
    t.problemas.push(...(r.problemas || [])); t.total = r.total; t.por_reabrir = r.por_reabrir || 0;
    desde = r.siguiente; avance(Math.round(desde * 100 / r.total));
    if (r.terminado) return t;
  }
}

function DocumentosViejosPanel() {
  const [estado, setEstado] = React.useState(null);
  const [pct, setPct] = React.useState(-1);
  const [pregunta, setPregunta] = React.useState('');
  const [msg, setMsg] = React.useState(null);
  const ocupado = pct >= 0;
  const correr = async accion => {
    setPregunta(''); setMsg(null); setPct(0);
    try {
      const t = await docvRecorrer(accion, setPct);
      setEstado(t);
      if (accion !== 'revisar') setMsg({ ok: !t.problemas.length, texto: accion === 'cerrar' ? `Se cerraron ${t.cambiados} documentos.` : `Se volvieron a abrir ${t.cambiados} documentos.` });
    } catch (e) { setEstado(null); setMsg({ ok: false, texto: e.message }); }
    finally { setPct(-1); }
  };
  return (
    <div className="insedit-section-body">
      <div className="insedit-section-title"><h2>Documentos viejos con enlace abierto</h2><p>Cédulas, títulos, comprobantes, inscripciones y matrículas de antes, que cualquiera con el enlace puede ver.</p></div>
      <p style={{ margin: 0 }}>Al cerrarlos, el enlace viejo deja de servir y siguen abriendo desde el Campus. No se borra ni se mueve ningún archivo. Las proformas y las fotos de perfil no se tocan.</p>
      {estado && <div className={estado.abiertos || estado.problemas.length ? 'inline-alert warn' : 'inline-alert'} data-docv-estado><span>
        <b>{estado.abiertos ? `${estado.abiertos} abiertos` : 'Ninguno abierto'}</b> y {estado.privados} cerrados, de {estado.total}.
        {estado.problemas.length ? ` No se pudo con ${estado.problemas.length}: ${estado.problemas.map(p => `n.º ${p.numero} (${DOCV_TIPOS[p.tipo] || p.tipo})`).join(', ')}.` : ''}
      </span></div>}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button className="btn btn-secondary" disabled={ocupado} onClick={() => correr('revisar')}>Revisar</button>
        {estado && estado.abiertos > 0 && <button className="btn btn-primary" disabled={ocupado} onClick={() => setPregunta('cerrar')}>Cerrar los {estado.abiertos}</button>}
        {estado && estado.por_reabrir > 0 && <button className="btn btn-ghost" disabled={ocupado} onClick={() => setPregunta('reabrir')}>Volver atrás</button>}
      </div>
      {pregunta && <div className="inline-alert warn" role="alert"><span>
        {pregunta === 'cerrar' ? `¿Cerrar los ${estado.abiertos} documentos? ` : `¿Volver a dejar con enlace abierto los ${estado.por_reabrir} que se cerraron aquí? `}
        <button className="btn btn-primary" onClick={() => correr(pregunta)}>Sí, seguir</button>{' '}
        <button className="btn btn-ghost" onClick={() => setPregunta('')}>No</button>
      </span></div>}
      {ocupado && <div role="status" aria-live="polite"><p style={{ margin: '0 0 6px' }}>Trabajando… {pct} %. Dejá esta página abierta.</p><progress max="100" value={pct} style={{ width: '100%' }} /></div>}
      {msg && <div className={msg.ok ? 'inline-alert' : 'inline-alert warn'} role="alert"><span>{msg.texto}</span></div>}
    </div>
  );
}
Object.assign(window, { DocumentosViejosPanel, docvRecorrer });
