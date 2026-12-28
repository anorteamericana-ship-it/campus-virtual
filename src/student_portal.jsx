// Lecturas del Resumen Académico (student_academic_summary_dom). La vista vieja del portal se quitó en R71: nadie la abría.
async function postStudentPortal(fn, payload = {}) {
  const corte = new AbortController();
  const reloj = setTimeout(() => corte.abort(), 90000);
  try {
    const res = await fetch(`${window.APPS_SCRIPT_URL}?fn=${encodeURIComponent(fn)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ fn, token: window.getSessionToken ? window.getSessionToken() : '', ...payload }),
      signal: corte.signal,
    });
    return await res.json();
  } finally { clearTimeout(reloj); }
}
window.postStudentPortal = postStudentPortal;
