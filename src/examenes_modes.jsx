// CAMPUS_F98_4_M_20260625_ENVIO_NOTA_DOCENTE_FEEDBACK_OBLIGATORIO
// CALGRUPO_F51_20260617_INDICE_MAESTRO_CAMPUS_UI
// CALGRUPO_F50_20260617_CIERRE_TECNICO_EXAMENES_UI
// CALGRUPO_F49_20260617_CHECKLIST_QA_FINAL_EXAMENES_UI
// CALGRUPO_F48_20260617_CENTRO_DIAGNOSTICO_EXAMENES_UI
// CALGRUPO_F47_20260617_SENALES_ANTIFRAUDE_EXAMENES_UI
/* global React, NIVEL_TEMA, CATALOGO,
   ExamShell, examQuestions, evalQuestion, getMatchVal */
// ──────────────────────────────────────────────────────────────────────────
// examenes_modes.jsx — Estudiante / Profesor / Administrador + barra de
// CALGRUPO_F44_20260617_REVISION_OFICIAL_EXAMENES_MIS_NOTAS_UI
// CALGRUPO_F45_20260617_BANDEJA_REVISION_DOCENTE_ADMIN_UI
// CALGRUPO_F46_20260617_BITACORA_VISUAL_EXAMENES_UI
// control (auditoría). Maqueta interactiva, sin backend, sin guardar notas.
// ──────────────────────────────────────────────────────────────────────────
const { useState, useMemo, useCallback, useEffect } = React;

// Valor compacto del examen según plan (para la grilla).
function planValor(pp, plan) {
  if (!pp) return '—';
  if (plan === 'con_ina') return `${pp.con_ina}% (CON INA)`;
  if (plan === 'sin_ina') return `${pp.sin_ina}% (SIN INA)`;
  return `${pp.con_ina}% / ${pp.sin_ina}%`;
}

// ════════════════════════════════════════════════════════════════════════
// MODAL guion de audio (solo profesor/admin/preview)
// ════════════════════════════════════════════════════════════════════════
function ScriptModal({ section, exam, onClose }) {
  if (!section) return null;
  const lines = (exam.audioScript && exam.audioScript[section]) || [];
  return (
    <div className="exov" onClick={onClose}>
      <div className="exov-card" onClick={e=>e.stopPropagation()}>
        <div className="exov-h">
          <h3>Guion de audio · Sección {section}</h3>
          <span className="exov-tag">solo docente</span>
          <button className="exov-x" onClick={onClose}>✕</button>
        </div>
        <div className="exov-body">
          {lines.map(([who, t], i) => (
            <p key={i} className="exov-line">{who && <b>{who}:</b>} {t}</p>
          ))}
        </div>
        <div className="exov-foot">El guion nunca es visible para el estudiante durante el examen oficial.</div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════
// ESTUDIANTE
// ════════════════════════════════════════════════════════════════════════
// Resuelve el examen real asignado (o null si no hay contenido).
function examIdDe(nivel, test, opcion) {
  const lec = test === 'TEST1' ? 'L18' : 'L32';
  return `${nivel}_WRITTEN_${lec}_${test}_${opcion}`;
}
function getExam(nivel, test, opcion) {
  return (window.EXAMS || {})[examIdDe(nivel, test, opcion)] || null;
}

// CALGRUPO_F43_20260617_EXAMENES_ESTUDIANTE_QA_AUTOSAVE_TIMER
// El servidor manda la hora de dos formas: con zona («…Z») o como hora de Costa Rica (UTC-6) sin zona.
// La hora o la zona del celular del estudiante nunca entran en la cuenta.
function examParseServerMs(v) {
  const s = String(v || '').trim();
  if (!s) return 0;
  const m = s.match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})[ T](\d{1,2}):(\d{2})(?::(\d{2}))?$/);
  if (m) return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]) + 6, Number(m[5]), Number(m[6] || 0));
  const t = Date.parse(s);
  return Number.isFinite(t) ? t : 0;
}
function examFormatClock(sec) {
  const n = Math.max(0, Number(sec) || 0);
  const h = Math.floor(n / 3600);
  const m = Math.floor((n % 3600) / 60);
  const s = n % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

function examStudentSafeUserError(raw, fallback, context) {
  const detail = String(raw == null ? '' : raw).trim();
  if (detail) console.warn(`[CS21A210AY][StudentMode][${context || 'unknown'}]`, detail);
  return fallback;
}

// CALGRUPO_F27_20260617_STUDENTMODE_INTENTO_REAL_BACKEND
function StudentMode({ shell, density, nivel='I2', test='TEST1', opcion, plan, examOverride, assignment, backend }) {
  // El sistema YA decidió qué examen le toca (no lo escoge). En F27 se
  // prefiere el payload público recibido desde Apps Script; si no existe,
  // se usa el banco local solo como respaldo visual controlado.
  const model=examOverride||getExam(nivel,test,opcion);
  const english=model?.item_schema_version==='F111_WRITTEN_V2';
  const exam=useMemo(()=>model&&backend&&model.dialog_blank_schema!=='ordered_v2'?{...model,dialogBlankLegacy:true}:model,[model,!!backend]);
  const tema = NIVEL_TEMA[nivel] || NIVEL_TEMA['I2'];
  const initialAttemptStatus = String((backend && backend.initialStatus) || '').toUpperCase();
  const [stage, setStage] = useState(
    initialAttemptStatus === 'SUBMITTED' || initialAttemptStatus === 'REVIEWED'
      ? 'sent'
      : ((backend && backend.attemptId) ? 'taking' : 'lobby')
  ); // lobby | taking | sent
  const [answers, setAnswers] = useState(backend && backend.initialAnswers ? backend.initialAnswers : {});
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');
  // A successful written attempt can require a separate R57 cycle sync.
  // Do not mislabel it as an unsent exam or expose server internals.
  const [reposicionSyncPending, setReposicionSyncPending] = useState(false);
  const [sending, setSending] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [missingWarningShown, setMissingWarningShown] = useState(false);

  // Regla oficial: el intento escrito dura 90 minutos desde STARTED_AT.
  const timeLimitMin = Number((backend && backend.timeLimitMin) || (assignment && assignment.TIME_LIMIT_MIN) || 90) || 90;
  const limitSec = timeLimitMin > 0 ? timeLimitMin * 60 : 0;
  const startedAtText = (backend && backend.startedAt) || '';
  const attemptKey = (backend && backend.attemptId) || '';
  const seedLeft = backend && typeof backend.remainingSec === 'number' ? backend.remainingSec : null;
  const serverClock = !!(attemptKey && backend && typeof backend.onHeartbeat === 'function');
  // Reloj: segundos que faltan según el servidor, menos lo que pasó desde que los dijo.
  const clockRef = React.useRef({ left:null, perf:0, date:0, synced:false });
  const syncClock = useCallback((left, synced) => {
    clockRef.current = { left:left == null ? null : Math.max(0, Number(left) || 0), perf:performance.now(), date:Date.now(), synced:!!synced };
  }, []);
  const leftNow = useCallback(() => {
    const c = clockRef.current;
    if (c.left == null) return null;
    return Math.max(0, Math.round(c.left - Math.max(performance.now() - c.perf, Date.now() - c.date) / 1000));
  }, []);
  const elapsedNow = useCallback(() => { const left = leftNow(); return left == null ? 0 : Math.max(0, limitSec - left); }, [leftNow, limitSec]);
  const [timeLeftSec, setTimeLeftSec] = useState(null);

  const answersRef = React.useRef(answers);
  const dirtyRef = React.useRef(false);
  const savingRef = React.useRef(false);
  const sendingRef = React.useRef(false);
  const lastSavedJsonRef = React.useRef(JSON.stringify(answers || {}));
  const autoSubmitRef = React.useRef(false);
  const retryRef = React.useRef({ at:0, wait:0 });
  const leaveJsonRef = React.useRef('');

  useEffect(() => { answersRef.current = answers; }, [answers]);
  useEffect(() => { savingRef.current = saving; }, [saving]);
  useEffect(() => { sendingRef.current = sending; }, [sending]);

  const onAnswer = useCallback((id, v) => {
    setAnswers(a => {
      const next = Object.assign({}, a, { [id]: v });
      answersRef.current = next;
      return next;
    });
    dirtyRef.current = true;
    setDirty(true);
  }, []);

  useEffect(() => {
    if (backend && backend.attemptId && stage === 'lobby') setStage('taking');
  }, [backend && backend.attemptId]);

  useEffect(() => {
    if (stage !== 'taking' || !limitSec) return;
    // Mientras responde el servidor se muestra lo que él dijo al abrir; si no lo dijo, se estima, y si no cuadra no se inventa.
    if (seedLeft != null) syncClock(Math.min(limitSec, seedLeft), false);
    else if (!serverClock) syncClock(limitSec, true);
    else {
      const start = examParseServerMs(startedAtText), left = start ? limitSec - (Date.now() - start) / 1000 : 0;
      syncClock(left > 0 && left <= limitSec ? left : null, false);
    }
    setTimeLeftSec(leftNow());
  }, [stage, limitSec, attemptKey, startedAtText, seedLeft, serverClock, syncClock, leftNow]);

  const doSave = useCallback(async (source='manual') => {
    if (!(backend && typeof backend.onSave === 'function') || !(backend && backend.attemptId)) return null;
    if (savingRef.current || sendingRef.current) return null;
    const snapshot = JSON.stringify(answersRef.current || {});
    if (source === 'auto' && (!dirtyRef.current || snapshot === lastSavedJsonRef.current)) return { ok:true, skipped:true };
    savingRef.current = true;
    setSaving(true);
    setSaveMsg(source === 'auto' ? (english?"Saving automatically...":'Guardando automáticamente…') : (english?"Saving...":'Guardando…'));
    try {
      const r = await backend.onSave(answersRef.current || {}, { source });
      if (r && r.ok && r.saved !== false && !r.deferred) {
        lastSavedJsonRef.current = snapshot;
        // Lo que respondió mientras se guardaba sigue pendiente: se guarda en la próxima vuelta.
        const pending = JSON.stringify(answersRef.current || {}) !== snapshot;
        dirtyRef.current = pending;
        setDirty(pending);
        setSaveMsg(source === 'auto' ? (english?"Progress saved automatically.":'Guardado automático correcto.') : (english?"Progress saved.":'Avance guardado correctamente.'));
      } else if (r && r.ok && (r.deferred || r.saved === false)) {
        // El servidor estaba atendiendo otros estudiantes. Conservamos el
        // indicador de cambios pendientes y el próximo ciclo volverá a intentar.
        dirtyRef.current = true;
        setDirty(true);
        setSaveMsg(examStudentSafeUserError(r.mensaje, (english?"Automatic save deferred. It will retry.":'Autoguardado pospuesto; se intentará nuevamente.'), 'save_deferred'));
      } else {
        setSaveMsg(examStudentSafeUserError(r && (r.mensaje || r.error), (english?"Could not save. Please try again.":'No se pudo guardar. Intentá nuevamente.'), 'save'));
      }
      return r;
    } catch (e) {
      setSaveMsg((english?"Could not save. Check your connection.":'No se pudo guardar. Revise la conexión.'));
      return { ok:false, error:'save_exception' };
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }, [backend && backend.attemptId, backend && backend.onSave]);

  const doSubmit = useCallback(async (auto=false) => {
    if (sendingRef.current) return null;
    if (backend && typeof backend.onSubmit === 'function') {
      sendingRef.current = true;
      setSending(true);
      setSaveMsg(auto ? (english?"Time is up. Submitting automatically.":'Tiempo agotado. Enviando automáticamente…') : (english?"Submitting...":'Enviando…'));
      try {
        const elapsed = Math.min(limitSec, elapsedNow());
        const r = await backend.onSubmit(answersRef.current || {}, { autoSubmit:auto, timeSpentSec:elapsed });
        if (!r || r.ok === false) {
          setSaveMsg(examStudentSafeUserError(r && (r.mensaje || r.error), (english?"Could not submit the exam. Please try again.":'No se pudo enviar el examen. Intentá nuevamente.'), 'submit'));
          return r;
        }
        dirtyRef.current = false;
        setDirty(false);
        setReposicionSyncPending(r.reposicion_sync_pending === true);
        setStage('sent');
        return r;
      } catch (e) {
        setSaveMsg((english?"Could not submit. Check your connection.":'No se pudo enviar. Revise la conexión.'));
        return { ok:false, error:'submit_exception' };
      } finally {
        sendingRef.current = false;
        setSending(false);
      }
    }
    setStage('sent');
    return { ok:true };
  }, [backend && backend.attemptId, backend && backend.onSubmit, limitSec, elapsedNow]);

  // Se acabó el tiempo en pantalla: antes de entregar solo, el servidor confirma que de verdad se acabó.
  // Si algo falla se espera 10, 20 y luego 30 segundos entre intentos.
  const expire = useCallback(async (confirmed=false) => {
    if (autoSubmitRef.current || sendingRef.current || performance.now() < retryRef.current.at) return;
    autoSubmitRef.current = true;
    let done = false;
    try {
      if (serverClock && !confirmed) {
        const r = await Promise.resolve(backend.onHeartbeat()).catch(() => null);
        if (r && r.ok !== false) {
          if (String(r.status || '').toUpperCase() === 'SUBMITTED') { done = true; dirtyRef.current = false; setDirty(false); setStage('sent'); return; }
          if (!r.should_auto_submit && typeof r.remaining_sec === 'number' && r.remaining_sec > 3) { done = true; syncClock(r.remaining_sec, true); setTimeLeftSec(leftNow()); return; }
          if (r.can_submit === false) { setSaveMsg(english?"This attempt is no longer available for submission.":'El intento ya no está disponible para envío.'); return; }
        } else if (!clockRef.current.synced) {
          setSaveMsg(english?"Could not verify your attempt with the server.":'No se pudo validar el intento con el servidor.');
          return;
        }
      }
      const sent = await doSubmit(true);
      done = !!(sent && sent.ok !== false);
    } finally {
      const wait = done ? 0 : Math.min(30000, retryRef.current.wait + 10000);
      retryRef.current = { at:performance.now() + wait, wait };
      autoSubmitRef.current = false;
    }
  }, [serverClock, backend && backend.onHeartbeat, doSubmit, syncClock, leftNow, english]);

  // Si se va de la página (o de Exámenes dentro del Campus) con cambios, se mandan a guardar en ese momento.
  useEffect(() => {
    if (stage !== 'taking' || !(backend && typeof backend.onLeave === 'function')) return;
    const leave = () => {
      const json = JSON.stringify(answersRef.current || {});
      if (!dirtyRef.current || sendingRef.current || json === leaveJsonRef.current) return;
      leaveJsonRef.current = json;
      backend.onLeave(answersRef.current || {});
    };
    const hidden = () => { if (document.visibilityState === 'hidden') leave(); };
    window.addEventListener('pagehide', leave);
    document.addEventListener('visibilitychange', hidden);
    return () => { window.removeEventListener('pagehide', leave); document.removeEventListener('visibilitychange', hidden); };
  }, [stage, attemptKey, backend && backend.onLeave]);

  useEffect(() => {
    if (stage !== 'taking') return;
    const handler = (e) => {
      if (dirtyRef.current && !sendingRef.current) {
        e.preventDefault();
        e.returnValue = '';
        return '';
      }
      return undefined;
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [stage]);

  useEffect(() => {
    if (stage !== 'taking' || !(backend && backend.attemptId)) return;
    let cancelled = false;
    let timer = null;
    const schedule = () => {
      // F95.0: dispersa los autoguardados entre estudiantes para evitar que
      // todos escriban en la hoja durante el mismo segundo.
      const delay = 28000 + Math.floor(Math.random() * 9000);
      timer = window.setTimeout(async () => {
        if (cancelled) return;
        await doSave('auto');
        if (!cancelled) schedule();
      }, delay);
    };
    schedule();
    return () => { cancelled = true; if (timer) window.clearTimeout(timer); };
  }, [stage, backend && backend.attemptId, doSave]);

  useEffect(() => {
    if (stage !== 'taking' || !limitSec) return;
    const tick = () => {
      const left = leftNow();
      setTimeLeftSec(left);
      if (left != null && left <= 0) expire();
    };
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, [stage, limitSec, leftNow, expire]);

  useEffect(() => {
    if (stage !== 'taking' || !(backend && backend.attemptId) || !(backend && typeof backend.onHeartbeat === 'function')) return;
    let cancelled = false;
    const beat = async () => {
      if (sendingRef.current) return;
      try {
        const r = await backend.onHeartbeat();
        if (cancelled) return;
        if (!r || r.ok === false) {
          setSaveMsg(examStudentSafeUserError(r && (r.mensaje || r.error), (english?"Could not verify your attempt. Please try again.":'No pudimos validar el estado del intento. Intentá nuevamente.'), 'heartbeat'));
          return;
        }
        if (typeof r.remaining_sec === 'number') { syncClock(r.remaining_sec, true); setTimeLeftSec(leftNow()); }
        if (String(r.status || '').toUpperCase() === 'SUBMITTED') {
          dirtyRef.current = false;
          setDirty(false);
          setStage('sent');
          return;
        }
        if (r.should_auto_submit) { expire(true); return; }
        if (r.can_submit === false) setSaveMsg(examStudentSafeUserError(r.mensaje, (english?"This attempt is no longer available for submission.":'El intento ya no está disponible para envío.'), 'heartbeat_unavailable'));
      } catch (e) {
        if (!cancelled) setSaveMsg((english?"Could not verify your attempt with the server.":'No se pudo validar el intento con el servidor.'));
      }
    };
    beat();
    const t = window.setInterval(beat, 45000);
    return () => { cancelled = true; window.clearInterval(t); };
  }, [stage, backend && backend.attemptId, backend && backend.onHeartbeat, expire, syncClock, leftNow]);

  const all = useMemo(() => exam ? examQuestions(exam) : [], [exam]);
  const missingQuestions = useMemo(() => all.filter(({ q, kind, section }) => {
    if (kind === 'match') {
      const value = getMatchVal(answers, q.n, section.letter);
      return value == null || String(value).trim() === '';
    }
    if(exam.item_schema_version==='F111_WRITTEN_V2'&&section.type==='arrange'){const tiles=f111V2Tiles(q.prompt),order=f111V2TileOrder(tiles,answers[q.id],q.final_punctuation||'');return !order||order.length!==tiles.length;}
    if(exam.item_schema_version==='F111_WRITTEN_V2'&&section.type==='error-correction'){const v=answers[q.id];return !v||!Number.isInteger(v.word_index)||v.word_index<0||typeof v.correction!=='string'||!v.correction.trim();}
    if(section.type==='dialog-verb'&&(!exam.dialogBlankLegacy||exam.item_schema_version==='F111_WRITTEN_V2'))return !dialogBlankComplete(answers[q.id],q);
    return answers[q.id] == null || String(answers[q.id]).trim() === '';
  }), [all, answers]);
  const missingIds = useMemo(() => missingQuestions.map(({ q, kind, section }) =>
    kind === 'match' ? `${section.letter}${q.n}` : q.id
  ), [missingQuestions]);

  useEffect(() => {
    const root = document.querySelector('.sttake');
    if (!root) return;
    const missingSet = new Set(missingWarningShown ? missingIds : []);
    root.querySelectorAll('[data-question-id]').forEach(el => {
      const id = String(el.getAttribute('data-question-id') || '');
      el.classList.toggle('ex-missing', missingSet.has(id));
    });
  }, [missingWarningShown, missingIds.join('|'), stage]);

  // Sin contenido real — NUNCA carga otro examen.
  if (!exam) {
    return <div className="stwrap"><PendingCard tema={tema} opcion={opcion} /></div>;
  }

  const answered = all.length - missingQuestions.length;
  const pct = Math.round((answered / Math.max(1, all.length)) * 100);
  const timeExpired = !!(limitSec && timeLeftSec != null && timeLeftSec <= 0);
  const lowTime = limitSec && timeLeftSec != null && timeLeftSec <= 60;

  const handleStart = async () => {
    setSaveMsg('');
    if (backend && typeof backend.onStart === 'function') {
      setSaving(true);
      try {
        const r = await backend.onStart();
        if (!r || r.ok === false) {
          setSaveMsg(examStudentSafeUserError(r && (r.mensaje || r.error), (english?"Could not start the attempt. Please try again.":'No se pudo iniciar el intento. Intentá nuevamente.'), 'start'));
          return;
        }
        if(model?.item_schema_version==='F111_WRITTEN_V2'&&r.resumed){if(!r.initialAnswers||typeof r.initialAnswers!=='object')return;answersRef.current=r.initialAnswers;setAnswers(r.initialAnswers);}
        lastSavedJsonRef.current = JSON.stringify(answersRef.current || {});
        dirtyRef.current = false;
        setDirty(false);
        autoSubmitRef.current = false;
      } finally { setSaving(false); }
    }
    setStage('taking');
  };

  const handleSave = async () => { await doSave('manual'); };

  const handleSubmit = async () => {
    if (missingIds.length && !missingWarningShown) {
      setMissingWarningShown(true);
      setSaveMsg(english?("There are "+missingIds.length+" unanswered questions, marked in red. Review them or select Submit anyway."):`Hay ${missingIds.length} pregunta(s) sin responder. Están marcadas en rojo. Revisalas o presioná “Enviar de todos modos”.`);
      window.setTimeout(() => {
        const first = document.querySelector(`.sttake [data-question-id="${missingIds[0]}"]`);
        if (first) first.scrollIntoView({ behavior:'smooth', block:'center' });
      }, 80);
      return;
    }
    const warning = missingIds.length
      ? (english?("Submit with "+missingIds.length+" unanswered questions? You can submit only once."):`Se enviará el examen con ${missingIds.length} pregunta(s) sin responder. El envío es único y no permite correcciones. ¿Continuar?`)
      : (english?"Submit the exam now? You can submit only once. You cannot edit your answers afterward.":'¿Enviar examen ahora? El envío es único y después no podrás editar ni corregir tus respuestas.');
    if (!window.confirm(warning)) return;
    await doSubmit(false);
  };

  if (stage === 'lobby') {
    return <div className="stwrap">
      <AssignmentCard exam={exam} tema={tema} opcion={opcion} plan={plan} assignment={assignment} backend={backend} onStart={handleStart} starting={saving} />
      {saveMsg && <div style={{ maxWidth:680, margin:'12px auto 0', color:'#7A1E2C', fontSize:12.5, textAlign:'center' }}>{saveMsg}</div>}
    </div>;
  }

  if (stage === 'sent') {
    const sentMeta = {
      nombre:(assignment && (assignment.NOMBRE || assignment.nombre)) || (backend && backend.student && backend.student.nombre) || (english?'Student':'Estudiante'),
      fecha:normalizeBackendDate(backend && backend.submittedAt) || new Date().toLocaleDateString('es-CR'),
      grupo:(assignment && (assignment.COD_GRUPO || assignment.grupo)) || (backend && backend.student && backend.student.grupo) || (english?'Active group':'Grupo activo'),
    };
    return <div className="stwrap"><SentCard exam={exam} tema={tema} opcion={opcion} plan={plan} attemptId={backend && backend.attemptId} answers={answers} meta={sentMeta} reposicionSyncPending={reposicionSyncPending} /></div>;
  }

  const metaNombre = assignment && (assignment.NOMBRE || assignment.nombre) || (backend && backend.student && backend.student.nombre) || '';
  const metaGrupo = assignment && (assignment.COD_GRUPO || assignment.grupo) || (backend && backend.student && backend.student.grupo) || '';
  const metaFecha = assignment && assignment.FECHA || new Date().toLocaleDateString('es-CR');

  return (
    <div className="stwrap">
      <div className="sttake">
        <ExamShell exam={exam} answers={answers} onAnswer={timeExpired ? undefined : onAnswer} mode={timeExpired ? 'preview' : 'student'} showKey={false}
                   shell={shell} density={density} plan={plan}
                   meta={{ nombre: metaNombre || (english?'Student':'Estudiante'), fecha: metaFecha, grupo: metaGrupo || (english?'Active group':'Grupo activo'), opcion, scoreLabel:`${answered} / ${all.length} ${english?'answered':'resp.'}` }} />
      </div>
      <div className="stbar">
        <div className="stbar-prog">
          <div className="stbar-track"><div className="stbar-fill" style={{ width:pct+'%', background:tema.color }} /></div>
          <span>{answered} {english?'of':'de'} {all.length} {english?'answered':'respondidas'} · {pct}%</span>
          {limitSec > 0 && <span style={{ marginLeft:10, color:lowTime ? '#7A1E2C' : '#001E47', fontWeight:800 }}>{english?'Time':'Tiempo'}: {timeLeftSec == null ? '…' : examFormatClock(timeLeftSec)}</span>}
          {dirty && <span style={{ marginLeft:10, color:'#7A4A00' }}>{english?'Unsaved changes':'Cambios sin guardar'}</span>}
          {saveMsg && <span style={{ marginLeft:10, color: (english?saveMsg.startsWith('Progress saved'):saveMsg.includes('correct')) ? '#1F6B25' : '#7A1E2C' }}>{saveMsg}</span>}
          {missingWarningShown && missingIds.length > 0 && (
            <span className="stbar-missing"><b>{english?'Unanswered:':'Sin responder:'}</b> <code>{missingIds.join(', ')}</code></span>
          )}
        </div>
        <div className="stbar-actions">
          <button className="btn-ghost" onClick={handleSave} disabled={timeExpired || saving || sending || !(backend && backend.attemptId)}>
            {saving ? (english?'Saving...':(english?"Saving...":'Guardando…')) : (english?'Save progress':'Guardar avance')}
          </button>
          <button className="btn-primary" onClick={handleSubmit} disabled={sending || saving || !(backend && backend.attemptId)}>
            {sending ? (english?'Submitting...':(english?"Submitting...":'Enviando…')) : (missingWarningShown && missingIds.length ? (english?'Submit anyway':'Enviar de todos modos') : (english?'Submit exam':'Enviar examen'))}
          </button>
        </div>
      </div>
    </div>
  );
}

function AssignmentCard({ exam, tema, opcion, plan, assignment, backend, onStart, starting }) {
  const english=exam?.item_schema_version==='F111_WRITTEN_V2';
  const cron = assignment && (assignment.CRONOGRAMA || assignment.availability) || null;
  const liveLabel = cron && cron.dia ? `${cron.dia}${cron.turno ? ' · ' + cron.turno : ''}` : 'apertura vigente';
  return (
    <div className="ascard" style={{ '--lvl':tema.color, '--lvl-soft':tema.soft, '--lvl-ink':tema.ink }}>
      <div className="ascard-top">
        <span className="ascard-lvl">{tema.code} · {english?({B1:"Basic I",B2:"Basic II",I1:"Intermediate I",I2:"Intermediate II"}[tema.code]):tema.nombre.toUpperCase()}</span>
        <span className={`ascard-opt opt-${opcion}`}>{english?"Version":"Opción"} {opcion} {opcion==='B' && (english?"- Make-up":"· reposición")}</span>
      </div>
      <h2 className="ascard-title">{english?("Written Exam - Test "+(String(exam.id).includes("TEST2")?2:1)):exam.titulo}</h2>
      <p className="ascard-sub">{english?("Units "+(String(exam.id).includes("TEST2")?"9-16":"1-8")):exam.subtitulo}</p>

      <div className="ascard-grid">
        <div><span>{english?"Units":"Unidades"}</span><b>{english?(String(exam.id).includes("TEST2")?"9-16":"1-8"):exam.unidades}</b></div>
        <div><span>{english?"Lesson":"Lección"}</span><b>{exam.leccion} · {english?"Open for entry":liveLabel}</b></div>
        <div><span>{english?"Weight":"Valor"}</span><b>{english?(exam.weight_percent?String(exam.weight_percent)+"%":plan==="con_ina"?String(exam.ponderacion_por_plan.con_ina)+"%":plan==="sin_ina"?String(exam.ponderacion_por_plan.sin_ina)+"%":String(exam.ponderacion_por_plan.con_ina)+"% / "+String(exam.ponderacion_por_plan.sin_ina)+"%"):planValor(exam.ponderacion_por_plan, plan)}</b></div>
        <div><span>{english?"Points":"Puntos"}</span><b>{exam.puntos_totales}</b></div>
      </div>
      <div className="ascard-note">
        {english?"Duration: 90 minutes. One submission only.":"Duración: 90 minutos. Un solo envío."}
      </div>
      <button className="btn-primary ascard-go" onClick={onStart} disabled={!!starting}>{starting ? (english?'Preparing attempt...':'Preparando intento…') : (english?'Start exam':'Iniciar examen')}</button>
    </div>
  );
}

// Opción B (o cualquier variante sin contenido): pendiente, no inicia.
function PendingCard({ tema, opcion }) {
  return (
    <div className="ascard pendcard" style={{ '--lvl':tema.color, '--lvl-soft':tema.soft, '--lvl-ink':tema.ink }}>
      <div className="ascard-top">
        <span className="ascard-lvl">{tema.code} · {tema.nombre.toUpperCase()}</span>
        <span className={`ascard-opt opt-${opcion}`}>Opción {opcion} {opcion==='B' && '· reposición'}</span>
      </div>
      <h2 className="ascard-title">Opción {opcion} pendiente de publicar</h2>
      <button className="btn-primary ascard-go" disabled>Examen pendiente</button>
    </div>
  );
}

function SentCard({ exam, tema, opcion, plan, attemptId, answers = {}, meta = {}, reposicionSyncPending = false }) {
  const english=exam?.item_schema_version==='F111_WRITTEN_V2';
  return (
    <>
      <div className="ascard sentcard" style={{ '--lvl':tema.color, '--lvl-soft':tema.soft, '--lvl-ink':tema.ink }}>
        <div className="sent-check" style={{ background:tema.color }}>✓</div>
        <h2 className="ascard-title">{english?'Exam submitted':'Examen enviado'}</h2>
        <p className="sent-msg">{english?'Submission received.':'Entrega recibida.'}</p>
        {reposicionSyncPending && <div role="status" data-r57-sync-pending="true" style={{margin:'12px 0',padding:'12px 14px',background:'#FFF4D6',border:'1px solid #D3A752',borderRadius:10,color:'#573A0A',fontSize:13}}>
          <b>Entrega confirmada. Actualización de reposición pendiente.</b> Tu examen quedó enviado, pero el estado de la reposición aún se está sincronizando. No volvás a contestarlo. Si el aviso continúa, contactá a la administración e indicá el número de intento mostrado abajo.
        </div>}
        <div className="sent-state"><span className="sent-dot" />{english?"Awaiting teacher review":"En revisión docente"}</div>
        <div className="sent-grid">
          <div><span>{english?"Exam":"Examen"}</span><b>{english?("Written Exam - Test "+(String(exam.id).includes("TEST2")?2:1)):exam.titulo}</b></div>
          <div><span>{english?"Version":"Opción"}</span><b>{opcion}</b></div>
          <div><span>{english?"Weight":"Valor"}</span><b>{english?(exam.weight_percent?String(exam.weight_percent)+"%":plan==="con_ina"?String(exam.ponderacion_por_plan.con_ina)+"%":plan==="sin_ina"?String(exam.ponderacion_por_plan.sin_ina)+"%":String(exam.ponderacion_por_plan.con_ina)+"% / "+String(exam.ponderacion_por_plan.sin_ina)+"%"):planValor(exam.ponderacion_por_plan, plan)}</b></div>
          <div><span>{english?"Grade":"Nota"}</span><b className="sent-pending">{english?"Pending":"Pendiente"}</b></div>
          {attemptId && <div><span>{english?"Attempt":"Intento"}</span><b>{attemptId}</b></div>}
        </div>
      </div>
      <div className="sent-summary">
        <div className="sent-summary-head"><b>{english?'Submitted answers':'Respuestas enviadas'}</b></div>
        <ExamShell exam={exam} answers={answers} mode="preview" showKey={false}
          shell="premium" density="compact" plan={plan}
          meta={{ nombre:meta.nombre || (english?'Student':'Estudiante'), fecha:meta.fecha || '', grupo:meta.grupo || '', opcion, scoreLabel:english?'Submitted':'Enviado' }} />
      </div>
    </>
  );
}

// ════════════════════════════════════════════════════════════════════════
// PROFESOR — bandeja + revisión
// ════════════════════════════════════════════════════════════════════════
const ESTADOS = {
  pendiente:   { t:'Pendiente de revisión', c:'#C67100', bg:'#FBF1D8' },
  en_revision: { t:'En revisión',           c:'#0C447C', bg:'#E2EFF8' },
  parcial:     { t:'Corregido parcial',      c:'#6B4FA0', bg:'#EEE8F7' },
  listo:       { t:'Listo para cerrar',      c:'#1F6B25', bg:'#E4F3E5' },
  cerrado:     { t:'Cerrado',                c:'#4A413A', bg:'#EAE3D5' },
};

// CALGRUPO_F64_20260618_DOCENTE_EXAMENES_ESCRITOS_SIN_DEMO
function examTeacherSessionGroups() {
  const ses = getExamParentSession() || {};
  const raw = [];
  if (ses.grupo) raw.push(ses.grupo);
  if (ses.grupoActivo) raw.push(ses.grupoActivo);
  if (ses.cod_grupo) raw.push(ses.cod_grupo);
  if (Array.isArray(ses.grupos)) {
    ses.grupos.forEach(g => raw.push(typeof g === 'string' ? g : (g && (g.grupo || g.cod_grupo || g.codigo || g.code))));
  }
  return [...new Set(raw.map(g => String(g || '').trim()).filter(Boolean))];
}

function examTeacherGroupLabelF88(code) {
  const raw=String(code||'').trim().toUpperCase();
  const cycle=(raw.split('-').filter(Boolean).pop()||'').trim();
  const m=raw.match(/-(LM|KJ|LJ|L4|SA|SAB|L|K|M|J|V|D)(\d{2})-/) || raw.match(/-(LM|KJ|LJ|L4|SA|SAB|L|K|M|J|V|D)(\d{2})/);
  const day=({LM:'Lunes y miércoles',KJ:'Martes y jueves',LJ:'Lunes y jueves',L4:'Lunes a jueves',SA:'Sábados',SAB:'Sábados',L:'Lunes',K:'Martes',M:'Miércoles',J:'Jueves',V:'Viernes',D:'Domingos'})[m?.[1]] || 'Grupo';
  const hours=({'69':'6pm a 9pm','94':'9am a 4pm','96':'9am a 12pm'})[m?.[2]] || '';
  return `${day}${hours?' de '+hours:''}${cycle?' - '+cycle:''}`;
}

function TeacherMode({ shell, density }) {
  return <TeacherWrittenLiveInbox />;
}

function examTeacherShortGroupF940(code) {
  const raw = String(code || '').trim().toUpperCase();
  const parts = raw.split('-').filter(Boolean);
  if (!parts.length) return 'Grupo';
  return `${parts[0] || 'Grupo'} · ${parts[parts.length - 1] || ''}`;
}

function examTeacherBucketLabelF940(row) {
  const bucket = String(row && row.bucket || '').toUpperCase();
  if (bucket === 'SUBMITTED_WITHOUT_REVIEW') return 'Pendiente de revisar';
  if (bucket === 'IN_REVIEW') return 'Revisión iniciada';
  if (bucket === 'CLOSED_NOT_PUSHED') return 'Lista · falta Mis Notas';
  if (bucket === 'PUSHED') return 'En Mis Notas';
  return String(row && row.REVIEW_STATUS || 'Pendiente');
}

function examTeacherActionLabelF940(row) {
  const bucket = String(row && row.bucket || '').toUpperCase();
  if (bucket === 'IN_REVIEW') return 'Continuar revisión';
  if (bucket === 'CLOSED_NOT_PUSHED') return 'Abrir y enviar nota';
  if (bucket === 'PUSHED') return 'Ver examen';
  return 'Revisar examen';
}

function examTeacherDurationF940(sec) {
  const n = Math.max(0, Number(sec) || 0);
  if (!n) return '—';
  const h = Math.floor(n / 3600);
  const m = Math.floor((n % 3600) / 60);
  return h ? `${h} h ${m} min` : `${m} min`;
}

function examTeacherAdjustmentsF940(raw) {
  const parsed = parseJsonMaybe(raw) || {};
  const marks = {};
  const comments = {};
  Object.keys(parsed.marks || {}).forEach(k => {
    const n = Number(parsed.marks[k]);
    if ([0, 0.5, 1].includes(n)) marks[k] = n;
  });
  Object.keys(parsed.comments || {}).forEach(k => { comments[k] = String(parsed.comments[k] || ''); });
  return { marks, comments };
}

function examTeacherSafeUserError(raw, fallback, context) {
  const detail = String(raw == null ? '' : raw).trim();
  if (detail) console.warn(`[CS21A210BA][TeacherWritten][${context || 'unknown'}]`, detail);
  return fallback;
}

// Baja al equipo el PDF ya archivado que entregó el servidor. No genera otro.
function examSaveWrittenPdfF111(r) {
  const bytes = Uint8Array.from(window.atob(r.pdf_base64), c=>c.charCodeAt(0));
  const url = window.URL.createObjectURL(new Blob([bytes], {type:'application/pdf'}));
  const a = document.createElement('a'); a.href=url;
  a.download=String(r.pdf_name||'reposicion_escrita.pdf'); document.body.appendChild(a); a.click(); a.remove();
  window.setTimeout(()=>window.URL.revokeObjectURL(url), 5000);
}

// Solo las reposiciones escritas (opción B, con la nota ya en Mis Notas) tienen PDF.
function examHasWrittenPdfF111(examId, pushed) {
  return /_B$/.test(String(examId || '').trim().toUpperCase()) && String(pushed || '').trim().toUpperCase() === 'SI';
}

function TeacherWrittenBackendReviewF940({ row, onBack, onDone }) {
  const attemptId = String(row && row.ATTEMPT_ID || '').trim();
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState('');
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState('');
  const [attempt, setAttempt] = useState(null);
  const [privateReview,setPrivateReview]=useState(null);
  const [reviewData, setReviewData] = useState(null);
  const [marks, setMarks] = useState({});
  const [comments, setComments] = useState({});
  const [openComment, setOpenComment] = useState(null);
  const [studentFeedback, setStudentFeedback] = useState('');
  const [scriptSec, setScriptSec] = useState(null);
  const [pdfState, setPdfState] = useState(null);
  const [pdfError, setPdfError] = useState('');
  // Lo último que se sabe guardado: sirve para avisar si hay cambios y para no mandar lo que ya está.
  const [savedJson, setSavedJson] = useState('');
  const [saveFailed, setSaveFailed] = useState(false);
  const workJson = JSON.stringify([marks, comments, String(studentFeedback || '').trim()]);

  const hydrateReview = useCallback((rev) => {
    const adj = examTeacherAdjustmentsF940(rev && rev.MANUAL_ADJUSTMENTS_JSON);
    const feedback = String(rev && rev.STUDENT_FEEDBACK || '');
    setMarks(adj.marks);
    setComments(adj.comments);
    setStudentFeedback(feedback);
    setSavedJson(JSON.stringify([adj.marks, adj.comments, feedback.trim()]));
  }, []);

  const load = useCallback(async () => {
    if (!attemptId) { setLoading(false); setErr('A esta entrega le falta su número y no se puede abrir. Avisá a la Academia.'); return; }
    setLoading(true); setErr(''); setMsg('');
    const attRes = await postExamBackend('examGetAttempt', { attempt_id:attemptId });
    if (!attRes || attRes.ok === false || !attRes.attempt) {
      setLoading(false);
      setErr(examTeacherSafeUserError(attRes && (attRes.mensaje || attRes.error), 'No se pudo abrir la entrega. Intentá nuevamente.', 'get_attempt'));
      return;
    }
    setAttempt(attRes.attempt);
    const protectedReview=attRes.review_private;
    const verified=protectedReview&&protectedReview.exam&&protectedReview.exam.id===attRes.attempt.EXAM_ID&&protectedReview.total===50&&Object.keys(protectedReview.rows||{}).length===50;
    setPrivateReview(verified?protectedReview:null);

    let revRes = null;
    if (row && row.REVIEW_ID) {
      revRes = await postExamBackend('examGetReview', { review_id:row.REVIEW_ID, attempt_id:attemptId });
    } else {
      const createRes = await postExamBackend('examCreateReviewDraft', { attempt_id:attemptId });
      if (!createRes || createRes.ok === false) {
        setLoading(false);
        setErr(examTeacherSafeUserError(createRes && (createRes.mensaje || createRes.error), 'No se pudo preparar la revisión. Intentá nuevamente.', 'create_review'));
        return;
      }
      revRes = await postExamBackend('examGetReview', { review_id:createRes.review_id || (createRes.review && createRes.review.REVIEW_ID), attempt_id:attemptId });
    }
    if (!revRes || revRes.ok === false || !revRes.review) {
      setLoading(false);
      setErr(examTeacherSafeUserError(revRes && (revRes.mensaje || revRes.error), 'No se pudo cargar la revisión. Intentá nuevamente.', 'get_review'));
      return;
    }
    setReviewData(revRes.review);
    hydrateReview(revRes.review);
    setLoading(false);
  }, [attemptId, row && row.REVIEW_ID, hydrateReview]);

  useEffect(() => { load(); }, [load]);

  const exam = attempt ? (privateReview?.exam || null) : null; // never substitute a newer public model for a historical review
  const hasPrivateModel=!!privateReview;
  const answers = useMemo(() => {
    if (!attempt) return {};
    return parseJsonMaybe(attempt.ANSWERS_JSON) || {};
  }, [attempt && attempt.ANSWERS_JSON]);
  const all = useMemo(() => exam ? examQuestions(exam) : [], [exam]);
  const autoRows = useMemo(() => all.map(({ section, q, kind }) => {
    const value = kind === 'match' ? getMatchVal(answers, q.n, section.letter) : answers[q.id];
    const id=kind==='match'?section.letter+q.n:q.id;
    const evidence=privateReview?.rows?.[id];
    return {id,ev:evidence||evalQuestion(section,q,value)};
  }), [all, answers, privateReview]);
  const autoCorrect = autoRows.filter(x => x.ev.verdict === 'ok').length;
  const needManual = autoRows.filter(x => x.ev.verdict === 'review').length;
  const unresolved=autoRows.filter(x=>x.ev.verdict==='review'&&!Object.prototype.hasOwnProperty.call(marks,x.id));
  const mainRef=React.useRef(null);
  const effectiveRows=autoRows.map(x=>({...x,state:reviewDisplayState(x.ev,marks[x.id])}));
  const correctCount=effectiveRows.filter(x=>x.state==='ok').length;
  const incorrectCount=effectiveRows.filter(x=>x.state==='bad').length;
  const partialCount=effectiveRows.filter(x=>x.state==='partial').length;
  const jumpTo=(id)=>{const el=Array.from(mainRef.current?.querySelectorAll('[data-review-id]')||[]).find(x=>x.dataset.reviewId===id);if(el){el.scrollIntoView({block:'center',behavior:'smooth'});el.focus({preventScroll:true});}};

  const canClose=hasPrivateModel&&all.length===50&&unresolved.length===0&&!!reviewData?.REVIEW_ID;
  const finalPoints = autoRows.reduce((sum, x) => {
    const mark = marks[x.id];
    return sum + (mark == null ? (x.ev.verdict === 'ok' ? 1 : 0) : Number(mark));
  }, 0);
  const calculated100 = all.length ? Math.round((finalPoints / all.length) * 100) : 0;
  const status = String(reviewData && reviewData.REVIEW_STATUS || '').toUpperCase();
  const closed = status === 'CLOSED' || String(reviewData && reviewData.LOCKED || '').toUpperCase() === 'SI';
  const pushed = String(reviewData && reviewData.PUSHED_TO_NOTAS || '').toUpperCase() === 'SI';
  const displayScore = closed && reviewData && reviewData.FINAL_SCORE_100 !== '' ? Number(reviewData.FINAL_SCORE_100) : calculated100;

  // A reposición escrita puede consultar su PDF oficial; un examen ordinario
  // nunca muestra el botón. La lectura del backend valida matrícula y ledger.
  useEffect(() => {
    let active = true;
    if (!pushed) { setPdfState(null); return () => { active=false; }; }
    postExamBackend('reposConsultarPdfEscritoR57', { attempt_id:attemptId }, 30000)
      .then(r => { if(active) setPdfState(r && r.ok && r.aplica ? r : null); })
      .catch(() => { if(active) setPdfState(null); });
    return () => { active=false; };
  }, [attemptId,pushed]);

  const setMark = (id, value) => { if (!closed&&!busy) setMarks(m => Object.assign({}, m, { [id]:value })); };
  const setComment = (id, value) => { if (!closed&&!busy) setComments(c => Object.assign({}, c, { [id]:value })); };
  const reviewApi = { evidence:privateReview?.rows, marks, setMark, comments, setComment, openComment, setOpenComment:(id)=>{ if (!closed) setOpenComment(id); }, locked:closed||!!busy };

  const payload = () => ({
    review_id: reviewData && reviewData.REVIEW_ID,
    final_score_100: calculated100,
    comments: '',
    student_feedback: String(studentFeedback || '').trim(),
    manual_adjustments: { marks, comments, source:'teacher_written_review_f98_4_m' }
  });

  const saveDraft=async()=>{
    if(!reviewData?.REVIEW_ID||closed||busy)return false;
    setBusy('save');setErr('');setMsg('');
    try{const r=await postExamBackend('examSaveReviewDraft',payload(),45000);if(r?.ok!==true){setSaveFailed(true);setErr('No se pudo guardar la revisión. Conservá esta pantalla y reintentá.');return false;}
      setSavedJson(workJson);setSaveFailed(false);setMsg('Revisión guardada. Podés continuarla más tarde.');return true;
    }catch(_){setSaveFailed(true);setErr('No se confirmó el guardado de la revisión.');return false;}finally{setBusy('');}
  };
  const unsaved=!closed&&!!reviewData?.REVIEW_ID&&workJson!==savedJson;
  const saveAndBack=async()=>{if(!unsaved){onBack?.();return;}if(await saveDraft())onBack?.();};
  const leaveWithoutSaving=()=>{if(window.confirm('Se van a perder los cambios que no se guardaron. ¿Salir de todos modos?'))onBack?.();};
  // Recargar avisa; irse a otra sección del Campus deja guardado el borrador.
  const leaveRef=React.useRef(null);
  leaveRef.current=unsaved&&!busy?payload:null;
  useEffect(()=>{
    let sent='';
    const warn=e=>{if(leaveRef.current){e.preventDefault();e.returnValue='';}};
    const leave=()=>{
      if(!leaveRef.current)return;
      const body=JSON.stringify(Object.assign({fn:'examSaveReviewDraft',token:getExamParentToken()},leaveRef.current())),url=getExamAppsScriptUrl();
      if(!url||body===sent)return;sent=body;
      try{fetch(`${url}?fn=examSaveReviewDraft`,{method:'POST',keepalive:true,headers:{'Content-Type':'text/plain;charset=utf-8'},body}).catch(()=>{});}catch(_){}
    };
    window.addEventListener('beforeunload',warn);window.addEventListener('pagehide',leave);
    return()=>{window.removeEventListener('beforeunload',warn);window.removeEventListener('pagehide',leave);};
  },[]);
  const refreshReview = async () => {
    const r = await postExamBackend('examGetReview', { review_id:reviewData && reviewData.REVIEW_ID, attempt_id:attemptId });
    if (r && r.ok && r.review) { setReviewData(r.review); hydrateReview(r.review); }
    return r;
  };

  const pushClosedReviewToNotas = async () => {
    const reviewId = reviewData && reviewData.REVIEW_ID;
    if (!reviewId) return { ok:false, error:'review_id_no_disponible', mensaje:'No se encontró la revisión que debe enviarse.' };
    return await postExamBackend('examPushReviewToNotas', { review_id:reviewId, source:'teacher_written_review_f98_4_m' }, 45000);
  };

  const closeAndPush = async () => {
    if (!reviewData || !reviewData.REVIEW_ID || closed || busy) return;
    if(!canClose){setErr('Revisá las preguntas pendientes.');return;}
    const feedback = String(studentFeedback || '').trim();
    if (!feedback) {
      setMsg('');
      setErr('La retroalimentación para el estudiante es obligatoria antes de enviar la nota.');
      return;
    }

    setBusy('close'); setErr(''); setMsg('');
    const closeRes = await postExamBackend('examCloseReview', Object.assign(payload(), { push_to_notas:'NO' }), 45000);
    if (!closeRes || closeRes.ok === false) {
      setBusy('');
      setErr(examTeacherSafeUserError(closeRes && (closeRes.mensaje || closeRes.error), 'No se pudo cerrar la revisión. Intentá nuevamente.', 'close_review'));
      return;
    }

    const pushRes = await pushClosedReviewToNotas();
    setBusy('');
    await refreshReview();
    if (!pushRes || pushRes.ok === false) {
      setErr(examTeacherSafeUserError(pushRes && (pushRes.mensaje || pushRes.error), 'La revisión se cerró, pero no se pudo registrar la nota. Presioná Enviar Nota nuevamente.', 'push_after_close'));
      return;
    }
    setMsg('Nota enviada correctamente a Mis Notas.');
    if (onDone) onDone(true);
  };

  const generateWrittenPdf = async () => {
    if (!pushed || !pdfState || busy) return;
    setBusy('pdf'); setPdfError('');
    const r = await postExamBackend('reposGenerarPdfEscritoR57', { attempt_id:attemptId }, 60000);
    setBusy('');
    if (!r || !r.ok) {
      setPdfError('No se generó el PDF. Verificá con administración la autorización y el expediente.');
      return;
    }
    setPdfState(r);
  };

  const downloadWrittenPdf = async () => {
    if (!pdfState || !pdfState.existe || busy) return;
    setBusy('download'); setPdfError('');
    const r = await postExamBackend('reposConsultarPdfEscritoR57', {
      attempt_id:attemptId,incluir_pdf_base64:'SI'
    }, 60000);
    setBusy('');
    if (!r || !r.ok || !r.pdf_base64) {
      setPdfError('No se pudo recuperar el archivo oficial. No se generó otra copia.');
      return;
    }
    try { examSaveWrittenPdfF111(r); }
    catch (_) { setPdfError('El navegador no pudo descargar el PDF recuperado.'); }
  };

  const pushToNotas = async () => {
    if (!reviewData || !reviewData.REVIEW_ID || pushed || busy) return;
    setBusy('push'); setErr(''); setMsg('');
    const r = await pushClosedReviewToNotas();
    setBusy('');
    if (!r || r.ok === false) { setErr(examTeacherSafeUserError(r && (r.mensaje || r.error), 'No se pudo enviar la nota. Intentá nuevamente.', 'push_retry')); return; }
    await refreshReview();
    setMsg('Nota enviada correctamente a Mis Notas.');
    if (onDone) onDone(true);
  };


  if (loading) return <div className="tch-review-loading"><div className="exam-boot-spinner" /><b>Abriendo entrega y preparando revisión…</b></div>;
  if (err && !attempt) return <div className="tch-review-error"><b>No se pudo abrir la entrega.</b><span>{err}</span><div><button className="btn-sm" onClick={onBack}>Volver</button><button className="ad-meta-btn" onClick={load}>Reintentar</button></div></div>;
  if (!exam) return <div className="tch-review-error"><b>Examen no disponible.</b><button className="btn-sm" onClick={onBack}>Volver</button></div>;

  const tema = NIVEL_TEMA[exam.nivel];
  return (
    <div className="tchrev tchrev-live" style={{ '--lvl':tema.color, '--lvl-soft':tema.soft, '--lvl-ink':tema.ink }}>
      <ScriptModal section={scriptSec} exam={exam} onClose={()=>setScriptSec(null)} />
      <aside className="rev-side">
        <button type="button" className="rev-back" disabled={!!busy} onClick={saveAndBack}>← Entregas del grupo</button>
        <div className="rev-stud">
          <h3>{attempt.NOMBRE || row.NOMBRE || 'Estudiante'}</h3>
          <div className="rev-meta"><span>Código</span>{attempt.CODIGO || '-'}</div>
          <details className="rev-details"><summary>Datos de la entrega</summary>
            <div className="rev-meta"><span>Grupo</span>{examTeacherGroupLabelF88(attempt.COD_GRUPO || row.COD_GRUPO)}</div>
            <div className="rev-meta"><span>Examen</span>{attempt.EXAM_ID || '-'}</div>
            <div className="rev-meta"><span>Enviado</span>{normalizeBackendDate(attempt.SUBMITTED_AT) || '-'}</div>
            <div className="rev-meta"><span>Tiempo</span>{examTeacherDurationF940(attempt.TIME_SPENT_SEC)}</div>
          </details>
        </div>
        <div className="rev-score">
          <div className="rev-score-num">{displayScore}<small> /100</small></div>
          <div className="rev-score-lbl">{closed?'Nota final':unresolved.length?'Nota provisional':'Nota lista para enviar'} ? {finalPoints}/{all.length} pts</div>
        </div>
        <div className="rev-prelim rev-overview" aria-label="Estado de corrección">
          <div className="rev-stat rev-stat-ok"><b>{correctCount}</b><span>Correctas</span></div>
          <div className="rev-stat rev-stat-bad"><b>{incorrectCount}</b><span>Incorrectas / vacías</span></div>
          <div className="rev-stat rev-stat-warn"><b>{unresolved.length}</b><span>Por revisar</span></div>
          <div className="rev-stat rev-stat-partial"><b>{partialCount}</b><span>Medio punto</span></div>
        </div>
        <div className="rev-pending-nav">
          <button type="button" className="rev-next" disabled={!unresolved.length} onClick={()=>jumpTo(unresolved[0]?.id)}>{unresolved.length?'Ir a la siguiente pendiente ('+unresolved.length+')':'Sin pendientes'}</button>
          {unresolved.length>0&&<div className="rev-pending-ids" aria-label="Preguntas pendientes">{unresolved.map(x=><button type="button" key={x.id} onClick={()=>jumpTo(x.id)}>{x.id}</button>)}</div>}
        </div>
        <label className="rev-field">
          <span>Retroalimentación (obligatoria)</span>
          <textarea
            className="rev-fb"
            disabled={closed||!!busy}
            required
            aria-required="true"
            placeholder="Indicá qué hizo bien y qué debe corregir antes de enviar la nota…"
            value={studentFeedback}
            onChange={e=>{ setStudentFeedback(e.target.value); if (err && String(e.target.value || '').trim()) setErr(''); }}
          />
        </label>

        {msg && <div className="rev-live-ok">✓ {msg}</div>}
        {err && <div className="rev-live-err">⚠ {err}</div>}
        {!hasPrivateModel&&!closed&&<div role="alert" className="rev-live-err">No se confirmó el modelo privado de corrección. No se puede enviar una nota sin verificar las claves.</div>}
        {!closed&&<button type="button" className="btn-sm" disabled={!!busy||!reviewData?.REVIEW_ID} onClick={saveDraft}>{busy==='save'?'Guardando…':'Guardar revisión y continuar después'}</button>}
        {unsaved&&!busy&&<div role="status" style={{fontSize:12,color:'#7A4A00',fontWeight:700}}>Cambios sin guardar</div>}
        {unsaved&&saveFailed&&!busy&&<button type="button" className="btn-sm" onClick={leaveWithoutSaving}>Salir sin guardar</button>}
        {!closed && <button type="button" className="btn-close" disabled={!!busy||!canClose} onClick={closeAndPush}>{busy === 'close' ? 'Enviando nota…' : 'Enviar Nota'}</button>}
        {closed && !pushed && <button type="button" className="btn-close" disabled={!!busy} onClick={pushToNotas}>{busy === 'push' ? 'Enviando nota…' : 'Enviar Nota'}</button>}
        {closed && pushed && <div className="rev-closed">✓ Revisión cerrada y nota registrada en <b>Mis Notas</b>.</div>}
        {closed && pushed && pdfState && (
          <div className="rev-closed">
            {pdfState.existe ? (
              <button type="button" className="btn-close" disabled={!!busy} onClick={downloadWrittenPdf}>
                {busy === 'download' ? 'Recuperando PDF…' : 'Descargar PDF escrito'}
              </button>
            ) : pdfState.requiere_preparacion ? (
              <span>PDF no disponible.</span>
            ) : (
              <button type="button" className="btn-close" disabled={!!busy} onClick={generateWrittenPdf}>
                {busy === 'pdf' ? 'Generando PDF…' : 'Generar PDF escrito'}
              </button>
            )}
          </div>
        )}
        {pdfError && <div className="rev-live-err">⚠ {pdfError}</div>}
      </aside>

      <div className="rev-main" ref={mainRef}>
        <ExamShell exam={exam} answers={answers} mode="review" showKey={true}
          shell="premium" density="compact" review={reviewApi} plan={attempt.PLAN||''}
          onOpenScript={setScriptSec}
          meta={{ nombre:attempt.NOMBRE || '', fecha:normalizeBackendDate(attempt.SUBMITTED_AT), grupo:attempt.COD_GRUPO || '', opcion:String(attempt.EXAM_ID || '').toUpperCase().split('_').pop(), scoreLabel:`${displayScore} / 100` }} />
      </div>
    </div>
  );
}

function TeacherWrittenLiveInbox() {
  const grupos = examTeacherSessionGroups();
  const [grupo, setGrupo] = useState(grupos[0] || '');
  const [rows, setRows] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState('');
  const [selected, setSelected] = useState(null);
  // Las ya enviadas se consultan aparte: ahí están la revisión cerrada y el PDF de la reposición.
  const [enviadas, setEnviadas] = useState(false);
  const [focus, setFocus] = useState(null);
  const [focusError, setFocusError] = useState('');
  const requestSeq = React.useRef(0);
  const lastLoadedList = React.useRef('');
  const selectedRef = React.useRef(null);
  useEffect(() => { selectedRef.current=selected; },[selected]);
  // EXUI-05C: focus comes only from the same-origin authenticated Campus parent.
  // It selects a group, lesson and optional student; never opens a draft or
  // issues an activation POST. CORE's examReviewInbox verifies authorization.
  useEffect(() => {
    const onFocusMessage=e=>{
      if(e.origin!==window.location.origin||e.source!==window.parent||
         e.data?.type!=='F111_EXUI05C_WRITTEN_FOCUS')return;
      const ses=getExamParentSession();
      const role=String(ses?.rol||ses?.role||'').toLowerCase();
      if(!['teacher','docente'].includes(role))return;
      const g=String(e.data.grupo||'').trim().toUpperCase(),
        level=String(e.data.nivel||'').trim().toUpperCase(),
        lesson=Number(e.data.leccion),
        student=String(e.data.cod_estudiante||'').trim();
      if(!/^[A-Z0-9][A-Z0-9-]{5,45}$/.test(g)||
        !['B1','B2','I1','I2'].includes(level)||![18,32].includes(lesson)||
        (student&&!/^[A-Za-z0-9_-]{2,60}$/.test(student)))return;
      if(selectedRef.current){
        setFocusError('Cerrá la revisión actual antes de cambiar de estudiante o examen.');
        return;
      }
      setFocus({grupo:g,nivel:level,leccion:lesson,cod_estudiante:student});
      setFocusError('');
      setGrupo(g);
    };
    window.addEventListener('message',onFocusMessage);
    if(window.parent&&window.parent!==window)
      window.parent.postMessage({type:'F111_EXUI05C_WRITTEN_READY'},window.location.origin);
    return()=>window.removeEventListener('message',onFocusMessage);
  },[]);
  useEffect(() => {
    if (!grupos.length) return;
    if (!grupo) setGrupo(grupos[0]);
  }, [grupos.join('|')]);

  const load = useCallback(async (silent) => {
    const g = String(grupo || '').trim();
    const seq = ++requestSeq.current;
    if (!g) {
      setRows([]); setSummary(null); setMsg('');
      setErr('No se encontró un grupo docente asignado para consultar entregas.');
      return;
    }
    // Retain already verified rows during the automatic same-group refresh,
    // but never show previous-group rows while a new group is being checked.
    const lista=g+(enviadas?'|enviadas':'');
    if(lastLoadedList.current!==lista){
      setRows([]);setSummary(null);
      lastLoadedList.current=lista;
    }
    setLoading(true); setErr(''); if (!silent) setMsg('');
    // A forged group in a UI message is NOT a teacher permission: only this
    // authorized server response may populate the scoped inbox.
    const r = await postExamBackend('examReviewInbox', { cod_grupo:g, queue:enviadas?'PUSHED':'NEEDS_ACTION', limit:120 });
    if(seq!==requestSeq.current)return;
    setLoading(false);
    if (r && r.ok===true && Array.isArray(r.rows) &&
        (!r.grupo || String(r.grupo).trim().toUpperCase()===g)) {
      const scoped=r.rows.filter(row=>String(row.COD_GRUPO||'').trim().toUpperCase()===g);
      if(scoped.length!==r.rows.length){
        setRows([]);setSummary(null);
        setErr('La bandeja devolvió entregas sin grupo verificable. No se muestran registros de otros grupos.');
        return;
      }
      setRows(scoped);
      setSummary(r.summary || null);
      if (!silent) setMsg(`${scoped.length} entregas`);
    } else {
      setRows([]); setSummary(null);
      setErr(examTeacherSafeUserError(r && (r.mensaje || r.error), 'No se pudieron consultar las entregas.', 'review_inbox'));
    }
  }, [grupo, enviadas]);

  useEffect(() => { setSelected(null); load(true); }, [grupo, load, focus?.leccion, focus?.cod_estudiante]);
  useEffect(() => {
    if (!grupo || selected) return undefined;
    // Solo se consulta con la pestaña a la vista: cada 30 segundos y al volver a ella.
    let last = Date.now();
    const refresh = (min) => {
      if (document.visibilityState === 'hidden' || Date.now() - last < min) return;
      last = Date.now();
      load(true);
    };
    const timer = window.setInterval(() => refresh(0), 30000);
    const onReturn = () => refresh(5000);
    window.addEventListener('focus', onReturn);
    document.addEventListener('visibilitychange', onReturn);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', onReturn);
      document.removeEventListener('visibilitychange', onReturn);
    };
  }, [grupo, selected, load]);

  if (selected) return <TeacherWrittenBackendReviewF940 row={selected} onBack={()=>{ setSelected(null); load(true); }} onDone={()=>load(true)} />;

  const counts = summary || {};
  const pendingCount = Number(counts.needs_action != null ? counts.needs_action : rows.length) || 0;
  const pushedCount = Number(counts.pushed_to_notas || 0) || 0;
  const scopedFocus=focus&&focus.grupo===grupo?focus:null;
  const visibleRows=scopedFocus?rows.filter(row=>{
    const lesson=Number(row.LECCION|| (String(row.TEST_CODE||'').toUpperCase()==='TEST2'?32:18));
    const student=String(row.COD_ESTUDIANTE||row.CODIGO||'').trim();
    return String(row.COD_GRUPO||'').trim().toUpperCase()===scopedFocus.grupo&&
      String(row.NIVEL||'').trim().toUpperCase()===scopedFocus.nivel&&
      lesson===scopedFocus.leccion&&
      (!scopedFocus.cod_estudiante||student===scopedFocus.cod_estudiante);
  }):rows;
  const panelGroups=grupos;

  return (
    <div className="tchwrap">
      <div className="tch-head tch-head-explain">
        <div>
          <div className="tch-kicker">ENTREGAS DEL ESTUDIANTE</div>
          <h2 className="tch-title">Exámenes escritos entregados</h2>
        </div>
        <div className="tch-stats">
          <div className="tch-stat"><b>{pendingCount}</b><span>requieren atención</span></div>
          <div className="tch-stat"><b>{pushedCount}</b><span>ya están en Mis Notas</span></div>
        </div>
      </div>

      <div className="tch-groups-panel">
        <div className="tch-groups-label">
          {scopedFocus?'GRUPO SELECCIONADO EN MIS EXÁMENES':'GRUPOS'}
        </div>
        {!scopedFocus&&<div className="tch-groups-row" role="tablist" aria-label="Grupos del docente">
          {panelGroups.length ? panelGroups.map(g => (
            <button key={g} type="button" role="tab" aria-selected={grupo===g}
              className={`tch-group-card${grupo===g?' active':''}`}
              onClick={()=>{setFocus(null);setFocusError('');setGrupo(g);}}>
              <span>{examTeacherGroupLabelF88(g)}</span>
              <small>{examTeacherShortGroupF940(g)}</small>
            </button>
          )) : <div className="tch-group-empty">Sin grupos asignados.</div>}
          <button type="button" className="tch-refresh" disabled={loading || !grupo} onClick={()=>load(false)}>{loading ? 'Actualizando…' : 'Actualizar entregas'}</button>
        </div>}
        {scopedFocus&&<div data-f111-written-focus="true" role="status"
          style={{padding:'10px 12px',marginTop:10,border:'1px solid #C9D7E6',borderRadius:8,background:'#F3F7FC',fontSize:12}}>
          <b>Grupo:</b> {scopedFocus.grupo} · {scopedFocus.nivel} ·
          lección {scopedFocus.leccion}
          {scopedFocus.cod_estudiante?' · estudiante '+scopedFocus.cod_estudiante:''}
          <button type="button" className="tch-refresh"
            style={{marginLeft:10}} onClick={()=>{
              setFocus(null);setFocusError('');
              if(!grupos.includes(grupo))setGrupo(grupos[0]||'');
            }}>
            Ver todas las entregas de este grupo
          </button>
          <button type="button" className="tch-refresh" disabled={loading}
            onClick={()=>load(false)} style={{marginLeft:8}}>
            {loading?'Actualizando…':'Actualizar entregas'}
          </button>
        </div>}
        <div role="group" aria-label="Entregas que se muestran" style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:10}}>
          {[[false,'Por revisar'],[true,'Ya enviadas a Mis Notas']].map(([valor,texto])=>(
            <button key={texto} type="button" className="tch-refresh" aria-pressed={enviadas===valor}
              style={Object.assign({marginLeft:0},enviadas===valor?null:{background:'#fff',color:'#001E47',boxShadow:'inset 0 0 0 1px #C9D7E6'})}
              onClick={()=>setEnviadas(valor)}>{texto}</button>
          ))}
        </div>
        {msg && <div className="ex-okmsg">✓ {msg}</div>}
        {err && <div className="ex-errmsg">⚠ {err}</div>}
        {focusError && <div role="alert" className="ex-errmsg">⚠ {focusError}</div>}
      </div>

      <div className="tch-table-wrap">
        <table className="tch-table">
          <thead><tr><th>Estudiante</th><th>Examen</th><th>Enviado</th><th>Estado</th><th>Acción</th></tr></thead>
          <tbody>
            {!visibleRows.length && <tr><td colSpan="5"><div className="tch-empty-state">
              <b>{loading?'Verificando entregas autorizadas…':err?'No se pueden mostrar entregas.':
                enviadas?'Todavía no hay exámenes enviados a Mis Notas.':
                scopedFocus?'Sin entregas pendientes para esta selección.':'No hay exámenes enviados que requieran atención.'}</b>
            </div></td></tr>}
            {visibleRows.map((r, i) => (
              <tr key={r.ATTEMPT_ID || r.REVIEW_ID || i}>
                <td><b>{r.NOMBRE || r.CODIGO || '—'}</b><span className="tch-code">{r.CODIGO || r.COD_ESTUDIANTE || '—'}</span></td>
                <td><b>{r.NIVEL || '—'} · Lección {r.LECCION || (String(r.TEST_CODE||'').toUpperCase()==='TEST2'?32:18)}</b><span className="tch-code">{r.EXAM_ID || r.TEST_CODE || '—'}</span></td>
                <td>{normalizeBackendDate(r.SUBMITTED_AT || r.UPDATED_AT) || '—'}</td>
                <td><span className={`tch-pill bucket-${String(r.bucket||'').toLowerCase()}`}>{examTeacherBucketLabelF940(r)}</span></td>
                <td><button type="button" className="tch-review-open" onClick={()=>setSelected(r)}>{examTeacherActionLabelF940(r)}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PonderacionModelo() {
  const [open, setOpen] = useState(false);
  const rows = window.PONDERACION_MODELO();
  const totCon = rows.reduce((s,r)=>s+r.con_ina,0);
  const totSin = rows.reduce((s,r)=>s+r.sin_ina,0);
  return (
    <div className="pmodel">
      <button className="pmodel-h" onClick={()=>setOpen(o=>!o)}>
        <span className="pmodel-ttl">Modelo de ponderación por plan · CON INA / SIN INA</span>
        <span className="pmodel-sub">La ponderación no es fija — depende del plan del estudiante</span>
        <span className="pmodel-chev">{open?'▾':'▸'}</span>
      </button>
      {open && (
        <table className="pmodel-table">
          <thead><tr><th>Evaluación</th><th>CON INA</th><th>SIN INA</th></tr></thead>
          <tbody>
            {rows.map((r,i)=>(
              <tr key={i} className={/Escrito/.test(r.item)?'pm-w':''}>
                <td>{r.item}</td>
                <td><b>{r.con_ina}%</b></td>
                <td><b>{r.sin_ina===0?'—':r.sin_ina+'%'}</b></td>
              </tr>
            ))}
            <tr className="pm-tot"><td>Total</td><td>{totCon}%</td><td>{totSin}%</td></tr>
          </tbody>
        </table>
      )}
    </div>
  );
}



function testCodeFromLeccion(leccion) {
  return Number(leccion) === 18 ? 'TEST1' : 'TEST2';
}

function leccionFromTestCode(test) {
  return test === 'TEST2' ? 32 : 18;
}

function getExamParentSession() {
  try {
    if (!window.parent || window.parent === window) return null;
    if (typeof window.parent.getSesion !== 'function') return null;
    return window.parent.getSesion();
  } catch (_) {
    return null;
  }
}

function getExamParentToken() {
  try {
    if (window.parent && window.parent !== window && typeof window.parent.getSessionToken === 'function') {
      return window.parent.getSessionToken() || '';
    }
  } catch (_) {}
  const ses = getExamParentSession();
  return ses && typeof ses.token === 'string' ? ses.token : '';
}

function getExamAppsScriptUrl() {
  try {
    if (window.parent && window.parent !== window && window.parent.APPS_SCRIPT_URL) return window.parent.APPS_SCRIPT_URL;
  } catch (_) {}
  return window.APPS_SCRIPT_URL || '';
}

async function postExamBackend(fn, payload = {}, timeoutMs = 25000) {
  const url = getExamAppsScriptUrl();
  const token = getExamParentToken();
  if (!url) return { ok:false, error:'apps_script_url_no_disponible', mensaje:'No se encontró APPS_SCRIPT_URL desde el campus padre.' };
  if (!token) return { ok:false, error:'token_no_disponible', mensaje:'No se encontró el token de la sesión activa.' };
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = window.setTimeout(() => { try { if (controller) controller.abort(); } catch (_) {} }, timeoutMs);
  try {
    const res = await fetch(`${url}?fn=${encodeURIComponent(fn)}`, {
      method:'POST',
      headers:{ 'Content-Type':'text/plain;charset=utf-8' },
      body:JSON.stringify(Object.assign({ fn, token }, payload || {})),
      signal:controller ? controller.signal : undefined,
      cache:'no-store',
    });
    const raw = await res.text();
    let data = null;
    try { data = raw ? JSON.parse(raw) : {}; }
    catch (_) { return { ok:false, error:'respuesta_backend_no_json', mensaje:`Apps Script respondió en formato inválido (HTTP ${res.status}).` }; }
    if (!res.ok && data && data.ok !== false) return Object.assign({}, data, { ok:false, error:data.error || `http_${res.status}`, mensaje:data.mensaje || `Apps Script respondió con HTTP ${res.status}.` });
    return data;
  } catch (e) {
    if (e && e.name === 'AbortError') return { ok:false, error:'backend_timeout', mensaje:'La consulta tardó más de 25 segundos. Presioná Actualizar para reintentar.' };
    return { ok:false, error:'conexion', mensaje:e && e.message ? e.message : String(e) };
  } finally {
    window.clearTimeout(timer);
  }
}

// La hoja entrega las fechas en hora universal; acá se muestran en hora de Costa Rica (siempre UTC-6).
function normalizeBackendDate(v) {
  const s = String(v || '').trim();
  const t = /^\d{4}-\d\d-\d\dT[\d:.]+Z$/.test(s) ? Date.parse(s) : NaN;
  return Number.isNaN(t) ? s.replace('T', ' ') : new Date(t - 216e5).toISOString().slice(0, 16).replace('T', ' ');
}

const EXAM_STATUS_TEXT = { DRAFT:'Borrador', SCHEDULED:'Programada', OPEN:'Abierta', CLOSED:'Cerrada', CANCELLED:'Cancelada', STARTED:'En curso', SUBMITTED:'Entregado', REVIEWED:'Revisado', PENDING:'Sin revisar', IN_REVIEW:'En revisión', VOID:'Anulado', SUBMITTED_WITHOUT_REVIEW:'Sin revisar', CLOSED_NOT_PUSHED:'Falta enviar la nota', PUSHED:'En Mis Notas', OTHER:'Otro' };
function examStatusText(v) { return EXAM_STATUS_TEXT[String(v || '').toUpperCase()] || v || '—'; }

function normalizeBackendPlan(v) {
  return String(v || '').toUpperCase().replace(/\s+/g, '_');
}

function normalizeBackendTipo(v) {
  return String(v || '').toUpperCase().replace(/\s+/g, '_');
}

function statusClass(st) {
  return String(st || 'DRAFT').toLowerCase();
}

function examAdminSafeUserError(response, fallback, context) {
  const raw = response && (response.mensaje || response.error || (response.errores && response.errores.join(' · ')));
  const detail = String(raw == null ? '' : raw).trim();
  if (detail) console.warn('[CS21A210BC][AdminMode][' + (context || 'unknown') + ']', detail);
  return fallback;
}

function ActivationBackendPanel({ onPreview }) {
  const [open, setOpen] = useState(true);
  const [grupo, setGrupo] = useState('');
  const [nivel, setNivel] = useState('B1');
  const [test, setTest] = useState('TEST1');
  const [opcion, setOpcion] = useState('A');
  const [plan, setPlan] = useState('CON_INA');
  const [tipo, setTipo] = useState('ORDINARIO');
  const [abre, setAbre] = useState('');
  const [cierra, setCierra] = useState('');
  const [timeLimit, setTimeLimit] = useState(90);
  const [allowLate, setAllowLate] = useState('NO');
  const [notes, setNotes] = useState('');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const session = getExamParentSession() || {};
  const isSuper = String(session.rol || '').toLowerCase() === 'superadmin';

  const leccion = leccionFromTestCode(test);
  const entry = CATALOGO.find(e => e.nivel === nivel && e.leccion === leccion && e.opcion === opcion) || null;
  const exam = entry && entry.contenido_real ? entry : null;
  const tema = NIVEL_TEMA[nivel];
  const valor = entry ? planValor(entry.ponderacion_por_plan, plan.toLowerCase()) : '—';

  const payload = () => ({
    cod_grupo: grupo.trim(),
    nivel,
    test_code: test,
    leccion,
    opcion,
    plan: normalizeBackendPlan(plan),
    tipo: normalizeBackendTipo(tipo),
    open_at: normalizeBackendDate(abre),
    close_at: normalizeBackendDate(cierra),
    time_limit_min: Number(timeLimit) || 90,
    allow_late: allowLate,
    max_attempts: 1,
    notes: notes.trim(),
  });

  const warnings = [];
  if (!grupo.trim()) warnings.push('Grupo requerido para guardar activación real.');
  if (!abre || !cierra) warnings.push('Apertura y cierre requeridos para operación real.');
  if (!exam) warnings.push('No hay contenido oficial para esta combinación.');
  if (opcion === 'B' && tipo === 'ORDINARIO') warnings.push('Opción B ordinaria debe usarse solo si administración lo autoriza.');

  const setResult = (r, okMsg) => {
    if (r && r.ok) {
      setErr('');
      setMsg(okMsg || r.mensaje || 'Operación realizada.');
    } else {
      setMsg('');
      setErr(examAdminSafeUserError(r, 'No se pudo completar la operación.', 'activation'));
    }
  };

  const loadRows = async () => {
    setLoading(true); setErr('');
    const r = await postExamBackend('examListActivations', {});
    setLoading(false);
    if (r && r.ok) { setRows(Array.isArray(r.rows) ? r.rows.reverse() : []); setMsg(`Activaciones cargadas: ${r.total || 0}`); }
    else setResult(r);
  };

  useEffect(() => { if (open) loadRows(); }, []);

  const setupSheets = async () => {
    setLoading(true);
    const r = await postExamBackend('examSetupSheets', {});
    setLoading(false);
    setResult(r, 'Hojas de exámenes verificadas/creadas.');
    if (r && r.ok) loadRows();
  };

  const createActivation = async (status) => {
    if (warnings.length) { setErr('No guardé: ' + warnings.join(' ')); setMsg(''); return; }
    if (status === 'OPEN' && !window.confirm(`¿Crear y abrir ya el examen ${entry.id} para el grupo ${grupo.trim()}?`)) return;
    setLoading(true);
    const r = await postExamBackend('examCreateActivation', Object.assign(payload(), { status }));
    setLoading(false);
    setResult(r, `Activación creada: ${examStatusText(status).toLowerCase()}.`);
    if (r && r.ok) loadRows();
  };

  const changeStatus = async (fn, id, label, question) => {
    if (!id || !window.confirm(question)) return;
    setLoading(true);
    const r = await postExamBackend(fn, { activation_id:id });
    setLoading(false);
    setResult(r, label);
    if (r && r.ok) loadRows();
  };

  return (
    <div className="actbox" style={{ '--lvl':tema.color, '--lvl-soft':tema.soft, '--lvl-ink':tema.ink }}>
      <button className="actbox-h" onClick={()=>setOpen(v=>!v)}>
        <div>
          <div className="actbox-k">ACTIVACIONES DE EXÁMENES</div>
          <div className="actbox-t">Crear, abrir y cerrar activaciones</div>
          <div className="actbox-s">Una activación abierta deja el examen disponible para ese grupo en su lección. No envía notas.</div>
        </div>
        <span className="actbox-state">Datos reales</span>
        <span className="pmodel-chev">{open ? '▴' : '▾'}</span>
      </button>
      {open && (
        <div className="actbox-body actbox-body-live">
          <div>
            <div className="actform">
              <label><span>Grupo</span><input value={grupo} onChange={e=>setGrupo(e.target.value)} placeholder="Ej. B1-LM6A9-C32026-001" /></label>
              <label><span>Nivel</span><select value={nivel} onChange={e=>setNivel(e.target.value)}>{Object.keys(NIVEL_TEMA).map(k=><option key={k} value={k}>{k} · {NIVEL_TEMA[k].nombre}</option>)}</select></label>
              <label><span>Prueba</span><select value={test} onChange={e=>setTest(e.target.value)}><option value="TEST1">Test 1 · Lección 18</option><option value="TEST2">Test 2 · Lección 32</option></select></label>
              <label><span>Opción</span><select value={opcion} onChange={e=>setOpcion(e.target.value)}><option value="A">A · ordinaria</option><option value="B">B · reposición/caso autorizado</option></select></label>
              <label><span>Plan</span><select value={plan} onChange={e=>setPlan(e.target.value)}><option value="CON_INA">CON INA · 5%</option><option value="SIN_INA">SIN INA · 15%</option></select></label>
              <label><span>Tipo</span><select value={tipo} onChange={e=>setTipo(e.target.value)}><option value="ORDINARIO">Ordinario</option><option value="REPOSICION">Reposición</option><option value="EXTRAORDINARIO">Extraordinario</option></select></label>
              <label><span>Apertura</span><input type="datetime-local" value={abre} onChange={e=>setAbre(e.target.value)} /></label>
              <label><span>Cierre</span><input type="datetime-local" value={cierra} onChange={e=>setCierra(e.target.value)} /></label>
              <label><span>Tiempo límite</span><input type="number" min="1" value={timeLimit} onChange={e=>setTimeLimit(e.target.value)} /></label>
              <label><span>Entrega tardía</span><select value={allowLate} onChange={e=>setAllowLate(e.target.value)}><option value="NO">NO</option><option value="SI">SI</option></select></label>
            </div>
            <label className="actnotes"><span>Notas internas</span><textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Observación administrativa opcional" /></label>
          </div>

          <div className="actsummary">
            <div className="actpick">
              <span className="adcard-lvl">{tema.code}</span>
              <span className={`mini-opt opt-${opcion}`}>{opcion}</span>
              <b>{entry ? entry.id : 'SIN EXAMEN'}</b>
            </div>
            <div className="actgrid">
              <div><span>Contenido</span><b>{exam ? 'oficial' : 'no disponible'}</b></div>
              <div><span>Valor</span><b>{valor}</b></div>
              <div><span>Lección</span><b>{leccion}</b></div>
              <div><span>Duración</span><b>{Number(timeLimit) || 90} min</b></div>
            </div>
            <div className="actwarns">
              {warnings.map((w,i)=><div key={i}>⚠ {w}</div>)}
              <div>Guardada como borrador no la ve nadie. Abierta, el grupo ya puede iniciar el examen.</div>
            </div>
            {msg && <div className="ex-okmsg">✓ {msg}</div>}
            {err && <div className="ex-errmsg">⚠ {err}</div>}
            <div className="actactions">
              <button className="btn-sm" disabled={!exam} onClick={()=>entry && onPreview(entry)}>Ver examen</button>
              <button className="btn-sm" disabled={loading} onClick={setupSheets}>Verificar hojas</button>
              <button className="btn-sm" disabled={loading || warnings.length>0} onClick={()=>createActivation('DRAFT')}>Guardar borrador</button>
              <button className="btn-sm" disabled={loading || warnings.length>0} onClick={()=>createActivation('SCHEDULED')}>Programar</button>
              <button className="ad-meta-btn" disabled={loading || warnings.length>0} onClick={()=>createActivation('OPEN')}>Crear y abrir</button>
              <button className="ad-meta-btn" disabled={loading} onClick={loadRows}>Refrescar lista</button>
            </div>
          </div>

          <div className="actlist">
            <div className="actlist-h">
              <b>Activaciones registradas</b>
              <span>{loading ? 'Cargando…' : `${rows.length} filas`}</span>
            </div>
            <div className="acttable-wrap">
              <table className="acttable">
                <thead><tr><th>Estado</th><th>Grupo</th><th>Examen</th><th>Ventana</th><th>Tipo</th><th>Acciones</th></tr></thead>
                <tbody>
                  {!rows.length && <tr><td colSpan="6" className="actempty">Sin activaciones registradas todavía.</td></tr>}
                  {rows.map((r,i)=>{
                    const id = r.ACTIVATION_ID || r.activation_id;
                    const st = r.STATUS || 'DRAFT';
                    return <tr key={id || i}>
                      <td><span className={`actstatus ${statusClass(st)}`}>{examStatusText(st)}</span></td>
                      <td><b>{r.COD_GRUPO || '—'}</b><small>{r.NIVEL || '—'} · {r.PLAN || '—'}</small></td>
                      <td><code>{r.EXAM_ID || '—'}</code><small>{r.TEST_CODE || '—'} · Op. {r.OPCION || '—'}</small></td>
                      <td><small>{normalizeBackendDate(r.OPEN_AT) || 'sin apertura'}</small><small>{normalizeBackendDate(r.CLOSE_AT) || 'sin cierre'}</small></td>
                      <td>{r.TIPO || '—'}</td>
                      <td className="actrow-actions">
                        {st !== 'OPEN' && st !== 'CLOSED' && st !== 'CANCELLED' && <button onClick={()=>changeStatus('examOpenActivation', id, 'Activación abierta.', `¿Abrir el examen ${r.EXAM_ID || ''} para el grupo ${r.COD_GRUPO || ''}? El grupo ya podrá iniciarlo.`)} disabled={loading}>Abrir</button>}
                        {st === 'OPEN' && <button onClick={()=>changeStatus('examCloseActivation', id, 'Activación cerrada.', `¿Cerrar el examen ${r.EXAM_ID || ''} del grupo ${r.COD_GRUPO || ''}? Desde aquí no se puede volver a abrir.`)} disabled={loading}>Cerrar</button>}
                        {isSuper && st !== 'CANCELLED' && <button onClick={()=>changeStatus('examCancelActivation', id, 'Activación cancelada.', `¿Cancelar la activación del examen ${r.EXAM_ID || ''} del grupo ${r.COD_GRUPO || ''}? No se puede deshacer desde aquí.`)} disabled={loading}>Cancelar</button>}
                      </td>
                    </tr>;
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


function parseJsonMaybe(text) {
  if (!text) return null;
  if (typeof text === 'object') return text;
  try { return JSON.parse(String(text)); } catch (_) { return null; }
}

function compactDate(v) {
  return normalizeBackendDate(v) || '—';
}

function attemptStatusClass(st) {
  return String(st || 'STARTED').toLowerCase();
}

function BackendOperationsPanel({academicOnly=false}={}) {
  const [open, setOpen] = useState(false);
  const [attempts, setAttempts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [attemptId, setAttemptId] = useState('');
  const [selected, setSelected] = useState(null);
  const [review, setReview] = useState(null);
  const [publicExamId, setPublicExamId] = useState('B1_WRITTEN_L18_TEST1_A');
  const [publicPlan, setPublicPlan] = useState('CON_INA');
  const [publicPayload, setPublicPayload] = useState(null);
  const [reviewDraft, setReviewDraft] = useState({ final_score_100:'', comments:'', student_feedback:'' });
  const [pushOnClose, setPushOnClose] = useState(false);
  const [pushForce, setPushForce] = useState(false);
  const [lastPushResult, setLastPushResult] = useState(null);
  const [inboxRows, setInboxRows] = useState([]);
  const [inboxSummary, setInboxSummary] = useState(null);
  const [inboxFilters, setInboxFilters] = useState({ cod_grupo:'', nivel:'', queue:'NEEDS_ACTION', search:'', limit:'50' });
  const [auditRows, setAuditRows] = useState([]);
  const [auditSummary, setAuditSummary] = useState(null);
  const [auditFilters, setAuditFilters] = useState({ cod_grupo:'', nivel:'', action:'', target_id:'', search:'', limit:'100' });
  const [signalRows, setSignalRows] = useState([]);
  const [signalSummary, setSignalSummary] = useState(null);
  const [signalFilters, setSignalFilters] = useState({ cod_grupo:'', nivel:'', severity:'', type:'', search:'', limit:'100' });
  const [diagResult, setDiagResult] = useState(null);
  const [diagSample, setDiagSample] = useState(false);
  const [qaReady, setQaReady] = useState(null);
  const [closure, setClosure] = useState(null);
  const [masterIndex, setMasterIndex] = useState(null);
  const [pdfNote, setPdfNote] = useState(null);

  const setResult = (r, okMsg) => {
    if (r && r.ok) { setErr(''); setMsg(okMsg || r.mensaje || 'Operación realizada.'); }
    else { setMsg(''); setErr(examAdminSafeUserError(r, 'No se pudo completar la operación.', 'backend_operations')); }
  };

  const loadAttempts = async () => {
    setLoading(true);
    const r = await postExamBackend('examListAttempts', {});
    setLoading(false);
    if (r && r.ok) { setAttempts(Array.isArray(r.rows) ? r.rows.reverse() : []); setMsg(`Intentos cargados: ${r.total || 0}`); setErr(''); }
    else setResult(r);
  };

  const loadReviews = async () => {
    setLoading(true);
    const r = await postExamBackend('examListReviews', {});
    setLoading(false);
    if (r && r.ok) { setReviews(Array.isArray(r.rows) ? r.rows.reverse() : []); setMsg(`Revisiones cargadas: ${r.total || 0}`); setErr(''); }
    else setResult(r);
  };

  const setInboxFilter = (key, value) => {
    setInboxFilters(f => Object.assign({}, f, { [key]: value }));
  };

  const loadInbox = async (patch) => {
    const next = Object.assign({}, inboxFilters, patch || {});
    setInboxFilters(next);
    setLoading(true);
    const payload = {
      cod_grupo: String(next.cod_grupo || '').trim(),
      nivel: next.nivel,
      queue: next.queue,
      search: String(next.search || '').trim(),
      limit: Number(next.limit) || 50
    };
    const r = await postExamBackend('examReviewInbox', payload);
    setLoading(false);
    if (r && r.ok) {
      setInboxRows(Array.isArray(r.rows) ? r.rows : []);
      setInboxSummary(r.summary || null);
      setErr('');
      setMsg(`Bandeja F45 cargada: ${r.total || 0} filas visibles · ${r.summary ? r.summary.needs_action : 0} requieren acción.`);
    } else {
      setInboxRows([]);
      setInboxSummary(null);
      setResult(r);
    }
  };



  const setAuditFilter = (key, value) => {
    setAuditFilters(f => Object.assign({}, f, { [key]: value }));
  };

  const loadAuditTrail = async (patch) => {
    const next = Object.assign({}, auditFilters, patch || {});
    setAuditFilters(next);
    setLoading(true);
    const payload = {
      cod_grupo: String(next.cod_grupo || '').trim(),
      nivel: next.nivel,
      action: String(next.action || '').trim(),
      target_id: String(next.target_id || '').trim(),
      search: String(next.search || '').trim(),
      limit: Number(next.limit) || 100
    };
    const r = await postExamBackend('examAuditTrail', payload);
    setLoading(false);
    if (r && r.ok) {
      setAuditRows(Array.isArray(r.rows) ? r.rows : []);
      setAuditSummary(r.summary || null);
      setErr('');
      setMsg(`Bitácora F46 cargada: ${r.total || 0} logs visibles · ${r.summary ? r.summary.errores : 0} alertas/error.`);
    } else {
      setAuditRows([]);
      setAuditSummary(null);
      setResult(r);
    }
  };


  const setSignalFilter = (key, value) => {
    setSignalFilters(f => Object.assign({}, f, { [key]: value }));
  };

  const loadIntegritySignals = async (patch) => {
    const next = Object.assign({}, signalFilters, patch || {});
    setSignalFilters(next);
    setLoading(true);
    const payload = {
      cod_grupo: String(next.cod_grupo || '').trim(),
      nivel: next.nivel,
      severity: next.severity,
      type: next.type,
      search: String(next.search || '').trim(),
      limit: Number(next.limit) || 100
    };
    const r = await postExamBackend('examIntegritySignals', payload);
    setLoading(false);
    if (r && r.ok) {
      setSignalRows(Array.isArray(r.rows) ? r.rows : []);
      setSignalSummary(r.summary || null);
      setErr('');
      setMsg(`Señales F47 cargadas: ${r.total || 0} visibles · ${r.summary ? ((r.summary.critical || 0) + (r.summary.high || 0)) : 0} altas/críticas.`);
    } else {
      setSignalRows([]);
      setSignalSummary(null);
      setResult(r);
    }
  };


  const loadDiagnosticCenter = async () => {
    setLoading(true);
    const r = await postExamBackend('examDiagnosticCenter', { include_sample: diagSample ? 'SI' : 'NO' });
    setLoading(false);
    if (r && r.ok) {
      setDiagResult(r);
      setErr('');
      const issues = Array.isArray(r.issues) ? r.issues.length : 0;
      const counts = r.counts || {};
      setMsg(`Diagnóstico F48 cargado: ${issues} alertas · ${counts.attempts || 0} intentos · ${counts.reviews || 0} revisiones.`);
    } else {
      setDiagResult(null);
      setResult(r);
    }
  };


  const loadQaReadiness = async () => {
    setLoading(true);
    const r = await postExamBackend('examQaReadiness', { limit: 300 });
    setLoading(false);
    if (r && r.ok) {
      setQaReady(r);
      setErr('');
      const c = r.status_counts || {};
      setMsg(`Checklist F49 cargado: ${r.decision || '—'} · ${c.FAIL || 0} bloqueos · ${c.WARN || 0} advertencias · ${c.MANUAL || 0} manuales.`);
    } else {
      setQaReady(null);
      setResult(r);
    }
  };


  const loadTechnicalClosure = async () => {
    setLoading(true);
    const r = await postExamBackend('examTechnicalClosure', { limit: 300 });
    setLoading(false);
    if (r && r.ok) {
      setClosure(r);
      setErr('');
      const c = r.readiness_counts || {};
      setMsg(`Cierre F50 cargado: ${r.release_decision || '—'} · ${c.FAIL || 0} bloqueos · ${c.WARN || 0} advertencias.`);
    } else {
      setClosure(null);
      setResult(r);
    }
  };



  const loadCampusMasterIndex = async () => {
    setLoading(true);
    const r = await postExamBackend('examCampusMasterIndex', { limit: 300 });
    setLoading(false);
    if (r && r.ok) {
      setMasterIndex(r);
      setErr('');
      setMsg(`Índice F51 cargado: ${r.decision || '—'} · ${(r.campus_areas || []).length} áreas · ${(r.visual_checklist || []).length} puntos visuales.`);
    } else {
      setMasterIndex(null);
      setResult(r);
    }
  };

  const openInboxReview = async (row) => {
    const id = row && row.ATTEMPT_ID;
    if (!id) return;
    setAttemptId(id);
    if (row.REVIEW_ID) await loadReview(id);
    else await createReview(id);
  };

  const pushReviewIdToNotas = async (reviewId, attemptIdValue) => {
    const rid = String(reviewId || '').trim();
    if (!rid) { setErr('Esta entrega todavía no tiene una revisión para enviar a Mis Notas.'); setMsg(''); return; }
    if (!window.confirm('¿Enviar a Mis Notas la nota de esta revisión?')) return;
    setLoading(true);
    const r = await postExamBackend('examPushReviewToNotas', {
      review_id: rid,
      force: pushForce ? 'SI' : 'NO',
      source: 'admin_panel_f45_inbox'
    });
    setLoading(false);
    setLastPushResult(r || null);
    if (r && r.ok) {
      setErr('');
      setMsg(r.already_pushed ? 'Esta revisión ya estaba enviada a Mis Notas.' : 'Revisión enviada a Mis Notas.');
      if (attemptIdValue) await loadReview(attemptIdValue);
      await loadInbox();
      loadReviews();
    } else setResult(r);
  };

  const inspectAttempt = async (id) => {
    const target = String(id || attemptId || '').trim();
    if (!target) { setErr('Escribí el número de la entrega que querés ver.'); setMsg(''); return; }
    setLoading(true);
    const r = await postExamBackend('examGetAttempt', { attempt_id: target });
    setLoading(false);
    if (r && r.ok) { setSelected(r.attempt || null); setAttemptId(target); setErr(''); setMsg('Entrega cargada. El detalle está al final de esta sección.'); }
    else setResult(r);
  };

  // Administración consulta el PDF archivado; generarlo sigue siendo un paso aparte de la revisión.
  const openWrittenPdf = async (id) => {
    const target = String(id || '').trim();
    if (!target || loading) return;
    const note = (text, ok) => setPdfNote({ id:target, text, ok:!!ok });
    setLoading(true); note('Abriendo el PDF…', true);
    const r = await postExamBackend('reposConsultarPdfEscritoR57', { attempt_id:target, incluir_pdf_base64:'SI' }, 60000);
    setLoading(false);
    if (r && r.ok && r.existe === false) { note('Este examen todavía no tiene PDF. El docente lo genera desde la revisión, después de enviar la nota.'); return; }
    if (r && r.error === 'r57_pdf_escrito_activacion_no_reposicion') { note('Este examen no lleva PDF: solo se archiva el de las reposiciones.'); return; }
    if (!r || !r.ok || !r.pdf_base64) {
      if (r && r.error) console.warn('[R61][pdf]', r.error);
      note('No se pudo abrir el PDF archivado. No se generó otra copia.');
      return;
    }
    try { examSaveWrittenPdfF111(r); note('PDF descargado.', true); }
    catch (_) { note('El navegador no pudo descargar el PDF.'); }
  };

  const loadReview = async (id) => {
    const target = String(id || attemptId || '').trim();
    if (!target) { setErr('Escribí el número de la entrega para cargar su revisión.'); setMsg(''); return null; }
    setLoading(true);
    const r = await postExamBackend('examGetReview', { attempt_id: target });
    setLoading(false);
    if (r && r.ok) {
      setReview(r.review || null);
      setSelected(r.attempt || selected);
      setAttemptId(target);
      setReviewDraft({
        final_score_100: r.review && r.review.FINAL_SCORE_100 != null ? String(r.review.FINAL_SCORE_100) : '',
        comments: r.review && r.review.COMMENTS ? String(r.review.COMMENTS) : '',
        student_feedback: r.review && r.review.STUDENT_FEEDBACK ? String(r.review.STUDENT_FEEDBACK) : '',
      });
      setErr('');
      setMsg('Revisión cargada. El detalle está al final de esta sección.');
      return r.review || null;
    }
    setResult(r);
    return null;
  };

  const createReview = async (id) => {
    const target = String(id || attemptId || '').trim();
    if (!target) { setErr('Escribí el número de la entrega para crear su revisión.'); setMsg(''); return; }
    setLoading(true);
    const r = await postExamBackend('examCreateReviewDraft', { attempt_id: target });
    setLoading(false);
    if (r && r.ok) {
      setAttemptId(target);
      setErr('');
      setMsg(r.existing ? 'Revisión existente recuperada.' : 'Borrador de revisión creado.');
      if (r.review) setReview(r.review);
      else await loadReview(target);
      loadReviews();
    }
    else setResult(r);
  };

  const saveReview = async () => {
    const rid = review && review.REVIEW_ID;
    if (!rid) { setErr('Primero creá o cargá una revisión.'); setMsg(''); return; }
    setLoading(true);
    const r = await postExamBackend('examSaveReviewDraft', {
      review_id: rid,
      final_score_100: reviewDraft.final_score_100,
      comments: reviewDraft.comments,
      student_feedback: reviewDraft.student_feedback,
      manual_adjustments_json: { source:'admin_panel_f45', note:'draft only' },
    });
    setLoading(false);
    if (r && r.ok) { setReview(r.review || review); setErr(''); setMsg('Borrador de revisión guardado.'); loadReviews(); }
    else setResult(r);
  };

  const closeReview = async () => {
    const rid = review && review.REVIEW_ID;
    if (!rid) { setErr('Primero creá o cargá una revisión.'); setMsg(''); return; }
    if (reviewDraft.final_score_100 === '') { setErr('Para cerrar, indicá nota final 0–100.'); setMsg(''); return; }
    if (!window.confirm(`¿Cerrar esta revisión con nota ${reviewDraft.final_score_100}${pushOnClose ? ' y enviarla a Mis Notas' : ''}?`)) return;
    setLoading(true);
    const r = await postExamBackend('examCloseReview', {
      review_id: rid,
      final_score_100: reviewDraft.final_score_100,
      comments: reviewDraft.comments,
      student_feedback: reviewDraft.student_feedback,
      push_to_notas: pushOnClose ? 'SI' : 'NO',
      force: pushForce ? 'SI' : 'NO',
      manual_adjustments_json: { source:'admin_panel_f45', note: pushOnClose ? 'closed and requested Mis Notas push' : 'closed without Mis Notas push' },
    });
    setLoading(false);
    if (r && r.ok) {
      setLastPushResult(r.notas || null);
      setErr('');
      setMsg(pushOnClose
        ? (r.pushed_to_notas === 'SI' ? 'Revisión cerrada y enviada a Mis Notas.' : 'Revisión cerrada, pero Mis Notas no confirmó sincronización. Revisá detalle.')
        : 'Revisión cerrada. No se envió a Mis Notas porque no marcaste la opción.');
      await loadReview(attemptId || (review && review.ATTEMPT_ID));
      loadReviews();
    }
    else setResult(r);
  };

  const pushReviewToNotas = async () => {
    const rid = review && review.REVIEW_ID;
    if (!rid) { setErr('Primero cargá una revisión cerrada.'); setMsg(''); return; }
    if (!window.confirm('¿Enviar a Mis Notas la nota de esta revisión?')) return;
    setLoading(true);
    const r = await postExamBackend('examPushReviewToNotas', {
      review_id: rid,
      force: pushForce ? 'SI' : 'NO',
      source: 'admin_panel_f45_push_button'
    });
    setLoading(false);
    setLastPushResult(r || null);
    if (r && r.ok) {
      setErr('');
      setMsg(r.already_pushed ? 'Esta revisión ya estaba enviada a Mis Notas.' : 'Revisión enviada a Mis Notas.');
      await loadReview(attemptId || (review && review.ATTEMPT_ID));
      loadReviews();
    } else setResult(r);
  };

  const loadPublicPayload = async () => {
    const target = String(publicExamId || '').trim();
    if (!target) { setErr('Indicá EXAM_ID para probar payload público.'); setMsg(''); return; }
    setLoading(true);
    const r = await postExamBackend('examGetPublicExamPayload', { exam_id: target, plan: publicPlan });
    setLoading(false);
    if (r && r.ok) {
      setPublicPayload(r.public_exam || null);
      const raw = JSON.stringify(r.public_exam || {});
      const leaked = /correct|accepted|audioScript|answer_key|answers/i.test(raw);
      setErr(leaked ? 'Alerta: el payload contiene una palabra sensible. Revisar antes de habilitar estudiante.' : '');
      setMsg(leaked ? '' : 'Payload público V10G cargado sin keys evidentes.');
    } else setResult(r);
  };

  return (
    <div className="opsbox">
      <button className="opsbox-h" onClick={()=>setOpen(v=>!v)}>
        <div>
          <div className="opsbox-k">{academicOnly?"GESTIÓN ACADÉMICA":"OPERACIÓN BACKEND · F51"}</div>
          <div className="opsbox-t">{academicOnly?"Intentos, entregas y revisión":"Bandeja + bitácora + diagnóstico + checklist + cierre + índice maestro"}</div>
          <div className="opsbox-s">{academicOnly?"Consultá los resultados y revisá las entregas pendientes.":"Une intentos, revisiones, Mis Notas, auditoría, señales, diagnóstico, cierre técnico e inventario visual GitHub."}</div>
        </div>
        <span className="opsbox-state">Monitoreo seguro</span>
        <span className="pmodel-chev">{open ? '▴' : '▾'}</span>
      </button>
      {open && (
        <div className="opsbox-body">
          <div className="ops-actions">
            <button className="btn-sm" disabled={loading} onClick={loadAttempts}>Listar intentos</button>
            <button className="btn-sm" disabled={loading} onClick={loadReviews}>Listar revisiones</button>
            <label><span>Número de entrega</span><input value={attemptId} onChange={e=>setAttemptId(e.target.value)} placeholder="ATT-..." /></label>
            <button className="btn-sm" disabled={loading} onClick={()=>inspectAttempt()}>Ver entrega</button>
            <button className="ad-meta-btn" disabled={loading} onClick={()=>createReview()}>Crear/abrir revisión</button>
            <button className="btn-sm" disabled={loading} onClick={()=>loadReview()}>Cargar revisión</button>
          </div>
          <div className="ops-warning">
            <b>Regla de seguridad:</b> esta sección no publica exámenes ni crea intentos estudiantiles. Mis Notas solo se toca si la revisión está cerrada y marcás la sincronización explícitamente.
          </div>

          {!academicOnly && <><div className="ops-master">
            <div className="ops-card-h"><b>Índice F51 · mapa maestro del campus</b><span>{masterIndex ? masterIndex.decision : 'sin cargar'}</span></div>
            <div className="ops-actions compact">
              <button className="ad-meta-btn" disabled={loading} onClick={loadCampusMasterIndex}>Cargar índice F51</button>
            </div>
            <div className="ops-warning small">Solo lectura. Sirve para revisar visualmente GitHub: áreas, páginas, archivos, orden de revisión y smoke backend posterior. No aprueba producción.</div>
            {masterIndex && <>
              <div className="ops-kpis master-kpis">
                <span><b>{masterIndex.campus_areas ? masterIndex.campus_areas.length : 0}</b> áreas</span>
                <span><b>{masterIndex.visual_checklist ? masterIndex.visual_checklist.length : 0}</b> checks visuales</span>
                <span><b>{masterIndex.backend_smoke_plan ? masterIndex.backend_smoke_plan.length : 0}</b> smoke backend</span>
                <span><b>{masterIndex.f48_summary && masterIndex.f48_summary.counts ? masterIndex.f48_summary.counts.attempts || 0 : 0}</b> intentos</span>
                <span><b>{masterIndex.f50_summary ? masterIndex.f50_summary.release_decision || '—' : '—'}</b> F50</span>
              </div>
              <div className="master-grid">
                <div className="master-card wide">
                  <h4>Áreas del campus</h4>
                  {(masterIndex.campus_areas || []).map((x,i)=><div className="master-line" key={i}>
                    <b>{x.area}</b><span>{(x.pages || []).join(', ')} · {x.visual_focus}</span>
                  </div>)}
                </div>
                <div className="master-card">
                  <h4>Orden GitHub</h4>
                  {(masterIndex.github_review_order || []).map((x,i)=><div className="diag-line low" key={i}><b>{i+1}</b><span>{x}</span></div>)}
                </div>
                <div className="master-card">
                  <h4>No confundir</h4>
                  {(masterIndex.do_not_confuse || []).map((x,i)=><div className="diag-line warn" key={i}><b>{i+1}</b><span>{x}</span></div>)}
                </div>
              </div>
              <div className="opstable-wrap master-wrap">
                <table className="opstable master-table">
                  <thead><tr><th>#</th><th>Página</th><th>Rol</th><th>Qué revisar visualmente</th><th>Riesgo</th></tr></thead>
                  <tbody>{(masterIndex.visual_checklist || []).map((x,i)=><tr key={x.order || i}>
                    <td><b>{x.order}</b></td><td>{x.page}</td><td>{x.role}</td><td><small>{x.check}</small></td><td><small>{x.risk}</small></td>
                  </tr>)}</tbody>
                </table>
              </div>
              <div className="ops-json compact"><h4>Respuesta F51 para copiar/pegar</h4><pre>{JSON.stringify({ version:masterIndex.version, decision:masterIndex.decision, areas:(masterIndex.campus_areas || []).length, visual_checks:(masterIndex.visual_checklist || []).length, backend_smoke_plan:masterIndex.backend_smoke_plan, do_not_confuse:masterIndex.do_not_confuse, f50_summary:masterIndex.f50_summary }, null, 2)}</pre></div>
            </>}
          </div>

          <div className="ops-closure">
            <div className="ops-card-h"><b>Cierre F50 · paquete técnico de exámenes</b><span>{closure ? closure.release_decision : 'sin cargar'}</span></div>
            <div className="ops-actions compact">
              <button className="ad-meta-btn" disabled={loading} onClick={loadTechnicalClosure}>Cargar cierre F50</button>
            </div>
            <div className="ops-warning small">Solo lectura. Resume release, endpoints, hojas, orden de QA, riesgos abiertos y rollback. No habilita estudiante ni toca Mis Notas.</div>
            {closure && <>
              <div className="ops-kpis closure-kpis">
                <span><b>{closure.release_decision || '—'}</b> decisión release</span>
                <span><b>{closure.readiness_counts ? closure.readiness_counts.FAIL : 0}</b> bloqueos</span>
                <span><b>{closure.readiness_counts ? closure.readiness_counts.WARN : 0}</b> advertencias</span>
                <span><b>{closure.endpoint_map ? closure.endpoint_map.length : 0}</b> endpoints</span>
                <span><b>{closure.sheet_map ? closure.sheet_map.length : 0}</b> hojas/mapas</span>
              </div>
              <div className="closure-grid">
                <div className="closure-card">
                  <h4>Riesgos abiertos</h4>
                  {(closure.open_risks || []).map((x,i)=><div className={`diag-line ${String(x.level || '').toLowerCase()}`} key={i}>
                    <b>{x.level || '—'}</b><span>{x.risk} · {x.mitigation}</span>
                  </div>)}
                </div>
                <div className="closure-card">
                  <h4>No tocar</h4>
                  {(closure.do_not_touch || []).map((x,i)=><div className="diag-line warn" key={i}>
                    <b>{i+1}</b><span>{x}</span>
                  </div>)}
                </div>
                <div className="closure-card">
                  <h4>Rollback</h4>
                  {(closure.rollback_plan || []).slice(0, 7).map((x,i)=><div className={`diag-line ${String(x.severity || '').toLowerCase()}`} key={i}>
                    <b>{x.order}</b><span>{x.action}</span>
                  </div>)}
                </div>
              </div>
              <div className="opstable-wrap closure-wrap">
                <table className="opstable closure-table">
                  <thead><tr><th>#</th><th>Fase</th><th>Prueba QA</th><th>Criterio de aprobación</th></tr></thead>
                  <tbody>{(closure.qa_order || []).map((x,i)=><tr key={x.order || i}>
                    <td><b>{x.order}</b></td><td>{x.phase}</td><td><small>{x.test}</small></td><td><small>{x.pass}</small></td>
                  </tr>)}</tbody>
                </table>
              </div>
              <div className="ops-json compact"><h4>Respuesta F50 para copiar/pegar</h4><pre>{JSON.stringify({ version:closure.version, release_decision:closure.release_decision, readiness_decision:closure.readiness_decision, readiness_counts:closure.readiness_counts, open_risks:closure.open_risks, do_not_touch:closure.do_not_touch }, null, 2)}</pre></div>
            </>}
          </div>

          <div className="ops-diagnostic">
            <div className="ops-card-h"><b>Diagnóstico F48 · centro de pruebas controladas</b><span>{diagResult ? 'cargado' : 'sin cargar'}</span></div>
            <div className="ops-actions compact">
              <label className="ops-checkline"><input type="checkbox" checked={diagSample} onChange={e=>setDiagSample(e.target.checked)} /> <span>Incluir muestra sanitizada de últimas filas</span></label>
              <button className="ad-meta-btn" disabled={loading} onClick={loadDiagnosticCenter}>Cargar diagnóstico F48</button>
            </div>
            <div className="ops-warning small">Solo lectura. No crea intentos, no abre activaciones, no cierra revisiones y no toca Mis Notas. La respuesta sirve para pegarla después y revisar el estado real del backend.</div>
            {diagResult && <>
              <div className="ops-kpis diagnostic-kpis">
                <span><b>{diagResult.issues ? diagResult.issues.length : 0}</b> alertas</span>
                <span><b>{diagResult.counts ? diagResult.counts.activations : 0}</b> activaciones</span>
                <span><b>{diagResult.counts ? diagResult.counts.attempts : 0}</b> intentos</span>
                <span><b>{diagResult.counts ? diagResult.counts.reviews : 0}</b> revisiones</span>
                <span><b>{diagResult.counts ? diagResult.counts.audit_logs : 0}</b> logs</span>
                <span><b>{diagResult.server_now || '—'}</b> servidor</span>
              </div>
              <div className="diag-grid">
                <div className="diag-card">
                  <h4>Hojas</h4>
                  {(diagResult.sheets || []).map(s=><div className={`diag-line ${s.status === 'OK' ? 'ok' : 'warn'}`} key={s.sheet}>
                    <b>{s.sheet}</b><span>{s.exists ? `${s.data_rows || 0} filas · ${s.header_ok ? 'headers OK' : 'faltan headers'}` : 'no existe'}</span>
                  </div>)}
                </div>
                <div className="diag-card">
                  <h4>Endpoints</h4>
                  {(diagResult.endpoints || []).map(e=><div className={`diag-line ${e.function_exists ? 'ok' : 'warn'}`} key={e.endpoint}>
                    <b>{e.endpoint}</b><span>{e.function_exists ? 'función existe' : 'no existe'}</span>
                  </div>)}
                </div>
                <div className="diag-card">
                  <h4>Alertas</h4>
                  {!(diagResult.issues || []).length && <div className="diag-line ok"><b>Sin alertas</b><span>La estructura básica está completa.</span></div>}
                  {(diagResult.issues || []).map((x,i)=><div className={`diag-line ${String(x.severity || '').toLowerCase()}`} key={i}>
                    <b>{x.code || 'ISSUE'}</b><span>{x.message || JSON.stringify(x)}</span>
                  </div>)}
                </div>
              </div>
              <div className="ops-json compact"><h4>Respuesta F48 para copiar/pegar</h4><pre>{JSON.stringify({ version:diagResult.version, server_now:diagResult.server_now, counts:diagResult.counts, issues:diagResult.issues, config:diagResult.config }, null, 2)}</pre></div>
            </>}
          </div>

          <div className="ops-readiness">
            <div className="ops-card-h"><b>Checklist F49 · preparación para QA manual final</b><span>{qaReady ? qaReady.decision : 'sin cargar'}</span></div>
            <div className="ops-actions compact">
              <button className="ad-meta-btn" disabled={loading} onClick={loadQaReadiness}>Cargar checklist F49</button>
            </div>
            <div className="ops-warning small">Solo lectura. No reemplaza la prueba real: ordena bloqueos, advertencias y pruebas manuales que no se deben saltar antes de producción.</div>
            {qaReady && <>
              <div className="ops-kpis readiness-kpis">
                <span><b>{qaReady.decision || '—'}</b> decisión</span>
                <span><b>{qaReady.status_counts ? qaReady.status_counts.FAIL : 0}</b> bloqueos</span>
                <span><b>{qaReady.status_counts ? qaReady.status_counts.WARN : 0}</b> advertencias</span>
                <span><b>{qaReady.status_counts ? qaReady.status_counts.MANUAL : 0}</b> manuales</span>
                <span><b>{qaReady.status_counts ? qaReady.status_counts.PASS : 0}</b> listos</span>
              </div>
              <div className="readiness-grid">
                <div className="readiness-card">
                  <h4>Bloqueos / advertencias</h4>
                  {!(qaReady.blockers || []).length && !(qaReady.warnings || []).length && <div className="diag-line ok"><b>Sin bloqueos</b><span>No hay FAIL/WARN estructurales en esta lectura.</span></div>}
                  {(qaReady.blockers || []).concat(qaReady.warnings || []).slice(0, 10).map((x,i)=><div className={`diag-line ${String(x.status || '').toLowerCase()}`} key={x.id || i}>
                    <b>{x.id}</b><span>{x.label} · {x.evidence}</span>
                  </div>)}
                </div>
                <div className="readiness-card">
                  <h4>Pruebas manuales obligatorias</h4>
                  {(qaReady.items || []).filter(x=>String(x.status || '').toUpperCase()==='MANUAL').slice(0, 10).map((x,i)=><div className="diag-line manual" key={x.id || i}>
                    <b>{x.id}</b><span>{x.next_action}</span>
                  </div>)}
                </div>
                <div className="readiness-card">
                  <h4>Payloads sugeridos</h4>
                  {(qaReady.manual_probes || []).slice(0, 7).map((p,i)=><div className="diag-line" key={p.fn || i}>
                    <b>{p.order}. {p.fn}</b><span>{p.expected}</span>
                  </div>)}
                </div>
              </div>
              <div className="opstable-wrap readiness-wrap">
                <table className="opstable readiness-table">
                  <thead><tr><th>Estado</th><th>Área</th><th>Control</th><th>Evidencia</th><th>Siguiente acción</th></tr></thead>
                  <tbody>
                    {(qaReady.items || []).map((x,i)=><tr key={x.id || i}>
                      <td><span className={`actstatus qa-${String(x.status || '').toLowerCase()}`}>{x.status || '—'}</span></td>
                      <td><b>{x.area || '—'}</b></td>
                      <td><b>{x.id || '—'}</b><small>{x.label || '—'}</small></td>
                      <td><small>{x.evidence || '—'}</small></td>
                      <td><small>{x.next_action || '—'}</small></td>
                    </tr>)}
                  </tbody>
                </table>
              </div>
              <div className="ops-json compact"><h4>Respuesta F49 para copiar/pegar</h4><pre>{JSON.stringify({ version:qaReady.version, decision:qaReady.decision, status_counts:qaReady.status_counts, blockers:qaReady.blockers, warnings:qaReady.warnings, manual_probes:qaReady.manual_probes }, null, 2)}</pre></div>
            </>}
          </div>


          </>}
          <div className="ops-inbox">
            <div className="ops-card-h"><b>Entregas por revisar</b><span>{inboxRows.length} visibles</span></div>
            <div className="ops-filterline">
              <label><span>Grupo</span><input value={inboxFilters.cod_grupo} onChange={e=>setInboxFilter('cod_grupo', e.target.value)} placeholder="B1-LM6..." /></label>
              <label><span>Nivel</span><select value={inboxFilters.nivel} onChange={e=>setInboxFilter('nivel', e.target.value)}><option value="">Todos</option><option>B1</option><option>B2</option><option>I1</option><option>I2</option></select></label>
              <label><span>Cola</span><select value={inboxFilters.queue} onChange={e=>setInboxFilter('queue', e.target.value)}><option value="NEEDS_ACTION">Requieren acción</option><option value="PENDING">Sin revisión</option><option value="IN_REVIEW">En revisión</option><option value="CLOSED_NOT_PUSHED">Cerradas sin Mis Notas</option><option value="PUSHED">Enviadas a Mis Notas</option><option value="STARTED">Iniciadas/no enviadas</option><option value="ALL">Todas</option></select></label>
              <label><span>Buscar</span><input value={inboxFilters.search} onChange={e=>setInboxFilter('search', e.target.value)} placeholder="nombre, código, intento" /></label>
              <label><span>Límite</span><input value={inboxFilters.limit} onChange={e=>setInboxFilter('limit', e.target.value)} placeholder="50" /></label>
              <button className="ad-meta-btn" disabled={loading} onClick={()=>loadInbox()}>Cargar bandeja</button>
            </div>
            {inboxSummary && <div className="ops-kpis">
              <span><b>{inboxSummary.needs_action || 0}</b> requieren acción</span>
              <span><b>{inboxSummary.submitted_without_review || 0}</b> sin revisión</span>
              <span><b>{inboxSummary.in_review || 0}</b> en revisión</span>
              <span><b>{inboxSummary.closed_not_pushed || 0}</b> sin Mis Notas</span>
              <span><b>{inboxSummary.pushed_to_notas || 0}</b> sincronizadas</span>
              <span><b>{inboxSummary.started || 0}</b> iniciadas</span>
            </div>}
            <div className="opstable-wrap inbox-wrap">
              <table className="opstable">
                <thead><tr><th>Cola</th><th>Estudiante</th><th>Examen</th><th>Revisión</th><th>Mis Notas</th><th>Acciones</th></tr></thead>
                <tbody>
                  {!inboxRows.length && <tr><td colSpan="6" className="actempty">Cargá la bandeja para ver intentos/revisiones unificados.</td></tr>}
                  {inboxRows.map((r,i)=>{
                    const bucket = String(r.bucket || '').toLowerCase();
                    const att = r.ATTEMPT_ID || '';
                    const rev = r.REVIEW_ID || '';
                    return <tr key={(att || rev || i)}>
                      <td><span className={`actstatus ${bucket}`}>{examStatusText(r.bucket)}</span><small>{examStatusText(r.ATTEMPT_STATUS)}</small></td>
                      <td><b>{r.NOMBRE || '—'}</b><small>{r.CODIGO || '—'} · {r.COD_GRUPO || '—'}</small></td>
                      <td><code>{r.EXAM_ID || '—'}</code><small>{r.NIVEL || '—'} · {compactDate(r.SUBMITTED_AT || r.STARTED_AT)}</small></td>
                      <td><b>{examStatusText(r.REVIEW_STATUS || 'PENDING')}</b><small>{rev || 'sin revisión'} · nota {r.FINAL_SCORE_100 || '—'}</small></td>
                      <td><b>{r.PUSHED_TO_NOTAS || 'NO'}</b><small>{compactDate(r.PUSHED_AT)}</small></td>
                      <td className="ops-row-actions">
                        <button disabled={loading} onClick={()=>inspectAttempt(att)}>Ver</button>
                        <button disabled={loading || !att} onClick={()=>openInboxReview(r)}>{rev ? 'Cargar rev.' : 'Crear rev.'}</button>
                        <button disabled={loading || !rev || String(r.REVIEW_STATUS || '').toUpperCase() !== 'CLOSED' || String(r.PUSHED_TO_NOTAS || '').toUpperCase() === 'SI'} onClick={()=>pushReviewIdToNotas(rev, att)}>Mis Notas</button>
                        {examHasWrittenPdfF111(r.EXAM_ID, r.PUSHED_TO_NOTAS) && <button disabled={loading} title="Descargar el PDF archivado de la reposición escrita" onClick={()=>openWrittenPdf(att)}>PDF</button>}
                        {pdfNote && att && pdfNote.id === att && <small role="status" style={{display:'block',marginTop:6,maxWidth:220,lineHeight:1.4,color:pdfNote.ok?'#1F6B4A':'#A3271F'}}>{pdfNote.text}</small>}
                      </td>
                    </tr>;
                  })}
                </tbody>
              </table>
            </div>
          </div>



          <div className="ops-signals">
            <div className="ops-card-h"><b>Señales para revisar</b><span>{signalRows.length} visibles</span></div>
            <div className="ops-filterline signal-filterline">
              <label><span>Grupo</span><input value={signalFilters.cod_grupo} onChange={e=>setSignalFilter('cod_grupo', e.target.value)} placeholder="opcional admin / obligatorio docente" /></label>
              <label><span>Nivel</span><select value={signalFilters.nivel} onChange={e=>setSignalFilter('nivel', e.target.value)}><option value="">Todos</option><option>B1</option><option>B2</option><option>I1</option><option>I2</option></select></label>
              <label><span>Severidad</span><select value={signalFilters.severity} onChange={e=>setSignalFilter('severity', e.target.value)}><option value="">Todas</option><option>CRITICAL</option><option>HIGH</option><option>MEDIUM</option><option>LOW</option></select></label>
              <label><span>Tipo</span><select value={signalFilters.type} onChange={e=>setSignalFilter('type', e.target.value)}><option value="">Todos</option><option>TIME_LIMIT</option><option>DUPLICATE_ATTEMPT</option><option>REVIEW</option><option>MIS_NOTAS</option><option>AUDIT</option><option>DATA</option></select></label>
              <label><span>Buscar</span><input value={signalFilters.search} onChange={e=>setSignalFilter('search', e.target.value)} placeholder="estudiante, intento, código" /></label>
              <label><span>Límite</span><input value={signalFilters.limit} onChange={e=>setSignalFilter('limit', e.target.value)} placeholder="100" /></label>
              <button className="ad-meta-btn" disabled={loading} onClick={()=>loadIntegritySignals()}>Cargar señales</button>
            </div>
            {signalSummary && <div className="ops-kpis signal-kpis">
              <span><b>{signalSummary.critical || 0}</b> críticas</span>
              <span><b>{signalSummary.high || 0}</b> altas</span>
              <span><b>{signalSummary.medium || 0}</b> medias</span>
              <span><b>{signalSummary.low || 0}</b> bajas</span>
              <span><b>{signalSummary.attempts_scanned || 0}</b> intentos escaneados</span>
              <span><b>{signalSummary.reviews_scanned || 0}</b> revisiones escaneadas</span>
            </div>}
            <div className="opstable-wrap signal-wrap">
              <table className="opstable signal-table">
                <thead><tr><th>Severidad</th><th>Señal</th><th>Contexto</th><th>Evidencia</th><th>Acción sugerida</th></tr></thead>
                <tbody>
                  {!signalRows.length && <tr><td colSpan="5" className="actempty">Cargá señales para priorizar revisión humana. No bloquea ni acusa estudiantes.</td></tr>}
                  {signalRows.map((s,i)=>{
                    const ctx = s.context || {};
                    return <tr key={(s.code || 'SIG') + i}>
                      <td><span className={`actstatus ${String(s.severity || '').toLowerCase()}`}>{s.severity || '—'}</span><small>{s.type || '—'}</small></td>
                      <td><b>{s.title || s.code || '—'}</b><small>{s.code || '—'}</small></td>
                      <td><b>{ctx.NOMBRE || ctx.CODIGO || '—'}</b><small>{ctx.COD_GRUPO || '—'} · {ctx.NIVEL || '—'} · {ctx.ATTEMPT_ID || ctx.REVIEW_ID || '—'}</small></td>
                      <td><pre>{JSON.stringify(s.evidence || {}, null, 2).slice(0, 600)}</pre></td>
                      <td>{s.recommendation || 'Revisión manual.'}</td>
                    </tr>;
                  })}
                </tbody>
              </table>
            </div>
            <div className="ops-warning small">Estas señales no son sanciones. Son banderas para revisar manualmente antes de cerrar notas.</div>
          </div>

          <div className="ops-auditbox">
            <div className="ops-card-h"><b>Bitácora de exámenes</b><span>{auditRows.length} líneas visibles</span></div>
            <div className="ops-filterline audit-filterline">
              <label><span>Grupo</span><input value={auditFilters.cod_grupo} onChange={e=>setAuditFilter('cod_grupo', e.target.value)} placeholder="opcional admin / obligatorio docente" /></label>
              <label><span>Nivel</span><select value={auditFilters.nivel} onChange={e=>setAuditFilter('nivel', e.target.value)}><option value="">Todos</option><option>B1</option><option>B2</option><option>I1</option><option>I2</option></select></label>
              <label><span>Acción</span><select value={auditFilters.action} onChange={e=>setAuditFilter('action', e.target.value)}><option value="">Todas</option><option value="ATTEMPT">Intentos</option><option value="REVIEW">Revisión</option><option value="NOTAS">Mis Notas</option><option value="AUDIT">Lecturas auditoría</option><option value="ERROR">Errores</option></select></label>
              <label><span>Entrega o revisión</span><input value={auditFilters.target_id} onChange={e=>setAuditFilter('target_id', e.target.value)} placeholder="ATT/REV/ACT/LOG" /></label>
              <label><span>Buscar</span><input value={auditFilters.search} onChange={e=>setAuditFilter('search', e.target.value)} placeholder="actor, estudiante, acción" /></label>
              <label><span>Límite</span><input value={auditFilters.limit} onChange={e=>setAuditFilter('limit', e.target.value)} placeholder="100" /></label>
              <button className="ad-meta-btn" disabled={loading} onClick={()=>loadAuditTrail()}>Cargar bitácora</button>
            </div>
            {auditSummary && <div className="ops-kpis audit-kpis">
              <span><b>{auditSummary.returned || 0}</b> devueltos</span>
              <span><b>{auditSummary.student_flow || 0}</b> estudiante</span>
              <span><b>{auditSummary.review_flow || 0}</b> revisión</span>
              <span><b>{auditSummary.notas_flow || 0}</b> Mis Notas</span>
              <span><b>{auditSummary.errores || 0}</b> errores</span>
              <span><b>{auditSummary.warnings || 0}</b> alertas</span>
            </div>}
            <div className="opstable-wrap audit-wrap">
              <table className="opstable audit-table">
                <thead><tr><th>Fecha</th><th>Acción</th><th>Actor</th><th>Contexto</th><th>Detalle</th></tr></thead>
                <tbody>
                  {!auditRows.length && <tr><td colSpan="5" className="actempty">Cargá la bitácora para ver eventos reales de intentos, revisiones y sincronización.</td></tr>}
                  {auditRows.map((r,i)=>{
                    const ctx = r.CONTEXT || {};
                    const detail = r.DETAIL || {};
                    const action = String(r.ACTION || '').toLowerCase();
                    return <tr key={r.LOG_ID || i}>
                      <td><small>{compactDate(r.TS)}</small><code>{r.LOG_ID || 'LOG'}</code></td>
                      <td><span className={`actstatus ${action}`}>{r.ACTION || '—'}</span><small>{r.TARGET_TYPE || '—'} · {r.TARGET_ID || '—'}</small></td>
                      <td><b>{r.ACTOR_ROLE || '—'}</b><small>{r.ACTOR_ID || '—'}</small></td>
                      <td><b>{ctx.NOMBRE || ctx.CODIGO || '—'}</b><small>{ctx.COD_GRUPO || '—'} · {ctx.NIVEL || '—'} · {ctx.ATTEMPT_ID || ctx.REVIEW_ID || ctx.ACTIVATION_ID || '—'}</small></td>
                      <td><pre>{JSON.stringify(detail, null, 2).slice(0, 900)}</pre></td>
                    </tr>;
                  })}
                </tbody>
              </table>
            </div>
            <div className="ops-warning small">Esta bitácora es lectura operativa. No corrige datos; solo deja evidencia para la revisión manual final.</div>
          </div>

          {!academicOnly && <><div className="public-payload-box">
            <div className="public-payload-head">
              <b>Payload público estudiante · V10G</b>
              <span>Prueba sanitizada sin correct, accepted, audioScript, scripts ni keys</span>
            </div>
            <div className="ops-actions compact">
              <label><span>EXAM_ID</span><input value={publicExamId} onChange={e=>setPublicExamId(e.target.value)} placeholder="B1_WRITTEN_L18_TEST1_A" /></label>
              <label><span>Plan</span><select value={publicPlan} onChange={e=>setPublicPlan(e.target.value)}><option value="CON_INA">CON INA · 5%</option><option value="SIN_INA">SIN INA · 15%</option></select></label>
              <button className="btn-sm" disabled={loading} onClick={loadPublicPayload}>Probar payload público</button>
            </div>
            {publicPayload && (
              <div className="public-payload-result">
                <div><b>{publicPayload.id || publicPayload.exam_id}</b><span>{publicPayload.sections ? publicPayload.sections.length : 0} secciones · peso {publicPayload.weight_percent}%</span></div>
                <pre>{JSON.stringify({ id: publicPayload.id || publicPayload.exam_id, nivel: publicPayload.nivel, sections: publicPayload.sections ? publicPayload.sections.length : 0, payload_scope: publicPayload.payload_scope, security_note: publicPayload.security_note }, null, 2)}</pre>
              </div>
            )}
          </div>

          </>}
          {msg && <div className="ex-okmsg">✓ {msg}</div>}
          {err && <div className="ex-errmsg">⚠ {err}</div>}

          <div className="ops-grid">
            <div className="ops-card">
              <div className="ops-card-h"><b>Intentos</b><span>{attempts.length}</span></div>
              <div className="opstable-wrap">
                <table className="opstable">
                  <thead><tr><th>Estado</th><th>Estudiante</th><th>Examen</th><th>Enviado</th><th></th></tr></thead>
                  <tbody>
                    {!attempts.length && <tr><td colSpan="5" className="actempty">Sin intentos registrados.</td></tr>}
                    {attempts.slice(0, 12).map((r,i)=>{
                      const id = r.ATTEMPT_ID || '';
                      return <tr key={id || i}>
                        <td><span className={`actstatus ${attemptStatusClass(r.STATUS)}`}>{examStatusText(r.STATUS)}</span></td>
                        <td><b>{r.NOMBRE || '—'}</b><small>{r.CODIGO || '—'} · {r.COD_GRUPO || '—'}</small></td>
                        <td><code>{r.EXAM_ID || '—'}</code><small>{r.NIVEL || '—'} · {r.WEIGHT_PERCENT || '—'}%</small></td>
                        <td><small>{compactDate(r.SUBMITTED_AT)}</small></td>
                        <td><button onClick={()=>inspectAttempt(id)} disabled={loading}>Ver</button></td>
                      </tr>;
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="ops-card">
              <div className="ops-card-h"><b>Revisiones</b><span>{reviews.length}</span></div>
              <div className="opstable-wrap">
                <table className="opstable">
                  <thead><tr><th>Estado</th><th>Intento</th><th>Nota</th><th>Cerrada</th></tr></thead>
                  <tbody>
                    {!reviews.length && <tr><td colSpan="4" className="actempty">Sin revisiones registradas.</td></tr>}
                    {reviews.slice(0, 12).map((r,i)=><tr key={r.REVIEW_ID || i}>
                      <td><span className={`actstatus ${attemptStatusClass(r.REVIEW_STATUS)}`}>{examStatusText(r.REVIEW_STATUS)}</span></td>
                      <td><code>{r.ATTEMPT_ID || '—'}</code><small>{r.REVIEWER_ROLE || '—'} · {compactDate(r.REVIEWED_AT)}</small></td>
                      <td><b>{r.FINAL_SCORE_100 || '—'}</b><small>{r.WEIGHTED_SCORE || '—'} pond.</small></td>
                      <td>{r.LOCKED || 'NO'}</td>
                    </tr>)}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {(selected || review) && <div className="ops-detail">
            {selected && <div className="ops-json"><h4>Intento seleccionado</h4><pre>{JSON.stringify(Object.assign({}, selected, { ANSWERS_JSON: parseJsonMaybe(selected.ANSWERS_JSON) || selected.ANSWERS_JSON }), null, 2)}</pre></div>}
            <div className="ops-reviewbox">
              <h4>Revisión de esta entrega</h4>
              {review ? <div className="ops-mini"><b>{review.REVIEW_ID}</b><span>{examStatusText(review.REVIEW_STATUS)}</span></div> : <p>No hay revisión cargada todavía.</p>}
              <label><span>Nota final 0–100</span><input type="number" min="0" max="100" value={reviewDraft.final_score_100} onChange={e=>setReviewDraft(d=>Object.assign({}, d, { final_score_100:e.target.value }))} /></label>
              <label><span>Comentarios internos</span><textarea value={reviewDraft.comments} onChange={e=>setReviewDraft(d=>Object.assign({}, d, { comments:e.target.value }))} /></label>
              <label><span>Retroalimentación para el estudiante</span><textarea value={reviewDraft.student_feedback} onChange={e=>setReviewDraft(d=>Object.assign({}, d, { student_feedback:e.target.value }))} /></label>
              <label className="ops-checkline"><input type="checkbox" checked={pushOnClose} onChange={e=>setPushOnClose(e.target.checked)} /> <span>Enviar a Mis Notas al cerrar esta revisión</span></label>
              <label className="ops-checkline"><input type="checkbox" checked={pushForce} onChange={e=>setPushForce(e.target.checked)} /> <span>Forzar reenvío si ya fue sincronizada</span></label>
              <div className="ops-actions tight">
                <button className="btn-sm" disabled={loading || !review} onClick={saveReview}>Guardar borrador</button>
                <button className="ad-meta-btn" disabled={loading || !review} onClick={closeReview}>Cerrar revisión</button>
                <button className="btn-sm" disabled={loading || !review || String(review.REVIEW_STATUS || '').toUpperCase() !== 'CLOSED'} onClick={pushReviewToNotas}>Pasar a Mis Notas</button>
              </div>
              <div className="ops-warning small">La nota solo pasa a Mis Notas con la revisión cerrada.</div>
              {lastPushResult && <div className="ops-json compact"><h4>Resultado Mis Notas</h4><pre>{JSON.stringify(lastPushResult, null, 2)}</pre></div>}
            </div>
          </div>}
        </div>
      )}
    </div>
  );
}

function TeacherBackendReviewPanel() {
  const [open, setOpen] = useState(false);
  const [grupo, setGrupo] = useState('');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const load = async () => {
    const g = grupo.trim();
    if (!g) { setErr('Indicá un grupo para consultar revisiones reales.'); setMsg(''); return; }
    setLoading(true);
    const r = await postExamBackend('examReviewInbox', { cod_grupo:g, queue:'NEEDS_ACTION', limit:80 });
    setLoading(false);
    if (r && r.ok) { setRows(Array.isArray(r.rows) ? r.rows : []); setErr(''); setMsg(`Pendientes reales encontrados: ${r.total || 0} · requieren acción ${r.summary ? r.summary.needs_action : 0}`); }
    else { setRows([]); setMsg(''); setErr((r && (r.mensaje || r.error)) || 'No se pudo consultar backend.'); }
  };
  return (
    <div className="tch-realbox">
      <button className="tch-realbox-h" onClick={()=>setOpen(v=>!v)}>
        <div><b>Backend real · F48</b><span>Bandeja y señales por grupo propio</span></div>
        <span>{open ? '▴' : '▾'}</span>
      </button>
      {open && <div className="tch-realbox-b">
        <div className="tch-realrow">
          <input value={grupo} onChange={e=>setGrupo(e.target.value)} placeholder="Código de grupo" />
          <button className="btn-sm" disabled={loading} onClick={load}>Consultar revisiones</button>
        </div>
        <div className="tch-note compact"><b>Solo lectura operativa.</b> Esta bandeja no cierra ni envía notas; sirve para ubicar qué falta revisar.</div>
        {msg && <div className="ex-okmsg">✓ {msg}</div>}
        {err && <div className="ex-errmsg">⚠ {err}</div>}
        <div className="tch-real-list">
          {!rows.length && <div className="actempty">Sin revisiones reales para mostrar.</div>}
          {rows.map((r,i)=><div className="tch-real-item" key={r.ATTEMPT_ID || r.REVIEW_ID || i}>
            <b>{r.ATTEMPT_ID || 'ATT'}</b>
            <span>{r.bucket || '—'} · {r.NOMBRE || '—'} · {r.COD_GRUPO || '—'}</span>
            <em>{r.REVIEW_STATUS || 'PENDING'} · nota {r.FINAL_SCORE_100 || '—'}</em>
          </div>)}
        </div>
      </div>}
    </div>
  );
}


function BackendContractSpecPanel() {
  const [open, setOpen] = useState(false);
  const requiredFields = [
    ['activation_id', 'ID único generado por backend; nunca por URL ni por estudiante.'],
    ['grupo_codigo', 'Código del grupo activo que recibirá el examen.'],
    ['nivel', 'B1/B2/I1/I2 tomado del grupo o del plan académico, no editable por estudiante.'],
    ['exam_id', 'Debe existir en CATALOGO y en EXAMS para activación real.'],
    ['opcion', 'A ordinaria o B reposición/caso autorizado.'],
    ['plan_academico', 'con_ina/sin_ina para resolver ponderación 5%/15%.'],
    ['tipo_activacion', 'ordinario/reposicion/extraordinario.'],
    ['apertura/cierre', 'Ventana válida; backend bloquea fuera de horario.'],
    ['created_by', 'Usuario admin/superadmin que creó la activación.'],
    ['estado', 'draft/scheduled/open/closed/cancelled.'],
  ];
  const validations = [
    'No aceptar nivel/test/opción enviados por estudiante como fuente de verdad.',
    'No publicar si exam_id no existe como contenido oficial real.',
    'No permitir Opción B para ordinario salvo autorización explícita.',
    'No crear más de un intento abierto por estudiante y activación.',
    'No enviar nota a Mis Notas hasta cierre docente confirmado.',
    'Registrar auditoría de creación, apertura, cierre, revisión y cambios manuales.',
  ];
  const lifecycle = [
    ['DRAFT', 'Admin prepara activación; no visible para estudiantes.'],
    ['SCHEDULED', 'Guardada con fechas futuras; todavía cerrada.'],
    ['OPEN', 'Backend entrega payload estudiante sin claves ni scripts.'],
    ['SUBMITTED', 'Estudiante envía intento; queda pendiente de revisión.'],
    ['REVIEWED', 'Docente revisa y pre-cierra calificación.'],
    ['CLOSED', 'Admin/docente autorizado cierra y sincroniza con Mis Notas.'],
  ];
  return (
    <div className="specbox">
      <button className="specbox-h" onClick={()=>setOpen(v=>!v)}>
        <div>
          <div className="specbox-k">ESPECIFICACIÓN BACKEND · V9</div>
          <div className="specbox-t">Contrato técnico pendiente antes de habilitar estudiantes</div>
          <div className="specbox-s">Define campos, estados y validaciones. No ejecuta acciones ni guarda datos.</div>
        </div>
        <span className="specbox-state">Diseño interno</span>
        <span className="pmodel-chev">{open ? '▴' : '▾'}</span>
      </button>
      {open && (
        <div className="specbox-body">
          <div className="speccol">
            <h3>Campos obligatorios</h3>
            <div className="speclist">
              {requiredFields.map(([k,v])=>(
                <div key={k} className="specitem"><code>{k}</code><span>{v}</span></div>
              ))}
            </div>
          </div>
          <div className="speccol">
            <h3>Validaciones mínimas</h3>
            <ul className="specrules">{validations.map((v,i)=><li key={i}>{v}</li>)}</ul>
          </div>
          <div className="specflow">
            <h3>Ciclo recomendado</h3>
            <div className="flowgrid">
              {lifecycle.map(([k,v])=>(
                <div key={k} className="flowstep"><b>{k}</b><span>{v}</span></div>
              ))}
            </div>
          </div>
          <div className="specwarn">
            <b>No habilitar estudiante real todavía.</b> El payload de estudiante debe venir del backend sin <code>correct</code>, sin <code>accepted</code>, sin <code>audioScript</code> y sin metadatos administrativos sensibles.
          </div>
        </div>
      )}
    </div>
  );
}


const F111_PC_SCHEDULE_D1 = [
  [1,4,'1–2'],[2,8,'3–4'],[3,13,'5–6'],[4,16,'7–8'],
  [5,21,'9–10'],[6,24,'11–12'],[7,28,'13–14'],[8,30,'15–16']
];
const F111_ORAL_LESSONS_D1 = [9,17,25,31];
const F111_D1_LEVELS = ['B1','B2','I1','I2'];

function F111UpcomingActivationsD1() {
  const [rows, setRows] = useState([]);
  const [status, setStatus] = useState('Consultando activaciones del backend…');
  const refresh = useCallback(async () => {
    setStatus('Consultando activaciones del backend…');
    try {
      const result = await postExamBackend('examListActivations', {});
      if (!result || !result.ok) {
        setStatus('No fue posible consultar activaciones. No se mostrarán fechas estimadas.');
        setRows([]);
        return;
      }
      const now = Date.now();
      const list = (Array.isArray(result.rows) ? result.rows : [])
        .filter(r => ['OPEN','SCHEDULED','DRAFT'].includes(String(r.STATUS || '').toUpperCase()))
        .filter(r => {
          const raw = r.OPEN_AT || '';
          const ms = raw ? Date.parse(String(raw).replace(' ', 'T')) : NaN;
          return Number.isFinite(ms) && ms >= now - 86400000;
        })
        .sort((a,b) => Date.parse(String(a.OPEN_AT).replace(' ','T')) - Date.parse(String(b.OPEN_AT).replace(' ','T')))
        .slice(0,4);
      setRows(list);
      setStatus(list.length ? '' : 'Sin activaciones futuras verificables en esta consulta.');
    } catch (_) {
      setRows([]);
      setStatus('No se pudo consultar el backend. No hay fechas de muestra.');
    }
  }, []);
  useEffect(() => { refresh(); }, [refresh]);
  return (
    <section className="d1-upcoming" aria-labelledby="d1-upcoming-title">
      <div className="d1-section-heading">
        <div><h3 id="d1-upcoming-title">Próximas activaciones registradas</h3><p>Datos del backend · las fechas académicas completas dependen del calendario del Campus.</p></div>
        <button type="button" className="d1-quiet" onClick={refresh}>Actualizar</button>
      </div>
      {rows.length > 0 && <div className="d1-upcoming-list">{rows.map((r,i)=>(
        <div key={r.ACTIVATION_ID || i} className="d1-upcoming-item">
          <span className="d1-upcoming-level">{r.NIVEL || '—'}</span>
          <div><b>{r.COD_GRUPO || 'Grupo no informado'}</b><small>{r.TEST_CODE || r.EXAM_ID || 'Evaluación'} · {r.STATUS || 'DRAFT'}</small></div>
          <time>{normalizeBackendDate(r.OPEN_AT)}</time>
        </div>
      ))}</div>}
      {status && <p className="d1-upcoming-status" role="status">{status}</p>}
      <p className="d1-calendar-note">No se generan fechas ficticias: este bloque solo muestra activaciones existentes. La sincronización del cronograma de orales y Progress Check queda pendiente del contrato de calendario.</p>
    </section>
  );
}

function F111LegacyAdminMode({ shell, density, onPreview }) {
  const [filtro, setFiltro] = useState('todos');
  const [sel, setSel] = useState(null);
  const list = CATALOGO.filter(e => filtro==='todos' ? true : filtro==='real' ? e.estado==='real' : e.opcion===filtro);
  const real = CATALOGO.filter(e=>e.estado==='real').length;

  return (
    <div className="adwrap">
      <div className="ad-head">
        <div>
          <div className="ad-kicker">CATÁLOGO MAESTRO DE EXÁMENES · WRITTEN</div>
          <h2 className="ad-title">16 entradas · 4 niveles × Test 1/2 × Opción A/B</h2>
        </div>
        <div className="ad-legend">
          <span className="ad-leg"><i className="dot-real" />{real} con contenido real</span>
          <span className="ad-leg"><i className="dot-pend" />{CATALOGO.length-real} pendientes</span>
        </div>
      </div>

      <div className="ad-filters">
        {[['todos','Todos'],['A','Opción A'],['B','Opción B'],['real','Solo reales']].map(([k,l])=>(
          <button key={k} className={`ad-f${filtro===k?' on':''}`} onClick={()=>setFiltro(k)}>{l}</button>
        ))}
      </div>

      <PonderacionModelo />

      <ActivationBackendPanel onPreview={onPreview} />

      <BackendOperationsPanel />

      <BackendContractSpecPanel />

      <div className="ad-grid">
        {list.map(e => {
          const t = NIVEL_TEMA[e.nivel];
          return (
            <div key={e.id} className={`adcard estado-${e.estado}`} style={{ '--lvl':t.color, '--lvl-soft':t.soft, '--lvl-ink':t.ink }}>
              <div className="adcard-top">
                <span className="adcard-lvl">{t.code}</span>
                <span className={`mini-opt opt-${e.opcion}`}>{e.opcion}</span>
                <span className={`adcard-state ${e.estado}`}>{e.estado==='real'?'REAL':'PENDIENTE'}</span>
              </div>
              <div className="adcard-id">{e.id}</div>
              <div className="adcard-name">{e.nombre_nivel} · {e.test}</div>
              <div className="adcard-rows">
                <div><span>Libro (interno)</span>{e.libro}</div>
                <div><span>Units</span>{e.units}</div>
                <div><span>Lección</span>{e.leccion}</div>
                <div><span>Valor (plan)</span>{e.ponderacion_por_plan.con_ina}% / {e.ponderacion_por_plan.sin_ina}%</div>
                <div><span>Opción examen</span>{e.opcion}</div>
                <div><span>Answer key</span>{e.estado==='real'?'incluida':'pendiente'}</div>
              </div>
              <div className="adcard-foot">
                {e.estado==='real'
                  ? <><button className="btn-sm" onClick={()=>onPreview(e)}>Preview / Admin →</button><button className="ad-meta-btn" onClick={()=>setSel(e)}>Metadatos</button></>
                  : <span className="adcard-pendmsg">Sin contenido — no inventar preguntas</span>}
              </div>
            </div>
          );
        })}
      </div>

      {sel && <MetaModal e={sel} onClose={()=>setSel(null)} />}
    </div>
  );
}

// F111 D1 LIVE: panel C solo para rol superadmin autenticado en Campus padre.
// Los demás administradores conservan su interfaz histórica sin bifurcar el Campus.
function AdminMode(props) {
  const session = getExamParentSession() || {};
  const realRole = String(session.rol || '').trim().toLowerCase();
  return realRole === 'superadmin'
    ? <F111SuperadminCenterMode {...props} />
    : <F111LegacyAdminMode {...props} />;
}

// F111: 32 entries, same schedule and protected digital viewer; no write endpoints.
function f111QuizCatalogEntry(level,number){
  const slot=F111_PC_SCHEDULE_D1.find(x=>x[0]===number);if(!F111_D1_LEVELS.includes(level)||!slot)return null;
  const lesson=slot[1],page=level!=='B1'?'qz_levels_digital.html':number===1?'qz_b1_pc01_digital.html':number<=3?'qz_b1_pc02_pc03_digital.html':'qz_b1_pc04_pc08_digital.html';
  return {level,number,lesson,units:slot[2],page,id:'IC5_'+level+'_WQ'+String(number).padStart(2,'0')};
}
function f111QuizPreviewPath(entry,group){const q=new URLSearchParams({teacher_preview:'1',preview:'1',grupo:group,nivel:entry.level,leccion:String(entry.lesson),v:'R69_20261228'});return entry.page+'?'+q.toString();}
function f111QuizMetaValid(meta,entry){return meta?.ok===true&&meta.quiz_id===entry.id&&meta.nivel===entry.level&&Number(meta.leccion)===entry.lesson&&Number(meta.peso_oficial)===0&&meta.vista_previa===true;}
function f111QuizBankValid(bank,entry,group){return bank?.ok===true&&bank.solo_docente===true&&bank.quiz_id===entry.id&&bank.nivel===entry.level&&bank.grupo===group&&Number(bank.leccion)===entry.lesson&&Number(bank.peso_oficial)===0&&Array.isArray(bank.banco?.sections)&&bank.banco.sections.length>0;}
async function f111QuizCatalogRead(fn,entry,group){
  if(!['qzProgressGet','qzProgressQuestionBank'].includes(fn))throw Error('Solo lectura');
  const host=window.parent,s=host?.getSesion?.(),token=host?.getSessionToken?.(),url=host?.F111_QZ_API_URL;
  if(String(s?.rol||'').toLowerCase()!=='superadmin'||!token||!url)throw Error('Sesión superadmin requerida');
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),45000);
  try{const r=await fetch(url+'?fn='+encodeURIComponent(fn),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn,token,cod_grupo:group,nivel:entry.level,leccion:entry.lesson}),signal:controller.signal,cache:'no-store'});const data=await r.json();if(!r.ok||data?.ok!==true){const e=Error('No verificado por el servidor');e.quizCode=String(data?.error||'');throw e;}return data;}finally{clearTimeout(timer);}
}
// F111: academic catalogue; automatically resolve real groups only when a protected viewer needs one.
function f111QuizCatalogGroups(rows,level){
  const rank={ACTIVO:0,COMPLETADO:1,PROYECTADO:2};const seen=new Set();
  return (Array.isArray(rows)?rows:[]).filter(g=>String(g?.nivelId||'').toUpperCase()===level&&/^[A-Z0-9][A-Z0-9-]{5,45}$/.test(String(g?.code||'').toUpperCase())).sort((a,b)=>(rank[String(a.estadoCategoria||'').toUpperCase()]??9)-(rank[String(b.estadoCategoria||'').toUpperCase()]??9)||String(b.fechaInicioNivel||'').localeCompare(String(a.fechaInicioNivel||''))||String(a.code).localeCompare(String(b.code))).map(g=>String(g.code).toUpperCase()).filter(g=>{if(seen.has(g))return false;seen.add(g);return true;});
}
function f111QuizCatalogState(entry,status){if(status?.state==='ready')return 'Disponible';if(status?.state==='partial')return 'Audio por confirmar';if(status?.state==='blocked')return 'Requiere atención';if(status?.state==='checking')return 'Consultando…';return 'Vista digital';}
async function f111QuizResolveCatalog(entry,candidates,read){
  const local=entry.level==='B1',direct=local&&entry.number<=2;
  if(direct)return {state:'ready',group:'',open:true,detail:'Cuestionario digital con pista integrada; comprobá la reproducción en el visor.'};
  if(!candidates.length)return {state:local?'partial':'blocked',group:'',open:local,detail:local?'Podés consultar las preguntas; la pista protegida necesita un grupo del nivel.':'No se encontró un grupo real del nivel para consultar este modelo protegido.'};
  for(const group of candidates.slice(0,3)){
    if(local){try{const meta=await read('qzProgressGet',entry,group);if(f111QuizMetaValid(meta,entry))return {state:meta.listening?.grabacion_disponible===true?'ready':'partial',group,open:true,detail:meta.listening?.grabacion_disponible===true?'Preguntas y pista disponibles para consulta.':'Podés consultar las preguntas; la pista debe comprobarse.'};}catch(_){}continue;}
    let bank;try{bank=await read('qzProgressQuestionBank',entry,group);}catch(e){if(e?.quizCode==='qz_prod_fuera_de_alcance'||e?.quizCode==='qz_qa_entorno_requerido')return {state:'blocked',group:'',open:false,detail:'El servicio de quizzes aún no habilita la consulta de este nivel.'};continue;}
    if(!f111QuizBankValid(bank,entry,group))continue;
    let audio=false;try{const meta=await read('qzProgressGet',entry,group);audio=f111QuizMetaValid(meta,entry)&&meta.listening?.grabacion_disponible===true;}catch(_){}
    return {state:audio?'ready':'partial',group,open:true,detail:audio?'Modelo interactivo y pista disponibles para consulta.':'El cuestionario está disponible. La pista debe comprobarse dentro del visor.'};
  }
  return local?{state:'partial',group:candidates[0],open:true,detail:'Podés consultar las preguntas. El servidor no confirmó la pista con los grupos disponibles.'}:{state:'blocked',group:'',open:false,detail:'El servicio no confirmó el acceso al cuestionario de este nivel.'};
}
function F111QuizCatalogD1(){
  const [selection,setSelection]=React.useState({level:'B1',number:1}),[checks,setChecks]=React.useState({}),[busy,setBusy]=React.useState(false),[modal,setModal]=React.useState(null),[message,setMessage]=React.useState('');
  const groupsRef=React.useRef(null),inFlight=React.useRef(false),mounted=React.useRef(true);
  React.useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;};},[]);
  const entry=f111QuizCatalogEntry(selection.level,selection.number),selected=checks[entry.id];
  const status=e=>checks[e.id];
  const getGroups=async()=>{if(!groupsRef.current){groupsRef.current=postExamBackend('getGruposActivos',{alcance:'COMPLETO'},30000).then(r=>{if(!r?.ok||!Array.isArray(r.grupos))throw Error('No fue posible consultar grupos');return r.grupos;}).catch(e=>{groupsRef.current=null;throw e;});}return groupsRef.current;};
  const verify=async(e)=>{if(mounted.current)setChecks(prev=>({...prev,[e.id]:{state:'checking'}}));let candidates=[];if(!(e.level==='B1'&&e.number<=2)){try{candidates=f111QuizCatalogGroups(await getGroups(),e.level);}catch(_){}}const result=await f111QuizResolveCatalog(e,candidates,f111QuizCatalogRead);if(mounted.current)setChecks(prev=>({...prev,[e.id]:result}));return result;};
  const open=async()=>{if(inFlight.current)return;inFlight.current=true;setBusy(true);setMessage('Abriendo quiz…');try{const result=await verify(entry);if(!mounted.current)return;if(result.open){setModal({entry,group:result.group});setMessage('');}else setMessage(result.detail);}finally{inFlight.current=false;if(mounted.current)setBusy(false);}};
  const checkLevel=async()=>{if(inFlight.current)return;inFlight.current=true;setBusy(true);setMessage('Consultando disponibilidad del nivel…');try{const list=F111_PC_SCHEDULE_D1.map(([n])=>f111QuizCatalogEntry(entry.level,n));for(let i=0;i<list.length;i+=2){if(!mounted.current)break;await Promise.all(list.slice(i,i+2).map(verify));}if(mounted.current)setMessage('Consulta del nivel completada.');}finally{inFlight.current=false;if(mounted.current)setBusy(false);}};
  const close=()=>setModal(null);React.useEffect(()=>{if(!modal)return;const doc=window.parent.document;const handler=e=>{if(e.key==='Escape')setModal(null);};doc.addEventListener('keydown',handler);return()=>doc.removeEventListener('keydown',handler);},[modal]);
  return <div className="d1-workspace"><section className="d1-matrix-card" aria-label="Catálogo de quizzes interactivos"><div className="d1-section-heading"><div><h2>Quizzes interactivos</h2><p>32 quizzes · 8 por nivel · son de práctica y no suman a la nota</p></div></div><div className="d1-matrix-scroll" tabIndex="0"><div className="d1-matrix" style={{gridTemplateColumns:'minmax(112px,1.3fr) repeat(8,minmax(80px,1fr))',minWidth:800}}><div className="d1-matrix-corner">NIVEL</div>{F111_PC_SCHEDULE_D1.map(([n])=><div className="d1-matrix-label" key={n}>QUIZ {String(n).padStart(2,'0')}</div>)}{F111_D1_LEVELS.map(l=><React.Fragment key={l}><div className="d1-level-cell"><span className={'d1-level-badge d1-'+l}>{l}</span><span><b>{NIVEL_TEMA[l].nombre}</b></span></div>{F111_PC_SCHEDULE_D1.map(([n,lesson,units])=>{const e=f111QuizCatalogEntry(l,n),s=status(e),active=entry.id===e.id;return <button key={n} type="button" aria-pressed={active} disabled={busy} className={'d1-matrix-choice'+(active?' selected':'')} onClick={()=>{setSelection({level:l,number:n});setMessage('');}}><b>L{lesson}</b><small>U{units}</small><small style={{color:s?.state==='ready'?'#187341':s?.state==='blocked'?'#9b3b31':s?.state==='partial'?'#9a6700':'#52677c'}}>{f111QuizCatalogState(e,s)}</small></button>})}</React.Fragment>)}</div></div><div className="d1-matrix-footer"><span>Elegí un quiz para abrirlo. La consulta no inicia evaluaciones.</span></div></section>
  <aside className="d1-inspector" style={{borderTopColor:NIVEL_TEMA[entry.level].color}}><div className="d1-inspector-top"><span className={'d1-level-badge d1-'+entry.level}>{entry.level}</span><span className="d1-soft-state">{f111QuizCatalogState(entry,selected)}</span></div><h2>Quiz {String(entry.number).padStart(2,'0')}</h2><p>{NIVEL_TEMA[entry.level].nombre} · {NIVEL_TEMA[entry.level].libro}</p><dl className="d1-detail-grid"><div><dt>Lección</dt><dd>{entry.lesson}</dd></div><div><dt>Unidades</dt><dd>{entry.units}</dd></div></dl><div className="d1-action-stack"><button className="d1-primary" type="button" disabled={busy} onClick={open}>Ver como estudiante</button><button className="d1-secondary" type="button" disabled={busy} onClick={checkLevel}>Consultar disponibilidad del nivel</button></div>{(message||selected?.detail)&&<p role="status" className="d1-help">{message||selected?.detail}</p>}</aside>
  {modal&&ReactDOM.createPortal(<div role="dialog" aria-modal="true" aria-label="Vista previa de quiz" style={{position:'fixed',inset:0,zIndex:65000,background:'#001e47aa',display:'flex',justifyContent:'center',alignItems:'center',padding:14}} onClick={e=>{if(e.target===e.currentTarget)close();}}><section style={{width:'min(1250px,100%)',height:'94vh',background:'#fff',display:'flex',flexDirection:'column',borderRadius:12,overflow:'hidden'}}><header style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12,padding:14,background:'#073b7a',color:'#fff'}}><b>Quiz {modal.entry.number} · {modal.entry.level} · Vista previa</b><button type="button" onClick={close} style={{background:'#fff',color:'#073b7a',border:0,borderRadius:8,padding:'9px 15px',cursor:'pointer'}}>Cerrar</button></header><iframe title="Quiz interactivo" src={new URL(f111QuizPreviewPath(modal.entry,modal.group),location.href).href} style={{width:'100%',flex:1,minHeight:0,border:0}}/></section></div>,window.parent.document.body)}</div>;
}
function F111SuperadminCenterMode({ shell, density, onPreview }) {
  const [tab, setTab] = useState('written');
  const [selectedId, setSelectedId] = useState('B1_WRITTEN_L18_TEST1_A');
  const [selectedLevel, setSelectedLevel] = useState('B1');
  const [selectedOral, setSelectedOral] = useState(9);
  const selected = CATALOGO.find(e => e.id === selectedId) || CATALOGO[0];
  const real = CATALOGO.filter(e => e.estado === 'real').length;
  const levelTheme = NIVEL_TEMA[selectedLevel] || NIVEL_TEMA.B1;
  const columns = [
    { test:'TEST1', option:'A', label:'PRUEBA 1 · A' },
    { test:'TEST1', option:'B', label:'PRUEBA 1 · B' },
    { test:'TEST2', option:'A', label:'PRUEBA 2 · A' },
    { test:'TEST2', option:'B', label:'PRUEBA 2 · B' }
  ];
  const preview = (showKey) => { if (selected && selected.estado === 'real') onPreview(selected, !!showKey); };
  return (
    <div className="adwrap d1-master">
      <header className="d1-header">
          <h1>Centro de exámenes</h1>
        <p>Inglés Conversacional · Interchange 5th Edition</p>
      </header>
      <nav className="d1-tabs" aria-label="Modalidades del sistema maestro">
        {[['written','Escritos',16],['oral','Orales',16],['progress','Quizzes',32],['management','Gestión','']].map(([id,label,count])=>(
          <button key={id} type="button" role="tab" aria-selected={tab===id} className={'d1-tab'+(tab===id?' active':'')} onClick={()=>setTab(id)} aria-label={label}>{label} {count!==''&&<span className="d1-tab-count">· {count}</span>}</button>
        ))}
      </nav>


      {tab==='written' && <div className="d1-workspace">
        <section className="d1-matrix-card" aria-label="Matriz de exámenes escritos">
          <div className="d1-section-heading">
            <div><h2>Exámenes escritos</h2><p>4 niveles · 2 pruebas · opciones A/B · {real}/16 con contenido estructurado</p></div>
            <span className="d1-subtle-pill">50 puntos por examen</span>
          </div>
          <p className="d1-swipe-hint">Deslizá para ver las opciones A/B de ambas pruebas <span aria-hidden="true">→</span></p>
          <div className="d1-matrix-scroll" tabIndex="0" aria-label="Desplazamiento horizontal de la matriz">
            <div className="d1-matrix">
              <div className="d1-matrix-corner">NIVEL / LIBRO</div>
              {columns.map(col=><div key={col.test+col.option} className="d1-matrix-label">{col.label}</div>)}
              {F111_D1_LEVELS.map(nv=>{
                const theme = NIVEL_TEMA[nv];
                return <React.Fragment key={nv}>
                  <div className="d1-level-cell"><span className={'d1-level-badge d1-'+nv}>{nv}</span><span><b>{theme.nombre}</b><small>{theme.libro}</small></span></div>
                  {columns.map(col=>{
                    const exam = CATALOGO.find(e=>e.nivel===nv && e.leccion===(col.test==='TEST1'?18:32) && e.opcion===col.option);
                    const active = exam && selected && selected.id === exam.id;
                    return <button key={col.test+col.option} type="button" aria-pressed={!!active}
                      className={'d1-matrix-choice'+(active?' selected':'')} onClick={()=>exam&&setSelectedId(exam.id)} disabled={!exam}>
                      <b>Lección {col.test==='TEST1'?'18':'32'}</b>
                      <small>{col.test==='TEST1'?'U1–8':'U9–16'} · {exam&&exam.puntos_totales?exam.puntos_totales+' pts':'Pendiente'}</small>
                      {active && <span className="d1-choice-current">Seleccionado</span>}
                    </button>;
                  })}
                </React.Fragment>;
              })}
            </div>
          </div>
          <div className="d1-matrix-footer"><span>Opción A · grupo</span><span>Opción B · reposición autorizada</span></div>
        </section>
        {selected && <aside className="d1-inspector" aria-label="Detalle de examen escrito" style={{borderTopColor:NIVEL_TEMA[selected.nivel].color}}>
          <div className="d1-inspector-top"><span className={'d1-level-badge d1-'+selected.nivel}>{selected.nivel}</span><span className="d1-soft-state">{selected.estado==='real'?'Contenido estructurado':'Pendiente'}</span></div>
          <div className="d1-kicker">EXAMEN SELECCIONADO</div>
          <h2>{selected.leccion===18?'Prueba escrita 1':'Prueba escrita 2'} · Opción {selected.opcion}</h2>
          <p>{selected.nombre_nivel} · {selected.libro}</p>
          <dl className="d1-detail-grid">
            <div><dt>Lección</dt><dd>{selected.leccion}</dd></div>
            <div><dt>Unidades</dt><dd>{selected.units}</dd></div>
            <div><dt>Secciones</dt><dd>{selected.secciones || '—'}</dd></div>
            <div><dt>Puntaje</dt><dd>{selected.puntos_totales || '—'} puntos</dd></div>
            <div><dt>Duración operativa</dt><dd>Según activación</dd></div>
            <div><dt>Valor académico</dt><dd>5 % INA · 15 % sin INA</dd></div>
          </dl>
          <div className="d1-action-stack">
            <button className="d1-primary" type="button" onClick={()=>preview(false)}>Ver como estudiante</button>
            <button className="d1-secondary" type="button" onClick={()=>preview(true)}>Ver con respuestas (personal autorizado)</button>
            <small>Las respuestas son de uso exclusivo del personal autorizado.</small>
          </div>
        </aside>}
      </div>}

      {tab==='oral' && <section className="d1-catalog-section">
        <div className="d1-section-heading"><div><h2>Evaluaciones orales</h2><p>Lecciones 9, 17, 25 y 31 · cuatro evaluaciones por nivel · 15 % cada una</p></div></div>
        <div className="d1-level-nav" aria-label="Nivel oral">{F111_D1_LEVELS.map(nv=><button type="button" key={nv} aria-pressed={selectedLevel===nv} className={'d1-level-select'+(selectedLevel===nv?' active':'')} onClick={()=>setSelectedLevel(nv)}><span className={'d1-level-badge d1-'+nv}>{nv}</span>{NIVEL_TEMA[nv].nombre}</button>)}</div>
        <div className="d1-oral-grid">{F111_ORAL_LESSONS_D1.map((lesson,i)=><button key={lesson} type="button" className={'d1-eval-card'+(selectedOral===lesson?' active':'')} aria-pressed={selectedOral===lesson} onClick={()=>setSelectedOral(lesson)}><span className="d1-card-eyebrow">ORAL {i+1}</span><b>Lección {lesson}</b><small>Rúbrica 5 criterios · 0–5 · 15 %</small></button>)}</div>
        <div className="d1-selection-info" style={{borderLeftColor:levelTheme.color}}><b>{selectedLevel} · Oral de lección {selectedOral}</b><p>{selectedLevel==='B1'||selectedLevel==='B2'?'El docente tiene en pantalla el banco de preguntas de este nivel.':'Este nivel todavía no tiene banco de preguntas aprobado: el docente escribe las suyas al evaluar.'}</p></div>
      </section>}

      {tab==='progress' && <F111QuizCatalogD1 />}

{tab==='management' && <section className="d1-catalog-section"><div className="d1-section-heading"><div><h2>Gestión de evaluaciones</h2><p>Activaciones y revisión de entregas.</p></div></div><details className="d1-ops"><summary>Activaciones de exámenes escritos</summary><ActivationBackendPanel onPreview={onPreview} /></details><details className="d1-ops"><summary>Revisión, resultados y auditoría</summary><BackendOperationsPanel academicOnly /></details></section>}
    </div>
  );
}

function MetaModal({ e, onClose }) {
  const t = NIVEL_TEMA[e.nivel];
  const secRange = e.secciones || '—';
  const meta = {
    id_examen:e.id, nivel:e.nivel, nombre_nivel:e.nombre_nivel, libro:e.libro,
    test:e.test, units:e.units, leccion:e.leccion, tipo:e.tipo,
    opcion:e.opcion,  // Opción A/B del EXAMEN (reposición/anti-trampa)
    estado:e.estado, oficial:e.oficial, contenido_real:e.contenido_real,
    puntos_totales:e.puntos_totales, color_nivel:e.color_nivel,
    ponderacion_configurable:e.ponderacion_configurable,
    ponderacion_fuente:e.ponderacion_fuente,
    ponderacion_por_plan:e.ponderacion_por_plan,  // { con_ina, sin_ina }
    fuente_original:e.fuente_original, answer_key_fuente:e.answer_key_fuente,
    audio_script_fuente:e.audio_script_fuente,
  };
  return (
    <div className="exov" onClick={onClose}>
      <div className="exov-card meta-card" onClick={ev=>ev.stopPropagation()}>
        <div className="exov-h"><h3>Metadatos · {e.id}</h3><button className="exov-x" onClick={onClose}>✕</button></div>
        <pre className="meta-json">{JSON.stringify(meta, null, 2)}</pre>
        <div className="meta-report">
          <b>Reporte de conversión</b>
          <ul>
            <li>Fuente Word/PDF: {e.fuente_original}</li>
            <li>Libro correspondiente al nivel: {e.libro} (el libro validado manda sobre el título de origen)</li>
            <li>Nivel final usado: <b>{e.nombre_nivel} ({e.nivel})</b> — el libro {t.libro} manda sobre el título</li>
            <li>Test: {e.test} · {e.units} · Lección {e.leccion}</li>
            <li>Total de puntos: {e.puntos_totales} · Secciones: {secRange}</li>
            <li>Ponderación: {e.ponderacion_por_plan.con_ina}% CON INA / {e.ponderacion_por_plan.sin_ina}% SIN INA (configurable por plan)</li>
            <li>Contenido inventado: <b>ninguno</b> — transcripción 1:1 del original. Sin mezclar otros exámenes.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { StudentMode, TeacherMode, AdminMode, getExam, examIdDe });
