// Arrow Path story S3: "Grandpa never rushes" (patience beats speed; the game's no-timer promise)
import { kit } from '../../lib/kit.mjs';
import { realPanel, outro, warmPanel } from '../lib/story.mjs';
const K = await kit(import.meta.url, { lead: 0.3, tail: 2.2 });
const { S, at, R } = K;
const { fig, text, writeText, strokePath, circlePts, box, line, pop, ramp, ss, lerp, clamp, marks, sweat, bubble, crossMark } = R;
const WARM = '#fbeedb', BROWN = '#8a5a3c', RED = '#e0452f', GREEN = '#2f9a5a', NAVY = '#27406b';
function room(ctx, t) {
  warmPanel(ctx, WARM); box(ctx, 60, 1110, 960, 200, { fill: '#d98b5f', lw: 6, seed: 1 }); box(ctx, 60, 990, 960, 130, { fill: '#e8a37a', lw: 5, seed: 2 }); // sofa
  line(ctx, 920, 420, 920, 900, { w: 6, seed: 3 }); strokePath(ctx, [[840, 420], [1000, 420], [960, 330], [880, 330], [840, 420]], { w: 6, seed: 4, close: true }); // lamp
  ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#ffd98a'; ctx.beginPath(); ctx.arc(920, 470, 220, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
function clockFace(ctx, t, x, y) { strokePath(ctx, circlePts(x, y, 70, 70, 30), { w: 6, seed: 5, close: true }); const a = t * 1.6; line(ctx, x, y, x + Math.cos(a) * 50, y + Math.sin(a) * 50, { w: 5, seed: 6 }); line(ctx, x, y, x + Math.cos(a / 12) * 32, y + Math.sin(a / 12) * 32, { w: 7, seed: 7 }); }
function grandpa(ctx, t, x, mood, arms) {
  const f = fig(ctx, { x, y: 1150, s: 1.6, seed: 31, t, mood, arms, legs: [[-10, -6], [10, 6]], hair: false });
  const [hx, hy] = f.head, r = f.r; strokePath(ctx, circlePts(hx - r * 0.38, hy - r * 0.12, r * 0.28, r * 0.28, 16), { w: 4, seed: 32, close: true }); strokePath(ctx, circlePts(hx + r * 0.38, hy - r * 0.12, r * 0.28, r * 0.28, 16), { w: 4, seed: 33, close: true });
  strokePath(ctx, [[hx - r * 0.35, hy + r * 0.32], [hx, hy + r * 0.22], [hx + r * 0.35, hy + r * 0.32]], { w: 6, c: '#9aa0a6', seed: 34 }); // grey moustache
  line(ctx, x + 150, 950, x + 150, 1400, { w: 7, c: BROWN, seed: 35 }); return f; // cane
}
function kid(ctx, t, x, mood, arms) { return fig(ctx, { x, y: 1240, s: 1.1, seed: 41, t, mood, arms, legs: [[-12, -8], [12, 8]] }); }
function phoneIn(ctx, f, i = 1) { const [px, py] = f.hands[i]; box(ctx, px - 24, py - 56, 48, 84, { fill: '#cfe6ff', lw: 4, seed: 50 }); }
function rush(ctx, t) { // 0
  room(ctx, t); writeText(ctx, '3 HEARTS. 10 SECONDS.', 540, 250, 0.05, t, { size: 80, c: RED, dur: 0.45 });
  const f = kid(ctx, t, 560, 'angry', [[60, 90 + Math.sin(t * 30) * 25], [80, 70]]); phoneIn(ctx, f); sweat(ctx, f.head[0] + 40, f.head[1] - 10, 0.8, t);
  for (let i = 0; i < 3; i++) { const tb = 0.6 + i * 0.6, k = ramp(t, tb, 0.25); ctx.save(); ctx.font = '84px DejaVu Sans, sans-serif'; ctx.fillStyle = k > 0.5 ? '#d8d8de' : '#ff4a67'; ctx.fillText('♥', 380 + i * 110, 470); ctx.restore(); if (k > 0.5) crossMark(ctx, 412 + i * 110, 445, k, 0.5, 60 + i); }
}
function asks(ctx, t) { // 1
  room(ctx, t); writeText(ctx, 'ENTER GRANDPA', 540, 250, S(1), t, { size: 84, c: NAVY, dur: 0.45 });
  const g = grandpa(ctx, t, lerp(-120, 300, ss(clamp((t - S(1)) / 1.2))), 'happy', [[-20, 10], [90, -40]]);
  const f = kid(ctx, t, 700, 'sad', [[-60, 40], [30, 20]]); phoneIn(ctx, f, 0); bubble(ctx, 300, 520, 280, 100, 'May I?', pop(t, at(1, 'asked'), 0.3), '#fff', 70, 50);
}
function looks(ctx, t) { // 2
  room(ctx, t); clockFace(ctx, t * 6, 160, 400); writeText(ctx, 'HE JUST… LOOKED.', 540, 250, S(2), t, { size: 84, c: NAVY, dur: 0.5 });
  const g = grandpa(ctx, t, 420, 'neutral', [[40, 70], [70, 60]]); phoneIn(ctx, g);
  const f = kid(ctx, t, 760, 'sad', [[-30, 30], [30, 30]]); if (t > at(2, 'long')) bubble(ctx, 780, 760, 200, 90, 'ugh…', pop(t, at(2, 'long'), 0.3), '#fff', 71, 44);
  for (let i = 0; i < 3; i++) if (Math.floor(t * 2) % 3 >= i) text(ctx, '.', 520 + i * 30, 640, { size: 90, c: NAVY });
}
function real(ctx, t) { realPanel(ctx, R, 'ONE TAP · THE REAL GAME', '#3b2a20', '#ffd98a'); }
function wisdom(ctx, t) { // 4
  room(ctx, t); const g = grandpa(ctx, t, 360, 'happy', [[-20, 10], [60, -60]]);
  bubble(ctx, 540, 520, 760, 130, 'Find the one that’s free.', pop(t, S(4) + 0.1, 0.35), '#fff', 72, 56);
  if (t > at(4, 'rest')) bubble(ctx, 540, 680, 620, 110, 'The rest will follow.', pop(t, at(4, 'rest'), 0.35), '#fff', 73, 50);
  const f = kid(ctx, t, 780, t > at(4, 'rest') ? 'happy' : 'shock', [[-60, -80], [60, -80]]); marks(ctx, f.head[0], f.head[1] - 70, 0.9, 74);
}
function end(ctx, t) { outro(ctx, t, R, K, 5, 'NO TIMER. NO RUSH.', NAVY, 'arrow'); }
await K.run([[0, rush], [S(1) - 0.15, asks], [S(2) - 0.15, looks], [S(3) - 0.15, real], [S(4) - 0.15, wisdom], [S(5) - 0.15, end]],
  { end: 'Search "Arrow Path" on Google Play', disclaimer: 'Who taught you patience?' });
