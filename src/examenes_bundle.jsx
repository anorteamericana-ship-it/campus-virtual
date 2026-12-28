// CAMPUS_F98_4_M_20260625_ENVIO_NOTA_DOCENTE_FEEDBACK_OBLIGATORIO
// Generado desde: examenes_css.jsx, examenes_appcss.jsx, examenes_data.jsx, examenes_render.jsx, examenes_modes.jsx, examenes_app.jsx

// ===== examenes_css.jsx =====

/* examenes_css.jsx — CSS del motor de examen (inyectado una sola vez).
   Todo el color temático sale de --lvl / --lvl-ink / --lvl-soft (nivel).
   Marca: Academia Norteamericana (navy). Atribución Cambridge en texto. */
window.EXAM_CSS = `
.ex-shell{ font-family:var(--f-sans); color:var(--ink); --exfs:14px; --secgap:38px; --letter:42px; border-radius:16px; overflow:hidden; box-shadow:var(--sh-2); }
.dens-compact{ --exfs:12.5px; --secgap:22px; --letter:30px; }

/* ── HEADER ── */
.exh{ display:flex; justify-content:space-between; align-items:flex-start; gap:24px; position:relative; }
.exh-rail{ display:none; }
.exh-brand{ display:flex; align-items:center; gap:10px; margin-bottom:16px; }
.exh-logo{ width:44px; height:44px; border-radius:999px; background:#fff; object-fit:cover; border:1px solid var(--line); box-shadow:0 4px 12px rgba(12,40,75,.10); }
.exh-org{ font-size:13px; font-weight:800; letter-spacing:0.02em; display:flex; flex-direction:column; line-height:1.35; }
.exh-org i{ font-style:normal; opacity:0.6; font-weight:500; }
.exh-kicker{ font-family:var(--f-mono); font-size:11px; letter-spacing:0.12em; text-transform:uppercase; color:var(--lvl); margin-bottom:8px; }
.exh-title{ font-size:34px; font-weight:700; letter-spacing:-0.02em; line-height:1.04; margin:0 0 6px; }
.exh-sub{ font-size:13px; opacity:0.72; }
.exh-official{ margin-top:9px; font-family:var(--f-mono); font-size:9.5px; letter-spacing:.12em; text-transform:uppercase; color:var(--ink-3); }
.exh-pond{ display:inline-block; margin-top:8px; font-size:12px; font-weight:600; color:var(--lvl-ink); background:var(--lvl-soft); padding:4px 12px; border-radius:999px; }
.exh-attr{ font-family:var(--f-mono); font-size:10.5px; opacity:0.55; margin-top:16px; }
.exh-side{ display:flex; flex-direction:column; align-items:flex-end; gap:8px; flex-shrink:0; }
.exh-lvlbadge{ background:var(--lvl); color:#fff; font-weight:800; font-size:13px; padding:5px 11px; border-radius:7px; }
.exh-points{ font-family:var(--f-mono); font-size:12px; opacity:0.85; }
.exh-opt{ font-size:11px; font-weight:700; padding:3px 10px; border-radius:999px; white-space:nowrap; }
.opt-A{ background:var(--lvl-soft); color:var(--lvl-ink); }
.opt-B{ background:rgba(255,255,255,0.14); color:#fff; border:1px dashed rgba(255,255,255,0.5); }

/* premium header — claro/académico, color de nivel dominante */
.exh-premium .exh{ background:#fff; color:var(--ink); padding:30px 38px 26px; border-top:7px solid var(--lvl); border-bottom:1px solid var(--line); }
.exh-premium .exh-org{ color:var(--ink-2); }
.exh-premium .exh-logo{ background:#fff; }
.exh-premium .exh-kicker{ color:var(--lvl-ink); }
.exh-premium .exh-title{ color:var(--an-navy-ink); }
.exh-premium .exh-sub{ color:var(--ink-2); opacity:1; }
.exh-premium .exh-attr{ opacity:1; color:var(--ink-3); }
.exh-premium .exh-lvlbadge{ background:var(--lvl); }
.exh-premium .exh-points{ color:var(--ink-2); }
.exh-premium .opt-A{ background:var(--lvl-soft); color:var(--lvl-ink); }
.exh-premium .opt-B{ background:#FBECE9; color:#8E1A12; border:1px dashed #E89A91; }
.exh-premium .exb{ background:var(--bg); padding:30px 34px 38px; }
.exh-premium .exs{ background:#fff; border:1px solid var(--line); border-radius:14px; padding:22px 24px; box-shadow:var(--sh-1); }
.exh-premium .exs-h{ border-bottom:1px solid var(--line); }
.exh-premium .exs-letter{ width:46px; height:46px; font-size:25px; background:var(--lvl-soft); color:var(--lvl-ink); border-radius:11px; display:flex; align-items:center; justify-content:center; }

/* compact header */
.exh-compact .exh{ background:#fff; color:var(--ink); padding:20px 24px; border-bottom:1px solid var(--line); border-left:5px solid var(--lvl); }
.exh-compact .exh-kicker{ color:var(--lvl-ink); }
.exh-compact .exh-title{ font-size:23px; color:var(--an-navy-ink); }
.exh-compact .exh-sub{ opacity:1; color:var(--ink-2); }
.exh-compact .exh-attr{ opacity:1; color:var(--ink-3); }
.exh-compact .exh-lvlbadge,.exh-compact .exh-points{ color:#fff; }
.exh-compact .exh-points{ color:var(--ink-2); }
.exh-compact .opt-B{ background:#FBECE9; color:#8E1A12; border:1px dashed #E89A91; }
.exh-compact .exb{ background:var(--surface-2); padding:20px 22px 26px; }
.exh-compact .exs{ background:#fff; border:1px solid var(--line); border-radius:11px; padding:16px 18px; }
.exh-compact .exs-letter{ font-size:24px; width:28px; }
.exh-compact .exs-h{ border-bottom:1px solid var(--line); padding-bottom:9px; margin-bottom:12px; }

/* sheet header */
.exh-sheet .exh{ background:#fff; color:var(--ink); padding:30px 44px 22px; border-top:4px solid var(--lvl); border-bottom:2px solid var(--an-navy-ink); }
.exh-sheet .exh-kicker{ color:var(--lvl-ink); }
.exh-sheet .exh-title{ font-size:30px; color:var(--an-navy-ink); }
.exh-sheet .exh-sub{ opacity:1; color:var(--ink-2); }
.exh-sheet .exh-attr{ opacity:1; color:var(--ink-3); }
.exh-sheet .exh-lvlbadge,.exh-sheet .exh-points{ color:#fff; }
.exh-sheet .exh-points{ color:var(--ink-2); }
.exh-sheet .opt-B{ background:#FBECE9; color:#8E1A12; border:1px dashed #E89A91; }
.exh-sheet .exb{ background:#fff; padding:26px 44px 40px; }
.exh-sheet .exs-h{ border-bottom:1.5px solid var(--an-navy-ink); }
.exh-sheet .exs-letter{ color:var(--lvl); }

/* ── META BAR ── */
.exm{ display:flex; align-items:center; gap:26px; padding:14px 34px; background:var(--surface-2); border-bottom:1px solid var(--line); }
.exh-sheet .exm{ padding-left:44px; padding-right:44px; }
.exm-f{ display:flex; flex-direction:column; gap:2px; }
.exm-l{ font-family:var(--f-mono); font-size:9px; letter-spacing:0.12em; text-transform:uppercase; color:var(--ink-3); }
.exm-v{ font-size:13px; font-weight:500; }
.exm-spacer{ flex:1; }
.exm-total{ font-family:var(--f-mono); font-size:14px; font-weight:600; background:var(--an-navy); color:#fff; padding:7px 16px; border-radius:8px; }

/* ── BODY / SECTIONS ── */
.exb{ display:flex; flex-direction:column; gap:var(--secgap); }
.exs-h{ display:flex; gap:16px; align-items:flex-start; padding-bottom:12px; margin-bottom:16px; }
.exs-letter{ font-size:var(--letter); line-height:1; font-weight:800; color:var(--lvl); flex-shrink:0; text-align:center; }
.exs-info{ flex:1; }
.exs-instr{ font-size:calc(var(--exfs) + 0.5px); font-weight:500; line-height:1.45; color:var(--ink); }
.exs-meta{ margin-top:5px; font-family:var(--f-mono); font-size:10px; letter-spacing:0.06em; text-transform:uppercase; color:var(--ink-3); display:flex; gap:6px; align-items:center; }
.exs-pts{ color:var(--lvl-ink); font-weight:600; }
.exs-rev{ background:#FBF1D8; color:#7B5600; padding:1px 8px; border-radius:999px; letter-spacing:0.04em; }

/* listening */
.exs-listen{ margin-bottom:16px; }
.exl-row{ display:flex; align-items:center; gap:10px; margin-bottom:10px; }
.exl-tag{ font-family:var(--f-mono); font-size:10px; letter-spacing:0.08em; text-transform:uppercase; color:var(--lvl-ink); background:var(--lvl-soft); padding:4px 10px; border-radius:6px; font-weight:600; }
.exl-video{ position:relative; width:100%; max-width:520px; aspect-ratio:16/9; border-radius:11px; overflow:hidden; background:#000; box-shadow:var(--sh-1); }
.exl-video iframe{ position:absolute; inset:0; width:100%; height:100%; border:0; }
.exl-pending{ display:inline-flex; align-items:center; gap:8px; background:var(--bg-deep); color:var(--ink-2); font-size:12px; padding:9px 16px; border-radius:9px; border:1px dashed var(--line-2); }
.exl-script{ background:transparent; border:1px solid var(--line-2); color:var(--ink-2); padding:6px 12px; border-radius:8px; font-size:11.5px; cursor:pointer; }
.exl-script:hover{ border-color:var(--an-navy); color:var(--an-navy); }

/* questions */
.exq-grid{ display:grid; grid-template-columns:1fr 1fr; gap:22px; }
.exq-list{ display:flex; flex-direction:column; gap:18px; }
.exq-rows{ display:flex; flex-direction:column; gap:10px; }
.dens-compact .exq-grid{ gap:14px; }
.dens-compact .exq-list{ gap:12px; }
.exq-stem{ font-size:var(--exfs); line-height:1.5; margin-bottom:10px; font-weight:500; }
.exq-num{ font-family:var(--f-mono); font-size:11px; background:var(--an-navy); color:#fff; padding:1px 7px; border-radius:5px; margin-right:7px; }

/* options */
.exopts{ display:flex; flex-direction:column; gap:8px; }
.exopts-row{ flex-direction:row; flex-wrap:wrap; }
.exopts-row .exopt{ flex:1; min-width:130px; }
.exopt{ display:flex; align-items:center; gap:10px; padding:8px 12px; border:1px solid var(--line); border-radius:8px; background:#fff; font-size:calc(var(--exfs) - 0.5px); cursor:pointer; transition:border-color .15s, background .15s; user-select:none; }
.mode-student .exopt:hover{ border-color:var(--lvl); background:var(--lvl-soft); }
.mode-review .exopt,.mode-preview .exopt{ cursor:default; }
.exopt{ position:relative; }
.exopt input{ position:absolute; opacity:0; width:1px; height:1px; margin:0; pointer-events:none; }
.exopt:focus-within{ outline:2px solid var(--lvl); outline-offset:2px; }
.exbox{ width:18px; height:18px; border:2px solid var(--line-2); border-radius:5px; flex-shrink:0; display:flex; align-items:center; justify-content:center; transition:.15s; }
.exopt.chosen .exbox{ background:var(--an-navy); border-color:var(--an-navy); }
.exopt.chosen .exbox::after{ content:'✓'; color:#fff; font-size:11px; }
.exopt.chosen .exopt-t{ font-weight:600; }
.exopt.is-correct{ background:var(--lvl-soft); border-color:var(--lvl); }
.exopt.is-correct .exbox{ background:var(--lvl); border-color:var(--lvl); }
.exopt.is-correct .exbox::after{ content:'✓'; color:#fff; font-size:11px; }
.exopt.chosen-wrong{ background:#FCE6E4; border-color:var(--danger); }
.exopt.chosen-wrong .exbox{ background:var(--danger); border-color:var(--danger); }
.exopt.chosen-wrong .exbox::after{ content:'✕'; color:#fff; font-size:10px; }

/* inputs */
.exin{ border:none; border-bottom:2px solid var(--line-2); background:transparent; font-family:var(--f-sans); font-size:var(--exfs); padding:3px 4px; min-width:150px; outline:none; color:var(--an-navy-ink); }
.exin:focus{ border-bottom-color:var(--lvl); }
.exin:disabled{ color:var(--ink); -webkit-text-fill-color:var(--ink); opacity:1; cursor:default; }
.exin.in-ok{ border-bottom-color:var(--ok); }
.exin.in-bad{ border-bottom-color:var(--danger); }
.exin.in-rev{ border-bottom-color:var(--warn); }
.exfill{ font-family:var(--f-mono); font-size:calc(var(--exfs) - 1px); min-width:120px; color:var(--an-navy); }
.exkey{ font-family:var(--f-mono); font-size:11px; color:var(--ok); background:#E2F1E5; padding:1px 7px; border-radius:5px; margin-left:8px; white-space:nowrap; }
.exkey-inline{ margin-left:6px; }

/* error rows */
.exrow{ display:grid; grid-template-columns:30px 1fr 26px minmax(160px,0.9fr); gap:12px; align-items:center; padding:11px 14px; border:1px solid var(--line); border-radius:10px; background:#fff; font-size:var(--exfs); line-height:1.5; }
.exrow-2{ grid-template-columns:30px 1fr; }
.exrow-n{ font-family:var(--f-mono); font-size:11px; background:var(--an-navy); color:#fff; padding:2px 6px; border-radius:5px; text-align:center; align-self:start; }
.exrow-arrow{ color:var(--ink-3); text-align:center; }
.exrow-txt u{ text-decoration-color:var(--danger); text-underline-offset:2px; }
.exrow-ans{ display:flex; align-items:center; }
.exrow-rev{ grid-column:1 / -1; }

/* matching */
.exmatch{ display:grid; grid-template-columns:1fr 1fr; gap:26px; }
.exmatch-col{ display:flex; flex-direction:column; gap:9px; }
.exmatch-phrase{grid-template-columns:minmax(0,1fr)}
.exmatch-phrase .exmatch-col{min-width:0}
.exmatch-phrase .exmatch-col:last-child{order:-1}
.exmatch-phrase .exmatch-item{flex-wrap:wrap;min-width:0}
.exmatch-phrase .exmatch-sel{width:100%;max-width:100%;min-width:0;font-family:inherit;min-height:44px}
.exmatch-phrase .exmatch-t{min-width:0;overflow-wrap:anywhere}
.exmatch-item{ display:flex; align-items:center; gap:10px; padding:9px 12px; border:1px solid var(--line); border-radius:9px; background:#fff; font-size:calc(var(--exfs) - 0.5px); }
.exmatch-n{ font-family:var(--f-mono); font-size:11px; background:var(--an-navy); color:#fff; padding:2px 6px; border-radius:5px; flex-shrink:0; }
.exmatch-l{ font-family:var(--f-mono); font-size:11px; background:var(--lvl); color:#fff; padding:2px 7px; border-radius:5px; flex-shrink:0; }
.exmatch-t{ flex:1; }
.exmatch-sel{ font-family:var(--f-mono); font-size:13px; border:1px solid var(--line-2); border-radius:6px; padding:4px 8px; background:var(--surface-2); cursor:pointer; }
.exmatch-key{ font-family:var(--f-mono); font-size:11px; color:var(--ok); }
.exmatch-item.m-ok{ border-color:var(--ok); background:#F1F8F2; }
.exmatch-item.m-bad{ border-color:var(--danger); background:#FCF1F0; }

/* reading + tf */
.expass{ background:var(--surface-2); border:1px solid var(--line); border-left:4px solid var(--lvl); border-radius:10px; padding:20px 24px; margin-bottom:16px; column-count:2; column-gap:28px; font-size:calc(var(--exfs) - 1px); line-height:1.7; }
.expass-title{ font-size:17px; font-weight:700; color:var(--an-navy-ink); margin:0 0 10px; column-span:all; }
.expass p{ margin:0 0 10px; break-inside:avoid; }
.extf{ display:flex; align-items:center; gap:14px; padding:10px 14px; border:1px solid var(--line); border-radius:9px; background:#fff; font-size:var(--exfs); flex-wrap:wrap; }
.extf-t{ flex:1; }
.extf-btns{ display:flex; gap:6px; }
.extf-b{ font-family:var(--f-mono); font-weight:600; padding:4px 14px; border:2px solid var(--line-2); border-radius:6px; background:transparent; cursor:pointer; color:var(--ink); }
.mode-student .extf-b:hover{ border-color:var(--lvl); }
.extf-b.sel-T{ background:var(--an-navy); border-color:var(--an-navy); color:#fff; }
.extf-b.sel-F{ background:var(--an-navy); border-color:var(--an-navy); color:#fff; }
.extf-b.tf-key{ background:var(--lvl); border-color:var(--lvl); color:#fff; }
.extf-b.tf-wrong{ background:var(--danger); border-color:var(--danger); color:#fff; }

/* paragraph */
.expara{ background:#fff; border:1px solid var(--line); border-radius:10px; padding:20px 24px; font-size:var(--exfs); line-height:2.5; }
.exfill-wrap{ white-space:nowrap; }

/* Preguntas sin responder: se activan tras el primer intento de envío. */
.mode-student [data-question-id].ex-missing{
  outline:3px solid #D92D20;
  outline-offset:3px;
  background:#FFF1F0 !important;
  border-color:#D92D20 !important;
  border-radius:10px;
  box-shadow:0 0 0 5px rgba(217,45,32,.10);
}
.mode-student .exfill-wrap.ex-missing{ padding:4px 6px; display:inline-block; }
.mode-student tr.ex-missing td{ background:#FFF1F0 !important; }
.exfill-n{ font-family:var(--f-mono); font-size:9px; color:var(--ink-3); vertical-align:super; margin-left:2px; }
.exchoice{ font-family:var(--f-sans); font-size:calc(var(--exfs) - 0.5px); border:1px solid var(--line-2); border-radius:6px; padding:3px 6px; background:var(--surface-2); color:var(--an-navy-ink); cursor:pointer; vertical-align:baseline; }
.exchoice:focus{ outline:2px solid var(--lvl); }
.exchoice:disabled{ opacity:1; cursor:default; }
.exchoice.ch-ok{ border-color:var(--ok); background:#F1F8F2; }
.exchoice.ch-bad{ border-color:var(--danger); background:#FCF1F0; }

/* word box (J) */
.exbox-words{ display:flex; flex-wrap:wrap; gap:18px; background:var(--surface-2); border:1px solid var(--line); border-radius:9px; padding:12px 18px; margin-bottom:14px; font-family:var(--f-mono); font-size:13px; color:var(--an-navy-ink); }

/* dialog */
.exdlg-a{ color:var(--ink-3); font-size:calc(var(--exfs) - 0.5px); margin-bottom:3px; }
.exdlg-b{ font-size:var(--exfs); line-height:1.9; }
.exrow-dlg{ align-items:start; }

/* transform (rewrite → passive) */
.extrans-ex{ display:flex; flex-wrap:wrap; align-items:center; gap:10px; background:var(--surface-2); border:1px solid var(--line); border-radius:9px; padding:10px 16px; margin-bottom:14px; font-size:calc(var(--exfs) - 0.5px); }
.extrans-exlbl{ font-family:var(--f-mono); font-size:10px; text-transform:uppercase; letter-spacing:.06em; background:var(--an-navy); color:#fff; padding:2px 8px; border-radius:5px; }
.extrans-exprompt{ color:var(--ink-3); }
.extrans-exarrow{ color:var(--ink-3); }
.extrans-exans{ font-weight:600; color:var(--an-navy-ink); }
.extrans{ display:grid; grid-template-columns:30px 1fr; gap:12px; align-items:start; padding:11px 14px; border:1px solid var(--line); border-radius:10px; background:#fff; }
.extrans-body{ display:flex; flex-direction:column; gap:7px; }
.extrans-prompt{ font-size:var(--exfs); color:var(--an-navy-ink); }
.extrans-in{ width:100%; font-family:inherit; font-size:var(--exfs); padding:7px 10px; border:1px solid var(--line-2); border-radius:7px; background:var(--surface-2); }
.extrans-in:focus{ outline:none; border-color:var(--lvl); background:#fff; }



/* table fill (charts) */
.extable-wrap{ background:#fff; border:1px solid var(--line); border-radius:10px; overflow:auto; }
.extable{ width:100%; border-collapse:collapse; font-size:var(--exfs); }
.extable th{ text-align:left; background:var(--surface-2); color:var(--an-navy-ink); padding:10px 14px; border-bottom:1px solid var(--line); }
.extable td{ padding:10px 14px; border-bottom:1px solid var(--line); vertical-align:top; }
.extable tr:last-child td{ border-bottom:none; }
.extable-fixed{ font-weight:700; color:var(--an-navy-ink); }
.extable-in{ min-width:180px; font-family:inherit; font-size:var(--exfs); padding:7px 10px; border:1px solid var(--line-2); border-radius:7px; background:var(--surface-2); }
.extable-in:focus{ outline:none; border-color:var(--lvl); background:#fff; }
.extable-rev{ min-width:360px; }
.ex-note{ margin-top:10px; padding:8px 10px; border:1px dashed var(--line-2); border-radius:8px; background:var(--surface-2); color:var(--ink-2); font-size:12px; }

/* short written answer */
.exshort{ display:grid; grid-template-columns:30px 1fr; gap:12px; align-items:start; padding:11px 14px; border:1px solid var(--line); border-radius:10px; background:#fff; }
.exshort-body{ display:flex; flex-direction:column; gap:7px; }
.exshort-prompt{ color:var(--ink-2); font-size:calc(var(--exfs) - 0.5px); }
.exshort-in{ width:100%; font-family:inherit; font-size:var(--exfs); padding:7px 10px; border:1px solid var(--line-2); border-radius:7px; background:var(--surface-2); }
.exshort-in:focus{ outline:none; border-color:var(--lvl); background:#fff; }

/* ── REVIEW (pregunta por pregunta) ── */
.exrev{ display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-top:10px; padding:8px 10px; background:var(--surface-2); border:1px dashed var(--line-2); border-radius:8px; }
.exrev-v{ font-size:11px; font-weight:700; padding:2px 9px; border-radius:999px; }
.rev-ok{ background:#E2F1E5; color:var(--ok); }
.rev-bad{ background:#FCE6E4; color:var(--danger); }
.rev-rev{ background:#FBF1D8; color:#7B5600; }
.rev-empty{ background:var(--bg-deep); color:var(--ink-3); }
.exrev-key{ font-size:11.5px; color:var(--ink-2); }
.exrev-key b{ font-family:var(--f-mono); color:var(--ok); }
.exrev-pts{ display:flex; gap:3px; margin-left:auto; }
.exrev-p{ min-width:30px; height:26px; border:1px solid var(--line-2); background:#fff; border-radius:6px; font-family:var(--f-mono); font-size:12px; cursor:pointer; }
.exrev-p.on{ background:var(--an-navy); color:#fff; border-color:var(--an-navy); }
.exrev-cbtn{ background:transparent; border:1px solid var(--line-2); border-radius:6px; padding:5px 9px; font-size:11px; cursor:pointer; color:var(--ink-2); }
.exrev-cbtn.has{ border-color:var(--lvl); color:var(--lvl-ink); background:var(--lvl-soft); }
.exrev-c{ width:100%; margin-top:0; border:1px solid var(--line-2); border-radius:6px; padding:7px 9px; font-family:var(--f-sans); font-size:12px; resize:vertical; min-height:46px; }
.exrev-line{ display:flex; align-items:center; gap:10px; flex-wrap:wrap; padding:8px 10px; border:1px solid var(--line); border-radius:8px; background:#fff; }
.exrev-line .exrev{ flex:1; margin-top:0; border:none; background:transparent; padding:0; }
.exrev-id{ font-family:var(--f-mono); font-size:11px; background:var(--an-navy); color:#fff; padding:2px 7px; border-radius:5px; }
.exrev-stud{ font-size:12px; color:var(--ink-2); }
.exrev-stud b{ font-family:var(--f-mono); }

.exarr{ display:grid; grid-template-columns:30px 1fr; gap:12px; align-items:start; padding:11px 14px; border:1px solid var(--line); border-radius:10px; background:#fff; }
.exarr-body{ display:flex; flex-direction:column; gap:7px; }
.exarr-prompt{ font-family:var(--f-mono); font-size:calc(var(--exfs) - 1px); color:var(--an-navy-ink); background:var(--surface-2); border:1px solid var(--line); border-radius:7px; padding:7px 9px; }
.exarr-in{ width:100%; font-family:inherit; font-size:var(--exfs); padding:7px 10px; border:1px solid var(--line-2); border-radius:7px; background:var(--surface-2); }
.exarr-in:focus{ outline:none; border-color:var(--lvl); background:#fff; }

@media (max-width: 760px){
  .exq-grid{ grid-template-columns:1fr; }
  .exmatch{ grid-template-columns:1fr; }
  .expass{ column-count:1; }
  .exrow{ grid-template-columns:26px 1fr; }
  .exrow-arrow,.exrow > .exrow-ans{ grid-column:2; }
}
/* Teléfono: nada cortado a la derecha y más espacio para las preguntas. */
@media screen and (max-width: 560px){
  .exh-premium .exh{ padding:20px 16px 18px; gap:12px; }
  .exh-premium .exh-title{ font-size:25px; }
  .exh-brand{ margin-bottom:12px; }
  .exm{ flex-wrap:wrap; gap:10px 18px; padding:12px 16px; }
  .exm-f{ min-width:0; overflow-wrap:anywhere; }
  .exm-spacer{ display:none; }
  .exh-premium .exb{ padding:16px 10px 22px; }
  .exh-premium .exs{ padding:16px 14px; }
}


.ex-footer{ display:flex; justify-content:space-between; gap:16px; padding:10px 34px; border-top:1px solid var(--line); background:#fff; color:var(--ink-3); font-family:var(--f-mono); font-size:8.5px; letter-spacing:.04em; }

/* ── IMPRESIÓN / PDF INSTITUCIONAL F92 ── */
@media print{
  @page{ size:A4; margin:10mm; }
  body{ background:#fff!important; }
  .ex-shell{ box-shadow:none!important; border-radius:0!important; overflow:visible!important; }
  .exh{ break-inside:avoid; }
  .exh-premium .exh,.exh-compact .exh,.exh-sheet .exh{ padding:14mm 12mm 8mm!important; border-top:5px solid var(--lvl)!important; }
  .exh-brand{ margin-bottom:10px!important; }
  .exh-logo{ width:48px!important; height:48px!important; }
  .exh-title{ font-size:25px!important; }
  .exm{ padding:8px 12mm!important; }
  .exb{ padding:9mm 12mm 14mm!important; background:#fff!important; }
  .exs{ box-shadow:none!important; break-inside:avoid; margin-bottom:8mm!important; }
  .exs-h{ break-after:avoid; }
  input,textarea,select{ border:1px solid #8E9AAA!important; background:#fff!important; }
}

/* Teacher review colors: use result, never academic level color. */
.tchrev-live .exrev[data-review-state]{border:1px solid var(--review-border);border-left:4px solid var(--review-ink);background:var(--review-bg);color:var(--review-ink);padding:9px;scroll-margin:24px;outline-offset:3px}
.tchrev-live .exrev-state-ok,.tchrev-live .rev-state-ok{--review-bg:#e9f7ed;--review-border:#acd5b5;--review-ink:#196b3e}
.tchrev-live .exrev-state-bad,.tchrev-live .rev-state-bad{--review-bg:#fcecea;--review-border:#efb8b0;--review-ink:#a52a22}
.tchrev-live .exrev-state-review,.tchrev-live .rev-state-review{--review-bg:#fff3cd;--review-border:#e8c85e;--review-ink:#805700}
.tchrev-live .exrev-state-partial,.tchrev-live .rev-state-partial{--review-bg:#eef2f8;--review-border:#c6d1df;--review-ink:#425872}
.tchrev-live .exrev-v{background:var(--review-bg);color:var(--review-ink);padding:3px 5px;border-radius:4px;font-weight:800}.tchrev-live .exrev-earned{font-size:11px;font-weight:800;color:var(--review-ink);margin-left:auto}.tchrev-live .exrev-key{flex-basis:100%;color:#334155}.tchrev-live .exrev-key b{color:#196b3e}.tchrev-live .exrev-p.on{background:var(--review-ink);border-color:var(--review-ink);color:#fff}.tchrev-live .exrev-p{min-width:34px;height:30px}.tchrev-live .exrev-line{gap:6px;flex-direction:column;align-items:stretch}.tchrev-live .exrev-line .exrev{width:100%;box-sizing:border-box}.tchrev-live .exrev-stud{font-size:12px;overflow-wrap:anywhere}.tchrev-live .exrev-id{align-self:flex-start}.tchrev-live .exrev:focus{outline:3px solid #d6a926}
.tchrev-live .exopt.is-correct{background:#e9f7ed;border-color:#69a97b}.tchrev-live .exopt.is-correct .exbox{background:#196b3e;border-color:#196b3e}.tchrev-live .exopt.chosen-wrong{background:#fcecea;border-color:#c94b40}.tchrev-live .exopt.chosen-wrong .exbox{background:#a52a22;border-color:#a52a22}.tchrev-live .extf-b.tf-key{background:#196b3e;border-color:#196b3e;color:white}.tchrev-live .extf-b.tf-wrong{background:#a52a22;border-color:#a52a22;color:white}.tchrev-live .exin.in-ok{background:#e9f7ed;border-color:#196b3e}.tchrev-live .exin.in-bad{background:#fcecea;border-color:#a52a22}.tchrev-live .exin.in-rev{background:#fff3cd;border-color:#c09215}

/* Compact teacher grading: the two answers are the focal point. */
.tchrev-live .exrev[data-review-state]{display:grid;grid-template-columns:minmax(0,1fr);gap:5px;padding:7px 10px;margin-top:5px;border-radius:7px;min-width:0;max-width:100%;box-sizing:border-box;scroll-margin:15px}
.tchrev-live .exrev-top{display:flex;align-items:center;gap:7px}.tchrev-live .exrev-id{font-size:10px;padding:2px 5px}.tchrev-live .exrev-v{font-size:11px;padding:0;background:transparent}.tchrev-live .exrev-earned{font-size:12px}
.tchrev-live .exrev-compare{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;align-items:start}.tchrev-live .exrev-compare>div{min-width:0;display:flex;flex-direction:column;gap:1px}.tchrev-live .exrev-compare span{font-size:10px;font-weight:700;color:#526172}.tchrev-live .exrev-compare strong{font-size:clamp(17px,2.15vw,22px);font-weight:750;line-height:1.18;letter-spacing:-.025em;overflow-wrap:anywhere;white-space:pre-wrap;color:var(--review-ink)}.tchrev-live .exrev-expected{border-left:1px solid var(--review-border);padding-left:10px}.tchrev-live .exrev-expected strong{color:#196b3e}
.tchrev-live .exrev-actions{display:flex;gap:7px;align-items:center;justify-content:flex-end}.tchrev-live .exrev-pts{margin:0;gap:3px}.tchrev-live .exrev-p{min-width:30px;height:26px;font-size:12px}.tchrev-live .exrev-cbtn{font-size:11px;padding:4px 7px}.tchrev-live .exrev-line{padding:0;background:transparent;border:0;gap:0}.tchrev-live .exrev-line .exrev{margin:0}.tchrev-live .exq-rows{gap:5px}.tchrev-live .exrev-c{box-sizing:border-box;min-height:46px}.tchrev-live .exrow-rev{min-width:0}.tchrev-live .exrev:focus{outline:2px solid #b88b16;outline-offset:1px}
.tchrev-live .exrev[data-review-state]{grid-template-columns:minmax(0,1fr);align-items:start}.tchrev-live .exrev-top,.tchrev-live .exrev-compare,.tchrev-live .exrev-actions,.tchrev-live .exrev-c{grid-column:1/-1;min-width:0}.tchrev-live .exrev-compare{grid-template-columns:repeat(auto-fit,minmax(min(100%,120px),1fr));gap:8px}.tchrev-live .exrev-compare strong{font-size:14px;line-height:1.4;letter-spacing:0;overflow-wrap:break-word;word-break:normal}.tchrev-live .exrev-expected{border-left:0;padding-left:0}.tchrev-live .exrev-actions{flex-wrap:wrap;justify-content:flex-start}.tchrev-live .exrev-top{flex-wrap:wrap}.tchrev-live .exrev-compare span{line-height:1.3}
`;

// ===== examenes_appcss.jsx =====

// CALGRUPO_F51_20260617_INDICE_MAESTRO_CAMPUS_UI_CSS
// CALGRUPO_F50_20260617_CIERRE_TECNICO_EXAMENES_UI_CSS
// CALGRUPO_F49_20260617_CHECKLIST_QA_FINAL_EXAMENES_UI_CSS
// CALGRUPO_F48_20260617_CENTRO_DIAGNOSTICO_EXAMENES_UI_CSS
/* examenes_appcss.jsx — CSS de la app (barra de control + modos) */
window.EXAM_APP_CSS = `

/* F111 PR-D1 · Propuesta C, identidad institucional, admin solamente */
.d1-master{font-family:Poppins,system-ui,sans-serif;color:#001E47}
.d1-master button{font-family:inherit}
.d1-header{background:#002F6C;color:#fff;border-radius:17px 17px 0 0;padding:27px 30px 25px;border-bottom:4px solid #8B1A2E}
.d1-kicker{font-size:10px;font-weight:800;letter-spacing:.13em;text-transform:uppercase;color:#54709B}
.d1-header .d1-kicker{color:#C9D7EF}
.d1-header h1{margin:8px 0 5px;font-size:26px;line-height:1.25;color:#fff}
.d1-header p{margin:0;font-size:13px;color:#DCE7F5}
.d1-tabs{display:flex;gap:5px;padding:0 22px;background:#fff;border:1px solid #DCE2EC;border-top:0;border-radius:0 0 14px 14px;margin-bottom:22px;overflow-x:auto}
.d1-tab{position:relative;padding:16px 20px;border:0;background:transparent;color:#50627E;font-weight:700;font-size:13px;white-space:nowrap;cursor:pointer}
.d1-tab.active{color:#002F6C}
.d1-tab.active:after{content:"";position:absolute;bottom:0;left:18px;right:18px;height:3px;background:#8B1A2E;border-radius:4px 4px 0 0}
.d1-workspace{display:grid;grid-template-columns:minmax(0,1fr) 295px;gap:18px;align-items:start}
.d1-matrix-card,.d1-inspector,.d1-catalog-section,.d1-upcoming{background:#fff;border:1px solid #DCE2EC;border-radius:14px;box-shadow:0 5px 20px rgba(0,30,71,.045)}
.d1-matrix-card,.d1-catalog-section,.d1-upcoming{padding:20px}
.d1-section-heading{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:18px}
.d1-section-heading h2,.d1-section-heading h3{font-size:16px;font-weight:800;margin:0 0 4px;color:#001E47}
.d1-section-heading p{font-size:11.5px;margin:0;color:#64728B;line-height:1.55}
.d1-subtle-pill{background:#EAF0F8;color:#184A81;padding:7px 9px;border-radius:7px;font-size:11px;font-weight:700;white-space:nowrap}
.d1-matrix-scroll{overflow-x:auto;outline-offset:3px}
.d1-matrix{min-width:620px;display:grid;grid-template-columns:136px repeat(4,minmax(106px,1fr));gap:7px}
.d1-matrix-corner,.d1-matrix-label{font-size:10px;letter-spacing:.045em;font-weight:800;color:#687A95;align-self:center;padding:0 4px 7px}
.d1-level-cell{display:flex;align-items:center;gap:9px;min-width:0}
.d1-level-cell b{font-size:12px;display:block;line-height:1.4}
.d1-level-cell small{display:block;font-size:10px;color:#6E7A90;line-height:1.4}
.d1-level-badge{display:inline-flex;align-items:center;justify-content:center;min-width:35px;padding:7px 6px;border-radius:8px;font-size:11px;font-weight:900;letter-spacing:.02em;flex-shrink:0}
.d1-B1{background:#E5A823;color:#392900}
.d1-B2{background:#C42A1F;color:#fff}
.d1-I1{background:#1F6AA8;color:#fff}
.d1-I2{background:#2E7D32;color:#fff}
.d1-matrix-choice{position:relative;min-height:72px;border:1px solid #DCE2EC;background:#fff;border-radius:10px;padding:12px 9px;text-align:left;cursor:pointer;color:#001E47;display:flex;flex-direction:column;justify-content:center;gap:5px}
.d1-matrix-choice b{font-size:12px;font-weight:800}
.d1-matrix-choice small{font-size:10.5px;color:#63718A}
.d1-matrix-choice:hover,.d1-matrix-choice:focus-visible{border-color:#1F6AA8;background:#F3F7FC}
.d1-matrix-choice.selected{background:#EEF3FB;border:2px solid #002F6C;padding:11px 8px}
.d1-choice-current{font-size:9px;color:#002F6C;font-weight:800}
.d1-matrix-footer{display:flex;gap:18px;flex-wrap:wrap;font-size:11px;color:#6D7788;margin-top:15px}
.d1-inspector{padding:21px;position:sticky;top:74px}
.d1-inspector-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:18px}
.d1-soft-state{font-size:10px;background:#EAF5EF;color:#1F7A45;border-radius:30px;padding:6px 9px;font-weight:800}
.d1-inspector h2{font-size:19px;line-height:1.4;margin:7px 0;color:#001E47}
.d1-inspector p{font-size:12px;line-height:1.55;color:#5B6880}
.d1-detail-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:17px 0 12px}
.d1-detail-grid div{padding:10px;border:1px solid #E5E9F0;border-radius:10px;min-width:0}
.d1-detail-grid dt{font-size:9px;text-transform:uppercase;color:#718099;font-weight:800;letter-spacing:.06em}
.d1-detail-grid dd{font-size:11.5px;font-weight:800;margin:5px 0 0;line-height:1.45}
.d1-inspector .d1-help{font-size:10px;color:#69778F}
.d1-action-stack{display:flex;flex-direction:column;gap:9px;margin-top:18px}
.d1-primary,.d1-secondary,.d1-quiet{border:1px solid transparent;border-radius:10px;padding:10px 12px;font-size:12px;font-weight:800;cursor:pointer}
.d1-primary{background:#002F6C;color:#fff}
.d1-secondary{background:#F1F5FA;color:#002F6C;border-color:#BFD0E6}
.d1-quiet{background:#fff;color:#002F6C;border-color:#CBD7E6}
.d1-key-note{border-left:3px solid #8B1A2E;padding:8px 11px;background:#F9F1F3;color:#70414A;font-size:10.5px;line-height:1.55;margin-top:18px;border-radius:0 7px 7px 0}
.d1-level-nav{display:flex;flex-wrap:wrap;gap:9px;margin-bottom:18px}
.d1-level-select{display:flex;align-items:center;gap:7px;background:#fff;color:#001E47;border:1px solid #DCE2EC;border-radius:9px;padding:5px 10px 5px 5px;font-size:11px;cursor:pointer}
.d1-level-select.active{border:2px solid #002F6C;padding:4px 9px 4px 4px;background:#F0F5FB}
.d1-oral-grid,.d1-pc-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.d1-eval-card{display:flex;flex-direction:column;text-align:left;gap:9px;min-height:112px;border:1px solid #DCE2EC;border-radius:11px;background:#fff;padding:15px;color:#001E47;cursor:pointer}
.d1-eval-card b{font-size:14px}
.d1-eval-card small{font-size:11px;color:#5B6880;line-height:1.45}
.d1-eval-card.active{border:2px solid #002F6C;background:#EFF4FB;padding:14px}
.d1-card-eyebrow{font-size:9px;letter-spacing:.1em;font-weight:900;color:#577295}
.d1-selection-info{border-left:4px solid #1F6AA8;background:#F5F8FC;padding:14px 17px;border-radius:7px;margin-top:18px;font-size:12px}
.d1-selection-info p{margin:6px 0 0;line-height:1.65;color:#5D6B81}
.d1-pc-pill{background:#E2F1F1;color:#0E5566;padding:8px 10px;border-radius:20px;font-size:11px;font-weight:800}
.d1-pc .d1-eval-card.active{border-color:#0E5566;background:#EEF6F6}
.d1-pc-pending{font-size:10px;color:#7F5B14;background:#FDF6E8;padding:4px 8px;border-radius:7px;align-self:flex-start}
.d1-pc-selected{border-left-color:#0E5566}
.d1-upcoming{margin-top:20px}
.d1-upcoming-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.d1-upcoming-item{border:1px solid #E2E8F0;border-radius:10px;padding:11px;display:flex;align-items:center;gap:10px}
.d1-upcoming-level{font-weight:900;color:#0E5566}
.d1-upcoming-item b{font-size:12px}
.d1-upcoming-item small{display:block;color:#60708B;font-size:10px}
.d1-upcoming-item time{font-family:"JetBrains Mono",monospace;font-size:10px;margin-left:auto;color:#34567E;white-space:nowrap}
.d1-upcoming-status{font-size:12px;color:#5B6880;margin:8px 0}
.d1-calendar-note{margin:12px 0 0;font-size:10.5px;line-height:1.55;color:#69758B}
.d1-ops{margin-top:18px;border:1px solid #E0E6EF;border-radius:12px;background:#fff;padding:14px 18px}
.d1-ops summary{font-size:12px;font-weight:800;color:#002F6C;cursor:pointer}
.d1-ops .actbox{margin-top:12px}
.d1-tech{margin:17px 0}
.d1-tech-content{padding:15px;background:#F0F3F8;border-radius:10px}
.d1-tech-content>.d1-quiet{margin-bottom:12px}
@media(max-width:900px){.d1-workspace{grid-template-columns:1fr}.d1-inspector{position:static}.d1-matrix{min-width:610px}.d1-oral-grid,.d1-pc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:500px){.exmain{padding:14px 10px 50px}.d1-header{padding:22px 18px}.d1-header h1{font-size:23px}.d1-tabs{padding:0 8px}.d1-tab{padding:15px 11px;font-size:11.5px}.d1-matrix-card,.d1-catalog-section,.d1-upcoming{padding:14px}.d1-section-heading h2{font-size:15px}.d1-section-heading p{font-size:10.5px}.d1-subtle-pill{font-size:10px}.d1-inspector{padding:18px}.d1-level-nav{gap:6px}.d1-level-select{font-size:10px}.d1-oral-grid,.d1-pc-grid{gap:8px}.d1-eval-card{padding:11px}.d1-eval-card.active{padding:10px}.d1-upcoming-list{grid-template-columns:1fr}.d1-matrix-scroll{margin-right:-4px}}

.d1-cbar .d1-cbar-row{justify-content:space-between;padding:11px 24px;gap:10px}
.d1-cbar .cbar-brand{border-right:0}
.d1-top-actions{display:flex;flex-wrap:wrap;gap:7px}
.d1-cbar-control{padding:7px 10px;border:1px solid rgba(255,255,255,.32);border-radius:8px;background:transparent;color:#fff;font-size:11px;font-weight:700;cursor:pointer}
.d1-cbar-control.warning{background:#8B1A2E}
.d1-cbar-warning{padding:8px 24px;background:#8B1A2E;color:#fff;font-size:12px;font-weight:700}

*{ box-sizing:border-box; }
body{ margin:0; background:var(--bg); font-family:var(--f-sans); color:var(--ink); }
.btn-primary{ background:var(--an-navy); color:#fff; border:none; padding:11px 22px; border-radius:10px; font-family:var(--f-sans); font-size:14px; font-weight:600; cursor:pointer; box-shadow:var(--sh-1); }
.btn-primary:hover{ background:var(--an-navy-ink); }
.btn-primary:disabled{ background:var(--line-2); color:var(--ink-3); cursor:not-allowed; box-shadow:none; }
.btn-ghost{ background:#fff; color:var(--ink-2); border:1px solid var(--line-2); padding:10px 18px; border-radius:10px; font-family:var(--f-sans); font-size:13px; font-weight:600; cursor:pointer; }
.btn-ghost:hover{ border-color:var(--an-navy); color:var(--an-navy); }
.btn-sm{ background:var(--an-navy); color:#fff; border:none; padding:7px 14px; border-radius:8px; font-size:12px; font-weight:600; cursor:pointer; }
.btn-sm:hover{ background:var(--an-navy-ink); }

/* ── CONTROL BAR (PANEL DE AUDITORÍA) ── */
.cbar{ position:sticky; top:0; z-index:50; background:var(--an-navy); color:#fff; box-shadow:var(--sh-2); }
.cbar-banner{ display:flex; align-items:center; gap:8px; background:var(--an-red); color:#fff; font-size:11.5px; padding:6px 22px; letter-spacing:0.01em; }
.cbar-banner b{ font-weight:700; }
.cbar-eye{ font-size:13px; }
.cbar-row{ display:flex; align-items:center; gap:22px; flex-wrap:wrap; padding:12px 22px; }
.cbar-brand{ display:flex; align-items:center; gap:11px; padding-right:18px; border-right:1px solid rgba(255,255,255,0.18); }
.cbar-logo{ width:36px; height:36px; border-radius:9px; background:#fff; color:var(--an-navy); font-weight:800; font-size:14px; display:flex; align-items:center; justify-content:center; }
.cbar-t{ font-size:14px; font-weight:700; }
.cbar-s{ font-family:var(--f-mono); font-size:10px; opacity:0.6; }
.cbar-group{ display:flex; flex-direction:column; gap:5px; }
.cbar-group.dim{ opacity:0.4; }
.cbar-group > label{ font-family:var(--f-mono); font-size:9px; letter-spacing:0.1em; text-transform:uppercase; opacity:0.6; }
.seg{ display:flex; background:rgba(255,255,255,0.1); border-radius:8px; padding:3px; gap:2px; }
.seg button{ border:none; background:transparent; color:rgba(255,255,255,0.7); font-family:var(--f-sans); font-size:12px; font-weight:600; padding:6px 12px; border-radius:6px; cursor:pointer; }
.seg.seg-sm button{ padding:6px 11px; }
.seg button.on{ background:#fff; color:var(--an-navy); }
.lvlswatches{ display:flex; gap:6px; }
.lvlsw{ width:30px; height:30px; border-radius:7px; border:2px solid transparent; cursor:pointer; color:#fff; font-size:10px; font-weight:800; }
.lvlsw.on{ border-color:#fff; box-shadow:0 0 0 2px var(--an-navy); }
.tgl{ display:flex; align-items:center; gap:8px; background:rgba(255,255,255,0.1); border:none; color:#fff; padding:7px 12px; border-radius:8px; font-size:12px; font-weight:600; cursor:pointer; }
.tgl-dot{ width:9px; height:9px; border-radius:50%; background:rgba(255,255,255,0.4); }
.tgl.on .tgl-dot{ background:#5fd27a; }
.tgl:disabled{ cursor:not-allowed; }

.exmain{ max-width:1120px; margin:0 auto; padding:28px 22px 80px; }

/* ── ESTUDIANTE ── */
.stwrap{ display:flex; flex-direction:column; align-items:center; }
.sttake{ width:100%; }
.ascard{ background:#fff; border:1px solid var(--line); border-radius:18px; box-shadow:var(--sh-2); padding:36px 38px; max-width:620px; margin:30px auto; border-top:6px solid var(--lvl); }
.ascard-top{ display:flex; justify-content:space-between; align-items:center; margin-bottom:18px; }
.ascard-lvl{ font-family:var(--f-mono); font-size:11px; letter-spacing:0.1em; text-transform:uppercase; color:var(--lvl-ink); font-weight:700; }
.ascard-opt{ font-size:11px; font-weight:700; padding:4px 12px; border-radius:999px; }
.ascard-opt.opt-A{ background:var(--lvl-soft); color:var(--lvl-ink); }
.ascard-opt.opt-B{ background:#FBECE9; color:#8E1A12; border:1px dashed #E89A91; }
.ascard-title{ font-size:28px; font-weight:700; letter-spacing:-0.02em; margin:0 0 6px; color:var(--an-navy-ink); }
.ascard-sub{ font-size:14px; color:var(--ink-2); margin:0 0 14px; }
.ascard-pond{ display:inline-block; background:var(--lvl-soft); color:var(--lvl-ink); font-size:12.5px; font-weight:600; padding:7px 14px; border-radius:999px; margin-bottom:18px; }
.ascard-grid{ display:grid; grid-template-columns:1fr 1fr; gap:1px; background:var(--line); border:1px solid var(--line); border-radius:12px; overflow:hidden; margin-bottom:20px; }
.ascard-grid > div{ background:#fff; padding:13px 16px; display:flex; flex-direction:column; gap:3px; }
.ascard-grid span{ font-family:var(--f-mono); font-size:9px; letter-spacing:0.1em; text-transform:uppercase; color:var(--ink-3); }
.ascard-grid b{ font-size:15px; font-weight:600; }
.ascard-note{ background:var(--surface-2); border:1px solid var(--line); border-radius:10px; padding:13px 16px; font-size:12.5px; color:var(--ink-2); line-height:1.55; }
.ascard-go{ width:100%; margin-top:20px; padding:14px; }
.ascard-attr{ font-family:var(--f-mono); font-size:10px; color:var(--ink-3); margin-top:16px; text-align:center; }

.sentcard{ text-align:center; }
.sent-check{ width:64px; height:64px; border-radius:50%; color:#fff; font-size:32px; display:flex; align-items:center; justify-content:center; margin:0 auto 18px; }
.sent-msg{ font-size:15px; color:var(--ink-2); line-height:1.6; max-width:440px; margin:0 auto 18px; }
.sent-state{ display:inline-flex; align-items:center; gap:9px; background:#E2EFF8; color:#0C447C; font-weight:700; font-size:14px; padding:9px 18px; border-radius:999px; margin-bottom:22px; }
.sent-dot{ width:9px; height:9px; border-radius:50%; background:#0C447C; animation:sentpulse 1.6s infinite; }
@keyframes sentpulse{ 0%,100%{ opacity:1; } 50%{ opacity:0.3; } }
.sent-grid{ display:grid; grid-template-columns:repeat(3,1fr); gap:1px; background:var(--line); border:1px solid var(--line); border-radius:12px; overflow:hidden; margin-bottom:18px; }
.sent-grid > div{ background:#fff; padding:13px; display:flex; flex-direction:column; gap:3px; }
.sent-grid span{ font-family:var(--f-mono); font-size:9px; letter-spacing:0.1em; text-transform:uppercase; color:var(--ink-3); }
.sent-grid b{ font-size:13px; }
.sent-pending{ color:var(--warn); }
.sent-summary{ width:100%; margin-top:18px; }
.sent-summary-head{ max-width:900px; margin:0 auto 12px; padding:14px 16px; border:1px solid var(--line); border-radius:12px; background:#fff; color:var(--ink-2); font-size:12.5px; line-height:1.55; }
.sent-summary-head b{ color:var(--an-navy-ink); }

.stbar{ position:sticky; bottom:0; z-index:30; display:flex; align-items:center; gap:20px; background:#fff; border:1px solid var(--line); border-radius:14px; box-shadow:var(--sh-2); padding:14px 20px; margin-top:22px; width:100%; }
.stbar-prog{ flex:1; display:flex; flex-direction:column; gap:6px; }
.stbar-prog span{ font-size:11.5px; color:var(--ink-3); font-family:var(--f-mono); }
.stbar-track{ height:7px; background:var(--bg-deep); border-radius:999px; overflow:hidden; }
.stbar-fill{ height:100%; border-radius:999px; transition:width .3s; }
.stbar-actions{ display:flex; gap:10px; }
.stbar-missing{ padding:9px 11px; border:1px solid #F3B3AE; background:#FFF1F0; border-radius:9px; color:#8A1C13 !important; font-family:var(--f-sans) !important; font-size:11.5px !important; line-height:1.45; }
.stbar-missing b{ color:#7A1E2C; }
.stbar-missing code{ font-family:var(--f-mono); font-size:10.5px; }

/* ── PROFESOR ── */
.tchwrap{ background:#fff; border:1px solid var(--line); border-radius:16px; box-shadow:var(--sh-1); overflow:hidden; }
.tch-head{ display:flex; justify-content:space-between; align-items:flex-end; padding:24px 26px 18px; }
.tch-kicker{ font-family:var(--f-mono); font-size:10px; letter-spacing:0.12em; text-transform:uppercase; color:var(--an-navy); margin-bottom:6px; }
.tch-title{ font-size:24px; font-weight:700; margin:0; color:var(--an-navy-ink); }
.tch-stats{ display:flex; gap:24px; }
.tch-stat{ display:flex; flex-direction:column; align-items:flex-end; }
.tch-stat b{ font-size:26px; font-weight:700; color:var(--an-navy); }
.tch-stat span{ font-family:var(--f-mono); font-size:10px; text-transform:uppercase; color:var(--ink-3); }
.tch-note{ margin:0 26px 16px; background:#FBF1D8; border:1px solid #EAD9A8; color:#7B5600; border-radius:10px; padding:11px 16px; font-size:12.5px; line-height:1.5; }
.tch-table{ width:100%; border-collapse:collapse; }
.tch-table th{ text-align:left; font-family:var(--f-mono); font-size:9.5px; letter-spacing:0.08em; text-transform:uppercase; color:var(--ink-3); padding:10px 14px; border-bottom:1px solid var(--line); background:var(--surface-2); }
.tch-table td{ padding:14px; border-bottom:1px solid var(--line); font-size:13px; vertical-align:middle; }
.tch-table tr:last-child td{ border-bottom:none; }
.tch-table td b{ display:block; font-weight:600; }
.tch-code{ font-family:var(--f-mono); font-size:10.5px; color:var(--ink-3); }
.row-pend{ background:#FCF9F2; }
.mini-opt{ display:inline-flex; width:24px; height:24px; align-items:center; justify-content:center; border-radius:6px; font-weight:800; font-size:12px; }
.mini-opt.opt-A{ background:#E4F3E5; color:#1F6B25; }
.mini-opt.opt-B{ background:#FBECE9; color:#8E1A12; border:1px dashed #E89A91; }
.tch-pill{ font-size:11px; font-weight:700; padding:4px 11px; border-radius:999px; white-space:nowrap; }
.tch-stub{ font-family:var(--f-mono); font-size:10.5px; color:var(--ink-3); font-style:italic; }

/* revisión */
.tchrev{ display:grid; grid-template-columns:300px 1fr; gap:22px; align-items:start; }
.rev-side{ position:sticky; top:88px; display:flex; flex-direction:column; gap:12px; background:#fff; border:1px solid var(--line); border-radius:14px; box-shadow:var(--sh-1); padding:18px; }
.rev-back{ align-self:flex-start; background:transparent; border:none; color:var(--an-navy); font-weight:600; font-size:13px; cursor:pointer; padding:0; }
.rev-stud h3{ margin:0 0 10px; font-size:17px; color:var(--an-navy-ink); }
.rev-meta{ display:flex; justify-content:space-between; gap:8px; font-size:12px; padding:4px 0; border-bottom:1px dashed var(--line); }
.rev-meta span{ font-family:var(--f-mono); font-size:10px; text-transform:uppercase; color:var(--ink-3); }
.rev-prelim{ background:var(--surface-2); border:1px solid var(--line); border-radius:11px; padding:13px; }
.rev-prelim-h{ font-family:var(--f-mono); font-size:10px; letter-spacing:0.08em; text-transform:uppercase; color:var(--ink-3); margin-bottom:9px; }
.rev-prelim-row{ display:flex; justify-content:space-between; font-size:12.5px; padding:3px 0; }
.rev-prelim-row b{ font-family:var(--f-mono); }
.rev-prelim-row.warn b{ color:var(--warn); }
.rev-note{ font-size:10.5px; color:var(--ink-3); line-height:1.5; margin-top:8px; font-style:italic; }
.rev-score{ text-align:center; background:var(--lvl-soft); border-radius:11px; padding:14px; }
.rev-score-num{ font-size:42px; font-weight:800; line-height:1; }
.rev-score-lbl{ font-family:var(--f-mono); font-size:10.5px; color:var(--ink-2); margin-top:4px; }
.rev-fb{ width:100%; border:1px solid var(--line-2); border-radius:9px; padding:9px 11px; font-family:var(--f-sans); font-size:12.5px; resize:vertical; min-height:64px; }
.btn-close{ background:var(--an-red); color:#fff; border:none; padding:13px; border-radius:10px; font-family:var(--f-sans); font-size:14px; font-weight:700; cursor:pointer; }
.btn-close:hover{ filter:brightness(0.94); }
.btn-close.done{ background:var(--ok); cursor:default; }
.btn-close:disabled{ cursor:not-allowed; }
.rev-closed{ background:#E4F3E5; border:1px solid #B6DDB8; color:#1F6B25; border-radius:9px; padding:11px; font-size:12px; line-height:1.5; text-align:center; }
.rev-main{ min-width:0; }

/* ── ADMIN ── */
.adwrap{ }
.ad-head{ display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:18px; }
.ad-kicker{ font-family:var(--f-mono); font-size:10px; letter-spacing:0.12em; text-transform:uppercase; color:var(--an-navy); margin-bottom:6px; }
.ad-title{ font-size:23px; font-weight:700; margin:0; color:var(--an-navy-ink); }
.ad-legend{ display:flex; gap:18px; }
.ad-leg{ display:flex; align-items:center; gap:7px; font-size:12px; color:var(--ink-2); }
.ad-leg i{ width:10px; height:10px; border-radius:3px; }
.dot-real{ background:var(--ok); }
.dot-pend{ background:var(--line-2); }
.ad-filters{ display:flex; gap:8px; margin-bottom:18px; }
.pmodel{ background:#fff; border:1px solid var(--line); border-radius:12px; margin-bottom:20px; overflow:hidden; box-shadow:var(--sh-1); }
.pmodel-h{ width:100%; display:flex; align-items:center; gap:12px; background:var(--surface-2); border:none; border-bottom:1px solid var(--line); padding:13px 18px; cursor:pointer; text-align:left; }
.pmodel-ttl{ font-weight:700; font-size:13.5px; color:var(--an-navy-ink); }
.pmodel-sub{ font-size:11.5px; color:var(--ink-3); }
.pmodel-chev{ margin-left:auto; color:var(--ink-3); font-size:13px; }
.pmodel-table{ width:100%; border-collapse:collapse; }
.pmodel-table th{ text-align:left; font-family:var(--f-mono); font-size:9.5px; letter-spacing:0.08em; text-transform:uppercase; color:var(--ink-3); padding:9px 18px; border-bottom:1px solid var(--line); }
.pmodel-table th:not(:first-child),.pmodel-table td:not(:first-child){ text-align:center; width:120px; }
.pmodel-table td{ padding:9px 18px; border-bottom:1px solid var(--line); font-size:13px; }
.pmodel-table tr:last-child td{ border-bottom:none; }
.pmodel-table .pm-w{ background:var(--lvl-soft, #E4F3E5); }
.pmodel-table .pm-w td{ color:var(--an-navy-ink); }
.pmodel-table .pm-tot td{ font-weight:700; font-family:var(--f-mono); background:var(--bg-deep); }
.ad-f{ background:#fff; border:1px solid var(--line-2); color:var(--ink-2); padding:7px 16px; border-radius:999px; font-size:12.5px; font-weight:600; cursor:pointer; }
.ad-f.on{ background:var(--an-navy); color:#fff; border-color:var(--an-navy); }
.ad-grid{ display:grid; grid-template-columns:repeat(auto-fill,minmax(280px,1fr)); gap:16px; }
.adcard{ background:#fff; border:1px solid var(--line); border-radius:13px; padding:16px 17px; box-shadow:var(--sh-1); border-top:4px solid var(--lvl); }
.adcard.estado-pendiente{ border-top-color:var(--line-2); opacity:0.92; }
.adcard.estado-pendiente .adcard-id{ color:var(--ink-3); }
.adcard-top{ display:flex; align-items:center; gap:8px; margin-bottom:11px; }
.adcard-lvl{ background:var(--lvl); color:#fff; font-weight:800; font-size:12px; padding:3px 9px; border-radius:6px; }
.adcard-state{ margin-left:auto; font-family:var(--f-mono); font-size:9px; font-weight:700; letter-spacing:0.08em; padding:3px 8px; border-radius:5px; }
.adcard-state.real{ background:#E4F3E5; color:#1F6B25; }
.adcard-state.pendiente{ background:var(--bg-deep); color:var(--ink-3); }
.adcard-id{ font-family:var(--f-mono); font-size:12px; font-weight:600; color:var(--an-navy-ink); margin-bottom:3px; word-break:break-all; }
.adcard-name{ font-size:13px; color:var(--ink-2); margin-bottom:13px; }
.adcard-rows{ display:grid; grid-template-columns:1fr 1fr; gap:7px 14px; margin-bottom:14px; }
.adcard-rows > div{ display:flex; flex-direction:column; gap:1px; font-size:12px; }
.adcard-rows span{ font-family:var(--f-mono); font-size:8.5px; letter-spacing:0.06em; text-transform:uppercase; color:var(--ink-3); }
.adcard-foot{ display:flex; gap:9px; align-items:center; border-top:1px solid var(--line); padding-top:12px; }
.ad-meta-btn{ background:transparent; border:1px solid var(--line-2); color:var(--ink-2); padding:6px 12px; border-radius:8px; font-size:11.5px; cursor:pointer; }
.adcard-pendmsg{ font-family:var(--f-mono); font-size:10.5px; color:var(--ink-3); font-style:italic; }


.actbox{ background:#fff; border:1px solid var(--line); border-radius:14px; margin:0 0 22px; overflow:hidden; box-shadow:var(--sh-1); border-top:4px solid var(--lvl); }
.actbox-h{ width:100%; display:flex; align-items:center; gap:14px; background:#fff; border:none; border-bottom:1px solid var(--line); padding:16px 18px; cursor:pointer; text-align:left; }
.actbox-k{ font-family:var(--f-mono); font-size:9.5px; letter-spacing:0.12em; text-transform:uppercase; color:var(--lvl-ink); margin-bottom:5px; }
.actbox-t{ font-size:17px; font-weight:800; color:var(--an-navy-ink); letter-spacing:-0.02em; }
.actbox-s{ font-size:12px; color:var(--ink-3); margin-top:3px; }
.actbox-state{ margin-left:auto; white-space:nowrap; background:#FBF1D8; color:#7B5600; border:1px solid #EAD9A8; font-family:var(--f-mono); font-size:10px; font-weight:800; letter-spacing:0.06em; text-transform:uppercase; padding:6px 10px; border-radius:999px; }
.actbox-body{ padding:18px; display:grid; grid-template-columns:1.15fr 0.85fr; gap:16px; align-items:start; }
.actform{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }
.actform label{ display:flex; flex-direction:column; gap:5px; }
.actform label span{ font-family:var(--f-mono); font-size:9.5px; letter-spacing:0.08em; text-transform:uppercase; color:var(--ink-3); }
.actform input,.actform select{ width:100%; border:1px solid var(--line-2); border-radius:9px; background:#fff; color:var(--an-navy-ink); font-family:var(--f-sans); font-size:12.5px; padding:9px 10px; outline:none; }
.actform input:focus,.actform select:focus{ border-color:var(--lvl); box-shadow:0 0 0 3px var(--lvl-soft); }
.actsummary{ background:var(--surface-2); border:1px solid var(--line); border-radius:12px; padding:14px; }
.actpick{ display:flex; align-items:center; gap:8px; margin-bottom:12px; }
.actpick b{ font-family:var(--f-mono); font-size:11.5px; color:var(--an-navy-ink); word-break:break-all; }
.actgrid{ display:grid; grid-template-columns:1fr 1fr; gap:1px; background:var(--line); border:1px solid var(--line); border-radius:10px; overflow:hidden; margin-bottom:12px; }
.actgrid div{ background:#fff; padding:10px 11px; display:flex; flex-direction:column; gap:2px; }
.actgrid span{ font-family:var(--f-mono); font-size:8.5px; letter-spacing:0.08em; text-transform:uppercase; color:var(--ink-3); }
.actgrid b{ font-size:12.5px; color:var(--an-navy-ink); }
.actwarns{ display:flex; flex-direction:column; gap:6px; font-size:11.8px; color:var(--ink-2); line-height:1.45; }
.actactions{ display:flex; flex-wrap:wrap; gap:8px; margin-top:13px; }
.btn-disabled{ background:var(--line-2)!important; color:var(--ink-3)!important; cursor:not-allowed!important; }
.actjson{ grid-column:1 / -1; margin:0; padding:14px 16px; background:#0d1b2e; color:#cfe2ff; border-radius:12px; font-family:var(--f-mono); font-size:11px; line-height:1.55; overflow:auto; max-height:330px; }


.specbox{ background:#fff; border:1px solid var(--line); border-radius:14px; margin:0 0 22px; overflow:hidden; box-shadow:var(--sh-1); border-top:4px solid var(--an-navy); }
.specbox-h{ width:100%; display:flex; align-items:center; gap:14px; background:var(--surface-2); border:none; border-bottom:1px solid var(--line); padding:16px 18px; cursor:pointer; text-align:left; }
.specbox-k{ font-family:var(--f-mono); font-size:9.5px; letter-spacing:0.12em; text-transform:uppercase; color:var(--an-navy); margin-bottom:5px; }
.specbox-t{ font-size:17px; font-weight:800; color:var(--an-navy-ink); letter-spacing:-0.02em; }
.specbox-s{ font-size:12px; color:var(--ink-3); margin-top:3px; }
.specbox-state{ margin-left:auto; white-space:nowrap; background:#E2EFF8; color:#0C447C; border:1px solid #C7DFF0; font-family:var(--f-mono); font-size:10px; font-weight:800; letter-spacing:0.06em; text-transform:uppercase; padding:6px 10px; border-radius:999px; }
.specbox-body{ padding:18px; display:grid; grid-template-columns:1.05fr 0.95fr; gap:16px; align-items:start; }
.speccol{ background:#fff; border:1px solid var(--line); border-radius:12px; padding:14px; }
.speccol h3,.specflow h3{ margin:0 0 12px; color:var(--an-navy-ink); font-size:14px; }
.speclist{ display:flex; flex-direction:column; gap:7px; }
.specitem{ display:grid; grid-template-columns:150px 1fr; gap:10px; align-items:start; font-size:12px; line-height:1.45; border-bottom:1px solid var(--line); padding-bottom:7px; }
.specitem:last-child{ border-bottom:none; padding-bottom:0; }
.specitem code,.specwarn code{ font-family:var(--f-mono); font-size:10.5px; background:var(--bg-deep); color:var(--an-navy); padding:2px 6px; border-radius:5px; }
.specitem span{ color:var(--ink-2); }
.specrules{ margin:0; padding-left:18px; color:var(--ink-2); font-size:12.2px; line-height:1.65; }
.specflow{ grid-column:1 / -1; background:var(--surface-2); border:1px solid var(--line); border-radius:12px; padding:14px; }
.flowgrid{ display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); gap:8px; }
.flowstep{ background:#fff; border:1px solid var(--line); border-radius:10px; padding:10px; min-height:86px; }
.flowstep b{ display:block; font-family:var(--f-mono); font-size:10px; color:var(--an-navy); margin-bottom:6px; }
.flowstep span{ font-size:11.5px; color:var(--ink-2); line-height:1.35; }
.specwarn{ grid-column:1 / -1; background:#FBF1D8; border:1px solid #EAD9A8; color:#7B5600; border-radius:11px; padding:12px 14px; font-size:12.5px; line-height:1.55; }
.specwarn b{ color:#654700; }


.opsbox{ background:#fff; border:1px solid var(--line); border-radius:14px; margin:0 0 22px; overflow:hidden; box-shadow:var(--sh-1); border-top:4px solid #6B4FA0; }
.opsbox-h{ width:100%; display:flex; align-items:center; gap:14px; background:#fff; border:none; border-bottom:1px solid var(--line); padding:16px 18px; cursor:pointer; text-align:left; }
.opsbox-k{ font-family:var(--f-mono); font-size:9.5px; letter-spacing:0.12em; text-transform:uppercase; color:#6B4FA0; margin-bottom:5px; }
.opsbox-t{ font-size:17px; font-weight:800; color:var(--an-navy-ink); letter-spacing:-0.02em; }
.opsbox-s{ font-size:12px; color:var(--ink-3); margin-top:3px; }
.opsbox-state{ margin-left:auto; white-space:nowrap; background:#EEE8F7; color:#5B3F91; border:1px solid #D9CDEE; font-family:var(--f-mono); font-size:10px; font-weight:800; letter-spacing:0.06em; text-transform:uppercase; padding:6px 10px; border-radius:999px; }
.opsbox-body{ padding:18px; display:flex; flex-direction:column; gap:14px; }
.ops-actions{ display:flex; flex-wrap:wrap; align-items:end; gap:9px; }
.ops-actions.tight{ margin-top:10px; }
.ops-actions label,.ops-reviewbox label{ display:flex; flex-direction:column; gap:5px; min-width:210px; }
.ops-actions label span,.ops-reviewbox label span{ font-family:var(--f-mono); font-size:9.5px; letter-spacing:0.08em; text-transform:uppercase; color:var(--ink-3); }
.ops-actions input,.ops-actions select,.ops-filterline input,.ops-filterline select,.ops-reviewbox input,.ops-reviewbox textarea,.tch-realrow input{ border:1px solid var(--line-2); border-radius:9px; background:#fff; color:var(--an-navy-ink); font-family:var(--f-sans); font-size:12.5px; padding:9px 10px; outline:none; }
.ops-reviewbox textarea{ min-height:70px; resize:vertical; }
.ops-warning{ background:#FBF1D8; border:1px solid #EAD9A8; color:#7B5600; border-radius:10px; padding:10px 12px; font-size:12px; line-height:1.5; }
.ops-warning.small{ font-size:11.5px; margin-top:10px; }
.ops-grid{ display:grid; grid-template-columns:1fr 1fr; gap:14px; }
.ops-card{ border:1px solid var(--line); border-radius:12px; overflow:hidden; background:#fff; }
.ops-card-h{ display:flex; align-items:center; justify-content:space-between; gap:12px; padding:12px 14px; background:var(--surface-2); border-bottom:1px solid var(--line); }
.ops-card-h b{ color:var(--an-navy-ink); }
.ops-card-h span{ font-family:var(--f-mono); font-size:10.5px; color:var(--ink-3); }
.opstable-wrap{ overflow:auto; max-height:320px; }
.opstable{ width:100%; border-collapse:collapse; font-size:12px; }
.opstable th{ background:#fff; border-bottom:1px solid var(--line); color:var(--ink-3); font-family:var(--f-mono); font-size:9px; letter-spacing:0.08em; text-transform:uppercase; text-align:left; padding:10px 12px; }
.opstable td{ border-bottom:1px solid var(--line); padding:10px 12px; vertical-align:top; color:var(--ink-2); }
.opstable td b,.opstable td small{ display:block; }
.opstable td b{ color:var(--an-navy-ink); margin-bottom:3px; }
.opstable td small{ color:var(--ink-3); line-height:1.35; }
.opstable code{ font-family:var(--f-mono); font-size:10.5px; color:var(--an-navy); background:var(--surface-2); border:1px solid var(--line); padding:2px 5px; border-radius:5px; word-break:break-all; }
.opstable button{ border:1px solid var(--line-2); background:#fff; color:var(--an-navy); border-radius:7px; padding:5px 8px; font-size:11px; cursor:pointer; }
.actstatus.started{ background:#E2EFF8; border-color:#C7DFF0; color:#0C447C; }
.actstatus.submitted,.actstatus.pending{ background:#FBF1D8; border-color:#EAD9A8; color:#7B5600; }
.actstatus.reviewed,.actstatus.in_review{ background:#EEE8F7; border-color:#D9CDEE; color:#5B3F91; }
.actstatus.void{ background:#FBE6E3; border-color:#F1B8B1; color:#8E2B20; }

.ops-inbox{ border:1px solid var(--line); border-radius:12px; overflow:hidden; background:#fff; }
.ops-filterline{ display:flex; flex-wrap:wrap; align-items:end; gap:9px; padding:13px 14px; border-bottom:1px solid var(--line); background:#fff; }
.ops-filterline label{ display:flex; flex-direction:column; gap:5px; min-width:150px; }
.ops-filterline label span{ font-family:var(--f-mono); font-size:9.5px; letter-spacing:0.08em; text-transform:uppercase; color:var(--ink-3); }
.ops-filterline label:first-child{ min-width:220px; }
.ops-filterline label:nth-child(4){ min-width:230px; }
.ops-filterline label:nth-child(5){ min-width:84px; }
.ops-kpis{ display:flex; flex-wrap:wrap; gap:8px; padding:11px 14px; background:var(--surface-2); border-bottom:1px solid var(--line); }
.ops-kpis span{ border:1px solid var(--line); background:#fff; border-radius:999px; padding:6px 9px; color:var(--ink-3); font-size:11.5px; }
.ops-kpis b{ color:var(--an-navy-ink); margin-right:4px; }
.inbox-wrap{ max-height:420px; }
.ops-row-actions{ display:flex; flex-wrap:wrap; gap:5px; }
.ops-row-actions button:disabled{ opacity:.45; cursor:not-allowed; }
.actstatus.submitted_without_review,.actstatus.closed_not_pushed{ background:#FBF1D8; border-color:#EAD9A8; color:#7B5600; }
.actstatus.pushed{ background:#E5F3EA; border-color:#BFE0C8; color:#1F6B3A; }
.actstatus.other{ background:var(--surface-2); border-color:var(--line); color:var(--ink-3); }

.ops-detail{ display:grid; grid-template-columns:1fr 380px; gap:14px; align-items:start; }
.ops-json,.ops-reviewbox{ border:1px solid var(--line); border-radius:12px; background:#fff; padding:14px; }
.ops-json h4,.ops-reviewbox h4{ margin:0 0 10px; color:var(--an-navy-ink); }
.ops-json pre{ margin:0; padding:12px; background:#0d1b2e; color:#cfe2ff; border-radius:10px; max-height:360px; overflow:auto; font-family:var(--f-mono); font-size:11px; line-height:1.5; }

.ops-checkline{ display:flex !important; flex-direction:row !important; align-items:center; gap:9px; min-width:0 !important; margin-top:8px; color:var(--an-navy-ink); font-size:12.5px; font-weight:700; }
.ops-checkline input{ width:auto !important; padding:0 !important; }
.ops-checkline span{ font-family:var(--f-sans) !important; font-size:12.5px !important; letter-spacing:0 !important; text-transform:none !important; color:var(--an-navy-ink) !important; }
.ops-json.compact{ margin-top:10px; }
.ops-json.compact pre{ max-height:220px; }
.ops-reviewbox p{ margin:0 0 10px; color:var(--ink-3); font-size:12.5px; }
.ops-mini{ display:flex; justify-content:space-between; gap:10px; padding:9px 10px; background:var(--surface-2); border:1px solid var(--line); border-radius:9px; margin-bottom:10px; }
.ops-mini b{ font-family:var(--f-mono); font-size:11px; color:var(--an-navy); }
.ops-mini span{ font-family:var(--f-mono); font-size:10px; color:var(--ink-3); }
.tch-note.compact{ margin-top:10px; font-size:11.7px; }
.tch-realbox{ background:#fff; border:1px solid var(--line); border-radius:12px; margin:12px 0 16px; overflow:hidden; }
.tch-realbox-h{ width:100%; display:flex; justify-content:space-between; align-items:center; gap:12px; background:var(--surface-2); border:none; padding:12px 14px; cursor:pointer; text-align:left; }
.tch-realbox-h b{ display:block; color:var(--an-navy-ink); font-size:13px; }
.tch-realbox-h span{ color:var(--ink-3); font-size:11.5px; }
.tch-realbox-b{ padding:13px; }
.tch-realrow{ display:flex; flex-wrap:wrap; gap:8px; align-items:center; }
.tch-realrow input{ min-width:260px; }
.tch-real-list{ margin-top:10px; display:grid; gap:8px; }
.tch-real-item{ display:grid; grid-template-columns:160px 1fr 120px; gap:10px; align-items:center; border:1px solid var(--line); border-radius:9px; padding:9px 10px; font-size:12px; }
.tch-real-item b{ font-family:var(--f-mono); color:var(--an-navy); font-size:10.5px; }
.tch-real-item span{ color:var(--ink-2); }
.tch-real-item em{ color:var(--ink-3); font-style:normal; text-align:right; }

/* ── PREVIEW ── */
.pvwrap{ }
.pv-demo{ background:#FBF1D8; border:1px solid #EAD9A8; color:#7B5600; border-radius:10px; padding:11px 16px; margin-bottom:16px; font-size:12.5px; line-height:1.5; }
.pv-demo code{ font-family:var(--f-mono); font-size:11.5px; background:#fff; padding:1px 6px; border-radius:4px; }
.pv-empty{ background:#fff; border:1px dashed var(--line-2); border-radius:14px; padding:48px 24px; text-align:center; color:var(--ink-2); }
.pv-empty-ic{ font-size:34px; margin-bottom:10px; }
.pv-empty h3{ margin:0 0 6px; font-size:18px; color:var(--an-navy-ink); }
.pv-empty p{ margin:0 auto; max-width:420px; font-size:13px; line-height:1.6; }
.vid-id{ font-family:var(--f-mono); font-size:11px; color:var(--an-navy); background:var(--surface-2); padding:1px 6px; border-radius:4px; border:1px solid var(--line); }
.pv-banner{ display:flex; align-items:center; gap:12px; flex-wrap:wrap; background:var(--lvl-soft); border:1px solid var(--lvl); border-radius:11px; padding:11px 16px; margin-bottom:18px; font-family:var(--f-mono); font-size:12px; color:var(--lvl-ink); }
.pv-tag{ background:var(--lvl); color:#fff; font-size:10px; font-weight:700; padding:3px 9px; border-radius:5px; }
.pv-dim{ opacity:0.7; }

/* ── MODALES ── */
.exov{ position:fixed; inset:0; z-index:200; background:rgba(0,30,71,0.45); display:flex; align-items:center; justify-content:center; padding:24px; backdrop-filter:blur(2px); }
.exov-card{ background:#fff; border-radius:16px; box-shadow:var(--sh-3); max-width:560px; width:100%; max-height:84vh; display:flex; flex-direction:column; overflow:hidden; }
.meta-card{ max-width:620px; }
.exov-h{ display:flex; align-items:center; gap:12px; padding:18px 22px; border-bottom:1px solid var(--line); }
.exov-h h3{ margin:0; font-size:16px; color:var(--an-navy-ink); flex:1; }
.exov-tag{ background:#FBF1D8; color:#7B5600; font-size:10px; font-weight:700; padding:3px 9px; border-radius:5px; }
.exov-x{ background:transparent; border:none; font-size:18px; color:var(--ink-3); cursor:pointer; }
.exov-body{ padding:18px 22px; overflow:auto; }
.exov-line{ font-size:13.5px; line-height:1.7; margin:0 0 7px; }
.exov-line b{ font-family:var(--f-mono); font-size:11px; color:var(--an-navy); margin-right:6px; }
.exov-foot{ padding:13px 22px; border-top:1px solid var(--line); background:var(--surface-2); font-size:11.5px; color:var(--ink-3); }
.meta-json{ margin:0; padding:18px 22px; background:#0d1b2e; color:#cfe2ff; font-family:var(--f-mono); font-size:11.5px; line-height:1.6; overflow:auto; max-height:300px; }
.meta-report{ padding:16px 22px; font-size:12.5px; }
.meta-report b{ display:block; margin-bottom:8px; color:var(--an-navy-ink); }
.meta-report ul{ margin:0; padding-left:18px; line-height:1.65; color:var(--ink-2); }

@media (max-width: 860px){
  .tchrev{ grid-template-columns:1fr; }
  .rev-side{ position:static; }
  .actbox-body{ grid-template-columns:1fr; }
  .actform{ grid-template-columns:1fr; }
  .specbox-body{ grid-template-columns:1fr; }
  .ops-grid,.ops-detail{ grid-template-columns:1fr; }
  .tch-real-item{ grid-template-columns:1fr; }
  .ops-filterline label,.ops-filterline label:first-child,.ops-filterline label:nth-child(4),.ops-filterline label:nth-child(5){ min-width:100%; }
  .ops-row-actions{ display:grid; grid-template-columns:1fr; }
  .specitem{ grid-template-columns:1fr; gap:4px; }
  .flowgrid{ grid-template-columns:1fr 1fr; }
}

.actbox-body-live{ grid-template-columns:1.05fr 0.95fr; }
@media (max-width: 860px){ .actbox-body-live{ grid-template-columns:minmax(0,1fr); padding:14px; } .actbox-body-live > *{ min-width:0; } }
@media (max-width: 560px){
  .actbox-h,.opsbox-h{ flex-wrap:wrap; gap:10px; }
  .actbox-h > div:first-child,.opsbox-h > div:first-child{ flex:1 1 100%; }
  .stbar{ flex-direction:column; align-items:stretch; gap:10px; padding:10px 12px; margin-top:14px; }
  .stbar-prog{ gap:4px; }
  .stbar-actions > *{ flex:1; padding-left:10px; padding-right:10px; min-height:44px; }
}
.actnotes{ display:flex; flex-direction:column; gap:5px; margin-top:12px; }
.actnotes span{ font-family:var(--f-mono); font-size:9.5px; letter-spacing:0.08em; text-transform:uppercase; color:var(--ink-3); }
.actnotes textarea{ width:100%; min-height:74px; resize:vertical; border:1px solid var(--line-2); border-radius:9px; background:#fff; color:var(--an-navy-ink); font-family:var(--f-sans); font-size:12.5px; padding:9px 10px; outline:none; }
.ex-okmsg,.ex-errmsg{ margin-top:12px; border-radius:10px; padding:10px 12px; font-size:12px; line-height:1.45; }
.ex-okmsg{ background:#E4F3E5; border:1px solid #BFE1C1; color:#1F6B25; }
.ex-errmsg{ background:#FBE6E3; border:1px solid #F1B8B1; color:#8E2B20; }
.actlist{ grid-column:1 / -1; background:#fff; border:1px solid var(--line); border-radius:12px; overflow:hidden; }
.actlist-h{ display:flex; justify-content:space-between; align-items:center; gap:12px; padding:13px 15px; border-bottom:1px solid var(--line); background:var(--surface-2); }
.actlist-h b{ color:var(--an-navy-ink); font-size:14px; }
.actlist-h span{ font-family:var(--f-mono); color:var(--ink-3); font-size:10.5px; }
.acttable-wrap{ overflow:auto; max-height:410px; }
.acttable{ width:100%; border-collapse:collapse; font-size:12px; }
.acttable th{ position:sticky; top:0; z-index:1; background:#fff; border-bottom:1px solid var(--line); color:var(--ink-3); font-family:var(--f-mono); font-size:9px; letter-spacing:0.08em; text-transform:uppercase; text-align:left; padding:10px 12px; }
.acttable td{ border-bottom:1px solid var(--line); padding:10px 12px; vertical-align:top; color:var(--ink-2); }
.acttable td b{ display:block; color:var(--an-navy-ink); font-size:12px; margin-bottom:3px; }
.acttable td small{ display:block; color:var(--ink-3); line-height:1.35; }
.acttable code{ font-family:var(--f-mono); font-size:10.5px; color:var(--an-navy); background:var(--surface-2); border:1px solid var(--line); padding:2px 5px; border-radius:5px; word-break:break-all; }
.actempty{ text-align:center!important; color:var(--ink-3)!important; padding:26px!important; font-style:italic; }
.actstatus{ display:inline-flex; border-radius:999px; padding:4px 8px; font-family:var(--f-mono); font-size:9.5px; font-weight:800; letter-spacing:0.05em; border:1px solid var(--line); background:var(--surface-2); color:var(--ink-2); }
.actstatus.open{ background:#E4F3E5; border-color:#BFE1C1; color:#1F6B25; }
.actstatus.scheduled{ background:#E2EFF8; border-color:#C7DFF0; color:#0C447C; }
.actstatus.closed{ background:#EAE3D5; border-color:#D7CBBE; color:#4A413A; }
.actstatus.cancelled{ background:#FBE6E3; border-color:#F1B8B1; color:#8E2B20; }
.actrow-actions{ display:flex; flex-wrap:wrap; gap:6px; min-width:155px; }
.actrow-actions button{ border:1px solid var(--line-2); background:#fff; color:var(--an-navy); border-radius:7px; padding:5px 8px; font-size:11px; cursor:pointer; }
.actrow-actions button:disabled{ opacity:.5; cursor:not-allowed; }


.public-payload-box{ margin:14px 0; border:1px solid #C7DFF0; background:#F3F8FC; border-radius:13px; padding:13px; }
.public-payload-head{ display:flex; justify-content:space-between; gap:10px; align-items:flex-start; margin-bottom:10px; }
.public-payload-head b{ color:var(--an-navy-ink); font-size:13px; }
.public-payload-head span{ color:var(--ink-3); font-size:11.5px; line-height:1.35; text-align:right; }
.ops-actions.compact{ margin:0; }
.public-payload-result{ margin-top:10px; background:#fff; border:1px solid var(--line); border-radius:10px; overflow:hidden; }
.public-payload-result>div{ display:flex; justify-content:space-between; gap:10px; padding:10px 12px; border-bottom:1px solid var(--line); }
.public-payload-result b{ color:var(--an-navy-ink); font-family:var(--f-mono); font-size:11px; }
.public-payload-result span{ color:var(--ink-3); font-size:11px; }
.public-payload-result pre{ margin:0; padding:10px 12px; max-height:150px; overflow:auto; background:#0d1b2e; color:#cfe2ff; font-family:var(--f-mono); font-size:10.5px; line-height:1.55; }



.ops-signalbox{ margin-top:14px; background:#fff; border:1px solid var(--line); border-radius:12px; overflow:hidden; }
.signal-filterline label:first-child{ min-width:210px; }
.signal-filterline label:nth-child(5){ min-width:230px; }
.signal-wrap{ max-height:440px; }
.signal-table pre{ margin:0; max-width:320px; max-height:86px; overflow:auto; white-space:pre-wrap; word-break:break-word; background:#0d1b2e; color:#cfe2ff; border-radius:8px; padding:8px; font-family:var(--f-mono); font-size:10px; line-height:1.45; }
.signal-table .actstatus.sig-critical{ background:#FBE6E3; border-color:#E89B91; color:#8E2B20; }
.signal-table .actstatus.sig-high{ background:#FBF1D8; border-color:#EAD9A8; color:#7B5600; }
.signal-table .actstatus.sig-medium{ background:#EEE8F7; border-color:#D9CDEE; color:#5B3F91; }
.signal-table .actstatus.sig-low{ background:#E2EFF8; border-color:#C7DFF0; color:#0C447C; }
.signal-kpis{ border-top:1px solid var(--line); }


.ops-auditbox{ margin-top:14px; background:#fff; border:1px solid var(--line); border-radius:12px; overflow:hidden; }
.audit-filterline label:first-child{ min-width:210px; }
.audit-filterline label:nth-child(4){ min-width:210px; }
.audit-wrap{ max-height:420px; }
.audit-table td{ vertical-align:top; }
.audit-table pre{ margin:0; max-width:420px; max-height:92px; overflow:auto; white-space:pre-wrap; word-break:break-word; background:#0d1b2e; color:#cfe2ff; border-radius:8px; padding:8px; font-family:var(--f-mono); font-size:10px; line-height:1.45; }
.audit-table code{ display:block; margin-top:4px; width:max-content; max-width:220px; overflow:hidden; text-overflow:ellipsis; }
.audit-kpis{ border-top:1px solid var(--line); }
.actstatus.attempt_draft_saved,.actstatus.attempt_submitted,.actstatus.attempt_started{ background:#E2EFF8; border-color:#C7DFF0; color:#0C447C; }
.actstatus.review_closed,.actstatus.review_draft_saved,.actstatus.review_draft_created,.actstatus.review_read{ background:#FBF1D8; border-color:#EAD9A8; color:#7B5600; }
.actstatus.review_pushed_to_notas{ background:#E4F3E5; border-color:#BFE1C1; color:#1F6B25; }
.actstatus.audit_trail_read{ background:#F2EBF7; border-color:#DACBE7; color:#56356F; }

/* F49 QA readiness checklist */
.ops-readiness{margin:16px 0;padding:14px;border:1px solid rgba(15,23,42,.12);border-radius:18px;background:rgba(255,251,235,.78)}
.readiness-kpis span{min-width:130px}
.readiness-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:12px}
.readiness-card{background:#fff;border:1px solid rgba(15,23,42,.10);border-radius:16px;padding:12px;min-height:132px;max-height:360px;overflow:auto}
.readiness-card h4{margin:0 0 10px;font-size:13px;color:#0f172a}
.readiness-wrap{margin-top:12px;max-height:390px;background:#fff;border:1px solid rgba(15,23,42,.10);border-radius:14px}
.readiness-table td{vertical-align:top}.readiness-table small{line-height:1.45}.actstatus.qa-fail{background:#fee2e2;border-color:#fecaca;color:#991b1b}.actstatus.qa-warn{background:#ffedd5;border-color:#fed7aa;color:#9a3412}.actstatus.qa-manual{background:#e0f2fe;border-color:#bae6fd;color:#075985}.actstatus.qa-pass{background:#dcfce7;border-color:#bbf7d0;color:#166534}.diag-line.manual b{color:#075985}
@media(max-width:900px){.readiness-grid{grid-template-columns:1fr}.readiness-kpis span{min-width:100%}}

/* F48 diagnostic center + F47 signals completion */
.ops-diagnostic,.ops-signals{margin:16px 0;padding:14px;border:1px solid rgba(15,23,42,.12);border-radius:18px;background:rgba(248,250,252,.92)}
.diagnostic-kpis span,.signal-kpis span{min-width:120px}
.diag-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:12px}
.diag-card{background:#fff;border:1px solid rgba(15,23,42,.10);border-radius:16px;padding:12px;min-height:120px;max-height:340px;overflow:auto}
.diag-card h4{margin:0 0 10px;font-size:13px;color:#0f172a}
.diag-line{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-top:1px solid rgba(15,23,42,.06);font-size:12px}
.diag-line:first-of-type{border-top:0}.diag-line b{color:#0f172a}.diag-line span{color:#64748b;text-align:right}.diag-line.ok b{color:#166534}.diag-line.warn b,.diag-line.medium b{color:#92400e}.diag-line.high b,.diag-line.critical b{color:#991b1b}.diag-line.low b{color:#0369a1}
.signal-table pre{max-width:360px;white-space:pre-wrap;margin:0;font-size:11px}.actstatus.critical{background:#fee2e2;color:#991b1b}.actstatus.high{background:#ffedd5;color:#9a3412}.actstatus.medium{background:#fef3c7;color:#92400e}.actstatus.low{background:#e0f2fe;color:#075985}
@media(max-width:900px){.diag-grid{grid-template-columns:1fr}.signal-table pre{max-width:220px}}


/* F51 master campus index */
.ops-master{ background:#fff; border:1px solid var(--line); border-radius:16px; padding:16px; box-shadow:var(--sh-1); margin:16px 0; }
.master-grid{ display:grid; grid-template-columns:2fr 1fr 1fr; gap:12px; margin-top:12px; }
.master-card{ border:1px solid var(--line); border-radius:14px; padding:12px; background:var(--surface-2); min-height:120px; }
.master-card h4{ margin:0 0 10px; font-size:13px; color:var(--an-navy-ink); }
.master-line{ display:grid; grid-template-columns:160px 1fr; gap:10px; padding:9px 0; border-top:1px solid var(--line); font-size:12px; }
.master-line:first-of-type{ border-top:0; }
.master-line b{ color:#0f172a; }
.master-line span{ color:#64748b; }
.master-kpis span{ min-width:130px; }
.master-wrap{ margin-top:12px; max-height:420px; }
.master-table th:nth-child(1), .master-table td:nth-child(1){ width:46px; text-align:center; }
@media(max-width:1000px){ .master-grid{ grid-template-columns:1fr; } .master-line{ grid-template-columns:1fr; } }

/* F50 technical closure */
.ops-closure{ background:#fff; border:1px solid var(--line); border-radius:16px; padding:16px; box-shadow:var(--sh-1); margin:16px 0; }
.closure-grid{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px; margin-top:12px; }
.closure-card{ border:1px solid var(--line); border-radius:14px; padding:12px; background:var(--surface-2); min-height:120px; }
.closure-card h4{ margin:0 0 10px; font-size:13px; color:var(--an-navy-ink); }
.closure-wrap{ margin-top:12px; max-height:360px; }
.closure-table th:nth-child(1), .closure-table td:nth-child(1){ width:46px; text-align:center; }
.closure-kpis span{ min-width:130px; }
@media(max-width:900px){ .closure-grid{ grid-template-columns:1fr; } }



/* F95.0 · bandeja docente clara y selector de grupos integrado */
.tch-head-explain{align-items:flex-start;gap:24px}
.tch-help{max-width:650px;margin:8px 0 0;color:var(--ink-3);font-size:12.5px;line-height:1.55}
.tch-groups-panel{padding:14px 16px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);background:#F8FAFE}
.tch-groups-label{font-family:var(--f-mono);font-size:9.5px;letter-spacing:.12em;color:var(--ink-3);font-weight:800;margin-bottom:8px}
.tch-groups-row{display:flex;align-items:stretch;gap:9px;flex-wrap:wrap}
.tch-group-card{min-width:220px;display:flex;flex-direction:column;align-items:flex-start;gap:3px;padding:10px 13px;border:1px solid var(--line);border-radius:11px;background:#fff;color:var(--an-navy-ink);font-family:var(--f-sans);cursor:pointer;text-align:left;transition:.15s ease}
.tch-group-card:hover{border-color:#8AA6C4;box-shadow:0 5px 16px rgba(0,38,82,.08)}
.tch-group-card.active{border:2px solid var(--an-navy);padding:9px 12px;background:#EEF4FB;box-shadow:0 6px 18px rgba(0,38,82,.10)}
.tch-group-card span{font-size:12.5px;font-weight:800}
.tch-group-card small{font-family:var(--f-mono);font-size:9.5px;color:var(--ink-3)}
.tch-refresh{margin-left:auto;align-self:center;padding:10px 15px;border:0;border-radius:10px;background:var(--an-navy);color:#fff;font-family:var(--f-sans);font-size:11.5px;font-weight:800;cursor:pointer}
.tch-refresh:disabled{opacity:.5;cursor:not-allowed}
.tch-group-empty{padding:11px 13px;border:1px dashed var(--line-2);border-radius:10px;color:var(--ink-3);font-size:12px}
.tch-table-wrap{overflow:auto}
.tch-empty-state{display:flex;flex-direction:column;align-items:center;gap:5px;padding:30px 18px;color:var(--ink-3);text-align:center}
.tch-empty-state b{color:var(--an-navy-ink);font-size:14px}
.tch-empty-state span{max-width:560px;font-size:12px;line-height:1.5}
@media(max-width:760px){.tch-head-explain{flex-direction:column}.tch-stats{width:100%;justify-content:flex-start}.tch-group-card{min-width:100%}.tch-refresh{width:100%;margin-left:0}.tch-table{min-width:780px}}


/* F95.0 · revisión docente real y accionable */
.tch-review-open{border:0;border-radius:9px;background:var(--an-navy);color:#fff;padding:8px 11px;font-family:var(--f-sans);font-size:10.5px;font-weight:800;white-space:nowrap;cursor:pointer}
.tch-review-open:hover{filter:brightness(1.08)}
.tch-pill.bucket-submitted_without_review{background:#FBF1D8;color:#7B5600;border-color:#EAD9A8}
.tch-pill.bucket-in_review{background:#E2EFF8;color:#0C447C;border-color:#C7DFF0}
.tch-pill.bucket-closed_not_pushed{background:#EEE8F7;color:#5B3F91;border-color:#D9CDEE}
.tch-review-loading,.tch-review-error{min-height:420px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:30px;text-align:center;color:var(--ink-2)}
.tch-review-loading .exam-boot-spinner{width:28px;height:28px;border:3px solid #DCE7F3;border-top-color:#003B7A;border-radius:50%;animation:examspin .8s linear infinite}
.tch-review-error{border:1px solid #F1B8B1;background:#FFF7F6;border-radius:14px;margin:18px;color:#8E2B20}
.tch-review-error b{font-size:17px}.tch-review-error span{max-width:620px;font-size:12.5px;line-height:1.5}.tch-review-error>div{display:flex;gap:8px}
.tchrev-live{align-items:start}
.rev-live-tag{display:inline-flex;width:max-content;padding:5px 9px;border-radius:999px;background:#E7F1FA;color:#0C4F86;font-family:var(--f-mono);font-size:9px;font-weight:900;letter-spacing:.1em;margin-bottom:10px}
.rev-field{display:flex;flex-direction:column;gap:5px;margin-top:10px}.rev-field>span{font-family:var(--f-mono);font-size:9px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-3)}
.rev-fb.compact{min-height:70px}
.rev-live-ok,.rev-live-err{margin-top:10px;padding:9px 10px;border-radius:9px;font-size:11.5px;line-height:1.45}
.rev-live-ok{background:#E4F3E5;border:1px solid #BFE1C1;color:#1F6B25}.rev-live-err{background:#FBE6E3;border:1px solid #F1B8B1;color:#8E2B20}
.exrev-p:disabled,.exrev-cbtn:disabled,.exrev-c:disabled{cursor:not-allowed;opacity:.65}
@media(max-width:760px){.tch-review-open{width:100%}.tchrev-live{display:block}.tchrev-live .rev-side{margin-bottom:14px}}

@media print{ .cbar,.cbar-banner,.admbar,.tch-head,.tch-realbox,.rev-side{display:none!important;} .app,.exam-app,.preview-wrap{padding:0!important;margin:0!important;background:#fff!important;} }

body:has(.d1-master),.exapp:has(.d1-master){background:#F4F6FA!important}
/* F111 PR-D1 E4 · Corrección de jerarquía por comparación visual con Claude C */
.d1-master{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px;align-items:start}
.d1-header{grid-column:1;padding:3px 0 0;background:transparent!important;border:0!important;border-radius:0!important;min-width:0;box-shadow:none!important}
.d1-header .d1-kicker{color:#8B1A2E!important}
.d1-header h1{font-size:29px;color:#001E47!important;margin:6px 0 3px}
.d1-header p{color:#566984!important;font-size:12px}
.d1-tabs{grid-column:2;margin:8px 0 0;padding:4px;border:1px solid #DCE2EC;border-radius:12px;gap:3px;align-self:center;background:#fff}
.d1-tab{font-size:11.5px;border-radius:9px;padding:11px 13px;color:#364F76}
.d1-tab.active{background:#002F6C;color:#fff}
.d1-tab.active:after{display:none}
.d1-upcoming{grid-column:1/-1;margin-top:2px;padding:15px 18px;border:1px solid #DCE2EC;background:#fff}
.d1-upcoming .d1-section-heading{margin-bottom:7px}
.d1-upcoming .d1-upcoming-status{padding:8px 10px;background:#F4F6FA;border-radius:7px}
.d1-upcoming .d1-calendar-note{margin-top:6px}
.d1-workspace,.d1-catalog-section,.d1-ops,.d1-tech{grid-column:1/-1}
.d1-workspace{grid-template-columns:minmax(0,1fr) 330px;gap:17px}
.d1-matrix{grid-template-columns:147px repeat(4,minmax(112px,1fr))}
.d1-matrix-card{padding:19px}
.d1-matrix-choice{min-height:65px}
.d1-inspector{position:static;border-top:4px solid #E5A823}
.d1-inspector .d1-detail-grid div{padding:9px}
.d1-master .d1-swipe-hint{display:none}
.d1-cbar{background:#fff!important;color:#002F6C!important;box-shadow:0 2px 12px rgba(0,30,71,.05)!important;border-bottom:1px solid #DCE2EC}
.d1-cbar .cbar-t{color:#002F6C}
.d1-cbar .cbar-s{color:#526780;opacity:1}
.d1-cbar .d1-cbar-row{min-height:56px}
.d1-cbar .d1-cbar-control{color:#002F6C;border-color:#CAD7E9}
.d1-cbar .d1-cbar-control.warning{background:#8B1A2E;color:#fff}
@media(max-width:1000px){
 .d1-master{display:flex;flex-direction:column;gap:15px}
 .d1-master>*{width:100%;min-width:0}
 .d1-header{padding-top:4px}
 .d1-tabs{align-self:stretch;margin:0;justify-content:space-between}
 .d1-upcoming{margin:0}
 .d1-workspace{grid-template-columns:minmax(0,1fr)}
 .d1-inspector{position:static}
}
@media(max-width:500px){
 .d1-header h1{font-size:25px}
 .d1-header p{line-height:1.55}
 .d1-tabs{overflow-x:auto;gap:2px}
 .d1-tab{padding:11px 9px;font-size:10.7px;white-space:nowrap}
 .d1-upcoming{padding:12px}
 .d1-upcoming .d1-section-heading{align-items:flex-start}
 .d1-master .d1-swipe-hint{display:flex;justify-content:space-between;gap:8px;align-items:center;margin:5px 0 11px;padding:7px 9px;background:#EAF0F7;border-radius:8px;color:#234A80;font-weight:700;font-size:10px}
 .d1-matrix{min-width:620px}
 .d1-matrix-scroll{scrollbar-width:thin;scrollbar-color:#6686B2 #E5ECF5;border-right:3px solid #C8D7EB;padding-bottom:6px}
 .d1-matrix-card{overflow:hidden}
 .d1-matrix-choice{min-height:67px}
 .d1-inspector h2{font-size:19px}
}


/* F111 REVIEW WORKSPACE: independent document scroll, fixed grading sidebar. */
.tchrev-live{grid-template-columns:minmax(238px,292px) minmax(0,1fr);gap:14px;align-items:stretch;min-height:0}
.tchrev-live .rev-side{top:0;position:relative;min-width:0;min-height:0;gap:8px;padding:12px;overflow:auto;overscroll-behavior:contain;box-sizing:border-box}
.tchrev-live .rev-stud h3{font-size:14px;line-height:1.35;margin:0 0 3px;overflow-wrap:anywhere}
.tchrev-live .rev-meta{padding:3px 0;font-size:11px}.rev-details{font-size:11px;color:#43546b}.rev-details summary{cursor:pointer;font-weight:700;padding:3px 0}
.tchrev-live .rev-score{background:#e9f1fb;padding:9px 5px;color:#0b3567}.tchrev-live .rev-score-num{font-size:38px}.rev-score-num small{font-size:16px;font-weight:600}.tchrev-live .rev-score-lbl{font-size:10px}
.rev-overview{display:grid;grid-template-columns:1fr 1fr;gap:5px;padding:0;background:transparent;border:0}.rev-stat{padding:6px 8px;border:1px solid;border-radius:8px;display:flex;flex-direction:column;gap:1px;line-height:1.15}.rev-stat b{font-size:20px}.rev-stat span{font-size:10px;font-weight:600}.rev-stat-ok{background:#e8f6eb;border-color:#b4dabb;color:#17633a}.rev-stat-bad{background:#fcebe8;border-color:#efb4aa;color:#a12621}.rev-stat-warn{background:#fff1c9;border-color:#e9cb68;color:#765200}.rev-stat-partial{background:#eff2f6;border-color:#cdd7e2;color:#40546d}
.rev-stat{font-family:inherit;text-align:left;cursor:pointer}.rev-stat:disabled{cursor:default;opacity:.65}.rev-stat[aria-pressed=true]{outline:2px solid #174168;outline-offset:1px}.rev-stat:focus-visible,.rev-nav-controls button:focus-visible{outline:2px solid #174168;outline-offset:2px}.rev-nav-controls{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:5px;align-items:center;margin:5px 0}.rev-nav-controls button{font:inherit;font-weight:800;padding:7px 9px;border:1px solid #cbd5e1;border-radius:6px;background:#fff;color:#193858;cursor:pointer}.rev-nav-controls button:disabled{opacity:.5;cursor:default}.rev-nav-controls span{font-size:11px;font-weight:700;text-align:center;overflow-wrap:anywhere}.rev-next{width:100%;background:#f6cd42;color:#193858;border:1px solid #cfac36;border-radius:8px;padding:8px 6px;font-weight:800;font-size:11px;cursor:pointer}.rev-next:disabled{background:#e7f5eb;border-color:#b4dabb;color:#17633a;cursor:default}.rev-pending-ids{display:flex;gap:4px;flex-wrap:wrap;max-height:55px;overflow:auto;margin-top:5px}.rev-pending-ids button{border:1px solid #e9cb68;border-radius:5px;background:#fff5d6;color:#765200;padding:4px 6px;font-weight:700;font-size:10px;cursor:pointer}
.tchrev-live .rev-field{margin-top:0;gap:4px}.tchrev-live .rev-field>span{font-size:10px;letter-spacing:0;text-transform:none}.tchrev-live .rev-fb{min-height:72px;height:85px;box-sizing:border-box;resize:vertical}.tchrev-live .btn-close{padding:10px;flex-shrink:0}.tchrev-live .btn-close:disabled{opacity:.58}.tchrev-live .rev-main{min-height:0;min-width:0;overflow:auto;overscroll-behavior:contain;padding:0 4px 10px 0;scrollbar-gutter:stable;scroll-behavior:smooth}
@media(min-width:761px){.exmain:has(.tchrev-live){padding:8px!important;max-width:none!important}.tchrev-live{height:calc(100dvh - 18px);overflow:hidden}.tchrev-live .rev-main{height:100%;box-sizing:border-box}.tchrev-live .rev-side{height:100%}}
@media(max-width:760px){.tchrev-live{display:flex;flex-direction:column}.tchrev-live .rev-main{overflow:visible}.tchrev-live .rev-side{height:auto;overflow:visible;position:static}.rev-pending-ids{max-height:90px}}
@media print{.tchrev-live{display:block;height:auto;overflow:visible}.tchrev-live .rev-main{height:auto;overflow:visible}}
`;
(function(){
  if (!document.getElementById('exam-app-css')) {
    var s = document.createElement('style'); s.id='exam-app-css';
    s.textContent = window.EXAM_APP_CSS; document.head.appendChild(s);
  }
})();

// ===== examenes_data.jsx =====

/* global React */
// ──────────────────────────────────────────────────────────────────────────
// examenes_data.jsx — EXAM-MASTER-SKILL-001
// Catálogo maestro (16 entradas), tema por nivel, y contenido real oficial:
// I2/I1/B2/B1 Test 1/2 A/B completos.
// Las 16 entradas del catálogo tienen contenido real/oficial.
//
// REGLA DE NIVEL (el libro manda sobre el título escrito):
//   Interchange Intro → B1 · Básico I    · amarillo/dorado
//   Interchange 1     → B2 · Básico II    · rojo
//   Interchange 2     → I1 · Intermedio I · azul
//   Interchange 3     → I2 · Intermedio II· verde
// El material original dice por error "Intermediate I"; el campus lo corrige.
// Fuente de verdad del contenido: Word/PDF de Cambridge (no inventar).
// ──────────────────────────────────────────────────────────────────────────

// ── Tema oficial por nivel ────────────────────────────────────────────────
const NIVEL_TEMA = {
  B1: { code:'B1', nombre:'Básico I',     libro:'Interchange Intro', color:'#E5A823', ink:'#7B5600', soft:'#FBF1D8' },
  B2: { code:'B2', nombre:'Básico II',    libro:'Interchange 1',     color:'#E8372A', ink:'#8E1A12', soft:'#FCE6E4' },
  I1: { code:'I1', nombre:'Intermedio I', libro:'Interchange 2',     color:'#2B7FC1', ink:'#16456E', soft:'#E2EFF8' },
  I2: { code:'I2', nombre:'Intermedio II',libro:'Interchange 3',     color:'#4CAF50', ink:'#1F6B25', soft:'#E4F3E5' },
};

// ── Catálogo maestro: 4 niveles × (Test 1 L18 / Test 2 L32) × (A / B) = 16 ──
// id: NIVEL_WRITTEN_Lxx_TESTn_OPCION  (formato oficial del spec)
function buildCatalogo() {
  const niveles = ['B1','B2','I1','I2'];
  const tests = [
    { test:'TEST1', n:'Prueba 1', leccion:18, units:'Unidades 1–8',  unitsEn:'Units 1–8'  },
    { test:'TEST2', n:'Prueba 2', leccion:32, units:'Unidades 9–16', unitsEn:'Units 9–16' },
  ];
  const out = [];
  niveles.forEach(nv => {
    const t = NIVEL_TEMA[nv];
    tests.forEach(ts => {
      ['A','B'].forEach(op => {
        // Exámenes oficiales en esta ronda:
        // I2/I1/B2/B1 Opción A/B (Test 1/2).
        const esReal = (
          ((nv==='I2' || nv==='I1') && op==='A' && (ts.test==='TEST1' || ts.test==='TEST2')) ||
          (nv==='B2' && op==='A' && (ts.test==='TEST1' || ts.test==='TEST2')) ||
          (nv==='B1' && op==='A' && (ts.test==='TEST1' || ts.test==='TEST2')) ||
          (nv==='B1' && op==='B' && (ts.test==='TEST1' || ts.test==='TEST2')) ||
          (nv==='B2' && op==='B' && (ts.test==='TEST1' || ts.test==='TEST2')) ||
          (nv==='I1' && op==='B' && (ts.test==='TEST1' || ts.test==='TEST2')) ||
          (nv==='I2' && op==='B' && (ts.test==='TEST1' || ts.test==='TEST2'))
        );
        const libroCode = nv==='I2' ? 'ic5_l3' : nv==='I1' ? 'ic5_l2' : nv==='B2' ? 'ic5_l1' : 'ic5_intro';
        const pdfBase = libroCode + (ts.test==='TEST1' ? '_t1to8' : '_t9to16') + op.toLowerCase();
        const fuente = esReal
          ? `${pdfBase}.pdf · ${t.libro} (referencia interna)`
          : '—';
        out.push({
          id: `${nv}_WRITTEN_${ts.leccion === 18 ? 'L18' : 'L32'}_${ts.test}_${op}`,
          nivel: nv,
          nombre_nivel: t.nombre,
          libro: t.libro,
          test: ts.n,
          units: ts.units,           // nombre académico visible
          units_en: ts.unitsEn,      // referencia interna del material
          leccion: ts.leccion,
          tipo: 'escrita',
          opcion: op,                // Opción A/B del EXAMEN (reposición/anti-trampa)
          opcion_label: op === 'A' ? 'Opción A · Principal del grupo' : 'Opción B · Reposición / ausente',
          puntos_totales: esReal ? 50 : null,
          // Marcas oficiales: solo los exámenes con contenido real verificado.
          contenido_real: esReal,
          oficial: esReal,
          // La ponderación NO es fija: depende del plan del estudiante.
          //   CON INA: escrito = 5%   ·   SIN INA: escrito = 15%
          porcentaje: null,
          ponderacion_configurable: true,
          ponderacion_fuente: 'plan_academico',
          ponderacion_por_plan: { con_ina: 5, sin_ina: 15 },
          color_nivel: t.color,
          fuente_original: esReal ? fuente : '—',
          answer_key_fuente: esReal ? 'Incluida (separada del estudiante)' : 'Pendiente',
          audio_script_fuente: esReal ? `${pdfBase}_script.pdf` : 'Pendiente',
          secciones: ts.test==='TEST2' && (nv==='B1' || nv==='I1') ? 10 : 11,
          estado: esReal ? 'real' : 'pendiente',
        });
      });
    });
  });
  return out;
}
const CATALOGO = buildCatalogo();

// R29: ni preguntas, ni respuestas de muestra, ni audios en este archivo público.
// Memoria de la sesión: se llena con lo que entrega el servidor.
const EXAMS = {};

Object.assign(window, {
  NIVEL_TEMA, CATALOGO, EXAMS,
  PONDERACION_MODELO, ponderacionTexto,
});

// ── Modelo oficial de ponderación por plan (CON INA / SIN INA) ────────────
// Referencia para administración. La ponderación define cuánto pesa cada
// evaluación dentro del nivel; el plan del estudiante decide la columna.
function PONDERACION_MODELO() {
  return [
    { item:'Lección 9 · Oral',                con_ina:15, sin_ina:15 },
    { item:'Lección 17 · Oral',               con_ina:15, sin_ina:15 },
    { item:'Lección 18 · Escrito (Prueba 1)', con_ina:5,  sin_ina:15 },
    { item:'Lección 25 · Oral',               con_ina:15, sin_ina:15 },
    { item:'Lección 31 · Oral',               con_ina:15, sin_ina:15 },
    { item:'Lección 32 · Escrito (Prueba 2)', con_ina:5,  sin_ina:15 },
    { item:'Social Skill · Participación L1–32', con_ina:10, sin_ina:10 },
    { item:'Club I CAN · Asistencia L1–16',   con_ina:20, sin_ina:0 },
  ];
}

// Texto de ponderación según plan: 'ambos' | 'con_ina' | 'sin_ina'
function ponderacionTexto(pp, plan) {
  if (!pp) return '';
  if (plan === 'con_ina') return `Valor del examen: ${pp.con_ina}% de la nota final (CON INA)`;
  if (plan === 'sin_ina') return `Valor del examen: ${pp.sin_ina}% de la nota final (SIN INA)`;
  return `Valor según plan académico: ${pp.con_ina}% CON INA / ${pp.sin_ina}% SIN INA`;
}

// ===== examenes_render.jsx =====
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
function f112ReviewStep(rows,category,currentId,direction){
  const eligible=rows.filter(x=>x.state===category);
  if(!eligible.length)return null;
  const current=rows.findIndex(x=>x.id===currentId);
  if(current<0)return direction<0?eligible[eligible.length-1].id:eligible[0].id;
  const candidates=eligible.filter(x=>direction<0?rows.indexOf(x)<current:rows.indexOf(x)>current);
  return direction<0?(candidates[candidates.length-1]||eligible[eligible.length-1]).id:(candidates[0]||eligible[0]).id;
}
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

// ===== examenes_modes.jsx =====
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
  const [reviewNav,setReviewNav]=useState({category:'review',id:''});
  const navRef=React.useRef({category:'review',id:''});
  const [navError,setNavError]=useState('');
  useEffect(()=>{const reset={category:'review',id:''};navRef.current=reset;setReviewNav(reset);setNavError('');},[attemptId]);
  const jumpTo=(id,category='review')=>{
    if(!id)return;
    const el=Array.from(mainRef.current?.querySelectorAll('[data-review-id]')||[]).find(x=>x.dataset.reviewId===id);
    if(!el){setNavError('No se encontró la pregunta '+id+' en esta vista.');return;}
    const next={category,id};navRef.current=next;setReviewNav(next);setNavError('');
    el.scrollIntoView({block:'center',inline:'nearest',behavior:'smooth'});
    el.focus({preventScroll:true});
  };
  const stepReview=(category,direction=1)=>{
    const old=navRef.current;
    jumpTo(f112ReviewStep(effectiveRows,category,old.category===category?old.id:'',direction),category);
  };
  const navRows=effectiveRows.filter(x=>x.state===reviewNav.category);
  const navIndex=navRows.findIndex(x=>x.id===reviewNav.id);
  const navNames={ok:'Correctas',bad:'Incorrectas / vacías',review:'Por revisar',partial:'Medio punto'};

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
          <div className="rev-score-lbl">{closed?'Nota final':unresolved.length?'Nota provisional':'Nota lista para enviar'} · {finalPoints}/{all.length} pts</div>
        </div>
        <div className="rev-prelim rev-overview" aria-label="Estado de corrección">
          <button type="button" className="rev-stat rev-stat-ok" aria-pressed={reviewNav.category==='ok'} disabled={!correctCount} onClick={()=>stepReview('ok')}><b>{correctCount}</b><span>Correctas</span></button>
          <button type="button" className="rev-stat rev-stat-bad" aria-pressed={reviewNav.category==='bad'} disabled={!incorrectCount} onClick={()=>stepReview('bad')}><b>{incorrectCount}</b><span>Incorrectas / vacías</span></button>
          <button type="button" className="rev-stat rev-stat-warn" aria-pressed={reviewNav.category==='review'} disabled={!unresolved.length} onClick={()=>stepReview('review')}><b>{unresolved.length}</b><span>Por revisar</span></button>
          <button type="button" className="rev-stat rev-stat-partial" aria-pressed={reviewNav.category==='partial'} disabled={!partialCount} onClick={()=>stepReview('partial')}><b>{partialCount}</b><span>Medio punto</span></button>
        </div>
        <div className="rev-pending-nav">
          <button type="button" className="rev-next" disabled={!unresolved.length} onClick={()=>stepReview('review')}>{unresolved.length?'Ir a la siguiente pendiente ('+unresolved.length+')':'Sin pendientes'}</button>
          <div className="rev-nav-controls" aria-label="Navegación de preguntas"><button type="button" disabled={!navRows.length} onClick={()=>stepReview(reviewNav.category,-1)} aria-label="Pregunta anterior">←</button><span role="status">{navNames[reviewNav.category]} · {navIndex>=0?navIndex+1:0}/{navRows.length}{navIndex>=0?' · '+reviewNav.id:''}</span><button type="button" disabled={!navRows.length} onClick={()=>stepReview(reviewNav.category,1)} aria-label="Pregunta siguiente">→</button></div>
          {navError&&<div role="status" className="rev-live-err">{navError}</div>}
          {unresolved.length>0&&<div className="rev-pending-ids" aria-label="Preguntas pendientes">{unresolved.map(x=><button type="button" key={x.id} onClick={()=>jumpTo(x.id,'review')}>{x.id}</button>)}</div>}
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

// ===== examenes_app.jsx =====
// CAMPUS_F95_1_20260621_PAYLOAD_PUBLICO_MATCHING_SEGURO
// CALGRUPO_F51_20260617_INDICE_MAESTRO_CAMPUS_APP
// CALGRUPO_F50_20260617_CIERRE_TECNICO_EXAMENES_APP
// CALGRUPO_F49_20260617_CHECKLIST_QA_FINAL_EXAMENES_APP
// CALGRUPO_F48_20260617_CENTRO_DIAGNOSTICO_EXAMENES_APP
/* global React, ReactDOM, NIVEL_TEMA, StudentMode, TeacherMode, AdminMode, ExamShell */
// examenes_app.jsx — shell + barra de control (auditoría / tweaks)
// F95.0: no destructurar hooks en el ámbito global. examenes_modes.jsx ya
// declara esos nombres y los scripts clásicos comparten el mismo entorno léxico.

const VIEWS = [
  { k:'student', t:'Estudiante' },
  { k:'teacher', t:'Profesor' },
  { k:'teacher_preview', t:'Modelo docente' },
  { k:'admin',   t:'Administrador' },
  { k:'preview', t:'Preview' },
];

const VIEW_TITLES = VIEWS.reduce((m, v) => Object.assign(m, { [v.k]: v.t }), {});

function normalizeRole(rol) {
  const r = String(rol || '').trim().toLowerCase();
  if (r === 'superadmin' || r === 'admin') return 'admin';
  if (r === 'teacher') return 'teacher';
  if (r === 'student') return 'student';
  return '';
}

function getCampusParentSession() {
  try {
    if (!window.parent || window.parent === window) return null;
    if (typeof window.parent.getSesion !== 'function') return null;
    return window.parent.getSesion();
  } catch (_) {
    return null;
  }
}

function readRequestedView() {
  try {
    const params = new URLSearchParams(window.location.search || '');
    const raw = String(params.get('view') || '').trim().toLowerCase();
    return VIEWS.some(v => v.k === raw) ? raw : '';
  } catch (_) {
    return '';
  }
}

function readTeacherPreviewParams() {
  try {
    const p = new URLSearchParams(window.location.search || '');
    return {
      nivel: normalizeExamNivel(p.get('nivel')) || 'B1',
      test: normalizeExamTest(p.get('test')) || 'TEST1',
      opcion: normalizeExamOpcion(p.get('opcion')) || 'A',
      plan: normalizeExamPlan(p.get('plan')) || 'con_ina',
      grupo: String(p.get('grupo') || '').trim(),
    };
  } catch (_) {
    return { nivel:'B1', test:'TEST1', opcion:'A', plan:'con_ina', grupo:'' };
  }
}

function normalizeExamNivel(v) {
  const n = String(v || '').trim().toUpperCase();
  return ['B1','B2','I1','I2'].includes(n) ? n : '';
}

function normalizeExamTest(v) {
  const t = String(v || '').trim().toUpperCase();
  if (t === 'TEST1' || t === 'T1' || t === 'L18' || t === '18') return 'TEST1';
  if (t === 'TEST2' || t === 'T2' || t === 'L32' || t === '32') return 'TEST2';
  return '';
}

function normalizeExamOpcion(v) {
  const o = String(v || '').trim().toUpperCase();
  return o === 'A' || o === 'B' ? o : '';
}

function normalizeExamPlan(v) {
  const p = String(v || '').trim().toLowerCase();
  if (p === 'con_ina' || p === 'con ina' || p === 'ina' || p === 'conina') return 'con_ina';
  if (p === 'sin_ina' || p === 'sin ina' || p === 'sinina') return 'sin_ina';
  return '';
}

function resolveStudentAssignment(session) {
  if (!session || typeof session !== 'object') return null;

  // V6: no examen fijo de prueba. El estudiante solo carga contenido si la
  // sesión trae una asignación explícita desde el campus/backend futuro.
  // No se leen nivel/test/opción desde query params para evitar selección manual.
  const src = session.examenAsignado || session.examen_asignado || session.examAssignment || null;
  if (!src || typeof src !== 'object') return null;

  const nivel = normalizeExamNivel(src.nivel || src.level);
  const test = normalizeExamTest(src.test || src.prueba || src.leccion);
  const opcion = normalizeExamOpcion(src.opcion || src.option || src.variante);
  const plan = normalizeExamPlan(src.plan || src.programa || session.programa) || normalizeExamPlan(session.programa);

  if (!nivel || !test || !opcion || !plan) return null;
  return {
    nivel,
    test,
    opcion,
    plan,
    grupo: session.grupoActivo || session.grupo || '',
    codigo: session.codigo || '',
    nombre: session.nombre || '',
  };
}

function buildInitialViewConfig() {
  const requested = readRequestedView();
  const framed = (() => {
    try { return !!window.parent && window.parent !== window; }
    catch (_) { return false; }
  })();

  if (!framed) {
    return {
      authorized: false,
      view: 'blocked',
      role: '',
      requested,
      allowedViews: [],
      controls: false,
      locked: true,
      reason: 'Este módulo solo puede abrirse desde el campus principal.',
    };
  }

  const session = getCampusParentSession();
  const role = normalizeRole(session && session.rol);
  if (!role) {
    return {
      authorized: false,
      view: 'blocked',
      role: '',
      requested,
      allowedViews: [],
      controls: false,
      locked: true,
      reason: 'No se pudo validar una sesión activa del campus.',
    };
  }

  const allowedViewsByRole = {
    admin:   ['admin', 'preview'],
    teacher: ['teacher', 'teacher_preview'],
    student: ['student'],
  };
  const defaultViewByRole = {
    admin: 'admin',
    teacher: 'teacher',
    student: 'student',
  };

  const allowedViews = allowedViewsByRole[role] || [];
  const fallbackView = defaultViewByRole[role] || '';
  const view = requested || fallbackView;

  if (!allowedViews.includes(view)) {
    return {
      authorized: false,
      view: 'blocked',
      role,
      requested: view,
      allowedViews,
      controls: false,
      locked: true,
      reason: `La vista ${VIEW_TITLES[view] || view || 'solicitada'} no está autorizada para este rol.`,
    };
  }

  return {
    authorized: true,
    view,
    role,
    requested: view,
    allowedViews,
    controls: role === 'admin',
    locked: role !== 'admin',
    reason: '',
    studentAssignment: role === 'student' ? resolveStudentAssignment(session) : null,
  };
}

const INITIAL_VIEW_CONFIG = buildInitialViewConfig();


// CALGRUPO_F27_20260617_EXAMENES_ESTUDIANTE_LIVE_BACKEND
// CALGRUPO_F43_20260617_EXAMENES_ESTUDIANTE_QA_AUTOSAVE_TIMER
function examParentApiUrl() {
  try {
    if (window.parent && window.parent !== window && window.parent.APPS_SCRIPT_URL) return window.parent.APPS_SCRIPT_URL;
  } catch (_) {}
  try { return window.APPS_SCRIPT_URL || ''; } catch (_) { return ''; }
}
function examParentToken() {
  try {
    if (window.parent && window.parent !== window && typeof window.parent.getSessionToken === 'function') return window.parent.getSessionToken() || '';
  } catch (_) {}
  try { return window.getSessionToken ? window.getSessionToken() : ''; } catch (_) { return ''; }
}
async function examPostLive(fn, payload = {}) {
  const url = examParentApiUrl();
  if (!url) return { ok:false, error:'apps_script_url_no_disponible', mensaje:'No se encontró la URL del backend del campus.' };
  const token = examParentToken();
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutMs = fn==='examGetPublicExamPayload'&&payload.include_original_listening===true?90000:25000;
  const timeoutId = setTimeout(() => {
    try { if (controller) controller.abort(); } catch (_) {}
  }, timeoutMs);
  try {
    const res = await fetch(`${url}?fn=${encodeURIComponent(fn)}`, {
      method: 'POST',
      headers: { 'Content-Type':'text/plain;charset=utf-8' },
      body: JSON.stringify(Object.assign({ fn, token }, payload || {})),
      signal: controller ? controller.signal : undefined,
      cache: 'no-store',
    });
    const raw = await res.text();
    let data = null;
    try { data = raw ? JSON.parse(raw) : {}; }
    catch (_) {
      return {
        ok:false,
        error:'respuesta_backend_no_json',
        mensaje:`El backend respondió en un formato inválido (HTTP ${res.status}). Volvé a cargar el Campus; si continúa, revisá la implementación de Apps Script.`,
      };
    }
    if (!res.ok && data && data.ok !== false) {
      return Object.assign({}, data, {
        ok:false,
        error:data.error || `http_${res.status}`,
        mensaje:data.mensaje || `El backend respondió con HTTP ${res.status}.`,
      });
    }
    return data;
  } catch (err) {
    if (err && err.name === 'AbortError') {
      return {
        ok:false,
        error:'backend_timeout',
        mensaje:'El backend tardó más de 25 segundos en responder. No se dejó la pantalla congelada: presioná “Actualizar estado”.',
      };
    }
    return {
      ok:false,
      error:'backend_fetch_error',
      mensaje:String(err && err.message ? err.message : 'No se pudo conectar con Apps Script.'),
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
function parseExamAnswersJson(v) {
  if (!v) return {};
  if (typeof v === 'object') return v;
  try { return JSON.parse(String(v || '{}')); } catch (_) { return {}; }
}
function activationToStudentConfig(activation) {
  const a = activation || {};
  const nivel = normalizeExamNivel(a.NIVEL || a.nivel);
  const test = normalizeExamTest(a.TEST_CODE || a.test_code || a.LECCION || a.leccion);
  const opcion = normalizeExamOpcion(a.OPCION || a.opcion);
  const plan = normalizeExamPlan(a.PLAN || a.plan) || 'con_ina';
  return { nivel, test, opcion, plan };
}
function StudentLiveLoading() {
  return (
    <div style={{ maxWidth:620, margin:'72px auto', padding:'30px 32px', borderRadius:18, background:'#fff', border:'1px solid #E2D8C8', boxShadow:'0 18px 60px rgba(0,0,0,0.10)', fontFamily:'Poppins, system-ui, sans-serif', textAlign:'center', color:'#001E47' }}>
      <div style={{ fontSize:11, fontWeight:800, letterSpacing:'0.14em', textTransform:'uppercase', color:'#7A1E2C', marginBottom:12 }}>Consultando cronograma</div>
      <h2 style={{ margin:'0 0 8px', fontSize:26 }}>Buscando examen disponible…</h2>
      <p style={{ color:'#5A6472', fontSize:14 }}>El sistema valida tu grupo, nivel y la apertura oficial del examen.</p>
    </div>
  );
}
function StudentLiveStatusCard({ title, badge='Examen no disponible', children, tone='gold', onRefresh }) {
  const bg = tone === 'red' ? '#F7E8E9' : tone === 'blue' ? '#E2EFF8' : '#FFF5D6';
  const ink = tone === 'red' ? '#7A1E2C' : tone === 'blue' ? '#0C447C' : '#7A4A00';
  return (
    <div style={{ maxWidth:660, margin:'72px auto', padding:'30px 32px', borderRadius:18, background:'#fff', border:'1px solid #E2D8C8', boxShadow:'0 18px 60px rgba(0,0,0,0.10)', fontFamily:'Poppins, system-ui, sans-serif', textAlign:'center', color:'#001E47' }}>
      <div style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'5px 12px', borderRadius:999, background:bg, color:ink, fontSize:11, fontWeight:800, letterSpacing:'0.14em', textTransform:'uppercase', marginBottom:14 }}>{badge}</div>
      <h2 style={{ margin:'0 0 8px', fontSize:26, letterSpacing:'-0.03em' }}>{title}</h2>
      <div style={{ margin:'0 auto 18px', maxWidth:530, color:'#5A6472', fontSize:14, lineHeight:1.55 }}>{children}</div>
      {onRefresh && <button className="btn-primary" onClick={onRefresh}>Actualizar estado</button>}
    </div>
  );
}
// F111 PR-D2 E1 · contrato estricto para el payload oficial del estudiante.
// No revela claves; el servidor mantiene la autorización, asignación y calificación.
const F111_EX04_FORBIDDEN_PUBLIC_KEYS = new Set([
  'correct','accepted','answer','answers','answerkey','answerkeys','key',
  'audioscript','transcript','solution','solutions','markscheme',
  'privatekey','secret','gradingkey','teacherkey','correctanswer','u','htmlkey','incorrectindex','privatepositions','expectedwordindex'
]);
function f111ExamPublicContractSafe(publicExam, activation) {
  if (!publicExam || typeof publicExam !== 'object' || Array.isArray(publicExam)) return false;
  const id = String(activation && activation.EXAM_ID || '').trim().toUpperCase();
  const payloadId = String(publicExam.exam_id || publicExam.id || '').trim().toUpperCase();
  if (!id || !payloadId || payloadId !== id) return false;
  if (publicExam.id && publicExam.exam_id && String(publicExam.id).trim().toUpperCase() !== String(publicExam.exam_id).trim().toUpperCase()) return false;
  if (publicExam.payload_scope !== 'student_public_no_keys' || publicExam.public_payload_version !== 'V10H') return false;
  const contentVersion=publicExam.item_schema_version||'', pinnedVersion=activation?.CONTENT_VERSION||'';
  if((contentVersion||pinnedVersion)&&(contentVersion!=='F111_WRITTEN_V2'||pinnedVersion!==contentVersion))return false;
  if (!Array.isArray(publicExam.sections) || !publicExam.sections.length) return false;
  const visited = new WeakSet();
  const scan = value => {
    if (!value || typeof value !== 'object') return true;
    if (visited.has(value)) return false;
    visited.add(value);
    if (Array.isArray(value)) return value.every(scan);
    return Object.keys(value).every(k => {
      const normalized = k.toLowerCase().replace(/[\s_-]/g, '');
      return !F111_EX04_FORBIDDEN_PUBLIC_KEYS.has(normalized) && scan(value[k]);
    });
  };
  return scan(publicExam);
}

// V2 re-read uses the student-authorized route, never examGetAttempt.
async function f111WrittenV2RecoverStarted(post, activation, expectedAttemptId, ses){
  if(!activation||activation.CONTENT_VERSION!=='F111_WRITTEN_V2'||!expectedAttemptId||!ses?.codigo)return null;
  let panel;try{panel=await post('examGetStudentLivePanel',{activation_id:activation.ACTIVATION_ID,cod_grupo_hint:activation.COD_GRUPO,nivel_hint:activation.NIVEL,codigo_hint:ses.codigo,client_meta:{source:'f111_written_v2_resume_readback'}});}catch(_){return null;}
  const a=panel?.activation,t=panel?.current_attempt;
  if(!panel?.ok||panel.assigned!==true||!a||!t||!f111ExamPublicContractSafe(panel.public_exam,a)||a.ACTIVATION_ID!==activation.ACTIVATION_ID||a.CONTENT_VERSION!==activation.CONTENT_VERSION||a.EXAM_ID!==activation.EXAM_ID||a.COD_GRUPO!==activation.COD_GRUPO||a.NIVEL!==activation.NIVEL||a.PLAN!==activation.PLAN||t.ATTEMPT_ID!==expectedAttemptId||t.ACTIVATION_ID!==a.ACTIVATION_ID||t.CONTENT_VERSION!==a.CONTENT_VERSION||t.EXAM_ID!==a.EXAM_ID||t.COD_GRUPO!==a.COD_GRUPO||t.NIVEL!==a.NIVEL||String(t.CODIGO)!==String(ses.codigo)||String(t.STATUS).toUpperCase()!=='STARTED')return null;
  let answers;try{answers=typeof t.ANSWERS_JSON==='string'?JSON.parse(t.ANSWERS_JSON):t.ANSWERS_JSON;}catch(_){return null;}
  if(!answers||typeof answers!=='object'||Array.isArray(answers))return null;
  return {attempt:t,answers};
}

function r57ReadExactRequest(search){
  const p=new URLSearchParams(search||'');if(!p.has('r57'))return null;
  const id=p.get('r57')||'',group=p.get('rg')||'',level=p.get('rn')||'',lesson=Number(p.get('rl'));
  if(!/^R57-[A-Za-z0-9_-]{8,100}$/.test(id)||!group||!['B1','B2','I1','I2'].includes(level)||![18,32].includes(lesson))return {invalid:true};
  return {id,group,level,lesson,test:lesson===18?'TEST1':'TEST2',examId:level+'_WRITTEN_L'+lesson+'_'+(lesson===18?'TEST1':'TEST2')+'_B'};
}
function r57ExactResponseSafe(r,q,code,actId){
  const a=r?.activation,p=r?.public_exam;
  if(!q||q.invalid||!code||!a||!p)return false;
  const plan=String(a.PLAN||'');
  return a.REPOSICION_ID===q.id&&String(a.CODIGO_AUTORIZADO)===String(code)&&a.COD_GRUPO===q.group&&a.NIVEL===q.level&&Number(a.LECCION)===q.lesson&&a.TEST_CODE===q.test&&a.TIPO==='REPOSICION'&&a.OPCION==='B'&&a.EXAM_ID===q.examId&&!!a.ACTIVATION_ID&&(!actId||a.ACTIVATION_ID===actId)&&['SIN_INA','CON_INA'].includes(plan)&&p.plan===plan&&Number(p.weight_percent)===(plan==='SIN_INA'?15:5)&&f111ExamPublicContractSafe(p,a);
}
const F111_ORIGINAL_LISTENING_B = {"B1_WRITTEN_L18_TEST1_B":{"name":"ic5_intro_t1_8b_track10.mp3","size":1789449,"sha256":"dc48c3a1beda152e3e24788e114493362cc9471fe50925451f25755dbad91207"},"B1_WRITTEN_L32_TEST2_B":{"name":"ic5_intro_t9_16b_track12.mp3","size":1805725,"sha256":"6459903dcb4a832375e62a8e9d342134cca7355c7e6390cea832ea4edef7b440"},"B2_WRITTEN_L18_TEST1_B":{"name":"ic5_l1_t1_8b_track10.mp3","size":1897469,"sha256":"b3558d1a5eb66b728044a2f7c8831a4230b80e4acb3e36c82d29020e780a867c"},"B2_WRITTEN_L32_TEST2_B":{"name":"ic5_l1_t9_16b_track12.mp3","size":1901851,"sha256":"86605d829079401113ba0c5a0fb1ce659bb89cfd8e7223871172b0448b782e66"},"I1_WRITTEN_L18_TEST1_B":{"name":"ic5_l2_t1_8b_track10.mp3","size":1968473,"sha256":"88cc8cb51a4767c315af195dbd9bdbdf75eb140ae74807450d4fff3f47e56014"},"I1_WRITTEN_L32_TEST2_B":{"name":"ic5_l2_t9_16b_track12.mp3","size":2093998,"sha256":"387e2d6ed11597554054a9dc0992c08462c1e5627d8e2275bb899b8af432d0ec"},"I2_WRITTEN_L18_TEST1_B":{"name":"ic5_l3_t1_8b_track10.mp3","size":2328122,"sha256":"3802e8ffd4e5a7bbe75219d14763b796ae90d206b4afd489ed6742ceb54e9455"},"I2_WRITTEN_L32_TEST2_B":{"name":"ic5_l3_t9_16b_track12.mp3","size":2437672,"sha256":"6593f67460e12624af61ebed15118f4365b99b03cb5cbbd344115a6385487d5d"}};
function f111OriginalListeningSpec(examId){return F111_ORIGINAL_LISTENING_B[String(examId||'').toUpperCase()]||null;}
function f111OriginalListeningBytes(result,id,activationId=''){
  const a=result?.original_listening,s=f111OriginalListeningSpec(id);
  if(!s||result?.ok!==true||result.exam_id!==id||(activationId&&result.activation_id!==activationId)||a?.ok!==true||a.exam_id!==id||a.mime!=='audio/mpeg'||a.nombre!==s.name||a.size!==s.size||a.sha256!==s.sha256||typeof a.base64!=='string'||a.base64.length!==4*Math.ceil(s.size/3))throw Error('audio_no_conciliado');
  const raw=atob(a.base64);if(raw.length!==s.size)throw Error('audio_tamano_invalido');
  return {bytes:Uint8Array.from(raw,c=>c.charCodeAt(0)),meta:a};
}
async function f111FetchOriginalListening(id,activation){
  const spec=f111OriginalListeningSpec(id);if(!spec)throw Error('audio_no_configurado');
  const r=await examPostLive('examGetPublicExamPayload',{exam_id:id,include_original_listening:true,...(activation?{activation_id:activation.ACTIVATION_ID,reposicion_id:activation.REPOSICION_ID||'',cod_grupo:activation.COD_GRUPO,nivel:activation.NIVEL}: {})});
  const {bytes,meta}=f111OriginalListeningBytes(r,id,activation?.ACTIVATION_ID||'');
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');if(hash!==spec.sha256)throw Error('audio_hash_invalido');
  const url=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));
  try{await new Promise((resolve,reject)=>{const player=new Audio(),timer=setTimeout(()=>finish(Error('audio_timeout')),12000);function finish(e){clearTimeout(timer);player.onloadedmetadata=null;player.onerror=null;player.removeAttribute('src');player.load();e?reject(e):resolve();}player.onloadedmetadata=()=>Number.isFinite(player.duration)&&player.duration>0?finish():finish(Error('audio_duracion_invalida'));player.onerror=()=>finish(Error('audio_decode'));player.preload='metadata';player.src=url;});}finally{URL.revokeObjectURL(url);}
  return meta;
}
async function r57OpenDirect(r,exact,code,auto,readAudio,start,readPanel){
  if(!r||r.ok===false||r.assigned!==true)return {panel:r,model:null};
  if(!r57ExactResponseSafe(r,exact,code)||r.availability?.source!=='F111_R57_B6'||r.availability?.reposicion_id!==exact.id||String(r.student?.codigo)!==String(code))throw Error('r57_exact_mismatch');
  const a=r.current_attempt||null,status=String(a?.STATUS||'').toUpperCase();
  if(a&&!['STARTED','SUBMITTED','REVIEWED'].includes(status))throw Error('r57_attempt_status');
  let model=r.public_exam;
  if(!['SUBMITTED','REVIEWED'].includes(status)){const original=await readAudio(r.activation.EXAM_ID,r.activation);model={...model,videos:{},original_listening:original};}
  if(!auto||a)return {panel:r,model};
  const began=await start(r.activation);
  if(began?.ok!==true)throw Error(String(began?.error||'r57_inicio_no_confirmado'));
  if(!r57ExactResponseSafe(began,exact,code,r.activation.ACTIVATION_ID)||!began.attempt_id||!began.started_at)throw Error('r57_inicio_no_conciliado');
  // Re-read the authoritative attempt even after a concurrent start; never reset answers or time.
  const confirmed=await readPanel();
  if(!r57ExactResponseSafe(confirmed,exact,code,r.activation.ACTIVATION_ID)||confirmed.availability?.source!=='F111_R57_B6'||confirmed.availability?.reposicion_id!==exact.id||String(confirmed.student?.codigo)!==String(code)||confirmed.current_attempt?.ATTEMPT_ID!==began.attempt_id||!['STARTED','SUBMITTED','REVIEWED'].includes(String(confirmed.current_attempt?.STATUS||'').toUpperCase())||!confirmed.current_attempt?.STARTED_AT)throw Error('r57_intento_no_confirmado');
  return {panel:confirmed,model:{...confirmed.public_exam,videos:{},original_listening:model.original_listening}};
}
function r57SafeDiagnostic(error){const s=String(error?.message||error?.error||error||'');return /^[a-z0-9_]{1,90}$/i.test(s)?s:'r57_error_no_clasificado';}
// Último guardado al salir: el navegador lo termina de mandar aunque la página ya no esté.
function examPostOnLeave(fn, payload) {
  const url = examParentApiUrl(), token = examParentToken();
  if (!url || !token) return;
  try {
    fetch(`${url}?fn=${encodeURIComponent(fn)}`, { method:'POST', keepalive:true, headers:{ 'Content-Type':'text/plain;charset=utf-8' }, body:JSON.stringify(Object.assign({ fn, token }, payload)) }).catch(() => {});
  } catch (_) {}
}

// Segundos que faltan, con las dos horas puestas por el servidor.
function examServerRemaining(limitMin, startedAt, serverNow) {
  const start = examParseServerMs(startedAt), now = examParseServerMs(serverNow);
  return start && now ? (Number(limitMin) || 90) * 60 - Math.max(0, now - start) / 1000 : null;
}

function StudentLiveExamApp() {
  const exact=React.useMemo(()=>r57ReadExactRequest(window.location.search),[]);
  const direct=React.useMemo(()=>new URLSearchParams(window.location.search).get('inicio')==='1',[]);
  const opening=React.useRef(false);
  const [live, setLive] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const [attemptId, setAttemptId] = React.useState('');
  const [publicExam, setPublicExam] = React.useState(null);
  const [currentAttempt, setCurrentAttempt] = React.useState(null);
  const [remainingSec, setRemainingSec] = React.useState(null);

  const load = React.useCallback(() => {
    if(opening.current)return;opening.current=true;
    setLoading(true); setError('');setPublicExam(null);setLive(null);setAttemptId('');setCurrentAttempt(null);
    const ses = getCampusParentSession() || {};
    if(exact?.invalid){opening.current=false;setError('La referencia de reposición no es válida. Volvé a Reposiciones.');setLoading(false);return;}
    const exactPayload=exact?{reposicion_id:exact.id,cod_grupo:exact.group,nivel:exact.level}:{};
    const readPanel=()=>examPostLive('examGetStudentLivePanel', {
      ...exactPayload,
      cod_grupo_hint: ses.grupoActivo || ses.grupo || ses.cod_grupo || '',
      nivel_hint: ses.nivel_activo || ses.nivel || '',
      codigo_hint: ses.codigo || '',
      client_meta:{ source:'student_iframe_f95_runtime_group_resolution' }
    });
    readPanel().then(r => {
        if (!r || r.ok === false) {
          // CALGRUPO_F52_20260617_EXAMENES_BACKEND_DESFASADO_MSG
          // Compatibilidad: si el backend F27/F43+ aún no está instalado, intenta
          // el endpoint viejo. Si también falla, mostramos un mensaje accionable.
          const errTxt = String((r && (r.error || r.mensaje)) || '').toLowerCase();
          if (!exact && r && (errTxt.includes('desconocid') || errTxt.includes('no reconoc'))) {
            return examPostLive('examGetStudentAssignment', { client_meta:{ source:'student_iframe_f52_fallback_backend_desfasado' } });
          }
          throw r || { error:'respuesta_invalida' };
        }
        return r;
      })
      .then(async r => {
        if (!r || r.ok === false) throw r || { error:'respuesta_invalida' };
        if(exact){
          const result=await r57OpenDirect(r,exact,ses.codigo,direct,f111FetchOriginalListening,a=>examPostLive('examStartAttempt',{...exactPayload,activation_id:a.ACTIVATION_ID,client_meta:{source:'r57_oneclick_explicit'},user_agent:navigator.userAgent}),readPanel);
          const p=result.panel,a=p?.current_attempt||null;setLive(p);setCurrentAttempt(a);setAttemptId(a?.ATTEMPT_ID||'');setPublicExam(result.model);
          if(p?.assigned!==true&&!p?.preparing)console.warn('[R57 acceso]',r57SafeDiagnostic(p?.error));return;
        }
        setLive(r);
        const a = r.current_attempt || null;
        setRemainingSec(a ? examServerRemaining(r.activation && r.activation.TIME_LIMIT_MIN, a.STARTED_AT, r.server_now) : null);
        setCurrentAttempt(a);
        setAttemptId(a && a.ATTEMPT_ID || '');
        let model=r.public_exam||null;
        if(r.assigned===true&&f111OriginalListeningSpec(r.activation?.EXAM_ID)&&!['SUBMITTED','REVIEWED'].includes(String(a?.STATUS||'').toUpperCase())){
          if(!f111ExamPublicContractSafe(model,r.activation))throw Error('audio_exam_contract');
          const original=await f111FetchOriginalListening(r.activation.EXAM_ID,r.activation);model={...model,videos:{},original_listening:original};
        }
        setPublicExam(model);
      })
      .catch(e => {
        if(exact)console.warn('[R57 acceso]',r57SafeDiagnostic(e));
        setError('No se pudo cargar el examen. Actualizá o contactá a la Academia.');
      })
      .finally(() => {opening.current=false;setLoading(false);});
  }, [exact,direct]);
  React.useEffect(() => { load(); }, [load]);
  React.useEffect(() => {
    if (!(live && live.preparing)) return;
    const timer = window.setTimeout(load, 3500);
    return () => window.clearTimeout(timer);
  }, [live && live.preparing, load]);

  const activation = live && live.activation;
  const cfg = activationToStudentConfig(activation || {});
  const initialAnswers = parseExamAnswersJson(currentAttempt && (currentAttempt.ANSWERS_JSON || currentAttempt.answers_json));

  const startAttempt = async () => {
    const ses=getCampusParentSession()||{};
    if(exact&&!r57ExactResponseSafe(live,exact,ses.codigo))return {ok:false,mensaje:'No se pudo confirmar esta reposición.'};
    if(f111OriginalListeningSpec(activation?.EXAM_ID)&&publicExam?.original_listening?.exam_id!==activation.EXAM_ID)return {ok:false,mensaje:'El audio original no está disponible. No se inició el examen.'};
    const r = await examPostLive('examStartAttempt', { ...(exact?{reposicion_id:exact.id,cod_grupo:exact.group,nivel:exact.level}:{}), activation_id: activation && activation.ACTIVATION_ID, client_meta:{ source:'student_iframe_f43_start' }, user_agent: navigator.userAgent });
    if (r && r.ok) {
      if(exact&&!r57ExactResponseSafe(r,exact,ses.codigo,activation.ACTIVATION_ID))return {ok:false,mensaje:'No se pudo confirmar el inicio. Contactá a la Academia.'};
      if(activation?.CONTENT_VERSION&&(!r.activation||r.activation.ACTIVATION_ID!==activation.ACTIVATION_ID||!f111ExamPublicContractSafe(r.public_exam,r.activation)||r.activation.CONTENT_VERSION!==activation.CONTENT_VERSION||r.activation.EXAM_ID!==activation.EXAM_ID||r.activation.COD_GRUPO!==activation.COD_GRUPO||r.activation.NIVEL!==activation.NIVEL||r.activation.PLAN!==activation.PLAN||typeof r.attempt_id!=='string'||!r.attempt_id))return {ok:false,mensaje:'The exam version could not be verified. Contact the Academy.'};
      let recovered=null;
      if(activation?.CONTENT_VERSION&&r.resumed){
        const verified=await f111WrittenV2RecoverStarted(examPostLive,activation,r.attempt_id,ses);
        if(!verified)return {ok:false,mensaje:'Saved answers could not be recovered. Refresh before continuing.'};
        recovered=verified.attempt;
        r.initialAnswers=verified.answers;
      }
      setRemainingSec(examServerRemaining(activation && activation.TIME_LIMIT_MIN, r.started_at, r.server_now));
      setAttemptId(r.attempt_id || '');
      setPublicExam(prev=>r.public_exam?{...r.public_exam,...(prev?.original_listening&&prev.original_listening.exam_id===r.public_exam.exam_id?{videos:{},original_listening:prev.original_listening}:{})}:prev);
      setCurrentAttempt(recovered||{ ATTEMPT_ID:r.attempt_id, CONTENT_VERSION:activation?.CONTENT_VERSION||'', ...(activation?.CONTENT_VERSION?{ACTIVATION_ID:activation.ACTIVATION_ID,EXAM_ID:activation.EXAM_ID,COD_GRUPO:activation.COD_GRUPO,NIVEL:activation.NIVEL}:{}), STATUS:'STARTED', STARTED_AT:r.started_at || r.server_now || '', ANSWERS_JSON:'{}' });
    }
    return r;
  };
  const saveAttempt = async (answers, meta = {}) => {
    const source = meta && meta.source === 'auto' ? 'student_iframe_f95_auto_save' : 'student_iframe_f95_manual_save';
    return await examPostLive('examSaveAttemptDraft', { attempt_id: attemptId, answers, client_meta:{ source, answered:Object.keys(answers || {}).length } });
  };
  const submitAttempt = async (answers, meta = {}) => {
    const autoSubmit = !!(meta && meta.autoSubmit);
    const r = await examPostLive('examSubmitAttempt', {
      attempt_id: attemptId,
      answers,
      time_spent_sec: meta && meta.timeSpentSec != null ? meta.timeSpentSec : '',
      auto_submit: autoSubmit ? 'SI' : 'NO',
      client_meta:{ source:autoSubmit ? 'student_iframe_f43_auto_submit_timeout' : 'student_iframe_f43_submit', answered:Object.keys(answers || {}).length }
    });
    if (r && r.ok) setCurrentAttempt(Object.assign({}, currentAttempt || {}, { STATUS:'SUBMITTED', SUBMITTED_AT:r.server_now || '' }));
    return r;
  };
  const heartbeatAttempt = async () => {
    return await examPostLive('examHeartbeatAttempt', { attempt_id: attemptId, client_meta:{ source:'student_iframe_f43_heartbeat' } });
  };
  const leaveAttempt = answers => examPostOnLeave('examSaveAttemptDraft', { attempt_id: attemptId, answers, client_meta:{ source:'student_iframe_r69_leave', answered:Object.keys(answers || {}).length } });

  if (loading) return exact?<div role="status" style={{padding:30,textAlign:'center',fontWeight:700}}>Abriendo tu examen…</div>:<StudentLiveLoading />;
  if (error) return <StudentLiveStatusCard title="No se pudo abrir exámenes" badge="Error de conexión" tone="red" onRefresh={load}>{error}</StudentLiveStatusCard>;
  if (live && live.enabled === false) return <StudentLiveStatusCard title="Exámenes aún deshabilitados" badge="Configuración pendiente" tone="blue" onRefresh={load}>Examen no disponible.</StudentLiveStatusCard>;
  if (live && live.preparing) return <StudentLiveStatusCard title="Preparando tu examen" badge="Reintento automático" tone="blue" onRefresh={load}>Cargando examen.</StudentLiveStatusCard>;
  if (!live || live.assigned !== true || !activation) {
    const msg = live && (live.mensaje || (live.availability && live.availability.mensaje));
    return <StudentLiveStatusCard title="No hay examen disponible" onRefresh={load}>{msg || 'El escrito aparecerá cuando tu docente lo habilite para tu grupo y nivel.'}</StudentLiveStatusCard>;
  }
  if (!f111ExamPublicContractSafe(publicExam, activation) || (currentAttempt && (String(currentAttempt.CONTENT_VERSION||'')!==String(activation.CONTENT_VERSION||'')||(activation.CONTENT_VERSION&&(currentAttempt.ACTIVATION_ID!==activation.ACTIVATION_ID||currentAttempt.EXAM_ID!==activation.EXAM_ID||currentAttempt.COD_GRUPO!==activation.COD_GRUPO||currentAttempt.NIVEL!==activation.NIVEL))))) {
    return <StudentLiveStatusCard title="Contenido de examen no disponible" badge="Protección de examen" tone="red" onRefresh={load}>
      Contactá a la Academia.
    </StudentLiveStatusCard>;
  }
  return <StudentMode
    shell="premium" density="comfy"
    nivel={cfg.nivel} test={cfg.test} opcion={cfg.opcion} plan={cfg.plan}
    examOverride={publicExam}
    assignment={activation}
    backend={{
      attemptId,
      initialAnswers,
      initialStatus:currentAttempt && currentAttempt.STATUS || '',
      submittedAt:currentAttempt && currentAttempt.SUBMITTED_AT || '',
      onStart:startAttempt,
      onSave:saveAttempt,
      onSubmit:submitAttempt,
      onHeartbeat:heartbeatAttempt,
      onLeave:leaveAttempt,
      remainingSec,
      student:live.student || null,
      activation,
      timeLimitMin:Number(activation && activation.TIME_LIMIT_MIN || 90) || 90,
      startedAt:currentAttempt && currentAttempt.STARTED_AT || ''
    }}
  />;
}

// R29: el examen se pide al servidor con la sesión; nunca viaja en este archivo público.
function useExamModel(id, extra) {
  const [state, setState] = React.useState({ id:'', exam:null, loading:true, error:'' });
  const [attempt, setAttempt] = React.useState(0);
  const key = JSON.stringify(extra || {});
  React.useEffect(() => {
    let alive = true;
    if (!id) { setState({ id:'', exam:null, loading:false, error:'' }); return; }
    if (EXAMS[id]) { setState({ id, exam:EXAMS[id], loading:false, error:'' }); return; }
    setState({ id, exam:null, loading:true, error:'' });
    examPostLive('examGetPublicExamPayload', Object.assign({ exam_id:id }, JSON.parse(key))).then(r => {
      if (!alive) return;
      const exam = r && r.ok === true && r.exam_id === id && r.public_exam && Array.isArray(r.public_exam.sections) ? r.public_exam : null;
      if (exam) EXAMS[id] = exam;
      else console.warn('[R29][modelo]', r && (r.error || r.mensaje) || 'respuesta sin examen');
      setState({ id, exam, loading:false, error:exam ? '' : (/^(no_autorizado|sin_permiso)/.test(String(r && r.error)) ? 'No tenés acceso a este examen desde tu cuenta.' : 'No se pudo cargar el examen. Revisá tu conexión y volvé a intentar.') });
    });
    return () => { alive = false; };
  }, [id, key, attempt]);
  const same = state.id === id;
  return { exam:same ? state.exam : null, loading:!same || state.loading, error:same ? state.error : '', retry:() => setAttempt(n => n + 1) };
}

function TeacherPreviewLiveApp() {
  const cfg = React.useMemo(() => readTeacherPreviewParams(), []);
  const [showKey, setShowKey] = React.useState(false);
  const [scriptSec, setScriptSec] = React.useState(null);
  const model = useExamModel(window.examIdDe(cfg.nivel, cfg.test, cfg.opcion), { plan:cfg.plan, cod_grupo:cfg.grupo || undefined });
  // R32: las respuestas se piden al servidor solo cuando el docente las abre.
  const [keyState, setKeyState] = React.useState({ exam:null, busy:false, error:'' });
  const toggleKey = async () => {
    if (showKey) { setShowKey(false); return; }
    if (keyState.exam) { setShowKey(true); return; }
    setKeyState({ exam:null, busy:true, error:'' });
    const id = window.examIdDe(cfg.nivel, cfg.test, cfg.opcion);
    let r = null;
    try { r = await examPostLive('examGetPublicExamPayload', { exam_id:id, plan:cfg.plan, cod_grupo:cfg.grupo || undefined, include_answers:true }); } catch (_) {}
    if (r && r.ok === true && r.exam_id === id && r.model_exam && Array.isArray(r.model_exam.sections)) {
      setKeyState({ exam:r.model_exam, busy:false, error:'' }); setShowKey(true);
    } else setKeyState({ exam:null, busy:false, error:r && r.mensaje || 'No se pudieron cargar las respuestas. Intentá de nuevo.' });
  };
  const exam = showKey && keyState.exam ? keyState.exam : model.exam;
  // Los IDs públicos del listening para opción B no están certificados.
  // Solo se ocultan en el MODELO; nunca marcar audio B como listo.
  const safeModel = exam && cfg.opcion==='B'?{...exam,videos:{}}:exam;
  const tema = NIVEL_TEMA[cfg.nivel] || NIVEL_TEMA.B1;
  if (model.loading) return <StudentLiveStatusCard title="Cargando el examen" badge="Un momento">Estamos trayendo el modelo desde el Campus.</StudentLiveStatusCard>;
  if (model.error) return <StudentLiveStatusCard title="No se pudo cargar el examen" badge="Reintentar" tone="red" onRefresh={model.retry}>{model.error}</StudentLiveStatusCard>;
  if (!exam) return <StudentLiveStatusCard title="Modelo no disponible" badge="Revisar catálogo" tone="red">No existe contenido para {cfg.nivel} · {cfg.test} · Opción {cfg.opcion}.</StudentLiveStatusCard>;
  return (
    <div className="pvwrap" style={{paddingTop:0}}>
      <div style={{position:'sticky',top:0,zIndex:40,display:'flex',justifyContent:'space-between',alignItems:'center',gap:12,flexWrap:'wrap',padding:'12px 16px',background:'#fff',borderBottom:'1px solid #E2D8C8',boxShadow:'0 8px 20px rgba(0,30,71,.07)'}}>
        <div>
          <div style={{fontSize:10,fontWeight:900,letterSpacing:'.14em',color:'#7A1E2C'}}>MODELO DOCENTE · VISTA SEGURA</div>
          <div style={{fontSize:15,fontWeight:900,color:'#001E47',marginTop:2}}>{cfg.grupo || 'Grupo'} · {cfg.nivel} · {cfg.test==='TEST2'?'2.º examen escrito':'1.er examen escrito'} · Opción {cfg.opcion}</div>
          <div style={{fontSize:11.5,color:'#667085',marginTop:2}}>{showKey?'Las respuestas y guiones están visibles. No proyectés esta vista al estudiante.':'Así lo ve el estudiante, sin respuestas correctas ni guiones.'}</div>
        </div>
        <button type="button" onClick={toggleKey} disabled={keyState.busy} style={{border:`1.5px solid ${showKey?'#7A1E2C':'#003B7A'}`,background:showKey?'#F7E8E9':'#E7F1FA',color:showKey?'#7A1E2C':'#003B7A',padding:'10px 14px',borderRadius:10,fontWeight:900,cursor:'pointer',fontFamily:'inherit'}}>{keyState.busy?'CARGANDO…':showKey?'OCULTAR RESPUESTAS':'VER RESPUESTAS'}</button>
      </div>
      {keyState.error&&<div role="alert" style={{margin:'10px 14px',padding:'10px 13px',background:'#FBE5E8',borderRadius:10,color:'#8B1F1F',fontSize:12.5,fontWeight:700}}>{keyState.error}</div>}
      <div className="pv-banner" style={{'--lvl':tema.color,'--lvl-soft':tema.soft,'--lvl-ink':tema.ink,marginTop:12}}>
        <span className="pv-tag">{showKey?'CLAVE DOCENTE':'VISTA ESTUDIANTE'}</span>
        <span>{exam.id}</span>
        <span className="pv-dim">{cfg.opcion==='B'
          ?'· audio original MP3 · sujeto a disponibilidad'
          :'· la reproducción de audio requiere fuente válida · guion solo en modo docente'}</span>
      </div>
      {cfg.opcion==='B'&&<div role="status" style={{margin:'10px 14px',padding:'11px 13px',
        background:'#FFF7E6',border:'1px solid #CDAA6D',borderRadius:10,
        fontSize:12,color:'#77500E',fontWeight:800}}>
        Opción B: utilizá únicamente el audio original. Comprobá que el reproductor cargue antes de aplicar el examen.
      </div>}
      <ExamShell exam={safeModel} answers={{}} mode="preview" showKey={showKey} shell="premium" density="comfy" plan={cfg.plan}
        onOpenScript={setScriptSec}
        meta={{nombre:'Modelo para el docente',fecha:'',grupo:cfg.grupo,opcion:cfg.opcion,scoreLabel:'solo lectura'}} />
      <PvScript section={scriptSec} exam={exam} onClose={()=>setScriptSec(null)} />
    </div>
  );
}

function App() {
  const [view, setViewRaw] = React.useState(INITIAL_VIEW_CONFIG.view);
  const [nivel, setNivel] = React.useState('I2');
  const [test, setTest] = React.useState('TEST1'); // TEST1 (L18) | TEST2 (L32)
  const [opcion, setOpcion] = React.useState('A');
  const [shell, setShell] = React.useState('premium');
  const [density, setDensity] = React.useState('comfy');
  const [previewKey, setPreviewKey] = React.useState(false);
  const [previewExam, setPreviewExam] = React.useState(null);
  const [privateExam, setPrivateExam] = React.useState(null);
  const [privateBusy, setPrivateBusy] = React.useState(false);
  const [privateError, setPrivateError] = React.useState('');
  const previewIdRef = React.useRef('');
  const [plan, setPlan] = React.useState('con_ina'); // valor de preview; la ponderación real la define el servidor

  const canEnter = (target) => INITIAL_VIEW_CONFIG.allowedViews.includes(target);
  const setView = (target) => {
    if (!canEnter(target)) return;
    setViewRaw(target);
  };
  const requestPrivatePreview = async (entry) => {
    const id = entry && entry.id || '';
    if (!id || INITIAL_VIEW_CONFIG.role !== 'admin') return;
    setPrivateBusy(true);
    setPrivateError('');
    try {
      const result = await examPostLive('examGetPublicExamPayload', { exam_id:id, plan, include_answers:true });
      if (previewIdRef.current !== id) return;
      const model = result && result.ok === true && result.exam_id === id && result.model_exam;
      if (!model || model.id !== id || !Array.isArray(model.sections)) {
        console.warn('[R57][respuestas]', result && (result.error || result.mensaje) || 'sin modelo');
        setPreviewKey(false);
        setPrivateError('No se pudieron cargar las respuestas. Intentá nuevamente.');
        return;
      }
      setPrivateExam(model);
      setPreviewKey(true);
    } catch (_) {
      if (previewIdRef.current === id) { setPreviewKey(false); setPrivateError('No se pudieron cargar las respuestas. Intentá nuevamente.'); }
    } finally { setPrivateBusy(false); }
  };
  const goPreview = (entry, showKey = false) => {
    if (!canEnter('preview')) return;
    previewIdRef.current = entry && entry.id || '';
    setPreviewKey(false);
    setPrivateExam(null);
    setPrivateError('');
    setPreviewExam(entry);
    setViewRaw('preview');
    if (showKey) requestPrivatePreview(entry);
  };
  const togglePrivatePreview = () => {
    if (previewKey) { setPreviewKey(false); setPrivateError(''); return; }
    requestPrivatePreview(previewExam);
  };

  if (!INITIAL_VIEW_CONFIG.authorized) {
    return <AccessBlockedView config={INITIAL_VIEW_CONFIG} />;
  }

  // F27: estudiante conectado a Apps Script. Ya no depende de una asignación
  // manual en sesión: lee cronograma + activación oficial + intento real.
  if (INITIAL_VIEW_CONFIG.role === 'student') {
    return (
      <div className="exapp">
        <main className="exmain">
          <StudentLiveExamApp />
        </main>
      </div>
    );
  }

  // Docente: vista operativa limpia, sin mensajes técnicos ni controles de administrador.
  if (INITIAL_VIEW_CONFIG.role === 'teacher') {
    return (
      <div className="exapp">
        <main className="exmain">
          {INITIAL_VIEW_CONFIG.view === 'teacher_preview'
            ? <TeacherPreviewLiveApp />
            : <TeacherMode shell="premium" density="comfy" />}
        </main>
      </div>
    );
  }

  return (
    <div className="exapp">
      {INITIAL_VIEW_CONFIG.controls && (
        <ControlBar {...{
          view, setView, allowedViews: INITIAL_VIEW_CONFIG.allowedViews,
          nivel, setNivel, test, setTest, opcion, setOpcion,
          shell, setShell, density, setDensity, previewKey, onPrivateToggle:togglePrivatePreview, privateBusy, privateError, plan, setPlan
        }} />
      )}
      <main className="exmain">
        {view==='admin'   && <AdminMode shell={shell} density={density} onPreview={goPreview} />}
        {view==='preview' && <PreviewMode shell={shell} density={density} nivel={nivel} test={test} opcion={opcion} showKey={previewKey} entry={previewExam} plan={plan} privateExam={privateExam} />}
      </main>
    </div>
  );
}

function AccessBlockedView({ config }) {
  return (
    <div className="exapp">
      <main className="exmain">
        <div style={{
          maxWidth: 620, margin: '72px auto', padding: '30px 32px',
          borderRadius: 18, background: '#fff', border: '1px solid #E2D8C8',
          boxShadow: '0 18px 60px rgba(0,0,0,0.10)', fontFamily: 'Poppins, system-ui, sans-serif',
          textAlign: 'center', color: '#001E47',
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 12px',
            borderRadius: 999, background: '#F7E8E9', color: '#7A1E2C', fontSize: 11,
            fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 14,
          }}>Acceso restringido</div>
          <h2 style={{ margin: '0 0 8px', fontSize: 26, letterSpacing: '-0.03em' }}>Panel de exámenes no disponible</h2>
          <p style={{ margin: '0 auto 18px', maxWidth: 500, color: '#5A6472', fontSize: 14, lineHeight: 1.55 }}>
            {config.reason || 'Esta vista no está autorizada para la sesión actual.'}
          </p>
          <div style={{
            display: 'grid', gap: 8, maxWidth: 430, margin: '0 auto', padding: 12,
            borderRadius: 14, background: '#F8F6F1', color: '#4A413A', fontSize: 12.5,
            textAlign: 'left',
          }}>
            <div><b>Vista solicitada:</b> {VIEW_TITLES[config.requested] || config.requested || 'ninguna'}</div>
            <div><b>Rol detectado:</b> {config.role || 'sin validar'}</div>
            <div><b>Regla:</b> abrir siempre desde el campus principal y según rol.</div>
          </div>
        </div>
      </main>
    </div>
  );
}

function StudentNoAssignmentView() {
  return (
    <div style={{
      maxWidth: 640, margin: '72px auto', padding: '30px 32px',
      borderRadius: 18, background: '#fff', border: '1px solid #E2D8C8',
      boxShadow: '0 18px 60px rgba(0,0,0,0.10)', fontFamily: 'Poppins, system-ui, sans-serif',
      textAlign: 'center', color: '#001E47',
    }}>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 12px',
        borderRadius: 999, background: '#FFF5D6', color: '#7A4A00', fontSize: 11,
        fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 14,
      }}>Examen no asignado</div>
      <h2 style={{ margin: '0 0 8px', fontSize: 26, letterSpacing: '-0.03em' }}>No hay examen disponible</h2>
      <p style={{ margin: '0 auto 18px', maxWidth: 520, color: '#5A6472', fontSize: 14, lineHeight: 1.55 }}>
        El estudiante no puede escoger exámenes manualmente. Para mostrar un examen real,
        el campus debe recibir una asignación oficial desde cronograma/backend.
      </p>
      <div style={{
        display: 'grid', gap: 8, maxWidth: 460, margin: '0 auto', padding: 12,
        borderRadius: 14, background: '#F8F6F1', color: '#4A413A', fontSize: 12.5,
        textAlign: 'left',
      }}>
        <div><b>Regla:</b> sin asignación explícita no se carga ningún examen.</div>
        <div><b>Estado:</b> pendiente de activación real con backend.</div>
        <div><b>Seguridad:</b> se eliminó la asignación fija de demostración.</div>
      </div>
    </div>
  );
}


function ControlBar({ view, setView, allowedViews, previewKey, onPrivateToggle, privateBusy, privateError }) {
  return (
    <div className="cbar d1-cbar">
      <div className="cbar-row d1-cbar-row">
        <div className="cbar-brand">
          <img className="cbar-logo" src="../assets/logo_circular.jpg" alt="Academia Norteamericana" />
          <div><div className="cbar-t">Exámenes · Sistema Maestro</div><div className="cbar-s">Evaluación universitaria · Academia Norteamericana</div></div>
        </div>
        <div className="d1-top-actions">
          {view==='preview' && <>
            <button type="button" className="d1-cbar-control" onClick={()=>setView('admin')}>← Catálogo</button>
            <button type="button" disabled={!!privateBusy} className={'d1-cbar-control'+(previewKey?' warning':'')} aria-pressed={!!previewKey} onClick={onPrivateToggle}>{privateBusy?'Verificando permisos…':previewKey?'Ocultar respuestas':'Mostrar respuestas (personal autorizado)'}</button>
            <button type="button" className="d1-cbar-control" onClick={()=>window.print()}>Imprimir</button>
          </>}
        </div>
      </div>
      {view==='preview' && previewKey && <div className="d1-cbar-warning" role="alert">Respuestas a la vista. No proyectés esta pantalla.</div>}
      {view==='preview' && privateError && <div className="d1-cbar-warning" role="status">No se pudo mostrar la clave privada: {privateError}. El examen continúa sin respuestas.</div>}
    </div>
  );
}

// Preview/admin: el examen con o sin clave, tema por nivel
function PreviewMode({ shell, density, nivel, test='TEST1', opcion, showKey, entry, plan, privateExam }) {
  const [scriptSec, setScriptSec] = React.useState(null);
  const [interactive, setInteractive] = React.useState(false);
  const [practiceAnswers, setPracticeAnswers] = React.useState({});
  React.useEffect(() => { setInteractive(false); setPracticeAnswers({}); setScriptSec(null); }, [entry && entry.id]);
  // Si viene una entrada del catálogo, usa su nivel/test/opción; si no, los
  // controles de auditoría.
  const eNivel = entry ? entry.nivel : nivel;
  const eTest  = entry ? (entry.leccion === 18 ? 'TEST1' : 'TEST2') : test;
  const eOpcion = entry ? entry.opcion : opcion;
  const tema = NIVEL_TEMA[eNivel];
  const requestedId = entry ? entry.id : window.examIdDe(eNivel, eTest, eOpcion);
  const model = useExamModel(requestedId, { plan });
  const publicExam = model.exam;
  const exam = showKey && privateExam && privateExam.id === requestedId ? privateExam : publicExam;
  const esReal = !!exam;
  const esDemoTema = eNivel !== 'I2' && eNivel !== 'I1' && eNivel !== 'B2' && eNivel !== 'B1'; // tema visual de otro nivel
  const id = requestedId;
  if (!exam && model.loading) return <StudentLiveStatusCard title="Cargando el examen" badge="Un momento">Estamos trayendo el modelo desde el Campus.</StudentLiveStatusCard>;
  if (!exam && model.error) return <StudentLiveStatusCard title="No se pudo cargar el examen" badge="Reintentar" tone="red" onRefresh={model.retry}>{model.error}</StudentLiveStatusCard>;
  return (
    <div className="pvwrap">
      <div className="pv-banner" style={{ '--lvl':tema.color, '--lvl-soft':tema.soft, '--lvl-ink':tema.ink }}>
        <span className="pv-tag">PREVIEW / ADMIN</span>
        <span>{id}</span>
        <span className="pv-dim">· {esReal ? (showKey ? 'clave + corrección preliminar visibles' : 'clave oculta (vista estudiante)') : 'sin contenido real'}</span>
      </div>
      {!esReal && eOpcion === 'B' && (
        <div className="pv-demo">
          <b>Opción B pendiente de publicar.</b> Esta variante (reposición / casos autorizados)
          aún no tiene contenido. No se renderiza el examen de la Opción A bajo la etiqueta Opción B.
        </div>
      )}
      {!esReal && eOpcion === 'A' && esDemoTema && (
        <div className="pv-demo">
          <b>Solo demostración de tema visual.</b> No representa un examen real de {tema.nombre}.
          Los 16 exámenes escritos ya tienen contenido real: B1/B2/I1/I2 · Prueba 1/2 · Opción A/B.
        </div>
      )}
      {esReal && !showKey && <div className="d1-practice-bar" style={{margin:'12px 0',display:'flex',gap:10,alignItems:'center',flexWrap:'wrap',padding:'10px 14px',background:'#fff',border:'1px solid #DDE6EF',borderRadius:10}}>
        <button type="button" className="d1-primary" onClick={()=>{setInteractive(x=>!x);setPracticeAnswers({});}}>{interactive?'Salir de práctica':'Practicar este examen (sin guardar)'}</button>
        <span style={{fontSize:12,color:'#50627A'}}>{interactive?'Simulación interactiva · respuestas locales · 0 calificaciones oficiales':'Vista sin respuestas; podés practicar cada pregunta sin crear un intento.'}</span>
      </div>}
      {esReal
        ? <>
            <ExamShell exam={exam} answers={interactive&&!showKey ? practiceAnswers : {}} mode={interactive&&!showKey?'student':'preview'} onAnswer={interactive&&!showKey?(id,v)=>setPracticeAnswers(a=>({...a,[id]:v})):undefined} showKey={showKey}
                       shell={shell} density={density} plan={plan}
                       onOpenScript={setScriptSec}
                       meta={{ nombre:'— muestra —', fecha:'preview', grupo:'I2-LM-0625', opcion:eOpcion, scoreLabel:`muestra` }} />
            <PvScript section={scriptSec} exam={exam} onClose={()=>setScriptSec(null)} />
          </>
        : <div className="pv-empty">
            <div className="pv-empty-ic">⌛</div>
            <h3>Sin contenido para mostrar</h3>
            <p>{eOpcion === 'B'
                ? 'La Opción B aún no está publicada. No se carga contenido de la Opción A.'
                : `Solo demostración visual del nivel ${tema.nombre}. No hay examen real para esta combinación.`}</p>
          </div>}
    </div>
  );
}
function PvScript({ section, exam, onClose }) {
  if (!section) return null;
  const lines = exam && exam.audioScript && exam.audioScript[section] || [];
  return (
    <div className="exov" onClick={onClose}>
      <div className="exov-card" onClick={e=>e.stopPropagation()}>
        <div className="exov-h"><h3>Guion de audio · Sección {section}</h3><span className="exov-tag">solo docente</span><button className="exov-x" onClick={onClose}>✕</button></div>
        <div className="exov-body">{lines.map(([w,t],i)=><p key={i} className="exov-line">{w && <b>{w}:</b>} {t}</p>)}</div>
        <div className="exov-foot">El guion nunca es visible para el estudiante durante el examen oficial.</div>
      </div>
    </div>
  );
}

class ExamRuntimeBoundaryF950 extends React.Component {
  constructor(props) { super(props); this.state = { error:null }; }
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error) {
    try { console.error('F95 exam runtime error', error); } catch (_) {}
  }
  render() {
    if (!this.state.error) return this.props.children;
    const msg = this.state.error && this.state.error.message ? this.state.error.message : String(this.state.error || 'Error desconocido');
    const stamp = new Date().toLocaleString();
    return <div className="exapp"><main className="exmain"><StudentLiveStatusCard title="No fue posible cargar el módulo de exámenes" badge="Soporte" tone="red" onRefresh={()=>window.location.reload()}>El sistema evitó una pantalla en blanco. Presioná actualizar. Si continúa, enviá captura con tu nombre, grupo y hora. </StudentLiveStatusCard></main></div>;
  }
}

const EXAM_ROOT_F950 = document.getElementById('root');
ReactDOM.createRoot(EXAM_ROOT_F950).render(<ExamRuntimeBoundaryF950><App /></ExamRuntimeBoundaryF950>);
(function confirmExamMountF950(tries) {
  try {
    if (EXAM_ROOT_F950 && EXAM_ROOT_F950.querySelector('.exapp')) {
      window.__EXAMENES_BOOT_OK__ = true;
      EXAM_ROOT_F950.setAttribute('data-exam-boot', 'F98.4L');
      return;
    }
  } catch (_) {}
  if (tries < 35) window.setTimeout(() => confirmExamMountF950(tries + 1), 100);
})(0);

