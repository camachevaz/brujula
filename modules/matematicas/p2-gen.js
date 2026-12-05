/* Brújula · Matemáticas — periodo 2: raíz cuadrada, ángulos, triángulos, área y perímetro,
   y refuerzo del examen 1 (exponentes negativos y monomios con coeficiente). */
(function (global) {
  'use strict';
  const { M, R, pick, shuffle, round, eqRel, fmt, sup, pw, parseNum, parseIntSafe, ok, bad } = global.Kit;
  const fr = (n, d) => '<span class="ifrac"><span>' + n + '</span><span>' + d + '</span></span>';
  const PI = 3.1416;
  const near = (a, b, tol) => Math.abs(a - b) <= tol * Math.max(Math.abs(a), Math.abs(b), 1e-9);
  const show = (x, d) => fmt(round(x, d === undefined ? 2 : d));

  const ERR = {
    R_HALF: { t: 'La raíz no es la mitad', m: 'Sacar raíz cuadrada no es dividir entre 2. La raíz de 64 es 8, porque 8 × 8 = 64 (la mitad sería 32).', lens: 'raiz-que' },
    R_SQ: { t: 'Elevaste en lugar de sacar raíz', m: 'La raíz cuadrada es la operación contraria de elevar al cuadrado: busca el número que multiplicado por sí mismo da el radicando.', lens: 'raiz-que' },
    R_METODO: { t: 'Una cifra del método salió mal', m: 'Vas bien encaminada, pero en algún paso la cifra no era la mayor que cabe. En cada paso prueba la cifra y también la siguiente: (doble de la raíz · 10 + cifra) × cifra debe caber en el número, y con la siguiente ya no.', lens: 'raiz-metodo' },
    R_COMPRUEBA: { t: 'Comprueba multiplicando', m: 'Tu resultado multiplicado por sí mismo no da el radicando. Siempre comprueba: raíz × raíz debe dar el número (o casi, si es aproximada).', lens: 'raiz-metodo' },
    R_BETWEEN: { t: '¿Entre qué cuadrados está?', m: 'Busca los dos cuadrados perfectos más cercanos: uno menor y uno mayor que el número. La raíz queda entre sus raíces. Por ejemplo 40 está entre 36 y 49, así que √40 está entre 6 y 7.', lens: 'raiz-cuadrados' },
    R_PROM: { t: 'Falta promediar', m: 'En el método de promedios: divides el número entre tu aproximación y luego sacas el promedio de los dos números (súmalos y divide entre 2).', lens: 'raiz-aprox' },
    R_DEC_SQ: { t: 'Cuadrado de un decimal', m: '0.3 × 0.3 = 0.09, no 0.9: al multiplicar decimales, los lugares decimales se suman (1 + 1 = 2 lugares).', lens: 'raiz-cuadrados' },
    R_FALTA4: { t: 'Falta un paso del problema', m: 'La raíz te da el <b>lado</b> del cuadrado. Para cercarlo necesitas el <b>perímetro</b>: los 4 lados (lado × 4).', lens: 'raiz-problemas' },
    R_AREA4: { t: 'El lado no es el área entre 4', m: 'El área de un cuadrado es lado × lado. Para regresar al lado se saca <b>raíz cuadrada</b> del área, no se divide entre 4.', lens: 'raiz-problemas' },
    T_ANG: { t: 'Clasificación de ángulos', m: 'Agudo: menos de 90°. Recto: exactamente 90°. Obtuso: más de 90° y menos de 180°. Llano: 180°.', lens: 'ang-tipos' },
    T_ESCALA: { t: 'Leíste la otra escala', m: 'El transportador tiene dos escalas. Usa la que empieza en <b>0</b> sobre el lado donde inicia el ángulo. Comprueba: si el ángulo se ve agudo, la medida debe ser menor que 90°.', lens: 'ang-transportador' },
    T_LADOS: { t: 'Clasificación por lados', m: 'Equilátero: 3 lados iguales. Isósceles: 2 lados iguales. Escaleno: los 3 diferentes.', lens: 'tri-tipos' },
    T_ANGS: { t: 'Clasificación por ángulos', m: 'Acutángulo: los 3 ángulos agudos. Rectángulo: tiene un ángulo de 90°. Obtusángulo: tiene un ángulo de más de 90°.', lens: 'tri-tipos' },
    T_DESIG: { t: '¿Se puede construir?', m: 'Un triángulo existe solo si el lado mayor es <b>menor</b> que la suma de los otros dos. Si es igual o mayor, los lados no alcanzan a cerrarse.', lens: 'tri-existe' },
    T_360: { t: 'Los ángulos de un triángulo suman 180°', m: 'En todo triángulo, los tres ángulos interiores suman <b>180°</b> (360° es la suma de un cuadrilátero o de una vuelta completa).', lens: 'tri-180' },
    T_RESTA: { t: 'Falta restar de 180', m: 'El ángulo que falta es 180° menos la suma de los otros dos.', lens: 'tri-180' },
    T_X: { t: 'Revisa la ecuación', m: 'Suma todos los términos con x y escribe que valen 180°. Luego despeja: x = 180 ÷ (número que acompaña a la x).', lens: 'tri-180' },
    A_AP: { t: 'Área y perímetro son distintos', m: 'El <b>perímetro</b> es lo que mide el contorno (se suman los lados, en cm). El <b>área</b> es la superficie de adentro (en cm²). Revisa qué te piden.', lens: 'ap-diferencia' },
    A_HALF: { t: 'Faltó dividir entre 2', m: 'Las fórmulas del triángulo (b × h ÷ 2), del trapecio ((B + b) × h ÷ 2) y del pentágono (P × a ÷ 2) terminan dividiendo entre 2.', lens: 'ap-formulas' },
    A_PER2: { t: 'Faltan lados en el perímetro', m: 'El perímetro suma <b>todos</b> los lados. En un rectángulo son 2 bases y 2 alturas: 2 × (b + h).', lens: 'ap-diferencia' },
    A_PENT_P: { t: 'En el pentágono va el perímetro', m: 'Área del pentágono = <b>perímetro</b> × apotema ÷ 2. Primero calcula el perímetro (lado × 5).', lens: 'ap-formulas' },
    A_DIAM: { t: 'Radio o diámetro', m: 'El radio es la mitad del diámetro. Las fórmulas del círculo usan el <b>radio</b>: área = π × r², perímetro = 2 × π × r.', lens: 'ap-circulo' },
    A_CIRC: { t: 'Fórmulas del círculo', m: 'Área = π × r × r (radio al cuadrado). Perímetro = 2 × π × r. No las mezcles.', lens: 'ap-circulo' },
    A_TRAP: { t: 'Fórmula del trapecio', m: 'Área del trapecio = (base mayor + base menor) × altura ÷ 2. Las bases se <b>suman</b> primero.', lens: 'ap-formulas' },
    A_INV: { t: 'Despeja el dato que falta', m: 'Si conoces el área o el perímetro y te falta un lado, haz la operación contraria: área ÷ base = altura; perímetro ÷ 4 = lado del cuadrado.', lens: 'ap-diferencia' },
    MONO_COEF: { t: 'Los coeficientes se multiplican o dividen', m: 'En (3x²)(−2x⁵) los números se <b>multiplican</b>: 3 × (−2) = −6. Solo los exponentes se suman.', lens: 'mono-pasos' },
    MONO_POW: { t: 'El exponente también eleva al número', m: 'En (−2x³)², el 2 de afuera eleva <b>todo</b>: (−2)² = 4 y (x³)² = x⁶ → 4x⁶.', lens: 'mono-pasos' }
  };
  // Combinaciones de dos errores (coeficiente y exponente) en monomios
  (function () {
    const A = ['MONO_COEF', 'MULT_SIGN', 'MONO_POW'], B = ['PROD_MULT', 'QUOT_ORDER', 'QUOT_ADD', 'NC_EXP_SIGN', 'POT_SUM'];
    A.forEach((a) => B.forEach((b) => {
      const [x, y] = [a, b].sort(); ERR[x + '+' + y] = { lazy: [x, y] };
    }));
  })();

  /* ================= RAÍZ CUADRADA ================= */
  // Método manual (por periodos de dos cifras). Devuelve los pasos.
  function manual(N, decs) {
    let s = String(N); if (s.length % 2) s = '0' + s;
    const per = []; for (let i = 0; i < s.length; i += 2) per.push(Number(s.slice(i, i + 2)));
    for (let i = 0; i < decs; i++) per.push(0);
    let root = 0, rem = 0; const steps = [];
    per.forEach((p, i) => {
      const cur = rem * 100 + p; let x = 0;
      while ((20 * root + x + 1) * (x + 1) <= cur) x++;
      const sub = (20 * root + x) * x;
      steps.push({ i, p, cur, dup: 2 * root, x, sub, rem: cur - sub, dec: i >= per.length - decs });
      rem = cur - sub; root = root * 10 + x;
    });
    return { per, steps, root: root / Math.pow(10, decs), rem };
  }
  const PER_HTML = (N) => { let s = String(N); const odd = s.length % 2; const out = []; if (odd) { out.push(s[0]); s = s.slice(1); } for (let i = 0; i < s.length; i += 2) out.push(s.slice(i, i + 2)); return out.join(' | '); };
  function genSqPerf() {
    const f = pick(['sq', 'sq', 'root', 'dec']);
    if (f === 'sq') {
      const n = R(11, 25); const ans = n * n;
      return { type: 'num', prompt: `<p>Calcula:</p><p class="expr">${n}${sup(2)} = ?</p>`, answerText: fmt(ans), solution: `<p>${n}${sup(2)} = ${n} × ${n} = <b>${fmt(ans)}</b></p>`,
        check: (inp) => { const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID'); if (v === ans) return ok(); if (v === n * 2) return bad('POW_MULT'); return bad('GENERIC'); } };
    }
    if (f === 'root') {
      const n = R(11, 30); const N = n * n;
      return { type: 'num', prompt: `<p>Calcula la raíz cuadrada exacta:</p><p class="expr">√${N} = ?</p>`, answerText: fmt(n), solution: `<p>Busca el número que multiplicado por sí mismo da ${fmt(N)}: ${n} × ${n} = ${fmt(N)}.</p><p><b>√${N} = ${n}</b></p>`,
        check: (inp) => { const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID'); if (v === n) return ok(); if (near(v, N / 2, 1e-9)) return bad('R_HALF'); if (v === N * N) return bad('R_SQ'); return bad('R_COMPRUEBA'); } };
    }
    const d = R(1, 9) / 10 * (Math.random() < 0.3 ? 0.1 : 1); const ans = round(d * d, 6);
    return { type: 'num', prompt: `<p>Calcula:</p><p class="expr">(${fmt(d)})${sup(2)} = ?</p>`, answerText: fmt(ans), solution: `<p>${fmt(d)} × ${fmt(d)}: multiplica sin el punto y cuenta los decimales (los de los dos números se suman).</p><p><b>${fmt(ans)}</b></p>`,
      check: (inp) => { const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID'); if (eqRel(v, ans)) return ok(); if (eqRel(v, ans * 10) || eqRel(v, ans * 100)) return bad('R_DEC_SQ'); if (eqRel(v, d * 2)) return bad('POW_MULT'); return bad('GENERIC'); } };
  }
  function genExacta() {
    let N, a; do { N = R(10, 400); a = Math.floor(Math.sqrt(N)); } while (a * a === N && Math.random() < 0.7);
    if (a * a === N) {
      return mcItem(`<p>¿Cuál es la raíz cuadrada de <b>${N}</b>?</p>`, [`Exacta: ${a}`, `Aproximada, entre ${a - 1} y ${a}`, `Aproximada, entre ${a} y ${a + 1}`, `Exacta: ${fmt(N / 2)}`], [null, 'R_BETWEEN', 'R_BETWEEN', 'R_HALF'], `<p>${a} × ${a} = ${N}: es un cuadrado perfecto, así que la raíz es <b>exacta: ${a}</b>.</p>`);
    }
    return mcItem(`<p>¿Cómo es la raíz cuadrada de <b>${N}</b>?</p>`, [`Aproximada, entre ${a} y ${a + 1}`, `Aproximada, entre ${a - 1} y ${a}`, `Aproximada, entre ${a + 1} y ${a + 2}`, `Exacta: ${fmt(N / 2)}`], [null, 'R_BETWEEN', 'R_BETWEEN', 'R_HALF'],
      `<p>${a}${sup(2)} = ${a * a} y ${a + 1}${sup(2)} = ${(a + 1) * (a + 1)}. Como ${N} está entre esos dos cuadrados, √${N} está <b>entre ${a} y ${a + 1}</b>, y no es exacta.</p>`);
  }
  function mcItem(prompt, options, errs, solution) {
    const order = shuffle(options.map((_, i) => i));
    return { type: 'mc', prompt, options: order.map((i) => options[i]), answerText: options[0], answerHtml: true, solution, correct: { choice: order.indexOf(0) },
      check: (inp) => { if (inp.choice === undefined || inp.choice === null) return bad('INVALID'); const o = order[inp.choice]; return o === 0 ? ok() : bad(errs[o] || 'GENERIC'); } };
  }
  function manualSolution(N, m, decs) {
    return `<p><b>1. Periodos</b> de dos cifras, de derecha a izquierda: <span class="mono">${PER_HTML(N)}${decs ? ' . ' + Array(decs).fill('00').join(' ') : ''}</span></p>` +
      m.steps.map((st, k) => k === 0
        ? `<p><b>${k + 2}.</b> Mayor número cuyo cuadrado cabe en ${st.cur}: <b>${st.x}</b> (${st.x}${sup(2)} = ${st.sub}). Sobra ${st.cur} − ${st.sub} = ${st.rem}.</p>`
        : `<p><b>${k + 2}.</b> ${st.dec && !m.steps[k - 1].dec ? 'Pongo el punto en la raíz. ' : ''}Bajo ${String(st.p).padStart(2, '0')} → ${st.cur}. Doble de la raíz: ${st.dup}. Busco la cifra n con (${st.dup}n) × n ≤ ${st.cur}: <b>${st.x}</b> (${st.dup * 10 + st.x} × ${st.x} = ${st.sub}). Sobra ${st.rem}.</p>`).join('') +
      `<p><b>√${N} ${decs ? '≈' : '='} ${fmt(m.root)}</b>${decs ? '' : ` · Comprueba: ${fmt(m.root)} × ${fmt(m.root)} = ${fmt(N)}`}</p>`;
  }
  function rootCheck(N, ans, decs) {
    const lo = Math.floor(Math.sqrt(N));
    return (inp) => {
      const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID');
      if (!decs) { if (v === ans) return ok(); }
      else { const exact = Math.sqrt(N); if (Math.abs(v - ans) < 1e-9 || Math.abs(v - round(exact, 2)) < 1e-9) return ok(); }
      if (near(v, N / 2, 1e-6)) return bad('R_HALF');
      if (near(v, ans, 0.12)) return bad('R_METODO');
      if (v > lo - 1 && v < lo + 2) return bad('R_METODO');
      return bad('R_COMPRUEBA');
    };
  }
  function genManual() {
    const exact = Math.random() < 0.55; let N, decs;
    if (exact) { const r = pick([R(32, 99), R(32, 99), R(101, 320)]); N = r * r; decs = 0; }
    else { do { N = pick([R(11, 99), R(101, 999), R(1000, 9999)]); } while (Number.isInteger(Math.sqrt(N))); decs = 2; }
    const m = manual(N, decs);
    return { type: 'num', prompt: `<p>Calcula con el método de la raíz cuadrada${decs ? ', aproximando a <b>centésimos</b>' : ''}:</p><p class="expr">√${N}</p>`, answerText: fmt(m.root),
      solution: manualSolution(N, m, decs), check: rootCheck(N, m.root, decs) };
  }
  function genAprox() {
    let N, a; do { N = R(12, 150); a = Math.round(Math.sqrt(N)); } while (a * a === N);
    const q1 = N / a; const x1 = (a + q1) / 2; const two = Math.random() < 0.4; const q2 = N / x1; const x2 = (x1 + q2) / 2;
    const ans = two ? round(x2, 2) : round(x1, 2);
    const prompt = `<p>Aproxima <b>√${N}</b> con el método de promedios. Empieza con ${a} (porque ${a}${sup(2)} = ${a * a} es el cuadrado más cercano). ${two ? 'Haz <b>dos rondas</b> y da el resultado con dos decimales.' : '¿Cuál es la <b>primera aproximación</b>? (dos decimales)'}</p>`;
    const sol = `<p><b>Ronda 1:</b> ${N} ÷ ${a} = ${show(q1, 4)} → promedio: (${a} + ${show(q1, 4)}) ÷ 2 = <b>${show(x1, 4)}</b></p>` + (two ? `<p><b>Ronda 2:</b> ${N} ÷ ${show(x1, 4)} = ${show(q2, 4)} → promedio: (${show(x1, 4)} + ${show(q2, 4)}) ÷ 2 = <b>${show(x2, 4)}</b></p>` : '') + `<p>Resultado: <b>${fmt(ans)}</b> · Comprueba: ${fmt(ans)} × ${fmt(ans)} = ${show(ans * ans, 2)} ≈ ${N}</p>`;
    return { type: 'num', prompt, answerText: fmt(ans), solution: sol,
      check: (inp) => { const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID'); if (Math.abs(v - ans) <= 0.011 || Math.abs(v - Math.sqrt(N)) <= 0.006) return ok(); if (Math.abs(v - q1) <= 0.011 || (two && Math.abs(v - q2) <= 0.011)) return bad('R_PROM'); if (Math.abs(v - (a + q1)) <= 0.02) return bad('R_PROM'); if (near(v, N / 2, 1e-6)) return bad('R_HALF'); return bad('GENERIC'); } };
  }
  function genRProb() {
    const f = pick(['cerca', 'cerca', 'filas', 'lado', 'sala']);
    if (f === 'cerca') {
      const l = R(12, 60); const A = l * l; const ans = 4 * l;
      const thing = pick(['Un terreno cuadrado', 'Un huerto cuadrado', 'Una cancha cuadrada de fútbol rápido', 'Un corral cuadrado']);
      return { type: 'num', unit: 'm', prompt: `<p>${thing} tiene una superficie de ${fmt(A)} m². ¿Cuántos metros de alambre se necesitan para cercar todo su contorno (una vuelta)?</p>`, answerText: fmt(ans) + ' m',
        solution: `<div class="fsol"><div><b>Datos</b><p>Área = ${fmt(A)} m²</p></div><div><b>Operaciones</b><p>Lado = √${fmt(A)} = ${l} m</p><p>Perímetro = ${l} × 4</p></div><div><b>Resultado</b><p><b>${fmt(ans)} m</b></p></div></div>`,
        check: (inp) => { const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID'); if (v === ans) return ok(); if (v === l) return bad('R_FALTA4'); if (near(v, A / 4, 1e-9)) return bad('R_AREA4'); if (near(v, A / 2, 1e-9)) return bad('R_HALF'); if (v === 2 * l) return bad('A_PER2'); return bad('GENERIC'); } };
    }
    if (f === 'filas') {
      const n = R(25, 240); const N = n * n;
      const ctx = pick([`El abuelo de una amiga construyó con azulejos un mosaico cuadrado. Usó ${fmt(N)} azulejos. ¿Cuántas filas de azulejos tiene el mosaico?`, `En un desfile, ${fmt(N)} personas forman un cuadrado perfecto. ¿Cuántas personas hay en cada fila?`, `Un jardín cuadrado tiene ${fmt(N)} plantas acomodadas en filas y columnas iguales. ¿Cuántas plantas hay en cada fila?`]);
      return { type: 'num', prompt: `<p>${ctx}</p>`, answerText: fmt(n), solution: `<p>Si el arreglo es cuadrado, filas × columnas = ${fmt(N)}, con filas = columnas. Entonces filas = √${N} = <b>${n}</b>.</p><p>Comprueba: ${n} × ${n} = ${fmt(N)}</p>`, check: rootCheck(N, n, 0) };
    }
    if (f === 'lado') {
      const l = R(6, 45); const A = l * l;
      return { type: 'num', unit: 'cm', prompt: `<p>¿Cuánto mide el lado de un cuadrado cuya área es ${fmt(A)} cm²?</p>`, answerText: l + ' cm', solution: `<p>Área = lado × lado → lado = √${fmt(A)} = <b>${l} cm</b></p>`,
        check: (inp) => { const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID'); if (v === l) return ok(); if (near(v, A / 4, 1e-9)) return bad('R_AREA4'); if (near(v, A / 2, 1e-9)) return bad('R_HALF'); return bad('R_COMPRUEBA'); } };
    }
    const pairs = [[16, 9], [18, 8], [25, 4], [27, 3], [32, 2], [20, 5], [24, 6], [36, 4], [28, 7], [45, 5]]; const [L, W] = pick(pairs); const A = L * W; const l = Math.sqrt(A);
    return { type: 'num', unit: 'm', prompt: `<p>Una sala rectangular mide ${L} m de largo y ${W} m de ancho. Se quiere construir otra sala <b>cuadrada</b> con la misma área. ¿Cuánto debe medir cada lado?</p>`, answerText: fmt(l) + ' m',
      solution: `<p>Área de la sala: ${L} × ${W} = ${A} m². Lado del cuadrado = √${A} = <b>${fmt(l)} m</b></p>`,
      check: (inp) => { const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID'); if (eqRel(v, l)) return ok(); if (near(v, (L + W) / 2, 1e-9)) return bad('R_HALF'); if (near(v, A / 4, 1e-9)) return bad('R_AREA4'); if (eqRel(v, A)) return bad('R_SQ'); return bad('GENERIC'); } };
  }

  /* ================= ÁNGULOS ================= */
  function angKind(a) { return a < 90 ? 'Agudo' : a === 90 ? 'Recto' : a < 180 ? 'Obtuso' : 'Llano'; }
  function genAngClas() {
    const a = pick([R(5, 85), R(5, 85), 90, R(95, 175), R(95, 175), 180, pick([89, 91])]);
    const k = angKind(a); const all = ['Agudo', 'Recto', 'Obtuso', 'Llano'];
    const opts = [k].concat(all.filter((x) => x !== k));
    return mcItem(`<p>Un ángulo que mide <b>${a}°</b> es…</p>${angleSVG(a)}`, opts, [null, 'T_ANG', 'T_ANG', 'T_ANG'], `<p><b>${k}</b>: ${a < 90 ? 'mide menos de 90°' : a === 90 ? 'mide exactamente 90°' : a < 180 ? 'mide más de 90° y menos de 180°' : 'mide 180°, es una línea recta'}.</p>`);
  }
  function angleSVG(a, small) {
    const r = 70, cx = 90, cy = 90; const rad = a * Math.PI / 180; const x = cx + r * Math.cos(rad), y = cy - r * Math.sin(rad);
    const ar = 22; const ax = cx + ar * Math.cos(rad), ay = cy - ar * Math.sin(rad);
    const arc = a === 90 ? `<path d="M${cx + 14} ${cy} L${cx + 14} ${cy - 14} L${cx} ${cy - 14}" class="ang-arc"/>` : `<path d="M${cx + ar} ${cy} A${ar} ${ar} 0 ${a > 180 ? 1 : 0} 0 ${ax} ${ay}" class="ang-arc"/>`;
    return `<svg class="fig${small ? ' sm' : ''}" viewBox="0 0 180 100" role="img" aria-label="ángulo"><line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" class="fig-l"/><line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" class="fig-l"/>${arc}<circle cx="${cx}" cy="${cy}" r="3" class="fig-p"/></svg>`;
  }
  // Transportador con dos escalas
  function protractorSVG(theta, fromLeft) {
    const cx = 160, cy = 150, R0 = 130; let g = `<path d="M${cx - R0} ${cy} A${R0} ${R0} 0 0 1 ${cx + R0} ${cy} Z" class="pr-body"/>`;
    for (let d = 0; d <= 180; d += 5) {
      const a = d * Math.PI / 180; const len = d % 10 ? 7 : 13; const c = Math.cos(a), s = Math.sin(a);
      g += `<line x1="${cx + R0 * c}" y1="${cy - R0 * s}" x2="${cx + (R0 - len) * c}" y2="${cy - (R0 - len) * s}" class="pr-tick"/>`;
      if (d % 10 === 0) {
        g += `<text x="${cx + (R0 - 22) * c}" y="${cy - (R0 - 22) * s + 3}" class="pr-out">${d}</text>`;
        g += `<text x="${cx + (R0 - 40) * c}" y="${cy - (R0 - 40) * s + 3}" class="pr-in">${180 - d}</text>`;
      }
    }
    // escala exterior: 0 a la derecha; interior: 0 a la izquierda
    const base = fromLeft ? 180 : 0; const ray = fromLeft ? 180 - theta : theta;
    const ln = (deg, cls) => { const a = deg * Math.PI / 180; return `<line x1="${cx}" y1="${cy}" x2="${cx + (R0 + 16) * Math.cos(a)}" y2="${cy - (R0 + 16) * Math.sin(a)}" class="${cls}"/>`; };
    g += ln(base, 'pr-ray') + ln(ray, 'pr-ray') + `<circle cx="${cx}" cy="${cy}" r="4" class="fig-p"/>`;
    return `<svg class="fig prot" viewBox="0 0 320 160" role="img" aria-label="transportador">${g}</svg>`;
  }
  function genAngTrans() {
    let th; do { th = R(2, 34) * 5; } while (th === 90);
    const fromLeft = Math.random() < 0.5;
    return { type: 'num', unit: '°', prompt: `<p>¿Cuánto mide el ángulo que marcan las dos líneas rojas?</p>${protractorSVG(th, fromLeft)}<p class="small muted">Escala de afuera: 0 a la derecha. Escala de adentro: 0 a la izquierda.</p>`, answerText: th + '°',
      solution: `<p>El ángulo empieza en la línea que va hacia la ${fromLeft ? '<b>izquierda</b>, así que se lee la escala que tiene 0 a la izquierda (la de <b>adentro</b>)' : '<b>derecha</b>, así que se lee la escala que tiene 0 a la derecha (la de <b>afuera</b>)'}: <b>${th}°</b>.</p><p>Comprueba a ojo: el ángulo se ve ${th < 90 ? 'agudo (menos de 90°)' : 'obtuso (más de 90°)'}.</p>`,
      check: (inp) => { const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID'); if (Math.abs(v - th) <= 1) return ok(); if (Math.abs(v - (180 - th)) <= 1) return bad('T_ESCALA'); return bad('GENERIC'); } };
  }

  /* ================= TRIÁNGULOS ================= */
  function genTriClas() {
    if (Math.random() < 0.5) {
      const k = pick(['Equilátero', 'Isósceles', 'Escaleno']); let s;
      if (k === 'Equilátero') { const a = R(3, 12); s = [a, a, a]; }
      else if (k === 'Isósceles') { const a = R(4, 12); let b = R(2, 2 * a - 1); if (b === a) b = a - 1; s = shuffle([a, a, b]); }
      else { do { s = [R(3, 12), R(3, 12), R(3, 12)]; } while (new Set(s).size < 3 || Math.max(...s) >= s.reduce((x, y) => x + y) - Math.max(...s)); }
      const opts = [k].concat(['Equilátero', 'Isósceles', 'Escaleno'].filter((x) => x !== k));
      return mcItem(`<p>Un triángulo tiene lados de <b>${s.join(' cm, ')} cm</b>. Por sus lados es…</p>`, opts, [null, 'T_LADOS', 'T_LADOS'], `<p><b>${k}</b>: ${k === 'Equilátero' ? 'sus 3 lados son iguales' : k === 'Isósceles' ? 'tiene 2 lados iguales' : 'sus 3 lados son diferentes'}.</p>`);
    }
    const k = pick(['Acutángulo', 'Rectángulo', 'Obtusángulo']); let a;
    if (k === 'Rectángulo') { const x = R(15, 75); a = shuffle([90, x, 90 - x]); }
    else if (k === 'Obtusángulo') { const o = R(95, 150); const x = R(5, 180 - o - 5); a = shuffle([o, x, 180 - o - x]); }
    else { let x, y; do { x = R(35, 85); y = R(35, 85); } while (180 - x - y >= 90 || 180 - x - y <= 0); a = shuffle([x, y, 180 - x - y]); }
    const opts = [k].concat(['Acutángulo', 'Rectángulo', 'Obtusángulo'].filter((x) => x !== k));
    return mcItem(`<p>Un triángulo tiene ángulos de <b>${a.join('°, ')}°</b>. Por sus ángulos es…</p>`, opts, [null, 'T_ANGS', 'T_ANGS'], `<p><b>${k}</b>: ${k === 'Rectángulo' ? 'tiene un ángulo de 90°' : k === 'Obtusángulo' ? 'tiene un ángulo de más de 90°' : 'sus tres ángulos miden menos de 90°'}.</p>`);
  }
  function genTriExist() {
    let s; const yes = Math.random() < 0.5;
    do { s = [R(2, 15), R(2, 15), R(2, 15)]; const mx = Math.max(...s), rest = s.reduce((x, y) => x + y) - mx; if (yes ? mx < rest : mx >= rest) break; } while (true);
    const mx = Math.max(...s), rest = s.reduce((x, y) => x + y) - mx; const others = s.slice(); others.splice(s.indexOf(mx), 1);
    return mcItem(`<p>¿Se puede construir un triángulo con lados de <b>${s.join(' cm, ')} cm</b>?</p>`, yes ? ['Sí, existe', 'No existe'] : ['No existe', 'Sí, existe'], [null, 'T_DESIG'],
      `<p>Lado mayor: ${mx}. Suma de los otros dos: ${others.join(' + ')} = ${rest}.</p><p>${yes ? `${mx} &lt; ${rest} → <b>sí existe</b>: los lados alcanzan a cerrarse.` : `${mx} ${mx === rest ? '=' : '&gt;'} ${rest} → <b>no existe</b>: los dos lados cortos no alcanzan a juntarse${mx === rest ? ' (quedarían acostados sobre el lado mayor)' : ''}.`}</p>`);
  }
  function genTriSuma() {
    const a = R(20, 110), b = R(15, 160 - a); const ans = 180 - a - b;
    return { type: 'num', unit: '°', prompt: `<p>Dos ángulos de un triángulo miden <b>${a}°</b> y <b>${b}°</b>. ¿Cuánto mide el tercero?</p>`, answerText: ans + '°',
      solution: `<p>Los tres ángulos interiores suman 180°: 180 − ${a} − ${b} = <b>${ans}°</b></p><p>Comprueba: ${a} + ${b} + ${ans} = 180</p>`,
      check: (inp) => { const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID'); if (v === ans) return ok(); if (v === 360 - a - b) return bad('T_360'); if (v === a + b) return bad('T_RESTA'); if (v === 180 - a || v === 180 - b) return bad('T_RESTA'); return bad('GENERIC'); } };
  }
  function genTriX() {
    let k; do { k = [R(1, 9), R(1, 9), R(1, 9)]; } while (180 % (k[0] + k[1] + k[2]) || k[0] + k[1] + k[2] < 4);
    const S = k[0] + k[1] + k[2]; const x = 180 / S; const lab = k.map((c) => (c === 1 ? '' : c) + 'x');
    const askMax = Math.random() < 0.35; const mx = Math.max(...k) * x; const ans = askMax ? mx : x;
    return { type: 'num', unit: askMax ? '°' : '', prompt: `<p>Los ángulos de un triángulo miden <b>${lab.join(', ')}</b>. ${askMax ? '¿Cuánto mide el ángulo <b>mayor</b>?' : 'Encuentra el valor de <b>x</b>.'}</p>`, answerText: fmt(ans) + (askMax ? '°' : ''),
      solution: `<p>${lab.join(' + ')} = 180 → ${S}x = 180 → x = 180 ÷ ${S} = <b>${fmt(x)}</b></p>${askMax ? `<p>El mayor es ${Math.max(...k) === 1 ? '' : Math.max(...k)}x = ${Math.max(...k)} × ${fmt(x)} = <b>${fmt(mx)}°</b></p>` : ''}<p>Comprueba: ${k.map((c) => fmt(c * x)).join(' + ')} = 180</p>`,
      check: (inp) => { const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID'); if (eqRel(v, ans)) return ok(); if (eqRel(v, 360 / S) || eqRel(v, Math.max(...k) * 360 / S)) return bad('T_360'); if (eqRel(v, 180 - S) || eqRel(v, 180 * S)) return bad('T_X'); if (askMax && eqRel(v, x)) return bad('T_X'); return bad('GENERIC'); } };
  }

  /* ================= ÁREA Y PERÍMETRO ================= */
  const dec1 = (a, b) => round(a + Math.random() * (b - a), 1);
  function figSVG(kind, L) {
    // L: etiquetas
    const t = (x, y, s) => `<text x="${x}" y="${y}" class="fig-t">${s}</text>`;
    if (kind === 'rect') return `<svg class="fig" viewBox="0 0 220 120"><rect x="30" y="15" width="150" height="80" class="fig-s"/>${t(105, 112, L.b)}${t(200, 60, L.h)}</svg>`;
    if (kind === 'cuad') return `<svg class="fig" viewBox="0 0 220 130"><rect x="60" y="15" width="95" height="95" class="fig-s"/>${t(107, 126, L.l)}</svg>`;
    if (kind === 'tri') return `<svg class="fig" viewBox="0 0 220 130"><path d="M20 105 L190 105 L70 15 Z" class="fig-s"/><line x1="70" y1="15" x2="70" y2="105" class="fig-d"/>${L.b ? t(105, 122, L.b) : ''}${L.h ? t(108, 78, L.h) : ''}</svg>`;
    if (kind === 'pent') { const pts = [0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [110 + 55 * Math.cos(a), 68 + 55 * Math.sin(a)]; }); const mid = [(pts[2][0] + pts[3][0]) / 2, (pts[2][1] + pts[3][1]) / 2]; return `<svg class="fig" viewBox="0 0 220 135"><path d="M${pts.map((p) => p.join(' ')).join(' L')} Z" class="fig-s"/><line x1="110" y1="68" x2="${mid[0]}" y2="${mid[1]}" class="fig-d"/>${t(128, 100, L.a)}${t(110, 133, L.l)}</svg>`; }
    if (kind === 'trap') return `<svg class="fig" viewBox="0 0 220 130"><path d="M20 105 L200 105 L150 20 L60 20 Z" class="fig-s"/><line x1="60" y1="20" x2="60" y2="105" class="fig-d"/>${t(110, 122, L.B)}${t(105, 14, L.b)}${t(42, 68, L.h)}</svg>`;
    if (kind === 'circ') return `<svg class="fig" viewBox="0 0 220 130"><circle cx="110" cy="65" r="55" class="fig-s"/>${L.d ? `<line x1="55" y1="65" x2="165" y2="65" class="fig-d"/>${t(110, 58, L.d)}` : `<line x1="110" y1="65" x2="165" y2="65" class="fig-d"/>${t(137, 58, L.r)}`}<circle cx="110" cy="65" r="3" class="fig-p"/></svg>`;
    return '';
  }
  function apItem(askArea, kind) {
    const cm = (x) => fmt(x) + ' cm';
    let ans, V = [], prompt, sol, L, name;
    if (kind === 'rect') {
      const b = dec1(4, 20), h = dec1(2, 12); L = { b: 'b = ' + cm(b), h: 'h = ' + cm(h) }; name = 'rectángulo';
      if (askArea) { ans = b * h; V = [[2 * (b + h), 'A_AP'], [b + h, 'A_AP']]; sol = `Área = b × h = ${fmt(b)} × ${fmt(h)}`; }
      else { ans = 2 * (b + h); V = [[b + h, 'A_PER2'], [b * h, 'A_AP'], [2 * b + h, 'A_PER2']]; sol = `Perímetro = 2 × (b + h) = 2 × (${fmt(b)} + ${fmt(h)})`; }
    } else if (kind === 'cuad') {
      const l = dec1(2, 15); L = { l: cm(l) }; name = 'cuadrado';
      if (askArea) { ans = l * l; V = [[4 * l, 'A_AP'], [2 * l, 'POW_MULT']]; sol = `Área = l × l = ${fmt(l)} × ${fmt(l)}`; }
      else { ans = 4 * l; V = [[l * l, 'A_AP'], [2 * l, 'A_PER2']]; sol = `Perímetro = 4 × l = 4 × ${fmt(l)}`; }
    } else if (kind === 'tri') {
      const b = dec1(5, 18), h = dec1(3, 12); const a = round(Math.hypot(h, b * 0.3), 1), c = round(Math.hypot(h, b * 0.7), 1); name = 'triángulo';
      L = askArea ? { b: 'b = ' + cm(b), h: 'h = ' + cm(h) } : { sides: `Sus lados miden ${fmt(a)} cm, ${fmt(b)} cm y ${fmt(c)} cm.` };
      if (askArea) { ans = b * h / 2; V = [[b * h, 'A_HALF'], [b + h, 'A_AP']]; sol = `Área = ${fr('b × h', '2')} = ${fr(fmt(b) + ' × ' + fmt(h), '2')}`; }
      else { ans = a + b + c; V = [[b * h / 2, 'A_AP'], [b + c, 'A_PER2'], [a + b + c + h, 'A_PER2']]; sol = `Perímetro = suma de los 3 lados = ${fmt(a)} + ${fmt(b)} + ${fmt(c)}`; }
    } else if (kind === 'pent') {
      const l = R(4, 14), ap = round(l * 0.688, 1); L = { l: 'lado ' + cm(l), a: 'apotema ' + cm(ap) }; name = 'pentágono regular';
      const P = 5 * l;
      if (askArea) { ans = P * ap / 2; V = [[P * ap, 'A_HALF'], [l * ap / 2, 'A_PENT_P'], [l * ap, 'A_HALF+A_PENT_P'], [P, 'A_AP']]; sol = `Perímetro = 5 × ${l} = ${P} · Área = ${fr('P × a', '2')} = ${fr(P + ' × ' + fmt(ap), '2')}`; }
      else { ans = P; V = [[P * ap / 2, 'A_AP'], [4 * l, 'A_PER2']]; sol = `Perímetro = 5 × lado = 5 × ${l}`; }
    } else if (kind === 'trap') {
      const b = dec1(3, 10), B = round(b + dec1(2, 10), 1), h = dec1(3, 10); L = { B: 'B = ' + cm(B), b: 'b = ' + cm(b), h: 'h = ' + cm(h) }; name = 'trapecio';
      ans = (B + b) * h / 2; V = [[(B + b) * h, 'A_HALF'], [B * b * h / 2, 'A_TRAP'], [B * h, 'A_TRAP'], [B * b, 'A_TRAP']]; askArea = true; sol = `Área = ${fr('(B + b) × h', '2')} = ${fr('(' + fmt(B) + ' + ' + fmt(b) + ') × ' + fmt(h), '2')}`;
    } else {
      const useD = Math.random() < 0.4; const r = dec1(2, 12); const d = round(2 * r, 1); L = useD ? { d: 'd = ' + cm(d) } : { r: 'r = ' + cm(r) }; name = 'círculo';
      if (askArea) { ans = PI * r * r; V = [[2 * PI * r, 'A_CIRC'], [PI * r, 'A_CIRC'], [PI * r * 2, 'A_CIRC']]; if (useD) V.push([PI * d * d, 'A_DIAM'], [2 * PI * d, 'A_CIRC+A_DIAM']); sol = `${useD ? `r = ${fmt(d)} ÷ 2 = ${fmt(r)} · ` : ''}Área = π × r² = 3.1416 × ${fmt(r)} × ${fmt(r)}`; }
      else { ans = 2 * PI * r; V = [[PI * r * r, 'A_CIRC'], [PI * r, 'A_CIRC']]; if (useD) V.push([2 * PI * d, 'A_DIAM'], [PI * d * d, 'A_CIRC+A_DIAM']); sol = `${useD ? `r = ${fmt(d)} ÷ 2 = ${fmt(r)} · ` : ''}Perímetro = 2 × π × r = 2 × 3.1416 × ${fmt(r)}`; }
    }
    const unit = askArea ? 'cm²' : 'cm';
    prompt = `<p>Calcula ${askArea ? 'el <b>área</b>' : 'el <b>perímetro</b>'} del ${name}${kind === 'circ' ? ' (usa π = 3.1416)' : ''}.${L.sides ? ' ' + L.sides : ''}</p>${figSVG(kind, L)}`;
    return { type: 'num', unit, prompt, answerText: show(ans) + ' ' + unit,
      solution: `<div class="fsol"><div><b>Fórmula y sustitución</b><p class="mono">${sol}</p></div><div><b>Resultado</b><p><b>${show(ans)} ${unit}</b></p></div></div><p class="small muted">${askArea ? 'El área se mide en unidades cuadradas (cm²).' : 'El perímetro es la orilla: se mide en cm.'}</p>`,
      check: (inp) => { const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID'); if (near(v, ans, kind === 'circ' ? 0.003 : 0.002) || Math.abs(v - ans) < 0.011) return ok(); for (const [x, e] of V) if (!near(x, ans, 0.01) && near(v, x, 0.004)) return bad(e); if (near(v, ans, 0.05)) return bad('ARITH'); return bad('GENERIC'); } };
  }
  const genArea = () => apItem(true, pick(['rect', 'cuad', 'tri', 'tri', 'pent', 'trap', 'circ', 'circ']));
  const genPer = () => apItem(false, pick(['rect', 'cuad', 'tri', 'pent', 'circ']));
  function genApInv() {
    const f = pick(['rectA', 'rectP', 'cuadP', 'cuadA']);
    if (f === 'rectA') { const b = R(4, 20), h = dec1(2, 12); const A = round(b * h, 2);
      return { type: 'num', unit: 'cm', prompt: `<p>Un rectángulo tiene un área de ${fmt(A)} cm² y su base mide ${b} cm. ¿Cuánto mide su altura?</p>`, answerText: fmt(h) + ' cm', solution: `<p>Área = b × h → h = Área ÷ b = ${fmt(A)} ÷ ${b} = <b>${fmt(h)} cm</b></p>`,
        check: (inp) => { const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID'); if (Math.abs(v - h) < 0.011) return ok(); if (near(v, A * b, 0.002) || near(v, A - b, 0.002)) return bad('A_INV'); if (near(v, A / b / 2, 0.002)) return bad('A_INV'); return bad('GENERIC'); } }; }
    if (f === 'rectP') { const b = dec1(5, 20), h = dec1(2, 12); const P = round(2 * (b + h), 1);
      return { type: 'num', unit: 'cm', prompt: `<p>El perímetro de un rectángulo es ${fmt(P)} cm y su base mide ${fmt(b)} cm. ¿Cuánto mide su altura?</p>`, answerText: fmt(h) + ' cm', solution: `<p>P = 2b + 2h → ${fmt(P)} = ${fmt(2 * b)} + 2h → 2h = ${fmt(round(P - 2 * b, 2))} → h = <b>${fmt(h)} cm</b></p>`,
        check: (inp) => { const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID'); if (Math.abs(v - h) < 0.011) return ok(); if (Math.abs(v - (P - 2 * b)) < 0.011 || Math.abs(v - (P - b)) < 0.011) return bad('A_PER2'); if (near(v, P / b, 0.002)) return bad('A_INV'); return bad('GENERIC'); } }; }
    if (f === 'cuadP') { const l = dec1(2, 20); const P = round(4 * l, 1);
      return { type: 'num', unit: 'cm', prompt: `<p>El perímetro de un cuadrado es ${fmt(P)} cm. ¿Cuánto mide cada lado?</p>`, answerText: fmt(l) + ' cm', solution: `<p>P = 4 × l → l = ${fmt(P)} ÷ 4 = <b>${fmt(l)} cm</b></p>`,
        check: (inp) => { const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID'); if (Math.abs(v - l) < 0.011) return ok(); if (Math.abs(v - P / 2) < 0.011) return bad('A_PER2'); if (Math.abs(v - Math.sqrt(P)) < 0.011) return bad('A_AP'); return bad('GENERIC'); } }; }
    const l = R(4, 30); const A = l * l;
    return { type: 'num', unit: 'cm', prompt: `<p>El área de un cuadrado es ${fmt(A)} cm². ¿Cuánto mide cada lado?</p>`, answerText: l + ' cm', solution: `<p>A = l × l → l = √${fmt(A)} = <b>${l} cm</b></p>`,
      check: (inp) => { const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID'); if (v === l) return ok(); if (near(v, A / 4, 1e-9)) return bad('R_AREA4'); if (near(v, A / 2, 1e-9)) return bad('R_HALF'); return bad('R_COMPRUEBA'); } };
  }

  /* ================= REFUERZO: EXPONENTES NEGATIVOS Y MONOMIOS ================= */
  const LET = ['a', 'b', 'k', 'm', 'n', 'p', 'w', 'x', 'y'];
  const nz = (a, b) => { let v; do { v = R(a, b); } while (v === 0); return v; };
  function expItem(prompt, L, ans, solution, detect) {
    return { type: 'exp', prompt, fields: [L], correct: { e: [String(ans)] }, answerText: pw(L, ans), answerHtml: true, solution,
      check: (inp) => { const v = (inp.e || []).map(parseIntSafe); if (v.length !== 1 || isNaN(v[0])) return bad('INVALID'); if (v[0] === ans) return ok(); return bad(detect(v[0]) || 'GENERIC'); } };
  }
  function genExpNeg() {
    const L = pick(LET); const f = pick(['div', 'div', 'prod', 'pot']);
    if (f === 'div') {
      let a, b; do { a = nz(-14, 9); b = nz(-9, 6); } while ((a >= 0 && b >= 0) || a === b);
      const ans = a - b;
      return expItem(`<p>Responde en forma de potencia:</p><div class="frac expr"><span>${pw(L, a)}</span><span>${pw(L, b)}</span></div>`, L, ans,
        `<p>División: arriba menos abajo → ${fmt(a)} ${M} ${b < 0 ? '(' + fmt(b) + ')' : fmt(b)}${b < 0 ? ` = ${fmt(a)} + ${Math.abs(b)}` : ''} = <b>${fmt(ans)}</b></p><p><b>${pw(L, ans)}</b></p>`,
        (v) => (b < 0 && v === a + b ? 'NC_EXP_SIGN' : v === b - a ? 'QUOT_ORDER' : v === a + b ? 'QUOT_ADD' : (v === -ans || v === a - Math.abs(b) || v === Math.abs(a) - Math.abs(b)) ? 'NC_EXP_SIGN' : null));
    }
    if (f === 'prod') {
      let a, b; do { a = nz(-9, 9); b = nz(-9, 9); } while (a > 0 && b > 0);
      const ans = a + b;
      return expItem(`<p>Responde en forma de potencia:</p><p class="expr">(${pw(L, a)})(${pw(L, b)})</p>`, L, ans, `<p>Multiplicación: se suman los exponentes → ${fmt(a)} + ${b < 0 ? '(' + fmt(b) + ')' : fmt(b)} = <b>${fmt(ans)}</b></p>`,
        (v) => (v === a * b ? 'PROD_MULT' : (v === -ans || v === Math.abs(a) + Math.abs(b) || v === a - b || v === b - a) ? 'NC_EXP_SIGN' : null));
    }
    const a = nz(-8, -1), n = R(2, 5); const ans = a * n;
    return expItem(`<p>Responde en forma de potencia:</p><p class="expr">(${pw(L, a)})${sup(n)}</p>`, L, ans, `<p>Potencia de potencia: se multiplican → (${fmt(a)})(${n}) = <b>${fmt(ans)}</b> (negativo por positivo da negativo)</p>`,
      (v) => (v === a + n ? 'POT_SUM' : v === -ans ? 'MULT_SIGN' : null));
  }
  // Monomios con coeficiente: tipo 'mono' (coeficiente + exponente de cada letra)
  function monoItem(prompt, letters, coef, exps, solution, detectC, detectE) {
    const ans = (c, es) => (c === 1 ? '' : c === -1 ? M : fmt(c)) + letters.map((l, i) => pw(l, es[i])).join('');
    return { type: 'mono', prompt, fields: letters, correct: { c: String(coef), e: exps.map(String) }, answerText: ans(coef, exps), answerHtml: true, solution,
      check: (inp) => {
        const c = parseNum(inp.c); const es = (inp.e || []).map(parseIntSafe);
        if (isNaN(c) || es.length !== letters.length || es.some(isNaN)) return bad('INVALID');
        const cOk = eqRel(c, coef) || (c === 0 && coef === 0); const eOk = es.every((x, i) => x === exps[i]);
        if (cOk && eOk) return ok();
        const ce = cOk ? null : (detectC(c) || 'GENERIC'); const ee = eOk ? null : (detectE(es) || 'GENERIC');
        if (ce && ee && ce !== 'GENERIC' && ee !== 'GENERIC') { const k = [ce, ee].sort().join('+'); return bad(global.Gen.ERR[k] ? k : ee); }
        return bad(ee && ee !== 'GENERIC' ? ee : ce || ee);
      } };
  }
  function expDetect(kind, A, B) { // detecta errores en exponentes por letra
    return (es) => {
      for (let i = 0; i < es.length; i++) {
        const a = A[i], b = B[i], v = es[i];
        const ans = kind === 'prod' ? a + b : kind === 'div' ? a - b : a * b; if (v === ans) continue;
        if (kind === 'prod') { if (v === a * b) return 'PROD_MULT'; return 'NC_EXP_SIGN'; }
        if (kind === 'div') { if (b < 0 && v === a + b) return 'NC_EXP_SIGN'; if (v === b - a) return 'QUOT_ORDER'; if (v === a + b) return 'QUOT_ADD'; return 'NC_EXP_SIGN'; }
        if (v === a + b) return 'POT_SUM'; if (v === -ans) return 'MULT_SIGN'; return null;
      }
      return null;
    };
  }
  function genMonomio() {
    const f = pick(['prod', 'prod', 'div', 'pot']); const two = Math.random() < 0.45; const Ls = shuffle(LET).slice(0, two ? 2 : 1);
    if (f === 'prod') {
      const c1 = nz(-9, 9), c2 = nz(-9, 9); const A = Ls.map(() => nz(-7, 8)), B = Ls.map(() => nz(-7, 8));
      if (!A.concat(B).some((x) => x < 0)) A[0] = -A[0];
      const t1 = (c1 === 1 ? '' : c1 === -1 ? M : fmt(c1)) + Ls.map((l, i) => pw(l, A[i])).join(''), t2 = (c2 === 1 ? '' : c2 === -1 ? M : fmt(c2)) + Ls.map((l, i) => pw(l, B[i])).join('');
      const exps = A.map((a, i) => a + B[i]);
      return monoItem(`<p>Multiplica:</p><p class="expr">(${t1})(${t2})</p>`, Ls, c1 * c2, exps,
        `<p><b>1. Números:</b> ${fmt(c1)} × ${c2 < 0 ? '(' + fmt(c2) + ')' : fmt(c2)} = ${fmt(c1 * c2)}</p><p><b>2. Letras</b> (se suman los exponentes): ${Ls.map((l, i) => l + ': ' + fmt(A[i]) + ' + ' + (B[i] < 0 ? '(' + fmt(B[i]) + ')' : fmt(B[i])) + ' = ' + fmt(exps[i])).join(' · ')}</p>`,
        (c) => (eqRel(c, c1 + c2) ? 'MONO_COEF' : eqRel(c, -c1 * c2) ? 'MULT_SIGN' : null), expDetect('prod', A, B));
    }
    if (f === 'div') {
      const c2 = nz(-6, 6); const q = nz(-8, 8); const c1 = c2 * q; const A = Ls.map(() => nz(-6, 9)), B = Ls.map(() => nz(-8, 6));
      if (!B.some((x) => x < 0)) B[0] = -Math.abs(B[0]);
      const t1 = (c1 === 1 ? '' : c1 === -1 ? M : fmt(c1)) + Ls.map((l, i) => pw(l, A[i])).join(''), t2 = (c2 === 1 ? '' : c2 === -1 ? M : fmt(c2)) + Ls.map((l, i) => pw(l, B[i])).join('');
      const exps = A.map((a, i) => a - B[i]);
      return monoItem(`<p>Divide:</p><div class="frac expr"><span>${t1}</span><span>${t2}</span></div>`, Ls, q, exps,
        `<p><b>1. Números:</b> ${fmt(c1)} ÷ ${c2 < 0 ? '(' + fmt(c2) + ')' : fmt(c2)} = ${fmt(q)}</p><p><b>2. Letras</b> (arriba menos abajo): ${Ls.map((l, i) => l + ': ' + fmt(A[i]) + ' − ' + (B[i] < 0 ? '(' + fmt(B[i]) + ')' : fmt(B[i])) + ' = ' + fmt(exps[i])).join(' · ')}</p>`,
        (c) => (eqRel(c, c1 - c2) ? 'MONO_COEF' : eqRel(c, -q) ? 'MULT_SIGN' : null), expDetect('div', A, B));
    }
    const c = nz(-5, 5), n = pick([2, 2, 3]); const A = Ls.map(() => nz(-5, 6)); const N = Ls.map(() => n);
    const t = (c === 1 ? '' : c === -1 ? M : fmt(c)) + Ls.map((l, i) => pw(l, A[i])).join('');
    const exps = A.map((a) => a * n);
    return monoItem(`<p>Calcula:</p><p class="expr">(${t})${sup(n)}</p>`, Ls, Math.pow(c, n), exps,
      `<p><b>1. Número:</b> (${fmt(c)})${sup(n)} = ${Array(n).fill('(' + fmt(c) + ')').join('')} = ${fmt(Math.pow(c, n))}</p><p><b>2. Letras</b> (se multiplican los exponentes): ${Ls.map((l, i) => l + ': ' + fmt(A[i]) + ' × ' + n + ' = ' + fmt(exps[i])).join(' · ')}</p>`,
      (x) => (eqRel(x, c) || eqRel(x, c * n) ? 'MONO_POW' : eqRel(x, -Math.pow(c, n)) ? 'MULT_SIGN' : null), expDetect('pot', A, N));
  }

  /* ================= MODO PASO A PASO: método de la raíz cuadrada ================= */
  function genGuidedRaiz() {
    const exact = Math.random() < 0.6; let N, decs;
    if (exact) { const r = R(32, 99); N = r * r; decs = 0; if (Math.random() < 0.35) { const r2 = R(101, 320); N = r2 * r2; } }
    else { do { N = R(11, 999); } while (Number.isInteger(Math.sqrt(N))); decs = Math.random() < 0.5 ? 1 : 2; }
    const m = manual(N, decs); const steps = [];
    const perStr = PER_HTML(N); const s = String(N); const wrongPer = s.length % 2 ? (s.match(/.{1,2}/g) || []).join(' | ') : s.length > 2 ? s[0] + ' | ' + (s.slice(1).match(/.{1,2}/g) || []).join(' | ') : s;
    const opts = [perStr, wrongPer, s.split('').join(' | ')].filter((x, i, arr) => arr.indexOf(x) === i);
    steps.push(mcStepM('Periodos', `Separa <b>${N}</b> en periodos de dos cifras:`, opts, [null, 'R_PERIODO', 'R_PERIODO'], 'Se separa de <b>derecha a izquierda</b>; el primer periodo puede quedar de una sola cifra.'));
    m.steps.forEach((st, k) => {
      if (k === 0) {
        steps.push(numStepM('Primera cifra', `¿Cuál es el mayor número cuyo cuadrado cabe en <b>${st.cur}</b>?`, st.x, (v) => (v === st.x ? ok() : (v === st.x + 1 || v === st.x - 1) ? bad('R_METODO') : bad('GENERIC')), `${st.x}${sup(2)} = ${st.sub} cabe en ${st.cur}; ${st.x + 1}${sup(2)} = ${(st.x + 1) * (st.x + 1)} ya no.`));
        steps.push(numStepM('Resta', `Resta ${st.cur} − ${st.sub}. ¿Cuánto sobra?`, st.rem, (v) => (v === st.rem ? ok() : bad('ARITH')), `Sobra ${st.rem}.`));
        return;
      }
      const lab = st.dec && !m.steps[k - 1].dec ? ' (decimales: pon el punto en la raíz y baja 00)' : '';
      steps.push(numStepM('Bajar periodo', `Baja el siguiente periodo${lab}. ¿Qué número queda?`, st.cur, (v) => (v === st.cur ? ok() : v === st.rem * 10 + st.p || v === Number(String(st.rem) + st.p) ? bad('R_METODO') : bad('GENERIC')), `${st.rem === 0 && k ? '' : ''}Se escribe el residuo y a su derecha las dos cifras: ${st.cur}.`));
      steps.push(numStepM('Doble', `Duplica la raíz que llevas (${st.dup / 2}). ¿Cuánto es?`, st.dup, (v) => (v === st.dup ? ok() : bad('ARITH')), `${st.dup / 2} × 2 = ${st.dup}.`));
      steps.push(numStepM('Siguiente cifra', `Busca la mayor cifra n tal que <span class="mono">(${st.dup}n) × n</span> ≤ ${st.cur}. ¿Cuál es n?`, st.x, (v) => (v === st.x ? ok() : (v === st.x + 1 || v === st.x - 1) ? bad('R_METODO') : bad('GENERIC')), `${st.dup * 10 + st.x} × ${st.x} = ${st.sub} cabe${st.x < 9 ? `; ${st.dup * 10 + st.x + 1} × ${st.x + 1} = ${(st.dup * 10 + st.x + 1) * (st.x + 1)} ya no` : ''}.`));
      steps.push(numStepM('Resta', `Resta ${st.cur} − ${st.sub}. ¿Cuánto sobra?`, st.rem, (v) => (v === st.rem ? ok() : bad('ARITH')), `Sobra ${st.rem}.`));
    });
    steps.push(numStepM('Resultado', `Escribe la raíz${decs ? ' con ' + decs + ' decimal' + (decs > 1 ? 'es' : '') : ''}.`, m.root, (v) => (Math.abs(v - m.root) < 1e-9 ? ok() : bad('R_METODO')), decs ? `√${N} ≈ ${fmt(m.root)}` : `√${N} = ${fmt(m.root)}. Comprueba: ${fmt(m.root)} × ${fmt(m.root)} = ${fmt(N)}`));
    return { type: 'steps', prompt: `<p><span class="tag">Paso a paso</span></p><p>Calcula con el método de la raíz cuadrada${decs ? ` (${decs} decimal${decs > 1 ? 'es' : ''})` : ''}:</p><p class="expr">√${N}</p>`, steps, answerText: fmt(m.root), solution: manualSolution(N, m, decs),
      check: (inp) => { const log = (inp && inp.log) || []; if (log.length < steps.length || log.some((x) => !x)) return bad('INVALID'); const first = log.find((x) => x.err); return first ? bad(first.err) : ok(); } };
  }
  function mcStepM(label, q, options, errs, why) {
    const order = shuffle(options.map((_, i) => i));
    return { label, q, kind: 'mc', options: order.map((i) => options[i]), answerText: options[0], why, check: (inp) => { if (inp.choice === undefined || inp.choice === null) return bad('INVALID'); const o = order[inp.choice]; return o === 0 ? ok() : bad(errs[o] || 'GENERIC'); } };
  }
  function numStepM(label, q, ans, test, why) { return { label, q, kind: 'num', answerText: fmt(ans), why, check: (inp) => { const v = parseNum(inp.v); if (isNaN(v)) return bad('INVALID'); return test(v); } }; }
  ERR.R_PERIODO = { t: 'Los periodos van de derecha a izquierda', m: 'Separa el número en grupos de dos cifras empezando por la <b>derecha</b> (por las unidades). Si sobra una cifra, queda sola a la izquierda: 46225 → 4 | 62 | 25.', lens: 'raiz-metodo' };

  /* ---------- registro ---------- */
  const SUBS = {
    sq_perf: { topic: 'cuadrados', name: 'Cuadrados perfectos', gen: genSqPerf },
    r_exacta: { topic: 'cuadrados', name: '¿Exacta o aproximada?', gen: genExacta },
    r_manual: { topic: 'raiz', name: 'Método de la raíz cuadrada', gen: genManual },
    r_aprox: { topic: 'raiz', name: 'Aproximación por promedios', gen: genAprox },
    r_prob: { topic: 'raiz', name: 'Problemas', gen: genRProb },
    ang_clas: { topic: 'angulos', name: 'Clasificar ángulos', gen: genAngClas },
    ang_trans: { topic: 'angulos', name: 'Leer el transportador', gen: genAngTrans },
    tri_clas: { topic: 'triangulos', name: 'Clasificar triángulos', gen: genTriClas },
    tri_exist: { topic: 'triangulos', name: '¿Existe el triángulo?', gen: genTriExist },
    tri_suma: { topic: 'triangulos', name: 'El ángulo que falta', gen: genTriSuma },
    tri_x: { topic: 'triangulos', name: 'Ángulos con x', gen: genTriX },
    ap_area: { topic: 'area', name: 'Área', gen: genArea },
    ap_per: { topic: 'area', name: 'Perímetro', gen: genPer },
    ap_inv: { topic: 'area', name: 'El dato que falta', gen: genApInv },
    exp_neg: { topic: 'monomios', name: 'Exponentes negativos', gen: genExpNeg },
    monomio: { topic: 'monomios', name: 'Monomios con coeficiente', gen: genMonomio },
    r_guiado: { topic: 'raiz', name: 'Paso a paso: método de la raíz', gen: genGuidedRaiz, guided: true }
  };
  // Los errores combinados se nombran con los dos errores
  Object.keys(ERR).forEach((k) => { if (ERR[k].lazy) delete ERR[k]; });
  global.Brujula.addExercises('mat', { ERR, SUBS });
  (function () {
    const E = global.Gen.ERR; const A = ['MONO_COEF', 'MULT_SIGN', 'MONO_POW'], B = ['PROD_MULT', 'QUOT_ORDER', 'QUOT_ADD', 'NC_EXP_SIGN', 'POT_SUM'];
    const pairs = [['A_PENT_P', 'A_HALF'], ['A_CIRC', 'A_DIAM']];
    A.forEach((a) => B.forEach((b) => pairs.push([a, b])));
    pairs.forEach(([a, b]) => { const [x, y] = [a, b].sort(); E[x + '+' + y] = { t: 'Dos errores a la vez', m: `<b>1. ${E[x].t}.</b> ${E[x].m}<br><b>2. ${E[y].t}.</b> ${E[y].m}`, lens: E[x].lens, combo: [x, y] }; });
  })();
  global.MatP2 = { manual, protractorSVG, angleSVG, figSVG, PER_HTML };
})(typeof window !== 'undefined' ? window : globalThis);
