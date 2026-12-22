/* global React, NIVEL_TEMA */
// ──────────────────────────────────────────────────────────────────────────
// examenes_render.jsx — Motor de formato visual UNIFORME del examen.
// Un solo renderer sirve a estudiante / profesor / preview. La identidad es
// Academia Norteamericana; el color sale del nivel; 3 estilos de shell y 2
// densidades para auditar. La clave (key) y la corrección preliminar SOLO se
// muestran cuando showKey=true (profesor / admin / preview), nunca al
// estudiante en examen oficial.
// ──────────────────────────────────────────────────────────────────────────

// ── Normalización + evaluación preliminar (NUNCA es nota final) ───────────
function exNorm(s) {
  return String(s == null ? '' : s).toLowerCase().replace(/\u2019/g,"'").replace(/\s+/g,' ').replace(/[.…]+$/,'').trim();
}
// verdict: 'ok' (auto correcta) | 'bad' (auto incorrecta) | 'review' (requiere
// revisión docente) | 'empty' (sin responder)
function evalQuestion(section, q, val) {
  if(section.type==='error-correction'&&val&&typeof val==='object'&&!Array.isArray(val))return {verdict:'review',key:exKeyText(section,q)};
  const has = val != null && String(val).trim() !== '';
  if (q.manualRequired || q.correct === undefined || q.correct === null) return { verdict:'review', key:exKeyText(section,q) };
  if (!has) return { verdict:'empty', key: exKeyText(section, q) };
  const key = exKeyText(section, q);
  const accepts = exAccepted(section, q).map(exNorm);
  const match = accepts.includes(exNorm(val));
  if (section.needsReview) {
    // Auto solo si coincide exacto con una respuesta aceptada; si no, el
    // sistema NO arriesga una nota: lo manda a revisión docente.
    return { verdict: match ? 'ok' : 'review', key };
  }
  return { verdict: match ? 'ok' : 'bad', key };
}
function exAccepted(section, q) {
  const base = Array.isArray(q.correct) ? q.correct : [q.correct];
  return q.accepted ? base.concat(q.accepted) : base;
}
function exKeyText(section, q) {
  if (Array.isArray(q.correct)) return q.correct.join(' / ');
  // mc: mostrar el texto de la opción correcta, no solo el value
  if (q.opts) { const o = q.opts.find(o => o[0] === q.correct); return o ? o[1] : q.correct; }
  return q.correct;
}

// Recorre todas las preguntas calificables del examen.
function examQuestions(exam) {
  const list = [];
  exam.sections.forEach(s => {
    if (s.type === 'matching') {
      // El payload público del estudiante elimina deliberadamente `answers`
      // porque contiene la clave correcta del matching. El renderer solo
      // necesita los identificadores para contar progreso; la clave puede
      // permanecer ausente hasta la revisión docente.
      const answerMap = s.answers && typeof s.answers === 'object' ? s.answers : {};
      (s.left || []).forEach(row => list.push({ section:s, q:{ id:s.letter+row.n, n:row.n, correct:answerMap[row.n] }, kind:'match' }));
    } else if (s.type === 'table-fill') {
      (s.rows||[]).filter(row => !row.fixed).forEach(row => list.push({ section:s, q:{ id:row.id, correct:row.correct, accepted:row.accepted }, kind:'q' }));
    } else if (s.type === 'para-fill' || s.type === 'para-verb' || s.type === 'para-choice') {
      s.blanks.forEach(b => list.push({ section:s, q:b, kind:'blank' }));
    } else {
      (s.questions||[]).forEach(q => list.push({ section:s, q, kind:'q' }));
    }
  });
  return list;
}
// Las respuestas de matching se guardan en un único bucket por sección: la
// clave es la LETRA de la sección (F en I2, D en I1, etc.), no siempre 'F'.
function getMatchVal(answers, n, letter) {
  const bucket = answers && answers[letter || 'F'];
  return bucket ? bucket[n] : undefined;
}

// ── Inyección única del CSS del examen ────────────────────────────────────
function ExamStyles() {
  React.useEffect(() => {
    if (document.getElementById('exam-css')) return;
    const s = document.createElement('style');
    s.id = 'exam-css';
    s.textContent = EXAM_CSS;
    document.head.appendChild(s);
  }, []);
  return null;
}

// ──────────────────────────────────────────────────────────────────────────
// ExamShell — render completo del examen
//   exam, answers, onAnswer(id,val), mode: 'student'|'review'|'preview',
//   showKey, shell:'premium'|'compact'|'sheet', density:'comfy'|'compact',
//   review: { marks, setMark, comments, setComment }  (solo mode==='review')
//   meta: { nombre, fecha, scoreLabel }
// ──────────────────────────────────────────────────────────────────────────
function ExamShell({ exam, answers={}, onAnswer, mode='student', showKey=false,
                     shell='premium', density='comfy', review, meta={}, plan='ambos', onOpenScript, onOpenVideo }) {
  const tema = NIVEL_TEMA[exam.nivel];
  const ro = mode !== 'student';
  const en=!showKey&&exam.item_schema_version==='F111_WRITTEN_V2';
  const rootStyle = { '--lvl':tema.color, '--lvl-ink':tema.ink, '--lvl-soft':tema.soft };
  return (
    <div className={`ex-shell exh-${shell} dens-${density} mode-${mode}${showKey?' show-key':''}`} style={rootStyle}>
      <ExamStyles />
      {/* HEADER — academia (discreto) + color de nivel dominante */}
      <header className="exh">
        <div className="exh-main">
          <div className="exh-brand">
            <img className="exh-logo" src="../assets/logo_circular.jpg" alt="Academia Norteamericana" />
            <span className="exh-org">Academia Norteamericana <i>{en?" - Conversational English Program":"· Programa Inglés Conversacional"}</i></span>
          </div>
          <div className="exh-kicker">{en?({B1:"Basic I",B2:"Basic II",I1:"Intermediate I",I2:"Intermediate II"}[exam.nivel]):tema.nombre.toUpperCase()}</div>
          <h1 className="exh-title">{en?("Written Exam - Test "+(String(exam.id).includes("TEST2")?2:1)):exam.titulo}</h1>
          <div className="exh-sub">{en?("Units "+(String(exam.id).includes("TEST2")?"9-16":"1-8")):exam.subtitulo}</div>
          <div className="exh-official">{en?"Official assessment document - Virtual Campus":"Documento oficial de evaluación · Campus Virtual"}</div>
          {mode!=='review' && exam.ponderacion_por_plan && (
            <div className="exh-pond">{en?((exam.weight_percent?String(exam.weight_percent)+"%":plan==="con_ina"?String(exam.ponderacion_por_plan.con_ina)+"%":plan==="sin_ina"?String(exam.ponderacion_por_plan.sin_ina)+"%":String(exam.ponderacion_por_plan.con_ina)+"% / "+String(exam.ponderacion_por_plan.sin_ina)+"%")+" of course grade"):window.ponderacionTexto(exam.ponderacion_por_plan, plan)}</div>
          )}
          {/* Atribución del material: mínima y SOLO en admin/preview/profesor. */}
          {showKey && <div className="exh-attr">{exam.atribucion}</div>}
        </div>
        <div className="exh-side">
          <span className="exh-lvlbadge">{tema.code}</span>
          <span className="exh-points">{exam.puntos_totales} pts</span>
          <span className={`exh-opt opt-${meta.opcion||'A'}`}>{en?"Version":"Opción"} {meta.opcion||'A'}</span>
        </div>
      </header>

      {/* META BAR */}
      <div className="exm">
        <div className="exm-f"><span className="exm-l">{en?"Student":"Estudiante"}</span><span className="exm-v">{meta.nombre || '—'}</span></div>
        <div className="exm-f"><span className="exm-l">{en?"Date":"Fecha"}</span><span className="exm-v">{meta.fecha || '—'}</span></div>
        <div className="exm-f"><span className="exm-l">{en?"Group":"Grupo"}</span><span className="exm-v">{meta.grupo || '—'}</span></div>
        <div className="exm-spacer" />
        <div className="exm-total">{meta.scoreLabel || `— / ${exam.puntos_totales}`}</div>
      </div>

      {/* BODY */}
      <div className="exb">
        {exam.sections.map(sec => (
          <Section key={sec.letter} sec={sec} exam={exam} answers={answers} onAnswer={onAnswer}
                   ro={ro} mode={mode} showKey={showKey} review={review}
                   onOpenScript={onOpenScript} onOpenVideo={onOpenVideo} />
        ))}
      </div>
      <footer className="ex-footer"><span>Academia Norteamericana {en?"- Conversational English Program":"· Programa Inglés Conversacional"}</span><span>{en?"Official document - Virtual Campus":"Documento institucional · Campus Virtual"}</span></footer>
    </div>
  );
}

// ── Una sección ────────────────────────────────────────────────────────────
function Section({ sec, exam, answers, onAnswer, ro, mode, showKey, review, onOpenScript, onOpenVideo }) {
  return (
    <section className="exs">
      <div className="exs-h">
        <div className="exs-letter">{sec.letter}</div>
        <div className="exs-info">
          <div className="exs-instr">{sec.instruction}</div>
          <div className="exs-meta">
            <span className="exs-pts">{sec.points} {!showKey&&exam.item_schema_version==='F111_WRITTEN_V2'?(sec.points===1?'point':'points'):(sec.points===1?'punto':'puntos')}</span>
            {sec.per && <span className="exs-per">· {!showKey&&exam.item_schema_version==="F111_WRITTEN_V2"?"1 point each":sec.per}</span>}
            {sec.needsReview && showKey && <span className="exs-rev">requiere revisión</span>}
          </div>
        </div>
      </div>

      {/* Listening: video embebido del mapa maestro (sección A/B del audio,
          distinta de la opción A/B del examen). Guion solo si showKey. */}
      {sec.listening && (
        <ListeningMedia exam={exam} sec={sec} showKey={showKey} onOpenScript={onOpenScript} />
      )}

      <SectionBody sec={exam.item_schema_version==='F111_WRITTEN_V2'?{...sec,item_schema_version:exam.item_schema_version}:exam.dialogBlankLegacy?{...sec,dialogBlankLegacy:true}:sec} answers={answers} onAnswer={onAnswer} ro={ro} mode={mode} showKey={showKey} review={review} />
    </section>
  );
}

// ── Media de listening: iframe de YouTube o fallback ──────────────────────
function F111OriginalListeningPlayer({exam}){
  const id=exam.exam_id||exam.id,provided=exam.original_listening||null;
  const en=exam.item_schema_version==="F111_WRITTEN_V2";
  const [local,setLocal]=React.useState(null),[busy,setBusy]=React.useState(false),[err,setErr]=React.useState(''),[url,setUrl]=React.useState(''),[retry,setRetry]=React.useState(0);
  const student=String(getCampusParentSession()?.rol||'').toLowerCase()==='student';
  const data=provided||(local?.exam_id===id?local:null);
  React.useEffect(()=>{if(student||provided||local?.exam_id===id)return;let active=true;setBusy(true);setErr('');f111FetchOriginalListening(id,null).then(x=>{if(active)setLocal(x);}).catch(()=>{if(active)setErr((en?"Could not load the original audio.":'No se pudo cargar el audio original.'));}).finally(()=>{if(active)setBusy(false);});return()=>{active=false;};},[id,provided,retry,student]);
  React.useEffect(()=>{if(!data||data.exam_id!==id)return;let u='';try{const bytes=Uint8Array.from(atob(data.base64),c=>c.charCodeAt(0));u=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));setUrl(u);setErr('');}catch(_){setErr((en?"Could not prepare the audio.":'No se pudo preparar el audio.'));}return()=>{if(u)URL.revokeObjectURL(u);setUrl('');};},[data,id,retry]);
  const reload=()=>{setErr('');setUrl('');if(!provided)setLocal(null);setRetry(v=>v+1);};
  return <div style={{padding:12,maxWidth:600}}><strong>{exam.item_schema_version==="F111_WRITTEN_V2"?"Original audio - Sections A and B":"Audio original · Secciones A y B"}</strong><p style={{fontSize:12}}>{exam.item_schema_version==="F111_WRITTEN_V2"?"Listen to the whole track and follow the instructions for each section.":"Escuchá la pista completa y seguí las indicaciones de cada sección."}</p>{url&&!err?<audio controls controlsList="nodownload" preload="metadata" src={url} onError={()=>setErr((en?"Could not play the original audio.":'No se pudo reproducir el audio original.'))} style={{width:'100%'}}/>:err?<><p role="alert">{err}</p><button type="button" className="btn-primary" onClick={reload}>{en?"Retry audio":"Reintentar audio"}</button></>:<span role="status">{student&&!provided?(en?"Original audio unavailable.":'Audio original no disponible.'):'Cargando audio original…'}</span>}</div>;
}
function ListeningMedia({ exam, sec, showKey, onOpenScript }) {
  const id = exam.videos ? exam.videos['listening_' + sec.listening] : null;
  return (
    <div className="exs-listen">
      <div className="exl-row">
        <span className="exl-tag">Listening {exam.item_schema_version==="F111_WRITTEN_V2"?"- Section":"· Sección"} {sec.listening}</span>
        {showKey && exam.audioScript && exam.audioScript[sec.listening] && <button className="exl-script" onClick={()=>onOpenScript && onOpenScript(sec.listening)}>Ver guion (docente)</button>}
      </div>
      {f111OriginalListeningSpec(exam.exam_id||exam.id) ? (sec.listening==='A'?<F111OriginalListeningPlayer key={exam.exam_id||exam.id} exam={exam}/>:<p style={{padding:10,fontSize:12}}>{exam.item_schema_version==="F111_WRITTEN_V2"?"Continue with section B of the original track above.":"Continuá con la sección B de la pista original ubicada arriba."}</p>) : id
        ? <div className="exl-video">
            <iframe src={`https://www.youtube.com/embed/${id}`} title={`Listening Sección ${sec.listening}`}
                    frameBorder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen></iframe>
          </div>
        : <span className="exl-pending">♪ {exam.item_schema_version==="F111_WRITTEN_V2"?"Audio not available":"Audio pendiente de publicar"}</span>}
    </div>
  );
}

// ── Cuerpo por tipo ──────────────────────────────────────────────────────
function SectionBody({ sec, answers, onAnswer, ro, mode, showKey, review }) {
  const p={sec,answers,onAnswer,ro,mode,showKey,review};
  if(f111WrittenV2(sec)){
    if(sec.dialogue_lines)return <F111V2Dialogue {...p}/>;
    if(sec.type==='error-correction')return <div>{sec.questions.map(q=><F111V2Error key={q.id} q={q} {...p}/>)}</div>;
    if(sec.type==='matching')return <F111V2Matching {...p}/>;
    if(sec.type==='arrange')return <F111V2Arrange {...p}/>;
    if(sec.v2_word_bank)return <F111V2WordBank {...p}/>;
  }
  switch (sec.type) {
    case 'listening-mc':
    case 'mc-inline':
      return <div className={sec.type==='mc-inline'?'exq-list':'exq-grid'}>
        {sec.questions.map(q => <MCQ key={q.id} sec={sec} q={q} answers={answers} onAnswer={onAnswer} ro={ro} mode={mode} showKey={showKey} review={review} inline={sec.type==='mc-inline'} />)}
      </div>;
    case 'error-correction':
      return <div className="exq-rows">{sec.questions.map(q => <ErrQ key={q.id} sec={sec} q={q} answers={answers} onAnswer={onAnswer} ro={ro} mode={mode} showKey={showKey} review={review} />)}</div>;
    case 'para-fill':
    case 'para-verb':
      return <ParaFill sec={sec} answers={answers} onAnswer={onAnswer} ro={ro} mode={mode} showKey={showKey} review={review} />;
    case 'para-choice':
      return <ParaChoice sec={sec} answers={answers} onAnswer={onAnswer} ro={ro} mode={mode} showKey={showKey} review={review} />;
    case 'matching':
      return <Matching sec={sec} answers={answers} onAnswer={onAnswer} ro={ro} mode={mode} showKey={showKey} review={review} />;
    case 'table-fill':
      return <TableFill sec={sec} answers={answers} onAnswer={onAnswer} ro={ro} mode={mode} showKey={showKey} review={review} />;
    case 'short-write':
      return <ShortWrite sec={sec} answers={answers} onAnswer={onAnswer} ro={ro} mode={mode} showKey={showKey} review={review} />;
    case 'reading-tf':
      return <ReadingTF sec={sec} answers={answers} onAnswer={onAnswer} ro={ro} mode={mode} showKey={showKey} review={review} />;
    case 'verb-fill':
      return <div className="exq-rows">{sec.questions.map(q => <VerbFill key={q.id} sec={sec} q={q} answers={answers} onAnswer={onAnswer} ro={ro} mode={mode} showKey={showKey} review={review} />)}</div>;
    case 'transform':
      return <Transform sec={sec} answers={answers} onAnswer={onAnswer} ro={ro} mode={mode} showKey={showKey} review={review} />;
    case 'arrange':
      return <Arrange sec={sec} answers={answers} onAnswer={onAnswer} ro={ro} mode={mode} showKey={showKey} review={review} />;
    case 'dialog-verb':
      return <div>
        {sec.box && <div className="exbox-words">{sec.box.map(w => <span key={w}>{w}</span>)}</div>}
        <div className="exq-rows">{sec.questions.map(q => <DialogVerb key={q.id} sec={sec} q={q} answers={answers} onAnswer={onAnswer} ro={ro} mode={mode} showKey={showKey} review={review} />)}</div>
      </div>;
    default: return null;
  }
}

// ── Review affordance (pregunta por pregunta) ─────────────────────────────
function reviewDisplayState(ev,mark){return mark!=null?(Number(mark)===1?'ok':Number(mark)===0.5?'partial':'bad'):ev.verdict==='review'?'review':ev.verdict==='ok'?'ok':'bad';}
function ReviewBar({ id, section, q, val, review }) {
  const ev=review.evidence?.[id] ? {...review.evidence[id],key:exKeyText(section,q)} : evalQuestion(section,q,val);
  const mark=review.marks[id],state=reviewDisplayState(ev,mark);
  const cur=mark==null?(ev.verdict==='review'?null:ev.verdict==='ok'?1:0):Number(mark);
  const label=state==='ok'?'Correcta':state==='bad'?(ev.verdict==='empty'&&mark==null?'Sin respuesta':'Incorrecta'):state==='partial'?'Parcial':'Revisar';
  const raw=Array.isArray(val)?val.join(' / '):val&&typeof val==='object'&&'word_index' in val?'Word '+(Number.isInteger(val.word_index)?val.word_index+1:'?')+': '+String(val.correction||''):String(val??'');
  const shown=q.opts?.find(o=>String(o[0])===raw)?.[1]||raw;
  const evidenceText=review.evidence?.[id]?.key_text;
  const expected=evidenceText||(ev.key==null||ev.key===''?'Sin clave':String(ev.key));
  const open=review.openComment===id;
  return <div className={`exrev exrev-state-${state}`} data-review-id={id} data-review-state={state} tabIndex={-1}>
    <div className="exrev-top"><span className="exrev-id">{id}</span><span className={`exrev-v rev-state-${state}`}>{label}</span><span className="exrev-earned">{cur==null?'\u2014':cur}/1 pt</span></div>
    <div className="exrev-compare"><div className="exrev-answer"><span>{q.legacyMultiBlank?'Respuesta original guardada:':'Estudiante'}</span><strong>{shown||'\u2014'}</strong></div><div className="exrev-expected"><span>Respuesta esperada</span><strong>{expected}</strong></div></div>
    <div className="exrev-actions"><div className="exrev-pts" aria-label="Puntuacion">{[0,0.5,1].map(p=><button type="button" key={p} disabled={!!review.locked} aria-pressed={cur===p} className={`exrev-p${cur===p?' on':''}`} onClick={()=>review.setMark(id,p)}>{p}</button>)}</div><button type="button" disabled={!!review.locked} className={`exrev-cbtn${review.comments[id]?' has':''}`} onClick={()=>review.setOpenComment(open?null:id)}>{review.comments[id]?'Ver comentario':'+ Comentario'}</button></div>
    {open&&<textarea className="exrev-c" disabled={!!review.locked} autoFocus placeholder="Comentario para el estudiante" value={review.comments[id]||''} onChange={e=>review.setComment(id,e.target.value)}/>}
  </div>;
}

// ── Multiple choice (listening + inline) ──────────────────────────────────
function MCQ({ sec, q, answers, onAnswer, ro, mode, showKey, review, inline }) {
  const val = answers[q.id];
  return (
    <div className="exq" data-question-id={q.id}>
      <div className="exq-stem"><span className="exq-num">{q.id.replace(/^[A-Z]/,'')}</span>{q.stem}</div>
      <div className={`exopts${inline?' exopts-row':''}`}>
        {q.opts.map(([v, label]) => {
          const chosen = val === v;
          const isKey = q.correct === v;
          let cls = 'exopt';
          if (chosen) cls += ' chosen';
          if (showKey && isKey) cls += ' is-correct';
          if (showKey && chosen && !isKey) cls += ' chosen-wrong';
          return (
            <label key={v} className={cls}>
              <input type="radio" name={q.id} value={v} checked={!!chosen} disabled={ro}
                     onChange={()=>onAnswer && onAnswer(q.id, v)} />
              <span className="exbox" />
              <span className="exopt-t">{label}</span>
            </label>
          );
        })}
      </div>
      {mode==='review' && <ReviewBar id={q.id} section={sec} q={q} val={val} review={review} />}
    </div>
  );
}

// ── Error correction ──────────────────────────────────────────────────────
function ErrQ({ sec, q, answers, onAnswer, ro, mode, showKey, review }) {
  const val = answers[q.id] || '';
  return (
    <div className="exrow" data-question-id={q.id}>
      <span className="exrow-n">{q.id.replace(/^[A-Z]/,'')}</span>
      <span className="exrow-txt" dangerouslySetInnerHTML={{ __html: q.html }} />
      <span className="exrow-arrow">→</span>
      <span className="exrow-ans">
        <input className={exInCls(sec,q,val,showKey, review)} value={val} disabled={ro}
               placeholder="palabra correcta…" onChange={e=>onAnswer && onAnswer(q.id, e.target.value)} />
        {showKey && <span className="exkey">{q.correct}</span>}
      </span>
      {mode==='review' && <div className="exrow-rev"><ReviewBar id={q.id} section={sec} q={q} val={val} review={review} /></div>}
    </div>
  );
}

// ── Paragraph fill (word choice / verb form) ──────────────────────────────
function ParaFill({ sec, answers, onAnswer, ro, mode, showKey, review }) {
  const byId = {}; sec.blanks.forEach(b => byId[b.id] = b);
  return (
    <div>
      {sec.box && <div className="exbox-words">{sec.box.map(w => <span key={w}>{w}</span>)}</div>}
      <div className={sec.v2_dialogue_layout?"expara f111-dialogue-layout":"expara"}>
        {sec.template.map((node, i) => {
          if (typeof node === 'string') return <span key={i}>{node}</span>;
          const b = byId[node.b]; const val = answers[b.id] || '';
          return (
            <span key={i} className="exfill-wrap" data-question-id={b.id}>
              <input className={`exfill ${exInCls(sec,b,val,showKey, review)}`} value={val} disabled={ro}
                     placeholder={`(${b.hint})`} title={b.hint} onChange={e=>onAnswer && onAnswer(b.id, e.target.value)} />
              <span className="exfill-n">{b.id.replace(/^[A-Z]/,'')}</span>
              {showKey && <span className="exkey exkey-inline">{exKeyText(sec,b)}</span>}
            </span>
          );
        })}
      </div>
      {mode==='review' && <div className="exq-rows" style={{marginTop:14}}>
        {sec.blanks.map(b => <div key={b.id} className="exrev-line"><span className="exrev-id">{b.id}</span><span className="exrev-stud">Resp.: <b>{answers[b.id]||'—'}</b></span><ReviewBar id={b.id} section={sec} q={b} val={answers[b.id]} review={review} /></div>)}
      </div>}
    </div>
  );
}

// ── Paragraph choice (inline word-choice select) ──────────────────────────
function ParaChoice({ sec, answers, onAnswer, ro, mode, showKey, review }) {
  const byId = {}; sec.blanks.forEach(b => byId[b.id] = b);
  return (
    <div>
      <div className={sec.v2_dialogue_layout?"expara f111-dialogue-layout":"expara"}>
        {sec.template.map((node, i) => {
          if (typeof node === 'string') return <span key={i}>{node}</span>;
          const b = byId[node.b]; const val = answers[b.id] || '';
          let cls = 'exchoice';
          if (showKey && val) cls += (val === b.correct ? ' ch-ok' : ' ch-bad');
          return (
            <span key={i} className="exfill-wrap" data-question-id={b.id}>
              <select className={cls} value={val} disabled={ro} onChange={e=>onAnswer && onAnswer(b.id, e.target.value)}>
                <option value="">{f111WrittenV2(sec)?"Select":"— elegir —"}</option>
                {b.opts.map(([v,label]) => <option key={v} value={v}>{label}</option>)}
              </select>
              <span className="exfill-n">{b.id.replace(/^[A-Z]/,'')}</span>
              {showKey && <span className="exkey exkey-inline">{exKeyText(sec,b)}</span>}
            </span>
          );
        })}
      </div>
      {mode==='review' && <div className="exq-rows" style={{marginTop:14}}>
        {sec.blanks.map(b => <div key={b.id} className="exrev-line"><span className="exrev-id">{b.id}</span><span className="exrev-stud">Resp.: <b>{answers[b.id]||'—'}</b></span><ReviewBar id={b.id} section={sec} q={b} val={answers[b.id]} review={review} /></div>)}
      </div>}
    </div>
  );
}

// ── Matching ──────────────────────────────────────────────────────────────
function Matching({ sec, answers, onAnswer, ro, mode, showKey, review }) {
  // En la vista estudiante la clave `sec.answers` no viaja desde Apps Script.
  // Nunca debe ser requisito para dibujar ni responder el ejercicio.
  const answerMap = sec.answers && typeof sec.answers === 'object' ? sec.answers : {};
  const hideLetters=sec.display_letters===false;
  const label=v=>hideLetters?(sec.right.find(r=>r.l===v)?.text||'\u2014'):v;
  const setMatch = (n, v) => {
    const F = Object.assign({}, answers[sec.letter] || {}); F[n] = v; onAnswer && onAnswer(sec.letter, F);
  };
  return (
    <div>
      <div className={hideLetters?"exmatch exmatch-phrase":"exmatch"}>
        <div className="exmatch-col">
          {sec.left.map(row => {
            const val = getMatchVal(answers, row.n, sec.letter) || '';
            const correct = answerMap[row.n];
            let cls = 'exmatch-item';
            if (showKey && val && val===correct) cls += ' m-ok';
            if (showKey && val && val!==correct) cls += ' m-bad';
            return (
              <div key={row.n} className={cls} data-question-id={`${sec.letter}${row.n}`}>
                <span className="exmatch-n">{row.n}</span>
                <span className="exmatch-t">{row.text}</span>
                <select className="exmatch-sel" value={val} disabled={ro} onChange={e=>setMatch(row.n, e.target.value)}>
                  <option value="">—</option>
                  {sec.right.map(r => <option key={r.l} value={r.l}>{label(r.l)}</option>)}
                </select>
                {showKey && correct && <span className="exmatch-key">{label(correct)}</span>}
              </div>
            );
          })}
        </div>
        <div className="exmatch-col">
          {sec.right.map(r => (
            <div key={r.l} className="exmatch-item exmatch-r">
              {!hideLetters&&<span className="exmatch-l">{r.l}</span>}
              <span className="exmatch-t">{r.text}</span>
            </div>
          ))}
        </div>
      </div>
      {mode==='review' && <div className="exq-rows" style={{marginTop:14}}>
        {sec.left.map(row => { const val=getMatchVal(answers,row.n,sec.letter); const q={ id:sec.letter+row.n, correct:answerMap[row.n] };
          return <div key={row.n} className="exrev-line"><span className="exrev-id">{sec.letter}{row.n}</span><span className="exrev-stud">Resp.: <b>{label(val)||'—'}</b></span><ReviewBar id={sec.letter+row.n} section={sec} q={q} val={val} review={review} /></div>; })}
      </div>}
    </div>
  );
}


// ── Table fill (chart: subject → possessive, etc.) ───────────────────────
function TableFill({ sec, answers, onAnswer, ro, mode, showKey, review }) {
  return (
    <div>
      <div className="extable-wrap">
        <table className="extable">
          <thead><tr>{sec.headers.map(h => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {sec.rows.map(row => {
              const val = answers[row.id] || '';
              const q = { id: row.id, correct: row.correct, accepted: row.accepted };
              return (
                <tr key={row.id} data-question-id={!row.fixed ? row.id : undefined}>
                  <td>{row.left}</td>
                  <td>
                    {row.fixed
                      ? <span className="extable-fixed">{row.fixed}</span>
                      : <input className={'extable-in ' + exInCls(sec, q, val, showKey, review)} value={val} disabled={ro}
                               placeholder={f111WrittenV2(sec)?"Your answer":"respuesta…"} onChange={e=>onAnswer && onAnswer(row.id, e.target.value)} />}
                    {showKey && !row.fixed && <span className="exkey exkey-inline">{exKeyText(sec,q)}</span>}
                  </td>
                  {mode==='review' && !row.fixed && <td className="extable-rev"><ReviewBar id={row.id} section={sec} q={q} val={val} review={review} /></td>}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {sec.note && showKey && <div className="ex-note">{sec.note}</div>}
    </div>
  );
}

// ── Short written answer (questions/prompts) ─────────────────────────────
function ShortWrite({ sec, answers, onAnswer, ro, mode, showKey, review }) {
  return (
    <div className="exq-rows">
      {sec.questions.map(q => {
        const val = answers[q.id] || '';
        return (
          <div key={q.id} className="exshort" data-question-id={q.id}>
            <span className="exrow-n">{q.id.replace(/^[A-Z]/,'')}</span>
            <div className="exshort-body">
              {q.prompt && <div className="exshort-prompt" dangerouslySetInnerHTML={{ __html:q.prompt }} />}
              <input className={'exshort-in ' + exInCls(sec, q, val, showKey, review)} value={val} disabled={ro}
                     placeholder={f111WrittenV2(sec)?'Write your answer.':q.placeholder || 'Escribe la respuesta…'} onChange={e=>onAnswer && onAnswer(q.id, e.target.value)} />
              {showKey && <span className="exkey exkey-inline">{exKeyText(sec,q)}</span>}
              {mode==='review' && <ReviewBar id={q.id} section={sec} q={q} val={val} review={review} />}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Reading + True/False ──────────────────────────────────────────────────
function ReadingTF({ sec, answers, onAnswer, ro, mode, showKey, review }) {
  // F111 E4 · Compatibilidad de lectura Cambridge: los 16 bancos V10G pueden usar
  // passageTitle/passage o title/paragraphs. No asumir que sec.passage existe.
  const passageTitle = sec.passageTitle || sec.title || '';
  const paragraphs = Array.isArray(sec.passage) ? sec.passage : (Array.isArray(sec.paragraphs) ? sec.paragraphs : []);
  return (
    <div>
      {f111WrittenV2(sec)?<F111V2Reading sec={sec} title={passageTitle} paragraphs={paragraphs}/>:<article className="expass">
        <h3 className="expass-title">{passageTitle}</h3>
        {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
      </article>}
      <div className="exq-rows">
        {sec.questions.map(q => {
          const val = answers[q.id];
          return (
            <div key={q.id} className="extf" data-question-id={q.id}>
              <span className="exrow-n">{q.id.replace(/^[A-Z]/,'')}</span>
              <span className="extf-t">{q.text}</span>
              <div className="extf-btns">
                {['T','F'].map(v => {
                  const chosen = val===v; const isKey = q.correct===v;
                  let cls='extf-b';
                  if (chosen) cls += ' sel-'+v;
                  if (showKey && isKey) cls += ' tf-key';
                  if (showKey && chosen && !isKey) cls += ' tf-wrong';
                  return <button key={v} className={cls} disabled={ro} onClick={()=>onAnswer && onAnswer(q.id, v)}>{v}</button>;
                })}
              </div>
              {mode==='review' && <div className="exrow-rev"><ReviewBar id={q.id} section={sec} q={q} val={val} review={review} /></div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Verb fill (single line) ───────────────────────────────────────────────
function VerbFill({ sec, q, answers, onAnswer, ro, mode, showKey, review }) {
  const val = answers[q.id] || '';
  return (
    <div className="exrow exrow-2" data-question-id={q.id}>
      <span className="exrow-n">{q.id.replace(/^[A-Z]/,'')}</span>
      <span className="exrow-txt">
        {q.pre}{' '}
        <input className={`exfill ${exInCls(sec,q,val,showKey, review)}`} value={val} disabled={ro}
               placeholder={`(${q.hint})`} title={q.hint} onChange={e=>onAnswer && onAnswer(q.id, e.target.value)} />
        {' '}{q.post}
        {showKey && <span className="exkey exkey-inline">{exKeyText(sec,q)}</span>}
      </span>
      {mode==='review' && <div className="exrow-rev"><ReviewBar id={q.id} section={sec} q={q} val={val} review={review} /></div>}
    </div>
  );
}

// ── Dialog verb (A/B response) ────────────────────────────────────────────
// Each numbered item retains its point and id. Multiple slots store an ordered array.
function dialogBlankCount(q){if(Number.isInteger(q.blank_count)&&q.blank_count>0)return q.blank_count;return [q.a,q.b].reduce((n,text)=>n+(String(text||'').match(/____/g)||[]).length,0);}
function dialogBlankValues(raw,count){
  if(Array.isArray(raw))return Array.from({length:count},(_,i)=>String(raw[i]??''));
  const text=String(raw??'');
  if(count===1)return [text];
  const parts=text.split('/');
  if(parts.length===count)return parts.map(x=>x.trim());
  return Array.from({length:count},(_,i)=>i===0?text:'');
}
function dialogBlankComplete(raw,q){const count=dialogBlankCount(q);return count>0&&dialogBlankValues(raw,count).every(x=>x.trim()!=='');}
function DialogVerbLegacy({ sec, q, answers, onAnswer, ro, mode, showKey, review }) {
  const val = answers[q.id] || '';
  if(mode==='review'&&q.legacyMultiBlank)return <div className="exrow exrow-2 exrow-dlg" data-question-id={q.id}>
    <span className="exrow-n">{q.id.replace(/^[A-Z]/,'')}</span><div className="exdlg"><div>{q.a}</div>{q.b&&<div>{q.b}</div>}

    </div>
    <div className="exrow-rev"><ReviewBar id={q.id} section={sec} q={q} val={val} review={review}/></div></div>;
  const ph = q.hint ? `(${q.hint})` : (f111WrittenV2(sec)?'Verb form':'forma verbal…');
  // Renderiza una línea que puede contener uno o varios ____ (la respuesta es
  // única, q.id); el blank puede estar en la línea A o en la B.
  const renderLine = (text) => {
    const parts = text.split('____');
    return parts.map((p, i) => (
      <React.Fragment key={i}>
        {p}
        {i < parts.length - 1 && (
          <input className={'exfill ' + exInCls(sec, q, val, showKey, review)} value={val} disabled={ro}
                 placeholder={ph} title={q.hint || ''} onChange={e => onAnswer && onAnswer(q.id, e.target.value)} />
        )}
      </React.Fragment>
    ));
  };
  return (
    <div className="exrow exrow-2 exrow-dlg" data-question-id={q.id}>
      <span className="exrow-n">{q.id.replace(/^[A-Z]/,'')}</span>
      <div className="exdlg">
        <div className="exdlg-a"><b>A:</b> {renderLine(q.a)}</div>
        <div className="exdlg-b">
          <b>B:</b> {renderLine(q.b)}
          {showKey && <span className="exkey exkey-inline">{exKeyText(sec, q)}</span>}
        </div>
      </div>
      {mode==='review' && <div className="exrow-rev"><ReviewBar id={q.id} section={sec} q={q} val={val} review={review} /></div>}
    </div>
  );
}

// ── Transform (rewrite the sentence — e.g. active → passive) ──────────────
function DialogVerb({ sec, q, answers, onAnswer, ro, mode, showKey, review }) {
  if(sec.dialogBlankLegacy===true&&mode!=='review')return <DialogVerbLegacy {...{sec,q,answers,onAnswer,ro,mode,showKey,review}}/>;
  const val = answers[q.id] || '';
  if(mode==='review'&&q.legacyMultiBlank)return <div className="exrow exrow-2 exrow-dlg" data-question-id={q.id}>
    <span className="exrow-n">{q.id.replace(/^[A-Z]/,'')}</span><div className="exdlg"><div>{q.a}</div>{q.b&&<div>{q.b}</div>}

    </div>
    <div className="exrow-rev"><ReviewBar id={q.id} section={sec} q={q} val={val} review={review}/></div></div>;
  const ph = q.hint ? `(${q.hint})` : (f111WrittenV2(sec)?'Verb form':'forma verbal');
  const count=dialogBlankCount(q),raw=answers[q.id],values=dialogBlankValues(raw,count);
  const offsetA=dialogBlankCount({a:q.a});
  const renderLine = (text,offset) => {
    const parts = String(text||'').split('____');
    return parts.map((p, i) => (
      <React.Fragment key={i}>
        {p}
        {i < parts.length - 1 && (
          <input className={'exfill ' + exInCls(sec,q,val,showKey, review)} value={values[offset+i]||''} disabled={ro}
                 data-blank-index={offset+i} aria-label={q.id+' blank '+(offset+i+1)}
                 placeholder={ph} title={q.hint||''} onChange={e=>{
                   if(!onAnswer)return;const next=values.slice();next[offset+i]=e.target.value;
                   onAnswer(q.id,count===1?next[0]:next);
                 }}/>
        )}
      </React.Fragment>
    ));
  };
  if(mode==='review'&&count>1&&!Array.isArray(raw)&&raw!=null)return <div className="exrow exrow-2 exrow-dlg" data-question-id={q.id}>
    <span className="exrow-n">{q.id.replace(/^[A-Z]/,'')}</span><div className="exdlg"><div>{q.a}</div>{q.b&&<div>{q.b}</div>}</div>
    <div className="exrow-rev"><ReviewBar id={q.id} section={sec} q={{...q,manualRequired:true,legacyMultiBlank:true}} val={raw} review={review}/></div></div>;
  return (
    <div className="exrow exrow-2 exrow-dlg" data-question-id={q.id}>
      <span className="exrow-n">{q.id.replace(/^[A-Z]/,'')}</span>
      <div className="exdlg">
        <div className="exdlg-a"><b>A:</b> {renderLine(q.a,0)}</div>
        <div className="exdlg-b">
          {q.b&&<><b>B:</b> {renderLine(q.b,offsetA)}</>}
          {showKey && <span className="exkey exkey-inline">{exKeyText(sec, q)}</span>}
        </div>
      </div>
      {mode==='review' && <div className="exrow-rev"><ReviewBar id={q.id} section={sec} q={q} val={val} review={review} /></div>}
    </div>
  );
}

// ── Transform (rewrite the sentence — e.g. active → passive) ──────────────
function Transform({ sec, answers, onAnswer, ro, mode, showKey, review }) {
  return (
    <div>
      {sec.example && (
        <div className="extrans-ex">
          <span className="extrans-exlbl">{f111WrittenV2(sec)?"Example":"Ejemplo"}</span>
          <span className="extrans-exprompt">{sec.example.prompt}</span>
          <span className="extrans-exarrow">→</span>
          <span className="extrans-exans">{f111WrittenV2(sec)?sec.example.fixed_response:sec.example.answer}</span>
        </div>
      )}
      <div className="exq-rows">
        {sec.questions.map(q => {
          const val = answers[q.id] || '';
          return (
            <div key={q.id} className="extrans" data-question-id={q.id}>
              <span className="exrow-n">{q.id.replace(/^[A-Z]/,'')}</span>
              <div className="extrans-body">
                <div className="extrans-prompt">{q.prompt}</div>
                <input className={`extrans-in ${exInCls(sec,q,val,showKey, review)}`} value={val} disabled={ro}
                       placeholder={f111WrittenV2(sec)?"Write the passive sentence.":"Escribe la oración en voz pasiva…"} onChange={e=>onAnswer && onAnswer(q.id, e.target.value)} />
                {showKey && <span className="exkey exkey-inline">{exKeyText(sec,q)}</span>}
                {mode==='review' && <ReviewBar id={q.id} section={sec} q={q} val={val} review={review} />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


// ── Arrange words (write the sentence in correct order) ──────────────────
function Arrange({ sec, answers, onAnswer, ro, mode, showKey, review }) {
  return (
    <div className="exq-rows">
      {sec.questions.map(q => {
        const val = answers[q.id] || '';
        return (
          <div key={q.id} className="exarr" data-question-id={q.id}>
            <span className="exrow-n">{q.id.replace(/^[A-Z]/,'')}</span>
            <div className="exarr-body">
              <div className="exarr-prompt">{q.prompt}</div>
              <input className={`exarr-in ${exInCls(sec,q,val,showKey, review)}`} value={val} disabled={ro}
                     placeholder={f111WrittenV2(sec)?"Put the words in order and write the sentence.":"Ordena las palabras y escribe la oración…"}
                     onChange={e=>onAnswer && onAnswer(q.id, e.target.value)} />
              {showKey && <span className="exkey exkey-inline">{exKeyText(sec,q)}</span>}
              {mode==='review' && <ReviewBar id={q.id} section={sec} q={q} val={val} review={review} />}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// input visual class in review/key mode
function exInCls(section, q, val, showKey, review) {
  if (!showKey) return 'exin';
  const ev = review?.evidence?.[q.id] || evalQuestion(section,q,val);
  if(review){const state=reviewDisplayState(ev,review.marks?.[q.id]);return 'exin in-'+(state==='review'?'rev':state==='partial'?'rev':state);}
  if(!val)return 'exin';
  if (ev.verdict==='ok') return 'exin in-ok';
  if (ev.verdict==='bad') return 'exin in-bad';
  if (ev.verdict==='review') return 'exin in-rev';
  return 'exin';
}

Object.assign(window, {
  ExamShell, evalQuestion, examQuestions, getMatchVal, exNorm, exKeyText,
});


/* F111_WRITTEN_V2: new items, not a migration of old attempts. */
function f111WrittenV2(sec){return sec?.item_schema_version==='F111_WRITTEN_V2';}
function F111V2Dialogue({sec,answers,onAnswer,ro,mode,review}){
  const byId=Object.fromEntries(sec.questions.map(q=>[q.id,q]));
  return <div className="f111-dialogue">{sec.dialogue_lines.map((line,i)=><div key={i} className="f111-dialogue-line">{line.map((part,j)=>{
    if(typeof part==='string')return <React.Fragment key={j}>{part}</React.Fragment>;
    const q=byId[part.id],values=dialogBlankValues(answers[q.id],q.blank_count);
    return <span className="f111-gap" key={j} data-question-id={q.id}>{part.part===0&&<small>({q.id.slice(1)})</small>}<input aria-label={q.id+' blank '+(part.part+1)} value={values[part.part]||''} disabled={ro} onChange={e=>{const next=values.slice();next[part.part]=e.target.value;onAnswer?.(q.id,q.blank_count===1?next[0]:next);}}/></span>;
  })}</div>)}{mode==='review'&&sec.questions.map(q=><ReviewBar key={q.id} id={q.id} section={sec} q={q} val={answers[q.id]} review={review}/>)}</div>;
}
function F111V2Error({sec,q,answers,onAnswer,ro,mode,showKey,review}){
  const raw=answers[q.id],v=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{word_index:null,correction:''};
  const change=next=>onAnswer?.(q.id,{word_index:v.word_index??null,correction:v.correction||'',...next});
  return <div className="f111-item" data-question-id={q.id}><b>{q.id.slice(1)}. </b><div className="f111-token-line">{q.tokens.map((t,i)=>Number.isInteger(t.word_index)?<button key={i} type="button" className={'f111-token'+(v.word_index===t.word_index?' f111-token-selected':'')+(showKey&&q.incorrect_index===t.word_index?' f111-token-key':'')} aria-pressed={v.word_index===t.word_index} aria-label={'Word '+(t.word_index+1)+': '+t.text} disabled={ro} onClick={()=>change({word_index:v.word_index===t.word_index?null:t.word_index})}>{t.text}</button>:<React.Fragment key={i}>{t.text}</React.Fragment>)}</div><label className="f111-correction">Correct word(s)<input value={v.correction||''} disabled={ro} onChange={e=>change({correction:e.target.value})}/></label>{mode==='review'&&<ReviewBar id={q.id} section={sec} q={q} val={raw} review={review}/>}</div>;
}
function F111V2Matching({sec,answers,onAnswer,ro,mode,showKey,review}){
  const [focus,setFocus]=React.useState(null),bucket=answers[sec.letter]||{};
  const set=(n,v)=>onAnswer?.(sec.letter,{...bucket,[n]:bucket[n]===v?'':v});
  const used=(v,n)=>sec.left.some(r=>r.n!==n&&bucket[r.n]===v);
  const label=v=>sec.right.find(r=>r.l===v)?.text||v;
  const mark=row=><ReviewBar id={sec.letter+row.n} section={sec} q={{id:sec.letter+row.n,correct:sec.answers?.[row.n]}} val={bucket[row.n]} review={review}/>;
  if(sec.v2_phrase_bank)return <div className="f111-bank">{sec.left.map(row=><div key={row.n} className="f111-dialogue-line" data-question-id={sec.letter+row.n}><b>{row.n}. </b>{row.text}<div>B: <button type="button" className="f111-slot" aria-pressed={focus===row.n} disabled={ro} onClick={()=>setFocus(row.n)}>{bucket[row.n]?label(bucket[row.n]):'Select a sentence'}</button>{!ro&&bucket[row.n]&&<button type="button" onClick={()=>set(row.n,bucket[row.n])}>Clear</button>}</div>{mode==='review'&&mark(row)}</div>)}<div className="f111-bank-options">{sec.right.map(r=><button key={r.l} type="button" disabled={ro||focus==null||used(r.l,focus)} onClick={()=>set(focus,r.l)}>{r.text}</button>)}</div></div>;
  return <div className="f111-match"><div>{sec.left.map(row=><div className="f111-match-row" key={row.n} data-question-id={sec.letter+row.n}><div>{row.n}. {row.text}</div><div className="f111-letter-options">{sec.right.map(r=><button key={r.l} type="button" disabled={ro||used(r.l,row.n)} aria-pressed={bucket[row.n]===r.l} onClick={()=>set(row.n,r.l)}>{r.l}</button>)}</div>{showKey&&sec.answers?.[row.n]&&<small>{sec.answers[row.n]}</small>}{mode==='review'&&mark(row)}</div>)}</div><div className="f111-match-options">{sec.right.map(r=><div key={r.l}><b>{r.l}.</b> {r.text}</div>)}</div></div>;
}
function F111V2WordBank({sec,answers,onAnswer,ro,mode,review}){
  const [focus,setFocus]=React.useState(null),values=sec.box||[],slots=React.useRef({});
  const used=w=>sec.blanks.filter(b=>b.id!==focus&&answers[b.id]===w).length>=values.filter(x=>x===w).length;
  return <div className="f111-bank"><div className={"f111-bank-text"+(sec.v2_dialogue_layout?" f111-dialogue-layout":"")}>{sec.template.map((node,i)=>typeof node==='string'?<React.Fragment key={i}>{node}</React.Fragment>:<span key={i} className="f111-gap" data-question-id={node.b}><small>({node.b.slice(1)})</small><button type="button" className="f111-slot" ref={el=>{slots.current[node.b]=el;}} aria-pressed={focus===node.b} disabled={ro} onClick={()=>setFocus(node.b)}>{answers[node.b]||'____'}</button>{!ro&&answers[node.b]&&<button type="button" aria-label={'Clear '+node.b} onClick={()=>onAnswer?.(node.b,'')}>Clear</button>}</span>)}</div><div className="f111-bank-options">{values.map((w,i)=><button key={i} type="button" disabled={ro||!focus||used(w)} onClick={()=>{onAnswer?.(focus,w);const blanks=sec.blanks;const i=blanks.findIndex(b=>b.id===focus);const next=[...blanks.slice(i+1),...blanks.slice(0,i)].find(b=>!answers[b.id]);setFocus(next?.id||null);if(next)slots.current[next.id]?.focus();}}>{w}</button>)}</div>{mode==='review'&&sec.blanks.map(q=><ReviewBar key={q.id} id={q.id} section={sec} q={q} val={answers[q.id]} review={review}/>)}</div>;
}
function f111V2Tiles(prompt){return String(prompt||'').split(/\s*\/\s*/).map(s=>s.trim()).filter(Boolean);}
function f111V2TileOrder(tiles,value,punctuation){
  let target=String(value||'').trim();if(punctuation&&target.endsWith(punctuation))target=target.slice(0,-punctuation.length).trim();
  const solve=(text,used)=>{if(!text)return used;for(let i=0;i<tiles.length;i++){if(used.includes(i))continue;const t=tiles[i];if(text!==t&&!text.startsWith(t+' '))continue;const next=solve(text.slice(t.length).trim(),[...used,i]);if(next)return next;}return null;};return solve(target,[]);
}
function F111V2Arrange({sec,answers,onAnswer,ro,mode,review}){
  return <div>{sec.questions.map(q=>{const tiles=f111V2Tiles(q.prompt),raw=answers[q.id]||'',punctuation=q.final_punctuation||'',order=f111V2TileOrder(tiles,raw,punctuation);
    const write=next=>onAnswer?.(q.id,next.map(i=>tiles[i]).join(' ')+(next.length===tiles.length?punctuation:''));
    return <div className="f111-item" key={q.id} data-question-id={q.id}><b>{q.id.slice(1)}.</b>{order===null?<div>{raw}{!ro&&<button type="button" onClick={()=>write([])}>Reset</button>}</div>:<><div className="f111-tiles-answer">{order.map(i=><button key={i} type="button" disabled={ro} onClick={()=>write(order.filter(j=>i!==j))}>{tiles[i]}</button>)}{punctuation&&<span>{punctuation}</span>}</div><div className="f111-bank-options">{tiles.map((t,i)=><button key={i} type="button" disabled={ro||order.includes(i)} onClick={()=>write([...order,i])}>{t}</button>)}</div></>}{mode==='review'&&<ReviewBar id={q.id} section={sec} q={q} val={raw} review={review}/>}</div>;
  })}</div>;
}
function F111V2Reading({sec,title,paragraphs}){
  const [size,setSize]=React.useState(19);
  return <article className="f111-reading" style={{fontSize:size}}><div className="f111-reading-tools"><button type="button" disabled={size<=17} onClick={()=>setSize(s=>s-1)}>A-</button><button type="button" disabled={size>=25} onClick={()=>setSize(s=>s+1)}>A+</button></div><h3>{title}</h3>{sec.reading_photo&&<img src={/^(?:media\/written_v2\/readings\/[a-z0-9_]+\.jpg)$/.test(sec.reading_photo)?("../"+sec.reading_photo):undefined} alt={sec.reading_photo_alt||("Illustration for "+title)} loading="lazy"/>}{paragraphs.map((p,i)=><p key={i}>{p}</p>)}</article>;
}
