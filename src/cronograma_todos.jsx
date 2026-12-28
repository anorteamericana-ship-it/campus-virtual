/* global React, ReactDOM, cgTipoLeccion, cgScheduleFromCode, etiquetaEvaluacionCG, hoyCostaRicaCG */
// Calendario general (todos los grupos) y Seguimiento del grupo · solo admin y superadmin.
// CronogramaGrupo muestra TodosLosGruposView cuando se elige «Todos los grupos».
const TODOS_NIVEL_COLOR = { B1:'#E5A823', B2:'#E8372A', I1:'#2B7FC1', I2:'#4CAF50' };
const TODOS_NIVEL_LABEL = { B1:'Básico I', B2:'Básico II', I1:'Intermedio I', I2:'Intermedio II' };
const TODOS_MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const TODOS_DIAS = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
const TODOS_ESTADO = {
  ACTIVO:   { label:'En curso',   fg:'#166534', bg:'#ECFDF3', borde:'#BBF7D0', orden:1 },
  REVISAR:  { label:'Revisar',    fg:'#92400E', bg:'#FFF7ED', borde:'#FED7AA', orden:2 },
  APERTURA: { label:'Apertura',   fg:'#9A3412', bg:'#FFF4E6', borde:'#FDBA74', orden:3 },
  CERRADO:  { label:'Completado', fg:'#475569', bg:'#F1F5F9', borde:'#CBD5E1', orden:4 },
};
const TODOS_FILTROS = [['TODOS','Todos'],['ACTIVO','En curso'],['REVISAR','Revisar'],['APERTURA','Aperturas'],['CERRADO','Completados']];

function todosTexto(v) { return String(v == null ? '' : v).trim(); }
function todosNorm(v) { return todosTexto(v).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/\s+/g, ' '); }
function todosFecha(iso) { const d = new Date(todosTexto(iso).slice(0, 10) + 'T00:00:00'); return Number.isNaN(d.getTime()) ? null : d; }
function todosIso(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function todosMasDias(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
function todosLunes(d) { return todosMasDias(d, d.getDay() === 0 ? -6 : 1 - d.getDay()); }
function todosFechaLarga(iso) {
  const d = todosFecha(iso);
  return d ? `${TODOS_DIAS[d.getDay()]} ${d.getDate()} de ${TODOS_MESES[d.getMonth()].toLowerCase()} de ${d.getFullYear()}` : '—';
}
function todosTituloSemana(lunes, dias) {
  const fin = todosMasDias(lunes, dias - 1), mes = d => TODOS_MESES[d.getMonth()].toLowerCase();
  const desde = lunes.getMonth() === fin.getMonth() ? `${lunes.getDate()}`
    : `${lunes.getDate()} de ${mes(lunes)}${lunes.getFullYear() === fin.getFullYear() ? '' : ` de ${lunes.getFullYear()}`}`;
  return `Semana del ${desde} al ${fin.getDate()} de ${mes(fin)} de ${fin.getFullYear()}`;
}
function todosNivelId(v) {
  const t = todosNorm(v);
  return ({ 'BASICO I':'B1', 'BASICO 1':'B1', 'BASICO II':'B2', 'BASICO 2':'B2', 'INTERMEDIO I':'I1', 'INTERMEDIO 1':'I1', 'INTERMEDIO II':'I2', 'INTERMEDIO 2':'I2' })[t] || t || 'B1';
}
function todosCategoria(g) {
  const raw = todosNorm(g?.estadoCategoria || g?.estadoGrupo || g?.comentario);
  if (g?.esApertura || raw === 'PROYECTADO' || raw === 'APERTURA') return 'APERTURA';
  if (raw === 'COMPLETADO' || raw === 'CERRADO' || raw === 'FINALIZADO') return 'CERRADO';
  if (raw === 'ACTIVO' || raw === 'EN CURSO' || raw === 'CURSANDO') return 'ACTIVO';
  return 'REVISAR';
}
// Días de clase del grupo (1 = lunes … 6 = sábado), por el código o por el texto de días.
function todosDiasClase(g) {
  const cod = cgScheduleFromCode(g?.code).dias || '';
  const t = `${todosNorm(g?.dias)} ${todosNorm(g?.diasCode)} ${cod}`;
  if (/\bL4\b|\bLJ\b|LUN[^,/Y]*\bA\b[^,/Y]*JUE|LUN\W*JUE/.test(t)) return [1, 2, 3, 4];
  if (/\bSA\b|SAB/.test(t)) return [6];
  if (/\bKJ\b|MAR[^A-Z]*(Y )?JUE|MARTES[^A-Z]*(Y )?JUE/.test(t)) return [2, 4];
  if (/\bLM\b|LUN[^A-Z]*(Y )?MIE|LUNES[^A-Z]*(Y )?MIE/.test(t)) return [1, 3];
  return [];
}
// Un grupo por código, con su nivel, sus lecciones en orden y su estado real:
// «En curso» sin clases de hoy en adelante pasa a «Revisar».
function todosPreparar(grupos, hoyIso) {
  const unicos = new Map();
  (Array.isArray(grupos) ? grupos : []).forEach(g => {
    const code = todosTexto(g?.code || g?.cod_grupo || g?.codigoBase);
    if (!code || unicos.has(code)) return;
    const programa = todosNorm(g.programa), conPC = programa === 'INA' || programa === 'CON_INA';
    const lecciones = (Array.isArray(g.lecciones) ? g.lecciones : []).filter(l => l && todosTexto(l.fecha)).map(l => {
      const lec = { ...l, leccion:Number(l.leccion || 0), fecha:todosTexto(l.fecha).slice(0, 10), estado:todosNorm(l.estado) || 'PROGRAMADA' };
      return { ...lec, tipo:cgTipoLeccion({ ...lec, tipo:todosNorm(l.tipo || l.tipo_leccion) }, conPC) };
    }).sort((a, b) => a.fecha.localeCompare(b.fecha) || a.leccion - b.leccion);
    let estado = todosCategoria(g);
    if (estado === 'ACTIVO' && !lecciones.some(l => l.tipo !== 'ICAN' && l.leccion > 0 && l.fecha >= hoyIso)) estado = 'REVISAR';
    const docente = todosTexto(g.docente);
    unicos.set(code, { ...g, code, nivelId:todosNivelId(g.nivelId || g.nivel), lecciones, estado,
      docente:!docente || todosNorm(docente) === 'POR DEFINIR' ? 'Por definir' : docente,
      horario:[todosTexto(g.dias || g.diasCode), todosTexto(g.hora)].filter(Boolean).join(' · ') });
  });
  return [...unicos.values()];
}
function todosContar(grupos) {
  const n = { TODOS:grupos.length, ACTIVO:0, REVISAR:0, APERTURA:0, CERRADO:0 };
  grupos.forEach(g => { n[g.estado] += 1; });
  return n;
}
// Igual que la lista de grupos: primero el año, después el número (0126 = grupo 01 de 2026).
function todosNumero(code) { return cgNumeroGrupo(code) ?? 999999; }
function todosOrdenar(grupos, modo) {
  const hora = g => todosTexto(g.hora_i) || '99', dia = g => todosDiasClase(g)[0] || 9;
  return grupos.slice().sort((a, b) =>
    (modo === 'ESTADO' ? TODOS_ESTADO[a.estado].orden - TODOS_ESTADO[b.estado].orden : 0) ||
    (modo === 'HORARIO' ? hora(a).localeCompare(hora(b)) || dia(a) - dia(b) : 0) ||
    todosNumero(a.code) - todosNumero(b.code) || a.code.localeCompare(b.code));
}
// Un grupo por abrir se marca en cada día de su horario, de esta semana hasta su fecha de inicio.
function todosMarcasApertura(g, desde, dias, hoy) {
  const inicio = g.estado === 'APERTURA' ? todosFecha(g.aperturaFechaInicio || g.fechaInicioNivel) : null;
  if (!inicio) return [];
  const clase = todosDiasClase(g), piso = todosLunes(hoy), conLeccion = new Set(g.lecciones.map(l => l.fecha)), out = [];
  for (let i = 0; i < dias; i += 1) {
    const d = todosMasDias(desde, i), iso = todosIso(d);
    if (d >= piso && d <= inicio && clase.includes(d.getDay()) && !conLeccion.has(iso)) out.push({ leccion:0, fecha:iso, tipo:'APERTURA', estado:'APERTURA' });
  }
  return out;
}
// Mapa fecha → [{ grupo, lec }] del tramo visible.
function todosMapa(grupos, desde, dias, hoy) {
  const ini = todosIso(desde), fin = todosIso(todosMasDias(desde, dias - 1)), mapa = new Map();
  grupos.forEach(g => g.lecciones.concat(todosMarcasApertura(g, desde, dias, hoy)).forEach(lec => {
    if (lec.fecha < ini || lec.fecha > fin) return;
    if (!mapa.has(lec.fecha)) mapa.set(lec.fecha, []);
    mapa.get(lec.fecha).push({ grupo:g, lec });
  }));
  return mapa;
}
function todosSinClase(lec) { return lec.tipo === 'FERIADO' || lec.estado === 'FERIADO' ? 'Feriado' : lec.tipo !== 'APERTURA' && lec.leccion < 1 ? 'Sin clase' : ''; }
function todosDada(lec) { return ['CERRADA', 'CALCULADA', 'PRE_CAMPUS'].includes(lec.estado); }
function todosEtiqueta(lec) {
  if (lec.tipo === 'APERTURA') return 'Apertura';
  if (todosSinClase(lec)) return todosSinClase(lec);
  const n = String(lec.leccion).padStart(2, '0');
  if (lec.tipo === 'ICAN') return `I CAN ${n}`;
  return `L${n}${({ EVAL_ORAL:' · Oral', EVAL_ESCRITO:' · Escrito', PROGRESS_CHECK:' · PC' })[lec.tipo] || ''}`;
}
function todosTitulo(lec) {
  if (lec.tipo === 'APERTURA') return 'Grupo por abrir';
  if (todosSinClase(lec)) return todosSinClase(lec);
  if (lec.tipo === 'ICAN') return `Sesión I CAN ${lec.leccion}`;
  const extra = etiquetaEvaluacionCG(lec.tipo, lec.leccion, true) || (lec.tipo === 'PROGRESS_CHECK' ? 'Progress Check' : '');
  return `Lección ${lec.leccion}${extra ? ` · ${extra}` : ''}`;
}
function todosEstadoLeccion(lec, hoyIso) {
  if (lec.tipo === 'APERTURA') return 'Todavía no inicia';
  if (todosSinClase(lec)) return todosSinClase(lec);
  if (todosDada(lec)) return lec.estado === 'CERRADA' ? 'Cerrada' : 'Dada';
  if (lec.fecha === hoyIso) return 'Hoy';
  return lec.fecha < hoyIso ? 'Ya pasó y no se ha cerrado' : 'Programada';
}

function TodosBoton({ onClick, etiqueta, children }) {
  return <button type="button" onClick={onClick} aria-label={etiqueta} style={{ minWidth:38, height:36, padding:'0 10px', border:'1px solid #D8DEE8', background:'#FFF', borderRadius:8, cursor:'pointer', fontSize:children.length > 1 ? 12.5 : 18, fontWeight:800, color:'#334155', fontFamily:'inherit' }}>{children}</button>;
}
function TodosPastilla({ item, conGrupo, hoyIso, onAbrir }) {
  const { grupo, lec } = item, dada = todosDada(lec), apagada = !!todosSinClase(lec);
  const texto = todosEtiqueta(lec);
  return (
    <button type="button" onClick={() => onAbrir(item)}
      aria-label={`${grupo.code}, ${TODOS_NIVEL_LABEL[grupo.nivelId] || grupo.nivelId}, ${todosTitulo(lec)}, ${todosFechaLarga(lec.fecha)}, ${todosEstadoLeccion(lec, hoyIso)}`}
      title={`${grupo.code} · ${todosTitulo(lec)} · ${todosEstadoLeccion(lec, hoyIso)}`}
      style={{ width:'100%', display:'block', border:'1px solid #D8DEE8', borderLeft:`4px solid ${apagada ? '#94A3B8' : TODOS_NIVEL_COLOR[grupo.nivelId] || '#64748B'}`, background:dada || apagada ? '#F4F6F9' : '#FFF', borderRadius:6, padding:conGrupo ? '4px 5px' : '6px 7px', cursor:'pointer', textAlign:'left', fontSize:conGrupo ? 10.5 : 11.5, fontWeight:800, color:dada || apagada ? '#52606F' : '#1E293B', fontFamily:'inherit', lineHeight:1.3 }}>
      {dada ? '✓ ' : ''}{conGrupo ? `${grupo.code.split('-').pop()} ${grupo.nivelId} · ` : ''}{texto}
    </button>
  );
}
function TodosSemana({ grupos, lunes, dias, mapa, hoyIso, onAbrir }) {
  const porGrupo = new Map();
  mapa.forEach((items, iso) => items.forEach(it => { const k = `${it.grupo.code}|${iso}`; porGrupo.set(k, (porGrupo.get(k) || []).concat(it)); }));
  const fechas = Array.from({ length:dias }, (_, i) => todosMasDias(lunes, i));
  const fija = { position:'sticky', left:0, zIndex:1 };
  return (
    <div role="region" aria-label="Clases de la semana por grupo" tabIndex={0} style={{ border:'1px solid #D9E0EA', borderRadius:12, overflow:'auto', background:'#D9E0EA' }}>
      <div style={{ display:'grid', gridTemplateColumns:`clamp(132px,26vw,300px) repeat(${dias},minmax(108px,1fr))`, gap:1, minWidth:132 + dias * 109 }}>
        <div style={{ ...fija, background:'#F8FAFC', padding:10, fontSize:11.5, fontWeight:900, color:'#334155' }}>Grupo</div>
        {fechas.map(d => {
          const hoy = todosIso(d) === hoyIso;
          return (
            <div key={todosIso(d)} aria-current={hoy ? 'date' : undefined} style={{ background:hoy ? '#DCE8FF' : '#F8FAFC', padding:8, textAlign:'center', color:hoy ? '#0B1F3A' : '#334155' }}>
              <div style={{ fontSize:10.5, fontWeight:hoy ? 800 : 600 }}>{TODOS_DIAS[d.getDay()].slice(0, 3)}{hoy ? ' · hoy' : ''}</div>
              <strong>{d.getDate()}</strong>
            </div>
          );
        })}
        {grupos.map(g => (
          <React.Fragment key={g.code}>
            <div style={{ ...fija, background:'#FFF', padding:'9px 10px', borderLeft:`4px solid ${TODOS_NIVEL_COLOR[g.nivelId] || '#64748B'}`, minWidth:0, overflowWrap:'anywhere' }}>
              <div style={{ display:'flex', gap:'4px 7px', flexWrap:'wrap', alignItems:'center', fontSize:12.5 }}>
                <strong>{g.code}</strong><span style={{ color:'#475569', fontWeight:700 }}>{g.nivelId}</span><TodosEstado estado={g.estado} />
              </div>
              <div style={{ fontSize:11, color:'#475569', marginTop:3 }}>{g.horario || 'Horario no indicado'}</div>
              <div style={{ fontSize:11, color:'#5B6776' }}>{g.docente}</div>
            </div>
            {fechas.map(d => (
              <div key={todosIso(d)} style={{ background:'#FFF', minHeight:70, padding:6, display:'flex', flexDirection:'column', gap:5, minWidth:0 }}>
                {(porGrupo.get(`${g.code}|${todosIso(d)}`) || []).map((it, i) => <TodosPastilla key={i} item={it} hoyIso={hoyIso} onAbrir={onAbrir} />)}
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
function TodosEstado({ estado }) {
  const m = TODOS_ESTADO[estado];
  return <span style={{ background:m.bg, color:m.fg, border:`1px solid ${m.borde}`, borderRadius:999, padding:'1px 7px', fontSize:10, fontWeight:800, whiteSpace:'nowrap' }}>{m.label}</span>;
}
function TodosMes({ mes, desde, mapa, hoyIso, onAbrir }) {
  const [abierto, setAbierto] = React.useState('');
  const semanas = Math.ceil((((mes.getDay() + 6) % 7) + new Date(mes.getFullYear(), mes.getMonth() + 1, 0).getDate()) / 7);
  return (
    <div role="region" aria-label="Clases del mes" tabIndex={0} style={{ border:'1px solid #D9E0EA', borderRadius:12, overflow:'auto', background:'#D9E0EA' }}>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(7,minmax(108px,1fr))', gap:1, minWidth:762 }}>
        {[1, 2, 3, 4, 5, 6, 0].map(n => <div key={n} style={{ background:'#F8FAFC', padding:8, textAlign:'center', fontSize:11, fontWeight:800, color:'#475569' }}>{TODOS_DIAS[n].slice(0, 3)}</div>)}
        {Array.from({ length:semanas * 7 }, (_, i) => {
          const d = todosMasDias(desde, i), iso = todosIso(d), items = mapa.get(iso) || [], dentro = d.getMonth() === mes.getMonth();
          const visibles = abierto === iso ? items : items.slice(0, 6), hoy = iso === hoyIso;
          return (
            <div key={iso} style={{ background:dentro ? '#FFF' : '#F1F4F8', minHeight:104, padding:6, minWidth:0 }}>
              <div aria-current={hoy ? 'date' : undefined} style={{ fontSize:11, fontWeight:900, marginBottom:5, color:dentro ? '#334155' : '#5B6776' }}>
                <span style={hoy ? { background:'#0B1F3A', color:'#FFF', borderRadius:999, padding:'2px 7px' } : undefined}>{d.getDate()}</span>
              </div>
              <div style={{ display:'grid', gap:3 }}>
                {visibles.map((it, k) => <TodosPastilla key={k} item={it} conGrupo hoyIso={hoyIso} onAbrir={onAbrir} />)}
                {items.length > 6 && (
                  <button type="button" aria-expanded={abierto === iso} onClick={() => setAbierto(abierto === iso ? '' : iso)} style={{ border:0, background:'transparent', padding:'4px 2px', textAlign:'left', cursor:'pointer', fontSize:10.5, fontWeight:800, color:'#1D4E89', textDecoration:'underline', fontFamily:'inherit' }}>
                    {abierto === iso ? 'Ver menos' : `Ver ${items.length - 6} más`}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
function TodosDetalle({ item, hoyIso, onCerrar, onNavigate }) {
  const { grupo, lec } = item, cerrarRef = React.useRef(null);
  React.useEffect(() => {
    const antes = document.activeElement;
    cerrarRef.current?.focus();
    const tecla = e => { if (e.key === 'Escape') onCerrar(); };
    document.addEventListener('keydown', tecla);
    return () => { document.removeEventListener('keydown', tecla); antes?.focus?.(); };
  }, [onCerrar]);
  const datos = [['Fecha', todosFechaLarga(lec.fecha)], ['Estado', todosEstadoLeccion(lec, hoyIso)], ['Nivel', TODOS_NIVEL_LABEL[grupo.nivelId] || grupo.nivelId], ['Horario', grupo.horario || 'No indicado'], ['Docente', grupo.docente]];
  if (lec.tipo === 'APERTURA') datos.splice(1, 1, ['Inicia', todosFechaLarga(grupo.aperturaFechaInicio || grupo.fechaInicioNivel)]);
  return ReactDOM.createPortal(
    <div onClick={e => { if (e.target === e.currentTarget) onCerrar(); }} style={{ position:'fixed', inset:0, zIndex:1400, background:'rgba(15,23,42,.42)', display:'flex', justifyContent:'flex-end' }}>
      <div role="dialog" aria-modal="true" aria-label={`${grupo.code}, ${todosTitulo(lec)}`} style={{ width:'100%', maxWidth:390, height:'100%', overflowY:'auto', background:'#FFF', boxShadow:'-16px 0 48px rgba(15,23,42,.25)', padding:18, boxSizing:'border-box' }}>
        <div style={{ display:'flex', justifyContent:'space-between', gap:10, alignItems:'flex-start' }}>
          <div style={{ minWidth:0 }}>
            <div style={{ fontFamily:'var(--f-mono)', fontSize:12, fontWeight:800, color:'#475569', overflowWrap:'anywhere' }}>{grupo.code}</div>
            <div style={{ marginTop:5, fontFamily:'var(--f-serif)', fontSize:23, lineHeight:1.2, color:'#0F172A' }}>{todosTitulo(lec)}</div>
          </div>
          <button ref={cerrarRef} type="button" onClick={onCerrar} aria-label="Cerrar" style={{ border:0, background:'#F1F5F9', width:36, height:36, flex:'0 0 auto', borderRadius:999, cursor:'pointer', fontSize:20, color:'#334155' }}>×</button>
        </div>
        <dl style={{ margin:'18px 0 0', display:'grid', gap:11, fontSize:13.5, color:'#334155' }}>
          {datos.map(([k, v]) => <div key={k}><dt style={{ fontSize:11.5, color:'#5B6776' }}>{k}</dt><dd style={{ margin:'1px 0 0', fontWeight:700 }}>{v}</dd></div>)}
        </dl>
        {typeof onNavigate === 'function' && (
          <button type="button" onClick={() => { onNavigate('estudiantes', { grupo:grupo.code }); onCerrar(); }} style={{ marginTop:20, width:'100%', minHeight:42, border:0, borderRadius:9, padding:'10px 12px', background:'#0B1F3A', color:'#FFF', fontSize:13, fontWeight:800, cursor:'pointer', fontFamily:'inherit' }}>Ver estudiantes del grupo</button>
        )}
      </div>
    </div>, document.body);
}
function TodosLosGruposView({ gruposReales, onNavigate }) {
  const hoyIso = hoyCostaRicaCG();
  const hoy = React.useMemo(() => todosFecha(hoyIso), [hoyIso]);
  const [filtro, setFiltro] = React.useState('TODOS');
  const [orden, setOrden] = React.useState('NUMERO');
  const [vista, setVista] = React.useState('SEMANA');
  const [lunes, setLunes] = React.useState(() => todosLunes(hoy));
  const [mes, setMes] = React.useState(() => new Date(hoy.getFullYear(), hoy.getMonth(), 1));
  const [elegida, setElegida] = React.useState(null);
  const cerrar = React.useCallback(() => setElegida(null), []);
  const todos = React.useMemo(() => todosPreparar(gruposReales, hoyIso), [gruposReales, hoyIso]);
  const cuenta = React.useMemo(() => todosContar(todos), [todos]);
  const visibles = React.useMemo(() => todosOrdenar(filtro === 'TODOS' ? todos : todos.filter(g => g.estado === filtro), orden), [todos, filtro, orden]);
  const semana = vista === 'SEMANA', desde = semana ? lunes : todosLunes(mes);
  const mapa = React.useMemo(() => todosMapa(visibles, desde, semana ? 7 : 42, hoy), [visibles, +desde, semana, hoy]);
  // El domingo solo aparece si alguien tiene clase ese día.
  const dias = mapa.has(todosIso(todosMasDias(lunes, 6))) ? 7 : 6;
  const mover = n => (semana ? setLunes(todosMasDias(lunes, 7 * n)) : setMes(new Date(mes.getFullYear(), mes.getMonth() + n, 1)));
  const irAHoy = () => { setLunes(todosLunes(hoy)); setMes(new Date(hoy.getFullYear(), hoy.getMonth(), 1)); };
  return (
    <div data-calendario-general style={{ marginTop:14 }}>
      <div style={{ background:'#FFF', border:'1px solid #E1E7EF', borderRadius:14, padding:'13px 14px', marginBottom:12 }}>
        <div style={{ display:'flex', justifyContent:'space-between', gap:10, alignItems:'center', flexWrap:'wrap' }}>
          <div role="group" aria-label="Grupos que se muestran" style={{ display:'flex', gap:7, flexWrap:'wrap' }}>
            {TODOS_FILTROS.map(([id, label]) => (
              <button key={id} type="button" aria-pressed={filtro === id} onClick={() => setFiltro(id)} style={{ minHeight:36, border:`1px solid ${filtro === id ? '#0B1F3A' : '#D8DEE8'}`, background:filtro === id ? '#0B1F3A' : '#FFF', color:filtro === id ? '#FFF' : '#334155', borderRadius:999, padding:'7px 12px', fontSize:12, fontWeight:800, cursor:'pointer', fontFamily:'inherit' }}>{label} {cuenta[id]}</button>
            ))}
          </div>
          <div style={{ display:'flex', gap:10, flexWrap:'wrap', alignItems:'center' }}>
            <label style={{ fontSize:12, fontWeight:800, color:'#334155' }}>Ordenar{' '}
              <select value={orden} onChange={e => setOrden(e.target.value)} style={{ minHeight:36, border:'1px solid #D8DEE8', borderRadius:8, background:'#FFF', padding:'0 8px', fontSize:12.5, fontFamily:'inherit' }}>
                <option value="NUMERO">por número</option><option value="ESTADO">por estado</option><option value="HORARIO">por horario</option>
              </select>
            </label>
            <div role="group" aria-label="Vista" style={{ display:'flex', padding:3, background:'#F1F5F9', borderRadius:9, gap:2 }}>
              {[['SEMANA', 'Semana'], ['MES', 'Mes']].map(([id, label]) => (
                <button key={id} type="button" aria-pressed={vista === id} onClick={() => setVista(id)} style={{ minHeight:32, border:0, borderRadius:7, padding:'6px 12px', background:vista === id ? '#FFF' : 'transparent', boxShadow:vista === id ? '0 1px 4px rgba(15,23,42,.16)' : 'none', fontSize:12, fontWeight:800, color:'#334155', cursor:'pointer', fontFamily:'inherit' }}>{label}</button>
              ))}
            </div>
          </div>
        </div>
        {cuenta.REVISAR > 0 && (
          <div style={{ marginTop:10, padding:'8px 10px', borderRadius:9, background:'#FFF7ED', border:'1px solid #FED7AA', color:'#92400E', fontSize:12, lineHeight:1.45, fontWeight:700 }}>
            {cuenta.REVISAR === 1 ? 'Hay 1 grupo por revisar' : `Hay ${cuenta.REVISAR} grupos por revisar`}: no tiene{cuenta.REVISAR === 1 ? '' : 'n'} clases de hoy en adelante en el calendario, o su estado no está claro. Aquí no se cambia nada solo.
          </div>
        )}
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', gap:10, marginBottom:9, flexWrap:'wrap' }}>
        <div style={{ display:'flex', gap:6 }}>
          <TodosBoton onClick={() => mover(-1)} etiqueta={semana ? 'Semana anterior' : 'Mes anterior'}>‹</TodosBoton>
          <TodosBoton onClick={irAHoy}>Hoy</TodosBoton>
          <TodosBoton onClick={() => mover(1)} etiqueta={semana ? 'Semana siguiente' : 'Mes siguiente'}>›</TodosBoton>
        </div>
        <strong aria-live="polite" style={{ fontSize:14 }}>{semana ? todosTituloSemana(lunes, dias) : `${TODOS_MESES[mes.getMonth()]} ${mes.getFullYear()}`}</strong>
        <span style={{ fontSize:11.5, color:'#5B6776' }}>{visibles.length} de {cuenta.TODOS} grupos</span>
      </div>
      {!visibles.length
        ? <div style={{ padding:30, textAlign:'center', border:'1px solid #E1E7EF', borderRadius:12, color:'#5B6776', background:'#FFF' }}>{todos.length ? 'No hay grupos en este filtro.' : 'Todavía no hay grupos para mostrar.'}</div>
        : semana
          ? <TodosSemana grupos={visibles} lunes={lunes} dias={dias} mapa={mapa} hoyIso={hoyIso} onAbrir={setElegida} />
          : <TodosMes key={+mes} mes={mes} desde={desde} mapa={mapa} hoyIso={hoyIso} onAbrir={setElegida} />}
      {elegida && <TodosDetalle item={elegida} hoyIso={hoyIso} onCerrar={cerrar} onNavigate={onNavigate} />}
    </div>
  );
}

const TODOS_SCRIPT_URL = window.APPS_SCRIPT_URL;
// R68: una consulta se puede repetir; un guardado se manda una sola vez y se le da más tiempo.
const TODOS_SIN_CONFIRMACION = 'No recibimos la confirmación a tiempo. Puede haber quedado guardado: revisá antes de repetirlo.';
async function todosPost(fn, payload = {}, timeoutMs = 20000) {
  const token = window.getSessionToken ? window.getSessionToken() : '';
  const body = JSON.stringify({ fn, token, ...payload });
  const consulta = /^(get|listar|buscar|simular)/.test(fn);
  const url = `${TODOS_SCRIPT_URL}?fn=${encodeURIComponent(fn)}`;
  const urls = consulta ? [url, TODOS_SCRIPT_URL] : [url];
  const espera = consulta ? timeoutMs : Math.max(timeoutMs, 120000);
  let lastError = null;
  for (let attempt = 0; attempt < urls.length; attempt += 1) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), espera) : null;
    let data = null;
    try {
      const res = await fetch(urls[attempt], {
        method:'POST', headers:{ 'Content-Type':'text/plain;charset=utf-8' }, body,
        cache:'no-store', redirect:'follow', signal:controller ? controller.signal : undefined,
      });
      data = JSON.parse(await res.text());
      if (!res.ok) throw new Error(data?.mensaje || data?.error || 'No se pudo completar. Intentá de nuevo.');
      return data;
    } catch (e) {
      lastError = e;
      if (!data) {
        console.warn('[Seguimiento] Sin respuesta válida.', { fn, error:e?.message || String(e) });
        lastError = new Error(!consulta ? TODOS_SIN_CONFIRMACION
          : e?.name === 'AbortError' ? 'El servidor tardó demasiado. Intentá de nuevo.'
          : 'No se pudo consultar. Revisá tu internet e intentá de nuevo.');
        lastError.sinConfirmar = !consulta;
      }
    } finally {
      if (timer) clearTimeout(timer);
    }
  }
  throw lastError;
}

// ── Seguimiento del grupo ──
// ─────────────────────────────────────────────────────────────────
// SEGUIMIENTO DE GRUPO · FASE 1
// Roster conciliado. Todavía no calcula riesgo de deserción: primero valida
// que ninguna persona falte y que cada vínculo tenga una fuente explicable.
// ─────────────────────────────────────────────────────────────────
const CF_CLASS_LABEL = {
  CURSANDO:'Cursando',
  PROYECTADO:'Proyectado',
  HISTORICO:'Histórico',
  TRASLADO_PENDIENTE:'Traslado pendiente',
  LEGACY_DATOS:'Solo en DATOS',
  OPERATIVO_HUERFANO:'Registro huérfano',
};
const CF_SOURCE_LABEL = {
  ESTATUS_EXACTO:'ESTATUS',
  INTENTO_EXACTO:'Intento',
  DATOS_GRUPO:'DATOS',
  ASISTENCIA:'Asistencia',
  ASISTENCIA_FUTURA:'Asistencia futura excluida',
  NOTAS:'Notas',
  SEGUIMIENTO:'Seguimiento',
  TRASLADO_ENTRADA:'Traslado entrada',
  TRASLADO_SALIDA:'Traslado salida',
};
function cfIssueColor(severity) {
  if (severity === 'CRITICO') return { bg:'#FDE7E5', fg:'#9B1C16', bd:'#F4B9B4' };
  if (severity === 'ALERTA') return { bg:'#FFF3D6', fg:'#7B4B00', bd:'#E9CF93' };
  return { bg:'#EAF2F8', fg:'#274E68', bd:'#C7DAE7' };
}
function cfClassColor(name) {
  if (name === 'CURSANDO') return { bg:'#E7F3EC', fg:'#24633E' };
  if (name === 'PROYECTADO') return { bg:'#F3EEDB', fg:'#67591F' };
  if (name === 'HISTORICO') return { bg:'#ECE8E2', fg:'#5E554C' };
  if (name === 'TRASLADO_PENDIENTE') return { bg:'#E8EFFB', fg:'#294F86' };
  if (name === 'LEGACY_DATOS') return { bg:'#FFF3D6', fg:'#7B4B00' };
  return { bg:'#FDE7E5', fg:'#9B1C16' };
}
function cfStatusLabel(v) {
  const map = { CA:'Cursando', APR:'Aprobado', REP:'Reprobado', CNV:'Convalidado', PE:'Proyectado', RI:'Retiro', RJ:'Rechazado', TRASLADADO:'Trasladado' };
  return map[v] || v || 'Sin estatus';
}

const CH_PRIORITY_LABEL = {
  ATENCION_INMEDIATA:'Atención inmediata',
  VIGILAR:'Vigilar',
  SIN_EVIDENCIA:'Sin evidencia suficiente',
  ESTABLE:'Estable con evidencia',
  PRIORIDAD:'Prioridad de rescate',
};
function chPriorityColor(name) {
  if (name === 'ATENCION_INMEDIATA') return { bg:'#FDE7E5', fg:'#9B1C16', bd:'#F4B9B4' };
  if (name === 'VIGILAR' || name === 'PRIORIDAD') return { bg:'#FFF3D6', fg:'#7B4B00', bd:'#E9CF93' };
  if (name === 'ESTABLE') return { bg:'#E7F3EC', fg:'#24633E', bd:'#BFDCCB' };
  return { bg:'#EAF2F8', fg:'#274E68', bd:'#C7DAE7' };
}
function chPct(v) {
  return v === null || v === undefined ? '—' : `${v}%`;
}
function chSignalText(signal) {
  return signal?.message || signal?.code || 'Señal sin detalle';
}
function SeguimientoAlertasPanel({ data, error }) {
  const [filter, setFilter] = React.useState('todos');
  if (error) {
    return <div style={{marginBottom:14,padding:'11px 13px',border:'1px solid #E9CF93',background:'#FFF3D6',borderRadius:'var(--r-md)',color:'#7B4B00',fontSize:11.5,fontWeight:700}}>
      No se pudieron calcular las alertas: {error} La lista del grupo sigue abajo.
    </div>;
  }
  if (!data) return null;
  const r=data.resumen||{};
  const c=data.cobertura||{};
  const alerts=Array.isArray(data.alertas_estudiantes)?data.alertas_estudiantes:[];
  const groupAlerts=Array.isArray(data.alertas_grupo)?data.alertas_grupo:[];
  const rescue=Array.isArray(data.rescate)?data.rescate:[];
  const visibles=alerts.filter((x)=>filter==='todos'||x.prioridad===filter);
  const counts={
    ATENCION_INMEDIATA:r.atencion_inmediata||0,
    VIGILAR:r.vigilar||0,
    SIN_EVIDENCIA:r.sin_evidencia||0,
    ESTABLE:r.estables||0,
  };
  return (
    <section style={{marginBottom:18}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',gap:12,flexWrap:'wrap',marginBottom:9}}>
        <div>
          <div style={{fontSize:10,fontWeight:900,letterSpacing:'.13em',textTransform:'uppercase',color:'var(--an-navy)'}}>Alertas del grupo</div>
          <div style={{fontSize:11,color:'var(--ink-3)',marginTop:3}}>Riesgo individual, faltantes operativos y rescate se muestran por separado. Este panel no escribe en las hojas.</div>
        </div>
        <div style={{fontSize:10,color:'var(--ink-3)'}}>Corte {c.fecha_corte||'—'}</div>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(145px,1fr))',gap:9}}>
        {[
          ['Atención inmediata',r.atencion_inmediata||0,'Señal crítica comprobada','#9B1C16'],
          ['Vigilar',r.vigilar||0,'Señal preventiva','#7B4B00'],
          ['Sin evidencia',r.sin_evidencia||0,'No acusar riesgo','#274E68'],
          ['Estables',r.estables||0,'Con evidencia académica','#24633E'],
          ['Rescate',r.rescate||0,`${r.rescate_inmediato||0} prioritarios`,'var(--an-navy)'],
          ['Alertas del grupo',r.alertas_grupo||0,`${r.alertas_grupo_criticas||0} críticas`,'var(--ink)'],
        ].map(([label,value,sub,color])=><div key={label} style={{padding:'11px 12px',border:'1px solid var(--line)',borderRadius:'var(--r-md)',background:'var(--bg-deep)'}}>
          <div style={{fontSize:9,fontWeight:900,letterSpacing:'.1em',textTransform:'uppercase',color:'var(--ink-3)'}}>{label}</div>
          <div style={{fontFamily:'var(--f-sans)',fontSize:24,fontWeight:760,color,marginTop:2}}>{value}</div>
          <div style={{fontSize:9.5,color:'var(--ink-3)'}}>{sub}</div>
        </div>)}
      </div>

      <div style={{marginTop:9,display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(210px,1fr))',gap:9}}>
        <div style={{padding:'10px 12px',border:'1px solid var(--line)',borderRadius:'var(--r-sm)',background:'var(--surface)'}}>
          <div style={{fontSize:9,fontWeight:900,textTransform:'uppercase',letterSpacing:'.1em',color:'var(--ink-3)'}}>Asistencia del grupo</div>
          <div style={{fontSize:12,fontWeight:800,color:'var(--ink)',marginTop:4}}>{c.lecciones_con_asistencia||0} de {c.lecciones_ocurridas||0} lecciones · {chPct(c.cobertura_asistencia_pct)}</div>
          <div style={{fontSize:10,color:'var(--ink-3)',marginTop:2}}>Se excluyeron {c.registros_asistencia_futuros||0} registros futuros.</div>
        </div>
        <div style={{padding:'10px 12px',border:'1px solid var(--line)',borderRadius:'var(--r-sm)',background:'var(--surface)'}}>
          <div style={{fontSize:9,fontWeight:900,textTransform:'uppercase',letterSpacing:'.1em',color:'var(--ink-3)'}}>Notas esperadas</div>
          <div style={{fontSize:12,fontWeight:800,color:'var(--ink)',marginTop:4}}>{c.notas_registradas||0} de {c.notas_esperadas||0} componentes · {chPct(c.cobertura_notas_pct)}</div>
          <div style={{fontSize:10,color:'var(--ink-3)',marginTop:2}}>Avance calendario: lección {c.ultima_leccion_ocurrida||0}.</div>
        </div>
        <div style={{padding:'10px 12px',border:'1px solid var(--line)',borderRadius:'var(--r-sm)',background:'var(--surface)'}}>
          <div style={{fontSize:9,fontWeight:900,textTransform:'uppercase',letterSpacing:'.1em',color:'var(--ink-3)'}}>Regla de seguridad</div>
          <div style={{fontSize:10.5,fontWeight:700,color:'var(--ink-2)',marginTop:4,lineHeight:1.4}}>La asistencia individual solo se evalúa con cobertura suficiente. Falta de datos no equivale a ausencia.</div>
        </div>
      </div>

      {groupAlerts.length>0&&<div style={{marginTop:9,display:'grid',gap:6}}>
        {groupAlerts.map((it,idx)=>{const col=cfIssueColor(it.severity);return <div key={`${it.code}-${idx}`} style={{padding:'8px 10px',border:`1px solid ${col.bd}`,background:col.bg,borderRadius:'var(--r-sm)',color:col.fg,fontSize:10.8,fontWeight:750}}>
          <span style={{fontSize:9,letterSpacing:'.08em',textTransform:'uppercase',marginRight:7}}>{it.severity}</span>{it.message}
        </div>;})}
      </div>}

      <div style={{marginTop:12,display:'flex',gap:5,flexWrap:'wrap'}}>
        {[
          ['todos','Todos',alerts.length],
          ['ATENCION_INMEDIATA','Atención inmediata',counts.ATENCION_INMEDIATA],
          ['VIGILAR','Vigilar',counts.VIGILAR],
          ['SIN_EVIDENCIA','Sin evidencia',counts.SIN_EVIDENCIA],
          ['ESTABLE','Estables',counts.ESTABLE],
        ].map(([id,label,n])=>{const active=filter===id;return <button key={id} onClick={()=>setFilter(id)} style={{padding:'6px 9px',borderRadius:999,border:active?'1px solid var(--an-navy)':'1px solid var(--line)',background:active?'var(--an-navy)':'var(--surface)',color:active?'#fff':'var(--ink-2)',fontSize:10.5,fontWeight:800,cursor:'pointer',fontFamily:'inherit'}}>{label} · {n}</button>;})}
      </div>

      <div style={{marginTop:8,border:'1px solid var(--line)',borderRadius:'var(--r-md)',overflow:'auto'}}>
        <table style={{width:'100%',borderCollapse:'collapse',minWidth:980,fontSize:11}}>
          <thead><tr style={{background:'var(--bg-deep)',textAlign:'left'}}>
            {['Estudiante','Prioridad','Evidencia disponible','Señales','Acción sugerida'].map(h=><th key={h} style={{padding:'9px 10px',fontSize:8.8,fontWeight:900,letterSpacing:'.09em',textTransform:'uppercase',color:'var(--ink-3)',borderBottom:'1px solid var(--line)'}}>{h}</th>)}
          </tr></thead>
          <tbody>
            {visibles.map((e)=>{const pc=chPriorityColor(e.prioridad);const signals=Array.isArray(e.signals)?e.signals:[];return <tr key={e.codigo} style={{borderBottom:'1px solid var(--line)',verticalAlign:'top'}}>
              <td style={{padding:'10px'}}><div style={{fontWeight:800,color:'var(--ink)'}}>{e.nombre||'(sin nombre)'}</div><div style={{fontFamily:'var(--f-mono)',fontSize:9.5,color:'var(--ink-3)',marginTop:2}}>{e.codigo}{e.cedula?` · ${e.cedula}`:''}</div><div style={{fontSize:9.5,color:'var(--ink-3)',marginTop:2}}>{e.telefono||e.telefono_2||e.correo||'Sin contacto'}{e.convenio?` · ${e.convenio}`:''}</div></td>
              <td style={{padding:'10px'}}><span style={{display:'inline-flex',padding:'3px 7px',borderRadius:999,background:pc.bg,color:pc.fg,border:`1px solid ${pc.bd}`,fontSize:9.2,fontWeight:900}}>{CH_PRIORITY_LABEL[e.prioridad]||e.prioridad}</span></td>
              <td style={{padding:'10px',minWidth:190}}>
                <div style={{fontSize:10,fontWeight:750,color:e.asistencia?.evaluable?'var(--ink-2)':'var(--ink-3)'}}>Asistencia: {e.asistencia?.evaluable?`${chPct(e.asistencia?.pct)} · ${e.asistencia?.marcadas||0} marcas`:'no evaluable'}</div>
                <div style={{fontSize:10,color:'var(--ink-3)',marginTop:3}}>Notas: {e.notas?.total||0}{e.notas?.promedio!==null&&e.notas?.promedio!==undefined?` · promedio ${e.notas.promedio}`:''}</div>
                {e.mora&&<div style={{fontSize:9.5,color:e.mora.estado==='SI'?'#9B1C16':'var(--ink-3)',marginTop:3}}>Mora: {e.mora.estado||'—'} · {e.mora.anio||''}/{e.mora.periodo||''}</div>}
                {e.conape&&<div style={{fontSize:9.5,color:'var(--ink-3)',marginTop:2}}>CONAPE: {e.conape.estado||'sin estado'}{e.conape.desembolso?` · desembolso ${e.conape.desembolso}`:''}</div>}
              </td>
              <td style={{padding:'10px',maxWidth:310}}>{signals.length===0?<span style={{fontSize:10,color:e.prioridad==='SIN_EVIDENCIA'?'#274E68':'#24633E',fontWeight:800}}>{e.prioridad==='SIN_EVIDENCIA'?'No hay evidencia académica suficiente':'Sin señal negativa detectada'}</span>:<div style={{display:'grid',gap:4}}>{signals.map((it,idx)=>{const col=cfIssueColor(it.severity);return <div key={`${it.code}-${idx}`} title={it.code} style={{padding:'4px 6px',border:`1px solid ${col.bd}`,background:col.bg,borderRadius:6,color:col.fg,fontSize:9.4,fontWeight:700}}>{chSignalText(it)}</div>;})}</div>}</td>
              <td style={{padding:'10px',fontSize:10.2,fontWeight:700,color:'var(--ink-2)',lineHeight:1.4,minWidth:210}}>{e.accion}</td>
            </tr>;})}
            {visibles.length===0&&<tr><td colSpan="5" style={{padding:28,textAlign:'center',color:'var(--ink-3)'}}>No hay estudiantes en este filtro.</td></tr>}
          </tbody>
        </table>
      </div>

      {rescue.length>0&&<div style={{marginTop:12,padding:'12px',border:'1px solid var(--line)',borderRadius:'var(--r-md)',background:'var(--bg-deep)'}}>
        <div style={{fontSize:10,fontWeight:900,letterSpacing:'.12em',textTransform:'uppercase',color:'var(--an-navy)'}}>Cola de rescate · {rescue.length}</div>
        <div style={{fontSize:10,color:'var(--ink-3)',marginTop:3}}>Continuidad, repetición o reingreso pendiente. Ningún caso crea CA ni promueve automáticamente.</div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(270px,1fr))',gap:7,marginTop:8}}>
          {rescue.map((e)=>{const pc=chPriorityColor(e.prioridad);return <div key={`${e.codigo}-${e.tipo}`} style={{padding:'9px 10px',background:'var(--surface)',border:'1px solid var(--line)',borderRadius:'var(--r-sm)'}}>
            <div style={{display:'flex',justifyContent:'space-between',gap:8,alignItems:'flex-start'}}><div><div style={{fontWeight:800,color:'var(--ink)',fontSize:11}}>{e.nombre||e.codigo}</div><div style={{fontFamily:'var(--f-mono)',fontSize:9.3,color:'var(--ink-3)',marginTop:2}}>{e.codigo} · {e.nivel_origen} → {e.nivel_objetivo}</div></div><span style={{padding:'2px 6px',borderRadius:999,background:pc.bg,color:pc.fg,border:`1px solid ${pc.bd}`,fontSize:8.5,fontWeight:900}}>{CH_PRIORITY_LABEL[e.prioridad]||e.prioridad}</span></div>
            <div style={{fontSize:9.8,color:'var(--ink-2)',marginTop:6,lineHeight:1.35}}>{e.accion}</div>
          </div>;})}
        </div>
      </div>}
    </section>
  );
}


const CI_CATEGORY_LABEL = {
  ASISTENCIA:'Asistencia', RENDIMIENTO:'Rendimiento', EVALUACIONES:'Evaluaciones', MORA:'Mora',
  CONAPE:'CONAPE', CONTINUIDAD:'Continuidad', REINGRESO:'Reingreso', CAMBIO_GRUPO:'Cambio de grupo',
  DATOS_CONTACTO:'Datos de contacto', ADMINISTRATIVO:'Administrativo', GENERAL:'General',
};
const CI_CHANNEL_LABEL = {
  WHATSAPP:'WhatsApp', LLAMADA:'Llamada', CORREO:'Correo', REUNION:'Reunión',
  INTERNO:'Registro interno', SIN_CONTACTO:'Sin contacto disponible',
};
const CI_RESULT_LABEL = {
  CONTACTADO:'Contactado', SIN_RESPUESTA:'Sin respuesta', COMPROMISO:'Compromiso acordado',
  REPROGRAMAR:'Reprogramar contacto', RESUELTO:'Situación resuelta', ESCALAR:'Escalar a otra área',
  NUMERO_INVALIDO:'Número inválido', INFORMACION_ENVIADA:'Información enviada',
  PENDIENTE_VALIDACION:'Pendiente de validación',
};
const CI_STATE_LABEL = {
  ABIERTO:'Abierto', EN_SEGUIMIENTO:'En seguimiento', ESPERANDO_ESTUDIANTE:'Esperando estudiante',
  ESPERANDO_INSTITUCION:'Esperando institución', RESUELTO:'Resuelto',
  CERRADO_SIN_RESPUESTA:'Cerrado sin respuesta', REGISTRO:'Registro general',
};
const CI_CLOSED_STATES = ['RESUELTO','CERRADO_SIN_RESPUESTA'];

function ciDatePlus(days=1) {
  const d=new Date();
  d.setHours(12,0,0,0);
  d.setDate(d.getDate()+days);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function ciWhatsappHref(phone) {
  let digits=String(phone||'').replace(/\D/g,'');
  if (digits.length===8) digits=`506${digits}`;
  return digits.length>=11?`https://wa.me/${digits}`:'';
}
function ciCategoryFromTarget(target) {
  const codes=(target?.signals||[]).map(x=>String(x?.code||'').toUpperCase()).join(' ');
  const type=String(target?.tipo||target?.tipo_origen||'').toUpperCase();
  if (/ASIST/.test(codes)) return 'ASISTENCIA';
  if (/NOTA|RENDIMIENTO/.test(codes)) return 'RENDIMIENTO';
  if (/EVALUACION/.test(codes)) return 'EVALUACIONES';
  if (/MORA/.test(codes)) return 'MORA';
  if (/CONAPE|DEPOSITO|DESEMBOLSO/.test(codes)) return 'CONAPE';
  if (/CONTINUIDAD/.test(type)) return 'CONTINUIDAD';
  if (/REINGRESO|REPETICION/.test(type)) return 'REINGRESO';
  if (/CAMBIO|TRASLADO/.test(type)) return 'CAMBIO_GRUPO';
  if (/CONTACTO|TELEFONO|CORREO/.test(codes)) return 'DATOS_CONTACTO';
  return 'GENERAL';
}
function ciPriorityColor(priority, currentCase) {
  if (currentCase?.vencido) return {bg:'#FDE7E5',fg:'#9B1C16',bd:'#F4B9B4'};
  if (currentCase?.vence_hoy) return {bg:'#FFF3D6',fg:'#7B4B00',bd:'#E9CF93'};
  return chPriorityColor(priority||'SIN_EVIDENCIA');
}
function ciReason(target) {
  const signals=Array.isArray(target?.signals)?target.signals:[];
  if (signals.length) return signals.slice(0,3).map(chSignalText).join(' · ');
  return target?.accion||target?.motivo_alerta||target?.tipo||'Seguimiento operativo del grupo';
}

function SeguimientoAccionModal({ grupo, target, seguimiento, onCerrar, onGuardado, onCasos }) {
  const studentInfo=seguimiento?.por_estudiante?.[target?.codigo]||null;
  const currentCase=studentInfo?.caso_actual||null;
  const currentOpen=!!currentCase?.abierto;
  const [form,setForm]=React.useState(()=>({
    categoria:currentCase?.categoria||ciCategoryFromTarget(target),
    canal:(target?.telefono||target?.telefono_2)?'WHATSAPP':'SIN_CONTACTO',
    resultado:'CONTACTADO',
    estado_caso:currentOpen?(currentCase.estado||'EN_SEGUIMIENTO'):'EN_SEGUIMIENTO',
    nota:'',
    proxima_accion:currentOpen&&currentCase?.proxima_accion?currentCase.proxima_accion:(target?.accion||'Contactar nuevamente y confirmar la situación.'),
    fecha_proxima:currentOpen&&String(currentCase?.fecha_proxima||'')>=ciDatePlus(0)?currentCase.fecha_proxima:ciDatePlus(1), // una fecha vencida no deja guardar
    responsable:currentCase?.responsable||'',
  }));
  const [saving,setSaving]=React.useState(false);
  const [error,setError]=React.useState('');
  const isClosed=CI_CLOSED_STATES.includes(form.estado_caso);
  const history=Array.isArray(studentInfo?.historial_reciente)?studentInfo.historial_reciente:[];
  const phone=target?.telefono||target?.telefono_2||'';
  const wa=ciWhatsappHref(phone);
  const update=(key,value)=>setForm(prev=>({...prev,[key]:value}));
  // Escape, la X, Cancelar o tocar afuera: si ya hay algo escrito, primero pregunta.
  const cerrar=()=>{
    if(saving)return;
    if(form.nota.trim()&&!window.confirm('Lo que escribiste no se ha guardado. ¿Cerrar y perderlo?'))return;
    onCerrar();
  };
  React.useEffect(()=>{const key=e=>{if(e.key==='Escape')cerrar();};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);});
  const submit=async()=>{
    setError('');
    if(!form.nota.trim()){setError('Documentá el resultado del contacto.');return;}
    if(!isClosed&&!form.proxima_accion.trim()){setError('Indicá la próxima acción.');return;}
    if(!isClosed&&!form.fecha_proxima){setError('Seleccioná la próxima fecha de seguimiento.');return;}
    setSaving(true);
    try{
      const payload={
        codigo:target.codigo,cedula:target.cedula,nombre:target.nombre,telefono:phone,
        cod_grupo:grupo.code,nivel:grupo.nivelId||grupo.nivel,
        caso_id:currentOpen?currentCase?.caso_id:'',intento_id:target?.intento_id||target?.intento_actual?.id||'',
        categoria:form.categoria,canal:form.canal,resultado:form.resultado,estado_caso:form.estado_caso,
        nota:form.nota,proxima_accion:isClosed?'':form.proxima_accion,fecha_proxima:isClosed?'':form.fecha_proxima,
        responsable:form.responsable,prioridad_origen:target?.prioridad||'',motivo_alerta:ciReason(target),
      };
      const resp=await todosPost('registrarSeguimientoOperativo',payload,40000);
      if(!resp?.ok) throw new Error(resp?.mensaje||resp?.error||'No se pudo guardar el seguimiento.');
      onGuardado(resp);
      onCerrar();
    }catch(e){
      setError(e?.message||'No se pudo guardar el seguimiento.');
      // Si no llegó la confirmación, se consulta si el contacto ya quedó en el historial.
      if(e?.sinConfirmar)try{
        const casos=await todosPost('getSeguimientoGrupoCasos',{cod_grupo:grupo.code,nivel:grupo.nivelId||grupo.nivel,force:true},30000);
        const hechos=casos?.ok?casos.por_estudiante?.[target.codigo]?.historial_reciente||[]:[];
        if(hechos.some(ev=>String(ev.nota||'').trim()===form.nota.trim())){onGuardado(casos);onCerrar();return;}
        if(casos?.ok){onCasos?.(casos);setError('No recibimos la confirmación y el contacto todavía no aparece en el historial. Esperá un minuto antes de volver a guardarlo.');}
      }catch(_){}
    }
    finally{setSaving(false);}
  };
  const fieldStyle={width:'100%',padding:'9px 10px',border:'1px solid var(--line)',borderRadius:'var(--r-sm)',background:'var(--surface)',color:'var(--ink)',fontFamily:'inherit',fontSize:11.5,boxSizing:'border-box'};
  const labelStyle={display:'block',fontSize:9,fontWeight:900,letterSpacing:'.09em',textTransform:'uppercase',color:'var(--ink-3)',marginBottom:4};
  return <div onClick={e=>{if(e.target===e.currentTarget)cerrar();}} style={{position:'fixed',inset:0,zIndex:1320,background:'rgba(18,14,11,.72)',display:'flex',alignItems:'center',justifyContent:'center',padding:16}}>
    <div style={{width:'min(860px,100%)',maxHeight:'94vh',overflow:'auto',background:'var(--surface)',borderRadius:'var(--r-lg)',boxShadow:'0 28px 80px rgba(0,0,0,.4)'}}>
      <div style={{padding:'15px 18px',borderBottom:'1px solid var(--line)',display:'flex',justifyContent:'space-between',gap:12,alignItems:'flex-start'}}>
        <div><div style={{fontSize:9.5,fontWeight:900,letterSpacing:'.13em',textTransform:'uppercase',color:'var(--an-navy)'}}>Registrar contacto</div><div style={{fontSize:19,fontWeight:800,color:'var(--ink)',marginTop:3}}>{target?.nombre||target?.codigo}</div><div style={{fontFamily:'var(--f-mono)',fontSize:10,color:'var(--ink-3)',marginTop:2}}>{target?.codigo} · {grupo.code} · {grupo.nivel||grupo.nivelId}</div></div>
        <button onClick={cerrar} disabled={saving} aria-label="Cerrar" style={{width:34,height:34,border:'none',background:'var(--bg-deep)',borderRadius:'50%',cursor:'pointer',fontSize:19,color:'var(--ink-2)'}}>×</button>
      </div>
      <div style={{padding:'16px 18px'}}>
        <div style={{padding:'10px 12px',border:'1px solid var(--line)',background:'var(--bg-deep)',borderRadius:'var(--r-sm)',fontSize:10.5,color:'var(--ink-2)',lineHeight:1.45}}><strong>Origen:</strong> {ciReason(target)}{currentOpen&&<><br/><strong>Caso abierto:</strong> {currentCase.caso_id} · {CI_STATE_LABEL[currentCase.estado]||currentCase.estado}</>}</div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(190px,1fr))',gap:10,marginTop:12}}>
          <label><span style={labelStyle}>Categoría</span><select value={form.categoria} onChange={e=>update('categoria',e.target.value)} style={fieldStyle}>{Object.entries(CI_CATEGORY_LABEL).map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>
          <label><span style={labelStyle}>Canal</span><select value={form.canal} onChange={e=>update('canal',e.target.value)} style={fieldStyle}>{Object.entries(CI_CHANNEL_LABEL).map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>
          <label><span style={labelStyle}>Resultado</span><select value={form.resultado} onChange={e=>update('resultado',e.target.value)} style={fieldStyle}>{Object.entries(CI_RESULT_LABEL).map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>
          <label><span style={labelStyle}>Estado del caso</span><select value={form.estado_caso} onChange={e=>update('estado_caso',e.target.value)} style={fieldStyle}>{Object.entries(CI_STATE_LABEL).filter(([v])=>v!=='REGISTRO').map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>
        </div>
        <label style={{display:'block',marginTop:10}}><span style={labelStyle}>Resultado documentado</span><textarea value={form.nota} onChange={e=>update('nota',e.target.value)} rows={4} maxLength={1200} placeholder="Qué ocurrió, qué indicó el estudiante y qué se acordó." style={{...fieldStyle,resize:'vertical',lineHeight:1.45}}/></label>
        {!isClosed&&<div style={{display:'flex',flexWrap:'wrap',gap:10,marginTop:10}}>
          <label style={{flex:'2 1 240px'}}><span style={labelStyle}>Próxima acción</span><input value={form.proxima_accion} onChange={e=>update('proxima_accion',e.target.value)} maxLength={400} style={fieldStyle}/></label>
          <label style={{flex:'1 1 150px'}}><span style={labelStyle}>Próxima fecha</span><input type="date" min={ciDatePlus(0)} value={form.fecha_proxima} onChange={e=>update('fecha_proxima',e.target.value)} style={fieldStyle}/></label>
        </div>}
        <div style={{display:'flex',flexWrap:'wrap',gap:10,alignItems:'flex-end',marginTop:10}}>
          <label style={{flex:'1 1 200px'}}><span style={labelStyle}>Responsable asignado</span><input value={form.responsable} onChange={e=>update('responsable',e.target.value)} maxLength={120} placeholder="Vacío = usuario que registra" style={fieldStyle}/></label>
          {wa?<a href={wa} target="_blank" rel="noreferrer" style={{padding:'9px 12px',borderRadius:'var(--r-sm)',background:'#E7F3EC',border:'1px solid #BFDCCB',color:'#24633E',fontSize:11,fontWeight:900,textDecoration:'none',whiteSpace:'nowrap'}}>Abrir WhatsApp</a>:<div style={{padding:'9px 10px',fontSize:10,color:'#9B1C16'}}>Sin WhatsApp válido</div>}
        </div>
        {error&&<div style={{marginTop:10,padding:'9px 11px',border:'1px solid #F4B9B4',background:'#FDE7E5',borderRadius:'var(--r-sm)',color:'#9B1C16',fontSize:10.5,fontWeight:800}}>{error}</div>}
        {history.length>0&&<details style={{marginTop:12,padding:'9px 11px',border:'1px solid var(--line)',borderRadius:'var(--r-sm)',background:'var(--bg-deep)'}}><summary style={{cursor:'pointer',fontSize:10.5,fontWeight:900,color:'var(--ink-2)'}}>Historial reciente · {history.length}</summary><div style={{display:'grid',gap:6,marginTop:8}}>{history.map(ev=><div key={ev.id} style={{padding:'7px 8px',background:'var(--surface)',border:'1px solid var(--line)',borderRadius:7}}><div style={{fontSize:9,fontWeight:900,color:'var(--ink-3)'}}>{ev.fecha||'—'} · {CI_RESULT_LABEL[ev.resultado]||ev.resultado||ev.evento_tipo} · {ev.registrado_por||'Administración'}</div><div style={{fontSize:10.5,color:'var(--ink-2)',marginTop:3}}>{ev.nota||'Sin detalle'}</div></div>)}</div></details>}
        <div style={{display:'flex',justifyContent:'flex-end',gap:8,marginTop:14}}><button onClick={cerrar} disabled={saving} style={{padding:'9px 13px',border:'1px solid var(--line)',background:'var(--surface)',borderRadius:'var(--r-sm)',fontFamily:'inherit',fontWeight:800,cursor:'pointer'}}>Cancelar</button><button onClick={submit} disabled={saving} style={{padding:'9px 14px',border:'1px solid var(--an-navy)',background:'var(--an-navy)',color:'#fff',borderRadius:'var(--r-sm)',fontFamily:'inherit',fontWeight:900,cursor:'pointer',opacity:saving?.65:1}}>{saving?'Guardando…':'Guardar en bitácora'}</button></div>
      </div>
    </div>
  </div>;
}

const CJ_ACTION_LABEL={
  NIVEL_ACTUAL:'Nivel actualmente cursando',
  REPETICION_NUEVO_INTENTO:'Repetición con nuevo intento',
  REACTIVACION:'Reactivación académica',
  CONTINUIDAD_PENDIENTE:'Continuidad pendiente',
  HUECO_ACADEMICO:'Hueco académico por revisar',
  PROGRAMA_COMPLETADO:'Programa completado',
  SIN_DIAGNOSTICO:'Revisión manual',
};
function cjMoney(v){const n=Number(v);return Number.isFinite(n)&&n>0?`₡${Math.round(n).toLocaleString('es-CR')}`:'—';}
function cjActionColor(type){
  if(type==='REPETICION_NUEVO_INTENTO'||type==='HUECO_ACADEMICO')return{bg:'#FDE7E5',fg:'#9B1C16',bd:'#F4B9B4'};
  if(type==='REACTIVACION'||type==='CONTINUIDAD_PENDIENTE')return{bg:'#FFF3D6',fg:'#7B4B00',bd:'#E9CF93'};
  if(type==='PROGRAMA_COMPLETADO')return{bg:'#E7F3EC',fg:'#24633E',bd:'#BFDCCB'};
  return{bg:'#E8F0F6',fg:'#274E68',bd:'#BDD0DF'};
}

function SeguimientoTrayectoriaModal({ grupo, target, onCerrar, onNavigate, onRegistrar }) {
  const [data,setData]=React.useState(null);
  const [loading,setLoading]=React.useState(true);
  const [error,setError]=React.useState('');
  const [destino,setDestino]=React.useState('');
  const [simulation,setSimulation]=React.useState(null);
  const [simulating,setSimulating]=React.useState(false);
  const load=React.useCallback(async(force=false)=>{
    setLoading(true);setError('');setSimulation(null);
    try{
      const resp=await todosPost('getSeguimientoTrayectoriaEstudiante',{codigo:target?.codigo,cod_grupo:grupo.code,nivel:grupo.nivelId||grupo.nivel,force},50000);
      if(!resp?.ok)throw new Error(resp?.mensaje||resp?.error||'No se pudo reconstruir la trayectoria.');
      setData(resp);
      const first=(resp.candidatos||[]).find(x=>x.seleccionable);
      setDestino(first?.grupo||'');
      setSimulation(resp.simulacion_recomendada||null);
    }catch(e){setError(e?.message||'No se pudo reconstruir la trayectoria.');}
    finally{setLoading(false);}
  },[grupo,target]);
  React.useEffect(()=>{load(false);},[load]);
  React.useEffect(()=>{const key=e=>{if(e.key==='Escape')onCerrar();};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);},[onCerrar]);
  const simulate=async()=>{
    if(!destino)return;
    setSimulating(true);setError('');
    try{
      const resp=await todosPost('simularSeguimientoRescate',{codigo:target?.codigo,cod_grupo:grupo.code,nivel:grupo.nivelId||grupo.nivel,grupo_destino:destino},50000);
      if(!resp?.ok)throw new Error(resp?.mensaje||resp?.error||'No se pudo simular el rescate.');
      setSimulation(resp.simulacion);
    }catch(e){setError(e?.message||'No se pudo simular el rescate.');}
    finally{setSimulating(false);}
  };
  const openIndividual=()=>{
    const code=data?.estudiante?.codigo||target?.codigo||'';
    try{sessionStorage.setItem('an_buscar_codigo',code);}catch(_){ }
    try{navigator.clipboard?.writeText(code);}catch(_){ }
    onCerrar();
    onNavigate?.('buscador');
  };
  const diag=data?.diagnostico||{};
  const dc=cjActionColor(diag.tipo);
  const candidates=(data?.candidatos||[]).filter(x=>x.seleccionable);
  const allCandidates=data?.candidatos||[];
  const levels=data?.niveles||[];
  const issues=data?.alertas_integridad||[];
  return <div onClick={e=>{if(e.target===e.currentTarget)onCerrar();}} style={{position:'fixed',inset:0,zIndex:1360,background:'rgba(18,14,11,.78)',backdropFilter:'blur(5px)',display:'flex',alignItems:'center',justifyContent:'center',padding:14}}>
    <div style={{width:'min(1120px,100%)',maxHeight:'96vh',overflow:'hidden',display:'flex',flexDirection:'column',background:'var(--surface)',borderRadius:'var(--r-lg)',boxShadow:'0 30px 90px rgba(0,0,0,.45)'}}>
      <div style={{padding:'15px 19px',borderBottom:'1px solid var(--line)',display:'flex',justifyContent:'space-between',gap:14,alignItems:'flex-start'}}>
        <div><div style={{fontSize:9.5,fontWeight:900,letterSpacing:'.13em',textTransform:'uppercase',color:'var(--an-navy)'}}>Trayectoria y rescate</div><div style={{fontSize:21,fontWeight:800,color:'var(--ink)',marginTop:3}}>{data?.estudiante?.nombre||target?.nombre||target?.codigo}</div><div style={{fontFamily:'var(--f-mono)',fontSize:10,color:'var(--ink-3)',marginTop:2}}>{target?.codigo} · consulta desde {grupo.code} · {grupo.nivel||grupo.nivelId}</div></div>
        <div style={{display:'flex',gap:7}}><button onClick={()=>load(true)} disabled={loading} style={{padding:'8px 11px',border:'1px solid var(--line)',background:'var(--surface)',borderRadius:'var(--r-sm)',fontSize:10.5,fontWeight:850,cursor:'pointer',fontFamily:'inherit'}}>Actualizar</button><button onClick={onCerrar} aria-label="Cerrar" style={{width:34,height:34,border:'none',background:'var(--bg-deep)',borderRadius:'50%',cursor:'pointer',fontSize:19,color:'var(--ink-2)'}}>×</button></div>
      </div>
      <div style={{padding:'16px 19px 20px',overflowY:'auto'}}>
        {loading&&<div style={{padding:48,textAlign:'center',color:'var(--ink-3)',fontWeight:750}}>Reconstruyendo niveles, intentos, traslados y grupos compatibles…</div>}
        {!loading&&error&&<div style={{padding:'11px 13px',border:'1px solid #F4B9B4',background:'#FDE7E5',borderRadius:'var(--r-md)',color:'#9B1C16',fontSize:11,fontWeight:800}}>{error}</div>}
        {!loading&&data&&<>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,260px),1fr))',gap:10}}>
            <div style={{padding:'13px 14px',border:`1px solid ${dc.bd}`,background:dc.bg,borderRadius:'var(--r-md)'}}><div style={{fontSize:9,fontWeight:900,letterSpacing:'.11em',textTransform:'uppercase',color:dc.fg}}>Diagnóstico operativo</div><div style={{fontSize:18,fontWeight:850,color:dc.fg,marginTop:3}}>{CJ_ACTION_LABEL[diag.tipo]||diag.label||diag.tipo}</div><div style={{fontSize:10.8,color:dc.fg,marginTop:5,lineHeight:1.45}}>{diag.motivo}</div>{diag.nivel_objetivo&&<div style={{fontFamily:'var(--f-mono)',fontSize:10,color:dc.fg,marginTop:7}}>Nivel objetivo: {diag.nivel_objetivo_nombre} · origen: {diag.grupo_origen||'sin grupo'}</div>}</div>
            <div style={{padding:'13px 14px',border:'1px solid var(--line)',background:'var(--bg-deep)',borderRadius:'var(--r-md)'}}><div style={{fontSize:9,fontWeight:900,letterSpacing:'.11em',textTransform:'uppercase',color:'var(--ink-3)'}}>Contexto CONAPE</div><div style={{fontSize:12,fontWeight:800,color:'var(--ink)',marginTop:4}}>{data.conape?.aplica?(data.conape?.vinculado?'Vinculado':'Sin vínculo actual'):'No aplica'}</div><div style={{fontSize:10,color:'var(--ink-3)',marginTop:4,lineHeight:1.45}}>Última consulta: {data.conape?.ultimo_sync||'sin registro'}{data.conape?.ultimo_desembolso?` · desembolso ${data.conape.ultimo_desembolso}`:''}<br/>{data.conape?.novedad||data.conape?.regla}</div>{data.conape?.cambio_pendiente&&<div style={{marginTop:6,fontSize:9.8,fontWeight:900,color:'#7B4B00'}}>Cambio pendiente de aprobación CONAPE · {data.conape.cambio_id}</div>}</div>
          </div>
          {issues.length>0&&<div style={{display:'grid',gap:6,marginTop:10}}>{issues.map((it,idx)=>{const c=cfIssueColor(it.severity);return <div key={`${it.code}-${idx}`} style={{padding:'8px 10px',border:`1px solid ${c.bd}`,background:c.bg,borderRadius:'var(--r-sm)',color:c.fg,fontSize:10.5,fontWeight:750}}>{it.message}</div>;})}</div>}
          <div style={{marginTop:14}}><div style={{fontSize:9.5,fontWeight:900,letterSpacing:'.12em',textTransform:'uppercase',color:'var(--ink-3)'}}>Trayectoria por nivel</div><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(215px,1fr))',gap:9,marginTop:7}}>{levels.map(level=>{
            const lc=cjActionColor(level.cursando?'NIVEL_ACTUAL':level.aprobado?'PROGRAMA_COMPLETADO':(level.ultimo_resultado?.estatus==='REP'?'REPETICION_NUEVO_INTENTO':'CONTINUIDAD_PENDIENTE'));
            return <div key={level.nivel} style={{padding:'11px 12px',border:'1px solid var(--line)',borderRadius:'var(--r-md)',background:'var(--surface)'}}><div style={{display:'flex',justifyContent:'space-between',gap:8,alignItems:'center'}}><div style={{fontSize:13,fontWeight:900,color:'var(--ink)'}}>{level.nivel_nombre}</div><span style={{padding:'3px 7px',borderRadius:999,background:lc.bg,color:lc.fg,border:`1px solid ${lc.bd}`,fontSize:8.8,fontWeight:900}}>{level.estado_resumen_label}</span></div><div style={{display:'grid',gap:6,marginTop:8}}>{(level.intentos||[]).map(a=><div key={a.intento_id} style={{padding:'7px 8px',background:'var(--bg-deep)',borderRadius:7,border:'1px solid var(--line)'}}><div style={{fontSize:10,fontWeight:850,color:'var(--ink-2)'}}>{a.etiqueta} · {a.estatus_label}</div><div style={{fontFamily:'var(--f-mono)',fontSize:8.9,color:'var(--ink-3)',marginTop:2}}>{a.grupo||'Sin grupo'} · {a.periodo_corto||a.fecha_inicio||'sin periodo'}</div><div style={{fontSize:9.3,color:'var(--ink-3)',marginTop:2}}>{a.nota!==null&&a.nota!==undefined?`Nota ${a.nota}`:'Sin nota'}{a.certificado?` · Cert. ${a.certificado}`:''}</div></div>)}{!(level.intentos||[]).length&&(level.proyecciones||[]).map((p,i)=><div key={`${p.grupo}-${i}`} style={{padding:'7px 8px',background:'#F3F0EB',borderRadius:7,fontSize:9.5,color:'var(--ink-3)'}}>Proyectado · {p.grupo}<br/>{p.periodo_corto||p.fecha_inicio_texto}</div>)}{!(level.intentos||[]).length&&!(level.proyecciones||[]).length&&<div style={{fontSize:9.5,color:'var(--ink-3)'}}>Sin registro académico.</div>}</div></div>;
          })}</div></div>
          {diag.requiere_movimiento&&<div style={{marginTop:15,padding:'12px 13px',border:'1px solid var(--line)',borderRadius:'var(--r-md)',background:'var(--bg-deep)'}}><div style={{display:'flex',justifyContent:'space-between',gap:10,alignItems:'flex-end',flexWrap:'wrap'}}><div><div style={{fontSize:9.5,fontWeight:900,letterSpacing:'.11em',textTransform:'uppercase',color:'var(--an-navy)'}}>Preparación de rescate</div><div style={{fontSize:10.5,color:'var(--ink-3)',marginTop:3}}>{candidates.length} grupos seleccionables de {allCandidates.length} revisados. Ninguno se aplica desde este panel.</div></div><div style={{display:'flex',gap:7,alignItems:'center',flexWrap:'wrap'}}><select value={destino} onChange={e=>{setDestino(e.target.value);setSimulation(null);}} style={{width:300,maxWidth:'100%',padding:'8px 9px',border:'1px solid var(--line)',borderRadius:'var(--r-sm)',background:'var(--surface)',fontSize:10.5,fontFamily:'inherit'}}><option value="">Seleccione grupo destino</option>{candidates.map(c=><option key={c.grupo} value={c.grupo}>{c.nivel_nombre} · {c.tipo_periodo_nombre} · {c.periodo_corto} · {c.fecha_inicio_texto} · {c.grupo}</option>)}</select><button onClick={simulate} disabled={!destino||simulating} style={{padding:'8px 11px',border:'1px solid var(--an-navy)',background:'var(--an-navy)',color:'#fff',borderRadius:'var(--r-sm)',fontSize:10.5,fontWeight:900,cursor:'pointer',fontFamily:'inherit',opacity:(!destino||simulating)?.55:1}}>{simulating?'Simulando…':'Simular plan'}</button></div></div>
            {destino&&(()=>{const c=candidates.find(x=>x.grupo===destino);return c?<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:7,marginTop:9}}>{[['Periodo',`${c.tipo_periodo_nombre} · ${c.periodo_corto}`],['Inicio',c.fecha_inicio_texto||c.fecha_inicio],['Horario',`${c.dias||'—'} · ${c.hora_inicio||'—'}–${c.hora_fin||'—'}`],['Docente',c.docente||'Por definir'],['Cupo',`${c.cupo} disponibles`],['Cuota',cjMoney(c.precios?.cuota)]].map(([k,v])=><div key={k} style={{padding:'8px 9px',background:'var(--surface)',border:'1px solid var(--line)',borderRadius:7}}><div style={{fontSize:8.5,fontWeight:900,textTransform:'uppercase',letterSpacing:'.08em',color:'var(--ink-3)'}}>{k}</div><div style={{fontSize:10.5,fontWeight:750,color:'var(--ink-2)',marginTop:2}}>{v}</div></div>)}</div>:null;})()}
            {simulation&&<div style={{marginTop:10,padding:'10px 11px',background:'var(--surface)',border:'1px solid #BFDCCB',borderRadius:'var(--r-sm)'}}><div style={{fontSize:9,fontWeight:900,letterSpacing:'.1em',textTransform:'uppercase',color:'#24633E'}}>Simulación sin escritura</div><div style={{fontSize:11,fontWeight:800,color:'var(--ink)',marginTop:4}}>{simulation.antes?.grupo||'Sin origen'} → {simulation.despues?.grupo}</div><div style={{fontSize:10,color:'var(--ink-3)',marginTop:3}}>Nuevo intento: {simulation.despues?.nuevo_intento?'Sí':'No'} · cuotas previstas: {simulation.financiero?.cantidad_cuotas||'—'} · publicación CONAPE automática: No</div><div style={{display:'flex',gap:5,flexWrap:'wrap',marginTop:7}}>{(simulation.despues?.plan||[]).map(p=><span key={p.nivel} style={{padding:'3px 7px',borderRadius:999,background:'var(--bg-deep)',border:'1px solid var(--line)',fontSize:9.2,fontWeight:800,color:'var(--ink-2)'}}>{p.nivel_nombre} · {p.estatus} · {p.periodo_corto}</span>)}</div>{(simulation.warnings||[]).map((w,i)=><div key={i} style={{fontSize:9.5,color:'#7B4B00',marginTop:5}}>• {w}</div>)}</div>}
          </div>}
          <details style={{marginTop:13,padding:'9px 11px',border:'1px solid var(--line)',borderRadius:'var(--r-sm)',background:'var(--surface)'}}><summary style={{cursor:'pointer',fontSize:10.5,fontWeight:900,color:'var(--ink-2)'}}>Movimientos e historia reciente · {(data.timeline||[]).length}</summary><div style={{display:'grid',gap:6,marginTop:8}}>{(data.timeline||[]).slice(0,30).map((ev,i)=><div key={`${ev.tipo}-${ev.fecha}-${i}`} style={{padding:'7px 8px',borderLeft:'3px solid var(--an-navy)',background:'var(--bg-deep)',borderRadius:7}}><div style={{fontSize:9,fontWeight:900,color:'var(--ink-3)'}}>{ev.fecha||'Sin fecha'} · {ev.nivel||'General'} · {ev.tipo}</div><div style={{fontSize:10.5,fontWeight:750,color:'var(--ink-2)',marginTop:2}}>{ev.titulo}</div><div style={{fontSize:9.5,color:'var(--ink-3)',marginTop:2}}>{ev.detalle}</div></div>)}</div></details>
          <div style={{display:'flex',justifyContent:'space-between',gap:8,flexWrap:'wrap',marginTop:14,paddingTop:12,borderTop:'1px solid var(--line)'}}><div style={{fontSize:9.8,color:'var(--ink-3)',maxWidth:620,lineHeight:1.45}}>Este panel prepara la decisión. El movimiento real debe revisarse y confirmarse desde Consulta individual; nunca se ejecuta desde Seguimiento.</div><div style={{display:'flex',gap:7,flexWrap:'wrap'}}><button onClick={()=>onRegistrar?.({...target,nivel_objetivo:diag.nivel_objetivo,accion:diag.motivo,tipo_origen:diag.tipo,prioridad:diag.prioridad})} style={{padding:'9px 12px',border:'1px solid var(--line)',background:'var(--surface)',borderRadius:'var(--r-sm)',fontFamily:'inherit',fontSize:10.5,fontWeight:850,cursor:'pointer'}}>Registrar acción</button><button onClick={openIndividual} style={{padding:'9px 12px',border:'1px solid var(--an-navy)',background:'var(--an-navy)',color:'#fff',borderRadius:'var(--r-sm)',fontFamily:'inherit',fontSize:10.5,fontWeight:900,cursor:'pointer'}}>Copiar código e ir a Consulta individual</button></div></div>
        </>}
      </div>
    </div>
  </div>;
}

function SeguimientoHumanoPanel({ data, error, students, alertsData, codigoInicial, onRegistrar, onTrayectoria }) {
  const [filter,setFilter]=React.useState('todos');
  if(error) return <div style={{marginBottom:14,padding:'10px 12px',border:'1px solid #E9CF93',background:'#FFF3D6',borderRadius:'var(--r-md)',color:'#7B4B00',fontSize:10.5,fontWeight:800}}>No se pudieron cargar los contactos registrados: {error}</div>;
  if(!data) return null;
  const r=data.resumen||{}, by=data.por_estudiante||{};
  const rosterMap=Object.fromEntries((students||[]).map(x=>[String(x.codigo),x]));
  const candidates=[];
  const candidateKeys=new Set();
  (alertsData?.alertas_estudiantes||[]).forEach(a=>{const key=`${a.codigo}|NIVEL_ACTUAL`;candidateKeys.add(key);candidates.push({...a,tipo_origen:'NIVEL_ACTUAL',accion:a.accion||'Contactar y documentar la situación.',intento_actual:rosterMap[String(a.codigo)]?.intento_actual});});
  (students||[]).filter(x=>x.clasificacion==='CURSANDO').forEach(a=>{const key=`${a.codigo}|NIVEL_ACTUAL`;if(candidateKeys.has(key))return;candidateKeys.add(key);candidates.push({...a,tipo_origen:'NIVEL_ACTUAL',prioridad:'SIN_EVIDENCIA',signals:[],accion:'Registrar seguimiento y confirmar la situación actual.'});});
  (alertsData?.rescate||[]).forEach(a=>{const key=`${a.codigo}|${a.tipo||'RESCATE'}`;if(candidateKeys.has(key))return;candidateKeys.add(key);candidates.push({...a,tipo_origen:a.tipo||'RESCATE',signals:[],intento_actual:rosterMap[String(a.codigo)]?.intento_actual});});
  (data.casos||[]).forEach(c=>{const hasStudent=[...candidateKeys].some(k=>k.startsWith(`${c.codigo}|`));if(hasStudent)return;candidateKeys.add(`${c.codigo}|CASO_EXISTENTE`);candidates.push({codigo:c.codigo,nombre:c.nombre,cedula:c.cedula,telefono:c.telefono,tipo_origen:'CASO_EXISTENTE',prioridad:c.prioridad||'SIN_EVIDENCIA',signals:[],accion:c.proxima_accion||'Revisar el caso registrado.'});});
  const priorityRank={ATENCION_INMEDIATA:1,PRIORIDAD:2,VIGILAR:3,SIN_EVIDENCIA:4,ESTABLE:5};
  const rows=candidates.map(item=>{const person=rosterMap[String(item.codigo)]||{};const info=by[String(item.codigo)]||{};return {...person,...item,tracking:info,currentCase:info.caso_actual||null};}).sort((a,b)=>{
    const ac=a.currentCase,bc=b.currentCase,elegido=x=>!!codigoInicial&&String(x.codigo)===String(codigoInicial);
    if(elegido(a)!==elegido(b))return elegido(a)?-1:1; // quien se abrió desde la cola va de primero
    if(!!ac?.vencido!==!!bc?.vencido)return ac?.vencido?-1:1;
    if(!!ac?.vence_hoy!==!!bc?.vence_hoy)return ac?.vence_hoy?-1:1;
    return (priorityRank[a.prioridad]||9)-(priorityRank[b.prioridad]||9)||String(a.nombre).localeCompare(String(b.nombre),'es');
  });
  const visibles=rows.filter(x=>{
    const c=x.currentCase;
    if(filter==='todos')return true;
    if(filter==='pendientes')return !!c?.abierto;
    if(filter==='vencidos')return !!c?.vencido||!!c?.vence_hoy;
    if(filter==='sin_seguimiento')return x.tipo_origen==='NIVEL_ACTUAL'&&!x.tracking?.ultimo_evento;
    if(filter==='rescate')return x.tipo_origen!=='NIVEL_ACTUAL';
    return true;
  });
  return <section style={{marginBottom:18}}>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',gap:12,flexWrap:'wrap',marginBottom:9}}><div><div style={{fontSize:10,fontWeight:900,letterSpacing:'.13em',textTransform:'uppercase',color:'var(--an-navy)'}}>Contactos y casos</div><div style={{fontSize:10.5,color:'var(--ink-3)',marginTop:3}}>Contacto, resultado, responsable y próxima fecha. Cada acción agrega historia; no altera el expediente académico.</div></div></div>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(145px,1fr))',gap:9}}>{[
      ['Casos abiertos',r.casos_abiertos||0,'Trabajo pendiente','#7B4B00'],['Vencidos',r.vencidos||0,'Requieren acción hoy','#9B1C16'],['Vencen hoy',r.vencen_hoy||0,'Seguimiento programado','#7B4B00'],['Sin seguimiento',r.estudiantes_sin_seguimiento||0,'Sin contacto registrado','#274E68'],['Resueltos',r.resueltos||0,'Historia conservada','#24633E'],['Registros generales',r.registros_legacy||0,'Contactos anteriores','var(--ink-2)']
    ].map(([label,value,sub,color])=><div key={label} style={{padding:'11px 12px',border:'1px solid var(--line)',borderRadius:'var(--r-md)',background:'var(--bg-deep)'}}><div style={{fontSize:9,fontWeight:900,letterSpacing:'.1em',textTransform:'uppercase',color:'var(--ink-3)'}}>{label}</div><div style={{fontSize:24,fontWeight:780,color,marginTop:2}}>{value}</div><div style={{fontSize:9.5,color:'var(--ink-3)'}}>{sub}</div></div>)}</div>
    <div style={{marginTop:11,display:'flex',gap:5,flexWrap:'wrap'}}>{[['pendientes','Pendientes',r.casos_abiertos||0],['vencidos','Vencidos / hoy',(r.vencidos||0)+(r.vencen_hoy||0)],['sin_seguimiento','Sin seguimiento',r.estudiantes_sin_seguimiento||0],['rescate','Rescate',(alertsData?.rescate||[]).length],['todos','Todos',rows.length]].map(([id,label,n])=>{const active=filter===id;return <button key={id} onClick={()=>setFilter(id)} style={{padding:'6px 9px',borderRadius:999,border:active?'1px solid var(--an-navy)':'1px solid var(--line)',background:active?'var(--an-navy)':'var(--surface)',color:active?'#fff':'var(--ink-2)',fontSize:10.5,fontWeight:800,cursor:'pointer',fontFamily:'inherit'}}>{label} · {n}</button>;})}</div>
    <div style={{marginTop:8,border:'1px solid var(--line)',borderRadius:'var(--r-md)',overflow:'auto'}}><table style={{width:'100%',borderCollapse:'collapse',minWidth:1040,fontSize:11}}><thead><tr style={{background:'var(--bg-deep)',textAlign:'left'}}>{['Estudiante','Origen','Caso actual','Próxima acción','Responsable',''].map(h=><th key={h} style={{padding:'9px 10px',fontSize:8.8,fontWeight:900,letterSpacing:'.09em',textTransform:'uppercase',color:'var(--ink-3)',borderBottom:'1px solid var(--line)'}}>{h}</th>)}</tr></thead><tbody>{visibles.map((x,idx)=>{const c=x.currentCase;const pc=ciPriorityColor(x.prioridad,c);return <tr key={`${x.codigo}-${x.tipo_origen}-${idx}`} style={{borderBottom:'1px solid var(--line)',verticalAlign:'top',background:codigoInicial&&String(x.codigo)===String(codigoInicial)?'#FFF8E6':undefined}}><td style={{padding:'10px'}}><div style={{fontWeight:850,color:'var(--ink)'}}>{x.nombre||x.codigo}</div><div style={{fontFamily:'var(--f-mono)',fontSize:9.5,color:'var(--ink-3)',marginTop:2}}>{x.codigo}</div><div style={{fontSize:9.5,color:'var(--ink-3)',marginTop:2}}>{x.telefono||x.telefono_2||x.correo||'Sin contacto'}</div></td><td style={{padding:'10px'}}><span style={{display:'inline-flex',padding:'3px 7px',borderRadius:999,background:pc.bg,color:pc.fg,border:`1px solid ${pc.bd}`,fontSize:9,fontWeight:900}}>{x.tipo_origen==='NIVEL_ACTUAL'?(CH_PRIORITY_LABEL[x.prioridad]||x.prioridad):(x.tipo_origen==='CASO_EXISTENTE'?'Caso existente':'Rescate')}</span><div style={{fontSize:9.5,color:'var(--ink-3)',marginTop:5,maxWidth:220}}>{x.accion||ciReason(x)}</div></td><td style={{padding:'10px'}}>{c?<><div style={{fontWeight:800,color:c.vencido?'#9B1C16':'var(--ink-2)'}}>{CI_STATE_LABEL[c.estado]||c.estado}</div><div style={{fontSize:9.5,color:'var(--ink-3)',marginTop:3}}>{c.ultimo_resultado?CI_RESULT_LABEL[c.ultimo_resultado]||c.ultimo_resultado:'Sin resultado'} · {c.ultima_fecha||'—'}</div></>:<span style={{fontWeight:800,color:'#274E68'}}>Sin caso abierto</span>}</td><td style={{padding:'10px'}}>{c?.abierto?<><div style={{fontWeight:750,color:c.vencido?'#9B1C16':'var(--ink-2)'}}>{c.proxima_accion||'Sin acción'}</div><div style={{fontFamily:'var(--f-mono)',fontSize:9.5,color:c.vencido?'#9B1C16':c.vence_hoy?'#7B4B00':'var(--ink-3)',marginTop:3}}>{c.fecha_proxima||'Sin fecha'}{c.vencido?' · VENCIDO':c.vence_hoy?' · HOY':''}</div></>:<span style={{color:'var(--ink-3)'}}>—</span>}</td><td style={{padding:'10px',fontSize:10.5,color:'var(--ink-2)'}}>{c?.responsable||'Sin asignar'}</td><td style={{padding:'10px',textAlign:'right'}}><div style={{display:'grid',gap:5,justifyItems:'end'}}><button onClick={()=>onTrayectoria(x)} style={{padding:'6px 9px',border:'1px solid var(--an-navy)',background:'var(--surface)',color:'var(--an-navy)',borderRadius:'var(--r-sm)',fontSize:9.5,fontWeight:900,cursor:'pointer',fontFamily:'inherit',whiteSpace:'nowrap'}}>Ver trayectoria</button><button onClick={()=>onRegistrar(x)} style={{padding:'7px 10px',border:'1px solid var(--an-navy)',background:c?.abierto?'var(--surface)':'var(--an-navy)',color:c?.abierto?'var(--an-navy)':'#fff',borderRadius:'var(--r-sm)',fontSize:10,fontWeight:900,cursor:'pointer',fontFamily:'inherit',whiteSpace:'nowrap'}}>{c?.abierto?'Actualizar caso':'Registrar seguimiento'}</button></div></td></tr>;})}{visibles.length===0&&<tr><td colSpan="6" style={{padding:28,textAlign:'center',color:'var(--ink-3)'}}>No hay casos en este filtro.</td></tr>}</tbody></table></div>
  </section>;
}

const CK_STATE_LABEL={
  VINCULADO:'Vinculado con desembolso',
  APROBADO_SIN_DESEMBOLSO:'Aprobado sin desembolso',
  SIN_VINCULAR:'Registro sin vincular',
  SIN_REGISTRO:'No aparece en consulta',
};
function ckPriorityColor(name){
  if(name==='ALTA')return{bg:'#FDE7E5',fg:'#9B1C16',bd:'#F4B9B4'};
  if(name==='MEDIA')return{bg:'#FFF3D6',fg:'#7B4B00',bd:'#E9CF93'};
  return{bg:'#E7F3EC',fg:'#24633E',bd:'#BFDCCB'};
}
function ckSyncLabel(sync){
  if(!sync?.ultimo_sync)return'Sin consulta registrada';
  const age=sync.horas_desde_sync;
  return `${sync.ultimo_sync}${age===null||age===undefined?'':` · hace ${age} h`}`;
}
function SeguimientoConapePanel({data,error,onActualizar,updating,onRegistrar}){
  const [copied,setCopied]=React.useState('');
  if(error)return <section style={{marginBottom:18,padding:'12px 13px',border:'1px solid #E9CF93',background:'#FFF3D6',borderRadius:'var(--r-md)',color:'#7B4B00',fontSize:11,fontWeight:750}}>No se pudo cargar CONAPE: {error} Lo académico sigue disponible.</section>;
  if(!data)return null;
  const r=data.resumen||{},sync=data.sincronizacion||{},rows=Array.isArray(data.estudiantes)?data.estudiantes:[],unlinked=data.movimientos_sin_vincular||{};
  const copyMessage=async(x)=>{if(!x?.mensaje_sugerido)return;try{await navigator.clipboard.writeText(x.mensaje_sugerido);setCopied(x.codigo);setTimeout(()=>setCopied(''),1800);}catch(_){window.prompt('Copie el mensaje:',x.mensaje_sugerido);}};
  return <section style={{marginBottom:18}}>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',gap:12,flexWrap:'wrap',marginBottom:9}}>
      <div><div style={{fontSize:10,fontWeight:900,letterSpacing:'.13em',textTransform:'uppercase',color:'var(--an-navy)'}}>CONAPE y depósitos</div><div style={{fontSize:10.5,color:'var(--ink-3)',marginTop:3}}>Desembolsos y mora del grupo según la última consulta. No envía mensajes.</div></div>
      <button onClick={onActualizar} disabled={updating} style={{padding:'8px 11px',border:'1px solid var(--an-navy)',background:updating?'var(--bg-deep)':'var(--an-navy)',color:updating?'var(--ink-3)':'#fff',borderRadius:'var(--r-sm)',fontFamily:'inherit',fontSize:10.5,fontWeight:900,cursor:updating?'default':'pointer'}}>{updating?'Consultando CONAPE…':'Actualizar CONAPE ahora'}</button>
    </div>
    <div style={{padding:'10px 12px',border:`1px solid ${sync.muy_desactualizado?'#F4B9B4':sync.desactualizado?'#E9CF93':'#BFDCCB'}`,background:sync.muy_desactualizado?'#FDE7E5':sync.desactualizado?'#FFF3D6':'#E7F3EC',borderRadius:'var(--r-md)',display:'flex',justifyContent:'space-between',gap:12,flexWrap:'wrap'}}>
      <div><div style={{fontSize:9,fontWeight:900,letterSpacing:'.1em',textTransform:'uppercase',color:sync.muy_desactualizado?'#9B1C16':sync.desactualizado?'#7B4B00':'#24633E'}}>Última consulta manual</div><div style={{fontSize:12,fontWeight:850,color:'var(--ink)',marginTop:3}}>{ckSyncLabel(sync)}</div><div style={{fontSize:9.8,color:'var(--ink-3)',marginTop:2}}>Se actualiza al tocar «Actualizar CONAPE ahora».</div></div>
      {data.auditoria&&<div style={{textAlign:'right'}}><div style={{fontSize:9,fontWeight:900,textTransform:'uppercase',letterSpacing:'.1em',color:'var(--ink-3)'}}>Última auditoría</div><div style={{fontSize:11,fontWeight:800,color:'var(--ink-2)',marginTop:3}}>{data.auditoria.estado} · {data.auditoria.archivos_ok}/7 archivos</div><div style={{fontSize:9.5,color:'var(--ink-3)'}}>{data.auditoria.criticos} críticos · {data.auditoria.advertencias} advertencias</div></div>}
    </div>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(145px,1fr))',gap:9,marginTop:9}}>{[
      ['Beneficiarios',r.beneficiarios||0,'CONAPE en este seguimiento','#274E68'],['Vinculados',r.vinculados||0,'Identidad conciliada','#24633E'],['Atención alta',r.atencion_alta||0,'Revisión prioritaria','#9B1C16'],['Movimiento periodo actual',r.con_movimiento_reciente||0,'CONAPE mes vigente','#7B4B00'],['Mora oficial',r.mora_oficial||0,'Según la última hoja de mora','#9B1C16'],['Planes pendientes',r.planes_pendientes||0,'Documentación en proceso','var(--an-navy)']
    ].map(([label,value,sub,color])=><div key={label} style={{padding:'11px 12px',border:'1px solid var(--line)',borderRadius:'var(--r-md)',background:'var(--bg-deep)'}}><div style={{fontSize:8.8,fontWeight:900,letterSpacing:'.1em',textTransform:'uppercase',color:'var(--ink-3)'}}>{label}</div><div style={{fontSize:23,fontWeight:760,color,marginTop:2}}>{value}</div><div style={{fontSize:9.4,color:'var(--ink-3)'}}>{sub}</div></div>)}</div>
    {rows.length>0?<div style={{marginTop:9,border:'1px solid var(--line)',borderRadius:'var(--r-md)',overflow:'auto'}}><table style={{width:'100%',borderCollapse:'collapse',minWidth:1120,fontSize:10.8}}><thead><tr style={{background:'var(--bg-deep)',textAlign:'left'}}>{['Estudiante','Estado CONAPE','Desembolso','Mora','Pendientes','Acción sugerida',''].map(h=><th key={h} style={{padding:'9px 10px',fontSize:8.6,fontWeight:900,letterSpacing:'.09em',textTransform:'uppercase',color:'var(--ink-3)',borderBottom:'1px solid var(--line)'}}>{h}</th>)}</tr></thead><tbody>{rows.map(x=>{const pc=ckPriorityColor(x.prioridad);return <tr key={x.codigo} style={{borderBottom:'1px solid var(--line)',verticalAlign:'top'}}><td style={{padding:'10px'}}><div style={{fontWeight:850,color:'var(--ink)'}}>{x.nombre||x.codigo}</div><div style={{fontFamily:'var(--f-mono)',fontSize:9.3,color:'var(--ink-3)',marginTop:2}}>{x.codigo}{x.cedula?` · ${x.cedula}`:''}</div><div style={{fontSize:9.3,color:'var(--ink-3)',marginTop:2}}>{x.telefono||x.correo||'Sin contacto'} · {x.clasificacion||'seguimiento'}</div></td><td style={{padding:'10px'}}><div style={{fontWeight:800,color:x.estado_externo==='VINCULADO'?'#24633E':x.estado_externo==='APROBADO_SIN_DESEMBOLSO'?'#7B4B00':'#9B1C16'}}>{CK_STATE_LABEL[x.estado_externo]||x.estado_externo_label}</div><div style={{fontSize:9.3,color:'var(--ink-3)',marginTop:3}}>Última fila: {x.ultimo_sync||'sin registro'}</div>{x.grupo_reportado&&<div style={{fontFamily:'var(--f-mono)',fontSize:9,color:'var(--ink-3)',marginTop:2}}>Grupo reportado: {x.grupo_reportado}</div>}</td><td style={{padding:'10px'}}><div style={{fontWeight:800,color:'var(--ink-2)'}}>{x.desembolso?`Desembolso ${x.desembolso}`:'Sin desembolso'}</div><div style={{fontSize:9.4,color:'var(--ink-3)',marginTop:3}}>{x.periodo_mes&&x.periodo_anio?`${x.periodo_mes}/${x.periodo_anio}`:'Periodo no informado'}</div>{x.ultimo_movimiento&&<div style={{fontSize:9.3,color:'#7B4B00',marginTop:4}}>{x.ultimo_movimiento.tipo_label} · {x.ultimo_movimiento.detectado_en}</div>}</td><td style={{padding:'10px'}}>{x.mora?<><div style={{fontWeight:850,color:x.mora.estado==='SI'?'#9B1C16':'#24633E'}}>{x.mora.estado==='SI'?'MORA SI':'MORA NO'}</div><div style={{fontSize:9.3,color:'var(--ink-3)',marginTop:3}}>{x.mora.anio}/{x.mora.periodo}{x.mora.corresponde_periodo_actual?' · periodo actual':' · último disponible'}</div></>:<span style={{color:'var(--ink-3)'}}>Sin registro</span>}</td><td style={{padding:'10px'}}>{x.pago_sync_pendiente&&<><div style={{fontSize:9.4,fontWeight:800,color:'#9B1C16'}}>Pago local con sync pendiente</div>{x.pago_sync_pendiente.error&&<div title={x.pago_sync_pendiente.error} style={{fontSize:8.9,color:'#9B1C16',marginTop:3,maxWidth:190,lineHeight:1.3}}>Bloqueo: {x.pago_sync_pendiente.error}</div>}</>}{x.plan_cambio?.pendiente&&<div style={{fontSize:9.4,fontWeight:800,color:'#7B4B00',marginTop:3}}>Plan: {x.plan_cambio.estado}</div>}{!x.pago_sync_pendiente&&!x.plan_cambio?.pendiente&&<span style={{color:'var(--ink-3)'}}>—</span>}</td><td style={{padding:'10px',maxWidth:270}}><span style={{display:'inline-flex',padding:'3px 7px',borderRadius:999,background:pc.bg,color:pc.fg,border:`1px solid ${pc.bd}`,fontSize:8.8,fontWeight:900}}>{x.prioridad}</span><div style={{fontSize:9.6,color:'var(--ink-2)',lineHeight:1.4,marginTop:5}}>{x.accion}</div></td><td style={{padding:'10px',textAlign:'right'}}><div style={{display:'grid',gap:5,justifyItems:'end'}}>{x.mensaje_sugerido&&<button onClick={()=>copyMessage(x)} style={{padding:'6px 8px',border:'1px solid var(--line)',background:'var(--surface)',borderRadius:'var(--r-sm)',fontFamily:'inherit',fontSize:9.2,fontWeight:850,cursor:'pointer',whiteSpace:'nowrap'}}>{copied===x.codigo?'Mensaje copiado':'Copiar mensaje'}</button>}<button onClick={()=>onRegistrar?.({...x,tipo_origen:'CONAPE',prioridad:x.prioridad==='ALTA'?'ATENCION_INMEDIATA':'PRIORIDAD',accion:x.accion,motivo_alerta:x.accion_codigo})} style={{padding:'6px 8px',border:'1px solid var(--an-navy)',background:'var(--surface)',color:'var(--an-navy)',borderRadius:'var(--r-sm)',fontFamily:'inherit',fontSize:9.2,fontWeight:900,cursor:'pointer',whiteSpace:'nowrap'}}>Registrar acción</button></div></td></tr>})}</tbody></table></div>:<div style={{marginTop:9,padding:'14px',border:'1px solid var(--line)',background:'var(--bg-deep)',borderRadius:'var(--r-md)',fontSize:10.5,color:'var(--ink-3)'}}>No hay estudiantes CONAPE en este grupo ni en su cola de rescate.</div>}
    <div style={{marginTop:9,padding:'10px 12px',border:'1px solid var(--line)',background:'var(--surface)',borderRadius:'var(--r-sm)',fontSize:10,color:'var(--ink-3)',lineHeight:1.45}}><strong style={{color:'var(--ink-2)'}}>Contexto institucional separado:</strong> existen {unlinked.total||0} movimientos CONAPE sin vínculo Campus en toda la institución. No se atribuyen a este grupo. {(unlinked.recientes||[]).length>0&&<span> Los más recientes se conservan para conciliación administrativa desde el Panel Maestro.</span>}</div>
  </section>;
}

function SeguimientoRosterModal({ grupo, onCerrar, onNavigate }) {
  const [data, setData] = React.useState(null);
  const [alerts, setAlerts] = React.useState(null);
  const [cases, setCases] = React.useState(null);
  const [casesError, setCasesError] = React.useState('');
  const [conape, setConape] = React.useState(null);
  const [conapeError, setConapeError] = React.useState('');
  const [conapeUpdating, setConapeUpdating] = React.useState(false);
  const [actionTarget, setActionTarget] = React.useState(null);
  const [trajectoryTarget, setTrajectoryTarget] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);
  const [error, setError] = React.useState('');
  const [alertsError, setAlertsError] = React.useState('');
  const [filter, setFilter] = React.useState('todos');

  const cargar = React.useCallback(async (force = false) => {
    if (!grupo?.code) return;
    force ? setRefreshing(true) : setLoading(true);
    setError('');
    setAlertsError('');
    setCasesError('');
    setConapeError('');
    try {
      const payload={cod_grupo:grupo.code,nivel:grupo.nivelId||grupo.nivel,force};
      // Se carga primero la lista. Las alertas reutilizan esa copia
      // corta y evita volver a recorrer en paralelo todas las fuentes académicas.
      const rosterResp=await todosPost('getSeguimientoGrupoRoster',payload,50000);
      if(!rosterResp?.ok) throw new Error(rosterResp?.mensaje||rosterResp?.error||'No se pudo cargar la lista del grupo.');
      setData(rosterResp);
      const [alertsResult,casesResult]=await Promise.allSettled([
        todosPost('getSeguimientoGrupoAlertas',payload,50000),
        todosPost('getSeguimientoGrupoCasos',payload,30000),
      ]);
      if(alertsResult.status==='fulfilled'&&alertsResult.value?.ok){
        setAlerts(alertsResult.value);
      }else{
        setAlerts(null);
        const reason=alertsResult.status==='rejected'?alertsResult.reason:alertsResult.value;
        setAlertsError(reason?.message||reason?.mensaje||reason?.error||'No se pudieron calcular las alertas.');
      }
      if(casesResult.status==='fulfilled'&&casesResult.value?.ok){
        setCases(casesResult.value);
      }else{
        setCases(null);
        const reason=casesResult.status==='rejected'?casesResult.reason:casesResult.value;
        setCasesError(reason?.message||reason?.mensaje||reason?.error||'Intentá de nuevo.');
      }
      // CONAPE se solicita después de alertas para reutilizar sus cachés y evitar
      // dos consolidaciones académicas simultáneas del mismo grupo.
      try{
        const conapeResult=await todosPost('getSeguimientoGrupoConape',payload,50000);
        if(!conapeResult?.ok)throw new Error(conapeResult?.mensaje||conapeResult?.error||'No se pudo cargar el contexto CONAPE.');
        setConape(conapeResult);
      }catch(conapeErr){
        setConape(null);
        setConapeError(conapeErr?.message||'No se pudo cargar el contexto CONAPE.');
      }
    } catch (e) {
      setError(e?.message || 'No se pudo cargar el seguimiento del grupo.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [grupo]);

  const actualizarConape = React.useCallback(async () => {
    if (!grupo?.code || conapeUpdating) return;
    const ok=window.confirm('Se va a consultar CONAPE y actualizar los datos del grupo. No aplica pagos. ¿Seguimos?');
    if(!ok)return;
    setConapeUpdating(true);setConapeError('');
    try{
      const resp=await todosPost('actualizarSeguimientoGrupoConapeAhora',{cod_grupo:grupo.code,nivel:grupo.nivelId||grupo.nivel},120000);
      if(!resp?.ok)throw new Error(resp?.mensaje||resp?.error||'No se pudo actualizar CONAPE.');
      if(resp.seguimiento?.ok)setConape(resp.seguimiento);
      await cargar(true);
    }catch(e){setConapeError(e?.message||'No se pudo actualizar CONAPE.');}
    finally{setConapeUpdating(false);}
  },[grupo,conapeUpdating,cargar]);

  React.useEffect(() => { cargar(false); }, [cargar]);
  React.useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);
  // Escape cierra solo la ventana de encima.
  const hayEncima = !!(actionTarget || trajectoryTarget);
  React.useEffect(() => {
    if (hayEncima) return;
    const onKey = (e) => { if (e.key === 'Escape') onCerrar(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCerrar, hayEncima]);

  const estudiantes = Array.isArray(data?.estudiantes) ? data.estudiantes : [];
  const visibles = estudiantes.filter((e) => {
    if (filter === 'todos') return true;
    if (filter === 'cursando') return e.clasificacion === 'CURSANDO';
    if (filter === 'proyectados') return e.clasificacion === 'PROYECTADO';
    if (filter === 'historicos') return e.clasificacion === 'HISTORICO';
    if (filter === 'inconsistencias') return Array.isArray(e.issues) && e.issues.some((it) => it.severity === 'CRITICO' || it.severity === 'ALERTA');
    if (filter === 'huerfanos') return ['LEGACY_DATOS','OPERATIVO_HUERFANO','TRASLADO_PENDIENTE'].includes(e.clasificacion);
    return true;
  });
  const r = data?.resumen || {};
  const groupIssues = Array.isArray(data?.inconsistencias_grupo) ? data.inconsistencias_grupo : [];

  return ReactDOM.createPortal(
    <div onClick={(e) => { if (e.target === e.currentTarget) onCerrar(); }} style={{
      position:'fixed',inset:0,zIndex:2200,background:'rgba(20,16,12,.62)',backdropFilter:'blur(4px)',
      display:'flex',alignItems:'center',justifyContent:'center',padding:18,
    }}>
      <div style={{
        width:'min(1180px, 100%)',height:'min(860px, 96vh)',background:'var(--surface)',borderRadius:'var(--r-lg)',
        boxShadow:'0 28px 80px rgba(0,0,0,.36)',overflow:'hidden',display:'flex',flexDirection:'column',
      }}>
        <div style={{padding:'16px 20px',borderBottom:'1px solid var(--line)',display:'flex',flexWrap:'wrap',justifyContent:'space-between',gap:'10px 16px',alignItems:'flex-start'}}>
          <div style={{minWidth:0,flex:'1 1 240px'}}>
            <div style={{fontSize:10,fontWeight:900,letterSpacing:'.14em',textTransform:'uppercase',color:'var(--ink-3)'}}>Seguimiento del grupo</div>
            <div style={{fontFamily:'var(--f-sans)',fontSize:22,fontWeight:750,color:'var(--ink)',marginTop:4,letterSpacing:'-.02em'}}>
              {grupo.code} · {grupo.nivel || TODOS_NIVEL_LABEL[grupo.nivelId] || grupo.nivelId}
            </div>
            <div style={{fontSize:12,color:'var(--ink-3)',marginTop:4}}>Alertas, contactos, trayectoria y CONAPE de sus estudiantes.</div>
          </div>
          <div style={{display:'flex',gap:8,flexShrink:0}}>
            <button onClick={() => cargar(true)} disabled={refreshing || loading} style={{
              padding:'8px 12px',border:'1.5px solid var(--line)',background:'var(--surface)',borderRadius:'var(--r-sm)',
              fontSize:11,fontWeight:800,color:'var(--ink-2)',cursor:'pointer',fontFamily:'inherit',opacity:(refreshing || loading) ? .6 : 1,
            }}>{refreshing?'Actualizando…':'Actualizar seguimiento'}</button>
            <button onClick={onCerrar} aria-label="Cerrar" style={{width:34,height:34,border:'none',background:'var(--bg-deep)',borderRadius:'50%',cursor:'pointer',color:'var(--ink-2)',fontSize:19}}>×</button>
          </div>
        </div>

        <div style={{flex:1,overflowY:'auto',padding:'16px 20px 22px'}}>
          {loading && <div style={{padding:'52px 16px',textAlign:'center',color:'var(--ink-3)',fontWeight:700}}>Cargando estudiantes, alertas, contactos y CONAPE…</div>}
          {!loading && error && (
            <div style={{padding:18,border:'1px solid #F4B9B4',background:'#FDE7E5',borderRadius:'var(--r-md)',color:'#9B1C16',fontWeight:700,marginBottom:data?14:0}}>{error}{data?' Abajo siguen los últimos datos que cargaron.':''}</div>
          )}
          {!loading && data && (
            <>
              <SeguimientoConapePanel data={conape} error={conapeError} onActualizar={actualizarConape} updating={conapeUpdating} onRegistrar={setActionTarget} />
              <SeguimientoHumanoPanel data={cases} error={casesError} students={estudiantes} alertsData={alerts} codigoInicial={grupo.codigoInicial} onRegistrar={setActionTarget} onTrayectoria={setTrajectoryTarget} />
              <SeguimientoAlertasPanel data={alerts} error={alertsError} />
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',gap:10,flexWrap:'wrap',marginBottom:9,paddingTop:3,borderTop:'1px solid var(--line)'}}>
                <div><div style={{fontSize:10,fontWeight:900,letterSpacing:'.13em',textTransform:'uppercase',color:'var(--ink-3)',marginTop:14}}>Lista completa del grupo</div><div style={{fontSize:10.5,color:'var(--ink-3)',marginTop:3}}>Todas las personas ligadas al grupo y por qué aparecen.</div></div>
              </div>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:10}}>
                {[
                  ['Lista completa',r.lista_completa ?? 0,'Ninguna fuente se oculta'],
                  ['Cursando',r.cursando ?? 0,'Activos en este nivel'],
                  ['Proyectados',r.proyectados ?? 0,'Todavía no empiezan'],
                  ['Históricos',r.historicos ?? 0,'Trayectoria conservada'],
                  ['Por reconciliar',(r.traslado_pendiente||0)+(r.solo_datos_heredado||0)+(r.registros_operativos_huerfanos||0),'Sin vínculo académico limpio'],
                  ['Con alertas',r.personas_con_inconsistencias ?? 0,`${r.incidencias_criticas||0} incidencias críticas`],
                ].map(([label,value,sub]) => (
                  <div key={label} style={{padding:'12px 13px',border:'1px solid var(--line)',borderRadius:'var(--r-md)',background:'var(--bg-deep)'}}>
                    <div style={{fontSize:9,fontWeight:900,letterSpacing:'.12em',textTransform:'uppercase',color:'var(--ink-3)'}}>{label}</div>
                    <div style={{fontFamily:'var(--f-sans)',fontSize:25,fontWeight:750,color:'var(--ink)',marginTop:2}}>{value}</div>
                    <div style={{fontSize:10,color:'var(--ink-3)',marginTop:1}}>{sub}</div>
                  </div>
                ))}
              </div>

              {groupIssues.length > 0 && (
                <div style={{marginTop:12,display:'grid',gap:7}}>
                  {groupIssues.map((it,idx) => { const c=cfIssueColor(it.severity); return (
                    <div key={`${it.code}-${idx}`} style={{padding:'9px 11px',border:`1px solid ${c.bd}`,background:c.bg,borderRadius:'var(--r-sm)',color:c.fg,fontSize:11.5,fontWeight:700}}>
                      {it.message}
                    </div>
                  ); })}
                </div>
              )}

              <div style={{marginTop:14,display:'flex',justifyContent:'space-between',alignItems:'center',gap:10,flexWrap:'wrap'}}>
                <div style={{display:'flex',gap:5,flexWrap:'wrap'}}>
                  {[
                    ['todos','Lista completa',r.lista_completa||0],
                    ['cursando','Cursando',r.cursando||0],
                    ['proyectados','Proyectados',r.proyectados||0],
                    ['historicos','Históricos',r.historicos||0],
                    ['inconsistencias','Inconsistencias',r.personas_con_inconsistencias||0],
                    ['huerfanos','Por reconciliar',(r.traslado_pendiente||0)+(r.solo_datos_heredado||0)+(r.registros_operativos_huerfanos||0)],
                  ].map(([id,label,n]) => {
                    const active=filter===id;
                    return <button key={id} onClick={() => setFilter(id)} style={{padding:'7px 10px',borderRadius:999,border:active?'1px solid var(--an-navy)':'1px solid var(--line)',background:active?'var(--an-navy)':'var(--surface)',color:active?'#fff':'var(--ink-2)',fontSize:11,fontWeight:800,cursor:'pointer',fontFamily:'inherit'}}>{label} · {n}</button>;
                  })}
                </div>
                <div style={{fontSize:10.5,color:'var(--ink-3)'}}>Mostrando {visibles.length} de {estudiantes.length}</div>
              </div>

              <div style={{marginTop:10,border:'1px solid var(--line)',borderRadius:'var(--r-md)',overflow:'auto'}}>
                <table style={{width:'100%',borderCollapse:'collapse',minWidth:980,fontSize:11.5}}>
                  <thead>
                    <tr style={{background:'var(--bg-deep)',textAlign:'left'}}>
                      {['Estudiante','Clasificación','Estado e intento','Fuentes encontradas','Última actividad','Inconsistencias'].map(h => (
                        <th key={h} style={{padding:'10px 11px',fontSize:9,fontWeight:900,letterSpacing:'.1em',textTransform:'uppercase',color:'var(--ink-3)',borderBottom:'1px solid var(--line)'}}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {visibles.map((e) => {
                      const cc=cfClassColor(e.clasificacion);
                      const issues=Array.isArray(e.issues)?e.issues:[];
                      const sourceKeys=Array.isArray(e.motivos_inclusion)?e.motivos_inclusion:[];
                      const lastActivity=[e.asistencia?.ultima_fecha,e.notas?.ultima_fecha,e.seguimiento?.fecha].filter(Boolean).sort().slice(-1)[0]||'Sin actividad';
                      return (
                        <tr key={e.codigo} style={{borderBottom:'1px solid var(--line)',verticalAlign:'top'}}>
                          <td style={{padding:'11px'}}>
                            <div style={{fontWeight:800,color:'var(--ink)'}}>{e.nombre || '(sin nombre)'}</div>
                            <div style={{fontFamily:'var(--f-mono)',fontSize:10,color:'var(--ink-3)',marginTop:2}}>{e.codigo}{e.cedula?` · ${e.cedula}`:''}</div>
                            <div style={{fontSize:10,color:'var(--ink-3)',marginTop:2}}>{e.telefono || 'Sin teléfono'}{e.convenio?` · ${e.convenio}`:''}</div>
                          </td>
                          <td style={{padding:'11px'}}>
                            <span style={{display:'inline-flex',padding:'3px 7px',borderRadius:999,background:cc.bg,color:cc.fg,fontSize:9.5,fontWeight:900}}>{CF_CLASS_LABEL[e.clasificacion]||e.clasificacion}</span>
                          </td>
                          <td style={{padding:'11px'}}>
                            <div style={{fontWeight:800,color:'var(--ink)'}}>{cfStatusLabel(e.estatus_actual)}</div>
                            <div style={{fontSize:10,color:'var(--ink-3)',marginTop:2}}>{e.intento_actual?.numero?`Intento ${e.intento_actual.numero}`:'Intento no identificado'}{e.nota_actual!==null&&e.nota_actual!==undefined?` · nota ${e.nota_actual}`:''}</div>
                          </td>
                          <td style={{padding:'11px'}}>
                            <div style={{display:'flex',gap:4,flexWrap:'wrap',maxWidth:250}}>
                              {sourceKeys.map(k => <span key={k} style={{padding:'2px 6px',borderRadius:999,background:'var(--bg-deep)',border:'1px solid var(--line)',fontSize:9.5,fontWeight:700,color:'var(--ink-2)'}}>{CF_SOURCE_LABEL[k]||k}</span>)}
                            </div>
                          </td>
                          <td style={{padding:'11px'}}>
                            <div style={{fontFamily:'var(--f-mono)',fontSize:10.5,fontWeight:700,color:'var(--ink-2)'}}>{lastActivity}</div>
                            {e.asistencia && <div style={{fontSize:10,color:'var(--ink-3)',marginTop:3}}>Asistencia: {e.asistencia.pct ?? '—'}% · {e.asistencia.lecciones||0} lecciones ocurridas</div>}
                            {e.asistencia_futura && <div style={{fontSize:10,color:'#7B4B00',marginTop:2}}>Excluidos: {e.asistencia_futura.total_registros||0} registros futuros</div>}
                            {e.seguimiento && <div style={{fontSize:10,color:'var(--ink-3)',marginTop:2}}>Seguimiento: {e.seguimiento.tipo||'General'}</div>}
                          </td>
                          <td style={{padding:'11px',maxWidth:330}}>
                            {issues.length===0 ? <span style={{color:'#24633E',fontWeight:800,fontSize:10.5}}>Sin inconsistencias detectadas</span> : (
                              <div style={{display:'grid',gap:5}}>
                                {issues.map((it,idx) => {const c=cfIssueColor(it.severity);return <div key={`${it.code}-${idx}`} title={it.code} style={{padding:'5px 7px',borderRadius:7,background:c.bg,color:c.fg,border:`1px solid ${c.bd}`,fontSize:9.8,fontWeight:700,lineHeight:1.3}}>{it.message}</div>;})}
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                    {visibles.length===0 && <tr><td colSpan="6" style={{padding:34,textAlign:'center',color:'var(--ink-3)'}}>No hay estudiantes para este filtro.</td></tr>}
                  </tbody>
                </table>
              </div>

              <div style={{marginTop:10,padding:'10px 12px',borderRadius:'var(--r-sm)',background:'var(--bg-deep)',fontSize:10.5,color:'var(--ink-3)',lineHeight:1.5}}>
                <strong style={{color:'var(--ink-2)'}}>Criterio:</strong> «Cursando» es quien está activo en este grupo y nivel; «Proyectado», quien todavía no empieza. Los traslados quedan como historial y la asistencia de clases futuras no se cuenta.
              </div>
            </>
          )}
        </div>
      </div>
      {trajectoryTarget&&<SeguimientoTrayectoriaModal grupo={grupo} target={trajectoryTarget} onCerrar={()=>setTrajectoryTarget(null)} onNavigate={onNavigate} onRegistrar={(x)=>{setTrajectoryTarget(null);setActionTarget(x);}} />}
      {actionTarget&&<SeguimientoAccionModal grupo={grupo} target={actionTarget} seguimiento={cases} onCerrar={()=>setActionTarget(null)} onGuardado={(resp)=>setCases(resp)} onCasos={setCases} />}
    </div>,
    document.body
  );
}

Object.assign(window, { TodosLosGruposView, SeguimientoRosterModal });
