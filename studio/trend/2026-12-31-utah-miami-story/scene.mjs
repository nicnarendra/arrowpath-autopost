// Arrow Path trend story, 31 Dec 2026 (posts Wed 30 Dec 7 PM ET): Utah vs Miami, College Football Playoff quarterfinal (Fiesta Bowl),
// Wed 30 Dec 7:30 PM ET (NCAA.com bowl schedule, 24 Dec: 7:30 p.m. ET, TNT/truTV/HBO Max). AP via FOX Sports 23 Dec and AZFamily 20 Dec:
// No. 2 Utah 13-0, No. 6 Miami 12-2; Miami beat Texas Tech 35-33 in double overtime; first-ever meeting between the schools.
// Team names in words only: plain team colors, no logos, marks, mascots, uniform designs, numbers, likenesses or footage. No venue drawn.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp } = R;
const INK = '#22252b', URED = '#cc0000', MOR = '#f47321', MGRN = '#005030', WALL = '#e9e1d3', WATER = '#123a5a', STONE = '#9aa3ad';
const B = makeBoard(1361, 6, 6, 10, 2, 4); const ORD = B.order;
const c = 124, ox = 540 - (B.cols - 1) * c / 2, oy = 800 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
const tQ = at(0, 'quarterfinal'), tSev = at(0, 'seven'), tUnb = at(1, 'unbeaten'), tThir = at(1, 'thirteen'), tNev = at(1, 'never');
const tGot = at(2, 'got'), tThirty = at(2, 'thirty'), tDbl = at(2, 'double'), tWrong = at(3, 'wrong'), tEvery = at(3, 'every');
const gone = {}; { let tt = tEvery; ORD.forEach((id, i) => { gone[id] = tt; tt += i < 2 ? 0.5 : 0.16; }); }
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: S(0) + 0.2, file: 'drop_002.ogg', vol: 0.4 }, { t: tSev, file: 'click_002.ogg', vol: 0.5 }, { t: tThir + 0.6, file: 'bubble_01.ogg', vol: 0.45 },
  { t: tNev + 0.5, file: 'click_002.ogg', vol: 0.4 }, { t: tDbl, file: 'impactBell_heavy_001.ogg', vol: 0.26 }, { t: tWrong, file: 'drop_002.ogg', vol: 0.4 },
  { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.7 }, { t: gone[ORD[1]], file: 'swish-1.wav', vol: 0.6 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function panel(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function clip(ctx) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.clip(); }
function title(ctx, s, t0, t, col = INK, bg = 'rgba(255,255,255,0.93)') { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 20 ? 56 : 72, c: col, dur: 0.4 }); }
function card(ctx, k, x, y, w, h, bg, fn, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill(); fn(); ctx.restore(); }
function ball(ctx, x, y, s, rot, col = '#7a3e1d') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 46, 28, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(18, 0); ctx.stroke(); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 7, -6); ctx.lineTo(i * 7, 6); ctx.stroke(); } ctx.restore(); }
function heart(ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 18); ctx.bezierCurveTo(-40, -10, -22, -40, 0, -20); ctx.bezierCurveTo(22, -40, 40, -10, 0, 18); ctx.fill(); ctx.restore(); }
// 0: a living room with a bracket poster on the wall; the quarterfinal pair lights up red and orange; a fan on the couch with a pizza box; QUARTERFINAL card and a 7:30 PM ET clock
function s0(ctx, t) { clip(ctx); panel(ctx, WALL, '#d8ccb8'); ctx.fillStyle = '#8a6a4a'; ctx.fillRect(0, 1140, 1080, 300);
  ctx.fillStyle = '#fff'; ctx.fillRect(170, 300, 740, 560); ctx.strokeStyle = '#c9bca6'; ctx.lineWidth = 8; ctx.strokeRect(170, 300, 740, 560);
  const lit = ramp(t, tQ - 0.2, 0.5); ctx.lineWidth = 6;
  for (let i = 0; i < 8; i++) { const side = i < 4 ? 0 : 1, y = 360 + (i % 4) * 120, x = side ? 760 : 220, hot = i === 1 || i === 2;
    ctx.fillStyle = hot && lit > 0 ? (i === 1 ? URED : MOR) : '#e3e6ea'; ctx.globalAlpha = hot ? 0.3 + 0.7 * lit : 1; ctx.fillRect(x, y, 100, 60); ctx.globalAlpha = 1;
    ctx.strokeStyle = '#7d8693'; ctx.beginPath(); ctx.moveTo(side ? x : x + 100, y + 30); ctx.lineTo(side ? x - 60 : x + 160, y + 30); ctx.stroke(); }
  [0, 2, 4, 6].forEach(i => { const side = i < 4 ? 0 : 1, y = 390 + (i % 4) * 120, x = side ? 700 : 380; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 120); ctx.lineTo(side ? x - 60 : x + 60, y + 120); ctx.stroke(); ctx.fillStyle = '#eef0f2'; ctx.fillRect(side ? x - 140 : x + 60, y + 90, 80, 60); });
  if (lit > 0.5) { text(ctx, 'UTAH', 270, 552, { size: 32, c: '#fff' }); text(ctx, 'MIAMI', 270, 672, { size: 32, c: '#fff' }); }
  ctx.fillStyle = '#4b5d73'; ctx.beginPath(); ctx.roundRect(260, 1000, 560, 170, 30); ctx.fill(); ctx.fillStyle = '#3d4d60'; ctx.fillRect(260, 1060, 560, 110);
  const bob = Math.sin(t * 5) * 6, rise = ramp(t, tSev + 0.2, 0.4);
  fig(ctx, { x: 420, y: 1130, s: 0.95, seed: 1351, t, mood: rise > 0.5 ? 'grin' : 'smile', look: 1, arms: [[-60, -30], [lerp(70, 90, rise), lerp(-20, -140, rise) + bob]], c: URED, headFill: '#e3b48c', lw: 7 });
  fig(ctx, { x: 660, y: 1130, s: 0.95, seed: 1352, t, mood: rise > 0.5 ? 'happy' : 'smile', look: -1, arms: [[lerp(-70, -90, rise), lerp(-20, -140, rise) - bob], [60, -30]], c: MGRN, headFill: '#9a6646', lw: 7 });
  ctx.fillStyle = '#c9a46a'; ctx.fillRect(470, 1170, 140, 18); ctx.fillStyle = '#e0b04a'; ctx.beginPath(); ctx.moveTo(540, 1140); ctx.lineTo(500, 1170); ctx.lineTo(580, 1170); ctx.closePath(); ctx.fill();
  card(ctx, pop(t, tQ - 0.1, 0.4), 540, 230, 600, 100, MGRN, () => text(ctx, 'QUARTERFINAL', 0, 22, { size: 62, c: MOR }), -0.02);
  card(ctx, pop(t, tSev - 0.1, 0.4), 540, 1300, 280, 100, '#fff', () => text(ctx, '7:30 PM ET', 0, 18, { size: 54, c: INK }), 0.03);
  ctx.restore(); title(ctx, 'UTAH VS MIAMI', 0, t, URED); }
// 1: a wall chart where 13 red check boxes tick one by one to 13-0; then two players walk in from opposite sides and shake hands under a FIRST MEETING card
function s1(ctx, t) { clip(ctx); panel(ctx, '#f3f5f7', '#dfe5ea'); ctx.fillStyle = '#c3ccd5'; ctx.fillRect(0, 1260, 1080, 180);
  const kc = ramp(t, tUnb - 0.2, Math.max(0.8, tThir - tUnb + 0.9)), n = Math.round(kc * 13);
  for (let i = 0; i < 13; i++) { const x = 150 + (i % 7) * 130, y = 300 + Math.floor(i / 7) * 130, on = i < n; ctx.fillStyle = on ? URED : '#fff'; ctx.strokeStyle = '#9aa4ae'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x - 45, y - 45, 90, 90, 14); ctx.fill(); ctx.stroke();
    if (on) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x - 22, y); ctx.lineTo(x - 5, y + 18); ctx.lineTo(x + 24, y - 18); ctx.stroke(); } }
  card(ctx, pop(t, tThir + 0.5, 0.4), 540, 610, 220, 110, URED, () => text(ctx, '13-0', 0, 26, { size: 76, c: '#fff' }), 0.05);
  const kw = ramp(t, tNev - 1.5, 1.0), sw = kw < 1 ? Math.sin(t * 12) * 24 : 0, xl = lerp(120, 470, ss(kw)), xr = lerp(960, 610, ss(kw)), shake = kw >= 1 ? Math.sin(t * 14) * 8 : 0;
  fig(ctx, { x: xl, y: 1230, s: 1.0, seed: 1361, t, mood: kw >= 1 ? 'grin' : 'smile', look: 1, legs: [[-sw, -18], [sw, 18]], arms: [[-30, 30], [kw >= 1 ? 66 : sw, kw >= 1 ? -40 + shake : 20]], c: URED, headFill: '#e3b48c', lw: 7 });
  fig(ctx, { x: xr, y: 1230, s: 1.0, seed: 1362, t, mood: kw >= 1 ? 'grin' : 'smile', look: -1, legs: [[sw, 18], [-sw, -18]], arms: [[kw >= 1 ? -66 : -sw, kw >= 1 ? -40 + shake : 20], [30, 30]], c: MOR, headFill: '#9a6646', lw: 7 });
  card(ctx, pop(t, tNev - 0.1, 0.4), 540, 820, 560, 100, MGRN, () => text(ctx, 'FIRST MEETING', 0, 20, { size: 58, c: '#fff' }), -0.02);
  ctx.restore(); title(ctx, 'UTAH IS UNBEATEN', S(1), t, URED); }
// 2: a night field with goalposts; a kicker swings and the ball arcs through; a scoreboard flips to 35-33 and a 2OT stamp lands
function s2(ctx, t) { clip(ctx); panel(ctx, '#0f1d2e', '#1d3550'); ctx.fillStyle = '#2f7a3a'; ctx.beginPath(); ctx.moveTo(0, 980); ctx.lineTo(1080, 980); ctx.lineTo(1080, 1440); ctx.lineTo(0, 1440); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 5; [1060, 1160, 1280].forEach(y => { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1080, y); ctx.stroke(); });
  ctx.strokeStyle = '#ffd24a'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(760, 990); ctx.lineTo(760, 820); ctx.moveTo(640, 820); ctx.lineTo(880, 820); ctx.moveTo(640, 820); ctx.lineTo(640, 600); ctx.moveTo(880, 820); ctx.lineTo(880, 600); ctx.stroke();
  const kk = ramp(t, tGot + 0.1, 0.4), fl = ramp(t, tGot + 0.4, 1.1), bx = lerp(260, 760, fl), by = lerp(1180, 640, fl) - Math.sin(fl * Math.PI) * 180;
  fig(ctx, { x: 220, y: 1240, s: 1.0, seed: 1371, t, mood: fl >= 1 ? 'grin' : 'worried', look: 1, legs: [[-20, -10], [lerp(-30, 70, kk), lerp(10, -60, kk)]], arms: [[-60, -40], [60, -40]], c: MOR, headFill: '#9a6646', lw: 7 });
  if (fl > 0 && fl < 1) ball(ctx, bx, by, 0.7, t * 10); else if (fl <= 0) ball(ctx, 270, 1225, 0.7, 0);
  const ks = ramp(t, tThirty - 0.2, 0.9); ctx.fillStyle = 'rgba(5,8,14,0.92)'; ctx.beginPath(); ctx.roundRect(140, 230, 800, 260, 26); ctx.fill();
  text(ctx, 'MIAMI', 340, 290, { size: 40, c: MOR }); text(ctx, 'TEXAS TECH', 740, 290, { size: 40, c: '#c9ced6' });
  text(ctx, String(Math.round(ks * 35)), 340, 430, { size: 120, c: '#fff' }); text(ctx, String(Math.round(ks * 33)), 740, 430, { size: 120, c: '#fff' });
  card(ctx, pop(t, tDbl - 0.1, 0.35), 540, 560, 240, 100, URED, () => text(ctx, '2OT', 0, 24, { size: 72, c: '#fff' }), -0.06);
  ctx.restore(); title(ctx, 'HOW MIAMI GOT HERE', S(2), t, MGRN); }
// 3: a river at night from above; the arrows are stepping-stone paths over the water that clear one by one; three hearts and a ONE WRONG MOVE card
function s3(ctx, t) { clip(ctx); panel(ctx, WATER, '#0b2740'); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 4; for (let i = 0; i < 18; i++) { const y = 220 + i * 70, o = Math.sin(t * 1.5 + i) * 30; ctx.beginPath(); ctx.moveTo(0, y); ctx.bezierCurveTo(300 + o, y - 20, 700 - o, y + 20, 1080, y); ctx.stroke(); }
  const prog = ramp(t, S(3) - 0.2, 0.7), next = ORD.find(id => !(gone[id] != null && t >= gone[id]));
  for (const a of B.arrows) { let pts = a.points; const fl = gone[a.id] != null && t >= gone[a.id]; if (fl) { pts = snake(a, (t - gone[a.id]) * 0.9); if (pts.length < 2) continue; }
    const hot = fl || (a.id === next && t > tWrong - 0.3); strokePath(ctx, pts.map(P), { w: 34, c: '#5d6670', seed: 1380 + a.id, amp: 0.25, prog });
    strokePath(ctx, pts.map(P), { w: 22, c: hot ? MOR : STONE, seed: 1380 + a.id, amp: 0.25, prog });
    if (prog > 0.98) { const h = P(pts.at(-1)), q = P(pts.at(-2)), an = Math.atan2(h[1] - q[1], h[0] - q[0]); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(an); ctx.fillStyle = hot ? URED : '#6c7580'; ctx.beginPath(); ctx.moveTo(-26, -24); ctx.lineTo(10, 0); ctx.lineTo(-26, 24); ctx.closePath(); ctx.fill(); ctx.restore(); } }
  card(ctx, pop(t, tWrong - 0.15, 0.4) * (1 - ramp(t, tEvery + 1.4, 0.3)), 540, 290, 520, 100, URED, () => text(ctx, 'ONE WRONG MOVE', 0, 18, { size: 50, c: '#fff' }), 0.02);
  ctx.fillStyle = 'rgba(245,245,245,0.94)'; ctx.beginPath(); ctx.roundRect(330, 1290, 420, 84, 20); ctx.fill(); [470, 540, 610].forEach(x => heart(ctx, x, 1335, 0.8, URED));
  const wv = t > tEvery ? Math.sin(t * 7) * 20 : 0; fig(ctx, { x: 990, y: 1330, s: 0.7, seed: 1381, t, mood: t > tEvery + 1 ? 'grin' : 'worried', look: -1, arms: [[-60 + wv, -130], [-20, -40]], c: URED, headFill: '#e3b48c', lw: 6 });
  ctx.restore(); title(ctx, t < tEvery ? 'WIN OR GO HOME' : 'EVERY MOVE COUNTS', S(3), t, URED); }
function s4(ctx, t) { panel(ctx, MGRN, '#00301d'); ctx.fillStyle = 'rgba(244,115,33,0.08)'; for (let i = 0; i < 8; i++) ctx.fillRect(0, 200 + i * 160, 1080, 6); ball(ctx, 120, 1330, 1.3, -0.5);
  ctx.fillStyle = 'rgba(255,255,255,0.93)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'SAME RULE. REAL GAME.', 540, 238, { size: 58, c: INK });
  ctx.fillStyle = '#05080f'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CLEAR IT BEFORE 7:30 PM ET', URED, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
