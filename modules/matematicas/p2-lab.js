/* Brújula · Matemáticas — laboratorio del periodo 2: cuadrados, transportador y constructor de triángulos */
(function (global) {
  'use strict';
  const f = (n) => Gen.fmt(n); const r2 = (x) => Gen.round(x, 2);
  const P2 = global.MatP2;
  const stepper = (id, label, val, unit) => `<div class="stepper" data-id="${id}"><span class="lbl">${label}</span><button type="button" data-d="-1" aria-label="menos">−</button><output>${f(val)}</output><button type="button" data-d="1" aria-label="más">+</button>${unit ? `<span class="lbl">${unit}</span>` : ''}</div>`;
  function bind(root, st, lim, step, onChange) {
    root.querySelectorAll('.stepper').forEach((s) => {
      const id = s.dataset.id;
      s.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
        st[id] = Math.max(lim[id][0], Math.min(lim[id][1], st[id] + Number(b.dataset.d) * (step[id] || 1)));
        s.querySelector('output').textContent = f(st[id]); onChange();
      }));
    });
  }
  const LAB = {};

  /* ---------- Arma el cuadrado: la raíz como lado ---------- */
  LAB.cuadrado = {
    title: 'Arma el cuadrado', topic: 'raiz',
    desc: 'Elige cuántos cuadritos tienes y mira qué tan grande sale el cuadrado. El lado es la raíz cuadrada.',
    mount(el) {
      const st = { n: 40 };
      el.innerHTML = `<div class="lab-ctrl">${stepper('n', 'Cuadritos', st.n)}</div><div class="row wrap gap"><button type="button" class="btn ghost sm" data-j="-10">−10</button><button type="button" class="btn ghost sm" data-j="10">+10</button></div>
        <div class="sq-lab"><svg id="qSvg" role="img" aria-label="cuadrado de cuadritos"></svg></div><p class="lab-note" id="qN"></p>`;
      function draw() {
        const n = st.n, a = Math.floor(Math.sqrt(n)), extra = n - a * a; const c = Math.max(8, Math.min(22, Math.floor(260 / (a + 1))));
        let g = ''; for (let i = 0; i < a; i++) for (let j = 0; j < a; j++) g += `<rect x="${6 + j * c}" y="${6 + i * c}" width="${c - 1}" height="${c - 1}" class="sq-c"/>`;
        for (let k = 0; k < extra; k++) { const col = k < a ? a : k - a; const row = k < a ? k : a; g += `<rect x="${6 + col * c}" y="${6 + row * c}" width="${c - 1}" height="${c - 1}" class="sq-x"/>`; }
        const W = 12 + (a + 1) * c; const svg = el.querySelector('#qSvg'); svg.setAttribute('viewBox', `0 0 ${W} ${W}`); svg.innerHTML = g;
        el.querySelector('#qN').innerHTML = extra === 0 ? `<b>${n}</b> es un cuadrado perfecto: ${a} × ${a} = ${n}. Entonces <b>√${n} = ${a}</b>.` : `Con ${n} se arma un cuadrado de ${a} × ${a} = ${a * a} y sobran ${extra} (en otro color). Para el de ${a + 1} × ${a + 1} = ${(a + 1) * (a + 1)} faltan ${(a + 1) * (a + 1) - n}. Por eso √${n} está <b>entre ${a} y ${a + 1}</b> (≈ ${f(r2(Math.sqrt(n)))}).`;
      }
      el.querySelectorAll('[data-j]').forEach((b) => b.addEventListener('click', () => { st.n = Math.max(1, Math.min(400, st.n + Number(b.dataset.j))); el.querySelector('.stepper output').textContent = f(st.n); draw(); }));
      bind(el, st, { n: [1, 400] }, {}, draw); draw();
    }
  };

  /* ---------- Transportador ---------- */
  LAB.transportador = {
    title: 'Transportador', topic: 'angulos',
    desc: 'Mueve el ángulo y cambia el lado donde empieza. Fíjate qué escala se lee en cada caso.',
    mount(el) {
      const st = { a: 50, left: 0 };
      el.innerHTML = `<div class="lab-ctrl">${stepper('a', 'Ángulo', st.a, '°')}</div><div class="seg" role="group" aria-label="lado inicial"><button type="button" data-l="0">Empieza a la derecha</button><button type="button" data-l="1">Empieza a la izquierda</button></div>
        <div id="tP"></div><p class="lab-note" id="tN"></p>`;
      function draw() {
        el.querySelectorAll('[data-l]').forEach((b) => b.classList.toggle('on', Number(b.dataset.l) === st.left));
        el.querySelector('#tP').innerHTML = P2.protractorSVG(st.a, !!st.left);
        const k = st.a < 90 ? 'agudo' : st.a === 90 ? 'recto' : st.a < 180 ? 'obtuso' : 'llano';
        el.querySelector('#tN').innerHTML = `El ángulo mide <b>${st.a}°</b> (${k}). Como empieza a la ${st.left ? 'izquierda, se lee la escala de <b>adentro</b> (0 a la izquierda)' : 'derecha, se lee la escala de <b>afuera</b> (0 a la derecha)'}. En la otra escala ese mismo punto marca ${180 - st.a}°: esa es la lectura equivocada.`;
      }
      el.querySelectorAll('[data-l]').forEach((b) => b.addEventListener('click', () => { st.left = Number(b.dataset.l); draw(); }));
      bind(el, st, { a: [5, 175] }, { a: 5 }, draw); draw();
    }
  };

  /* ---------- Constructor de triángulos (regla y compás) ---------- */
  LAB.constructor = {
    title: 'Constructor de triángulos', topic: 'triangulos',
    desc: 'Elige los tres lados. Mira cómo se cruzan los arcos del compás, si el triángulo existe, cómo se clasifica y cuánto suman sus ángulos.',
    mount(el) {
      const st = { a: 7, b: 5, c: 4 };
      el.innerHTML = `<div class="lab-ctrl">${stepper('a', 'Lado AB', st.a, 'cm')}${stepper('b', 'Lado AC', st.b, 'cm')}${stepper('c', 'Lado BC', st.c, 'cm')}</div>
        <div class="tri-lab"><svg viewBox="0 0 320 210" id="kSvg" role="img" aria-label="construcción del triángulo"></svg></div><p class="lab-note" id="kN"></p>`;
      function draw() {
        const AB = st.a, AC = st.b, BC = st.c; const sc = 260 / Math.max(AB, AC + 0.01, BC + 0.01, 8) * 0.9;
        const Ax = 30, Ay = 180, Bx = Ax + AB * sc, By = Ay;
        let g = `<line x1="${Ax}" y1="${Ay}" x2="${Bx}" y2="${By}" class="fig-l"/><text x="${Ax - 6}" y="${Ay + 16}" class="fig-t">A</text><text x="${Bx + 6}" y="${By + 16}" class="fig-t">B</text>`;
        g += `<path d="M${Ax + AC * sc} ${Ay} A${AC * sc} ${AC * sc} 0 0 0 ${Ax + AC * sc * Math.cos(2.6)} ${Ay - AC * sc * Math.sin(2.6)}" class="arc-a"/>`;
        g += `<path d="M${Bx - BC * sc} ${By} A${BC * sc} ${BC * sc} 0 0 1 ${Bx - BC * sc * Math.cos(2.6)} ${By - BC * sc * Math.sin(2.6)}" class="arc-b"/>`;
        const mx = Math.max(AB, AC, BC), sum = AB + AC + BC - mx; const exists = mx < sum;
        let note;
        if (exists) {
          const x = (AC * AC - BC * BC + AB * AB) / (2 * AB); const y = Math.sqrt(Math.max(0, AC * AC - x * x));
          const Cx = Ax + x * sc, Cy = Ay - y * sc;
          g += `<path d="M${Ax} ${Ay} L${Bx} ${By} L${Cx} ${Cy} Z" class="fig-s"/><circle cx="${Cx}" cy="${Cy}" r="4" class="fig-p"/><text x="${Cx}" y="${Cy - 8}" class="fig-t">C</text>`;
          const ang = (o, p, q) => Math.acos((p * p + q * q - o * o) / (2 * p * q)) * 180 / Math.PI; // ángulo opuesto a o
          const A = ang(BC, AB, AC), B = ang(AC, AB, BC), C = 180 - A - B; const R = [A, B, C].map((x) => Gen.round(x, 1));
          const sides = new Set([AB, AC, BC]).size; const porL = sides === 1 ? 'equilátero' : sides === 2 ? 'isósceles' : 'escaleno';
          const big = Math.max(...R); const porA = Math.abs(big - 90) < 0.05 ? 'rectángulo' : big > 90 ? 'obtusángulo' : 'acutángulo';
          note = `Los arcos se cruzan en C: <b>el triángulo existe</b> (${mx} &lt; ${sum}). Es <b>${porL}</b> y <b>${porA}</b>.<br>Ángulos: A ≈ ${f(R[0])}°, B ≈ ${f(R[1])}°, C ≈ ${f(R[2])}° → suman <b>${f(Gen.round(R[0] + R[1] + R[2], 0))}°</b>.`;
        } else note = `Los arcos <b>no se cruzan</b>: el lado mayor (${mx}) ${mx === sum ? 'es igual a' : 'es mayor que'} la suma de los otros dos (${sum}). <b>El triángulo no existe.</b>`;
        el.querySelector('#kSvg').innerHTML = g; el.querySelector('#kN').innerHTML = note;
      }
      bind(el, st, { a: [1, 15], b: [1, 15], c: [1, 15] }, {}, draw); draw();
    }
  };

  global.Brujula.addLabs('mat', LAB);
})(window);
