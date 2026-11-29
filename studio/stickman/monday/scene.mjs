// Arrow Path story S6: "The Monday list" (tasks = arrows; start with the one that's free)
import { kit } from '../../lib/kit.mjs';
import { P01, order as solveOrder, snake } from '../../lib/apboard.mjs';
import { realPanel, outro, warmPanel } from '../lib/story.mjs';
const ORD = solveOrder(P01);
const K = await kit(import.meta.url, { lead: 0.3, tail: 2.2 });
const { S, at, R } = K;
const { fig, text, writeText, strokePath, circlePts, box, line, fillPoly, pop, ramp, ss, lerp, clamp, marks, sweat, bubble, checkMark } = R;
const WALL = '#e9f1f6', CORK = '#d9b98c', NAVY = '#27406b', RED = '#e0452f', GREEN = '#2f9a5a';
const NOTE = ['#ffe680', '#ffb3c7', '#a8e6ff', '#b9f2b0', '#ffd0a1', '#d7c4ff'];
const LABELS = ['taxes', 'gym', 'call mom', 'report', 'invoice', 'dentist', 'slides', 'laundry', 'budget', 'email', 'groceries', 'boss'];
function office(ctx) { warmPanel(ctx, WALL); box(ctx, 90, 330, 900, 820, { fill: CORK, lw: 7, c: '#8a5a3c', seed: 1 }); box(ctx, 40, 1270, 1000, 40, { fill: '#a0704c', lw: 5, seed: 2 }); }
function notes(ctx, t, { gone = {}, ring = null, check = {} } = {}) {
  const c = 92, ox = 540 - (P01.cols - 1) * c / 2, oy = 740 - (P01.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
  for (const a of P01.arrows) { let pts = a.points; if (gone[a.id] != null && t >= gone[a.id]) { pts = snake(a, (t - gone[a.id]) * 0.8); if (pts.length < 2) continue; }
    const col = NOTE[a.id % NOTE.length]; strokePath(ctx, pts.map(P), { w: 22, c: col, seed: 100 + a.id, amp: 0.4 }); strokePath(ctx, pts.map(P), { w: 4, c: '#5a4632', seed: 120 + a.id, amp: 0.4 });
    const h = P(pts.at(-1)), q = P(pts.at(-2)); const L = Math.hypot(h[0] - q[0], h[1] - q[1]) || 1, ux = (h[0] - q[0]) / L, uy = (h[1] - q[1]) / L;
    fillPoly(ctx, [[h[0] + ux * 26, h[1] + uy * 26], [h[0] - ux * 8 - uy * 20, h[1] - uy * 8 + ux * 20], [h[0] - ux * 8 + uy * 20, h[1] - uy * 8 - ux * 20]], '#5a4632', 140 + a.id, 0.2);
    const tl = P(pts[0]); ctx.save(); ctx.translate(tl[0], tl[1]); ctx.rotate(((a.id * 37) % 9 - 4) * 0.03); ctx.fillStyle = col; ctx.shadowColor = 'rgba(0,0,0,0.2)'; ctx.shadowBlur = 8; ctx.fillRect(-62, -34, 124, 68); ctx.restore();
    text(ctx, a.id === ORD[0] ? 'email' : LABELS[a.id % LABELS.length], tl[0], tl[1] + 12, { size: 34, c: '#3b2e22' });
    if (a.id === ring) { strokePath(ctx, circlePts(h[0], h[1], 60, 60, 26), { w: 8, c: GREEN, seed: 150, close: true }); }
  }
  return P;
}
function me(ctx, t, mood, arms) { return fig(ctx, { x: 830, y: 1300, s: 0.95, seed: 81, t, mood, arms, legs: [[-12, -8], [12, 8]] }); }
function overwhelm(ctx, t) { office(ctx); notes(ctx, t); writeText(ctx, '23 TASKS. 0 DONE.', 540, 250, 0.05, t, { size: 86, c: RED, dur: 0.45 });
  const f = fig(ctx, { x: 160, y: 1300, s: 0.95, seed: 81, t, mood: 'cry', arms: [[-100, -150], [100, -150]], legs: [[-12, -8], [12, 8]] }); sweat(ctx, f.head[0] + 40, f.head[1] - 10, 0.9, t); }
function waiting(ctx, t) { office(ctx); notes(ctx, t); writeText(ctx, 'EVERYTHING IS BLOCKED', 540, 250, S(1), t, { size: 76, c: RED, dur: 0.5 });
  fig(ctx, { x: 160, y: 1300, s: 0.95, seed: 81, t, mood: 'sad', arms: [[-20, 20], [20, 20]], legs: [[-12, -8], [12, 8]] }); }
function except(ctx, t) { office(ctx); const tg = at(2, 'except'); const P = notes(ctx, t, { ring: t > tg ? ORD[0] : null });
  writeText(ctx, 'EXCEPT ONE', 540, 250, tg - 0.05, t, { size: 90, c: GREEN, dur: 0.4 });
  if (t > at(2, 'reply')) { const h = P(P01.arrows.find(a => a.id === ORD[0]).points.at(-1)); bubble(ctx, h[0], h[1] + 120, 360, 90, 'reply to 1 email', pop(t, at(2, 'reply'), 0.3), '#fff', 160, 44); }
  const f = fig(ctx, { x: 160, y: 1300, s: 0.95, seed: 81, t, mood: 'shock', arms: [[-20, 20], [90, -120]], legs: [[-12, -8], [12, 8]] }); marks(ctx, f.head[0], f.head[1] - 80, 0.9, 82); }
function cascade(ctx, t) { office(ctx); const t0 = at(3, 'done'); const gone = {}; let tt = t0; ORD.forEach((id, i) => { gone[id] = tt; tt += i === 0 ? 0.9 : 0.32; });
  notes(ctx, t, { gone }); writeText(ctx, 'AND THE NEXT. AND THE NEXT.', 540, 250, at(3, 'then'), t, { size: 66, c: GREEN, dur: 0.6 });
  const f = fig(ctx, { x: 160, y: 1300, s: 0.95, seed: 81, t, mood: t > tt ? 'grin' : 'happy', arms: [[-120, -150], [120, -150]], legs: [[-12, -8], [12, 8]] });
  if (t > t0) checkMark(ctx, 900, 1180, ramp(t, t0, 0.3), 1.2, 83); }
function real(ctx, t) { realPanel(ctx, R, 'LEARNED IT HERE · THE REAL GAME', '#1e2a3a', '#a8e6ff'); }
function end(ctx, t) { outro(ctx, t, R, K, 5, "WHAT'S YOUR FIRST TASK?", NAVY, 'arrow'); }
await K.run([[0, overwhelm], [S(1) - 0.15, waiting], [S(2) - 0.15, except], [S(3) - 0.15, cascade], [S(4) - 0.15, real], [S(5) - 0.15, end]],
  { end: 'Search "Arrow Path" on Google Play', disclaimer: 'Start with the one that’s free.' });
