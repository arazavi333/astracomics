// ═════ Astra Comics v3 · kit 2: more cast, creatures, story props, quote karaoke, beat scaffold ═════
Object.assign(LOOKS, {
  cherry: { skin: '#F2F0EA', hair: 'swept', hairColor: 'black', top: 'collar', topColor: '#E9E9EE', glasses: true, glassesStyle: 'round', glassesW: 6, face: 'adult' },
  moray: { skin: '#F2F0EA', hair: 'wavy', hairColor: 'darkbrown', top: 'collar', topColor: '#D9D9DF', face: 'adult', slim: true },
  listener: { skin: '#F2F0EA', hair: 'curtain', hairColor: 'black', top: 'tee', topColor: '#2C2C33', face: 'young', accessories: ['headphones'] },
  simons: { skin: '#F2F0EA', hair: 'buzz', hairColor: 'darkbrown', top: 'collar', topColor: '#E9E9EE', glasses: true, glassesStyle: 'square', glassesW: 6, beard: 'light' },
  strangerA: { skin: '#F2F0EA', hair: 'messy', hairColor: 'black', top: 'overshirt', topColor: '#55555E', innerColor: '#F5F5F0', face: 'adult', beard: 'stubble' },
  strangerB: { skin: '#F2F0EA', hair: 'swept', hairColor: 'grey', top: 'collar', topColor: '#2C2C33', face: 'adult', glasses: true, glassesStyle: 'square', glassesW: 5 },
  walker: { skin: '#F2F0EA', hair: 'ponytail', hairColor: 'black', top: 'hoodie', topColor: '#3A3A42', face: 'young', lashes: true },
  epictetus: { skin: '#F2F0EA', hair: 'curly', hairColor: 'grey', beard: 'full', beardColor: 'grey', top: 'tee', topColor: '#E9E9EE', face: 'adult' },
  seneca: { skin: '#F2F0EA', hair: 'buzz', hairColor: 'grey', beard: 'stubble', beardColor: 'grey', top: 'tee', topColor: '#E9E9EE', face: 'adult', slim: true },
  worker: { skin: '#F2F0EA', hair: 'fringe', hairColor: 'black', top: 'overshirt', topColor: '#3A3A42', innerColor: '#F5F5F0', face: 'young' },
  father: { skin: '#F2F0EA', hair: 'swept', hairColor: 'white', beard: 'full', beardColor: 'white', top: 'collar', topColor: '#55555E', face: 'adult' },
  son1: { skin: '#F2F0EA', hair: 'crop', hairColor: 'black', top: 'tee', topColor: '#2C2C33', face: 'young' },
  son2: { skin: '#F2F0EA', hair: 'messy', hairColor: 'darkbrown', top: 'hoodie', topColor: '#3A3A42', face: 'young' },
  son3: { skin: '#F2F0EA', hair: 'curly', hairColor: 'black', top: 'overshirt', topColor: '#45454D', innerColor: '#F5F5F0', face: 'young' },
});
// ── scaffold: beats keyed on word indices; scenes cut 0.1 s before their first word
function beats(list) {   // list: [[key, firstWordIndex, draw(T,K,t,b)]]
  const S = list.map(([k, i]) => [k, i === 0 ? 0 : WT(i) - 0.14]);
  TIMELINE = () => S;
  list.forEach(([k, i, fn], n) => { SC[k] = { noChrome: true, draw: (T, K, t) => fn(T, K, t, { s0: S[n][1], s1: n + 1 < S.length ? S[n + 1][1] : DUR + 1 }) }; if (n) cue(S[n][1] - 0.1, 'whoosh', -8); });
}
// ── quote karaoke: the verbatim passage, each word turns gold as it is spoken (words i0..i1)
function quoteCard(T, K, x, y, w, i0, i1, t, o = {}) {
  const size = o.size ?? 62, lh = size * 1.18, f = { font: BANG, size }, sp = size * 0.28; const L = [[]]; let cx = 0;
  for (let i = i0; i <= i1; i++) { const s = WORDS[i].w.toUpperCase().replace(/[“”"]/g, ''), wd = measure(K, s, f); if (cx > 0 && cx + wd > w - 80) { L.push([]); cx = 0; } L[L.length - 1].push({ i, s, wd }); cx += wd + sp; }
  const h = L.length * lh + 150;
  X([T, K], x, y, popScale(t, o.t0 ?? 0, { frames: 5, from: 0.7 }), o.rot ?? -1, () => {
    tone(T, -w / 2 + 16, -h / 2 + 18, w, h, 0.65); fillRR(K, -w / 2, -h / 2, w, h, 16, AC.white); strokeRR(K, -w / 2, -h / 2, w, h, 16, AC.ink, 9);
    text(K, '“', -w / 2 + 50, -h / 2 + 110, { font: BANG, size: 160, color: AC.gold, slw: 10, stroke: AC.ink });
    L.forEach((ln, li) => { const tw = ln.reduce((a, q) => a + q.wd, 0) + sp * (ln.length - 1); let px = -tw / 2;
      for (const q of ln) { const on = t >= WORDS[q.i].s - 0.05; text(K, q.s, px + q.wd / 2, -h / 2 + 105 + li * lh, { ...f, color: on ? AC.ink : '#B9B9C0' });
        if (on && t < WORDS[q.i].e + 0.1) { K.save(); K.globalAlpha = 0.35; fillRR(K, px - 6, -h / 2 + 105 + li * lh - size * 0.8, q.wd + 12, size, 8, AC.gold); K.restore(); }
        px += q.wd + sp; } });
    if (o.credit) { const cw = measure(K, o.credit, { font: BANG, size: 40 }) + 60; X([K], w / 2 - cw / 2 - 10, h / 2 - 8, 1, -2, () => { fillRR(K, -cw / 2, -32, cw, 64, 32, AC.gold); strokeRR(K, -cw / 2, -32, cw, 64, 32, AC.ink, 6); text(K, o.credit, 0, 15, { font: BANG, size: 40, color: AC.ink, ls: 1 }); }); }
  });
}
// ── creatures and props (ink + white/grey/gold only)
function dog(K, x, y, s, t, o = {}) {   // side view, facing right; o.walk 0..1, o.meat true/false, o.open (jaw), o.look (-1 down .. 1 up), o.sad
  const wk = (o.walk ?? 0) * Math.sin(t * 11), tail = Math.sin(t * (o.sad ? 2 : 9)) * (o.sad ? 6 : 22);
  X([K], x, y, s * (o.flip ? -1 : 1), 0, () => {
    K.save(); K.lineJoin = 'round'; K.lineCap = 'round'; const ink = (w) => { K.lineWidth = w; K.strokeStyle = AC.ink; K.stroke(); };
    [[-70, 1], [-40, -1], [60, -1], [90, 1]].forEach(([lx, ph]) => { K.beginPath(); K.moveTo(lx, 30); K.lineTo(lx + wk * 18 * ph, 120); ink(26); K.beginPath(); K.moveTo(lx, 30); K.lineTo(lx + wk * 18 * ph, 120); K.lineWidth = 14; K.strokeStyle = AC.white; K.stroke(); });
    X([K], -120, -10, 1, (o.sad ? 40 : -30) + tail, () => { K.beginPath(); K.moveTo(0, 0); K.quadraticCurveTo(-40, -20, -60, -70); ink(24); K.beginPath(); K.moveTo(0, 0); K.quadraticCurveTo(-40, -20, -60, -70); K.lineWidth = 12; K.strokeStyle = AC.white; K.stroke(); });
    K.beginPath(); K.ellipse(0, 0, 135, 62, 0, 0, TAU); K.fillStyle = AC.white; K.fill(); ink(9);
    K.beginPath(); K.ellipse(-30, -8, 40, 26, 0.2, 0, TAU); K.fillStyle = AC.lgrey; K.fill();   // a grey patch
    X([K], 125, -55 - (o.look ?? 0) * 25, 1, (o.look ?? 0) * -25, () => {
      K.beginPath(); K.ellipse(0, 0, 70, 58, 0, 0, TAU); K.fillStyle = AC.white; K.fill(); ink(9);
      K.beginPath(); K.ellipse(68, 18, 48, 30, 0.1, 0, TAU); K.fillStyle = AC.white; K.fill(); ink(8);          // snout
      circle(K, 108, 8, 12, AC.ink);                                                                         // nose
      const blink = (Math.floor(t * 30) % 97) < 3; if (blink) line(K, 10, -14, 34, -14, AC.ink, 6); else { circle(K, 22, -14, 10, AC.ink); circle(K, 25, -17, 3, AC.white); }
      if (o.sad) line(K, 4, -38, 36, -30, AC.ink, 5);
      K.beginPath(); K.moveTo(-30, -40); K.quadraticCurveTo(-70, 0, -46, 52); K.quadraticCurveTo(-24, 10, -14, -34); K.closePath(); K.fillStyle = AC.dgrey; K.fill(); ink(8);   // ear
      const jaw = o.open ?? 0; K.beginPath(); K.moveTo(40, 40); K.quadraticCurveTo(80, 52 + jaw * 30, 112, 34 + jaw * 26); ink(7);
      if (o.meat) X([K], 96, 52 + jaw * 30, 1, 8, () => meat(K, 0, 0, 0.8, o.meatGold));
    });
    K.restore();
  });
}
function meat(K, x, y, s, gold) { X([K], x, y, s, 0, () => { K.save(); K.beginPath(); K.ellipse(0, 0, 62, 40, -0.2, 0, TAU); K.fillStyle = gold ? AC.gold : AC.lgrey; K.fill(); K.lineWidth = 8; K.strokeStyle = AC.ink; K.stroke();
  K.beginPath(); K.ellipse(-8, -4, 26, 14, -0.2, 0, TAU); K.fillStyle = AC.white; K.fill(); K.lineWidth = 5; K.stroke(); line(K, 44, -20, 82, -44, AC.ink, 16); line(K, 44, -20, 82, -44, AC.white, 8); circle(K, 86, -48, 12, AC.white, AC.ink, 5); K.restore(); }); }
function bridgeRiver(T, K, w, h, yb, t, o = {}) {   // a plank bridge at yb over a river below
  tone(T, 0, yb + 40, w, h - yb - 40, 0.5); for (let i = 0; i < 6; i++) { const yy = yb + 120 + i * 70; K.save(); K.globalAlpha = 0.6; K.beginPath(); for (let x = 0; x <= w; x += 20) K.lineTo(x, yy + Math.sin(x * 0.02 + t * 2 + i) * 8); K.lineWidth = 4; K.strokeStyle = AC.lgrey; K.stroke(); K.restore(); }
  for (let x = -20; x < w + 20; x += 70) { fillRR(K, x, yb, 64, 30, 4, AC.white); strokeRR(K, x, yb, 64, 30, 4, AC.ink, 6); }
  line(K, 0, yb - 70, w, yb - 70, AC.ink, 14); line(K, 0, yb - 70, w, yb - 70, AC.lgrey, 6); for (let x = 30; x < w; x += 200) { line(K, x, yb - 70, x, yb, AC.ink, 14); line(K, x, yb - 70, x, yb, AC.lgrey, 6); }
}
function stick(K, x, y, len, rot, o = {}) { X([K], x, y, 1, rot, () => { const brk = o.brk ?? 0;
  if (brk <= 0) { line(K, -len / 2, 0, len / 2, 0, AC.ink, 24); line(K, -len / 2, 0, len / 2, 0, o.gold ? AC.gold : '#BDB6A8', 12); }
  else { const a = brk * 35; [[-1, -a], [1, a]].forEach(([sd, an]) => X([K], sd * 6 * brk, 0, 1, an, () => { line(K, 0, 0, sd * len / 2, 0, AC.ink, 24); line(K, 0, 0, sd * len / 2, 0, '#BDB6A8', 12); }));
    if (brk < 0.6) actionLines(K, 0, 0, 30, 90, brk, 0, { n: 10, life: 0.6 }); } }); }
function bundle(K, x, y, n, t, o = {}) { const sq = o.squeeze ?? 0;
  for (let i = 0; i < n; i++) stick(K, x + (Math.sin(i * 2.1) * 6), y - (n / 2 - i) * 20 * (1 - sq * 0.2), o.len ?? 520, (o.rot ?? 0) + Math.sin(i * 1.7) * 2 + (o.bend ?? 0) * Math.sin(t * 40 + i) * 0.6);
  if (o.tied !== false) for (const dx of [-130, 130]) { fillRR(K, x + dx - 14, y - n * 11 - 10, 28, n * 22 + 20, 6, AC.gold); strokeRR(K, x + dx - 14, y - n * 11 - 10, 28, n * 22 + 20, 6, AC.ink, 5); } }
function door(K, x, y, w, h, t) { X([K], x, y, 1, 0, () => { fillRR(K, -w / 2, -h / 2, w, h, 6, '#D9D2C3'); strokeRR(K, -w / 2, -h / 2, w, h, 6, AC.ink, 10); strokeRR(K, -w / 2 + 40, -h / 2 + 40, w - 80, h / 2 - 70, 4, AC.ink, 5); strokeRR(K, -w / 2 + 40, 30, w - 80, h / 2 - 70, 4, AC.ink, 5); circle(K, w / 2 - 40, 10, 14, AC.gold, AC.ink, 5); }); }
function figTree(K, x, y, s, stage, t) {   // stage 0 bare .. 1 flowers .. 2 green figs .. 3 ripe gold figs
  X([K], x, y, s, Math.sin(t * 0.9) * 1.2, () => {
    K.save(); K.lineCap = 'round'; const br = (a, b, c, d, w) => { line(K, a, b, c, d, AC.ink, w + 10); line(K, a, b, c, d, '#8C8478', w); };
    br(0, 0, 0, -260, 34); br(0, -180, -150, -330, 20); br(0, -200, 160, -340, 20); br(0, -250, -40, -420, 16); br(-150, -330, -230, -390, 12); br(160, -340, 240, -400, 12);
    if (stage > 0.05) { const L = [[-230, -400], [-150, -350], [-60, -430], [20, -440], [120, -370], [240, -410], [-200, -300], [190, -320], [60, -300], [-90, -300]];
      L.forEach(([lx, ly], i) => { const g = clamp(stage * 1.3 - i * 0.04); if (g <= 0) return; X([K], lx, ly, g, i * 37, () => { K.beginPath(); K.ellipse(0, 0, 58, 36, 0, 0, TAU); K.fillStyle = '#6E6E76'; K.fill(); K.lineWidth = 6; K.strokeStyle = AC.ink; K.stroke(); line(K, -50, 0, 50, 0, AC.ink, 3); });
        if (stage > 1 && stage < 2) { const fl = clamp((stage - 1) * 2) * (1 - clamp((stage - 1.6) * 3)); if (fl > 0) circle(K, lx + 30, ly + 30, 16 * fl, AC.white, AC.ink, 4); }
        if (stage >= 1.6 && i % 2 === 0) { const r = clamp((stage - 1.6) * 2.5) * 22, ripe = stage >= 2.6; if (r > 0) { K.beginPath(); K.ellipse(lx + 20, ly + 46, r * 0.85, r, 0, 0, TAU); K.fillStyle = ripe ? AC.gold : '#B9B9C0'; K.fill(); K.lineWidth = 5; K.strokeStyle = AC.ink; K.stroke(); } } }); }
    K.restore();
  });
}
function browser(T, K, x, y, w, h, nTabs, t, o = {}) {   // a browser window with tabs; o.active index, o.close (0..1 tabs fly off), o.prog
  X([T, K], x, y, o.s ?? 1, o.rot ?? 0, () => {
    tone(T, -w / 2 + 14, -h / 2 + 16, w, h, 0.6); fillRR(K, -w / 2, -h / 2, w, h, 18, '#1B1B20'); strokeRR(K, -w / 2, -h / 2, w, h, 18, AC.white, 6);
    const tw = Math.min(150, (w - 40) / Math.max(1, nTabs));
    for (let i = 0; i < nTabs; i++) { const fly = o.close && i !== (o.active ?? 0) ? E.inBack(clamp(o.close * 1.4 - i * 0.05)) : 0; if (fly >= 1) continue;
      X([K], -w / 2 + 20 + i * tw + tw / 2, -h / 2 + 34 - fly * 600, 1, fly * (i % 2 ? 40 : -40), () => { fillRR(K, -tw / 2 + 2, -22, tw - 4, 44, 10, i === (o.active ?? 0) ? AC.white : '#3A3A42'); strokeRR(K, -tw / 2 + 2, -22, tw - 4, 44, 10, AC.ink, 4); line(K, tw / 2 - 26, -6, tw / 2 - 14, 6, i === (o.active ?? 0) ? AC.ink : AC.lgrey, 3); line(K, tw / 2 - 14, -6, tw / 2 - 26, 6, i === (o.active ?? 0) ? AC.ink : AC.lgrey, 3); }); }
    fillRR(K, -w / 2 + 16, -h / 2 + 64, w - 32, h - 80, 10, '#F5F5F0');
    for (let j = 0; j < 6; j++) fillRR(K, -w / 2 + 50, -h / 2 + 110 + j * 52, (w - 140) * (0.5 + 0.5 * hash(j + (o.seed ?? 0))), 20, 10, '#C9C9CF');
    if (o.prog !== undefined) { fillRR(K, -w / 2 + 50, h / 2 - 70, w - 100, 22, 11, '#C9C9CF'); fillRR(K, -w / 2 + 50, h / 2 - 70, (w - 100) * o.prog, 22, 11, AC.gold); strokeRR(K, -w / 2 + 50, h / 2 - 70, w - 100, 22, 11, AC.ink, 4); }
  });
}
function soundWaves(K, x, y, dir, t, n, gold, a = 1) { for (let i = 0; i < n; i++) { const u = (t * 1.2 + i / n) % 1; K.save(); K.globalAlpha = a * Math.sin(u * Math.PI); K.lineWidth = 10; K.lineCap = 'round'; K.strokeStyle = gold ? AC.gold : AC.lgrey;
  K.beginPath(); K.arc(x, y, 40 + u * 170, dir - 0.6, dir + 0.6); K.stroke(); K.restore(); } }
function nameTag(T, K, x, y, label, t, t0, o = {}) { const p = popScale(t, t0, { frames: 4 }); if (!p) return; const f = { font: BANG, size: o.size ?? 54 }, w = measure(K, label, f) + 70;
  X([T, K], x, y, p, o.rot ?? -4, () => { tone(T, -w / 2 + 10, -38, w, 84, 0.6); fillRR(K, -w / 2, -42, w, 84, 42, o.gold === false ? AC.white : AC.gold); strokeRR(K, -w / 2, -42, w, 84, 42, AC.ink, 7); text(K, label, 0, 20, { ...f, color: AC.ink, ls: 2 }); }); }
function bigTitle(T, K, w, words, times, t, o = {}) {   // 1-3 stacked words slam on their spoken times (the "It's called ..." beat)
  words.forEach((L, i) => { const st = stampKeys(t, times[i] - FR(1)); if (!st.on) return; const y = (o.y ?? 300) + i * (o.lh ?? 190);
    X([T, K], w / 2, y + st.dy, st.s, -3 + i * 2, () => text(K, L, 0, 60, { font: BANG, size: o.size ?? 170, color: i === (o.gold ?? 1) ? AC.gold : AC.white, slw: 22, stroke: AC.ink, ls: 6 }));
    if (st.landed) actionLines(K, w / 2, y, 300, 470, t, times[i] + FR(3), { n: 18 }); }); }
