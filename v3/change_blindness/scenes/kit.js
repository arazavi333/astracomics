// ═════ Astra Comics v3 kit: panels, ink, tones, cast, comic captions (charcoal / white / gold / grey only) ═════
const AC = { paper: '#0E0E11', panel: '#17171B', ink: '#050506', white: '#F5F5F0', gold: '#FFD93D', grey: '#8C8C96', dgrey: '#2A2A30', lgrey: '#C9C9CF' };
const BANG = 'Bangers, Anton, "Fallback"';
const FR = (n) => n / 30;
C.red = '#FFD93D'; CR.red = '#FFD93D';
const _inkRing0 = inkRing; inkRing = (K, x, y, t, t0, o) => _inkRing0(K, x, y, t, t0, Object.assign({ pink: AC.gold, col: AC.gold }, o || {}));

// ── comic captions: Bangers, centred, white with heavy ink stroke, the phrase's keyword in gold, words pop on as spoken
CAP.y = 1470; CAP.maxW = 900; CAP.size = 78; CAP.maxWords = 5;
CAP.render = (ctx, t, sc, ph) => {
  const size = 78, lh = 84, maxW = 900, f = { font: BANG, weight: 400, size };
  const ws = ph.words.map(w => ({ ...w, up: w.disp.toUpperCase() })); const sp = size * 0.28;
  const lines = [[]]; let x = 0;
  for (const w of ws) { const wd = measure(ctx, w.up, f); if (x > 0 && x + wd > maxW) { lines.push([]); x = 0; } lines[lines.length - 1].push({ w, wd }); x += wd + sp; }
  const ex = clamp((t - ph.end) / 0.2), y0 = CAP.y - (lines.length - 1) * lh / 2;
  ctx.save(); ctx.globalAlpha *= 1 - E.inCubic(ex);
  lines.forEach((L, li) => {
    const tw = L.reduce((a, q) => a + q.wd, 0) + sp * (L.length - 1); let cx = 540 - tw / 2;
    for (const { w, wd } of L) {
      const dt = t - w.s + 0.12; if (dt >= 0) {
        const s = popScale(t, w.s - 0.12, { frames: 4, from: 0.55 }) * (w.em ? 1 + ring(dt - 0.1, 2.6, 7) * 0.06 : 1);
        ctx.save(); ctx.translate(cx + wd / 2, y0 + li * lh - ex * 30); ctx.scale(s, s); ctx.rotate((w.em ? -2 : 0) * D2R);
        text(ctx, w.up, 0, 0, { ...f, color: w.em ? AC.gold : AC.white, slw: 14, stroke: AC.ink });
        ctx.restore();
      }
      cx += wd + sp;
    }
  });
  ctx.restore();
};

// ── boiling ink path (re-seeded at 12 fps): the hand-drawn wobble on every panel border
const boilJ = (t, i, a = 1.6) => { const k = Math.floor(t * 12); return [(hash(k * 13.1 + i * 7.3) - 0.5) * 2 * a, (hash(k * 5.7 + i * 3.9 + 1) - 0.5) * 2 * a]; };
function inkRect(K, x, y, w, h, t, seed, o = {}) {
  const P = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map((p, i) => { const j = boilJ(t, i + seed * 4); return [p[0] + j[0], p[1] + j[1]]; });
  const path = () => { K.beginPath(); P.forEach((p, i) => i ? K.lineTo(p[0], p[1]) : K.moveTo(p[0], p[1])); K.closePath(); };
  K.save(); K.lineJoin = 'round';
  path(); K.lineWidth = o.outer ?? 20; K.strokeStyle = AC.ink; K.stroke();
  path(); K.lineWidth = o.inner ?? 8; K.strokeStyle = o.col || AC.white; K.stroke();
  K.restore();
}
// tone fill on the halftone layer: v = ink density 0..1 (0.12 light grey dots .. 0.5 heavy); gold = accent dots
function tone(T, x, y, w, h, v, grad = 0.4, gold = 0) {
  const g = T.createLinearGradient(0, y, 0, y + h); const c0 = Math.round(255 * (1 - v * (1 - grad))), c1 = Math.round(255 * (1 - v));
  g.addColorStop(0, `rgb(${c0},${c0},${c0})`); g.addColorStop(1, `rgb(${c1},${c1},${c1})`);
  T.fillStyle = g; T.fillRect(x, y, w, h);
  if (gold > 0) { T.save(); T.globalAlpha = gold; T.fillStyle = '#FF0000'; T.fillRect(x, y, w, h); T.restore(); }
}
// radial tone burst behind a hero (gold or grey dots)
function toneBurst(T, x, y, r, a, gold) {
  if (a <= 0) return; const g = T.createRadialGradient(x, y, 0, x, y, r);
  if (gold) { g.addColorStop(0, `rgba(255,0,0,${0.75 * a})`); g.addColorStop(1, 'rgba(255,0,0,0)'); }
  else { g.addColorStop(0, `rgba(0,0,0,${0.55 * a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); }
  T.fillStyle = g; T.fillRect(x - r, y - r, 2 * r, 2 * r);
}
// action lines radiating from a focus (comic emphasis), fading after t0
function actionLines(K, x, y, r0, r1, t, t0, o = {}) {
  const dt = t - t0; if (dt < 0 || dt > (o.life ?? 0.7)) return; const a = 1 - dt / (o.life ?? 0.7), n = o.n ?? 26;
  K.save(); K.globalAlpha *= a; K.strokeStyle = o.col || AC.white; K.lineCap = 'round';
  for (let i = 0; i < n; i++) { const an = i * TAU / n + hash(i * 3.1) * 0.2, rr0 = r0 + hash(i) * 40 + dt * 160, rr1 = r1 + hash(i * 2) * 60 + dt * 220;
    K.lineWidth = 3 + hash(i * 5) * 5; K.beginPath(); K.moveTo(x + Math.cos(an) * rr0, y + Math.sin(an) * rr0); K.lineTo(x + Math.cos(an) * rr1, y + Math.sin(an) * rr1); K.stroke(); }
  K.restore();
}
// a comic panel: slides/slams in (overshoot capped ~4%), tone fill, clipped content, boiling white-on-ink border.
// r = {x, y, w, h}; o.from 'L'|'R'|'T'|'B'|'pop'; o.dim 0..1 darkens it (inactive panel); fn(T, K) draws the content in panel space.
function panel(T, K, r, t, tIn, o, fn) {
  if (t < tIn - 0.001) return; const q = clamp((t - tIn) / (o.dur ?? 0.3)), e = mvBack(q, 1.25), from = o.from || 'pop';
  const off = (1 - e), dx = from === 'L' ? -1200 * off : from === 'R' ? 1200 * off : 0, dy = from === 'T' ? -1300 * off : from === 'B' ? 1300 * off : 0;
  const s = from === 'pop' ? lerp(0.6, 1, e) : 1, cx = r.x + r.w / 2, cy = r.y + r.h / 2, rot = (o.rot ?? 0) * (1 - e * 0.0);
  X([T, K], cx + dx, cy + dy, s, rot, () => {
    const x = -r.w / 2, y = -r.h / 2;
    for (const c of [T, K]) { c.save(); c.beginPath(); c.rect(x, y, r.w, r.h); c.clip(); }
    tone(T, x, y, r.w, r.h, o.tone ?? 0.16, 0.55, o.gold || 0);
    X([T, K], x + r.w / 2, y + r.h / 2, o.zoom ? o.zoom(t) : 1, 0, () => X([T, K], -r.w / 2, -r.h / 2, 1, 0, () => fn(T, K, r.w, r.h)));
    if (o.dim) { K.save(); K.globalAlpha = o.dim; K.fillStyle = AC.paper; K.fillRect(x, y, r.w, r.h); K.restore(); }
    for (const c of [T, K]) c.restore();
    inkRect(K, x, y, r.w, r.h, t, o.seed ?? 1);
  });
}
// camera push-in over a panel's life (3-6 %), eased in and out
const push = (t, t0, t1, amt = 0.05) => 1 + amt * E.inOutCubic(clamp((t - t0) / Math.max(0.1, t1 - t0)));

// ── cast (the classic engine's rig, re-skinned for the comic: white skin, ink + grey clothes, ONE gold accent each)
const LOOKS = {
  you: { skin: '#F2F0EA', hair: 'crop', hairColor: 'black', top: 'hoodie', topColor: '#3A3A42', innerColor: '#F5F5F0', cap: false, face: 'young', accessories: ['headphones'] },
  zajonc: { skin: '#F2F0EA', hair: 'swept', hairColor: 'darkbrown', top: 'collar', topColor: '#E9E9EE', glasses: true, glassesStyle: 'square', glassesColor: '#111111', glassesW: 6, beard: 'none', face: 'adult', slim: true },
  student: { skin: '#F2F0EA', hair: 'bun', hairColor: 'black', top: 'tee', topColor: '#2C2C33', innerColor: '#F5F5F0', face: 'young', lashes: true, accessories: ['earrings'] },
};
// a living character: blinks (seeded, every 2-4 s), breathes, drifts; st = pose/expression state (arms()/expr() output merged)
function person(T, K, who, x, y, s, t, st, seed = 1) {
  let blink = 0;
  for (let k = Math.floor(t / 3) - 1; k <= Math.floor(t / 3) + 1; k++) { const bt = k * 3 + 0.4 + hash(k * 7.7 + seed) * 1.0, d = t - bt; if (d >= 0 && d < FR(4)) blink = Math.max(blink, [0.5, 1, 1, 0.5][Math.floor(d * 30)] || 0); }
  const br = Math.sin(t * TAU / (2.8 + seed * 0.37) + seed * 1.7);
  const base = { x, y, s, look: LOOKS[who], blink, bob: br * 4, sy: 1 + br * 0.008, headTilt: noise1(t * 0.9 + seed * 9) * 2, lookX: noise1(t * 0.5 + seed) * 0.12, lookY: 0,
    jaw: 0, lipW: 0, press: 0.15, teeth: 0, tongue: 0, smile: 0.2, brow: 0 };
  const m = Object.assign({}, base, st);
  for (const k of ['headTilt', 'lookX', 'lookY', 'bob']) if (st[k] !== undefined) m[k] = st[k] + base[k];
  PRESENTER.draw(T, K, m);
}
// keyed expressions with anticipation + overshoot (spring) per numeric field: keys [[t, {smile, brow, ...}], ...]
function feel(t, keys) {
  const o = {}; const fields = new Set(); keys.forEach(([, v]) => Object.keys(v).forEach(k => fields.add(k)));
  for (const f of fields) { let last = 0; const kk = keys.map(([tt, v]) => { if (v[f] !== undefined) last = v[f]; return [tt, last]; }); o[f] = springTo(t, kk, 2.6, 0.5); }
  return o;
}

// ── props
function phoneProp(T, K, x, y, s, t, o = {}) {   // a phone playing a song: waveform, progress bar, play glyph
  X([T, K], x, y, s, o.rot ?? 0, () => {
    tone(T, -95, -175, 190, 350, 0.55);
    fillRR(K, -88, -168, 176, 336, 26, '#111114'); strokeRR(K, -92, -172, 184, 344, 30, AC.white, 7);
    fillRR(K, -70, -140, 140, 140, 14, AC.dgrey); text(K, '♪', 0, -48, { font: BANG, size: 96, color: o.gold ? AC.gold : AC.lgrey });
    for (let i = 0; i < 13; i++) { const h = 10 + Math.abs(Math.sin(t * 7 + i * 1.3)) * 44 * (o.level ?? 1); fillRR(K, -66 + i * 11, 48 - h / 2, 6, h, 3, i < (o.prog ?? 0.4) * 13 ? AC.gold : AC.grey); }
    fillRR(K, -66, 100, 132, 6, 3, AC.dgrey); fillRR(K, -66, 100, 132 * (o.prog ?? 0.4), 6, 3, AC.gold);
    if (o.btn) { const b = o.btn; circle(K, 0, 132, 18 * b.s, b.col || AC.white); K.fillStyle = AC.ink; K.beginPath(); K.moveTo(-5 * b.s, 122); K.lineTo(10 * b.s, 132); K.lineTo(-5 * b.s, 142); K.fill(); }
  });
}
function noteFx(K, x, y, t, n, gold) {   // music notes drifting up from a source
  for (let i = 0; i < n; i++) { const u = (t * 0.55 + i / n) % 1, nx = x + Math.sin(u * 5 + i * 2) * 40 + (i - n / 2) * 26, ny = y - u * 260;
    K.save(); K.globalAlpha = Math.sin(u * Math.PI); text(K, i % 2 ? '♪' : '♫', nx, ny, { font: BANG, size: 54 + 10 * hash(i), color: gold ? AC.gold : AC.lgrey, slw: 8, stroke: AC.ink }); K.restore(); }
}
function card(T, K, x, y, w, h, t, word, o = {}) {   // a study flash card with a made-up word
  X([T, K], x, y, o.s ?? 1, o.rot ?? 0, () => {
    tone(T, -w / 2 + 12, -h / 2 + 14, w, h, 0.6);
    fillRR(K, -w / 2, -h / 2, w, h, 12, AC.white); strokeRR(K, -w / 2, -h / 2, w, h, 12, AC.ink, 7);
    text(K, word, 0, 18, { font: BANG, size: o.size ?? 58, color: AC.ink, ls: 3 });
    if (o.tag) { X([K], w / 2 - 6, -h / 2 + 4, o.tagS ?? 1, 10, () => { fillRR(K, -62, -30, 124, 60, 30, o.tagGold ? AC.gold : AC.ink); strokeRR(K, -62, -30, 124, 60, 30, o.tagGold ? AC.ink : AC.white, 5); text(K, o.tag, 0, 16, { font: BANG, size: 44, color: o.tagGold ? AC.ink : AC.white }); }); }
  });
}
function chip(T, K, x, y, label, s, gold, t) {   // FAMILIAR / SAFE / GOOD chips
  const f = { font: BANG, size: 82 }, w = measure(K, label, f) + 90, h = 116;
  X([T, K], x, y, s, 0, () => { tone(T, -w / 2 + 12, -h / 2 + 14, w, h, 0.6); fillRR(K, -w / 2, -h / 2, w, h, 20, gold ? AC.gold : AC.white); strokeRR(K, -w / 2, -h / 2, w, h, 20, AC.ink, 8); text(K, label, 0, 30, { ...f, color: AC.ink, ls: 2 }); });
}
function burstStamp(T, K, x, y, label, t, t0, o = {}) {   // a jagged comic burst with a word, stamped on t0
  const st = stampKeys(t, t0); if (!st.on) return; const r = o.r ?? 150, n = 14;
  X([T, K], x, y + st.dy, st.s, o.rot ?? -8, () => {
    const pts = []; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, rr = i % 2 ? r * 0.72 : r * (1 + 0.08 * hash(i + 3)); pts.push([Math.cos(a) * rr * 1.25, Math.sin(a) * rr]); }
    K.save(); K.globalAlpha *= st.a; K.beginPath(); pts.forEach((p, i) => i ? K.lineTo(...p) : K.moveTo(...p)); K.closePath();
    K.fillStyle = o.gold === false ? AC.white : AC.gold; K.fill(); K.lineWidth = 9; K.strokeStyle = AC.ink; K.lineJoin = 'round'; K.stroke();
    text(K, label, 0, (o.size ?? 86) * 0.36, { font: BANG, size: o.size ?? 86, color: AC.ink, ls: 2 }); K.restore();
  });
  if (st.landed) inkRing(K, x, y, t, t0 + FR(3), { r0: r * 0.8, r1: r * 1.5, col: AC.white });
}
function brain(K, x, y, s, t, glow) {   // front-view ink brain: two hemispheres with folds
  X([K], x, y, s, 0, () => {
    K.save(); K.lineJoin = 'round'; K.lineCap = 'round';
    for (const sd of [-1, 1]) { K.beginPath(); for (let i = 0; i <= 28; i++) { const a = i / 28 * TAU, bump = 1 + 0.07 * Math.sin(a * 7 + sd); K.lineTo(sd * 78 + Math.cos(a) * 98 * bump, Math.sin(a) * 128 * bump); } K.closePath();
      K.fillStyle = glow ? AC.gold : AC.lgrey; K.fill(); K.lineWidth = 9; K.strokeStyle = AC.ink; K.stroke();
      K.lineWidth = 6; for (let j = 0; j < 4; j++) { const yy = -80 + j * 50; K.beginPath(); K.moveTo(sd * 20, yy); K.bezierCurveTo(sd * 70, yy - 30, sd * 100, yy + 30, sd * 150, yy - 6); K.stroke(); } }
    K.restore();
  });
}
function gArrow(K, x0, y0, x1, y1, p) { if (p <= 0) return; const x = lerp(x0, x1, p), y = lerp(y0, y1, p);
  K.save(); K.lineCap = 'round'; line(K, x0, y0, x, y, AC.ink, 22); line(K, x0, y0, x, y, AC.gold, 12);
  if (p > 0.9) { const a = Math.atan2(y1 - y0, x1 - x0); K.beginPath(); K.moveTo(x1 + Math.cos(a) * 18, y1 + Math.sin(a) * 18); K.lineTo(x1 - Math.cos(a - 0.55) * 52, y1 - Math.sin(a - 0.55) * 52); K.lineTo(x1 - Math.cos(a + 0.55) * 52, y1 - Math.sin(a + 0.55) * 52); K.closePath(); K.fillStyle = AC.gold; K.fill(); K.lineWidth = 7; K.strokeStyle = AC.ink; K.stroke(); }
  K.restore(); }
// SFX lettering (shown in a pause only; the text layer rule)
function sfxWord(K, x, y, w, t, t0, o = {}) { const p = popScale(t, t0, { frames: 4, from: 0.4 }); if (!p) return; const a = 1 - clamp((t - t0 - (o.hold ?? 0.6)) / 0.2); if (a <= 0) return;
  X([K], x, y, p, o.rot ?? -10, () => { K.save(); K.globalAlpha *= a; text(K, w, 0, 0, { font: BANG, size: o.size ?? 110, color: o.col || AC.gold, slw: 16, stroke: AC.ink, ls: 4 }); K.restore(); }); }
