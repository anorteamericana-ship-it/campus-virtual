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
.exopt input{ display:none; }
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
@media(min-width:1050px){.tchrev-live .exrev[data-review-state]{grid-template-columns:minmax(0,1fr) auto;align-items:center}.tchrev-live .exrev-top{grid-column:1/-1}.tchrev-live .exrev-compare{grid-column:1}.tchrev-live .exrev-actions{grid-column:2}.tchrev-live .exrev-c{grid-column:1/-1}}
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
.rev-next{width:100%;background:#f6cd42;color:#193858;border:1px solid #cfac36;border-radius:8px;padding:8px 6px;font-weight:800;font-size:11px;cursor:pointer}.rev-next:disabled{background:#e7f5eb;border-color:#b4dabb;color:#17633a;cursor:default}.rev-pending-ids{display:flex;gap:4px;flex-wrap:wrap;max-height:55px;overflow:auto;margin-top:5px}.rev-pending-ids button{border:1px solid #e9cb68;border-radius:5px;background:#fff5d6;color:#765200;padding:4px 6px;font-weight:700;font-size:10px;cursor:pointer}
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

// ── Mapa maestro de videos de LISTENING (sección A/B del audio) ───────────
// Estos IDs son del listening (audio del examen), NO de la opción A/B del
// examen. Cada nivel/prueba tiene su par de videos.
const VIDEO_MAP = {
  B1: { TEST1:{A:'YZoVQWJ-lkw',B:'45NhwUcz8sg'}, TEST2:{A:'7BPAGYlToYw',B:'oijYCxt2-Tk'} },
  B2: { TEST1:{A:'gRMSX0ckpmY',B:'wFnfn3holPM'}, TEST2:{A:'7FB2NnFGkYU',B:'KX3kc8g5eDw'} },
  I1: { TEST1:{A:'P9CBuvBJNZY',B:'Pi19RYAKGig'}, TEST2:{A:'LnUHfDhr5EY',B:'k-l68iiTXDQ'} },
  I2: { TEST1:{A:'d3op5ALruSA',B:'ndVof6jog6k'}, TEST2:{A:'czJMUYioXDM',B:'cWXLwJw5xYc'} },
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
          // Videos del LISTENING (sección A/B del audio) — NO confundir con
          // la opción A/B del examen. Vienen del mapa maestro de videos.
          videos: op === 'B'
            ? { listening_A: VIDEO_MAP[nv][ts.test].B, listening_B: VIDEO_MAP[nv][ts.test].B }
            : { listening_A: VIDEO_MAP[nv][ts.test].A, listening_B: VIDEO_MAP[nv][ts.test].B },
          estado: esReal ? 'real' : 'pendiente',
        });
      });
    });
  });
  return out;
}
const CATALOGO = buildCatalogo();

// F111 EX-04 E2 · Proyección pública de preguntas (sin claves ni guiones privados).
// El banco completo reside exclusivamente en campus_backend privado.
// Las soluciones no pueden recuperarse con inspección del DOM ni desde este archivo.
const EXAM_I2_T1_A = {"id":"I2_WRITTEN_L18_TEST1_A","nivel":"I2","contenido_real":true,"oficial":true,"titulo":"Examen Escrito · Prueba 1","unidades":"Unidades 1–8","leccion":18,"porcentaje":null,"ponderacion_configurable":true,"ponderacion_fuente":"plan_academico","ponderacion_por_plan":{"con_ina":5,"sin_ina":15},"subtitulo":"Unidades 1–8 · Lección 18","puntos_totales":50,"videos":{"listening_A":"d3op5ALruSA","listening_B":"ndVof6jog6k"},"sections":[{"letter":"A","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"A","instruction":"Listen to the phone conversation. Check (✓) the correct answers.","questions":[{"id":"A1","stem":"In the morning, Rob was _____.","opts":[["cleaning","cleaning his apartment"],["feeding","feeding his fish"],["packing","packing his suitcase"]]},{"id":"A2","stem":"Next week, Kate is going to _____.","opts":[["take","take care of Rob's apartment"],["vacation","be out of town on vacation"],["trip","go on a trip with Rob"]]}]},{"letter":"B","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"B","instruction":"Listen to the people talking. Check (✓) the correct answers.","questions":[{"id":"B1","stem":"Grace is a person who _____.","opts":[["fun","likes to have fun"],["politics","talks about politics"],["serious","is too serious"]]},{"id":"B2","stem":"Sonia prefers it when people _____.","opts":[["problems","don't talk about their problems"],["different","can talk about different things"],["subject","keep changing the subject"]]}]},{"letter":"C","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct word or phrase to complete each sentence.","questions":[{"id":"C1","stem":"Keiko really wanted to go to Mike's party, so she _____ his invitation.","opts":[["turned","turned down"],["received","received"],["accepted","accepted"]]},{"id":"C2","stem":"Zach doesn't usually brag about his accomplishments. He tends to be pretty _____.","opts":[["modest","modest"],["inflexible","inflexible"],["egotistical","egotistical"]]},{"id":"C3","stem":"Valeria thinks the climate is changing. She's concerned about _____.","opts":[["global","global warming"],["corruption","government corruption"],["violence","violence"]]},{"id":"C4","stem":"My TV remote isn't working right. The buttons keep _____.","opts":[["sticking","sticking"],["skipping","skipping"],["flickering","flickering"]]},{"id":"C5","stem":"I can't believe our team won the championship game. What a _____ for all the players on the team.","opts":[["disaster","disaster"],["coincidence","coincidence"],["triumph","triumph"]]}]},{"letter":"D","points":6,"per":"1 punto c/u","type":"error-correction","needsReview":true,"instruction":"Circle the incorrect word in each sentence. Then write the correct word or words on the blank.","questions":[{"id":"D1","tokens":[{"text":"I","word_index":0},{"text":" "},{"text":"think","word_index":1},{"text":" "},{"text":"worked","word_index":2},{"text":" "},{"text":"with","word_index":3},{"text":" "},{"text":"children","word_index":4},{"text":" "},{"text":"would","word_index":5},{"text":" "},{"text":"not","word_index":6},{"text":" "},{"text":"be","word_index":7},{"text":" "},{"text":"a","word_index":8},{"text":" "},{"text":"lot","word_index":9},{"text":" "},{"text":"of","word_index":10},{"text":" "},{"text":"fun","word_index":11},{"text":"."}]},{"id":"D2","tokens":[{"text":"A","word_index":0},{"text":" "},{"text":"part-time","word_index":1},{"text":" "},{"text":"tutor","word_index":2},{"text":" "},{"text":"is","word_index":3},{"text":" "},{"text":"not","word_index":4},{"text":" "},{"text":"as","word_index":5},{"text":" "},{"text":"well","word_index":6},{"text":" "},{"text":"paid","word_index":7},{"text":" "},{"text":"than","word_index":8},{"text":" "},{"text":"a","word_index":9},{"text":" "},{"text":"teacher","word_index":10},{"text":"."}]},{"id":"D3","tokens":[{"text":"If","word_index":0},{"text":" "},{"text":"you","word_index":1},{"text":" "},{"text":"work","word_index":2},{"text":" "},{"text":"as","word_index":3},{"text":" "},{"text":"a","word_index":4},{"text":" "},{"text":"tour","word_index":5},{"text":" "},{"text":"guide","word_index":6},{"text":", "},{"text":"you're","word_index":7},{"text":" "},{"text":"expecting","word_index":8},{"text":" "},{"text":"to","word_index":9},{"text":" "},{"text":"like","word_index":10},{"text":" "},{"text":"travel","word_index":11},{"text":"."}]},{"id":"D4","tokens":[{"text":"Would","word_index":0},{"text":" "},{"text":"you","word_index":1},{"text":" "},{"text":"rather","word_index":2},{"text":" "},{"text":"meeting","word_index":3},{"text":" "},{"text":"a","word_index":4},{"text":" "},{"text":"politician","word_index":5},{"text":" "},{"text":"or","word_index":6},{"text":" "},{"text":"a","word_index":7},{"text":" "},{"text":"journalist","word_index":8},{"text":"?"}]},{"id":"D5","tokens":[{"text":"A","word_index":0},{"text":" "},{"text":"good","word_index":1},{"text":" "},{"text":"way","word_index":2},{"text":" "},{"text":"to","word_index":3},{"text":" "},{"text":"keep","word_index":4},{"text":" "},{"text":"a","word_index":5},{"text":" "},{"text":"job","word_index":6},{"text":" "},{"text":"is","word_index":7},{"text":" "},{"text":"by","word_index":8},{"text":" "},{"text":"have","word_index":9},{"text":" "},{"text":"a","word_index":10},{"text":" "},{"text":"good","word_index":11},{"text":" "},{"text":"attitude","word_index":12},{"text":"."}]},{"id":"D6","tokens":[{"text":"Melanie","word_index":0},{"text":" "},{"text":"has","word_index":1},{"text":" "},{"text":"worked","word_index":2},{"text":" "},{"text":"as","word_index":3},{"text":" "},{"text":"a","word_index":4},{"text":" "},{"text":"server","word_index":5},{"text":" "},{"text":"for","word_index":6},{"text":" "},{"text":"two","word_index":7},{"text":" "},{"text":"years","word_index":8},{"text":" "},{"text":"before","word_index":9},{"text":" "},{"text":"she","word_index":10},{"text":" "},{"text":"became","word_index":11},{"text":" "},{"text":"a","word_index":12},{"text":" "},{"text":"chef","word_index":13},{"text":"."}]}]},{"letter":"E","points":5,"per":"1 punto c/u","type":"para-fill","instruction":"Complete the paragraph with the correct words.","blanks":[{"id":"E1","hint":"fixed / fixing"},{"id":"E2","hint":"damage / damaged"},{"id":"E3","hint":"tear / torn"},{"id":"E4","hint":"replacing / replaced"},{"id":"E5","hint":"leak / leaking"}],"template":["My old car has some problems that need to be ",{"b":"E1"},". First, one of the doors is ",{"b":"E2"}," where I had an accident last year. Inside, the seats are ",{"b":"E3"}," in several places and need ",{"b":"E4"},". Finally, there is a ",{"b":"E5"}," in one of the tires. With all these problems, I should probably just buy a new car!"]},{"letter":"F","points":6,"per":"1 punto c/u","type":"matching","instruction":"Match the parts to make logical sentences.","left":[{"n":1,"text":"I like students _____"},{"n":2,"text":"I can't stand it _____"},{"n":3,"text":"I'd rather watch a DVD at someone's house _____"},{"n":4,"text":"The best way to meet new people _____"},{"n":5,"text":"Going out with friends is more interesting _____"},{"n":6,"text":"Jeremy is a person _____"}],"right":[{"l":"a","text":"is to go to a lot of parties."},{"l":"b","text":"that I'd like to know better."},{"l":"c","text":"who are excited about learning."},{"l":"d","text":"than staying at home."},{"l":"e","text":"when my friends don't answer my texts."},{"l":"f","text":"than go out to the movies."}]},{"letter":"G","points":5,"per":"1 punto c/u","type":"reading-tf","instruction":"Read about the nuclear disaster at Fukushima. Then circle T (true) or F (false).","passageTitle":"Fukushima Nuclear Disaster","passage":["Many people worry about the dangers that nuclear power plants pose for people and the environment. Nuclear power systems are designed to include many safety features, and almost all nuclear power plants work safely and efficiently. But natural disasters can happen.","One of the world's most recent and serious nuclear disasters occurred at a power plant in Fukushima, Japan. On March 11, 2011, several nuclear reactors at the Fukushima plant were damaged by a massive 8.9-magnitude earthquake and a huge 33-foot-high tsunami. After the earthquake struck, the reactor's cooling system lost power. When the cooling system failed, pressure in the reactor kept on rising, and radiation inside the plant rose to 1,000 times its normal level. The destroyed reactors were flooded with seawater in an unsuccessful attempt to prevent a nuclear meltdown.","Newspapers reported that approximately 160 people were exposed to radiation, and that three plant workers suffered from full radiation sickness. Over 200,000 people had to be evacuated from the area surrounding the site. Radiation from the nuclear plant even spread north and west toward the West Coast of the United States. It was detected by scientists in Sacramento, California, ten days later.","Fifty Fukushima plant workers remained on-site at the nuclear reactor after 750 other workers were evacuated. The jobs of these remaining workers were to prevent fires, keep the nuclear core cool with seawater, and install new power lines. These brave workers were limited to working in blocks of 15 minutes in high-radiation areas. All the workers wore special suits and masks to keep them as safe as possible."],"questions":[{"id":"G1","text":"Most nuclear power plants work safely and efficiently."},{"id":"G2","text":"Only one reactor was damaged in the earthquake."},{"id":"G3","text":"Nuclear radiation does not usually travel very far."},{"id":"G4","text":"The Fukushima reactors avoided nuclear meltdown."},{"id":"G5","text":"The plant workers didn't work in high-radiation areas."}],"reading_photo":"media/written_v2/readings/i2_t1a_g.jpg","reading_photo_alt":"An industrial facility beside water."},{"letter":"H","points":4,"per":"1 punto c/u","type":"verb-fill","needsReview":true,"instruction":"Fill in the blank with the correct form of the verb.","questions":[{"id":"H1","pre":"The streetlights","hint":"repair","post":"by city volunteers."},{"id":"H2","pre":"One way","hint":"reduce","post":"garbage is to recycle more."},{"id":"H3","pre":"Acid rain","hint":"cause","post":"by pollution from factories."},{"id":"H4","pre":"We can protect ourselves from skin cancer by","hint":"limit","post":"our exposure to the sun."}]},{"letter":"I","points":5,"per":"1 punto c/u","type":"para-verb","needsReview":true,"instruction":"Complete the paragraph with the correct form of the verbs.","blanks":[{"id":"I1","hint":"shop"},{"id":"I2","hint":"buy"},{"id":"I3","hint":"get"},{"id":"I4","hint":"catch"},{"id":"I5","hint":"program"}],"template":["A thief stole my car last week while my wife and I ",{"b":"I1"}," at a department store. I was very upset because I ",{"b":"I2"}," the car the day before. Luckily, we ",{"b":"I3"}," the car back right away because the police ",{"b":"I4"}," the thief while he ",{"b":"I5"}," the GPS system in the car!"]},{"letter":"J","points":6,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete each response with the correct form of a verb from the box.","box":["adjust","break","listen","ask","leave","study"],"questions":[{"id":"J1","a":"Did you catch your plane last week?","b":"No, I didn't. When I got to the airport, the flight ____ just ____."},{"id":"J2","a":"The computer screen is very dark.","b":"Hmm. Maybe the brightness control needs ____."},{"id":"J3","a":"What's the matter with the light?","b":"The switch is ____."},{"id":"J4","a":"Would you rather take a biology or an earth science course?","b":"I think I'd rather ____ earth science."},{"id":"J5","a":"How can I learn vocabulary?","b":"By ____ people about words you don't understand."},{"id":"J6","a":"Would you like to be a music critic?","b":"Why not? I'd love ____ to great music played by amazing bands!"}]},{"letter":"K","points":4,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct word or phrase to complete each request.","questions":[{"id":"K1","stem":"_____ you mind if I use your pen for a minute?","opts":[["Can","Can"],["Do","Do"],["Should","Should"]]},{"id":"K2","stem":"Could you tell Isabella not _____ rude to the guests?","opts":[["to be","to be"],["be","be"],["being","being"]]},{"id":"K3","stem":"Please ask Derek _____ we can do to help.","opts":[["if","if"],["what","what"],["whether","whether"]]},{"id":"K4","stem":"I wonder _____ you could take me home now.","opts":[["that","that"],["when","when"],["if","if"]]}]}],"item_schema_version":"F111_WRITTEN_V2"};

const EXAM_I2_T1_B = {"id":"I2_WRITTEN_L18_TEST1_B","nivel":"I2","contenido_real":true,"oficial":true,"titulo":"Examen Escrito · Prueba 1","unidades":"Unidades 1–8","leccion":18,"porcentaje":null,"ponderacion_configurable":true,"ponderacion_fuente":"plan_academico","ponderacion_por_plan":{"con_ina":5,"sin_ina":15},"subtitulo":"Unidades 1–8 · Lección 18","puntos_totales":50,"videos":{},"sections":[{"letter":"A","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"A","instruction":"Listen to the phone conversation. Check (✓) the correct answers.","questions":[{"id":"A1","stem":"Who is coming to visit in two weeks?","opts":[["brother","Nick's brother"],["cousin","Nick's cousin"],["daughter","Gina's daughter"]]},{"id":"A2","stem":"Nick's guests are going to stay _____.","opts":[["withhim","with him"],["gina","with Gina"],["hotel","in a hotel"]]}]},{"letter":"B","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"B","instruction":"Listen to the people talking. Check (✓) the correct answers.","questions":[{"id":"B1","stem":"Stacy is someone who _____.","opts":[["cleans","cleans a lot"],["helps","helps her friends"],["hurts","hurts people’s feelings"]]},{"id":"B2","stem":"Steve likes it when people _____.","opts":[["sick","stay friends even when they get sick"],["disagree","won’t disagree no matter what you say to them"],["situation","help you in any situation"]]}]},{"letter":"C","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct word to complete each sentence.","questions":[{"id":"C1","stem":"Carlos shouldn’t have called Ken a liar. He _____ Ken an apology.","opts":[["declines","declines"],["receives","receives"],["owes","owes"]]},{"id":"C2","stem":"Mia doesn’t like sharing her office supplies with her co-workers. She’s a very _____ person.","opts":[["stingy","stingy"],["easygoing","easygoing"],["supportive","supportive"]]},{"id":"C3","stem":"Peter has noticed that there are fewer jobs available. He’s very worried about _____.","opts":[["unemployment","unemployment"],["famine","famine"],["global","global warming"]]},{"id":"C4","stem":"There’s something wrong with my tablet computer. This fitness app keeps _____.","opts":[["freezing","freezing"],["jamming","jamming"],["skipping","skipping"]]},{"id":"C5","stem":"Should I use my savings to fix my car or pay my rent? What _____.","opts":[["triumph","a triumph"],["coincidence","a coincidence"],["dilemma","a dilemma"]]}]},{"letter":"D","points":6,"per":"1 punto c/u","type":"error-correction","needsReview":true,"instruction":"Circle the incorrect word in each sentence. Then write the correct word or words on the blank.","questions":[{"id":"D1","tokens":[{"text":"I’m","word_index":0},{"text":" "},{"text":"interested","word_index":1},{"text":" "},{"text":"in","word_index":2},{"text":" "},{"text":"hear","word_index":3},{"text":" "},{"text":"more","word_index":4},{"text":" "},{"text":"about","word_index":5},{"text":" "},{"text":"your","word_index":6},{"text":" "},{"text":"trip","word_index":7},{"text":" "},{"text":"to","word_index":8},{"text":" "},{"text":"India","word_index":9},{"text":"."}]},{"id":"D2","tokens":[{"text":"For","word_index":0},{"text":" "},{"text":"me","word_index":1},{"text":", "},{"text":"improving","word_index":2},{"text":" "},{"text":"my","word_index":3},{"text":" "},{"text":"writing","word_index":4},{"text":" "},{"text":"is","word_index":5},{"text":" "},{"text":"harder","word_index":6},{"text":" "},{"text":"that","word_index":7},{"text":" "},{"text":"learning","word_index":8},{"text":" "},{"text":"new","word_index":9},{"text":" "},{"text":"words","word_index":10},{"text":"."}]},{"id":"D3","tokens":[{"text":"If","word_index":0},{"text":" "},{"text":"you","word_index":1},{"text":" "},{"text":"want","word_index":2},{"text":" "},{"text":"to","word_index":3},{"text":" "},{"text":"park","word_index":4},{"text":" "},{"text":"in","word_index":5},{"text":" "},{"text":"the","word_index":6},{"text":" "},{"text":"school","word_index":7},{"text":" "},{"text":"parking","word_index":8},{"text":" "},{"text":"lot","word_index":9},{"text":", "},{"text":"you’re","word_index":10},{"text":" "},{"text":"supposed","word_index":11},{"text":" "},{"text":"getting","word_index":12},{"text":" "},{"text":"a","word_index":13},{"text":" "},{"text":"parking","word_index":14},{"text":" "},{"text":"permit","word_index":15},{"text":"."}]},{"id":"D4","tokens":[{"text":"Would","word_index":0},{"text":" "},{"text":"you","word_index":1},{"text":" "},{"text":"rather","word_index":2},{"text":" "},{"text":"driven","word_index":3},{"text":" "},{"text":"a","word_index":4},{"text":" "},{"text":"small","word_index":5},{"text":" "},{"text":"truck","word_index":6},{"text":" "},{"text":"or","word_index":7},{"text":" "},{"text":"a","word_index":8},{"text":" "},{"text":"large","word_index":9},{"text":" "},{"text":"car","word_index":10},{"text":"?"}]},{"id":"D5","tokens":[{"text":"You","word_index":0},{"text":" "},{"text":"can","word_index":1},{"text":" "},{"text":"learn","word_index":2},{"text":" "},{"text":"more","word_index":3},{"text":" "},{"text":"about","word_index":4},{"text":" "},{"text":"other","word_index":5},{"text":" "},{"text":"people","word_index":6},{"text":" "},{"text":"and","word_index":7},{"text":" "},{"text":"cultures","word_index":8},{"text":" "},{"text":"by","word_index":9},{"text":" "},{"text":"take","word_index":10},{"text":" "},{"text":"a","word_index":11},{"text":" "},{"text":"world","word_index":12},{"text":" "},{"text":"literature","word_index":13},{"text":" "},{"text":"course","word_index":14},{"text":"."}]},{"id":"D6","tokens":[{"text":"I","word_index":0},{"text":" "},{"text":"lived","word_index":1},{"text":" "},{"text":"in","word_index":2},{"text":" "},{"text":"Tokyo","word_index":3},{"text":" "},{"text":"last","word_index":4},{"text":" "},{"text":"year","word_index":5},{"text":". "},{"text":"Before","word_index":6},{"text":" "},{"text":"that","word_index":7},{"text":", "},{"text":"I","word_index":8},{"text":" "},{"text":"have","word_index":9},{"text":" "},{"text":"lived","word_index":10},{"text":" "},{"text":"in","word_index":11},{"text":" "},{"text":"Los","word_index":12},{"text":" "},{"text":"Angeles","word_index":13},{"text":"."}]}]},{"letter":"E","points":4,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct word or phrase to complete each request.","questions":[{"id":"E1","stem":"Is it _____ if I open the window?","opts":[["OK","OK"],["mind","mind"],["please","please"]]},{"id":"E2","stem":"Could you ask Amelia _____ my plants?","opts":[["water","water"],["to water","to water"],["watering","watering"]]},{"id":"E3","stem":"Can you tell Ben _____ we’ll be early?","opts":[["if","if"],["whether","whether"],["that","that"]]},{"id":"E4","stem":"I was wondering if I _____ talk to you for a few minutes?","opts":[["do","do"],["could","could"],["would","would"]]}]},{"letter":"F","points":6,"per":"1 punto c/u","type":"matching","instruction":"Match the parts to make logical sentences.","left":[{"n":1,"text":"I’d prefer a co-worker _____"},{"n":2,"text":"It makes me feel good _____"},{"n":3,"text":"I’d rather have my own business _____"},{"n":4,"text":"One way to get a job _____"},{"n":5,"text":"An accountant is better paid _____"},{"n":6,"text":"Finding a better job is something _____"}],"right":[{"l":"a","text":"when my boss encourages me."},{"l":"b","text":"than a server."},{"l":"c","text":"I can depend on."},{"l":"d","text":"I’d like to think about doing."},{"l":"e","text":"is to search the Internet for job openings."},{"l":"f","text":"than work for a company."}]},{"letter":"G","points":5,"per":"1 punto c/u","type":"reading-tf","instruction":"Read about the British Petroleum oil disaster. Then circle T (true) or F (false).","passageTitle":"The British Petroleum Oil Disaster","passage":["A large amount of pollution along seacoasts is caused by the mostly accidental spilling of petroleum from ships and from oil-drilling operations. It is estimated that one ton of oil is spilled for every million tons shipped. When an oil-drilling unit explodes in the ocean, spilling tons of crude oil that washes up on shore, it can mean environmental disaster.","The worst oil spill in the U.S. occurred on April 20, 2010 when the oil-drilling unit Deepwater Horizon exploded in the Gulf of Mexico off the coasts of Louisiana, Alabama, Mississippi, and Florida. Within three months, the oil well released approximately 4.9 million barrels of oil, about 53,000 barrels a day. Natural water currents and weather conditions caused the spilled oil to spread out over 2,500 square miles (6,500 square kilometers), covering the fragile shorelines in the area. The Deepwater Horizon oil spill had a disastrous effect on the rich wildlife of the Gulf Coast. Many thousands of birds and sea animals, such as turtles, crabs, dolphins, and fish were killed.","The first efforts to close the oil well using remotely operated underwater vehicles failed. Another idea to cover the oil well with a 125-ton dome also failed. Finally, on July 15, 2010, workers placed a cap on the well and secured it with mud and cement. One lesson of the Deepwater Horizon disaster and other recent oil spills: The best way to prevent such disasters is to change how oil companies drill for oil by using less risky methods."],"questions":[{"id":"G1","text":"Oil spills are usually accidental."},{"id":"G2","text":"The Deepwater Horizon spilled nearly 5 million barrels of oil into the sea."},{"id":"G3","text":"The oil spill had little effect on the wildlife in the Gulf Coast area."},{"id":"G4","text":"The first efforts to close the oil well were successful."},{"id":"G5","text":"Less-risky methods of drilling for oil would help to prevent oil-spill disasters."}],"reading_photo":"media/written_v2/readings/i2_t1b_g.jpg","reading_photo_alt":"An offshore platform."},{"letter":"H","points":4,"per":"1 punto c/u","type":"verb-fill","needsReview":true,"instruction":"Fill in the blank with the correct form of the verb.","questions":[{"id":"H1","pre":"Many species","hint":"endanger","post":"as a result of deforestation."},{"id":"H2","pre":"The best way","hint":"help","post":"victims of famine is to donate money to the World Food Program."},{"id":"H3","pre":"Fresh water in our city","hint":"deplete","post":"by people who don’t care about conservation."},{"id":"H4","pre":"We can do something about the trash problem by","hint":"recycle","post":"more of our waste."}]},{"letter":"I","points":5,"per":"1 punto c/u","type":"para-verb","needsReview":true,"instruction":"Complete the paragraph with the correct form of the verbs.","blanks":[{"id":"I1","hint":"remember"},{"id":"I2","hint":"not get"},{"id":"I3","hint":"go"},{"id":"I4","hint":"buy"},{"id":"I5","hint":"get"}],"template":["I was shopping for curtains at the home improvement store yesterday when I ",{"b":"I1"}," about my husband’s birthday on Monday. I ",{"b":"I2"}," anything for him yet, so I ",{"b":"I3"}," to the power tool department. While I ",{"b":"I4"}," him a new tool, my husband came into the store. So, he ",{"b":"I5"}," his birthday present a few days early!"]},{"letter":"J","points":6,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete each response with the correct form of a verb from the box.","box":["get","replace","tear","listen","study","write"],"questions":[{"id":"J1","a":"I heard there was a fire in your building last night.","b":"Yes, I ____ just ____ out of the elevator when the alarm went off."},{"id":"J2","a":"What’s wrong with your microwave oven?","b":"They can’t fix it. It needs to be ____."},{"id":"J3","a":"What’s wrong with the curtains?","b":"They’re ____."},{"id":"J4","a":"Would you rather take Spanish or Japanese?","b":"Actually, I’d rather ____ French."},{"id":"J5","a":"How can I improve my accent?","b":"By ____ to how native speakers talk."},{"id":"J6","a":"Would you like to be a journalist?","b":"Sure. I’d love ____ for a newspaper."}]},{"letter":"K","points":5,"per":"1 punto c/u","type":"para-choice","instruction":"Complete the paragraph with the correct words.","blanks":[{"id":"K1","opts":[["fixing","fixing"],["fixed","fixed"]]},{"id":"K2","opts":[["chip","chip"],["chipped","chipped"]]},{"id":"K3","opts":[["tear","tear"],["torn","torn"]]},{"id":"K4","opts":[["scratch","scratch"],["scratched","scratched"]]},{"id":"K5","opts":[["cleaned","cleaned"],["cleaning","cleaning"]]}],"template":["My apartment has several problems that need to be ",{"b":"K1"},". For one thing, there’s a big ",{"b":"K2"}," in the bathroom sink. Also, one of the curtains is ",{"b":"K3"},", and the cabinet has a ",{"b":"K4"}," on it. Finally, the whole place needs ",{"b":"K5"},". Hmm. Maybe it’s time to look for another place!"]}],"listening_source":"original_mp3","item_schema_version":"F111_WRITTEN_V2"};

const EXAM_I2_T2_A = {"id":"I2_WRITTEN_L32_TEST2_A","nivel":"I2","contenido_real":true,"oficial":true,"titulo":"Examen Escrito · Prueba 2","unidades":"Unidades 9–16","leccion":32,"porcentaje":null,"ponderacion_configurable":true,"ponderacion_fuente":"plan_academico","ponderacion_por_plan":{"con_ina":5,"sin_ina":15},"subtitulo":"Unidades 9–16 · Lección 32","puntos_totales":50,"videos":{"listening_A":"czJMUYioXDM","listening_B":"cWXLwJw5xYc"},"sections":[{"letter":"A","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"A","instruction":"Listen to the people talking. Check (✓) the correct answers.","questions":[{"id":"A1","stem":"Jack _____.","opts":[["gained","hasn't gained weight"],["eating","likes eating"],["snacks","doesn't like salty snacks"]]},{"id":"A2","stem":"Ava thinks he should _____.","opts":[["nutritionist","talk with another nutritionist"],["problem","tell her more about his problem"],["group","join a weight-control group"]]}]},{"letter":"B","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"B","instruction":"Listen to the people talking. Check (✓) the correct answers.","questions":[{"id":"B1","stem":"Aaron was supposed to _____.","opts":[["seven","come at seven o’clock"],["meet","meet Alex and Alicia"],["car","get his car fixed"]]},{"id":"B2","stem":"Alex didn’t know _____.","opts":[["oldcar","Aaron's old car didn't work"],["six","they were meeting at six"],["wednesday","today was Wednesday"]]}]},{"letter":"C","points":6,"per":"1 punto c/u","type":"mc-inline","instruction":"Circle the correct word or phrase to complete each sentence.","questions":[{"id":"C1","stem":"_____ the first MP3 players were introduced in the late 1990s, portable audio cassette players started going out of style.","opts":[["assoon","As soon as"],["until","Until"]]},{"id":"C2","stem":"UNICEF has been in existence _____ 1946.","opts":[["for","for"],["since","since"]]},{"id":"C3","stem":"_____ my grandfather was born, the Beatles stopped playing together.","opts":[["before","Before"],["during","During"]]},{"id":"C4","stem":"The first hybrid-electric vehicle was developed over 100 years _____.","opts":[["since","since"],["ago","ago"]]},{"id":"C5","stem":"_____ 1989, East and West Berlin were separated by a wall.","opts":[["bythetime","By the time"],["until","Until"]]},{"id":"C6","stem":"The British built the first nuclear power station _____ 1953.","opts":[["in","in"],["since","since"]]}]},{"letter":"D","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct word or phrase to complete each sentence.","questions":[{"id":"D1","stem":"A few years ago, I was still very young and didn't know how to behave, but I've become more _____ since then.","opts":[["carefree","carefree"],["naive","naive"],["sophisticated","sophisticated"]]},{"id":"D2","stem":"Please close the window. I can't _____ all the noise on the street.","opts":[["breakup","break up with"],["putup","put up with"],["comeup","come up with"]]},{"id":"D3","stem":"When things change, Leo isn't very adaptable. In fact, in new circumstances he's quite _____.","opts":[["rigid","rigid"],["cynical","cynical"],["upbeat","upbeat"]]},{"id":"D4","stem":"Brett didn't call his grandmother on her birthday. His _____ was that he was out of town and forgot.","opts":[["warning","warning"],["assumption","assumption"],["excuse","excuse"]]},{"id":"D5","stem":"The _____ results are in, and Maria Ramirez is the new mayor of the city.","opts":[["epidemic","epidemic"],["assassination","assassination"],["election","election"]]}]},{"letter":"E","points":5,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete each suggestion with the correct form of the verb.","questions":[{"id":"E1","a":"I haven't been getting to work on time lately.","b":"It might be a good idea ____ your home ten minutes earlier.","hint":"leave"},{"id":"E2","a":"I'd like to meet some new people.","b":"What about ____ at a community event?","hint":"volunteer"},{"id":"E3","a":"Where can I get my nails ____?","b":"Why don't you paint them yourself?","hint":"paint"},{"id":"E4","a":"I think my girlfriend wants to break up with me.","b":"One option is ____ to her.","hint":"talk"},{"id":"E5","a":"I'd like to have some people over for dinner, but I can't cook.","b":"You know, you can have the dinner ____ for you by a local restaurant.","hint":"make"}]},{"letter":"F","points":5,"per":"1 punto c/u","type":"matching","instruction":"Match the clauses to make logical sentences.","left":[{"n":1,"text":"For a new product to succeed _____"},{"n":2,"text":"After advertising your product, _____"},{"n":3,"text":"If Sam had been smarter, _____"},{"n":4,"text":"What do you hope _____"},{"n":5,"text":"Our product sold well _____"}],"right":[{"l":"a","text":"he would have studied product design."},{"l":"b","text":"you'll have achieved in the advertising campaign?"},{"l":"c","text":"because it filled a need in the market."},{"l":"d","text":"it has to catch people's attention."},{"l":"e","text":"your sales will go up."}]},{"letter":"G","points":5,"per":"1 punto c/u","type":"error-correction","needsReview":true,"instruction":"Circle the incorrect word in each sentence. Then write the correct word on the blank.","questions":[{"id":"G1","tokens":[{"text":"Museums","word_index":0},{"text":" "},{"text":"are","word_index":1},{"text":" "},{"text":"interesting","word_index":2},{"text":" "},{"text":"to","word_index":3},{"text":" "},{"text":"visit","word_index":4},{"text":", "},{"text":"don’t","word_index":5},{"text":" "},{"text":"they","word_index":6},{"text":"?"}]},{"id":"G2","tokens":[{"text":"In","word_index":0},{"text":" "},{"text":"order","word_index":1},{"text":" "},{"text":"for","word_index":2},{"text":" "},{"text":"the","word_index":3},{"text":" "},{"text":"package","word_index":4},{"text":" "},{"text":"to","word_index":5},{"text":" "},{"text":"arrived","word_index":6},{"text":" "},{"text":"on","word_index":7},{"text":" "},{"text":"time","word_index":8},{"text":", "},{"text":"it","word_index":9},{"text":" "},{"text":"needs","word_index":10},{"text":" "},{"text":"to","word_index":11},{"text":" "},{"text":"be","word_index":12},{"text":" "},{"text":"shipped","word_index":13},{"text":" "},{"text":"by","word_index":14},{"text":" "},{"text":"Monday","word_index":15},{"text":"."}]},{"id":"G3","tokens":[{"text":"I","word_index":0},{"text":" "},{"text":"have","word_index":1},{"text":" "},{"text":"learn","word_index":2},{"text":" "},{"text":"a","word_index":3},{"text":" "},{"text":"lot","word_index":4},{"text":" "},{"text":"of","word_index":5},{"text":" "},{"text":"new","word_index":6},{"text":" "},{"text":"skills","word_index":7},{"text":" "},{"text":"at","word_index":8},{"text":" "},{"text":"college","word_index":9},{"text":"."}]},{"id":"G4","tokens":[{"text":"Movie","word_index":0},{"text":" "},{"text":"stars","word_index":1},{"text":" "},{"text":"have","word_index":2},{"text":" "},{"text":"their","word_index":3},{"text":" "},{"text":"clothing","word_index":4},{"text":" "},{"text":"pick","word_index":5},{"text":" "},{"text":"out","word_index":6},{"text":" "},{"text":"by","word_index":7},{"text":" "},{"text":"professional","word_index":8},{"text":" "},{"text":"stylists","word_index":9},{"text":"."}]},{"id":"G5","tokens":[{"text":"A","word_index":0},{"text":" "},{"text":"stunt","word_index":1},{"text":" "},{"text":"person","word_index":2},{"text":", "},{"text":"that","word_index":3},{"text":" "},{"text":"replaces","word_index":4},{"text":" "},{"text":"an","word_index":5},{"text":" "},{"text":"actor","word_index":6},{"text":" "},{"text":"in","word_index":7},{"text":" "},{"text":"dangerous","word_index":8},{"text":" "},{"text":"scenes","word_index":9},{"text":", "},{"text":"earns","word_index":10},{"text":" "},{"text":"good","word_index":11},{"text":" "},{"text":"money","word_index":12},{"text":"."}]}]},{"letter":"H","points":6,"per":"1 punto c/u","type":"para-choice","instruction":"Choose the correct form of the verbs to complete the passage.","blanks":[{"id":"H1","opts":[["accomplished","'ve accomplished"],["was","was accomplished"]]},{"id":"H2","opts":[["traveled","traveled"],["have","have traveled"]]},{"id":"H3","opts":[["being","'m being"],["been","'ve been"]]},{"id":"H4","opts":[["get","get"],["willget","will get"]]},{"id":"H5","opts":[["dstart","'d start"],["llstart","'ll start"]]},{"id":"H6","opts":[["havebought","have bought"],["willhave","will have bought"]]}],"template":["I ",{"b":"H1"}," a lot in the last few years. After I graduated from college, I ",{"b":"H2"}," around South America for a month. Since then, I ",{"b":"H3"}," able to get a job with a new technology company in the city. Now I’m thinking about the future. Julia and I ",{"b":"H4"}," married next year, and then we ",{"b":"H5"}," looking for a house. We’d like to ",{"b":"H6"}," our own home before we start a family."]},{"letter":"I","points":4,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct phrase to complete each response.","questions":[{"id":"I1","stem":"A: Ugh. That meal wasn’t very good. — B: Really? I thought it was great. I _____ eaten more if they had cooked it!","opts":[["should","should have"],["would","would have"],["must","must have"]]},{"id":"I2","stem":"A: Cassandra looks upset. — B: She _____ gotten some bad news.","opts":[["should","should have"],["must","must have"],["would","would have"]]},{"id":"I3","stem":"A: Why wasn’t Roger at the meeting? — B: He _____ forgotten about it.","opts":[["should","should have"],["would","would have"],["could","could have"]]},{"id":"I4","stem":"A: I hope you don’t mind, but I paid the bill for dinner. — B: Oh, you _____ done that, but I do appreciate your kindness!","opts":[["wouldnt","wouldn't have"],["shouldnt","shouldn't have"],["maynot","may not have"]]}]},{"letter":"J","points":6,"per":"1 punto c/u","type":"reading-tf","instruction":"Read about TOMS Shoes. Then circle T (true) or F (false).","passageTitle":"TOMS Shoes","passage":["TOMS Shoes has become one of America’s newest successful businesses. TOMS Shoes is a company that makes and sells simple, lightweight shoes that are similar to the alpargata-style shoe worn by Argentinean farmers. Located in Santa Monica, California, TOMS Shoes was started by entrepreneur Blake Mycoskie in 2006. What makes this shoe company unique is that for every pair of shoes sold, TOMS donates a pair to a person in need.","While traveling through poor villages in Argentina in the mid-2000s, Mycoskie encountered numerous children without shoes. It was during that time that he had the idea to start a shoe company. Mycoskie returned to the United States, sold his online driver’s education company, and used that money to start TOMS.","Since Mycoskie started his one-for-one movement, his company has donated over 60 million pairs of shoes around the world. People ask Mycoskie why he chose to make and donate shoes. His response is that poor people without shoes to wear are at a greater risk to contract a soil-based disease like podoconiosis, which causes a person’s feet and lower legs to swell. In addition, shoes prevent feet from getting cuts and sores, which are painful and dangerous if infected.","The other reason Mycoskie chose to donate shoes is that shoes are often a required part of a child’s school uniform. Children without shoes are not allowed to attend school because their uniform is incomplete. Mycoskie believes that children who don’t have the opportunity to get an education also don’t have the opportunity to realize their potential."],"questions":[{"id":"J1","text":"TOMS Shoes has been around for a very long time."},{"id":"J2","text":"For every pair of shoes sold, TOMS Shoes donates two pairs."},{"id":"J3","text":"Blake Mycoskie sold his car online and used that money to start his company."},{"id":"J4","text":"Blake Mycoskie says that shoes protect people from soil-based diseases."},{"id":"J5","text":"A required part of a child’s school uniform is shoes."},{"id":"J6","text":"Blake Mycoskie believes that education allows people to realize their potential."}],"reading_photo":"media/written_v2/readings/i2_t2a_j.jpg","reading_photo_alt":"A pair of shoes."},{"letter":"K","points":4,"per":"1 punto c/u","type":"verb-fill","needsReview":true,"instruction":"Fill in the blank with the correct form of the verb.","questions":[{"id":"K1","pre":"Many people in the world don’t have a decent place to live. To help solve this problem, more low-cost housing needs","hint":"build","post":"."},{"id":"K2","pre":"Disease is still a problem in some countries. More vaccines should","hint":"produce","post":"so that everyone can live a healthy life."},{"id":"K3","pre":"Millions of stray animals are brought to animal shelters every year. A nationwide campaign should","hint":"undertake","post":"to encourage people to adopt these pets."},{"id":"K4","pre":"We have a lot of street crime in our city. More police officers have","hint":"train","post":"to patrol the community on foot."}]}],"item_schema_version":"F111_WRITTEN_V2"};

const EXAM_I2_T2_B = {"id":"I2_WRITTEN_L32_TEST2_B","nivel":"I2","contenido_real":true,"oficial":true,"titulo":"Examen Escrito · Prueba 2","unidades":"Unidades 9–16","leccion":32,"porcentaje":null,"ponderacion_configurable":true,"ponderacion_fuente":"plan_academico","ponderacion_por_plan":{"con_ina":5,"sin_ina":15},"subtitulo":"Unidades 9–16 · Lección 32","puntos_totales":50,"videos":{},"sections":[{"letter":"A","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"A","instruction":"Listen to the people talking. Check (✓) the correct answers.","questions":[{"id":"A1","stem":"Chris _____.","opts":[["earn","didn’t earn much last year"],["house","needs to buy a vacation house soon"],["accountant","has talked to his accountant"]]},{"id":"A2","stem":"Natalie thinks Chris should _____.","opts":[["boat","buy her a new boat"],["newaccountant","get a new accountant"],["club","join an investment club"]]}]},{"letter":"B","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"B","instruction":"Listen to the people talking. Check (✓) the correct answers.","questions":[{"id":"B1","stem":"Greta is worried about Melissa because Melissa _____.","opts":[["work","isn’t coming to work"],["depressed","has been acting depressed"],["project","stopped working on her project"]]},{"id":"B2","stem":"Connor thinks that he and Greta should _____.","opts":[["boyfriend","talk to Melissa’s boyfriend"],["ask","ask Melissa what’s wrong"],["helpproject","help Melissa with her project"]]}]},{"letter":"C","points":6,"per":"1 punto c/u","type":"mc-inline","instruction":"Circle the correct word or phrase to complete each sentence.","questions":[{"id":"C1","stem":"Typewriters have become obsolete _____ the invention of computers.","opts":[["before","before"],["since","since"]]},{"id":"C2","stem":"India has been an independent country _____ 60 years.","opts":[["for","for"],["at","at"]]},{"id":"C3","stem":"_____ Michael Jackson died in 2009, he had become famous around the world.","opts":[["bythetime","By the time"],["after","After"]]},{"id":"C4","stem":"The U.S. TV show Friends lasted _____ ten years.","opts":[["for","for"],["since","since"]]},{"id":"C5","stem":"_____ the civil rights movement of the 1960s, voting rights were restricted for African-Americans in many U.S. states.","opts":[["until","Until"],["once","Once"]]},{"id":"C6","stem":"The Berlin Wall was built _____ 1961.","opts":[["in","in"],["from","from"]]}]},{"letter":"D","points":5,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete each suggestion with the correct form of the verb.","questions":[{"id":"D1","a":"I need to make some extra money.","b":"What about ____ a part-time job?","hint":"get"},{"id":"D2","a":"I’m so disorganized. I need to learn how to organize my life.","b":"Have you thought about ____ a professional organizer?","hint":"hire"},{"id":"D3","a":"I want to buy a new sofa, but it’s too big to put in my car.","b":"You know, you can get it ____ by the store.","hint":"deliver"},{"id":"D4","a":"I’d like to improve my memory.","b":"It might be a good idea ____ a book on memory techniques.","hint":"read"},{"id":"D5","a":"Now that I have a new job, I just don’t have time to walk my dog during the week.","b":"Why don’t you have him ____ by a dog-walking service Monday through Friday?","hint":"walk"}]},{"letter":"E","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct word to complete each sentence.","questions":[{"id":"E1","stem":"When I go to Lydia for advice, she helps me focus on the practical issues. She’s very _____.","opts":[["ambitious","ambitious"],["pragmatic","pragmatic"],["naive","naive"]]},{"id":"E2","stem":"Richard is always arguing with his classmates. He doesn’t _____ them.","opts":[["getalong","get along with"],["keepup","keep up with"],["breakup","break up with"]]},{"id":"E3","stem":"Molly isn’t very compassionate. She seems uncaring and _____ about other people’s problems.","opts":[["timid","timid"],["resourceful","resourceful"],["insensitive","insensitive"]]},{"id":"E4","stem":"The basketball players are on strike and won’t play unless the owners give in to their _____ for better health insurance.","opts":[["demand","demand"],["suggestion","suggestion"],["prediction","prediction"]]},{"id":"E5","stem":"The first humans landed on the moon in 1969. It was a great _____.","opts":[["achievement","achievement"],["discovery","discovery"],["epidemic","epidemic"]]}]},{"letter":"F","points":5,"per":"1 punto c/u","type":"matching","instruction":"Match the clauses to make logical sentences.","left":[{"n":1,"text":"For a person to become successful, _____"},{"n":2,"text":"After I went to college, _____"},{"n":3,"text":"If I’d listened to my parents, _____"},{"n":4,"text":"I’ve been able to do well _____"},{"n":5,"text":"I didn’t accomplish much when I was younger _____"}],"right":[{"l":"a","text":"I became more responsible."},{"l":"b","text":"because I didn’t want to work hard."},{"l":"c","text":"since I started working."},{"l":"d","text":"I would have gone to college."},{"l":"e","text":"it’s necessary to have a good attitude."}]},{"letter":"G","points":5,"per":"1 punto c/u","type":"error-correction","needsReview":true,"instruction":"Circle the incorrect word in each sentence. Then write the correct word or words on the blank.","questions":[{"id":"G1","tokens":[{"text":"Elizabeth","word_index":0},{"text":" "},{"text":"Taylor","word_index":1},{"text":" "},{"text":"was","word_index":2},{"text":" "},{"text":"from","word_index":3},{"text":" "},{"text":"England","word_index":4},{"text":", "},{"text":"didn’t","word_index":5},{"text":" "},{"text":"she","word_index":6},{"text":"?"}]},{"id":"G2","tokens":[{"text":"In","word_index":0},{"text":" "},{"text":"order","word_index":1},{"text":" "},{"text":"climbing","word_index":2},{"text":" "},{"text":"Mount","word_index":3},{"text":" "},{"text":"Everest","word_index":4},{"text":", "},{"text":"you","word_index":5},{"text":" "},{"text":"need","word_index":6},{"text":" "},{"text":"to","word_index":7},{"text":" "},{"text":"be","word_index":8},{"text":" "},{"text":"in","word_index":9},{"text":" "},{"text":"top","word_index":10},{"text":" "},{"text":"physical","word_index":11},{"text":" "},{"text":"shape","word_index":12},{"text":"."}]},{"id":"G3","tokens":[{"text":"By","word_index":0},{"text":" "},{"text":"the","word_index":1},{"text":" "},{"text":"time","word_index":2},{"text":" "},{"text":"she’s","word_index":3},{"text":" "},{"text":"30","word_index":4},{"text":", "},{"text":"Anna","word_index":5},{"text":" "},{"text":"would","word_index":6},{"text":" "},{"text":"like","word_index":7},{"text":" "},{"text":"to","word_index":8},{"text":" "},{"text":"have","word_index":9},{"text":" "},{"text":"travel","word_index":10},{"text":" "},{"text":"the","word_index":11},{"text":" "},{"text":"world","word_index":12},{"text":"."}]},{"id":"G4","tokens":[{"text":"A","word_index":0},{"text":" "},{"text":"lot","word_index":1},{"text":" "},{"text":"of","word_index":2},{"text":" "},{"text":"charities","word_index":3},{"text":" "},{"text":"get","word_index":4},{"text":" "},{"text":"their","word_index":5},{"text":" "},{"text":"work","word_index":6},{"text":" "},{"text":"doing","word_index":7},{"text":" "},{"text":"by","word_index":8},{"text":" "},{"text":"volunteers","word_index":9},{"text":"."}]},{"id":"G5","tokens":[{"text":"Muhammad","word_index":0},{"text":" "},{"text":"Ali","word_index":1},{"text":", "},{"text":"that","word_index":2},{"text":" "},{"text":"was","word_index":3},{"text":" "},{"text":"born","word_index":4},{"text":" "},{"text":"Cassius","word_index":5},{"text":" "},{"text":"Clay","word_index":6},{"text":" "},{"text":"in","word_index":7},{"text":" "},{"text":"1942","word_index":8},{"text":", "},{"text":"was","word_index":9},{"text":" "},{"text":"nicknamed","word_index":10},{"text":" “"},{"text":"The","word_index":11},{"text":" "},{"text":"Greatest","word_index":12},{"text":"” "},{"text":"because","word_index":13},{"text":" "},{"text":"of","word_index":14},{"text":" "},{"text":"his","word_index":15},{"text":" "},{"text":"superior","word_index":16},{"text":" "},{"text":"boxing","word_index":17},{"text":" "},{"text":"skills","word_index":18},{"text":"."}]}]},{"letter":"H","points":6,"per":"1 punto c/u","type":"para-choice","instruction":"Choose the correct form of the verbs to complete the passage.","blanks":[{"id":"H1","opts":[["managed","’ve managed"],["wasmanaged","was managed"]]},{"id":"H2","opts":[["found","found"],["havefound","have found"]]},{"id":"H3","opts":[["being","’m being"],["been","’ve been"]]},{"id":"H4","opts":[["move","move"],["willmove","will move"]]},{"id":"H5","opts":[["dneed","’d need"],["llneed","’ll need"]]},{"id":"H6","opts":[["havehad","have had"],["willhavehad","will have had"]]}],"template":["I ",{"b":"H1"}," to achieve a lot recently. After I looked for a year or so, I ",{"b":"H2"}," a great new job. Since then, I ",{"b":"H3"}," able to feel more confident at work. Also, after looking for several months, I ",{"b":"H4"}," into a wonderful apartment next weekend. The apartment is very large, so I ",{"b":"H5"}," to buy some new furniture. By the end of the summer, I’d like to ",{"b":"H6"}," at least a few parties!"]},{"letter":"I","points":4,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct phrase to complete each response.","questions":[{"id":"I1","stem":"A: I’m so hungry. B: You _____ eaten something before we left.","opts":[["wouldhave","would have"],["mighthave","might have"],["shouldhave","should have"]]},{"id":"I2","stem":"A: Tabitha seems happy. B: Hmm. She _____ done well on her test.","opts":[["musthave","must have"],["shouldhave","should have"],["willhave","will have"]]},{"id":"I3","stem":"A: Why wasn’t Derek in school? B: He _____ been sick.","opts":[["mayhave","may have"],["wouldhave","would have"],["shouldhave","should have"]]},{"id":"I4","stem":"A: The coach was really angry with you. What happened? B: If I’d remembered to set my alarm clock, I _____ been late for practice.","opts":[["mustnot","must not have"],["shouldnt","shouldn’t have"],["wouldnthave","wouldn’t have"]]}]},{"letter":"J","points":6,"per":"1 punto c/u","type":"reading-tf","instruction":"Read about Groupon. Then circle T (true) or F (false).","title":"Groupon","paragraphs":["Groupon is one of today’s newest and most exciting successful businesses. Groupon, which offers discounted gift certificates that can be used at both local and national companies, is a web-based company with more than 35 million registered users.","Groupon, a combination of the words group and coupon, was created by Andrew Mason from Pittsburgh, Pennsylvania, in 2008. Mason was originally working on the Point, a social-justice web-based project that he thought would help solve the world’s big problems, like homelessness and hunger. Groupon was an afterthought project that Mason and his business associates hoped would pay the bills while they continued work on the Point.","Groupon is so popular because it offers people living in certain areas around the world the opportunity to buy products and services from local businesses at a big discount. Groupon offers one special deal each day with a minimum number of buyers. For a deal to be successful, the minimum number of buyers (for example, 2,000 people willing to buy a half-off coupon for a restaurant) need to agree to purchase the deal. The more people Groupon can find who agree to buy a product or service, the more it drives down the price, but Groupon also makes sure that the business offering the product doesn’t lose money in the process.","Mason feels that Groupon can be used as a tool for social change. He says, “When consumers are buying these half-off deals, they don’t realize it, but they’re playing their part in revitalizing their local economy and reversing the trend of people spending a larger amount of time in front of the computer screen … .”"],"questions":[{"id":"J1","text":"In 2008, Groupon was not Andrew Mason’s main project."},{"id":"J2","text":"Groupon was created to make money."},{"id":"J3","text":"Groupon offers deals from restaurants that are far-away."},{"id":"J4","text":"A certain number of people have to agree to buy a gift certificate so the deal works."},{"id":"J5","text":"Businesses that participate in Groupon often lose money."},{"id":"J6","text":"Andrew Mason thinks Groupon has a negative effect on social change."}],"reading_photo":"media/written_v2/readings/i2_t2b_j.jpg","reading_photo_alt":"A phone, cup and shopping bag."},{"letter":"K","points":4,"per":"1 punto c/u","type":"verb-fill","needsReview":true,"instruction":"Fill in the blank with the correct form of the verb.","questions":[{"id":"K1","pre":"Hunger is a real problem in our community. People should not","hint":"force","post":"to suffer from hunger because of the high cost of food."},{"id":"K2","pre":"Bullying is becoming a huge problem in schools. Teachers and students ought","hint":"require","post":"to take an anti-bullying seminar every year."},{"id":"K3","pre":"Company outsourcing is taking jobs away from people in our country. Local companies should","hint":"fine","post":"for each job they move to a foreign country."},{"id":"K4","pre":"Taxes on businesses and individuals are too high. Taxes have to","hint":"reduce","post":"in order to improve the economy."}]}],"listening_source":"original_mp3","item_schema_version":"F111_WRITTEN_V2"};

const EXAM_I1_T1_A = {"id":"I1_WRITTEN_L18_TEST1_A","nivel":"I1","contenido_real":true,"oficial":true,"titulo":"Examen Escrito · Prueba 1","unidades":"Unidades 1–8","leccion":18,"porcentaje":null,"ponderacion_configurable":true,"ponderacion_fuente":"plan_academico","ponderacion_por_plan":{"con_ina":5,"sin_ina":15},"subtitulo":"Unidades 1–8 · Lección 18","puntos_totales":50,"videos":{"listening_A":"P9CBuvBJNZY","listening_B":"Pi19RYAKGig"},"sections":[{"letter":"A","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"A","instruction":"Listen to Paulo and Georgia talking. Check (✓) the correct answers.","questions":[{"id":"A1","stem":"Georgia wishes she _____.","opts":[["betterjob","could do a better job"],["teacher","had another teacher"],["writer","could be a better writer"]]},{"id":"A2","stem":"Paulo thinks she should _____.","opts":[["write","write about it"],["change","change schools"],["talk","talk to her teacher"]]}]},{"letter":"B","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"B","instruction":"Listen to Dave and Michelle talking. Check (✓) the correct answers.","questions":[{"id":"B1","stem":"Michelle wants _____.","opts":[["pool","to plan a pool party"],["food","to know who's bringing the food"],["eat","to eat some chicken salad"]]},{"id":"B2","stem":"Michelle tells Dave to first _____.","opts":[["cutchicken","cut up the chicken"],["cutonions","cut up the onions and celery"],["cook","bake, barbecue, or broil the chicken"]]}]},{"letter":"C","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct words to complete the conversation.","questions":[{"id":"C1","stem":"Mr. Peterson: Dan, _____ you mind washing the dishes?","opts":[["should","should"],["could","could"],["would","would"]]},{"id":"C2","stem":"Dan: Can I do it later? I don't _____ to go to practice tonight.","opts":[["have","have"],["must","must"],["ought","ought"]]},{"id":"C3","stem":"Mr. Peterson: No. You _____ do it now. Our guests are arriving in an hour.","opts":[["needs","needs"],["should","should"],["would","would"]]},{"id":"C4","stem":"Dan: All right, but _____ you give me a few minutes to finish this video game?","opts":[["should","should"],["ought","ought"],["could","could"]]},{"id":"C5","stem":"Mr. Peterson: Well, OK, but _____ better start right after that.","opts":[["youll","you'll"],["youd","you'd"],["youve","you've"]]}]},{"letter":"D","points":6,"per":"1 punto c/u","type":"matching","instruction":"Match the answers with the questions.","left":[{"n":1,"text":"Where are you going on vacation next year? _____"},{"n":2,"text":"Did you go camping last summer? _____"},{"n":3,"text":"Have you ever been to a national park? _____"},{"n":4,"text":"Could you please call the travel agency? _____"},{"n":5,"text":"Can you tell me when you're arriving? _____"},{"n":6,"text":"How long are you going to be away? _____"}],"right":[{"l":"a","text":"In a few hours."},{"l":"b","text":"About two weeks."},{"l":"c","text":"Maybe I'll just stay home."},{"l":"d","text":"No, we went to the beach."},{"l":"e","text":"No, I haven't."},{"l":"f","text":"I'd be glad to."}]},{"letter":"E","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Read each conversation. Check (✓) the correct response.","questions":[{"id":"E1","stem":"A: Would you mind waiting here, please?","opts":[["cold","Sorry. I'm cold."],["notime","I'm sorry. I can't. I don't have time."],["agree","Yes, I agree. We are!"]]},{"id":"E2","stem":"A: What are you going to do Saturday?","opts":[["nothing","I probably won't do anything."],["fun","That doesn't sound like much fun."],["early","It's too early."]]},{"id":"E3","stem":"A: You'd better take a sweater with you.","opts":[["better","This one is better."],["thanks","Thanks. I will."],["should","Yes, you should."]]},{"id":"E4","stem":"A: Do you know where the nearest bus stop is?","opts":[["appreciate","That's great. I really appreciate it."],["see","Sure. Would you like to see them?"],["dont","No, I'm sorry. I don't."]]},{"id":"E5","stem":"A: I wish I could take a vacation.","opts":[["why","That's too bad. Why not?"],["mean","I know what you mean."],["either","I don't like to, either."]]}]},{"letter":"F","points":5,"per":"1 punto c/u","type":"para-fill","instruction":"Complete the paragraph with words from the box. One word will not be used.","box":["almost","enough","more","as","fewer","too"],"blanks":[{"id":"F1","hint":"word box"},{"id":"F2","hint":"word box"},{"id":"F3","hint":"word box"},{"id":"F4","hint":"word box"},{"id":"F5","hint":"word box"}],"template":["My city has some serious transportation problems. First, there aren't ",{"b":"F1"}," buses, and many of the buses are ",{"b":"F2"}," crowded. There is a subway system, but the subways are busy, too – they're as crowded ",{"b":"F3"}," the buses. Part of the problem is there's too little parking downtown. There should be either ",{"b":"F4"}," cars, or one or two ",{"b":"F5"}," parking garages."],"v2_word_bank":true},{"letter":"G","points":6,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct word or phrase to complete each sentence.","questions":[{"id":"G1","stem":"The city passed a new bill to build several new bike _____.","opts":[["lanes","lanes"],["lights","lights"],["spaces","spaces"]]},{"id":"G2","stem":"Your boots are wet. _____ before you walk on my clean floor.","opts":[["takeout","Take them out"],["turnoff","Turn them off"],["takeoff","Take them off"]]},{"id":"G3","stem":"Molly's new apartment is amazing. It's so bright and _____.","opts":[["rundown","run-down"],["dingy","dingy"],["modern","modern"]]},{"id":"G4","stem":"When I travel, I don't usually bring a large suitcase. I use my _____ instead.","opts":[["firstaid","first-aid kit"],["carryon","carry-on bag"],["vaccination","vaccination"]]},{"id":"G5","stem":"I only _____ free apps onto my tablet.","opts":[["download","download"],["backup","back up"],["rundown","run down"]]},{"id":"G6","stem":"Could you _____ the TV, please?","opts":[["turndown","turn down"],["takeout","take out"],["putdown","put down"]]}]},{"letter":"H","points":5,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete this conversation with the simple past or the present perfect of the verbs in parentheses.","questions":[{"id":"H1","blank_count":2},{"id":"H2","blank_count":1},{"id":"H3","blank_count":2},{"id":"H4","blank_count":1},{"id":"H5","blank_count":1}],"dialogue_lines":[["A: ",{"id":"H1","part":0}," you ever ",{"id":"H1","part":1}," (try) the Indian drink chai?"],["B: Yes, but I ",{"id":"H2","part":0}," (not have) any for a long time."],["A: When ",{"id":"H3","part":0}," you ",{"id":"H3","part":1}," (drink) it?"],["B: Last winter. I ",{"id":"H4","part":0}," (make) it for my roommate when the weather ",{"id":"H5","part":0}," (get) really cold."]]},{"letter":"I","points":4,"per":"1 punto c/u","type":"reading-tf","instruction":"Read about the Winter Carnival. Then circle T (true) or F (false).","passageTitle":"Quebec's Winter Carnival","passage":["Quebec's Winter Carnival is a special celebration in Canada. This holiday started about 50 years ago and lasts for 17 days each year. It celebrates the sights and sounds of winter.","The Winter Carnival has a special character called Bonhomme Carnaval. Bonhomme Carnaval looks like a snowman, but he is really a man in a snowman's costume. Bonhomme Carnaval is present at all of the carnival activities, and he plays an important role as the symbol of the celebration.","There are many exciting activities at the Winter Carnival. For example, there are night parades. There is also a snow sculpture display. This display is like an outdoor museum, where artists show sculptures they have made out of snow. Finally, there are many sporting events such as ski races, canoe races, and even a \"snow swim.\" The Winter Carnival has become very popular with tourists. Now almost a million people come to this northern city to visit the carnival each year."],"questions":[{"id":"I1","text":"Quebec's Winter Carnival started about 17 years ago."},{"id":"I2","text":"Bonhomme Carnaval is a man dressed as a snowman."},{"id":"I3","text":"The snow sculpture display takes place indoors."},{"id":"I4","text":"About a million tourists visit the carnival each year."}],"reading_photo":"media/written_v2/readings/i1_t1a_i.jpg","reading_photo_alt":"A snowy street."},{"letter":"J","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct word or phrase to complete each sentence.","questions":[{"id":"J1","stem":"Remember _____ the new software tomorrow.","opts":[["download","download"],["downloading","downloading"],["todownload","to download"]]},{"id":"J2","stem":"Do you know how often _____ texts to your friends?","opts":[["doyousend","do you send"],["send","send"],["yousend","you send"]]},{"id":"J3","stem":"I wish I _____ get better cell-phone service here.","opts":[["will","will"],["could","could"],["can","can"]]},{"id":"J4","stem":"This file is used _____ business reports.","opts":[["prepare","prepare"],["toprepare","to prepare"],["preparing","preparing"]]},{"id":"J5","stem":"_____ you receive a gift, make sure you write a thank-you note.","opts":[["before","Before"],["when","When"],["after","After"]]}]},{"letter":"K","points":5,"per":"1 punto c/u","type":"error-correction","needsReview":true,"instruction":"Circle the incorrect word in each sentence. Then write the correct word or words on the blank.","questions":[{"id":"K1","tokens":[{"text":"Where","word_index":0},{"text":" "},{"text":"did","word_index":1},{"text":" "},{"text":"you","word_index":2},{"text":" "},{"text":"born","word_index":3},{"text":"?"}]},{"id":"K2","tokens":[{"text":"As","word_index":0},{"text":" "},{"text":"a","word_index":1},{"text":" "},{"text":"teenager","word_index":2},{"text":", "},{"text":"I","word_index":3},{"text":" "},{"text":"didn't","word_index":4},{"text":" "},{"text":"like","word_index":5},{"text":" "},{"text":"to","word_index":6},{"text":" "},{"text":"take","word_index":7},{"text":" "},{"text":"away","word_index":8},{"text":" "},{"text":"the","word_index":9},{"text":" "},{"text":"trash","word_index":10},{"text":"."}]},{"id":"K3","tokens":[{"text":"Did","word_index":0},{"text":" "},{"text":"you","word_index":1},{"text":" "},{"text":"used","word_index":2},{"text":" "},{"text":"to","word_index":3},{"text":" "},{"text":"collect","word_index":4},{"text":" "},{"text":"comic","word_index":5},{"text":" "},{"text":"books","word_index":6},{"text":" "},{"text":"when","word_index":7},{"text":" "},{"text":"you","word_index":8},{"text":" "},{"text":"were","word_index":9},{"text":" "},{"text":"a","word_index":10},{"text":" "},{"text":"child","word_index":11},{"text":"?"}]},{"id":"K4","tokens":[{"text":"July","word_index":0},{"text":" "},{"text":"was","word_index":1},{"text":" "},{"text":"the","word_index":2},{"text":" "},{"text":"month","word_index":3},{"text":" "},{"text":"where","word_index":4},{"text":" "},{"text":"I","word_index":5},{"text":" "},{"text":"visited","word_index":6},{"text":" "},{"text":"my","word_index":7},{"text":" "},{"text":"grandparents","word_index":8},{"text":"."}]},{"id":"K5","tokens":[{"text":"Would","word_index":0},{"text":" "},{"text":"you","word_index":1},{"text":" "},{"text":"mind","word_index":2},{"text":" "},{"text":"open","word_index":3},{"text":" "},{"text":"the","word_index":4},{"text":" "},{"text":"window","word_index":5},{"text":"?"}]}]}],"item_schema_version":"F111_WRITTEN_V2"};

const EXAM_I1_T1_B = {"id":"I1_WRITTEN_L18_TEST1_B","nivel":"I1","contenido_real":true,"oficial":true,"titulo":"Examen Escrito · Prueba 1","unidades":"Unidades 1–8","leccion":18,"porcentaje":null,"ponderacion_configurable":true,"ponderacion_fuente":"plan_academico","ponderacion_por_plan":{"con_ina":5,"sin_ina":15},"subtitulo":"Unidades 1–8 · Lección 18","puntos_totales":50,"videos":{},"sections":[{"letter":"A","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"A","instruction":"Listen to Tom and Samantha talking. Check (✓) the correct answers.","questions":[{"id":"A1","stem":"Samantha wishes her neighbors’ dogs _____.","opts":[["liked","liked her"],["slept","slept more"],["quieter","were quieter"]]},{"id":"A2","stem":"Tom thinks she should _____.","opts":[["change","change her apartment"],["noise","make more noise"],["talk","talk to them"]]}]},{"letter":"B","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"B","instruction":"Listen to Sadie and Ian talking. Check (✓) the correct answers.","questions":[{"id":"B1","stem":"Ian wants _____.","opts":[["cake","to know how to make a birthday cake"],["sadie","Sadie to bring tacos to the party"],["whofood","to know who’s making the food"]]},{"id":"B2","stem":"Ian tells Sadie she first needs to _____.","opts":[["cook","cook the hamburger meat"],["salsa","put salsa over the tacos"],["cut","cut up onions, tomatoes, and cheese"]]}]},{"letter":"C","points":6,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct word or phrase to complete each sentence.","questions":[{"id":"C1","stem":"I couldn’t find a parking _____ on this street, so I had to park around the corner.","opts":[["space","space"],["station","station"],["jam","jam"]]},{"id":"C2","stem":"I left some clean clothes on your bed. Please _____.","opts":[["putdown","put them down"],["putaway","put them away"],["takeout","take them out"]]},{"id":"C3","stem":"Even though my neighborhood is old and _____, I still love it.","opts":[["rundown","run-down"],["convenient","convenient"],["modern","modern"]]},{"id":"C4","stem":"Do you think it will be warm enough to wear _____ in California?","opts":[["cash","cash"],["boots","hiking boots"],["sandals","sandals"]]},{"id":"C5","stem":"I backed up the files you wanted on this flash _____.","opts":[["slideshow","slideshow"],["drive","drive"],["file","file"]]},{"id":"C6","stem":"John forgot to _____ his jacket again.","opts":[["cleanup","clean up"],["throwout","throw out"],["hangup","hang up"]]}]},{"letter":"D","points":5,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete this conversation with the simple past or the present perfect of the verbs in parentheses.","questions":[{"id":"D1","blank_count":2},{"id":"D2","blank_count":1},{"id":"D3","blank_count":2},{"id":"D4","blank_count":1},{"id":"D5","blank_count":1}],"dialogue_lines":[["A: ",{"id":"D1","part":0}," you ever ",{"id":"D1","part":1}," (own) a pet?"],["B: Yes. In fact, I ",{"id":"D2","part":0}," (have) a dog when I was a teenager."],["A: You’re lucky! I ",{"id":"D3","part":0}," never ",{"id":"D3","part":1}," (have) a pet. What happened? Did you ",{"id":"D4","part":0}," (keep) it after you moved out of your parents’ house?"],["B: No. I ",{"id":"D5","part":0}," (give) it to my brother."]]},{"letter":"E","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Read each conversation. Check (✓) the correct response.","questions":[{"id":"E1","stem":"A: Would you mind driving me to the mall?","opts":[["sure","Sure. I have some."],["sorry","Sorry. I can’t today."],["thanks","Thanks. I appreciate it."]]},{"id":"E2","stem":"A: What are you going to do on vacation?","opts":[["badidea","That doesn’t sound like a good idea."],["howlong","You will? For how long?"],["trip","I guess I’ll take a trip."]]},{"id":"E3","stem":"A: You should bring your ATM card.","opts":[["right","You’re right. I should."],["did","Thanks. I already did."],["wont","Don’t worry. I won’t."]]},{"id":"E4","stem":"A: Do you know what time it is?","opts":[["thanks","Oh. Thanks a lot."],["noon","It’s noon."],["atnoon","At noon."]]},{"id":"E5","stem":"A: I wish I had a better job.","opts":[["glad","That’s great. I’m glad you like it."],["start","Oh, really? When do you start?"],["looking","Are you looking for another one?"]]}]},{"letter":"F","points":5,"per":"1 punto c/u","type":"para-fill","instruction":"Complete the paragraph with words from the box. One word will not be used.","box":["as","fewer","more","enough","less","too"],"blanks":[{"id":"F1","hint":"word box"},{"id":"F2","hint":"word box"},{"id":"F3","hint":"word box"},{"id":"F4","hint":"word box"},{"id":"F5","hint":"word box"}],"template":["There are a lot of things I don’t like about my new apartment. For one thing, it’s ",{"b":"F1"}," dark because there aren’t ",{"b":"F2"}," windows. Also, it isn’t as large ",{"b":"F3"}," my old apartment, and there are ",{"b":"F4"}," bedrooms. My last apartment had three bedrooms, and this one has only two. On the other hand, it costs a lot ",{"b":"F5"}," money. I used to pay $1,200 a month, and now I pay only $900."],"v2_word_bank":true},{"letter":"G","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct words to complete the conversation.","questions":[{"id":"G1","stem":"A: That was a delicious dinner, but what a mess! _____ better clean up.","opts":[["well","We’ll"],["wed","We’d"],["weve","We’ve"]]},{"id":"G2","stem":"B: OK. Where _____ we start?","opts":[["should","should"],["would","would"],["need","need"]]},{"id":"G3","stem":"A: _____ you get a plate from the kitchen for the leftover chicken?","opts":[["could","Could"],["should","Should"],["must","Must"]]},{"id":"G4","stem":"B: Sure. You know, we don’t _____ to do all the dishes tonight.","opts":[["must","must"],["have","have"],["should","should"]]},{"id":"G5","stem":"A: You’re right. We can do them tomorrow. Well, _____ you mind turning off the lights? It’s time for bed!","opts":[["can","can"],["could","could"],["would","would"]]}]},{"letter":"H","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct word or phrase to complete each sentence.","questions":[{"id":"H1","stem":"Be sure _____ the car at the end of the street.","opts":[["park","park"],["topark","to park"],["parking","parking"]]},{"id":"H2","stem":"Can you tell me what _____ ?","opts":[["ittemp","the temperature it is"],["temperature","the temperature"],["temperatureis","the temperature is"]]},{"id":"H3","stem":"I wish I _____ in a nicer neighborhood.","opts":[["lived","lived"],["willlive","will live"],["live","live"]]},{"id":"H4","stem":"GPS technology is used for _____ directions in your car.","opts":[["get","get"],["getting","getting"],["toget","to get"]]},{"id":"H5","stem":"_____ friends visit our apartment, we usually offer them tea or coffee.","opts":[["when","When"],["first","First"],["next","Next"]]}]},{"letter":"I","points":5,"per":"1 punto c/u","type":"error-correction","needsReview":true,"instruction":"Circle the incorrect word in each sentence. Then write the correct word or words on the blank.","questions":[{"id":"I1","tokens":[{"text":"Did","word_index":0},{"text":" "},{"text":"you","word_index":1},{"text":" "},{"text":"born","word_index":2},{"text":" "},{"text":"in","word_index":3},{"text":" "},{"text":"China","word_index":4},{"text":"?"}]},{"id":"I2","tokens":[{"text":"Please","word_index":0},{"text":" "},{"text":"let","word_index":1},{"text":" "},{"text":"the","word_index":2},{"text":" "},{"text":"dog","word_index":3},{"text":" "},{"text":"down","word_index":4},{"text":" "},{"text":"through","word_index":5},{"text":" "},{"text":"the","word_index":6},{"text":" "},{"text":"back","word_index":7},{"text":" "},{"text":"door","word_index":8},{"text":"."}]},{"id":"I3","tokens":[{"text":"I","word_index":0},{"text":" "},{"text":"use","word_index":1},{"text":" "},{"text":"to","word_index":2},{"text":" "},{"text":"drive","word_index":3},{"text":" "},{"text":"to","word_index":4},{"text":" "},{"text":"work","word_index":5},{"text":", "},{"text":"but","word_index":6},{"text":" "},{"text":"now","word_index":7},{"text":" "},{"text":"I","word_index":8},{"text":" "},{"text":"take","word_index":9},{"text":" "},{"text":"the","word_index":10},{"text":" "},{"text":"bus","word_index":11},{"text":"."}]},{"id":"I4","tokens":[{"text":"August","word_index":0},{"text":" "},{"text":"and","word_index":1},{"text":" "},{"text":"September","word_index":2},{"text":" "},{"text":"are","word_index":3},{"text":" "},{"text":"the","word_index":4},{"text":" "},{"text":"months","word_index":5},{"text":" "},{"text":"where","word_index":6},{"text":" "},{"text":"kids","word_index":7},{"text":" "},{"text":"usually","word_index":8},{"text":" "},{"text":"go","word_index":9},{"text":" "},{"text":"back","word_index":10},{"text":" "},{"text":"to","word_index":11},{"text":" "},{"text":"school","word_index":12},{"text":"."}]},{"id":"I5","tokens":[{"text":"Would","word_index":0},{"text":" "},{"text":"you","word_index":1},{"text":" "},{"text":"mind","word_index":2},{"text":" "},{"text":"clean","word_index":3},{"text":" "},{"text":"up","word_index":4},{"text":" "},{"text":"the","word_index":5},{"text":" "},{"text":"table","word_index":6},{"text":"?"}]}]},{"letter":"J","points":6,"per":"1 punto c/u","type":"matching","instruction":"Match the answers with the questions.","left":[{"n":1,"text":"What are you going to have for lunch? _____"},{"n":2,"text":"How did you like your steak? _____"},{"n":3,"text":"Have you finished your meal? _____"},{"n":4,"text":"Could you please pass me the bread? _____"},{"n":5,"text":"Can you tell me where I can get some breakfast? _____"},{"n":6,"text":"When are you going to have dinner? _____"}],"right":[{"l":"a","text":"Yes, I have, thank you."},{"l":"b","text":"Around six."},{"l":"c","text":"Of course. Here you are."},{"l":"d","text":"I think I’ll get some pizza."},{"l":"e","text":"It was delicious."},{"l":"f","text":"Sure. There is a coffee shop around the corner."}]},{"letter":"K","points":4,"per":"1 punto c/u","type":"reading-tf","instruction":"Read about Mardi Gras. Then circle T (true) or F (false).","passageTitle":"Mardi Gras in New Orleans","passage":["Mardi Gras is a popular holiday in New Orleans, Louisiana. “Mardi Gras” is the name for a special day in the early part of the year, but the celebration of Mardi Gras lasts for weeks.","People in New Orleans started to celebrate Mardi Gras in the 1700s. People went to dances or balls where they wore masks and special costumes, and they gathered together in the streets. In the 1800s, Mardi Gras became so popular that the government tried to limit the Mardi Gras season. But people continued to celebrate no matter what the government did.","Like parties and balls, parades are an important part of Mardi Gras. There are over 60 Mardi Gras parades every year. People ride in the parades and throw things to the crowds in the streets. For example, they throw necklaces, false money, and clothes. The people in the crowds try to catch as many things as they can. Mardi Gras is a very exciting time."],"questions":[{"id":"K1","text":"People celebrate Mardi Gras for only one day."},{"id":"K2","text":"Mardi Gras in New Orleans began in the 1800s."},{"id":"K3","text":"In the 1800s, Mardi Gras was very popular."},{"id":"K4","text":"People throw things during the parades."}],"reading_photo":"media/written_v2/readings/i1_t1b_k.jpg","reading_photo_alt":"Buildings with colorful decorations."}],"listening_source":"original_mp3","item_schema_version":"F111_WRITTEN_V2"};

const EXAM_I1_T2_A = {"id":"I1_WRITTEN_L32_TEST2_A","nivel":"I1","contenido_real":true,"oficial":true,"titulo":"Examen Escrito · Prueba 2","unidades":"Unidades 9–16","leccion":32,"porcentaje":null,"ponderacion_configurable":true,"ponderacion_fuente":"plan_academico","ponderacion_por_plan":{"con_ina":5,"sin_ina":15},"subtitulo":"Unidades 9–16 · Lección 32","puntos_totales":50,"videos":{"listening_A":"LnUHfDhr5EY","listening_B":"k-l68iiTXDQ"},"sections":[{"letter":"A","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"A","instruction":"Listen to Connor and Keiko talking. Check (✓) the correct answers.","questions":[{"id":"A1","stem":"Keiko has been _____.","opts":[["movie","making a movie"],["working","working"],["reading","reading thrillers"]]},{"id":"A2","stem":"Chase Taylor is _____.","opts":[["actor","an actor"],["scientist","a scientist"],["director","director"]]}]},{"letter":"B","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"B","instruction":"Listen to Austin and Teresa talking. Check (✓) the correct answers.","questions":[{"id":"B1","stem":"Austin's friend wanted Austin to _____.","opts":[["puttogether","put together a science project for him"],["give","give him a science project"],["take","take the project to the teacher"]]},{"id":"B2","stem":"Teresa said she would _____.","opts":[["think","think about it"],["givefriend","give the friend the project"],["refuse","refuse to help him"]]}]},{"letter":"C","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct words to complete the conversation.","questions":[{"id":"C1","stem":"A: This hiking trail is so beautiful. I really enjoy _____ my dogs here.","opts":[["walk","walk"],["towalk","to walk"],["walking","walking"]]},{"id":"C2","stem":"B: So _____. Uh-oh. There's a sign.","opts":[["ami","am I"],["doi","do I"],["cani","can I"]]},{"id":"C3","stem":"A: It _____ be new. What does it mean?","opts":[["must","must"],["should","should"],["will","will"]]},{"id":"C4","stem":"B: I think it means you _____ to walk dogs here.","opts":[["cant","can't"],["arentallowed","aren't allowed"],["donthave","don't have"]]},{"id":"C5","stem":"A: Oh, no. I guess we _____ gone to the park after all.","opts":[["wouldhave","would have"],["shouldhave","should have"],["musthave","must have"]]}]},{"letter":"D","points":6,"per":"1 punto c/u","type":"matching","instruction":"Match the clauses to make logical sentences.","left":[{"n":1,"text":"If I moved to the suburbs, _____"},{"n":2,"text":"If I get a high-paying job, _____"},{"n":3,"text":"If I pass the exam, _____"},{"n":4,"text":"If I found a million dollars, _____"},{"n":5,"text":"If my boyfriend wanted to break up with me, _____"},{"n":6,"text":"If I get a headache, _____"}],"right":[{"l":"a","text":"I'd feel sad."},{"l":"b","text":"I'll take some aspirin."},{"l":"c","text":"I'd go straight to the police."},{"l":"d","text":"I'll save more money."},{"l":"e","text":"I'd have to learn how to drive."},{"l":"f","text":"I won't have to go to summer school."}]},{"letter":"E","points":7,"per":"1 punto c/u","type":"mc-inline","instruction":"Read each conversation. Check (✓) the correct response.","questions":[{"id":"E1","stem":"A: What have you been doing recently?","opts":[["thanks","Great, thanks. And you?"],["job","I've been looking for a job."],["icecream","I've eaten ice cream."]]},{"id":"E2","stem":"A: I can't stand hot weather.","opts":[["neither","Neither am I."],["soiam","Well, so I am."],["dontmind","Really? I don't mind."]]},{"id":"E3","stem":"A: What would you do if you broke your friend's cell phone?","opts":[["givenaway","I would have given it away."],["dunno","I don't know. What would you do?"],["buy","I'll probably buy another cell phone."]]},{"id":"E4","stem":"A: What do you think that gesture means?","opts":[["goodbye","It could mean \"good-bye.\""],["probably","Yes, it probably does."],["thatswhat","Oh, that's what it means!"]]},{"id":"E5","stem":"A: What kinds of hobbies did you have as a child?","opts":[["reading","I've been reading a lot recently."],["video","I used to play video games."],["comic","I might collect comic books."]]},{"id":"E6","stem":"A: What were you doing when I called last night?","opts":[["watched","I watched some TV."],["shower","I was taking a shower."],["reading","I'm reading a book."]]},{"id":"E7","stem":"A: I told my boss a lie today.","opts":[["lesson","Well, you learned a lesson."],["wouldnt","I wouldn't have done that."],["thanks","Thanks. I think I'll do that."]]}]},{"letter":"F","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct word or phrase to complete each sentence.","questions":[{"id":"F1","stem":"I forgot my wallet. Could I _____ $10? I'll pay you back tomorrow.","opts":[["lend","lend"],["borrow","borrow"],["spend","spend"]]},{"id":"F2","stem":"We want to know what happened. Please _____ us the truth.","opts":[["offer","offer"],["tell","tell"],["make","make"]]},{"id":"F3","stem":"If Emily says she'll do something, she usually does. She's a very _____ person.","opts":[["strict","strict"],["reliable","reliable"],["moody","moody"]]},{"id":"F4","stem":"I thought I had lost my ATM card when, _____, I found it in my pocket.","opts":[["luckily","luckily"],["unfortunately","unfortunately"],["sadly","sadly"]]},{"id":"F5","stem":"Jennifer did an _____ job on her report. That’s why she got a raise.","opts":[["outstanding","outstanding"],["absurd","absurd"],["odd","odd"]]}]},{"letter":"G","points":6,"per":"1 punto c/u","type":"para-verb","needsReview":true,"instruction":"Complete this passage with the correct form of the verbs in parentheses.","blanks":[{"id":"G1","hint":"have"},{"id":"G2","hint":"drive"},{"id":"G3","hint":"hear"},{"id":"G4","hint":"work"},{"id":"G5","hint":"think"},{"id":"G6","hint":"not need"}],"template":["I wish I could find the perfect job. Two years ago, I ",{"b":"G1"}," a job at a hospital in another city. The job was great, but I hated ",{"b":"G2"}," there. While I was working at the hospital, I ",{"b":"G3"}," about this job near my home. I ",{"b":"G4"}," here for several months already, but now I ",{"b":"G5"}," about changing jobs again because the salary isn't great. If I find a better-paying job near my home, I ",{"b":"G6"}," to look for another job for a long time!"]},{"letter":"H","points":5,"per":"1 punto c/u","type":"reading-tf","instruction":"Read about Angkor Wat. Then circle T (true) or F (false).","passageTitle":"Angkor Wat","passage":["Angkor Wat is a famous monument in Cambodia. At one time, Angkor Wat was the capital of the Khmer Empire. The main temple at Angkor Wat was built as a burial place for Suryavarman II. He was an important Khmer king who lived in the twelfth century. Suryavarman II was responsible for introducing some aspects of Hinduism to his people. The temple at Angkor Wat has five towers — one tall central tower and four smaller towers. The five towers symbolize the five peaks on Mount Meru where, according to Hindu belief, the gods live.","Angkor Wat is famous for its beautiful stone carvings. It has the longest continuous bas-relief, or carved wall, in the world. The carvings show scenes from famous Hindu legends, tell the story of King Suryavarman’s life, and show how the Khmer people lived at the time the temple was built.","Although the temple was begun by Hindus, it was completed by Buddhist monks who lived there in the sixteenth century. As a result, Angkor Wat became an important destination for Buddhist pilgrims."],"questions":[{"id":"H1","text":"Angkor Wat was a famous city in Cambodia."},{"id":"H2","text":"Suryavarman II was a Hindu."},{"id":"H3","text":"There are five towers on Mount Meru."},{"id":"H4","text":"Angkor Wat was completed in the sixteenth century."},{"id":"H5","text":"Hindu monks lived in Angkor Wat after the Buddhists."}],"reading_photo":"media/written_v2/readings/i1_t2a_h.jpg","reading_photo_alt":"A stone gallery with carved columns."},{"letter":"I","points":7,"per":"1 punto c/u","type":"error-correction","needsReview":true,"instruction":"Circle the incorrect word in each sentence. Then write the correct word or words on the blank.","questions":[{"id":"I1","tokens":[{"text":"A","word_index":0},{"text":" "},{"text":"few","word_index":1},{"text":" "},{"text":"years","word_index":2},{"text":" "},{"text":"ago","word_index":3},{"text":", "},{"text":"there","word_index":4},{"text":" "},{"text":"are","word_index":5},{"text":" "},{"text":"a","word_index":6},{"text":" "},{"text":"lot","word_index":7},{"text":" "},{"text":"of","word_index":8},{"text":" "},{"text":"stores","word_index":9},{"text":" "},{"text":"in","word_index":10},{"text":" "},{"text":"our","word_index":11},{"text":" "},{"text":"neighborhood","word_index":12},{"text":"."}]},{"id":"I2","tokens":[{"text":"While","word_index":0},{"text":" "},{"text":"I","word_index":1},{"text":" "},{"text":"was","word_index":2},{"text":" "},{"text":"texting","word_index":3},{"text":" "},{"text":"my","word_index":4},{"text":" "},{"text":"sister","word_index":5},{"text":", "},{"text":"my","word_index":6},{"text":" "},{"text":"cell","word_index":7},{"text":" "},{"text":"phone","word_index":8},{"text":" "},{"text":"dies","word_index":9},{"text":"."}]},{"id":"I3","tokens":[{"text":"I","word_index":0},{"text":" "},{"text":"wouldn't","word_index":1},{"text":" "},{"text":"want","word_index":2},{"text":" "},{"text":"to","word_index":3},{"text":" "},{"text":"live","word_index":4},{"text":" "},{"text":"in","word_index":5},{"text":" "},{"text":"this","word_index":6},{"text":" "},{"text":"neighborhood","word_index":7},{"text":" "},{"text":"so","word_index":8},{"text":" "},{"text":"it's","word_index":9},{"text":" "},{"text":"too","word_index":10},{"text":" "},{"text":"noisy","word_index":11},{"text":"."}]},{"id":"I4","tokens":[{"text":"Children","word_index":0},{"text":" "},{"text":"have","word_index":1},{"text":" "},{"text":"been","word_index":2},{"text":" "},{"text":"play","word_index":3},{"text":" "},{"text":"soccer","word_index":4},{"text":" "},{"text":"on","word_index":5},{"text":" "},{"text":"this","word_index":6},{"text":" "},{"text":"field","word_index":7},{"text":" "},{"text":"for","word_index":8},{"text":" "},{"text":"years","word_index":9},{"text":"."}]},{"id":"I5","tokens":[{"text":"Los","word_index":0},{"text":" "},{"text":"Angeles","word_index":1},{"text":" "},{"text":"is","word_index":2},{"text":" "},{"text":"the","word_index":3},{"text":" "},{"text":"city","word_index":4},{"text":" "},{"text":"who","word_index":5},{"text":" "},{"text":"is","word_index":6},{"text":" "},{"text":"next","word_index":7},{"text":" "},{"text":"to","word_index":8},{"text":" "},{"text":"the","word_index":9},{"text":" "},{"text":"Pacific","word_index":10},{"text":" "},{"text":"Ocean","word_index":11},{"text":"."}]},{"id":"I6","tokens":[{"text":"Katherine","word_index":0},{"text":" "},{"text":"finds","word_index":1},{"text":" "},{"text":"mystery","word_index":2},{"text":" "},{"text":"novels","word_index":3},{"text":" "},{"text":"very","word_index":4},{"text":" "},{"text":"interested","word_index":5},{"text":"."}]},{"id":"I7","tokens":[{"text":"Gabe","word_index":0},{"text":" "},{"text":"asked","word_index":1},{"text":" "},{"text":"me","word_index":2},{"text":" "},{"text":"meeting","word_index":3},{"text":" "},{"text":"him","word_index":4},{"text":" "},{"text":"at","word_index":5},{"text":" "},{"text":"his","word_index":6},{"text":" "},{"text":"new","word_index":7},{"text":" "},{"text":"apartment","word_index":8},{"text":"."}]}]},{"letter":"J","points":5,"per":"1 punto c/u","type":"transform","needsReview":true,"instruction":"Change these sentences into passive sentences. Do not use the words in parentheses in the passive sentences.","example":{"prompt":"(They) grow bananas in Central America.","fixed_response":"Bananas are grown in Central America."},"questions":[{"id":"J1","prompt":"Edison invented the telephone."},{"id":"J2","prompt":"(People) eat sushi in Japan."},{"id":"J3","prompt":"William Shakespeare wrote Romeo and Juliet."},{"id":"J4","prompt":"A fire destroyed the hospital."},{"id":"J5","prompt":"(Someone) writes these stories for a newspaper."}]}],"item_schema_version":"F111_WRITTEN_V2"};

const EXAM_I1_T2_B = {"id":"I1_WRITTEN_L32_TEST2_B","nivel":"I1","contenido_real":true,"oficial":true,"titulo":"Examen Escrito · Prueba 2","unidades":"Unidades 9–16","leccion":32,"porcentaje":null,"ponderacion_configurable":true,"ponderacion_fuente":"plan_academico","ponderacion_por_plan":{"con_ina":5,"sin_ina":15},"subtitulo":"Unidades 9–16 · Lección 32","puntos_totales":50,"videos":{},"sections":[{"letter":"A","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"A","instruction":"Listen to Victoria and Jake talking. Check (✓) the correct answers.","questions":[{"id":"A1","stem":"Jake has not been _____.","opts":[["studying","studying much"],["reading","reading a mystery"],["writing","writing a novel"]]},{"id":"A2","stem":"Lydia White is the name of _____.","opts":[["wife","Jake’s wife"],["writer","a mystery writer"],["actress","a movie actress"]]}]},{"letter":"B","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"B","instruction":"Listen to Tara and Jack talking. Check (✓) the correct answers.","questions":[{"id":"B1","stem":"Tara’s boyfriend told her that he _____.","opts":[["late","didn’t like to be on time"],["wouldntchange","wouldn’t change for her"],["control","couldn’t control her"]]},{"id":"B2","stem":"Jack thinks she should _____.","opts":[["ask","ask him to be on time"],["notgoout","not go out with him anymore"],["getangry","get angry"]]}]},{"letter":"C","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct words to complete the conversation.","questions":[{"id":"C1","stem":"A: This river is great. I really enjoy _____ here.","opts":[["fishing","fishing"],["fish","fish"],["tofish","to fish"]]},{"id":"C2","stem":"B: So _____. Uh-oh. Do you see that sign?","opts":[["doi","do I"],["ami","am I"],["cani","can I"]]},{"id":"C3","stem":"A: Hmm. It _____ be new. What does it mean?","opts":[["will","will"],["must","must"],["can","can"]]},{"id":"C4","stem":"B: I think it means we _____ fish here.","opts":[["cant","can’t"],["arentallowed","aren’t allowed"],["donthaveto","don’t have to"]]},{"id":"C5","stem":"A: Oh, no. I guess we _____ gone to the lake instead.","opts":[["musthave","must have"],["wouldhave","would have"],["shouldhave","should have"]]}]},{"letter":"D","points":6,"per":"1 punto c/u","type":"matching","instruction":"Match the clauses to make logical sentences.","left":[{"n":1,"text":"If you joined a gym, _____"},{"n":2,"text":"If you don’t get enough sleep, _____"},{"n":3,"text":"If you get home late tonight, _____"},{"n":4,"text":"If you paid more attention in class, _____"},{"n":5,"text":"If you took the bus, _____"},{"n":6,"text":"If you work hard, _____"}],"right":[{"l":"a","text":"we’ll go to the mall tomorrow."},{"l":"b","text":"you’ll be successful."},{"l":"c","text":"you wouldn’t have to find a parking space."},{"l":"d","text":"you’d feel healthier."},{"l":"e","text":"you might get sick."},{"l":"f","text":"you’d get better grades."}]},{"letter":"E","points":7,"per":"1 punto c/u","type":"mc-inline","instruction":"Read each conversation. Check (✓) the correct response.","questions":[{"id":"E1","stem":"A: Have you been watching the news lately?","opts":[["watching","Yes, I have. I’ve been watching it every night."],["great","Gee, that’s great."],["usedto","Yes, I used to."]]},{"id":"E2","stem":"A: I’m interested in collecting old comic books.","opts":[["neither","Neither am I."],["not","Oh, I’m not."],["dont","Well, I don’t."]]},{"id":"E3","stem":"A: What would you do if you had an argument with a friend?","opts":[["looked","I’ve looked for a new friend."],["apologize","I’d apologize."],["called","I would have called."]]},{"id":"E4","stem":"A: What does that gesture mean?","opts":[["no","It probably means “no.”"],["means","Oh, that’s what it means."],["agree","Yes, I agree with you."]]},{"id":"E5","stem":"A: What was this city like before?","opts":[["pollution","It used to have a lot of pollution."],["buses","There are fewer buses."],["noisier","It might be noisier."]]},{"id":"E6","stem":"A: What were you doing when you got your lucky break?","opts":[["model","I’ve gotten a job as a model."],["restaurant","I’m working in a restaurant."],["acting","I was taking acting lessons."]]},{"id":"E7","stem":"A: Yesterday I ignored a phone call from my parents.","opts":[["would","No, I don’t think I would."],["answered","You should have answered."],["call","Why did you call them?"]]}]},{"letter":"F","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct word or phrase to complete each sentence.","questions":[{"id":"F1","stem":"I know you’re lying. Please don’t _____ it.","opts":[["refuse","refuse"],["disagree","disagree"],["deny","deny"]]},{"id":"F2","stem":"I was upset about the condition of my apartment, so I _____ a complaint to my landlord.","opts":[["gave","gave"],["made","made"],["told","told"]]},{"id":"F3","stem":"Scott always knows how to deal with difficult situations. He seems to be a very _____ person.","opts":[["levelheaded","level-headed"],["impatient","impatient"],["shorttempered","short-tempered"]]},{"id":"F4","stem":"I was on my way home from work when, _____ , I remembered that I forgot to turn off my computer.","opts":[["suddenly","suddenly"],["sadly","sadly"],["unfortunately","unfortunately"]]},{"id":"F5","stem":"I can’t believe I locked myself out of my house. I feel so _____.","opts":[["marvelous","marvelous"],["disgusting","disgusting"],["dumb","dumb"]]}]},{"letter":"G","points":6,"per":"1 punto c/u","type":"para-verb","needsReview":true,"instruction":"Complete this passage with the correct form of the verbs in parentheses.","blanks":[{"id":"G1","hint":"rent"},{"id":"G2","hint":"be"},{"id":"G3","hint":"stay"},{"id":"G4","hint":"live"},{"id":"G5","hint":"think"},{"id":"G6","hint":"find"}],"template":["I wish I could find the perfect place to live. Several years ago, I ",{"b":"G1"}," a house in the suburbs. The house was great, but I couldn’t stand ",{"b":"G2"}," so far away from everything, including my job. Then while I ",{"b":"G3"}," in that house, I heard about this apartment downtown. I ",{"b":"G4"}," here for only a few months, but now I ",{"b":"G5"}," about moving again because this apartment building is too noisy. If I ",{"b":"G6"}," a quieter apartment near my job, I won’t move again for a long time!"]},{"letter":"H","points":5,"per":"1 punto c/u","type":"transform","needsReview":true,"instruction":"Change these sentences into passive sentences. Do not use the words in parentheses in the passive sentences.","example":{"prompt":"(They) use the peso in Mexico.","fixed_response":"The peso is used in Mexico."},"questions":[{"id":"H1","prompt":"John Williams composed the music for Star Wars."},{"id":"H2","prompt":"(We) serve Chinese food in this restaurant."},{"id":"H3","prompt":"Many music fans attended Lady Gaga concerts last year."},{"id":"H4","prompt":"Sonia used a lot of computer paper."},{"id":"H5","prompt":"Do (people) grow rice in Korea?"}]},{"letter":"I","points":5,"per":"1 punto c/u","type":"reading-tf","instruction":"Read about the Taj Mahal. Then circle T (true) or F (false).","passageTitle":"The Taj Mahal","passage":["The Taj Mahal is a famous landmark in Agra, in northern India. It was built by Shah Jahan, the fifth Mughal emperor of India, as the burial place for his wife, Mumtaz Mahal. Mumtaz Mahal died in 1631. Construction at the Taj Mahal started a year later, and it took 20,000 laborers over twenty years to complete the buildings and gardens.","The main building at the Taj Mahal is the tomb where Mumtaz Mahal and Shah Jahan are buried. It is a square building constructed of white marble. There is a large dome on top of the building, which is surrounded by four minarets, or towers. Around the tomb is a large enclosed garden. The garden is divided into four parts and contains a long, rectangular reflecting pool. The design of the garden is a Muslim symbol for paradise, a place where everything is perfect.","The Taj Mahal is considered one of the most beautiful monuments in the world. The tomb itself has a simple but beautiful shape, and the gardens create an ideal place from which to view it."],"questions":[{"id":"I1","text":"Shah Jahan built the Taj Mahal as a monument to his wife."},{"id":"I2","text":"Construction of the Taj Mahal started in 1632."},{"id":"I3","text":"The Taj Mahal was built by 20 laborers."},{"id":"I4","text":"A minaret is another name for a dome."},{"id":"I5","text":"The design of the garden is a Muslim symbol for beauty."}],"reading_photo":"media/written_v2/readings/i1_t2b_i.jpg","reading_photo_alt":"A domed building and reflecting pool."},{"letter":"J","points":7,"per":"1 punto c/u","type":"error-correction","needsReview":true,"instruction":"Circle the incorrect word in each sentence. Then write the correct word or words on the blank.","questions":[{"id":"J1","tokens":[{"text":"In","word_index":0},{"text":" "},{"text":"a","word_index":1},{"text":" "},{"text":"few","word_index":2},{"text":" "},{"text":"years","word_index":3},{"text":", "},{"text":"the","word_index":4},{"text":" "},{"text":"population","word_index":5},{"text":" "},{"text":"of","word_index":6},{"text":" "},{"text":"older","word_index":7},{"text":" "},{"text":"people","word_index":8},{"text":" "},{"text":"are","word_index":9},{"text":" "},{"text":"get","word_index":10},{"text":" "},{"text":"much","word_index":11},{"text":" "},{"text":"larger","word_index":12},{"text":"."}]},{"id":"J2","tokens":[{"text":"Arlene","word_index":0},{"text":" "},{"text":"was","word_index":1},{"text":" "},{"text":"walking","word_index":2},{"text":" "},{"text":"down","word_index":3},{"text":" "},{"text":"the","word_index":4},{"text":" "},{"text":"street","word_index":5},{"text":" "},{"text":"when","word_index":6},{"text":" "},{"text":"someone","word_index":7},{"text":" "},{"text":"asks","word_index":8},{"text":" "},{"text":"her","word_index":9},{"text":" "},{"text":"for","word_index":10},{"text":" "},{"text":"directions","word_index":11},{"text":"."}]},{"id":"J3","tokens":[{"text":"Stacy","word_index":0},{"text":" "},{"text":"doesn’t","word_index":1},{"text":" "},{"text":"want","word_index":2},{"text":" "},{"text":"to","word_index":3},{"text":" "},{"text":"have","word_index":4},{"text":" "},{"text":"children","word_index":5},{"text":" "},{"text":"now","word_index":6},{"text":" "},{"text":"so","word_index":7},{"text":" "},{"text":"she’s","word_index":8},{"text":" "},{"text":"still","word_index":9},{"text":" "},{"text":"too","word_index":10},{"text":" "},{"text":"young","word_index":11},{"text":"."}]},{"id":"J4","tokens":[{"text":"Erica","word_index":0},{"text":" "},{"text":"has","word_index":1},{"text":" "},{"text":"been","word_index":2},{"text":" "},{"text":"ride","word_index":3},{"text":" "},{"text":"her","word_index":4},{"text":" "},{"text":"bike","word_index":5},{"text":" "},{"text":"to","word_index":6},{"text":" "},{"text":"work","word_index":7},{"text":" "},{"text":"recently","word_index":8},{"text":"."}]},{"id":"J5","tokens":[{"text":"My","word_index":0},{"text":" "},{"text":"friend","word_index":1},{"text":" "},{"text":"has","word_index":2},{"text":" "},{"text":"a","word_index":3},{"text":" "},{"text":"car","word_index":4},{"text":" "},{"text":"who","word_index":5},{"text":" "},{"text":"runs","word_index":6},{"text":" "},{"text":"on","word_index":7},{"text":" "},{"text":"alternative","word_index":8},{"text":" "},{"text":"fuel","word_index":9},{"text":"."}]},{"id":"J6","tokens":[{"text":"That","word_index":0},{"text":" "},{"text":"was","word_index":1},{"text":" "},{"text":"the","word_index":2},{"text":" "},{"text":"most","word_index":3},{"text":" "},{"text":"disgusted","word_index":4},{"text":" "},{"text":"food","word_index":5},{"text":" "},{"text":"I’ve","word_index":6},{"text":" "},{"text":"ever","word_index":7},{"text":" "},{"text":"eaten","word_index":8},{"text":"."}]},{"id":"J7","tokens":[{"text":"Mike","word_index":0},{"text":" "},{"text":"asked","word_index":1},{"text":" "},{"text":"me","word_index":2},{"text":" "},{"text":"taking","word_index":3},{"text":" "},{"text":"his","word_index":4},{"text":" "},{"text":"elderly","word_index":5},{"text":" "},{"text":"mother","word_index":6},{"text":" "},{"text":"to","word_index":7},{"text":" "},{"text":"the","word_index":8},{"text":" "},{"text":"doctor","word_index":9},{"text":"."}]}]}],"listening_source":"original_mp3","item_schema_version":"F111_WRITTEN_V2"};

const EXAM_B2_T1_A = {"id":"B2_WRITTEN_L18_TEST1_A","nivel":"B2","contenido_real":true,"oficial":true,"titulo":"Examen Escrito · Prueba 1","unidades":"Unidades 1–8","leccion":18,"porcentaje":null,"ponderacion_configurable":true,"ponderacion_fuente":"plan_academico","ponderacion_por_plan":{"con_ina":5,"sin_ina":15},"subtitulo":"Unidades 1–8 · Lección 18","puntos_totales":50,"videos":{"listening_A":"gRMSX0ckpmY","listening_B":"wFnfn3holPM"},"sections":[{"letter":"A","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"A","instruction":"Listen to Angela and John talking. Check (✓) the correct answers.","questions":[{"id":"A1","stem":"Angela and John are _____.","opts":[["gym","in a gym"],["park","in a park"],["johnhouse","at John’s house"]]},{"id":"A2","stem":"Angela doesn’t _____.","opts":[["exercise","exercise"],["weights","lift weights"],["jogging","go jogging"]]}]},{"letter":"B","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"B","instruction":"Listen to Nora and Ben talking. Check (✓) the correct answers.","questions":[{"id":"B1","stem":"Ben didn’t go to _____.","opts":[["acapulco","Acapulco"],["oaxaca","Oaxaca"],["puerto","Puerto Escondido"]]},{"id":"B2","stem":"Ben enjoyed the trip because he _____.","opts":[["sun","got a lot of sun"],["tourists","met a lot of tourists"],["surfing","went surfing"]]}]},{"letter":"C","points":4,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete each conversation. Use the correct form of be or do.","questions":[{"id":"C1","a":"Where are you from?","b":"I ____ from India."},{"id":"C2","a":"What ____ you do?","b":"I’m a pilot."},{"id":"C3","a":"____ you on vacation?","b":"Yes, I am."},{"id":"C4","a":"What ____ she play?","b":"She plays the guitar."}]},{"letter":"D","points":5,"per":"1 punto c/u","type":"para-fill","needsReview":true,"instruction":"Complete this story. Use the words from the box. One word will not be used.","box":["a little","many","nearly all","few","much","no one"],"blanks":[{"id":"D1","hint":"word box"},{"id":"D2","hint":"word box"},{"id":"D3","hint":"word box"},{"id":"D4","hint":"word box"},{"id":"D5","hint":"word box"}],"template":["I live in a nice neighborhood in a big city. There are ",{"b":"D1"}," nice stores and restaurants near my house. It’s busy during the day, but there isn’t ",{"b":"D2"}," traffic in the evening or at night. There is ",{"b":"D3"}," pollution, but ",{"b":"D4"}," thinks it’s going to be a big problem. There are many programs to help keep the city clean. I think that ",{"b":"D5"}," the people who live in my neighborhood like it."],"v2_word_bank":true},{"letter":"E","points":4,"per":"1 punto c/u","type":"reading-tf","instruction":"Read Brenda’s composition. Then circle T (true) or F (false).","passageTitle":"My Family","passage":["There are five people in my family. I have an older brother, and he works as an engineer. He got married a little while ago and moved to Atlanta. My sister is several years younger than I am. She’s still in high school and lives at home with my parents. My mother didn’t work when I was a child, but now she’s teaching part-time.","My father is a businessman. He works for a large international company and travels a lot for his job. In fact, he’s probably traveling somewhere right now. I left home a year ago to go to college, and I’m living in a different city. I go back home on vacation to visit my parents and my sister.","I enjoy spending time with my family."],"questions":[{"id":"E1","text":"Brenda has one brother and one sister."},{"id":"E2","text":"Her brother lives in the same city as her parents."},{"id":"E3","text":"Her mother isn’t working now."},{"id":"E4","text":"Brenda is living with her family."}],"reading_photo":"media/written_v2/readings/b2_t1a_e.jpg","reading_photo_alt":"A house entrance with plants."},{"letter":"F","points":6,"per":"1 punto c/u","type":"para-verb","needsReview":true,"instruction":"John is giving a guest a tour of his office. Complete the sentences. Use the simple present or the present continuous of the verbs given.","blanks":[{"id":"F1","hint":"not have"},{"id":"F2","hint":"work"},{"id":"F3","hint":"design"},{"id":"F4","hint":"not come"},{"id":"F5","hint":"get"},{"id":"F6","hint":"eat"}],"template":["I’d like to introduce you to some of the people here. First, this is Ms. Cartwright, our receptionist. Hmm. She ",{"b":"F1"}," time to talk with us right now, so let’s come back later. . . . This is Joel. He ",{"b":"F2"}," here on Tuesdays and Thursdays. Right now he ",{"b":"F3"}," an office building for an important customer. . . . And over here are Bill and Bryan. Usually they ",{"b":"F4"}," to the office on Tuesdays, but today they ",{"b":"F5"}," ready for a meeting this afternoon. I guess everyone else ",{"b":"F6"}," lunch now. Come on, I’ll show you where the cafeteria is."]},{"letter":"G","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct words to complete the sentences.","questions":[{"id":"G1","stem":"Dana serves passengers on an airplane. She’s a _____.","opts":[["flight","flight attendant"],["chef","chef"],["receptionist","receptionist"]]},{"id":"G2","stem":"Jonathan is my father’s brother. He’s my _____.","opts":[["grandfather","grandfather"],["cousin","cousin"],["uncle","uncle"]]},{"id":"G3","stem":"The party last night was fun. I _____ a good time.","opts":[["did","did"],["made","made"],["had","had"]]},{"id":"G4","stem":"Pat isn’t an actor, but he’s on a TV show. It’s a _____ about soccer.","opts":[["soap","soap opera"],["science","science fiction show"],["reality","reality show"]]},{"id":"G5","stem":"Derek is very fit. He _____ every day.","opts":[["weight","does weight training"],["piano","plays the piano"],["couch","sits on the couch"]]}]},{"letter":"H","points":6,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete this conversation. Use the past tense of the verbs given.","questions":[{"id":"H1","blank_count":2},{"id":"H2","blank_count":1},{"id":"H3","blank_count":1},{"id":"H4","blank_count":1},{"id":"H5","blank_count":2},{"id":"H6","blank_count":1}],"dialogue_lines":[["A: What ",{"id":"H1","part":0}," you ",{"id":"H1","part":1}," (do) last weekend?"],["B: Nothing special. What about you? ",{"id":"H2","part":0}," (be) you on vacation?"],["A: Yes, I ",{"id":"H3","part":0}," (be). I ",{"id":"H4","part":0}," (go) to Puerto Rico with my cousins."],["B: ",{"id":"H5","part":0}," you ",{"id":"H5","part":1}," (have) fun?"],["A: Yes, I ",{"id":"H6","part":0}," (do). I love to travel!"]]},{"letter":"I","points":6,"per":"1 punto c/u","type":"matching","instruction":"Match the answers with the questions.","left":[{"n":1,"text":"How often do you go to the movies?"},{"n":2,"text":"What’s playing at the movie theater this week?"},{"n":3,"text":"Are there any movie theaters in your neighborhood?"},{"n":4,"text":"I want to see a movie. Are you free tonight?"},{"n":5,"text":"Would you like to go to a movie on Saturday?"},{"n":6,"text":"Do you want to see the new Brad Pitt movie?"}],"right":[{"l":"a","text":"Yes, I do. I like him a lot."},{"l":"b","text":"Yes, I would."},{"l":"c","text":"Sometimes twice a month."},{"l":"d","text":"No, I’m not."},{"l":"e","text":"A horror movie."},{"l":"f","text":"No, there aren’t."}]},{"letter":"J","points":6,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct word or phrase to complete each conversation.","questions":[{"id":"J1","stem":"A: I like those earrings. — B: Do you mean _____?","opts":[["thatgold","that gold"],["thosegold","those gold"],["goldones","the gold ones"]]},{"id":"J2","stem":"A: Can you go to dinner with me tomorrow? — B: No, I’m sorry. I work _____ Saturdays.","opts":[["in","in"],["on","on"],["at","at"]]},{"id":"J3","stem":"A: Which shirt do you prefer? — B: I prefer the blue one. It’s _____ the orange one.","opts":[["thenice","the nice"],["nicer","nicer"],["nicerthan","nicer than"]]},{"id":"J4","stem":"A: How _____ do you go out to dinner? — B: About once a month.","opts":[["long","long"],["well","well"],["often","often"]]},{"id":"J5","stem":"A: Would you like to take a walk? — B: Yes, _____.","opts":[["do","I do"],["like","I’d like"],["love","I’d love to"]]},{"id":"J6","stem":"A: I’m looking for a drugstore. — B: I think _____ one on Main Street.","opts":[["its","it’s"],["thats","that’s"],["theres","there’s"]]}]},{"letter":"K","points":4,"per":"1 punto c/u","type":"arrange","needsReview":true,"instruction":"Arrange these words to make sentences.","questions":[{"id":"K1","prompt":"new / expensive / your / was / computer / very","final_punctuation":"?"},{"id":"K2","prompt":"ever / shop / hardly / I / department stores / in","final_punctuation":"."},{"id":"K3","prompt":"than / jacket / warmer / my / is / one / that","final_punctuation":"."},{"id":"K4","prompt":"volleyball / are / how / good / you / at","final_punctuation":"?"}]}],"item_schema_version":"F111_WRITTEN_V2"};

const EXAM_B2_T1_B = {"id":"B2_WRITTEN_L18_TEST1_B","nivel":"B2","contenido_real":true,"oficial":true,"titulo":"Examen Escrito · Prueba 1","unidades":"Unidades 1–8","leccion":18,"porcentaje":null,"ponderacion_configurable":true,"ponderacion_fuente":"plan_academico","ponderacion_por_plan":{"con_ina":5,"sin_ina":15},"subtitulo":"Unidades 1–8 · Lección 18","puntos_totales":50,"videos":{},"sections":[{"letter":"A","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"A","instruction":"Listen to Stephanie and Robert talking. Check (✓) the correct answers.","questions":[{"id":"A1","stem":"Robert works _____.","opts":[["morning","in the morning"],["afternoon","in the afternoon"],["night","at night"]]},{"id":"A2","stem":"Stephanie doesn’t _____.","opts":[["work","work"],["study","study"],["classes","have classes"]]}]},{"letter":"B","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"B","instruction":"Listen to John and Andrea talking. Check (✓) the correct answers.","questions":[{"id":"B1","stem":"On Saturday night, Andrea usually _____.","opts":[["home","stays home"],["dancing","goes dancing"],["movie","sees a movie"]]},{"id":"B2","stem":"Andrea enjoyed the dinner because _____.","opts":[["late","she likes to eat late"],["hungry","she was hungry"],["food","the food was good"]]}]},{"letter":"C","points":4,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete each conversation. Use the correct form of be or do.","questions":[{"id":"C1","a":"What’s his name?","b":"His name ____ Paul."},{"id":"C2","a":"What ____ you do?","b":"I’m a chef."},{"id":"C3","a":"Are you from Brazil?","b":"No, we ____."},{"id":"C4","a":"What kind of music ____ Vicky like?","b":"She likes reggae music."}]},{"letter":"D","points":5,"per":"1 punto c/u","type":"para-fill","needsReview":true,"instruction":"Complete this story. Use the words from the box. One word will not be used.","box":["a few","many","nearly all","a little","much","no one"],"blanks":[{"id":"D1","hint":"word box"},{"id":"D2","hint":"word box"},{"id":"D3","hint":"word box"},{"id":"D4","hint":"word box"},{"id":"D5","hint":"word box"}],"template":["I spent the summer at my cousin’s house in Royal Oak. It’s a great city. There isn’t ",{"b":"D1"}," crime, so I felt very safe. There are ",{"b":"D2"}," restaurants in Royal Oak, but ",{"b":"D3"}," of them are expensive, so we also ate home a lot. There are ",{"b":"D4"}," cheap ones, but they aren’t very good. There was only ",{"b":"D5"}," rain this summer. Most days were sunny and beautiful."],"v2_word_bank":true},{"letter":"E","points":4,"per":"1 punto c/u","type":"reading-tf","instruction":"Read Rod’s composition. Then circle T (true) or F (false).","passageTitle":"My Neighborhood","passage":["My neighborhood is close to the downtown area of the city. I live in a house, but a lot of people around me live in apartments. There are a few office buildings in my neighborhood. There aren’t any shopping malls, but it’s still very convenient. There’s a good shopping area only a few streets away. There’s a bank, and there are several restaurants and a couple of movie theaters. There’s also a barber shop, so I don’t need to walk very far to get a haircut!","My neighborhood is nice, but it’s changing. There’s more traffic, and it’s noisier than it was a few years ago. We still need better public transportation, and we also need more parks. I joined a community organization last year, and we’re working together to make our neighborhood a better place."],"questions":[{"id":"E1","text":"No one in Rod’s neighborhood lives in a house."},{"id":"E2","text":"There are some office buildings in his neighborhood."},{"id":"E3","text":"He can walk to get a haircut."},{"id":"E4","text":"He thinks public transportation is better than it was before."}],"reading_photo":"media/written_v2/readings/b2_t1b_e.jpg","reading_photo_alt":"A bicycle beside a path."},{"letter":"F","points":6,"per":"1 punto c/u","type":"para-verb","needsReview":true,"instruction":"Dan is introducing himself and his family. Complete the sentences. Use the simple present or the present continuous of the verbs given.","blanks":[{"id":"F1","hint":"study"},{"id":"F2","hint":"have"},{"id":"F3","hint":"work"},{"id":"F4","hint":"not work"},{"id":"F5","hint":"live"},{"id":"F6","hint":"take"}],"template":["My name is Dan, and I ",{"b":"F1"}," English at a university now. ","I ",{"b":"F2"}," one sister, Laura. ","She’s a server, and she ",{"b":"F3"}," at a restaurant four days a week. ","My parents ",{"b":"F4"}," now. They’re in their seventies. ","They ",{"b":"F5"}," in Miami. ","But, they ",{"b":"F6"}," a vacation in Australia right now."]},{"letter":"G","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct words to complete the sentences.","questions":[{"id":"G1","stem":"Louisa answers the phone and greets visitors to the office. She’s a _____.","opts":[["cashier","cashier"],["receptionist","receptionist"],["flight","flight attendant"]]},{"id":"G2","stem":"Carrie is my aunt’s daughter. She’s my _____.","opts":[["niece","niece"],["cousin","cousin"],["sister","sister"]]},{"id":"G3","stem":"I didn’t feel well yesterday, so I _____ the afternoon off.","opts":[["did","did"],["took","took"],["made","made"]]},{"id":"G4","stem":"I listen to music a lot. I especially enjoy _____.","opts":[["soap","soap operas"],["pop","pop"],["action","action"]]},{"id":"G5","stem":"Maria does _____ every morning before breakfast.","opts":[["yoga","yoga"],["tennis","tennis"],["swimming","swimming"]]}]},{"letter":"H","points":6,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete this conversation. Use the past tense of the verbs given.","questions":[{"id":"H1","blank_count":1},{"id":"H2","blank_count":1},{"id":"H3","blank_count":1},{"id":"H4","blank_count":1},{"id":"H5","blank_count":2},{"id":"H6","blank_count":1}],"dialogue_lines":[["A: ",{"id":"H1","part":0}," (be) you at home last night?"],["B: I ",{"id":"H2","part":0}," (be) at home until 8:00. Why?"],["A: Well, I ",{"id":"H3","part":0}," (call) around 8:30, but you ",{"id":"H4","part":0}," (not answer)."],["B: Why ",{"id":"H5","part":0}," you ",{"id":"H5","part":1}," (call)?"],["A: Oh, I just ",{"id":"H6","part":0}," (want) to chat."]]},{"letter":"I","points":6,"per":"1 punto c/u","type":"matching","instruction":"Match the answers with the questions.","left":[{"n":1,"text":"How often do you watch TV?"},{"n":2,"text":"What kinds of TV shows do you like?"},{"n":3,"text":"What are you watching now?"},{"n":4,"text":"Are there any good programs on TV tonight?"},{"n":5,"text":"Would you like to watch a football game with me?"},{"n":6,"text":"Do you like soap operas?"}],"right":[{"l":"a","text":"Yes, I’d love to."},{"l":"b","text":"No, there aren’t."},{"l":"c","text":"Usually every day."},{"l":"d","text":"I love game shows."},{"l":"e","text":"I’m watching a talk show."},{"l":"f","text":"No, I don’t like them."}]},{"letter":"J","points":6,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct word or phrase to complete each conversation.","questions":[{"id":"J1","stem":"A: Which camera do you like? — B: I like _____.","opts":[["thissmall","this small"],["theone","the one"],["smallone","the small one"]]},{"id":"J2","stem":"A: When do you usually go to bed? — B: _____ midnight.","opts":[["in","In"],["at","At"],["on","On"]]},{"id":"J3","stem":"A: Is the ring expensive? — B: Yes, but it’s _____ the necklace.","opts":[["thecheap","the cheap"],["cheaper","cheaper"],["cheaperthan","cheaper than"]]},{"id":"J4","stem":"A: How _____ are you at tennis? — B: I don’t play tennis.","opts":[["good","good"],["often","often"],["well","well"]]},{"id":"J5","stem":"A: _____ you like to go out to dinner tonight? — B: I’m sorry. I can’t.","opts":[["do","Do"],["would","Would"],["are","Are"]]},{"id":"J6","stem":"A: I need to mail this letter. — B: _____ a post office on Oak Street.","opts":[["its","It’s"],["theres","There’s"],["thats","That’s"]]}]},{"letter":"K","points":4,"per":"1 punto c/u","type":"arrange","needsReview":true,"instruction":"Arrange these words to make sentences.","questions":[{"id":"K1","prompt":"in / last / Marcos / was / Peru / week","final_punctuation":"?"},{"id":"K2","prompt":"goes / on / vacation / never / Lynn / away / almost","final_punctuation":"."},{"id":"K3","prompt":"than / cheaper / is / this sweater / one / that","final_punctuation":"."},{"id":"K4","prompt":"often / do / go / grocery store / you / the / how / to","final_punctuation":"?"}]}],"listening_source":"original_mp3","item_schema_version":"F111_WRITTEN_V2"};

const EXAM_B2_T2_A = {"id":"B2_WRITTEN_L32_TEST2_A","nivel":"B2","contenido_real":true,"oficial":true,"titulo":"Examen Escrito · Prueba 2","unidades":"Unidades 9–16","leccion":32,"porcentaje":null,"ponderacion_configurable":true,"ponderacion_fuente":"plan_academico","ponderacion_por_plan":{"con_ina":5,"sin_ina":15},"subtitulo":"Unidades 9–16 · Lección 32","puntos_totales":50,"videos":{"listening_A":"7FB2NnFGkYU","listening_B":"KX3kc8g5eDw"},"sections":[{"letter":"A","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"A","instruction":"Listen to the people talking. Check (✓) the correct answers.","questions":[{"id":"A1","stem":"Brandon _____.","opts":[["doesnt","doesn’t know Irina"],["works","works with Irina"],["talking","is talking with Irina"]]},{"id":"A2","stem":"Carlos _____.","opts":[["works","works with Brandon"],["school","went to high school with Brandon"],["meet","wants to meet Irina"]]}]},{"letter":"B","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"B","instruction":"Listen to Maria talking about her plans for the future. Check (✓) the correct answers.","questions":[{"id":"B1","stem":"Maria plans to _____.","opts":[["graduate","graduate soon"],["borrow","borrow money"],["job","get a job"]]},{"id":"B2","stem":"She wants to _____.","opts":[["roommate","find a new roommate"],["larger","look for a larger apartment"],["ownapt","have her own apartment"]]}]},{"letter":"C","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct words to complete the sentences.","questions":[{"id":"C1","stem":"A: _____ I take your order?","opts":[["may","May"],["will","Will"],["would","Would"]]},{"id":"C2","stem":"B: Yes. _____ have a hamburger with french fries, please.","opts":[["id","I’d"],["ill","I’ll"],["im","I’m"]]},{"id":"C3","stem":"A: And what _____ you like to drink with that?","opts":[["would","would"],["will","will"],["can","can"]]},{"id":"C4","stem":"B: _____ I have a soda with a lot of ice?","opts":[["would","Would"],["could","Could"],["will","Will"]]},{"id":"C5","stem":"B: _____ like a large one, please.","opts":[["ill","I’ll"],["ive","I’ve"],["id","I’d"]]}]},{"letter":"D","points":6,"per":"1 punto c/u","type":"matching","instruction":"Match the answers with the questions.","left":[{"n":1,"text":"What time of year should I go to Miami?"},{"n":2,"text":"What’s Dubai like?"},{"n":3,"text":"What sights can I see in Egypt?"},{"n":4,"text":"What are you going to do in Seoul?"},{"n":5,"text":"Have you been to Peru?"},{"n":6,"text":"How should I get around in New York?"}],"right":[{"l":"a","text":"You can visit the pyramids."},{"l":"b","text":"I’m going to go to the markets."},{"l":"c","text":"You should use the subway."},{"l":"d","text":"You should go in the winter."},{"l":"e","text":"It’s very busy."},{"l":"f","text":"Yes. I went last year."}]},{"letter":"E","points":5,"per":"1 punto c/u","type":"para-fill","instruction":"Kiko sent this email to her friend Jennifer. Complete the sentences with words from the box. One word will not be used.","box":["already","really","too","but","though","yet"],"blanks":[{"id":"E1","hint":"word box"},{"id":"E2","hint":"word box"},{"id":"E3","hint":"word box"},{"id":"E4","hint":"word box"},{"id":"E5","hint":"word box"}],"template":["Dear Jennifer, Greetings from Tokyo! I’ve been to Japan before, ",{"b":"E1"}," this trip is ",{"b":"E2"}," special. I’m meeting my husband’s grandparents! I’ve ",{"b":"E3"}," met his parents. They came to Los Angeles last year. The weather has been good – not ",{"b":"E4"}," hot or cold. We had some rain yesterday, ",{"b":"E5"},". See you in a week! Love, Kiko"],"v2_word_bank":true},{"letter":"F","points":5,"per":"1 punto c/u","type":"reading-tf","instruction":"Read about the Sahara Desert. Then circle T (true) or F (false).","passageTitle":"The Sahara Desert","passage":["The Sahara Desert is in northern Africa. It is bordered by the Atlantic Ocean on the west and the Red Sea on the east. It is the largest hot desert in the world, but it is not the largest desert in the world. Antarctica is the world’s largest desert. The Sahara is about 9,000,000 square kilometers (3,500,000 square miles). It is much larger than Australia and just a little smaller than the United States.","The Sahara is one of the driest places on earth. The average rainfall is less than 2.5 centimeters (1 inch) per year. However, some areas are even drier. The Libyan Desert is one of the six areas of the Sahara. In parts of the Libyan Desert, no rain falls for years at a time.","Most of the Sahara is flat, but there are some very high mountains in the western and central parts. The highest mountain, Emi Koussi, is over 3,400 meters (11,000 feet) high."],"questions":[{"id":"F1","text":"The Sahara is the largest desert in the world."},{"id":"F2","text":"The Sahara is larger than Australia."},{"id":"F3","text":"In most areas of the Sahara, no rain falls."},{"id":"F4","text":"The Libyan Desert is drier than other parts of the Sahara."},{"id":"F5","text":"The highest mountains are in the eastern part of the Sahara."}],"reading_photo":"media/written_v2/readings/b2_t2a_f.jpg","reading_photo_alt":"Sand dunes."},{"letter":"G","points":5,"per":"1 punto c/u","type":"error-correction","needsReview":true,"instruction":"Circle the incorrect word in each sentence. Then write the correct word on the blank.","questions":[{"id":"G1","tokens":[{"text":"Which","word_index":0},{"text":" "},{"text":"country","word_index":1},{"text":" "},{"text":"is","word_index":2},{"text":" "},{"text":"the","word_index":3},{"text":" "},{"text":"large","word_index":4},{"text":": "},{"text":"Brazil","word_index":5},{"text":", "},{"text":"Argentina","word_index":6},{"text":", "},{"text":"or","word_index":7},{"text":" "},{"text":"Colombia","word_index":8},{"text":"?"}]},{"id":"G2","tokens":[{"text":"How","word_index":0},{"text":" "},{"text":"long","word_index":1},{"text":" "},{"text":"is","word_index":2},{"text":" "},{"text":"Paris","word_index":3},{"text":" "},{"text":"from","word_index":4},{"text":" "},{"text":"London","word_index":5},{"text":"?"}]},{"id":"G3","tokens":[{"text":"I","word_index":0},{"text":" "},{"text":"hope","word_index":1},{"text":" "},{"text":"to","word_index":2},{"text":" "},{"text":"visiting","word_index":3},{"text":" "},{"text":"Italy","word_index":4},{"text":" "},{"text":"next","word_index":5},{"text":" "},{"text":"year","word_index":6},{"text":"."}]},{"id":"G4","tokens":[{"text":"Is","word_index":0},{"text":" "},{"text":"Mexico","word_index":1},{"text":" "},{"text":"most","word_index":2},{"text":" "},{"text":"expensive","word_index":3},{"text":" "},{"text":"than","word_index":4},{"text":" "},{"text":"Guatemala","word_index":5},{"text":"?"}]},{"id":"G5","tokens":[{"text":"Jenny","word_index":0},{"text":" "},{"text":"is","word_index":1},{"text":" "},{"text":"going","word_index":2},{"text":" "},{"text":"to","word_index":3},{"text":" "},{"text":"taking","word_index":4},{"text":" "},{"text":"a","word_index":5},{"text":" "},{"text":"trip","word_index":6},{"text":" "},{"text":"to","word_index":7},{"text":" "},{"text":"Costa","word_index":8},{"text":" "},{"text":"Rica","word_index":9},{"text":" "},{"text":"in","word_index":10},{"text":" "},{"text":"the","word_index":11},{"text":" "},{"text":"spring","word_index":12},{"text":"."}]}]},{"letter":"H","points":6,"per":"1 punto c/u","type":"mc-inline","instruction":"Read the first line of each conversation. Check (✓) the correct response.","questions":[{"id":"H1","stem":"A: What does your boyfriend look like? — B: _____.","opts":[["tall","He’s tall and handsome."],["couch","He’s the man sitting on the couch."],["blue","He’s the one in a blue T-shirt."]]},{"id":"H2","stem":"A: I love Mexican food. — B: _____.","opts":[["either","I don’t either."],["do","Really? I do."],["so","So do I."]]},{"id":"H3","stem":"A: What can I take for a headache? — B: _____.","opts":[["like","I’d like some pain medicine, please."],["can","Can I have some pain medicine?"],["why","Why don’t you take some pain medicine?"]]},{"id":"H4","stem":"A: What are you doing tonight? — B: _____.","opts":[["sure","Sure. I’d love to."],["work","I’m going to work late."],["no","No, I’m not."]]},{"id":"H5","stem":"A: I’m not in the mood for a movie. — B: _____.","opts":[["love","I’d love to."],["neither","Neither am I."],["great","Great! Let’s go."]]},{"id":"H6","stem":"A: Hey, you look really different! — B: _____.","opts":[["one","Yes, I got one last week."],["glasses","I know. I got new glasses."],["moved","I moved to a new apartment."]]}]},{"letter":"I","points":5,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete this conversation. Use the present perfect or the simple past of the verbs given.","questions":[{"id":"I1","blank_count":2},{"id":"I2","blank_count":1},{"id":"I3","blank_count":1},{"id":"I4","blank_count":2},{"id":"I5","blank_count":1}],"dialogue_lines":[["A: ",{"id":"I1","part":0}," you ever ",{"id":"I1","part":1}," (visit) a space center?"],["B: No, I ",{"id":"I2","part":0}," (not have). What about you?"],["A: I ",{"id":"I3","part":0}," (go) to the space center last summer in Texas."],["B: ",{"id":"I4","part":0}," you ",{"id":"I4","part":1}," (like) it?"],["A: It was amazing. My sister ",{"id":"I5","part":0}," (take) her children to the space center many times. They love to learn about space."]]},{"letter":"J","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct word or phrase to complete each sentence.","questions":[{"id":"J1","stem":"Tom isn’t blond. His hair is very _____.","opts":[["straight","straight"],["dark","dark"],["short","short"]]},{"id":"J2","stem":"I went to the drugstore yesterday and bought a tube of _____.","opts":[["tissues","tissues"],["cough","cough drops"],["toothpaste","toothpaste"]]},{"id":"J3","stem":"Martin likes to go away on weekends. Last Saturday, he _____ his truck to the beach.","opts":[["rode","rode"],["drove","drove"],["lost","lost"]]},{"id":"J4","stem":"I’d like to see some of our friends. Let’s invite Rick and Simone over to our house and have a _____.","opts":[["musical","musical"],["barbecue","barbecue"],["festival","film festival"]]},{"id":"J5","stem":"I wanted to change how I look, so I _____.","opts":[["credit","got a credit card"],["hobby","started a new hobby"],["beard","grew a beard"]]}]},{"letter":"K","points":4,"per":"1 punto c/u","type":"arrange","needsReview":true,"instruction":"Arrange these words to make sentences.","questions":[{"id":"K1","prompt":"to / idea / take / good / vitamins / it’s / a","final_punctuation":"."},{"id":"K2","prompt":"Jim / please / ask / call / to / me","final_punctuation":"."},{"id":"K3","prompt":"Diane / for / haven’t / I / years / two / seen","final_punctuation":"."},{"id":"K4","prompt":"talking / phone / the / Barbara is / woman / the / on","final_punctuation":"."}]}],"item_schema_version":"F111_WRITTEN_V2"};

const EXAM_B2_T2_B = {"id":"B2_WRITTEN_L32_TEST2_B","nivel":"B2","contenido_real":true,"oficial":true,"titulo":"Examen Escrito · Prueba 2","unidades":"Unidades 9–16","leccion":32,"porcentaje":null,"ponderacion_configurable":true,"ponderacion_fuente":"plan_academico","ponderacion_por_plan":{"con_ina":5,"sin_ina":15},"subtitulo":"Unidades 9–16 · Lección 32","puntos_totales":50,"videos":{},"sections":[{"letter":"A","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"A","instruction":"Listen to the people talking. Check (✓) the correct answers.","questions":[{"id":"A1","stem":"Elizabeth is _____.","opts":[["looking","looking for her husband"],["dinner","eating dinner"],["jason","talking with Jason"]]},{"id":"A2","stem":"Elizabeth’s husband has _____.","opts":[["blond","blond hair"],["glasses","glasses"],["beard","a beard"]]}]},{"letter":"B","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"B","instruction":"Listen to Victor talking about his plans for the future. Check (✓) the correct answers.","questions":[{"id":"B1","stem":"Victor _____.","opts":[["tenyears","left his job 10 years ago"],["stopped","just stopped working"],["artist","had a job as an artist"]]},{"id":"B2","stem":"He wants to _____.","opts":[["teacher","become an art teacher"],["work","start working right away"],["paint","learn how to paint"]]}]},{"letter":"C","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct words to complete the conversation.","questions":[{"id":"C1","stem":"A: _____ I help you?","opts":[["may","May"],["should","Should"],["will","Will"]]},{"id":"C2","stem":"B: Yes. _____ like some pain medicine, please.","opts":[["ill","I’ll"],["id","I’d"],["im","I’m"]]},{"id":"C3","stem":"A: _____ you like the large bottle or the small one?","opts":[["will","Will"],["can","Can"],["would","Would"]]},{"id":"C4","stem":"B: The large one, please. And _____ I have some cough drops, too? I have a terrible cough.","opts":[["would","would"],["could","could"],["will","will"]]},{"id":"C5","stem":"B: _____ have a small bag, please.","opts":[["id","I’d"],["ill","I’ll"],["ive","I’ve"]]}]},{"letter":"D","points":6,"per":"1 punto c/u","type":"matching","instruction":"Match the answers with the questions.","left":[{"n":1,"text":"What should I do in Costa Rica?"},{"n":2,"text":"What’s Kyoto like?"},{"n":3,"text":"How should I get to Madagascar?"},{"n":4,"text":"Where are you going to go on vacation?"},{"n":5,"text":"Have you been to Montreal?"},{"n":6,"text":"What should visitors do in Chicago?"}],"right":[{"l":"a","text":"They should try the pizza."},{"l":"b","text":"Yes, I have. I went in May."},{"l":"c","text":"It’s very beautiful."},{"l":"d","text":"You should fly there."},{"l":"e","text":"I’m going to go to Ecuador."},{"l":"f","text":"You should go to the beach."}]},{"letter":"E","points":5,"per":"1 punto c/u","type":"para-fill","instruction":"Billy sent this email to his friend Todd. Complete the sentences with words from the box. One word will not be used.","box":["and","ever","too","but","really","yet"],"blanks":[{"id":"E1","hint":"word box"},{"id":"E2","hint":"word box"},{"id":"E3","hint":"word box"},{"id":"E4","hint":"word box"},{"id":"E5","hint":"word box"}],"template":["Hi Todd! Have you gotten my postcard from Marrakech ",{"b":"E1"},"? We spent a week there, and then we went north. Yesterday we went to a market in Fez, ",{"b":"E2"}," today we’re going to visit a village in the desert. Morocco is ",{"b":"E3"}," interesting. This trip has been great, ",{"b":"E4"}," I need some rest. I hope I’m not ",{"b":"E5"}," tired for the camel ride tomorrow! Your friend, Billy"],"v2_word_bank":true},{"letter":"F","points":5,"per":"1 punto c/u","type":"reading-tf","instruction":"Read about the Indian Ocean. Then circle T (true) or F (false).","passageTitle":"The Indian Ocean","passage":["The Indian Ocean is one of the world’s great oceans, but it is smaller than the Atlantic Ocean and the Pacific Ocean. Africa is to the west of the Indian Ocean, Australia is to the east, Asia is to the north, and the Southern Ocean is to the south. On average, the Indian Ocean is about 4,000 meters (about 13,000 feet) deep. That means that it is deeper than the Atlantic Ocean, but it is not as deep as the Pacific Ocean. The deepest point in the Indian Ocean is near the southern coast of Java.","There are many islands in the Indian Ocean. Madagascar is the largest. Other large islands are Sumatra, Java, and Sri Lanka. These islands have beautiful beaches and have become very popular with tourists."],"questions":[{"id":"F1","text":"The Atlantic Ocean is larger than the Indian Ocean."},{"id":"F2","text":"Africa is to the east of the Indian Ocean."},{"id":"F3","text":"The Indian Ocean is deeper than the Atlantic Ocean."},{"id":"F4","text":"The deepest part of the Indian Ocean is off the coast of Australia."},{"id":"F5","text":"Java is larger than Madagascar."}],"reading_photo":"media/written_v2/readings/b2_t2b_f.jpg","reading_photo_alt":"A beach and blue water."},{"letter":"G","points":5,"per":"1 punto c/u","type":"error-correction","needsReview":true,"instruction":"Circle the incorrect word in each sentence. Then write the correct word on the blank.","questions":[{"id":"G1","tokens":[{"text":"Which","word_index":0},{"text":" "},{"text":"continent","word_index":1},{"text":" "},{"text":"is","word_index":2},{"text":" "},{"text":"the","word_index":3},{"text":" "},{"text":"larger","word_index":4},{"text":": "},{"text":"Asia","word_index":5},{"text":", "},{"text":"North","word_index":6},{"text":" "},{"text":"America","word_index":7},{"text":", "},{"text":"or","word_index":8},{"text":" "},{"text":"Africa","word_index":9},{"text":"?"}]},{"id":"G2","tokens":[{"text":"Why","word_index":0},{"text":" "},{"text":"deep","word_index":1},{"text":" "},{"text":"is","word_index":2},{"text":" "},{"text":"the","word_index":3},{"text":" "},{"text":"Pacific","word_index":4},{"text":" "},{"text":"Ocean","word_index":5},{"text":"?"}]},{"id":"G3","tokens":[{"text":"I’d","word_index":0},{"text":" "},{"text":"like","word_index":1},{"text":" "},{"text":"to","word_index":2},{"text":" "},{"text":"climbing","word_index":3},{"text":" "},{"text":"Mount","word_index":4},{"text":" "},{"text":"Everest","word_index":5},{"text":" "},{"text":"some","word_index":6},{"text":" "},{"text":"day","word_index":7},{"text":"."}]},{"id":"G4","tokens":[{"text":"The","word_index":0},{"text":" "},{"text":"Nile","word_index":1},{"text":" "},{"text":"River","word_index":2},{"text":" "},{"text":"is","word_index":3},{"text":" "},{"text":"longest","word_index":4},{"text":" "},{"text":"than","word_index":5},{"text":" "},{"text":"the","word_index":6},{"text":" "},{"text":"Mississippi","word_index":7},{"text":" "},{"text":"River","word_index":8},{"text":"."}]},{"id":"G5","tokens":[{"text":"I’m","word_index":0},{"text":" "},{"text":"going","word_index":1},{"text":" "},{"text":"to","word_index":2},{"text":" "},{"text":"visiting","word_index":3},{"text":" "},{"text":"Niagara","word_index":4},{"text":" "},{"text":"Falls","word_index":5},{"text":" "},{"text":"next","word_index":6},{"text":" "},{"text":"year","word_index":7},{"text":"."}]}]},{"letter":"H","points":6,"per":"1 punto c/u","type":"mc-inline","instruction":"Read the first line of each conversation. Check (✓) the correct response.","questions":[{"id":"H1","stem":"A: What color is your brother’s hair? — B: _____.","opts":[["length","It’s medium length."],["dark","It’s dark brown."],["curly","It’s very curly."]]},{"id":"H2","stem":"A: I’m not crazy about American food. — B: _____.","opts":[["really","Really? Are you?"],["so","So am I."],["not","I’m not either."]]},{"id":"H3","stem":"A: Could I have something for insomnia? — B: _____.","opts":[["thank","Thank you. I do."],["take","OK, I’ll take it."],["tea","Try this herbal tea."]]},{"id":"H4","stem":"A: Are you doing anything tomorrow night? — B: _____.","opts":[["come","Would you like to come?"],["movie","Yes, I’m going to see a movie."],["thanks","All right. Thanks a lot."]]},{"id":"H5","stem":"A: I really enjoy dancing. — B: _____.","opts":[["so","So do I."],["why","Why not?"],["cant","I can’t either."]]},{"id":"H6","stem":"A: You’ve really changed! — B: _____.","opts":[["right","That’s right. I do!"],["good","Pretty good, thanks."],["hairstyle","I have a new hairstyle."]]}]},{"letter":"I","points":5,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete this conversation. Use the present perfect or the simple past of the verbs given.","questions":[{"id":"I1","blank_count":2},{"id":"I2","blank_count":1},{"id":"I3","blank_count":1},{"id":"I4","blank_count":2},{"id":"I5","blank_count":1}],"dialogue_lines":[["A: ",{"id":"I1","part":0}," you ever ",{"id":"I1","part":1}," (try) lamb curry?"],["B: Yes. I ",{"id":"I2","part":0}," (eat) it many times. How about you?"],["A: I ",{"id":"I3","part":0}," (order) it for the first time last night."],["B: What ",{"id":"I4","part":0}," you ",{"id":"I4","part":1}," (think) of it?"],["A: It was spicy. I ",{"id":"I5","part":0}," (have) a lot of spicy food before, but this was too spicy!"]]},{"letter":"J","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct word or phrase to complete each sentence.","questions":[{"id":"J1","stem":"Betty is medium _____. She’s about 171 cm (5 feet 7) tall.","opts":[["looks","looks"],["hair","hair"],["height","height"]]},{"id":"J2","stem":"Kim went to a drugstore yesterday and bought a _____ of pain medicine.","opts":[["tube","tube"],["bottle","bottle"],["can","can"]]},{"id":"J3","stem":"Martin _____ a bike for the first time yesterday.","opts":[["rode","rode"],["drove","drove"],["wore","wore"]]},{"id":"J4","stem":"I love live performances, so I bought tickets for a _____ this weekend.","opts":[["picnic","picnic"],["beach","beach party"],["rock","rock concert"]]},{"id":"J5","stem":"I wanted to change my appearance, so I _____.","opts":[["sport","learned a new sport"],["dyed","dyed my hair"],["loan","got a bank loan"]]}]},{"letter":"K","points":4,"per":"1 punto c/u","type":"arrange","needsReview":true,"instruction":"Arrange these words to make sentences.","questions":[{"id":"K1","prompt":"to / important / regularly / it’s / exercise","final_punctuation":"."},{"id":"K2","prompt":"come / please / George / tell / early / to","final_punctuation":"."},{"id":"K3","prompt":"lived / long / for / in Japan / I’ve / time / a","final_punctuation":"."},{"id":"K4","prompt":"with / man / Joe is / the / beard / the","final_punctuation":"."}]}],"listening_source":"original_mp3","item_schema_version":"F111_WRITTEN_V2"};

const EXAM_B1_T1_A = {"id":"B1_WRITTEN_L18_TEST1_A","nivel":"B1","contenido_real":true,"oficial":true,"titulo":"Examen Escrito · Prueba 1","unidades":"Unidades 1–8","leccion":18,"porcentaje":null,"ponderacion_configurable":true,"ponderacion_fuente":"plan_academico","ponderacion_por_plan":{"con_ina":5,"sin_ina":15},"subtitulo":"Unidades 1–8 · Lección 18","puntos_totales":50,"videos":{"listening_A":"YZoVQWJ-lkw","listening_B":"45NhwUcz8sg"},"sections":[{"letter":"A","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"A","instruction":"Listen to the people talking. Check (✓) the correct answers.","questions":[{"id":"A1","stem":"The woman spells her name _____.","opts":[["louisa","L-O-U-I-S-A"],["luisa","L-U-I-S-A"],["lusia","L-U-S-I-A"]]},{"id":"A2","stem":"Her name is _____.","opts":[["spanish","Spanish"],["american","American"],["italian","Italian"]]}]},{"letter":"B","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"B","instruction":"Listen to the people talking. Check (✓) the correct answers.","questions":[{"id":"B1","stem":"There’s no _____ in the kitchen.","opts":[["stove","stove"],["microwave","microwave oven"],["refrigerator","refrigerator"]]},{"id":"B2","stem":"Michael’s apartment doesn’t have _____.","opts":[["view","a view"],["yard","a yard"],["kitchen","a nice kitchen"]]}]},{"letter":"C","points":6,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete the conversation. Use the correct form of be.","questions":[{"id":"C1","blank_count":1},{"id":"C2","blank_count":1},{"id":"C3","blank_count":1},{"id":"C4","blank_count":1},{"id":"C5","blank_count":1},{"id":"C6","blank_count":1}],"dialogue_lines":[["Jack: Excuse me. ",{"id":"C1","part":0}," you Isabel?"],["Isabel: Yes, I ",{"id":"C2","part":0},"."],["Jack: ",{"id":"C3","part":0}," your family from Mexico?"],["Isabel: No. We ",{"id":"C4","part":0}," from Brazil."],["Jack: What ",{"id":"C5","part":0}," your first language, Isabel?"],["Isabel: It ",{"id":"C6","part":0}," Portuguese."]]},{"letter":"D","points":6,"per":"1 punto c/u","type":"table-fill","needsReview":true,"instruction":"Complete this chart.","headers":["Subjects","Possessives"],"rows":[{"id":"D1","left":"I"},{"id":"D2","left":"you"},{"id":"D0","left":"he","fixed":"his"},{"id":"D3","left":"she"},{"id":"D4","left":"we"},{"id":"D5","left":"they"},{"id":"D6","left":"Mary"}]},{"letter":"E","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct words to complete the sentences.","questions":[{"id":"E1","stem":"Robert is handsome. He’s very _____.","opts":[["friendly","friendly"],["goodlooking","good-looking"],["serious","serious"]]},{"id":"E2","stem":"Anne works in a store, and she handles money. She’s a _____.","opts":[["cashier","cashier"],["pilot","pilot"],["musician","musician"]]},{"id":"E3","stem":"Mia doesn’t like her job. It’s very _____.","opts":[["interesting","interesting"],["exciting","exciting"],["boring","boring"]]},{"id":"E4","stem":"Mario is Celia’s father. Celia is Mario’s _____.","opts":[["wife","wife"],["daughter","daughter"],["sister","sister"]]},{"id":"E5","stem":"It’s 10:00 A.M., and Zachary is sleeping. He gets up late _____ Saturdays.","opts":[["at","at"],["on","on"],["in","in"]]}]},{"letter":"F","points":6,"per":"1 punto c/u","type":"para-fill","instruction":"Complete the conversation. Use the words in the box. (You will not use all the words).","box":["it’s","these","they’re","your","there","they","where is","you’re"],"blanks":[{"id":"F1","hint":"word box"},{"id":"F2","hint":"word box"},{"id":"F3","hint":"word box"},{"id":"F4","hint":"word box"},{"id":"F5","hint":"word box"},{"id":"F6","hint":"word box"}],"template":["Joey: Kate, ",{"b":"F1"}," my cell phone?\nKate: I don’t know, but ",{"b":"F2"}," is a cell phone on the dresser.\nJoey: Oh, good. ",{"b":"F3"}," my phone. And are ",{"b":"F4"}," my glasses?\nKate: No, ",{"b":"F5"}," aren’t. ",{"b":"F6"}," glasses are in the kitchen.\nJoey: Great. Thanks."],"v2_word_bank":true,"v2_dialogue_layout":true},{"letter":"G","points":3,"per":"1 punto c/u","type":"para-choice","instruction":"Circle the correct words.","blanks":[{"id":"G1","opts":[["and","and"],["but","but"]]},{"id":"G2","opts":[["so","so"],["but","but"]]},{"id":"G3","opts":[["so","so"],["but","but"]]}],"template":["1. It’s cold today, ",{"b":"G1"}," it’s very windy. ","2. It’s noon, ",{"b":"G2"}," we’re eating lunch. ","3. John is wearing shoes, ",{"b":"G3"}," he isn’t wearing socks."]},{"letter":"H","points":4,"per":"1 punto c/u","type":"short-write","needsReview":true,"instruction":"Write the missing questions.","questions":[{"id":"H1","prompt":"B: I’m fine, thanks."},{"id":"H2","prompt":"B: I’m 28 years old."},{"id":"H3","prompt":"B: I’m a salesperson."},{"id":"H4","prompt":"B: I work in a shoe store."}]},{"letter":"I","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct responses.","questions":[{"id":"I1","stem":"A: Have a good evening! — B: _____.","opts":[["nice","It’s nice to meet you."],["notbad","Not bad, thanks."],["goodnight","Thanks. Good night, Ashley."]]},{"id":"I2","stem":"A: What’s Marta like? — B: _____.","opts":[["mexico","She’s from Mexico."],["nice","She’s very nice."],["eighteen","She’s eighteen."]]},{"id":"I3","stem":"A: I need a pen. — B: _____.","opts":[["see","Let me see. Yes, it is."],["noproblem","No problem. Thank you."],["pen","There’s a pen on the desk."]]},{"id":"I4","stem":"A: When do you study? — B: _____.","opts":[["yes","Yes, a lot."],["school","At school."],["evening","In the evening."]]},{"id":"I5","stem":"A: Where are my keys? — B: _____.","opts":[["hat","They’re under your hat."],["backpack","It’s on your backpack."],["three","There are three."]]}]},{"letter":"J","points":6,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete these sentences. Use the present continuous of the verbs in the box.","box":["do","not work","watch","not have","rain","wear"],"questions":[{"id":"J1","a":"A: What are you doing right now?","b":"B: We ____ TV.","hint":"watch"},{"id":"J2","a":"It ____ , but I’m not wearing a raincoat.","b":"","hint":"rain"},{"id":"J3","a":"Betty and Jill aren’t hungry, so they ____ lunch right now.","b":"","hint":"not have"},{"id":"J4","a":"A: What ____ Carol ____ ?","b":"B: She’s checking her messages.","hint":"do"},{"id":"J5","a":"A: ____ you ____ shorts?","b":"B: No, I’m not. It’s cold today.","hint":"wear"},{"id":"J6","a":"A: Is Joyce at work now?","b":"B: No, she ____ today. It’s Sunday.","hint":"not work"}]},{"letter":"K","points":5,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete these conversations. Use the correct form of the verb in parentheses.","questions":[{"id":"K1","a":"A: Where do you live?","b":"B: I ____ in the suburbs with my family.","hint":"live"},{"id":"K2","a":"A: ____ you ____ any children?","b":"B: Yes, we have two children.","hint":"have"},{"id":"K3","a":"A: Do you drive to work?","b":"B: No, I ____ . I take the bus.","hint":"not do"},{"id":"K4","a":"A: ____ your wife ____ ?","b":"B: Yes, she works in a hospital.","hint":"work"},{"id":"K5","a":"A: What ____ she ____ ?","b":"B: She’s a nurse.","hint":"do"}]}],"item_schema_version":"F111_WRITTEN_V2"};

const EXAM_B1_T2_A = {"id":"B1_WRITTEN_L32_TEST2_A","nivel":"B1","contenido_real":true,"oficial":true,"titulo":"Examen Escrito · Prueba 2","unidades":"Unidades 9–16","leccion":32,"porcentaje":null,"ponderacion_configurable":true,"ponderacion_fuente":"plan_academico","ponderacion_por_plan":{"con_ina":5,"sin_ina":15},"subtitulo":"Unidades 9–16 · Lección 32","puntos_totales":50,"videos":{"listening_A":"7BPAGYlToYw","listening_B":"oijYCxt2-Tk"},"sections":[{"letter":"A","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"A","instruction":"Listen to the people talking. Check (✓) the correct answers.","questions":[{"id":"A1","stem":"Jill can make _____.","opts":[["breakfast","breakfast"],["lunch","lunch"],["dinner","dinner"]]},{"id":"A2","stem":"This weekend, Peter is going to _____.","opts":[["jill","see Jill"],["parents","visit his parents"],["cook","cook dinner for his parents"]]}]},{"letter":"B","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"B","instruction":"Listen to the people talking. Check (✓) the correct answers.","questions":[{"id":"B1","stem":"Ms. Chen grew up in _____.","opts":[["taiwan","Taiwan"],["newyork","New York"],["california","California"]]},{"id":"B2","stem":"What did Ms. Chen do after college?","opts":[["stayed","She stayed in California."],["taiwan","She went to Taiwan."],["cameback","She came back to New York."]]}]},{"letter":"C","points":5,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete these conversations. Use the correct form of be going to.","questions":[{"id":"C1","blank_count":2},{"id":"C2","blank_count":1},{"id":"C3","blank_count":2},{"id":"C4","blank_count":1},{"id":"C5","blank_count":2}],"dialogue_lines":[["A: ",{"id":"C1","part":0}," you ",{"id":"C1","part":1}," stay home this weekend?"],["B: Yes, I am. I need to study. What about you?"],["A: I ",{"id":"C2","part":0}," go out to dinner with some friends."],["B: Oh. Where ",{"id":"C3","part":0}," you ",{"id":"C3","part":1}," have dinner?"],["A: We ",{"id":"C4","part":0}," eat at a Korean restaurant."],["B: How ",{"id":"C5","part":0}," you ",{"id":"C5","part":1}," get there?"],["A: By bus."]]},{"letter":"D","points":7,"per":"1 punto c/u","type":"para-verb","needsReview":true,"instruction":"Complete the paragraph. Use the simple past of the verbs in parentheses.","blanks":[{"id":"D1","hint":"be"},{"id":"D2","hint":"not work"},{"id":"D3","hint":"watch"},{"id":"D4","hint":"visit"},{"id":"D5","hint":"invite"},{"id":"D6","hint":"eat"},{"id":"D7","hint":"have"}],"template":["Yesterday ",{"b":"D1"}," a holiday, so I ",{"b":"D2"},". In the morning, I ",{"b":"D3"}," a soccer game on TV. In the afternoon, I ",{"b":"D4"}," some friends. They ",{"b":"D5"}," me for dinner, so I ",{"b":"D6"}," dinner at their house. We ",{"b":"D7"}," a nice time!"]},{"letter":"E","points":6,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct responses.","questions":[{"id":"E1","stem":"A: Do we have any eggs? — B: _____.","opts":[["dontlike","I don’t like it."],["need","No. We need some."],["delicious","That’s delicious."]]},{"id":"E2","stem":"A: Who can fix a car? — B: _____.","opts":[["drive","He can drive."],["olivia","Olivia can."],["yesican","Yes, I can."]]},{"id":"E3","stem":"A: What sports do you play? — B: _____.","opts":[["saturdays","On Saturdays."],["sports","Soccer and golf."],["friends","With my friends."]]},{"id":"E4","stem":"A: Do you eat salad for lunch? — B: _____.","opts":[["good","It’s good for you."],["sometimes","Sometimes I do."],["no","No, it isn’t."]]},{"id":"E5","stem":"A: What city were you born in? — B: _____.","opts":[["usa","I was born in the United States."],["la","I was born in Los Angeles."],["1980","I was born in 1980."]]},{"id":"E6","stem":"A: Why did you become a chef? — B: _____.","opts":[["after","After college."],["love","Because I love to cook."],["twenty","I was twenty."]]}]},{"letter":"F","points":6,"per":"1 punto c/u","type":"para-choice","instruction":"Circle the correct words in the phone conversations.","blanks":[{"id":"F1","opts":[["do","Do"],["would","Would"]]},{"id":"F2","opts":[["ihave","I have"],["idlove","I’d love"]]},{"id":"F3","opts":[["doyougo","Do you go"],["areyougoing","Are you going to go"]]},{"id":"F4","opts":[["i","I"],["me","me"]]},{"id":"F5","opts":[["it","it"],["us","us"]]},{"id":"F6","opts":[["want","want"],["like","like"]]}],"template":["1. A: Hi, Sarah. It’s Chuck. ",{"b":"F1"}," you like to have dinner with me tomorrow?\nB: Sure. ",{"b":"F2"}," to.\n\n2. A: Hi, Angela. ",{"b":"F3"}," to the movies tonight?\nB: Yes, I am. Please meet ",{"b":"F4"}," at 7:00.\n\n3. A: Hi. This is David and Doreen. Please leave ",{"b":"F5"}," a message.\nB: Hi. It’s Arthur. Do you ",{"b":"F6"}," to go to a baseball game on Saturday? Call me. Bye."],"v2_dialogue_layout":true},{"letter":"G","points":6,"per":"1 punto c/u","type":"para-fill","needsReview":true,"instruction":"Complete the conversation. Use the simple present or the imperative form of the words in the box.","box":["drink","not feel","open","have","not go","take"],"blanks":[{"id":"G1","hint":"not feel"},{"id":"G2","hint":"have"},{"id":"G3","hint":"open"},{"id":"G4","hint":"take"},{"id":"G5","hint":"drink"},{"id":"G6","hint":"not go"}],"template":["Dr. Hill: How are you today, Mr. James?\nMr. James: I ",{"b":"G1"}," well, Dr. Hill.\nDr. Hill: What’s the matter, exactly?\nMr. James: I ",{"b":"G2"}," a sore throat and a fever.\nDr. Hill: Hmm. OK, let’s take a look. Now, please ",{"b":"G3"}," your mouth. (A few minutes later . . .)\nDr. Hill: OK, Mr. James, you have the flu. Here are some pills. ",{"b":"G4"}," one pill two times a day. ",{"b":"G5"}," lots of water and juice. And ",{"b":"G6"}," to work tomorrow.\nMr. James: OK. Thank you."],"v2_dialogue_layout":true},{"letter":"H","points":7,"per":"1 punto c/u","type":"arrange","needsReview":true,"instruction":"Unscramble the questions.","questions":[{"id":"H1","prompt":"ever / you / have / for breakfast / soup / do","final_punctuation":"?"},{"id":"H2","prompt":"any / we / do / chicken / have","final_punctuation":"?"},{"id":"H3","prompt":"born / where / you / were","final_punctuation":"?"},{"id":"H4","prompt":"you / how / were / in 2000 / old","final_punctuation":"?"},{"id":"H5","prompt":"you / what / going / tomorrow / to do / are","final_punctuation":"?"},{"id":"H6","prompt":"anywhere / this weekend / you / go / did","final_punctuation":"?"},{"id":"H7","prompt":"play / can / the / Maria / piano","final_punctuation":"?"}]},{"letter":"I","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct words to complete the sentences.","questions":[{"id":"I1","stem":"I love blueberries. They’re my favorite _____.","opts":[["vegetable","vegetable"],["fruit","fruit"],["grain","grain"]]},{"id":"I2","stem":"Susan is very musical. She can _____.","opts":[["soccer","play soccer"],["violin","play the violin"],["horse","ride a horse"]]},{"id":"I3","stem":"Nick is nine years old, and he’s in the 4th grade. He’s still in _____.","opts":[["elementary","elementary school"],["middle","middle school"],["high","high school"]]},{"id":"I4","stem":"Toby isn’t in class right now. He’s _____ home.","opts":[["at","at"],["in","in"],["on","on"]]},{"id":"I5","stem":"You can buy a sweater in a _____.","opts":[["gas","gas station"],["department","department store"],["post","post office"]]}]},{"letter":"J","points":4,"per":"1 punto c/u","type":"matching","instruction":"Complete the conversation. Use the sentences in the box.","left":[{"n":1,"text":"A: Excuse me. Is there a bank near here?"},{"n":2,"text":"A: Oak Street. How do I get there?"},{"n":3,"text":"A: Turn right?"},{"n":4,"text":"A: Is it on the corner?"}],"right":[{"l":"c","text":"That’s correct. Then go to the next corner."},{"l":"d","text":"Yes, it is. It’s on the corner of Second Avenue and Oak Street."},{"l":"b","text":"Walk up First Avenue and turn right on Oak Street."},{"l":"a","text":"Yes, there is. There’s a bank on Oak Street."}],"v2_phrase_bank":true,"display_letters":false}],"item_schema_version":"F111_WRITTEN_V2"};

const EXAM_B1_T1_B = {"id":"B1_WRITTEN_L18_TEST1_B","nivel":"B1","contenido_real":true,"oficial":true,"titulo":"Examen Escrito · Prueba 1","unidades":"Unidades 1–8","leccion":18,"porcentaje":null,"ponderacion_configurable":true,"ponderacion_fuente":"plan_academico","ponderacion_por_plan":{"con_ina":5,"sin_ina":15},"subtitulo":"Unidades 1–8 · Lección 18","puntos_totales":50,"videos":{},"sections":[{"letter":"A","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"A","instruction":"Listen to the people talking. Check (✓) the correct answers.","questions":[{"id":"A1","stem":"The woman spells her name _____.","opts":[["selia","S-E-L-I-A"],["celia","C-E-L-I-A"],["cecelia","C-E-C-E-L-I-A"]]},{"id":"A2","stem":"She’s from _____.","opts":[["canada","Canada"],["mexico","Mexico"],["argentina","Argentina"]]}]},{"letter":"B","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"B","instruction":"Listen to the people talking. Check (✓) the correct answers.","questions":[{"id":"B1","stem":"There’s a table in the _____.","opts":[["bedroom","bedroom"],["dining","dining room"],["kitchen","kitchen"]]},{"id":"B2","stem":"Maria’s apartment has _____.","opts":[["twobedrooms","two bedrooms"],["diningroom","a dining room"],["nicekitchen","a nice kitchen"]]}]},{"letter":"C","points":6,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete the conversation. Use the correct form of be.","questions":[{"id":"C1","blank_count":1},{"id":"C2","blank_count":1},{"id":"C3","blank_count":1},{"id":"C4","blank_count":1},{"id":"C5","blank_count":1},{"id":"C6","blank_count":1}],"dialogue_lines":[["Emma: Hi. ",{"id":"C1","part":0}," you Rafael?"],["Rafael: Yes, I ",{"id":"C2","part":0},"."],["Emma: Where ",{"id":"C3","part":0}," your family from, Rafael?"],["Rafael: They ",{"id":"C4","part":0}," from El Salvador."],["Emma: ",{"id":"C5","part":0}," your first language Spanish?"],["Rafael: No. It ",{"id":"C6","part":0}," English."]]},{"letter":"D","points":6,"per":"1 punto c/u","type":"table-fill","needsReview":true,"instruction":"Complete this chart.","headers":["Subjects","Possessives"],"rows":[{"id":"D1","left":"I"},{"id":"D0","left":"you","fixed":"your"},{"id":"D2","left":"he"},{"id":"D3","left":"she"},{"id":"D4","left":"we"},{"id":"D5","left":"they"},{"id":"D6","left":"John"}]},{"letter":"E","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct answers to complete the sentences.","questions":[{"id":"E1","stem":"Kate never laughs. She’s very _____.","opts":[["tall","tall"],["pretty","pretty"],["serious","serious"]]},{"id":"E2","stem":"Kevin flies a plane. He’s a _____.","opts":[["cashier","cashier"],["waiter","waiter"],["pilot","pilot"]]},{"id":"E3","stem":"Daniel loves his job. It’s very _____.","opts":[["exciting","exciting"],["stressful","stressful"],["boring","boring"]]},{"id":"E4","stem":"Ray is Barbara’s son. Barbara is Ray’s _____.","opts":[["sister","sister"],["wife","wife"],["mother","mother"]]},{"id":"E5","stem":"It’s 1:00 P.M., and Bill is going to work. He works _____ the afternoon.","opts":[["at","at"],["in","in"],["on","on"]]}]},{"letter":"F","points":6,"per":"1 punto c/u","type":"para-fill","instruction":"Complete the conversation. Use the words in the box. (You will not use all the words).","box":["it","they’re","where are","your","there","this","where is","you’re"],"blanks":[{"id":"F1","hint":"word box"},{"id":"F2","hint":"word box"},{"id":"F3","hint":"word box"},{"id":"F4","hint":"word box"},{"id":"F5","hint":"word box"},{"id":"F6","hint":"word box"}],"template":["Tom: Mom, ",{"b":"F1"}," my books?\nMrs. Davies: I don’t know, but ",{"b":"F2"}," are some books on the kitchen table.\nTom: Oh, good. ",{"b":"F3"}," my books. And is ",{"b":"F4"}," my lunch?\nMrs. Davies: No, ",{"b":"F5"}," isn’t. ",{"b":"F6"}," lunch is in the refrigerator.\nTom: Oh, OK. Thanks, Mom."],"v2_word_bank":true,"v2_dialogue_layout":true},{"letter":"G","points":3,"per":"1 punto c/u","type":"para-choice","instruction":"Circle the correct words.","blanks":[{"id":"G1","opts":[["and","and"],["but","but"]]},{"id":"G2","opts":[["but","but"],["so","so"]]},{"id":"G3","opts":[["so","so"],["but","but"]]}],"template":["1. It’s very sunny today, ",{"b":"G1"}," it’s also hot. ","2. Don’s hungry, ",{"b":"G2"}," he’s eating dinner. ","3. I’m wearing a jacket, ",{"b":"G3"}," I’m not wearing a tie."]},{"letter":"H","points":4,"per":"1 punto c/u","type":"short-write","needsReview":true,"instruction":"Write the missing questions.","questions":[{"id":"H1","prompt":"B: Pretty good, thanks."},{"id":"H2","prompt":"B: I’m from Canada."},{"id":"H3","prompt":"B: I’m a doctor."},{"id":"H4","prompt":"B: I work in a hospital."}]},{"letter":"I","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct responses.","questions":[{"id":"I1","stem":"A: See you later, Ethan. — B: _____.","opts":[["howare","Great! How are you?"],["bye","Bye-bye."],["thanks","Thanks. You, too."]]},{"id":"I2","stem":"A: Who’s that? — B: _____.","opts":[["classmate","He’s my classmate."],["smart","He’s very smart."],["twenty","He’s twenty."]]},{"id":"I3","stem":"A: I need a chair. — B: _____.","opts":[["chair","There’s a chair in the hall."],["kitchen","It goes in the kitchen."],["next","Put it next to the table."]]},{"id":"I4","stem":"A: What time do you have breakfast? — B: _____.","opts":[["everyday","Every day."],["seven","At seven o’clock."],["work","I eat at work."]]},{"id":"I5","stem":"A: Where are my shoes? — B: _____.","opts":[["backpack","It’s behind your backpack."],["black","They’re black."],["bed","They’re under the bed."]]}]},{"letter":"J","points":6,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete these sentences. Use the present continuous of the verbs in the box.","box":["do","not wear","snow","have","play","take"],"questions":[{"id":"J1","a":"A: What are you doing, Mary?","b":"B: I ____ dinner.","hint":"have"},{"id":"J2","a":"Arnold is wearing a tie, but he ____ a jacket.","b":"","hint":"not wear"},{"id":"J3","a":"It’s Sunday, so Paul and Judy ____ a walk in the park.","b":"","hint":"take"},{"id":"J4","a":"A: What are Emilio and Sandy doing?","b":"B: They ____ tennis.","hint":"play"},{"id":"J5","a":"A: What ____ Victor ____ ?","b":"B: He’s washing his car.","hint":"do"},{"id":"J6","a":"A: Is it cold outside?","b":"B: Yes, but it ____ . It’s sunny.","hint":"snow"}]},{"letter":"K","points":5,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete these conversations. Use the correct form of the verb in parentheses.","questions":[{"id":"K1","a":"A: Where do you and Shannon live?","b":"B: We ____ in a large apartment downtown.","hint":"live"},{"id":"K2","a":"A: ____ you ____ any brothers or sisters?","b":"B: Yes. I have one brother and one sister.","hint":"have"},{"id":"K3","a":"A: Does the apartment have a small kitchen?","b":"B: No, it ____ . The kitchen is large.","hint":"not do"},{"id":"K4","a":"A: ____ you ____ ?","b":"B: Yes. I cook every day. I work in a restaurant.","hint":"cook"},{"id":"K5","a":"A: What ____ you ____ , exactly?","b":"B: I’m a chef.","hint":"do"}]}],"listening_source":"original_mp3","item_schema_version":"F111_WRITTEN_V2"};

const EXAM_B1_T2_B = {"id":"B1_WRITTEN_L32_TEST2_B","nivel":"B1","contenido_real":true,"oficial":true,"titulo":"Examen Escrito · Prueba 2","unidades":"Unidades 9–16","leccion":32,"porcentaje":null,"ponderacion_configurable":true,"ponderacion_fuente":"plan_academico","ponderacion_por_plan":{"con_ina":5,"sin_ina":15},"subtitulo":"Unidades 9–16 · Lección 32","puntos_totales":50,"videos":{},"sections":[{"letter":"A","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"A","instruction":"Listen to the people talking. Check (✓) the correct answers.","questions":[{"id":"A1","stem":"Matthew can’t _____.","opts":[["practice","practice tennis"],["playwell","play tennis very well"],["meet","meet Pat this weekend"]]},{"id":"A2","stem":"Pat can’t meet Matthew _____.","opts":[["weekend","this weekend"],["saturday","on Saturday"],["sunday","on Sunday"]]}]},{"letter":"B","points":2,"per":"1 punto c/u","type":"listening-mc","listening":"B","instruction":"Listen to the people talking. Check (✓) the correct answers.","questions":[{"id":"B1","stem":"Phil was born in _____.","opts":[["sanantonio","San Antonio"],["la","Los Angeles"],["vancouver","Vancouver"]]},{"id":"B2","stem":"He went to Vancouver to _____.","opts":[["work","work"],["college","go to college"],["family","be near his family"]]}]},{"letter":"C","points":5,"per":"1 punto c/u","type":"dialog-verb","needsReview":true,"instruction":"Complete the conversations. Use the correct form of be going to.","questions":[{"id":"C1","blank_count":2},{"id":"C2","blank_count":2},{"id":"C3","blank_count":1},{"id":"C4","blank_count":2},{"id":"C5","blank_count":2}],"dialogue_lines":[["A: What ",{"id":"C1","part":0}," you ",{"id":"C1","part":1}," do for New Year’s Eve?"],["B: I ",{"id":"C2","part":0}," not ",{"id":"C2","part":1}," do anything special."],["A: Would you like to come to our house? We ",{"id":"C3","part":0}," have a party."],["B: Great! When ",{"id":"C4","part":0}," it ",{"id":"C4","part":1}," start?"],["A: At 7:00. ",{"id":"C5","part":0}," you ",{"id":"C5","part":1}," come?"],["B: Sure. Thanks!"]]},{"letter":"D","points":5,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct words to complete these sentences.","questions":[{"id":"D1","stem":"My family eats a lot of grains. For example, we eat _____ two times a week.","opts":[["nuts","nuts"],["pasta","pasta"],["yogurt","yogurt"]]},{"id":"D2","stem":"This weekend, Alex is going to _____ chess.","opts":[["go","go"],["play","play"],["do","do"]]},{"id":"D3","stem":"Emily is 17, and she’s in 12th grade. It’s her last year of _____.","opts":[["elementary","elementary school"],["middle","middle school"],["high","high school"]]},{"id":"D4","stem":"Brenda isn’t working right now. She’s _____ vacation.","opts":[["at","at"],["on","on"],["in","in"]]},{"id":"D5","stem":"I went to the post office to get some _____.","opts":[["aspirin","aspirin"],["gasoline","gasoline"],["stamps","stamps"]]}]},{"letter":"E","points":6,"per":"1 punto c/u","type":"mc-inline","instruction":"Check (✓) the correct responses.","questions":[{"id":"E1","stem":"A: What do you want for the picnic? — B: _____.","opts":[["bread","Let’s take some bread and cheese."],["delicious","That’s delicious."],["never","I never eat sandwiches."]]},{"id":"E2","stem":"A: You can cook very well. — B: _____.","opts":[["thanks","Oh. Thank you."],["yescan","Yes, you can."],["not","No, I’m not."]]},{"id":"E3","stem":"A: Where do you go swimming? — B: _____.","opts":[["summer","In the summer."],["beach","At the beach."],["sundays","On Sundays."]]},{"id":"E4","stem":"A: Do you ever play volleyball? — B: _____.","opts":[["yard","In my yard."],["can","Yes, I can."],["sometimes","Sometimes I do."]]},{"id":"E5","stem":"A: Where were you born? — B: _____.","opts":[["1988","In 1988."],["beijing","In Beijing."],["nineteen","I’m nineteen."]]},{"id":"E6","stem":"A: Why did you become an artist? — B: _____.","opts":[["great","It was great."],["draw","Because I like to draw."],["ny","In New York."]]}]},{"letter":"F","points":6,"per":"1 punto c/u","type":"para-choice","instruction":"Circle the correct words in the phone conversations.","blanks":[{"id":"F1","opts":[["like","like"],["want","want"]]},{"id":"F2","opts":[["her","her"],["it","it"]]},{"id":"F3","opts":[["doyougo","Do you go"],["areyougoing","Are you going to go"]]},{"id":"F4","opts":[["i","I"],["me","me"]]},{"id":"F5","opts":[["him","him"],["me","me"]]},{"id":"F6","opts":[["like","like"],["want","want"]]}],"template":["1. A: Hi. I’d ",{"b":"F1"}," to speak to Paula, please.\nB: She isn’t here right now, but you can call ",{"b":"F2"}," at work.\n\n2. A: Hi, Mike. ",{"b":"F3"}," to the beach tomorrow?\nB: I’m not sure. Call ",{"b":"F4"}," tonight.\n\n3. A: Hi. This is Dan. Please leave ",{"b":"F5"}," a message after the beep.\nB: Hi, Dan. This is Wendy. Do you ",{"b":"F6"}," to come to my house this weekend? Call me. Bye-bye."],"v2_dialogue_layout":true},{"letter":"G","points":6,"per":"1 punto c/u","type":"para-fill","needsReview":true,"instruction":"Complete the conversation. Use the simple present or the imperative form of the words in the box.","box":["call","get","not stay up","feel","have","take"],"blanks":[{"id":"G1","hint":"feel"},{"id":"G2","hint":"have"},{"id":"G3","hint":"take"},{"id":"G4","hint":"get"},{"id":"G5","hint":"not stay up"},{"id":"G6","hint":"call"}],"template":["Ms. Thomas: I ",{"b":"G1"}," awful, Dr. Jensen.\nDr. Jensen: So, what’s wrong, exactly?\nMs. Thomas: Well, I ",{"b":"G2"}," a bad cough and a sore throat.\nDr. Jensen: OK, let me look at you. (A few minutes later . . .)\nDr. Jensen: Well, it’s just a bad cold. Here is some cough medicine. ",{"b":"G3"}," it three times a day. ",{"b":"G4"}," some rest, and ",{"b":"G5"}," late. ",{"b":"G6"}," me next week, and tell me how you feel.\nMs. Thomas: All right. Thank you."],"v2_dialogue_layout":true},{"letter":"H","points":7,"per":"1 punto c/u","type":"arrange","needsReview":true,"instruction":"Unscramble the questions.","questions":[{"id":"H1","prompt":"you / have / breakfast / usually / do","final_punctuation":"?"},{"id":"H2","prompt":"need / do / milk / any / we","final_punctuation":"?"},{"id":"H3","prompt":"you / were / this school / at / last year","final_punctuation":"?"},{"id":"H4","prompt":"you / where / grow up / did","final_punctuation":"?"},{"id":"H5","prompt":"the party / time / what / to start / going / is","final_punctuation":"?"},{"id":"H6","prompt":"get up / you / did / early / today","final_punctuation":"?"},{"id":"H7","prompt":"you / a horse / can / ride / well / very","final_punctuation":"?"}]},{"letter":"I","points":4,"per":"1 punto c/u","type":"matching","instruction":"Complete the conversation. Use the sentences in the box.","left":[{"n":1,"text":"A: Excuse me. Is there a gas station near here?"},{"n":2,"text":"A: Third Street? How do I get there?"},{"n":3,"text":"A: Turn left on Main Street?"},{"n":4,"text":"A: Is it near the corner?"}],"right":[{"l":"c","text":"Yes. Then walk down Main Street and turn right on Third Street."},{"l":"a","text":"Yes. There’s a gas station on Third Street."},{"l":"d","text":"Yes, it is. You can’t miss it. It’s across from a movie theater."},{"l":"b","text":"Go down Second Street. Turn left on Main Street."}],"v2_phrase_bank":true,"display_letters":false},{"letter":"J","points":7,"per":"1 punto c/u","type":"para-verb","needsReview":true,"instruction":"Complete the paragraph. Use the simple past of the verbs in parentheses.","blanks":[{"id":"J1","hint":"be"},{"id":"J2","hint":"work"},{"id":"J3","hint":"exercise"},{"id":"J4","hint":"go"},{"id":"J5","hint":"not watch"},{"id":"J6","hint":"feel"},{"id":"J7","hint":"listen"}],"template":["Yesterday ",{"b":"J1"}," Tuesday. I ",{"b":"J2"}," at the office all day. After work, I ",{"b":"J3"}," at the gym for an hour. Then I ",{"b":"J4"}," home for dinner with my family. After dinner, I usually watch the news on TV, but I ",{"b":"J5"}," TV last night because I ",{"b":"J6"}," tired. I just ",{"b":"J7"}," to some music."]}],"listening_source":"original_mp3","item_schema_version":"F111_WRITTEN_V2"};

// Registro de exámenes con contenido real/oficial (lookup por id).
// Oficiales en esta ronda: las 16 entradas del catálogo (B1/B2/I1/I2 · Test 1/2 · Opción A/B).
const EXAMS = {
  'I2_WRITTEN_L18_TEST1_A': EXAM_I2_T1_A,
  'I2_WRITTEN_L18_TEST1_B': EXAM_I2_T1_B,
  'I2_WRITTEN_L32_TEST2_A': EXAM_I2_T2_A,
  'I2_WRITTEN_L32_TEST2_B': EXAM_I2_T2_B,
  'I1_WRITTEN_L18_TEST1_A': EXAM_I1_T1_A,
  'I1_WRITTEN_L18_TEST1_B': EXAM_I1_T1_B,
  'I1_WRITTEN_L32_TEST2_A': EXAM_I1_T2_A,
  'I1_WRITTEN_L32_TEST2_B': EXAM_I1_T2_B,
  'B2_WRITTEN_L18_TEST1_A': EXAM_B2_T1_A,
  'B2_WRITTEN_L18_TEST1_B': EXAM_B2_T1_B,
  'B2_WRITTEN_L32_TEST2_A': EXAM_B2_T2_A,
  'B2_WRITTEN_L32_TEST2_B': EXAM_B2_T2_B,
  'B1_WRITTEN_L18_TEST1_A': EXAM_B1_T1_A,
  'B1_WRITTEN_L32_TEST2_A': EXAM_B1_T2_A,
  'B1_WRITTEN_L18_TEST1_B': EXAM_B1_T1_B,
  'B1_WRITTEN_L32_TEST2_B': EXAM_B1_T2_B,
};

// ──────────────────────────────────────────────────────────────────────────
// SUBMISSION SIMULADA — para la bandeja del profesor.
// Respuestas de un estudiante ficticio (no se guarda nada real).
// Mezcla aciertos, errores y casos "cerca / variante" que el sistema NO puede
// calificar solo y debe marcar "requiere revisión".
// ──────────────────────────────────────────────────────────────────────────
const SUBMISSION_DEMO = {
  estudiante:'María Fernanda Quirós',
  codigo:'AN-2024-0418',
  cedula:'1-1789-0456',
  grupo:'I2-LM-0625',
  nivel:'I2',
  examen:'I2_WRITTEN_L18_TEST1_A',
  opcion:'A',
  enviado:'12 jun 2026 · 18:42',
  tiempo:'41 min',
  estado:'pendiente', // pendiente | en_revision | parcial | listo | cerrado
  respuestas: {},
};



// Submission simulada para Intermedio II (I2 · Interchange 3 · Test 1 B)
const SUBMISSION_DEMO_I2_T1_B = {
  estudiante:'Gabriela Soto Castro',
  codigo:'AN-2024-0430',
  cedula:'1-1815-0671',
  grupo:'I2-LM-0625',
  nivel:'I2',
  examen:'I2_WRITTEN_L18_TEST1_B',
  opcion:'B',
  enviado:'reposición · simulado',
  tiempo:'45 min',
  estado:'pendiente',
  respuestas: {},
};

// Submission simulada para el examen Test 2 (Units 9–16).
const SUBMISSION_DEMO_T2 = {
  estudiante:'Diego Salas Mora',
  codigo:'AN-2024-0421',
  cedula:'1-1802-0733',
  grupo:'I2-LM-0625',
  nivel:'I2',
  examen:'I2_WRITTEN_L32_TEST2_A',
  opcion:'A',
  enviado:'13 jun 2026 · 19:05',
  tiempo:'44 min',
  estado:'pendiente',
  respuestas: {},
};

// Submission simulada para Intermedio II (I2 · Interchange 3 · Test 2 B)
const SUBMISSION_DEMO_I2_T2_B = {
  estudiante:'Allison Vega Rojas',
  codigo:'AN-2024-0390',
  cedula:'1-1798-0624',
  grupo:'I2-LM-0625',
  nivel:'I2',
  examen:'I2_WRITTEN_L32_TEST2_B',
  opcion:'B',
  enviado:'reposición · simulado',
  tiempo:'46 min',
  estado:'pendiente',
  respuestas: {},
};


// ── Submissions simuladas para Intermedio I (I1 · Interchange 2) ──────────
const SUBMISSION_DEMO_I1_T1 = {
  estudiante:'Valeria Jiménez Soto',
  codigo:'AN-2024-0512',
  cedula:'1-1855-0921',
  grupo:'I1-KJ-0625',
  nivel:'I1',
  examen:'I1_WRITTEN_L18_TEST1_A',
  opcion:'A',
  enviado:'13 jun 2026 · 17:58',
  tiempo:'39 min',
  estado:'pendiente',
  respuestas: {},
};

const SUBMISSION_DEMO_I1_T2 = {
  estudiante:'Andrés Mora Vargas',
  codigo:'AN-2024-0518',
  cedula:'1-1860-0344',
  grupo:'I1-KJ-0625',
  nivel:'I1',
  examen:'I1_WRITTEN_L32_TEST2_A',
  opcion:'A',
  enviado:'14 jun 2026 · 18:20',
  tiempo:'43 min',
  estado:'pendiente',
  respuestas: {},
};


// Submission simulada para Intermedio I (I1 · Interchange 2 · Test 1 B)
const SUBMISSION_DEMO_I1_T1_B = {
  estudiante:'Camila Rojas Méndez',
  codigo:'AN-2024-0522',
  cedula:'1-1871-0980',
  grupo:'I1-KJ-0625',
  nivel:'I1',
  examen:'I1_WRITTEN_L18_TEST1_B',
  opcion:'B',
  enviado:'reposición · simulado',
  tiempo:'42 min',
  estado:'pendiente',
  respuestas: {},
};


// Submission simulada para Intermedio I (I1 · Interchange 2 · Test 2 B)
const SUBMISSION_DEMO_I1_T2_B = {
  estudiante:'Sebastián Arias Brenes',
  codigo:'AN-2024-0529',
  cedula:'1-1883-0472',
  grupo:'I1-KJ-0625',
  nivel:'I1',
  examen:'I1_WRITTEN_L32_TEST2_B',
  opcion:'B',
  enviado:'reposición · simulado',
  tiempo:'45 min',
  estado:'pendiente',
  respuestas: {},
};








// Submission simulada para Básico II (B2 · Interchange 1 · Test 2 B)
const SUBMISSION_DEMO_B2_T2_B = {
  estudiante:'Nicolás Vargas León',
  codigo:'AN-2024-0618',
  cedula:'1-1942-0715',
  grupo:'B2-KJ-0625',
  nivel:'B2',
  examen:'B2_WRITTEN_L32_TEST2_B',
  opcion:'B',
  enviado:'reposición · simulado',
  tiempo:'41 min',
  estado:'pendiente',
  respuestas: {},
};

// Submission simulada para Básico II (B2 · Interchange 1 · Test 1 A)
const SUBMISSION_DEMO_B2_T1 = {
  estudiante:'Camila Rojas Pérez',
  codigo:'AN-2024-0601',
  cedula:'1-1902-0244',
  grupo:'B2-LM-0625',
  nivel:'B2',
  examen:'B2_WRITTEN_L18_TEST1_A',
  opcion:'A',
  enviado:'15 jun 2026 · 18:15',
  tiempo:'37 min',
  estado:'pendiente',
  respuestas: {},
};





// Submission simulada para Básico II (B2 · Interchange 1 · Test 1 B)
const SUBMISSION_DEMO_B2_T1_B = {
  estudiante:'Mariana Solís Núñez',
  codigo:'AN-2024-0613',
  cedula:'1-1938-0275',
  grupo:'B2-LM-0625',
  nivel:'B2',
  examen:'B2_WRITTEN_L18_TEST1_B',
  opcion:'B',
  enviado:'reposición · simulado',
  tiempo:'38 min',
  estado:'pendiente',
  respuestas: {},
};


// Submission simulada para Básico II (B2 · Interchange 1 · Test 2 A)
const SUBMISSION_DEMO_B2_T2 = {
  estudiante:'Sebastián Castro Vega',
  codigo:'AN-2024-0608',
  cedula:'1-1910-0812',
  grupo:'B2-LM-0625',
  nivel:'B2',
  examen:'B2_WRITTEN_L32_TEST2_A',
  opcion:'A',
  enviado:'15 jun 2026 · 19:02',
  tiempo:'40 min',
  estado:'pendiente',
  respuestas: {},
};



// Submission simulada para Básico I (B1 · Interchange Intro · Test 1 A)
const SUBMISSION_DEMO_B1_T1 = {
  estudiante:'Sofía Méndez Araya',
  codigo:'AN-2024-0701',
  cedula:'1-1922-0660',
  grupo:'B1-SA-0625',
  nivel:'B1',
  examen:'B1_WRITTEN_L18_TEST1_A',
  opcion:'A',
  enviado:'15 jun 2026 · 19:45',
  tiempo:'35 min',
  estado:'pendiente',
  respuestas: {},
};


const SUBMISSION_DEMO_B1_T2 = {
  estudiante:'Samuel Mora Castro',
  codigo:'AN-2024-0479',
  cedula:'1-0923-5510',
  grupo:'B1-KJ-0625',
  nivel:'B1',
  opcion:'A',
  examen:'B1_WRITTEN_L32_TEST2_A',
  enviado:'hoy 11:50 a.m.',
  tiempo:'33 min',
  estado:'pendiente',
  respuestas: {}
};



// Submission simulada para Básico I (B1 · Interchange Intro · Test 1 B)
const SUBMISSION_DEMO_B1_T1_B = {
  estudiante:'Daniela Vargas León',
  codigo:'AN-2024-0712',
  cedula:'1-1930-0521',
  grupo:'B1-SA-0625',
  nivel:'B1',
  examen:'B1_WRITTEN_L18_TEST1_B',
  opcion:'B',
  enviado:'reposición · simulado',
  tiempo:'36 min',
  estado:'pendiente',
  respuestas: {},
};



// Submission simulada para Básico I (B1 · Interchange Intro · Test 2 B)
const SUBMISSION_DEMO_B1_T2_B = {
  estudiante:'Luis Diego Campos',
  codigo:'AN-2024-0718',
  cedula:'1-1950-0488',
  grupo:'B1-SA-0625',
  nivel:'B1',
  examen:'B1_WRITTEN_L32_TEST2_B',
  opcion:'B',
  enviado:'reposición · simulado',
  tiempo:'34 min',
  estado:'pendiente',
  respuestas: {},
};

Object.assign(window, {
  NIVEL_TEMA, CATALOGO, EXAM_I2_T1_A, EXAM_I2_T1_B, EXAM_I2_T2_A, EXAM_I2_T2_B, EXAM_I1_T1_A, EXAM_I1_T1_B, EXAM_I1_T2_A, EXAM_I1_T2_B, EXAM_B2_T1_A, EXAM_B2_T1_B, EXAM_B2_T2_A, EXAM_B2_T2_B, EXAM_B1_T1_A, EXAM_B1_T2_A, EXAM_B1_T1_B, EXAM_B1_T2_B, EXAMS,
  SUBMISSION_DEMO, SUBMISSION_DEMO_I2_T1_B, SUBMISSION_DEMO_T2, SUBMISSION_DEMO_I2_T2_B, SUBMISSION_DEMO_I1_T1, SUBMISSION_DEMO_I1_T1_B, SUBMISSION_DEMO_I1_T2, SUBMISSION_DEMO_I1_T2_B, SUBMISSION_DEMO_B2_T1, SUBMISSION_DEMO_B2_T1_B, SUBMISSION_DEMO_B2_T2, SUBMISSION_DEMO_B2_T2_B, SUBMISSION_DEMO_B1_T1, SUBMISSION_DEMO_B1_T2, SUBMISSION_DEMO_B1_T1_B, SUBMISSION_DEMO_B1_T2_B, VIDEO_MAP,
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
  return <article className="f111-reading" style={{fontSize:size}}><div className="f111-reading-tools"><button type="button" disabled={size<=17} onClick={()=>setSize(s=>s-1)}>A-</button><button type="button" disabled={size>=25} onClick={()=>setSize(s=>s+1)}>A+</button></div><h3>{title}</h3>{sec.reading_photo&&<img src={sec.reading_photo} alt={sec.reading_photo_alt||("Illustration for "+title)} loading="lazy"/>}{paragraphs.map((p,i)=><p key={i}>{p}</p>)}</article>;
}

// ===== examenes_modes.jsx =====

// CAMPUS_F98_4_M_20260625_ENVIO_NOTA_DOCENTE_FEEDBACK_OBLIGATORIO
// CALGRUPO_F51_20260617_INDICE_MAESTRO_CAMPUS_UI
// CALGRUPO_F50_20260617_CIERRE_TECNICO_EXAMENES_UI
// CALGRUPO_F49_20260617_CHECKLIST_QA_FINAL_EXAMENES_UI
// CALGRUPO_F48_20260617_CENTRO_DIAGNOSTICO_EXAMENES_UI
// CALGRUPO_F47_20260617_SENALES_ANTIFRAUDE_EXAMENES_UI
/* global React, NIVEL_TEMA, CATALOGO, EXAM_I2_T1_A, SUBMISSION_DEMO,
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

// El examen real, re-pintado según el nivel seleccionado para tema (auditoría).
function themedExam(nivel) {
  if (nivel === 'I2') return EXAM_I2_T1_A;
  // Auditar el color en otro nivel: mismo contenido, distinto tema (solo demo).
  return Object.assign({}, EXAM_I2_T1_A, { nivel });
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
function examParseLocalMs(v) {
  const s = String(v || '').trim();
  if (!s) return 0;
  const m = s.match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})[ T](\d{1,2}):(\d{2})(?::(\d{2}))?/);
  if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5]), Number(m[6] || 0)).getTime();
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
  const startMs = useMemo(() => examParseLocalMs(startedAtText) || Date.now(), [startedAtText, backend && backend.attemptId]);
  const elapsedNow = useCallback(() => Math.max(0, Math.floor((Date.now() - startMs) / 1000)), [startMs]);
  const [timeLeftSec, setTimeLeftSec] = useState(() => limitSec ? Math.max(0, limitSec - elapsedNow()) : null);

  const answersRef = React.useRef(answers);
  const dirtyRef = React.useRef(false);
  const savingRef = React.useRef(false);
  const sendingRef = React.useRef(false);
  const lastSavedJsonRef = React.useRef(JSON.stringify(answers || {}));
  const autoSubmitRef = React.useRef(false);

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
    setTimeLeftSec(Math.max(0, limitSec - elapsedNow()));
  }, [stage, limitSec, startMs]);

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
        dirtyRef.current = false;
        setDirty(false);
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
        const elapsed = limitSec ? Math.min(limitSec, elapsedNow()) : elapsedNow();
        const r = await backend.onSubmit(answersRef.current || {}, { autoSubmit:auto, timeSpentSec:elapsed });
        if (!r || r.ok === false) {
          setSaveMsg(examStudentSafeUserError(r && (r.mensaje || r.error), (english?"Could not submit the exam. Please try again.":'No se pudo enviar el examen. Intentá nuevamente.'), 'submit'));
          autoSubmitRef.current = false;
          return r;
        }
        dirtyRef.current = false;
        setDirty(false);
        setReposicionSyncPending(r.reposicion_sync_pending === true);
        setStage('sent');
        return r;
      } catch (e) {
        setSaveMsg((english?"Could not submit. Check your connection.":'No se pudo enviar. Revise la conexión.'));
        autoSubmitRef.current = false;
        return { ok:false, error:'submit_exception' };
      } finally {
        sendingRef.current = false;
        setSending(false);
      }
    }
    setStage('sent');
    return { ok:true };
  }, [backend && backend.attemptId, backend && backend.onSubmit, limitSec, elapsedNow]);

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
      const left = Math.max(0, limitSec - elapsedNow());
      setTimeLeftSec(left);
      if (left <= 0 && !autoSubmitRef.current) {
        autoSubmitRef.current = true;
        doSubmit(true);
      }
    };
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, [stage, limitSec, elapsedNow, doSubmit]);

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
        if (typeof r.remaining_sec === 'number') setTimeLeftSec(Math.max(0, r.remaining_sec));
        if (String(r.status || '').toUpperCase() === 'SUBMITTED') {
          dirtyRef.current = false;
          setDirty(false);
          setStage('sent');
          return;
        }
        if (r.should_auto_submit && !autoSubmitRef.current) {
          autoSubmitRef.current = true;
          doSubmit(true);
          return;
        }
        if (r.can_submit === false) setSaveMsg(examStudentSafeUserError(r.mensaje, (english?"This attempt is no longer available for submission.":'El intento ya no está disponible para envío.'), 'heartbeat_unavailable'));
      } catch (e) {
        if (!cancelled) setSaveMsg((english?"Could not verify your attempt with the server.":'No se pudo validar el intento con el servidor.'));
      }
    };
    beat();
    const t = window.setInterval(beat, 45000);
    return () => { cancelled = true; window.clearInterval(t); };
  }, [stage, backend && backend.attemptId, backend && backend.onHeartbeat, doSubmit]);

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
  const timeExpired = !!(limitSec && Number(timeLeftSec) <= 0);
  const lowTime = limitSec && Number(timeLeftSec) <= 60;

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
      fecha:(backend && backend.submittedAt) || new Date().toLocaleDateString('es-CR'),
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
          {limitSec > 0 && <span style={{ marginLeft:10, color:lowTime ? '#7A1E2C' : '#001E47', fontWeight:800 }}>{english?'Time':'Tiempo'}: {examFormatClock(timeLeftSec == null ? limitSec : timeLeftSec)}</span>}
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

// Bandeja con entregas simuladas. Exámenes oficiales revisables:
// las 16 entradas del catálogo (B1/B2/I1/I2 · Test 1/2 · Opción A/B).
const INBOX = [
  Object.assign({}, SUBMISSION_DEMO),
  Object.assign({}, window.SUBMISSION_DEMO_I2_T1_B),
  Object.assign({}, SUBMISSION_DEMO_T2),
  Object.assign({}, window.SUBMISSION_DEMO_I2_T2_B),
  Object.assign({}, window.SUBMISSION_DEMO_I1_T1),
  Object.assign({}, window.SUBMISSION_DEMO_I1_T1_B),
  Object.assign({}, window.SUBMISSION_DEMO_I1_T2),
  Object.assign({}, window.SUBMISSION_DEMO_I1_T2_B),
  Object.assign({}, window.SUBMISSION_DEMO_B2_T1),
  Object.assign({}, window.SUBMISSION_DEMO_B2_T1_B),
  Object.assign({}, window.SUBMISSION_DEMO_B2_T2),
  Object.assign({}, window.SUBMISSION_DEMO_B2_T2_B),
  Object.assign({}, window.SUBMISSION_DEMO_B1_T1),
  Object.assign({}, window.SUBMISSION_DEMO_B1_T2),
  Object.assign({}, window.SUBMISSION_DEMO_B1_T1_B),
  Object.assign({}, window.SUBMISSION_DEMO_B1_T2_B),
];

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

  const hydrateReview = useCallback((rev) => {
    const adj = examTeacherAdjustmentsF940(rev && rev.MANUAL_ADJUSTMENTS_JSON);
    setMarks(adj.marks);
    setComments(adj.comments);
    setStudentFeedback(String(rev && rev.STUDENT_FEEDBACK || ''));
  }, []);

  const load = useCallback(async () => {
    if (!attemptId) { setLoading(false); setErr('La entrega no tiene ATTEMPT_ID.'); return; }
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
    try{const r=await postExamBackend('examSaveReviewDraft',payload(),45000);if(r?.ok!==true){setErr('No se pudo guardar la revisión. Conservá esta pantalla y reintentá.');return false;}
      setMsg('Revisión guardada. Podés continuarla más tarde.');return true;
    }catch(_){setErr('No se confirmó el guardado de la revisión.');return false;}finally{setBusy('');}
  };
  const saveAndBack=async()=>{if(closed||!reviewData?.REVIEW_ID){onBack?.();return;}if(await saveDraft())onBack?.();};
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
    try {
      const bytes = Uint8Array.from(window.atob(r.pdf_base64), c=>c.charCodeAt(0));
      const url = window.URL.createObjectURL(new Blob([bytes], {type:'application/pdf'}));
      const a = document.createElement('a'); a.href=url;
      a.download=String(r.pdf_name||'reposicion_escrita.pdf'); document.body.appendChild(a); a.click(); a.remove();
      window.setTimeout(()=>window.URL.revokeObjectURL(url), 5000);
    } catch (_) { setPdfError('El navegador no pudo descargar el PDF recuperado.'); }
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
          meta={{ nombre:attempt.NOMBRE || '', fecha:normalizeBackendDate(attempt.SUBMITTED_AT), grupo:attempt.COD_GRUPO || '', opcion:String(exam.opcion || '').toUpperCase(), scoreLabel:`${displayScore} / 100` }} />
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
  const [focus, setFocus] = useState(null);
  const [focusError, setFocusError] = useState('');
  const requestSeq = React.useRef(0);
  const lastLoadedGroup = React.useRef('');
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
    // Retain already verified rows during the 15-second same-group refresh,
    // but never show previous-group rows while a new group is being checked.
    if(lastLoadedGroup.current!==g){
      setRows([]);setSummary(null);
      lastLoadedGroup.current=g;
    }
    setLoading(true); setErr(''); if (!silent) setMsg('');
    // A forged group in a UI message is NOT a teacher permission: only this
    // authorized server response may populate the scoped inbox.
    const r = await postExamBackend('examReviewInbox', { cod_grupo:g, queue:'NEEDS_ACTION', limit:120 });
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
  }, [grupo]);

  useEffect(() => { setSelected(null); load(true); }, [grupo, load, focus?.leccion, focus?.cod_estudiante]);
  useEffect(() => {
    if (!grupo || selected) return undefined;
    const refresh = () => load(true);
    const timer = window.setInterval(refresh, 15000);
    const onFocus = () => refresh();
    window.addEventListener('focus', onFocus);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', onFocus);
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

function TeacherReview({ sub, shell, density, onBack }) {
  const exam = (window.EXAMS || {})[sub.examen] || EXAM_I2_T1_A;
  const tema = NIVEL_TEMA[exam.nivel];
  const answers = sub.respuestas;
  const all = examQuestions(exam);

  // Auto-grade preliminar
  const autoEval = useMemo(() => all.map(({ section, q, kind }) => {
    const val = kind==='match' ? getMatchVal(answers, q.n, section.letter) : answers[q.id];
    const ev = evalQuestion(section, q, val);
    return { id: kind==='match' ? section.letter+q.n : q.id, ev };
  }), []);
  const autoScore = autoEval.filter(x => x.ev.verdict==='ok').length;
  const needReview = autoEval.filter(x => x.ev.verdict==='review').length;

  const [marks, setMarks] = useState({});       // id -> 0 / 0.5 / 1 (override)
  const [comments, setComments] = useState({});
  const [openComment, setOpenComment] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [closed, setClosed] = useState(false);

  const setMark = (id, p) => setMarks(m => Object.assign({}, m, { [id]: p }));
  const setComment = (id, t) => setComments(c => Object.assign({}, c, { [id]: t }));

  // Nota actual = override si existe, si no auto (1 si ok, 0 resto)
  const finalScore = autoEval.reduce((sum, x) => {
    const m = marks[x.id];
    return sum + (m == null ? (x.ev.verdict==='ok' ? 1 : 0) : m);
  }, 0);
  const adjusted = Object.keys(marks).length;
  const note100 = Math.round((finalScore / all.length) * 100);

  const review = { marks, setMark, comments, setComment, openComment, setOpenComment };

  const [scriptSec, setScriptSec] = useState(null);

  return (
    <div className="tchrev" style={{ '--lvl':tema.color, '--lvl-soft':tema.soft, '--lvl-ink':tema.ink }}>
      <ScriptModal section={scriptSec} exam={exam} onClose={()=>setScriptSec(null)} />
      {/* sidebar de control */}
      <aside className="rev-side">
        <button type="button" className="rev-back" onClick={onBack}>← Bandeja</button>
        <div className="rev-stud">
          <h3>{sub.estudiante}</h3>
          <div className="rev-meta"><span>Código</span>{sub.codigo}</div>
          <div className="rev-meta"><span>Cédula</span>{sub.cedula}</div>
          <div className="rev-meta"><span>Grupo</span>{sub.grupo}</div>
          <div className="rev-meta"><span>Examen</span>{sub.examen}</div>
          <div className="rev-meta"><span>Opción</span><span className={`mini-opt opt-${sub.opcion}`}>{sub.opcion}</span></div>
          <div className="rev-meta"><span>Enviado</span>{sub.enviado}</div>
          <div className="rev-meta"><span>Tiempo</span>{sub.tiempo}</div>
        </div>

        <div className="rev-prelim">
          <div className="rev-prelim-h">Corrección preliminar</div>
          <div className="rev-prelim-row"><span>Auto correctas</span><b>{autoScore}/{all.length}</b></div>
          <div className="rev-prelim-row warn"><span>Requieren revisión</span><b>{needReview}</b></div>
          <div className="rev-prelim-row"><span>Ajustes docente</span><b>{adjusted}</b></div>
          <div className="rev-note">La nota automática es preliminar — nunca es nota final sin docente.</div>
        </div>

        <div className="rev-score">
          <div className="rev-score-num" style={{ color:tema.ink }}>{note100}</div>
          <div className="rev-score-lbl">Nota actual · {finalScore}/{all.length} pts</div>
        </div>

        <textarea className="rev-fb" placeholder="Retroalimentación final para el estudiante…" value={feedback} onChange={e=>setFeedback(e.target.value)} />

        <button className="btn-ghost" disabled title="Pendiente de backend">Guardar borrador · pendiente backend</button>
        <button className={`btn-close${closed?' done':''}`} disabled={closed} onClick={()=>setClosed(true)}>
          {closed ? '✓ Cierre local previsualizado' : 'Previsualizar cierre local'}
        </button>
        {closed && <div className="rev-closed">Nota <b>{note100}</b> previsualizada localmente. No se guardó, no se cerró en servidor y no se envió a <b>Mis Notas</b>.</div>}
      </aside>

      {/* examen con clave + corrección por pregunta */}
      <div className="rev-main">
        <ExamShell exam={exam} answers={answers} mode="review" showKey={true}
                   shell={shell} density={density} review={review}
                   onOpenScript={setScriptSec}
                   meta={{ nombre:sub.estudiante, fecha:sub.enviado, grupo:sub.grupo, opcion:sub.opcion, scoreLabel:`${note100} / 100` }} />
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════
// ADMINISTRADOR — catálogo maestro
// ════════════════════════════════════════════════════════════════════════
// Modelo de ponderación por plan (referencia administrativa)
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

function normalizeBackendDate(v) {
  return String(v || '').replace('T', ' ').trim();
}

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
  const exam = entry && window.EXAMS ? window.EXAMS[entry.id] : null;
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
    setLoading(true);
    const r = await postExamBackend('examCreateActivation', Object.assign(payload(), { status }));
    setLoading(false);
    setResult(r, `Activación ${status} creada correctamente.`);
    if (r && r.ok) loadRows();
  };

  const changeStatus = async (fn, id, label) => {
    if (!id) return;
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
          <div className="actbox-k">ACTIVACIONES DE EXÁMENES · BACKEND V10F</div>
          <div className="actbox-t">Crear, listar, abrir y cerrar activaciones reales</div>
          <div className="actbox-s">Conecta con backend V10F en CAMPUS_OPERATIVO. No habilita estudiante y no envía notas.</div>
        </div>
        <span className="actbox-state">Backend conectado</span>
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
              <div><span>Backend</span><b>V10F</b></div>
              <div><span>Estudiante</span><b>Cerrado</b></div>
            </div>
            <div className="actwarns">
              {warnings.map((w,i)=><div key={i}>⚠ {w}</div>)}
              <div>🔒 Esta conexión solo administra activaciones. No abre exámenes al estudiante.</div>
            </div>
            {msg && <div className="ex-okmsg">✓ {msg}</div>}
            {err && <div className="ex-errmsg">⚠ {err}</div>}
            <div className="actactions">
              <button className="btn-sm" disabled={!exam} onClick={()=>entry && onPreview(entry)}>Preview admin</button>
              <button className="btn-sm" disabled={loading} onClick={setupSheets}>Verificar hojas</button>
              <button className="btn-sm" disabled={loading || warnings.length>0} onClick={()=>createActivation('DRAFT')}>Guardar DRAFT</button>
              <button className="btn-sm" disabled={loading || warnings.length>0} onClick={()=>createActivation('SCHEDULED')}>Guardar SCHEDULED</button>
              <button className="ad-meta-btn" disabled={loading || warnings.length>0} onClick={()=>createActivation('OPEN')}>Crear y abrir OPEN</button>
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
                      <td><span className={`actstatus ${statusClass(st)}`}>{st}</span></td>
                      <td><b>{r.COD_GRUPO || '—'}</b><small>{r.NIVEL || '—'} · {r.PLAN || '—'}</small></td>
                      <td><code>{r.EXAM_ID || '—'}</code><small>{r.TEST_CODE || '—'} · Op. {r.OPCION || '—'}</small></td>
                      <td><small>{r.OPEN_AT || 'sin apertura'}</small><small>{r.CLOSE_AT || 'sin cierre'}</small></td>
                      <td>{r.TIPO || '—'}</td>
                      <td className="actrow-actions">
                        {st !== 'OPEN' && st !== 'CLOSED' && st !== 'CANCELLED' && <button onClick={()=>changeStatus('examOpenActivation', id, 'Activación abierta.')} disabled={loading}>Abrir</button>}
                        {st === 'OPEN' && <button onClick={()=>changeStatus('examCloseActivation', id, 'Activación cerrada.')} disabled={loading}>Cerrar</button>}
                        {isSuper && st !== 'CANCELLED' && <button onClick={()=>changeStatus('examCancelActivation', id, 'Activación cancelada.')} disabled={loading}>Cancelar</button>}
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
  return String(v || '—').replace('T', ' ').replace(/\.000Z$/, '');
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
    if (!rid) { setErr('No hay REVIEW_ID para enviar a Mis Notas.'); setMsg(''); return; }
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
      setMsg(r.already_pushed ? 'Esta revisión ya estaba enviada a Mis Notas.' : 'Revisión enviada a Mis Notas desde bandeja F45.');
      if (attemptIdValue) await loadReview(attemptIdValue);
      await loadInbox();
      loadReviews();
    } else setResult(r);
  };

  const inspectAttempt = async (id) => {
    const target = String(id || attemptId || '').trim();
    if (!target) { setErr('Indicá ATTEMPT_ID para inspeccionar.'); setMsg(''); return; }
    setLoading(true);
    const r = await postExamBackend('examGetAttempt', { attempt_id: target });
    setLoading(false);
    if (r && r.ok) { setSelected(r.attempt || null); setAttemptId(target); setErr(''); setMsg('Intento cargado para inspección admin.'); }
    else setResult(r);
  };

  const loadReview = async (id) => {
    const target = String(id || attemptId || '').trim();
    if (!target) { setErr('Indicá ATTEMPT_ID para cargar revisión.'); setMsg(''); return null; }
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
      setMsg('Revisión cargada desde backend.');
      return r.review || null;
    }
    setResult(r);
    return null;
  };

  const createReview = async (id) => {
    const target = String(id || attemptId || '').trim();
    if (!target) { setErr('Indicá ATTEMPT_ID para crear revisión.'); setMsg(''); return; }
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
    if (r && r.ok) { setReview(r.review || review); setErr(''); setMsg('Borrador de revisión guardado en backend.'); loadReviews(); }
    else setResult(r);
  };

  const closeReview = async () => {
    const rid = review && review.REVIEW_ID;
    if (!rid) { setErr('Primero creá o cargá una revisión.'); setMsg(''); return; }
    if (reviewDraft.final_score_100 === '') { setErr('Para cerrar, indicá nota final 0–100.'); setMsg(''); return; }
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
        : 'Revisión cerrada en backend. No se envió a Mis Notas porque no marcaste la opción.');
      await loadReview(attemptId || (review && review.ATTEMPT_ID));
      loadReviews();
    }
    else setResult(r);
  };

  const pushReviewToNotas = async () => {
    const rid = review && review.REVIEW_ID;
    if (!rid) { setErr('Primero cargá una revisión cerrada.'); setMsg(''); return; }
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
            <label><span>ATTEMPT_ID</span><input value={attemptId} onChange={e=>setAttemptId(e.target.value)} placeholder="ATT-..." /></label>
            <button className="btn-sm" disabled={loading} onClick={()=>inspectAttempt()}>Inspeccionar intento</button>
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
            <div className="ops-card-h"><b>Bandeja F45 · revisión docente/admin</b><span>{inboxRows.length} visibles</span></div>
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
                      <td><span className={`actstatus ${bucket}`}>{r.bucket || '—'}</span><small>{r.ATTEMPT_STATUS || '—'}</small></td>
                      <td><b>{r.NOMBRE || '—'}</b><small>{r.CODIGO || '—'} · {r.COD_GRUPO || '—'}</small></td>
                      <td><code>{r.EXAM_ID || '—'}</code><small>{r.NIVEL || '—'} · {compactDate(r.SUBMITTED_AT || r.STARTED_AT)}</small></td>
                      <td><b>{r.REVIEW_STATUS || 'PENDING'}</b><small>{rev || 'sin REVIEW_ID'} · nota {r.FINAL_SCORE_100 || '—'}</small></td>
                      <td><b>{r.PUSHED_TO_NOTAS || 'NO'}</b><small>{compactDate(r.PUSHED_AT)}</small></td>
                      <td className="ops-row-actions">
                        <button disabled={loading} onClick={()=>inspectAttempt(att)}>Ver</button>
                        <button disabled={loading || !att} onClick={()=>openInboxReview(r)}>{rev ? 'Cargar rev.' : 'Crear rev.'}</button>
                        <button disabled={loading || !rev || String(r.REVIEW_STATUS || '').toUpperCase() !== 'CLOSED' || String(r.PUSHED_TO_NOTAS || '').toUpperCase() === 'SI'} onClick={()=>pushReviewIdToNotas(rev, att)}>Mis Notas</button>
                      </td>
                    </tr>;
                  })}
                </tbody>
              </table>
            </div>
          </div>



          <div className="ops-signals">
            <div className="ops-card-h"><b>Señales F47 · antifraude e inconsistencias</b><span>{signalRows.length} visibles</span></div>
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
            <div className="ops-card-h"><b>Bitácora F46 · auditoría de exámenes</b><span>{auditRows.length} logs visibles</span></div>
            <div className="ops-filterline audit-filterline">
              <label><span>Grupo</span><input value={auditFilters.cod_grupo} onChange={e=>setAuditFilter('cod_grupo', e.target.value)} placeholder="opcional admin / obligatorio docente" /></label>
              <label><span>Nivel</span><select value={auditFilters.nivel} onChange={e=>setAuditFilter('nivel', e.target.value)}><option value="">Todos</option><option>B1</option><option>B2</option><option>I1</option><option>I2</option></select></label>
              <label><span>Acción</span><select value={auditFilters.action} onChange={e=>setAuditFilter('action', e.target.value)}><option value="">Todas</option><option value="ATTEMPT">Intentos</option><option value="REVIEW">Revisión</option><option value="NOTAS">Mis Notas</option><option value="AUDIT">Lecturas auditoría</option><option value="ERROR">Errores</option></select></label>
              <label><span>Target / intento</span><input value={auditFilters.target_id} onChange={e=>setAuditFilter('target_id', e.target.value)} placeholder="ATT/REV/ACT/LOG" /></label>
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
                        <td><span className={`actstatus ${attemptStatusClass(r.STATUS)}`}>{r.STATUS || '—'}</span></td>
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
                  <thead><tr><th>Estado</th><th>Intento</th><th>Nota</th><th>Locked</th></tr></thead>
                  <tbody>
                    {!reviews.length && <tr><td colSpan="4" className="actempty">Sin revisiones registradas.</td></tr>}
                    {reviews.slice(0, 12).map((r,i)=><tr key={r.REVIEW_ID || i}>
                      <td><span className={`actstatus ${attemptStatusClass(r.REVIEW_STATUS)}`}>{r.REVIEW_STATUS || '—'}</span></td>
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
              <h4>Revisión admin · preparación</h4>
              {review ? <div className="ops-mini"><b>{review.REVIEW_ID}</b><span>{review.REVIEW_STATUS}</span></div> : <p>No hay revisión cargada todavía.</p>}
              <label><span>Nota final 0–100</span><input type="number" min="0" max="100" value={reviewDraft.final_score_100} onChange={e=>setReviewDraft(d=>Object.assign({}, d, { final_score_100:e.target.value }))} /></label>
              <label><span>Comentarios internos</span><textarea value={reviewDraft.comments} onChange={e=>setReviewDraft(d=>Object.assign({}, d, { comments:e.target.value }))} /></label>
              <label><span>Feedback estudiante</span><textarea value={reviewDraft.student_feedback} onChange={e=>setReviewDraft(d=>Object.assign({}, d, { student_feedback:e.target.value }))} /></label>
              <label className="ops-checkline"><input type="checkbox" checked={pushOnClose} onChange={e=>setPushOnClose(e.target.checked)} /> <span>Enviar a Mis Notas al cerrar esta revisión</span></label>
              <label className="ops-checkline"><input type="checkbox" checked={pushForce} onChange={e=>setPushForce(e.target.checked)} /> <span>Forzar reenvío si ya fue sincronizada</span></label>
              <div className="ops-actions tight">
                <button className="btn-sm" disabled={loading || !review} onClick={saveReview}>Guardar borrador backend</button>
                <button className="ad-meta-btn" disabled={loading || !review} onClick={closeReview}>Cerrar revisión backend</button>
                <button className="btn-sm" disabled={loading || !review || String(review.REVIEW_STATUS || '').toUpperCase() !== 'CLOSED'} onClick={pushReviewToNotas}>Pasar a Mis Notas</button>
              </div>
              <div className="ops-warning small">El botón de Mis Notas usa examPushReviewToNotas. Si EXAM_PUSH_TO_NOTAS_ENABLED está en NO, backend debe rechazarlo.</div>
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
          <time>{String(r.OPEN_AT || '').replace('T',' ')}</time>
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
                <div><span>Listening A</span><code className="vid-id">{e.videos.listening_A}</code></div>
                <div><span>Listening B</span><code className="vid-id">{e.videos.listening_B}</code></div>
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
function f111QuizPreviewPath(entry,group){const q=new URLSearchParams({teacher_preview:'1',preview:'1',grupo:group,nivel:entry.level,leccion:String(entry.lesson),v:'F111CENTERLEAN20261209J'});return entry.page+'?'+q.toString();}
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
function f111QuizCatalogState(entry,status){if(status?.state==='ready')return 'Disponible';if(status?.state==='partial')return 'Audio por confirmar';if(status?.state==='blocked')return 'Requiere atención';if(status?.state==='checking')return 'Consultando…';return entry.level==='B1'?'Vista digital':'Pendiente de habilitar';}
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
  return <div className="d1-workspace"><section className="d1-matrix-card" aria-label="Catálogo de quizzes interactivos"><div className="d1-section-heading"><div><h2>Quizzes interactivos</h2><p>8 modelos de Básico I · 24 de niveles superiores pendientes de habilitación completa</p></div></div><div className="d1-matrix-scroll" tabIndex="0"><div className="d1-matrix" style={{gridTemplateColumns:'minmax(112px,1.3fr) repeat(8,minmax(80px,1fr))',minWidth:800}}><div className="d1-matrix-corner">NIVEL</div>{F111_PC_SCHEDULE_D1.map(([n])=><div className="d1-matrix-label" key={n}>QUIZ {String(n).padStart(2,'0')}</div>)}{F111_D1_LEVELS.map(l=><React.Fragment key={l}><div className="d1-level-cell"><span className={'d1-level-badge d1-'+l}>{l}</span><span><b>{NIVEL_TEMA[l].nombre}</b></span></div>{F111_PC_SCHEDULE_D1.map(([n,lesson,units])=>{const e=f111QuizCatalogEntry(l,n),s=status(e),active=entry.id===e.id;return <button key={n} type="button" aria-pressed={active} disabled={busy} className={'d1-matrix-choice'+(active?' selected':'')} onClick={()=>{setSelection({level:l,number:n});setMessage('');}}><b>L{lesson}</b><small>U{units}</small><small style={{color:s?.state==='ready'?'#187341':s?.state==='blocked'?'#9b3b31':s?.state==='partial'?'#9a6700':'#52677c'}}>{f111QuizCatalogState(e,s)}</small></button>})}</React.Fragment>)}</div></div><div className="d1-matrix-footer"><span>Elegí un quiz para abrirlo. La consulta no inicia evaluaciones.</span></div></section>
  <aside className="d1-inspector" style={{borderTopColor:NIVEL_TEMA[entry.level].color}}><div className="d1-inspector-top"><span className={'d1-level-badge d1-'+entry.level}>{entry.level}</span><span className="d1-soft-state">{f111QuizCatalogState(entry,selected)}</span></div><h2>Quiz {String(entry.number).padStart(2,'0')}</h2><p>{NIVEL_TEMA[entry.level].nombre} · {NIVEL_TEMA[entry.level].libro}</p><dl className="d1-detail-grid"><div><dt>Lección</dt><dd>{entry.lesson}</dd></div><div><dt>Unidades</dt><dd>{entry.units}</dd></div></dl><div className="d1-action-stack"><button className="d1-primary" type="button" disabled={busy} onClick={open}>Ver como estudiante</button><button className="d1-secondary" type="button" disabled={busy} onClick={checkLevel}>Consultar disponibilidad del nivel</button></div>{(message||selected?.detail)&&<p role="status" className="d1-help">{message||selected?.detail}</p>}</aside>
  {modal&&ReactDOM.createPortal(<div role="dialog" aria-modal="true" aria-label="Vista previa de quiz" style={{position:'fixed',inset:0,zIndex:65000,background:'#001e47aa',display:'flex',justifyContent:'center',alignItems:'center',padding:14}} onClick={e=>{if(e.target===e.currentTarget)close();}}><section style={{width:'min(1250px,100%)',height:'94vh',background:'#fff',display:'flex',flexDirection:'column',borderRadius:12,overflow:'hidden'}}><header style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12,padding:14,background:'#073b7a',color:'#fff'}}><b>Quiz {modal.entry.number} · {modal.entry.level} · Vista previa</b><button type="button" onClick={close} style={{background:'#fff',color:'#073b7a',border:0,borderRadius:8,padding:'9px 15px',cursor:'pointer'}}>Cerrar</button></header><iframe title="Quiz interactivo" src={new URL(f111QuizPreviewPath(modal.entry,modal.group),location.href).href} style={{width:'100%',flex:1,minHeight:0,border:0}}/></section></div>,window.parent.document.body)}</div>;
}
function F111SuperadminCenterMode({ shell, density, onPreview }) {
  const [tab, setTab] = useState('written');
  const [selectedId, setSelectedId] = useState('B1_WRITTEN_L18_TEST1_A');
  const [selectedLevel, setSelectedLevel] = useState('B1');
  const [selectedOral, setSelectedOral] = useState(9);
  const selected = CATALOGO.find(e => e.id === selectedId) || CATALOGO[0];
  const selectedExam = selected ? getExam(selected.nivel, selected.leccion === 18 ? 'TEST1' : 'TEST2', selected.opcion) : null;
  const selectedSections = selectedExam && Array.isArray(selectedExam.sections) ? selectedExam.sections : [];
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
            <div><dt>Secciones</dt><dd>{selectedSections.length || '—'}</dd></div>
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
        <div className="d1-selection-info" style={{borderLeftColor:levelTheme.color}}><b>{selectedLevel} · Oral de lección {selectedOral}</b><p>{selectedLevel==='B1'?'Banco Intro existente. La pantalla operativa del docente se conserva.':'El banco de preguntas de este nivel requiere verificación. El docente utilizará sus preguntas ingresadas hasta su aprobación.'}</p></div>
      </section>}

      {tab==='progress' && <F111QuizCatalogD1 />}

{tab==='management' && <section className="d1-catalog-section"><div className="d1-section-heading"><div><h2>Gestión de evaluaciones</h2><p>Activaciones y revisión de entregas.</p></div></div><details className="d1-ops"><summary>Activaciones de exámenes escritos</summary><ActivationBackendPanel onPreview={onPreview} /></details><details className="d1-ops"><summary>Revisión, resultados y auditoría</summary><BackendOperationsPanel academicOnly /></details></section>}
    </div>
  );
}

function MetaModal({ e, onClose }) {
  const t = NIVEL_TEMA[e.nivel];
  const exam = (window.EXAMS || {})[e.id] || null;
  const secs = exam ? exam.sections : [];
  const secLetters = secs.map(s => s.letter);
  const secRange = secLetters.length ? `${secLetters[0]}–${secLetters[secLetters.length-1]} (${secLetters.length})` : '—';
  const revSecs = secs.filter(s => s.needsReview).map(s => s.letter);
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
    videos:e.videos,  // listening_A / listening_B (sección del audio)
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
            <li>Videos: listening_A <code className="vid-id">{e.videos.listening_A}</code> · listening_B <code className="vid-id">{e.videos.listening_B}</code></li>
            <li>Ponderación: {e.ponderacion_por_plan.con_ina}% CON INA / {e.ponderacion_por_plan.sin_ina}% SIN INA (configurable por plan)</li>
            <li>Dudas detectadas: {revSecs.length ? `secciones ${revSecs.join(', ')} marcadas "requiere revisión docente" (respuestas con variación)` : 'ninguna'}</li>
            <li>Contenido inventado: <b>ninguno</b> — transcripción 1:1 del original. Sin mezclar otros exámenes.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { StudentMode, TeacherMode, AdminMode, themedExam, getExam, examIdDe });

// ===== examenes_app.jsx =====

// CAMPUS_F95_1_20260621_PAYLOAD_PUBLICO_MATCHING_SEGURO
// CALGRUPO_F51_20260617_INDICE_MAESTRO_CAMPUS_APP
// CALGRUPO_F50_20260617_CIERRE_TECNICO_EXAMENES_APP
// CALGRUPO_F49_20260617_CHECKLIST_QA_FINAL_EXAMENES_APP
// CALGRUPO_F48_20260617_CENTRO_DIAGNOSTICO_EXAMENES_APP
/* global React, ReactDOM, NIVEL_TEMA, StudentMode, TeacherMode, AdminMode, ExamShell, EXAM_I2_T1_A, themedExam */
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
  if(!panel?.ok||panel.assigned!==true||!a||!t||!f111ExamPublicContractSafe(panel.public_exam,a)||a.ACTIVATION_ID!==activation.ACTIVATION_ID||a.CONTENT_VERSION!==activation.CONTENT_VERSION||t.ATTEMPT_ID!==expectedAttemptId||t.ACTIVATION_ID!==a.ACTIVATION_ID||t.CONTENT_VERSION!==a.CONTENT_VERSION||t.EXAM_ID!==a.EXAM_ID||t.COD_GRUPO!==a.COD_GRUPO||t.NIVEL!==a.NIVEL||String(t.CODIGO)!==String(ses.codigo)||String(t.STATUS).toUpperCase()!=='STARTED')return null;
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
      if(activation?.CONTENT_VERSION&&(!r.activation||r.activation.ACTIVATION_ID!==activation.ACTIVATION_ID||!f111ExamPublicContractSafe(r.public_exam,r.activation)||r.activation.CONTENT_VERSION!==activation.CONTENT_VERSION))return {ok:false,mensaje:'The exam version could not be verified. Contact the Academy.'};
      let recovered=null;
      if(activation?.CONTENT_VERSION&&r.resumed){
        const verified=await f111WrittenV2RecoverStarted(examPostLive,activation,r.attempt_id,ses);
        if(!verified)return {ok:false,mensaje:'Saved answers could not be recovered. Refresh before continuing.'};
        recovered=verified.attempt;
        r.initialAnswers=verified.answers;
      }
      setAttemptId(r.attempt_id || '');
      setPublicExam(prev=>r.public_exam?{...r.public_exam,...(prev?.original_listening&&prev.original_listening.exam_id===r.public_exam.exam_id?{videos:{},original_listening:prev.original_listening}:{})}:prev);
      setCurrentAttempt(recovered||{ ATTEMPT_ID:r.attempt_id, CONTENT_VERSION:activation?.CONTENT_VERSION||'', STATUS:'STARTED', STARTED_AT:r.started_at || r.server_now || '', ANSWERS_JSON:'{}' });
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

  if (loading) return exact?<div role="status" style={{padding:30,textAlign:'center',fontWeight:700}}>Abriendo tu examen…</div>:<StudentLiveLoading />;
  if (error) return <StudentLiveStatusCard title="No se pudo abrir exámenes" badge="Error de conexión" tone="red" onRefresh={load}>{error}</StudentLiveStatusCard>;
  if (live && live.enabled === false) return <StudentLiveStatusCard title="Exámenes aún deshabilitados" badge="Configuración pendiente" tone="blue" onRefresh={load}>Examen no disponible.</StudentLiveStatusCard>;
  if (live && live.preparing) return <StudentLiveStatusCard title="Preparando tu examen" badge="Reintento automático" tone="blue" onRefresh={load}>Cargando examen.</StudentLiveStatusCard>;
  if (!live || live.assigned !== true || !activation) {
    const msg = live && (live.mensaje || (live.availability && live.availability.mensaje));
    return <StudentLiveStatusCard title="No hay examen disponible" onRefresh={load}>{msg || 'El escrito aparecerá cuando tu docente lo habilite para tu grupo y nivel.'}</StudentLiveStatusCard>;
  }
  if (!f111ExamPublicContractSafe(publicExam, activation) || (currentAttempt && String(currentAttempt.CONTENT_VERSION||'')!==String(activation.CONTENT_VERSION||''))) {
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
      student:live.student || null,
      activation,
      timeLimitMin:Number(activation && activation.TIME_LIMIT_MIN || 90) || 90,
      startedAt:currentAttempt && currentAttempt.STARTED_AT || ''
    }}
  />;
}

function TeacherPreviewLiveApp() {
  const cfg = React.useMemo(() => readTeacherPreviewParams(), []);
  const [showKey, setShowKey] = React.useState(false);
  const [scriptSec, setScriptSec] = React.useState(null);
  const exam = window.getExam ? window.getExam(cfg.nivel, cfg.test, cfg.opcion) : null;
  // Los IDs públicos del listening para opción B no están certificados.
  // Solo se ocultan en el MODELO; nunca marcar audio B como listo.
  const safeModel = exam && cfg.opcion==='B'?{...exam,videos:{}}:exam;
  const tema = NIVEL_TEMA[cfg.nivel] || NIVEL_TEMA.B1;
  if (!exam) return <StudentLiveStatusCard title="Modelo no disponible" badge="Revisar catálogo" tone="red">No existe contenido para {cfg.nivel} · {cfg.test} · Opción {cfg.opcion}.</StudentLiveStatusCard>;
  return (
    <div className="pvwrap" style={{paddingTop:0}}>
      <div style={{position:'sticky',top:0,zIndex:40,display:'flex',justifyContent:'space-between',alignItems:'center',gap:12,flexWrap:'wrap',padding:'12px 16px',background:'#fff',borderBottom:'1px solid #E2D8C8',boxShadow:'0 8px 20px rgba(0,30,71,.07)'}}>
        <div>
          <div style={{fontSize:10,fontWeight:900,letterSpacing:'.14em',color:'#7A1E2C'}}>MODELO DOCENTE · VISTA SEGURA</div>
          <div style={{fontSize:15,fontWeight:900,color:'#001E47',marginTop:2}}>{cfg.grupo || 'Grupo'} · {cfg.nivel} · {cfg.test==='TEST2'?'2.º examen escrito':'1.er examen escrito'} · Opción {cfg.opcion}</div>
          <div style={{fontSize:11.5,color:'#667085',marginTop:2}}>{showKey?'Las respuestas y guiones están visibles. No proyectés esta vista al estudiante.':'Así lo ve el estudiante, sin respuestas correctas ni guiones.'}</div>
        </div>
        <button type="button" onClick={()=>setShowKey(v=>!v)} style={{border:`1.5px solid ${showKey?'#7A1E2C':'#003B7A'}`,background:showKey?'#F7E8E9':'#E7F1FA',color:showKey?'#7A1E2C':'#003B7A',padding:'10px 14px',borderRadius:10,fontWeight:900,cursor:'pointer',fontFamily:'inherit'}}>{showKey?'OCULTAR RESPUESTAS':'VER RESPUESTAS'}</button>
      </div>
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
      const result = await examPostLive('examGetPrivatePreviewF111', { exam_id:id });
      if (previewIdRef.current !== id) return;
      if (!result || result.ok !== true || result.exam_id !== id || result.access !== 'superadmin_private_preview' || !result.private_exam || result.private_exam.id !== id) {
        setPreviewKey(false);
        setPrivateError('Backend privado no disponible o permiso insuficiente');
        return;
      }
      setPrivateExam(result.private_exam);
      setPreviewKey(true);
    } catch (_) {
      if (previewIdRef.current === id) { setPreviewKey(false); setPrivateError('No se pudo verificar la sesión con Apps Script'); }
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
      {view==='preview' && previewKey && <div className="d1-cbar-warning" role="alert">Respuestas visibles tras validación del backend. No proyectés esta pantalla.</div>}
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
  const publicExam = window.getExam ? window.getExam(eNivel, eTest, eOpcion) : null;
  const requestedId = entry ? entry.id : window.examIdDe(eNivel, eTest, eOpcion);
  const exam = showKey && privateExam && privateExam.id === requestedId ? privateExam : publicExam;
  const esReal = !!exam;
  const esDemoTema = eNivel !== 'I2' && eNivel !== 'I1' && eNivel !== 'B2' && eNivel !== 'B1'; // tema visual de otro nivel
  const SAMPLES = {
    'I2_WRITTEN_L18_TEST1_A': window.SUBMISSION_DEMO,
    'I2_WRITTEN_L18_TEST1_B': window.SUBMISSION_DEMO_I2_T1_B,
    'I2_WRITTEN_L32_TEST2_A': window.SUBMISSION_DEMO_T2,
    'I2_WRITTEN_L32_TEST2_B': window.SUBMISSION_DEMO_I2_T2_B,
    'I1_WRITTEN_L18_TEST1_A': window.SUBMISSION_DEMO_I1_T1,
    'I1_WRITTEN_L18_TEST1_B': window.SUBMISSION_DEMO_I1_T1_B,
    'I1_WRITTEN_L32_TEST2_A': window.SUBMISSION_DEMO_I1_T2,
    'I1_WRITTEN_L32_TEST2_B': window.SUBMISSION_DEMO_I1_T2_B,
    'B2_WRITTEN_L18_TEST1_A': window.SUBMISSION_DEMO_B2_T1,
    'B2_WRITTEN_L18_TEST1_B': window.SUBMISSION_DEMO_B2_T1_B,
    'B2_WRITTEN_L32_TEST2_A': window.SUBMISSION_DEMO_B2_T2,
    'B2_WRITTEN_L32_TEST2_B': window.SUBMISSION_DEMO_B2_T2_B,
    'B1_WRITTEN_L18_TEST1_A': window.SUBMISSION_DEMO_B1_T1,
    'B1_WRITTEN_L32_TEST2_A': window.SUBMISSION_DEMO_B1_T2,
    'B1_WRITTEN_L18_TEST1_B': window.SUBMISSION_DEMO_B1_T1_B,
    'B1_WRITTEN_L32_TEST2_B': window.SUBMISSION_DEMO_B1_T2_B,
  };
  const sample = ((exam && SAMPLES[exam.id]) || window.SUBMISSION_DEMO).respuestas;
  const id = entry ? entry.id : window.examIdDe(eNivel, eTest, eOpcion);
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
            <ExamShell exam={exam} answers={showKey ? sample : interactive ? practiceAnswers : {}} mode={interactive&&!showKey?'student':'preview'} onAnswer={interactive&&!showKey?(id,v)=>setPracticeAnswers(a=>({...a,[id]:v})):undefined} showKey={showKey}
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

