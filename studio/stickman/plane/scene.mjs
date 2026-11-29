// Arrow Path story: "Nobody can leave the plane" (passengers = arrows; only the one with a clear path can go first)
import { kit } from '../../lib/kit.mjs';
import { P01, boardCard, order as solveOrder } from '../../lib/apboard.mjs';
const ORD = solveOrder(P01);
const K = await kit(import.meta.url, { lead: 0.3, tail: 2.2 });
const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, circlePts, box, line, pop, ramp, ss, lerp, clamp, marks, sweat, bubble, crossMark } = R;
const RED = '#e0452f', GREEN = '#2f9a5a', NAVY = '#27406b', MINT = '#409f85', SKY = '#e6f0fb';
export const PHONE = { x: 230, y: 380, w: 619, h: 1100 };
const PAX = [ // x, mood, seed
  [150, 'angry', 3], [320, 'sad', 5], [490, 'shock', 7], [660, 'angry', 9], [830, 'sad', 11]];

function cabin(ctx, t, { shake = 0 } = {}) {
  ctx.save(); ctx.translate(Math.sin(t * 40) * shake, 0);
  box(ctx, 40, 520, 1000, 860, { fill: SKY, lw: 6, seed: 1 }); // fuselage
  for (let i = 0; i < 6; i++) strokePath(ctx, circlePts(140 + i * 165, 640, 34, 44, 20), { w: 5, seed: 20 + i, close: true });
  box(ctx, 40, 700, 1000, 80, { fill: '#cfdcef', lw: 5, seed: 2 }); // overhead bins
  for (let i = 1; i < 6; i++) line(ctx, 40 + i * 166, 700, 40 + i * 166, 780, { w: 4, seed: 30 + i });
  for (let i = 0; i < 5; i++) box(ctx, 215 + i * 170, 1180, 60, 190, { fill: '#c3d1e8', lw: 4, seed: 40 + i }); // seat backs
  line(ctx, 40, 1370, 1040, 1370, { w: 6, seed: 3 });
  box(ctx, 960, 860, 70, 140, { fill: '#2f9a5a', lw: 4, seed: 4 }); text(ctx, 'EXIT', 995, 945, { size: 34, c: '#fff' });
  ctx.restore();
}
function crowd(ctx, t, { walk = null, moods = null } = {}) {
  PAX.forEach(([x, mood, seed], i) => {
    let dx = 0; if (walk) { const k = ss(clamp((t - walk - (PAX.length - 1 - i) * 0.35) / 0.9)); dx = k * (1200 - x); }
    if (x + dx > 1080) return;
    fig(ctx, { x: x + dx, y: 1190, s: 1.25, seed, t, mood: moods ? moods[i] : mood, tilt: walk ? 0 : 18 - (i % 3) * 6, arms: [[-30, -10], [30, 10]], legs: [[-12, -8], [12, 8]] });
  });
}
function hook(ctx, t) { // 0
  writeText(ctx, 'NOBODY. IS. MOVING.', 540, 250, 0.05, t, { size: 92, c: RED, dur: 0.45 });
  const k = pop(t, at(0, 'landed'), 0.35); if (k > 0) { ctx.save(); ctx.translate(540, 400); ctx.scale(k, k); box(ctx, -270, -45, 540, 90, { fill: '#fff', lw: 4, seed: 61 }); text(ctx, 'Landed: 20 min ago', 0, 16, { size: 50, c: NAVY }); ctx.restore(); }
  cabin(ctx, t); crowd(ctx, t);
}
function chaos(ctx, t) { // 1
  writeText(ctx, 'EVERYONE BLOCKS SOMEONE', 540, 250, S(1), t, { size: 76, c: RED, dur: 0.5 });
  cabin(ctx, t, { shake: t > at(1, 'blocking') ? 4 : 0 }); crowd(ctx, t);
  const tb = at(1, 'first'), fy = lerp(780, 1260, ss(clamp((t - tb) / 0.5))); box(ctx, 480, fy - 50, 110, 80, { fill: '#e0a84a', lw: 4, seed: 70 }); // falling bag
  if (t > tb + 0.5) marks(ctx, 535, fy - 120, 1.0, 71);
  bubble(ctx, 300, 470, 260, 90, 'MOVE!', pop(t, S(1) + 0.2, 0.3), '#fff', 72, 48);
  bubble(ctx, 780, 470, 320, 90, 'excuse me!', pop(t, at(1, 'everyone') , 0.3), '#fff', 73, 44);
  [320, 660].forEach((x, i) => { if (t > at(1, 'blocking') + i * 0.2) crossMark(ctx, x, 1000, ramp(t, at(1, 'blocking') + i * 0.2, 0.3), 1.0, 80 + i); });
}
function above(ctx, t) { // 2
  writeText(ctx, 'FROM ABOVE…', 540, 230, S(2), t, { size: 90, c: NAVY, dur: 0.4 });
  const ring = t > at(2, 'one') - 0.1; const col = {}; if (ring) col[ORD[0]] = MINT;
  const head = boardCard(ctx, P01, 540, 860, 92, 0, { col });
  text(ctx, 'every passenger = an arrow', 540, 1420, { size: 58, c: NAVY });
  if (ring) { const [hx, hy] = head(ORD[0]); strokePath(ctx, circlePts(hx, hy, 70, 70, 30), { w: 8, c: MINT, seed: 90, close: true, prog: ramp(t, at(2, 'one') - 0.1, 0.4) }); }
}
function real(ctx, t) { // 3: dark panel; the real game clip is laid into PHONE afterwards
  ctx.fillStyle = '#10132c'; ctx.fillRect(0, 0, 1080, 1500);
  text(ctx, 'THE REAL GAME · LEVEL 20', 540, 300, { size: 60, c: '#7fe0bd' });
  box(ctx, PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, { fill: '#2b3160', lw: 6, c: '#2b3160', seed: 95 });
}
function exit(ctx, t) { // 4
  writeText(ctx, 'IF ONLY AIRLINES PLAYED ARROW PATH', 540, 250, S(4), t, { size: 58, c: GREEN, dur: 0.6 });
  cabin(ctx, t); crowd(ctx, t, { walk: S(4) + 0.1, moods: PAX.map(() => 'happy') });
}
function outro(ctx, t) { // 5
  writeText(ctx, 'TAG WHO STANDS UP FIRST', 540, 230, S(5), t, { size: 76, c: RED, dur: 0.5 });
  boardCard(ctx, P01, 640, 760, 68, 0, { hearts: 3 });
  fig(ctx, { x: 175, y: 1090, s: 0.9, seed: 52, t, mood: 'grin', arms: [[-150, -175], [80, 60]], legs: [[-14, -10], [14, 10]] });
  const k = pop(t, at(5, 'arrow'), 0.4); if (k > 0) { ctx.save(); ctx.translate(540, 1290); ctx.scale(k, k); box(ctx, -380, -60, 760, 120, { fill: GREEN, lw: 5, seed: 51 }); text(ctx, 'Arrow Path · FREE on Google Play', 0, 20, { size: 50, c: '#fff' }); ctx.restore(); }
}
await K.run([[0, hook], [S(1) - 0.15, chaos], [S(2) - 0.15, above], [S(3) - 0.15, real], [S(4) - 0.15, exit], [S(5) - 0.15, outro]],
  { end: 'Search "Arrow Path" on Google Play', disclaimer: 'Comment: aisle or window?' });
