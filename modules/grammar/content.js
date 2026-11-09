/* Brújula · Grammar — temas, explicaciones, videos y plan
   Explicaciones en español con ejemplos en inglés, siguiendo el orden y las tablas de sus apuntes. */
(function (global) {
  'use strict';
  const yt = (q) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
  const S = (st, title, ch, q) => ({ st, title, ch, url: yt(q) });
  // Colores: sujeto (azul), auxiliar (naranja), verbo (verde)
  const s = (x) => `<span class="g-s">${x}</span>`, a = (x) => `<span class="g-a">${x}</span>`, v = (x) => `<span class="g-v">${x}</span>`, x = (t) => `<span class="g-x">${t}</span>`;
  const en = (t) => `<span class="en">${t}</span>`;
  const leyenda = `<p class="small muted">Colores: ${s('sujeto')} · ${a('auxiliar')} · ${v('verbo')}</p>`;
  const vids = (tema) => [
    S('Más canales', tema + ' — Francisco Ochoa (pacho8a)', 'Francisco Ochoa', tema + ' pacho8a'),
    S('Más canales', tema + ' — Linguriosa', 'Linguriosa', tema + ' Linguriosa'),
    S('Más canales', tema + ' — Woodward Español', 'Woodward Español', tema + ' Woodward Español'),
    S('Más canales', tema + ' — Smile and Learn', 'Smile and Learn', tema + ' Smile and Learn inglés'),
    S('Más canales', tema + ' — BBC Learning English (en inglés)', 'BBC Learning English', tema + ' BBC Learning English')
  ];
  const timeline = (on) => `<div class="tl" role="img" aria-label="línea del tiempo"><div class="tl-line"></div>${[['past', 'Past', 'yesterday, last…, ago'], ['now', 'Now', 'now, at the moment'], ['future', 'Future', 'tomorrow, next…']].map(([k, t, d]) => `<span class="${on.includes(k) ? 'on' : ''}"><b>${t}</b>${d}</span>`).join('')}</div>`;

  const TOPICS = [
    /* ================= BASES ================= */
    {
      id: 'g_be', kind: 'fund', title: 'Sujetos y verbo to be',
      summary: 'Los dos “equipos” de sujetos (I, you, we, they / he, she, it) y am, is, are, was, were. Todo lo demás depende de esto.',
      prereq: [], subs: ['g_be', 'g_subj'], lab: ['g_builder'],
      lenses: [
        {
          id: 'g-be-equipos', kind: 'patron', title: 'Los dos equipos',
          html: `<p>Casi todas las reglas de tus apuntes dividen a los sujetos en <b>dos columnas</b>. Apréndete los equipos y ya tienes la mitad:</p>
<table class="gtab"><tr><th>Equipo 1: I, you, we, they</th><th>Equipo 2: he, she, it</th></tr>
<tr><td>verbo base: ${en('they play')}</td><td>verbo + s: ${en('she plays')}</td></tr>
<tr><td>${en('do / don\'t')}</td><td>${en('does / doesn\'t')}</td></tr>
<tr><td>${en('are')} (pero ${en('I am')})</td><td>${en('is')}</td></tr>
<tr><td>${en('were')} (pero ${en('I was')})</td><td>${en('was')}</td></tr></table>
<p><b>I</b> es un caso especial: va con el equipo 1 en casi todo, pero tiene su propio ${en('am')} y en pasado va con ${en('was')}.</p>
<p>¿Y si el sujeto es un nombre? Cámbialo por su pronombre: ${en('My sister')} → ${en('she')} (equipo 2); ${en('My friends')} → ${en('they')} (equipo 1); ${en('Ana and I')} → ${en('we')} (equipo 1).</p>`
        },
        {
          id: 'g-be-pasos', kind: 'paso', title: 'am, is, are en dos preguntas',
          html: `<ol><li><b>¿Es pasado o presente?</b> Busca ${en('yesterday, last…, ago')} (pasado) o ${en('now, today')} (presente).</li>
<li><b>¿Quién es el sujeto?</b> Cámbialo por su pronombre y elige:</li></ol>
<table class="gtab"><tr><th></th><th>Presente</th><th>Pasado</th></tr><tr><td>I</td><td>${en('am')}</td><td>${en('was')}</td></tr><tr><td>he, she, it</td><td>${en('is')}</td><td>${en('was')}</td></tr><tr><td>you, we, they</td><td>${en('are')}</td><td>${en('were')}</td></tr></table>
<div class="ex"><p>${en('My parents ___ at home yesterday.')} → my parents = they → pasado → <b>${en('were')}</b></p><p>${en('Carmen ___ tired now.')} → Carmen = she → presente → <b>${en('is')}</b></p></div>`
        },
        {
          id: 'g-be-ojo', kind: 'visual', title: 'Palabras que se parecen',
          html: `<p>Al escribir rápido, algunas palabras se confunden. Cuidado con estas:</p>
<table class="gtab"><tr><th>Escribe</th><th>No</th><th>Por qué</th></tr>
<tr><td>${en('you')}</td><td>${x('yo')}</td><td>“yo” es español; en inglés “tú” es <b>you</b>.</td></tr>
<tr><td>${en('it')}</td><td>${x('its')}</td><td><b>its</b> significa “su” (${en('its name')}). El sujeto es <b>it</b>.</td></tr>
<tr><td>${en('we')}</td><td>${x('whe')}</td><td>Solo dos letras: <b>we</b>.</td></tr>
<tr><td>${en('doesn\'t')}</td><td>${x('doe\'snt')}</td><td>El apóstrofo ocupa el lugar de la o de not: does n<b>o</b>t → doesn<b>'</b>t.</td></tr></table>
<p>Y una que es de idea, no de letras: en “el verbo va en forma base”, quien cambia es el <b>verbo</b>, no el sujeto. El sujeto nunca cambia.</p>`
        }
      ],
      videos: vids('verb to be am is are')
    },
    {
      id: 'g_sp_s', kind: 'fund', title: 'Ortografía: -s, -es, -ies',
      summary: 'Cómo se escribe el verbo con he, she, it en present simple: plays, watches, studies, has.',
      prereq: ['g_be'], subs: ['g_sp_s'], lab: [],
      lenses: [
        {
          id: 'g-sps-reglas', kind: 'patron', title: 'Las cuatro reglas',
          html: `<table class="gtab"><tr><th>Si el verbo termina en…</th><th>Se agrega</th><th>Ejemplos</th></tr>
<tr><td>casi todos</td><td><b>-s</b></td><td>${en('play → plays, eat → eats, run → runs')}</td></tr>
<tr><td>-ch, -sh, -s, -x, -o</td><td><b>-es</b></td><td>${en('watch → watches, wash → washes, fix → fixes, go → goes, do → does')}</td></tr>
<tr><td>consonante + y</td><td>y → <b>-ies</b></td><td>${en('study → studies, try → tries, fly → flies')}</td></tr>
<tr><td>vocal + y</td><td><b>-s</b></td><td>${en('play → plays, buy → buys')}</td></tr></table>
<p>Y uno especial: ${en('have → has')}.</p>`
        },
        {
          id: 'g-sps-sonido', kind: 'paso', title: '¿Cabe otra sílaba?',
          html: `<p>Truco con el oído: di el verbo en voz alta con -s.</p>
<ul><li>Si suena raro pegar la s (${en('watchs')}, ${en('fixs')}), necesita una sílaba extra: <b>-es</b> → ${en('watch-es, fix-es')}.</li>
<li>Si termina en consonante + <b>y</b>, la y se vuelve <b>i</b> antes de -es: ${en('stud<b>ies</b>')}.</li>
<li>${en('go')} y ${en('do')} son cortitos: ${en('goes, does')}.</li></ul>
<p>Esta misma regla sirve para los plurales: ${en('box → boxes, baby → babies')}.</p>`
        }
      ],
      videos: vids('third person s es ies')
    },
    {
      id: 'g_sp_ing', kind: 'fund', title: 'Ortografía: -ing',
      summary: 'Cómo se escribe el verbo con -ing: making, running, studying.',
      prereq: [], subs: ['g_sp_ing'], lab: [],
      lenses: [
        {
          id: 'g-sping-reglas', kind: 'patron', title: 'Tres reglas para -ing',
          html: `<table class="gtab"><tr><th>Regla</th><th>Ejemplos</th></tr>
<tr><td>Casi todos: <b>+ing</b></td><td>${en('play → playing, eat → eating, study → studying')}</td></tr>
<tr><td>Termina en <b>-e</b>: se quita la e</td><td>${en('make → making, dance → dancing, write → writing')}</td></tr>
<tr><td>Consonante-vocal-consonante y una sílaba fuerte: <b>dobla</b> la última</td><td>${en('run → running, swim → swimming, sit → sitting, stop → stopping, begin → beginning')}</td></tr></table>
<p>Ojo: con -ing la <b>y se queda</b> (${en('studying, playing')}). Y ${en('see → seeing')} (ee no se quita).</p>`
        },
        {
          id: 'g-sping-cvc', kind: 'visual', title: 'Consonante-vocal-consonante',
          html: `<p>Mira las tres últimas letras:</p>
<div class="ex"><p class="mono">r <b>u</b> n → c v c → ru<b>nn</b>ing</p><p class="mono">s w <b>i</b> m → c v c → swi<b>mm</b>ing</p><p class="mono">r <b>e</b> a d → v v c → reading (no se dobla)</p><p class="mono">p l <b>a</b> y → termina en y → playing (no se dobla)</p></div>
<p>Si hay <b>dos vocales</b> juntas (read, eat, sleep) o termina en w, x, y, no se dobla.</p>`
        }
      ],
      videos: vids('ing spelling rules')
    },
    {
      id: 'g_sp_past', kind: 'fund', title: 'Pasado: -ed e irregulares',
      summary: 'El pasado (V2) de los verbos regulares (played, studied, stopped) y de los irregulares (went, ate, saw).',
      prereq: [], subs: ['g_sp_ed', 'g_irreg'], lab: [],
      lenses: [
        {
          id: 'g-ed-reglas', kind: 'patron', title: 'Reglas de -ed',
          html: `<table class="gtab"><tr><th>Regla</th><th>Ejemplos</th></tr>
<tr><td>Casi todos: <b>+ed</b></td><td>${en('play → played, watch → watched, clean → cleaned')}</td></tr>
<tr><td>Termina en -e: solo <b>+d</b></td><td>${en('dance → danced, live → lived, arrive → arrived')}</td></tr>
<tr><td>Consonante + y: <b>-ied</b></td><td>${en('study → studied, try → tried, cry → cried')}</td></tr>
<tr><td>Consonante-vocal-consonante corta: dobla</td><td>${en('stop → stopped, plan → planned')}</td></tr></table>
<p>Vocal + y se queda: ${en('play → played')}.</p>`
        },
        {
          id: 'g-irr-lista', kind: 'patron', title: 'Los irregulares más usados',
          html: `<p>Estos <b>no</b> llevan -ed. Hay que aprenderlos, como las tablas de multiplicar. Agrupados por cómo cambian:</p>
<table class="gtab"><tr><th>Cambia una vocal</th><th>Cambian más</th><th>Terminan en -ought / -aught</th></tr>
<tr><td>${en('sing → sang<br>drink → drank<br>swim → swam<br>begin → began<br>ring → rang<br>run → ran<br>sit → sat<br>win → won<br>come → came<br>get → got')}</td>
<td>${en('go → went<br>eat → ate<br>see → saw<br>have → had<br>do → did<br>make → made<br>take → took<br>write → wrote<br>speak → spoke<br>ride → rode<br>know → knew<br>fly → flew<br>draw → drew<br>give → gave')}</td>
<td>${en('buy → bought<br>think → thought<br>bring → brought<br>teach → taught')}<br><br><b>Iguales:</b> ${en('read → read')} (suena “red”)<br><b>Con -t:</b> ${en('sleep → slept, mean → meant')}</td></tr></table>`
        },
        {
          id: 'g-irr-historia', kind: 'historia', title: 'Un sábado en pasado',
          html: `<p>Lee la historia y fíjate en los verbos irregulares:</p>
<div class="ex">${en('Last Saturday I <b>got</b> up early. I <b>ate</b> breakfast and <b>went</b> to the stadium. Our team <b>won</b> 3–1! After the match we <b>bought</b> ice cream and <b>saw</b> a movie. I <b>slept</b> very well that night.')}</div>
<p>Ninguno lleva -ed: ${en('get → got, eat → ate, go → went, win → won, buy → bought, see → saw, sleep → slept')}.</p>
<p>Y en negativo o pregunta, regresan a su forma base: ${en('I didn\'t <b>go</b>. Did you <b>see</b> it?')}</p>`
        }
      ],
      videos: vids('irregular verbs past simple')
    },

    /* ================= TEMAS DEL EXAMEN ================= */
    {
      id: 'g_ps', kind: 'tema', title: 'Present simple',
      summary: 'Rutinas, hechos y verdades generales. Afirmativo, negativo (don\'t / doesn\'t), preguntas (Do / Does) y palabras de frecuencia.',
      prereq: ['g_be', 'g_sp_s'], subs: ['g_ps_aff', 'g_ps_neg', 'g_ps_q', 'g_ps_freq'], lab: ['g_builder'],
      lenses: [
        {
          id: 'g-ps-tabla', kind: 'patron', title: 'Las tres tablas de tus apuntes',
          html: `<p>Es la misma tabla de dos columnas, tres veces. ${leyenda}</p>
<table class="gtab"><tr><th></th><th>I, you, we, they</th><th>he, she, it</th></tr>
<tr><td><b>+</b></td><td>${s('They')} ${v('eat')} lunch.</td><td>${s('She')} ${v('eats')} lunch.</td></tr>
<tr><td><b>−</b></td><td>${s('They')} ${a('don\'t')} ${v('eat')} lunch.</td><td>${s('She')} ${a('doesn\'t')} ${v('eat')} lunch.</td></tr>
<tr><td><b>?</b></td><td>${a('Do')} ${s('they')} ${v('eat')} lunch?</td><td>${a('Does')} ${s('she')} ${v('eat')} lunch?</td></tr></table>
<p>Fíjate en la columna de he, she, it: la -s aparece <b>una sola vez</b> en cada renglón. En + está en el verbo (eat<b>s</b>); en − y ? se va al auxiliar (doe<b>s</b>) y el verbo se queda en forma base.</p>
<p><b>¿Cuándo se usa?</b> Rutinas (${en('I read a book every night')}), hechos (${en('Water boils at 100 degrees')}) y verdades generales (${en('The Earth revolves around the Sun')}).</p>`
        },
        {
          id: 'g-ps-viaje', kind: 'visual', title: 'La -s viaja',
          html: `<p>Imagina que la -s de he, she, it es una mochila que <b>solo puede cargar una palabra</b>.</p>
<div class="ex"><p>${s('He')} ${v('play<b>s</b>')} tennis. → la mochila la carga el verbo.</p>
<p>${s('He')} ${a('doe<b>s</b>n\'t')} ${v('play')} tennis. → llega doesn't y se lleva la mochila. El verbo queda libre: <b>play</b>.</p>
<p>${a('Doe<b>s</b>')} ${s('he')} ${v('play')} tennis? → igual: la carga Does.</p></div>
<p>Por eso ${x('He doesn\'t plays')} y ${x('Does he plays?')} están mal: serían <b>dos mochilas</b>.</p>
<p>En pasado pasa lo mismo con el -ed: ${en('She played')} → ${en('She didn\'t play')} → ${en('Did she play?')}</p>`
        },
        {
          id: 'g-ps-pasos', kind: 'paso', title: 'Negativo y pregunta, paso a paso',
          html: `<ol><li><b>Encuentra el sujeto</b> y su equipo: I, you, we, they → ${en('do')}; he, she, it → ${en('does')}.</li>
<li><b>Negativo:</b> pon ${en('don\'t')} o ${en('doesn\'t')} antes del verbo. <b>Pregunta:</b> pon ${en('Do')} o ${en('Does')} al principio.</li>
<li><b>Regresa el verbo a su forma base</b>: quítale la -s, -es o -ies.</li>
<li><b>Revisa la contracción</b>: el apóstrofo va donde estaba la o de not.</li></ol>
<div class="ex"><p>${en('She watches TV.')} → she = equipo 2 → ${en('doesn\'t')} → watches → watch → <b>${en('She doesn\'t watch TV.')}</b></p>
<p>${en('They speak German.')} → they = equipo 1 → ${en('Do')} → <b>${en('Do they speak German?')}</b></p></div>
<p class="small muted">Contracciones: ${en('do not = don\'t · does not = doesn\'t')}. Las dos formas son correctas.</p>`
        },
        {
          id: 'g-ps-historia', kind: 'historia', title: 'La rutina de Carmen',
          html: `<p>Carmen es mediocampista en el equipo de su escuela. Esta es su rutina:</p>
<div class="ex">${en('Carmen <b>gets</b> up at 6. She <b>eats</b> breakfast and <b>goes</b> to school. After school, she <b>practices</b> with her team on Tuesdays and Thursdays. She <b>doesn\'t play</b> on Sundays: she <b>watches</b> movies with her family. <b>Does</b> she <b>like</b> homework? No, she <b>doesn\'t</b>!')}</div>
<p>Todo es <b>rutina</b> (lo que hace siempre), por eso va en present simple. Y como Carmen = she, ves la -s en los afirmativos (gets, eats, goes, practices, watches) y ${en('doesn\'t / does')} en el negativo y la pregunta.</p>`
        },
        {
          id: 'g-ps-freq', kind: 'patron', title: 'Palabras de frecuencia',
          html: `<p>Dicen <b>qué tan seguido</b> pasa algo, y son la pista de que la oración va en present simple.</p>
<div class="ex"><p class="mono">always 100% · usually / normally 90% · often 70% · sometimes 50% · never 0%</p></div>
<p><b>¿Dónde van?</b></p><ul><li><b>Antes</b> del verbo: ${en('She <b>always</b> eats breakfast.')} ${en('I <b>sometimes</b> play tennis.')}</li>
<li><b>Después</b> de am / is / are: ${en('He is <b>always</b> late.')}</li></ul>
<p>Las expresiones de tiempo largas van al final: ${en('every day, on Thursdays, at weekends')} → ${en('They go swimming <b>at weekends</b>.')}</p>
<p class="small muted">Complemento: tus apuntes tienen la lista de palabras, pero la nota sobre su lugar quedó incompleta.</p>`
        }
      ],
      videos: vids('present simple')
    },
    {
      id: 'g_pc', kind: 'tema', title: 'Present continuous',
      summary: 'Lo que pasa ahora o es temporal: am / is / are + verbo-ing. Negativo (isn\'t / aren\'t) y preguntas (Is she…?).',
      prereq: ['g_be', 'g_sp_ing'], subs: ['g_pc_aff', 'g_pc_neg', 'g_pc_q'], lab: ['g_builder', 'g_timeline'],
      lenses: [
        {
          id: 'g-pc-tabla', kind: 'patron', title: 'La fórmula: be + -ing',
          html: `<p>Siempre son <b>dos piezas</b>: el verbo to be y el verbo con -ing. ${leyenda}</p>
<table class="gtab"><tr><th></th><th>Ejemplo</th></tr>
<tr><td><b>+</b></td><td>${s('I')} ${a('am')} ${v('eating')} lunch. · ${s('She')} ${a('is')} ${v('watching')} TV. · ${s('We')} ${a('are')} ${v('sleeping')}.</td></tr>
<tr><td><b>−</b></td><td>${s('He')} ${a('isn\'t')} ${v('crying')}. · ${s('They')} ${a('aren\'t')} ${v('learning')}. · ${s('I')} ${a('am not')} ${v('eating')}.</td></tr>
<tr><td><b>?</b></td><td>${a('Is')} ${s('she')} ${v('sleeping')}? · ${a('Are')} ${s('they')} ${v('watching')} TV?</td></tr></table>
<p>Si falta una de las dos piezas, está mal: ${x('She watching TV')} (falta is) o ${x('She is watch TV')} (falta -ing).</p>`
        },
        {
          id: 'g-pc-foto', kind: 'visual', title: 'Una foto de este momento',
          html: `<p>El present continuous es como tomar una <b>foto</b>: muestra lo que está pasando justo ahora, a la mitad.</p>
${timeline(['now'])}
<p>Por eso sus palabras clave son de “ahora”: ${en('now, right now, at the moment, today, Look!, Listen!')}</p>
<div class="ex"><p>${en('Look! The baby <b>is crying</b>.')}</p><p>${en('I <b>am taking</b> a yoga class this week.')} (temporal: solo esta semana)</p></div>
<p>En cambio, el present simple es como un <b>calendario</b>: lo que se repite (${en('every day, always')}).</p>`
        },
        {
          id: 'g-pc-pasos', kind: 'paso', title: 'Negativo y pregunta sin do',
          html: `<p>La trampa más común: usar ${en('don\'t / doesn\'t')} con -ing. En present continuous <b>no hay do</b>: el ayudante es el verbo to be.</p>
<ol><li><b>Negativo:</b> agrega <b>not</b> después de am / is / are → ${en('isn\'t, aren\'t, am not')}.</li>
<li><b>Pregunta:</b> pasa am / is / are <b>antes</b> del sujeto → ${en('Is she…? Are you…?')}</li>
<li>El verbo conserva su <b>-ing</b>.</li></ol>
<div class="ex"><p>${en('She is sleeping.')} → ${en('She <b>isn\'t</b> sleeping.')} → ${en('<b>Is</b> she sleeping?')}</p><p>${x('She doesn\'t sleeping')} ✗</p></div>
<p class="small muted">${en('amn\'t')} no existe: se dice ${en('I\'m not')} o ${en('I am not')}.</p>`
        },
        {
          id: 'g-pc-historia', kind: 'historia', title: 'Normalmente… pero hoy',
          html: `<p>Lee cómo cambia el tiempo cuando cambia la idea:</p>
<div class="ex">${en('Mike usually <b>plays</b> football on Saturdays, but today he <b>is watching</b> the match on TV because it <b>is raining</b>. His sister normally <b>sings</b> in the choir, but this week she <b>is learning</b> to play the guitar.')}</div>
<ul><li><b>usually, normally, on Saturdays</b> → rutina → present simple (plays, sings).</li>
<li><b>today, this week</b> → ahora o temporal → present continuous (is watching, is learning).</li></ul>`
        }
      ],
      videos: vids('present continuous')
    },
    {
      id: 'g_stat', kind: 'tema', title: 'Non-action verbs',
      summary: 'Verbos que no se usan en continuous aunque la oración diga now: know, like, need, want, believe, own…',
      prereq: ['g_pc'], subs: ['g_stat'], lab: [],
      lenses: [
        {
          id: 'g-st-lista', kind: 'patron', title: 'La lista, en grupos',
          html: `<p>Tus apuntes dicen: ${en('We don\'t usually use the present continuous tense with certain verbs called non-action verbs.')} Son más fáciles de recordar en grupos:</p>
<table class="gtab"><tr><th>Grupo</th><th>Verbos</th></tr>
<tr><td>Pensar y saber</td><td>${en('know, believe, understand, mean')}</td></tr>
<tr><td>Sentir y querer</td><td>${en('like, love, hate, want, need, care')}</td></tr>
<tr><td>Sentidos</td><td>${en('hear, see')}</td></tr>
<tr><td>Ser, parecer, tener</td><td>${en('be, seem, own')}</td></tr></table>
<div class="ex"><p>${en('I <b>know</b> the answer now.')} ✓ &nbsp; ${x('I am knowing')}</p><p>${en('She <b>needs</b> help right now.')} ✓ &nbsp; ${x('She is needing')}</p></div>`
        },
        {
          id: 'g-st-pelicula', kind: 'visual', title: 'La prueba de la película',
          html: `<p>Pregúntate: <b>¿podría grabar esto en video?</b></p>
<ul><li>${en('She is dancing')} → sí, se ve el movimiento → <b>acción</b> → puede ir en continuous.</li>
<li>${en('She knows the answer')} → no se ve “saber”; está en su cabeza → <b>non-action</b> → present simple.</li>
<li>${en('I like this song')} → no se ve “gustar” → present simple, aunque sea ahora.</li></ul>
<p>Si no se puede grabar, no le pongas -ing.</p>`
        },
        {
          id: 'g-st-historia', kind: 'historia', title: 'En Osaka',
          html: `<p>Es el ejemplo de tus apuntes, completado:</p>
<div class="ex">${en('Carmen <b>is living</b> in Osaka, Japan this year. She <b>is studying</b> Japanese. She <b>likes</b> the food and she <b>knows</b> 200 words now. She <b>needs</b> a new dictionary.')}</div>
<p>${en('living, studying')} son acciones (temporales: este año) → continuous. ${en('likes, knows, needs')} son non-action → present simple, aunque digan ${en('now')}.</p>`
        }
      ],
      videos: vids('stative verbs non action verbs')
    },
    {
      id: 'g_fut', kind: 'tema', title: 'Future: going to',
      summary: 'Planes y predicciones con evidencia: am / is / are + going to + verbo base. Negativo y preguntas.',
      prereq: ['g_be'], subs: ['g_fut_aff', 'g_fut_neg', 'g_fut_q', 'g_fut_use'], lab: ['g_builder', 'g_timeline'],
      lenses: [
        {
          id: 'g-fut-tabla', kind: 'patron', title: 'La fórmula de tres piezas',
          html: `<p>${s('sujeto')} + ${a('am / is / are')} + <b>going to</b> + ${v('verbo base')} ${leyenda}</p>
<table class="gtab"><tr><th></th><th>Ejemplo</th></tr>
<tr><td><b>+</b></td><td>${s('Mike')} ${a('is')} going to ${v('play')} basketball. · ${s('We')} ${a('are')} going to ${v('join')} a gym center.</td></tr>
<tr><td><b>−</b></td><td>${s('I')} ${a('am not')} going to ${v('watch')} TV. · ${s('She')} ${a('isn\'t')} going to ${v('come')}.</td></tr>
<tr><td><b>?</b></td><td>${a('Are')} ${s('you')} going to ${v('travel')}? · ${a('Is')} ${s('it')} going to ${v('rain')}?</td></tr></table>
<p>Después de ${en('going to')} el verbo va <b>siempre en forma base</b>: ${x('going to plays')}, ${x('going to played')}, ${x('going to playing')} están mal.</p>`
        },
        {
          id: 'g-fut-usos', kind: 'visual', title: 'Plan o evidencia',
          html: `${timeline(['future'])}<p>Tus apuntes marcan dos usos:</p>
<table class="gtab"><tr><th>1. Planes</th><th>2. Algo que se ve venir</th></tr>
<tr><td>Ya lo decidiste.<br>${en('I am going to watch TV.')}<br>${en('She is going to join Survivor.')}</td><td>Hay una pista que se ve ahora (evidencia).<br>${en('Look at the clouds, it\'s going to rain.')}<br>${en('Watch out! You\'re going to fall!')}</td></tr></table>
<p>Pista para el examen: si hay algo que se ve (${en('Look…, the clouds, the score…')}), es <b>predicción</b>; si alguien ya lo decidió, es <b>plan</b>.</p>`
        },
        {
          id: 'g-fut-pasos', kind: 'paso', title: 'De afirmativo a negativo y pregunta',
          html: `<p>El ayudante es el verbo to be, igual que en present continuous. No uses do / does.</p>
<ol><li>Afirmativo: ${en('They <b>are</b> going to win.')}</li><li>Negativo: <b>not</b> después de are → ${en('They <b>aren\'t</b> going to win.')}</li><li>Pregunta: <b>are</b> va al principio → ${en('<b>Are</b> they going to win?')}</li></ol>
<p>Tus apuntes lo dicen así: ${en('Am / is / are + subject + going to + (verb)')}.</p>
<p class="small muted">${x('Do they going to win?')} y ${x('They don\'t going to win')} están mal.</p>`
        },
        {
          id: 'g-fut-historia', kind: 'historia', title: 'El fin de semana de la banda',
          html: `<div class="ex">${en('This weekend my friends and I <b>are going to</b> have a concert in the garage. Ana <b>is going to</b> play the guitar and I <b>am going to</b> sing a Sabrina Carpenter song. We <b>aren\'t going to</b> charge money. Look at the sky… oh no, it\'s <b>going to</b> rain! <b>Are</b> we <b>going to</b> move the concert inside?')}</div>
<p>Los planes (concierto, guitarra, cantar) y la predicción por evidencia (el cielo) usan la misma fórmula: <b>am / is / are + going to + verbo base</b>.</p>`
        }
      ],
      videos: vids('going to future')
    },
    {
      id: 'g_past', kind: 'tema', title: 'Past simple',
      summary: 'Acciones terminadas en el pasado. Afirmativo con V2 (played, went), negativo con didn\'t y preguntas con Did.',
      prereq: ['g_sp_past'], subs: ['g_past_aff', 'g_past_neg', 'g_past_q'], lab: ['g_builder', 'g_timeline'],
      lenses: [
        {
          id: 'g-past-tabla', kind: 'patron', title: 'Una sola columna',
          html: `<p>Buena noticia: en past simple <b>no hay dos equipos</b>. Todos los sujetos usan lo mismo. ${leyenda}</p>
<table class="gtab"><tr><th></th><th>Todos los sujetos</th></tr>
<tr><td><b>+</b></td><td>${s('She')} ${v('played')} tennis. · ${s('They')} ${v('went')} to the park.</td></tr>
<tr><td><b>−</b></td><td>${s('She')} ${a('didn\'t')} ${v('play')} tennis. · ${s('They')} ${a('didn\'t')} ${v('go')} to the park.</td></tr>
<tr><td><b>?</b></td><td>${a('Did')} ${s('she')} ${v('play')} tennis? · ${a('Did')} ${s('they')} ${v('go')} to the park?</td></tr></table>
<p>Tus apuntes: ${en('All the subjects take the past form of the verb')} (V2) en afirmativo, y ${en('didn\'t + base form')} en negativo.</p>
<p><b>Palabras clave:</b> ${en('yesterday, last night, last week, two days ago, in 2020')}.</p>`
        },
        {
          id: 'g-past-did', kind: 'visual', title: 'El pasado viaja a did',
          html: `<p>Es la misma idea de la mochila del present simple: el pasado solo puede ir en <b>una</b> palabra.</p>
<div class="ex"><p>${s('I')} ${v('went')} to school. → el pasado está en el verbo.</p>
<p>${s('I')} ${a('did')}n't ${v('go')} to school. → llegó did y se llevó el pasado; el verbo regresa a <b>go</b>.</p>
<p>${a('Did')} ${s('you')} ${v('go')} to school? → igual.</p></div>
<p>${x('I didn\'t went')} y ${x('Did you went?')} tendrían el pasado dos veces.</p>`
        },
        {
          id: 'g-past-pasos', kind: 'paso', title: 'Tres pasos para el pasado',
          html: `<ol><li><b>¿Es pasado?</b> Busca la pista: ${en('yesterday, last…, ago')}.</li>
<li><b>¿+, − o ?</b></li>
<li><b>Afirmativo:</b> verbo en pasado (V2): ¿regular (+ed) o irregular (lista)? <b>Negativo / pregunta:</b> ${en('didn\'t / Did')} + verbo base.</li></ol>
<div class="ex"><p>${en('We ___ (eat) pizza last night.')} → pasado, + → eat es irregular → <b>${en('ate')}</b></p><p>${en('She ___ (not / study) yesterday.')} → pasado, − → <b>${en('didn\'t study')}</b></p></div>`
        },
        {
          id: 'g-past-historia', kind: 'historia', title: 'La final',
          html: `<div class="ex">${en('Last Sunday our team <b>played</b> the final. The forward <b>scored</b> two goals and we <b>won</b>! The coach <b>didn\'t stop</b> smiling. After the match, <b>did</b> we <b>celebrate</b>? Of course! We <b>ate</b> tacos and <b>danced</b> all night.')}</div>
<p>Regulares: ${en('played, scored, danced')}. Irregulares: ${en('won, ate')}. Y en negativo y pregunta, base: ${en('didn\'t stop, did we celebrate')}.</p>`
        }
      ],
      videos: vids('past simple')
    },
    {
      id: 'g_pastc', kind: 'tema', title: 'Past continuous',
      summary: 'Acciones en progreso en un momento del pasado: was / were + verbo-ing. Acciones interrumpidas (when) y simultáneas (while).',
      prereq: ['g_pc', 'g_past'], subs: ['g_pastc_aff', 'g_pastc_neg', 'g_pastc_when'], lab: ['g_timeline'],
      lenses: [
        {
          id: 'g-pc2-tabla', kind: 'patron', title: 'Como el present continuous, en pasado',
          html: `<p>Tus apuntes: ${en('Subject + was / were + verb-ing + complement')}. ${leyenda}</p>
<table class="gtab"><tr><th></th><th>I, he, she, it</th><th>you, we, they</th></tr>
<tr><td><b>+</b></td><td>${s('She')} ${a('was')} ${v('eating')}.</td><td>${s('They')} ${a('were')} ${v('eating')}.</td></tr>
<tr><td><b>−</b></td><td>${s('He')} ${a('wasn\'t')} ${v('eating')}.</td><td>${s('We')} ${a('weren\'t')} ${v('eating')}.</td></tr>
<tr><td><b>?</b></td><td>${a('Was')} ${s('she')} ${v('eating')}?</td><td>${a('Were')} ${s('you')} ${v('eating')}?</td></tr></table>
<p>Es el mismo molde que ${en('am / is / are + -ing')}, cambiando a <b>was / were</b>.</p>`
        },
        {
          id: 'g-pc2-linea', kind: 'visual', title: 'Acción larga y acción corta',
          html: `${timeline(['past'])}
<p>Dibuja una línea larga (algo que <b>estaba pasando</b>) y un rayo que la corta (algo <b>rápido</b> que pasó):</p>
<div class="ex"><p class="mono">═════════════⚡═════</p><p>${en('I <b>was watching</b> TV')} (línea larga) ${en('when the phone <b>rang</b>')} (rayo).</p></div>
<ul><li>La larga → <b>past continuous</b> (was / were + -ing).</li><li>La corta, después de <b>when</b> → <b>past simple</b>.</li></ul>
<p>Dos líneas largas al mismo tiempo usan <b>while</b>: ${en('I was cooking <b>while</b> my sister was studying.')}</p>`
        },
        {
          id: 'g-pc2-pasos', kind: 'paso', title: 'Los cuatro usos de tus apuntes',
          html: `<ol><li><b>En progreso en un momento del pasado:</b> ${en('At 8 o\'clock last night I was reading.')}</li>
<li><b>Interrumpida:</b> ${en('She was sleeping when the alarm rang.')}</li>
<li><b>Simultáneas:</b> ${en('We were singing while they were dancing.')}</li>
<li><b>Planeada pero no terminada:</b> ${en('I was going to call you, but I forgot.')}</li></ol>
<p>Para elegir was o were: <b>I, he, she, it → was</b>; <b>you, we, they → were</b>.</p>`
        },
        {
          id: 'g-pc2-historia', kind: 'historia', title: 'Cuando se fue la luz',
          html: `<div class="ex">${en('Last night at 9 p.m. my family <b>was watching</b> a movie. My dad <b>was making</b> popcorn and my sister <b>was talking</b> on the phone. Suddenly the lights <b>went</b> out! We <b>weren\'t doing</b> anything special, so we <b>played</b> cards with a flashlight.')}</div>
<p>Las escenas de fondo (lo que estaba pasando) van en past continuous. El suceso que lo cambia todo (${en('the lights went out')}) va en past simple.</p>`
        }
      ],
      videos: vids('past continuous')
    },
    {
      id: 'g_mix', kind: 'tema', title: '¿Qué tiempo uso?',
      summary: 'Elegir entre present simple, present continuous, going to, past simple y past continuous con las palabras clave.',
      prereq: ['g_ps', 'g_pc', 'g_fut', 'g_past'], subs: ['g_mix', 'g_mix_txt'], lab: ['g_timeline'],
      lenses: [
        {
          id: 'g-mix-senales', kind: 'patron', title: 'Las palabras clave',
          html: `<table class="gtab"><tr><th>Si ves…</th><th>Usa</th><th>Fórmula</th></tr>
<tr><td>${en('every day, always, usually, sometimes, never, on Thursdays, at weekends')}</td><td>Present simple</td><td>verbo (+s con he/she/it)</td></tr>
<tr><td>${en('now, right now, at the moment, today, this week, Look!, Listen!')}</td><td>Present continuous</td><td>am / is / are + -ing</td></tr>
<tr><td>${en('tomorrow, next week, tonight, this weekend')}, o evidencia</td><td>Going to</td><td>am / is / are + going to + base</td></tr>
<tr><td>${en('yesterday, last night, last week, ago')}</td><td>Past simple</td><td>V2 (-ed o irregular)</td></tr>
<tr><td>${en('at 8 o\'clock last night, when…, while…')}</td><td>Past continuous</td><td>was / were + -ing</td></tr></table>`
        },
        {
          id: 'g-mix-linea', kind: 'visual', title: 'Past · Now · Future',
          html: `<p>Como en tus apuntes, ubica la oración en la línea:</p>${timeline(['past', 'now', 'future'])}
<table class="gtab"><tr><th>Past</th><th>Now</th><th>Future</th></tr>
<tr><td>${en('I played')} (terminó)<br>${en('I was playing')} (en progreso)</td><td>${en('I play')} (siempre)<br>${en('I am playing')} (ahora mismo)</td><td>${en('I am going to play')} (plan)</td></tr></table>
<p>Primero decide <b>dónde</b> en la línea; luego si es <b>siempre</b>, <b>en progreso</b> o <b>terminado</b>.</p>`
        },
        {
          id: 'g-mix-pasos', kind: 'paso', title: 'Tres preguntas antes de escribir',
          html: `<ol><li><b>¿Cuándo?</b> Subraya la palabra clave (yesterday, now, every day, tomorrow…).</li>
<li><b>¿Quién?</b> El sujeto decide: do / does, am / is / are, was / were, y la -s.</li>
<li><b>¿Es acción?</b> Si es know, like, need, want… no lleva -ing.</li></ol>
<div class="ex"><p>${en('Listen! Somebody ___ (sing).')} → Listen! = ahora → somebody = he/she → <b>${en('is singing')}</b></p><p>${en('She ___ (know) the answer now.')} → ahora, pero know no es acción → <b>${en('knows')}</b></p></div>`
        },
        {
          id: 'g-mix-historia', kind: 'historia', title: 'Un día con todos los tiempos',
          html: `<div class="ex">${en('I usually <b>walk</b> to school, but today I <b>am taking</b> the bus because it <b>is raining</b>. Yesterday I <b>forgot</b> my umbrella: I <b>was walking</b> home when the storm <b>started</b>. Tomorrow I <b>am going to</b> carry it in my backpack!')}</div>
<p>Cinco tiempos en un párrafo: rutina (walk), ahora (am taking, is raining), pasado terminado (forgot, started), en progreso en el pasado (was walking) y plan (am going to carry).</p>`
        }
      ],
      videos: vids('present simple vs present continuous past simple')
    }
  ];

  const PLAN = [
    { day: 'Lunes', items: [{ t: 'Diagnóstico corto de grammar', href: '#/diagnostico', key: 'diag' }, { t: 'Present simple: explicaciones', href: '#/tema/g_ps', key: 'lens:g_ps' }, { t: 'Practicar present simple', href: '#/practica/g_ps', key: 'prac:g_ps' }, { t: 'Present continuous: explicaciones', href: '#/tema/g_pc', key: 'lens:g_pc' }, { t: 'Practicar present continuous', href: '#/practica/g_pc', key: 'prac:g_pc' }] },
    { day: 'Martes', items: [{ t: 'Non-action verbs', href: '#/tema/g_stat', key: 'lens:g_stat' }, { t: 'Going to: explicaciones', href: '#/tema/g_fut', key: 'lens:g_fut' }, { t: 'Practicar going to', href: '#/practica/g_fut', key: 'prac:g_fut' }, { t: 'Detective de errores', href: '#/detective', key: 'det' }] },
    { day: 'Miércoles', items: [{ t: 'Past simple: explicaciones', href: '#/tema/g_past', key: 'lens:g_past' }, { t: 'Practicar past simple', href: '#/practica/g_past', key: 'prac:g_past' }, { t: 'Past continuous', href: '#/tema/g_pastc', key: 'lens:g_pastc' }, { t: '¿Qué tiempo uso?', href: '#/practica/g_mix', key: 'prac:g_mix' }, { t: 'Simulacro de examen', href: '#/simulacro', key: 'sim' }] }
  ];

  Object.assign(Content.LENS_SUBS, {
    'g-be-equipos': ['g_be', 'g_subj'], 'g-be-pasos': ['g_be'], 'g-be-ojo': ['g_subj', 'g_ps_neg'],
    'g-sps-reglas': ['g_sp_s'], 'g-sps-sonido': ['g_sp_s'], 'g-sping-reglas': ['g_sp_ing'], 'g-sping-cvc': ['g_sp_ing'],
    'g-ed-reglas': ['g_sp_ed'], 'g-irr-lista': ['g_irreg'], 'g-irr-historia': ['g_irreg'],
    'g-ps-tabla': ['g_ps_aff', 'g_ps_neg', 'g_ps_q'], 'g-ps-viaje': ['g_ps_neg', 'g_ps_q'], 'g-ps-pasos': ['g_ps_neg', 'g_ps_q'], 'g-ps-historia': ['g_ps_aff', 'g_ps_neg'], 'g-ps-freq': ['g_ps_freq'],
    'g-pc-tabla': ['g_pc_aff', 'g_pc_neg', 'g_pc_q'], 'g-pc-foto': ['g_pc_aff', 'g_mix'], 'g-pc-pasos': ['g_pc_neg', 'g_pc_q'], 'g-pc-historia': ['g_mix', 'g_pc_aff'],
    'g-st-lista': ['g_stat'], 'g-st-pelicula': ['g_stat'], 'g-st-historia': ['g_stat'],
    'g-fut-tabla': ['g_fut_aff', 'g_fut_neg', 'g_fut_q'], 'g-fut-usos': ['g_fut_use'], 'g-fut-pasos': ['g_fut_neg', 'g_fut_q'], 'g-fut-historia': ['g_fut_aff', 'g_fut_use'],
    'g-past-tabla': ['g_past_aff', 'g_past_neg', 'g_past_q'], 'g-past-did': ['g_past_neg', 'g_past_q'], 'g-past-pasos': ['g_past_aff', 'g_past_neg'], 'g-past-historia': ['g_past_aff', 'g_irreg'],
    'g-pc2-tabla': ['g_pastc_aff', 'g_pastc_neg'], 'g-pc2-linea': ['g_pastc_when'], 'g-pc2-pasos': ['g_pastc_aff', 'g_pastc_when'], 'g-pc2-historia': ['g_pastc_when', 'g_pastc_aff'],
    'g-mix-senales': ['g_mix', 'g_mix_txt'], 'g-mix-linea': ['g_mix'], 'g-mix-pasos': ['g_mix_txt', 'g_stat'], 'g-mix-historia': ['g_mix']
  });
  Object.assign(Content.ERR_RECS, {
    G_S3: 'Practicar la columna he / she / it con la tabla de dos columnas a la vista; marcar con color la -s.',
    G_S_EXTRA: 'Al revisar, señalar el sujeto y preguntar: ¿equipo 1 (I, you, we, they) o equipo 2 (he, she, it)?',
    G_SPELL_S: 'Repasar las reglas de -es e -ies con verbos de sus apuntes (watch, study, go).',
    G_DO: 'Antes de escribir don\'t/doesn\'t o do/does, que diga en voz alta a qué equipo pertenece el sujeto.',
    G_BASE: 'Recordar la “mochila”: la -s o el pasado se pasan a does/did y el verbo queda en forma base.',
    G_CONTR: 'Escribir primero la forma larga (does not) y luego contraer quitando la o.',
    G_BE: 'Tabla de am/is/are y was/were a la vista; practicar con nombres propios (Carmen → is).',
    G_NOBE: 'Recordar que continuous y going to son de dos/tres piezas: sin am/is/are no funcionan.',
    G_ING: 'Revisar que después de am/is/are (o was/were) el verbo lleve -ing.',
    G_SPELL_ING: 'Repasar las reglas de -ing (quitar e, doblar consonante).',
    G_AUX_BE: 'Separar mentalmente: do/does/did van con verbos “solos”; am/is/are/was/were con -ing y going to.',
    G_STATIVE: 'Usar la prueba de la película: si no se puede grabar (know, like, need), no lleva -ing.',
    G_TENSE: 'Subrayar la palabra clave de tiempo antes de elegir el tiempo verbal.',
    G_GOING: 'Fórmula fija: am/is/are + going to + verbo base, sin cambiar el verbo.',
    G_V2: 'Con yesterday/last/ago, el afirmativo siempre lleva el pasado del verbo.',
    G_IRREG: 'Estudiar la lista de irregulares por grupos (5 por día) con tarjetas.',
    G_SPELL_ED: 'Repasar -ied, -d y la consonante doble en el pasado.',
    G_DIDNT: 'En pasado no se usa do/does: siempre did/didn\'t.',
    G_WHEN: 'Dibujar la línea larga (was/were + -ing) y el rayo (past simple) en cada oración con when.',
    G_FREQ: 'Practicar el lugar de always/usually: antes del verbo, después de is.',
    G_USE: 'Distinguir plan (ya decidido) de predicción con evidencia (algo que se ve).'
  });

  global.Brujula.subject('gra', {
    name: 'Grammar', short: 'Grammar', grade: '2.º de secundaria',
    summary: 'Present simple y continuous, non-action verbs, going to, past simple y past continuous.',
    exam: { date: '2026-11-12', label: 'Examen de Grammar' },
    examTopics: ['g_ps', 'g_pc', 'g_stat', 'g_fut', 'g_past', 'g_pastc', 'g_mix'],
    plan: PLAN
  });
  global.Brujula.addTopics('gra', TOPICS);
})(window);
