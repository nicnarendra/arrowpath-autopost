// Arrow Path trend story, 29 Dec 2026 (posts Mon 28 Dec 7 PM ET): Giants at Lions, Monday Night Football, 8:15 PM ET
// (CBS Sports Week 16 schedule: Mon Dec 28, N.Y. Giants at Detroit, 8:15 pm ET, ABC; FOX Sports game page: ESPN, Giants 8-5-1,
// Lions 11-3; amNY preview 22 Dec: Lions lead the NFL with 52 sacks; Giants have a two-game lead atop the NFC East with three
// games to play). Team names in words only: plain team colors, no logos, marks, mascots, uniform designs, numbers, likenesses
// or footage. No venue drawn.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp } = R;
const INK = '#22252b', GBLUE = '#0b2265', GRED = '#a71930', LBLUE = '#0076b6', LSILV = '#b0b7bc', NIGHT = '#141826', WOOD = '#6b4426', BURLAP = '#c9a46a', BURLAP2 = '#a8854f', RED = '#c8333a', STREET = '#565d6e';
const B = makeBoard(1229, 6, 6, 10, 2, 4); const ORD = B.order;
const c = 124, ox = 540 - (B.cols - 1) * c / 2, oy = 800 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
const tMon = at(0, 'monday'), tEight = at(0, 'eight'), tEleven = at(1, 'eleven'), tLeads = at(1, 'leads'), tFifty = at(1, 'fifty');
const tTwo = at(2, 'two'), tThree = at(2, 'three'), tClean = at(3, 'clean'), tPath = at(3, 'one');
const gone = {}; { let tt = tPath; ORD.forEach((id, i) => { gone[id] = tt; tt += i < 2 ? 0.5 : 0.16; }); }
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: S(0) + 0.15, file: 'drop_002.ogg', vol: 0.4 }, { t: tEight, file: 'click_002.ogg', vol: 0.5 }, { t: tEleven, file: 'bubble_01.ogg', vol: 0.45 },
  { t: tFifty, file: 'impactBell_heavy_001.ogg', vol: 0.26 }, { t: tTwo, file: 'drop_002.ogg', vol: 0.4 }, { t: tThree + 0.2, file: 'click_002.ogg', vol: 0.45 },
  { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.7 }, { t: gone[ORD[1]], file: 'swish-1.wav', vol: 0.6 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function panel(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function clip(ctx) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.clip(); }
function title(ctx, s, t0, t, col = INK, bg = 'rgba(255,255,255,0.93)') { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 20 ? 56 : 72, c: col, dur: 0.4 }); }
function card(ctx, k, x, y, w, h, bg, fn, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill(); fn(); ctx.restore(); }
function ball(ctx, x, y, s, rot, col = '#7a3e1d') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 46, 28, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(18, 0); ctx.stroke(); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 7, -6); ctx.lineTo(i * 7, 6); ctx.stroke(); } ctx.restore(); }
function sack(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = BURLAP; ctx.beginPath(); ctx.moveTo(-40, 40); ctx.quadraticCurveTo(-52, -10, -22, -38); ctx.lineTo(22, -38); ctx.quadraticCurveTo(52, -10, 40, 40); ctx.closePath(); ctx.fill(); ctx.fillStyle = BURLAP2; ctx.fillRect(-24, -46, 48, 10); ctx.strokeStyle = 'rgba(80,50,20,0.35)'; ctx.lineWidth = 2; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 14, -30); ctx.lineTo(i * 16, 36); ctx.stroke(); } ctx.restore(); }
// 0: a night diner counter with a TV on the wall split blue-red and blue-silver; one fan slides a soda along the counter to another; MONDAY NIGHT sign and an 8:15 PM ET clock
function s0(ctx, t) { clip(ctx); panel(ctx, NIGHT, '#23293d'); ctx.fillStyle = '#2f3650'; for (let i = 0; i < 6; i++) ctx.fillRect(i * 190, 0, 6, 1080);
  ctx.fillStyle = '#111'; ctx.fillRect(210, 470, 660, 400); const on = ramp(t, S(0) + 0.1, 0.4); ctx.globalAlpha = on; ctx.fillStyle = GBLUE; ctx.fillRect(230, 490, 310, 360); ctx.fillStyle = LBLUE; ctx.fillRect(540, 490, 310, 360); ctx.globalAlpha = 1;
  if (on > 0.5) { text(ctx, 'GIANTS', 385, 690, { size: 54, c: '#fff' }); text(ctx, 'LIONS', 695, 690, { size: 54, c: LSILV }); ctx.fillStyle = GRED; ctx.fillRect(250, 720, 270, 10); ball(ctx, 540, 800, 0.8, Math.sin(t * 2) * 0.3); }
  ctx.fillStyle = WOOD; ctx.fillRect(0, 1100, 1080, 50); ctx.fillStyle = '#4b2f1a'; ctx.fillRect(0, 1150, 1080, 290);
  [200, 880].forEach(x => { ctx.fillStyle = '#c0c4cc'; ctx.fillRect(x - 6, 1220, 12, 160); ctx.fillStyle = RED; ctx.beginPath(); ctx.ellipse(x, 1215, 70, 18, 0, 0, 7); ctx.fill(); });
  const sl = ramp(t, tEight + 0.3, 1.1), gx = lerp(300, 780, ss(sl));
  ctx.fillStyle = 'rgba(220,240,255,0.75)'; ctx.beginPath(); ctx.moveTo(gx - 22, 1100); ctx.lineTo(gx - 28, 1030); ctx.lineTo(gx + 28, 1030); ctx.lineTo(gx + 22, 1100); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#7a3e1d'; ctx.fillRect(gx - 24, 1050, 48, 48); ctx.strokeStyle = RED; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(gx + 8, 1030); ctx.lineTo(gx + 18, 990); ctx.stroke();
  fig(ctx, { x: 200, y: 1190, s: 0.95, seed: 1201, t, mood: sl > 0.9 ? 'grin' : 'smile', look: 1, arms: [[-40, -20], [lerp(100, 70, sl), lerp(-60, -40, sl)]], c: GBLUE, headFill: '#e3b48c', lw: 7 });
  fig(ctx, { x: 880, y: 1190, s: 0.95, seed: 1202, t, mood: sl > 0.95 ? 'happy' : 'smile', look: -1, arms: [[-90, -50], [40, 20]], c: LBLUE, headFill: '#9a6646', lw: 7 });
  card(ctx, pop(t, tMon - 0.1, 0.4), 540, 330, 620, 110, GRED, () => text(ctx, 'MONDAY NIGHT', 0, 24, { size: 66, c: '#fff' }), -0.02);
  card(ctx, pop(t, tEight - 0.1, 0.4), 540, 960, 260, 110, '#fff', () => text(ctx, '8:15 PM ET', 0, 18, { size: 50, c: INK }), 0.03);
  ctx.restore(); title(ctx, 'GIANTS AT LIONS', 0, t, LBLUE); }
// 1: burlap sacks drop from above onto a growing pile while a counter runs up to 52; an 11-3 card
function s1(ctx, t) { clip(ctx); panel(ctx, '#e8f1f8', '#c9dceb'); ctx.fillStyle = '#9fb6c8'; ctx.fillRect(0, 1250, 1080, 190);
  const k = ramp(t, tLeads - 0.3, Math.max(0.8, tFifty - tLeads + 0.9)), n = Math.round(k * 52), shown = Math.min(n, 24);
  for (let i = 0; i < shown; i++) { const row = i < 9 ? 0 : i < 16 ? 1 : i < 21 ? 2 : 3, col = i < 9 ? i : i < 16 ? i - 9 : i < 21 ? i - 16 : i - 21, per = [9, 7, 5, 3][row];
    const x = 540 + (col - (per - 1) / 2) * 92, y = 1210 - row * 78, drop = i === shown - 1 && n < 52 ? (1 - ((t * 6) % 1)) * 40 : 0; sack(ctx, x, y - drop, 0.95, ((i * 37) % 7 - 3) * 0.05); }
  ctx.fillStyle = 'rgba(10,14,20,0.88)'; ctx.beginPath(); ctx.roundRect(640, 260, 340, 200, 26); ctx.fill(); text(ctx, 'SACKS', 810, 320, { size: 40, c: LSILV }); text(ctx, String(n), 810, 420, { size: 100, c: n >= 52 ? '#ffd24a' : '#fff' });
  card(ctx, pop(t, tEleven - 0.15, 0.4), 260, 330, 300, 120, LBLUE, () => text(ctx, '11-3', 0, 30, { size: 90, c: '#fff' }), -0.04);
  card(ctx, pop(t, tFifty + 0.6, 0.4), 540, 560, 520, 90, RED, () => text(ctx, 'MOST IN THE LEAGUE', 0, 16, { size: 44, c: '#fff' }), 0.02);
  ctx.restore(); title(ctx, t < tFifty - 0.2 ? 'DETROIT 11-3' : '52 SACKS', S(1), t, LBLUE); }
// 2: a running track race seen from the side; the blue-red runner is two lane-flags ahead of a gray pack; three finish flags count down
function s2(ctx, t) { clip(ctx); panel(ctx, '#f4e7d6', '#e7d3b8'); ctx.fillStyle = '#c4573c'; ctx.fillRect(0, 900, 1080, 360); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; [980, 1080, 1180].forEach(y => { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1080, y); ctx.stroke(); });
  const run = (t * 2) % 1, sw = Math.sin(t * 12) * 28, gx = lerp(480, 620, ramp(t, S(2), 1.5));
  fig(ctx, { x: gx, y: 1150, s: 0.95, seed: 1211, t, mood: 'grin', look: 1, legs: [[-sw, -18], [sw, 18]], arms: [[-sw, 30], [sw, -30]], c: GBLUE, headFill: '#e3b48c', lw: 7 }); ctx.fillStyle = GRED; ctx.fillRect(gx - 30, 1010, 60, 12);
  [0, 1, 2].forEach(i => fig(ctx, { x: gx - 300 - i * 70, y: 1150 + (i % 2) * 20, s: 0.85, seed: 1212 + i, t, mood: 'worried', look: 1, legs: [[sw, 18], [-sw, -18]], arms: [[sw, -20], [-sw, 20]], c: '#8a8f98', headFill: '#d9b08c', lw: 6 }));
  const kg = pop(t, tTwo - 0.15, 0.4); if (kg > 0) { ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.moveTo(gx - 280, 880); ctx.lineTo(gx - 20, 880); ctx.stroke(); ctx.setLineDash([]); }
  card(ctx, kg, gx - 150, 820, 300, 90, GBLUE, () => text(ctx, '+2 GAMES', 0, 18, { size: 50, c: '#fff' }), -0.03);
  const kf = ramp(t, tThree - 0.2, 0.6); for (let i = 0; i < 3; i++) { const k = clamp(kf * 3 - i, 0, 1); if (k <= 0) continue; const x = 760 + i * 110, y = 560; ctx.fillStyle = '#555'; ctx.fillRect(x - 4, y - 10, 8, 200 * k); ctx.fillStyle = i % 2 ? '#111' : '#fff'; ctx.fillRect(x + 4, y - 10, 70 * k, 50); ctx.strokeStyle = '#111'; ctx.lineWidth = 3; ctx.strokeRect(x + 4, y - 10, 70 * k, 50); }
  card(ctx, pop(t, tThree, 0.4), 870, 450, 300, 80, RED, () => text(ctx, '3 TO GO', 0, 16, { size: 46, c: '#fff' }), 0.04);
  ctx.restore(); title(ctx, t < tTwo - 0.3 ? 'NEW YORK' : 'TWO GAMES UP', S(2), t, GBLUE); }
// 3: a city street grid at night seen from above; the plays are streets with lit center lines that clear one by one; a Giants coach points
function s3(ctx, t) { clip(ctx); panel(ctx, '#1b1f2a', '#12151d'); ctx.fillStyle = '#20242f'; for (let i = 0; i < 9; i++) for (let j = 0; j < 12; j++) ctx.fillRect(10 + i * 122, 190 + j * 104, 100, 84);
  ctx.fillStyle = 'rgba(255,210,120,0.5)'; for (let i = 0; i < 60; i++) ctx.fillRect((i * 173) % 1060 + 10, (i * 97) % 1200 + 200, 8, 8);
  const prog = ramp(t, S(3) - 0.2, 0.7), next = ORD.find(id => !(gone[id] != null && t >= gone[id]));
  for (const a of B.arrows) { let pts = a.points; const fl = gone[a.id] != null && t >= gone[a.id]; if (fl) { pts = snake(a, (t - gone[a.id]) * 0.9); if (pts.length < 2) continue; }
    const hot = fl || (a.id === next && t > tClean - 0.3); strokePath(ctx, pts.map(P), { w: 28, c: STREET, seed: 1230 + a.id, amp: 0.2, prog });
    strokePath(ctx, pts.map(P), { w: hot ? 8 : 5, c: hot ? '#ffd24a' : '#d5dbe6', seed: 1230 + a.id, amp: 0.2, prog });
    if (prog > 0.98) { const h = P(pts.at(-1)), q = P(pts.at(-2)), an = Math.atan2(h[1] - q[1], h[0] - q[0]); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(an); ctx.fillStyle = hot ? GRED : '#5a6273'; ctx.beginPath(); ctx.moveTo(-26, -24); ctx.lineTo(10, 0); ctx.lineTo(-26, 24); ctx.closePath(); ctx.fill(); ctx.restore(); } }
  card(ctx, pop(t, tClean - 0.15, 0.4) * (1 - ramp(t, tPath + 1.4, 0.3)), 540, 290, 520, 100, GBLUE, () => text(ctx, 'FIND A CLEAN PATH', 0, 18, { size: 46, c: '#fff' }), 0.02);
  const done = ORD.filter(id => gone[id] != null && t >= gone[id]).length; ctx.fillStyle = 'rgba(240,240,240,0.92)'; ctx.beginPath(); ctx.roundRect(290, 1290, 500, 84, 20); ctx.fill(); text(ctx, `PLAYS ${done}/${ORD.length}`, 540, 1347, { size: 46, c: done === ORD.length ? GRED : INK });
  const pt = t > tPath ? Math.sin(t * 6) * 8 : 0; fig(ctx, { x: 990, y: 1330, s: 0.7, seed: 1231, t, mood: t > tPath + 1 ? 'grin' : 'worried', look: -1, arms: [[-100 + pt, -110], [-20, -40]], c: GRED, headFill: '#e3b48c', lw: 6 });
  ctx.restore(); title(ctx, t < tPath ? 'BEAT THE RUSH' : 'ONE PLAY AT A TIME', S(3), t, GBLUE); }
function s4(ctx, t) { panel(ctx, LBLUE, '#004a73'); ctx.fillStyle = 'rgba(176,183,188,0.1)'; for (let i = 0; i < 8; i++) ctx.fillRect(0, 200 + i * 160, 1080, 6); ball(ctx, 120, 1330, 1.3, -0.5);
  ctx.fillStyle = 'rgba(255,255,255,0.93)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'SAME RULE. REAL GAME.', 540, 238, { size: 58, c: INK });
  ctx.fillStyle = '#05080f'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CLEAR IT BEFORE 8:15 PM ET', GBLUE, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
