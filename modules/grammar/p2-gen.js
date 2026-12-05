/* Brújula · Grammar — periodo 2: pronombres (sujeto, objeto, reflexivos), countable / uncountable,
   cantidades (a bottle of…), some / any / a / no, a few / a little, much / many. */
(function (global) {
  'use strict';
  const { pick, shuffle, ok, bad } = global.Kit;
  const K = global.GraKit; const { txtItem, mcItem, dedupe, capFirst } = K;
  const P = (h) => `<p>${h}</p>`;
  const chip = (t) => ` <span class="vhint" lang="es" title="Elige una de estas opciones y escríbela en el espacio">${t}</span>`;

  const ERR = {
    G_PRON_SO: { t: 'Ahí va un pronombre de objeto', m: 'Después del verbo o de una preposición (to, with, for, at) va el pronombre de <b>objeto</b>: me, you, him, her, it, us, them. Ejemplo: I know <b>him</b> (no I know he).', lens: 'g-pron-tabla' },
    G_PRON_OS: { t: 'Ahí va un pronombre de sujeto', m: 'Quien <b>hace la acción</b> va antes del verbo y usa el pronombre de <b>sujeto</b>: I, you, he, she, it, we, they. Ejemplo: <b>We</b> can go shopping (no Us can go).', lens: 'g-pron-tabla' },
    G_PRON_WHO: { t: 'Revisa a quién se refiere', m: 'El pronombre cambia según la persona: un hombre → he / him / himself; una mujer → she / her / herself; una cosa → it; varias → they / them; otra persona y yo → we / us.', lens: 'g-pron-tabla' },
    G_REFL_FORM: { t: 'Así no se escribe el reflexivo', m: 'Los reflexivos son una sola palabra: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves. No existen himselves, hisself, theirselves ni “my self” separado.', lens: 'g-refl-tabla' },
    G_REFL_NUM: { t: '¿-self o -selves?', m: 'Una persona → <b>-self</b> (myself, yourself, himself). Varias → <b>-selves</b> (ourselves, yourselves, themselves).', lens: 'g-refl-tabla' },
    G_REFL_OBJ: { t: 'Aquí va el reflexivo', m: 'Cuando quien hace la acción y quien la recibe son la misma persona (o con <b>by</b> = solo, sin ayuda), se usa el reflexivo: I made it by <b>myself</b> (no by me).', lens: 'g-refl-cuando' },
    G_COUNT: { t: '¿Countable o uncountable?', m: 'Countable: se puede contar con números y tiene plural (an apple, two apples). Uncountable: no se cuenta uno por uno (milk, rice, money, homework, advice, music) y no lleva a/an ni plural.', lens: 'g-count-grupos' },
    G_CONT: { t: 'Revisa el recipiente o la porción', m: 'Cada cosa se mide con su palabra: a <b>bottle</b> of water, a <b>carton</b> of milk, a <b>loaf</b> of bread, a <b>slice</b> of pizza, a <b>can</b> of soda, a <b>bag</b> of flour, a <b>head</b> of lettuce…', lens: 'g-quant-lista' },
    G_QPL: { t: 'El plural va en el recipiente', m: 'Lo incontable no cambia; lo que se pone en plural es el recipiente o la porción: two <b>bottles</b> of water (no two bottle of waters). Ojo: loaf → <b>loaves</b>, box → boxes, glass → glasses.', lens: 'g-quant-plural' },
    G_SOME_ANY: { t: '¿some o any?', m: '<b>some</b> en oraciones afirmativas (y al ofrecer o pedir algo). <b>any</b> en negativas y preguntas: There aren\'t any cookies. Are there any students?', lens: 'g-some-tabla' },
    G_A_SOME: { t: '¿a / an o some?', m: 'Con un sustantivo contable en <b>singular</b> va a / an: There is <b>a</b> clock. Con plural o incontable va some: some clocks, some rice.', lens: 'g-some-tabla' },
    G_NO: { t: 'no = not any', m: 'Con el verbo en afirmativo (There is / There are) se usa <b>no</b>: There is no sugar. Con el verbo en negativo se usa any: There isn\'t any sugar. Nunca los dos juntos.', lens: 'g-some-tabla' },
    G_FEW_LITTLE: { t: '¿a few o a little?', m: '<b>a few</b> con contables en plural (a few questions, a few friends). <b>a little</b> con incontables (a little time, a little water).', lens: 'g-few-tabla' },
    G_MUCH_MANY: { t: '¿much o many?', m: '<b>many</b> con contables en plural (many books, how many students). <b>much</b> con incontables (much money, how much water).', lens: 'g-few-tabla' }
  };

  /* ================= PRONOMBRES ================= */
  const PR = {
    i: { s: 'I', o: 'me', r: 'myself' }, you: { s: 'you', o: 'you', r: 'yourself' }, he: { s: 'he', o: 'him', r: 'himself' }, she: { s: 'she', o: 'her', r: 'herself' },
    it: { s: 'it', o: 'it', r: 'itself' }, we: { s: 'we', o: 'us', r: 'ourselves' }, youpl: { s: 'you', o: 'you', r: 'yourselves' }, they: { s: 'they', o: 'them', r: 'themselves' }
  };
  // Frases nominales que se cambian por un pronombre
  const NP = [
    ['my brother', 'he'], ['that man', 'he'], ['Mike', 'he'], ['the goalkeeper', 'he'], ['Ron', 'he'],
    ['my sister', 'she'], ['Carmen', 'she'], ['our teacher', 'she'], ['the singer', 'she'], ['my grandma', 'she'],
    ['the ball', 'it'], ['my phone', 'it'], ['the song', 'it'], ['the cake', 'it'], ['the movie', 'it'],
    ['my parents', 'they'], ['the players', 'they'], ['my friends', 'they'], ['the books', 'they'], ['the cookies', 'they'],
    ['my friend and I', 'we'], ['Ana and I', 'we'], ['my family and I', 'we']
  ];
  const NP_OBJ = NP.map(([n, k]) => [n.replace(/ and I$/, ' and me'), k]);
  const OBJ_T = [
    ['I see ', ' every day.'], ['Do you know ', '?'], ['Can you help ', ' with the homework?'], ['Please call ', ' tonight.'], ['I really like ', '.'],
    ['Our coach is waiting for ', '.'], ['She is talking to ', ' right now.'], ['I played football with ', ' yesterday.'], ['Look at ', '!'], ['We bought a present for ', '.']
  ];
  const allP = ['I', 'me', 'he', 'him', 'she', 'her', 'it', 'we', 'us', 'they', 'them', 'you', 'his', 'their', 'our', 'my'];
  function whoVariants(ans, err) { return allP.filter((x) => x.toLowerCase() !== ans.toLowerCase()).map((x) => ({ a: x, err })); }
  function genPronObj() {
    const [n, k] = pick(NP_OBJ); const [a, b] = pick(OBJ_T); const ans = PR[k].o;
    const vs = [{ a: PR[k].s, err: 'G_PRON_SO' }, ...whoVariants(ans, 'G_PRON_WHO')];
    return txtItem(P(`Cambia las palabras entre corchetes por un <b>pronombre</b>.<br><span class="en">${a}[${n}]${b}</span>`), [a, null, b], [ans], dedupe(vs),
      P(`<b>${n}</b> → ${k === 'they' ? 'varios' : k === 'we' ? 'otra persona y yo' : k === 'it' ? 'una cosa' : k === 'he' ? 'un hombre' : 'una mujer'}. Va <b>después del verbo o de una preposición</b>, así que es pronombre de <b>objeto</b>: <b>${ans}</b>.`), { size: 6 });
  }
  // [antes, después, quién puede ser: hs = él/ella, it = cosa, pp = varias personas, pt = varias cosas]
  const SUBJ_T = [
    [' have money. ', ' can go shopping.', 'pp'], [' won the match. ', ' are very happy.', 'pp'], [' won the match. ', ' is very happy.', 'hs'], [' is my best friend. ', ' lives near my house.', 'hs'],
    [' arrived late. ', ' missed the bus.', 'hs pp'], [' is very old. ', ' still works.', 'it'], [' like pizza. ', ' eat it every Friday.', 'pp'], [' sings very well. ', ' wants to be a star.', 'hs'],
    [' is on the table. ', ' is new.', 'it'], [' are on the shelf. ', ' are new.', 'pt']
  ];
  const THINGS = ['the ball', 'my phone', 'the song', 'the cake', 'the movie', 'the books', 'the cookies'];
  const typeOf = (n, k) => (THINGS.includes(n) ? (k === 'it' ? 'it' : 'pt') : (k === 'he' || k === 'she') ? 'hs' : 'pp');
  function genPronSubj() {
    const t = pick(SUBJ_T); const cand = NP.filter(([n, k]) => t[2].split(' ').includes(typeOf(n, k)) && !(t[0] === ' sings very well. ' && n === 'that man'));
    const [n, k] = pick(cand);
    const fix = (x) => x;
    const ans = capFirst(PR[k].s);
    const vs = [{ a: PR[k].o, err: 'G_PRON_OS' }, ...whoVariants(PR[k].s, 'G_PRON_WHO')];
    return txtItem(P('Escribe el <b>pronombre</b> que reemplaza a las palabras subrayadas.'), [`<u>${capFirst(n)}</u>${t[0]}`, null, fix(t[1])], [ans], dedupe(vs),
      P(`Quien hace la acción va <b>antes del verbo</b> → pronombre de <b>sujeto</b>. <b>${capFirst(n)}</b> → <b>${ans}</b>.`), { size: 6 });
  }
  const MC_P = [
    ['He gave me the box, but ___ lost it.', 'I', ['me', 'my', 'mine'], ['G_PRON_OS', 'G_PRON_WHO', 'G_PRON_WHO']],
    ['We gave him the money, and he gave ___ the candy.', 'us', ['we', 'our', 'me'], ['G_PRON_SO', 'G_PRON_WHO', 'G_PRON_WHO']],
    ['Mike and ___ went to the stadium.', 'I', ['me', 'my', 'us'], ['G_PRON_OS', 'G_PRON_WHO', 'G_PRON_SO']],
    ['Can you come with Ana and ___?', 'me', ['I', 'my', 'we'], ['G_PRON_SO', 'G_PRON_WHO', 'G_PRON_SO']],
    ['Where are my keys? I can\'t find ___.', 'them', ['they', 'it', 'their'], ['G_PRON_SO', 'G_PRON_WHO', 'G_PRON_WHO']],
    ['My sister is in the band. ___ plays the drums.', 'She', ['Her', 'He', 'They'], ['G_PRON_OS', 'G_PRON_WHO', 'G_PRON_WHO']],
    ['Look at that dog! ___ is so cute.', 'It', ['He', 'Them', 'Its'], ['G_PRON_WHO', 'G_PRON_OS', 'G_PRON_WHO']],
    ['My grandparents live far away, so I call ___ every Sunday.', 'them', ['they', 'him', 'us'], ['G_PRON_SO', 'G_PRON_WHO', 'G_PRON_WHO']]
  ];
  function genPronMC() {
    const [q, a, w, e] = pick(MC_P);
    return mcItem(P(`Elige el pronombre correcto:<br><span class="en">${q}</span>`), [a, ...w], [null, ...e], P(`<b>${a}</b>: ${/^[A-Z]/.test(a) || a === 'I' ? 'va antes del verbo (sujeto).' : 'va después del verbo o de una preposición (objeto).'}`) + `<p class="en">${q.replace('___', '<b>' + a + '</b>')}</p>`);
  }

  /* ================= REFLEXIVOS ================= */
  const RS = [
    { w: 'I', k: 'i' }, { w: 'You (tú)', k: 'you', real: 'You' }, { w: 'You (ustedes)', k: 'youpl', real: 'You' }, { w: 'Sarah', k: 'she' }, { w: 'Mike', k: 'he' }, { w: 'My sister', k: 'she' },
    { w: 'My brother', k: 'he' }, { w: 'The cat', k: 'it' }, { w: 'We', k: 'we' }, { w: 'Ana and I', k: 'we' }, { w: 'They', k: 'they' }, { w: 'My friends', k: 'they' }, { w: 'She', k: 'she' }, { w: 'He', k: 'he' }
  ];
  const RT = [[' made this sandwich by ', '.'], [' looked at ', ' in the mirror.'], [' hurt ', ' playing football.'], [' enjoyed ', ' at the party.'], [' taught ', ' to play the guitar.'], [' did the homework by ', '.'], [' cut ', ' with the scissors.'], [' introduced ', ' to the new students.']];
  function genRefl() {
    let S, T; do { S = pick(RS); T = pick(RT); } while (S.k === 'it' && !/looked|hurt|enjoyed|cut/.test(T[0]));
    const ans = PR[S.k].r; const label = S.w;
    const wrongForms = { myself: ['my self', 'meself'], yourself: ['your self'], himself: ['hisself', 'himselves', 'his self'], herself: ['her self', 'herselves'], itself: ['it self', 'itselves'], ourselves: ['ourselfs', 'our selves', 'usselves'], yourselves: ['yourselfs', 'your selves'], themselves: ['theirselves', 'themselfs', 'their selves'] }[ans];
    const numWrong = { myself: [], yourself: ['yourselves'], himself: [], herself: [], itself: [], ourselves: ['ourself'], yourselves: ['yourself'], themselves: ['themself'] }[ans];
    const vs = [...wrongForms.map((a) => ({ a, err: 'G_REFL_FORM' })), ...numWrong.map((a) => ({ a, err: 'G_REFL_NUM' })), { a: PR[S.k].o, err: 'G_REFL_OBJ' }, { a: PR[S.k].s, err: 'G_REFL_OBJ' },
      ...Object.values(PR).map((x) => x.r).filter((r) => r !== ans && !numWrong.includes(r)).map((a) => ({ a, err: 'G_PRON_WHO' }))];
    const lead = S.real ? S.real : S.w;
    return txtItem(P(`Completa con el pronombre <b>reflexivo</b>.${S.real ? ` <span class="small muted">(${S.w.replace(/^You /, '')})</span>` : ''}`), [lead + T[0], null, T[1]], [ans], dedupe(vs),
      P(`<b>${label}</b> → <b>${ans}</b>. ${/selves$/.test(ans) ? 'Son varios: -selves.' : 'Es uno: -self.'} Quien hace la acción y quien la recibe son ${/selves$/.test(ans) ? 'los mismos' : 'la misma persona'}.`), { size: 10 });
  }

  /* ================= COUNTABLE / UNCOUNTABLE ================= */
  const UNC = ['milk', 'water', 'oil', 'yogurt', 'soup', 'bread', 'meat', 'butter', 'paper', 'air', 'electricity', 'rice', 'salt', 'sugar', 'hair', 'sand', 'snow', 'popcorn', 'money', 'food', 'furniture', 'clothing', 'mail', 'fruit', 'makeup', 'homework', 'jewelry', 'love', 'happiness', 'advice', 'education', 'information', 'luck', 'time', 'knowledge', 'patience', 'music', 'math', 'history', 'English', 'chocolate', 'cheese'];
  const CNT = ['apple', 'chair', 'book', 'cookie', 'student', 'window', 'egg', 'song', 'ticket', 'clock', 'dollar', 'bottle', 'sandwich', 'dress', 'necklace', 'letter', 'exercise', 'question', 'friend', 'ball', 'guitar', 'player', 'banana', 'potato'];
  const WHY_U = { milk: 'líquido (grupo A)', water: 'líquido (grupo A)', oil: 'líquido (grupo A)', yogurt: 'no tiene partes separadas (grupo A)', soup: 'grupo A', bread: 'no tiene partes separadas (grupo A); se cuenta con a loaf / a slice of', meat: 'grupo A', butter: 'grupo A', paper: 'grupo A; se cuenta con a piece / a sheet of', air: 'grupo A', electricity: 'grupo A', rice: 'partes muy pequeñas (grupo B)', salt: 'partes muy pequeñas (grupo B)', sugar: 'partes muy pequeñas (grupo B)', hair: 'grupo B', sand: 'grupo B', snow: 'grupo B', popcorn: 'grupo B', money: 'es una categoría (grupo C): lo contable son dollars, coins', food: 'categoría (grupo C)', furniture: 'categoría (grupo C): lo contable son chairs, tables', clothing: 'categoría (grupo C)', mail: 'categoría (grupo C): lo contable son letters', fruit: 'categoría (grupo C): lo contable son apples, grapes', makeup: 'categoría (grupo C)', homework: 'categoría (grupo C): lo contable son exercises', jewelry: 'categoría (grupo C): lo contable son necklaces', love: 'abstracto (grupo D)', happiness: 'abstracto (grupo D)', advice: 'abstracto (grupo D)', education: 'abstracto (grupo D)', information: 'abstracto (grupo D)', luck: 'abstracto (grupo D)', time: 'abstracto (grupo D)', knowledge: 'abstracto (grupo D)', patience: 'abstracto (grupo D)', music: 'materia o actividad (grupo E)', math: 'materia (grupo E)', history: 'materia (grupo E)', English: 'materia (grupo E)', chocolate: 'como sustancia es incontable (a bar of chocolate)', cheese: 'sustancia (a piece of cheese)' };
  function genCountCls() {
    const u = Math.random() < 0.55; const w = u ? pick(UNC) : pick(CNT);
    return mcItem(P(`<span class="en"><b>${w}</b></span> es…`), u ? ['Uncountable', 'Countable'] : ['Countable', 'Uncountable'], [null, 'G_COUNT'],
      P(u ? `<b>Uncountable</b>: ${WHY_U[w]}. No lleva a/an ni plural.` : `<b>Countable</b>: se cuenta (one ${w}, two ${w.replace(/(ch|sh|s|x)$/, '$1e').replace(/y$/, 'ie').replace(/o$/, 'oe')}s).`));
  }

  /* ================= CANTIDADES ================= */
  // [sustantivo, palabras correctas, plural de la palabra principal]
  const QN = [
    ['water', ['bottle', 'glass']], ['milk', ['carton', 'gallon', 'glass']], ['pickles', ['jar']], ['soda', ['can', 'bottle']], ['yogurt', ['cup']], ['flour', ['bag']], ['paper clips', ['box']],
    ['bread', ['loaf', 'slice', 'piece']], ['cake', ['piece', 'slice']], ['bacon', ['strip']], ['soup', ['bowl']], ['paper', ['piece', 'sheet']], ['pizza', ['slice']], ['ice cream', ['scoop']],
    ['butter', ['stick']], ['margarine', ['stick']], ['sugar', ['ounce', 'bag']], ['oil', ['quart', 'bottle']], ['meat', ['pound', 'piece']], ['lettuce', ['head']], ['film', ['roll']], ['candy', ['bar', 'piece']],
    ['beans', ['can']], ['cereal', ['box']], ['gas', ['gallon', 'quart']], ['toothpaste', ['tube']], ['mayonnaise', ['jar']], ['chocolate', ['bar']]
  ];
  const QW = ['bottle', 'carton', 'jar', 'can', 'glass', 'cup', 'bag', 'box', 'loaf', 'slice', 'piece', 'strip', 'bowl', 'sheet', 'scoop', 'stick', 'ounce', 'quart', 'pound', 'gallon', 'head', 'roll', 'bar', 'tube'];
  const PLW = { box: 'boxes', glass: 'glasses', loaf: 'loaves' };
  const plw = (w) => PLW[w] || w + 's';
  // Distractores que claramente no van con ese sustantivo
  const ABSURD = { liquid: ['loaf', 'slice', 'strip', 'head', 'roll', 'stick', 'scoop'], solid: ['bottle', 'carton', 'glass', 'quart', 'gallon'] };
  const LIQ = ['water', 'milk', 'soda', 'oil', 'gas', 'soup'];
  function genCont() {
    const [n, good] = pick(QN); const g = pick(good);
    const pool = (LIQ.includes(n) ? ABSURD.liquid : ABSURD.solid).filter((x) => !good.includes(x));
    const opts = [g, ...shuffle(pool).slice(0, 3)];
    const an = /^[aeiou]/.test(g) ? 'an' : 'a';
    return mcItem(P(`Completa:<br><span class="en">${an === 'an' ? 'an / a' : 'a'} ___ of ${n}</span>`), opts, [null, 'G_CONT', 'G_CONT', 'G_CONT'],
      P(`<span class="en">${an} <b>${g}</b> of ${n}</span>${good.length > 1 ? ` (también: ${good.filter((x) => x !== g).map((x) => 'a ' + x + ' of ' + n).join(', ')})` : ''}.`));
  }
  const NUMW = ['two', 'three', 'four', 'five'];
  function genQuantPl() {
    const [n, good] = pick(QN.filter(([x]) => !/s$/.test(x))); const g = pick(good); const num = pick(NUMW); const ans = plw(g) + ' of ' + n;
    const nPl = /y$/.test(n) ? n.slice(0, -1) + 'ies' : n + 's';
    const vs = [{ a: g + ' of ' + nPl, err: 'G_QPL' }, { a: plw(g) + ' of ' + nPl, err: 'G_QPL' }, { a: g + ' of ' + n, err: 'G_QPL' }, { a: g + 's of ' + n, err: 'G_QPL' }, { a: nPl, err: 'G_COUNT' }, { a: n, err: 'G_CONT' }];
    const who = pick(['I need', 'We bought', 'Mom wants', 'Please get', 'The Oompa Loompas need', 'We have']);
    return txtItem(P(`Completa con la cantidad en <b>plural</b>.`), [`${who} ${num} `, null, chip(g + ' · ' + n) + ' for the party.'], [ans], dedupe(vs),
      P(`El sustantivo <b>${n}</b> es incontable y no cambia. Lo que va en plural es <b>${g} → ${plw(g)}</b>${PLW[g] ? ' (plural especial)' : ''}.`), { size: 16 });
  }

  /* ================= SOME / ANY / A / NO ================= */
  const PLN = ['apples', 'cookies', 'students', 'windows', 'books', 'eggs', 'chairs', 'tickets', 'bananas', 'players'];
  const UNN = ['milk', 'rice', 'water', 'sugar', 'bread', 'juice', 'money', 'cheese', 'butter', 'homework'];
  const SGN = ['clock', 'TV', 'computer', 'map', 'guitar', 'ball'];
  const PLACE = ['in the kitchen', 'on the table', 'in the classroom', 'in the fridge', 'in my bag', 'in the basket', 'on the shelf'];
  function genSome() {
    const f = pick(['aff', 'neg', 'q', 'q', 'neg', 'no', 'a', 'offer']); const pl = Math.random() < 0.55; const n = pl ? pick(PLN) : pick(UNN); const pc = pick(PLACE);
    const there = pl ? 'There are' : 'There is'; const thereN = pl ? "There aren't" : "There isn't"; const isAre = pl ? 'Are there' : 'Is there';
    let parts, ans, opts, errs, why;
    if (f === 'aff') { parts = [there + ' ', null, chip('some / any') + ` ${n} ${pc}.`]; ans = 'some'; opts = { any: 'G_SOME_ANY' }; why = 'Oración <b>afirmativa</b> → some.'; }
    else if (f === 'neg') { parts = [thereN + ' ', null, chip('some / any') + ` ${n} ${pc}.`]; ans = 'any'; opts = { some: 'G_SOME_ANY', no: 'G_NO' }; why = 'Oración <b>negativa</b> → any.'; }
    else if (f === 'q') { parts = [isAre + ' ', null, chip('some / any') + ` ${n} ${pc}?`]; ans = 'any'; opts = { some: 'G_SOME_ANY' }; why = '<b>Pregunta</b> → any.'; }
    else if (f === 'no') { parts = [there + ' ', null, chip('no / any') + ` ${n} ${pc}.`]; ans = 'no'; opts = { any: 'G_NO', some: 'G_NO' }; why = 'El verbo está en afirmativo (There is / are), así que va <b>no</b>. Con isn\'t / aren\'t iría any.'; }
    else if (f === 'a') { const sg = pick(SGN); parts = ['There is ', null, chip('a / some') + ` ${sg} ${pc}.`]; ans = 'a'; opts = { some: 'G_A_SOME', any: 'G_A_SOME', an: 'G_A_SOME' }; why = `<b>${sg}</b> es contable y está en <b>singular</b> → a.`; }
    else { const it = pick(['tea', 'cookies', 'water', 'cake', 'popcorn']); parts = ['Would you like ', null, chip('some / any') + ` ${it}?`]; ans = 'some'; opts = { any: 'G_SOME_ANY' }; why = 'Es una pregunta, pero es un <b>ofrecimiento</b> (Would you like…?): se usa some.'; }
    const vs = Object.keys(opts).map((a) => ({ a, err: opts[a] }));
    return txtItem(P('Completa con la palabra correcta.'), parts, [ans], vs, P(why), { size: 6 });
  }
  function genFew() {
    const f = pick(['few', 'little', 'little', 'many', 'much', 'howmany', 'howmuch']);
    let parts, ans, vs, why;
    if (f === 'few') { const n = pick(['questions', 'friends', 'cookies', 'songs', 'minutes', 'apples']); parts = [pick(['She has ', 'I need ', 'We have ']), null, chip('a few / a little') + ` ${n}.`]; ans = 'a few'; vs = [{ a: 'a little', err: 'G_FEW_LITTLE' }, { a: 'few', err: 'G_SPELL' }]; why = `<b>${n}</b> es contable en plural → a few.`; }
    else if (f === 'little') { const n = pick(['time', 'water', 'milk', 'sugar', 'money', 'help', 'patience']); const st0 = pick(['I need ', 'There is ', 'We have ']); parts = [st0, null, chip('a few / a little') + ` ${n === 'time' && st0 === 'I need ' ? 'more time' : n}${st0 === 'I need ' ? '.' : pick(['.', ' left.'])}`]; ans = 'a little'; vs = [{ a: 'a few', err: 'G_FEW_LITTLE' }, { a: 'little', err: 'G_SPELL' }]; why = `<b>${n}</b> es incontable → a little.`; }
    else if (f === 'many') { const n = pick(['books', 'students', 'cars', 'fans', 'players']); parts = ['There are ', null, chip('much / many') + ` ${n} ${pick(['on the shelf', 'in the classroom', 'at the stadium', 'in the street'])}.`]; ans = 'many'; vs = [{ a: 'much', err: 'G_MUCH_MANY' }]; why = `<b>${n}</b> es contable en plural → many.`; }
    else if (f === 'much') { const n = pick(['money', 'time', 'homework', 'sugar', 'water']); parts = ["I don't have ", null, chip('much / many') + ` ${n}.`]; ans = 'much'; vs = [{ a: 'many', err: 'G_MUCH_MANY' }]; why = `<b>${n}</b> es incontable → much.`; }
    else if (f === 'howmany') { const n = pick(['brothers', 'cookies', 'songs', 'tickets', 'goals']); parts = ['How ', null, chip('much / many') + ` ${n} ${pick(['do you have', 'did they buy', 'are there'])}?`]; ans = 'many'; vs = [{ a: 'much', err: 'G_MUCH_MANY' }]; why = `<b>${n}</b> se cuenta → How many.`; }
    else { const n = pick(['money', 'milk', 'time', 'homework', 'water']); parts = ['How ', null, chip('much / many') + ` ${n} ${pick(['do you have', 'do we need', 'is there'])}?`]; ans = 'much'; vs = [{ a: 'many', err: 'G_MUCH_MANY' }]; why = `<b>${n}</b> no se cuenta → How much.`; }
    return txtItem(P('Completa con la palabra correcta.'), parts, [ans], vs, P(why), { size: 7 });
  }

  const SUBS = {
    g_pron_subj: { topic: 'g_pron', name: 'Pronombre de sujeto', gen: genPronSubj },
    g_pron_obj: { topic: 'g_pron', name: 'Pronombre de objeto', gen: genPronObj },
    g_pron_mc: { topic: 'g_pron', name: '¿Sujeto u objeto?', gen: genPronMC },
    g_refl: { topic: 'g_refl', name: 'Reflexive pronouns', gen: genRefl },
    g_count_cls: { topic: 'g_count', name: 'Countable o uncountable', gen: genCountCls },
    g_cont: { topic: 'g_count', name: 'a bottle of, a slice of…', gen: genCont },
    g_quant_pl: { topic: 'g_count', name: 'Cantidades en plural', gen: genQuantPl },
    g_some: { topic: 'g_quant', name: 'some, any, a, no', gen: genSome },
    g_few: { topic: 'g_quant', name: 'a few, a little, much, many', gen: genFew }
  };
  global.Brujula.addExercises('gra', { ERR, SUBS });
  global.GraKit.PR = PR; global.GraKit.QN = QN; global.GraKit.plw = plw; global.GraKit.UNC = UNC; global.GraKit.CNT = CNT;
})(typeof window !== 'undefined' ? window : globalThis);
