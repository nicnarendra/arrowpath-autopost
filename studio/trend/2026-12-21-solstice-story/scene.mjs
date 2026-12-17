// Arrow Path trend story, 21 Dec 2026 (posts Sun 20 Dec 7 PM ET): the winter solstice. Mon 21 Dec 2026 at 3:50 PM ET
// (20:50 UTC): first day of astronomical winter, shortest day and longest night in the Northern Hemisphere, longest noon
// shadow of the year; days lengthen after. No real places, logos or marks: drawn snow park, chalkboard diagram, plain field.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp } = R;
const INK = '#1d2a3a', SNOW = '#f4f8fc', ICE = '#cfe3f2', NAVY = '#16233f', GOLD = '#f2b632', SUN = '#ffcf5a', RED = '#d6453d', TEAL = '#2b8c8c', CHALK = '#f1f1ea', BOARD = '#2c4a3b';
const B = makeBoard(523, 6, 6, 10, 2, 4); const ORD = B.order;
const c = 106, ox = 540 - (B.cols - 1) * c / 2, oy = 760 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
const tSol = at(0, 'solstice'), tThree = at(0, 'three'), tDec = at(0, 'december'), tShort = at(1, 'shortest'), tLong = at(1, 'longest'), tNorth = at(1, 'northern');
const tNoon = at(2, 'noon'), tShadow = at(2, 'longest'), tAfter = at(3, 'every'), tLonger = at(3, 'longer'), tPath = at(3, 'light');
const gone = {}; { let tt = tPath; ORD.forEach((id, i) => { gone[id] = tt; tt += i < 2 ? 0.5 : 0.16; }); }
const tAll = gone[ORD.at(-1)];
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: tSol, file: 'drop_002.ogg', vol: 0.45 }, { t: tThree, file: 'click_002.ogg', vol: 0.5 }, { t: tLong, file: 'impactBell_heavy_001.ogg', vol: 0.35 }, { t: tShadow, file: 'bubble_01.ogg', vol: 0.5 },
  { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.7 }, { t: gone[ORD[1]], file: 'swish-1.wav', vol: 0.6 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function panel(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function clip(ctx) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.clip(); }
function title(ctx, s, t0, t, col = INK, bg = 'rgba(255,255,255,0.9)') { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 20 ? 56 : 72, c: col, dur: 0.4 }); }
function card(ctx, x, y, w, top, main, sub, t0, t, col = INK) { const k = pop(t, t0 - 0.1, 0.4); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-w / 2, -95, w, 190, 26); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-w / 2, -95, w, 56, [26, 26, 0, 0]); ctx.fill(); text(ctx, top, 0, -55, { size: 34, c: '#fff' }); text(ctx, main, 0, 34, { size: 78, c: INK }); if (sub) text(ctx, sub, 0, 80, { size: 28, c: '#5b6472' }); ctx.restore(); }
function hat(ctx, f, col) { const [hx, hy] = f.head, r = f.r; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(hx, hy - r * 0.15, r * 1.02, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(hx - r * 1.08, hy - r * 0.3, r * 2.16, r * 0.28); ctx.beginPath(); ctx.arc(hx, hy - r * 1.25, r * 0.3, 0, 7); ctx.fill(); }
function scarf(ctx, f, col, t) { const [sx, sy] = f.sh, r = f.r; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(sx - r * 0.7, sy - r * 0.45, r * 1.4, r * 0.4, 8); ctx.fill(); ctx.save(); ctx.translate(sx + r * 0.4, sy - r * 0.2); ctx.rotate(0.5 + Math.sin(t * 3) * 0.15); ctx.fillRect(0, 0, r * 0.9, r * 0.3); ctx.restore(); }
function flakes(ctx, t, n = 60, col = '#fff') { ctx.fillStyle = col; for (let i = 0; i < n; i++) { const x = (i * 197 + Math.sin(t * 0.8 + i) * 30) % 1080, y = ((i * 131) + t * (40 + i % 5 * 12)) % 1440; ctx.globalAlpha = 0.5 + (i % 3) * 0.2; ctx.beginPath(); ctx.arc(x, y, 3 + i % 4, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
function pine(ctx, x, y, s, col = '#2f5d4a') { ctx.fillStyle = col; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x, y - 260 * s + i * 70 * s); ctx.lineTo(x - (70 + i * 30) * s, y - 120 * s + i * 60 * s); ctx.lineTo(x + (70 + i * 30) * s, y - 120 * s + i * 60 * s); ctx.fill(); }
  ctx.fillStyle = SNOW; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x, y - 260 * s + i * 70 * s); ctx.lineTo(x - 26 * s, y - 220 * s + i * 70 * s); ctx.lineTo(x + 26 * s, y - 220 * s + i * 70 * s); ctx.fill(); } ctx.fillStyle = '#6b4a35'; ctx.fillRect(x - 12 * s, y, 24 * s, 40 * s); }
// 0: a snowy park in late afternoon: a kid finishes a snowman, cards pop with the date and the exact time
function s0(ctx, t) { clip(ctx); panel(ctx, '#c9b8e6', '#ffd2b0'); const sy = lerp(1000, 1060, clamp(t / 6)); ctx.fillStyle = 'rgba(255,214,120,0.35)'; ctx.beginPath(); ctx.arc(860, sy, 150, 0, 7); ctx.fill(); ctx.fillStyle = SUN; ctx.beginPath(); ctx.arc(860, sy, 90, 0, 7); ctx.fill();
  ctx.fillStyle = '#e8eef6'; ctx.beginPath(); ctx.moveTo(0, 1020); ctx.quadraticCurveTo(540, 960, 1080, 1040); ctx.lineTo(1080, 1440); ctx.lineTo(0, 1440); ctx.fill(); [[110, 1060, 1.1], [260, 1010, 0.8], [990, 1080, 1.2]].forEach(([x, y, s]) => pine(ctx, x, y, s));
  ctx.fillStyle = SNOW; ctx.fillRect(0, 1120, 1080, 320);
  const sm = ramp(t, 0.2, 1.6); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#b9c9d8'; ctx.lineWidth = 4; for (const [yy, rr, k] of [[1300, 110, 1], [1150, 80, clamp(sm * 2)], [1035, 56, clamp(sm * 2 - 1)]]) { if (k <= 0) continue; ctx.beginPath(); ctx.arc(330, yy + (1 - k) * 60, rr * k, 0, 7); ctx.fill(); ctx.stroke(); }
  if (sm >= 1) { ctx.fillStyle = INK; for (const ex of [-18, 18]) { ctx.beginPath(); ctx.arc(330 + ex, 1022, 7, 0, 7); ctx.fill(); } ctx.fillStyle = '#f08a2c'; ctx.beginPath(); ctx.moveTo(330, 1036); ctx.lineTo(380, 1044); ctx.lineTo(330, 1050); ctx.fill(); ctx.fillStyle = RED; ctx.fillRect(278, 1080, 104, 20); ctx.fillRect(350, 1090, 22, 60); }
  const wave = Math.sin(t * 6) * 18, f = fig(ctx, { x: 600, y: 1300, s: 1.0, seed: 311, t, mood: t > tSol ? 'grin' : 'happy', arms: [[-120, -150], [150 + wave, 170 + wave]], c: INK, headFill: '#e2b48d', lw: 6 }); scarf(ctx, f, RED, t); hat(ctx, f, TEAL);
  flakes(ctx, t, 50);
  card(ctx, 330, 330, 560, 'THE SOLSTICE', 'MON DEC 21', '', tSol, t, TEAL); card(ctx, 730, 600, 520, 'EXACT TIME', '3:50 PM', 'EASTERN TIME', tThree, t, RED);
  ctx.restore(); title(ctx, 'WINTER STARTS MONDAY', 0, t, TEAL); }
// 1: a chalkboard lesson: the north pole tips away from the sun, so the daylight arc is short and the night arc is long
function s1(ctx, t) { clip(ctx); panel(ctx, '#355a48', BOARD); ctx.strokeStyle = '#8a6a45'; ctx.lineWidth = 28; ctx.strokeRect(14, 14, 1052, 1412);
  ctx.globalAlpha = 0.035; ctx.fillStyle = '#fff'; for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.ellipse((i * 311) % 1080, (i * 199) % 1440, 120, 12, i, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
  const d = ramp(t, S(1) - 0.1, 0.8), sx = 170, sy = 760, ex = 680, ey = 780, r = 240;
  ctx.strokeStyle = SUN; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(sx, sy, 90, 0, 7 * d); ctx.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * 7 + t * 0.2; if (i / 12 > d) continue; ctx.beginPath(); ctx.moveTo(sx + Math.cos(a) * 110, sy + Math.sin(a) * 110); ctx.lineTo(sx + Math.cos(a) * 140, sy + Math.sin(a) * 140); ctx.stroke(); }
  text(ctx, 'SUN', sx, sy + 14, { size: 40, c: SUN });
  ctx.strokeStyle = 'rgba(255,207,90,0.5)'; ctx.lineWidth = 4; ctx.setLineDash([18, 18]); ctx.lineDashOffset = -t * 60; for (const dy of [-150, 0, 150]) { ctx.beginPath(); ctx.moveTo(sx + 150, sy + dy * 0.6); ctx.lineTo(ex - r - 10, ey + dy); ctx.stroke(); } ctx.setLineDash([]);
  // night half of the planet (away from the sun)
  ctx.fillStyle = 'rgba(10,20,40,0.55)'; ctx.beginPath(); ctx.arc(ex, ey, r, -Math.PI / 2, Math.PI / 2); ctx.fill(); ctx.fillStyle = 'rgba(255,230,150,0.18)'; ctx.beginPath(); ctx.arc(ex, ey, r, Math.PI / 2, Math.PI * 1.5); ctx.fill();
  ctx.strokeStyle = CHALK; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(ex, ey, r, 0, 7 * d); ctx.stroke(); ctx.beginPath(); ctx.moveTo(ex, ey - r); ctx.lineTo(ex, ey + r); ctx.setLineDash([10, 12]); ctx.stroke(); ctx.setLineDash([]);
  const tilt = 23.4 * Math.PI / 180 * ramp(t, S(1) + 0.3, 0.8); // top of the axis leans away from the sun
  ctx.save(); ctx.translate(ex, ey); ctx.rotate(tilt); ctx.strokeStyle = CHALK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, -r - 70); ctx.lineTo(0, r + 70); ctx.stroke(); text(ctx, 'N', 0, -r - 84, { size: 44, c: CHALK });
  ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 0, r, 26, 0, 0, 7); ctx.stroke(); ctx.restore();
  // a northern latitude line: its day part (sun side) is short, its night part long
  const la = 45 * Math.PI / 180, cy = -r * Math.sin(la), hw = r * Math.cos(la), N = 80, pts = []; for (let i = 0; i <= N; i++) { const a = i / N * 2 * Math.PI, lx = Math.cos(a) * hw, ly = cy + Math.sin(a) * 22; pts.push([ex + lx * Math.cos(tilt) - ly * Math.sin(tilt), ey + lx * Math.sin(tilt) + ly * Math.cos(tilt)]); }
  const show = t > tShort - 0.2; if (show) { ctx.lineCap = 'round'; for (let i = 0; i < N; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], day = (x1 + x2) / 2 < ex; ctx.strokeStyle = day ? SUN : '#7fb2ff'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); } text(ctx, 'DAY', 560, 520, { size: 36, c: SUN }); text(ctx, 'NIGHT', 965, 640, { size: 36, c: '#9cc4ff' }); }
  if (t > tShort - 0.1) { const k = pop(t, tShort - 0.1, 0.35); ctx.save(); ctx.translate(300, 300); ctx.scale(k, k); ctx.strokeStyle = SUN; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-205, -55, 410, 110, 20); ctx.stroke(); text(ctx, 'SHORTEST DAY', 0, 17, { size: 48, c: SUN }); ctx.restore(); }
  if (t > tLong - 0.1) { const k = pop(t, tLong - 0.1, 0.35); ctx.save(); ctx.translate(780, 300); ctx.scale(k, k); ctx.strokeStyle = '#9cc4ff'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-215, -55, 430, 110, 20); ctx.stroke(); text(ctx, 'LONGEST NIGHT', 0, 17, { size: 48, c: '#9cc4ff' }); ctx.restore(); }
  if (t > tNorth - 0.2) writeText(ctx, 'NORTHERN HALF OF THE PLANET', 540, 1180, tNorth - 0.2, t, { size: 50, c: CHALK, dur: 0.6 });
  if (t > tLong + 0.4) text(ctx, '23.4° TILT AWAY FROM THE SUN', 540, 1270, { size: 36, c: 'rgba(241,241,234,0.75)' });
  ctx.restore(); title(ctx, 'THE SOLSTICE, EXPLAINED', S(1), t, CHALK, 'rgba(0,0,0,0.25)'); }
// 2: noon on a snowy field: a figure's shadow stretches from a short June shadow to the year's longest
function s2(ctx, t) { clip(ctx); panel(ctx, '#bcd8ee', '#e7f1f9'); const sunY = lerp(420, 760, ramp(t, S(2), 1.6)); ctx.fillStyle = 'rgba(255,214,120,0.35)'; ctx.beginPath(); ctx.arc(140, sunY, 130, 0, 7); ctx.fill(); ctx.fillStyle = SUN; ctx.beginPath(); ctx.arc(140, sunY, 70, 0, 7); ctx.fill();
  ctx.fillStyle = SNOW; ctx.fillRect(0, 980, 1080, 460); ctx.fillStyle = '#dbe6ef'; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.ellipse(80 + i * 140, 1020 + (i % 2) * 30, 70, 10, 0, 0, 7); ctx.fill(); }
  const fx = 300, gy = 1180, k = ss(ramp(t, tShadow - 0.6, 1.0)), L = lerp(130, 720, k);
  // June ghost shadow, then the December one
  ctx.fillStyle = 'rgba(90,120,160,0.18)'; ctx.beginPath(); ctx.ellipse(fx + 70, gy + 6, 70, 16, 0, 0, 7); ctx.fill(); if (k > 0.05) text(ctx, 'JUNE', fx + 70, gy + 55, { size: 30, c: 'rgba(90,110,140,0.7)' });
  ctx.fillStyle = 'rgba(40,60,95,0.45)'; ctx.beginPath(); ctx.moveTo(fx - 20, gy); ctx.lineTo(fx + L - 40, gy - 8); ctx.quadraticCurveTo(fx + L + 30, gy - 4, fx + L - 40, gy + 26); ctx.lineTo(fx + 20, gy + 14); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.ellipse(fx + L - 10, gy + 8, 34, 22, 0, 0, 7); ctx.fill();
  if (t > tShadow - 0.1) { ctx.strokeStyle = RED; ctx.lineWidth = 6; const e = fx + L * ramp(t, tShadow - 0.1, 0.6); ctx.beginPath(); ctx.moveTo(fx, gy + 120); ctx.lineTo(e, gy + 120); ctx.moveTo(fx, gy + 100); ctx.lineTo(fx, gy + 140); ctx.moveTo(e, gy + 100); ctx.lineTo(e, gy + 140); ctx.stroke();
    const kk = pop(t, tShadow + 0.2, 0.35); if (kk > 0) { ctx.save(); ctx.translate(Math.min(fx + L / 2, 680), gy + 200); ctx.scale(kk, kk); ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(-330, -45, 660, 90, 22); ctx.fill(); text(ctx, 'LONGEST SHADOW OF THE YEAR', 0, 16, { size: 40, c: '#fff' }); ctx.restore(); } }
  const f = fig(ctx, { x: fx, y: gy - 166, s: 1.15, seed: 321, t, mood: k > 0.5 ? 'shock' : 'neutral', look: 1, arms: [[-30, -10], k > 0.5 ? [120, 160] : [30, 10]], legs: [[-12, -8], [12, 8]], c: INK, headFill: '#b98a62', lw: 6 }); scarf(ctx, f, GOLD, t);
  // noon clock
  const ck = pop(t, tNoon - 0.1, 0.35); if (ck > 0) { ctx.save(); ctx.translate(800, 420); ctx.scale(ck, ck); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 130, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.stroke(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -70); ctx.moveTo(0, 0); ctx.lineTo(0, -100); ctx.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * Math.PI; ctx.beginPath(); ctx.moveTo(Math.sin(a) * 108, -Math.cos(a) * 108); ctx.lineTo(Math.sin(a) * 120, -Math.cos(a) * 120); ctx.stroke(); }
    text(ctx, '12:00 NOON', 0, 190, { size: 48, c: INK }); ctx.restore(); }
  text(ctx, 'LOW WINTER SUN', 170, sunY - 105, { size: 30, c: '#7a5a20' });
  ctx.restore(); title(ctx, 'AT NOON, LOOK DOWN', S(2), t, NAVY); }
// 3: the longest night: paths of light are arrows; each one cleared brightens the sky until the sun comes up
function s3(ctx, t) { clip(ctx); const done = ORD.filter(id => gone[id] != null && t >= gone[id]).length, dawn = done / ORD.length;
  const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, `rgb(${lerp(14, 120, dawn) | 0},${lerp(22, 150, dawn) | 0},${lerp(48, 210, dawn) | 0})`); g.addColorStop(1, `rgb(${lerp(30, 255, dawn) | 0},${lerp(40, 190, dawn) | 0},${lerp(80, 130, dawn) | 0})`); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1440);
  ctx.fillStyle = '#fff'; ctx.globalAlpha = 1 - dawn; for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.arc((i * 271) % 1080, (i * 97) % 300 + 180, 2 + i % 3, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
  const sunY = lerp(1500, 1240, ss(dawn)); ctx.fillStyle = 'rgba(255,200,90,0.4)'; ctx.beginPath(); ctx.arc(540, sunY, 220, 0, 7); ctx.fill(); ctx.fillStyle = SUN; ctx.beginPath(); ctx.arc(540, sunY, 130, 0, 7); ctx.fill();
  ctx.fillStyle = '#0d1424'; ctx.beginPath(); ctx.moveTo(0, 1300); for (let x = 0; x <= 1080; x += 90) ctx.lineTo(x, 1260 + ((x / 90) % 2) * 40); ctx.lineTo(1080, 1440); ctx.lineTo(0, 1440); ctx.fill();
  ctx.fillStyle = `rgba(8,14,30,${0.55 * (1 - dawn)})`; ctx.beginPath(); ctx.roundRect(ox - 80, oy - 80, (B.cols - 1) * c + 160, (B.rows - 1) * c + 160, 30); ctx.fill();
  const prog = ramp(t, S(3) - 0.2, 0.6), next = ORD.find(id => !(gone[id] != null && t >= gone[id]));
  for (const a of B.arrows) { let pts = a.points; const fl = gone[a.id] != null && t >= gone[a.id]; if (fl) { pts = snake(a, (t - gone[a.id]) * 0.9); if (pts.length < 2) continue; }
    const hot = fl || (a.id === next && t > tAfter - 0.3), pulse = 0.6 + 0.4 * Math.sin(t * 8);
    if (hot) strokePath(ctx, pts.map(P), { w: 34, c: `rgba(255,207,90,${fl ? 0.35 : 0.25 * pulse})`, seed: 500 + a.id, amp: 0.1, prog });
    strokePath(ctx, pts.map(P), { w: 14, c: hot ? GOLD : '#5f7db0', seed: 520 + a.id, amp: 0.1, prog });
    if (prog > 0.98) { const h = P(pts.at(-1)), q = P(pts.at(-2)), an = Math.atan2(h[1] - q[1], h[0] - q[0]); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(an); ctx.fillStyle = hot ? GOLD : '#8fb0e6'; ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(-10, -22); ctx.lineTo(-10, 22); ctx.closePath(); ctx.fill(); ctx.restore(); } }
  ctx.fillStyle = 'rgba(13,20,36,0.85)'; ctx.beginPath(); ctx.roundRect(260, 1310, 560, 90, 22); ctx.fill(); text(ctx, `PATHS OF LIGHT ${done}/${ORD.length}`, 540, 1370, { size: 46, c: done === ORD.length ? GOLD : '#fff' });
  if (t > tLonger - 0.1 && t < tPath + 0.3) { const k = pop(t, tLonger - 0.1, 0.35); ctx.save(); ctx.translate(540, 250); ctx.scale(k, k); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.roundRect(-330, -48, 660, 96, 24); ctx.fill(); text(ctx, 'DAYS GET LONGER AFTER', 0, 16, { size: 44, c: INK }); ctx.restore(); }
  ctx.restore(); title(ctx, t < tPath + 1.0 ? 'THEN THE LIGHT COMES BACK' : 'ONE PATH AT A TIME', S(3), t, t > tAll ? '#b5761a' : NAVY); }
function s4(ctx, t) { panel(ctx, '#c9b8e6', '#ffd2b0'); flakes(ctx, t, 30); ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'SAME RULE. REAL GAME.', 540, 238, { size: 58, c: INK });
  ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CAN YOU BEAT THE NIGHT?', TEAL, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
