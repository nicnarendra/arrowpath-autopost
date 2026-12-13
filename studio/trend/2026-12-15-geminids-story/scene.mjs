// Arrow Path trend story, 15 Dec 2026: Geminid meteor shower (peak night 13-14 Dec, up to ~50 meteors an hour, radiant in Gemini).
// Story first (night sky, the count, the radiant in Gemini, each streak needs a clear path), then the sky's streaks become the real game.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp } = R;
const GOLD = '#ffd66b', ICE = '#bfe6ff', VIO = '#b9a2ff', RED = '#ff6b5b';
const B = makeBoard(91, 6, 7, 11, 2, 4); const ORD = B.order;
const c = 118, ox = 540 - (B.cols - 1) * c / 2, oy = 860 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
const blockedId = ORD[ORD.length - 1];
const tBump = at(3, 'needs'), tClear = at(3, 'clear'), tGone = at(3, 'then') - 0.1, tBadge = at(1, 'strongest'), tGem = at(2, 'gemini');
const gone = {}; { let tt = tGone; ORD.forEach((id, i) => { gone[id] = tt; tt += i === 0 ? 0.35 : 0.11; }); }
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: 0.6, file: 'swish-1.wav', vol: 0.45 }, { t: tBadge, file: 'impactBell_heavy_001.ogg', vol: 0.35 },
  { t: tBump + 0.25, file: 'error_002.ogg', vol: 0.6 }, { t: tClear, file: 'click_002.ogg', vol: 0.6 }, { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.8 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function rnd(i) { const x = Math.sin(i * 91.7 + 13.1) * 43758.5; return x - Math.floor(x); }
function sky(ctx, t, ground = true) {
  const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, '#050816'); g.addColorStop(0.55, '#141a46'); g.addColorStop(1, '#2c2a62');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill();
  // Milky Way haze
  ctx.save(); ctx.globalAlpha = 0.12; ctx.fillStyle = VIO; ctx.translate(540, 600); ctx.rotate(-0.5); ctx.beginPath(); ctx.ellipse(0, 0, 900, 120, 0, 0, 7); ctx.fill(); ctx.restore();
  for (let i = 0; i < 220; i++) { const x = rnd(i) * 1080, y = rnd(i + 300) * 1250, tw = 0.55 + 0.45 * Math.sin(t * (1 + rnd(i + 9) * 3) + i), r = rnd(i + 77) < 0.08 ? 3 : 1.6;
    ctx.globalAlpha = tw; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
  if (ground) { ctx.fillStyle = '#0a0c1c'; ctx.beginPath(); ctx.moveTo(0, 1250); for (let x = 0; x <= 1080; x += 60) ctx.lineTo(x, 1220 - Math.sin(x / 170) * 45 - Math.sin(x / 61) * 12); ctx.lineTo(1080, 1440); ctx.lineTo(0, 1440); ctx.closePath(); ctx.fill();
    for (const [x, h] of [[90, 210], [170, 150], [930, 230], [1010, 170]]) { ctx.fillStyle = '#060814'; ctx.beginPath(); ctx.moveTo(x, 1250 - h); ctx.lineTo(x - h * 0.28, 1260); ctx.lineTo(x + h * 0.28, 1260); ctx.closePath(); ctx.fill(); } }
}
function meteor(ctx, x, y, ang, len, k, col = ICE) { // head at (x,y) moving along ang, trail behind
  if (k <= 0 || k >= 1) return; const a = Math.sin(k * Math.PI);
  const tx = x - Math.cos(ang) * len, ty = y - Math.sin(ang) * len; const g = ctx.createLinearGradient(tx, ty, x, y);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, col); ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = g; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.shadowColor = col; ctx.shadowBlur = 22; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); ctx.restore(); }
function shower(ctx, t, every, seed, ox0 = 540, oy0 = 200, spread = 1) { // random streaks from a loose radiant
  for (let n = Math.floor(t / every) - 3; n <= Math.floor(t / every); n++) { if (n < 0) continue; const t0 = n * every, k = (t - t0) / 0.9;
    const ang = 0.4 + rnd(n * 3 + seed) * 2.3 * spread, sx = ox0 + (rnd(n + seed) - 0.5) * 500, sy = oy0 + rnd(n * 7 + seed) * 200;
    const d = 200 + k * 600; meteor(ctx, sx + Math.cos(ang) * d, sy + Math.sin(ang) * d, ang, 260, k); } }
function title(ctx, s, t0, t, col = '#ffffff') { writeText(ctx, s, 540, 125, t0, t, { size: s.length > 18 ? 64 : 82, c: col, dur: 0.4 }); }
// Gemini: the twins Castor and Pollux, drawn as their stick-figure star pattern
const GEM = { cas: [[300, 520], [335, 610], [365, 700], [395, 800], [360, 900]], pol: [[400, 480], [440, 575], [475, 670], [515, 770], [560, 860]], link: [[[335, 610], [440, 575]], [[395, 800], [515, 770]]] };
const RAD = [340, 520];
function gemini(ctx, t, k) { ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = 'rgba(185,162,255,0.7)'; ctx.lineWidth = 3;
  for (const L of [GEM.cas, GEM.pol]) { ctx.beginPath(); L.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); }
  for (const [[a, b], [c2, d]] of GEM.link) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c2, d); ctx.stroke(); }
  for (const [x, y] of [...GEM.cas, ...GEM.pol]) { ctx.fillStyle = '#fff'; ctx.shadowColor = VIO; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill(); }
  ctx.shadowBlur = 0; text(ctx, 'CASTOR', 230, 505, { size: 30, c: VIO }); text(ctx, 'POLLUX', 470, 455, { size: 30, c: VIO }); ctx.restore(); }
function lanes(ctx, t, { prog = 1, gone: g = {}, bump = null, open = false } = {}) {
  for (const a of B.arrows) { let pts = a.points, flying = g[a.id] != null && t >= g[a.id];
    if (flying) { pts = snake(a, (t - g[a.id]) * 0.9); if (pts.length < 2) continue; }
    let dx = 0, dy = 0; if (bump && a.id === bump.id && t > bump.t && t < bump.t + 0.6) { const k = (t - bump.t) / 0.6; const s = Math.sin(k * Math.PI) * 18; dx = bump.dx * s; dy = bump.dy * s; }
    const isOpen = open && a.id === ORD[0]; const col = isOpen ? GOLD : ICE;
    const pp = pts.map(P).map(([x, y]) => [x + dx, y + dy]);
    ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = flying ? 30 : 14;
    strokePath(ctx, pp, { w: 12, c: col, seed: 100 + a.id, amp: 0.3, prog }); ctx.restore();
    strokePath(ctx, pp, { w: 4, c: '#ffffff', seed: 130 + a.id, amp: 0.2, prog });
    if (prog >= 0.98) { const h = pp.at(-1), q = pp.at(-2), ang = Math.atan2(h[1] - q[1], h[0] - q[0]);
      ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(ang); ctx.shadowColor = col; ctx.shadowBlur = 26; ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.moveTo(34, 0); ctx.lineTo(-12, -24); ctx.lineTo(-12, 24); ctx.closePath(); ctx.fill(); ctx.restore(); }
    if (bump && a.id === bump.id && t > bump.t + 0.25 && t < bump.t + 0.9) { const h = P(a.points.at(-1)), k = (t - bump.t - 0.25) / 0.65;
      for (let i = 0; i < 8; i++) { const an = i / 8 * 7; ctx.fillStyle = RED; ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.arc(h[0] + Math.cos(an) * 50 * k, h[1] + Math.sin(an) * 50 * k, 5, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
  } }
// 0: a family on a hill watching the shower
function s0(ctx, t) { sky(ctx, t); shower(ctx, t, 0.55, 3); title(ctx, 'GEMINID METEOR SHOWER', 0.0, t, ICE);
  ctx.fillStyle = '#3b2f5c'; ctx.beginPath(); ctx.ellipse(540, 1250, 230, 34, 0, 0, 7); ctx.fill();
  for (const [x, sd, s, arm] of [[440, 41, 0.9, [[-60, 40], [140, -170]]], [560, 42, 0.95, [[-70, 50], [60, 40]]], [650, 43, 0.7, [[-150, -150], [60, 40]]]])
    fig(ctx, { x, y: 1235, s, seed: sd, t, mood: 'shock', look: -1, arms: arm, legs: [[-40, 30], [40, 30]], c: '#e9e6ff', headFill: '#6b4a3a', hair: sd === 42, lw: 5 }); }
// 1: up to fifty an hour: the count climbs with each streak
function s1(ctx, t) { sky(ctx, t); shower(ctx, t, 0.16, 11, 540, 300, 1.3); title(ctx, 'UP TO 50 AN HOUR', S(1), t, '#ffffff');
  const n = Math.round(50 * clamp((t - S(1) - 0.1) / (tBadge - S(1) - 0.2)));
  ctx.fillStyle = 'rgba(5,8,22,0.75)'; ctx.beginPath(); ctx.roundRect(330, 560, 420, 280, 30); ctx.fill();
  text(ctx, String(n), 540, 750, { size: 190, c: ICE }); text(ctx, 'METEORS / HOUR', 540, 815, { size: 40, c: VIO });
  const k = pop(t, tBadge, 0.4); if (k > 0) { ctx.save(); ctx.translate(540, 1000); ctx.scale(k, k); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.roundRect(-330, -48, 660, 84, 42); ctx.fill(); text(ctx, 'STRONGEST OF THE YEAR', 0, 16, { size: 46, c: '#141a46' }); ctx.restore(); } }
// 2: the radiant: streaks fly out from Gemini
function s2(ctx, t) { sky(ctx, t); title(ctx, 'ALL FROM ONE POINT', S(2), t, VIO); gemini(ctx, t, ramp(t, S(2) + 0.2, 0.6));
  for (let n = Math.floor((t - S(2)) / 0.22) - 4; n <= Math.floor((t - S(2)) / 0.22); n++) { if (n < 0) continue; const t0 = S(2) + n * 0.22, k = (t - t0) / 1.1, ang = rnd(n * 5 + 2) * 6.28;
    const d = 60 + k * 900; meteor(ctx, RAD[0] + Math.cos(ang) * d, RAD[1] + Math.sin(ang) * d, ang, 240, k); }
  const kk = pop(t, tGem, 0.35); if (kk > 0) { ctx.save(); ctx.translate(540, 1180); ctx.scale(kk, kk); ctx.fillStyle = 'rgba(185,162,255,0.95)'; ctx.beginPath(); ctx.roundRect(-220, -48, 440, 84, 42); ctx.fill(); text(ctx, 'GEMINI', 0, 18, { size: 58, c: '#141a46' }); ctx.restore(); }
  const r = 40 + 10 * Math.sin(t * 6); ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(RAD[0], RAD[1], r, 0, 7); ctx.stroke(); }
// 3: the streaks become arrows; one bumps into another, the clear one flies, then the whole sky empties
function s3(ctx, t) { sky(ctx, t, false); if (t < tGone) title(ctx, 'NEEDS A CLEAR PATH', S(3), t, ICE); else title(ctx, 'THEN IT\'S GONE', tGone, t, GOLD);
  const blk = B.arrows.find(a => a.id === blockedId), h = blk.points.at(-1), q = blk.points.at(-2);
  lanes(ctx, t, { prog: ramp(t, S(3) - 0.1, 0.6), gone, open: t > tClear, bump: { id: blockedId, t: tBump, dx: Math.sign(h[0] - q[0]), dy: Math.sign(h[1] - q[1]) } }); }
// 4: same rule in the real game
function s4(ctx, t) { sky(ctx, t, false); text(ctx, 'SAME RULE. REAL GAME.', 540, 230, { size: 62, c: GOLD });
  ctx.fillStyle = '#2b3160'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CAN YOU CLEAR THE SKY?', '#4b3fb0', 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
