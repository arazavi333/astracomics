// ═════ presenter-style reel: hero props on halftone paper, presenter docked bottom-right, one physical beat per stressed word ═════
const GD = '#B8860B', INK = '#111111';
const FRM = (n) => n / 30;
// a phone playing the song (persistent hero of hook + take)
function songPhone(K, t, o = {}) {
  const w = 300, h = 560; ocb_depth(K, -w / 2, -h / 2, w, h, 44, 1.2); fillRR(K, -w / 2, -h / 2, w, h, 44, '#16161A'); strokeRR(K, -w / 2, -h / 2, w, h, 44, INK, 6);
  fillRR(K, -w / 2 + 16, -h / 2 + 16, w - 32, h - 32, 32, '#FFFFFF');
  fillRR(K, -100, -220, 200, 200, 22, o.hot ? GD : '#2B2B30'); text(K, '♪', 0, -86, { font: F.anton, size: 130, color: '#FFFFFF' });
  ac_tx(K, 'Track 07', 0, 40, 34, INK, 800); ac_tx(K, 'new single', 0, 78, 24, AC_GREY, 600, 'center', F.mono);
  vs_wave(K, -110, 140, 220, 60, t, 3, o.hot ? GD : '#9A9590');
  fillRR(K, -110, 196, 220, 8, 4, '#E5E1DC'); fillRR(K, -110, 196, 220 * (o.prog ?? 0.3), 8, 4, o.hot ? GD : INK);
  const b = o.btn ?? 1; circle(K, 0, 236, 30 * b, o.hot ? GD : INK); K.fillStyle = '#FFFFFF'; K.beginPath(); K.moveTo(-9 * b, 220); K.lineTo(15 * b, 236); K.lineTo(-9 * b, 252); K.fill();
  ocb_boil(K, -w / 2, -h / 2, w, h, 44, INK, 5, t, 2); ocb_gloss(K, -w / 2, -h / 2, w, h, 44, t, { a: 0.08 });
}
function flash(K, word, t, i, o = {}) {   // a study flash card with a made-up word
  const w = o.w ?? 360, h = o.h ?? 210; ocb_depth(K, -w / 2, -h / 2, w, h, 18, 0.8); fillRR(K, -w / 2, -h / 2, w, h, 18, '#FFFFFF');
  text(K, word, 0, 24, { font: F.anton, size: o.size ?? 70, color: INK, ls: 4 }); ocb_boil(K, -w / 2, -h / 2, w, h, 18, INK, 5, t, i);
  if (o.tag) X([K], w / 2 - 10, -h / 2 + 6, o.tagS ?? 1, 10, () => vs_pill(K, o.tag, 130, o.tagGold ? GD : INK, '#FFFFFF', 38));
}
function counter(K, x, y, a, b, t, t0, t1, label, o = {}) {   // a card with a rolling number that lands on t1
  if (t < t0) return; const v = Math.round(lerp(a, b, E.outCubic(clamp((t - t0) / Math.max(0.05, t1 - t0))))), done = t >= t1;
  X([K], x, y, popScale(t, t0, { frames: 4 }), o.rot ?? -4, () => { ocb_depth(K, -150, -90, 300, 180, 24, 1); fillRR(K, -150, -90, 300, 180, 24, '#FFFFFF'); strokeRR(K, -150, -90, 300, 180, 24, INK, 5);
    ac_tx(K, label, 0, -36, 28, AC_GREY, 800, 'center', F.mono); text(K, '×' + v, 0, 64, { font: F.anton, size: 110, color: done ? GD : INK }); });
  if (done) tickBurst(K, x, y, t, t1, { r0: 200, n: 12, frames: 4 });
}
const WORDS3 = ['TARVOK', 'MIBLEN', 'OSTRAY'];   // invented for the drawing

// ── 01 HOOK: you hated this song / then ten more plays / now you love it  (and the loop returns here)
(() => {
  const S0 = 0, S1 = CUT.study, tH = WT(1), tTen = WT(10), tTimes = WT(12), tLove = WT(16);
  cue(tH, 'stamp', -6); cue(tTimes, 'ding', -6); cue(tLove, 'impact', -5); cue(tLove + 0.05, 'shimmer', -8);
  const DRIFT = ocb_drift([S0, tH, tTen, tTimes, tLove, S1 + 0.4], 1.3);
  const MOODS = [['no', S0, tTen - 0.1], ['mouth', tTen - 0.1, tLove - 0.1], ['celebrate', tLove - 0.1, S1 + 1]];
  crScene('hook', { S0, S1, label: '// 01 · astra dv', moods: MOODS, lean: false, ambient: false, rate: 0.006, look: (t) => [470, 760] }, (T, K, t) => {
    const d = DRIFT(t);
    ocb_stage(T, K, t, d, { push: [[tH + FRM(2), 0.04], [tLove + FRM(2), 0.06]], jolts: [tH, tLove], focus: [470, 800] }, () => {
      const I = ocb_idle(t, 1), love = t >= tLove;
      if (love) halftoneGlow(K, 470, 780, 360, 420, 0.5 * clamp((t - tLove) / 0.15), { col: GD });
      X([T, K], 470 + I.dx + d.x * 0.2, 800 + I.dy + d.y * 0.2, (love ? 1 + 0.06 * Math.max(0, 1 - (t - tLove) / 0.2) : 1) * I.s, -5 + I.rot, () => { K.save(); ocb_skew(K, t, 1, 0.5); songPhone(K, t, { hot: love, prog: clamp(t / 5.5), btn: 1 }); K.restore(); });
      // thumbs-down stamp on "hated", then the red X rolls off when the plays start
      if (t < tTen + 0.4) { const r = t >= tTen ? rollOff(t, tTen, { dir: -1, v: 2600 }) : { dx: 0, rot: 0 }; X([K], 760 + r.dx, 460, 1, r.rot, () => rubberStamp(T, K, 'NOPE', 0, 0, t, tH - FRM(1), { size: 76, col: INK, rot: 8 })); }
      counter(K, 780, 520, 1, 11, t, tTen - 0.05, tTimes, 'PLAYS');
      if (love) { rubberStamp(T, K, 'LOVE IT', 760, 1080, t, tLove - FRM(1), { size: 88, col: GD, rot: -8 }); riseHearts(K, 470, 520, t, 6); ocb_sparkles(K, 470, 800, t, tLove + FRM(2), { rx: 260, ry: 320, n: 9 }); }
    });
  });
})();

// ── 02 STUDY: 1968 · Zajonc · made-up words once vs 25 times · rated good
(() => {
  const S0 = CUT.study, S1 = CUT.why, t68 = WT(19), tRob = WT(20), tMade = WT(24), tOnce = WT(27), t25 = WT(30), tTimes = WT(31), tRated = WT(37), tGood = WT(41);
  cue(t68, 'stamp', -5); cue(tMade, 'swoosh', -7); cue(tOnce, 'pop', -8); cue(tTimes, 'ding', -6); cue(tRated, 'tick', -6); cue(tGood, 'ding', -5);
  const DRIFT = ocb_drift([S0, t68, tMade, t25, tRated, tGood, S1 + 0.4], 2.1);
  const MOODS = [['pointUp', S0, tMade, { side: 'L' }], ['nod', tMade, t25], ['mouth', t25, tRated], ['thumbs', tRated, S1 + 1]];
  crScene('study', { S0, S1, label: '// 02 · the 1968 study', moods: MOODS, lean: false, ambient: false, rate: 0.006, look: (t) => t < tMade ? [520, 520] : [540, 820] }, (T, K, t) => {
    const d = DRIFT(t);
    ocb_stage(T, K, t, d, { push: [[t68 + FRM(2), 0.05], [tTimes, 0.04], [tGood + FRM(2), 0.05]], jolts: [t68, tGood], focus: [540, 800] }, () => {
      // the year + name card, shrinks into the corner when the cards arrive
      const shrink = E.inOutCubic(clamp((t - (tMade - 0.2)) / 0.35)), st = stampKeys(t, t68 - FRM(1));
      if (st.on) X([K], lerp(540, 850, shrink) + d.x * 0.1, lerp(620, 520, shrink) + st.dy, st.s * lerp(1, 0.55, shrink), -4, () => {
        ocb_depth(K, -260, -150, 520, 300, 26, 1); fillRR(K, -260, -150, 520, 300, 26, '#FFFFFF'); text(K, '1968', 0, 40, { font: F.anton, size: 170, color: GD });
        if (t >= tRob) ac_tx(K, 'ROBERT ZAJONC', 0, 115, 36, INK, 800, 'center', F.mono); ocb_boil(K, -260, -150, 520, 300, 26, INK, 5, t, 1); });
      // flash cards
      WORDS3.forEach((w, i) => { const tl = tMade + i * FRM(3); const fl = flyInCard(t, tl, i % 2 ? 'L' : 'R', { x: 600, y: 760 }); if (!fl.on) return;
        const gone = t >= tRated - 0.3 ? clamp((t - tRated + 0.3) / 0.3) : 0; if (i > 0 && gone >= 1) return;
        X([K], fl.x + d.x * 0.2 + (i - 1) * 30, fl.y + i * -14 + d.y * 0.2, fl.s * (i > 0 ? 1 - gone : 1), fl.landed ? (i - 1) * 7 : fl.rot, () => flash(K, w, t, i + 2, { tag: i === 0 && t >= tOnce ? '×1' : null, tagS: popScale(t, tOnce, { frames: 4 }) })); });
      if (t < tRated - 0.15) counter(K, 820, 1000, 1, 25, t, t25 - 0.1, tTimes, 'SEEN');
      // rating meter on "rated", swings to GOOD on "good"
      if (t >= tRated - 0.1) { const v = springTo(t, [[0, 0.1], [tRated, 0.45], [tGood - FRM(2), 0.95]], 2.6, 0.42);
        X([K], 540 + d.x * 0.15, 1100 + d.y * 0.15, popScale(t, tRated - 0.1, { frames: 4 }), 0, () => {
          ocb_depth(K, -230, -150, 460, 250, 24, 0.8); fillRR(K, -230, -150, 460, 250, 24, '#FFFFFF'); strokeRR(K, -230, -150, 460, 250, 24, INK, 5);
          K.save(); K.lineCap = 'round'; K.lineWidth = 22; K.strokeStyle = '#E5E1DC'; K.beginPath(); K.arc(0, 50, 150, Math.PI, 0); K.stroke(); K.strokeStyle = t >= tGood ? GD : INK; K.beginPath(); K.arc(0, 50, 150, Math.PI, Math.PI * (1 + v)); K.stroke(); K.restore();
          ac_tx(K, 'BAD', -150, 92, 26, AC_GREY, 800, 'center', F.mono); ac_tx(K, 'GOOD', 150, 92, 26, t >= tGood ? GD : AC_GREY, 800, 'center', F.mono); });
        if (t >= tGood) rubberStamp(T, K, 'GOOD', 820, 880, t, tGood - FRM(1), { size: 70, col: GD, rot: 10 }); }
    });
  });
})();

// ── 03 WHY: nothing changed, only familiar · brain reads familiar as safe, safe as good · the mere exposure effect
(() => {
  const S0 = CUT.why, S1 = CUT.take, tCh = WT(46), tFam = WT(49), tBr = WT(56), tFam2 = WT(58), tSafe = WT(60), tGood = WT(64), tN = [WT(68), WT(69), WT(70)];
  cue(tCh, 'whoosh', -8); cue(tFam, 'shimmer', -7); cue(tFam2, 'pop', -8); cue(tSafe, 'pop', -8); cue(tGood, 'ding', -5); tN.forEach((x) => cue(x, 'stamp', -7));
  const DRIFT = ocb_drift([S0, tCh, tFam, tBr, tSafe, tGood, tN[0], S1 + 0.4], 3.3);
  const MOODS = [['no', S0, tFam - 0.1], ['nod', tFam - 0.1, tBr], ['pointUp', tBr, tN[0] - 0.1, { side: 'L' }], ['celebrate', tN[0] - 0.1, S1 + 1]];
  crScene('why', { S0, S1, label: '// 03 · why it happens', moods: MOODS, lean: false, ambient: false, rate: 0.006, look: (t) => [540, 700] }, (T, K, t) => {
    const d = DRIFT(t);
    ocb_stage(T, K, t, d, { push: [[tFam + FRM(2), 0.04], [tGood + FRM(2), 0.05], [tN[2], 0.05]], jolts: [tGood, tN[2]], focus: [540, 760] }, () => {
      const ph1 = t < tBr - 0.25, ph3 = t >= tN[0] - 0.15;
      if (ph1) { const sp = E.outBack(clamp((t - (tCh - 0.15)) / 0.3));
        X([K], 540 - 220 * sp + d.x * 0.2, 640 + d.y * 0.2, 0.85, -4, () => flash(K, WORDS3[0], t, 2));
        if (sp > 0) { X([K], 540 + 220 * sp + d.x * 0.2, 640 + d.y * 0.2, 0.85 * sp, 4, () => flash(K, WORDS3[0], t, 3)); X([K], 540, 650, sp, 0, () => text(K, '=', 0, 40, { font: F.anton, size: 140, color: INK })); }
        rubberStamp(T, K, 'SAME', 540, 900, t, tCh + FRM(2), { size: 76, col: INK, rot: -6 });
        if (t >= tFam) { halftoneGlow(K, 540, 640, 420, 200, 0.45 * clamp((t - tFam) / 0.2), { col: GD }); X([K], 540, 1060, popScale(t, tFam, { frames: 4 }), -3, () => vs_pill(K, 'FEELS FAMILIAR', 420, GD, '#FFFFFF', 36)); }
      } else if (!ph3) {
        const ys = [740, 950, 1160], lab = ['FAMILIAR', 'SAFE', 'GOOD'], tt = [tFam2, tSafe, tGood];
        X([K], 540, 560, popScale(t, tBr - 0.25, { frames: 5 }), 0, () => { ocb_depth(K, -150, -100, 300, 200, 100, 0.8); fillRR(K, -150, -100, 300, 200, 100, '#FFFFFF'); strokeRR(K, -150, -100, 300, 200, 100, INK, 5); ac_tx(K, 'YOUR BRAIN', 0, 14, 40, INK, 900, 'center', F.anton); });
        for (let i = 1; i < 3; i++) { const p = clamp((t - (tt[i] - 0.3)) / 0.3); if (p > 0) arrow(K, 540, ys[i - 1] + 60, 540, ys[i - 1] + 60 + (ys[i] - ys[i - 1] - 120) * p, 1, { col: GD, lw: 9, bend: 0 }); }
        lab.forEach((L, i) => { const p = popScale(t, tt[i] - FRM(2), { frames: 4 }); if (p) X([K], 540 + Math.sin(t * 1.6 + i) * 5, ys[i], p, i % 2 ? 2 : -2, () => vs_pill(K, L, 380, i === 2 ? GD : INK, '#FFFFFF', 44)); });
        if (t >= tGood) tickBurst(K, 540, ys[2], t, tGood, { r0: 260, n: 12, frames: 4 });
      } else {
        ['MERE', 'EXPOSURE', 'EFFECT'].forEach((L, i) => { const st = stampKeys(t, tN[i] - FRM(1)); if (!st.on) return;
          X([K], 590, 560 + i * 190 + st.dy, st.s, -3 + i * 2, () => text(K, L, 0, 60, { font: F.anton, size: i === 1 ? 170 : 150, color: i === 1 ? GD : INK })); });
        X([K], 590, 1180, popScale(t, tN[2] + 0.15, { frames: 4 }), -3, () => vs_pill(K, 'ZAJONC · 1968', 380, INK, '#FFFFFF', 36));
      }
    });
  });
})();

// ── 04 TAKE + LOOP: before you reject something new, give it a second listen · remember that song
(() => {
  const S0 = CUT.take, S1 = DUR + 1, tRej = WT(73), tNew = WT(75), tSec = WT(80), tLis = WT(81), tRem = WT(82);
  cue(tRej, 'tick', -7); cue(tNew, 'pop', -8); cue(tSec, 'stamp', -6); cue(tLis, 'click', -4);
  const DRIFT = ocb_drift([S0, tRej, tNew, tSec, tLis, tRem, DUR + 0.4], 4.1);
  const MOODS = [['no', S0, tSec - 0.1], ['pointUp', tSec - 0.1, tRem, { side: 'L' }], ['thumbs', tRem, S1]];
  crScene('take', { S0, S1, label: '// 04 · try it today', moods: MOODS, lean: false, ambient: false, rate: 0.006, look: (t) => [470, 780] }, (T, K, t) => {
    const d = DRIFT(t);
    ocb_stage(T, K, t, d, { push: [[tLis + FRM(2), 0.06]], jolts: [tLis], focus: [470, 800] }, () => {
      const I = ocb_idle(t, 1), on = t >= tLis && t < tRem + 0.2, press = on ? 1 + 0.5 * Math.max(0, 1 - (t - tLis) / 0.15) : 1;
      if (on) halftoneGlow(K, 470, 780, 360, 420, 0.45, { col: GD });
      X([T, K], 470 + I.dx + d.x * 0.2, 800 + I.dy + d.y * 0.2, I.s, -5 + I.rot, () => { K.save(); ocb_skew(K, t, 1, 0.5); songPhone(K, t, { hot: on, prog: on ? clamp((t - tLis) / 4) : 0.02, btn: press }); K.restore(); });
      if (t < tLis) { const sh = t >= tRej ? Math.sin(t * 60) * 5 : 0; X([K], 470 + sh, 1170, popScale(t, tRej - 0.1, { frames: 4 }), 0, () => vs_pill(K, 'SKIP  ✕', 240, INK, '#FFFFFF', 38)); }
      if (t >= tNew && t < tRem) X([K], 720, 480, popScale(t, tNew - FRM(1), { frames: 4 }), 10, () => vs_pill(K, 'NEW', 170, GD, '#FFFFFF', 40));
      if (t < tRem) rubberStamp(T, K, 'PLAY AGAIN', 760, 1120, t, tSec - FRM(1), { size: 64, col: GD, rot: -8 });
      if (on) riseHearts(K, 470, 520, t, 5);
      if (t >= tRem) rubberStamp(T, K, 'NOPE', 760, 460, t, WT(84) - FRM(1), { size: 76, col: INK, rot: 8 });
    });
  });
})();
