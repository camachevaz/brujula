/* Brújula · Grammar — generadores de ejercicios y detección de errores
   Ejercicios de huecos (type 'txt') y opción múltiple. Las respuestas aceptan contracciones y formas completas
   (doesn't = does not). Cada ejercicio trae las respuestas equivocadas típicas y el error que significa cada una. */
(function (global) {
  'use strict';
  const { pick, shuffle, ok, bad } = global.Kit;

  /* ================= catálogo de errores ================= */
  const ERR = {
    G_S3: { t: 'Falta la -s (he, she, it)', m: 'En present simple afirmativo, con he, she, it (o una persona o cosa) el verbo lleva -s, -es o -ies: she watches, he plays, it rains.', lens: 'g-ps-tabla' },
    G_S_EXTRA: { t: 'Sobra la -s', m: 'Con I, you, we, they (o varias personas) el verbo va en forma base, sin -s: they play, I watch.', lens: 'g-ps-tabla' },
    G_SPELL_S: { t: 'Ortografía de -s, -es, -ies', m: 'Verbos en -ch, -sh, -s, -x, -o llevan -es (watches, goes). Consonante + y cambia a -ies (studies). Have → has.', lens: 'g-sps-reglas' },
    G_DO: { t: '¿do o does?', m: 'I, you, we, they usan do / don\'t. He, she, it usan does / doesn\'t.', lens: 'g-ps-pasos' },
    G_BASE: { t: 'Después de do, does o did va la forma base', m: 'La -s o el pasado ya están en el auxiliar. El verbo se queda en forma base: she doesn\'t watch (no watches), did you go (no went).', lens: 'g-ps-viaje' },
    G_CONTR: { t: 'Contracción mal escrita', m: 'El apóstrofo va donde se quitó la o de not: does not → doesn\'t; do not → don\'t; is not → isn\'t; did not → didn\'t. Y amn\'t no existe: se dice I\'m not.', lens: 'g-ps-pasos' },
    G_BE: { t: 'am, is, are / was, were', m: 'I am · he, she, it is · you, we, they are. En pasado: I, he, she, it was · you, we, they were.', lens: 'g-be-equipos' },
    G_NOBE: { t: 'Falta el verbo to be', m: 'El present continuous, el past continuous y going to necesitan am / is / are (o was / were): she is playing, they are going to play.', lens: 'g-pc-tabla' },
    G_ING: { t: 'Falta -ing', m: 'Después de am / is / are (o was / were) para una acción en progreso, el verbo lleva -ing: is watching, were eating.', lens: 'g-pc-tabla' },
    G_SPELL_ING: { t: 'Ortografía de -ing', m: 'Si termina en -e, se quita la e: make → making. Consonante-vocal-consonante corta: se dobla la última letra: run → running, swim → swimming.', lens: 'g-sping-reglas' },
    G_AUX_BE: { t: 'Con -ing el auxiliar es to be', m: 'En present continuous, past continuous y going to, el negativo y la pregunta van con am / is / are (was / were), no con do / does / did.', lens: 'g-pc-pasos' },
    G_STATIVE: { t: 'Verbo que no es de acción', m: 'Verbos como know, like, need, want, believe, own, hear, see, seem, mean y care no se usan en continuous, aunque digas now: I know (no I am knowing).', lens: 'g-st-lista' },
    G_TENSE: { t: 'Revisa qué tiempo pide la oración', m: 'Busca la palabra clave: every day / usually → present simple; now / at the moment → present continuous; tomorrow / next week → going to; yesterday / last … / ago → past simple.', lens: 'g-mix-senales' },
    G_GOING: { t: 'Después de going to va la forma base', m: 'La fórmula es am / is / are + going to + verbo base: she is going to play (no plays, played ni playing).', lens: 'g-fut-tabla' },
    G_V2: { t: 'Falta el pasado del verbo', m: 'Con yesterday, last week, ago… la oración afirmativa usa el pasado (V2): play → played, go → went.', lens: 'g-past-tabla' },
    G_IRREG: { t: 'Verbo irregular', m: 'Ese verbo no lleva -ed: tiene su propio pasado. go → went, eat → ate, see → saw, have → had. Repásalo en la lista.', lens: 'g-irr-lista' },
    G_SPELL_ED: { t: 'Ortografía de -ed', m: 'Consonante + y → -ied (study → studied). Termina en -e → solo -d (dance → danced). Consonante-vocal-consonante corta → se dobla (stop → stopped).', lens: 'g-ed-reglas' },
    G_DIDNT: { t: 'En pasado: did y didn\'t', m: 'En past simple, el negativo y la pregunta usan did / didn\'t para todos los sujetos, con el verbo en forma base: I didn\'t go, did she play?', lens: 'g-past-did' },
    G_WHEN: { t: 'Acción larga y acción corta', m: 'La acción larga (la que estaba en progreso) va en past continuous: was / were + -ing. La que la interrumpe, corta, va en past simple: I was watching TV when the phone rang.', lens: 'g-pc2-linea' },
    G_FREQ: { t: 'Lugar de la palabra de frecuencia', m: 'always, usually, normally, sometimes, never van antes del verbo (she always eats), pero después de am / is / are (he is always late).', lens: 'g-ps-freq' },
    G_ORDER: { t: 'Orden de las palabras', m: 'En preguntas, el auxiliar va primero: Does she…? Is he…? Are they going to…? En negativo, not va justo después del auxiliar.', lens: 'g-ps-pasos' },
    G_USE: { t: 'Revisa para qué se usa', m: 'going to sirve para planes y para predecir algo que ya se ve venir (evidencia). Present simple: rutinas y hechos. Present continuous: lo que pasa ahora o es temporal.', lens: 'g-fut-usos' },
    G_SUBJ: { t: 'Revisa el sujeto', m: 'Una persona (hombre) → he; (mujer) → she; una cosa o animal → it; varias → they; otra persona y yo → we.', lens: 'g-be-equipos' },
    G_NOVERB: { t: 'Falta el verbo', m: 'La etiqueta <b>verbo: …</b> junto al espacio no es parte de la oración: te dice qué verbo usar. Escríbelo tú dentro del espacio, en la forma correcta (por ejemplo: are going to <b>speak</b>).', lens: null },
    G_SPELL: { t: 'Revisa la ortografía', m: 'La estructura va bien, pero alguna palabra está mal escrita. Compárala con la respuesta correcta.', lens: null }
  };

  /* ================= verbos ================= */
  // [base, -s, -ing, pasado, irregular?]
  const V = {};
  [
    ['play', 'plays', 'playing', 'played'], ['watch', 'watches', 'watching', 'watched'], ['study', 'studies', 'studying', 'studied'],
    ['go', 'goes', 'going', 'went', 1], ['do', 'does', 'doing', 'did', 1], ['have', 'has', 'having', 'had', 1], ['eat', 'eats', 'eating', 'ate', 1],
    ['read', 'reads', 'reading', 'read', 1], ['write', 'writes', 'writing', 'wrote', 1], ['swim', 'swims', 'swimming', 'swam', 1],
    ['run', 'runs', 'running', 'ran', 1], ['dance', 'dances', 'dancing', 'danced'], ['make', 'makes', 'making', 'made', 1],
    ['take', 'takes', 'taking', 'took', 1], ['cook', 'cooks', 'cooking', 'cooked'], ['sing', 'sings', 'singing', 'sang', 1],
    ['speak', 'speaks', 'speaking', 'spoke', 1], ['sleep', 'sleeps', 'sleeping', 'slept', 1], ['drink', 'drinks', 'drinking', 'drank', 1],
    ['buy', 'buys', 'buying', 'bought', 1], ['come', 'comes', 'coming', 'came', 1], ['get', 'gets', 'getting', 'got', 1],
    ['sit', 'sits', 'sitting', 'sat', 1], ['stop', 'stops', 'stopping', 'stopped'], ['listen', 'listens', 'listening', 'listened'],
    ['try', 'tries', 'trying', 'tried'], ['fly', 'flies', 'flying', 'flew', 1], ['fix', 'fixes', 'fixing', 'fixed'],
    ['wash', 'washes', 'washing', 'washed'], ['learn', 'learns', 'learning', 'learned'], ['work', 'works', 'working', 'worked'],
    ['live', 'lives', 'living', 'lived'], ['visit', 'visits', 'visiting', 'visited'], ['carry', 'carries', 'carrying', 'carried'],
    ['cry', 'cries', 'crying', 'cried'], ['practice', 'practices', 'practicing', 'practiced'], ['win', 'wins', 'winning', 'won', 1],
    ['draw', 'draws', 'drawing', 'drew', 1], ['ride', 'rides', 'riding', 'rode', 1], ['see', 'sees', 'seeing', 'saw', 1],
    ['ring', 'rings', 'ringing', 'rang', 1], ['call', 'calls', 'calling', 'called'], ['arrive', 'arrives', 'arriving', 'arrived'],
    ['start', 'starts', 'starting', 'started'], ['wait', 'waits', 'waiting', 'waited'], ['clean', 'cleans', 'cleaning', 'cleaned'],
    ['plan', 'plans', 'planning', 'planned'], ['score', 'scores', 'scoring', 'scored'], ['begin', 'begins', 'beginning', 'began', 1],
    ['know', 'knows', 'knowing', 'knew', 1], ['like', 'likes', 'liking', 'liked'], ['need', 'needs', 'needing', 'needed'],
    ['want', 'wants', 'wanting', 'wanted'], ['believe', 'believes', 'believing', 'believed'], ['own', 'owns', 'owning', 'owned'],
    ['hear', 'hears', 'hearing', 'heard', 1], ['seem', 'seems', 'seeming', 'seemed'], ['mean', 'means', 'meaning', 'meant', 1],
    ['care', 'cares', 'caring', 'cared'], ['love', 'loves', 'loving', 'loved'], ['understand', 'understands', 'understanding', 'understood', 1],
    ['hate', 'hates', 'hating', 'hated'], ['tell', 'tells', 'telling', 'told', 1], ['find', 'finds', 'finding', 'found', 1], ['give', 'gives', 'giving', 'gave', 1]
  ].forEach(([b, s, ing, past, irr]) => { V[b] = { b, s, ing, past, irr: !!irr }; });
 const VFORMS = new Set(); Object.values(V).forEach((v) => [v.b, v.s, v.ing, v.past].forEach((x) => VFORMS.add(x)));
  // Formas "ingenuas" (lo que sale si se aplica la regla sin fijarse): sirven para reconocer errores de ortografía
  const naiveS = (b) => b + 's';
  const naiveIng = (b) => b + 'ing';
  const naiveEd = (b) => b + 'ed';
  function badIngs(v) { const o = new Set([naiveIng(v.b)]); if (/e$/.test(v.b) && !/ee$/.test(v.b)) o.add(v.b + 'eing'); if (/y$/.test(v.b)) o.add(v.b.slice(0, -1) + 'ing'); if (/([^aeiou])\1ing$/.test(v.ing)) o.add(naiveIng(v.b)); o.delete(v.ing); return [...o]; }
  function badEds(v) { const o = new Set(); if (!v.irr) { o.add(naiveEd(v.b)); if (/y$/.test(v.b) && !/[aeiou]y$/.test(v.b)) o.add(v.b + 'ed'); if (/e$/.test(v.b)) o.add(v.b + 'ed'); } o.delete(v.past); return [...o]; }

  /* ================= sujetos ================= */
  // g: 'i' (I), 'pl' (you/we/they), '3' (he/she/it)
  const PRON = [{ w: 'I', g: 'i' }, { w: 'You', g: 'pl' }, { w: 'We', g: 'pl' }, { w: 'They', g: 'pl' }, { w: 'He', g: '3' }, { w: 'She', g: '3' }];
  const NAMES = [{ w: 'Carmen', g: '3' }, { w: 'Mike', g: '3' }, { w: 'My sister', g: '3' }, { w: 'My best friend', g: '3' }, { w: 'Our teacher', g: '3' },
    { w: 'My friends', g: 'pl' }, { w: 'The players', g: 'pl' }, { w: 'My parents', g: 'pl' }, { w: 'Ana and I', g: 'pl' }];
  const subj = () => (Math.random() < 0.6 ? pick(PRON) : pick(NAMES));
  const low = (S) => (['You', 'We', 'They', 'He', 'She', 'It'].includes(S.w) ? S.w.toLowerCase() : S.w);
  const be = (S) => (S.g === 'i' ? 'am' : S.g === '3' ? 'is' : 'are');
  const wasW = (S) => (S.g === 'pl' ? 'were' : 'was');
  const beNeg = (S) => (S.g === 'i' ? "'m not" : S.g === '3' ? "isn't" : "aren't");
  const wasNeg = (S) => (S.g === 'pl' ? "weren't" : "wasn't");
  const doW = (S) => (S.g === '3' ? 'does' : 'do');
  const dont = (S) => (S.g === '3' ? "doesn't" : "don't");
  const grp = (S) => (S.g === 'i' ? '<b>I</b>' : S.g === '3' ? 'grupo <b>he / she / it</b>' : 'grupo <b>you / we / they</b>');
  const presS = (S, v) => (S.g === '3' ? v.s : v.b);
  const capFirst = (x) => x.charAt(0).toUpperCase() + x.slice(1);

  /* ================= frases (verbo + complemento) ================= */
  // Verbos de acción con complementos que combinan
  const ACT = [
    ['play', ['football after school', 'the guitar', 'video games', 'basketball']], ['watch', ['TV', 'a movie', 'the match', 'cartoons']],
    ['study', ['math', 'English', 'for the exam']], ['eat', ['lunch at school', 'pizza', 'breakfast']], ['read', ['a book', 'comics', 'the news']],
    ['write', ['a letter', 'a song', 'in a notebook']], ['swim', ['in the pool', 'at the beach']], ['dance', ['at the party', 'in the living room']],
    ['cook', ['dinner', 'pasta', 'eggs']], ['sing', ['a song', 'in the shower', 'with the band']], ['speak', ['English', 'German', 'French']],
    ['drink', ['water', 'orange juice', 'hot chocolate']], ['make', ['a cake', 'chocolate', 'a video']], ['take', ['a yoga class', 'the bus', 'photos']],
    ['ride', ['a bike', 'a horse']], ['draw', ['a picture', 'comics']], ['listen', ['to music', 'to the radio']], ['wash', ['the dishes', 'the car']],
    ['clean', ['the kitchen', 'the room']], ['practice', ['the piano', 'penalties']], ['run', ['in the park', 'around the field']], ['fix', ['the bike', 'the computer']],
    ['visit', ['grandma', 'the museum']], ['learn', ['Japanese', 'to play the guitar']], ['work', ['in an office', 'at the store']], ['buy', ['new shoes', 'a ticket']]
  ].map(([b, c]) => ({ v: V[b], comps: c }));
  const actFrame = () => { const a = pick(ACT); return { v: a.v, comp: pick(a.comps) }; };

  // Oraciones ambientadas (aparecen de vez en cuando)
  const SCENES = [
    { S: { w: 'Taylor Swift', g: '3' }, v: 'sing', comp: 'on tour' }, { S: { w: 'Ed Sheeran', g: '3' }, v: 'write', comp: 'a new song' },
    { S: { w: 'Harry and Ron', g: 'pl' }, v: 'play', comp: 'Quidditch' }, { S: { w: 'Willy Wonka', g: '3' }, v: 'make', comp: 'chocolate' },
    { S: { w: 'The Oompa Loompas', g: 'pl' }, v: 'sing', comp: 'a funny song' }, { S: { w: 'Olivia Rodrigo', g: '3' }, v: 'practice', comp: 'the piano' },
    { S: { w: 'The midfielder', g: '3' }, v: 'run', comp: 'around the field' }, { S: { w: 'Our team', g: '3' }, v: 'score', comp: 'a goal' },
    { S: { w: 'Hermione', g: '3' }, v: 'read', comp: 'a book' }, { S: { w: 'Sabrina Carpenter', g: '3' }, v: 'dance', comp: 'on stage' }
  ];
  function frame() {
    if (Math.random() < 0.22) { const sc = pick(SCENES); return { S: sc.S, v: V[sc.v], comp: sc.comp }; }
    const f = actFrame(); return { S: subj(), v: f.v, comp: f.comp };
  }

  /* ================= marcadores de tiempo ================= */
  const T_PS = ['every day', 'every night', 'on Thursdays', 'at weekends', 'after school', 'every Saturday'];
  const T_PC = ['now', 'right now', 'at the moment', 'today', 'this week'];
  const T_FUT = ['tomorrow', 'next week', 'this weekend', 'tonight', 'next summer'];
  const T_PAST = ['yesterday', 'last night', 'last week', 'two days ago', 'last Saturday'];
  const T_PASTC = ['at 8 o\'clock last night', 'at this time yesterday', 'at 6 p.m. yesterday'];

  /* ================= revisión de texto ================= */
  const norm = (s) => String(s == null ? '' : s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').replace(/^[\s.,!?¿¡]+|[\s.,!?¿¡]+$/g, '').trim();
  const OKC = ["don't", "doesn't", "didn't", "isn't", "aren't", "wasn't", "weren't"];
  const CBY = {}; OKC.forEach((c) => { CBY[c.replace(/'/g, '')] = c; });
  ['dosent', 'dosnt', 'doesent'].forEach((x) => { CBY[x] = "doesn't"; });
  // Corrige contracciones mal escritas (doe'snt, doesnt, dosen't…) y avisa que había alguna
  function fixContr(s) {
    let badC = false;
    const out = s.split(' ').map((t) => {
      const k = t.replace(/'/g, '');
      if (CBY[k] && t !== CBY[k]) { badC = true; return CBY[k]; }
      if (k === 'amnt') { badC = true; return "am not"; }
      return t;
    }).join(' ');
    return { s: out, badC };
  }
  const EXP = [[/\bdon't\b/g, 'do not'], [/\bdoesn't\b/g, 'does not'], [/\bdidn't\b/g, 'did not'], [/\bisn't\b/g, 'is not'], [/\baren't\b/g, 'are not'],
    [/\bwasn't\b/g, 'was not'], [/\bweren't\b/g, 'were not'], [/\bi'm\b/g, 'i am'], [/\b'm\b/g, 'am'], [/\b(he|she|it)'s\b/g, '$1 is'], [/\b(you|we|they)'re\b/g, '$1 are'], [/^'m /, 'am ']];
  const expand = (s) => EXP.reduce((a, [r, t]) => a.replace(r, t), norm(s));
  function lev(a, b) {
    const m = a.length, n = b.length; if (Math.abs(m - n) > 3) return 9;
    const d = Array.from({ length: m + 1 }, (_, i) => [i]); for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  /* answers: respuestas correctas (texto, una por oración; los huecos se juntan con espacio)
     variants: [{a, err}] respuestas equivocadas típicas */
  function txtCheck(answers, variants) {
    const A = answers.map(expand);
    const f = (inp) => {
      const g = (inp && inp.g) || []; if (!g.length || g.some((x) => !String(x).trim())) return bad('INVALID');
      const { s, badC } = fixContr(norm(g.join(' ')));
      const E = expand(s);
      if (A.includes(E)) return badC ? bad('G_CONTR') : ok();
      for (const v of variants || []) if (expand(v.a) === E && !A.includes(expand(v.a))) return bad(v.err);
      const ew = E.split(' ');
      for (const a of A) {
        const aw = a.split(' ');
        // Escribió todo menos el verbo (la pista se leyó como parte de la oración)
        if (ew.length === aw.length - 1) for (let i = 0; i < aw.length; i++) { if (VFORMS.has(aw[i]) && aw.slice(0, i).concat(aw.slice(i + 1)).join(' ') === E) return bad('G_NOVERB'); }
        // Una sola palabra mal escrita: ¿de qué regla?
        if (ew.length === aw.length) {
          const diff = aw.map((w, i) => [w, ew[i]]).filter(([x, y]) => x !== y);
          if (diff.length === 1) { const [y, x] = diff[0]; if (lev(x, y) <= 2) { if (/ing$/.test(y) && /ing$/.test(x)) return bad('G_SPELL_ING'); if (/ed$/.test(y) && /e?d$/.test(x) && VFORMS.has(y)) return bad('G_SPELL_ED'); if (/s$/.test(y) && /s$/.test(x) && VFORMS.has(y)) return bad('G_SPELL_S'); } }
        }
      }
      if (A.some((a) => a.length > 3 && lev(a, E) <= 2)) return bad('G_SPELL');
      return bad('GENERIC');
    };
    f.answers = answers; f.variants = variants || [];
    return f;
  }
  function mcItem(prompt, options, errs, solution) {
    const order = shuffle(options.map((_, i) => i));
    return {
      type: 'mc', prompt, options: order.map((i) => options[i]), answerText: options[0], answerHtml: true, solution, correct: { choice: order.indexOf(0) },
      check: (inp) => { if (inp.choice === undefined || inp.choice === null) return bad('INVALID'); const o = order[inp.choice]; return o === 0 ? ok() : bad(errs[o] || 'GENERIC'); }
    };
  }
  // Ejercicio de huecos. parts: texto y null (hueco)
  function txtItem(prompt, parts, answers, variants, solution, extra) {
    const full = (ans) => { let k = 0; const w = ans.split('|'); return parts.map((p) => (p === null ? '<b>' + (w[k++] || '') + '</b>' : p.replace(/ <span class="(vhint|muted)"[^>]*>[^<]*<\/span>/g, ''))).join(''); };
    const A = answers.map((a) => a.replace(/\|/g, ' ')); const AE = A.map(expand);
    const vs = variants.map((v) => ({ a: v.a.replace(/\|/g, ' '), err: v.err })).filter((v) => !AE.includes(expand(v.a)));
    return Object.assign({ type: 'txt', prompt, parts, answerText: answers[0].replace(/\|/g, ' … '), solution: solution + `<p class="en">${full(answers[0])}</p>`, check: txtCheck(A, vs) }, extra || {});
  }
  const hintV = (b) => ` <span class="vhint" lang="es" title="Verbo que debes usar: escríbelo en el espacio">verbo: ${b}</span>`;
  const dedupe = (vs) => { const seen = new Set(); return vs.filter((v) => { const k = expand(v.a.replace(/\|/g, ' ')); if (seen.has(k)) return false; seen.add(k); return true; }); };
  function sRule(v) {
    if (v.b === 'have') return 'have es especial: <b>has</b>.';
    if (/[^aeiou]y$/.test(v.b)) return `termina en consonante + y → cambia a <b>-ies</b>: ${v.b} → ${v.s}.`;
    if (/(ch|sh|s|x|o|z)$/.test(v.b)) return `termina en ${v.b.match(/(ch|sh|s|x|o|z)$/)[1]} → agrega <b>-es</b>: ${v.b} → ${v.s}.`;
    return `agrega <b>-s</b>: ${v.b} → ${v.s}.`;
  }
  function ingRule(v) {
    if (v.b === 'see') return 'see → <b>seeing</b> (ee se queda).';
    if (/ie$/.test(v.b)) return `ie → y: ${v.ing}.`;
    if (/e$/.test(v.b)) return `termina en -e → quita la e: ${v.b} → <b>${v.ing}</b>.`;
    if (/([^aeiou])\1ing$/.test(v.ing)) return `consonante-vocal-consonante → dobla la última: ${v.b} → <b>${v.ing}</b>.`;
    return `agrega <b>-ing</b>: ${v.b} → ${v.ing}.`;
  }
  function edRule(v) {
    if (v.irr) return `${v.b} es <b>irregular</b>: su pasado es <b>${v.past}</b>.`;
    if (/[^aeiou]y$/.test(v.b)) return `consonante + y → <b>-ied</b>: ${v.b} → ${v.past}.`;
    if (/e$/.test(v.b)) return `termina en -e → solo <b>-d</b>: ${v.b} → ${v.past}.`;
    if (/([^aeiou])\1ed$/.test(v.past)) return `consonante-vocal-consonante → dobla: ${v.b} → <b>${v.past}</b>.`;
    return `regular → <b>-ed</b>: ${v.b} → ${v.past}.`;
  }
  const P = (h) => `<p>${h}</p>`;

  /* ================= PRESENT SIMPLE ================= */
  function genPSAff() {
    const { S, v, comp } = frame(); const t = pick(T_PS); const ans = presS(S, v);
    const vs = S.g === '3'
      ? [{ a: v.b, err: 'G_S3' }, { a: naiveS(v.b), err: 'G_SPELL_S' }, { a: 'is ' + v.ing, err: 'G_TENSE' }, { a: v.ing, err: 'G_TENSE' }, { a: v.past, err: 'G_TENSE' }, { a: 'does ' + v.b, err: 'G_TENSE' }]
      : [{ a: v.s, err: 'G_S_EXTRA' }, { a: naiveS(v.b), err: 'G_S_EXTRA' }, { a: be(S) + ' ' + v.ing, err: 'G_TENSE' }, { a: v.ing, err: 'G_TENSE' }, { a: v.past, err: 'G_TENSE' }];
    return txtItem(P('Completa con el <b>present simple</b> (afirmativo).'), [S.w + ' ', null, hintV(v.b) + ' ' + comp + ' ' + t + '.'], [ans], dedupe(vs),
      P(`Sujeto <b>${S.w}</b> → ${grp(S)}.`) + P(S.g === '3' ? 'Con he / she / it el verbo lleva -s: ' + sRule(v) : 'Con I / you / we / they el verbo va en <b>forma base</b>, sin -s.'));
  }
  function genPSNeg() {
    const { S, v, comp } = frame(); const t = pick(T_PS); const aux = dont(S);
    const vs = [{ a: aux + ' ' + v.s, err: 'G_BASE' }, { a: (S.g === '3' ? "don't" : "doesn't") + ' ' + v.b, err: 'G_DO' }, { a: (S.g === '3' ? "don't" : "doesn't") + ' ' + v.s, err: 'G_DO' },
      { a: 'not ' + v.b, err: 'G_DO' }, { a: 'not ' + presS(S, v), err: 'G_DO' }, { a: aux + ' ' + v.ing, err: 'G_BASE' }, { a: beNeg(S) + ' ' + v.b, err: 'G_TENSE' }, { a: beNeg(S) + ' ' + v.ing, err: 'G_TENSE' },
      { a: aux.replace("n't", '') + ' ' + v.b + ' not', err: 'G_ORDER' }, { a: "didn't " + v.b, err: 'G_TENSE' }];
    return txtItem(P(`Escribe la oración en <b>negativo</b>.<br><span class="en">${S.w} ${presS(S, v)} ${comp} ${t}.</span>`), [S.w + ' ', null, ' ' + comp + ' ' + t + '.'],
      [aux + ' ' + v.b], dedupe(vs),
      P(`Sujeto <b>${S.w}</b> → ${grp(S)} → <b>${aux}</b>.`) + P(`Después de ${aux} el verbo va en <b>forma base</b>: ${v.b}${S.g === '3' ? ` (la -s ya está en doe<b>s</b>n't)` : ''}.`), { size: 16 });
  }
  function genPSQ() {
    const { S, v, comp } = frame(); const aux = doW(S);
    const vs = [{ a: aux + '|' + v.s, err: 'G_BASE' }, { a: (S.g === '3' ? 'do' : 'does') + '|' + v.b, err: 'G_DO' }, { a: (S.g === '3' ? 'do' : 'does') + '|' + v.s, err: 'G_DO' },
      { a: be(S) + '|' + v.b, err: 'G_TENSE' }, { a: be(S) + '|' + v.ing, err: 'G_TENSE' }, { a: aux + '|' + v.ing, err: 'G_BASE' }, { a: 'did|' + v.b, err: 'G_TENSE' }];
    return txtItem(P('Completa la <b>pregunta</b> en present simple.'), [null, ' ' + low(S) + ' ', null, hintV(v.b) + ' ' + comp + '?'],
      [capFirst(aux) + '|' + v.b], dedupe(vs),
      P(`Sujeto <b>${S.w}</b> → ${grp(S)} → la pregunta empieza con <b>${capFirst(aux)}</b>.`) + P(`El verbo se queda en <b>forma base</b>: ${v.b}.`));
  }
  const FREQ = ['always', 'usually', 'normally', 'sometimes', 'never', 'often'];
  function genPSFreq() {
    const S = Math.random() < 0.5 ? pick(PRON.filter((p) => p.g === '3')) : pick(NAMES.filter((n) => n.g === '3'));
    const adv = pick(FREQ);
    if (Math.random() < 0.35) {
      const adj = pick(['late', 'happy', 'tired', 'hungry', 'at home on Sundays']);
      return mcItem(P('¿Cuál oración está bien?'), [`<span class="en">${S.w} is ${adv} ${adj}.</span>`, `<span class="en">${S.w} ${adv} is ${adj}.</span>`, `<span class="en">${S.w} is ${adj} ${adv}.</span>`, `<span class="en">${S.w} ${adv} ${adj}.</span>`],
        [null, 'G_FREQ', 'G_FREQ', 'G_NOBE'], P(`Con el verbo <b>to be</b> (am / is / are), la palabra de frecuencia va <b>después</b>: is ${adv}.`));
    }
    const f = actFrame(); const v = f.v;
    return mcItem(P('¿Cuál oración está bien?'), [`<span class="en">${S.w} ${adv} ${v.s} ${f.comp}.</span>`, `<span class="en">${S.w} ${v.s} ${adv} ${f.comp}.</span>`, `<span class="en">${S.w} ${v.s} ${f.comp} ${adv}.</span>`, `<span class="en">${S.w} ${adv} ${v.b} ${f.comp}.</span>`],
      [null, 'G_FREQ', 'G_FREQ', 'G_S3'], P(`La palabra de frecuencia (${adv}) va <b>antes del verbo</b>: ${adv} ${v.s}. Y con he / she / it el verbo lleva -s.`));
  }

  /* ================= PRESENT CONTINUOUS ================= */
  function genPCAff() {
    const { S, v, comp } = frame(); const t = pick(T_PC); const b = be(S);
    const others = ['am', 'is', 'are'].filter((x) => x !== b);
    const vs = [...others.map((o) => ({ a: o + ' ' + v.ing, err: 'G_BE' })), { a: v.ing, err: 'G_NOBE' }, { a: b + ' ' + v.b, err: 'G_ING' }, { a: b + ' ' + v.s, err: 'G_ING' },
      ...badIngs(v).map((x) => ({ a: b + ' ' + x, err: 'G_SPELL_ING' })), { a: presS(S, v), err: 'G_TENSE' }, { a: v.past, err: 'G_TENSE' }];
    return txtItem(P('Completa con el <b>present continuous</b>.'), [S.w + ' ', null, hintV(v.b) + ' ' + comp + ' ' + t + '.'], [b + ' ' + v.ing], dedupe(vs),
      P(`Fórmula: sujeto + <b>am / is / are</b> + verbo-<b>ing</b>.`) + P(`${S.w} → <b>${b}</b>. Y ${ingRule(v)}`), { size: 15 });
  }
  function genPCNeg() {
    const { S, v, comp } = frame(); const t = pick(T_PC); const n = beNeg(S);
    const vs = [{ a: dont(S) + ' ' + v.ing, err: 'G_AUX_BE' }, { a: dont(S) + ' ' + v.b, err: 'G_TENSE' }, { a: 'not ' + v.ing, err: 'G_NOBE' }, { a: n + ' ' + v.b, err: 'G_ING' },
      ...["'m not", "isn't", "aren't"].filter((x) => x !== n).map((x) => ({ a: x + ' ' + v.ing, err: 'G_BE' })), { a: be(S) + ' ' + v.ing + ' not', err: 'G_ORDER' }];
    const ansList = S.g === 'i' ? ['am not ' + v.ing, "'m not " + v.ing] : [n + ' ' + v.ing];
    return txtItem(P(`Escribe la oración en <b>negativo</b>.<br><span class="en">${S.w} ${S.g === 'i' ? 'am' : be(S)} ${v.ing} ${comp} ${t}.</span>`), [S.w + ' ', null, ' ' + comp + ' ' + t + '.'], ansList, dedupe(vs),
      P(`En present continuous el negativo se hace con el verbo to be + not: <b>${S.g === 'i' ? 'am not' : n}</b>. No se usa don't / doesn't.`), { size: 16 });
  }
  function genPCQ() {
    const { S, v, comp } = frame(); const b = be(S);
    const vs = [{ a: doW(S) + '|' + v.ing, err: 'G_AUX_BE' }, { a: doW(S) + '|' + v.b, err: 'G_TENSE' }, { a: b + '|' + v.b, err: 'G_ING' },
      ...['am', 'is', 'are'].filter((x) => x !== b).map((x) => ({ a: x + '|' + v.ing, err: 'G_BE' })), ...badIngs(v).map((x) => ({ a: b + '|' + x, err: 'G_SPELL_ING' }))];
    return txtItem(P('Completa la <b>pregunta</b> en present continuous.'), [null, ' ' + low(S) + ' ', null, hintV(v.b) + ' ' + comp + ' ' + pick(['now', 'right now', 'at the moment']) + '?'],
      [capFirst(b) + '|' + v.ing], dedupe(vs), P(`Pregunta: <b>Am / Is / Are</b> + sujeto + verbo-<b>ing</b>. ${S.w} → <b>${capFirst(b)}</b>.`));
  }

  /* ================= NON-ACTION VERBS ================= */
  const STAT = [['know', 'the answer'], ['like', 'this song'], ['need', 'help'], ['want', 'a pizza'], ['believe', 'you'], ['own', 'two bikes'], ['hear', 'the music'],
    ['understand', 'the lesson'], ['love', 'this movie'], ['care', 'about my friends'], ['seem', 'tired'], ['see', 'the stars'], ['hate', 'spinach']];
  function genStat() {
    const [b, comp] = pick(STAT); const v = V[b]; const S = subj(); const t = pick(['now', 'right now', 'at the moment']);
    const ans = presS(S, v);
    if (Math.random() < 0.4) {
      return mcItem(P('¿Cuál oración está bien?'), [`<span class="en">${S.w} ${ans} ${comp} ${t}.</span>`, `<span class="en">${S.w} ${be(S)} ${v.ing} ${comp} ${t}.</span>`,
        `<span class="en">${S.w} ${S.g === '3' ? v.b : v.s} ${comp} ${t}.</span>`, `<span class="en">${S.w} ${v.ing} ${comp} ${t}.</span>`],
        [null, 'G_STATIVE', S.g === '3' ? 'G_S3' : 'G_S_EXTRA', 'G_STATIVE'], P(`<b>${b}</b> no es un verbo de acción: no se usa en continuous aunque diga “${t}”. Va en present simple.`));
    }
    const vs = [{ a: be(S) + ' ' + v.ing, err: 'G_STATIVE' }, { a: v.ing, err: 'G_STATIVE' }, { a: S.g === '3' ? v.b : v.s, err: S.g === '3' ? 'G_S3' : 'G_S_EXTRA' }];
    return txtItem(P('Completa. <span class="small muted">Ojo: ¿es un verbo de acción?</span>'), [S.w + ' ', null, hintV(b) + ' ' + comp + ' ' + t + '.'], [ans], dedupe(vs),
      P(`<b>${b}</b> es un <b>non-action verb</b> (no es una acción que se vea pasar). Aunque diga “${t}”, va en <b>present simple</b>.`));
  }

  /* ================= FUTURE: GOING TO ================= */
  function genFutAff() {
    const { S, v, comp } = frame(); const t = pick(T_FUT); const b = be(S);
    const vs = [{ a: 'going to ' + v.b, err: 'G_NOBE' }, { a: b + ' going to ' + v.s, err: 'G_GOING' }, { a: b + ' going to ' + v.past, err: 'G_GOING' }, { a: b + ' going to ' + v.ing, err: 'G_GOING' },
      { a: b + ' going ' + v.b, err: 'G_GOING' }, { a: b + ' go to ' + v.b, err: 'G_GOING' }, ...['am', 'is', 'are'].filter((x) => x !== b).map((x) => ({ a: x + ' going to ' + v.b, err: 'G_BE' })),
      { a: 'will ' + v.b, err: 'G_GOING' }, { a: b + ' ' + v.ing, err: 'G_TENSE' }];
    return txtItem(P('Completa con <b>going to</b>.'), [S.w + ' ', null, hintV(v.b) + ' ' + comp + ' ' + t + '.'], [b + ' going to ' + v.b], dedupe(vs),
      P(`Fórmula: sujeto + <b>am / is / are</b> + <b>going to</b> + verbo <b>base</b>. ${S.w} → <b>${b}</b>.`), { size: 18 });
  }
  function genFutNeg() {
    const { S, v, comp } = frame(); const t = pick(T_FUT); const n = beNeg(S);
    const vs = [{ a: dont(S) + ' going to ' + v.b, err: 'G_AUX_BE' }, { a: n + ' going to ' + v.s, err: 'G_GOING' }, { a: n + ' going to ' + v.ing, err: 'G_GOING' },
      { a: 'not going to ' + v.b, err: 'G_NOBE' }, { a: be(S) + ' going to not ' + v.b, err: 'G_ORDER' }, { a: be(S) + ' going not to ' + v.b, err: 'G_ORDER' },
      ...["'m not", "isn't", "aren't"].filter((x) => x !== n).map((x) => ({ a: x + ' going to ' + v.b, err: 'G_BE' }))];
    const ansList = S.g === 'i' ? ['am not going to ' + v.b] : [n + ' going to ' + v.b];
    return txtItem(P(`Escribe la oración en <b>negativo</b>.<br><span class="en">${S.w} ${be(S)} going to ${v.b} ${comp} ${t}.</span>`), [S.w + ' ', null, ' ' + comp + ' ' + t + '.'], ansList, dedupe(vs),
      P(`Negativo: sujeto + <b>am / is / are + not</b> + going to + verbo base → <b>${S.g === 'i' ? 'am not' : n}</b> going to ${v.b}.`), { size: 20 });
  }
  function genFutQ() {
    const { S, v, comp } = frame(); const t = pick(T_FUT); const b = be(S);
    const vs = [{ a: doW(S) + '|going to ' + v.b, err: 'G_AUX_BE' }, { a: b + '|going to ' + v.s, err: 'G_GOING' }, { a: b + '|going to ' + v.ing, err: 'G_GOING' },
      ...['am', 'is', 'are'].filter((x) => x !== b).map((x) => ({ a: x + '|going to ' + v.b, err: 'G_BE' })), { a: b + '|go to ' + v.b, err: 'G_GOING' }];
    return txtItem(P('Completa la <b>pregunta</b> con going to.'), [null, ' ' + low(S) + ' ', null, hintV(v.b) + ' ' + comp + ' ' + t + '?'], [capFirst(b) + '|going to ' + v.b], dedupe(vs),
      P(`Pregunta: <b>Am / Is / Are</b> + sujeto + <b>going to</b> + verbo base. ${S.w} → <b>${capFirst(b)}</b>.`), { size: 15 });
  }
  const FUT_USE = [
    ['Look at those dark clouds! It\'s going to rain.', 1], ['I\'m going to visit my grandma next Sunday.', 0], ['Watch out! You\'re going to fall!', 1],
    ['We\'re going to join a gym next month.', 0], ['She\'s going to study medicine at university.', 0], ['The glass is at the edge of the table. It\'s going to fall.', 1],
    ['They\'re going to watch a movie tonight.', 0], ['The score is 4–0 with one minute left. Our team is going to win!', 1], ['He is going to buy new football boots this weekend.', 0]
  ];
  function genFutUse() {
    const [s, k] = pick(FUT_USE);
    const opts = k === 1 ? ['Una predicción: algo que se ve venir (hay evidencia)', 'Un plan que ya se decidió', 'Una rutina', 'Algo que está pasando ahora']
      : ['Un plan que ya se decidió', 'Una predicción: algo que se ve venir (hay evidencia)', 'Una rutina', 'Algo que está pasando ahora'];
    return mcItem(P(`¿Para qué se usa <b>going to</b> aquí?<br><span class="en">${s}</span>`), opts, [null, 'G_USE', 'G_USE', 'G_USE'],
      P(k === 1 ? 'Hay una pista que se ve ahora (nubes, el vaso en la orilla, el marcador): es una <b>predicción con evidencia</b>.' : 'Es algo que la persona ya decidió hacer: un <b>plan</b>.'));
  }

  /* ================= PAST SIMPLE ================= */
  function genPastAff() {
    const { S, v, comp } = frame(); const t = pick(T_PAST);
    const vs = [{ a: v.b, err: 'G_V2' }, { a: v.s, err: 'G_V2' }, ...(v.irr ? [{ a: naiveEd(v.b), err: 'G_IRREG' }, { a: v.past + 'ed', err: 'G_IRREG' }] : badEds(v).map((x) => ({ a: x, err: 'G_SPELL_ED' }))),
      { a: wasW(S) + ' ' + v.b, err: 'G_TENSE' }, { a: 'did ' + v.past, err: 'G_V2' }, { a: be(S) + ' ' + v.ing, err: 'G_TENSE' }];
    return txtItem(P('Completa con el <b>past simple</b> (afirmativo).'), [S.w + ' ', null, hintV(v.b) + ' ' + comp + ' ' + t + '.'], [v.past], dedupe(vs),
      P(`“${t}” → pasado. En afirmativo, <b>todos los sujetos</b> usan el pasado (V2): ${edRule(v)}`));
  }
  function genPastNeg() {
    const { S, v, comp } = frame(); const t = pick(T_PAST);
    const vs = [{ a: "didn't " + v.past, err: 'G_BASE' }, { a: "didn't " + v.s, err: 'G_BASE' }, { a: dont(S) + ' ' + v.b, err: 'G_DIDNT' }, { a: (S.g === '3' ? "don't " : "doesn't ") + v.b, err: 'G_DIDNT' },
      { a: 'not ' + v.past, err: 'G_DIDNT' }, { a: 'not ' + v.b, err: 'G_DIDNT' }, { a: wasNeg(S) + ' ' + v.b, err: 'G_TENSE' }, { a: "didn't " + v.ing, err: 'G_BASE' }];
    return txtItem(P(`Escribe la oración en <b>negativo</b>.<br><span class="en">${S.w} ${v.past} ${comp} ${t}.</span>`), [S.w + ' ', null, ' ' + comp + ' ' + t + '.'], ["didn't " + v.b], dedupe(vs),
      P(`Negativo en pasado: <b>didn't</b> + verbo <b>base</b> para todos los sujetos. El pasado ya está en did: didn't ${v.b} (no didn't ${v.past}).`), { size: 15 });
  }
  function genPastQ() {
    const { S, v, comp } = frame(); const t = pick(T_PAST);
    const vs = [{ a: 'did|' + v.past, err: 'G_BASE' }, { a: doW(S) + '|' + v.b, err: 'G_DIDNT' }, { a: (S.g === '3' ? 'do' : 'does') + '|' + v.b, err: 'G_DIDNT' }, { a: wasW(S) + '|' + v.b, err: 'G_TENSE' }, { a: 'did|' + v.s, err: 'G_BASE' }];
    return txtItem(P('Completa la <b>pregunta</b> en past simple.'), [null, ' ' + low(S) + ' ', null, hintV(v.b) + ' ' + comp + ' ' + t + '?'], ['Did|' + v.b], dedupe(vs),
      P(`Pregunta en pasado: <b>Did</b> + sujeto + verbo <b>base</b>, para todos los sujetos.`));
  }

  /* ================= PAST CONTINUOUS ================= */
  function genPastCAff() {
    const { S, v, comp } = frame(); const t = pick(T_PASTC); const w = wasW(S);
    const vs = [{ a: (w === 'was' ? 'were' : 'was') + ' ' + v.ing, err: 'G_BE' }, { a: be(S) + ' ' + v.ing, err: 'G_TENSE' }, { a: w + ' ' + v.b, err: 'G_ING' }, { a: w + ' ' + v.past, err: 'G_ING' },
      { a: v.ing, err: 'G_NOBE' }, { a: v.past, err: 'G_TENSE' }, ...badIngs(v).map((x) => ({ a: w + ' ' + x, err: 'G_SPELL_ING' }))];
    return txtItem(P('Completa con el <b>past continuous</b>.'), [S.w + ' ', null, hintV(v.b) + ' ' + comp + ' ' + t + '.'], [w + ' ' + v.ing], dedupe(vs),
      P(`Fórmula: sujeto + <b>was / were</b> + verbo-<b>ing</b>. ${S.w} → <b>${w}</b> (I, he, she, it → was; you, we, they → were).`), { size: 15 });
  }
  function genPastCNeg() {
    const { S, v, comp } = frame(); const t = pick(T_PASTC); const n = wasNeg(S);
    const vs = [{ a: "didn't " + v.ing, err: 'G_AUX_BE' }, { a: n + ' ' + v.b, err: 'G_ING' }, { a: (n === "wasn't" ? "weren't" : "wasn't") + ' ' + v.ing, err: 'G_BE' },
      { a: "didn't " + v.b, err: 'G_TENSE' }, { a: 'not ' + v.ing, err: 'G_NOBE' }, { a: beNeg(S) + ' ' + v.ing, err: 'G_TENSE' }];
    return txtItem(P(`Escribe la oración en <b>negativo</b>.<br><span class="en">${S.w} ${wasW(S)} ${v.ing} ${comp} ${t}.</span>`), [S.w + ' ', null, ' ' + comp + ' ' + t + '.'], [n + ' ' + v.ing], dedupe(vs),
      P(`Negativo: <b>wasn't / weren't</b> + verbo-ing. Con -ing no se usa didn't.`), { size: 16 });
  }
  const INTERR = [['the phone', 'ring'], ['my mom', 'call'], ['the bell', 'ring'], ['the teacher', 'arrive'], ['it', 'start'], ['my friend', 'come'], ['the lights', 'go']];
  const INT_TAIL = { start: ' to rain', go: ' out', come: ' in' };
  function genPastCWhen() {
    const { S, v, comp } = frame(); const [s2, b2] = pick(INTERR); const v2 = V[b2]; const w = wasW(S);
    const vs = [{ a: v.past + '|' + v2.past, err: 'G_WHEN' }, { a: w + ' ' + v.ing + '|' + (s2 === 'the lights' ? 'were' : 'was') + ' ' + v2.ing, err: 'G_WHEN' },
      { a: v.past + '|' + (s2 === 'the lights' ? 'were' : 'was') + ' ' + v2.ing, err: 'G_WHEN' }, { a: w + ' ' + v.b + '|' + v2.past, err: 'G_ING' },
      { a: (w === 'was' ? 'were' : 'was') + ' ' + v.ing + '|' + v2.past, err: 'G_BE' }, { a: w + ' ' + v.ing + '|' + v2.b, err: 'G_V2' },
      ...(v2.irr ? [{ a: w + ' ' + v.ing + '|' + naiveEd(v2.b), err: 'G_IRREG' }] : []), { a: be(S) + ' ' + v.ing + '|' + v2.past, err: 'G_TENSE' }];
    return txtItem(P('Completa: una acción estaba en progreso y otra la <b>interrumpió</b>.'),
      [S.w + ' ', null, hintV(v.b) + ' ' + comp + ' when ' + s2 + ' ', null, hintV(b2) + (INT_TAIL[b2] || '') + '.'], [w + ' ' + v.ing + '|' + v2.past], dedupe(vs),
      P(`La acción <b>larga</b> (en progreso) → past continuous: <b>${w} ${v.ing}</b>.`) + P(`La acción <b>corta</b> que interrumpe (después de when) → past simple: <b>${v2.past}</b>.`), { size: 14 });
  }

  /* ================= ¿QUÉ TIEMPO USO? ================= */
  const TENSES = {
    ps: { name: 'present simple', sig: () => pick(['every day', 'usually', 'on Saturdays', 'every weekend']), form: (S, v) => presS(S, v) },
    pc: { name: 'present continuous', sig: () => pick(['right now', 'at the moment', 'now', 'Look!', 'Listen!']), form: (S, v) => be(S) + ' ' + v.ing },
    fut: { name: 'going to', sig: () => pick(['tomorrow', 'next week', 'tonight', 'this weekend']), form: (S, v) => be(S) + ' going to ' + v.b },
    past: { name: 'past simple', sig: () => pick(['yesterday', 'last night', 'two days ago', 'last summer']), form: (S, v) => v.past },
    pastc: { name: 'past continuous', sig: () => pick(['at 9 p.m. last night', 'at this time yesterday']), form: (S, v) => wasW(S) + ' ' + v.ing }
  };
  function mixSentence(key) {
    const { S, v, comp } = frame(); const sig = TENSES[key].sig();
    const before = sig === 'Look!' || sig === 'Listen!' || sig === 'usually';
    return { S, v, comp, sig, before };
  }
  function genMix() {
    const key = pick(Object.keys(TENSES)); const m = mixSentence(key);
    const keys = shuffle(Object.keys(TENSES).filter((k) => k !== key)).slice(0, 3);
    const opts = [key, ...keys].map((k) => TENSES[k].form(m.S, m.v));
    const sent = m.sig === 'usually' ? `${m.S.w} usually ____ ${m.comp}.` : m.before ? `${m.sig} ${m.S.w} ____ ${m.comp}.` : `${m.S.w} ____ ${m.comp} ${m.sig}.`;
    if (new Set(opts).size < opts.length) return genMix();   // formas iguales (read/read): otra oración
    return mcItem(P(`Elige la forma correcta. <span class="small muted">(${m.v.b})</span><br><span class="en">${sent}</span>`), opts.map((o) => `<span class="en">${o}</span>`), [null, 'G_TENSE', 'G_TENSE', 'G_TENSE'],
      P(`La pista es <b>“${m.sig}”</b> → <b>${TENSES[key].name}</b>: ${opts[0]}.`));
  }
  function genMixTxt() {
    const key = pick(['ps', 'pc', 'fut', 'past']); const m = mixSentence(key); if (m.sig === 'usually') return genMixTxt();
    const ans = TENSES[key].form(m.S, m.v);
    // primero los errores específicos; luego, otro tiempo
    const vs = [];
    if (key === 'ps') vs.push({ a: m.S.g === '3' ? m.v.b : m.v.s, err: m.S.g === '3' ? 'G_S3' : 'G_S_EXTRA' });
    if (key === 'past') vs.push(m.v.irr ? { a: naiveEd(m.v.b), err: 'G_IRREG' } : { a: m.v.b, err: 'G_V2' });
    if (key === 'pc' || key === 'fut') vs.push({ a: ans.replace(/^(am|is|are) /, ''), err: 'G_NOBE' });
    Object.keys(TENSES).filter((k) => k !== key).forEach((k) => vs.push({ a: TENSES[k].form(m.S, m.v), err: 'G_TENSE' }));
    const parts = m.before ? [m.sig + ' ' + m.S.w + ' ', null, hintV(m.v.b) + ' ' + m.comp + '.'] : [m.S.w + ' ', null, hintV(m.v.b) + ' ' + m.comp + ' ' + m.sig + '.'];
    return txtItem(P('Completa con el tiempo correcto. <span class="small muted">Busca la palabra clave.</span>'), parts, [ans], dedupe(vs),
      P(`La pista es <b>“${m.sig}”</b> → <b>${TENSES[key].name}</b>.`), { size: 16 });
  }

  /* ================= BASES ================= */
  function genBe() {
    const past = Math.random() < 0.45; const S = Math.random() < 0.7 ? pick(PRON.concat([{ w: 'It', g: '3' }])) : pick(NAMES);
    const place = pick(['at school', 'at home', 'happy', 'tired', 'in the park', 'at the stadium', 'ready']);
    const t = past ? pick(['yesterday', 'last night', 'last week']) : pick(['now', 'today', 'right now']);
    const ans = past ? wasW(S) : be(S);
    const all = past ? ['was', 'were'] : ['am', 'is', 'are'];
    const vs = all.filter((x) => x !== ans).map((x) => ({ a: x, err: 'G_BE' })).concat(past ? [{ a: be(S), err: 'G_TENSE' }] : [{ a: wasW(S), err: 'G_TENSE' }]).concat([{ a: 'be', err: 'G_BE' }]);
    return txtItem(P(`Completa con el verbo <b>to be</b> (${past ? 'pasado' : 'presente'}).`), [S.w + ' ', null, ' ' + place + ' ' + t + '.'], [ans], dedupe(vs),
      P(`${S.w} → ${grp(S)} → <b>${ans}</b>.`), { size: 6 });
  }
  const SUBJ_Q = [['My sister', 'She'], ['Mike', 'He'], ['The dog', 'It'], ['My friends', 'They'], ['Ana and I', 'We'], ['The book', 'It'], ['My dad', 'He'], ['Taylor Swift', 'She'], ['The players', 'They'], ['You and Carmen', 'You'], ['Harry and I', 'We'], ['The phone', 'It']];
  function genSubj() {
    const [n, p] = pick(SUBJ_Q); const opts = [p, ...shuffle(['He', 'She', 'It', 'They', 'We', 'You', 'I'].filter((x) => x !== p)).slice(0, 3)];
    return mcItem(P(`¿Qué pronombre sustituye a <b class="en">${n}</b>?`), opts, [null, 'G_SUBJ', 'G_SUBJ', 'G_SUBJ'],
      P(`${n} → <b>${p}</b>. Así sabes su grupo: ${['He', 'She', 'It'].includes(p) ? 'he / she / it (verbo con -s, does, is)' : p === 'I' ? 'I (am, do)' : 'you / we / they (verbo base, do, are)'}.`));
  }
  const SP_S = ['watch', 'study', 'go', 'do', 'have', 'play', 'fix', 'wash', 'try', 'carry', 'fly', 'cry', 'buy', 'kiss', 'miss', 'eat', 'run', 'dance', 'swim'].filter((b) => V[b]);
  function genSpS() {
    const v = V[pick(SP_S)]; const S = pick([{ w: 'He', g: '3' }, { w: 'She', g: '3' }, { w: 'It', g: '3' }]);
    const vs = [{ a: naiveS(v.b), err: 'G_SPELL_S' }, { a: v.b, err: 'G_S3' }, { a: v.b + 'es', err: 'G_SPELL_S' }, { a: v.b.replace(/y$/, 'ys'), err: 'G_SPELL_S' }, { a: v.b.replace(/y$/, 'ies'), err: 'G_SPELL_S' }];
    return txtItem(P(`Escribe el verbo con <b>-s, -es o -ies</b>.`), [S.w + ' ', null, hintV(v.b) + '.'], [v.s], dedupe(vs), P(sRule(v)), { size: 8 });
  }
  const SP_ING = ['make', 'dance', 'write', 'ride', 'come', 'take', 'have', 'run', 'swim', 'sit', 'stop', 'get', 'begin', 'win', 'plan', 'study', 'play', 'cry', 'fly', 'try', 'watch', 'eat', 'read', 'see', 'listen', 'visit'];
  function genSpIng() {
    const v = V[pick(SP_ING)]; const S = pick(PRON);
    const vs = [...badIngs(v).map((x) => ({ a: x, err: 'G_SPELL_ING' })), { a: v.b, err: 'G_ING' }, { a: v.b + v.b.slice(-1) + 'ing', err: 'G_SPELL_ING' }];
    return txtItem(P(`Escribe la forma <b>-ing</b>.`), [S.w + ' ' + be(S) + ' ', null, hintV(v.b) + ' now.'], [v.ing], dedupe(vs), P(ingRule(v)), { size: 10 });
  }
  const SP_ED = ['study', 'stop', 'dance', 'play', 'try', 'cry', 'carry', 'plan', 'live', 'watch', 'visit', 'arrive', 'clean', 'wait', 'cook', 'practice', 'listen', 'score', 'call', 'start'];
  function genSpEd() {
    const v = V[pick(SP_ED)]; const S = subj();
    const vs = [...badEds(v).map((x) => ({ a: x, err: 'G_SPELL_ED' })), { a: v.b, err: 'G_V2' }, { a: v.b + v.b.slice(-1) + 'ed', err: 'G_SPELL_ED' }, { a: v.b.replace(/y$/, 'yed'), err: 'G_SPELL_ED' }];
    return txtItem(P(`Escribe el <b>pasado</b> (verbo regular).`), [S.w + ' ', null, hintV(v.b) + ' ' + pick(['yesterday', 'last week']) + '.'], [v.past], dedupe(vs), P(edRule(v)), { size: 10 });
  }
  const IRR = Object.values(V).filter((v) => v.irr && v.b !== v.past && !['mean'].includes(v.b));
  function genIrreg() {
    const v = pick(IRR); const S = subj();
    const vs = [{ a: naiveEd(v.b), err: 'G_IRREG' }, { a: v.b, err: 'G_V2' }, { a: v.s, err: 'G_V2' }, { a: v.past + 'ed', err: 'G_IRREG' }, { a: v.b + 'd', err: 'G_IRREG' }];
    return txtItem(P(`Escribe el <b>pasado</b> (verbo irregular).`), [S.w + ' ', null, hintV(v.b) + ' ' + pick(['yesterday', 'last night', 'two days ago']) + '.'], [v.past], dedupe(vs), P(edRule(v)), { size: 10 });
  }

  /* ================= registro ================= */
  const SUBS = {
    g_be: { topic: 'g_be', name: 'Verbo to be', gen: genBe },
    g_subj: { topic: 'g_be', name: 'Sujetos y pronombres', gen: genSubj },
    g_sp_s: { topic: 'g_sp_s', name: '-s, -es, -ies', gen: genSpS },
    g_sp_ing: { topic: 'g_sp_ing', name: 'Ortografía de -ing', gen: genSpIng },
    g_sp_ed: { topic: 'g_sp_past', name: 'Pasado regular (-ed)', gen: genSpEd },
    g_irreg: { topic: 'g_sp_past', name: 'Pasado irregular', gen: genIrreg },
    g_ps_aff: { topic: 'g_ps', name: 'Afirmativo', gen: genPSAff },
    g_ps_neg: { topic: 'g_ps', name: 'Negativo', gen: genPSNeg },
    g_ps_q: { topic: 'g_ps', name: 'Preguntas', gen: genPSQ },
    g_ps_freq: { topic: 'g_ps', name: 'Palabras de frecuencia', gen: genPSFreq },
    g_pc_aff: { topic: 'g_pc', name: 'Afirmativo', gen: genPCAff },
    g_pc_neg: { topic: 'g_pc', name: 'Negativo', gen: genPCNeg },
    g_pc_q: { topic: 'g_pc', name: 'Preguntas', gen: genPCQ },
    g_stat: { topic: 'g_stat', name: 'Non-action verbs', gen: genStat },
    g_fut_aff: { topic: 'g_fut', name: 'Afirmativo', gen: genFutAff },
    g_fut_neg: { topic: 'g_fut', name: 'Negativo', gen: genFutNeg },
    g_fut_q: { topic: 'g_fut', name: 'Preguntas', gen: genFutQ },
    g_fut_use: { topic: 'g_fut', name: 'Plan o predicción', gen: genFutUse },
    g_past_aff: { topic: 'g_past', name: 'Afirmativo', gen: genPastAff },
    g_past_neg: { topic: 'g_past', name: 'Negativo', gen: genPastNeg },
    g_past_q: { topic: 'g_past', name: 'Preguntas', gen: genPastQ },
    g_pastc_aff: { topic: 'g_pastc', name: 'Afirmativo', gen: genPastCAff },
    g_pastc_neg: { topic: 'g_pastc', name: 'Negativo', gen: genPastCNeg },
    g_pastc_when: { topic: 'g_pastc', name: 'Interrumpida (when)', gen: genPastCWhen },
    g_mix: { topic: 'g_mix', name: 'Elige el tiempo', gen: genMix },
    g_mix_txt: { topic: 'g_mix', name: 'Escribe el tiempo', gen: genMixTxt }
  };
  const DIAG = ['g_be', 'g_ps_aff', 'g_ps_neg', 'g_ps_q', 'g_pc_aff', 'g_stat', 'g_fut_aff', 'g_past_aff', 'g_past_neg', 'g_pastc_aff'];
  const SIM = { g_ps: ['g_ps_aff', 'g_ps_neg', 'g_ps_q'], g_pc: ['g_pc_aff', 'g_pc_neg'], g_stat: ['g_stat'], g_fut: ['g_fut_aff', 'g_fut_q'], g_past: ['g_past_aff', 'g_past_neg'], g_pastc: ['g_pastc_aff', 'g_pastc_when'], g_mix: ['g_mix'] };

  global.Brujula.addExercises('gra', { ERR, SUBS });
  global.Brujula.subject('gra', { diag: DIAG, sim: SIM });
  global.GraKit = { txtItem, mcItem, dedupe, VFORMS, capFirst, subj, V, PRON, NAMES, be, wasW, presS, doW, dont, beNeg, wasNeg, expand, norm, sRule, ingRule, edRule, frame, actFrame, T_PS, T_PC, T_FUT, T_PAST, T_PASTC, naiveEd, naiveS, naiveIng };
})(typeof window !== 'undefined' ? window : globalThis);
