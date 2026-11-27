// Arrow Path stickman skit: "tangled earphones" (each cable = an arrow; pull the free one first)
import { kit } from '../../lib/kit.mjs';
import { P01, boardCard, order as solveOrder, isFree, dir, snake } from '../../lib/apboard.mjs';
const ORD = solveOrder(P01);
const K = await kit(import.meta.url, { lead: 0.3, tail: 2.2 });
const { S, at, R } = K;
const { fig, text, writeText, strokePath, circlePts, fillPoly, pop, ramp, ss, lerp, clamp, marks, sweat, crossMark, bubble } = R;
const RED = '#e0452f', GREEN = '#2f9a5a', NAVY = '#27406b', MINT = '#409f85';
const COLS = ['#e0452f', '#2f7fd8', '#f2a81d', '#2f9a5a', '#8e5bd6', '#ef6aa8', '#1d1d1f', '#18a3a0'];
const LONG = P01.arrows.filter(a => !isFree(a, P01.arrows)).sort((a, b) => b.points.length - a.points.length)[0].id;

// the tangle: the real level drawn as earphone cables with plugs
function tangle(ctx, cx, cy, c, t, { gone = {}, ring = null, shake = {}, red = null, alpha = 1, tight = 0 } = {}) {
  const ox = cx - (P01.cols - 1) * c / 2, oy = cy - (P01.rows - 1) * c / 2; const P = ([u, v]) => [ox + u * c, oy + v * c];
  ctx.save(); ctx.globalAlpha = alpha; ctx.beginPath(); ctx.rect(0, 300, 1080, 1060); ctx.clip();
  for (const a of P01.arrows) {
    let pts = a.points; if (gone[a.id] != null && t >= gone[a.id]) { pts = snake(a, (t - gone[a.id]) * 0.8); if (pts.length < 2) continue; }
    let sx = 0; if (shake[a.id] != null && t > shake[a.id] && t < shake[a.id] + 0.5) sx = Math.sin((t - shake[a.id]) * 60) * c * 0.08;
    const sq = 1 - tight * 0.08; const Q = pts.map(p => { const [x, y] = P(p); return [cx + (x - cx) * sq + sx, cy + (y - cy) * sq]; });
    const col = a.id === red ? RED : COLS[a.id % COLS.length];
    strokePath(ctx, Q, { w: c * 0.2, c: col, seed: 500 + a.id, amp: 1.2 });
    const h = Q.at(-1), q = Q.at(-2), L = Math.hypot(h[0] - q[0], h[1] - q[1]) || 1, ux = (h[0] - q[0]) / L, uy = (h[1] - q[1]) / L, hw = c * 0.17, hl = c * 0.42;
    fillPoly(ctx, [[h[0] - uy * hw, h[1] + ux * hw], [h[0] + uy * hw, h[1] - ux * hw], [h[0] + uy * hw + ux * hl, h[1] - ux * hw + uy * hl], [h[0] - uy * hw + ux * hl, h[1] + ux * hw + uy * hl]], col, 600 + a.id, 0.3);
    fillPoly(ctx, [[h[0] + ux * hl - uy * hw * 0.4, h[1] + uy * hl + ux * hw * 0.4], [h[0] + ux * hl + uy * hw * 0.4, h[1] + uy * hl - ux * hw * 0.4], [h[0] + ux * (hl + c * 0.25) + uy * hw * 0.4, h[1] + uy * (hl + c * 0.25) - ux * hw * 0.4], [h[0] + ux * (hl + c * 0.25) - uy * hw * 0.4, h[1] + uy * (hl + c * 0.25) + ux * hw * 0.4]], '#9aa0a6', 650 + a.id, 0.2);
    if (a.id === ring) strokePath(ctx, circlePts(h[0] + ux * c * 0.3, h[1] + uy * c * 0.3, c * 0.6, c * 0.6, 30), { w: 7, c: MINT, seed: 700, close: true });
  }
  ctx.restore();
}
function hook(ctx, t) { // 0
  writeText(ctx, 'WHY. EVERY. TIME.', 540, 220, at(0, 'me'), t, { size: 96, c: RED, dur: 0.6 });
  tangle(ctx, 540, 640, 62, t, { tight: 0.5 + 0.5 * Math.sin(t * 6) });
  const f = fig(ctx, { x: 540, y: 1180, s: 1.2, seed: 8, t, mood: 'angry', arms: [[-150, -170], [150, 170]], legs: [[-16, -12], [16, 12]] });
  sweat(ctx, f.head[0] + 55, f.head[1] - 20, 1.2, t); marks(ctx, f.head[0] - 70, f.head[1] - 50, 1.3, 11);
}
function wrong(ctx, t) { // 1
  const tp = at(1, 'pull'); writeText(ctx, t > at(1, 'tighter') - 0.2 ? 'EVEN TIGHTER' : 'PULL THE WRONG ONE…', 540, 220, t > at(1, 'tighter') - 0.2 ? at(1, 'tighter') - 0.2 : S(1), t, { size: 86, c: RED, dur: 0.5 });
  const tight = ss(clamp((t - tp - 0.2) / 0.5));
  tangle(ctx, 540, 860, 98, t, { shake: { [LONG]: tp }, red: t > tp ? LONG : null, tight });
  if (t > tp + 0.3) crossMark(ctx, 540, 860, ramp(t, tp + 0.3, 0.3), 2.2, 31);
}
function trick(ctx, t) { // 2-3
  const tFind = at(2, 'free'), tPull = at(2, 'pull') + 0.2, tNext = at(3, 'next');
  writeText(ctx, t > S(3) - 0.1 ? 'THEN THE NEXT ONE' : 'PULL THE FREE ONE FIRST', 540, 220, t > S(3) - 0.1 ? S(3) - 0.1 : S(2), t, { size: 80, c: GREEN, dur: 0.5 });
  const gone = { [ORD[0]]: tPull }; let tt = tNext; for (let i = 1; i < 5; i++) { gone[ORD[i]] = tt; tt += 0.55; }
  const ring = t > tFind && t < tPull + 0.3 ? ORD[0] : null;
  tangle(ctx, 540, 860, 98, t, { gone, ring });
}
function morph(ctx, t) { // 4
  writeText(ctx, "THAT'S ARROW PATH", 540, 220, S(4), t, { size: 96, c: NAVY, dur: 0.5 });
  const m = ss(clamp((t - S(4) - 0.3) / 0.7)); const done = {}; ORD.slice(0, 5).forEach(id => done[id] = -1);
  if (m < 1) tangle(ctx, 540, 860, 98, t, { gone: done, alpha: 1 - m });
  const t0 = S(4) + 1.1, gone = { ...done }, col = {}; let tt = t0; ORD.slice(5).forEach(id => { gone[id] = tt; tt += 0.45; });
  ORD.forEach(id => { if (gone[id] > 0 && t > gone[id] - 0.4) col[id] = MINT; });
  if (m > 0) boardCard(ctx, P01, 540, 860, 98, t, { gone, col, hearts: 3, alpha: m });
  if (t > tt + 0.2) { text(ctx, 'BOARD CLEARED!', 540, 880, { size: 100, c: GREEN, scale: lerp(0.6, 1, pop(t, tt + 0.2, 0.4)) }); marks(ctx, 540, 760, 1.4, 41); }
}
function outro(ctx, t) { // 5
  writeText(ctx, 'CAN YOU CLEAR IT?', 540, 230, S(5), t, { size: 92, c: NAVY, dur: 0.5 });
  boardCard(ctx, P01, 640, 770, 70, 0, { hearts: 3 });
  const k = pop(t, at(5, 'free'), 0.4); if (k > 0) { ctx.save(); ctx.translate(540, 1290); ctx.scale(k, k); R.box(ctx, -360, -60, 720, 120, { fill: GREEN, lw: 5, seed: 51 }); text(ctx, 'Arrow Path · FREE on Google Play', 0, 20, { size: 50, c: '#fff' }); ctx.restore(); }
  fig(ctx, { x: 170, y: 1080, s: 0.9, seed: 52, t, mood: 'grin', arms: [[-150, -175], [80, 60]], legs: [[-14, -10], [14, 10]] });
}
await K.run([[0, hook], [S(1) - 0.15, wrong], [S(2) - 0.15, trick], [S(4) - 0.15, morph], [S(5) - 0.15, outro]],
  { end: 'Search "Arrow Path" on Google Play', disclaimer: 'Comment how long your last tangle took' });
