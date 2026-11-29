// Arrow Path story S5: "Who left the room first?" (interactive locked-room puzzle; guests = arrows)
import { kit } from '../../lib/kit.mjs';
import { realPanel, outro, warmPanel } from '../lib/story.mjs';
const K = await kit(import.meta.url, { lead: 0.3, tail: 2.2 });
const { S, at, R } = K;
const { fig, text, writeText, strokePath, circlePts, box, line, fillPoly, pop, ramp, ss, lerp, clamp, marks } = R;
const BG = '#2b1418', GOLD = '#f4c95d', CREAM = '#f6ead2', RED = '#e0452f', GREEN = '#2f9a5a';
// col,row,dir  (dir: L,R,U,D); only D is free at the start. Solve order: D C B A F E
const G = { A: [2, 1, 'L'], B: [1, 0, 'D'], C: [1, 1, 'L'], D: [0, 1, 'L'], E: [3, 1, 'L'], F: [2, 0, 'L'] };
const ORDER = ['D', 'C', 'B', 'A', 'F', 'E'];
const MOODS = { A: 'neutral', B: 'sad', C: 'angry', D: 'grin', E: 'shock', F: 'neutral' };
const cx = (c) => 240 + c * 200, cy = (r) => 650 + r * 320, V = { L: [-1, 0], R: [1, 0], U: [0, -1], D: [0, 1] };
function room(ctx) { warmPanel(ctx, BG); box(ctx, 120, 470, 840, 680, { fill: '#4a2a2e', lw: 8, c: GOLD, seed: 2 });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2 === 0) { ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = CREAM; ctx.fillRect(140 + i * 200, 490 + j * 320, 200, 320); ctx.restore(); } }
function guest(ctx, t, k, { dx = 0, dy = 0, arrowA = 1, hl = false } = {}) {
  const [c, r, d] = G[k], x = cx(c) + dx, y = cy(r) + dy, [vx, vy] = V[d], col = hl ? '#4fe0b0' : GOLD;
  const f = fig(ctx, { x, y: y + 40, s: 0.72, seed: k.charCodeAt(0), t, mood: MOODS[k], c: CREAM, headFill: BG, legs: [[-10, -6], [10, 6]] });
  const tx = f.head[0], ty = f.head[1] - 82; // name tag with the walking direction
  ctx.save(); ctx.beginPath(); ctx.roundRect(tx - 78, ty - 34, 156, 68, 18); ctx.fillStyle = col; ctx.fill(); ctx.restore();
  text(ctx, k, tx - 38, ty + 16, { size: 50, c: BG });
  if (arrowA > 0) { ctx.save(); ctx.globalAlpha = arrowA; const ax = tx + 30, ay = ty; strokePath(ctx, [[ax - vx * 24, ay - vy * 22], [ax + vx * 12, ay + vy * 10]], { w: 7, c: BG, seed: 10 });
    fillPoly(ctx, [[ax + vx * 30, ay + vy * 26], [ax + vx * 8 - vy * 15, ay + vy * 8 + vx * 15], [ax + vx * 8 + vy * 15, ay + vy * 8 - vx * 15]], BG, 11, 0.1); ctx.restore(); }
}
function intro(ctx, t) { room(ctx); writeText(ctx, 'ONLY ONE COULD LEAVE', 540, 250, 0.05, t, { size: 76, c: GOLD, dur: 0.45 }); for (const k in G) guest(ctx, t, k, { arrowA: 0 }); }
function rules(ctx, t) { room(ctx); writeText(ctx, 'WHO GOT OUT FIRST?', 540, 250, at(1, 'who') - 0.1, t, { size: 80, c: GOLD, dur: 0.45 });
  Object.keys(G).forEach((k, i) => guest(ctx, t, k, { arrowA: ramp(t, at(1, 'walk') + i * 0.18, 0.3) })); }
function guess(ctx, t) { room(ctx); for (const k in G) guest(ctx, t, k);
  writeText(ctx, 'PAUSE & GUESS', 540, 250, S(2), t, { size: 90, c: GOLD, dur: 0.4 });
  const marksT = [['3', at(2, 'three')], ['2', at(2, 'two')], ['1', at(2, 'one')]]; const cur = marksT.filter(m => t >= m[1]).at(-1);
  if (cur) { const k = pop(t, cur[1], 0.3); ctx.save(); ctx.translate(540, 1300); ctx.scale(k, k); ctx.beginPath(); ctx.arc(0, 0, 90, 0, Math.PI * 2); ctx.fillStyle = GOLD; ctx.fill(); ctx.restore(); text(ctx, cur[0], 540, 1335, { size: 120, c: BG }); } }
function reveal(ctx, t) { room(ctx); const t0 = at(3, 'd') + 0.05;
  ORDER.forEach((k, i) => { const ts = i === 0 ? t0 : at(3, 'then') + (i - 1) * 0.42, [vx, vy] = V[G[k][2]], m = ss(clamp((t - ts) / 0.7)) * 700;
    if (m < 690) guest(ctx, t, k, { dx: vx * m, dy: vy * m, arrowA: 1 - clamp(m / 200), hl: i === 0 }); });
  const k = pop(t, t0, 0.3); if (k > 0) { ctx.save(); ctx.translate(540, 300); ctx.scale(k, k); box(ctx, -150, -80, 300, 140, { fill: '#4fe0b0', lw: 5, c: '#4fe0b0', seed: 30 }); text(ctx, "IT'S D", 0, 20, { size: 76, c: BG }); ctx.restore(); }
  ctx.save(); ctx.fillStyle = BG; ctx.fillRect(0, 1140, 1080, 300); ctx.restore(); }
function real(ctx, t) { realPanel(ctx, R, 'EVERY LEVEL · THE REAL GAME', BG, GOLD); }
function end(ctx, t) { outro(ctx, t, R, K, 5, 'DID YOU GUESS D?', '#b23a48', 'arrow'); }
await K.run([[0, intro], [S(1) - 0.15, rules], [S(2) - 0.15, guess], [S(3) - 0.15, reveal], [S(4) - 0.15, real], [S(5) - 0.15, end]],
  { end: 'Search "Arrow Path" on Google Play', disclaimer: 'Comment your answer before the reveal!' });
