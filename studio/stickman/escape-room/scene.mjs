// Arrow Path story S4: "The escape room date" (he pulls everything, she finds the free one)
import { kit } from '../../lib/kit.mjs';
import { P01, order as solveOrder, isFree, snake } from '../../lib/apboard.mjs';
import { realPanel, outro, warmPanel } from '../lib/story.mjs';
const ORD = solveOrder(P01);
const K = await kit(import.meta.url, { lead: 0.3, tail: 2.2 });
const { S, at, R } = K;
const { fig, text, writeText, strokePath, circlePts, box, line, pop, ramp, ss, lerp, clamp, marks, sweat, bubble, crossMark } = R;
const BG = '#1c1036', NEON = '#c77dff', CYAN = '#4fe0d0', RED = '#ff3b5c', PINK = '#ff7eb6';
const BLOCKED = P01.arrows.filter(a => !isFree(a, P01.arrows)).sort((a, b) => b.points.length - a.points.length).map(a => a.id);
function room(ctx, t, flash = 0) { warmPanel(ctx, BG); if (flash) { ctx.save(); ctx.globalAlpha = flash; ctx.fillStyle = RED; ctx.fillRect(0, 0, 1080, 1440); ctx.restore(); }
  text(ctx, 'ESCAPE ROOM · 00:59', 540, 380, { size: 44, c: '#8f7bbf' }); }
function lock(ctx, t, { gone = {}, red = null, glow = null, open = 0 } = {}) {
  const c = 62, cx = 540, cy = 760, ox = cx - (P01.cols - 1) * c / 2, oy = cy - (P01.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
  ctx.save(); ctx.translate(-open * 700, 0);
  box(ctx, cx - 300, cy - 330, 600, 660, { fill: '#2a1b52', lw: 6, c: NEON, seed: 3 });
  for (const a of P01.arrows) { let pts = a.points; if (gone[a.id] != null && t >= gone[a.id]) { pts = snake(a, (t - gone[a.id]) * 0.8); if (pts.length < 2) continue; }
    const col = a.id === red ? RED : a.id === glow ? CYAN : NEON; ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 22; ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); pts.map(P).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    const h = P(pts.at(-1)), q = P(pts.at(-2)); const L = Math.hypot(h[0] - q[0], h[1] - q[1]) || 1, ux = (h[0] - q[0]) / L, uy = (h[1] - q[1]) / L;
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(h[0] + ux * 16, h[1] + uy * 16); ctx.lineTo(h[0] - ux * 10 - uy * 13, h[1] - uy * 10 + ux * 13); ctx.lineTo(h[0] - ux * 10 + uy * 13, h[1] - uy * 10 - ux * 13); ctx.fill(); ctx.restore(); }
  ctx.restore(); return P;
}
function him(ctx, t, x, mood, arms) { return fig(ctx, { x, y: 1200, s: 1.15, seed: 61, t, mood, c: '#f2eaff', headFill: BG, arms, legs: [[-14, -8], [14, 8]] }); }
function her(ctx, t, x, mood, arms) { const f = fig(ctx, { x, y: 1200, s: 1.1, seed: 62, t, mood, c: '#f2eaff', headFill: BG, arms, legs: [[-8, -4], [8, 4]], hair: false });
  const [hx, hy] = f.head, r = f.r; strokePath(ctx, [[hx - r, hy - r * 0.2], [hx - r * 1.15, hy + r * 1.6]], { w: 7, c: PINK, seed: 63 }); strokePath(ctx, [[hx + r, hy - r * 0.2], [hx + r * 1.15, hy + r * 1.6]], { w: 7, c: PINK, seed: 64 }); strokePath(ctx, [[hx - r, hy - r * 0.3], [hx, hy - r * 1.1], [hx + r, hy - r * 0.3]], { w: 7, c: PINK, seed: 65 }); return f; }
function hook(ctx, t) { room(ctx, t); lock(ctx, t); writeText(ctx, 'NEVER ON A 3RD DATE', 540, 250, 0.05, t, { size: 82, c: PINK, dur: 0.45 });
  him(ctx, t, 230, 'grin', [[-30, 10], [30, -20]]); her(ctx, t, 850, 'happy', [[-20, 10], [20, 10]]); }
function pulls(ctx, t) { // 1
  const b1 = at(1, 'buzz'), b2 = at(1, 'another') + 0.6, fl = (b) => t > b && t < b + 0.5 ? 0.35 * (Math.floor((t - b) * 10) % 2) : 0;
  room(ctx, t, fl(b1) || fl(b2)); lock(ctx, t, { red: t > b2 ? BLOCKED[1] : t > b1 - 0.3 ? BLOCKED[0] : null });
  writeText(ctx, 'BUZZ!', 540, 250, b1, t, { size: 110, c: RED, dur: 0.3 });
  const f = him(ctx, t, 260, t > b1 ? 'shock' : 'angry', [[60, -110], [70, -90]]); if (t > b1) sweat(ctx, f.head[0] + 40, f.head[1] - 10, 0.9, t);
  her(ctx, t, 860, 'sad', [[-60, -100], [40, 20]]);
}
function looks(ctx, t) { // 2
  const tg = at(2, 'only'); room(ctx, t); lock(ctx, t, { glow: t > tg ? ORD[0] : null }); writeText(ctx, 'THE ONLY FREE ONE', 540, 250, tg - 0.1, t, { size: 82, c: CYAN, dur: 0.45 });
  him(ctx, t, 230, 'sad', [[-20, 10], [20, 10]]); const f = her(ctx, t, 850, 'happy', [[-120, -60], [20, 10]]); if (t > tg) marks(ctx, f.head[0], f.head[1] - 80, 0.9, 66);
}
function real(ctx, t) { realPanel(ctx, R, 'ONE PULL · THE REAL GAME', BG, CYAN); }
function out(ctx, t) { // 4
  const k = ss(clamp((t - S(4)) / 0.8)); room(ctx, t); lock(ctx, t, { open: k });
  ctx.save(); ctx.fillStyle = '#fff3c4'; ctx.globalAlpha = k; ctx.fillRect(240, 430, 600, 660); ctx.restore();
  writeText(ctx, "HE'S STILL IN THERE", 540, 250, at(4, 'still') - 0.1, t, { size: 80, c: PINK, dur: 0.5 });
  her(ctx, t, lerp(850, 1250, ss(clamp((t - S(4) - 0.6) / 1.4))), 'happy', [[-20, 10], [40, -30]]);
  him(ctx, t, 230, 'cry', [[60, -110], [70, -90]]);
}
function end(ctx, t) { outro(ctx, t, R, K, 5, 'TAG YOUR PARTNER', '#8e2bd6', 'arrow'); }
await K.run([[0, hook], [S(1) - 0.15, pulls], [S(2) - 0.15, looks], [S(3) - 0.15, real], [S(4) - 0.15, out], [S(5) - 0.15, end]],
  { end: 'Search "Arrow Path" on Google Play', disclaimer: 'Who is the tapper in your relationship?' });
