// Arrow Path stickman skit: "me at 2 AM: just one more level" (night turns into sunrise, levels keep coming)
import { kit } from '../../lib/kit.mjs';
import { P01, boardCard, order as solveOrder } from '../../lib/apboard.mjs';
const ORD = solveOrder(P01);
const K = await kit(import.meta.url, { lead: 0.3, tail: 2.2 });
const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, circlePts, box, line, fillPoly, pop, ramp, ss, lerp, clamp, marks, sweat, bubble } = R;
const RED = '#e0452f', GREEN = '#2f9a5a', NAVY = '#27406b', MINT = '#409f85', YEL = '#ffd86b';
const NIGHT = '#141a3a', PANEL_B = 1440; // dark "room" panel above the caption strip

function room(ctx, t, sky = 0) { // sky: 0 night -> 1 sunrise
  const top = [lerp(20, 255, sky), lerp(26, 183, sky), lerp(58, 120, sky)], bot = [lerp(31, 255, sky), lerp(40, 226, sky), lerp(84, 170, sky)];
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_B); g.addColorStop(0, `rgb(${top.map(Math.round)})`); g.addColorStop(1, `rgb(${bot.map(Math.round)})`);
  ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1080, 0); ctx.lineTo(1080, PANEL_B - 40); ctx.quadraticCurveTo(1080, PANEL_B, 1040, PANEL_B); ctx.lineTo(40, PANEL_B); ctx.quadraticCurveTo(0, PANEL_B, 0, PANEL_B - 40); ctx.closePath(); ctx.fill(); ctx.restore();
}
function windowFrame(ctx, x, y, w, h, t, sky) {
  ctx.save(); ctx.fillStyle = sky > 0.5 ? '#ffe6b0' : '#0b1030'; ctx.fillRect(x, y, w, h); ctx.restore();
  if (sky < 0.5) { ctx.save(); ctx.fillStyle = '#f4f1d8'; ctx.beginPath(); ctx.arc(x + w * 0.7, y + h * 0.32, 46, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#0b1030'; ctx.beginPath(); ctx.arc(x + w * 0.7 + 22, y + h * 0.32 - 10, 42, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 7; i++) { ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7); ctx.fillStyle = '#fff'; ctx.fillRect(x + 30 + ((i * 97) % (w - 60)), y + 30 + ((i * 53) % (h - 80)), 5, 5); } ctx.restore(); }
  else { const k = clamp((sky - 0.5) * 2); ctx.save(); ctx.fillStyle = '#ffb347'; ctx.beginPath(); ctx.arc(x + w / 2, y + h + 40 - k * 170, 90, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  box(ctx, x, y, w, h, { lw: 10, c: '#c9cde6', seed: 3 }); line(ctx, x + w / 2, y, x + w / 2, y + h, { w: 8, c: '#c9cde6', seed: 4 }); line(ctx, x, y + h / 2, x + w, y + h / 2, { w: 8, c: '#c9cde6', seed: 5 });
}
function clock(ctx, s, x = 860, y = 130) {
  ctx.save(); ctx.fillStyle = '#05060f'; ctx.beginPath(); ctx.roundRect(x - 175, y - 58, 350, 116, 20); ctx.fill();
  ctx.font = 'bold 68px DejaVu Sans, sans-serif'; ctx.fillStyle = '#ff4a4a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y + 4); ctx.restore();
}
function glowPhoneFig(ctx, t, mood, x, y, s) { // stickman holding a glowing phone
  ctx.save(); const g = ctx.createRadialGradient(x + 80 * s, y - 150 * s, 10, x + 80 * s, y - 150 * s, 260 * s); g.addColorStop(0, 'rgba(150,200,255,0.45)'); g.addColorStop(1, 'rgba(150,200,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, PANEL_B); ctx.restore();
  const f = fig(ctx, { x, y, s, seed: 21, t, mood, c: '#f4f6ff', headFill: '#2a3266', arms: [[40, 70], [60, 100]], legs: [[-10, -6], [10, 6]] });
  ctx.save(); ctx.translate(f.hands[1][0] + 10 * s, f.hands[1][1] - 40 * s); ctx.rotate(-0.15); ctx.fillStyle = '#0d1022'; ctx.beginPath(); ctx.roundRect(-34 * s, -60 * s, 68 * s, 120 * s, 10 * s); ctx.fill(); ctx.fillStyle = '#bfe3ff'; ctx.beginPath(); ctx.roundRect(-28 * s, -52 * s, 56 * s, 104 * s, 6 * s); ctx.fill(); ctx.restore();
  return f;
}
function bed(ctx) { box(ctx, 120, 1150, 840, 120, { fill: '#3a4277', lw: 6, c: '#c9cde6', seed: 31 }); box(ctx, 140, 1090, 230, 70, { fill: '#e8eaf6', lw: 5, c: '#c9cde6', seed: 32 }); line(ctx, 140, 1270, 140, 1350, { w: 8, c: '#c9cde6', seed: 33 }); line(ctx, 940, 1270, 940, 1350, { w: 8, c: '#c9cde6', seed: 34 }); }

function hook(ctx, t) { // 0: 2 AM in bed
  room(ctx, t, 0); windowFrame(ctx, 90, 330, 340, 420, t, 0); clock(ctx, '2:00 AM'); bed(ctx);
  writeText(ctx, 'JUST ONE MORE LEVEL', 540, 280, 0.05, t, { size: 84, c: YEL, dur: 0.45 });
  glowPhoneFig(ctx, t, 'grin', 640, 1090, 1.25);
  if (t > at(0, 'level')) bubble(ctx, 820, 600, 380, 130, 'one more…', pop(t, at(0, 'level'), 0.3), '#ffffff', 41, 60);
}
function level(ctx, t, n, si, flip, clockTxt, mood, opts = {}) {
  room(ctx, t, opts.sky || 0); clock(ctx, clockTxt, 860, 120);
  writeText(ctx, `LEVEL ${n}`, 300, 130, S(si) - 0.05, t, { size: 92, c: YEL, dur: 0.35 });
  const t0 = opts.t0 ?? at(si, 'level') + 0.9, gap = opts.gap ?? 0.32; const gone = {}, col = {}; let tt = t0;
  ORD.forEach((id, i) => { gone[id] = tt; tt += Math.max(0.12, gap * Math.pow(0.88, i)); });
  if (opts.ringAt != null && t > opts.ringAt - 0.6 && t < gone[ORD[0]]) col[ORD[0]] = MINT;
  if (opts.allRed && t > opts.allRed && t < opts.ringAt - 0.6) ORD.forEach(id => col[id] = RED);
  ctx.save(); ctx.translate(560, 690); ctx.scale(flip[0], flip[1]); ctx.translate(-560, -690);
  boardCard(ctx, P01, 560, 690, 74, t, { gone, col, hearts: flip[1] < 0 ? null : 3 }); ctx.restore();
  if (t > tt) { text(ctx, 'CLEARED!', 560, 710, { size: 96, c: GREEN, scale: lerp(0.6, 1, pop(t, tt, 0.35)) }); }
  const f = glowPhoneFig(ctx, t, mood, 105, 1300, 0.7);
  if (opts.sweat) sweat(ctx, f.head[0] + 40, f.head[1] - 10, 0.9, t);
}
function l47(ctx, t) { level(ctx, t, 47, 1, [1, 1], '2:14 AM', 'happy', { gap: 0.3 }); }
function l48(ctx, t) { level(ctx, t, 48, 2, [-1, 1], '2:51 AM', 'grin', { t0: at(2, 'easy'), ringAt: at(2, 'free'), gap: 0.22 }); }
function l49(ctx, t) { level(ctx, t, 49, 3, [1, -1], '3:40 AM', 'shock', { t0: at(3, 'there') + 0.4, allRed: at(3, 'blocked') - 0.3, ringAt: at(3, 'there'), gap: 0.2, sweat: true }); }
function sunrise(ctx, t) { // 4
  const sky = ss(clamp((t - S(4)) / 1.4)); room(ctx, t, 0.35 + 0.65 * sky); windowFrame(ctx, 90, 330, 340, 420, t, 0.35 + 0.65 * sky); clock(ctx, '6:12 AM'); bed(ctx);
  writeText(ctx, 'LEVEL 50', 300, 130, S(4), t, { size: 92, c: NAVY, dur: 0.35 });
  const f = glowPhoneFig(ctx, t, 'dizzy', 640, 1090, 1.25); sweat(ctx, f.head[0] + 60, f.head[1] - 20, 1.2, t);
  const tb = at(4, 'sun'); for (let i = 0; i < 3; i++) { const k = pop(t, tb + i * 0.25, 0.3); if (k > 0) bubble(ctx, 260 + i * 70, 420 + i * 120, 190, 80, 'tweet!', k, '#ffffff', 60 + i, 36); }
}
function outro(ctx, t) { // 5 (paper background)
  writeText(ctx, 'TAG SOMEONE WHO DOES THIS', 540, 230, S(5), t, { size: 70, c: RED, dur: 0.5 });
  boardCard(ctx, P01, 640, 760, 68, 0, { hearts: 3 });
  fig(ctx, { x: 175, y: 1090, s: 0.9, seed: 52, t, mood: 'grin', arms: [[-150, -175], [80, 60]], legs: [[-14, -10], [14, 10]] });
  const k = pop(t, at(5, 'arrow'), 0.4); if (k > 0) { ctx.save(); ctx.translate(540, 1290); ctx.scale(k, k); box(ctx, -380, -60, 760, 120, { fill: GREEN, lw: 5, seed: 51 }); text(ctx, 'Arrow Path · FREE on Google Play', 0, 20, { size: 50, c: '#fff' }); ctx.restore(); }
}
await K.run([[0, hook], [S(1) - 0.15, l47], [S(2) - 0.15, l48], [S(3) - 0.15, l49], [S(4) - 0.15, sunrise], [S(5) - 0.15, outro]],
  { end: 'Search "Arrow Path" on Google Play', disclaimer: 'Tag the friend who says "one more level"' });
