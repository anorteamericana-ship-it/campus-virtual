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
