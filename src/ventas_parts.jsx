/* global React, ReactDOM, window, ETAPA_MAP, FIN_MAP, PROG_MAP, fmtTelV, waLink, diasDesde */
/* ============================================================================
   VENTAS — Componentes presentacionales
   Badges, tarjetas del teléfono, toast, lightbox y bloques reutilizables del
   drawer (docs, timeline). La tabla y los filtros están en ventas_sortable_table.
   ============================================================================ */

// ── ICONOS ─────────────────────────────────────────────────────────────────
const VI = {
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  wa: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z',
  close: 'M18 6L6 18M6 6l12 12',
  copy: 'M9 9h10v10H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
  check: 'M20 6L9 17l-5-5',
  alert: 'M12 9v4M12 17h.01M10.3 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.7 3.86a2 2 0 0 0-3.4 0z',
  eye: 'M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  dots: 'M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM12 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM12 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  upload: 'M12 16V4M7 9l5-5 5 5M5 20h14',
  mail: 'M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM3 6l9 7 9-7',
  phone: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  doc: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6',
  arrow: 'M5 12h14M13 5l7 7-7 7',
  pin: 'M12 22s7-7.16 7-12a7 7 0 1 0-14 0c0 4.84 7 12 7 12zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
};
function Vico({ d, size = 16, sw = 2, fill = 'none' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={fill === 'none' ? 'currentColor' : 'none'} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      {String(d).split('|').map((p, i) => <path key={i} d={p} />)}
    </svg>
  );
}
const hexA = (hex, a) => {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  return `rgba(${(n>>16)&255},${(n>>8)&255},${n&255},${a})`;
};

// ── BADGES ───────────────────────────────────────────────────────────────
function EtapaBadge({ etapa }) {
  const e = ETAPA_MAP[etapa] || { label: etapa, color: '#94a3b8' };
  return (
    <span className="vx-badge" style={{ background: hexA(e.color, 0.15), color: e.color }}>
      <span className="vx-bdot" /> {e.label}
    </span>
  );
}
function FinBadge({ financiamiento }) {
  const f = FIN_MAP[financiamiento] || { label: financiamiento, tone: 'amber' };
  return <span className={`vx-fin ${f.tone}`}>{f.label}</span>;
}
// ── ESTADO DEL ESTUDIANTE (VENTAS-DASHBOARD-002) ─────────────────────────
// Franja/badge ancho que DOMINA visualmente la columna "Estado": color fuerte +
// palabra clara (no depende solo del color). Reemplaza a "Prioridad" en la lista.
function EstadoBadge({ est, block }) {
  const e = est || { estado: 'SEGUIMIENTO', color: 'rojo', razon: '' };
  return (
    <span className={`vx-estado vx-estado-${e.color}${block ? ' vx-estado-block' : ''}`} title={e.razon || e.estado}>
      <span className="vx-estado-dot" /> {e.estado}
    </span>
  );
}
const progLabel = p => (PROG_MAP[p] || { label: p }).label;

// ── FILA DE WHATSAPP ────────────────────────────────────────────────────────
function WaLink({ tel, children, className }) {
  const url = waLink(tel, 'Hola, le escribo de Academia Norteamericana.');
  if (!url) return null;   // R74: sin número no hay botón
  return (
    <a className={className} href={url} target="_blank" rel="noopener"
       onClick={e => e.stopPropagation()} title="Abrir WhatsApp" aria-label="Abrir WhatsApp">
      {children}
    </a>
  );
}

// ── TARJETAS (mobile) ───────────────────────────────────────────────────────
function ProspectoCards({ lista, onOpen, onChanged, onToast }) {
  return (
    <div className="vx-cards">
      {lista.map((p, i) => {
        const dias = diasDesde(p.fecha_registro);
        const est = window.calcularEstadoEstudianteVentas(p);
        const ESTADO_BORDE = { rojo: '#DA291C', amarillo: '#C67100', verde: '#10b981' };
        return (
          <div key={p.cedula || p.id || i} className="vx-card" style={{ borderLeftColor: ESTADO_BORDE[est.color] || '#002F6C' }} onClick={() => onOpen(p)}>
            <div className="vx-card-top">
              <div>
                <div className="vx-card-name">{p.nombre}</div>
                <div className="vx-card-ced">{p.cedula}</div>
              </div>
              <EstadoBadge est={est} />
            </div>
            <div className="vx-card-meta">
              <EtapaBadge etapa={p.etapa} />
              <FinBadge financiamiento={p.financiamiento} />
              <span className="vx-td-prog">{progLabel(p.programa)}</span>
              {p.grupo_tentativo ? <span className="vx-td-grupo">{p.grupo_tentativo}</span> : null}
              {p.conape_estado ? <span className="vx-badge">CONAPE · {p.conape_estado}</span> : null}
            </div>
            {p.conape_accion ? <div style={{fontSize:12,fontWeight:p.conape_alerta?700:600,color:p.conape_alerta?'#A91E16':'var(--v-ink-2)',marginTop:6}}>{p.conape_accion}</div> : null}
            <div className="vx-card-foot">
              <span className="vx-td-dias">{dias != null ? <><b>{dias}</b> día{dias === 1 ? '' : 's'}</> : '—'}</span>
              <span onClick={e => e.stopPropagation()}><window.VentasBotonConape p={p} onChanged={onChanged} onToast={onToast} /></span>
              <span className="vx-tel">
                {fmtTelV(p.whatsapp || p.telefono)}
                <WaLink tel={p.whatsapp || p.telefono} className="vx-wa-mini"><Vico d={VI.wa} size={16} fill="currentColor" /></WaLink>
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── TOAST ────────────────────────────────────────────────────────────────
function VToast({ toast }) {
  if (!toast) return null;
  return ReactDOM.createPortal((
    <div className={`vx-toast ${toast.tipo}`}>
      <Vico d={toast.tipo === 'ok' ? VI.check : VI.alert} size={16} />
      <span>{toast.msg}</span>
    </div>
  ), document.body);
}

// ── LIGHTBOX ───────────────────────────────────────────────────────────────
function Lightbox({ src, caption, onClose }) {
  if (!src) return null;
  return ReactDOM.createPortal((
    <div className="vx-lightbox" onClick={onClose}>
      <button className="vx-lightbox-x" onClick={onClose}>×</button>
      <img src={src} alt={caption || ''} onClick={e => e.stopPropagation()} />
      {caption ? <div className="vx-lightbox-cap">{caption}</div> : null}
    </div>
  ), document.body);
}

// ── BLOQUE DE DOCUMENTOS (3 fotos) ──────────────────────────────────────────
// R50 · Cédula y título se piden al servidor con la sesión. Las inscripciones viejas solo
// guardaron la dirección de la foto: de ahí sale el identificador, nunca se abre ese enlace.
function vxExtractDriveId(url) {
  const m = String(url || '').match(/(?:[?&]id=|\/d\/)([\w-]+)/);
  return m ? m[1] : '';
}
// Solo para los datos de ejemplo, que traen la imagen adentro.
function VxDocPhoto({ src, cap, onView }) {
  return (
    <div className="vx-doc" onClick={() => onView(src, cap)}>
      <img src={src} alt={cap} />
      <div className="vx-doc-cap">{cap}</div>
    </div>
  );
}

function VxPrivateDocPreview({ cedula, tipo, fileId, cap, onViewPrivate }) {
  const [state, setState] = React.useState({ status:'loading', url:'', mime:'' });

  React.useEffect(() => {
    let active = true;
    let objectUrl = '';
    const ced = String(cedula || '').trim();
    const kind = String(tipo || '').trim().toUpperCase();
    const id = String(fileId || '').trim();

    if (!ced || !kind || !id || typeof window.descargarDocumentoProspectoPrivado !== 'function') {
      setState({ status:'error', url:'', mime:'' });
      return () => {};
    }

    setState({ status:'loading', url:'', mime:'' });
    (async () => {
      try {
        const r = await window.descargarDocumentoProspectoPrivado(ced, kind, id);
        if (!active) return;
        if (!r?.ok || !r.blob) {
          setState({ status:'error', url:'', mime:'' });
          return;
        }
        const mime = String(r.mime_type || '').toLowerCase();
        if (/^image\/(jpeg|png|gif|webp)$/i.test(mime)) {
          objectUrl = URL.createObjectURL(r.blob);
          setState({ status:'ready', url:objectUrl, mime });
        } else {
          setState({ status:'ready-no-thumb', url:'', mime });
        }
      } catch (_) {
        if (active) setState({ status:'error', url:'', mime:'' });
      }
    })();

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [cedula, tipo, fileId]);

  return (
    <button
      type="button"
      className="vx-doc-empty"
      data-private-document="true"
      onClick={() => onViewPrivate && onViewPrivate(tipo, fileId, cap)}
      style={{ width:'100%', cursor:'pointer', font:'inherit', overflow:'hidden', padding:0 }}
      title={'Abrir ' + cap}
    >
      {state.url ? (
        <div style={{ height:128, background:'#f8fafc', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden' }}>
          <img src={state.url} alt={cap} style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }} />
        </div>
      ) : (
        <div className="vx-doc-ph">
          {state.status === 'loading' ? 'Cargando vista…' : 'Abrir documento'}
        </div>
      )}
      <div className="vx-doc-cap" style={{ margin:'8px 8px 5px' }}>{cap}</div>
      <div style={{ fontSize:11, color:'var(--v-ink-3)', textAlign:'center', lineHeight:1.35, padding:'0 8px 10px' }}>
        {state.status === 'error' ? 'Vista previa no disponible · abrir documento' : 'Documento privado disponible'}
      </div>
    </button>
  );
}

function DocsBlock({ detalle, onView, onViewPrivate }) {
  const docs = [
    ['foto_ced_frente', 'Cédula · frente'],
    ['foto_ced_dorso',  'Cédula · dorso'],
    ['foto_titulo',     'Título'],
  ];
  const privateKeysByLegacy = {
    foto_ced_frente: ['ced_frente_file_id','doc_identidad_file_id'],
    foto_ced_dorso:  ['ced_dorso_file_id','doc_identidad_file_id'],
    foto_titulo:     ['titulo_file_id'],
  };
  const privateTypeByLegacy = {
    foto_ced_frente: 'CED_FRENTE',
    foto_ced_dorso: 'CED_DORSO',
    foto_titulo: 'TITULO',
  };
  return (
    <div className="vx-docs">
      {docs.map(([key, cap]) => {
        const src = detalle[key];
        const privateKeys = privateKeysByLegacy[key] || [];
        const privateFileId = privateKeys.map(k => String(detalle[k] || '').trim()).find(Boolean) || vxExtractDriveId(src);
        if (/^data:image\//.test(String(src || ''))) {
          return <VxDocPhoto key={key} src={src} cap={cap} onView={onView} />;
        }
        if (privateFileId) {
          return (
            <VxPrivateDocPreview
              key={key}
              cedula={detalle.cedula || detalle.CEDULA || ''}
              tipo={privateTypeByLegacy[key]}
              fileId={privateFileId}
              cap={cap}
              onViewPrivate={onViewPrivate}
            />
          );
        }
        return (
          <div key={key} className="vx-doc-empty">
            <div className="vx-doc-ph">No registrado</div>
            <div className="vx-doc-cap" style={{ marginBottom: 6 }}>{cap}</div>
            <div style={{ fontSize:11, color:'var(--v-ink-3)', textAlign:'center', lineHeight:1.35 }}>
              Pedí la corrección a Administración.
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── TIMELINE CONAPE ──────────────────────────────────────────────────────────
function ConapeTimeline({ eventos }) {
  if (!eventos || !eventos.length) {
    return <div style={{ fontSize: 12.5, color: 'var(--v-ink-3)', fontStyle: 'italic' }}>Sin eventos de CONAPE registrados todavía.</div>;
  }
  return (
    <div className="vx-tl">
      {eventos.map((ev, i) => (
        <div key={i} className="vx-tl-item">
          <div className="vx-tl-date">{window.fmtFechaCorta(ev.fecha)}</div>
          <div className="vx-tl-title">{ev.titulo}</div>
          {ev.detalle ? <div className="vx-tl-detail">{ev.detalle}</div> : null}
        </div>
      ))}
    </div>
  );
}

Object.assign(window, {
  VI, Vico, hexA,
  EtapaBadge, FinBadge, progLabel, EstadoBadge,
  WaLink, ProspectoCards,
  VToast, Lightbox, DocsBlock, ConapeTimeline,
});
