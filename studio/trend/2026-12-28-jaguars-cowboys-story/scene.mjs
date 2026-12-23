// Arrow Path trend story, 28 Dec 2026 (posts Sun 27 Dec 7 PM ET): Jaguars at Cowboys, Sunday Night Football, 8:20 PM ET on NBC
// (NBC DFW / NBC Bay Area how-to-watch, Week 16: Sunday Dec. 27, 7:20 p.m. CT, AT&T Stadium, NBC and Peacock; Jaguars 10-4,
// clinched a playoff spot in Week 15 and won the AFC South for the second straight season; Cowboys 5-9, playoff hopes ended in
// Week 15). Team names in words only: plain team colors, no logos, marks, uniform designs, numbers, likenesses or footage. No venue drawn.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp } = R;
const INK = '#22252b', JTEAL = '#006778', JGOLD = '#d7a22a', DNAVY = '#0b2a55', DSILV = '#a7b1bc', DUSK = '#2a1d3d', DUSK2 = '#e07a4f', GRASS = '#3c6b3a', RED = '#c8333a', ROAD = '#3a3d44';
const B = makeBoard(1103, 6, 6, 10, 2, 4); const ORD = B.order;
const c = 124, ox = 540 - (B.cols - 1) * c / 2, oy = 800 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
const tSun = at(0, 'sunday'), tEight = at(0, 'eight'), tTen = at(1, 'ten'), tSouth = at(1, 'south'), tSecond = at(1, 'second');
const tOut = at(2, 'out'), tUpset = at(2, 'upset'), tSpoil = at(2, 'spoil'), tOpen = at(3, 'open'), tPath = at(3, 'one');
const gone = {}; { let tt = tPath; ORD.forEach((id, i) => { gone[id] = tt; tt += i < 2 ? 0.5 : 0.16; }); }
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: S(0) + 0.15, file: 'drop_002.ogg', vol: 0.4 }, { t: tEight, file: 'click_002.ogg', vol: 0.5 }, { t: tTen, file: 'bubble_01.ogg', vol: 0.45 },
  { t: tSecond, file: 'impactBell_heavy_001.ogg', vol: 0.26 }, { t: tUpset, file: 'drop_002.ogg', vol: 0.4 }, { t: tSpoil + 0.25, file: 'click_002.ogg', vol: 0.5 },
  { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.7 }, { t: gone[ORD[1]], file: 'swish-1.wav', vol: 0.6 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function panel(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function clip(ctx) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.clip(); }
function title(ctx, s, t0, t, col = INK, bg = 'rgba(255,255,255,0.93)') { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 20 ? 56 : 72, c: col, dur: 0.4 }); }
function card(ctx, k, x, y, w, h, bg, fn, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill(); fn(); ctx.restore(); }
function ball(ctx, x, y, s, rot, col = '#7a3e1d') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 46, 28, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(18, 0); ctx.stroke(); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 7, -6); ctx.lineTo(i * 7, 6); ctx.stroke(); } ctx.restore(); }
function crown(ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-80, 40); ctx.lineTo(-90, -40); ctx.lineTo(-45, 0); ctx.lineTo(0, -60); ctx.lineTo(45, 0); ctx.lineTo(90, -40); ctx.lineTo(80, 40); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(-80, 22, 160, 12); ctx.restore(); }
// 0: backyard watch party at dusk; string lights, a big outdoor screen split teal and navy, two fans in lawn chairs, SUNDAY NIGHT banner, 8:20 PM ET clock
function s0(ctx, t) { clip(ctx); panel(ctx, DUSK, DUSK2); ctx.fillStyle = GRASS; ctx.fillRect(0, 1080, 1080, 360);
  ctx.strokeStyle = '#2b2b2b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 230); ctx.quadraticCurveTo(540, 330, 1080, 230); ctx.stroke();
  for (let i = 0; i < 16; i++) { const x = i * 72 + 20, y = 230 + Math.sin((x / 1080) * Math.PI) * 50; ctx.fillStyle = `rgba(255,214,120,${0.6 + 0.4 * Math.sin(t * 4 + i)})`; ctx.beginPath(); ctx.arc(x, y + 14, 10, 0, 7); ctx.fill(); }
  const on = ramp(t, S(0) + 0.1, 0.4); ctx.fillStyle = '#111'; ctx.fillRect(150, 640, 18, 450); ctx.fillRect(912, 640, 18, 450); ctx.fillStyle = '#f4f4f4'; ctx.fillRect(140, 600, 800, 420);
  ctx.globalAlpha = on; ctx.fillStyle = JTEAL; ctx.fillRect(160, 620, 380, 380); ctx.fillStyle = DNAVY; ctx.fillRect(540, 620, 380, 380); ctx.globalAlpha = 1;
  if (on > 0.5) { text(ctx, 'JAGUARS', 350, 830, { size: 56, c: JGOLD }); text(ctx, 'COWBOYS', 730, 830, { size: 56, c: DSILV }); ball(ctx, 540, 940, 0.9, Math.sin(t * 2) * 0.3); }
  const cheer = t > S(0) + 1.2 ? ss(clamp(Math.sin(t * 3.2) * 1.4, 0, 1)) : 0;
  const chair = (x, col) => { ctx.fillStyle = col; ctx.fillRect(x - 60, 1220, 120, 20); ctx.fillRect(x - 60, 1140, 16, 100); ctx.strokeStyle = '#555'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - 60, 1240); ctx.lineTo(x - 40, 1320); ctx.moveTo(x + 60, 1240); ctx.lineTo(x + 40, 1320); ctx.stroke(); };
  chair(330, '#d8d1c4'); chair(750, '#d8d1c4');
  fig(ctx, { x: 330, y: 1300, s: 0.9, seed: 1101, t, mood: 'grin', look: 1, legs: [[-30, 40], [30, 40]], arms: [[-40, -20], [lerp(60, 120, cheer), lerp(40, 170, cheer)]], c: JTEAL, headFill: '#9a6646', lw: 7 });
  fig(ctx, { x: 750, y: 1300, s: 0.9, seed: 1102, t, mood: 'smug', look: -1, legs: [[-30, 40], [30, 40]], arms: [[-50, -30], [40, 20]], c: DNAVY, headFill: '#e3b48c', lw: 7 });
  card(ctx, pop(t, tSun - 0.1, 0.4), 540, 420, 640, 110, JTEAL, () => text(ctx, 'SUNDAY NIGHT', 0, 24, { size: 66, c: JGOLD }), -0.02);
  card(ctx, pop(t, tEight - 0.1, 0.4), 540, 1210, 260, 200, '#fff', () => { ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, -20, 56, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(Math.cos(-Math.PI / 2 + 4 / 12 * 2 * Math.PI) * 44, -20 + Math.sin(-Math.PI / 2 + 4 / 12 * 2 * Math.PI) * 44); ctx.moveTo(0, -20); ctx.lineTo(Math.cos(-Math.PI / 2 + 8.33 / 12 * 2 * Math.PI) * 30, -20 + Math.sin(-Math.PI / 2 + 8.33 / 12 * 2 * Math.PI) * 30); ctx.stroke(); text(ctx, '8:20 PM ET', 0, 78, { size: 38, c: INK }); }, 0.04);
  ctx.restore(); title(ctx, 'JAGUARS AT COWBOYS', 0, t, JTEAL); }
// 1: a teal stick figure climbs a staircase of win blocks that build to 10; then two gold crowns stack, AFC SOUTH and 2 IN A ROW
function s1(ctx, t) { clip(ctx); panel(ctx, '#e9f4f4', '#cfe3e3');
  const n = clamp(Math.floor(ramp(t, S(1) + 0.1, Math.max(0.8, tSouth - S(1) - 0.4)) * 10.99), 0, 10);
  for (let i = 0; i < 10; i++) { if (i >= n) break; const x = 90 + i * 66, h = 60 + i * 52; ctx.fillStyle = i % 2 ? JTEAL : '#0a7d90'; ctx.fillRect(x, 1340 - h, 64, h); text(ctx, 'W', x + 32, 1340 - h + 44, { size: 32, c: JGOLD }); }
  const top = n > 0 ? n - 1 : 0, fx = 122 + top * 66, fy = 1340 - (60 + top * 52) - 4;
  fig(ctx, { x: fx, y: fy, s: 0.6, seed: 1111, t, mood: n >= 10 ? 'grin' : 'smile', look: 1, legs: [[-12, -10], [12, 10]], arms: n >= 10 ? [[-60, -110], [60, -110]] : [[-30, -10], [30, 10]], c: JTEAL, headFill: '#9a6646', lw: 6 });
  card(ctx, pop(t, tTen - 0.15, 0.4), 780, 330, 300, 120, '#fff', () => text(ctx, '10-4', 0, 30, { size: 90, c: JTEAL }), -0.04);
  const k1 = pop(t, tSouth - 0.2, 0.45), k2 = pop(t, tSecond - 0.1, 0.45);
  if (k1 > 0) { ctx.save(); ctx.translate(300, 560); ctx.scale(k1, k1); crown(ctx, 0, 0, 1.1, JGOLD); ctx.restore(); }
  if (k2 > 0) { ctx.save(); ctx.translate(300, 560 - 120 * ss(k2)); ctx.scale(k2, k2); crown(ctx, 0, 0, 1.0, '#f0c24a'); ctx.restore(); }
  card(ctx, k1, 300, 700, 330, 90, JTEAL, () => text(ctx, 'AFC SOUTH', 0, 18, { size: 50, c: JGOLD }), 0.03);
  card(ctx, k2, 300, 830, 330, 80, RED, () => text(ctx, '2 IN A ROW', 0, 16, { size: 44, c: '#fff' }), -0.03);
  ctx.restore(); title(ctx, t < tSouth - 0.2 ? 'JACKSONVILLE 10-4' : 'AFC SOUTH AGAIN', S(1), t, JTEAL); }
// 2: a CHAMPS party table with a cake and teal balloons; a navy spoiler sneaks in with a pin, a balloon pops on 'spoil'
function s2(ctx, t) { clip(ctx); panel(ctx, '#1d2433', '#121722'); ctx.fillStyle = '#6b4a2b'; ctx.fillRect(160, 1020, 760, 40); ctx.fillRect(200, 1060, 24, 260); ctx.fillRect(856, 1060, 24, 260);
  ctx.fillStyle = '#fff'; ctx.fillRect(380, 900, 320, 120); ctx.fillStyle = JTEAL; ctx.fillRect(380, 940, 320, 18); ctx.fillStyle = '#fff'; ctx.fillRect(420, 840, 240, 60); text(ctx, 'CHAMPS', 540, 885, { size: 40, c: JTEAL });
  for (let i = 0; i < 5; i++) { ctx.fillStyle = JGOLD; ctx.fillRect(440 + i * 50, 800, 10, 40); ctx.fillStyle = `rgba(255,180,60,${0.7 + 0.3 * Math.sin(t * 9 + i)})`; ctx.beginPath(); ctx.ellipse(445 + i * 50, 790, 8, 14, 0, 0, 7); ctx.fill(); }
  const popT = tSpoil + 0.25, popped = t >= popT;
  [[220, 560, JTEAL], [330, 500, JGOLD], [860, 540, JTEAL]].forEach(([x, y, col], i) => { if (i === 2 && popped) { const k = clamp((t - popT) / 0.3, 0, 1); if (k < 1) { ctx.strokeStyle = col; ctx.lineWidth = 6; for (let j = 0; j < 8; j++) { const a = j * Math.PI / 4; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 30 * (1 + k), y + Math.sin(a) * 30 * (1 + k)); ctx.lineTo(x + Math.cos(a) * 70 * (1 + k), y + Math.sin(a) * 70 * (1 + k)); ctx.stroke(); } } return; }
    const bob = Math.sin(t * 2 + i) * 12; ctx.strokeStyle = '#ddd'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y + 80 + bob); ctx.lineTo(x + 10, 1020); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y + bob, 62, 78, 0, 0, 7); ctx.fill(); });
  const k = ramp(t, tUpset - 0.4, Math.max(0.6, popT - tUpset + 0.3)), sx = lerp(1180, 900, ss(k));
  fig(ctx, { x: sx, y: 1330, s: 0.95, seed: 1121, t, mood: popped ? 'grin' : 'smug', look: -1, legs: [[-16, -14], [16, 14]], arms: [[-90, -160], [30, 30]], c: DNAVY, headFill: '#e3b48c', lw: 7 });
  card(ctx, pop(t, tOut - 0.15, 0.4), 330, 320, 520, 100, DSILV, () => text(ctx, 'OUT OF THE PLAYOFFS', 0, 18, { size: 42, c: DNAVY }), -0.03);
  card(ctx, pop(t, tUpset - 0.1, 0.4), 760, 360, 300, 100, RED, () => text(ctx, 'UPSET?', 0, 22, { size: 64, c: '#fff' }), 0.06);
  ctx.restore(); title(ctx, t < tUpset - 0.3 ? 'DALLAS 5-9' : 'THE SPOILER', S(2), t, DNAVY); }
// 3: a desert highway interchange at dusk seen from above; the plays are lanes of road that clear one by one; a teal coach points
function s3(ctx, t) { clip(ctx); panel(ctx, '#d9b382', '#c69a66'); ctx.fillStyle = 'rgba(120,90,50,0.25)'; for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.arc((i * 211) % 1080, (i * 137) % 1440, 6 + (i % 4) * 3, 0, 7); ctx.fill(); }
  const prog = ramp(t, S(3) - 0.2, 0.7), next = ORD.find(id => !(gone[id] != null && t >= gone[id]));
  for (const a of B.arrows) { let pts = a.points; const fl = gone[a.id] != null && t >= gone[a.id]; if (fl) { pts = snake(a, (t - gone[a.id]) * 0.9); if (pts.length < 2) continue; }
    const hot = fl || (a.id === next && t > tOpen - 0.3); strokePath(ctx, pts.map(P), { w: hot ? 30 : 26, c: ROAD, seed: 1130 + a.id, amp: 0.3, prog });
    ctx.setLineDash([14, 14]); strokePath(ctx, pts.map(P), { w: 3, c: hot ? JGOLD : '#e8e2d2', seed: 1130 + a.id, amp: 0.3, prog }); ctx.setLineDash([]);
    if (prog > 0.98) { const h = P(pts.at(-1)), q = P(pts.at(-2)), an = Math.atan2(h[1] - q[1], h[0] - q[0]); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(an); ctx.fillStyle = hot ? JTEAL : '#55606b'; ctx.beginPath(); ctx.moveTo(-26, -24); ctx.lineTo(10, 0); ctx.lineTo(-26, 24); ctx.closePath(); ctx.fill(); ctx.restore(); } }
  card(ctx, pop(t, tOpen - 0.15, 0.4) * (1 - ramp(t, tPath + 0.6, 0.3)), 540, 300, 520, 100, JTEAL, () => text(ctx, 'FIND THE OPEN LANE', 0, 18, { size: 46, c: JGOLD }), 0.02);
  const done = ORD.filter(id => gone[id] != null && t >= gone[id]).length; ctx.fillStyle = 'rgba(10,14,20,0.85)'; ctx.beginPath(); ctx.roundRect(290, 1290, 500, 84, 20); ctx.fill(); text(ctx, `PLAYS ${done}/${ORD.length}`, 540, 1347, { size: 46, c: done === ORD.length ? JGOLD : '#fff' });
  const pt = t > tPath ? Math.sin(t * 6) * 8 : 0; fig(ctx, { x: 990, y: 1330, s: 0.7, seed: 1131, t, mood: t > tPath + 1 ? 'grin' : 'worried', look: -1, arms: [[-100 + pt, -110], [-20, -40]], c: JTEAL, headFill: '#9a6646', lw: 6 });
  ctx.restore(); title(ctx, t < tPath ? 'TO STAY HOT' : 'ONE PLAY AT A TIME', S(3), t, JTEAL); }
function s4(ctx, t) { panel(ctx, JTEAL, '#00414c'); ctx.fillStyle = 'rgba(215,162,42,0.08)'; for (let i = 0; i < 8; i++) ctx.fillRect(0, 200 + i * 160, 1080, 6); ball(ctx, 120, 1330, 1.3, -0.5);
  ctx.fillStyle = 'rgba(255,255,255,0.93)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'SAME RULE. REAL GAME.', 540, 238, { size: 58, c: INK });
  ctx.fillStyle = '#05080f'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CLEAR IT BEFORE 8:20 PM ET', JTEAL, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
