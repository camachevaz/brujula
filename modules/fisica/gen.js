/* Brújula · Física — generadores de ejercicios y detección de errores
   Formato de solución como en su cuaderno: Datos · Fórmula · Conversiones · Sustitución · Resultado */
(function (global) {
  'use strict';
  const { M, R, pick, shuffle, round, near, fmt, parseNum, ok, bad } = global.Kit;

  /* ---------- números ---------- */
  // Muestra con decimales razonables: 2 decimales; números pequeños, 3 cifras significativas
  function show(x) {
    if (!isFinite(x)) return '—';
    const a = Math.abs(x); if (a === 0) return '0';
    const d = a >= 1 ? 2 : Math.min(7, 2 - Math.floor(Math.log10(a)));
    return fmt(round(x, d));
  }
  const rnd = (a, b, dec) => round(a + Math.random() * (b - a), dec === undefined ? 0 : dec);
  const sq = '<sup>2</sup>';
  const frac = (n, d) => '<span class="ifrac"><span>' + n + '</span><span>' + d + '</span></span>';

  /* ---------- unidades ---------- */
  const U = {
    m: { k: 'L', si: 1, name: 'metros' }, km: { k: 'L', si: 1000, name: 'kilómetros' }, cm: { k: 'L', si: 0.01, name: 'centímetros' },
    mm: { k: 'L', si: 0.001, name: 'milímetros' }, mi: { k: 'L', si: 1609.34, name: 'millas' }, ft: { k: 'L', si: 1 / 3.281, name: 'pies' }, yd: { k: 'L', si: 1 / 1.093, name: 'yardas' },
    s: { k: 'T', si: 1, name: 'segundos' }, min: { k: 'T', si: 60, name: 'minutos' }, h: { k: 'T', si: 3600, name: 'horas' },
    'm/s': { k: 'V', si: 1, name: 'm/s' }, 'km/h': { k: 'V', si: 1000 / 3600, name: 'km/h' }, 'mi/h': { k: 'V', si: 1609.34 / 3600, name: 'mi/h' },
    kg: { k: 'Mm', si: 1 }, g: { k: 'Mm', si: 0.001 }, lb: { k: 'Mm', si: 0.454 }
  };
  const toSI = (v, u) => v * U[u].si;
  const fromSI = (v, u) => v / U[u].si;

  // Equivalencias como las escribe en el cuaderno (1 grande = n chicas)
  const EQ = {
    'km|m': [1, 'km', 1000, 'm'], 'm|cm': [1, 'm', 100, 'cm'], 'm|mm': [1, 'm', 1000, 'mm'], 'mi|m': [1, 'mi', 1609.34, 'm'],
    'mi|km': [1, 'mi', 1.609, 'km'], 'm|ft': [1, 'm', 3.281, 'ft'], 'm|yd': [1, 'm', 1.093, 'yd'],
    'h|min': [1, 'h', 60, 'min'], 'min|s': [1, 'min', 60, 's'], 'h|s': [1, 'h', 3600, 's'], 'kg|g': [1, 'kg', 1000, 'g'], 'lb|kg': [1, 'lb', 0.454, 'kg']
  };
  function eqFor(a, b) { return EQ[a + '|' + b] ? { e: EQ[a + '|' + b], big: a } : EQ[b + '|' + a] ? { e: EQ[b + '|' + a], big: b } : null; }
  // factor para pasar de a → b con la equivalencia
  function factorAB(a, b) { const q = eqFor(a, b); if (!q) return null; const [, U1, n, U2] = q.e; return a === U1 ? n : 1 / n; }

  /* ---------- catálogo de errores ---------- */
  const ERR = {
    F_DIR: { t: 'Multiplicaste en lugar de dividir (o al revés)', m: 'Antes de calcular pregúntate: ¿el número debe quedar más grande o más chico? Si pasas a una unidad más chica (km → m) el número crece; si pasas a una más grande (m → km) se achica.', lens: 'r3-sentido' },
    F_EQ: { t: 'Equivalencia equivocada', m: 'Revisa la equivalencia: 1 m = 100 cm; 1 km = 1000 m; 1 m = 3.281 ft; 1 m = 1.093 yd; 1 mi = 1609.34 m = 1.609 km; 1 h = 60 min = 3600 s.', lens: 'r3-tabla' },
    F_MAG: { t: 'El punto decimal se recorrió', m: 'Las cifras están bien, pero el resultado quedó 10, 100 o 1000 veces más grande o más chico. Revisa dónde va el punto y si el resultado tiene sentido.', lens: 'fu-sentido' },
    F_ROUND: { t: 'Redondeaste demasiado pronto', m: 'El procedimiento va bien, pero el resultado se alejó por redondear en medio. Conserva al menos 3 o 4 decimales en las cuentas intermedias y redondea solo al final.', lens: 'fu-sentido' },
    F_HMIN: { t: 'Horas y minutos', m: '2 h 26 min no es 2.26 h ni 0.43 h. Los minutos se dividen entre 60 y se suman a las horas: 2 + 26/60 = 2.43 h.', lens: 'r3-tiempo' },
    F_FU_INV: { t: 'Factor volteado', m: 'En el factor unitario, la unidad que quieres quitar va en el lado contrario para que se tache. Si no se tacha, la fracción está volteada.', lens: 'fu-cancel' },
    F_FU_HALF: { t: 'Faltó convertir una unidad', m: 'En una velocidad hay dos unidades: la de distancia y la de tiempo. Hay que convertir las dos (por ejemplo km → m y h → s).', lens: 'fu-pasos' },
    F_DESP: { t: 'Despeje equivocado', m: 'Revisa la fórmula: d = v · t, v = d ÷ t, t = d ÷ v. Usa el triángulo: tapa lo que buscas y lee lo que queda.', lens: 'desp-triangulo' },
    F_DESP_A: { t: 'Despeje equivocado', m: 'De a = (vf − vi) ÷ t salen: vf = vi + a·t, vi = vf − a·t y t = (vf − vi) ÷ a.', lens: 'desp-pasos' },
    F_UNITS: { t: 'Unidades mezcladas', m: 'Antes de sustituir, todas las unidades deben combinar: si la velocidad está en m/s, la distancia va en metros y el tiempo en segundos.', lens: 'vel-pasos' },
    F_OUT: { t: 'Falta convertir el resultado', m: 'Tu cuenta va bien, pero el problema pide el resultado en otra unidad. Haz la conversión final.', lens: 'vel-pasos' },
    F_SWAP: { t: 'Final menos inicial', m: 'El cambio de velocidad es velocidad final menos velocidad inicial: vf − vi. Si lo haces al revés, el signo sale contrario.', lens: 'ac-pasos' },
    F_DV: { t: 'Faltó la velocidad inicial', m: 'La aceleración usa el cambio de velocidad (vf − vi). Si el móvil no parte del reposo, vi no es cero y hay que restarla (o sumarla).', lens: 'ac-patron' },
    F_SIGN: { t: 'Frenar es aceleración negativa', m: 'Cuando el móvil frena, la aceleración es negativa: vf = vi + (−a)·t, así que la velocidad baja.', lens: 'ac-historia' },
    F_DATA: { t: 'Revisa qué es cada dato', m: 'm/s² es aceleración; m/s, km/h o mi/h son velocidad; “parte del reposo” significa vi = 0; “se detiene” significa vf = 0.', lens: 'ac-pasos' },
    F_TF: { t: 'Periodo y frecuencia son inversos', m: 'T = 1 ÷ f y f = 1 ÷ T. Si la frecuencia es grande, el periodo es chico.', lens: 'on-ft' },
    F_OND: { t: 'Revisa el concepto', m: 'Repasa la clasificación y las partes de una onda.', lens: 'on-tipos' }
  };

  /* ---------- revisión numérica genérica ---------- */
  // variants: [{v, err}] respuestas típicas de cada error
  function numCheck(ans, variants, opts) {
    opts = opts || {}; const tol = opts.tol || 0.01;
    const f = (inp) => {
      const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID');
      if (near(v, ans, tol)) return ok();
      for (const x of variants || []) if (isFinite(x.v) && !near(x.v, ans, tol) && near(v, x.v, Math.max(tol, 0.015))) return bad(x.err);
      if (opts.sign && near(-v, ans, tol)) return bad(opts.sign);
      for (const k of [10, 100, 1000, 0.1, 0.01, 0.001]) if (near(v, ans * k, 0.015)) return bad('F_MAG');
      if (opts.round !== false && Math.sign(v) === Math.sign(ans) && near(v, ans, 0.16)) return bad('F_ROUND');
      return bad('GENERIC');
    };
    f.ans = ans; f.variants = variants || [];
    return f;
  }
  function mcItem(sub, prompt, options, errs, solution) {
    const order = shuffle(options.map((_, i) => i));
    return {
      type: 'mc', prompt, options: order.map((i) => options[i]), answerText: options[0], answerHtml: true, solution, correct: { choice: order.indexOf(0) },
      check: (inp) => { if (inp.choice === undefined || inp.choice === null) return bad('INVALID'); const o = order[inp.choice]; return o === 0 ? ok() : bad(errs[o] || 'GENERIC'); }
    };
  }
  const sol = (o) => `<div class="fsol">
    ${o.datos ? `<div><b>Datos</b>${o.datos}</div>` : ''}
    ${o.formula ? `<div><b>Fórmula</b>${o.formula}</div>` : ''}
    ${o.conv ? `<div><b>Conversiones</b>${o.conv}</div>` : ''}
    ${o.sust ? `<div><b>Sustitución</b>${o.sust}</div>` : ''}
    ${o.res ? `<div><b>Resultado</b>${o.res}</div>` : ''}</div>${o.check ? `<p class="small muted">¿Tiene sentido? ${o.check}</p>` : ''}`;

  /* ================= REGLA DE TRES ================= */
  const R3_PAIRS = [
    ['km', 'm', [1.2, 98, 1]], ['m', 'km', [350, 98000, 0]], ['m', 'cm', [1.5, 45, 1]], ['cm', 'm', [120, 45200, 0]],
    ['mm', 'm', [850, 81250, 0]], ['mi', 'm', [2, 60, 1]], ['m', 'mi', [1800, 45000, 0]], ['mi', 'km', [12, 3100, 0]], ['km', 'mi', [15, 6510, 0]],
    ['m', 'ft', [12, 7250, 0]], ['ft', 'm', [30, 4800, 0]], ['m', 'yd', [20, 2600, 0]], ['yd', 'm', [40, 3560, 0]],
    ['h', 'min', [1.5, 12, 1]], ['min', 'h', [90, 7200, 0]], ['h', 's', [1.2, 6.4, 1]], ['s', 'h', [5400, 52000, 0]], ['min', 's', [2.5, 45, 1]], ['s', 'min', [150, 3600, 0]],
    ['kg', 'g', [1.2, 35, 1]], ['g', 'kg', [450, 9800, 0]], ['lb', 'kg', [5, 120, 1]], ['kg', 'lb', [10, 3250, 0]]
  ];
  const WRONG_EQ = { 'm|cm': 1000, 'cm|m': 1000, 'm|yd': 3.281, 'yd|m': 3.281, 'h|s': 60, 's|h': 60, 'mi|km': 1609.34, 'km|mi': 1609.34, 'mi|m': 1.609, 'm|mi': 1.609 };
  const CTX_R3 = { L: ['Un camino mide', 'La pista de la escuela mide', 'Una ruta de ciclismo mide', 'La distancia de la gira de un grupo musical entre dos ciudades es de'], T: ['Un viaje dura', 'Un ensayo de música duró', 'Una película dura', 'Un entrenamiento de fútbol duró'], Mm: ['Una caja de chocolates pesa', 'Una mochila pesa', 'Un costal de arena pesa'] };
  function genR3() {
    const [a, b, rg] = pick(R3_PAIRS); const val = rnd(rg[0], rg[1], rg[2]);
    const f = factorAB(a, b); const ans = val * f; const q = eqFor(a, b); const [, U1, n, U2] = q.e;
    const variants = [{ v: val / f, err: 'F_DIR' }];
    const we = WRONG_EQ[a + '|' + b]; if (we) variants.push({ v: f >= 1 ? val * we : val / we, err: 'F_EQ' });
    const k = U[a].k; const ctx = Math.random() < 0.45 ? pick(CTX_R3[k] || ['']) + ' ' + fmt(val) + ' ' + a + '. ' : '';
    const bigger = f > 1;
    return {
      type: 'num', unit: b, prompt: `<p class="ctx">${ctx}</p><p class="expr">${fmt(val)} ${a} → ${b}</p>`, answerText: show(ans) + ' ' + b,
      solution: `<p><b>1. ¿Más grande o más chico?</b> ${a} → ${b}: ${bigger ? 'la unidad nueva es más chica, el número debe <b>crecer</b> (multiplicar)' : 'la unidad nueva es más grande, el número debe <b>achicarse</b> (dividir)'}.</p>
        <p><b>2. Regla de tres:</b></p><div class="r3"><span>${n === 1 ? 1 : 1} ${U1}</span><span>—</span><span>${fmt(n)} ${U2}</span><span>${a === U1 ? fmt(val) + ' ' + U1 : 'x'}</span><span>—</span><span>${a === U1 ? 'x' : fmt(val) + ' ' + U2}</span></div>
        <p>x = ${a === U1 ? '(' + fmt(val) + ')(' + fmt(n) + ') ÷ 1' : '(' + fmt(val) + ')(1) ÷ ' + fmt(n)} = <b>${show(ans)} ${b}</b></p>`,
      check: numCheck(ans, variants)
    };
  }
  // Horas, minutos y segundos
  function genHMin() {
    const form = pick(['hm_h', 'hm_h', 'min_h', 'h_min', 's_min', 'ms_s']);
    if (form === 'hm_h') {
      const h = R(1, 6), m = pick([12, 15, 18, 20, 24, 25, 26, 30, 36, 40, 42, 45, 48, 50]); const ans = h + m / 60;
      return { type: 'num', unit: 'h', prompt: `<p>Escribe el tiempo en horas (con decimales):</p><p class="expr">${h} h ${m} min</p>`, answerText: show(ans) + ' h',
        solution: `<p>Los minutos se pasan a horas dividiendo entre 60: ${m} ÷ 60 = ${show(m / 60)} h</p><p>Se suman a las horas: ${h} + ${show(m / 60)} = <b>${show(ans)} h</b></p><p class="small muted">Ojo: ${h} h ${m} min no es ${h}.${m} h.</p>`,
        check: numCheck(ans, [{ v: m / 60, err: 'F_HMIN' }, { v: h + m / 100, err: 'F_HMIN' }, { v: h * 60 + m, err: 'F_OUT' }]) };
    }
    if (form === 'min_h') {
      const x = pick([R(6, 59), rnd(1.5, 9.9, 1)]); const ans = x / 60;
      return { type: 'num', unit: 'h', prompt: `<p class="expr">${fmt(x)} min → h</p>`, answerText: show(ans) + ' h',
        solution: `<p>1 h — 60 min. Pasar a horas (unidad más grande) → <b>dividir</b> entre 60.</p><p>${fmt(x)} ÷ 60 = <b>${show(ans)} h</b></p>`,
        check: numCheck(ans, [{ v: x * 60, err: 'F_DIR' }, { v: x / 100, err: 'F_HMIN' }]) };
    }
    if (form === 'h_min') {
      const x = pick([0.25, 0.4, 0.5, 0.75, 1.2, 1.5, 2.25, 2.4, 3.6]); const ans = x * 60;
      return { type: 'num', unit: 'min', prompt: `<p class="expr">${fmt(x)} h → min</p>`, answerText: show(ans) + ' min',
        solution: `<p>1 h — 60 min. Pasar a minutos (unidad más chica) → <b>multiplicar</b> por 60.</p><p>${fmt(x)} × 60 = <b>${show(ans)} min</b></p>`,
        check: numCheck(ans, [{ v: x / 60, err: 'F_DIR' }, { v: x * 100, err: 'F_HMIN' }]) };
    }
    if (form === 's_min') {
      const x = R(75, 900); const ans = x / 60;
      return { type: 'num', unit: 'min', prompt: `<p class="expr">${fmt(x)} s → min</p>`, answerText: show(ans) + ' min',
        solution: `<p>1 min — 60 s → dividir entre 60: ${fmt(x)} ÷ 60 = <b>${show(ans)} min</b></p>`,
        check: numCheck(ans, [{ v: x * 60, err: 'F_DIR' }, { v: x / 100, err: 'F_HMIN' }]) };
    }
    const mi = R(1, 9), s = R(5, 55); const ans = mi * 60 + s;
    return { type: 'num', unit: 's', prompt: `<p>Escribe el tiempo en segundos:</p><p class="expr">${mi} min ${s} s</p>`, answerText: fmt(ans) + ' s',
      solution: `<p>${mi} min × 60 = ${mi * 60} s; más ${s} s = <b>${ans} s</b></p>`,
      check: numCheck(ans, [{ v: mi + s, err: 'F_HMIN' }, { v: mi * 100 + s, err: 'F_HMIN' }, { v: mi + s / 60, err: 'F_OUT' }], { round: false }) };
  }

  /* ================= FACTOR UNITARIO (velocidades) ================= */
  const FU = {
    'km/h>m/s': [['1000 m', '1 km', 1000], ['1 h', '3600 s', 1 / 3600]],
    'm/s>km/h': [['1 km', '1000 m', 1 / 1000], ['3600 s', '1 h', 3600]],
    'mi/h>m/s': [['1609.34 m', '1 mi', 1609.34], ['1 h', '3600 s', 1 / 3600]],
    'm/s>mi/h': [['1 mi', '1609.34 m', 1 / 1609.34], ['3600 s', '1 h', 3600]],
    'km/h>mi/h': [['1 mi', '1.609 km', 1 / 1.609]],
    'mi/h>km/h': [['1.609 km', '1 mi', 1.609]]
  };
  const FU_CTX = ['Un tren bala viaja a', 'Una jugadora de fútbol corre a', 'Un balón sale disparado a', 'El autobús de una gira de conciertos va a', 'Una cinta transportadora de una fábrica de chocolate se mueve a', 'Un auto en la carretera Mexicali–Tijuana va a', 'Una ciclista va a', 'Un avión despega a'];
  function fuChainHTML(v, from, chain) {
    const [d1, t1] = from.split('/');
    return fmt(v) + ' ' + frac(d1, t1) + chain.map((c) => ' × (' + frac(c[0], c[1]) + ')').join('');
  }
  function genFU() {
    const key = pick(Object.keys(FU)); const [from, to] = key.split('>'); const chain = FU[key];
    const v = from === 'm/s' ? rnd(2, 95, Math.random() < 0.5 ? 0 : 1) : rnd(10, 260, 0);
    const f = chain.reduce((p, c) => p * c[2], 1); const ans = v * f;
    const variants = [{ v: v / f, err: 'F_FU_INV' }];
    if (chain.length === 2) {
      const [a, b] = chain.map((c) => c[2]);
      variants.push({ v: v * a, err: 'F_FU_HALF' }, { v: v * b, err: 'F_FU_HALF' }, { v: (v / a) * b, err: 'F_FU_INV' }, { v: v * a / b, err: 'F_FU_INV' });
    }
    const ctx = Math.random() < 0.5 ? pick(FU_CTX) + ' ' + fmt(v) + ' ' + from + '. ' : '';
    const num = chain.reduce((p, c) => p * parseFloat(c[0]), v), den = chain.reduce((p, c) => p * parseFloat(c[1]), 1);
    return {
      type: 'num', unit: to, prompt: `<p class="ctx">${ctx}Convierte con factor unitario:</p><p class="expr">${fmt(v)} ${from} → ${to}</p>`, answerText: show(ans) + ' ' + to,
      solution: `<p><b>1. Planteo:</b> lo que quiero quitar va del lado contrario para que se tache.</p><p class="fu-line">${fuChainHTML(v, from, chain)}</p>
        <p><b>2. Multiplico arriba y abajo:</b> ${fmt(round(num, 4))} ÷ ${fmt(den)} = <b>${show(ans)} ${to}</b></p>`,
      check: numCheck(ans, variants)
    };
  }

  /* ================= DESPEJE ================= */
  function genDespVDT() {
    const ask = pick(['d', 't', 'v']);
    const sets = {
      d: ['d = v · t', ['d = ' + frac('v', 't'), 'd = ' + frac('t', 'v'), 'd = v + t']],
      t: ['t = ' + frac('d', 'v'), ['t = v · d', 't = ' + frac('v', 'd'), 't = d − v']],
      v: ['v = ' + frac('d', 't'), ['v = d · t', 'v = ' + frac('t', 'd'), 'v = d − t']]
    };
    const [good, wrong] = sets[ask]; const name = { d: 'la distancia', t: 'el tiempo', v: 'la velocidad' }[ask];
    return mcItem('f_desp_vdt', `<p>En el movimiento uniforme, ¿con qué fórmula se calcula <b>${name}</b>?</p>`, [good, ...wrong], [null, 'F_DESP', 'F_DESP', 'F_DESP'],
      `<p>Triángulo: <b>d</b> arriba; <b>v</b> y <b>t</b> abajo. Tapa ${ask}: ${ask === 'd' ? 'quedan v y t lado a lado → se <b>multiplican</b>' : 'queda d arriba de ' + (ask === 't' ? 'v' : 't') + ' → se <b>divide</b>'}.</p><p><b>${good}</b></p>`);
  }
  function genDespAcel() {
    const ask = pick(['vf', 'vi', 't', 'vf']);
    const sets = {
      vf: ['vf = vi + a·t', ['vf = a·t − vi', 'vf = ' + frac('vi', 'a·t'), 'vf = vi − a·t']],
      vi: ['vi = vf − a·t', ['vi = vf + a·t', 'vi = a·t − vf', 'vi = ' + frac('vf', 'a·t')]],
      t: ['t = ' + frac('vf − vi', 'a'), ['t = a · (vf − vi)', 't = ' + frac('a', 'vf − vi'), 't = vf − vi − a']]
    };
    const [good, wrong] = sets[ask];
    const steps = {
      vf: ['a = ' + frac('vf − vi', 't'), 'a·t = vf − vi  (t pasa multiplicando)', 'a·t + vi = vf  (vi pasa sumando)', '<b>vf = vi + a·t</b>'],
      vi: ['a = ' + frac('vf − vi', 't'), 'a·t = vf − vi', 'vi = vf − a·t  (vi pasa al otro lado, a·t pasa restando)', '<b>vi = vf − a·t</b>'],
      t: ['a = ' + frac('vf − vi', 't'), 'a·t = vf − vi  (t pasa multiplicando)', 't = ' + frac('vf − vi', 'a') + '  (a pasa dividiendo)', '<b>t = ' + frac('vf − vi', 'a') + '</b>']
    }[ask];
    return mcItem('f_desp_acel', `<p>Si <span class="mono">a = ${frac('vf − vi', 't')}</span>, despeja <b>${ask}</b>:</p>`, [good, ...wrong], [null, 'F_DESP_A', 'F_DESP_A', 'F_DESP_A'],
      steps.map((x) => '<p class="mono">' + x + '</p>').join('') + '<p class="small muted">Comprueba con números: si vi = 2, a = 3 y t = 4, entonces vf = 2 + 12 = 14.</p>');
  }

  /* ================= VELOCIDAD, DISTANCIA Y TIEMPO (MRU) ================= */
  const MOVERS = [
    { who: 'Una jugadora de fútbol', verb: 'corre', v: [5, 8.5, 'm/s'], t: [4, 20, 's'], du: 'm', alt: { v: ['km/h'], d: ['m', 'ft'], t: ['s', 'min'] } },
    { who: 'Un autobús de una gira de conciertos', verb: 'viaja', v: [70, 110, 'km/h'], t: [1.5, 7, 'h'], du: 'km', alt: { v: ['km/h', 'm/s', 'mi/h'], d: ['km', 'mi'], t: ['h', 'min'] } },
    { who: 'Un auto que va de Mexicali a Tijuana', verb: 'viaja', v: [80, 110, 'km/h'], t: [1.6, 2.3, 'h'], du: 'km', alt: { v: ['km/h', 'm/s'], d: ['km', 'mi', 'm'], t: ['h', 'min'] } },
    { who: 'Una ciclista', verb: 'pedalea', v: [12, 30, 'km/h'], t: [10, 90, 'min'], du: 'km', alt: { v: ['km/h', 'm/s'], d: ['km', 'm'], t: ['min', 'h', 's'] } },
    { who: 'Una cinta transportadora de una fábrica de chocolate', verb: 'avanza', v: [0.3, 1.5, 'm/s'], t: [20, 240, 's'], du: 'm', alt: { v: ['m/s'], d: ['m', 'ft'], t: ['s', 'min'] } },
    { who: 'El sonido de un trueno', verb: 'viaja', v: [330, 345, 'm/s'], t: [2, 15, 's'], du: 'km', alt: { v: ['m/s'], d: ['km', 'm'], t: ['s', 'min'] } },
    { who: 'Un tren', verb: 'avanza', v: [90, 250, 'km/h'], t: [0.5, 4, 'h'], du: 'km', alt: { v: ['km/h', 'm/s'], d: ['km', 'mi'], t: ['h', 'min', 's'] } },
    { who: 'Un corredor', verb: 'corre', v: [2.5, 6, 'm/s'], t: [10, 80, 'min'], du: 'km', alt: { v: ['m/s', 'km/h', 'mi/h'], d: ['km', 'mi', 'm'], t: ['min', 'h', 's'] } },
    { who: 'Un avión', verb: 'vuela', v: [650, 900, 'km/h'], t: [1, 5, 'h'], du: 'km', alt: { v: ['km/h', 'm/s'], d: ['km', 'mi'], t: ['h', 'min'] } }
  ];
  const QNAME = { d: 'la distancia', t: 'el tiempo', v: 'la velocidad' };
  const decFor = (u) => (['m/s', 's', 'min', 'h', 'mi', 'km'].includes(u) ? 1 : 0);
  function niceGiven(x, u) { const a = Math.abs(x); const d = a >= 100 ? 0 : a >= 10 ? 1 : 2; return round(x, d); }
  function convLine(x, from, to) {
    if (from === to) return '';
    if (U[from].k === 'V') { const key = from + '>' + to; const ch = FU[key]; if (ch) return `<p class="fu-line">${fuChainHTML(x, from, ch)} = ${show(x * ch.reduce((p, c) => p * c[2], 1))} ${to}</p>`; }
    const f = U[from].si / U[to].si; return `<p>${fmt(x)} ${from} → ${to}: ${f > 1 ? '× ' + fmt(round(f, 4)) : '÷ ' + fmt(round(1 / f, 4))} = ${show(x * f)} ${to}</p>`;
  }
  function genMRU(kind) {
    for (let tries = 0; tries < 40; tries++) {
      const M0 = pick(MOVERS);
      const v_si = toSI(rnd(M0.v[0], M0.v[1], 1), M0.v[2]); const t_si = toSI(rnd(M0.t[0], M0.t[1], M0.t[2] === 'h' ? 1 : 0), M0.t[2]);
      const units = { v: pick(M0.alt.v), d: pick(M0.alt.d), t: pick(M0.alt.t) };
      // valores mostrados (redondeados) y respuesta calculada con ellos
      const g = { v: niceGiven(fromSI(v_si, units.v), units.v), t: niceGiven(fromSI(t_si, units.t), units.t), d: niceGiven(fromSI(v_si * t_si, units.d), units.d) };
      if (!g.v || !g.t || !g.d) continue;
      const si = { v: toSI(g.v, units.v), t: toSI(g.t, units.t), d: toSI(g.d, units.d) };
      const askU = pick(M0.alt[kind]);
      let ansSI; if (kind === 'd') ansSI = si.v * si.t; else if (kind === 't') ansSI = si.d / si.v; else ansSI = si.d / si.t;
      const ans = fromSI(ansSI, askU); if (!(ans >= 0.05 && ans < 1e6)) continue;
      // forma de dar el tiempo: “2 h 26 min” a veces
      let tTxt = fmt(g.t) + ' ' + units.t; let hm = null;
      if (kind !== 't' && units.t === 'h' && Math.random() < 0.4) { const H = Math.floor(g.t); const Mi = Math.round((g.t - H) * 60); if (H >= 1 && Mi >= 5) { hm = { H, Mi }; tTxt = H + ' h ' + Mi + ' min'; si.t = H * 3600 + Mi * 60; ansSI = kind === 'd' ? si.v * si.t : si.d / si.t; } }
      const ansF = fromSI(ansSI, askU);
      const giv = { v: fmt(g.v) + ' ' + units.v, d: fmt(g.d) + ' ' + units.d, t: tTxt };
      const others = ['d', 'v', 't'].filter((x) => x !== kind);
      const verbs = { d: (M0.verb) + ' durante ' + giv.t + ' a ' + giv.v, t: 'recorre ' + giv.d + ' a ' + giv.v, v: 'recorre ' + giv.d + ' en ' + giv.t };
      const prompt = `<p>${M0.who} ${verbs[kind]}. Calcula ${QNAME[kind]} <b>(${askU})</b>.</p>`;
      // variantes de error
      const V = [];
      const raw = { v: g.v, d: g.d, t: hm ? hm.H + hm.Mi / 100 : g.t };
      if (kind === 't') { V.push({ v: fromSI(si.d * si.v, askU), err: 'F_DESP' }, { v: fromSI(si.v / si.d, askU), err: 'F_DESP' }, { v: raw.d / raw.v, err: 'F_UNITS' }); if (askU !== 's') V.push({ v: ansSI, err: 'F_OUT' }); }
      if (kind === 'v') { V.push({ v: fromSI(si.d * si.t, askU), err: 'F_DESP' }, { v: fromSI(si.t / si.d, askU), err: 'F_DESP' }, { v: raw.d / raw.t, err: 'F_UNITS' }); if (askU !== 'm/s') V.push({ v: ansSI, err: 'F_OUT' }); }
      if (kind === 'd') { V.push({ v: fromSI(si.v / si.t, askU), err: 'F_DESP' }, { v: fromSI(si.t / si.v, askU), err: 'F_DESP' }, { v: raw.v * raw.t, err: 'F_UNITS' }); if (askU !== 'm') V.push({ v: ansSI, err: 'F_OUT' }); }
      if (hm) { const tw = (hm.H + hm.Mi / 100) * 3600, tw2 = (hm.Mi / 60) * 3600; V.push({ v: fromSI(kind === 'd' ? si.v * tw : si.d / tw, askU), err: 'F_HMIN' }, { v: fromSI(kind === 'd' ? si.v * tw2 : si.d / tw2, askU), err: 'F_HMIN' }); }
      // solución con unidades de trabajo coherentes
      const work = (U[units.v].k === 'V' && units.v === 'km/h' && ['km', 'h'].includes(askU)) ? { v: 'km/h', d: 'km', t: 'h' } : { v: 'm/s', d: 'm', t: 's' };
      const wv = { v: fromSI(si.v, work.v), d: fromSI(si.d, work.d), t: fromSI(si.t, work.t) };
      const convs = others.map((q) => { if (q === 't' && hm) return `<p>${hm.H} h ${hm.Mi} min = ${hm.H} + ${hm.Mi}/60 = ${show(hm.H + hm.Mi / 60)} h${work.t !== 'h' ? ' = ' + show(si.t) + ' s' : ''}</p>`; return convLine(g[q], units[q], work[q]); }).join('');
      const formula = { d: 'd = v · t', t: 't = ' + frac('d', 'v'), v: 'v = ' + frac('d', 't') }[kind];
      const sust = kind === 'd' ? `d = (${show(wv.v)} ${work.v})(${show(wv.t)} ${work.t})` : kind === 't' ? `t = ${frac(show(wv.d) + ' ' + work.d, show(wv.v) + ' ' + work.v)}` : `v = ${frac(show(wv.d) + ' ' + work.d, show(wv.t) + ' ' + work.t)}`;
      const resWork = kind === 'd' ? wv.v * wv.t : kind === 't' ? wv.d / wv.v : wv.d / wv.t; const wu = work[kind];
      return {
        type: 'num', unit: askU, prompt, answerText: show(ansF) + ' ' + askU,
        solution: sol({
          datos: `<p>${others.map((q) => q + ' = ' + giv[q]).join('<br>')}<br>${kind} = ? (${askU})</p>`, formula: `<p class="mono">${formula}</p>`,
          conv: (convs || '<p>No hace falta: las unidades ya combinan.</p>'), sust: `<p class="mono">${sust}</p>`,
          res: (wu !== askU ? `<p>${kind} = ${show(resWork)} ${wu}<br>${convLine(round(resWork, 6), wu, askU).replace(/<\/?p>/g, '')}</p>` : '') + `<p><b>${kind} = ${show(ansF)} ${askU}</b></p>`,
          check: kind === 't' ? 'Más distancia o menos velocidad → más tiempo.' : kind === 'v' ? 'Compara con algo conocido: caminar ≈ 1.4 m/s, auto en carretera ≈ 100 km/h.' : 'Más tiempo o más velocidad → más distancia.'
        }),
        check: numCheck(ansF, V)
      };
    }
    return genMRU(kind);
  }

  /* ================= ACELERACIÓN (MRUA) ================= */
  const ACC = [
    { who: 'Un auto', vi: [0, 15], a: [1.5, 4], t: [3, 12] },
    { who: 'Una motocicleta', vi: [0, 0], a: [2, 5], t: [3, 8] },
    { who: 'Un tractor', vi: [0, 0], a: [0.2, 0.6], t: [30, 120] },
    { who: 'Un tren que sale de la estación', vi: [0, 0], a: [0.3, 1], t: [40, 180] },
    { who: 'Un avión en la pista', vi: [0, 0], a: [2, 3.5], t: [20, 35] },
    { who: 'Un balón que rueda por una rampa', vi: [0, 1], a: [0.5, 2], t: [2, 8] },
    { who: 'Una jugadora que arranca hacia el balón', vi: [0, 2], a: [2, 4], t: [1, 3] },
    { who: 'Un camión que frena', vi: [18, 30], a: [-5, -2], t: [2, 5], brake: true },
    { who: 'Un auto que entra a una curva y reduce su velocidad', vi: [20, 32], a: [-4, -1.5], t: [2, 4], brake: true }
  ];
  function genAccel(kind) {
    for (let tries = 0; tries < 40; tries++) {
      const A = pick(ACC);
      const vi = round(rnd(A.vi[0], A.vi[1], 0), 1); const a = round(rnd(A.a[0], A.a[1], 1), 1); let t = R(A.t[0], A.t[1]);
      const vf = vi + a * t; if (vf < 0 || a === 0) continue;
      // unidades del enunciado
      const vU = pick(['m/s', 'm/s', 'km/h', 'mi/h']); const tU = t >= 60 && Math.random() < 0.6 ? 'min' : 's';
      const gv = (x) => niceGiven(fromSI(x, vU), vU); const gt = tU === 'min' ? round(t / 60, 2) : t;
      const viG = gv(vi), vfG = gv(vf), tG = gt; const viS = toSI(viG, vU), vfS = toSI(vfG, vU), tS = toSI(tG, tU);
      const reposo = viG === 0 && !A.brake;
      let ans, askU = 'm/s', V = [], prompt, formula, sust, res, resNum;
      const datoVi = reposo ? 'parte del reposo' : 'va a ' + fmt(viG) + ' ' + vU;
      if (kind === 'a') {
        ans = (vfS - viS) / tS; askU = 'm/s²';
        prompt = `${A.who} ${datoVi} y ${A.brake ? 'baja' : 'llega'} a ${fmt(vfG)} ${vU} en ${fmt(tG)} ${tU}. Calcula su aceleración <b>(m/s²)</b>.`;
        V.push({ v: (vfG - viG) / tG, err: 'F_UNITS' }, { v: (viS - vfS) / tS, err: 'F_SWAP' }, { v: (vfS - viS) * tS, err: 'F_DESP_A' });
        if (viS) V.push({ v: vfS / tS, err: 'F_DV' });
        formula = 'a = ' + frac('vf − vi', 't'); sust = 'a = ' + frac(show(vfS) + ' − ' + show(viS), show(tS)); resNum = ans; res = show(ans) + ' m/s²';
      } else if (kind === 'vf') {
        askU = pick(['m/s', 'km/h', vU]); const aS = a; ans = fromSI(viS + aS * tS, askU);
        prompt = `${A.who} ${datoVi} con una aceleración de ${fmt(a)} m/s²${A.brake ? ' (va frenando)' : ''}. ¿Qué velocidad <b>(${askU})</b> tendrá a los ${fmt(tG)} ${tU}?`;
        if (A.brake) prompt = `${A.who}: va a ${fmt(viG)} ${vU} y frena con una aceleración de ${fmt(a)} m/s². ¿Qué velocidad <b>(${askU})</b> tendrá a los ${fmt(tG)} ${tU}?`;
        V.push({ v: fromSI(aS * tS - viS, askU), err: 'F_DESP_A' }, { v: fromSI(viS + aS * tG, askU), err: 'F_UNITS' });
        if (viS) V.push({ v: fromSI(aS * tS, askU), err: 'F_DV' });
        if (A.brake) V.push({ v: fromSI(viS - aS * tS, askU), err: 'F_SIGN' });
        if (askU !== 'm/s') V.push({ v: viS + aS * tS, err: 'F_OUT' });
        formula = 'vf = vi + a·t'; sust = 'vf = ' + show(viS) + ' + (' + fmt(a) + ')(' + show(tS) + ')'; resNum = viS + aS * tS; res = show(resNum) + ' m/s';
      } else if (kind === 'vi') {
        if (A.brake || vi === 0) continue;
        askU = pick(['m/s', 'km/h']); ans = fromSI(vfS - a * tS, askU);
        prompt = `${A.who} acelera a ${fmt(a)} m/s² durante ${fmt(tG)} ${tU} y alcanza ${fmt(vfG)} ${vU}. ¿Con qué velocidad <b>(${askU})</b> iba al inicio?`;
        V.push({ v: fromSI(vfS + a * tS, askU), err: 'F_DESP_A' }, { v: fromSI(vfS - a * tG, askU), err: 'F_UNITS' });
        if (askU !== 'm/s') V.push({ v: vfS - a * tS, err: 'F_OUT' });
        formula = 'vi = vf − a·t'; sust = 'vi = ' + show(vfS) + ' − (' + fmt(a) + ')(' + show(tS) + ')'; resNum = vfS - a * tS; res = show(resNum) + ' m/s';
      } else {
        askU = tS >= 90 ? pick(['s', 'min']) : 's'; ans = fromSI((vfS - viS) / a, askU);
        prompt = `${A.who} ${datoVi} y ${A.brake ? 'baja' : 'llega'} a ${fmt(vfG)} ${vU} con una aceleración de ${fmt(a)} m/s². ¿Cuánto tiempo <b>(${askU})</b> tarda?`;
        V.push({ v: fromSI((vfS - viS) * a, askU), err: 'F_DESP_A' }, { v: fromSI(a / (vfS - viS), askU), err: 'F_DESP_A' }, { v: (vfG - viG) / a, err: 'F_UNITS' });
        if (askU !== 's') V.push({ v: (vfS - viS) / a, err: 'F_OUT' });
        formula = 't = ' + frac('vf − vi', 'a'); sust = 't = ' + frac(show(vfS) + ' − ' + show(viS), fmt(a)); resNum = (vfS - viS) / a; res = show(resNum) + ' s';
      }
      if (!isFinite(ans) || Math.abs(ans) < 0.01) continue;
      const conv = [vU !== 'm/s' && kind !== 'vi' && viG ? convLine(viG, vU, 'm/s') : '', vU !== 'm/s' && kind !== 'vf' ? convLine(vfG, vU, 'm/s') : '', tU === 'min' && kind !== 't' ? `<p>${fmt(tG)} min × 60 = ${show(tS)} s</p>` : ''].join('');
      const finalConv = ((kind === 'vf' || kind === 'vi') && askU !== 'm/s') ? convLine(round(resNum, 6), 'm/s', askU).replace(/<\/?p>/g, '') : (kind === 't' && askU === 'min') ? show((vfS - viS) / a) + ' s ÷ 60' : '';
      return {
        type: 'num', unit: askU, prompt: '<p>' + prompt + '</p>', answerText: show(ans) + ' ' + askU,
        solution: sol({
          datos: `<p>vi = ${reposo ? '0 (parte del reposo)' : fmt(viG) + ' ' + vU}${kind !== 'vf' ? '<br>vf = ' + fmt(vfG) + ' ' + vU : ''}${kind !== 'a' ? '<br>a = ' + fmt(a) + ' m/s²' : ''}${kind !== 't' ? '<br>t = ' + fmt(tG) + ' ' + tU : ''}<br>${kind} = ? (${askU})</p>`,
          formula: `<p class="mono">${formula}</p>`, conv: conv || '<p>No hace falta: ya está en m/s y s.</p>', sust: `<p class="mono">${sust}</p>`,
          res: `<p>${kind} = ${res}${finalConv ? '<br>' + finalConv : ''}</p><p><b>${kind} = ${show(ans)} ${askU}</b></p>`,
          check: A.brake ? 'Si frena, la velocidad final es menor que la inicial y la aceleración es negativa.' : 'Si acelera, la velocidad final es mayor que la inicial.'
        }),
        check: numCheck(ans, V, { sign: kind === 'a' ? 'F_SWAP' : null })
      };
    }
    return genAccel(kind);
  }

  /* ================= ONDAS Y SONIDO ================= */
  const OND = [
    ['¿Qué tipo de onda necesita un medio (aire, agua, metal) para viajar?', ['Mecánica', 'Electromagnética', 'Transversal', 'Ninguna']],
    ['La luz del Sol llega a la Tierra viajando por el vacío. Es una onda…', ['Electromagnética', 'Mecánica', 'Longitudinal', 'Sonora']],
    ['El sonido es una onda…', ['Mecánica', 'Electromagnética', 'Que viaja en el vacío', 'Transversal de luz']],
    ['En una cuerda que sacudes hacia arriba y hacia abajo, la onda es…', ['Transversal', 'Longitudinal', 'Electromagnética', 'Estacionaria']],
    ['En un resorte que comprimes y sueltas a lo largo, la onda es…', ['Longitudinal', 'Transversal', 'Electromagnética', 'Circular']],
    ['La parte más alta de una onda se llama…', ['Cresta', 'Valle', 'Nodo', 'Amplitud']],
    ['La parte más baja de una onda se llama…', ['Valle', 'Cresta', 'Nodo', 'Longitud de onda']],
    ['La distancia entre dos crestas seguidas se llama…', ['Longitud de onda (λ)', 'Amplitud', 'Frecuencia', 'Periodo']],
    ['El máximo alejamiento de la onda desde la línea de equilibrio es…', ['La amplitud', 'La frecuencia', 'El nodo', 'El periodo']],
    ['El número de vibraciones por segundo es…', ['La frecuencia (Hz)', 'El periodo (s)', 'La amplitud (m)', 'La longitud de onda']],
    ['El tiempo que tarda una vibración completa es…', ['El periodo (s)', 'La frecuencia (Hz)', 'La amplitud', 'El tono']],
    ['Un sonido agudo tiene una frecuencia…', ['Alta', 'Baja', 'Igual a cero', 'Negativa']],
    ['Un sonido grave tiene una frecuencia…', ['Baja', 'Alta', 'Mayor a 20,000 Hz', 'Igual a la de la luz']],
    ['¿En qué medio viaja más rápido el sonido?', ['Acero (sólido)', 'Agua (líquido)', 'Aire (gas)', 'En el vacío']],
    ['Los sonidos de más de 20,000 Hz, que el oído humano no percibe, se llaman…', ['Ultrasónicos', 'Infrasónicos', 'Graves', 'Electromagnéticos']],
    ['Cuando una onda choca con una barrera y regresa (como el eco), se llama…', ['Reflexión', 'Refracción', 'Difracción', 'Amplitud']]
  ];
  function genOndConc() {
    const [q, opts] = pick(OND);
    return mcItem('f_ond_conc', `<p>${q}</p>`, opts, [null, 'F_OND', 'F_OND', 'F_OND'], `<p>Respuesta: <b>${opts[0]}</b>.</p>`);
  }
  function genOndTF() {
    if (Math.random() < 0.5) {
      const f = pick([2, 4, 5, 10, 20, 50, 100, 261.63, 440, 1000]); const T = 1 / f;
      const ctx = f >= 200 ? `Una nota musical tiene una frecuencia de ${fmt(f)} Hz.` : `Una cuerda vibra ${fmt(f)} veces por segundo (${fmt(f)} Hz).`;
      return { type: 'num', unit: 's', prompt: `<p>${ctx} ¿Cuál es su periodo?</p>`, answerText: show(T) + ' s',
        solution: `<p class="mono">T = ${frac('1', 'f')} = ${frac('1', fmt(f) + ' Hz')} = <b>${show(T)} s</b></p><p class="small muted">Frecuencia grande → periodo chico.</p>`,
        check: numCheck(T, [{ v: f, err: 'F_TF' }], { round: false }) };
    }
    const T = pick([0.5, 0.25, 0.1, 2, 4, 5, 8, 0.02]); const f = 1 / T;
    return { type: 'num', unit: 'Hz', prompt: `<p>Entre una cresta y la siguiente de una ola pasan ${fmt(T)} s (periodo). ¿Cuál es su frecuencia?</p>`, answerText: show(f) + ' Hz',
      solution: `<p class="mono">f = ${frac('1', 'T')} = ${frac('1', fmt(T) + ' s')} = <b>${show(f)} Hz</b></p>`,
      check: numCheck(f, [{ v: T, err: 'F_TF' }], { round: false }) };
  }
  function genOndSnd() {
    const med = pick([['el aire', 340], ['el aire', 340], ['el agua', 1482], ['el acero', 5200], ['la madera', 4000]]);
    if (med[0] === 'el aire' && Math.random() < 0.6) {
      const t = R(2, 12); const d = med[1] * t;
      const askU = pick(['m', 'km']); const ans = fromSI(d, askU);
      return { type: 'num', unit: askU, prompt: `<p>Ves un relámpago y escuchas el trueno ${t} s después. Si el sonido viaja a ${med[1]} m/s en ${med[0]}, ¿a qué distancia <b>(${askU})</b> cayó el rayo?</p>`, answerText: show(ans) + ' ' + askU,
        solution: sol({ datos: `<p>v = ${med[1]} m/s<br>t = ${t} s</p>`, formula: '<p class="mono">d = v · t</p>', sust: `<p class="mono">d = (${med[1]})(${t}) = ${fmt(d)} m</p>`, res: `<p><b>${show(ans)} ${askU}</b></p>`, check: 'Truco: cada 3 segundos ≈ 1 km.' }),
        check: numCheck(ans, [{ v: fromSI(med[1] / t, askU), err: 'F_DESP' }, { v: fromSI(t / med[1], askU), err: 'F_DESP' }, ...(askU !== 'm' ? [{ v: d, err: 'F_OUT' }] : [])]) };
    }
    const d = R(5, 60) * 100; const t = d / med[1];
    return { type: 'num', unit: 's', prompt: `<p>¿Cuánto tarda el sonido en recorrer ${fmt(d)} m en ${med[0]}, donde viaja a ${fmt(med[1])} m/s?</p>`, answerText: show(t) + ' s',
      solution: sol({ datos: `<p>d = ${fmt(d)} m<br>v = ${fmt(med[1])} m/s</p>`, formula: `<p class="mono">t = ${frac('d', 'v')}</p>`, sust: `<p class="mono">t = ${frac(fmt(d), fmt(med[1]))}</p>`, res: `<p><b>${show(t)} s</b></p>`, check: 'En sólidos el sonido es más rápido, así que tarda menos.' }),
      check: numCheck(t, [{ v: d * med[1], err: 'F_DESP' }, { v: med[1] / d, err: 'F_DESP' }]) };
  }

  /* =====================================================================
     PERIODO 2 · SEGUNDA LEY DE NEWTON Y CAÍDA LIBRE
     ===================================================================== */
  const G = 9.81;
  const trunc = (x, d) => { const f = Math.pow(10, d); return Math.trunc(x * f + 1e-9) / f; };
  // Variantes con un error y con dos errores a la vez (código 'A+B', en orden alfabético)
  function flagVariants(calc, codes) {
    const names = Object.keys(codes); const out = [];
    names.forEach((n) => out.push({ v: calc({ [n]: 1 }), err: codes[n] }));
    for (let i = 0; i < names.length; i++) for (let j = i + 1; j < names.length; j++) {
      const cs = [...new Set([codes[names[i]], codes[names[j]]])].sort();
      out.push({ v: calc({ [names[i]]: 1, [names[j]]: 1 }), err: cs.join('+') });
    }
    return out.filter((x) => isFinite(x.v));
  }
  Object.assign(ERR, {
    F_NW_DIV: { t: 'La fuerza es masa POR aceleración', m: 'F = m · a: masa y aceleración se <b>multiplican</b>. Si divides, el resultado sale mucho más chico. En el triángulo, F va arriba y m y a abajo, lado a lado.', lens: 'nw-tri' },
    F_NW_DESP: { t: 'Despeje de F = m · a', m: 'Tapa en el triángulo lo que buscas: m = F ÷ a y a = F ÷ m. La fuerza siempre queda arriba, dividiendo.', lens: 'nw-tri' },
    F_LB: { t: 'Conversión de kilogramos y libras', m: '1 lb = 0.454 kg. La libra es más chica que el kilogramo, así que en libras el número <b>crece</b>: kg ÷ 0.454 = lb. Al revés, lb × 0.454 = kg. La fórmula se usa siempre con kg.', lens: 'nw-lb' },
    F_NW_A: { t: 'Primero va la aceleración', m: 'En F = m · a va la <b>aceleración</b> (m/s²), no la velocidad. Si el problema da velocidades y tiempo, primero calcula a = (vf − vi) ÷ t y después la fuerza.', lens: 'nw-dos' },
    F_MW: { t: 'Masa y peso no son lo mismo', m: 'La masa (kg) es cuánta materia tiene el cuerpo. El peso es una fuerza (N): w = m · g = m × 9.81.', lens: 'ley-peso' },
    F_T2: { t: 'Revisa el cuadrado de t', m: 'En h = g · t² ÷ 2 solo el tiempo va al cuadrado: primero t × t, después × 9.81 y al final ÷ 2.', lens: 'cl-formulas' },
    F_HALF: { t: 'Faltó dividir entre 2', m: 'La altura es g · t² ÷ 2. Sin dividir entre 2, el resultado sale al doble.', lens: 'cl-formulas' },
    F_SQRT: { t: 'Faltó la raíz cuadrada', m: 'v = √(2 · g · h): primero multiplica 2 × 9.81 × h y después saca la raíz. Sin la raíz, la velocidad sale enorme.', lens: 'cl-formulas' },
    F_CL2: { t: 'Faltó el 2', m: 'v = √(2 · g · h) y t = √(2 · h ÷ g) llevan un 2 dentro de la raíz.', lens: 'cl-formulas' },
    F_CL_DESP: { t: 'Despeje de caída libre', m: 'De v = g · t salen t = v ÷ g y g = v ÷ t. La velocidad queda arriba; g ÷ v o v · g no dan el tiempo.', lens: 'cl-formulas' },
    F_TRUNC: { t: 'Recortaste en lugar de redondear', m: 'Para redondear a 2 decimales mira la <b>tercera</b> cifra: si es 5 o más, la segunda sube. 2.997 → 3.00, no 2.99. Y en medio de la cuenta conserva todos los decimales; redondea solo al final.', lens: 'red-regla' },
    F_NWC: { t: 'Revisa el concepto', m: 'Repasa qué dicen la primera y la segunda ley de Newton, y la diferencia entre masa y peso.', lens: 'ley-primera' },
    F_ESCVEC: { t: '¿Escalar o vectorial?', m: 'Un escalar solo tiene cantidad y unidad (masa, tiempo, distancia, rapidez). Un vector además tiene dirección y sentido (desplazamiento, velocidad, aceleración, fuerza).', lens: 'ley-vector' }
  });
  // Combinaciones de dos errores: se registran todas para que el panel del tutor las nombre
  (function () {
    const C = ['F_UNITS', 'F_DV', 'F_NW_DIV', 'F_NW_DESP', 'F_LB', 'F_FU_HALF', 'F_FU_INV', 'F_OUT', 'F_T2', 'F_HALF', 'F_SQRT', 'F_CL2', 'F_CL_DESP', 'F_NW_A', 'F_DESP_A', 'F_SWAP', 'F_HMIN', 'F_MW'];
    for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) {
      const [a, b] = [C[i], C[j]].sort(); const A = ERR[a], B = ERR[b];
      ERR[a + '+' + b] = { t: 'Dos errores a la vez', m: `<b>1. ${A.t}.</b> ${A.m}<br><b>2. ${B.t}.</b> ${B.m}`, lens: A.lens, combo: [a, b] };
    }
  })();

  /* ---------- Segunda ley: F = m · a ---------- */
  const NW_OBJ = [
    { who: 'un proyectil', m: [80, 250, 0], a: [2, 6, 1] },
    { who: 'una carretilla cargada de mineral', m: [300, 900, 0], a: [0.5, 1.8, 1] },
    { who: 'un auto', m: [900, 1600, 0], a: [1.5, 4, 1] },
    { who: 'un camión de una gira de conciertos', m: [3500, 9000, 0], a: [0.5, 1.5, 1] },
    { who: 'una caja de chocolates en una banda de la fábrica', m: [2, 15, 1], a: [0.3, 1.5, 1] },
    { who: 'un balón de fútbol', m: [0.41, 0.45, 2], a: [20, 80, 0] },
    { who: 'un carrito de supermercado', m: [12, 40, 0], a: [0.5, 2, 1] },
    { who: 'una bicicleta con su ciclista', m: [60, 95, 0], a: [0.8, 2.5, 1] },
    { who: 'un piano que mueven al escenario', m: [180, 400, 0], a: [0.2, 0.8, 1] }
  ];
  const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
  function nwData() {
    const O = pick(NW_OBJ); const m = rnd(O.m[0], O.m[1], O.m[2]); const a = rnd(O.a[0], O.a[1], O.a[2]) || 1;
    return { O, m, a, F: round(m * a, 2) };
  }
  const lbOf = (kg) => kg / 0.454;
  // Calcular la fuerza
  function genNwF() {
    const { O, m, a } = nwData(); const inLb = O.m[1] >= 20 && Math.random() < 0.3;
    const mG = inLb ? round(lbOf(m), 0) : m; const mKg = inLb ? mG * 0.454 : m; const ans = mKg * a;
    const V = flagVariants((f) => { const mm = f.lb ? mG : (f.lbw ? mG / 0.454 : mKg); return f.div ? mm / a : mm * a; }, Object.assign({ div: 'F_NW_DIV' }, inLb ? { lb: 'F_LB', lbw: 'F_LB' } : {}));
    V.push({ v: a / mKg, err: 'F_NW_DIV' });
    return {
      type: 'num', unit: 'N', prompt: `<p>Si ${O.who} de ${fmt(mG)} ${inLb ? 'lb' : 'kg'} de masa acelera a ${fmt(a)} m/s², ¿con qué fuerza <b>(N)</b> se mueve?</p>`, answerText: show(ans) + ' N',
      solution: sol({ datos: `<p>m = ${fmt(mG)} ${inLb ? 'lb' : 'kg'}<br>a = ${fmt(a)} m/s²<br>F = ? (N)</p>`, formula: '<p class="mono">F = m · a</p>', conv: inLb ? `<p>${fmt(mG)} lb × 0.454 = ${show(mKg)} kg</p>` : '<p>No hace falta: ya está en kg y m/s².</p>', sust: `<p class="mono">F = (${show(mKg)} kg)(${fmt(a)} m/s²)</p>`, res: `<p><b>F = ${show(ans)} N</b></p>`, check: 'Un newton es kg · m/s². Más masa o más aceleración → más fuerza.' }),
      check: numCheck(ans, V)
    };
  }
  // Calcular la masa (kg o lb)
  function genNwM() {
    const { O, m, a } = nwData(); const F = round(m * a, m * a >= 100 ? 0 : 1); const askU = O.m[1] >= 20 && Math.random() < 0.45 ? 'lb' : 'kg';
    const mKg = F / a; const ans = askU === 'lb' ? lbOf(mKg) : mKg;
    const V = flagVariants((f) => { let x = f.desp ? F * a : (f.desp2 ? a / F : F / a); if (askU === 'lb') x = f.out ? x : (f.lbw ? x * 0.454 : lbOf(x)); return x; }, Object.assign({ desp: 'F_NW_DESP', desp2: 'F_NW_DESP' }, askU === 'lb' ? { out: 'F_OUT', lbw: 'F_LB' } : {}));
    return {
      type: 'num', unit: askU, prompt: `<p>Para mover ${O.who} se necesitó una fuerza de ${fmt(F)} N y adquirió una aceleración de ${fmt(a)} m/s². Calcula su masa <b>(${askU === 'lb' ? 'libras' : 'kg'})</b>.</p>`, answerText: show(ans) + ' ' + askU,
      solution: sol({ datos: `<p>F = ${fmt(F)} N<br>a = ${fmt(a)} m/s²<br>m = ? (${askU})</p>`, formula: `<p class="mono">m = ${frac('F', 'a')}</p>`, sust: `<p class="mono">m = ${frac(fmt(F) + ' N', fmt(a) + ' m/s²')} = ${show(mKg)} kg</p>`, conv: askU === 'lb' ? `<p>${show(mKg)} kg ÷ 0.454 = ${show(ans)} lb</p>` : '', res: `<p><b>m = ${show(ans)} ${askU}</b></p>`, check: 'Con la misma fuerza, si la aceleración es chica la masa es grande.' }),
      check: numCheck(ans, V)
    };
  }
  // Calcular la aceleración
  function genNwA() {
    const { O, m, a } = nwData(); const F = round(m * a, m * a >= 100 ? 0 : 1); const inLb = O.m[1] >= 20 && Math.random() < 0.3;
    const mG = inLb ? round(lbOf(m), 0) : m; const mKg = inLb ? mG * 0.454 : m; const ans = F / mKg;
    const V = flagVariants((f) => { const mm = f.lb ? mG : mKg; return f.desp ? F * mm : (f.desp2 ? mm / F : F / mm); }, Object.assign({ desp: 'F_NW_DESP', desp2: 'F_NW_DESP' }, inLb ? { lb: 'F_LB' } : {}));
    return {
      type: 'num', unit: 'm/s²', prompt: `<p>A ${O.who} de ${fmt(mG)} ${inLb ? 'lb' : 'kg'} se le aplica una fuerza de ${fmt(F)} N. ¿Qué aceleración <b>(m/s²)</b> adquiere?</p>`, answerText: show(ans) + ' m/s²',
      solution: sol({ datos: `<p>F = ${fmt(F)} N<br>m = ${fmt(mG)} ${inLb ? 'lb' : 'kg'}<br>a = ? (m/s²)</p>`, formula: `<p class="mono">a = ${frac('F', 'm')}</p>`, conv: inLb ? `<p>${fmt(mG)} lb × 0.454 = ${show(mKg)} kg</p>` : '', sust: `<p class="mono">a = ${frac(fmt(F) + ' N', show(mKg) + ' kg')}</p>`, res: `<p><b>a = ${show(ans)} m/s²</b></p>`, check: 'Con la misma fuerza, un cuerpo con más masa acelera menos.' }),
      check: numCheck(ans, V)
    };
  }
  // Problema en dos pasos: primero la aceleración, luego F (o m)
  const NW2 = [
    { who: 'Un móvil', m: [900, 1600], vf: [60, 130] },
    { who: 'Un auto', m: [1000, 1500], vf: [70, 120] },
    { who: 'Una motocicleta con su piloto', m: [180, 320], vf: [50, 110] },
    { who: 'Un autobús de una gira', m: [8000, 14000], vf: [40, 90] },
    { who: 'Un carrito de golf', m: [350, 600], vf: [15, 30] }
  ];
  function nw2Data() {
    const O = pick(NW2); const m = R(Math.round(O.m[0] / 5), Math.round(O.m[1] / 5)) * 5;
    const vU = pick(['km/h', 'km/h', 'mi/h', 'm/s']); const vfKmh = R(O.vf[0], O.vf[1]);
    const vfG = vU === 'km/h' ? vfKmh : vU === 'mi/h' ? round(vfKmh / 1.609, 1) : round(vfKmh / 3.6, 1);
    const vi = Math.random() < 0.45 ? 0 : R(2, 6); const tU = Math.random() < 0.35 ? 'min' : 's';
    const tG = tU === 'min' ? pick([0.5, 1, 1.5, 2, 2.5]) : R(8, 30);
    const vfS = toSI(vfG, vU), tS = toSI(tG, tU); const a = (vfS - vi) / tS;
    if (a <= 0.05) return nw2Data();
    return { O, m, vU, vfG, vfS, vi, tU, tG, tS, a };
  }
  function nw2Calc(D, f) {
    let vf = D.vfS; if (f.vu) vf = D.vfG; else if (f.half && D.vU !== 'm/s') vf = D.vU === 'km/h' ? D.vfG * 1000 : D.vfG * 1609.34;
    const t = f.tu ? D.tG : D.tS; const vi = f.dv ? 0 : D.vi;
    const a = (vf - vi) / t; return { a, vf };
  }
  function genNw2() {
    const D = nw2Data(); const askM = Math.random() < 0.3;
    const codes = { dv: D.vi ? 'F_DV' : null, vu: D.vU !== 'm/s' ? 'F_UNITS' : null, half: D.vU !== 'm/s' ? 'F_FU_HALF' : null, tu: D.tU === 'min' ? 'F_UNITS' : null, div: askM ? 'F_NW_DESP' : 'F_NW_DIV', nwa: 'F_NW_A' };
    Object.keys(codes).forEach((k) => { if (!codes[k]) delete codes[k]; });
    const datoVi = D.vi ? `parte con una velocidad de ${D.vi} m/s y alcanza` : 'parte del reposo y alcanza';
    if (!askM) {
      const ans = D.m * D.a;
      const V = flagVariants((f) => { const { a, vf } = nw2Calc(D, f); if (f.nwa) return D.m * vf; return f.div ? D.m / a : D.m * a; }, codes);
      return {
        type: 'num', unit: 'N', prompt: `<p>${D.O.who} de ${fmt(D.m)} kg ${datoVi} ${fmt(D.vfG)} ${D.vU} en ${fmt(D.tG)} ${D.tU === 'min' ? 'min' : 'segundos'}. ¿Qué fuerza <b>(N)</b> desarrolló el motor?</p>`, answerText: show(ans) + ' N',
        solution: nw2Sol(D, 'F', ans), check: numCheck(ans, V)
      };
    }
    const F = round(D.m * D.a, 0); const askU = Math.random() < 0.5 ? 'lb' : 'kg'; const mKg = F / D.a; const ans = askU === 'lb' ? lbOf(mKg) : mKg;
    if (askU === 'lb') { codes.out = 'F_OUT'; }
    const V = flagVariants((f) => { const { a, vf } = nw2Calc(D, f); let x = f.nwa ? F / vf : f.div ? F * a : F / a; if (askU === 'lb') x = f.out ? x : lbOf(x); return x; }, codes);
    return {
      type: 'num', unit: askU, prompt: `<p>A un móvil se le aplica una fuerza de ${fmt(F)} N. ${D.vi ? `Partió con una velocidad de ${D.vi} m/s` : 'Partió del reposo'} y llegó a ${fmt(D.vfG)} ${D.vU} en ${fmt(D.tG)} ${D.tU === 'min' ? 'min' : 's'}. Calcula su masa <b>(${askU === 'lb' ? 'libras' : 'kg'})</b>.</p>`, answerText: show(ans) + ' ' + askU,
      solution: nw2Sol(Object.assign({}, D, { F }), 'm', ans, askU), check: numCheck(ans, V)
    };
  }
  function nw2Sol(D, ask, ans, askU) {
    const conv = [D.vU !== 'm/s' ? convLine(D.vfG, D.vU, 'm/s') : '', D.tU === 'min' ? `<p>${fmt(D.tG)} min × 60 = ${fmt(D.tS)} s</p>` : ''].join('');
    return sol({
      datos: `<p>${ask === 'F' ? 'm = ' + fmt(D.m) + ' kg' : 'F = ' + fmt(D.F) + ' N'}<br>vi = ${D.vi} m/s<br>vf = ${fmt(D.vfG)} ${D.vU}<br>t = ${fmt(D.tG)} ${D.tU}<br>${ask} = ?</p>`,
      conv: conv || '<p>No hace falta: ya está en m/s y s.</p>',
      formula: `<p class="mono">1) a = ${frac('vf − vi', 't')}</p><p class="mono">2) ${ask === 'F' ? 'F = m · a' : 'm = ' + frac('F', 'a')}</p>`,
      sust: `<p class="mono">a = ${frac(show(D.vfS) + ' − ' + D.vi, fmt(D.tS))} = ${show(D.a)} m/s²</p><p class="mono">${ask === 'F' ? `F = (${fmt(D.m)})(${show(D.a)})` : `m = ${frac(fmt(D.F), show(D.a))} = ${show(D.F / D.a)} kg`}</p>`,
      res: (askU === 'lb' ? `<p>${show(D.F / D.a)} kg ÷ 0.454</p>` : '') + `<p><b>${ask} = ${show(ans)} ${ask === 'F' ? 'N' : askU}</b></p>`,
      check: 'Son dos pasos: la aceleración primero (con todo en m/s y s) y luego la segunda ley. Usa la aceleración con todos sus decimales.'
    });
  }
  // Peso: w = m · g
  function genPeso() {
    const who = pick(['una persona', 'una mochila', 'un costal de arena', 'una caja de chocolates', 'un balón de fútbol', 'una guitarra', 'una sandía']);
    const rg = { 'una persona': [40, 85, 0], 'una mochila': [3, 9, 1], 'un costal de arena': [20, 50, 0], 'una caja de chocolates': [0.5, 3, 1], 'un balón de fútbol': [0.41, 0.45, 2], 'una guitarra': [2, 4.5, 1], 'una sandía': [4, 10, 1] }[who];
    const m = rnd(rg[0], rg[1], rg[2]);
    if (Math.random() < 0.6) {
      const inLb = m >= 3 && Math.random() < 0.3; const mG = inLb ? round(lbOf(m), 0) : m; const mKg = inLb ? mG * 0.454 : m; const ans = mKg * G;
      const V = flagVariants((f) => { const mm = f.lb ? mG : mKg; return f.mw ? mm : f.div ? mm / G : mm * G; }, Object.assign({ mw: 'F_MW', div: 'F_NW_DIV' }, inLb ? { lb: 'F_LB' } : {}));
      return { type: 'num', unit: 'N', prompt: `<p>¿Cuánto pesa <b>(N)</b> ${who} de ${fmt(mG)} ${inLb ? 'lb' : 'kg'} de masa? Usa g = 9.81 m/s².</p>`, answerText: show(ans) + ' N',
        solution: sol({ datos: `<p>m = ${fmt(mG)} ${inLb ? 'lb' : 'kg'}<br>g = 9.81 m/s²</p>`, formula: '<p class="mono">w = m · g</p>', conv: inLb ? `<p>${fmt(mG)} × 0.454 = ${show(mKg)} kg</p>` : '', sust: `<p class="mono">w = (${show(mKg)})(9.81)</p>`, res: `<p><b>w = ${show(ans)} N</b></p>`, check: 'El peso es la fuerza con que la Tierra jala al cuerpo: es la segunda ley con a = g.' }), check: numCheck(ans, V) };
    }
    const w = round(m * G, 1); const ans = w / G;
    const V = [{ v: w * G, err: 'F_NW_DESP' }, { v: w, err: 'F_MW' }, { v: G / w, err: 'F_NW_DESP' }];
    return { type: 'num', unit: 'kg', prompt: `<p>${cap(who)} pesa ${fmt(w)} N. ¿Cuál es su masa <b>(kg)</b>? Usa g = 9.81 m/s².</p>`, answerText: show(ans) + ' kg',
      solution: sol({ datos: `<p>w = ${fmt(w)} N<br>g = 9.81 m/s²</p>`, formula: `<p class="mono">m = ${frac('w', 'g')}</p>`, sust: `<p class="mono">m = ${frac(fmt(w), '9.81')}</p>`, res: `<p><b>m = ${show(ans)} kg</b></p>`, check: 'En kg el número es casi 10 veces más chico que en newtons.' }), check: numCheck(ans, V) };
  }
  // Despeje de F = m · a (opción múltiple)
  function genDespNw() {
    const ask = pick(['F', 'm', 'a']);
    const sets = { F: ['F = m · a', ['F = ' + frac('m', 'a'), 'F = ' + frac('a', 'm'), 'F = m + a']], m: ['m = ' + frac('F', 'a'), ['m = F · a', 'm = ' + frac('a', 'F'), 'm = F − a']], a: ['a = ' + frac('F', 'm'), ['a = F · m', 'a = ' + frac('m', 'F'), 'a = F − m']] };
    const [good, wrong] = sets[ask]; const name = { F: 'la fuerza', m: 'la masa', a: 'la aceleración' }[ask];
    return mcItem('f_desp_nw', `<p>Con la segunda ley de Newton, ¿con qué fórmula se calcula <b>${name}</b>?</p>`, [good, ...wrong], [null, ask === 'F' ? 'F_NW_DIV' : 'F_NW_DESP', ask === 'F' ? 'F_NW_DIV' : 'F_NW_DESP', ask === 'F' ? 'F_NW_DIV' : 'F_NW_DESP'],
      `<p>Triángulo: <b>F</b> arriba; <b>m</b> y <b>a</b> abajo. Tapa ${ask}: ${ask === 'F' ? 'quedan m y a lado a lado → se <b>multiplican</b>' : 'queda F arriba de ' + (ask === 'm' ? 'a' : 'm') + ' → se <b>divide</b>'}.</p><p><b>${good}</b></p>`);
  }
  // Despeje de caída libre (opción múltiple)
  function genDespCl() {
    const q = pick([
      ['Si v = g · t, el tiempo es…', ['t = ' + frac('v', 'g'), 't = v · g', 't = ' + frac('g', 'v'), 't = v − g'], 'F_CL_DESP'],
      ['Para calcular la altura desde la que cae un objeto en un tiempo t, se usa…', ['h = ' + frac('g · t²', '2'), 'h = ' + frac('g · t', '2'), 'h = g · t²', 'h = ' + frac('(g · t)²', '2')], 'F_T2'],
      ['Para calcular la velocidad con que llega al suelo un objeto que cae desde una altura h, se usa…', ['v = √(2 · g · h)', 'v = 2 · g · h', 'v = √(g · h)', 'v = ' + frac('h', 'g')], 'F_SQRT'],
      ['Si se conoce la altura h, el tiempo de caída es…', ['t = √(' + frac('2 · h', 'g') + ')', 't = ' + frac('2 · h', 'g'), 't = √(' + frac('2 · g', 'h') + ')', 't = ' + frac('h', 'g')], 'F_SQRT']
    ]);
    return mcItem('f_desp_cl', `<p>${q[0]}</p>`, q[1], [null, q[2], q[2] === 'F_T2' ? 'F_HALF' : 'F_CL_DESP', q[2] === 'F_T2' ? 'F_T2' : 'F_CL2'], `<p><b>${q[1][0]}</b></p><p class="small muted">Las fórmulas de caída libre: v = g · t · h = g · t² ÷ 2 · v = √(2 · g · h), con g = 9.81 m/s².</p>`);
  }

  /* ---------- Caída libre ---------- */
  const CL_OBJ = ['una piedra', 'una manzana', 'un balón', 'una piña', 'una llave', 'un celular', 'un mazo', 'una pelota de tenis', 'un lápiz'];
  const CL_FROM = [['la azotea de un edificio', [12, 60]], ['un puente', [15, 70]], ['lo alto de un pino', [6, 25]], ['el techo de una casa', [3, 8]], ['una mesa', [0.7, 1.2]], ['un globo aerostático', [40, 120]], ['la tribuna de un estadio', [8, 30]]];
  // Nota (no error) si su respuesta sale de recortar decimales en medio de la cuenta
  function clCheck(ans, V, truncV) {
    const base = numCheck(ans, V);
    const f = (inp) => {
      const r = base(inp); const v = parseNum(inp.v);
      if (r.ok && isFinite(truncV) && !near(truncV, ans, 0.003) && Math.abs(v - truncV) < Math.abs(v - ans) && near(v, truncV, 0.002)) return ok('Ojo: tu resultado sale de recortar decimales a la mitad (por ejemplo 2.997 → 2.99). Redondea solo al final: así te da exacto.');
      return r;
    };
    f.ans = ans; f.variants = V; return f;
  }
  function genClV() {
    const t = pick([rnd(1, 5, 1), R(1, 6)]); const askU = Math.random() < 0.25 ? 'km/h' : 'm/s'; const vS = G * t; const ans = fromSI(vS, askU);
    const V = flagVariants((f) => { const x = f.d1 ? t / G : f.d2 ? G / t : G * t; return askU === 'km/h' && !f.out ? x * 3.6 : x; }, Object.assign({ d1: 'F_CL_DESP', d2: 'F_CL_DESP' }, askU === 'km/h' ? { out: 'F_OUT' } : {}));
    return { type: 'num', unit: askU, prompt: `<p>Se deja caer ${pick(CL_OBJ)} y tarda ${fmt(t)} s en llegar al suelo. ¿Con qué velocidad <b>(${askU})</b> llega?</p>`, answerText: show(ans) + ' ' + askU,
      solution: sol({ datos: `<p>g = 9.81 m/s²<br>t = ${fmt(t)} s<br>vi = 0 (se deja caer)</p>`, formula: '<p class="mono">v = g · t</p>', sust: `<p class="mono">v = (9.81)(${fmt(t)}) = ${show(vS)} m/s</p>`, res: (askU === 'km/h' ? `<p>${show(vS)} × 3.6</p>` : '') + `<p><b>v = ${show(ans)} ${askU}</b></p>`, check: 'Cada segundo de caída gana 9.81 m/s.' }), check: numCheck(ans, V) };
  }
  function genClT() {
    const vU = Math.random() < 0.3 ? 'km/h' : 'm/s'; const vS = rnd(5, 45, 1); const vG = vU === 'km/h' ? round(vS * 3.6, 1) : vS; const vSI = toSI(vG, vU); const ans = vSI / G;
    const V = flagVariants((f) => { const v = f.vu ? vG : vSI; return f.d1 ? v * G : f.d2 ? G / v : v / G; }, Object.assign({ d1: 'F_CL_DESP', d2: 'F_CL_DESP' }, vU === 'km/h' ? { vu: 'F_UNITS' } : {}));
    return { type: 'num', unit: 's', prompt: `<p>${cap(pick(CL_OBJ))} se deja caer y llega al suelo con una velocidad de ${fmt(vG)} ${vU}. ¿Cuánto tiempo <b>(s)</b> tardó en caer?</p>`, answerText: show(ans) + ' s',
      solution: sol({ datos: `<p>g = 9.81 m/s²<br>v = ${fmt(vG)} ${vU}</p>`, conv: vU === 'km/h' ? convLine(vG, 'km/h', 'm/s') : '', formula: `<p class="mono">t = ${frac('v', 'g')}</p>`, sust: `<p class="mono">t = ${frac(show(vSI), '9.81')}</p>`, res: `<p><b>t = ${show(ans)} s</b></p>` }), check: numCheck(ans, V) };
  }
  function genClH() {
    const t = pick([rnd(0.5, 5, 1), R(1, 5), rnd(1, 4, 2)]); const ans = G * t * t / 2; const [from] = pick(CL_FROM);
    const V = [{ v: G * t / 2, err: 'F_T2' }, { v: G * t * t, err: 'F_HALF' }, { v: G * t, err: 'F_T2' }, { v: Math.pow(G * t, 2) / 2, err: 'F_T2' }, { v: G * t * 2, err: 'F_HALF+F_T2' }];
    return { type: 'num', unit: 'm', prompt: `<p>${cap(pick(CL_OBJ))} cae desde ${from} y tarda ${fmt(t)} s en llegar al suelo. ¿De qué altura <b>(m)</b> cayó?</p>`, answerText: show(ans) + ' m',
      solution: sol({ datos: `<p>g = 9.81 m/s²<br>t = ${fmt(t)} s</p>`, formula: `<p class="mono">h = ${frac('g · t²', '2')}</p>`, sust: `<p class="mono">h = ${frac('(9.81)(' + fmt(t) + ')²', '2')} = ${frac('(9.81)(' + show(t * t) + ')', '2')}</p>`, res: `<p><b>h = ${show(ans)} m</b></p>`, check: 'Primero t × t; luego × 9.81; al final ÷ 2.' }), check: numCheck(ans, V) };
  }
  function genClVh() {
    const [from, rg] = pick(CL_FROM); const hU = Math.random() < 0.3 ? 'ft' : 'm'; let hM = rnd(rg[0], rg[1], rg[1] < 2 ? 2 : 0);
    const hG = hU === 'ft' ? round(hM * 3.281, 0) || 3 : hM; const hS = toSI(hG, hU); const ans = Math.sqrt(2 * G * hS);
    const V = flagVariants((f) => { const h = f.hu ? hG : hS; const inside = (f.two ? 1 : 2) * G * h; return f.sq ? inside : Math.sqrt(inside); }, Object.assign({ sq: 'F_SQRT', two: 'F_CL2' }, hU === 'ft' ? { hu: 'F_UNITS' } : {}));
    return { type: 'num', unit: 'm/s', prompt: `<p>¿Con qué velocidad <b>(m/s)</b> llega al suelo ${pick(CL_OBJ)} que se deja caer desde ${from}, a ${fmt(hG)} ${hU === 'ft' ? 'pies' : 'metros'} de altura?</p>`, answerText: show(ans) + ' m/s',
      solution: sol({ datos: `<p>g = 9.81 m/s²<br>h = ${fmt(hG)} ${hU}</p>`, conv: hU === 'ft' ? `<p>1 m = 3.281 ft → ${fmt(hG)} ÷ 3.281 = ${show(hS)} m</p>` : '', formula: '<p class="mono">v = √(2 · g · h)</p>', sust: `<p class="mono">v = √((2)(9.81)(${show(hS)})) = √${show(2 * G * hS)}</p>`, res: `<p><b>v = ${show(ans)} m/s</b></p>`, check: 'Primero multiplica todo lo de adentro y al final saca la raíz.' }), check: numCheck(ans, V) };
  }
  function genClTh() {
    const [from, rg] = pick(CL_FROM); const h = rnd(Math.max(rg[0], 2), rg[1], 0); const ans = Math.sqrt(2 * h / G);
    const V = flagVariants((f) => { const inside = f.inv ? (2 * G) / h : (f.two ? 1 : 2) * h / G; return f.sq ? inside : Math.sqrt(inside); }, { sq: 'F_SQRT', two: 'F_CL2', inv: 'F_CL_DESP' });
    return { type: 'num', unit: 's', prompt: `<p>Se deja caer ${pick(CL_OBJ)} desde ${from}, a ${fmt(h)} m de altura. ¿Cuánto tiempo <b>(s)</b> tarda en llegar al suelo?</p>`, answerText: show(ans) + ' s',
      solution: sol({ datos: `<p>g = 9.81 m/s²<br>h = ${fmt(h)} m</p>`, formula: `<p class="mono">t = √(${frac('2 · h', 'g')})</p>`, sust: `<p class="mono">t = √(${frac('(2)(' + fmt(h) + ')', '9.81')}) = √${show(2 * h / G)}</p>`, res: `<p><b>t = ${show(ans)} s</b></p>`, check: 'Sale de despejar t en h = g · t² ÷ 2.' }), check: numCheck(ans, V) };
  }
  // Dos pasos, como en el cuaderno: de la velocidad al tiempo y a la altura
  function genCl2() {
    const vU = Math.random() < 0.35 ? 'km/h' : 'm/s'; let vG = vU === 'km/h' ? rnd(5, 40, 1) : rnd(6, 40, 1); const vS = toSI(vG, vU);
    const t = vS / G; const ans = G * t * t / 2; const tT = trunc(t, 2); const truncV = G * tT * tT / 2;
    const codes = Object.assign({ t2: 'F_T2', half: 'F_HALF', desp: 'F_CL_DESP' }, vU === 'km/h' ? { vu: 'F_UNITS' } : {});
    const V = flagVariants((f) => { const v = f.vu ? vG : vS; const tt = f.desp ? v * G : v / G; return f.t2 ? G * tt / (f.half ? 1 : 2) : G * tt * tt / (f.half ? 1 : 2); }, codes);
    return { type: 'num', unit: 'm', prompt: `<p>${cap(pick(CL_OBJ))} se deja caer desde ${pick(CL_FROM)[0]} y llega al suelo con una velocidad de ${fmt(vG)} ${vU}. Calcula la altura <b>(m)</b> desde la que cayó.</p>`, answerText: show(ans) + ' m',
      solution: sol({ datos: `<p>g = 9.81 m/s²<br>v = ${fmt(vG)} ${vU}</p>`, conv: vU === 'km/h' ? convLine(vG, 'km/h', 'm/s') : '', formula: `<p class="mono">1) t = ${frac('v', 'g')}</p><p class="mono">2) h = ${frac('g · t²', '2')}</p>`, sust: `<p class="mono">t = ${frac(show(vS), '9.81')} = ${fmt(round(t, 4))} s</p><p class="mono">h = ${frac('(9.81)(' + fmt(round(t, 4)) + ')²', '2')}</p>`, res: `<p><b>h = ${show(ans)} m</b></p>`, check: `Usa t con todos sus decimales (${fmt(round(t, 4))}), no recortado a ${fmt(tT)}.` }),
      check: clCheck(ans, V, truncV) };
  }

  /* ---------- Redondear al final ---------- */
  function genRound() {
    const d = pick([2, 2, 2, 1]);
    // un número cuya cifra siguiente sea 5 o más la mayoría de las veces (donde recortar y redondear difieren)
    let x; do { x = rnd(0.2, 60, 4); } while (Math.random() < 0.75 && (Math.floor(x * Math.pow(10, d + 1)) % 10) < 5);
    const ans = round(x, d); const tr = trunc(x, d);
    const ctx = Math.random() < 0.5 ? `<p>La calculadora da <span class="mono">${fmt(x)}</span>. Escríbelo redondeado a <b>${d === 2 ? 'dos decimales' : 'un decimal'}</b>.</p>` : `<p>Redondea a <b>${d === 2 ? 'dos decimales' : 'un decimal'}</b>:</p><p class="expr">${fmt(x)}</p>`;
    const nx = Math.floor(x * Math.pow(10, d + 1) + 1e-9) % 10;
    const f = (inp) => { const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID'); if (Math.abs(v - ans) < 1e-9) return ok(); if (Math.abs(v - tr) < 1e-9) return bad('F_TRUNC'); return bad('GENERIC'); };
    return { type: 'num', prompt: ctx, answerText: ans.toFixed(d),
      solution: `<p>La cifra que sigue después del ${d === 2 ? 'segundo' : 'primer'} decimal es <b>${nx}</b>. ${nx >= 5 ? 'Como es 5 o más, la anterior <b>sube</b> uno' : 'Como es menor que 5, la anterior se queda igual'}.</p><p class="mono">${fmt(x)} → <b>${ans.toFixed(d)}</b></p>${nx >= 5 ? `<p class="small muted">Recortar daría ${tr.toFixed(d)}: eso no es redondear.</p>` : ''}`,
      check: f };
  }

  /* ---------- Conceptos: leyes de Newton, masa y peso, escalares y vectores ---------- */
  const NWC = [
    ['Un cuerpo en reposo sigue en reposo, y uno en movimiento sigue moviéndose en línea recta y a velocidad constante, mientras ninguna fuerza lo cambie. Esto dice…', ['La primera ley de Newton (inercia)', 'La segunda ley de Newton', 'La caída libre', 'La ley de la gravedad']],
    ['La tendencia de un cuerpo a seguir como está (quieto o moviéndose igual) se llama…', ['Inercia', 'Aceleración', 'Peso', 'Gravedad']],
    ['Cuando el camión frena de golpe, los pasajeros se van hacia adelante. Es un ejemplo de…', ['Inercia (primera ley)', 'Segunda ley', 'Caída libre', 'Peso']],
    ['La aceleración de un cuerpo es directamente proporcional a la fuerza que se le aplica e inversamente proporcional a su masa. Esto dice…', ['La segunda ley de Newton', 'La primera ley de Newton', 'La ley de la inercia', 'La caída libre']],
    ['Si a un carrito le aplicas el doble de fuerza, su aceleración…', ['Se duplica', 'Se reduce a la mitad', 'No cambia', 'Se vuelve cero']],
    ['Si con la misma fuerza empujas un carrito con el doble de masa, su aceleración…', ['Se reduce a la mitad', 'Se duplica', 'No cambia', 'Se cuadruplica']],
    ['Un newton (N) es igual a…', ['1 kg · m/s²', '1 kg · m/s', '1 m/s²', '1 kg/m']],
    ['La masa se mide en ___ y el peso en ___.', ['kilogramos; newtons', 'newtons; kilogramos', 'kilogramos; kilogramos', 'metros; segundos']],
    ['El peso de un cuerpo es…', ['La fuerza con que la Tierra lo atrae: w = m · g', 'La cantidad de materia que tiene', 'Lo mismo que su masa', 'Su velocidad al caer']],
    ['Si una astronauta viaja a la Luna, ¿qué cambia?', ['Su peso; su masa sigue igual', 'Su masa; su peso sigue igual', 'Las dos cambian', 'Ninguna cambia']],
    ['En la caída libre (sin aire), todos los cuerpos caen con la misma aceleración, que en la Tierra es…', ['9.81 m/s²', '9.81 m/s', '1 m/s²', 'Mayor para los cuerpos pesados']],
    ['Se deja caer un objeto desde arriba. Su velocidad inicial es…', ['0 m/s', '9.81 m/s', 'Igual a su velocidad final', 'Depende de su masa']],
    ['Mientras un objeto cae libremente, su velocidad…', ['Aumenta 9.81 m/s cada segundo', 'Se mantiene igual', 'Disminuye', 'Aumenta 9.81 m cada segundo']]
  ];
  function genNwConc() { const [q, o] = pick(NWC); return mcItem('f_nw_conc', `<p>${q}</p>`, o, [null, 'F_NWC', 'F_NWC', 'F_NWC'], `<p>Respuesta: <b>${o[0]}</b>.</p>`); }
  const EV = [
    ['La masa (75 kg)', 'escalar'], ['El tiempo (12 s)', 'escalar'], ['La distancia recorrida (300 m)', 'escalar'], ['La rapidez (60 km/h)', 'escalar'], ['La temperatura (25 °C)', 'escalar'],
    ['El desplazamiento (300 m hacia el norte)', 'vectorial'], ['La velocidad (60 km/h hacia Tijuana)', 'vectorial'], ['La fuerza (40 N hacia la derecha)', 'vectorial'], ['La aceleración (9.81 m/s² hacia abajo)', 'vectorial'], ['El peso (500 N hacia abajo)', 'vectorial']
  ];
  const EV2 = [
    ['Una jugadora corre alrededor de toda la cancha y regresa al punto de salida. Su desplazamiento es…', ['Cero', 'El perímetro de la cancha', 'El doble del largo de la cancha', 'Igual a la distancia recorrida']],
    ['¿Qué diferencia hay entre rapidez y velocidad?', ['La velocidad incluye dirección y sentido; la rapidez no', 'Son exactamente lo mismo', 'La rapidez incluye dirección; la velocidad no', 'La rapidez se mide en m/s² y la velocidad en m/s']],
    ['¿Qué diferencia hay entre distancia y desplazamiento?', ['La distancia es todo lo recorrido; el desplazamiento va en línea recta del inicio al final, con dirección', 'Son lo mismo', 'El desplazamiento siempre es mayor', 'La distancia tiene dirección y el desplazamiento no']],
    ['Una fuerza es una magnitud vectorial porque…', ['Además de cantidad, tiene dirección y sentido', 'Se mide en newtons', 'Siempre es positiva', 'No tiene unidad']]
  ];
  function genEscVec() {
    if (Math.random() < 0.55) { const [x, k] = pick(EV); return mcItem('f_escvec', `<p>${x} es una magnitud…</p>`, k === 'escalar' ? ['Escalar', 'Vectorial'] : ['Vectorial', 'Escalar'], [null, 'F_ESCVEC'], `<p><b>${cap(k)}</b>. ${k === 'escalar' ? 'Basta con la cantidad y la unidad.' : 'Necesita cantidad, dirección y sentido.'}</p>`); }
    const [q, o] = pick(EV2); return mcItem('f_escvec', `<p>${q}</p>`, o, [null, 'F_ESCVEC', 'F_ESCVEC', 'F_ESCVEC'], `<p>Respuesta: <b>${o[0]}</b>.</p>`);
  }

  /* ---------- Modo guiado: el problema por pasos ---------- */
  // Cada paso: { label, q, kind:'num'|'mc', unit, options, check, answerText, why }
  function mcStep(label, q, options, errs, why) {
    const order = shuffle(options.map((_, i) => i));
    return { label, q, kind: 'mc', options: order.map((i) => options[i]), answerText: options[0], why,
      check: (inp) => { if (inp.choice === undefined || inp.choice === null) return bad('INVALID'); const o = order[inp.choice]; return o === 0 ? ok() : bad(errs[o] || 'GENERIC'); } };
  }
  const numStep = (label, q, ans, unit, variants, why, chk) => ({ label, q, kind: 'num', unit, answerText: show(ans) + (unit ? ' ' + unit : ''), why, check: chk || numCheck(ans, variants || []) });
  function stepsItem(prompt, steps, ans, unit, solution) {
    return { type: 'steps', prompt, steps, answerText: show(ans) + ' ' + unit, solution,
      check: (inp) => { const log = (inp && inp.log) || []; if (log.length < steps.length || log.some((x) => !x)) return bad('INVALID'); const first = log.find((x) => x.err); return first ? bad(first.err) : ok(); } };
  }
  function genGuidedNw() {
    const D = nw2Data(); const askLb = Math.random() < 0.35;
    const steps = [];
    steps.push(mcStep('Datos', `En el problema, <b>${fmt(D.vfG)} ${D.vU}</b> es…`, ['La velocidad final (vf)', 'La velocidad inicial (vi)', 'La aceleración (a)', 'La fuerza (F)'], [null, 'F_DATA', 'F_DATA', 'F_DATA'], '“Alcanza” o “llega a” es la velocidad final.'));
    steps.push(mcStep('Datos', D.vi ? `¿Cuánto vale la velocidad inicial?` : `Si el móvil <b>parte del reposo</b>, su velocidad inicial es…`, D.vi ? [D.vi + ' m/s', '0 m/s', fmt(D.vfG) + ' ' + D.vU, '9.81 m/s'] : ['0 m/s', fmt(D.vfG) + ' ' + D.vU, '1 m/s', '9.81 m/s'], [null, 'F_DV', 'F_DATA', 'F_DATA'], D.vi ? 'Es la velocidad con la que empieza.' : 'Reposo = quieto: vi = 0.'));
    if (D.vU !== 'm/s') { const key = D.vU + '>m/s'; const ch = FU[key]; const [a1, b1] = ch.map((c) => c[2]); steps.push(numStep('Conversión', `Convierte <b>${fmt(D.vfG)} ${D.vU}</b> a m/s.`, D.vfS, 'm/s', [{ v: D.vfG / (a1 * b1), err: 'F_FU_INV' }, { v: D.vfG * a1, err: 'F_FU_HALF' }, { v: D.vfG * b1, err: 'F_FU_HALF' }], `<span class="fu-line">${fuChainHTML(D.vfG, D.vU, ch)}</span> = ${show(D.vfS)} m/s`)); }
    if (D.tU === 'min') steps.push(numStep('Conversión', `Convierte <b>${fmt(D.tG)} min</b> a segundos.`, D.tS, 's', [{ v: D.tG / 60, err: 'F_DIR' }, { v: D.tG * 100, err: 'F_HMIN' }], `${fmt(D.tG)} × 60 = ${fmt(D.tS)} s`));
    steps.push(mcStep('Fórmula', 'Primero hay que calcular la aceleración. ¿Con qué fórmula?', ['a = ' + frac('vf − vi', 't'), 'a = ' + frac('vi − vf', 't'), 'a = (vf − vi) · t', 'F = m · v'], [null, 'F_SWAP', 'F_DESP_A', 'F_NW_A'], 'Final menos inicial, entre el tiempo.'));
    steps.push(numStep('Sustitución', `Calcula la aceleración (m/s²). <span class="small muted">vf = ${show(D.vfS)} m/s · vi = ${D.vi} m/s · t = ${fmt(D.tS)} s</span>`, D.a, 'm/s²', [{ v: D.vfS / D.tS, err: 'F_DV' }, { v: (D.vi - D.vfS) / D.tS, err: 'F_SWAP' }, { v: (D.vfS - D.vi) * D.tS, err: 'F_DESP_A' }], `a = (${show(D.vfS)} − ${D.vi}) ÷ ${fmt(D.tS)} = ${fmt(round(D.a, 4))} m/s². Usa este valor con todos sus decimales en el siguiente paso.`));
    let ans, unit;
    if (!askLb) {
      steps.push(mcStep('Fórmula', 'Ahora la segunda ley. Para la fuerza:', ['F = m · a', 'F = ' + frac('m', 'a'), 'F = ' + frac('a', 'm'), 'F = m · v'], [null, 'F_NW_DIV', 'F_NW_DIV', 'F_NW_A'], 'Masa por aceleración.'));
      ans = D.m * D.a; unit = 'N';
      steps.push(numStep('Resultado', `Calcula la fuerza (N) con m = ${fmt(D.m)} kg y a = ${fmt(round(D.a, 4))} m/s².`, ans, 'N', [{ v: D.m / D.a, err: 'F_NW_DIV' }, { v: D.m * D.vfS, err: 'F_NW_A' }], `F = (${fmt(D.m)})(${fmt(round(D.a, 4))}) = ${show(ans)} N`));
      return stepsItem(`<p><span class="tag">Paso a paso</span></p><p>${D.O.who} de ${fmt(D.m)} kg ${D.vi ? 'parte con ' + D.vi + ' m/s y alcanza' : 'parte del reposo y alcanza'} ${fmt(D.vfG)} ${D.vU} en ${fmt(D.tG)} ${D.tU}. ¿Qué fuerza desarrolló el motor?</p>`, steps, ans, unit, nw2Sol(D, 'F', ans));
    }
    const F = round(D.m * D.a, 0); const mKg = F / D.a; ans = lbOf(mKg); unit = 'lb';
    steps.push(mcStep('Fórmula', 'Ahora la segunda ley. Para la masa:', ['m = ' + frac('F', 'a'), 'm = F · a', 'm = ' + frac('a', 'F'), 'm = ' + frac('F', 'v')], [null, 'F_NW_DESP', 'F_NW_DESP', 'F_NW_A'], 'En el triángulo, F queda arriba de a.'));
    steps.push(numStep('Sustitución', `Calcula la masa en kg con F = ${fmt(F)} N y a = ${fmt(round(D.a, 4))} m/s².`, mKg, 'kg', [{ v: F * D.a, err: 'F_NW_DESP' }, { v: D.a / F, err: 'F_NW_DESP' }], `m = ${fmt(F)} ÷ ${fmt(round(D.a, 4))} = ${show(mKg)} kg`));
    steps.push(numStep('Conversión final', `Pasa ${show(mKg)} kg a <b>libras</b> (1 lb = 0.454 kg).`, ans, 'lb', [{ v: mKg * 0.454, err: 'F_LB' }], `${show(mKg)} ÷ 0.454 = ${show(ans)} lb`));
    return stepsItem(`<p><span class="tag">Paso a paso</span></p><p>A un móvil se le aplica una fuerza de ${fmt(F)} N. ${D.vi ? 'Partió con ' + D.vi + ' m/s' : 'Partió del reposo'} y llegó a ${fmt(D.vfG)} ${D.vU} en ${fmt(D.tG)} ${D.tU}. Calcula su masa en libras.</p>`, steps, ans, unit, nw2Sol(Object.assign({}, D, { F }), 'm', ans, 'lb'));
  }
  function genGuidedCl() {
    const form = pick(['vh', 'vh', 'hv']);
    if (form === 'vh') {
      const vU = Math.random() < 0.4 ? 'km/h' : 'm/s'; const vG = rnd(6, 40, 1); const vS = toSI(vG, vU); const t = vS / G; const tR = round(t, 2); const h = G * t * t / 2;
      const steps = [mcStep('Datos', 'Si el objeto <b>se deja caer</b>, su velocidad inicial es…', ['0 m/s', '9.81 m/s', fmt(vG) + ' ' + vU, 'No se sabe'], [null, 'F_DATA', 'F_DATA', 'F_DATA'], 'Se suelta desde el reposo: vi = 0. La aceleración es g = 9.81 m/s².')];
      if (vU === 'km/h') steps.push(numStep('Conversión', `Convierte <b>${fmt(vG)} km/h</b> a m/s.`, vS, 'm/s', [{ v: vG * 3.6, err: 'F_FU_INV' }, { v: vG * 1000, err: 'F_FU_HALF' }, { v: vG / 3600, err: 'F_FU_HALF' }], `${convLine(vG, 'km/h', 'm/s').replace(/<\/?p>/g, '')}`));
      steps.push(mcStep('Fórmula', 'Para el tiempo de caída, a partir de la velocidad:', ['t = ' + frac('v', 'g'), 't = v · g', 't = ' + frac('g', 'v'), 't = √(2 · g · v)'], [null, 'F_CL_DESP', 'F_CL_DESP', 'F_CL_DESP'], 'De v = g · t, la g pasa dividiendo.'));
      steps.push(numStep('Redondeo', `La calculadora da t = ${show(vS)} ÷ 9.81 = <span class="mono">${fmt(round(t, 5))}</span>. Escribe t <b>redondeado</b> a dos decimales.`, tR, 's', [], `La tercera cifra decide: ${fmt(round(t, 5))} → ${tR.toFixed(2)} s. Para la altura conviene usar todos los decimales.`,
        (inp) => { const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID'); if (Math.abs(v - tR) < 1e-9) return ok(); if (Math.abs(v - trunc(t, 2)) < 1e-9) return bad('F_TRUNC'); return bad('GENERIC'); }));
      steps.push(mcStep('Fórmula', 'Para la altura:', ['h = ' + frac('g · t²', '2'), 'h = ' + frac('g · t', '2'), 'h = g · t²', 'h = v · g'], [null, 'F_T2', 'F_HALF', 'F_CL_DESP'], 'Solo t va al cuadrado, y se divide entre 2.'));
      steps.push(numStep('Resultado', `Calcula la altura (m) con t = ${fmt(round(t, 4))} s.`, h, 'm', [{ v: G * t / 2, err: 'F_T2' }, { v: G * t * t, err: 'F_HALF' }], `h = (9.81)(${fmt(round(t, 4))})² ÷ 2 = ${show(h)} m`, clCheck(h, [{ v: G * t / 2, err: 'F_T2' }, { v: G * t * t, err: 'F_HALF' }], G * Math.pow(trunc(t, 2), 2) / 2)));
      return stepsItem(`<p><span class="tag">Paso a paso</span></p><p>${cap(pick(CL_OBJ))} se deja caer y llega al suelo a ${fmt(vG)} ${vU}. ¿Cuánto tiempo tardó y de qué altura cayó?</p>`, steps, h, 'm',
        sol({ datos: `<p>g = 9.81 m/s²<br>vi = 0<br>v = ${fmt(vG)} ${vU}</p>`, formula: `<p class="mono">t = ${frac('v', 'g')} · h = ${frac('g · t²', '2')}</p>`, sust: `<p class="mono">t = ${fmt(round(t, 4))} s</p>`, res: `<p><b>t = ${tR.toFixed(2)} s · h = ${show(h)} m</b></p>` }));
    }
    const hU = Math.random() < 0.5 ? 'ft' : 'm'; const hG = hU === 'ft' ? R(3, 60) : rnd(1, 40, 1); const hS = toSI(hG, hU); const v = Math.sqrt(2 * G * hS);
    const steps = [];
    if (hU === 'ft') steps.push(numStep('Conversión', `Convierte <b>${fmt(hG)} pies</b> a metros (1 m = 3.281 ft).`, hS, 'm', [{ v: hG * 3.281, err: 'F_DIR' }], `${fmt(hG)} ÷ 3.281 = ${show(hS)} m`));
    steps.push(mcStep('Fórmula', 'Para la velocidad con que llega al suelo, conociendo la altura:', ['v = √(2 · g · h)', 'v = 2 · g · h', 'v = g · h', 'v = ' + frac('h', 'g')], [null, 'F_SQRT', 'F_CL2', 'F_CL_DESP'], 'Dos por g por h, y luego raíz cuadrada.'));
    steps.push(numStep('Sustitución', `Calcula lo de adentro de la raíz: 2 × 9.81 × ${show(hS)}`, 2 * G * hS, '', [{ v: G * hS, err: 'F_CL2' }], `= ${show(2 * G * hS)}`));
    steps.push(numStep('Resultado', `Saca la raíz cuadrada: v = √${show(2 * G * hS)} (m/s)`, v, 'm/s', [{ v: 2 * G * hS, err: 'F_SQRT' }, { v: (2 * G * hS) / 2, err: 'F_SQRT' }], `v = ${show(v)} m/s`));
    return stepsItem(`<p><span class="tag">Paso a paso</span></p><p>Se deja caer ${pick(CL_OBJ)} desde ${fmt(hG)} ${hU === 'ft' ? 'pies' : 'metros'} de altura. ¿Con qué velocidad llega al suelo?</p>`, steps, v, 'm/s',
      sol({ datos: `<p>g = 9.81 m/s²<br>h = ${fmt(hG)} ${hU}</p>`, formula: '<p class="mono">v = √(2 · g · h)</p>', sust: `<p class="mono">v = √((2)(9.81)(${show(hS)}))</p>`, res: `<p><b>v = ${show(v)} m/s</b></p>` }));
  }

  /* ---------- registro ---------- */
  const SUBS = {
    f_r3: { topic: 'f_regla3', name: 'Regla de tres', gen: genR3 },
    f_hmin: { topic: 'f_regla3', name: 'Horas, minutos y segundos', gen: genHMin },
    f_fu: { topic: 'f_conv', name: 'Velocidades con factor unitario', gen: genFU },
    f_desp_vdt: { topic: 'f_despeje', name: 'Despeje: d, v y t', gen: genDespVDT },
    f_desp_acel: { topic: 'f_despeje', name: 'Despeje: aceleración', gen: genDespAcel },
    f_v: { topic: 'f_vel', name: 'Calcular la velocidad', gen: () => genMRU('v') },
    f_d: { topic: 'f_vel', name: 'Calcular la distancia', gen: () => genMRU('d') },
    f_t: { topic: 'f_vel', name: 'Calcular el tiempo', gen: () => genMRU('t') },
    f_a: { topic: 'f_acel', name: 'Calcular la aceleración', gen: () => genAccel('a') },
    f_vf: { topic: 'f_acel', name: 'Velocidad final', gen: () => genAccel('vf') },
    f_vi: { topic: 'f_acel', name: 'Velocidad inicial', gen: () => genAccel('vi') },
    f_ta: { topic: 'f_acel', name: 'Tiempo con aceleración', gen: () => genAccel('t') },
    f_ond_conc: { topic: 'f_ondas', name: 'Conceptos de ondas', gen: genOndConc },
    f_ond_tf: { topic: 'f_ondas', name: 'Frecuencia y periodo', gen: genOndTF },
    f_ond_snd: { topic: 'f_ondas', name: 'Velocidad del sonido', gen: genOndSnd },
    // Periodo 2
    f_nw_f: { topic: 'f_newton', name: 'Calcular la fuerza', gen: genNwF },
    f_nw_m: { topic: 'f_newton', name: 'Calcular la masa', gen: genNwM },
    f_nw_a: { topic: 'f_newton', name: 'Calcular la aceleración', gen: genNwA },
    f_nw_2: { topic: 'f_newton', name: 'Problemas en dos pasos', gen: genNw2 },
    f_peso: { topic: 'f_newton', name: 'Masa y peso', gen: genPeso },
    f_cl_v: { topic: 'f_caida', name: 'Velocidad con el tiempo', gen: genClV },
    f_cl_t: { topic: 'f_caida', name: 'Tiempo con la velocidad', gen: genClT },
    f_cl_h: { topic: 'f_caida', name: 'Altura con el tiempo', gen: genClH },
    f_cl_vh: { topic: 'f_caida', name: 'Velocidad con la altura', gen: genClVh },
    f_cl_th: { topic: 'f_caida', name: 'Tiempo con la altura', gen: genClTh },
    f_cl_2: { topic: 'f_caida', name: 'Problemas en dos pasos', gen: genCl2 },
    f_desp_nw: { topic: 'f_despeje', name: 'Despeje: F = m · a', gen: genDespNw },
    f_desp_cl: { topic: 'f_despeje', name: 'Fórmulas de caída libre', gen: genDespCl },
    f_round: { topic: 'f_redondeo', name: 'Redondear', gen: genRound },
    f_nw_conc: { topic: 'f_leyes', name: 'Leyes de Newton, masa y peso', gen: genNwConc },
    f_escvec: { topic: 'f_leyes', name: 'Escalares y vectores', gen: genEscVec },
    f_g_nw: { topic: 'f_newton', name: 'Paso a paso: segunda ley', gen: genGuidedNw, guided: true },
    f_g_cl: { topic: 'f_caida', name: 'Paso a paso: caída libre', gen: genGuidedCl, guided: true }
  };
  // Periodo 2: segunda ley y caída libre
  const DIAG = ['f_nw_conc', 'f_desp_nw', 'f_nw_f', 'f_nw_m', 'f_nw_2', 'f_round', 'f_cl_v', 'f_cl_h', 'f_cl_vh', 'f_escvec'];
  const SIM = { f_newton: ['f_nw_f', 'f_nw_m', 'f_nw_a', 'f_nw_2', 'f_nw_2', 'f_peso'], f_caida: ['f_cl_v', 'f_cl_t', 'f_cl_h', 'f_cl_vh', 'f_cl_2'], f_leyes: ['f_nw_conc', 'f_nw_conc', 'f_escvec', 'f_escvec'] };

  global.Brujula.addExercises('fis', { ERR, SUBS });
  global.Brujula.subject('fis', { diag: DIAG, sim: SIM });
  global.FisKit = { show, U, toSI, fromSI, FU, fuChainHTML, frac, sol, convLine, trunc, G, numCheck };
})(typeof window !== 'undefined' ? window : globalThis);
