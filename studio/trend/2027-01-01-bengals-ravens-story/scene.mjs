// Arrow Path trend story, 1 Jan 2027 (posts Thu 31 Dec 7 PM ET): Ravens at Bengals, Thursday Night Football on New Year's Eve,
// Thu 31 Dec 8:15 PM ET (nfl.com Week 17 schedule; Prime Video). Local 12 (27 Dec) and FOX19 (28 Dec): Bengals 10-5, beat the Colts 41-23
// on 26 Dec; a win over the Ravens clinches the AFC North and the first playoff berth since the 2022 season.
// Team names in words only: plain team colors, no logos, marks, mascots, stripes, uniform designs, numbers, likenesses or footage. No venue drawn.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp } = R;
const INK = '#22252b', CORG = '#fb4f14', CBLK = '#15161a', RPUR = '#241773', RGLD = '#c9a227', NIGHT = '#141a33', GREY = '#9aa3ad';
const B = makeBoard(1409, 6, 6, 10, 2, 4); const ORD = B.order;
const c = 124, ox = 540 - (B.cols - 1) * c / 2, oy = 820 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
const tNew = at(0, 'New'), tThu = at(0, 'Thursday'), tEig = at(0, 'eight'), tTen = at(1, 'ten'), tBeat = at(1, 'beating'), tFor = at(1, 'forty');
const tWin = at(2, 'win'), tCli = at(2, 'clinches'), tFirst = at(2, 'first'), tSpoil = at(3, 'spoil'), tMid = at(3, 'midnight');
const gone = {}; { let tt = tMid + 0.2; ORD.forEach((id, i) => { gone[id] = tt; tt += i < 2 ? 0.45 : 0.15; }); }
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: S(0) + 0.2, file: 'drop_002.ogg', vol: 0.4 }, { t: tEig, file: 'click_002.ogg', vol: 0.5 }, { t: tTen + 0.9, file: 'bubble_01.ogg', vol: 0.4 },
  { t: tFor, file: 'click_002.ogg', vol: 0.45 }, { t: tCli, file: 'impactBell_heavy_001.ogg', vol: 0.24 }, { t: tSpoil, file: 'drop_002.ogg', vol: 0.4 },
  { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.7 }, { t: gone[ORD[1]], file: 'swish-1.wav', vol: 0.6 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function panel(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function clip(ctx) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.clip(); }
function title(ctx, s, t0, t, col = INK, bg = 'rgba(255,255,255,0.93)') { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 20 ? 56 : 72, c: col, dur: 0.4 }); }
function card(ctx, k, x, y, w, h, bg, fn, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill(); fn(); ctx.restore(); }
function hat(ctx, x, y, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - 26, y); ctx.lineTo(x, y - 70); ctx.lineTo(x + 26, y); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y - 72, 9, 0, 7); ctx.fill(); }
function balloon(ctx, x, y, r, col, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, r); ctx.quadraticCurveTo(14, r + 60, 0, r + 120); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.85, r, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(-r * 0.3, -r * 0.35, r * 0.18, r * 0.28, -0.4, 0, 7); ctx.fill(); ctx.restore(); }
function confetti(ctx, t, n, seed) { for (let i = 0; i < n; i++) { const h = Math.sin(i * 91.7 + seed) * 43758.5, f = h - Math.floor(h), x = (f * 1080 + t * 30 * (i % 3 - 1)) % 1080, y = ((i * 137 + t * (60 + (i % 5) * 20)) % 1300) + 160; ctx.fillStyle = [CORG, RGLD, '#ffffff', '#7fd3ff'][i % 4]; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 3 + i); ctx.fillRect(-7, -4, 14, 8); ctx.restore(); } }
function clock(ctx, x, y, r, hr, mn) { ctx.fillStyle = '#fbf6ea'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.strokeStyle = CBLK; ctx.lineWidth = 8; ctx.stroke(); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x + Math.sin(a) * r * 0.82, y - Math.cos(a) * r * 0.82); ctx.lineTo(x + Math.sin(a) * r * 0.92, y - Math.cos(a) * r * 0.92); ctx.stroke(); }
  const ah = (hr % 12 + mn / 60) * Math.PI / 6, am = mn * Math.PI / 30; ctx.lineCap = 'round'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(ah) * r * 0.5, y - Math.cos(ah) * r * 0.5); ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = CORG; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(am) * r * 0.78, y - Math.cos(am) * r * 0.78); ctx.stroke(); ctx.lineCap = 'butt'; }
// 0: a New Year's Eve party at night: streamers, a big wall clock running toward 8:15, two friends in party hats (orange and purple) clink cups; NEW YEAR'S EVE card, then THURSDAY NIGHT and an 8:15 PM ET card
function s0(ctx, t) { clip(ctx); panel(ctx, NIGHT, '#232b52'); ctx.fillStyle = '#3a2f4a'; ctx.fillRect(0, 1150, 1080, 290);
  for (let i = 0; i < 7; i++) { ctx.strokeStyle = i % 2 ? CORG : RGLD; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(i * 180 - 20, 190); ctx.quadraticCurveTo(i * 180 + 70, 270 + Math.sin(t * 2 + i) * 14, i * 180 + 160, 190); ctx.stroke(); }
  const run = ramp(t, S(0), Math.max(1, tEig - S(0) + 0.4)), mins = lerp(-45, 15, ss(run)); clock(ctx, 540, 520, 190, mins < 0 ? 7 : 8, (mins + 60) % 60);
  const k = ramp(t, tThu - 0.3, 0.5), cl = Math.sin(t * 6) * 6;
  fig(ctx, { x: lerp(300, 390, k), y: 1220, s: 1.0, seed: 1401, t, mood: 'grin', look: 1, arms: [[-50, 20], [lerp(40, 80, k), lerp(-10, -110, k) + cl]], c: CORG, headFill: '#e3b48c', lw: 7 });
  fig(ctx, { x: lerp(780, 690, k), y: 1220, s: 1.0, seed: 1402, t, mood: 'happy', look: -1, arms: [[lerp(-40, -80, k), lerp(-10, -110, k) - cl], [50, 20]], c: RPUR, headFill: '#9a6646', lw: 7 });
  hat(ctx, lerp(300, 390, k), 1020, CORG); hat(ctx, lerp(780, 690, k), 1020, RPUR);
  if (k > 0.8) { ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.arc(540, 1095 + cl, 18, 0, 7); ctx.fill(); }
  card(ctx, pop(t, tNew - 0.1, 0.4), 540, 820, 560, 100, RGLD, () => text(ctx, "NEW YEAR'S EVE", 0, 20, { size: 60, c: CBLK }), -0.03);
  card(ctx, pop(t, tEig - 0.1, 0.4), 540, 1340, 300, 100, '#fff', () => text(ctx, '8:15 PM ET', 0, 18, { size: 56, c: INK }), 0.03);
  ctx.restore(); title(ctx, t < tThu ? 'BENGALS VS RAVENS' : 'THURSDAY NIGHT FOOTBALL', 0, t, CORG); }
// 1: a fan climbs a staircase of crates; ten orange win crates and five grey ones stack up into the 10-5 record; a small scoreboard flips to 41-23 over the Colts
function s1(ctx, t) { clip(ctx); panel(ctx, '#fdf3ea', '#f1dccb'); ctx.fillStyle = '#d7c2ae'; ctx.fillRect(0, 1280, 1080, 160);
  const st = ramp(t, tTen - 0.3, 1.2), n = Math.round(st * 15);
  for (let i = 0; i < 15; i++) { if (i >= n) continue; const col = Math.floor(i / 3), row = i % 3, x = 180 + col * 150, y = 1210 - row * 120 - col * 0; const w = i < 10;
    ctx.fillStyle = w ? CORG : '#c4c9cf'; ctx.beginPath(); ctx.roundRect(x - 66, y - 56, 132, 112, 12); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 4; ctx.stroke(); if (w) text(ctx, 'W', x, y + 18, { size: 54, c: '#fff' }); }
  const cl = ramp(t, tBeat - 0.4, 1.0), fx = lerp(120, 480, ss(cl)), fy = lerp(1270, 870, ss(cl)), sw = cl > 0 && cl < 1 ? Math.sin(t * 12) * 22 : 0;
  fig(ctx, { x: fx, y: fy, s: 0.85, seed: 1411, t, mood: cl >= 1 ? 'grin' : 'smile', look: 1, legs: [[-sw, -18], [sw, 18]], arms: [[-40, cl >= 1 ? -120 : 20], [40, cl >= 1 ? -120 : -20]], c: CORG, headFill: '#e3b48c', lw: 6 });
  card(ctx, pop(t, tTen + 0.6, 0.4), 860, 700, 230, 110, CBLK, () => text(ctx, '10-5', 0, 26, { size: 76, c: CORG }), 0.05);
  const ks = ramp(t, tFor - 0.3, 0.9); ctx.fillStyle = 'rgba(14,16,20,0.92)'; ctx.beginPath(); ctx.roundRect(160, 220, 760, 230, 26); ctx.fill();
  text(ctx, 'BENGALS', 360, 275, { size: 38, c: CORG }); text(ctx, 'COLTS', 720, 275, { size: 38, c: '#c9ced6' });
  text(ctx, String(Math.round(ks * 41)), 360, 405, { size: 110, c: '#fff' }); text(ctx, String(Math.round(ks * 23)), 720, 405, { size: 110, c: '#fff' });
  card(ctx, pop(t, tFor + 0.5, 0.35), 540, 500, 260, 70, RGLD, () => text(ctx, 'LAST WEEK', 0, 14, { size: 40, c: CBLK }), -0.03);
  ctx.restore(); title(ctx, 'CINCINNATI IS ROLLING', S(1), t, CORG); }
// 2: a locked door marked PLAYOFFS; a big WIN key slides into the padlock, the lock springs open, the door swings and light spills out; an AFC NORTH banner drops and a FIRST SINCE 2022 card pops
function s2(ctx, t) { clip(ctx); panel(ctx, '#2a2f38', '#15181e'); ctx.fillStyle = '#3b414c'; ctx.fillRect(0, 1240, 1080, 200);
  const op = ramp(t, tCli + 0.1, 0.8), dx = 330, dw = 420, dy = 430, dh = 800;
  ctx.fillStyle = `rgba(255,214,120,${0.25 + 0.75 * op})`; ctx.fillRect(dx, dy, dw, dh);
  if (op > 0) { ctx.fillStyle = `rgba(255,214,120,${0.35 * op})`; ctx.beginPath(); ctx.moveTo(dx, dy + dh); ctx.lineTo(dx + dw, dy + dh); ctx.lineTo(1080, 1440); ctx.lineTo(0, 1440); ctx.closePath(); ctx.fill(); }
  ctx.save(); ctx.translate(dx, dy); ctx.scale(1 - 0.8 * ss(op), 1); ctx.fillStyle = '#6b4a2e'; ctx.fillRect(0, 0, dw, dh); ctx.strokeStyle = '#4a321d'; ctx.lineWidth = 8; ctx.strokeRect(30, 40, dw - 60, 320); ctx.strokeRect(30, 420, dw - 60, 330); ctx.restore();
  if (op < 0.3) text(ctx, 'PLAYOFFS', dx + dw / 2, dy + 230, { size: 58, c: '#ffd78a' });
  const ky = ramp(t, tWin - 0.2, 0.7), lockOpen = op > 0, lx = dx + dw - 70, ly = dy + 470;
  if (op < 0.5) { ctx.globalAlpha = 1 - op * 2; ctx.strokeStyle = '#d9b44a'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(lx, ly - 40 - (lockOpen ? 30 : 0), 34, Math.PI, 0); ctx.stroke(); ctx.fillStyle = '#d9b44a'; ctx.beginPath(); ctx.roundRect(lx - 50, ly - 40, 100, 90, 14); ctx.fill(); ctx.globalAlpha = 1; }
  if (ky > 0 && op < 0.5) { const kx = lerp(1180, lx + 40, ss(ky)); ctx.fillStyle = CORG; ctx.beginPath(); ctx.arc(kx + 120, ly + 5, 52, 0, 7); ctx.fill(); ctx.fillRect(kx, ly - 8, 120, 26); ctx.fillRect(kx + 10, ly + 14, 18, 24); text(ctx, 'WIN', kx + 120, ly + 22, { size: 36, c: '#fff' }); }
  const bk = ramp(t, tCli + 0.2, 0.5); if (bk > 0) { const by = lerp(160, 330, ss(bk)); ctx.fillStyle = CORG; ctx.beginPath(); ctx.moveTo(250, by - 50); ctx.lineTo(830, by - 50); ctx.lineTo(800, by); ctx.lineTo(830, by + 50); ctx.lineTo(250, by + 50); ctx.lineTo(280, by); ctx.closePath(); ctx.fill(); text(ctx, 'AFC NORTH', 540, by + 22, { size: 62, c: CBLK }); }
  fig(ctx, { x: 200, y: 1300, s: 0.9, seed: 1421, t, mood: op > 0.5 ? 'grin' : 'worried', look: 1, arms: [[-40, op > 0.5 ? -130 : 10], [50, op > 0.5 ? -130 : -30]], c: CORG, headFill: '#e3b48c', lw: 6 });
  card(ctx, pop(t, tFirst - 0.1, 0.4), 760, 1150, 440, 100, '#fff', () => text(ctx, 'FIRST SINCE 2022', 0, 18, { size: 50, c: INK }), 0.04);
  if (op > 0.6) confetti(ctx, t, 28, 3);
  ctx.restore(); title(ctx, 'ONE WIN AWAY', S(2), t, CORG); }
// 3: the party floor from above at night; the arrows are party streamers taped down; a purple guest tiptoes in with a pin toward the balloons (SPOILER ALERT); at midnight the streamers pull away one by one
function s3(ctx, t) { clip(ctx); panel(ctx, '#1d1840', '#110e28'); ctx.fillStyle = 'rgba(255,255,255,0.04)'; for (let i = 0; i < 9; i++) for (let j = 0; j < 12; j++) if ((i + j) % 2) ctx.fillRect(i * 120, 160 + j * 120, 120, 120);
  const prog = ramp(t, S(3) - 0.2, 0.7), next = ORD.find(id => !(gone[id] != null && t >= gone[id]));
  for (const a of B.arrows) { let pts = a.points; const fl = gone[a.id] != null && t >= gone[a.id]; if (fl) { pts = snake(a, (t - gone[a.id]) * 0.9); if (pts.length < 2) continue; }
    const hot = fl || (a.id === next && t > tMid - 0.4); strokePath(ctx, pts.map(P), { w: 26, c: hot ? CORG : (a.id % 2 ? RGLD : '#8f86c9'), seed: 1430 + a.id, amp: 0.6, prog });
    if (prog > 0.98) { const h = P(pts.at(-1)), q = P(pts.at(-2)), an = Math.atan2(h[1] - q[1], h[0] - q[0]); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(an); ctx.fillStyle = hot ? '#fff' : '#d6d2ee'; ctx.beginPath(); ctx.moveTo(-26, -24); ctx.lineTo(10, 0); ctx.lineTo(-26, 24); ctx.closePath(); ctx.fill(); ctx.restore(); } }
  const bob = Math.sin(t * 2) * 8; balloon(ctx, 130, 1210 + bob, 52, CORG); balloon(ctx, 220, 1180 - bob, 46, RGLD); balloon(ctx, 170, 1110 + bob, 40, '#fff');
  const sn = ramp(t, S(3) - 0.1, Math.max(0.8, tMid - S(3))), px = lerp(1000, 420, ss(sn)), tip = Math.sin(t * 9) * 10, scared = t > tMid + 0.1;
  fig(ctx, { x: scared ? lerp(420, 1060, ramp(t, tMid + 0.1, 0.8)) : px, y: 1330, s: 0.75, seed: 1431, t, mood: scared ? 'shock' : 'smug', look: scared ? 1 : -1, legs: [[-tip, -14], [tip, 14]], arms: [[-70, -60], [30, 10]], c: RPUR, headFill: '#9a6646', lw: 6 });
  if (!scared) { const hx = px - 70, hy = 1330 - 140; ctx.strokeStyle = '#e6e9ee'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx - 34, hy - 10); ctx.stroke(); }
  card(ctx, pop(t, tSpoil - 0.1, 0.4) * (1 - ramp(t, tMid + 0.6, 0.3)), 540, 280, 500, 100, RPUR, () => text(ctx, 'SPOILER ALERT', 0, 18, { size: 54, c: RGLD }), -0.03);
  card(ctx, pop(t, tMid - 0.15, 0.35), 900, 290, 200, 90, '#fff', () => text(ctx, '11:59', 0, 18, { size: 54, c: INK }), 0.06);
  ctx.restore(); title(ctx, 'SPOIL THE PARTY?', S(3), t, RPUR); }
function s4(ctx, t) { panel(ctx, CBLK, '#2a1a12'); confetti(ctx, t, 18, 9);
  ctx.fillStyle = 'rgba(255,255,255,0.93)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'SAME RULE. REAL GAME.', 540, 238, { size: 58, c: INK });
  ctx.fillStyle = '#05080f'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CLEAR IT BEFORE 8:15 PM ET', CORG, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
