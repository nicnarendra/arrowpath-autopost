// Arrow Path story: "The Laser Vault" (lasers = arrows; cut the free one first or the alarm takes a life)
import { kit } from '../../lib/kit.mjs';
import { P01, boardCard, order as solveOrder, isFree, snake } from '../../lib/apboard.mjs';
const ORD = solveOrder(P01);
const K = await kit(import.meta.url, { lead: 0.3, tail: 2.2 });
const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, circlePts, box, line, fillPoly, pop, ramp, ss, lerp, clamp, marks, sweat } = R;
const GOLD = '#ffd166', RED = '#ff3b4f', MINT = '#4fe0b0', DARK = '#0b0d1c', PANEL_B = 1440;
const BLOCKED = P01.arrows.filter(a => !isFree(a, P01.arrows)).sort((a, b) => b.points.length - a.points.length).map(a => a.id);
const BIG1 = BLOCKED[0], BIG2 = BLOCKED[1];

function panel(ctx, flash = 0) {
  ctx.fillStyle = DARK; ctx.beginPath(); ctx.roundRect(0, 0, 1080, PANEL_B, [0, 0, 40, 40]); ctx.fill();
  if (flash > 0) { ctx.save(); ctx.globalAlpha = flash; ctx.fillStyle = '#ff1f3a'; ctx.beginPath(); ctx.roundRect(0, 0, 1080, PANEL_B, [0, 0, 40, 40]); ctx.fill(); ctx.restore(); }
}
function hearts(ctx, n) { ctx.save(); ctx.font = '64px DejaVu Sans, sans-serif'; for (let i = 0; i < 3; i++) { ctx.fillStyle = i < n ? '#ff4a67' : '#2a2f55'; ctx.fillText('♥', 60 + i * 78, 150); } ctx.restore(); }
function lasers(ctx, t, { cut = {}, dim = 0, glow = null, flick = 0 } = {}) {
  const c = 96, ox = 540 - (P01.cols - 1) * c / 2, oy = 760 - (P01.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
  for (const a of P01.arrows) {
    let pts = a.points; if (cut[a.id] != null && t >= cut[a.id]) { pts = snake(a, (t - cut[a.id]) * 0.7); if (pts.length < 2) continue; }
    const isG = a.id === glow, col = isG ? MINT : RED; const al = isG ? 1 : (1 - dim) * (0.75 + 0.25 * Math.sin(t * 9 + a.id) * (flick ? 1 : 0.3));
    ctx.save(); ctx.globalAlpha = al; ctx.shadowColor = col; ctx.shadowBlur = isG ? 40 : 24; ctx.strokeStyle = col; ctx.lineWidth = isG ? 12 : 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); pts.map(P).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    const h = P(pts.at(-1)), q = P(pts.at(-2)); const L = Math.hypot(h[0] - q[0], h[1] - q[1]) || 1, ux = (h[0] - q[0]) / L, uy = (h[1] - q[1]) / L;
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(h[0] + ux * 22, h[1] + uy * 22); ctx.lineTo(h[0] - ux * 14 - uy * 18, h[1] - uy * 14 + ux * 18); ctx.lineTo(h[0] - ux * 14 + uy * 18, h[1] - uy * 14 - ux * 18); ctx.fill(); ctx.restore();
  }
  return P;
}
function thief(ctx, t, x, y, s, mood = 'neutral', arms = [[-40, 20], [70, -60]]) {
  const f = fig(ctx, { x, y, s, seed: 77, t, mood, c: '#e9ecff', headFill: '#15183a', arms, legs: [[-18, -10], [22, 8]] });
  ctx.save(); ctx.fillStyle = '#05060d'; ctx.fillRect(f.head[0] - f.r * 1.05, f.head[1] - f.r * 0.45, f.r * 2.1, f.r * 0.5); ctx.restore(); // mask band
  return f;
}
function alarmText(ctx, t, t0) { if (t > t0 && t < t0 + 1.2 && Math.floor((t - t0) * 6) % 2 === 0) text(ctx, 'ALARM!', 540, 1260, { size: 120, c: '#fff' }); }

function hook(ctx, t) { // 0
  panel(ctx); hearts(ctx, 3); lasers(ctx, t, { flick: 1 });
  writeText(ctx, '3 LIVES. 46 LASERS.', 540, 300, 0.05, t, { size: 84, c: GOLD, dur: 0.45 });
  thief(ctx, t, lerp(-80, 170, ss(clamp(t / 1.6))), 1340, 0.85);
}
function wrong1(ctx, t) { // 1
  const tc = at(1, 'biggest') + 0.2, fl = t > tc ? Math.max(0, 0.45 - (t - tc) * 0.35) * (Math.floor((t - tc) * 8) % 2) : 0;
  panel(ctx, fl); hearts(ctx, t > tc ? 2 : 3); const P = lasers(ctx, t, { flick: t > tc ? 1 : 0 });
  writeText(ctx, t > at(1, 'wrong') - 0.1 ? 'WRONG.' : 'THE BIGGEST ONE…', 540, 300, t > at(1, 'wrong') - 0.1 ? at(1, 'wrong') - 0.1 : S(1), t, { size: 90, c: t > at(1, 'wrong') - 0.1 ? RED : GOLD, dur: 0.35 });
  thief(ctx, t, 170, 1340, 0.85, t > tc ? 'shock' : 'grin'); alarmText(ctx, t, tc);
  const a = P01.arrows.find(a => a.id === BIG1), m = P(a.points[Math.floor(a.points.length / 2)]);
  if (t > tc - 0.3) { ctx.save(); ctx.globalAlpha = clamp((t - tc + 0.3) / 0.3); strokePath(ctx, circlePts(m[0], m[1], 50, 50, 24), { w: 7, c: '#fff', seed: 9, close: true }); ctx.restore(); }
}
function wrong2(ctx, t) { // 2
  const tc = at(2, 'wrong') + 0.1, fl = t > tc ? Math.max(0, 0.5 - (t - tc) * 0.4) * (Math.floor((t - tc) * 8) % 2) : 0;
  panel(ctx, fl); hearts(ctx, t > tc ? 1 : 2); const P = lasers(ctx, t, { flick: 1 });
  writeText(ctx, 'ONE LIFE LEFT', 540, 300, at(2, 'one') - 0.1, t, { size: 90, c: RED, dur: 0.4 });
  const f = thief(ctx, t, 170, 1340, 0.85, 'sad'); sweat(ctx, f.head[0] + 40, f.head[1] - 10, 0.9, t); alarmText(ctx, t, tc);
  const a = P01.arrows.find(a => a.id === BIG2), m = P(a.points[Math.floor(a.points.length / 2)]);
  if (t > tc - 0.3 && t < tc + 0.8) strokePath(ctx, circlePts(m[0], m[1], 50, 50, 24), { w: 7, c: '#fff', seed: 10, close: true });
}
function saw(ctx, t) { // 3
  const tg = at(3, 'one') - 0.1; panel(ctx); hearts(ctx, 1);
  lasers(ctx, t, { dim: t > tg ? 0.55 * ss(clamp((t - tg) / 0.4)) : 0, glow: t > tg ? ORD[0] : null });
  writeText(ctx, 'NOTHING IN ITS WAY', 540, 300, tg, t, { size: 84, c: MINT, dur: 0.45 });
  const f = thief(ctx, t, 170, 1340, 0.85, 'shock', [[-40, 20], [60, -120]]); if (t > tg) marks(ctx, f.head[0], f.head[1] - 90, 1.0, 12);
}
export const PHONE = { x: 230, y: 330, w: 619, h: 1100 };
function real(ctx, t) { // 4
  ctx.fillStyle = DARK; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1500, [0, 0, 40, 40]); ctx.fill();
  text(ctx, 'LEVEL 12 · THE REAL GAME', 540, 250, { size: 58, c: MINT });
  box(ctx, PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, { fill: '#2b3160', lw: 6, c: '#2b3160', seed: 95 });
}
function vault(ctx, t) { // 5
  panel(ctx); const k = ss(clamp((t - S(5)) / 1.0));
  ctx.save(); ctx.translate(540, 780); // vault door swinging open
  ctx.fillStyle = '#1b2046'; ctx.beginPath(); ctx.arc(0, 0, 330, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff6d6'; ctx.globalAlpha = k; ctx.beginPath(); ctx.arc(0, 0, 300, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  fillPoly(ctx, [[0, -90], [80, -20], [0, 110], [-80, -20]], '#7fd3ff', 41, 0.3); strokePath(ctx, [[-80, -20], [80, -20]], { w: 4, c: '#3a7bd5', seed: 42 });
  ctx.save(); ctx.translate(640 * k, 0); ctx.fillStyle = '#3a4074'; ctx.beginPath(); ctx.arc(0, 0, 300, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a90c6'; ctx.lineWidth = 16; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + t; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 160, Math.sin(a) * 160); ctx.stroke(); } ctx.restore();
  ctx.restore();
  if (k > 0.6) marks(ctx, 540, 400, 1.3, 43);
  writeText(ctx, 'CAN YOU GET IN?', 540, 300, at(5, 'can') - 0.1, t, { size: 92, c: GOLD, dur: 0.45 });
  const kb = pop(t, at(5, 'arrow'), 0.4); if (kb > 0) { ctx.save(); ctx.translate(540, 1270); ctx.scale(kb, kb); box(ctx, -420, -62, 840, 124, { fill: '#2f9a5a', lw: 5, c: '#2f9a5a', seed: 51 }); text(ctx, 'Level 12 · Arrow Path · FREE', 0, 20, { size: 52, c: '#fff' }); ctx.restore(); }
}
await K.run([[0, hook], [S(1) - 0.15, wrong1], [S(2) - 0.15, wrong2], [S(3) - 0.15, saw], [S(4) - 0.15, real], [S(5) - 0.15, vault]],
  { end: 'Search "Arrow Path" on Google Play', disclaimer: 'Which laser would you cut first?' });
