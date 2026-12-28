/* global React, window */
(function ventasConapeRecruitRowV3(){
  'use strict';
  if (!window.React) return;

  const { useEffect, useRef, useState } = React;

  function text(v){ return String(v == null ? '' : v).trim(); }
  function upper(v){ return text(v).toUpperCase(); }
  function digits(v){ return text(v).replace(/\D/g, ''); }
  function technical(v, fallback){
    const safe = upper(v).replace(/[^A-Z0-9_]/g, '').slice(0, 64);
    return safe || fallback;
  }

  function visibleFor(p){
    const financing = upper(p?.financiamiento || p?.FINANCIAMIENTO);
    const etapa = upper(p?.etapa || p?.ETAPA);
    const codigo = text(p?.codigo || p?.codigo_estudiante || p?.CODIGO_ESTUDIANTE || p?.rec_m || p?.REC_M);
    const estadoVentas = typeof window.calcularEstadoEstudianteVentas === 'function'
      ? upper(window.calcularEstadoEstudianteVentas(p)?.estado)
      : '';
    if (financing !== 'CONAPE') return false;
    if (codigo || estadoVentas === 'MATRICULADO') return false;
    return !['CANCELADO','ACTIVO','MATRICULADO'].includes(etapa);
  }

  function actionLabel(p){
    const estadoConape = text(p?.estado_conape_raw || p?.estado_conape);
    return estadoConape ? 'Actualizar datos' : 'Registrar en CONAPE';
  }

  function liveBridge(){
    const bridge = window.CONAPE_PORTAL_BRIDGE_V3 || window.CONAPE_PORTAL_BRIDGE_C36;
    return bridge && typeof bridge.execute === 'function' ? bridge : null;
  }

  function failureMessage(r){
    const code = technical(r?.code || r?.error, 'UNKNOWN');
    const stage = technical(r?.stage || r?.error_stage, 'NO_DISPONIBLE');
    if (code === 'CAMPUS_BACKEND_UNAVAILABLE' && r?.campus_busy === true) {
      return `El Campus está ocupado, probá de nuevo en unos segundos.\nCódigo: ${code}\nEtapa: ${stage}`;
    }
    if (code === 'IDENTITY_MISMATCH') {
      return `La identidad devuelta por CONAPE no coincide con el prospecto del Campus. No se creó nada.\nCódigo: ${code}\nEtapa: ${stage}`;
    }
    if (code === 'FORM_MODE_UNKNOWN') {
      return `CONAPE no mostró una acción reconocible para este prospecto.\nCódigo: ${code}\nEtapa: ${stage}`;
    }
    if (code === 'DUPLICATE') {
      return `CONAPE indica que esta cédula ya está registrada.\nCódigo: ${code}\nEtapa: ${stage}`;
    }
    if (code === 'CONAPE_LOGIN_FAILED' || code === 'CONAPE_RECRUIT_BUTTON_NOT_FOUND') {
      return `No se pudo preparar Reclutar Prospectos en CONAPE.\nCódigo: ${code}\nEtapa: ${stage}`;
    }
    if (code === 'conape_bridge_unavailable'.toUpperCase()) {
      return `No se pudo conectar con el bridge CONAPE.\nCódigo: ${code}\nEtapa: ${stage}`;
    }
    const msg = text(r?.message);
    return `${msg || 'No se pudo completar el reclutamiento.'}\nCódigo: ${code}\nEtapa: ${stage}`;
  }

  function injectStyles(){
    if (document.getElementById('vx-conape-row-c35-style')) return;
    const style = document.createElement('style');
    style.id = 'vx-conape-row-c35-style';
    style.textContent = `
      .vx-c33-back{position:fixed;inset:0;z-index:1300;background:rgba(10,22,42,.52);display:flex;align-items:center;justify-content:center;padding:18px}
      .vx-c33-modal{width:min(920px,96vw);max-height:90vh;overflow:auto;background:#fff;border-radius:18px;box-shadow:0 22px 64px rgba(0,0,0,.28);font-family:Poppins,system-ui}
      .vx-c33-head{padding:20px 22px 14px;border-bottom:1px solid #e5eaf1;display:flex;justify-content:space-between;gap:16px;align-items:start}
      .vx-c33-title{font-size:18px;font-weight:700;color:#10233f}.vx-c33-sub{font-size:12px;color:#66758b;margin-top:4px}.vx-c33-x{border:0;background:transparent;font-size:24px;cursor:pointer;color:#607086}
      .vx-c33-body{padding:18px 22px}.vx-c33-banner{padding:11px 13px;border-radius:10px;background:#eef6ff;color:#174c7d;font-size:12px;margin-bottom:14px}.vx-c33-banner.err{background:#fff0f0;color:#9d2020}
      .vx-c33-foot{padding:14px 22px 20px;border-top:1px solid #e5eaf1;display:flex;justify-content:flex-end;gap:10px}.vx-c33-btn{border:0;border-radius:9px;padding:10px 14px;font:600 12px Poppins,system-ui;cursor:pointer}.vx-c33-btn.alt{background:#eef1f5;color:#2d3e56}.vx-c33-btn:disabled{opacity:.45;cursor:not-allowed}
      .vx-c35-rowbtn{border:1px solid #b7d5f5;background:#eef6ff;color:#0d5ea8;border-radius:8px;padding:6px 8px;font:700 10px Poppins,system-ui;line-height:1.05;white-space:nowrap;cursor:pointer}
      .vx-c35-rowbtn:hover{background:#dfeeff}.vx-c35-rowbtn:disabled{opacity:.45;cursor:not-allowed}
      .vx-c33-banner.err{white-space:pre-line}
      .vx-c35-working{display:flex;align-items:center;gap:10px;padding:14px 0}
      .vx-c35-spin{width:18px;height:18px;border:2px solid #c8d9eb;border-top-color:#0d5ea8;border-radius:50%;animation:vxConapeSpin .8s linear infinite;flex:0 0 auto}
      @keyframes vxConapeSpin{to{transform:rotate(360deg)}}
    `;
    document.head.appendChild(style);
  }

  function RecruitRowModal({ prospecto, onClose, onChanged, onToast }){
    const [state, setState] = useState('running');
    const [phase, setPhase] = useState('Validando Campus');
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');
    const alCerrar = useRef(null);
    const cerrar = () => { onClose(); if (alCerrar.current) alCerrar.current(); };

    useEffect(() => {
      let cancel = false;
      const timers = [];

      const resetAttemptUi = () => {
        setError('');
        setResult(null);
        setState('running');
        setPhase('Validando Campus');
      };

      resetAttemptUi();

      timers.push(setTimeout(() => !cancel && setPhase('Abriendo formulario de CONAPE'), 4000));
      timers.push(setTimeout(() => !cancel && setPhase('Ingresando cédula y esperando el formulario'), 8000));
      timers.push(setTimeout(() => !cancel && setPhase('Completando contactos y registrando en CONAPE'), 13000));

      (async () => {
        const cedula = digits(prospecto?.cedula || prospecto?.CEDULA);
        try {
          if (!cedula) throw new Error('El prospecto no tiene cédula válida.');
          const bridge = liveBridge();
          if (!bridge) throw new Error('El puente CONAPE V3 no está disponible.');

          const r = await bridge.execute(cedula);
          if (cancel) return;
          setResult(r || null);

          const code = technical(r?.code || r?.error, 'UNKNOWN');
          if (!r || !r.ok || !['CREATED','UPDATED'].includes(code)) {
            setError(failureMessage(r || {}));
            setState('error');
            return;
          }

          const estadoConape = text(r.estado_conape_raw || r.estado_conape || '');
          if (typeof window.ventasDashCacheClear === 'function') window.ventasDashCacheClear();
          // R74: la lista se refresca al cerrar la ventana; antes de eso la fila se
          // redibujaría sin el botón y esta ventana desaparecería sin mostrar el resultado.
          alCerrar.current = () => {
            onToast && onToast({ tipo:'ok', msg:code === 'UPDATED' ? 'Datos actualizados en CONAPE.' : 'Registrado en CONAPE.' });
            if (typeof onChanged === 'function') {
              onChanged({
                cedula,
                conape_estado:estadoConape || 'REGISTRADO',
                conape_accion:'Tocá «Actualizar CONAPE» para ver el avance',
                _conape_recruit_refresh:true,
              });
            }
          };
          setState('done');
          setPhase(code === 'UPDATED' ? 'Actualizado' : 'Confirmado');
        } catch (e) {
          if (cancel) return;
          setResult(null);
          setError(e?.message || 'No se pudo completar el reclutamiento.');
          setState('error');
        }
      })();

      return () => {
        cancel = true;
        timers.forEach(clearTimeout);
      };
    }, []);

    return (
      <div className="vx-c33-back" onMouseDown={e => { if (e.target === e.currentTarget && state !== 'running') cerrar(); }}>
        <div className="vx-c33-modal" role="dialog" aria-modal="true" aria-label="Registrar en CONAPE">
          <div className="vx-c33-head">
            <div>
              <div className="vx-c33-title">CONAPE</div>
              <div className="vx-c33-sub">Ingreso automático: cédula, teléfono, correo y un solo envío en CONAPE.</div>
            </div>
            <button className="vx-c33-x" aria-label="Cerrar" onClick={cerrar} disabled={state === 'running'}>×</button>
          </div>
          <div className="vx-c33-body">
            {state === 'running' ? <div className="vx-c35-working"><span className="vx-c35-spin"></span><div><b>Procesando en CONAPE…</b><br/><span>{phase}</span></div></div> : null}
            {state === 'done' ? <div className="vx-c33-banner">{technical(result?.code, '') === 'UPDATED' ? 'CONAPE confirmó la actualización.' : 'CONAPE confirmó el reclutamiento.'}</div> : null}
            {error ? <div className="vx-c33-banner err">{error}</div> : null}
          </div>
          <div className="vx-c33-foot">
            <button className="vx-c33-btn alt" onClick={cerrar} disabled={state === 'running'}>{state === 'running' ? 'Procesando…' : 'Cerrar'}</button>
          </div>
        </div>
      </div>
    );
  }

  function ConapeRecruitRowButtonC35({ prospecto, onChanged, onToast }){
    const [open, setOpen] = useState(false);
    if (!visibleFor(prospecto)) return null;
    return <React.Fragment>
      <button type="button" className="vx-c35-rowbtn" onClick={e => { e.stopPropagation(); setOpen(true); }}>{actionLabel(prospecto)}</button>
      {open ? <RecruitRowModal prospecto={prospecto} onClose={() => setOpen(false)} onChanged={onChanged} onToast={onToast} /> : null}
    </React.Fragment>;
  }

  injectStyles();
  window.ConapeRecruitRowButtonC35 = ConapeRecruitRowButtonC35;
})();
