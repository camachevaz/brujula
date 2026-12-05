/* Brújula · Grammar: periodo 2: temas, explicaciones, plan de vacaciones, Detective y laboratorio */
(function (global) {
  'use strict';
  const { pick } = global.Kit; const K = global.GraKit;
  const yt = (q) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
  const S = (st, title, ch, url) => ({ st, title, ch, url });
  const en = (t) => '<span class="en">' + t + '</span>';

  ['g_ps', 'g_pc', 'g_stat', 'g_fut', 'g_past', 'g_pastc', 'g_mix', 'g_be', 'g_sp_s', 'g_sp_ing', 'g_sp_past'].forEach((id) => { const t = Content.byId(id); if (t) t.kind = 'repaso'; });

  const TOPICS = [
    {
      id: 'g_pron', kind: 'tema', title: 'Subject and object pronouns',
      summary: 'I / me, he / him, we / us…: cuál va antes del verbo y cuál después.',
      prereq: [], subs: ['g_pron_subj', 'g_pron_obj', 'g_pron_mc'], lab: ['g_pronombres'],
      lenses: [
        {
          id: 'g-pron-tabla', kind: 'patron', title: 'La tabla de dos columnas',
          html: `<table class="tbl gtab"><tr><th>Subject (hace la acción)</th><th>Object (recibe la acción)</th></tr>
<tr><td lang="en">I</td><td lang="en">me</td></tr><tr><td lang="en">you</td><td lang="en">you</td></tr><tr><td lang="en">he</td><td lang="en">him</td></tr><tr><td lang="en">she</td><td lang="en">her</td></tr><tr><td lang="en">it</td><td lang="en">it</td></tr><tr><td lang="en">we</td><td lang="en">us</td></tr><tr><td lang="en">they</td><td lang="en">them</td></tr></table>
<p>${en('<b>She</b> loves <b>him</b>.')} · ${en('<b>He</b> loves <b>her</b>.')} · ${en('<b>We</b> called <b>them</b>.')} · ${en('<b>They</b> called <b>us</b>.')}</p>`
        },
        {
          id: 'g-pron-lugar', kind: 'paso', title: '¿Antes o después del verbo?',
          html: `<ol><li>Busca el <b>verbo</b> de la oración.</li><li>Si el espacio está <b>antes</b> del verbo (quien hace la acción) → <b>subject</b>: I, he, she, we, they.</li>
<li>Si está <b>después</b> del verbo o después de una preposición (to, for, with, at) → <b>object</b>: me, him, her, us, them.</li></ol>
<div class="ex"><p>${en('My friend and I have money. → <b>We</b> can go shopping.')} (antes de can go)</p><p>${en('Do you know that man? → Do you know <b>him</b>?')} (después de know)</p><p>${en('He gave the candy to <b>us</b>.')} (después de to)</p></div>
<p class="small muted">Truco: si en español dirías “a mí, a él, a nosotros”, en inglés va el de objeto.</p>`
        },
        {
          id: 'g-pron-historia', kind: 'historia', title: 'Mike and I… o Mike and me',
          html: `<p>Quita a la otra persona y fíjate cómo suena:</p>
<ul><li>${en('Mike and ___ went to the stadium.')} → ${en('<b>I</b> went')} (no ${en('me went')}) → ${en('Mike and <b>I</b> went…')}</li>
<li>${en('Can you come with Ana and ___?')} → ${en('come with <b>me</b>')} → ${en('with Ana and <b>me</b>')}</li></ul>
<p>Y con ${en('we / us')}: ${en('We gave him the money, and he gave <b>us</b> the candy')} (no ${en('he gave me')}: éramos varios).</p>`
        }
      ],
      videos: [S('Pronombres', 'Subject and object pronouns', 'YouTube', yt('subject and object pronouns explicación en español')), S('Pronombres', 'Pronombres personales en inglés', 'YouTube', yt('pronombres personales sujeto y objeto inglés ejercicios'))]
    },
    {
      id: 'g_refl', kind: 'tema', title: 'Reflexive pronouns',
      summary: 'myself, himself, themselves…: cuándo se usan y cómo se escriben.',
      prereq: ['g_pron'], subs: ['g_refl'], lab: ['g_pronombres'],
      lenses: [
        {
          id: 'g-refl-tabla', kind: 'patron', title: '-self para uno, -selves para varios',
          html: `<table class="tbl gtab"><tr><th>Subject</th><th>Reflexive</th></tr>
<tr><td lang="en">I</td><td lang="en">my<b>self</b></td></tr><tr><td lang="en">you (tú)</td><td lang="en">your<b>self</b></td></tr><tr><td lang="en">he</td><td lang="en">him<b>self</b></td></tr><tr><td lang="en">she</td><td lang="en">her<b>self</b></td></tr><tr><td lang="en">it</td><td lang="en">it<b>self</b></td></tr>
<tr><td lang="en">we</td><td lang="en">our<b>selves</b></td></tr><tr><td lang="en">you (ustedes)</td><td lang="en">your<b>selves</b></td></tr><tr><td lang="en">they</td><td lang="en">them<b>selves</b></td></tr></table>
<p>Uno → <b>-self</b>. Varios → <b>-selves</b>. Son una sola palabra.</p>
<p class="small muted">Ojo: es ${en('himself')} (de him), no ${en('hisself')} ni ${en('himselves')}; y ${en('themselves')} (de them), no ${en('theirselves')}.</p>`
        },
        {
          id: 'g-refl-cuando', kind: 'historia', title: 'Cuándo se usan',
          html: `<p><b>1. La acción regresa a quien la hace:</b> ${en('Sarah looked at <b>herself</b> in the mirror.')} (Sarah se miró a sí misma.) ${en('He hurt <b>himself</b> playing football.')}</p>
<p><b>2. Con by = solo, sin ayuda:</b> ${en('I made this sandwich by <b>myself</b>.')} ${en('I always do my homework by <b>myself</b>.')}</p>
<p>Compara: ${en('She looked at <b>her</b>')} (miró a otra mujer) y ${en('She looked at <b>herself</b>')} (se miró a ella misma).</p>`
        }
      ],
      videos: [S('Reflexivos', 'Reflexive pronouns', 'YouTube', yt('reflexive pronouns myself yourself explicación en español'))]
    },
    {
      id: 'g_count', kind: 'tema', title: 'Countable and uncountable',
      summary: 'Qué se cuenta y qué no, y cómo medir lo incontable: a bottle of, a slice of, two loaves of…',
      prereq: [], subs: ['g_count_cls', 'g_cont', 'g_quant_pl'], lab: ['g_super'],
      lenses: [
        {
          id: 'g-count-grupos', kind: 'patron', title: 'Los cinco grupos de incontables',
          html: `<table class="tbl"><tr><th>Grupo</th><th>Ejemplos</th></tr>
<tr><td><b>A.</b> Sin partes separadas</td><td lang="en">milk, water, oil, yogurt, soup, bread, meat, butter, paper, air, electricity</td></tr>
<tr><td><b>B.</b> Partes muy pequeñas</td><td lang="en">rice, salt, sugar, hair, sand, snow, popcorn, corn</td></tr>
<tr><td><b>C.</b> Categorías</td><td lang="en">money (dollars, coins), food, furniture (chairs, tables), clothing, mail (letters), fruit (apples), makeup, homework (exercises), jewelry</td></tr>
<tr><td><b>D.</b> Ideas (abstractas)</td><td lang="en">love, happiness, advice, education, luck, time, knowledge, patience</td></tr>
<tr><td><b>E.</b> Materias</td><td lang="en">history, math, English, music, biology, art</td></tr></table>
<p>Los incontables <b>no llevan a / an</b> ni plural: ${en('some money')} (no ${en('a money')} ni ${en('moneys')}). Lo que está entre paréntesis en el grupo C sí es contable: ${en('three dollars, two chairs')}.</p>`
        },
        {
          id: 'g-quant-lista', kind: 'visual', title: 'Recipientes, porciones y medidas',
          html: `<div class="qgrid"><div><h4>Recipiente</h4><p lang="en">a bottle of water · a carton of milk · a jar of pickles · a can of soda · a glass of water · a cup of yogurt · a bag of flour · a box of paper clips</p></div>
<div><h4>Porción</h4><p lang="en">a slice / piece of bread · a piece of cake · a strip of bacon · a bowl of soup · a piece / sheet of paper · a slice of pizza · a scoop of ice cream · a stick of butter</p></div>
<div><h4>Medida</h4><p lang="en">an ounce of sugar · a quart of oil · a pound of meat · a gallon of milk</p></div>
<div><h4>Forma o pieza entera</h4><p lang="en">a loaf of bread · a head of lettuce · a roll of film · a bar / piece of candy</p></div></div>
<p><a href="#/lab/g_super" class="btn ghost sm">Armar la lista del súper</a></p>`
        },
        {
          id: 'g-quant-plural', kind: 'paso', title: 'Dos botellas de agua',
          html: `<ol><li>El incontable <b>no cambia</b>: ${en('water')} sigue siendo ${en('water')}.</li><li>El que va en plural es el <b>recipiente</b>: ${en('bottle → bottles')}.</li><li>Fíjate en los plurales especiales: ${en('box → boxes, glass → glasses, loaf → loaves')}.</li></ol>
<div class="ex"><p>${en('two <b>bottles</b> of water')} ✓ · ${en('two bottle of waters')} ✗</p><p>${en('three <b>loaves</b> of bread')} ✓ · ${en('three loafs of breads')} ✗</p></div>`
        }
      ],
      videos: [S('Countable', 'Countable and uncountable nouns', 'YouTube', yt('countable and uncountable nouns explicación en español')), S('Cantidades', 'Containers and quantities', 'YouTube', yt('containers and quantities a bottle of a loaf of english'))]
    },
    {
      id: 'g_quant', kind: 'tema', title: 'Some, any, a few, a little',
      summary: 'some / any / a / no con There is / There are, y a few, a little, much, many.',
      prereq: ['g_count'], subs: ['g_some', 'g_few'], lab: ['g_super'],
      lenses: [
        {
          id: 'g-some-tabla', kind: 'patron', title: 'La tabla de la clase',
          html: `<table class="tbl"><tr><th></th><th>Singular countable</th><th>Plural countable</th><th>Uncountable</th></tr>
<tr><td><b>+</b></td><td lang="en">There's <b>a</b> clock in the kitchen.</td><td lang="en">There are <b>some</b> windows…</td><td lang="en">There's <b>some</b> rice…</td></tr>
<tr><td><b>−</b></td><td lang="en">There isn't <b>a</b> clock…</td><td lang="en">There aren't <b>any</b> windows…</td><td lang="en">There isn't <b>any</b> rice…</td></tr>
<tr><td><b>?</b></td><td lang="en">Is there <b>a</b> clock…?</td><td lang="en">Are there <b>any</b> windows…?</td><td lang="en">Is there <b>any</b> rice…?</td></tr></table>
<p><b>no</b> = not any, con el verbo en afirmativo: ${en('There is <b>no</b> sugar in my coffee')} = ${en("There isn't <b>any</b> sugar")}.</p>
<p class="small muted">Excepción: al ofrecer algo se usa some aunque sea pregunta: ${en('Would you like <b>some</b> tea?')}</p>`
        },
        {
          id: 'g-few-tabla', kind: 'paso', title: 'Contable o no: elige la palabra',
          html: `<ol><li>Mira el sustantivo: ¿se puede contar? (${en('questions, books')} sí; ${en('time, water, money')} no)</li><li>Elige:</li></ol>
<table class="tbl"><tr><th></th><th>Countable (plural)</th><th>Uncountable</th></tr><tr><td>poquito</td><td lang="en"><b>a few</b> questions</td><td lang="en"><b>a little</b> time</td></tr><tr><td>mucho</td><td lang="en"><b>many</b> books</td><td lang="en"><b>much</b> money</td></tr><tr><td>¿cuánto?</td><td lang="en">How <b>many</b> students?</td><td lang="en">How <b>much</b> water?</td></tr><tr><td>varios</td><td lang="en"><b>several</b> apples</td><td>no se usa</td></tr></table>`
        },
        {
          id: 'g-some-historia', kind: 'historia', title: 'Revisando la alacena',
          html: `<p>${en('Mónica: Let\'s go shopping. Is there <b>any</b> milk?')}</p><p>${en('Stephen: No, there isn\'t <b>any</b> milk, but there are <b>some</b> eggs.')}</p><p>${en('Mónica: How <b>many</b> eggs?')}</p><p>${en('Stephen: Only <b>a few</b>. And there is <b>a little</b> bread.')}</p><p>${en('Mónica: OK, we need a carton of milk and a loaf of bread.')}</p>
<p>Fíjate: <b>any</b> en la pregunta y en el negativo; <b>some</b> en el afirmativo; <b>a few</b> con eggs (se cuentan), <b>a little</b> con bread (no se cuenta).</p>`
        }
      ],
      videos: [S('Some / any', 'Some and any', 'YouTube', yt('some any a no explicación en español inglés')), S('Few / little', 'A few, a little, much, many', 'YouTube', yt('a few a little much many explicación en español'))]
    }
  ];
  Brujula.addTopics('gra', TOPICS);

  /* ---------- Detective ---------- */
  const DT = Brujula.subjects.gra.detective;
  const add = (k, fn) => { fn.p2 = true; DT.D[k] = fn; };
  add('G_REFL_FORM', () => { const w = pick([['He', 'himself', 'himselves'], ['They', 'themselves', 'theirselves'], ['He', 'himself', 'hisself']]);
    return { topic: 'g_refl', err: 'G_REFL_FORM', prompt: 'Completa: ' + en(`${w[0]} made the cake by ___.`), wrong: 1, steps: [`Sujeto: ${w[0]} → reflexivo`, 'Escribo: ' + en(w[2]), 'Resultado: ' + en(`${w[0]} made the cake by ${w[2]}.`)], fix: `Se forma con ${w[1] === 'himself' ? 'him' : 'them'}: ${en(`${w[0]} made the cake by <b>${w[1]}</b>.`)}` }; });
  add('G_PRON_WHO', () => ({ topic: 'g_pron', err: 'G_PRON_WHO', prompt: 'Completa: ' + en('We gave him the money, and he gave ___ the candy.'), wrong: 1, steps: ['Después de gave va un pronombre de objeto', 'Quienes recibieron somos nosotros… escribo ' + en('me'), 'Resultado: ' + en('…and he gave me the candy.')], fix: `Eran varias personas (we) → objeto <b>us</b>: ${en('he gave <b>us</b> the candy.')}` }));
  add('G_PRON_OS', () => ({ topic: 'g_pron', err: 'G_PRON_OS', prompt: 'Completa: ' + en('My friend and ___ went to the concert.'), wrong: 1, steps: ['El espacio está antes del verbo went', 'Escribo ' + en('me'), 'Resultado: ' + en('My friend and me went to the concert.')], fix: `Antes del verbo va el de sujeto: ${en('My friend and <b>I</b> went…')} (quita “my friend and”: ${en('I went')}, no ${en('me went')}).` }));
  add('G_QPL', () => { const [n, g] = pick([['water', 'bottle'], ['bread', 'loaf'], ['soda', 'can'], ['milk', 'carton']]);
    return { topic: 'g_count', err: 'G_QPL', prompt: 'Escribe en plural: ' + en(`three (${g} of ${n})`), wrong: 1, steps: [`${n} es incontable`, `Pongo en plural las dos palabras: ${en(`${g}s of ${n}s`)}`, 'Resultado: ' + en(`three ${g}s of ${n}s`)], fix: `${n} no cambia; solo el recipiente: ${en(`three <b>${K.plw(g)}</b> of ${n}`)}` }; });
  add('G_SOME_ANY', () => ({ topic: 'g_quant', err: 'G_SOME_ANY', prompt: 'Completa: ' + en("There aren't ___ cookies on the table."), wrong: 1, steps: ['cookies es contable y está en plural', 'Escribo ' + en('some'), 'Resultado: ' + en("There aren't some cookies on the table.")], fix: `Es negativa → <b>any</b>: ${en("There aren't <b>any</b> cookies on the table.")}` }));
  add('G_FEW_LITTLE', () => ({ topic: 'g_quant', err: 'G_FEW_LITTLE', prompt: 'Completa: ' + en('She has ___ questions.'), wrong: 0, steps: ['questions es incontable', 'Entonces va ' + en('a little'), 'Resultado: ' + en('She has a little questions.')], fix: `questions se cuenta (one question, two questions) → ${en('She has <b>a few</b> questions.')}` }));
  add('G_MUCH_MANY', () => ({ topic: 'g_quant', err: 'G_MUCH_MANY', prompt: 'Completa: ' + en('How ___ money do you have?'), wrong: 1, steps: ['Pregunto por una cantidad', 'Uso ' + en('many'), 'Resultado: ' + en('How many money do you have?')], fix: `money es incontable → ${en('How <b>much</b> money do you have?')}` }));
  add('G_COUNT', () => ({ topic: 'g_count', err: 'G_COUNT', prompt: 'Completa: ' + en('Can you give me ___ advice?'), wrong: 1, steps: ['Necesito un consejo', 'advice es contable: escribo ' + en('an'), 'Resultado: ' + en('Can you give me an advice?')], fix: `advice es incontable (grupo D): ${en('Can you give me <b>some</b> advice?')} o ${en('a piece of advice')}.` }));
  // Los casos nuevos pesan más
  const make0 = DT.make;
  DT.make = function (errCounts) {
    const keys = Object.keys(DT.D); const w = keys.map((k) => (DT.D[k].p2 ? 3 : 1) + 2 * Math.min(4, (errCounts && errCounts[k.replace(/\d+$/, '')]) || 0));
    let r = Math.random() * w.reduce((x, y) => x + y, 0), k = keys[keys.length - 1];
    for (let i = 0; i < keys.length; i++) { r -= w[i]; if (r <= 0) { k = keys[i]; break; } }
    const it = DT.D[k](); it.sentence = true; it.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); return it;
  };
  DT.kinds = Object.keys(DT.D); void make0;

  /* ---------- Laboratorio ---------- */
  const LAB = {};
  LAB.g_pronombres = {
    title: 'Tabla de pronombres', topic: 'g_pron',
    desc: 'Elige una persona y mira sus tres formas: sujeto, objeto y reflexivo, en la misma oración.',
    mount(el) {
      const P = K.PR; const keys = ['i', 'you', 'he', 'she', 'it', 'we', 'youpl', 'they']; const lab = { i: 'I', you: 'you (tú)', he: 'he', she: 'she', it: 'it', we: 'we', youpl: 'you (ustedes)', they: 'they' };
      let cur = 'she';
      el.innerHTML = `<div class="seg wrap" role="group" aria-label="persona">${keys.map((k) => `<button type="button" data-k="${k}">${lab[k]}</button>`).join('')}</div><div id="pT"></div>`;
      function draw() {
        el.querySelectorAll('[data-k]').forEach((b) => b.classList.toggle('on', b.dataset.k === cur)); const p = P[cur];
        const S = p.s === 'i' ? 'I' : p.s.charAt(0).toUpperCase() + p.s.slice(1); const v3 = ['he', 'she', 'it'].includes(cur);
        el.querySelector('#pT').innerHTML = `<table class="tbl gtab"><tr><th>Subject</th><th>Object</th><th>Reflexive</th></tr><tr><td lang="en"><b>${p.s === 'i' ? 'I' : p.s}</b></td><td lang="en"><b>${p.o}</b></td><td lang="en"><b>${p.r}</b></td></tr></table>
          <div class="ex" lang="en"><p><b>${S}</b> ${v3 ? 'likes' : 'like'} music.</p><p>Everybody likes <b>${p.o}</b>.</p><p>${S} made a cake by <b>${p.r}</b>.</p></div>`;
      }
      el.querySelectorAll('[data-k]').forEach((b) => b.addEventListener('click', () => { cur = b.dataset.k; draw(); })); draw();
    }
  };
  LAB.g_super = {
    title: 'La lista del súper', topic: 'g_count',
    desc: 'Elige un producto y cuántos quieres. La lista se escribe sola en inglés, con su recipiente y en plural si hace falta.',
    mount(el) {
      const QN = K.QN; const st = { i: 0, n: 2, w: 0 };
      el.innerHTML = `<div class="lab-ctrl"><label class="small">Producto <select id="sP">${QN.map(([n], i) => `<option value="${i}">${n}</option>`).join('')}</select></label>
        <div class="stepper" data-id="n"><span class="lbl">¿Cuántos?</span><button type="button" data-d="-1" aria-label="menos">−</button><output>2</output><button type="button" data-d="1" aria-label="más">+</button></div></div>
        <div class="seg wrap" id="sW" role="group" aria-label="recipiente"></div><p class="big-expr" lang="en" id="sOut"></p><div class="ex" id="sEx"></div><ul class="small" id="sList"></ul>
        <div class="row gap"><button type="button" class="btn sm" id="sAdd">Agregar a la lista</button><button type="button" class="btn ghost sm" id="sClr">Borrar lista</button></div>`;
      const nums = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']; const list = [];
      const phrase = () => { const [n, good] = QN[st.i]; const g = good[st.w] || good[0]; return (st.n === 1 ? (/^[aeiou]/.test(g) ? 'an' : 'a') : nums[st.n]) + ' ' + (st.n === 1 ? g : K.plw(g)) + ' of ' + n; };
      function draw() {
        const [n, good] = QN[st.i]; if (st.w >= good.length) st.w = 0;
        el.querySelector('#sW').innerHTML = good.map((g, i) => `<button type="button" data-w="${i}" class="${i === st.w ? 'on' : ''}">${g}</button>`).join('');
        el.querySelectorAll('[data-w]').forEach((b) => b.addEventListener('click', () => { st.w = Number(b.dataset.w); draw(); }));
        const unc = !/s$/.test(n) || n === 'gas';
        el.querySelector('#sOut').innerHTML = `<b>${phrase()}</b>`;
        el.querySelector('#sEx').innerHTML = `<p><b>${n}</b> es ${unc ? '<b>uncountable</b>: no cambia; el plural va en el recipiente' : '<b>countable</b> (plural)'}.</p><p lang="en">${unc ? `Is there any ${n}? · There isn't any ${n}. · How much ${n} do we need?` : `Are there any ${n}? · There aren't any ${n}. · How many ${n} do we need?`}</p>`;
        el.querySelector('#sList').innerHTML = list.map((x) => `<li lang="en">${x}</li>`).join('');
      }
      el.querySelector('#sP').addEventListener('change', (e) => { st.i = Number(e.target.value); st.w = 0; draw(); });
      el.querySelectorAll('.stepper button').forEach((b) => b.addEventListener('click', () => { st.n = Math.max(1, Math.min(10, st.n + Number(b.dataset.d))); el.querySelector('.stepper output').textContent = st.n; draw(); }));
      el.querySelector('#sAdd').addEventListener('click', () => { list.push(phrase()); draw(); });
      el.querySelector('#sClr').addEventListener('click', () => { list.length = 0; draw(); });
      draw();
    }
  };
  Brujula.addLabs('gra', LAB);

  const PLAN = [
    { day: 'Sesión 1', items: [{ t: 'Diagnóstico corto', href: '#/diagnostico', key: 'diag' }, { t: 'Subject and object pronouns', href: '#/tema/g_pron', key: 'lens:g_pron' }, { t: 'Laboratorio: Tabla de pronombres', href: '#/lab/g_pronombres', key: 'lab:g_pronombres' }, { t: 'Practicar pronombres', href: '#/practica/g_pron', key: 'prac:g_pron' }] },
    { day: 'Sesión 2', items: [{ t: 'Reflexive pronouns', href: '#/tema/g_refl', key: 'lens:g_refl' }, { t: 'Practicar reflexivos', href: '#/practica/g_refl', key: 'prac:g_refl' }] },
    { day: 'Sesión 3', items: [{ t: 'Countable and uncountable', href: '#/tema/g_count', key: 'lens:g_count' }, { t: 'Laboratorio: La lista del súper', href: '#/lab/g_super', key: 'lab:g_super' }, { t: 'Practicar cantidades', href: '#/practica/g_count', key: 'prac:g_count' }] },
    { day: 'Sesión 4', items: [{ t: 'Some, any, a few, a little', href: '#/tema/g_quant', key: 'lens:g_quant' }, { t: 'Practicar some / any', href: '#/practica/g_quant', key: 'prac:g_quant' }, { t: 'Detective de errores', href: '#/detective', key: 'det' }] },
    { day: 'Sesión 5', items: [{ t: 'Repaso de mis errores', href: '#/practica/errores', key: 'rep' }, { t: 'Simulacro de examen', href: '#/simulacro', key: 'sim' }] }
  ];
  Object.assign(Content.LENS_SUBS, {
    'g-pron-tabla': ['g_pron_obj', 'g_pron_subj'], 'g-pron-lugar': ['g_pron_obj', 'g_pron_subj'], 'g-pron-historia': ['g_pron_mc'],
    'g-refl-tabla': ['g_refl'], 'g-refl-cuando': ['g_refl'], 'g-count-grupos': ['g_count_cls'], 'g-quant-lista': ['g_cont'], 'g-quant-plural': ['g_quant_pl'],
    'g-some-tabla': ['g_some'], 'g-few-tabla': ['g_few'], 'g-some-historia': ['g_some', 'g_few']
  });
  Object.assign(Content.ERR_RECS, {
    G_NOVERB: 'La etiqueta “verbo: …” indica qué verbo usar; pedir que lea en voz alta la oración completa antes de revisar.',
    G_PRON_SO: 'Ubicar el verbo y decidir si el espacio va antes (sujeto) o después (objeto).',
    G_PRON_OS: 'Probar quitando a la otra persona: “Mike and I went” → “I went”.',
    G_PRON_WHO: 'Preguntar quién es: ¿hombre, mujer, cosa, varios, “otra persona y yo”?',
    G_REFL_FORM: 'Escribir la tabla de reflexivos y fijarse en himself / themselves (de him / them).',
    G_REFL_NUM: 'Uno → -self, varios → -selves; marcar con color la terminación.',
    G_REFL_OBJ: 'Con “by” (solo) o cuando se hace algo a sí mismo, va el reflexivo.',
    G_COUNT: 'Repasar los cinco grupos de incontables del cuaderno con tarjetas.',
    G_CONT: 'Usar la lista del súper del laboratorio para asociar cada producto con su recipiente.',
    G_QPL: 'El plural va en el recipiente; repasar loaves, boxes, glasses.',
    G_SOME_ANY: 'Tabla de some / any con +, −, ?; subrayar si la oración es negativa o pregunta.',
    G_A_SOME: 'Decidir primero si el sustantivo es singular contable (a / an).',
    G_NO: 'no va con verbo afirmativo; any con verbo negativo. Nunca juntos.',
    G_FEW_LITTLE: 'Antes de elegir, preguntar: ¿se cuenta? → a few; ¿no se cuenta? → a little.',
    G_MUCH_MANY: 'many con lo que se cuenta, much con lo que no; practicar con How much / How many.'
  });
  Brujula.subject('gra', {
    summary: 'Pronombres (sujeto, objeto, reflexivos), countable / uncountable, cantidades y some / any.',
    exam: { date: '2027-02-23', label: 'Exámenes del trimestre (del 23 de febrero al 4 de marzo)' },
    examTopics: ['g_pron', 'g_refl', 'g_count', 'g_quant'],
    periodStart: '2026-11-26', planTitle: 'Plan de vacaciones', plan: PLAN,
    diag: ['g_pron_subj', 'g_pron_obj', 'g_pron_mc', 'g_refl', 'g_refl', 'g_count_cls', 'g_cont', 'g_quant_pl', 'g_some', 'g_few'],
    sim: { g_pron: ['g_pron_subj', 'g_pron_obj', 'g_pron_obj', 'g_pron_mc'], g_refl: ['g_refl', 'g_refl', 'g_refl'], g_count: ['g_count_cls', 'g_cont', 'g_quant_pl', 'g_quant_pl'], g_quant: ['g_some', 'g_some', 'g_few', 'g_few'] }
  });
})(window);
