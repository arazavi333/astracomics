// Aesop · The Father and His Sons (the bundle of sticks), tr. George Fyler Townsend 1867, retold
const FULL = { x: 30, y: -40, w: 1020, h: 1270 };
const ANGRY = { smile: -0.9, brow: -1, browTilt: 0.3 };
function sons(T, K, t, o = {}) {   // three brothers in a row; o.angry 0..1, o.y, o.s
  const y = o.y ?? 1340, s = o.s ?? 0.62, a = o.angry ?? 1;
  [['son1', 210, 0.35], ['son2', 540, 0], ['son3', 870, -0.35]].forEach(([lk, x, ht], i) => person(T, K, lk, x, y, s, t, Object.assign({ headTurn: ht * (a > 0.5 ? -1 : 1), lookX: ht * (a > 0.5 ? -1.4 : 0.5), smile: lerp(0.5, -0.9, a), brow: lerp(0.4, -1, a), browTilt: 0.3 * a,
    jaw: a > 0.5 ? 0.35 + 0.3 * Math.sin(t * 12 + i * 2) : 0, lipW: 0.3, teeth: 0.5 * a }, o.arms ? o.arms(i) : (a > 0.5 ? arms(t, [[0, 999, i === 1 ? 'LR' : (i ? 'L' : 'R'), i === 1 ? 'shrug' : 'point']]) : {})), i + 3));
}
function heroP(T, K, t, b, loop) {
  const zoom = loop ? (t) => lerp(1.05, 1, E.inOutCubic(clamp((t - b.s0) / Math.max(0.3, DUR - b.s0 - 0.2)))) : (t) => push(t, 0, b.s1, 0.05);
  panel(T, K, FULL, t, loop ? b.s0 - 1 : 0, { tone: 0.13, seed: 1, zoom }, (T, K, w, h) => {
    toneBurst(T, w / 2, 400, 520, 1, false);
    fillRR(K, 380, 140, 320, 240, 8, '#24242B'); strokeRR(K, 380, 140, 320, 240, 8, '#3A3A42', 8); line(K, 540, 140, 540, 380, '#3A3A42', 6);   // a window
    person(T, K, 'father', 540, 820, 0.62, t, { smile: -0.4, brow: 0.6, browTilt: 0.5, sweat: 0.5, lookY: 0.3 }, 2);
    sons(T, K, t, { angry: 1 });
    for (let i = 0; i < 3; i++) { const u = (t * 1.3 + i / 3) % 1; K.save(); K.globalAlpha = Math.sin(u * Math.PI); text(K, ['#@!', 'NO, YOU!', 'MINE!'][i], 220 + i * 320, 820 - u * 160, { font: BANG, size: 58, color: AC.white, slw: 10, stroke: AC.ink }); K.restore(); }
    if (!loop) burstStamp(T, K, 820, 200, 'FIGHT!', t, WT(6), { gold: false, r: 110, size: 76, rot: 8 });
  });
}
beats([
  ['hook', 0, (T, K, t, b) => heroP(T, K, t, b, false)],
  ['handed', 7, (T, K, t, b) => {
    const tB = WT(12), tBr = WT(16);
    panel(T, K, FULL, t, b.s0, { from: 'pop', tone: 0.13, seed: 2, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 520, 500, 1, t >= tB);
      person(T, K, 'father', 540, 1340, 1.0, t, Object.assign({ smile: 0.2, brow: 0.5, lookY: -0.2 }, arms(t, [[WT(9) - 0.1, b.s1 + 1, 'LR', 'hold']])), 2);
      const pb = popScale(t, tB - FR(2), { frames: 5 }); if (pb) X([K], 0, 0, 1, 0, () => { K.save(); K.translate(540, 520); K.scale(pb, pb); K.translate(-540, -520); bundle(K, 540, 520, 9, t); K.restore(); });
      if (t >= tBr) nameTag(T, K, w / 2, 200, 'BREAK IT.', t, tBr, { size: 66 });
    });
  }],
  ['origin', 17, (T, K, t, b) => {
    panel(T, K, FULL, t, b.s0, { from: 'R', tone: 0.13, seed: 3, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 420, 520, 1, false);
      X([T, K], w / 2, 420, popScale(t, WT(19) - FR(2), { frames: 5 }), -3, () => { tone(T, -250, -170, 520, 360, 0.6); fillRR(K, -260, -180, 520, 360, 14, '#E9E3D2'); strokeRR(K, -260, -180, 520, 360, 14, AC.ink, 9); line(K, 0, -180, 0, 180, AC.ink, 6);
        text(K, "AESOP'S", -130, -40, { font: BANG, size: 66, color: AC.ink }); text(K, 'FABLES', -130, 40, { font: BANG, size: 66, color: AC.ink }); X([K], 130, 10, 0.3, 0, () => bundle(K, 0, 0, 7, t)); });
      nameTag(T, K, w / 2, 780, 'TR. GEORGE FYLER TOWNSEND', t, WT(22), { size: 46, gold: false });
      nameTag(T, K, w / 2, 900, '1867', t, WT(25), { size: 80 });
    });
  }],
  ['strain', 27, (T, K, t, b) => {
    const tP = WT(29), tH = WT(35);
    panel(T, K, FULL, t, b.s0, { from: 'B', tone: 0.13, seed: 4, zoom: (t) => push(t, b.s0, b.s1, 0.07) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 560, 480, 1, false);
      const strain = t >= tP ? 1 : 0;
      person(T, K, 'son2', 540, 1340, 1.1, t, Object.assign({ smile: -0.8 * strain, brow: -0.5 - 0.5 * strain, sweat: strain, lookY: 0.4, jaw: 0.3 * strain }, arms(t, [[b.s0, b.s1 + 1, 'LR', 'fist']])), 3);
      bundle(K, 540 + (strain ? Math.sin(t * 50) * 5 : 0), 1000, 9, t, { bend: strain });
      if (t >= tP) actionLines(K, 540, 1000, 280, 420, t, tP, { n: 16 });
      if (t >= tH) burstStamp(T, K, w / 2, 200, "WON'T BREAK", t, tH, { gold: false, r: 120, size: 58 });
    });
  }],
  ['untie', 36, (T, K, t, b) => {
    const tU = WT(38), tE = WT(45);
    panel(T, K, FULL, t, b.s0, { from: 'pop', tone: 0.13, seed: 5, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 420, 520, 1, false);
      const sp = E.outBack(clamp((t - (tE - 0.6)) / 0.6));
      if (t < tU) bundle(K, 540, 420, 9, t); else for (let i = 0; i < 3; i++) stick(K, lerp(540, 210 + i * 330, sp), lerp(380 + i * 40, 520, sp), 420, lerp(0, 80, sp) + (i - 1) * 6 * (1 - sp));
      if (t >= tU && t < tU + 0.6) actionLines(K, 540, 420, 120, 260, t, tU, { n: 12, col: AC.gold });
      sons(T, K, t, { angry: 0.3, y: 1340, s: 0.62, arms: () => arms(t, [[tE - 0.2, b.s1 + 1, 'R', 'hold']]) });
    });
  }],
  ['snap', 46, (T, K, t, b) => {
    const tS = WT(47);
    panel(T, K, FULL, t, b.s0, { tone: 0.13, seed: 5, zoom: (t) => push(t, b.s0 - 1, b.s1, 0.06) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 520, 520, 1, false);
      for (let i = 0; i < 3; i++) { const br = clamp((t - (tS + i * 0.12)) / 0.25); stick(K, 210 + i * 330, 520, 420, 80, { brk: br }); }
      sons(T, K, t, { angry: 0, y: 1340, s: 0.62, arms: () => arms(t, [[b.s0, b.s1 + 1, 'LR', 'fist']]) });
      for (let i = 0; i < 3; i++) if (t >= tS + i * 0.12) sfxWord(K, 210 + i * 330, 300, 'SNAP', t, tS + i * 0.12, { size: 76, rot: -10 + i * 8, hold: 0.9 });
    });
  }],
  ['point', 50, (T, K, t, b) => {
    const tB = WT(54), tT = WT(55), tBr = WT(59);
    panel(T, K, FULL, t, b.s0, { from: 'L', tone: 0.13, seed: 6, gold: t >= tT ? 0.08 : 0, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      toneBurst(T, 700, 480, 460, 1, t >= tT);
      person(T, K, 'father', 300, 1340, 1.0, t, Object.assign({ smile: 0.6, brow: 0.6, lookX: 0.6, headTurn: 0.3 }, arms(t, [[WT(51) - 0.1, b.s1 + 1, 'R', 'point']]), { pointAng: -30 }), 2);
      const pb = popScale(t, tB - FR(2), { frames: 4 }); if (pb) { K.save(); K.translate(700, 520); K.scale(pb * 0.8, pb * 0.8); K.translate(-700, -520); bundle(K, 700, 520, 9, t); K.restore(); }
      if (t >= tT) nameTag(T, K, 700, 240, 'TOGETHER', t, tT, { size: 70 });
      if (t >= tBr) burstStamp(T, K, 700, 820, 'UNBREAKABLE', t, tBr, { r: 120, size: 52, rot: -4 });
    });
  }],
  ['moral', 61, (T, K, t, b) => {
    const tS = WT(64), tB = WT(67);
    panel(T, K, { x: 30, y: -40, w: 498, h: 1270 }, t, b.s0, { from: 'L', tone: 0.15, seed: 7, gold: t >= tS ? 0.15 : 0 }, (T, K, w, h) => {
      text(K, 'TOGETHER', w / 2, 180, { font: BANG, size: 76, color: AC.gold, slw: 12, stroke: AC.ink }); K.save(); K.translate(w / 2, 560); K.scale(0.7, 0.7); K.translate(-w / 2, -560); bundle(K, w / 2, 560, 9, t); K.restore();
      if (t >= tS) X([T, K], w / 2, 920, stampKeys(t, tS).s, -6, () => text(K, 'STRONG', 0, 30, { font: BANG, size: 96, color: AC.white, slw: 14, stroke: AC.ink })); });
    panel(T, K, { x: 552, y: -40, w: 498, h: 1270 }, t, b.s0 + 0.12, { from: 'R', tone: 0.15, seed: 8, dim: t < WT(65) - 0.1 ? 0.35 : 0 }, (T, K, w, h) => {
      text(K, 'ALONE', w / 2, 180, { font: BANG, size: 76, color: AC.lgrey, slw: 12, stroke: AC.ink }); for (let i = 0; i < 3; i++) stick(K, w / 2, 440 + i * 130, 300, -10 + i * 8, { brk: clamp((t - (tB - 0.2 + i * 0.08)) / 0.25) });
      if (t >= tB) X([T, K], w / 2, 920, stampKeys(t, tB).s, 6, () => text(K, 'BROKE', 0, 30, { font: BANG, size: 96, color: AC.white, slw: 14, stroke: AC.ink })); });
  }],
  ['take', 68, (T, K, t, b) => {
    const tE = WT(69), tS = WT(77);
    panel(T, K, FULL, t, b.s0, { from: 'pop', tone: 0.15, seed: 9, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 480, 480, 1, t >= tS);
      const calm = clamp((t - tE) / 0.6);
      person(T, K, 'son1', 290, 1340, 0.9, t, Object.assign({ headTurn: 0.4, lookX: 0.7 }, { smile: lerp(-0.6, 0.9, calm), brow: lerp(-0.8, 0.5, calm) }, arms(t, [[tE, b.s1 + 1, 'R', 'hold']])), 3);
      person(T, K, 'son3', 790, 1340, 0.9, t, Object.assign({ headTurn: -0.4, lookX: -0.7 }, { smile: lerp(-0.6, 0.9, calm), brow: lerp(-0.8, 0.5, calm) }, arms(t, [[tE + 0.1, b.s1 + 1, 'L', 'hold']])), 5);
      if (t >= tE) burstStamp(T, K, w / 2, 260, 'TRUCE', t, tE + 0.1, { r: 120, size: 84 });
      if (t >= tS) nameTag(T, K, w / 2, 520, 'ON YOUR SIDE', t, tS, { size: 60 });
    });
  }],
  ['loop', 78, (T, K, t, b) => heroP(T, K, t, b, true)],
]);
cue(WT(6), 'stamp', -6); cue(WT(12), 'pop', -7); cue(WT(16), 'pop', -8); cue(WT(19), 'pop', -7); cue(WT(25), 'stamp', -6); cue(WT(29), 'thud', -7); cue(WT(35), 'stamp', -6); cue(WT(38), 'whoosh', -7);
cue(WT(47), 'impact', -5); cue(WT(47) + 0.12, 'impact', -7); cue(WT(47) + 0.24, 'impact', -8); kick(WT(47), 0.8, 0.5); cue(WT(55), 'shimmer', -6); cue(WT(59), 'stamp', -6); cue(WT(64), 'stamp', -6); cue(WT(67), 'impact', -6); cue(WT(69), 'stamp', -6); cue(WT(77), 'ding', -6);
