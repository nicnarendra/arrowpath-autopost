// Arrow Path trend story, 3 Jan 2027 (posts Sat 2 Jan 7 PM ET): Kansas City Chiefs at Los Angeles Chargers, NFL Week 17,
// Sat 2 Jan 5 PM PT / 8 PM ET on Peacock (chargers.com, KCTV5 22 Dec). Chiefs 10-5 after beating the 13-2 49ers 20-9 (nfl.com Week 16 recap);
// one game behind Denver (11-4) in the AFC West, need to win out (104.7 The Cave, 28 Dec). Chargers 3-12, beat Miami 22-20 on a
// 30-yard field goal with 1:35 left (nfl.com).
// Team names in words only: plain team colors, no logos, marks, mascots, uniform designs, numbers, likenesses or footage. No stadium drawn.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp } = R;
const INK = '#22252b', KRED = '#e31837', KGLD = '#ffb81c', LAB = '#0080c6', LGLD = '#ffc20e', DOR = '#fb4f14', DNV = '#0a2343', GRY = '#8a8f98';
const B = makeBoard(1499, 6, 6, 10, 2, 4); const ORD = B.order;
const c = 124, ox = 540 - (B.cols - 1) * c / 2, oy = 830 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
const tSat = at(0, 'Saturday'), tEig = at(0, 'eight'), tTen = at(1, 'ten'), tThir = at(1, 'thirteen'), tTw = at(1, 'twenty');
const tOne = at(2, 'one'), tDen = at(2, 'Denver'), tWin = at(2, 'win'), tAfc = at(2, 'AFC');
const tThr = at(3, 'three'), tFld = at(3, 'field'), tNin = at(3, 'ninety'), tLeft = at(3, 'left');
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: S(0) + 0.2, file: 'drop_002.ogg', vol: 0.4 }, { t: tEig, file: 'click_002.ogg', vol: 0.5 }, { t: tTw + 0.6, file: 'impactBell_heavy_001.ogg', vol: 0.22 },
  { t: tOne, file: 'click_002.ogg', vol: 0.45 }, { t: tWin, file: 'drop_002.ogg', vol: 0.4 }, { t: tFld, file: 'swish-1.wav', vol: 0.6 },
  { t: tFld + 1.1, file: 'bubble_01.ogg', vol: 0.45 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function panel(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function clip(ctx) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.clip(); }
function title(ctx, s, t0, t, col = INK, bg = 'rgba(255,255,255,0.93)') { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 20 ? 56 : 72, c: col, dur: 0.4 }); }
function card(ctx, k, x, y, w, h, bg, fn, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill(); fn(); ctx.restore(); }
function palm(ctx, x, y, h, col) { ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 20, y - h / 2, x + 10, y - h); ctx.stroke(); ctx.fillStyle = col;
  for (let i = 0; i < 6; i++) { const a = -Math.PI + i * Math.PI / 5; ctx.save(); ctx.translate(x + 10, y - h); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(55, 10, 60, 14, 0.3, 0, 7); ctx.fill(); ctx.restore(); } }
// 0: a desert highway at dusk, road running to the horizon; a red car with a gold flag drives west past palm silhouettes; a WEST road sign; SATURDAY NIGHT and 8 PM ET cards
function s0(ctx, t) { clip(ctx); const dk = ss(ramp(t, S(0), Math.max(1.5, tEig - S(0) + 0.6))); panel(ctx, '#f7b267', '#f9dca0'); ctx.globalAlpha = dk; panel(ctx, '#33235a', '#e0744e'); ctx.globalAlpha = 1;
  ctx.fillStyle = `rgba(255,190,80,${1 - dk * 0.7})`; ctx.beginPath(); ctx.arc(760, lerp(720, 860, dk), 110, 0, 7); ctx.fill();
  ctx.fillStyle = '#b9764a'; ctx.beginPath(); ctx.moveTo(0, 860); ctx.lineTo(200, 790); ctx.lineTo(360, 840); ctx.lineTo(560, 770); ctx.lineTo(820, 850); ctx.lineTo(1080, 800); ctx.lineTo(1080, 900); ctx.lineTo(0, 900); ctx.fill();
  ctx.fillStyle = '#d9a066'; ctx.fillRect(0, 890, 1080, 550); ctx.fillStyle = '#44464c'; ctx.beginPath(); ctx.moveTo(520, 890); ctx.lineTo(560, 890); ctx.lineTo(1000, 1440); ctx.lineTo(80, 1440); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f2d36b'; for (let i = 0; i < 8; i++) { const z = ((i / 8) + t * 0.5) % 1, y = lerp(900, 1440, z * z), w = lerp(3, 22, z), hh = lerp(8, 70, z); ctx.fillRect(540 - w / 2, y, w, hh); }
  palm(ctx, 140, 1000, 260, '#2a2238'); palm(ctx, 950, 960, 220, '#2a2238');
  ctx.fillStyle = '#5b5f66'; ctx.fillRect(845, 940, 12, 200); ctx.fillStyle = '#2f7d4a'; ctx.beginPath(); ctx.moveTo(760, 880); ctx.lineTo(940, 880); ctx.lineTo(980, 930); ctx.lineTo(940, 980); ctx.lineTo(760, 980); ctx.fill(); text(ctx, 'WEST', 860, 948, { size: 44, c: '#fff' });
  const bob = Math.sin(t * 9) * 3, cx = 540, cy = 1220 + bob;
  ctx.fillStyle = KRED; ctx.beginPath(); ctx.roundRect(cx - 190, cy - 70, 380, 110, 24); ctx.fill(); ctx.beginPath(); ctx.roundRect(cx - 110, cy - 150, 220, 100, 30); ctx.fill();
  ctx.fillStyle = '#bfe1f2'; ctx.beginPath(); ctx.roundRect(cx - 90, cy - 135, 80, 70, 12); ctx.fill(); ctx.beginPath(); ctx.roundRect(cx + 10, cy - 135, 80, 70, 12); ctx.fill();
  ctx.fillStyle = '#e3b48c'; ctx.beginPath(); ctx.arc(cx - 50, cy - 100, 22, 0, 7); ctx.fill(); ctx.fillStyle = '#9a6646'; ctx.beginPath(); ctx.arc(cx + 50, cy - 100, 22, 0, 7); ctx.fill();
  ctx.fillStyle = '#1b1c20'; ctx.beginPath(); ctx.arc(cx - 110, cy + 45, 42, 0, 7); ctx.arc(cx + 110, cy + 45, 42, 0, 7); ctx.fill(); ctx.fillStyle = '#ffe38a'; ctx.fillRect(cx - 180, cy - 40, 40, 22); ctx.fillRect(cx + 140, cy - 40, 40, 22);
  ctx.strokeStyle = '#6b6f76'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx + 100, cy - 150); ctx.lineTo(cx + 100, cy - 260); ctx.stroke();
  ctx.fillStyle = KGLD; ctx.beginPath(); ctx.moveTo(cx + 100, cy - 260); ctx.quadraticCurveTo(cx + 150, cy - 255 + Math.sin(t * 8) * 10, cx + 200, cy - 240); ctx.lineTo(cx + 100, cy - 210); ctx.fill();
  card(ctx, pop(t, tSat - 0.1, 0.4), 330, 330, 560, 100, KRED, () => text(ctx, 'SATURDAY NIGHT', 0, 22, { size: 58, c: '#fff' }), -0.02);
  card(ctx, pop(t, tEig - 0.1, 0.4), 760, 470, 260, 100, '#fff', () => text(ctx, '8 PM ET', 0, 18, { size: 58, c: INK }), 0.03);
  ctx.restore(); title(ctx, 'CHIEFS AT CHARGERS', 0, t, KRED); }
// 1: a small red fighter faces a towering grey giant wearing a 13-2 sash; the red fighter shoves and the giant topples over; a 10-5 card and a scoreboard counting to 20-9
function s1(ctx, t) { clip(ctx); panel(ctx, '#2b2d34', '#4a4d56'); ctx.fillStyle = '#c9a26a'; ctx.fillRect(0, 1180, 1080, 260); ctx.strokeStyle = '#e8e1d2'; ctx.lineWidth = 6; ctx.strokeRect(60, 1200, 960, 200);
  const fall = ss(ramp(t, tTw + 0.4, 0.8)), push = ramp(t, tTw - 0.4, 0.8);
  ctx.save(); ctx.translate(720, 1300); ctx.rotate(fall * 1.35); fig(ctx, { x: 0, y: 0, s: 2.0, seed: 1511, t, mood: fall > 0.2 ? 'shock' : 'smug', look: -1, arms: [[-60, -40], [60, -40]], c: GRY, headFill: '#cfd3da', lw: 9 });
  ctx.fillStyle = '#b02a2a'; ctx.save(); ctx.translate(0, -300); ctx.rotate(-0.5); ctx.fillRect(-110, -22, 220, 44); text(ctx, '13-2', 0, 14, { size: 40, c: KGLD }); ctx.restore(); ctx.restore();
  const fx = lerp(330, 470, ss(push)); fig(ctx, { x: fx, y: 1300, s: 1.0, seed: 1512, t, mood: push > 0.5 ? 'grin' : 'angry', look: 1, legs: [[-50, -10], [30, 20]], arms: [[90, -90], [100, -60]], c: KRED, headFill: '#e3b48c', lw: 7 });
  card(ctx, pop(t, tTen - 0.1, 0.4), 220, 560, 240, 110, KRED, () => text(ctx, '10-5', 0, 26, { size: 76, c: '#fff' }), -0.05);
  const ks = ramp(t, tTw - 0.2, 0.9); ctx.fillStyle = 'rgba(14,16,20,0.92)'; ctx.beginPath(); ctx.roundRect(330, 230, 680, 220, 26); ctx.fill();
  text(ctx, 'CHIEFS', 500, 285, { size: 38, c: KGLD }); text(ctx, '49ERS', 840, 285, { size: 38, c: '#d8d8d8' });
  text(ctx, String(Math.round(ks * 20)), 500, 410, { size: 106, c: '#fff' }); text(ctx, String(Math.round(ks * 9)), 840, 410, { size: 106, c: '#fff' });
  ctx.restore(); title(ctx, 'THE GIANT FALLS', S(1), t, KRED); }
// 2: a staircase climbs to a trophy on a top step marked AFC WEST; an orange-and-navy climber stands one step ahead of a red climber; 1 GAME BACK and WIN OUT cards; the last steps glow
function s2(ctx, t) { clip(ctx); panel(ctx, '#e8eef6', '#c7d3e3'); const st = 7, sw = 120, sh = 105, x0 = 120, y0 = 1380;
  const glow = ramp(t, tWin - 0.1, 0.6);
  for (let i = 0; i < st; i++) { const x = x0 + i * sw, y = y0 - (i + 1) * sh; ctx.fillStyle = i >= 4 && glow > 0 ? `rgba(255,184,28,${0.4 + 0.6 * glow})` : '#9aa6b8'; ctx.fillRect(x, y, sw, (i + 1) * sh); ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(x, y, sw, 10); ctx.strokeStyle = 'rgba(40,50,70,0.35)'; ctx.lineWidth = 3; ctx.strokeRect(x, y, sw, (i + 1) * sh); }
  const ty = y0 - st * sh, tx = x0 + (st - 1) * sw + sw / 2; ctx.fillStyle = '#c0c4cc'; ctx.beginPath(); ctx.moveTo(tx - 60, ty - 150); ctx.lineTo(tx + 60, ty - 150); ctx.quadraticCurveTo(tx + 50, ty - 60, tx, ty - 45); ctx.quadraticCurveTo(tx - 50, ty - 60, tx - 60, ty - 150); ctx.fill(); ctx.fillRect(tx - 12, ty - 45, 24, 30); ctx.fillRect(tx - 45, ty - 18, 90, 18);
  card(ctx, pop(t, tAfc - 0.1, 0.4), 760, 300, 380, 90, DNV, () => text(ctx, 'AFC WEST', 0, 20, { size: 54, c: '#fff' }), 0.03);
  const ri = 3, di = 4, hop = Math.abs(Math.sin(t * 5)) * 12;
  fig(ctx, { x: x0 + di * sw + sw / 2, y: y0 - (di + 1) * sh - hop * 0.5, s: 0.78, seed: 1521, t, mood: 'smug', look: 1, arms: [[-40, 10], [50, -110]], c: DOR, headFill: '#9a6646', lw: 6 });
  card(ctx, pop(t, tDen, 0.35), x0 + di * sw + sw / 2, y0 - (di + 1) * sh - 250, 330, 84, DNV, () => text(ctx, 'DENVER 11-4', 0, 16, { size: 44, c: DOR }));
  fig(ctx, { x: x0 + ri * sw + sw / 2, y: y0 - (ri + 1) * sh - hop, s: 0.78, seed: 1522, t, mood: 'worried', look: 1, legs: [[-30, 0], [40, -30]], arms: [[60, -90], [40, -40]], c: KRED, headFill: '#e3b48c', lw: 6 });
  card(ctx, pop(t, tOne - 0.05, 0.4), 260, 560, 400, 100, KRED, () => text(ctx, '1 GAME BACK', 0, 22, { size: 58, c: '#fff' }), -0.04);
  card(ctx, pop(t, tWin, 0.4), 330, 720, 300, 100, KGLD, () => text(ctx, 'WIN OUT', 0, 22, { size: 62, c: INK }), 0.05);
  ctx.restore(); title(ctx, 'THE DIVISION RACE', S(2), t, DNV); }
// 3: a night field with goalposts; a powder-blue kicker swings and the ball arcs through the posts; a 3-12 card, a 1:35 clock and a 22-20 scoreboard; teammates jump
function s3(ctx, t) { clip(ctx); panel(ctx, '#0b1530', '#1d3a6b'); for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(255,255,220,0.18)'; ctx.beginPath(); ctx.moveTo(100 + i * 290, 160); ctx.lineTo(40 + i * 290, 1000); ctx.lineTo(220 + i * 290, 1000); ctx.fill(); }
  ctx.fillStyle = '#2f7a3a'; ctx.fillRect(0, 1000, 1080, 440); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 5; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(0, 1060 + i * 80); ctx.lineTo(1080, 1060 + i * 80); ctx.stroke(); }
  ctx.strokeStyle = LGLD; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(760, 1040); ctx.lineTo(760, 860); ctx.moveTo(640, 860); ctx.lineTo(880, 860); ctx.moveTo(640, 860); ctx.lineTo(640, 560); ctx.moveTo(880, 860); ctx.lineTo(880, 560); ctx.stroke();
  const kk = ramp(t, tFld - 0.25, 0.3), fl = ramp(t, tFld, 1.1), good = fl >= 1;
  fig(ctx, { x: 260, y: 1300, s: 1.0, seed: 1531, t, mood: good ? 'grin' : 'worried', look: 1, legs: [[-30, 10], [lerp(-40, 90, kk), lerp(20, -60, kk)]], arms: [[-60, -60], [good ? 60 : 40, good ? -130 : -20]], c: LAB, headFill: '#e3b48c', lw: 7 });
  if (fl > 0) { const bx = lerp(360, 760, fl), by = lerp(1290, 650, fl) - Math.sin(fl * Math.PI) * 260, s = lerp(1.3, 0.8, fl); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 6; ctx.beginPath(); for (let k = 0; k <= 20; k++) { const f = fl * k / 20; ctx.lineTo(lerp(360, 760, f), lerp(1290, 650, f) - Math.sin(f * Math.PI) * 260); } ctx.stroke(); ctx.save(); ctx.translate(bx, by); ctx.rotate(t * 10); ctx.fillStyle = '#8a4b22'; ctx.beginPath(); ctx.ellipse(0, 0, 34 * s, 20 * s, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-12 * s, 0); ctx.lineTo(12 * s, 0); ctx.stroke(); ctx.restore(); }
  else { ctx.fillStyle = '#8a4b22'; ctx.beginPath(); ctx.ellipse(360, 1290, 44, 26, 0, 0, 7); ctx.fill(); }
  if (good) for (let i = 0; i < 2; i++) fig(ctx, { x: 470 + i * 140, y: 1300 - Math.abs(Math.sin(t * 7 + i)) * 50, s: 0.8, seed: 1533 + i, t, mood: 'happy', look: -1, arms: [[-50, -120], [50, -120]], c: LAB, headFill: i ? '#9a6646' : '#e3b48c', lw: 6 });
  card(ctx, pop(t, tThr - 0.1, 0.4), 220, 300, 230, 100, LAB, () => text(ctx, '3-12', 0, 24, { size: 70, c: '#fff' }), -0.05);
  card(ctx, pop(t, tNin - 0.1, 0.4), 220, 450, 200, 90, '#111', () => text(ctx, '1:35', 0, 22, { size: 62, c: '#ff5a4a' }), 0.04);
  card(ctx, pop(t, tFld + 1.15, 0.4), 760, 330, 300, 110, LGLD, () => text(ctx, '22-20', 0, 26, { size: 78, c: INK }), 0.03);
  ctx.restore(); title(ctx, good ? 'LATE WINNER' : 'THE CHARGERS', S(3), t, LAB); }
// 4: arrows drawn in red and gold fall into order on the board; the first right arrow lights and flies, then the rest clear
function s4(ctx, t) { panel(ctx, '#1a1b20', '#3a1418');
  for (let i = 0; i < 12; i++) { ctx.fillStyle = i % 2 ? KGLD : KRED; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(80 + (i * 233) % 940, 320 + (i * 157) % 1000); ctx.lineTo(110 + (i * 233) % 940, 335 + (i * 157) % 1000); ctx.lineTo(80 + (i * 233) % 940, 350 + (i * 157) % 1000); ctx.fill(); } ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(255,255,255,0.93)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'ORDER MATTERS', 540, 238, { size: 62, c: KRED });
  ctx.fillStyle = '#05080f'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CLEAR IT BEFORE 8 PM ET', KRED, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
