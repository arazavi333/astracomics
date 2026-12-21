// Epictetus · "Nothing great ... is produced suddenly, since not even the grape or the fig is." (Discourses, tr. George Long)
const FULL = { x: 30, y: -40, w: 1020, h: 1270 }, TOP = { x: 30, y: -40, w: 1020, h: 430 }, BOT = { x: 30, y: 416, w: 1020, h: 814 };
const F0 = { smile: -0.3, brow: 0.4, browTilt: 0.5, lookX: -0.5, lookY: -0.6, headTurn: -0.25 };
function heroP(T, K, t, b, loop) {
  const tR = WT(7), tRes = WT(2);
  const keys = loop ? [[b.s0 - 1, { smile: 0.6, brow: 0.5, browTilt: 0, lookX: -0.4, lookY: -0.5, headTurn: -0.2 }], [WT(87) - 0.05, F0]] : [[0, F0], [tR - FR(2), { smile: -0.7, brow: -0.6, browTilt: 0.7, lookX: -0.5, lookY: -0.6, headTurn: -0.25 }]];
  const zoom = loop ? (t) => lerp(1.05, 1, E.inOutCubic(clamp((t - b.s0) / Math.max(0.3, DUR - b.s0 - 0.2)))) : (t) => push(t, 0, b.s1, 0.05);
  panel(T, K, FULL, t, loop ? b.s0 - 1 : 0, { tone: 0.13, seed: 1, zoom }, (T, K, w, h) => {
    toneBurst(T, 330, 360, 480, 1, false);
    figTree(K, 300, 1180, 1.05, 2.2, t);
    person(T, K, 'worker', 800, 1330, 0.95, t, Object.assign({}, feel(t, keys), arms(t, [[0, 99, 'L', 'point']]), { pointAng: -55 }), 1);
    if (!loop) { nameTag(T, K, 780, 130, 'RESULTS. NOW.', t, tRes - 0.1, { gold: false, size: 50, rot: 4 }); burstStamp(T, K, 330, 240, 'NOT RIPE', t, tR, { gold: false, r: 120, size: 64, rot: -6 }); }
  });
}
beats([
  ['hook', 0, (T, K, t, b) => heroP(T, K, t, b, false)],
  ['quit', 8, (T, K, t, b) => {
    const tW = WT(9), tN = WT(14), tQ = WT(18);
    panel(T, K, FULL, t, b.s0, { from: 'pop', tone: 0.14, seed: 2, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      X([T, K], 300, 300, popScale(t, tW - FR(2), { frames: 4 }), -4, () => { fillRR(K, -200, -170, 400, 340, 14, AC.white); strokeRR(K, -200, -170, 400, 340, 14, AC.ink, 8); fillRR(K, -200, -170, 400, 80, 14, AC.gold); strokeRR(K, -200, -170, 400, 80, 14, AC.ink, 8); text(K, 'WEEK 3', 0, -112, { font: BANG, size: 56, color: AC.ink });
        for (let i = 0; i < 21; i++) { const x = -165 + (i % 7) * 55, y = -50 + Math.floor(i / 7) * 70; if (t >= tW + i * 0.03) text(K, '✓', x, y + 20, { font: BANG, size: 44, color: AC.ink }); } });
      X([T, K], 760, 300, popScale(t, tN - FR(2), { frames: 4 }), 3, () => { fillRR(K, -200, -150, 400, 300, 14, AC.white); strokeRR(K, -200, -150, 400, 300, 14, AC.ink, 8); line(K, -160, 110, 160, 110, AC.ink, 6); line(K, -160, 110, -160, -110, AC.ink, 6);
        const p = clamp((t - tN) / 0.6); line(K, -150, 60, lerp(-150, 150, p), 60 + Math.sin(p * 20) * 4, AC.grey, 10); text(K, 'CHANGE: 0', 0, -100, { font: BANG, size: 48, color: AC.ink }); });
      person(T, K, 'worker', 540, 1330, 0.95, t, Object.assign({}, feel(t, [[b.s0, { smile: 0.1, brow: 0.3 }], [tN, { smile: -0.6, brow: -0.6, browTilt: 0.5 }], [tQ - FR(2), { smile: -0.9, brow: -1 }]]), arms(t, [[tQ - 0.1, b.s1 + 1, 'LR', 'shrug']])), 1);
      if (t >= tQ) burstStamp(T, K, 830, 700, 'QUIT', t, tQ, { gold: false, r: 110, size: 86, rot: 8 });
    });
  }],
  ['source', 19, (T, K, t, b) => {
    panel(T, K, FULL, t, b.s0, { from: 'R', tone: 0.13, seed: 3, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 500, 520, 1, false);
      for (let i = 0; i < 4; i++) { fillRR(K, 80 + i * 260, 120, 60, 900, 6, '#24242B'); fillRR(K, 60 + i * 260, 100, 100, 40, 6, '#2E2E36'); }   // columns
      person(T, K, 'epictetus', 540, 1330, 1.0, t, Object.assign({ smile: 0.3, brow: 0.3, lookX: 0.3, jaw: 0.25 + 0.2 * Math.sin(t * 9) }, arms(t, [[WT(25), b.s1 + 1, 'L', 'present']])), 2);
      nameTag(T, K, 280, 230, 'ARRIAN, HIS STUDENT', t, WT(21), { size: 46, gold: false });
      nameTag(T, K, 740, 380, 'EPICTETUS', t, WT(25), { size: 56 });
      const pb = popScale(t, WT(29) - FR(2), { frames: 4 }); if (pb) X([T, K], 280, 520, pb, -6, () => { fillRR(K, -170, -100, 340, 200, 10, '#E9E3D2'); strokeRR(K, -170, -100, 340, 200, 10, AC.ink, 8); text(K, 'DISCOURSES', 0, 20, { font: BANG, size: 54, color: AC.ink }); line(K, -130, 60, 130, 60, AC.ink, 4); });
    });
  }],
  ['quote', 30, (T, K, t, b) => {
    panel(T, K, FULL, t, b.s0, { from: 'pop', tone: 0.12, seed: 4, gold: 0.08, zoom: (t) => push(t, b.s0, b.s1, 0.04) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 400, 520, 1, true);
      quoteCard(T, K, w / 2, 440, 900, 30, 45, t, { t0: b.s0, credit: 'EPICTETUS · DISCOURSES', size: 60 });
      person(T, K, 'epictetus', 230, h + 140, 0.66, t, { smile: 0.4, brow: 0.4, lookX: 0.5, lookY: -0.4 }, 2);
      const pf = popScale(t, WT(44) - FR(2), { frames: 4 }); if (pf) X([T, K], 820, 1030, pf, 0, () => figTree(K, 0, 120, 0.42, 2.8, t));
    });
  }],
  ['tree', 46, (T, K, t, b) => {
    const tFl = WT(49), tFr = WT(51), tRi = WT(53), tRu = WT(57);
    const stage = 0.3 + 0.9 * clamp((t - tFl + 0.2) / 0.4) + 0.8 * clamp((t - tFr + 0.2) / 0.4) + 1 * clamp((t - tRi + 0.2) / 0.4);
    panel(T, K, FULL, t, b.s0, { from: 'B', tone: 0.13, seed: 5, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 500, 520, 1, stage > 2.6);
      figTree(K, w / 2, 1220, 1.45, stage, t);
      ['FLOWERS', 'FRUIT', 'RIPE'].forEach((L, i) => nameTag(T, K, 220 + i * 290, 120, L, t, [tFl, tFr, tRi][i], { size: 50, gold: i === 2 }));
      if (t >= tRu) burstStamp(T, K, w / 2, 1060, "CAN'T RUSH IT", t, tRu, { gold: false, r: 130, size: 58, rot: -4 });
    });
  }],
  ['habit', 59, (T, K, t, b) => {
    const tCh = WT(65), tSi = WT(69);
    panel(T, K, FULL, t, b.s0, { from: 'pop', tone: 0.12, seed: 6, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      tone(T, 0, 520, w, h - 520, 0.55);   // soil
      line(K, 0, 520, w, 520, AC.white, 8);
      text(K, 'WHAT YOU SEE', 200, 470, { font: BANG, size: 44, color: AC.lgrey }); text(K, 'WHAT HAPPENS', 210, 600, { font: BANG, size: 44, color: AC.gold });
      fillRR(K, w / 2 - 6, 460, 12, 60, 6, '#8C8478'); circle(K, w / 2 + 16, 470, 14, '#6E6E76', AC.ink, 4);   // a tiny sprout above ground
      const g = clamp((t - (tCh - 0.4)) / (tSi - tCh + 0.8));   // roots spread under the ground
      K.save(); K.lineCap = 'round'; for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.32, L = 650 * g * (0.6 + 0.4 * hash(i)); const ex = w / 2 + Math.cos(a + Math.PI) * 0 + Math.sin((i - 4) * 0.32) * L, ey = 520 + Math.cos((i - 4) * 0.32) * L * 0.95;
        K.beginPath(); K.moveTo(w / 2, 520); K.quadraticCurveTo(w / 2 + (ex - w / 2) * 0.3 + 40 * Math.sin(i), 520 + (ey - 520) * 0.6, ex, ey); K.lineWidth = 22 - i % 3 * 4; K.strokeStyle = AC.ink; K.stroke(); K.lineWidth = 12 - i % 3 * 3; K.strokeStyle = AC.gold; K.stroke(); } K.restore();
      if (t >= tSi) nameTag(T, K, 800, 250, 'OUT OF SIGHT', t, tSi, { size: 54, gold: false });
    });
  }],
  ['take', 71, (T, K, t, b) => {
    const tA = WT(75), tCh = WT(81);
    panel(T, K, FULL, t, b.s0, { from: 'L', tone: 0.15, seed: 7, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 380, 460, 1, t >= tA);
      X([T, K], w / 2, 330, popScale(t, b.s0 + 0.1, { frames: 4 }), -3, () => { fillRR(K, -260, -150, 520, 300, 14, AC.white); strokeRR(K, -260, -150, 520, 300, 14, AC.ink, 8); text(K, 'DAY 22', 0, -50, { font: BANG, size: 90, color: AC.ink });
        const p = popScale(t, tA - FR(1), { frames: 4 }); if (p) X([K], 0, 70, p, -8, () => text(K, '✓ AGAIN', 0, 30, { font: BANG, size: 96, color: AC.gold, slw: 14, stroke: AC.ink })); });
      person(T, K, 'worker', 540, 1330, 1.0, t, Object.assign({}, feel(t, [[b.s0, { smile: 0.2, brow: 0.2 }], [tA - FR(2), { smile: 0.9, brow: 0.7 }]]), arms(t, [[tA - 0.1, b.s1 + 1, 'R', 'fist']])), 1);
      if (t >= tA) actionLines(K, w / 2, 330, 300, 460, t, tA, { col: AC.gold });
    });
  }],
  ['loop', 82, (T, K, t, b) => heroP(T, K, t, b, true)],
]);
cue(WT(2), 'pop', -7); cue(WT(7), 'stamp', -6); cue(WT(14), 'thud', -7); cue(WT(18), 'stamp', -5); cue(WT(25), 'pop', -7); cue(WT(29), 'pop', -7);
cue(WT(49), 'shimmer', -8); cue(WT(51), 'pop', -8); cue(WT(53), 'ding', -6); cue(WT(57), 'stamp', -6); cue(WT(69), 'whoosh', -7); cue(WT(75), 'ding', -5); kick(WT(75), 0.6, 0.3);
