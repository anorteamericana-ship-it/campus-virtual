// English LAB · motor de contenido (R51, conversaciones y repaso R52).
// Convierte el banco de una unidad en ejercicios. Sin pantalla ni red: recibe datos y devuelve datos,
// así agregar una unidad es cargar contenido y los 768 ejercicios se pueden probar de una vez.
(function (root) {
  'use strict';

  const NIVELES = ['B1', 'B2', 'I1', 'I2'];
  const PLANTILLAS = ['VOCAB-01', 'VOCAB-02', 'GRAM-01', 'GRAM-02', 'SPEAK-01', 'SPEAK-02', 'LISTEN-01', 'LISTEN-02', 'READ-01', 'READ-02', 'MIX-01', 'MIX-02'];
  const ETAPAS = [
    { id: 'descubrir', titulo: 'Descubrir', juegos: ['VOCAB-01', 'VOCAB-02'] },
    { id: 'practicar', titulo: 'Practicar', juegos: ['GRAM-01', 'GRAM-02', 'SPEAK-01'] },
    { id: 'aplicar', titulo: 'Aplicar', juegos: ['SPEAK-02', 'LISTEN-01', 'LISTEN-02', 'READ-01', 'READ-02'] },
    { id: 'reto', titulo: 'Reto', juegos: ['MIX-01', 'MIX-02'] },
  ];
  const TITULOS = {
    'VOCAB-01': 'Vocabulary Sprint', 'VOCAB-02': 'Word Match', 'GRAM-01': 'Grammar Fix', 'GRAM-02': 'Sentence Order',
    'SPEAK-01': 'Phrase Builder', 'SPEAK-02': 'Response Builder', 'LISTEN-01': 'Listening Choice', 'LISTEN-02': 'Listen & Match',
    'READ-01': 'Reading Flash', 'READ-02': 'Detail Hunter', 'MIX-01': 'Mini Challenge', 'MIX-02': 'Survival Mission',
  };
  // La dificultad cambia la tarea, no la cantidad: reconocer → completar → decidir → producir.
  const TAREAS = {
    'VOCAB-01': { B1: 'Elegí el significado', B2: 'Del inglés al español y al revés', I1: 'Elegí y escribí la palabra', I2: 'Escribí la palabra en inglés' },
    'VOCAB-02': { B1: 'Uní cada palabra con su significado', B2: 'Uní cada palabra con su significado', I1: 'Uní cada palabra con su significado', I2: 'Uní cada palabra con su significado' },
    'GRAM-01': { B1: 'Elegí la oración correcta', B2: 'Elegí la oración correcta', I1: 'Elegí la oración correcta', I2: 'Corregí la palabra que está mal' },
    'GRAM-02': { B1: 'Armá la oración', B2: 'Armá la oración', I1: 'Armá la oración: sobra una ficha', I2: 'Armá la oración: sobra una ficha' },
    'SPEAK-01': { B1: 'Armá la frase y decila', B2: 'Armá la frase y decila', I1: 'Armá la frase y decila: sobra una ficha', I2: 'Armá la frase y decila: sobra una ficha' },
    'SPEAK-02': { B1: 'Elegí qué decir en cada situación', B2: 'Hacé un papel y completá la frase', I1: 'Hacé un papel y decidí qué decir', I2: 'Hacé un papel y elegí según la intención' },
    'LISTEN-01': { B1: 'Escuchá el diálogo y respondé', B2: 'Escuchá la conversación y respondé', I1: 'Escuchá la conversación y respondé', I2: 'Escuchá, entendé la intención y respondé' },
    'LISTEN-02': { B1: 'Escuchá y uní la respuesta', B2: 'Escuchá y uní el significado', I1: 'Escuchá y uní la intención', I2: 'Oído fino: elegí lo que dijo exactamente' },
    'READ-01': { B1: 'Leé y respondé', B2: 'Leé, tapá y recordá', I1: 'Leé el chat y ubicá quién lo dijo', I2: 'Leé, tapá y escribí' },
    'READ-02': { B1: 'Leé, tapá y recordá el detalle', B2: 'Encontrá la palabra que está mal', I1: 'Encontrá la palabra que está mal', I2: 'Encontrá la palabra que está mal' },
    'MIX-01': { B1: 'Un poco de todo', B2: 'Un poco de todo', I1: 'Un poco de todo', I2: 'Un poco de todo' },
    'MIX-02': { B1: 'Resolvé la misión', B2: 'Resolvé la misión', I1: 'Resolvé la misión y escribí tu respuesta', I2: 'Resolvé la misión y escribí tu opinión' },
  };
  const NOMBRES = ['Ana', 'Luis', 'Sofía', 'Marco', 'Elena'];

  // ── Texto ────────────────────────────────────────────────────────────────
  const limpio = s => String(s == null ? '' : s).replace(/[’‘`´]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
  const clave = s => limpio(s).toLowerCase()
    .replace(/\b([ap])\.\s?m\b\.?/g, '$1m')
    .replace(/[.,!?¿¡;:"()]/g, ' ').replace(/\s+/g, ' ').trim();
  const CONTRACCIONES = [
    [/\bcan't\b|\bcannot\b/g, 'can not'], [/\bwon't\b/g, 'will not'], [/n't\b/g, ' not'], [/\bi'm\b/g, 'i am'],
    [/'re\b/g, ' are'], [/'ve\b/g, ' have'], [/'ll\b/g, ' will'], [/\blet's\b/g, 'let us'],
    [/\b(it|he|she|that|what|where|who|how|there|here)'s\b/g, '$1 is'],
  ];
  const formaLarga = s => CONTRACCIONES.reduce((t, [de, a]) => t.replace(de, a), clave(s)).replace(/\s+/g, ' ').trim();
  const igual = (a, b) => clave(a) === clave(b) || formaLarga(a) === formaLarga(b);

  function distancia(a, b) {
    a = clave(a); b = clave(b);
    let fila = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const nueva = [i];
      for (let j = 1; j <= b.length; j++) nueva[j] = Math.min(fila[j] + 1, nueva[j - 1] + 1, fila[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      fila = nueva;
    }
    return fila[b.length];
  }

  // 'bien' · 'casi' (una letra de diferencia: se deja corregir sin contar error) · 'mal'
  function revisarEscrito(escrito, aceptadas) {
    if (!clave(escrito)) return 'vacio';
    if (aceptadas.some(a => igual(a, escrito))) return 'bien';
    const cerca = aceptadas.some(a => clave(a).length > 3 && distancia(a, escrito) === 1 && !soloCambiaGramatica(a, escrito));
    return cerca ? 'casi' : 'mal';
  }
  // «eat/eats» o «is/in» no es un dedazo: es justo lo que se practica.
  function soloCambiaGramatica(a, b) {
    const x = clave(a).split(' '), y = clave(b).split(' ');
    if (x.length !== y.length) return true;
    const i = x.findIndex((p, k) => p !== y[k]);
    return i < 0 || x[i].length <= 3 || x[i] + 's' === y[i] || y[i] + 's' === x[i] || x[i] + 'd' === y[i] || y[i] + 'd' === x[i];
  }

  function barajar(lista, azar) {
    const a = lista.slice(), r = azar || Math.random;
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function unicos(lista, por) {
    const vistos = new Set();
    return lista.filter(x => { const k = clave(por ? por(x) : x); if (!k || vistos.has(k)) return false; vistos.add(k); return true; });
  }

  // «How much is it?» → palabras sueltas + el signo final, que queda fijo a la vista.
  function partir(oracion) {
    const t = limpio(oracion);
    const m = /[AP]\.M\.$/i.test(t) ? null : t.match(/^(.*?)([.?!]+)$/);
    return { palabras: (m ? m[1] : t).split(' ').filter(Boolean), cierre: m ? m[2] : '' };
  }
  // Única palabra que cambia entre la versión correcta y una equivocada.
  function unaDiferencia(bien, mal) {
    const a = partir(bien).palabras, b = partir(mal).palabras;
    if (a.length !== b.length) return null;
    const dif = a.map((p, i) => i).filter(i => clave(a[i]) !== clave(b[i]));
    return dif.length === 1 ? { i: dif[0], bien: a[dif[0]], mal: b[dif[0]], palabrasMal: b } : null;
  }

  function explicacion(texto) {
    let t = limpio(texto);
    if (/\b(opci[oó]n|frase|respuesta|alternativa)\s+[A-D]\b/i.test(t)) return '';
    if (/^(respuesta sugerida|frase modelo|estructura objetivo|respuesta de pr[aá]ctica)\b/i.test(t)) return '';
    if (/^[^']+' (significa|quiere decir)/.test(t)) t = "'" + t;
    return t;
  }

  // Oraciones que el banco da por buenas y están mal escritas: no se enseñan hasta que se corrijan en la hoja.
  const MAL_ESCRITA = /\b(we|they|you) was\b|\bsupports we\b|^would we mind\b|^we need to have my\b|\?\s*please\.$/i;
  const consignaUtil = t => /^(elige|eleg[ií]|escoge|escog[eé]|selecciona)\b.*\b(oraci[oó]n|pregunta|opci[oó]n|respuesta) (correcta|natural)\.?$/i.test(limpio(t)) || limpio(t).length > 60 ? '' : limpio(t);

  // ── Material de la unidad ────────────────────────────────────────────────
  const valor = (o, k) => limpio(o[k] != null ? o[k] : o[k.toUpperCase()]);
  const plantillaDe = it => valor(it, 'template_id').replace('_', '-').toUpperCase();
  const LETRAS = { A: 'option_a', B: 'option_b', C: 'option_c', D: 'option_d' };

  function opcionesDe(it) {
    const letra = valor(it, 'correct_option').toUpperCase();
    const correcta = valor(it, LETRAS[letra] || 'option_a');
    const malas = unicos(Object.keys(LETRAS).filter(k => k !== (LETRAS[letra] ? letra : 'A')).map(k => valor(it, LETRAS[k])))
      .filter(t => t && clave(t) !== clave(correcta));
    return { correcta, malas };
  }

  function material(pack) {
    const items = (pack && pack.items || []).filter(Boolean);
    const de = t => items.filter(it => plantillaDe(it) === t);
    const palabraSimple = p => p.en && p.es && clave(p.en) !== clave(p.es); // «color = color» no enseña nada
    const sprint = unicos(de('VOCAB-01').map(it => ({ en: valor(it, 'stem'), es: opcionesDe(it).correcta })).filter(palabraSimple), p => p.en);
    const match = unicos(de('VOCAB-02').map(it => ({ en: valor(it, 'match_left'), es: valor(it, 'match_right') })).filter(palabraSimple), p => p.en);
    const gramatica = unicos(de('GRAM-01').map(it => {
      const o = opcionesDe(it);
      return { en: o.correcta, malas: o.malas, funcion: consignaUtil(valor(it, 'prompt_es')) || consignaUtil(valor(it, 'stem')), explica: explicacion(valor(it, 'explanation_es')) };
    }).filter(o => o.en && !MAL_ESCRITA.test(o.en)), o => o.en);
    let frases = (pack && pack.frases || []).map(f => ({
      en: limpio(f.en), situacion: limpio(f.situacion), proposito: limpio(f.proposito),
      validas: unicos([f.en].concat(f.validas || [])).filter(t => !MAL_ESCRITA.test(t)), malas: unicos(f.malas || []),
    })).filter(f => f.en && !MAL_ESCRITA.test(f.en));
    if (!frases.length) frases = de('SPEAK-01').map(it => ({
      en: valor(it, 'correct_sentence'), situacion: (valor(it, 'prompt_es').match(/^Situaci[oó]n:\s*([^.]+)\./i) || [])[1] || '',
      proposito: valor(it, 'stem'), validas: [valor(it, 'correct_sentence')], malas: [],
    })).filter(f => f.en && !MAL_ESCRITA.test(f.en));
    frases = unicos(frases, f => f.en).map(f => {
      const buenas = new Set(f.validas.map(clave));
      const consigna = !f.proposito || /^usar la frase/i.test(f.proposito) || clave(f.proposito).includes(clave(f.en)) ? '' : f.proposito.replace(/\.$/, '');
      return { ...f, proposito: consigna, situacion: consigna ? f.situacion : '', malas: f.malas.filter(m => !buenas.has(clave(m)) && esErrorReal(m, f.en)) };
    });
    // Una versión «mala» de una frase nunca puede ser una oración buena de la misma unidad.
    const buenasUnidad = new Set([].concat(...frases.map(f => f.validas), gramatica.map(g => g.en)).map(clave));
    frases.forEach(f => { f.malas = f.malas.filter(m => !buenasUnidad.has(clave(m))); });
    gramatica.forEach(g => { g.malas = g.malas.filter(m => !buenasUnidad.has(clave(m))); });
    return {
      unidad: limpio(pack && pack.unidad), dialogos: (pack && pack.dialogos || []).map(conversacion), escribir: pack && pack.escribir || null,
      nivel: limpio(pack && pack.nivel) || valor(items[0] || {}, 'level_id') || 'B1',
      items, de, sprint, match, palabras: unicos(sprint.concat(match), p => p.en), gramatica, frases,
      otras: (pack && pack.otras || []).map(f => ({ en: limpio(f.en), proposito: limpio(f.proposito) })).filter(f => f.en && !MAL_ESCRITA.test(f.en)),
      oraciones: unicos(frases.map(f => ({ en: f.en, pista: f.proposito || f.situacion, malas: f.malas, explica: '' }))
        .concat(gramatica.map(g => ({ en: g.en, pista: g.funcion, malas: g.malas, explica: g.explica }))), o => o.en),
    };
  }
  // «Ana: Hi!» → quién habla, qué dice y qué voz le toca (0 = habla primero, 1 = la otra persona).
  function conversacion(x) {
    const quienes = [];
    const lineas = x.d.map(l => {
      const i = l.indexOf(':'), quien = limpio(l.slice(0, i));
      if (!quienes.includes(quien)) quienes.push(quien);
      return { quien, t: limpio(l.slice(i + 1)), voz: quienes.indexOf(quien) };
    });
    return { lineas, preguntas: x.q.map(q => q.map(limpio)), sinPapel: x.sp || [] };
  }
  // Descarta los distractores que son solo palabras revueltas («wallet my lost I»): nadie se equivoca así.
  function esErrorReal(mala, buena) {
    if (!/^[A-Z]/.test(limpio(mala))) return false;
    const a = clave(buena).split(' '), b = clave(mala).split(' ');
    if (!b.every(w => a.includes(w))) return true;
    let fila = new Array(b.length + 1).fill(0); // palabras que siguen en su orden
    a.forEach(w => { const n = [0]; b.forEach((x, j) => { n[j + 1] = w === x ? fila[j] + 1 : Math.max(fila[j + 1], n[j]); }); fila = n; });
    return fila[b.length] >= b.length - 1;
  }

  // ── Preguntas ────────────────────────────────────────────────────────────
  const elegir = (q, buena, malas, azar) => {
    const m = unicos(malas, x => x.t).filter(x => clave(x.t) !== clave(buena)).slice(0, 3);
    return { tipo: 'elegir', ...q, correcta: buena, opciones: barajar([{ t: buena, ok: true }].concat(m.map(x => ({ t: x.t, ok: false, nota: x.nota || '' }))), azar) };
  };

  function pPalabraElegir(m, p, alReves, azar) {
    const resto = barajar(m.palabras.filter(x => clave(x.en) !== clave(p.en) && clave(x.es) !== clave(p.es)), azar);
    return elegir({
      consigna: alReves ? '¿Cómo se dice en inglés?' : '¿Qué significa?', enunciado: alReves ? p.es : p.en, idioma: alReves ? 'es' : 'en',
      audio: alReves ? null : p.en, audioAlFinal: p.en, explica: '«' + p.en + '» significa «' + p.es + '».',
    }, alReves ? p.en : p.es, resto.map(x => ({ t: alReves ? x.en : x.es, nota: '«' + x.en + '» significa «' + x.es + '».' })), azar);
  }
  function pPalabraEscribir(m, p) {
    const molde = p.en.split(' ').map(w => w[0] + w.slice(1).replace(/[A-Za-z]/g, ' _')).join('   ');
    return {
      tipo: 'escribir', consigna: 'Escribila en inglés', enunciado: p.es, idioma: 'es', molde, correcta: p.en, audioAlFinal: p.en,
      aceptadas: m.palabras.filter(x => clave(x.es) === clave(p.es)).map(x => x.en), explica: '«' + p.en + '» significa «' + p.es + '».',
    };
  }
  function pGramatica(m, g, azar) {
    return elegir({ consigna: 'Elegí la oración correcta', enunciado: g.funcion, idioma: 'es', audioAlFinal: g.en, explica: g.explica, comparar: true },
      g.en, barajar(g.malas, azar).map(t => ({ t })), azar);
  }
  const conUnaDiferencia = g => g.malas.map(t => unaDiferencia(g.en, t)).filter(Boolean);
  // «Hace falta que haya un solo arreglo posible»: con sujeto y verbo que no calzan, cualquiera de los dos sirve.
  const CONCORDANCIA = [['is', 'are', 'am'], ['was', 'were'], ['has', 'have'], ['do', 'does']];
  function esConcordancia(a, b) {
    a = clave(a); b = clave(b);
    return a + 's' === b || b + 's' === a || a + 'es' === b || b + 'es' === a || CONCORDANCIA.some(g => g.includes(a) && g.includes(b));
  }
  const NO_SUJETO = /^(you|she|they|this|that|these|those|the|his|her|our|their|your|how|what|where|when|who|why|which|and|but|not|there|here|much|many|can|could|should|would|might|will|may|must|usually|often|always|never|also|really|did|does|has|have|had|are|was|were)$/;
  function pTocar(g, azar) {
    const d = barajar(conUnaDiferencia(g), azar)[0];
    if (!d) return null;
    const aceptadas = [d.i];
    const antes = clave(d.palabrasMal[d.i - 1]);
    if (esConcordancia(d.bien, d.mal) && /^[a-z]{3,}$/.test(antes) && !NO_SUJETO.test(antes)) aceptadas.push(d.i - 1);
    return {
      tipo: 'tocar', consigna: 'Una palabra está mal. Tocala.', enunciado: g.funcion || g.pista || '', idioma: 'es', palabras: d.palabrasMal, cierre: partir(g.en).cierre,
      aceptadas, cambio: { mal: d.mal, bien: d.bien }, correcta: g.en, audioAlFinal: g.en, explica: g.explica || '',
    };
  }
  function pCorregir(g, azar) {
    const d = barajar(conUnaDiferencia(g), azar)[0];
    if (!d) return null;
    const { cierre } = partir(g.en);
    return {
      tipo: 'escribir', consigna: 'Escribí la palabra correcta', enunciado: g.funcion, idioma: 'es', antes: d.palabrasMal.slice(0, d.i).join(' '), tachada: d.mal.replace(/,$/, ''), pegado: /,$/.test(d.bien),
      despues: (/,$/.test(d.bien) ? ', ' : '') + d.palabrasMal.slice(d.i + 1).join(' ') + cierre, respuesta: d.bien.replace(/,$/, ''), aceptadas: [d.bien], correcta: g.en, audioAlFinal: g.en, explica: g.explica,
    };
  }
  function pHueco(g, azar) {
    const difs = conUnaDiferencia(g);
    const porLugar = {};
    difs.forEach(d => { (porLugar[d.i] = porLugar[d.i] || []).push(d.mal); });
    const lugar = Object.keys(porLugar).sort((a, b) => porLugar[b].length - porLugar[a].length)[0];
    if (lugar === undefined) return null;
    const { palabras, cierre } = partir(g.en), i = Number(lugar);
    return elegir({
      consigna: 'Completá la frase', enunciado: g.funcion || g.pista || '', idioma: 'es', antes: palabras.slice(0, i).join(' '), hueco: true,
      despues: palabras.slice(i + 1).join(' ') + cierre, audioAlFinal: g.en, explica: g.explica || '', oracion: g.en,
    }, palabras[i], porLugar[lugar].map(t => ({ t })), azar);
  }
  function pOrden(o, opciones, azar) {
    const { palabras, cierre } = partir(o.en);
    if (/[.?!]$/.test(palabras.slice(0, -1).filter(w => !/^[AP]\.M\.$/i.test(w)).find(w => /[.?!]$/.test(w)) || '') || palabras.length < 3) return null; // dos oraciones juntas no se ordenan
    const fichas = palabras.map((t, i) => ({ id: 'p' + i, t }));
    if (opciones && opciones.sobra) {
      const d = barajar((o.malas || []).map(t => unaDiferencia(o.en, t)).filter(Boolean), azar).find(x => !palabras.some(p => clave(p) === clave(x.mal)));
      if (d) fichas.push({ id: 'x', t: d.mal.replace(/,$/, ''), sobra: true });
    }
    let mezcla = barajar(fichas, azar);
    const yaEsta = f => f.filter(x => !x.sobra).map(x => clave(x.t)).join(' ') === palabras.map(clave).join(' ');
    for (let n = 0; n < 20 && yaEsta(mezcla); n++) mezcla = barajar(fichas, azar);
    if (yaEsta(mezcla)) mezcla = mezcla.reverse();
    return {
      tipo: 'ordenar', consigna: fichas.some(f => f.sobra) ? 'Armá la oración. Sobra una ficha.' : 'Armá la oración', enunciado: o.pista || '', idioma: 'es',
      fichas: mezcla, cuantas: palabras.length, sobra: fichas.some(f => f.sobra), cierre, correcta: o.en, audioAlFinal: o.en, decir: !!(opciones && opciones.decir), explica: o.explica || '',
    };
  }

  function voces(texto) {
    const t = limpio(texto), partes = [];
    const re = /(?:^|\s)([A-Z][a-z]*):\s*/g;
    let m, ultimo = null, desde = 0;
    while ((m = re.exec(t))) { if (ultimo) partes.push({ quien: ultimo, t: t.slice(desde, m.index).trim() }); ultimo = m[1]; desde = re.lastIndex; }
    if (!ultimo) return [{ quien: '', t }];
    partes.push({ quien: ultimo, t: t.slice(desde).trim() });
    return partes.filter(p => p.t);
  }
  // El banco pregunta «¿De dónde es B?»: quien solo escucha no sabe quién es B, pero sí quién habló de segundo.
  const PERSONA = { A: 'la primera persona', B: 'la segunda persona' };
  const nombrar = t => t.replace(/(¿?)\b([AB])\b(?!\.M|\s+(?:qu[ié]|d[óo]nde|cu[áa]))/g, (todo, abre, x, i) => abre + (abre || !i ? PERSONA[x].replace('l', 'L') : PERSONA[x]));
  // Pregunta tal como viene en el banco, ya mezclada y sin opciones repetidas.
  function pBanco(it, azar) {
    const o = opcionesDe(it), texto = valor(it, 'mini_text_or_dialogue'), esDialogo = valor(it, 'item_type').toUpperCase() === 'DIALOGUE_MCQ';
    const enunciado = (esDialogo ? nombrar : limpio)(valor(it, 'stem') || valor(it, 'prompt_es')), explica = explicacion(valor(it, 'explanation_es'));
    return elegir({
      consigna: esDialogo ? 'Escuchá y respondé' : texto ? 'Leé y respondé' : 'Elegí la mejor respuesta', enunciado, idioma: 'es',
      dialogo: esDialogo && texto ? voces(texto) : null, texto: !esDialogo && texto ? texto : '', textoOculto: esDialogo && !!texto,
      audio: esDialogo && texto ? voces(texto) : null, explica: esDialogo ? explica.replace(/^[AB](?= )/, nombrar) : explica,
    }, o.correcta, o.malas.map(t => ({ t })), azar);
  }
  function pDialogo(d, k, azar) {
    const [pregunta, buena, ...malas] = d.preguntas[k];
    return elegir({ consigna: 'Escuchá y respondé', enunciado: pregunta, idioma: 'en', dialogo: d.lineas, audio: d.lineas, explica: '' }, buena, malas.map(t => ({ t })), azar);
  }
  // Hacer un papel: se oye a la otra persona y se elige qué contestar. Las otras opciones son respuestas de otras conversaciones;
  // si la pregunta es de sí o no, ninguna otra arranca con «Yes» o «No», para que solo una calce.
  const ARRANQUE = /^(yes|yeah|no|not|sure|of course|thanks|thank you|great|really|ok|oh|well|probably|almost|i'm sorry|sorry)\b/i;
  const DE_SI_O_NO = /(^|[.!?,] )(am|is|are|isn't|aren't|was|were|do|does|did|didn't|doesn't|have|has|can|could|would|will|may|should|even|but)\b[^.!?]*\?"?$|, right\?$/i;
  const largoDe = t => t.split(' ').length;
  const respuestas = d => d.lineas.map((l, i) => i).filter(i => i && !d.sinPapel.includes(i) && /\?"?$/.test(d.lineas[i - 1].t) && largoDe(d.lineas[i].t) >= 4 && !/\?"?$/.test(d.lineas[i].t));
  function pPapel(m, d, i, azar) {
    const l = d.lineas[i], desde = Math.max(0, i - 3), arranca = ARRANQUE.test(l.t) || DE_SI_O_NO.test(d.lineas[i - 1].t), ajenas = [], relleno = [];
    m.dialogos.filter(x => x !== d).forEach(x => {
      const r = respuestas(x);
      x.lineas.forEach((y, k) => { if (largoDe(y.t) >= 4 && !/\?"?$/.test(y.t) && !(arranca && ARRANQUE.test(y.t))) (r.includes(k) ? ajenas : relleno).push(y.t); });
    });
    const sigue = d.lineas[i + 1];
    return elegir({
      consigna: 'Te toca hablar: elegí qué contestar', enunciado: '', papel: true, decir: true, audio: d.lineas.slice(desde, i), audioAlFinal: [l], explica: '',
      dialogo: d.lineas.slice(desde, i).concat({ quien: l.quien, voz: l.voz, t: '…', turno: true }, sigue ? [sigue] : []),
    }, l.t, barajar(ajenas, azar).concat(barajar(relleno, azar)).map(t => ({ t })), azar);
  }
  // Escritura abierta: no hay una sola respuesta, así que se revisa que esté completa y se compara con un ejemplo.
  const palabrasEscritas = t => limpio(t).split(' ').filter(w => /[a-z]/i.test(w)).length;
  const usadas = (q, t) => q.usar.map(x => x.split(' / ').some(y => (' ' + formaLarga(t) + ' ').includes(' ' + formaLarga(y) + ' ')));
  function pAbierta(m) {
    const e = m.escribir;
    return e ? { tipo: 'abierta', consigna: 'Escribí tu respuesta en inglés', enunciado: e.tema, idioma: 'es', usar: e.usar.map(limpio), minimo: m.nivel === 'I2' ? 30 : 15, correcta: limpio(e.ejemplo), explica: '' } : null;
  }
  const parecido = (a, b) => { const x = new Set(clave(a).split(' ')); return clave(b).split(' ').filter(w => x.has(w)).length; };
  function pOir(m, o, azar) {
    const resto = barajar(m.oraciones.filter(x => clave(x.en) !== clave(o.en)), azar).sort((a, b) => parecido(o.en, b.en) - parecido(o.en, a.en));
    return elegir({ consigna: 'Escuchá y elegí lo que oíste', enunciado: '', audio: o.en, soloAudio: true, textoAudio: o.en, explica: '', comparar: true }, o.en, resto.map(x => ({ t: x.en })), azar);
  }
  function pOidoFino(m, o, azar) {
    const cerca = barajar(o.malas, azar);
    const relleno = barajar(m.oraciones.filter(x => clave(x.en) !== clave(o.en)), azar).map(x => x.en);
    return elegir({ consigna: 'Elegí lo que dijo exactamente', enunciado: '', audio: o.en, soloAudio: true, textoAudio: o.en, explica: o.explica || '', comparar: true }, o.en, cerca.concat(relleno).map(t => ({ t })), azar);
  }
  const VACIAS = /^(a|an|the|i|you|he|she|it|we|they|my|your|his|her|our|their|is|are|am|was|were|be|to|of|in|on|at|and|or|but|do|does|did|have|has|had|not|me|him|them|us|for|with|so|if|by|as|that|this)$/i;
  function palabraClave(oracion, m, azar) {
    const { palabras } = partir(oracion);
    const sirve = palabras.map((w, i) => i).filter(i => /^[A-Za-z]{3,}[,]?$/.test(palabras[i]) && !VACIAS.test(clave(palabras[i])) && !(i > 0 && /^[A-Z]/.test(palabras[i])));
    const del = sirve.filter(i => m.palabras.some(p => clave(p.en) === clave(palabras[i])));
    const lista = del.length ? del : sirve;
    return lista.length ? barajar(lista, azar)[0] : palabras.length - 1;
  }
  function pDictadoHueco(m, o, azar) {
    const { palabras, cierre } = partir(o.en), i = palabraClave(o.en, m, azar);
    return {
      tipo: 'escribir', consigna: 'Escuchá y escribí la palabra que falta', enunciado: '', audio: o.en, soloAudio: true, textoAudio: o.en, antes: palabras.slice(0, i).join(' '), hueco: true,
      despues: palabras.slice(i + 1).join(' ') + cierre, respuesta: palabras[i].replace(/,$/, ''), aceptadas: [palabras[i]], correcta: o.en, audioAlFinal: o.en, explica: '',
    };
  }
  const pDictado = o => ({ tipo: 'escribir', largo: true, consigna: 'Escuchá y escribí la oración', enunciado: '', audio: o.en, soloAudio: true, textoAudio: o.en, aceptadas: [o.en], correcta: o.en, audioAlFinal: o.en, explica: '' });

  // Leer, tapar y recordar: solo vale lo que decía el texto, así que nunca hay dos respuestas buenas.
  function pMemoria(m, texto, ajenas, escribir, azar) {
    const palabras = limpio(texto).split(' ');
    const sirve = palabras.map((w, i) => i).filter(i => /^[A-Za-z]{3,}[.,?!]?$/.test(palabras[i]) && !VACIAS.test(clave(palabras[i])) && palabras.filter(w => clave(w) === clave(palabras[i])).length === 1);
    if (!sirve.length) return null;
    const delTema = sirve.filter(i => m.palabras.some(p => clave(p.en) === clave(palabras[i])));
    const i = barajar(delTema.length ? delTema : sirve, azar)[0];
    const buena = palabras[i].replace(/[.,?!]+$/, ''), signo = palabras[i].slice(buena.length);
    const base = {
      consigna: 'Leé, tapá y recordá', enunciado: '¿Qué palabra falta?', idioma: 'es', texto: limpio(texto), tapar: true, hueco: true, antes: palabras.slice(0, i).join(' '),
      despues: (signo + ' ' + palabras.slice(i + 1).join(' ')).trim(), pegado: !!signo, audioAlFinal: limpio(texto), oracion: limpio(texto), explica: '',
    };
    if (escribir) return { tipo: 'escribir', ...base, consigna: 'Leé, tapá y escribí', respuesta: buena, aceptadas: [buena], correcta: limpio(texto) };
    const enTexto = new Set(palabras.map(clave));
    const mayus = /^[A-Z]/.test(buena), forma = w => mayus ? w.charAt(0).toUpperCase() + w.slice(1) : w;
    const otras = unicos(ajenas.filter(w => !enTexto.has(clave(w)) && (mayus || /^[a-z]/.test(w))));
    return elegir(base, buena, barajar(otras, azar).map(w => ({ t: forma(w) })), azar);
  }
  const palabrasDe = textos => unicos([].concat(...textos.map(t => limpio(t).split(' ').map(w => w.replace(/[.,?!]+$/, '')).filter(w => /^[A-Za-z]{3,}$/.test(w) && !VACIAS.test(w)))));

  function pSituacion(m, f, azar) {
    const ajenas = barajar(m.frases.filter(x => clave(x.proposito) !== clave(f.proposito)), azar).map(x => x.en);
    const deOtras = barajar(m.otras.filter(x => clave(x.proposito) !== clave(f.proposito)), azar).map(x => x.en);
    const validas = new Set(f.validas.map(clave));
    const errores = m.nivel === 'B1' ? f.malas.slice(0, 2) : [];
    const malas = errores.concat(ajenas, deOtras).filter(t => !validas.has(clave(t)));
    const buena = m.nivel === 'I2' ? f.en : barajar(f.validas, azar)[0];
    return elegir({
      consigna: f.situacion && m.nivel !== 'I2' ? 'Situación: ' + f.situacion : '¿Qué frase usás?', enunciado: f.proposito.charAt(0).toUpperCase() + f.proposito.slice(1), objetivo: true, idioma: 'es', audioAlFinal: buena, explica: '', comparar: m.nivel === 'B1',
      tambien: f.validas.filter(t => clave(t) !== clave(buena)).slice(0, 2),
    }, buena, malas.map(t => ({ t })), azar);
  }
  function pIntencion(m, g, azar) {
    return elegir({ consigna: '¿Qué frase usás?', enunciado: g.funcion, idioma: 'en', audioAlFinal: g.en, explica: g.explica }, g.en,
      barajar(m.otras, azar).map(x => ({ t: x.en })), azar);
  }
  function chat(m, azar) {
    const fs = unicos(barajar(m.frases.filter(f => /^[a-záéíóú]+(ar|er|ir)\b/i.test(f.proposito)), azar), f => f.proposito).slice(0, 5);
    if (fs.length < 4) return [];
    const quien = barajar(NOMBRES, azar);
    const mensajes = fs.map((f, i) => ({ quien: quien[i], t: f.en }));
    return barajar(fs.map((f, i) => elegir({
      consigna: 'Leé el chat', enunciado: '¿Quién escribió para ' + f.proposito + '?', idioma: 'es', mensajes, explica: quien[i] + ': «' + f.en + '»', audioAlFinal: f.en,
    }, quien[i], quien.filter(q => q !== quien[i]).map(t => ({ t })), azar)), azar);
  }

  // ── Armado de cada ejercicio ─────────────────────────────────────────────
  // Toma en orden lo que sirva hasta juntar n, sin repetir la misma pregunta.
  function juntar(n, ...fuentes) {
    const sale = [], vistos = new Set();
    for (const fuente of fuentes) for (const hacer of fuente) {
      if (sale.length >= n) return sale;
      const q = hacer();
      if (!q || (q.tipo === 'elegir' && q.opciones.length < 3 && !q.hueco) || (q.tipo === 'elegir' && q.opciones.length < 2)) continue;
      const k = q.tipo + '|' + clave(q.correcta) + '|' + clave(q.enunciado) + '|' + clave(q.antes);
      if (vistos.has(k)) continue;
      vistos.add(k); sale.push(q);
    }
    return sale;
  }
  const parear = (tituloIzq, tituloDer, pares, extra) => ({ tipo: 'parear', tituloIzq, tituloDer, pares: pares.slice(0, 5).map((p, i) => ({ id: 'k' + i, izq: p.izq, der: p.der })), ...(extra || {}) });

  function pasos(m, plantilla, azar) {
    const N = m.nivel, b = lista => barajar(lista, azar);
    const banco = t => b(m.de(t)).map(it => () => pBanco(it, azar));
    const orac = b(m.oraciones), gram = b(m.gramatica), fr = b(m.frases);
    const cortas = orac.filter(o => partir(o.en).palabras.length <= 9);
    const conError = b(m.gramatica.concat(m.frases.map(f => ({ en: f.en, malas: f.malas, funcion: f.proposito, explica: '' }))));
    const fabrica = {
      gramatica: gram.map(g => () => pGramatica(m, g, azar)),
      orden: extra => orac.map(o => () => pOrden(o, extra, azar)),
      hueco: conError.map(g => () => pHueco(g, azar)),
      tocar: conError.map(g => () => pTocar(g, azar)),
      situacion: fr.filter(f => f.proposito).map(f => () => pSituacion(m, f, azar)),
      oir: orac.map(o => () => pOir(m, o, azar)),
      escribirPalabra: b(m.palabras).map(p => () => pPalabraEscribir(m, p)),
      elegirPalabra: alReves => b(m.palabras).map(p => () => pPalabraElegir(m, p, alReves, azar)),
      dictadoHueco: orac.map(o => () => pDictadoHueco(m, o, azar)),
      dictado: cortas.concat(orac.filter(o => !cortas.includes(o))).map(o => () => pDictado(o)),
      memoria: escribir => {
        const textos = N === 'B1' ? b(m.de('READ-01')).map(it => valor(it, 'mini_text_or_dialogue')).filter(Boolean) : orac.map((o, i) => [o.en, (orac[(i + 1) % orac.length] || o).en].join(' '));
        const ajenas = palabrasDe(textos).concat(m.palabras.map(p => p.en).filter(w => !w.includes(' ')));
        return textos.map(t => () => pMemoria(m, t, ajenas, escribir, azar));
      },
    };
    const charlas = b(m.dialogos), hayCharlas = N !== 'B1' && charlas.length > 1;
    const preguntasDe = ds => [].concat(...ds.map(d => d.preguntas.map((_, k) => () => pDialogo(d, k, azar))));
    const papeles = hayCharlas ? b([].concat(...charlas.map(d => respuestas(d).map(i => () => pPapel(m, d, i, azar))))).slice(0, 3) : [];
    const uno = fuente => juntar(1, fuente);
    const varios = (n, ...f) => juntar(n, ...f);
    const cola = [...fabrica.orden({}), ...fabrica.elegirPalabra(false)];

    switch (plantilla) {
      case 'VOCAB-01': {
        const ps = b(m.sprint.length >= 5 ? m.sprint : m.palabras).slice(0, 5);
        const escritas = { B1: 0, B2: 0, I1: 3, I2: 5 }[N], alReves = { B1: 0, B2: 3, I1: 5, I2: 5 }[N];
        return ps.map((p, i) => i >= ps.length - escritas ? pPalabraEscribir(m, p) : pPalabraElegir(m, p, i >= ps.length - alReves, azar));
      }
      case 'VOCAB-02': return parear('Inglés', 'Español', b(m.match.length >= 5 ? m.match : m.palabras).map(p => ({ izq: p.en, der: p.es })));
      case 'GRAM-01': return N === 'I2' ? varios(5, gram.map(g => () => pCorregir(g, azar) || pGramatica(m, g, azar)), fabrica.gramatica) : varios(5, fabrica.gramatica, fabrica.hueco, cola);
      case 'GRAM-02': return varios(5, gram.map(g => () => pOrden({ en: g.en, pista: g.funcion, malas: g.malas, explica: g.explica }, { sobra: N[0] === 'I' }, azar)), fabrica.orden({}));
      case 'SPEAK-01': return varios(5, fr.map(f => () => pOrden({ en: f.en, pista: f.proposito || f.situacion, malas: f.malas }, { sobra: N[0] === 'I', decir: true }, azar)), gram.map(g => () => pOrden({ en: g.en, pista: g.funcion, malas: g.malas }, { sobra: N[0] === 'I', decir: true }, azar)));
      case 'SPEAK-02':
        if (N === 'B2') return varios(5, papeles, fabrica.hueco, fabrica.gramatica);
        if (N === 'I2' && m.otras.length) return varios(5, papeles, fabrica.situacion.slice(0, papeles.length ? 1 : 3), gram.map(g => () => pIntencion(m, g, azar)));
        return varios(5, papeles, fabrica.situacion, fabrica.gramatica, banco('SPEAK-02'));
      case 'LISTEN-01':
        // Dos conversaciones con dos preguntas cada una, y una oración suelta para afinar el oído.
        if (hayCharlas) return varios(5, preguntasDe(charlas.slice(0, 2)), N === 'B2' ? fabrica.oir : N === 'I1' ? fabrica.dictadoHueco : fabrica.dictado);
        if (N === 'B2') return varios(5, fabrica.oir, banco('LISTEN-01'));
        if (N === 'I1') return varios(5, fabrica.dictadoHueco, banco('LISTEN-01'));
        if (N === 'I2') return varios(5, fabrica.dictado, banco('LISTEN-01'));
        return varios(5, banco('LISTEN-01'), fabrica.oir);
      case 'LISTEN-02': {
        const delBanco = unicos(m.de('LISTEN-02').map(it => ({ izq: valor(it, 'match_left'), der: valor(it, 'match_right') })), p => p.izq);
        const palabras = b(m.sprint.length >= 5 ? m.sprint : m.palabras).map(p => ({ izq: p.en, der: p.es }));
        const intencion = unicos(fr.filter(f => f.proposito), f => f.proposito).map(f => ({ izq: f.en, der: f.proposito }));
        if (N === 'I2' && gram.length) return varios(5, orac.filter(o => o.malas.length >= 2).map(o => () => pOidoFino(m, o, azar)), orac.map(o => () => pOidoFino(m, o, azar)));
        if (N === 'I1' && intencion.length >= 5) return parear('Lo que oís', 'Para qué sirve', intencion, { audio: true });
        if (N !== 'B1' && palabras.length >= 5) return parear('Lo que oís', 'Español', palabras, { audio: true });
        return parear('Lo que oís', 'Respuesta', b(delBanco.length ? delBanco : palabras), { audio: true });
      }
      case 'READ-01':
        if (N === 'B1') return varios(5, banco('READ-01'), fabrica.memoria(false));
        if (N === 'I1') return varios(5, chat(m, azar).map(q => () => q), fabrica.memoria(true), banco('READ-01'));
        return varios(5, fabrica.memoria(N === 'I2'), banco('READ-01'));
      case 'READ-02': return N === 'B1' ? varios(5, fabrica.memoria(false), banco('READ-02')) : varios(5, fabrica.tocar, fabrica.memoria(N === 'I2'), banco('READ-02'));
      case 'MIX-01': {
        const palabra = N === 'B1' ? fabrica.elegirPalabra(false) : N === 'B2' ? fabrica.elegirPalabra(true) : fabrica.escribirPalabra;
        const escucha = N === 'B1' ? banco('LISTEN-01') : hayCharlas ? b(preguntasDe(charlas)) : N === 'B2' ? fabrica.oir : N === 'I1' ? fabrica.dictadoHueco : fabrica.dictado;
        const lectura = N === 'B1' ? banco('READ-01') : fabrica.memoria(N[0] === 'I');
        const sale = [].concat(uno(palabra), uno(fabrica.gramatica), uno(escucha), uno(fabrica.orden({ sobra: N[0] === 'I' })), uno(lectura));
        return sale.concat(varios(5, cola)).slice(0, 5);
      }
      case 'MIX-02': {
        const decidir = N === 'B2' ? fabrica.hueco : fabrica.situacion;
        const sale = [].concat(varios(2, decidir, fabrica.gramatica), uno(N === 'B1' || N === 'B2' ? fabrica.oir : N === 'I1' ? fabrica.dictadoHueco : fabrica.dictado),
          uno(fr.map(f => () => pOrden({ en: f.en, pista: f.proposito || f.situacion, malas: f.malas }, { sobra: N[0] === 'I', decir: true }, azar))),
          uno(N === 'B1' ? fabrica.memoria(false) : N === 'B2' ? fabrica.tocar : [() => pAbierta(m)].concat(N === 'I1' ? fabrica.escribirPalabra : fabrica.tocar)));
        return sale.concat(varios(5, cola)).slice(0, 5);
      }
      default: return varios(5, banco(plantilla));
    }
  }

  function armar(pack, juego, azar) {
    const plantilla = limpio(juego.plantilla).replace('_', '-').toUpperCase();
    const m = material({ ...pack, nivel: juego.nivel || pack.nivel });
    const r = pasos(m, plantilla, azar);
    const base = { id: juego.id, titulo: TITULOS[plantilla] || plantilla, tarea: tarea(plantilla, m.nivel), nivel: m.nivel };
    if (r && r.tipo === 'parear') return { ...base, clase: 'parear', tablero: r, total: r.pares.length };
    const lista = (r || []).map((q, i) => ({ ...q, id: 'q' + i }));
    return { ...base, clase: 'pasos', pasos: lista, total: lista.length };
  }
  // ── Repaso espaciado y práctica de prueba ────────────────────────────────
  // Lo fallado se guarda como pregunta completa: así el repaso no necesita volver a bajar la unidad.
  const repasables = lista => lista.filter(q => q.tipo !== 'abierta');
  function deParejas(tablero, ids, azar) {
    return tablero.pares.filter(p => ids.includes(p.id)).map(p => elegir({
      consigna: tablero.audio ? 'Escuchá y elegí lo que corresponde' : '¿Qué significa?', enunciado: tablero.audio ? '' : p.izq, idioma: 'en', audio: p.izq, soloAudio: !!tablero.audio, textoAudio: p.izq,
      audioAlFinal: p.izq, oracion: p.izq + ' → ' + p.der, explica: '',
    }, p.der, tablero.pares.filter(x => clave(x.der) !== clave(p.der)).map(x => ({ t: x.der })), azar));
  }
  function armarRepaso(guardadas, azar) {
    const lista = guardadas.map((x, i) => ({ ...remezclar(x.q, azar), id: 'q' + i, llave: x.id }));
    return { id: 'REPASO', titulo: 'Smart Review', tarea: '', nivel: (guardadas[0] || {}).nivel || 'B1', clase: 'pasos', pasos: lista, total: lista.length };
  }
  // Doce preguntas de todas las habilidades, repartidas entre las unidades que entran en la prueba. Sin ayudas hasta el final.
  const DE_PRUEBA = ['VOCAB-01', 'GRAM-01', 'LISTEN-01', 'READ-02', 'SPEAK-02', 'GRAM-02'];
  function armarPrueba(packs, azar) {
    const ms = barajar(packs, azar).map(material), lista = [], vistos = new Set(), hechos = {};
    for (let v = 0; v < 6 && lista.length < 12; v++) DE_PRUEBA.forEach((plantilla, j) => {
      if (lista.length >= 12) return;
      const m = ms[(j + v) % ms.length], k = plantilla + (j + v) % ms.length;
      const q = (hechos[k] = hechos[k] || pasos(m, plantilla, azar)).find(x => !vistos.has(clave(x.correcta) + clave(x.enunciado)));
      if (!q) return;
      vistos.add(clave(q.correcta) + clave(q.enunciado));
      lista.push({ ...q, decir: false, habilidad: plantilla.split('-')[0], unidad: m.unidad, id: 'q' + lista.length });
    });
    return { id: 'PRUEBA', titulo: 'Test Practice', tarea: '', nivel: ms[0].nivel, clase: 'pasos', simulacro: true, pasos: lista, total: lista.length };
  }

  // Juegos cortos fijos del portal gratuito, con el mismo trato que los del banco.
  function armarFijo(flujo, id, azar) {
    const base = { id, titulo: flujo.title, tarea: flujo.intro, nivel: 'B1' };
    if (flujo.kind === 'match') { const p = barajar(flujo.pairs, azar).slice(0, 6).map((x, i) => ({ id: 'k' + i, izq: x.en, der: x.es })); return { ...base, clase: 'parear', tablero: { tipo: 'parear', tituloIzq: 'Inglés', tituloDer: 'Español', pares: p }, total: p.length }; }
    const lista = flujo.questions.map((q, i) => ({
      ...(flujo.kind === 'order' ? pOrden({ en: q.answer.join(' '), pista: q.stem, malas: [], explica: q.explain }, { decir: true }, azar)
        : elegir({ consigna: q.prompt, enunciado: q.stem, idioma: 'en', explica: q.explain }, q.options[q.correct], q.options.filter((_, k) => k !== q.correct).map(t => ({ t })), azar)), id: 'q' + i,
    }));
    return { ...base, clase: 'pasos', pasos: lista, total: lista.length };
  }

  function revisar(q, r) {
    if (q.tipo === 'elegir') return q.opciones[r] && q.opciones[r].ok ? 'bien' : 'mal';
    if (q.tipo === 'ordenar') return (r || []).map(id => clave(q.fichas.find(f => f.id === id).t)).join(' ') === partir(q.correcta).palabras.map(clave).join(' ') ? 'bien' : 'mal';
    if (q.tipo === 'tocar') return q.aceptadas.includes(r) ? 'bien' : 'mal';
    if (q.tipo === 'escribir') return revisarEscrito(r, q.aceptadas);
    if (q.tipo === 'abierta') return palabrasEscritas(r) >= q.minimo ? 'bien' : 'corto';
    return 'mal';
  }
  // En el repaso la misma pregunta vuelve con las opciones en otro orden.
  function remezclar(q, azar) {
    if (q.tipo === 'elegir') return { ...q, opciones: barajar(q.opciones, azar) };
    if (q.tipo === 'ordenar') { const f = q.fichas.slice(); return { ...q, fichas: f.slice(1).concat(f[0]).some((x, i) => x !== q.fichas[i]) ? barajarDistinto(q, azar) : f }; }
    return q;
  }
  function barajarDistinto(q, azar) {
    let f = barajar(q.fichas, azar);
    for (let n = 0; n < 20 && revisar({ ...q }, f.filter(x => !x.sobra).map(x => x.id)) === 'bien'; n++) f = barajar(q.fichas, azar);
    return f;
  }
  // Marca en la oración correcta las palabras que no estaban en la elegida: ahí está lo que falló.
  function comparar(correcta, elegida) {
    const quedan = clave(elegida).split(' ');
    return limpio(correcta).split(' ').map(t => { const i = quedan.indexOf(clave(t)); if (i >= 0) { quedan.splice(i, 1); return { t, nuevo: false }; } return { t, nuevo: true }; });
  }

  const juegoId = (unidad, plantilla) => unidad + '-' + plantilla;
  const unidadId = (nivel, n) => nivel + '-U' + String(n).padStart(2, '0');
  const tarea = (plantilla, nivel) => (TAREAS[plantilla] || {})[nivel] || '';

  // Un texto suelto se dice oración por oración: así cada oración se graba una sola vez aunque aparezca en varios textos.
  // Sin mirar hacia atrás en la expresión: los iPhone con iOS anterior a 16.4 no la entienden y no abrían el laboratorio.
  const frases = texto => {
    const t = limpio(texto), partes = [];
    let desde = 0;
    for (let i = t.indexOf(' '); i >= 0; i = t.indexOf(' ', i + 1)) {
      const antes = t.slice(0, i);
      if (!/[.!?]["']?$/.test(antes) || /\b(?:Mr|Mrs|Ms|Dr|St|[ap]\.m)\.$/.test(antes) || !/^["']?[A-Z0-9]/.test(t.slice(i + 1, i + 3))) continue;
      partes.push(t.slice(desde, i));
      desde = i + 1;
    }
    return partes.concat(t.slice(desde));
  };

  // Nombre del audio grabado de una frase: 0 = primera persona o frase suelta, 1 = segunda persona.
  const huella = (persona, texto) => {
    let a = 0xdeadbeef, b = 0x41c6ce57;
    for (const c of persona + '|' + limpio(texto)) { const n = c.codePointAt(0); a = Math.imul(a ^ n, 2654435761); b = Math.imul(b ^ n, 1597334677); }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
    b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
  };

  const api = { huella, frases, palabrasEscritas, usadas, repasables, deParejas, armarRepaso, armarPrueba, NIVELES, PLANTILLAS, ETAPAS, TITULOS, limpio, clave, igual, barajar, partir, unaDiferencia, explicacion, material, armar, armarFijo, revisar, remezclar, comparar, juegoId, unidadId, tarea };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.APMotor = api;
})(typeof window !== 'undefined' ? window : globalThis);
