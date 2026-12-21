// Aesop · The Dog and the Shadow (tr. George Fyler Townsend, 1867), retold
const FULL = { x: 30, y: -40, w: 1020, h: 1270 }, TOP = { x: 30, y: -40, w: 1020, h: 430 }, BOT = { x: 30, y: 416, w: 1020, h: 814 };
function reflection(K, x, y, s, t, o = {}) {   // the dog's reflection in the water: flipped, rippling, a bigger gold piece
  K.save(); K.globalAlpha = o.a ?? 0.85; const wob = Math.sin(t * 6) * 0.03;
  X([K], x, y, 1, 0, () => { K.scale(1 + wob, -1); dog(K, 0, 0, s, t, { meat: true, meatGold: true, look: -0.6 }); });
  K.restore();
  K.save(); for (let i = 0; i < 6; i++) { K.globalAlpha = 0.5; line(K, x - 260 + 30 * Math.sin(t * 2 + i), y + 40 + i * 34, x + 260 + 30 * Math.sin(t * 2 + i), y + 40 + i * 34, AC.lgrey, 4); } K.restore();
}
function heroP(T, K, t, b, loop) {
  const zoom = loop ? (t) => lerp(1.05, 1, E.inOutCubic(clamp((t - b.s0) / Math.max(0.3, DUR - b.s0 - 0.2)))) : (t) => push(t, 0, b.s1, 0.05);
  panel(T, K, FULL, t, loop ? b.s0 - 1 : 0, { tone: 0.12, seed: 1, zoom }, (T, K, w, h) => {
    toneBurst(T, w / 2, 300, 520, 1, false);
    bridgeRiver(T, K, w, h, 760, t);
    const walk = loop ? 1 - clamp((t - (WT(88) - 0.3)) / 0.3) * 0 : 1;
    dog(K, 470 + Math.sin(t * 1.3) * 10, 620, 1.35, t, { meat: true, walk, look: 0.15 });
    if (!loop) nameTag(T, K, 790, 150, 'MEAT', t, WT(3) - 0.05, { gold: false, size: 56, rot: 6 });
  });
}
beats([
  ['hook', 0, (T, K, t, b) => heroP(T, K, t, b, false)],
  ['look', 7, (T, K, t, b) => {
    const tD = WT(9), tB = WT(13);
    panel(T, K, FULL, t, b.s0, { from: 'pop', tone: 0.13, seed: 2, zoom: (t) => push(t, b.s0, b.s1, 0.07) }, (T, K, w, h) => {
      tone(T, 0, 600, w, h - 600, 0.5); fillRR(K, 0, 560, w, 40, 0, '#E9E3D2'); strokeRR(K, 0, 560, w, 40, 0, AC.ink, 8);
      dog(K, 480, 380, 1.6, t, { meat: true, look: t >= tD - FR(2) ? -0.9 : 0.1 });
      const ra = clamp((t - (tD - 0.1)) / 0.5); if (ra > 0) reflection(K, 480, 820, 1.6 * (t >= tB ? 1.12 : 1), t, { a: 0.85 * ra });
      if (t >= tB) { nameTag(T, K, 820, 1050, 'BIGGER!', t, tB, { size: 64 }); actionLines(K, 600, 900, 160, 300, t, tB, { col: AC.gold }); }
    });
  }],
  ['origin', 18, (T, K, t, b) => {
    panel(T, K, FULL, t, b.s0, { from: 'R', tone: 0.13, seed: 3, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 420, 520, 1, false);
      X([T, K], w / 2, 400, popScale(t, WT(21) - FR(2), { frames: 5 }), -3, () => { tone(T, -250, -170, 520, 360, 0.6); fillRR(K, -260, -180, 520, 360, 14, '#E9E3D2'); strokeRR(K, -260, -180, 520, 360, 14, AC.ink, 9); line(K, 0, -180, 0, 180, AC.ink, 6);
        text(K, "AESOP'S", -130, -40, { font: BANG, size: 66, color: AC.ink }); text(K, 'FABLES', -130, 40, { font: BANG, size: 66, color: AC.ink }); X([K], 130, 10, 0.32, 0, () => dog(K, 0, 0, 1, t, { meat: true })); });
      nameTag(T, K, w / 2, 760, 'TR. GEORGE FYLER TOWNSEND', t, WT(24), { size: 46, gold: false });
      nameTag(T, K, w / 2, 880, '1867', t, WT(30), { size: 80 });
    });
  }],
  ['drop', 31, (T, K, t, b) => {
    const tDr = WT(32), tG = WT(37);
    panel(T, K, FULL, t, b.s0, { from: 'pop', tone: 0.13, seed: 4, zoom: (t) => push(t, b.s0, b.s1, 0.06) }, (T, K, w, h) => {
      tone(T, 0, 600, w, h - 600, 0.5); fillRR(K, 0, 560, w, 40, 0, '#E9E3D2'); strokeRR(K, 0, 560, w, 40, 0, AC.ink, 8);
      const open = t >= tDr - FR(2), lunge = clamp((t - (tG - 0.15)) / 0.25);
      reflection(K, 520, 820, 1.6 * 1.12, t, { a: 0.8 });
      dog(K, 480 + lunge * 40, 380 + lunge * 60, 1.6, t, { meat: !open, open: open ? 1 : 0, look: -0.9 });
      if (open) { const f = clamp((t - tDr) / 0.6); meat(K, 680 + f * 20, 430 + E.inCubic(f) * 560, 1.1, false); if (f >= 1) actionLines(K, 700, 1000, 60, 160, t, tDr + 0.6, { n: 12 }); }
      if (t >= tG) burstStamp(T, K, 800, 200, 'SNAP!', t, tG, { gold: false, r: 100, size: 72 });
    });
  }],
  ['reflect', 39, (T, K, t, b) => {
    const tR = WT(45);
    panel(T, K, FULL, t, b.s0, { tone: 0.13, seed: 4, zoom: (t) => push(t, b.s0 - 1, b.s1, 0.06) }, (T, K, w, h) => {
      tone(T, 0, 600, w, h - 600, 0.5); fillRR(K, 0, 560, w, 40, 0, '#E9E3D2'); strokeRR(K, 0, 560, w, 40, 0, AC.ink, 8);
      const gone = clamp((t - (tR - 0.3)) / 0.6); reflection(K, 520, 820, 1.79, t, { a: 0.8 * (1 - gone) });
      for (let i = 0; i < 4; i++) { const r = ((t - b.s0) * 160 + i * 90) % 360; K.save(); K.globalAlpha = 1 - r / 360; K.beginPath(); K.ellipse(520, 900, r, r * 0.3, 0, 0, TAU); K.lineWidth = 6; K.strokeStyle = AC.white; K.stroke(); K.restore(); }
      dog(K, 520, 380, 1.6, t, { meat: false, look: -0.9, open: 0.4 });
      if (t >= tR) burstStamp(T, K, w / 2, 220, 'ONLY A REFLECTION', t, tR, { gold: false, r: 130, size: 50 });
    });
  }],
  ['lost', 46, (T, K, t, b) => {
    const tF = WT(49), tA = WT(56);
    panel(T, K, FULL, t, b.s0, { from: 'B', tone: 0.12, seed: 5, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      bridgeRiver(T, K, w, h, 760, t);
      const f = clamp((t - tF) / (tA - tF + 0.8)); meat(K, 360 + f * 700, 980 + Math.sin(t * 3) * 10 + f * 80, 1.0, false);
      dog(K, 420, 620, 1.35, t, { meat: false, look: -0.7, sad: true });
      if (t >= tA) burstStamp(T, K, 800, 260, 'GONE', t, tA, { gold: false, r: 100, size: 80, rot: 6 });
    });
  }],
  ['lesson', 57, (T, K, t, b) => {
    const tL = WT(58), tB = WT(67);
    panel(T, K, FULL, t, b.s0, { from: 'pop', tone: 0.14, seed: 6, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      X([T, K], 290, 520, popScale(t, b.s0 + 0.05, { frames: 4 }), 0, () => { meat(K, 0, 0, 1.6, false); text(K, 'WHAT HE HAD', 0, 220, { font: BANG, size: 54, color: AC.white, slw: 10, stroke: AC.ink }); });
      if (t >= tL) drawOnX(T, K, 290, 520, t, tL, { len: 300, w: 30 });
      X([T, K], 760, 520, popScale(t, WT(63) - FR(2), { frames: 4 }), 0, () => { K.save(); K.setLineDash([22, 16]); K.beginPath(); K.ellipse(0, 0, 160, 104, -0.2, 0, TAU); K.lineWidth = 10; K.strokeStyle = AC.gold; K.stroke(); K.restore(); text(K, '?', 0, 40, { font: BANG, size: 140, color: AC.gold, slw: 12, stroke: AC.ink }); text(K, 'WHAT LOOKED BIGGER', 0, 220, { font: BANG, size: 46, color: AC.gold, slw: 10, stroke: AC.ink }); });
      dog(K, 540, 1060, 0.9, t, { sad: true, look: -0.2 });
    });
  }],
  ['take', 68, (T, K, t, b) => {
    const tT = WT(71), tC = WT(77), tR = WT(80);
    panel(T, K, FULL, t, b.s0, { from: 'L', tone: 0.15, seed: 7, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 380, 460, 1, t >= tR);
      const sw = clamp((t - tT) / 0.5);
      X([T, K], 290, 300, popScale(t, b.s0 + 0.1, { frames: 4 }), -4, () => { fillRR(K, -150, -90, 300, 180, 18, AC.white); strokeRR(K, -150, -90, 300, 180, 18, AC.ink, 8); text(K, 'YOURS', 0, 22, { font: BANG, size: 70, color: AC.ink }); });
      X([T, K], 790, 300, popScale(t, tT - 0.1, { frames: 4 }) * (1 + 0.15 * sw), 4, () => { fillRR(K, -170, -100, 340, 200, 18, AC.gold); strokeRR(K, -170, -100, 340, 200, 18, AC.ink, 8); text(K, 'MORE?', 0, 26, { font: BANG, size: 80, color: AC.ink }); });
      if (t >= tT) text(K, '⇄', w / 2, 330, { font: BANG, size: 120, color: AC.white, slw: 12, stroke: AC.ink });
      person(T, K, 'worker', 540, 1340, 0.95, t, Object.assign({}, feel(t, [[b.s0, { smile: 0.3, brow: 0.3, lookY: -0.4 }], [tC - FR(2), { smile: 0.2, brow: 0.8, browTilt: 0.6, lookX: 0.5, lookY: -0.4 }], [tR, { smile: 0.8, brow: 0.5, browTilt: 0 }]]), arms(t, [[tC - 0.1, b.s1 + 1, 'L', 'point']]), { pointAng: -45 }), 1);
      if (t >= tC) burstStamp(T, K, 790, 560, 'REAL?', t, tC, { r: 100, size: 70, rot: 6 });
    });
  }],
  ['loop', 81, (T, K, t, b) => heroP(T, K, t, b, true)],
]);
cue(WT(3), 'pop', -7); cue(WT(9), 'whoosh', -8); cue(WT(13), 'shimmer', -6); cue(WT(21), 'pop', -7); cue(WT(30), 'stamp', -6); cue(WT(32), 'whoosh', -6); cue(WT(32) + 0.6, 'impact', -6); cue(WT(37), 'stamp', -5); kick(WT(37), 0.8, 0.5);
cue(WT(45), 'stamp', -6); cue(WT(56), 'thud', -6); cue(WT(58), 'tick', -6); cue(WT(71), 'swoosh', -7); cue(WT(77), 'stamp', -6); cue(WT(80), 'ding', -6);
