// Seneca · "Everywhere means nowhere." (Moral Letters to Lucilius, Letter 2, tr. Gummere)
const FULL = { x: 30, y: -40, w: 1020, h: 1270 };
const F0 = { smile: -0.4, brow: -0.5, browTilt: 0.6, lookX: 0, lookY: -0.5, sweat: 0.4 };
function pot(K, x, y, s, t, o = {}) {   // a potted plant; o.droop 0..1, o.grow 0..1, o.roots 0..1
  X([K], x, y, s, 0, () => { const d = o.droop ?? 0, g = o.grow ?? 0.5;
    if (o.roots) { K.save(); K.lineCap = 'round'; for (let i = 0; i < 5; i++) { const L = 120 * o.roots; line(K, 0, 40, (i - 2) * 40 * o.roots, 40 + L, AC.ink, 14); line(K, 0, 40, (i - 2) * 40 * o.roots, 40 + L, AC.gold, 7); } K.restore(); }
    K.beginPath(); K.moveTo(-110, 0); K.lineTo(110, 0); K.lineTo(80, 170); K.lineTo(-80, 170); K.closePath(); K.fillStyle = '#4A4A52'; K.fill(); K.lineWidth = 9; K.strokeStyle = AC.ink; K.stroke(); fillRR(K, -125, -20, 250, 40, 8, '#5A5A64'); strokeRR(K, -125, -20, 250, 40, 8, AC.ink, 8);
    const H = 160 + 260 * g; K.save(); K.lineCap = 'round'; K.beginPath(); K.moveTo(0, -20); K.quadraticCurveTo(d * 120, -H * 0.6, d * 180, -H + d * H * 0.5); K.lineWidth = 18; K.strokeStyle = AC.ink; K.stroke(); K.lineWidth = 8; K.strokeStyle = '#8C8478'; K.stroke(); K.restore();
    for (let i = 0; i < 5; i++) { const u = (i + 1) / 6, lx = d * 180 * u * u, ly = -20 - (H - d * H * 0.5) * u, sd = i % 2 ? 1 : -1;
      X([K], lx, ly, 0.6 + 0.5 * g, sd * (40 + d * 60) + Math.sin(t * 2 + i) * 4, () => { K.beginPath(); K.ellipse(sd * 50, 0, 52, 24, 0, 0, TAU); K.fillStyle = o.gold && i === 4 ? AC.gold : d > 0.5 ? '#4A4A52' : '#7A7A84'; K.fill(); K.lineWidth = 6; K.strokeStyle = AC.ink; K.stroke(); }); } });
}
function heroP(T, K, t, b, loop) {
  const tN = WT(6);
  const nT = loop ? 1 + Math.round(9 * clamp((t - WT(80)) / 0.5)) : 10;
  const keys = loop ? [[b.s0 - 1, { smile: 0.9, brow: 0.6, browTilt: 0, lookY: -0.4, sweat: 0 }], [WT(83) - 0.05, F0]] : [[0, F0], [tN - FR(2), { smile: -0.9, brow: -1, browTilt: 0.8, lookY: -0.5, sweat: 1 }]];
  const zoom = loop ? (t) => lerp(1.05, 1, E.inOutCubic(clamp((t - b.s0) / Math.max(0.3, DUR - b.s0 - 0.2)))) : (t) => push(t, 0, b.s1, 0.05);
  panel(T, K, FULL, t, loop ? b.s0 - 1 : 0, { tone: 0.13, seed: 1, zoom }, (T, K, w, h) => {
    toneBurst(T, w / 2, 360, 520, 1, false);
    browser(T, K, w / 2, 360, 920, 560, nT, t, { active: Math.floor(t * 3) % nT, seed: Math.floor(t * 3), prog: 0.08 });
    person(T, K, 'worker', 540, 1340, 1.0, t, Object.assign({}, feel(t, keys), { lookX: Math.sin(t * 5) * 0.5 }), 1);
    if (!loop && t >= tN) burstStamp(T, K, 820, 700, '0 DONE', t, tN, { gold: false, r: 110, size: 66, rot: 8 });
  });
}
beats([
  ['hook', 0, (T, K, t, b) => heroP(T, K, t, b, false)],
  ['jump', 7, (T, K, t, b) => {
    const tJ = WT(8), tN = WT(16);
    panel(T, K, FULL, t, b.s0, { from: 'pop', tone: 0.14, seed: 2, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      const items = ['EMAIL', 'NEWS', 'VIDEO', 'SHOP', 'CHAT', 'MAPS'], k = Math.floor((t - tJ) * 2.6), cur = ((k % 6) + 6) % 6;
      items.forEach((L, i) => { const a = i / 6 * TAU - Math.PI / 2, x = w / 2 + Math.cos(a) * 340, y = 470 + Math.sin(a) * 300, on = t >= tJ && i === cur;
        X([T, K], x, y, on ? 1.15 : 0.95, 0, () => { fillRR(K, -110, -50, 220, 100, 20, on ? AC.gold : '#3A3A42'); strokeRR(K, -110, -50, 220, 100, 20, AC.ink, 7); text(K, L, 0, 16, { font: BANG, size: 46, color: on ? AC.ink : AC.lgrey }); }); });
      if (t >= tJ) { const a = cur / 6 * TAU - Math.PI / 2; gArrow(K, w / 2, 470, w / 2 + Math.cos(a) * 220, 470 + Math.sin(a) * 190, 1); }
      person(T, K, 'worker', 540, 1340, 0.82, t, Object.assign({ lookX: Math.sin(t * 7) * 0.8, lookY: -0.4 }, feel(t, [[b.s0, { smile: 0, brow: 0.3 }], [tN, { smile: -0.7, brow: -0.6, sweat: 1 }]])), 1);
      if (t >= tN) burstStamp(T, K, w / 2, 640, 'NOTHING DONE', t, tN, { gold: false, r: 110, size: 54 });
    });
  }],
  ['source', 19, (T, K, t, b) => {
    const tQ = WT(28);
    panel(T, K, FULL, t, b.s0, { from: 'R', tone: 0.13, seed: 3, gold: t >= tQ ? 0.06 : 0, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 420, 520, 1, t >= tQ);
      for (let i = 0; i < 4; i++) { fillRR(K, 80 + i * 260, 120, 60, 900, 6, '#24242B'); fillRR(K, 60 + i * 260, 100, 100, 40, 6, '#2E2E36'); }
      person(T, K, 'seneca', 540, 1340, t >= tQ ? 0.74 : 1.0, t, Object.assign({ smile: 0.3, brow: 0.3, lookX: 0.2 }, arms(t, [[WT(26), b.s1 + 1, 'L', 'present']])), 2);
      nameTag(T, K, 300, 160, 'LETTER 2', t, WT(21), { size: 56, gold: false });
      nameTag(T, K, 760, 160, 'SENECA', t, WT(26), { size: 60 });
      if (t >= tQ - 0.2) quoteCard(T, K, w / 2, 520, 860, 28, 30, t, { t0: tQ - 0.2, credit: 'SENECA · MORAL LETTERS 2', size: 84 });
    });
  }],
  ['mind', 31, (T, K, t, b) => {
    const tW = WT(38), tNe = WT(39), tL = WT(44);
    panel(T, K, FULL, t, b.s0, { from: 'B', tone: 0.14, seed: 4, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      const P = [[200, 300], [820, 380], [300, 640], [780, 760], [240, 1000], [800, 1080]], u = clamp((t - (tW - 0.4)) / 2.2) * (P.length - 1), k = Math.floor(u), f = u - k;
      K.save(); K.setLineDash([18, 16]); K.lineWidth = 8; K.strokeStyle = AC.lgrey; K.beginPath(); P.forEach((p, i) => i ? K.lineTo(...p) : K.moveTo(...p)); K.stroke(); K.restore();
      P.forEach(([x, y], i) => { circle(K, x, y, 46, '#3A3A42', AC.ink, 7); X([K], x, y, 1, 0, () => text(K, '?', 0, 22, { font: BANG, size: 60, color: AC.lgrey })); });
      const a = P[Math.min(k, P.length - 1)], c = P[Math.min(k + 1, P.length - 1)], bx = lerp(a[0], c[0], E.inOutCubic(f)), by = lerp(a[1], c[1], E.inOutCubic(f)) - 60 * Math.sin(f * Math.PI);
      X([T, K], bx, by - 70, 1, 0, () => brain(K, 0, 0, 0.42, t, false));
      if (t >= tNe) nameTag(T, K, w / 2, 150, 'NEVER SETTLES', t, tNe, { size: 56, gold: false });
      if (t >= tL) burstStamp(T, K, w / 2, 880, 'LEARNS NOTHING', t, tL, { gold: false, r: 110, size: 50, rot: -4 });
    });
  }],
  ['plant', 45, (T, K, t, b) => {
    const tM = WT(53), tO = WT(55), tS = WT(58);
    panel(T, K, FULL, t, b.s0, { from: 'pop', tone: 0.13, seed: 5, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 600, 480, 1, false);
      const hop = t >= tM - 0.2 ? Math.sin((t - tM + 0.2) * 7) : 0, x = w / 2 + 280 * hop;
      pot(K, x, 820, 1.4, t, { droop: clamp((t - tO) / 1.0) * 0.9, grow: 0.5 - 0.2 * clamp((t - tO) / 1.0) });
      if (Math.abs(Math.cos((t - tM + 0.2) * 7)) > 0.85 && t > tM) actionLines(K, x, 700, 150, 260, (t * 7) % 0.4, 0, { n: 10, life: 0.4 });
      if (t >= tM) nameTag(T, K, w / 2, 120, 'MOVED AGAIN. AND AGAIN.', t, tM, { size: 50, gold: false });
      if (t >= tS) burstStamp(T, K, w / 2, 400, 'NEVER STRONG', t, tS, { gold: false, r: 120, size: 54, rot: 4 });
    });
  }],
  ['pick', 59, (T, K, t, b) => {
    const tSt = WT(63), tR = WT(69);
    panel(T, K, FULL, t, b.s0, { from: 'L', tone: 0.13, seed: 6, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 520, 520, 1, t >= tR);
      tone(T, 0, 980, w, h - 980, 0.5); line(K, 0, 980, w, 980, AC.white, 8);
      const g = clamp((t - tSt) / (tR - tSt + 0.4));
      pot(K, w / 2, 820, 1.4, t, { droop: 0, grow: 0.4 + 0.6 * g, roots: g, gold: t >= tR });
      if (t >= tSt) nameTag(T, K, w / 2, 170, 'STAY', t, tSt, { size: 70 });
      if (t >= tR) actionLines(K, w / 2, 560, 280, 440, t, tR, { col: AC.gold });
    });
  }],
  ['take', 70, (T, K, t, b) => {
    const tC = WT(71), tF = WT(77);
    panel(T, K, FULL, t, b.s0, { from: 'pop', tone: 0.14, seed: 7, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 360, 520, 1, t >= tF);
      browser(T, K, w / 2, 360, 920, 560, 10, t, { active: 0, seed: 2, close: clamp((t - tC) / 0.9), prog: t >= tF - 0.3 ? clamp((t - tF + 0.3) / 0.6) : 0.15 });
      person(T, K, 'worker', 540, 1340, 1.0, t, Object.assign({}, feel(t, [[b.s0, { smile: 0.1, brow: 0.3, lookY: -0.5 }], [tF, { smile: 1, brow: 0.7, lookY: -0.4 }]]), arms(t, [[tF, b.s1 + 1, 'R', 'thumb']])), 1);
      if (t >= tF + 0.3) burstStamp(T, K, 820, 700, 'DONE', t, tF + 0.3, { r: 110, size: 76, rot: 8 });
    });
  }],
  ['loop', 79, (T, K, t, b) => heroP(T, K, t, b, true)],
]);
cue(WT(6), 'stamp', -6); cue(WT(8), 'click', -8); cue(WT(16), 'stamp', -6); cue(WT(26), 'pop', -7); cue(WT(28), 'shimmer', -6); cue(WT(39), 'thud', -7); cue(WT(44), 'stamp', -7);
cue(WT(53), 'whoosh', -7); cue(WT(55), 'whoosh', -8); cue(WT(58), 'stamp', -7); cue(WT(63), 'pop', -7); cue(WT(69), 'ding', -6); cue(WT(71), 'swoosh', -6); cue(WT(77), 'ding', -5); kick(WT(77), 0.6, 0.3);
