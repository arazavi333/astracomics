// ═════ Mere exposure · 9 beats. Panels in scene space (x 30..1050, y -40..1230); captions own the band below. ═════
const FULL = { x: 30, y: -40, w: 1020, h: 1270 };
const TOP = { x: 30, y: -40, w: 1020, h: 470 }, BOT = { x: 30, y: 456, w: 1020, h: 774 };
const LEFT = { x: 30, y: -40, w: 498, h: 1270 }, RIGHT = { x: 552, y: -40, w: 498, h: 1270 };
const t0f = (k) => sceneStart(k), t1f = (k) => sceneEnd(k);
const F0 = { smile: -1, brow: -1, browTilt: 0.8, lookX: -0.6, lookY: 0.3, headTilt: -6, headTurn: -0.25 };   // frame 0 face (the loop returns to it)

// ── HOOK + LOVE + LOOP share one persistent hero panel: YOU, headphones on, a phone playing the song
function heroPanel(T, K, t, mode) {
  const sH = t0f('hook'), sLove = t0f('love'), sLoop = t0f('loop'), end = DUR;
  const tLove = WT(16), tTen = WT(10), tTimes = WT(12), tHated = WT(1);
  const loop = mode === 'loop';
  const keys = loop
    ? [[sLoop - 1, { smile: 1, brow: 0.8, browTilt: 0, lookX: 0.1, lookY: 0, headTilt: 3, headTurn: 0 }], [WT(84) - 0.1, F0]]
    : [[0, F0], [tHated - FR(2), { smile: -1, brow: -1, browTilt: 1, lookX: -0.7, lookY: 0.3, headTilt: -10, headTurn: -0.35 }],
       [tTen - FR(2), { smile: 0.2, brow: 0.3, browTilt: 0.2, lookX: -0.6, lookY: 0.2, headTilt: 0, headTurn: -0.2 }], [tLove - FR(3), { smile: 1, brow: 1, browTilt: 0, lookX: 0.1, lookY: -0.1, headTilt: 6, headTurn: 0 }]];
  const face = feel(t, keys);
  const love = !loop && t >= tLove - FR(2);
  const armSt = loop ? arms(t, [[sLoop - 1, WT(84) - 0.25, 'R', 'thumb']]) : arms(t, [[tHated - FR(2), tTen - 0.1, 'L', 'shrug'], [tLove - FR(2), end, 'R', 'fist']]);
  const zoom = loop ? (t) => lerp(1.05, 1.0, E.inOutCubic(clamp((t - sLoop) / Math.max(0.3, end - sLoop - 0.2)))) : (t) => push(t, 0, sLoop, 0.06);
  panel(T, K, FULL, t, loop ? sLoop - 1 : 0, { tone: 0.14, seed: 1, zoom }, (T, K, w, h) => {
    toneBurst(T, 560, 560, 560, 1, false);
    if (love) toneBurst(T, 560, 560, 520 * popScale(t, tLove, { frames: 5 }), 1, true);
    // window + city at night behind (mid-grey ink)
    K.save(); K.globalAlpha = 0.9; for (let i = 0; i < 9; i++) { const bx = 40 + i * 112, bh = 180 + 140 * hash(i * 4.1); fillRR(K, bx, 520 - bh, 96, bh + 400, 4, '#1F1F25'); for (let j = 0; j < 6; j++) if (hash(i * 9 + j) > 0.55) fillRR(K, bx + 18 + (j % 2) * 40, 540 - bh + 30 + Math.floor(j / 2) * 60, 18, 26, 3, hash(i + j) > 0.8 ? AC.gold : '#3A3A44'); } K.restore();
    noteFx(K, 300, 600, t, love ? 7 : 4, love);
    const I = ocb_idle(t, 1);
    phoneProp(T, K, 230 + I.dx, 690 + I.dy, 1.25, t, { rot: -8 + I.rot, gold: love, level: love ? 1 : 0.6, prog: clamp((t - 0) / 5) * 0.9 + 0.05 });
    person(T, K, 'you', 640, 1330, 1.02, t, Object.assign({}, face, armSt, { pointAng: -40 }), 1);
    if (!loop) {
      burstStamp(T, K, 815, 250, 'UGH!', t, tHated, { gold: false, r: 120, size: 72, rot: 8 });
      if (t >= tTen - 0.05 && t < tLove + 0.6) {   // play counter: x1 rolls to x11, lands on "times"
        const p = popScale(t, tTen - 0.05, { frames: 4 }), v = Math.round(lerp(1, 11, E.outCubic(clamp((t - tTen) / (tTimes - tTen)))));
        X([T, K], 830, 300, p, -6, () => { tone(T, -130, -70, 270, 150, 0.6); fillRR(K, -140, -78, 280, 156, 22, AC.white); strokeRR(K, -140, -78, 280, 156, 22, AC.ink, 8); text(K, 'PLAYS', 0, -26, { font: BANG, size: 40, color: AC.grey }); text(K, '×' + v, 0, 52, { font: BANG, size: 96, color: t >= tTimes ? AC.gold : AC.ink, slw: t >= tTimes ? 8 : 0, stroke: AC.ink }); });
        if (t >= tTimes) inkRing(K, 830, 300, t, tTimes, { r0: 120, r1: 220, col: AC.gold });
      }
      if (love) { burstStamp(T, K, 800, 330, 'LOVE IT!', t, tLove, { r: 150, size: 80 }); actionLines(K, 640, 700, 420, 640, t, tLove, { col: AC.gold }); }
    }
  });
}
SC.hook = { noChrome: true, draw: (T, K, t) => heroPanel(T, K, t, 'hook') };
SC.love = { noChrome: true, draw: (T, K, t) => heroPanel(T, K, t, 'love') };
SC.loop = { noChrome: true, draw: (T, K, t) => heroPanel(T, K, t, 'loop') };
kick(WT(16) - FR(1), 1.2, 0.8); cue(WT(1), 'stamp', -6); cue(WT(12), 'ding', -6); cue(WT(16), 'impact', -4); cue(WT(16) + 0.05, 'shimmer', -8);

// ── STUDY: 1968, Zajonc shows made-up words, some once, some 25 times
const WORDSET = ['TARVOK', 'MIBLEN', 'OSTRAY'];   // invented for the drawing (the study's own words are not shown)
SC.study = { noChrome: true, draw(T, K, t) {
  const s0 = t0f('study'), s1 = t1f('study'), t68 = WT(19), tRob = WT(20), tMade = WT(24), tOnce = WT(27), t25 = WT(30), tTimes = WT(31);
  const botOn = tRob - 0.2;
  panel(T, K, TOP, t, s0, { from: 'L', tone: 0.2, seed: 2, dim: t > botOn + 0.3 ? 0.35 : 0, zoom: (t) => push(t, s0, botOn, 0.05) }, (T, K, w, h) => {
    toneBurst(T, w / 2, h / 2, 420, 0.8, false);
    for (let i = 0; i < 5; i++) fillRR(K, 40 + i * 70, 60, 54, 340, 6, '#202027');
    const p = stampKeys(t, t68 - FR(1));
    if (p.on) X([T, K], w / 2 + 90, h / 2 + 10 + p.dy, p.s, -4, () => text(K, '1968', 0, 80, { font: BANG, size: 260, color: AC.gold, slw: 22, stroke: AC.ink, ls: 8 }));
    if (p.landed) actionLines(K, w / 2 + 90, h / 2, 260, 420, t, t68 + FR(3), { col: AC.white });
    text(K, 'UNIVERSITY OF MICHIGAN', w / 2 + 90, h - 46, { font: BANG, size: 38, color: AC.lgrey, ls: 3 });
  });
  panel(T, K, BOT, t, botOn, { from: 'R', tone: 0.16, seed: 3, zoom: (t) => push(t, botOn, s1, 0.05) }, (T, K, w, h) => {
    toneBurst(T, 700, 360, 460, 1, t >= tTimes);
    const look = t < tMade ? { lookX: 0.2 } : { lookX: 0.6, lookY: 0.1 };
    const face = feel(t, [[botOn, { smile: 0.3, brow: 0.3 }], [tOnce - FR(2), { smile: 0.4, brow: 0.6 }], [t25 - FR(2), { smile: 0.8, brow: 0.9 }]]);
    const a = arms(t, [[tRob, s1 + 1, 'L', 'present']]);
    person(T, K, 'zajonc', 250, h + 150 + enterY(t, botOn, 600) * 0.4, 0.8, t, Object.assign({}, face, look, a, { pointAng: -20, headTurn: 0.25 }), 2);
    // cards fly in on "made-up words"
    WORDSET.forEach((wd, i) => { const tl = tMade + i * FR(3); if (t < tl - 0.25) return; const fl = flyInCard(t, tl, 'R', { x: 720, y: 300 + i * 0 }); if (!fl.on) return;
      const fan = i === 0 ? 0 : clamp((t - tOnce) / 0.3);
      const xx = lerp(fl.x, 720 + (i - 1) * 40 * fan, fl.landed ? 1 : 0), rr = fl.landed ? (i - 1) * 6 * (1 + fan) : fl.rot;
      card(T, K, xx, 330 - i * 14, 330, 190, t, wd, { rot: rr, s: fl.s, tag: i === 0 && t >= tOnce ? '×1' : null, tagS: popScale(t, tOnce, { frames: 4 }) }); });
    // 25 times: a stack fans out fast, counter rolls to 25 and lands on "times"
    if (t >= t25 - 0.1) { const n = Math.round(lerp(1, 25, E.outCubic(clamp((t - t25 + 0.1) / (tTimes - t25 + 0.1)))));
      for (let k = 0; k < Math.min(n, 12); k++) card(T, K, 760 + k * 6, 620 - k * 10, 300, 170, t, WORDSET[1], { rot: -8 + k * 1.4, size: 52 });
      X([T, K], 860, 520, popScale(t, t25 - 0.1, { frames: 4 }), 8, () => { fillRR(K, -100, -56, 200, 112, 56, AC.gold); strokeRR(K, -100, -56, 200, 112, 56, AC.ink, 8); text(K, '×' + n, 0, 30, { font: BANG, size: 82, color: AC.ink }); });
      if (t >= tTimes) inkRing(K, 860, 520, t, tTimes, { r0: 110, r1: 200, col: AC.gold }); }
  });
} };
cue(WT(19), 'stamp', -5); cue(WT(24), 'swoosh', -7); cue(WT(27), 'pop', -8); cue(WT(31), 'ding', -6); kick(WT(19), 0.8, 0.6);

// ── RATE: the words seen most were rated as meaning something good (two meters)
function meter(T, K, x, y, v, gold, t, seed) {
  X([T, K], x, y, 1, 0, () => {
    K.save(); K.lineCap = 'round'; K.lineWidth = 30; K.strokeStyle = AC.ink; K.beginPath(); K.arc(0, 0, 170, Math.PI, 0); K.stroke();
    K.lineWidth = 20; K.strokeStyle = AC.dgrey; K.beginPath(); K.arc(0, 0, 170, Math.PI, 0); K.stroke();
    K.strokeStyle = gold ? AC.gold : AC.grey; K.beginPath(); K.arc(0, 0, 170, Math.PI, Math.PI + Math.PI * v); K.stroke(); K.restore();
    text(K, 'BAD', -170, 60, { font: BANG, size: 42, color: AC.lgrey }); text(K, 'GOOD', 170, 60, { font: BANG, size: 42, color: gold ? AC.gold : AC.lgrey });
    const a = Math.PI + Math.PI * v + Math.sin(t * 9 + seed) * 0.02; line(K, 0, 0, Math.cos(a) * 150, Math.sin(a) * 150, AC.ink, 16); line(K, 0, 0, Math.cos(a) * 150, Math.sin(a) * 150, AC.white, 8); circle(K, 0, 0, 20, AC.white, AC.ink, 6);
  });
}
SC.rate = { noChrome: true, draw(T, K, t) {
  const s0 = t0f('rate'), s1 = t1f('rate'), tRated = WT(37), tGood = WT(41), tMost = WT(35);
  const vL = springTo(t, [[0, 0.02], [tRated, 0.34]], 2.4, 0.45), vR = springTo(t, [[0, 0.02], [tRated, 0.4], [tGood - FR(2), 0.94]], 2.6, 0.42);
  panel(T, K, LEFT, t, s0, { from: 'L', tone: 0.18, seed: 4, dim: t >= tMost ? 0.3 : 0 }, (T, K, w, h) => {
    text(K, 'SEEN ONCE', w / 2, 120, { font: BANG, size: 70, color: AC.white, slw: 12, stroke: AC.ink });
    card(T, K, w / 2, 430, 380, 210, t, WORDSET[0], { rot: -4, tag: '×1' });
    if (t >= tRated - 0.2) X([T, K], 0, 0, popScale(t, tRated - 0.2, { frames: 4 }), 0, () => meter(T, K, w / 2, 900, vL, false, t, 1));
  });
  panel(T, K, RIGHT, t, s0 + 0.12, { from: 'R', tone: 0.18, seed: 5, gold: t >= tGood ? 0.25 : 0 }, (T, K, w, h) => {
    toneBurst(T, w / 2, 450, 380, 1, t >= tGood);
    text(K, 'SEEN 25×', w / 2, 120, { font: BANG, size: 70, color: AC.gold, slw: 12, stroke: AC.ink });
    for (let k = 0; k < 6; k++) card(T, K, w / 2 + k * 5, 470 - k * 9, 380, 210, t, WORDSET[1], { rot: 5 - k * 1.5 });
    X([T, K], w - 90, 330, 1, 10, () => { fillRR(K, -70, -36, 140, 72, 36, AC.gold); strokeRR(K, -70, -36, 140, 72, 36, AC.ink, 6); text(K, '×25', 0, 20, { font: BANG, size: 52, color: AC.ink }); });
    if (t >= tRated - 0.1) X([T, K], 0, 0, popScale(t, tRated - 0.1, { frames: 4 }), 0, () => meter(T, K, w / 2, 900, vR, t >= tGood - FR(2), t, 2));
    if (t >= tGood) { inkRing(K, w / 2 + 170, 900, t, tGood, { r0: 50, r1: 150, col: AC.gold }); actionLines(K, w / 2, 450, 260, 420, t, tGood, { col: AC.gold }); }
  });
} };
cue(WT(37), 'tick', -6); cue(WT(41), 'ding', -5); kick(WT(41), 0.7, 0.4);

// ── SAME: nothing about the words changed, only how familiar they felt
SC.same = { noChrome: true, draw(T, K, t) {
  const s0 = t0f('same'), s1 = t1f('same'), tCh = WT(46), tFam = WT(49), tFelt = WT(51);
  panel(T, K, FULL, t, s0, { from: 'pop', tone: 0.15, seed: 6, zoom: (t) => push(t, s0, s1, 0.05) }, (T, K, w, h) => {
    const split = E.outBack(clamp((t - (tCh - 0.15)) / 0.3));
    toneBurst(T, w / 2, 380, 460, 1, t >= tFam);
    card(T, K, w / 2 - 230 * split, 380, 380, 210, t, WORDSET[0], { rot: -4 });
    if (split > 0) { card(T, K, w / 2 + 230 * split, 380, 380, 210, t, WORDSET[0], { rot: 4, s: split }); X([K], w / 2, 380, split, 0, () => text(K, '=', 0, 40, { font: BANG, size: 150, color: AC.white, slw: 16, stroke: AC.ink })); }
    const face = feel(t, [[s0, { smile: -0.1, brow: 0.1, browTilt: 0.5 }], [tFam - FR(2), { smile: 0.95, brow: 0.7, browTilt: 0 }]]);
    const a = arms(t, [[tFelt - 0.1, s1 + 1, 'R', 'hold']]);
    person(T, K, 'student', 540, h + 200, 0.92, t, Object.assign({}, face, a, { lookX: 0, lookY: -0.6, headTilt: t > tFam ? 4 : -3 }), 3);
    if (t >= tFam) { halftoneGlow(K, w / 2, 380, 300, 170, 0.5 * clamp((t - tFam) / 0.2), { col: AC.gold }); }
    burstStamp(T, K, 820, 660, 'SAME!', t, tCh + FR(2), { gold: false, r: 100, size: 70, rot: 8 });
  });
} };
cue(WT(46), 'whoosh', -8); cue(WT(49), 'shimmer', -6);

// ── WHY: your brain reads familiar as safe, and safe as good
SC.why = { noChrome: true, draw(T, K, t) {
  const s0 = t0f('why'), s1 = t1f('why'), tBr = WT(56), tFam = WT(58), tSafe = WT(60), tGood = WT(64);
  panel(T, K, FULL, t, s0, { from: 'B', tone: 0.14, seed: 7, zoom: (t) => push(t, s0, s1, 0.04) }, (T, K, w, h) => {
    toneBurst(T, w / 2, 220, 380, 1, t >= tGood);
    const pb = popScale(t, tBr - FR(2), { frames: 5 }); if (pb) X([T, K], w / 2, 210 + Math.sin(t * 2.2) * 6, pb * (1 + 0.04 * Math.sin(t * 3)), 0, () => brain(K, 0, 0, 1.05, t, t >= tGood));
    const ys = [520, 790, 1060]; const lab = ['FAMILIAR', 'SAFE', 'GOOD'], tt = [tFam, tSafe, tGood];
    gArrow(K, w / 2, ys[0] + 64, w / 2, ys[1] - 70, clamp((t - (tSafe - 0.3)) / 0.3));
    gArrow(K, w / 2, ys[1] + 64, w / 2, ys[2] - 70, clamp((t - (tGood - 0.3)) / 0.3));
    lab.forEach((L, i) => { const p = popScale(t, tt[i] - FR(2), { frames: 4, ring: 0.08 }); if (p) chip(T, K, w / 2 + Math.sin(t * 1.7 + i) * 6, ys[i], L, p, i === 2, t); });
    if (t >= tGood) { inkRing(K, w / 2, ys[2], t, tGood, { r0: 120, r1: 260, col: AC.gold }); actionLines(K, w / 2, ys[2], 230, 380, t, tGood, { col: AC.gold }); }
  });
} };
cue(WT(56), 'pop', -7); cue(WT(58), 'pop', -8); cue(WT(60) - 0.2, 'swoosh', -8); cue(WT(64) - 0.2, 'swoosh', -8); cue(WT(64), 'ding', -5); kick(WT(64), 0.6, 0.3);

// ── NAME: it's called the mere exposure effect
SC.name = { noChrome: true, draw(T, K, t) {
  const s0 = t0f('name'), s1 = t1f('name'), tt = [WT(68), WT(69), WT(70)];
  panel(T, K, FULL, t, s0, { from: 'pop', tone: 0.12, seed: 8, gold: 0.12, zoom: (t) => push(t, s0, s1, 0.05) }, (T, K, w, h) => {
    toneBurst(T, w / 2, 420, 520, 1, true);
    ['MERE', 'EXPOSURE', 'EFFECT'].forEach((L, i) => { const st = stampKeys(t, tt[i] - FR(1)); if (!st.on) return;
      X([T, K], w / 2, 230 + i * 190 + st.dy, st.s, -3 + i * 2, () => text(K, L, 0, 60, { font: BANG, size: i === 1 ? 190 : 170, color: i === 1 ? AC.gold : AC.white, slw: 22, stroke: AC.ink, ls: 6 }));
      if (st.landed) actionLines(K, w / 2, 230 + i * 190, 300, 470, t, tt[i] + FR(3), { n: 18 }); });
    const face = feel(t, [[s0, { smile: 0.6, brow: 0.5 }], [tt[2], { smile: 0.9, brow: 0.8 }]]);
    person(T, K, 'zajonc', 250, h + 170, 0.72, t, Object.assign({}, face, arms(t, [[tt[0], s1 + 1, 'R', 'thumb']]), { lookX: 0.4, lookY: -0.3, headNod: pulses(t, tt) * 0.4 }), 4);
    const pc = popScale(t, tt[2] + 0.2, { frames: 4 }); if (pc) X([T, K], 760, 1000, pc, -4, () => { fillRR(K, -200, -46, 400, 92, 46, AC.gold); strokeRR(K, -200, -46, 400, 92, 46, AC.ink, 7); text(K, 'ZAJONC · 1968', 0, 18, { font: BANG, size: 50, color: AC.ink, ls: 2 }); });
  });
} };
[WT(68), WT(69), WT(70)].forEach((x, i) => { cue(x, 'stamp', -6 - i); kick(x, 0.5, 0.3); });

// ── TAKE: before you reject something new today, give it a second listen
SC.take = { noChrome: true, draw(T, K, t) {
  const s0 = t0f('take'), s1 = t1f('take'), tRej = WT(73), tNew = WT(75), tSec = WT(80), tLis = WT(81);
  panel(T, K, FULL, t, s0, { from: 'L', tone: 0.15, seed: 9, zoom: (t) => push(t, s0, s1, 0.05) }, (T, K, w, h) => {
    toneBurst(T, 300, 600, 420, 1, t >= tLis);
    const I = ocb_idle(t, 4);
    const press = popScale(t, tLis - FR(1), { frames: 3, from: 1.6 });
    phoneProp(T, K, 300 + I.dx, 640 + I.dy, 1.35, t, { rot: -6, gold: t >= tLis, level: t >= tLis ? 1 : 0.15, prog: t >= tLis ? clamp((t - tLis) / 3) : 0.05, btn: { s: press ? 1.3 / press + 0.4 : 1, col: t >= tLis ? AC.gold : AC.white } });
    // SKIP button shakes on "reject"
    if (t < tLis) { const sh = t >= tRej && t < tSec ? Math.sin(t * 60) * 6 : 0; X([T, K], 300 + sh, 1010, popScale(t, tRej - 0.1, { frames: 4 }), 0, () => { fillRR(K, -120, -44, 240, 88, 44, AC.ink); strokeRR(K, -120, -44, 240, 88, 44, AC.white, 6); text(K, 'SKIP ✕', 0, 18, { font: BANG, size: 52, color: AC.white }); }); }
    const pn = popScale(t, tNew - FR(1), { frames: 4 }); if (pn) X([T, K], 470, 400, pn, 12, () => { fillRR(K, -80, -40, 160, 80, 14, AC.white); strokeRR(K, -80, -40, 160, 80, 14, AC.ink, 7); text(K, 'NEW', 0, 22, { font: BANG, size: 60, color: AC.ink }); });
    burstStamp(T, K, 330, 230, 'PLAY ×2', t, tSec, { r: 120, size: 64, rot: -6 });
    if (t >= tLis) noteFx(K, 320, 560, t, 6, true);
    const face = feel(t, [[s0, { smile: -0.2, brow: -0.2, browTilt: 0.5, lookX: -0.5, lookY: 0.2 }], [tSec - FR(2), { smile: 0.4, brow: 0.5, browTilt: 0.2, lookX: -0.5, lookY: 0.2 }], [tLis - FR(2), { smile: 1, brow: 0.8, browTilt: 0, lookX: -0.2, lookY: 0 }]]);
    person(T, K, 'you', 760, h + 140, 0.98, t, Object.assign({}, face, arms(t, [[tRej - 0.1, tSec, 'L', 'point'], [tLis - 0.05, s1 + 1, 'L', 'thumb']]), { pointAng: -10, headTurn: -0.3 }), 5);
  });
} };
cue(WT(73), 'tick', -7); cue(WT(75), 'pop', -8); cue(WT(80), 'stamp', -6); cue(WT(81), 'click', -4); kick(WT(81), 0.6, 0.3);
