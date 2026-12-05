/* Brújula · Matemáticas — Detective de errores: soluciones con un paso equivocado */
(function (global) {
  'use strict';
  const G = Gen; const { R, pick, fmt, par, sup, pw, nc, shiftDec, groupInt, M } = G;
  const mono = (x) => '<span class="mono">' + x + '</span>';
  const sgn = () => (Math.random() < 0.5 ? -1 : 1);

  G.ERR.BAL = { t: 'La balanza al revés', m: 'Si el coeficiente se hace más chico, el exponente sube; si se hace más grande, el exponente baja. Lo que se quita de un lado se compensa del otro.', lens: 'nc-norm' };

  // Cada generador devuelve { topic, err, prompt, steps[], wrong, fix }
  const D = {};

  /* ----- signos ----- */
  function chain() {
    const t = [{ op: null, v: -R(2, 12) }, { op: '+', v: R(2, 12) }, { op: '-', v: -R(2, 12) }, { op: '+', v: -R(2, 12) }];
    if (Math.random() < 0.5) t.push({ op: '-', v: R(2, 12) });
    return t;
  }
  const showT = (t) => t.map((x, i) => (x.op === '-' ? ' ' + M + ' ' : i ? ' + ' : '') + par(x.v)).join('');
  const effOf = (t) => t.map((x) => (x.op === '-' ? -x.v : x.v));
  const showEff = (e) => e.map((v, i) => (i === 0 ? fmt(v) : (v < 0 ? ' ' + M + ' ' : ' + ') + fmt(Math.abs(v)))).join('');
  const grp = (e) => { const p = e.filter((v) => v > 0).reduce((a, b) => a + b, 0), n = e.filter((v) => v < 0).reduce((a, b) => a + b, 0); return { p, n: -n, r: p + n }; };
  D.ABS_SUM = () => {
    const t = chain(); const e = effOf(t); const abs = e.map(Math.abs); const g = grp(abs);
    return { topic: 'signos', err: 'ABS_SUM', prompt: showT(t), wrong: 0,
      steps: ['Quito paréntesis: ' + mono(showEff(abs)), 'Agrupo: positivos ' + g.p + ' · negativos 0', 'Resultado: ' + mono(fmt(g.r))],
      fix: 'Quito paréntesis: ' + mono(showEff(e)) + ' → resultado ' + mono(fmt(grp(e).r)) };
  };
  D.MINUS_NEG = () => {
    const a = R(3, 12), b = R(2, 12), c = R(2, 9);
    const t = [{ op: null, v: a }, { op: '-', v: -b }, { op: '+', v: -c }];
    const bad = [a, -b, -c]; const g = grp(bad); const e = effOf(t);
    return { topic: 'enteros', err: 'MINUS_NEG', prompt: showT(t), wrong: 0,
      steps: ['Quito paréntesis: ' + mono(showEff(bad)), 'Agrupo: positivos ' + g.p + ' · negativos ' + g.n, 'Resultado: ' + mono(fmt(g.r))],
      fix: M + '(' + M + b + ') = +' + b + ' → ' + mono(showEff(e)) + ' = ' + mono(fmt(grp(e).r)) };
  };
  D.SIGN_FLIP = () => {
    let t, e, g; do { t = chain(); e = effOf(t); g = grp(e); } while (g.r === 0);
    return { topic: 'signos', err: 'SIGN_FLIP', prompt: showT(t), wrong: 2,
      steps: ['Quito paréntesis: ' + mono(showEff(e)), 'Agrupo: positivos ' + g.p + ' · negativos ' + g.n, 'Resto ' + Math.max(g.p, g.n) + ' ' + M + ' ' + Math.min(g.p, g.n) + ' = ' + Math.abs(g.r) + ' → resultado ' + mono(fmt(-g.r))],
      fix: 'Gana el grupo ' + (g.r > 0 ? 'positivo' : 'negativo') + ' → ' + mono(fmt(g.r)) };
  };
  D.MULT_SIGN = () => {
    const f = [R(2, 6) * -1, R(2, 5), R(2, 4) * -1, R(2, 3) * -1]; const P = f.reduce((a, b) => a * b, 1);
    return { topic: 'signos', err: 'MULT_SIGN', prompt: f.map(par).join(''), wrong: 1,
      steps: ['Números sin signo: ' + f.map(Math.abs).join(' × ') + ' = ' + Math.abs(P), 'Hay 3 negativos → impar → resultado positivo', 'Resultado: ' + mono(fmt(-P))],
      fix: '3 negativos → impar → <b>negativo</b> → ' + mono(fmt(P)) };
  };

  /* ----- exponentes ----- */
  const L = () => pick(['a', 'b', 'k', 'm', 'x', 'y', 'w']);
  D.IMPL1 = () => {
    const x = L(), a = R(2, 8), b = R(2, 8);
    return { topic: 'exponentes', err: 'IMPL1', prompt: '(' + pw(x, a) + ')(' + x + ')(' + pw(x, b) + ')', wrong: 1,
      steps: ['Misma base y multiplicación → sumo exponentes', 'Sumo: ' + a + ' + ' + b + ' = ' + (a + b), 'Resultado: ' + pw(x, a + b)],
      fix: 'La ' + x + ' sola vale ' + pw(x, 1) + ': ' + a + ' + 1 + ' + b + ' = ' + (a + b + 1) + ' → ' + pw(x, a + b + 1) };
  };
  D.QUOT_ORDER = () => {
    const x = L(), a = R(2, 6), b = a + R(2, 6);
    return { topic: 'exponentes', err: 'QUOT_ORDER', prompt: '<span class="ifrac"><span>' + pw(x, a) + '</span><span>' + pw(x, b) + '</span></span>', wrong: 1,
      steps: ['Misma base y división → resto exponentes', 'Resto: ' + b + ' ' + M + ' ' + a + ' = ' + (b - a), 'Resultado: ' + pw(x, b - a)],
      fix: 'Arriba menos abajo: ' + a + ' ' + M + ' ' + b + ' = ' + fmt(a - b) + ' → ' + pw(x, a - b) };
  };
  D.POT_SUM = () => {
    const x = L(), a = R(2, 7), b = R(2, 6);
    return { topic: 'exponentes', err: 'POT_SUM', prompt: '(' + pw(x, a) + ')' + sup(b), wrong: 0,
      steps: ['Potencia de una potencia → sumo exponentes', a + ' + ' + b + ' = ' + (a + b), 'Resultado: ' + pw(x, a + b)],
      fix: 'Potencia de una potencia → <b>multiplico</b>: ' + a + ' × ' + b + ' = ' + a * b + ' → ' + pw(x, a * b) };
  };
  D.NEG_FRAC = () => {
    const x = L(), a = R(2, 5), b = a + R(2, 5);
    return { topic: 'exponentes', err: 'NEG_FRAC', prompt: '<span class="ifrac"><span>' + pw(x, a) + '</span><span>' + pw(x, b) + '</span></span>', wrong: 2,
      steps: ['Resto: ' + a + ' ' + M + ' ' + b + ' = ' + fmt(a - b), 'Queda ' + pw(x, a - b), 'Sin exponente negativo: <span class="ifrac"><span>1</span><span>' + pw(x, a - b) + '</span></span>'],
      fix: 'Al bajar, el menos desaparece: <span class="ifrac"><span>1</span><span>' + pw(x, b - a) + '</span></span>' };
  };
  D.NEG_NUM = () => {
    const n = R(3, 9), a = R(4, 9), b = a + R(2, 6), base = pick([2, 3, 5, 7, 9]);
    return { topic: 'exponentes', err: 'NEG_NUM', prompt: '<span class="ifrac"><span>' + pw(base, a) + '</span><span>' + pw(base, b) + '</span></span>', wrong: 1,
      steps: ['Resto: ' + a + ' ' + M + ' ' + b + ' = ' + fmt(a - b), 'Resultado: ' + M + pw(base, b - a)],
      fix: 'El exponente es negativo, no el número: ' + pw(base, a - b) + ' = <span class="ifrac"><span>1</span><span>' + pw(base, b - a) + '</span></span>' };
  };
  D.SQ_SIGN = () => {
    const a = R(2, 6);
    return { topic: 'exponente', err: 'SQ_SIGN', prompt: M + a + sup(2), wrong: 0,
      steps: [M + a + sup(2) + ' = (' + M + a + ')(' + M + a + ')', 'Menos por menos da más', 'Resultado: ' + (a * a)],
      fix: 'Sin paréntesis el 2 solo toca al ' + a + ': ' + M + '(' + a + '·' + a + ') = ' + M + a * a };
  };

  /* ----- notación científica ----- */
  const coef = () => { const d = R(1, 9) + '.' + R(1, 9) + (Math.random() < 0.5 ? R(1, 9) : ''); return d; };
  D.NC_SIGN = () => {
    const c = coef(), E = -R(3, 7); const dec = shiftDec(c, E);
    return { topic: 'nc', err: 'NC_SIGN', prompt: groupInt(dec) + ' en notación científica', wrong: 2,
      steps: ['Punto después de la primera cifra que no es cero: ' + mono(c), 'Cuento los saltos del punto: ' + Math.abs(E), 'Resultado: ' + nc(G.parseNum(c), -E)],
      fix: 'Es un número chiquito → exponente negativo: ' + nc(G.parseNum(c), E) };
  };
  D.NC_COUNT = () => {
    const c = coef(), E = -R(3, 7); const dec = shiftDec(c, E);
    return { topic: 'nc', err: 'NC_COUNT', prompt: groupInt(dec) + ' en notación científica', wrong: 1,
      steps: ['Punto después de la primera cifra que no es cero: ' + mono(c), 'Cuento los ceros después del punto: ' + (Math.abs(E) - 1), 'Resultado: ' + nc(G.parseNum(c), E + 1)],
      fix: 'Se cuentan <b>saltos</b> del punto, no ceros: ' + Math.abs(E) + ' → ' + nc(G.parseNum(c), E) };
  };
  D.NC_DIR = () => {
    const c = coef(), E = R(4, 7);
    return { topic: 'nc', err: 'NC_DIR', prompt: nc(G.parseNum(c), E) + ' como número completo', wrong: 1,
      steps: ['El exponente es ' + E + ': el punto se mueve ' + E + ' lugares', 'Muevo el punto a la izquierda', 'Resultado: ' + mono(shiftDec(c, -E))],
      fix: 'Exponente positivo → número grande → punto a la <b>derecha</b>: ' + mono(groupInt(shiftDec(c, E))) };
  };
  D.NC_DIV_INV = () => {
    const pairs = [[1.2, 4.8], [2, 8], [1.5, 6], [2.5, 7.5], [3, 9], [1.6, 6.4]];
    const [a, b] = pick(pairs); const m = R(-8, 8), n = R(-8, 8);
    const q = G.round(b / a, 4);
    return { topic: 'nc', err: 'NC_DIV_INV', prompt: '<span class="ifrac"><span>' + nc(a, m) + '</span><span>' + nc(b, n) + '</span></span>', wrong: 0,
      steps: ['Divido coeficientes: ' + fmt(b) + ' ÷ ' + fmt(a) + ' = ' + fmt(q), 'Exponentes, arriba menos abajo: ' + fmt(m) + ' ' + M + ' ' + par(n) + ' = ' + fmt(m - n), 'Resultado: ' + nc(q, m - n)],
      fix: 'Arriba entre abajo: ' + fmt(a) + ' ÷ ' + fmt(b) + ' = ' + fmt(G.round(a / b, 4)) + ' (luego se acomoda)' };
  };
  D.NC_EXP_SIGN = () => {
    const a = pick([8, 6, 9]), b = pick([2, 3]); const m = -R(4, 9), n = -R(1, 3);
    return { topic: 'nc', err: 'NC_EXP_SIGN', prompt: '<span class="ifrac"><span>' + nc(a, m) + '</span><span>' + nc(b, n) + '</span></span>', wrong: 1,
      steps: ['Divido coeficientes: ' + a + ' ÷ ' + b + ' = ' + fmt(G.round(a / b, 4)), 'Exponentes: ' + fmt(m) + ' ' + M + ' ' + par(n) + ' = ' + fmt(m + n), 'Resultado: ' + nc(G.round(a / b, 4), m + n)],
      fix: fmt(m) + ' ' + M + ' ' + par(n) + ' = ' + fmt(m) + ' + ' + Math.abs(n) + ' = ' + fmt(m - n) };
  };
  D.BAL = () => {
    const pairs = [[5.6, 6.1], [4.2, 3.5], [7.5, 2.4], [8.3, 1.9], [6.4, 2.5]];
    const [a, b] = pick(pairs); const m = -R(2, 6), n = -R(2, 6); const p = G.round(a * b, 4);
    return { topic: 'nc', err: 'BAL', prompt: '(' + nc(a, m) + ')(' + nc(b, n) + ')', wrong: 2,
      steps: ['Multiplico coeficientes: ' + fmt(a) + ' × ' + fmt(b) + ' = ' + fmt(p), 'Sumo exponentes: ' + fmt(m) + ' + ' + par(n) + ' = ' + fmt(m + n), 'Acomodo: ' + nc(p, m + n) + ' = ' + nc(G.round(p / 10, 5), m + n - 1)],
      fix: fmt(p) + ' → ' + fmt(G.round(p / 10, 5)) + ' se hizo más chico → el exponente <b>sube</b>: ' + nc(G.round(p / 10, 5), m + n + 1) };
  };
  D.NC_SUM_NOEQ = () => {
    const a = G.round(R(21, 89) / 10, 1), b = G.round(R(11, 49) / 10, 1), m = R(4, 7), d = R(1, 3);
    return { topic: 'nc', err: 'NC_SUM_NOEQ', prompt: nc(a, m) + ' + ' + nc(b, m - d), wrong: 0,
      steps: ['Sumo coeficientes: ' + fmt(a) + ' + ' + fmt(b) + ' = ' + fmt(G.round(a + b, 4)), 'Me quedo con el exponente mayor: ' + m, 'Resultado: ' + nc(G.round(a + b, 4), m)],
      fix: 'Primero igualo: ' + nc(b, m - d) + ' = ' + nc(G.parseNum(shiftDec(String(b), -d)), m) + ', luego sumo: ' + fmt(G.round(a + G.parseNum(shiftDec(String(b), -d)), 6)) + ' × 10' + sup(m) };
  };


  /* ----- periodo 2: raíz, triángulos, área y monomios ----- */
  const P2 = (k, fn) => { fn.p2 = true; D[k] = fn; };
  P2('R_FALTA4', () => { const l = R(15, 45); const A = l * l;
    return { topic: 'raiz', err: 'R_FALTA4', sentence: true, prompt: `Un terreno cuadrado tiene ${fmt(A)} m². ¿Cuántos metros de alambre se necesitan para cercarlo?`, wrong: 2,
      steps: [`Datos: área = ${fmt(A)} m²`, `Lado = √${fmt(A)} = ${l} m`, `Resultado: ${l} m de alambre`], fix: `${l} m es solo un lado. La cerca rodea los 4: ${l} × 4 = ${4 * l} m` }; });
  P2('R_METODO', () => { const r = pick([76, 68, 87, 94, 59]); const N = r * r; const a = Math.floor(r / 10); const cur = (Math.floor(N / 100) - a * a) * 100 + N % 100; const x = r % 10; const wx = x - 1;
    return { topic: 'raiz', err: 'R_METODO', sentence: true, prompt: `Calcula √${N} con el método.`, wrong: 2,
      steps: [`Periodos: ${String(N).slice(0, 2)} | ${String(N).slice(2)}. Primera cifra: ${a} (${a}² = ${a * a})`, `Resto ${Math.floor(N / 100) - a * a}, bajo ${String(N).slice(2)} → ${cur}. Doble: ${2 * a}`, `Busco la cifra: (${2 * a}${wx}) × ${wx} = ${(20 * a + wx) * wx} → cifra ${wx}`, `Resultado: √${N} = ${a}${wx} y sobra ${cur - (20 * a + wx) * wx}`],
      fix: `${wx} no es la mayor que cabe: (${2 * a}${x}) × ${x} = ${(20 * a + x) * x}, que también cabe en ${cur}. La raíz es <b>${r}</b> (${r} × ${r} = ${fmt(N)}).` }; });
  P2('R_HALF', () => { const r = R(12, 30); const N = r * r;
    return { topic: 'cuadrados', err: 'R_HALF', sentence: true, prompt: `Un mosaico cuadrado tiene ${fmt(N)} azulejos. ¿Cuántos azulejos tiene cada fila?`, wrong: 1,
      steps: [`Filas = columnas, así que busco la raíz de ${fmt(N)}`, `√${N} = ${fmt(N)} ÷ 2 = ${fmt(N / 2)}`, `Resultado: ${fmt(N / 2)} azulejos por fila`], fix: `La raíz no es la mitad: √${N} = ${r}, porque ${r} × ${r} = ${fmt(N)}` }; });
  P2('T_360', () => { const a = R(30, 80), b = R(30, 70);
    return { topic: 'triangulos', err: 'T_360', sentence: true, prompt: `Dos ángulos de un triángulo miden ${a}° y ${b}°. ¿Cuánto mide el tercero?`, wrong: 1,
      steps: [`Datos: ${a}° y ${b}°`, `Los ángulos suman 360°: 360 − ${a} − ${b}`, `Resultado: ${360 - a - b}°`], fix: `En un triángulo suman 180°: 180 − ${a} − ${b} = ${180 - a - b}°` }; });
  P2('T_DESIG', () => { const a = R(4, 7), b = R(3, 6); const c = a + b;
    return { topic: 'triangulos', err: 'T_DESIG', sentence: true, prompt: `¿Se puede construir un triángulo con lados de ${a} cm, ${b} cm y ${c} cm?`, wrong: 1,
      steps: [`Lado mayor: ${c} cm`, `${a} + ${b} = ${c}, que es igual al lado mayor, así que sí alcanza`, 'Resultado: sí existe'], fix: `Tiene que ser <b>mayor</b>, no igual: con ${a} + ${b} = ${c} los lados quedan acostados sobre el mayor. No existe.` }; });
  P2('T_ESCALA', () => { const a = pick([35, 40, 55, 65, 70]);
    return { topic: 'angulos', err: 'T_ESCALA', sentence: true, prompt: `Mide el ángulo (se ve agudo) con el transportador. Un lado va hacia la derecha.`, wrong: 1,
      steps: ['Pongo el centro en el vértice y el 0 sobre el lado de la derecha', `Leo el número donde cruza el otro lado en la escala de adentro: ${180 - a}`, `Resultado: ${180 - a}°`], fix: `Si el lado inicial va a la derecha, se lee la escala que empieza en 0 a la derecha (la de afuera): ${a}°. Además, un ángulo agudo no puede medir ${180 - a}°.` }; });
  P2('A_HALF', () => { const b = R(6, 18), h = R(4, 12);
    return { topic: 'area', err: 'A_HALF', sentence: true, prompt: `Calcula el área de un triángulo de base ${b} cm y altura ${h} cm.`, wrong: 0,
      steps: ['Fórmula: A = b × h', `Sustitución: ${b} × ${h}`, `Resultado: ${b * h} cm²`], fix: `El triángulo es medio rectángulo: A = b × h ÷ 2 = ${b * h} ÷ 2 = ${b * h / 2} cm²` }; });
  P2('A_DIAM', () => { const d = pick([8, 10, 12, 14]); const r = d / 2;
    return { topic: 'area', err: 'A_DIAM', sentence: true, prompt: `Calcula el área de un círculo de ${d} cm de diámetro (π = 3.1416).`, wrong: 0,
      steps: [`Fórmula: A = π × r², con r = ${d} cm`, `Sustitución: 3.1416 × ${d} × ${d}`, `Resultado: ${fmt(Gen.round(3.1416 * d * d, 2))} cm²`], fix: `${d} cm es el diámetro; el radio es ${r} cm: A = 3.1416 × ${r} × ${r} = ${fmt(Gen.round(3.1416 * r * r, 2))} cm²` }; });
  P2('A_PENT_P', () => { const l = pick([6, 8, 9, 10]); const ap = Gen.round(l * 0.688, 1);
    return { topic: 'area', err: 'A_PENT_P', sentence: true, prompt: `Calcula el área de un pentágono regular de lado ${l} cm y apotema ${fmt(ap)} cm.`, wrong: 0,
      steps: ['Fórmula: A = l × a ÷ 2', `Sustitución: ${l} × ${fmt(ap)} ÷ 2`, `Resultado: ${fmt(Gen.round(l * ap / 2, 2))} cm²`], fix: `Va el perímetro: P = 5 × ${l} = ${5 * l}; A = ${5 * l} × ${fmt(ap)} ÷ 2 = ${fmt(Gen.round(5 * l * ap / 2, 2))} cm²` }; });
  P2('MONO_COEF', () => { const a = R(2, 6), b = -R(2, 6), m = R(2, 6), n = -R(2, 8);
    return { topic: 'monomios', err: 'MONO_COEF', sentence: true, prompt: `Multiplica (${a}x${sup(m)})(${fmt(b)}x${sup(n)}).`, wrong: 0,
      steps: [`Números: ${a} + (${fmt(b)}) = ${fmt(a + b)}`, `Exponentes: ${m} + (${fmt(n)}) = ${fmt(m + n)}`, `Resultado: ${fmt(a + b)}x${sup(m + n)}`], fix: `Los números se multiplican: ${a} × (${fmt(b)}) = ${fmt(a * b)} → ${fmt(a * b)}x${sup(m + n)}` }; });
  P2('NC_EXP_SIGN2', () => { const a = -R(8, 14), b = -R(2, 6);
    return { topic: 'monomios', err: 'NC_EXP_SIGN', sentence: true, prompt: `Simplifica x${sup(a)} ÷ x${sup(b)}.`, wrong: 1,
      steps: ['División: arriba menos abajo', `${fmt(a)} − (${fmt(b)}) = ${fmt(a)} − ${-b} = ${fmt(a + b)}`, `Resultado: x${sup(a + b)}`], fix: `Restar un negativo es sumar: ${fmt(a)} − (${fmt(b)}) = ${fmt(a)} + ${-b} = ${fmt(a - b)} → x${sup(a - b)}` }; });

  // Cada error se pesa por cuántas veces ella lo ha cometido; los demás aparecen menos.
  function make(errCounts) {
    const keys = Object.keys(D);
    // Los casos del periodo actual pesan más que los del anterior
    const w = keys.map((k) => (D[k].p2 ? 3 : 1) + 2 * Math.min(4, (errCounts && errCounts[k.replace(/\d+$/, '')]) || 0));
    let r = Math.random() * w.reduce((a, b) => a + b, 0), k = keys[keys.length - 1];
    for (let i = 0; i < keys.length; i++) { r -= w[i]; if (r <= 0) { k = keys[i]; break; } }
    const it = D[k]();
    it.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    return it;
  }
  global.Brujula.subject('mat', { detective: { make, kinds: Object.keys(D), D } });
})(window);
