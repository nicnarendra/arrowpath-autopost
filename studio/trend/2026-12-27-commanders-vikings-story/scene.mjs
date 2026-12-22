// Arrow Path trend story, 27 Dec 2026 (posts Sat 26 Dec 7 PM ET): Commanders at Vikings, Saturday night, 8 PM ET on NFL Network
// (Commanders.com preview, 22 Dec: kickoff 8 p.m., U.S. Bank Stadium, NFL Network; Minnesota 1st in scoring defense; Washington's
// last win over Minnesota was in 2016). Fanrecap/Yahoo: flexed to Saturday, 7 PM CT; Kirk Cousins back as Minnesota's starter
// after a trade-deadline deal. Cousins began his career with Washington (drafted 2012). Team and player names in words only:
// plain team colors, no logos, marks, uniform designs, numbers, likenesses or footage. No venue drawn.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp } = R;
const INK = '#22252b', WBUR = '#6a1a1a', WGOLD = '#ffb612', VPUR = '#4f2683', VGOLD = '#ffc62f', SKY = '#1a1f3a', SNOW = '#eef3f8', ICE = '#cfe6f2', ICE2 = '#a9d0e4', RED = '#c8333a', BRICK = '#5b3a8c', BRICK2 = '#462c70';
const B = makeBoard(1027, 6, 6, 10, 2, 4); const ORD = B.order;
const c = 124, ox = 540 - (B.cols - 1) * c / 2, oy = 790 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
const tSat = at(0, 'saturday'), tEight = at(0, 'eight'), tWash = at(1, 'washington'), tNow = at(1, 'now'), tAgain = at(1, 'again');
const tTop = at(2, 'top'), tSince = at(2, 'since'), tOpen = at(3, 'open'), tPath = at(3, 'one');
const gone = {}; { let tt = tPath; ORD.forEach((id, i) => { gone[id] = tt; tt += i < 2 ? 0.5 : 0.16; }); }
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: S(0) + 0.15, file: 'drop_002.ogg', vol: 0.4 }, { t: tEight, file: 'click_002.ogg', vol: 0.5 }, { t: tWash, file: 'bubble_01.ogg', vol: 0.45 },
  { t: tAgain, file: 'impactBell_heavy_001.ogg', vol: 0.26 }, { t: tTop, file: 'drop_002.ogg', vol: 0.4 }, { t: tSince + 0.2, file: 'click_002.ogg', vol: 0.45 },
  { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.7 }, { t: gone[ORD[1]], file: 'swish-1.wav', vol: 0.6 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function panel(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function clip(ctx) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.clip(); }
function title(ctx, s, t0, t, col = INK, bg = 'rgba(255,255,255,0.93)') { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 20 ? 56 : 72, c: col, dur: 0.4 }); }
function card(ctx, k, x, y, w, h, bg, fn, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill(); fn(); ctx.restore(); }
function ball(ctx, x, y, s, rot, col = '#7a3e1d') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 46, 28, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(18, 0); ctx.stroke(); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 7, -6); ctx.lineTo(i * 7, 6); ctx.stroke(); } ctx.restore(); }
function snowfall(ctx, t, n) { ctx.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < n; i++) { const x = ((i * 151 + Math.sin(t * 0.8 + i) * 30) % 1080 + 1080) % 1080, y = (i * 223 + t * (50 + (i % 4) * 20)) % 1440; ctx.beginPath(); ctx.arc(x, y, 2.5 + (i % 3) * 2, 0, 7); ctx.fill(); } }
function scarf(ctx, x, y, a, b) { ctx.fillStyle = a; ctx.fillRect(x - 32, y, 64, 16); ctx.fillStyle = b; ctx.fillRect(x + 12, y + 10, 14, 50); ctx.fillStyle = a; ctx.fillRect(x + 12, y + 30, 14, 10); }
// 0: snowy night tailgate; a pickup with a little grill steaming; two fans in team scarves high-five; SATURDAY NIGHT banner and an 8 PM ET clock
function s0(ctx, t) { clip(ctx); panel(ctx, SKY, '#2c3358'); ctx.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 30; i++) ctx.fillRect((i * 337) % 1080, (i * 151) % 600 + 180, 3, 3);
  ctx.fillStyle = SNOW; ctx.beginPath(); ctx.moveTo(0, 1060); for (let x = 0; x <= 1080; x += 60) ctx.lineTo(x, 1050 + Math.sin(x * 0.02) * 18); ctx.lineTo(1080, 1440); ctx.lineTo(0, 1440); ctx.fill();
  ctx.save(); ctx.translate(250, 1010); ctx.fillStyle = '#3b4a5e'; ctx.beginPath(); ctx.roundRect(-220, -120, 300, 140, 20); ctx.fill(); ctx.beginPath(); ctx.roundRect(70, -60, 200, 80, 14); ctx.fill(); ctx.fillStyle = '#9fc3e0'; ctx.fillRect(-180, -100, 110, 60);
  ctx.fillStyle = '#111'; [-140, 160].forEach(x => { ctx.beginPath(); ctx.arc(x, 30, 44, 0, 7); ctx.fill(); }); ctx.fillStyle = SNOW; ctx.beginPath(); ctx.roundRect(-222, -134, 304, 22, 10); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#2b2b2b'; ctx.fillRect(560, 950, 120, 60); ctx.fillRect(612, 1010, 16, 60); ctx.fillStyle = '#ff7a3a'; for (let i = 0; i < 4; i++) { ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 8 + i); ctx.fillRect(570 + i * 28, 940, 20, 10); } ctx.globalAlpha = 1;
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 8; for (let i = 0; i < 3; i++) { const k = (t * 0.6 + i / 3) % 1; ctx.beginPath(); ctx.moveTo(600 + i * 25, 930 - k * 160); ctx.quadraticCurveTo(620 + i * 25 + Math.sin(t * 3 + i) * 20, 900 - k * 160, 600 + i * 25, 870 - k * 160); ctx.stroke(); }
  const hi = t > S(0) + 1.4 ? ss(clamp(Math.sin(t * 3) * 1.5, 0, 1)) : 0;
  fig(ctx, { x: 790, y: 1300, s: 1.0, seed: 901, t, mood: 'grin', look: 1, arms: [[-40, -20], [lerp(60, 150, hi), lerp(60, 160, hi)]], c: WBUR, headFill: '#e3b48c', lw: 7 }); scarf(ctx, 790, 1125, WBUR, WGOLD);
  fig(ctx, { x: 960, y: 1300, s: 1.0, seed: 902, t, mood: 'happy', look: -1, arms: [[lerp(-60, -150, hi), lerp(-60, -160, hi)], [40, 20]], c: VPUR, headFill: '#9a6646', lw: 7 }); scarf(ctx, 960, 1125, VPUR, VGOLD);
  snowfall(ctx, t, 50);
  card(ctx, pop(t, tSat - 0.1, 0.4), 540, 330, 680, 110, VPUR, () => text(ctx, 'SATURDAY NIGHT', 0, 24, { size: 66, c: VGOLD }), -0.02);
  card(ctx, pop(t, tEight - 0.1, 0.4), 540, 600, 300, 230, '#fff', () => { ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, -22, 66, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(0, -80); ctx.moveTo(0, -22); ctx.lineTo(Math.cos(-Math.PI / 2 + 8 / 12 * 2 * Math.PI) * 38, -22 + Math.sin(-Math.PI / 2 + 8 / 12 * 2 * Math.PI) * 38); ctx.stroke(); text(ctx, '8 PM ET', 0, 92, { size: 46, c: INK }); }, 0.03);
  ctx.restore(); title(ctx, 'COMMANDERS AT VIKINGS', 0, t, WBUR); }
// 1: two doors; a quarterback stick figure in plain gray walks out of the WASHINGTON door, along a path, into the MINNESOTA door; BACK AGAIN stamp
function s1(ctx, t) { clip(ctx); panel(ctx, '#f1ebe1', '#ded3c2'); ctx.fillStyle = '#cbbda6'; ctx.fillRect(0, 1160, 1080, 280);
  const door = (x, col, trim, l1, l2) => { ctx.fillStyle = trim; ctx.beginPath(); ctx.roundRect(x - 150, 520, 300, 660, [150, 150, 0, 0]); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x - 125, 545, 250, 615, [125, 125, 0, 0]); ctx.fill(); ctx.fillStyle = trim; ctx.beginPath(); ctx.arc(x + 85, 880, 14, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(x - 150, 390, 300, 100, 18); ctx.fill(); text(ctx, l1, x, 440, { size: 40, c: col }); text(ctx, l2, x, 476, { size: 26, c: '#666' }); };
  door(220, WBUR, WGOLD, 'WASHINGTON', 'WHERE IT STARTED'); door(860, VPUR, VGOLD, 'MINNESOTA', 'NOW');
  ctx.setLineDash([24, 18]); ctx.strokeStyle = '#8a7a62'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(300, 1230); ctx.quadraticCurveTo(540, 1320, 780, 1230); ctx.stroke(); ctx.setLineDash([]);
  const k = ramp(t, tWash + 0.2, Math.max(0.8, tAgain - tWash - 0.4)), x = lerp(240, 840, ss(k)), y = 1290 + Math.sin(k * Math.PI) * 30, step = Math.sin(t * 9) * (k > 0 && k < 1 ? 20 : 0);
  fig(ctx, { x, y, s: 0.95, seed: 911, t, mood: k > 0.9 ? 'grin' : 'smile', look: 1, legs: [[-14 - step, -14 - step], [14 + step, 14 + step]], arms: [[-30, -10], [60, 40]], c: '#555c66', headFill: '#e8bf98', lw: 7 });
  ball(ctx, x + 70, y - 120, 0.8, -0.4);
  card(ctx, pop(t, tWash - 0.15, 0.4), 220, 300, 260, 80, WGOLD, () => text(ctx, 'QB SINCE 2012', 0, 14, { size: 34, c: WBUR }), -0.04);
  card(ctx, pop(t, tAgain - 0.15, 0.4), 760, 300, 380, 110, RED, () => text(ctx, 'BACK AGAIN', 0, 24, { size: 62, c: '#fff' }), 0.06);
  ctx.restore(); title(ctx, t < tNow ? 'KIRK COUSINS' : 'BACK IN MINNESOTA', S(1), t, VPUR); }
// 2: a purple brick wall builds row by row under a #1 SCORING DEFENSE banner; a calendar flips back from 2026 to 2016
function s2(ctx, t) { clip(ctx); panel(ctx, '#20243a', '#151829');
  const rows = 8, built = clamp(Math.floor(ramp(t, S(2) - 0.1, Math.max(0.6, tTop - S(2) + 0.6)) * rows * 9), 0, rows * 9);
  for (let r = 0; r < rows; r++) for (let i = 0; i < 9; i++) { const n = r * 9 + i; if (n >= built) continue; const off = r % 2 ? 60 : 0; ctx.fillStyle = (r + i) % 3 ? BRICK : BRICK2; ctx.fillRect(-60 + off + i * 130, 1350 - r * 70, 122, 62); }
  ctx.fillStyle = 'rgba(255,198,47,0.25)'; ctx.fillRect(0, 1350 - rows * 70 + 62, 1080, 6);
  card(ctx, pop(t, tTop - 0.15, 0.4), 540, 270, 760, 120, VGOLD, () => text(ctx, '#1 SCORING DEFENSE', 0, 22, { size: 58, c: VPUR }), -0.02);
  const kc = pop(t, tSince - 0.9, 0.4); if (kc > 0) { const yr = Math.round(lerp(2026, 2016, ramp(t, tSince - 0.5, 0.8))); card(ctx, kc, 540, 560, 360, 320, '#fff', () => {
    ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(-180, -160, 360, 90, [22, 22, 0, 0]); ctx.fill(); text(ctx, 'LAST WASHINGTON WIN', 0, -100, { size: 28, c: '#fff' });
    ctx.fillStyle = '#ccc'; [-110, 110].forEach(xx => ctx.fillRect(xx - 8, -180, 16, 40)); text(ctx, String(yr), 0, 70, { size: 120, c: yr === 2016 ? WBUR : '#333' }); }, 0.02); }
  const shiver = Math.sin(t * 20) * 3; fig(ctx, { x: 180 + shiver, y: 785, s: 0.8, seed: 921, t, mood: t > tSince ? 'worried' : 'shock', look: 1, arms: [[-30, -40], [30, 40]], c: WBUR, headFill: '#e3b48c', lw: 6 });
  snowfall(ctx, t, 24);
  ctx.restore(); title(ctx, t < tSince - 0.3 ? 'THE WALL' : 'SINCE 2016', S(2), t, VPUR); }
// 3: a frozen pond seen from above; the plays are skate grooves cut into the ice that clear one by one; a Washington coach on the bank points
function s3(ctx, t) { clip(ctx); panel(ctx, SNOW, '#dfe8ef'); ctx.fillStyle = ICE; ctx.beginPath(); ctx.ellipse(540, 800, 520, 560, 0, 0, 7); ctx.fill(); ctx.fillStyle = ICE2; ctx.beginPath(); ctx.ellipse(540, 800, 520, 560, 0, 0, 7); ctx.lineWidth = 18; ctx.strokeStyle = '#ffffff'; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(140 + i * 70, 340 + (i % 4) * 60); ctx.lineTo(180 + i * 70, 380 + (i % 4) * 60); ctx.stroke(); }
  const prog = ramp(t, S(3) - 0.2, 0.7), next = ORD.find(id => !(gone[id] != null && t >= gone[id]));
  for (const a of B.arrows) { let pts = a.points; const fl = gone[a.id] != null && t >= gone[a.id]; if (fl) { pts = snake(a, (t - gone[a.id]) * 0.9); if (pts.length < 2) continue; }
    const hot = fl || (a.id === next && t > tOpen - 0.3); const col = hot ? WBUR : '#3f6b86'; strokePath(ctx, pts.map(P), { w: hot ? 13 : 9, c: col, seed: 1030 + a.id, amp: 0.5, prog });
    if (prog > 0.98) { const h = P(pts.at(-1)), q = P(pts.at(-2)), an = Math.atan2(h[1] - q[1], h[0] - q[0]); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(an); ctx.strokeStyle = col; ctx.lineWidth = hot ? 11 : 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-22, -18); ctx.lineTo(4, 0); ctx.lineTo(-22, 18); ctx.stroke(); ctx.restore(); } }
  card(ctx, pop(t, tOpen - 0.15, 0.4) * (1 - ramp(t, tPath + 0.6, 0.3)), 540, 300, 520, 100, WGOLD, () => text(ctx, 'FIND THE OPEN PATH', 0, 18, { size: 46, c: WBUR }), 0.02);
  const done = ORD.filter(id => gone[id] != null && t >= gone[id]).length; ctx.fillStyle = 'rgba(10,14,20,0.85)'; ctx.beginPath(); ctx.roundRect(290, 1290, 500, 84, 20); ctx.fill(); text(ctx, `PLAYS ${done}/${ORD.length}`, 540, 1347, { size: 46, c: done === ORD.length ? WGOLD : '#fff' });
  const pt = t > tPath ? Math.sin(t * 6) * 8 : 0; fig(ctx, { x: 990, y: 1330, s: 0.7, seed: 931, t, mood: t > tPath + 1 ? 'grin' : 'worried', look: -1, arms: [[-100 + pt, -110], [-20, -40]], c: WBUR, headFill: '#e0b088', lw: 6 }); scarf(ctx, 990, 1200, WBUR, WGOLD);
  snowfall(ctx, t, 18);
  ctx.restore(); title(ctx, t < tPath ? 'TO WIN' : 'ONE PLAY AT A TIME', S(3), t, WBUR); }
function s4(ctx, t) { panel(ctx, VPUR, '#2a1550'); ctx.fillStyle = 'rgba(255,198,47,0.08)'; for (let i = 0; i < 8; i++) ctx.fillRect(0, 200 + i * 160, 1080, 6); ball(ctx, 120, 1330, 1.3, -0.5);
  ctx.fillStyle = 'rgba(255,255,255,0.93)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'SAME RULE. REAL GAME.', 540, 238, { size: 58, c: INK });
  ctx.fillStyle = '#05080f'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CLEAR IT BEFORE 8 PM ET', VPUR, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
