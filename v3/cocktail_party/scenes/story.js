// Cocktail party effect · Cherry 1953, Moray 1959
const FULL = { x: 30, y: -40, w: 1020, h: 1270 }, TOP = { x: 30, y: -40, w: 1020, h: 430 }, BOT = { x: 30, y: 416, w: 1020, h: 814 };
const F0 = { smile: -0.2, brow: -0.3, browTilt: 0.3, lookX: -0.3, lookY: 0.1, headTurn: -0.15 };
const CROWD = [['strangerA', 150, 0.42, 1], ['walker', 330, 0.38, 2], ['strangerB', 760, 0.4, 3], ['son2', 930, 0.38, 4], ['worker', 560, 0.34, 5]];
function party(T, K, w, h, t, chatter) {   // a crowded room: background guests, babble
  toneBurst(T, w / 2, 380, 560, 1, false);
  for (let i = 0; i < 8; i++) { const x = 60 + i * 130; fillRR(K, x, 120 + 20 * hash(i), 8, 260, 4, '#26262C'); circle(K, x + 4, 110 + 20 * hash(i), 24, '#2E2E35'); }   // lamps
  CROWD.forEach(([lk, x, s, sd]) => person(T, K, lk, x, 760, s, t, { smile: 0.5 * Math.sin(t * 2 + sd), lookX: Math.sin(t + sd) * 0.6, jaw: 0.3 + 0.3 * Math.sin(t * 9 + sd), lipW: 0.2, teeth: 0.3, ...arms(t, [[0, 99, sd % 2 ? 'R' : 'L', sd % 3 ? 'hold' : 'wave']]) }, sd + 10));
  for (let i = 0; i < 9; i++) { const u = (t * 0.35 + i / 9) % 1; K.save(); K.globalAlpha = Math.sin(u * Math.PI) * chatter; text(K, ['BLA', 'HAHA', 'SO...', 'YEAH', 'WAIT', 'NO WAY', 'LOL', 'BLA BLA', 'HM?'][i], 100 + (i * 113) % 860, 520 - u * 300, { font: BANG, size: 40 + (i % 3) * 8, color: AC.lgrey, slw: 7, stroke: AC.ink }); K.restore(); }
}
function heroP(T, K, t, b, loop) {
  const tN = WT(1), end = DUR;
  const keys = loop ? [[b.s0 - 1, { smile: 0.8, brow: 0.6, browTilt: 0, lookX: 0.5, lookY: 0, headTurn: 0.4 }], [WT(87) - 0.05, F0]]
    : [[0, F0], [tN - FR(2), { smile: 0.4, brow: 1, browTilt: 0, lookX: 0.7, lookY: -0.1, headTurn: 0.45, shock: 0.4 }]];
  const zoom = loop ? (t) => lerp(1.05, 1, E.inOutCubic(clamp((t - b.s0) / Math.max(0.3, end - b.s0 - 0.2)))) : (t) => push(t, 0, b.s1, 0.05);
  panel(T, K, FULL, t, loop ? b.s0 - 1 : 0, { tone: 0.13, seed: 1, zoom }, (T, K, w, h) => {
    party(T, K, w, h, t, loop ? 1 - clamp((t - b.s0) / 0.4) * 0 : 1);
    person(T, K, 'listener', 520, 1330, 1.0, t, Object.assign({}, feel(t, keys)), 1);
    const fly = loop ? clamp((t - WT(87) + 0.35) / 0.35) : clamp((t - (tN - 0.3)) / 0.35);   // the gold NAME flies through the crowd to the ear
    if (fly > 0 && fly < 1.02) { const x = lerp(980, 650, E.outCubic(fly)), y = lerp(330, 760, E.outCubic(fly)); nameTag(T, K, x, y, 'YOUR NAME', t, loop ? WT(87) - 0.35 : tN - 0.3, { rot: -8 }); soundWaves(K, 650, 760, Math.PI * 0.2, t, 3, true, 1 - fly * 0.3); }
    if (!loop && t >= tN) actionLines(K, 560, 760, 300, 520, t, tN, { col: AC.gold });
  });
}
beats([
  ['hook', 0, (T, K, t, b) => heroP(T, K, t, b, false)],
  ['brain', 7, (T, K, t, b) => {
    panel(T, K, FULL, t, b.s0 - 0.05, { from: 'pop', tone: 0.15, seed: 2, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      const tI = WT(15); party(T, K, w, h, t, 1 - 0.7 * clamp((t - tI) / 0.4));
      person(T, K, 'listener', 520, 1380, 1.15, t, Object.assign({}, feel(t, [[b.s0, { smile: 0.2, brow: 0.3, lookX: -0.4 }], [tI - FR(2), { smile: 0.1, brow: -0.2, lookX: 0, lookY: 0.1, browTilt: 0.4 }]])), 1);
      for (const [d, x] of [[Math.PI, 250], [0, 790]]) soundWaves(K, x, 700, d, t, 3, false, 0.8);
      nameTag(T, K, 520, 120, 'ALWAYS LISTENING', t, WT(10), { gold: false, size: 50 });
    });
  }],
  ['study', 16, (T, K, t, b) => {
    const t53 = WT(17), tTwo = WT(21), tOnce = WT(26);
    panel(T, K, TOP, t, b.s0, { from: 'L', tone: 0.2, seed: 3 }, (T, K, w, h) => {
      const st = stampKeys(t, t53 - FR(1)); if (st.on) X([T, K], 330, 230 + st.dy, st.s, -4, () => text(K, '1953', 0, 80, { font: BANG, size: 240, color: AC.gold, slw: 22, stroke: AC.ink, ls: 6 }));
      nameTag(T, K, 790, 215, 'COLIN CHERRY', t, WT(18), { size: 52 });
    });
    panel(T, K, BOT, t, b.s0 + 0.3, { from: 'R', tone: 0.16, seed: 4, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      person(T, K, 'listener', 510, h + 300, 1.0, t, Object.assign({}, feel(t, [[b.s0, { smile: 0.1, brow: 0.2 }], [tOnce - FR(2), { smile: -0.3, brow: 0.8, shock: 0.5 }]])), 1);
      const p = popScale(t, tTwo - FR(1), { frames: 4 });
      if (p) { X([T, K], 170, 180, p, -6, () => { fillRR(K, -130, -60, 260, 120, 30, AC.white); strokeRR(K, -130, -60, 260, 120, 30, AC.ink, 7); text(K, 'MESSAGE A', 0, 16, { font: BANG, size: 44, color: AC.ink }); });
        X([T, K], 850, 180, popScale(t, tTwo + 0.12, { frames: 4 }), 6, () => { fillRR(K, -130, -60, 260, 120, 30, AC.white); strokeRR(K, -130, -60, 260, 120, 30, AC.ink, 7); text(K, 'MESSAGE B', 0, 16, { font: BANG, size: 44, color: AC.ink }); });
        soundWaves(K, 300, 420, Math.PI * 0.25, t, 3, false); soundWaves(K, 720, 420, Math.PI * 0.75, t, 3, false); }
      if (t >= tOnce) burstStamp(T, K, w / 2, 300, 'AT ONCE!', t, tOnce, { gold: false, r: 110, size: 62 });
    });
  }],
  ['follow', 28, (T, K, t, b) => {
    const tF = WT(30), tM = WT(33);
    panel(T, K, FULL, t, b.s0, { from: 'pop', tone: 0.15, seed: 5, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      person(T, K, 'listener', 510, 1330, 1.0, t, Object.assign({ lookX: -0.6, headTurn: -0.3 }, feel(t, [[b.s0, { smile: 0.4, brow: 0.5 }], [tM - FR(2), { smile: 0.3, brow: -0.2, browTilt: 0.5 }]])), 1);
      const fa = 1 - 0.7 * clamp((t - tM) / 0.3);
      X([T, K], 220, 300, popScale(t, tF - FR(2), { frames: 4 }), -6, () => { fillRR(K, -160, -70, 320, 140, 34, AC.gold); strokeRR(K, -160, -70, 320, 140, 34, AC.ink, 8); text(K, 'FOLLOWED ✓', 0, 18, { font: BANG, size: 50, color: AC.ink }); });
      soundWaves(K, 120, 700, 0, t, 3, true);
      K.save(); K.globalAlpha = fa; X([T, K], 820, 300, 1, 6, () => { fillRR(K, -160, -70, 320, 140, 34, '#4A4A52'); strokeRR(K, -160, -70, 320, 140, 34, AC.ink, 8); text(K, t >= tM ? '? ? ?' : 'MESSAGE B', 0, 18, { font: BANG, size: 50, color: AC.lgrey }); }); K.restore();
      if (t >= tM) burstStamp(T, K, 820, 520, 'MISSED', t, tM, { gold: false, r: 100, size: 60, rot: 8 });
    });
  }],
  ['moray', 38, (T, K, t, b) => {
    const t59 = WT(39), tN = WT(53);
    panel(T, K, TOP, t, b.s0, { from: 'L', tone: 0.2, seed: 6, dim: t > tN ? 0.3 : 0 }, (T, K, w, h) => {
      const st = stampKeys(t, t59 - FR(1)); if (st.on) X([T, K], 330, 230 + st.dy, st.s, -4, () => text(K, '1959', 0, 80, { font: BANG, size: 240, color: AC.gold, slw: 22, stroke: AC.ink, ls: 6 }));
      nameTag(T, K, 790, 215, 'NEVILLE MORAY', t, WT(40), { size: 52 });
    });
    panel(T, K, BOT, t, b.s0 + 0.3, { from: 'R', tone: 0.16, seed: 7, zoom: (t) => push(t, b.s0, b.s1, 0.06) }, (T, K, w, h) => {
      const named = t >= tN - FR(2);
      if (named) toneBurst(T, 720, 400, 420, 1, true);
      person(T, K, 'listener', 510, h + 300, 1.0, t, Object.assign({}, feel(t, [[b.s0, { smile: 0.3, brow: 0.2, lookX: -0.5 }], [tN - FR(3), { smile: 0.6, brow: 1, lookX: 0.7, headTurn: 0.45, shock: 0.6 }]])), 1);
      soundWaves(K, 960, 380, Math.PI, t, 3, named);
      const fly = clamp((t - (tN - 0.45)) / 0.45); if (fly > 0) nameTag(T, K, lerp(960, 700, E.outCubic(fly)), lerp(110, 360, E.outCubic(fly)), 'YOUR NAME', t, tN - 0.45, { rot: 6 });
      if (named) actionLines(K, 680, 420, 200, 380, t, tN, { col: AC.gold });
    });
  }],
  ['why', 54, (T, K, t, b) => {
    const tFil = WT(62), tN = WT(66);
    panel(T, K, FULL, t, b.s0, { from: 'B', tone: 0.14, seed: 8, zoom: (t) => push(t, b.s0, b.s1, 0.04) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 260, 380, 1, t >= tN);
      const pb = popScale(t, WT(58) - FR(2), { frames: 5 }); if (pb) X([T, K], w / 2, 230, pb, 0, () => brain(K, 0, 0, 1.0, t, t >= tN));
      const pf = popScale(t, tFil - FR(2), { frames: 5 });   // the filter: a sieve that blocks the babble
      if (pf) X([T, K], w / 2, 640, pf, 0, () => { K.save(); K.beginPath(); K.moveTo(-330, -60); K.lineTo(330, -60); K.lineTo(110, 160); K.lineTo(-110, 160); K.closePath(); K.fillStyle = '#2A2A30'; K.fill(); K.lineWidth = 10; K.strokeStyle = AC.white; K.stroke();
        for (let i = -5; i <= 5; i++) line(K, i * 55, -60, i * 20, 160, AC.lgrey, 4); K.restore(); text(K, 'FILTER', 0, 70, { font: BANG, size: 64, color: AC.white, slw: 10, stroke: AC.ink }); });
      ['BLA', 'NEWS', 'MUSIC', 'TRAFFIC', 'HAHA'].forEach((s, i) => { const u = ((t - b.s0) * 0.45 + i * 0.2) % 1, y = lerp(380, 600, u); if (y > 590 && pf) return; K.save(); K.globalAlpha = 0.8; text(K, s, 260 + i * 120, y, { font: BANG, size: 44, color: AC.lgrey, slw: 7, stroke: AC.ink }); K.restore(); });
      const fl = clamp((t - (tN - 0.35)) / 0.7); if (fl > 0) nameTag(T, K, w / 2, lerp(400, 1040, E.inOutCubic(fl)), 'YOUR NAME', t, tN - 0.35, { rot: -3 });
      if (fl >= 1) { inkRing(K, w / 2, 1040, t, tN + 0.35, { r0: 120, r1: 240 }); }
    });
  }],
  ['name', 70, (T, K, t, b) => {
    panel(T, K, FULL, t, b.s0, { from: 'pop', tone: 0.12, seed: 9, gold: 0.12, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 420, 520, 1, true);
      bigTitle(T, K, w, ['COCKTAIL', 'PARTY', 'EFFECT'], [WT(73), WT(74), WT(75)], t, { y: 230, size: 160 });
      person(T, K, 'cherry', 250, h + 170, 0.72, t, Object.assign({ smile: 0.7, brow: 0.5, lookX: 0.4, lookY: -0.3 }, arms(t, [[WT(73), b.s1 + 1, 'R', 'thumb']])), 4);
      nameTag(T, K, 760, 1000, 'CHERRY · 1953', t, WT(75) + 0.2, { size: 48 });
    });
  }],
  ['take', 76, (T, K, t, b) => {
    const tN = WT(79), tA = WT(82);
    panel(T, K, FULL, t, b.s0, { from: 'L', tone: 0.15, seed: 10, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 500, 480, 1, t >= tN);
      person(T, K, 'listener', 280, 1330, 0.85, t, Object.assign({ headTurn: 0.35, lookX: 0.6 }, feel(t, [[b.s0, { smile: 0.5, brow: 0.4 }], [tN, { smile: 0.9, brow: 0.7 }]]), arms(t, [[tN - 0.1, b.s1 + 1, 'R', 'wave']]), { jaw: t >= tN && t < tA + 0.6 ? 0.35 + 0.25 * Math.sin(t * 14) : 0 }), 1);
      person(T, K, 'worker', 800, 1330, 0.85, t, Object.assign({ headTurn: -0.35, lookX: -0.6 }, feel(t, [[b.s0, { smile: -0.2, brow: -0.2, lookY: 0.4 }], [tN + 0.1, { smile: 0.8, brow: 0.9, lookY: 0, shock: 0.3 }]])), 2);
      const p = popScale(t, tN - FR(1), { frames: 4 }); if (p) X([T, K], 540, 330, p, -4, () => { fillRR(K, -190, -80, 380, 160, 40, AC.gold); strokeRR(K, -190, -80, 380, 160, 40, AC.ink, 8); text(K, 'THEIR NAME', 0, 24, { font: BANG, size: 72, color: AC.ink }); });
      if (t >= tA) X([T, K], 540, 560, popScale(t, tA - FR(1), { frames: 4 }), 4, () => { fillRR(K, -120, -64, 240, 128, 34, AC.white); strokeRR(K, -120, -64, 240, 128, 34, AC.ink, 7); text(K, '...?', 0, 22, { font: BANG, size: 70, color: AC.ink }); });
    });
  }],
  ['loop', 85, (T, K, t, b) => heroP(T, K, t, b, true)],
]);
cue(WT(1), 'shimmer', -6); kick(WT(1), 0.8, 0.4); cue(WT(17), 'stamp', -5); cue(WT(26), 'stamp', -7); cue(WT(33), 'thud', -7); cue(WT(39), 'stamp', -5); cue(WT(53), 'ding', -5); kick(WT(53), 0.9, 0.5);
cue(WT(62), 'pop', -7); cue(WT(66), 'ding', -6); [WT(73), WT(74), WT(75)].forEach((x) => { cue(x, 'stamp', -7); kick(x, 0.5, 0.3); }); cue(WT(79), 'pop', -6); cue(WT(87), 'shimmer', -8);
