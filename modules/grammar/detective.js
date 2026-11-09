/* Brújula · Grammar — Detective de errores (basado en los errores más comunes y en los de sus apuntes) */
(function (global) {
  'use strict';
  const { pick } = global.Kit;
  const K = global.GraKit; const { V, be, wasW, frame, actFrame } = K;
  const en = (t) => '<span class="en">' + t + '</span>';
  const he3 = () => pick([{ w: 'She', g: '3' }, { w: 'He', g: '3' }, { w: 'Carmen', g: '3' }, { w: 'My sister', g: '3' }, { w: 'Mike', g: '3' }]);
  const pl = () => pick([{ w: 'They', g: 'pl' }, { w: 'We', g: 'pl' }, { w: 'My friends', g: 'pl' }, { w: 'You', g: 'pl' }]);
  const D = {};

  D.G_BASE = () => {
    const S = he3(); const f = actFrame();
    return { topic: 'g_ps', err: 'G_BASE', prompt: 'Pasar a negativo: ' + en(`${S.w} ${f.v.s} ${f.comp}.`), wrong: 2,
      steps: [`Sujeto: ${S.w} → equipo he / she / it`, 'Negativo: ' + en("doesn't"), 'Verbo: ' + en(f.v.s), 'Resultado: ' + en(`${S.w} doesn't ${f.v.s} ${f.comp}.`)],
      fix: `La -s ya está en doe<b>s</b>n't; el verbo va en forma base: ${en(`${S.w} doesn't ${f.v.b} ${f.comp}.`)}` };
  };
  D.G_DO = () => {
    const S = pl(); const f = actFrame();
    return { topic: 'g_ps', err: 'G_DO', prompt: 'Pasar a negativo: ' + en(`${S.w} ${f.v.b} ${f.comp}.`), wrong: 0,
      steps: [`Sujeto: ${S.w} → equipo he / she / it`, 'Negativo: ' + en("doesn't"), 'Verbo en forma base: ' + en(f.v.b), 'Resultado: ' + en(`${S.w} doesn't ${f.v.b} ${f.comp}.`)],
      fix: `${S.w} es del equipo I / you / we / they → ${en("don't")}: ${en(`${S.w} don't ${f.v.b} ${f.comp}.`)}` };
  };
  D.G_S3 = () => {
    const S = he3(); const f = actFrame();
    return { topic: 'g_ps', err: 'G_S3', prompt: 'Completa en present simple: ' + en(`${S.w} ___ (${f.v.b}) ${f.comp} every day.`), wrong: 1,
      steps: [`Sujeto: ${S.w} → equipo he / she / it`, 'Afirmativo: el verbo va en forma base', 'Resultado: ' + en(`${S.w} ${f.v.b} ${f.comp} every day.`)],
      fix: `En afirmativo, he / she / it lleva -s: ${en(`${S.w} ${f.v.s} ${f.comp} every day.`)} La forma base es para negativo y pregunta.` };
  };
  D.G_CONTR = () => {
    const S = he3(); const f = actFrame();
    return { topic: 'g_ps', err: 'G_CONTR', prompt: 'Pasar a negativo: ' + en(`${S.w} ${f.v.s} ${f.comp}.`), wrong: 2,
      steps: [`Sujeto: ${S.w} → ${en('does')}`, 'Negativo: ' + en('does not') + ' + forma base', 'Contracción: ' + en("doe'snt " + f.v.b), 'Resultado: ' + en(`${S.w} doe'snt ${f.v.b} ${f.comp}.`)],
      fix: `El apóstrofo va donde estaba la o de not: does n<b>o</b>t → ${en("doesn't")}.` };
  };
  D.G_AUX_BE = () => {
    const S = he3(); const f = actFrame();
    return { topic: 'g_pc', err: 'G_AUX_BE', prompt: 'Pasar a negativo: ' + en(`${S.w} is ${f.v.ing} ${f.comp} right now.`), wrong: 1,
      steps: ['Pista: right now → present continuous', 'Negativo: ' + en("doesn't"), 'Verbo con -ing: ' + en(f.v.ing), 'Resultado: ' + en(`${S.w} doesn't ${f.v.ing} ${f.comp} right now.`)],
      fix: `En present continuous el negativo va con to be: ${en(`${S.w} isn't ${f.v.ing} ${f.comp} right now.`)}` };
  };
  D.G_STATIVE = () => {
    const [b, comp] = pick([['know', 'the answer'], ['need', 'help'], ['like', 'this song'], ['want', 'a pizza'], ['understand', 'the lesson']]); const S = he3();
    return { topic: 'g_stat', err: 'G_STATIVE', prompt: 'Completa: ' + en(`${S.w} ___ (${b}) ${comp} now.`), wrong: 1,
      steps: ['Pista: now', 'Tiempo: present continuous (is + -ing)', 'Resultado: ' + en(`${S.w} is ${V[b].ing} ${comp} now.`)],
      fix: `${b} es un non-action verb: no lleva -ing aunque diga now → ${en(`${S.w} ${V[b].s} ${comp} now.`)}` };
  };
  D.G_GOING = () => {
    const S = he3(); const f = actFrame();
    return { topic: 'g_fut', err: 'G_GOING', prompt: 'Completa con going to: ' + en(`${S.w} ___ (${f.v.b}) ${f.comp} tomorrow.`), wrong: 2,
      steps: ['Pista: tomorrow → going to', `Auxiliar: ${S.w} → ${en('is')}`, 'Verbo: ' + en(f.v.s), 'Resultado: ' + en(`${S.w} is going to ${f.v.s} ${f.comp} tomorrow.`)],
      fix: `Después de going to va la forma base: ${en(`${S.w} is going to ${f.v.b} ${f.comp} tomorrow.`)}` };
  };
  D.G_NOBE = () => {
    const S = pl(); const f = actFrame();
    return { topic: 'g_fut', err: 'G_NOBE', prompt: 'Completa con going to: ' + en(`${S.w} ___ (${f.v.b}) ${f.comp} next week.`), wrong: 1,
      steps: ['Pista: next week → going to', 'Fórmula: sujeto + going to + verbo base', 'Resultado: ' + en(`${S.w} going to ${f.v.b} ${f.comp} next week.`)],
      fix: `Falta el verbo to be: ${en(`${S.w} ${be(S)} going to ${f.v.b} ${f.comp} next week.`)}` };
  };
  D.G_IRREG = () => {
    const S = pick([{ w: 'We', g: 'pl' }, { w: 'I', g: 'i' }, { w: 'My parents', g: 'pl' }]); const [b, comp] = pick([['go', 'to the park'], ['eat', 'tacos'], ['buy', 'new shoes'], ['see', 'a movie'], ['write', 'a letter'], ['swim', 'in the pool']]);
    return { topic: 'g_past', err: 'G_IRREG', prompt: 'Completa en past simple: ' + en(`${S.w} ___ (${b}) ${comp} yesterday.`), wrong: 2,
      steps: ['Pista: yesterday → past simple', 'Afirmativo: verbo en pasado (V2)', `Pasado de ${b}: ${en(b + 'ed')}`, 'Resultado: ' + en(`${S.w} ${b}ed ${comp} yesterday.`)],
      fix: `${b} es irregular: ${en(b + ' → ' + V[b].past)} → ${en(`${S.w} ${V[b].past} ${comp} yesterday.`)}` };
  };
  D.G_BASE2 = () => {
    const S = he3(); const [b, comp] = pick([['go', 'to school'], ['eat', 'breakfast'], ['see', 'the new movie'], ['do', 'the homework'], ['buy', 'a ticket']]);
    return { topic: 'g_past', err: 'G_BASE', prompt: 'Pasar a negativo: ' + en(`${S.w} ${V[b].past} ${comp} last night.`), wrong: 2,
      steps: ['Pista: last night → past simple', 'Negativo: ' + en("didn't"), 'Verbo: ' + en(V[b].past), 'Resultado: ' + en(`${S.w} didn't ${V[b].past} ${comp} last night.`)],
      fix: `El pasado ya está en didn't; el verbo regresa a su forma base: ${en(`${S.w} didn't ${b} ${comp} last night.`)}` };
  };
  D.G_DIDNT = () => {
    const S = pick([{ w: 'you', g: 'pl' }, { w: 'they', g: 'pl' }]); const [b, comp] = pick([['go', 'to the party'], ['watch', 'the match'], ['play', 'football'], ['finish', 'the project']]);
    const vb = V[b] ? V[b].b : b;
    return { topic: 'g_past', err: 'G_DIDNT', prompt: 'Haz la pregunta: ' + en(`${S.w.charAt(0).toUpperCase() + S.w.slice(1)} ${V[b] ? V[b].past : b + 'ed'} ${comp} last night.`), wrong: 1,
      steps: ['Pista: last night → past simple', 'Pregunta: ' + en('Do') + ' al principio', 'Verbo en forma base: ' + en(vb), 'Resultado: ' + en(`Do ${S.w} ${vb} ${comp} last night?`)],
      fix: `En pasado la pregunta es con Did, para todos: ${en(`Did ${S.w} ${vb} ${comp} last night?`)}` };
  };
  D.G_BE = () => {
    const S = pl(); const f = actFrame();
    return { topic: 'g_pastc', err: 'G_BE', prompt: 'Completa en past continuous: ' + en(`${S.w} ___ (${f.v.b}) ${f.comp} at 8 o'clock last night.`), wrong: 1,
      steps: ["Pista: at 8 o'clock last night → past continuous", `Auxiliar: ${S.w} → ${en('was')}`, 'Verbo con -ing: ' + en(f.v.ing), 'Resultado: ' + en(`${S.w} was ${f.v.ing} ${f.comp} at 8 o'clock last night.`)],
      fix: `${S.w} es del equipo you / we / they → ${en('were')}: ${en(`${S.w} were ${f.v.ing} ${f.comp}…`)}` };
  };
  D.G_WHEN = () => {
    const S = pick([{ w: 'I', g: 'i' }, { w: 'She', g: '3' }]); const f = actFrame(); const [s2, b2, tail] = pick([['the phone', 'ring', ''], ['my mom', 'call', ''], ['the lights', 'go', ' out'], ['my friend', 'arrive', '']]);
    return { topic: 'g_pastc', err: 'G_WHEN', prompt: 'Completa: ' + en(`${S.w} ___ (${f.v.b}) ${f.comp} when ${s2} ___ (${b2})${tail}.`), wrong: 0,
      steps: [`Acción larga (en progreso): ${en(f.v.past)}`, `Acción corta (interrumpe): ${en((s2 === 'the lights' ? 'were ' : 'was ') + V[b2].ing)}`, 'Resultado: ' + en(`${S.w} ${f.v.past} ${f.comp} when ${s2} ${s2 === 'the lights' ? 'were' : 'was'} ${V[b2].ing}${tail}.`)],
      fix: `Al revés: la larga va en past continuous y la corta en past simple → ${en(`${S.w} ${wasW(S)} ${f.v.ing} ${f.comp} when ${s2} ${V[b2].past}${tail}.`)}` };
  };
  D.G_TENSE = () => {
    const { S, v, comp } = frame(); const sig = pick(['Look!', 'Listen!']);
    return { topic: 'g_mix', err: 'G_TENSE', prompt: 'Completa: ' + en(`${sig} ${S.w} ___ (${v.b}) ${comp}.`), wrong: 0,
      steps: [`Pista: ${sig} → algo que pasa siempre (rutina)`, 'Tiempo: present simple', 'Resultado: ' + en(`${sig} ${S.w} ${K.presS(S, v)} ${comp}.`)],
      fix: `${sig} significa que está pasando <b>ahora</b> → present continuous: ${en(`${sig} ${S.w} ${be(S)} ${v.ing} ${comp}.`)}` };
  };

  const ERRKEY = (k) => k.replace(/\d+$/, '');
  function make(errCounts) {
    const keys = Object.keys(D);
    const w = keys.map((k) => 1 + 2 * Math.min(4, (errCounts && errCounts[ERRKEY(k)]) || 0));
    let r = Math.random() * w.reduce((x, y) => x + y, 0), k = keys[keys.length - 1];
    for (let i = 0; i < keys.length; i++) { r -= w[i]; if (r <= 0) { k = keys[i]; break; } }
    const it = D[k](); it.sentence = true; it.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); return it;
  }
  global.Brujula.subject('gra', { detective: { make, kinds: Object.keys(D), D } });
})(window);
