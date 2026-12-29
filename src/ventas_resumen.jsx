/* global React, window */
/* ============================================================================
   VENTAS — Rediseño del encabezado del panel (Fase 3)
     · MiEmbudo  — etapas clickeables que filtran la tabla
     · MisGrupos — grupos con cupo abierto (sin datos de otros vendedores)
   + FiltroChip (chip "Mostrando: …" arriba de la tabla) y skeletons.
   Se dirige al vendedor en 2da persona. Cero comparativas con otros.
   ============================================================================ */

// ── SECCIÓN 2 · MI EMBUDO (etapas clickeables) ─────────────────────────────
function MiEmbudo({ embudo, etapaActiva, onPick }) {
  const map = {};
  (embudo || []).forEach(e => { map[e.etapa] = e.count; });
  const filas = window.EMBUDO_ETAPAS.map(e => ({ ...e, count: map[e.key] || 0 })).filter(e => !e.solo_si_hay || e.count);
  const max = Math.max(1, ...filas.map(e => e.count));

  return (
    <div className="vx-emb">
      {filas.map(e => {
        const activa = etapaActiva === e.key;
        const w = e.count ? Math.max(8, Math.round((e.count / max) * 100)) : 0;
        return (
          <button
            key={e.key}
            type="button"
            className={`vx-emb-row${activa ? ' active' : ''}`}
            aria-pressed={activa}
            onClick={() => onPick(e.key)}
          >
            <span className="vx-emb-bullet" style={{ background: e.color, borderColor: e.color }} />
            <span className="vx-emb-name">
              <span className="vx-emb-label">{e.label}</span>
              {e.decay ? <span className="vx-emb-tag decay">sale a los 7 días de matricular</span> : null}
            </span>
            <span className="vx-emb-track">
              <span className="vx-emb-bar" style={{ width: w + '%', background: e.color }} />
            </span>
            <span className="vx-emb-count">{e.count}</span>
            <span className="vx-emb-chev" aria-hidden="true">
              {activa ? '×' : '›'}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ── SECCIÓN 3 · MIS GRUPOS DISPONIBLES ─────────────────────────────────────
// Solo código, fecha y modalidad. NUNCA matriculados/cupo de otros vendedores.
function MisGrupos({ grupos }) {
  if (!grupos || !grupos.length) {
    return <div className="vx-grp-empty">No hay grupos con cupo abierto por ahora.</div>;
  }
  return (
    <div className="vx-grp">
      {grupos.map((g, i) => {
        const horario = window.formatHorarioGrupo(g);
        const countdown = window.diasParaIniciar(g.fecha_inicio);
        const iniciado = countdown === 'Curso iniciado';
        const hoy = countdown === 'Inicia hoy';
        const tone = iniciado ? 'done' : hoy ? 'today' : 'soon';
        return (
          <div key={g.codigo || i} className="vx-grpc">
            <div className="vx-grpc-main">
              <div className="vx-grpc-horario">{horario || g.codigo}</div>
              <div className="vx-grpc-inicio">INICIO: {window.fmtFechaLarga(g.fecha_inicio) || '—'}</div>
              <div className="vx-grpc-code">{g.codigo}</div>
            </div>
            {countdown ? <span className={`vx-grpc-count vx-grpc-count-${tone}`}>{countdown}</span> : null}
          </div>
        );
      })}
    </div>
  );
}

// ── CHIP DE FILTRO ACTIVO (arriba de la tabla) ─────────────────────────────
function FiltroChip({ etapa, onClear }) {
  if (!etapa) return null;
  const e = window.ETAPA_MAP[etapa] || { label: etapa };
  return (
    <div className="vx-chip-row">
      <span className="vx-chip">
        <span className="vx-chip-dot" style={{ background: e.color || 'var(--v-navy)' }} />
        Mostrando: <b>{e.label}</b>
        <button className="vx-chip-x" onClick={onClear} aria-label="Quitar filtro" title="Quitar filtro">×</button>
      </span>
    </div>
  );
}

// ── SKELETONS del encabezado ───────────────────────────────────────────────
function ResumenSkeleton() {
  return (
    <React.Fragment>
      <div className="vx-sec">
        <div className="vx-sec-h">Mis matrículas</div>
        <div className="vx-sk" style={{ height: 200, borderRadius: 16 }} />
      </div>
      <div className="vx-sec">
        <div className="vx-sec-h">Mi embudo</div>
        <div className="vx-sk" style={{ height: 360, borderRadius: 16 }} />
      </div>
      <div className="vx-sec">
        <div className="vx-sec-h">Grupos Disponibles</div>
        <div className="vx-sk" style={{ height: 120, borderRadius: 16 }} />
      </div>
    </React.Fragment>
  );
}

Object.assign(window, { MiEmbudo, MisGrupos, FiltroChip, ResumenSkeleton });
