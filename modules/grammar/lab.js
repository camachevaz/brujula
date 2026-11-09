/* Brújula · Grammar — laboratorio */
(function (global) {
  'use strict';
  const K = global.GraKit; const { V } = K;
  const LAB = {};
  const s = (x) => `<span class="g-s">${x}</span>`, a = (x) => `<span class="g-a">${x}</span>`, v = (x) => `<span class="g-v">${x}</span>`;
  const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);

  /* ---------- Arma la oración ---------- */
  const SUBJS = [['I', 'i'], ['You', 'pl'], ['He', '3'], ['She', '3'], ['It', '3'], ['We', 'pl'], ['They', 'pl'], ['Carmen', '3'], ['My friends', 'pl']];
  const VERBS = [['play', 'football'], ['watch', 'TV'], ['study', 'English'], ['go', 'to school'], ['eat', 'lunch'], ['swim', 'in the pool'], ['dance', 'at the party'], ['write', 'a song'], ['know', 'the answer'], ['like', 'pizza']];
  const STATIVE = ['know', 'like'];
  const TENSES = [['ps', 'Present simple'], ['pc', 'Present continuous'], ['fut', 'Going to'], ['past', 'Past simple'], ['pastc', 'Past continuous']];
  function build(st) {
    const [w, g] = SUBJS[st.s]; const S = { w, g }; const [b, comp] = VERBS[st.v]; const vb = V[b];
    const sl = ['You', 'He', 'She', 'It', 'We', 'They'].includes(w) ? w.toLowerCase() : w;
    const beP = K.be(S), was = K.wasW(S), d = K.doW(S);
    const negBe = S.g === 'i' ? 'am not' : S.g === '3' ? "isn't" : "aren't";
    let out = '', note = '';
    const T = st.t, F = st.f;
    if (T === 'ps') {
      if (F === '+') { out = `${s(w)} ${v(K.presS(S, vb))} ${comp}.`; note = S.g === '3' ? `${w} es del equipo he / she / it → el verbo lleva -s: ${K.sRule(vb)}` : `${w} es del equipo I / you / we / they → verbo en forma base.`; }
      if (F === '-') { out = `${s(w)} ${a(K.dont(S))} ${v(vb.b)} ${comp}.`; note = `${w} → ${K.dont(S)}. El verbo regresa a su forma base (${vb.b}).`; }
      if (F === '?') { out = `${a(cap(d))} ${s(sl)} ${v(vb.b)} ${comp}?`; note = `${w} → ${cap(d)} al principio; el verbo en forma base.`; }
    }
    if (T === 'pc') {
      if (F === '+') out = `${s(w)} ${a(beP)} ${v(vb.ing)} ${comp}.`;
      if (F === '-') out = `${s(w)} ${a(negBe)} ${v(vb.ing)} ${comp}.`;
      if (F === '?') out = `${a(cap(beP))} ${s(sl)} ${v(vb.ing)} ${comp}?`;
      note = `${w} → ${beP}. ${K.ingRule(vb)} Sin do / does.`;
    }
    if (T === 'fut') {
      if (F === '+') out = `${s(w)} ${a(beP)} going to ${v(vb.b)} ${comp}.`;
      if (F === '-') out = `${s(w)} ${a(negBe)} going to ${v(vb.b)} ${comp}.`;
      if (F === '?') out = `${a(cap(beP))} ${s(sl)} going to ${v(vb.b)} ${comp}?`;
      note = `${w} → ${beP} + going to + verbo base (${vb.b}).`;
    }
    if (T === 'past') {
      if (F === '+') { out = `${s(w)} ${v(vb.past)} ${comp}.`; note = `Todos los sujetos usan el pasado: ${K.edRule(vb)}`; }
      if (F === '-') { out = `${s(w)} ${a("didn't")} ${v(vb.b)} ${comp}.`; note = `didn't + verbo base para todos (no didn't ${vb.past}).`; }
      if (F === '?') { out = `${a('Did')} ${s(sl)} ${v(vb.b)} ${comp}?`; note = 'Did al principio + verbo base, para todos los sujetos.'; }
    }
    if (T === 'pastc') {
      if (F === '+') out = `${s(w)} ${a(was)} ${v(vb.ing)} ${comp}.`;
      if (F === '-') out = `${s(w)} ${a(was + "n't")} ${v(vb.ing)} ${comp}.`;
      if (F === '?') out = `${a(cap(was))} ${s(sl)} ${v(vb.ing)} ${comp}?`;
      note = `${w} → ${was} (I, he, she, it → was; you, we, they → were) + -ing.`;
    }
    const warn = STATIVE.includes(b) && (T === 'pc' || T === 'pastc') ? `<p class="fb bad" style="margin-top:.5rem"><b>Ojo:</b> <i>${b}</i> es un non-action verb. Esta oración suena mal en inglés; con ${b} usa present simple o past simple.</p>` : '';
    return { out, note, warn };
  }
  LAB.g_builder = {
    title: 'Arma la oración', topic: 'g_ps',
    desc: 'Elige sujeto, tiempo, forma y verbo. Mira qué piezas cambian y cuáles se quedan.',
    mount(el) {
      const st = { s: 3, t: 'ps', f: '+', v: 1 };
      el.innerHTML = `<div class="gb-sel">
        <label>Sujeto<select id="gbS">${SUBJS.map(([w], i) => `<option value="${i}">${w}</option>`).join('')}</select></label>
        <label>Verbo<select id="gbV">${VERBS.map(([b], i) => `<option value="${i}">${b}</option>`).join('')}</select></label></div>
        <div class="seg" role="group" aria-label="tiempo" id="gbT">${TENSES.map(([k, n]) => `<button type="button" data-t="${k}">${n}</button>`).join('')}</div>
        <div class="seg mt" role="group" aria-label="forma" id="gbF"><button type="button" data-f="+">Afirmativo</button><button type="button" data-f="-">Negativo</button><button type="button" data-f="?">Pregunta</button></div>
        <p class="gb-out en" id="gbOut" lang="en" aria-live="polite"></p><p class="small muted">Colores: ${s('sujeto')} · ${a('auxiliar')} · ${v('verbo')}</p><p class="lab-note" id="gbNote"></p><div id="gbWarn"></div>`;
      const $ = (q) => el.querySelector(q);
      $('#gbS').value = st.s; $('#gbV').value = st.v;
      function draw() {
        el.querySelectorAll('[data-t]').forEach((b) => b.classList.toggle('on', b.dataset.t === st.t));
        el.querySelectorAll('[data-f]').forEach((b) => b.classList.toggle('on', b.dataset.f === st.f));
        const r = build(st); $('#gbOut').innerHTML = r.out; $('#gbNote').innerHTML = r.note; $('#gbWarn').innerHTML = r.warn;
      }
      $('#gbS').addEventListener('change', (e) => { st.s = Number(e.target.value); draw(); });
      $('#gbV').addEventListener('change', (e) => { st.v = Number(e.target.value); draw(); });
      el.querySelectorAll('[data-t]').forEach((b) => b.addEventListener('click', () => { st.t = b.dataset.t; draw(); }));
      el.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => { st.f = b.dataset.f; draw(); }));
      draw();
    }
  };

  /* ---------- Línea del tiempo ---------- */
  const TL = {
    past: { on: 'past', name: 'Past simple', f: 'V2 (played, went)', sig: 'yesterday, last week, two days ago', ex: ['She <b>played</b> tennis yesterday.', 'We <b>went</b> to the park last Saturday.'], bar: '<span class="mono">──●──────│──────────</span><br><span class="small muted">un punto: algo que empezó y terminó</span>' },
    pastc: { on: 'past', name: 'Past continuous', f: 'was / were + -ing', sig: 'at 8 o\'clock last night, when, while', ex: ['I <b>was watching</b> TV when the phone <b>rang</b>.', 'We <b>were singing</b> while they <b>were dancing</b>.'], bar: '<span class="mono">═════⚡═══│──────────</span><br><span class="small muted">una línea larga en el pasado; el rayo es la acción corta que la interrumpe</span>' },
    ps: { on: 'now', name: 'Present simple', f: 'verbo (+s con he / she / it)', sig: 'every day, always, usually, on Thursdays', ex: ['I <b>read</b> a book every night.', 'Water <b>boils</b> at 100 degrees Celsius.'], bar: '<span class="mono">─●───●───●│●───●───●</span><br><span class="small muted">algo que se repite: antes, ahora y después</span>' },
    pc: { on: 'now', name: 'Present continuous', f: 'am / is / are + -ing', sig: 'now, right now, at the moment, today, Look!', ex: ['She <b>is watching</b> TV right now.', 'I <b>am taking</b> a yoga class this week.'], bar: '<span class="mono">─────────═│═─────────</span><br><span class="small muted">está pasando justo ahora (o en estos días)</span>' },
    fut: { on: 'future', name: 'Going to', f: 'am / is / are + going to + verbo base', sig: 'tomorrow, next week, tonight, Look at the clouds…', ex: ['I <b>am going to watch</b> TV tonight.', 'Look at the clouds, it\'s <b>going to rain</b>.'], bar: '<span class="mono">──────────│─────●────</span><br><span class="small muted">un plan o algo que se ve venir</span>' }
  };
  LAB.g_timeline = {
    title: 'Línea del tiempo', topic: 'g_mix',
    desc: 'Past · Now · Future, como en tus apuntes. Toca un tiempo y mira dónde cae, su fórmula y sus palabras clave.',
    mount(el) {
      let k = 'ps';
      el.innerHTML = `<div class="seg" role="group" aria-label="tiempo">${Object.entries(TL).map(([id, t]) => `<button type="button" data-k="${id}">${t.name}</button>`).join('')}</div><div id="tlBox"></div>`;
      function draw() {
        const t = TL[k];
        el.querySelectorAll('[data-k]').forEach((b) => b.classList.toggle('on', b.dataset.k === k));
        el.querySelector('#tlBox').innerHTML = `<div class="tl"><div class="tl-line"></div>${[['past', 'Past'], ['now', 'Now'], ['future', 'Future']].map(([id, n]) => `<span class="${id === t.on ? 'on' : ''}"><b>${n}</b></span>`).join('')}</div>
          <p class="lab-expr" style="text-align:center">${t.bar}</p>
          <p><b>Fórmula:</b> ${t.f}</p><p><b>Palabras clave:</b> <span class="en">${t.sig}</span></p>
          <div class="lab-note">${t.ex.map((e) => `<p class="en" lang="en">${e}</p>`).join('')}</div>`;
      }
      el.querySelectorAll('[data-k]').forEach((b) => b.addEventListener('click', () => { k = b.dataset.k; draw(); }));
      draw();
    }
  };

  global.Brujula.addLabs('gra', LAB);
})(window);
