// Arrow Path story S7: "The Christmas lights" (strands = arrows; pull the free end first)
import { kit } from '../../lib/kit.mjs';
import { P01, order as solveOrder, isFree, snake } from '../../lib/apboard.mjs';
import { realPanel, outro, warmPanel } from '../lib/story.mjs';
const ORD = solveOrder(P01);
const K = await kit(import.meta.url, { lead: 0.3, tail: 2.2 });
const { S, at, R } = K;
const { fig, text, writeText, strokePath, circlePts, box, line, fillPoly, pop, ramp, ss, lerp, clamp, marks, sweat, bubble, crossMark } = R;
const BG = '#13261f', GOLD = '#ffd166', RED = '#e63946', CREAM = '#fdf3e1', MINT = '#4fe0b0';
const BULB = ['#ff4d6d', '#ffd166', '#4cc9f0', '#80ed99', '#f72585', '#ff9f1c'];
const LONG = P01.arrows.filter(a => !isFree(a, P01.arrows)).sort((a, b) => b.points.length - a.points.length)[0].id;
function room(ctx) { warmPanel(ctx, BG); for (let i = 0; i < 18; i++) { ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc((i * 211) % 1080, 60 + (i * 97) % 300, 3, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } }
function tangle(ctx, t, { gone = {}, tight = 0, red = null, glow = null, shake = null } = {}) {
  const c = 84, cx = 540, cy = 760, ox = cx - (P01.cols - 1) * c / 2, oy = cy - (P01.rows - 1) * c / 2; const sq = 1 - tight * 0.1;
  const P = ([u, v]) => { let x = ox + u * c, y = oy + v * c; return [cx + (x - cx) * sq, cy + (y - cy) * sq]; };
  for (const a of P01.arrows) { let pts = a.points; if (gone[a.id] != null && t >= gone[a.id]) { pts = snake(a, (t - gone[a.id]) * 0.8); if (pts.length < 2) continue; }
    const sx = shake === a.id ? Math.sin(t * 60) * 6 : 0; const Q = pts.map(P).map(([x, y]) => [x + sx, y]);
    strokePath(ctx, Q, { w: 7, c: a.id === red ? RED : a.id === glow ? MINT : '#2d6a4f', seed: 300 + a.id, amp: 1.2 });
    for (let i = 0; i < Q.length; i++) { const [x, y] = Q[i]; const col = BULB[(a.id + i) % BULB.length]; const on = 0.6 + 0.4 * Math.sin(t * 5 + i + a.id);
      ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 18 * on; ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y + 10, 11, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    const h = Q.at(-1); box(ctx, h[0] - 16, h[1] - 16, 32, 32, { fill: a.id === glow ? MINT : '#ddd', lw: 3, seed: 330 + a.id }); // plug
  }
}
function dad(ctx, t, x, mood, arms) { return fig(ctx, { x, y: 1210, s: 1.1, seed: 91, t, mood, c: CREAM, headFill: BG, arms, legs: [[-14, -8], [14, 8]] }); }
function kid(ctx, t, x, mood, arms) { const f = fig(ctx, { x, y: 1250, s: 0.8, seed: 92, t, mood, c: CREAM, headFill: BG, arms, legs: [[-10, -6], [10, 6]], hair: false });
  const [hx, hy] = f.head, r = f.r; fillPoly(ctx, [[hx - r * 1.05, hy - r * 0.5], [hx + r * 1.05, hy - r * 0.5], [hx + r * 0.6, hy - r * 2.0]], RED, 93, 0.2); ctx.save(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(hx + r * 0.6, hy - r * 2.0, r * 0.3, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(hx - r * 1.1, hy - r * 0.65, r * 2.2, r * 0.3); ctx.restore(); return f; }
function fight(ctx, t) { room(ctx); tangle(ctx, t, { tight: 0.5 + 0.5 * Math.sin(t * 5) }); writeText(ctx, 'EVERY. DECEMBER.', 540, 250, 0.05, t, { size: 90, c: GOLD, dur: 0.45 });
  const f = dad(ctx, t, 180, 'angry', [[60, -60], [80, -30]]); sweat(ctx, f.head[0] + 40, f.head[1] - 10, 1.0, t); marks(ctx, f.head[0] - 50, f.head[1] - 60, 1.0, 94); }
function wrong(ctx, t) { room(ctx); const tp = at(1, 'pull') + 0.1, tight = ss(clamp((t - tp - 0.3) / 0.5));
  tangle(ctx, t, { tight, red: t > tp ? LONG : null, shake: t > tp && t < tp + 0.6 ? LONG : null }); writeText(ctx, t > at(1, 'tighter') - 0.2 ? 'EVEN TIGHTER' : 'PULL THE WRONG ONE…', 540, 250, t > at(1, 'tighter') - 0.2 ? at(1, 'tighter') - 0.2 : S(1), t, { size: 80, c: RED, dur: 0.45 });
  dad(ctx, t, 180, t > tp ? 'shock' : 'angry', [[90, -40], [100, -20]]); if (t > tp + 0.4) crossMark(ctx, 540, 760, ramp(t, tp + 0.4, 0.3), 2.0, 95); }
function found(ctx, t) { room(ctx); const tg = at(2, 'free') - 0.1; tangle(ctx, t, { tight: 1, glow: t > tg ? ORD[0] : null });
  writeText(ctx, 'THE ONE END THAT WAS FREE', 540, 250, tg, t, { size: 70, c: MINT, dur: 0.5 });
  dad(ctx, t, 160, 'sad', [[-20, 10], [20, 10]]); const k = kid(ctx, t, lerp(1180, 900, ss(clamp((t - S(2)) / 0.9))), 'grin', [[-110, -60], [20, 10]]); if (t > tg) marks(ctx, k.head[0], k.head[1] - 90, 0.9, 96); }
function real(ctx, t) { realPanel(ctx, R, 'PULL THE FREE ONE · THE REAL GAME', BG, GOLD); }
function tree(ctx, t) { room(ctx); const k = ss(clamp((t - S(4)) / 1.2));
  fillPoly(ctx, [[540, 380], [820, 1100], [260, 1100]], '#2d6a4f', 97, 0.4); box(ctx, 500, 1100, 80, 90, { fill: '#7f5539', lw: 4, seed: 98 });
  fillPoly(ctx, [[540, 330], [560, 380], [610, 385], [570, 410], [585, 460], [540, 432], [495, 460], [510, 410], [470, 385], [520, 380]], GOLD, 99, 0.2);
  for (let row = 0; row < 6; row++) for (let i = 0; i < 4 + row * 2; i++) { const yy = 480 + row * 110, w = 70 + row * 46, xx = 540 - w + (2 * w) * i / Math.max(1, 3 + row * 2); const col = BULB[(i + row) % BULB.length];
    if ((row * 10 + i) / 70 > k) continue; ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 22; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(xx, yy + Math.sin(i) * 12, 12, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  writeText(ctx, '5 MINUTES LATER', 540, 250, S(4), t, { size: 86, c: GOLD, dur: 0.45 });
  dad(ctx, t, 150, 'grin', [[-120, -150], [60, 30]]); kid(ctx, t, 930, 'happy', [[-120, -150], [120, -150]]); }
function end(ctx, t) { outro(ctx, t, R, K, 5, 'THE RELAXING KIND OF UNTANGLING', '#b5172b', 'arrow'); }
await K.run([[0, fight], [S(1) - 0.15, wrong], [S(2) - 0.15, found], [S(3) - 0.15, real], [S(4) - 0.15, tree], [S(5) - 0.15, end]],
  { end: 'Search "Arrow Path" on Google Play', disclaimer: 'How long did your lights take this year?' });
