// Change blindness · Simons & Levin 1998 (the door study)
const FULL = { x: 30, y: -40, w: 1020, h: 1270 }, TOP = { x: 30, y: -40, w: 1020, h: 430 }, BOT = { x: 30, y: 416, w: 1020, h: 814 };
function street(T, K, w, h, t) { toneBurst(T, w / 2, 400, 560, 1, false);
  for (let i = 0; i < 7; i++) { const bx = 20 + i * 150, bh = 260 + 160 * hash(i * 3.3); fillRR(K, bx, 560 - bh, 132, bh + 300, 4, '#1F1F25'); for (let j = 0; j < 8; j++) if (hash(i * 7 + j) > 0.5) fillRR(K, bx + 20 + (j % 3) * 36, 590 - bh + Math.floor(j / 3) * 60, 20, 30, 3, '#34343C'); } }
function talk(T, K, w, h, t, who, o = {}) {   // the walker (left) and the stranger (right) mid-conversation
  person(T, K, 'walker', 300, 1330, 0.92, t, Object.assign({ headTurn: 0.4, lookX: 0.7 }, o.walk || { smile: 0.5, brow: 0.4 }), 1);
  if (who) person(T, K, who, 780, 1330, 0.95, t, Object.assign({ headTurn: -0.4, lookX: -0.7, jaw: o.talking ? 0.3 + 0.25 * Math.sin(t * 13) : 0 }, o.str || { smile: 0.3, brow: 0.3 }, o.arm || {}), 2);
}
function heroP(T, K, t, b, loop) {
  const tS = WT(4), tC = WT(5);
  const swapAt = loop ? WT(81) : tC, who = (t >= swapAt - FR(1)) !== loop ? 'strangerB' : 'strangerA';   // hook: A -> B on "change"; loop: back to A
  const zoom = loop ? (t) => lerp(1.05, 1, E.inOutCubic(clamp((t - b.s0) / Math.max(0.3, DUR - b.s0 - 0.2)))) : (t) => push(t, 0, b.s1, 0.05);
  panel(T, K, FULL, t, loop ? b.s0 - 1 : 0, { tone: 0.13, seed: 1, zoom }, (T, K, w, h) => {
    street(T, K, w, h, t);
    talk(T, K, w, h, t, who, { talking: true });
    const g = t - swapAt; if (g >= 0 && g < 0.2) { K.save(); K.globalAlpha = 1 - g / 0.2; fillRR(K, 560, 300, 460, 1000, 0, AC.white); K.restore(); actionLines(K, 780, 760, 260, 460, t, swapAt, { n: 20 }); }
    if (!loop && t >= tS) X([T, K], 780, 200, popScale(t, tS - FR(1), { frames: 4 }), 6, () => { fillRR(K, -90, -80, 180, 160, 40, AC.gold); strokeRR(K, -90, -80, 180, 160, 40, AC.ink, 8); text(K, '?', 0, 44, { font: BANG, size: 130, color: AC.ink }); });
  });
}
beats([
  ['hook', 0, (T, K, t, b) => heroP(T, K, t, b, false)],
  ['study', 6, (T, K, t, b) => {
    const t98 = WT(7), tDir = WT(19);
    panel(T, K, TOP, t, b.s0, { from: 'L', tone: 0.2, seed: 2 }, (T, K, w, h) => {
      const st = stampKeys(t, t98 - FR(1)); if (st.on) X([T, K], 290, 230 + st.dy, st.s, -4, () => text(K, '1998', 0, 80, { font: BANG, size: 230, color: AC.gold, slw: 22, stroke: AC.ink, ls: 6 }));
      nameTag(T, K, 770, 150, 'DANIEL SIMONS', t, WT(9), { size: 46 }); nameTag(T, K, 770, 290, 'DANIEL LEVIN', t, WT(12), { size: 46, rot: 3 });
    });
    panel(T, K, BOT, t, b.s0 + 0.3, { from: 'R', tone: 0.16, seed: 3, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      talk(T, K, w, h + 80, t, 'strangerA', { talking: t >= WT(16), arm: arms(t, [[tDir - 0.1, b.s1 + 1, 'L', 'hold']]) });
      const pm = popScale(t, tDir - FR(1), { frames: 4 }); if (pm) X([T, K], 560, 220, pm, -8, () => { fillRR(K, -150, -100, 300, 200, 12, '#E9E3D2'); strokeRR(K, -150, -100, 300, 200, 12, AC.ink, 7); for (let i = 0; i < 4; i++) line(K, -120 + i * 80, -80, -100 + i * 70, 80, '#9A9384', 5); line(K, -130, 10, 130, -30, AC.gold, 10); circle(K, 100, -26, 14, AC.gold, AC.ink, 4); text(K, 'MAP', -80, -40, { font: BANG, size: 38, color: AC.ink }); });
    });
  }],
  ['door', 20, (T, K, t, b) => {
    const tD = WT(25);
    panel(T, K, FULL, t, b.s0, { from: 'pop', tone: 0.13, seed: 4, zoom: (t) => push(t, b.s0, b.s1 + 1.4, 0.05) }, (T, K, w, h) => {
      street(T, K, w, h, t); talk(T, K, w, h, t, 'strangerA', { talking: true });
      const dx = lerp(-400, 760, clamp((t - (tD - 0.5)) / 1.4));   // the door carried in from the left, stops over the stranger
      door(K, dx, 820, 380, 900, t); [dx - 150, dx + 150].forEach((hx, i) => { circle(K, hx, 360 + 10 * Math.sin(t * 10 + i), 26, AC.white, AC.ink, 6); });
      if (t >= tD) burstStamp(T, K, 300, 200, 'DOOR!', t, tD, { gold: false, r: 100, size: 70, rot: -6 });
    });
  }],
  ['swap', 28, (T, K, t, b) => {
    const tDiff = WT(31), tPl = WT(36);
    panel(T, K, FULL, t, b.s0, { tone: 0.13, seed: 4, zoom: (t) => push(t, b.s0 - 1.4, b.s1, 0.05) }, (T, K, w, h) => {
      street(T, K, w, h, t);
      const away = clamp((t - (tDiff - 0.25)) / 0.9), who = t >= tDiff - 0.2 ? 'strangerB' : 'strangerA';
      talk(T, K, w, h, t, who, { talking: t >= tPl - 0.1, str: who === 'strangerB' ? { smile: 0.4, brow: 0.4 } : undefined });
      if (away < 1) { const dx = lerp(760, 1500, E.inCubic(away)); door(K, dx, 820, 380, 900, t); [dx - 150, dx + 150].forEach((hx, i) => circle(K, hx, 360 + 10 * Math.sin(t * 10 + i), 26, AC.white, AC.ink, 6)); }
      if (t >= tDiff) nameTag(T, K, 780, 230, 'NEW MAN', t, tDiff, { rot: 6 });
      if (t >= tPl) { const pw = popScale(t, tPl - FR(1), { frames: 4 }); X([T, K], 300, 230, pw, -6, () => { fillRR(K, -150, -70, 300, 140, 34, AC.white); strokeRR(K, -150, -70, 300, 140, 34, AC.ink, 7); text(K, 'THANKS!', 0, 20, { font: BANG, size: 60, color: AC.ink }); }); }
    });
  }],
  ['result', 37, (T, K, t, b) => {
    const t7 = WT(38), t15 = WT(40), tSw = WT(44);
    panel(T, K, FULL, t, b.s0, { from: 'B', tone: 0.14, seed: 5, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 560, 520, 1, t >= tSw);
      for (let i = 0; i < 15; i++) { const tIn = t7 - 0.3 + i * 0.05; if (t < tIn) continue; const x = 190 + (i % 5) * 160, y = 330 + Math.floor(i / 5) * 230, on = i < 7 && t >= t7 + i * 0.06;
        X([T, K], x, y, popScale(t, tIn, { frames: 4 }), 0, () => { circle(K, 0, -40, 44, on ? AC.gold : '#4A4A52', AC.ink, 7); fillRR(K, -50, 10, 100, 90, 40, on ? AC.gold : '#4A4A52'); strokeRR(K, -50, 10, 100, 90, 40, AC.ink, 7); }); }
      if (t >= t15) { const st = stampKeys(t, t15); X([T, K], w / 2, 1090 + st.dy, st.s, -3, () => text(K, '7 OF 15 NOTICED', 0, 40, { font: BANG, size: 110, color: AC.white, slw: 18, stroke: AC.ink })); }
    });
  }],
  ['why', 45, (T, K, t, b) => {
    const tBr = WT(49), tGap = WT(57), tExp = WT(61);
    panel(T, K, FULL, t, b.s0, { from: 'pop', tone: 0.14, seed: 6, zoom: (t) => push(t, b.s0, b.s1, 0.04) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 230, 360, 1, t >= tGap);
      const pb = popScale(t, tBr - FR(2), { frames: 5 }); if (pb) X([T, K], w / 2, 220, pb, 0, () => brain(K, 0, 0, 0.95, t, t >= tGap));
      X([T, K], w / 2, 760, popScale(t, WT(52) - 0.2, { frames: 5 }), -2, () => {   // the scene as remembered: a sketch with holes, holes filled with guesses
        fillRR(K, -340, -230, 680, 460, 14, AC.white); strokeRR(K, -340, -230, 680, 460, 14, AC.ink, 9);
        for (let i = 0; i < 4; i++) fillRR(K, -300 + i * 150, -40 - 80 * hash(i), 120, 220 + 80 * hash(i), 4, '#C9C9CF');
        circle(K, 120, -40, 60, '#9A9AA2', AC.ink, 6); fillRR(K, 70, 20, 100, 170, 30, '#9A9AA2');
        [[-200, -120], [120, -40], [220, 120], [-60, 130]].forEach(([gx, gy], i) => { const fill = clamp((t - (tExp - 0.3 + i * 0.12)) / 0.25); fillRR(K, gx - 60, gy - 50, 120, 100, 10, t >= tGap - 0.1 ? (fill > 0 ? AC.gold : AC.ink) : '#9A9AA2');
          if (t >= tGap - 0.1) { strokeRR(K, gx - 60, gy - 50, 120, 100, 10, AC.white, 5); text(K, fill > 0 ? '≈' : '?', gx, gy + 26, { font: BANG, size: 70, color: fill > 0 ? AC.ink : AC.white }); } });
      });
      if (t >= tExp) nameTag(T, K, w / 2, 1100, 'FILLED IN BY GUESSES', t, tExp, { size: 46 });
    });
  }],
  ['name', 62, (T, K, t, b) => {
    panel(T, K, FULL, t, b.s0, { from: 'pop', tone: 0.12, seed: 7, gold: 0.12, zoom: (t) => push(t, b.s0, b.s1, 0.05) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 420, 520, 1, true);
      bigTitle(T, K, w, ['CHANGE', 'BLINDNESS'], [WT(64), WT(65)], t, { y: 300, size: 170, lh: 210 });
      person(T, K, 'simons', 250, h + 170, 0.72, t, Object.assign({ smile: 0.6, brow: 0.6, lookX: 0.4, lookY: -0.3 }, arms(t, [[WT(64), b.s1 + 1, 'R', 'thumb']])), 4);
      nameTag(T, K, 740, 1000, 'SIMONS & LEVIN · 1998', t, WT(65) + 0.2, { size: 42 });
    });
  }],
  ['take', 66, (T, K, t, b) => {
    const tL = WT(67), tTw = WT(68), tK = WT(76);
    panel(T, K, FULL, t, b.s0, { from: 'L', tone: 0.15, seed: 8, zoom: (t) => push(t, b.s0, b.s1, 0.06) }, (T, K, w, h) => {
      toneBurst(T, w / 2, 460, 460, 1, t >= tTw);
      person(T, K, 'walker', 540, 1330, 1.05, t, Object.assign({}, feel(t, [[b.s0, { smile: 0.2, brow: 0.2 }], [tTw - FR(2), { smile: 0.5, brow: 1, lookY: -0.2, browTilt: 0.3 }], [tK, { smile: 0.9, brow: 0.6, browTilt: 0 }]]), arms(t, [[tL - 0.1, b.s1 + 1, 'R', 'point']]), { pointAng: -60 }), 1);
      if (t >= tTw) { const p = popScale(t, tTw - FR(1), { frames: 4 }); [-150, 150].forEach((dx, i) => X([T, K], w / 2 + dx, 240, p, 0, () => { K.save(); K.beginPath(); K.ellipse(0, 0, 110, 62, 0, 0, TAU); K.fillStyle = AC.white; K.fill(); K.lineWidth = 9; K.strokeStyle = AC.ink; K.stroke(); circle(K, 18 * Math.sin(t * 2 + i), 0, 34, AC.gold, AC.ink, 6); circle(K, 18 * Math.sin(t * 2 + i), 0, 14, AC.ink); K.restore(); })); burstStamp(T, K, w / 2, 430, 'LOOK TWICE', t, tTw + 0.2, { r: 120, size: 62 }); }
    });
  }],
  ['loop', 77, (T, K, t, b) => heroP(T, K, t, b, true)],
]);
cue(WT(4), 'pop', -6); cue(WT(5), 'whoosh', -5); kick(WT(5), 0.8, 0.5); cue(WT(7), 'stamp', -5); cue(WT(25), 'thud', -6); cue(WT(31), 'impact', -6); cue(WT(38), 'tick', -6); cue(WT(40), 'stamp', -5);
cue(WT(57), 'pop', -7); cue(WT(61), 'ding', -6); [WT(64), WT(65)].forEach((x) => { cue(x, 'stamp', -6); kick(x, 0.5, 0.3); }); cue(WT(68), 'stamp', -6); cue(WT(81), 'whoosh', -6);
