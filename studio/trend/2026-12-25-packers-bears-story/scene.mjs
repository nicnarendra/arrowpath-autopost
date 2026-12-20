// Arrow Path trend story, 25 Dec 2026 (posts Thu 24 Dec 7 PM ET, Christmas Eve): Packers at Bears, the first NFL game on
// Christmas Day, Fri 25 Dec 1 PM ET (CBS Sports schedule). Per CBS: teams are 1-1 on Christmas (Bears 2005, Packers 2011);
// last season Chicago trailed 21-3 at halftime of a playoff game vs Green Bay and won with a 25-point fourth quarter.
// "More than a hundred years old" per Packers.com (Jan 2026: "104 years old"). Team names in words only: plain team colors,
// no logos, marks, uniforms' designs, likenesses or footage. No venue drawn.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp } = R;
const INK = '#22252b', GRN = '#24483a', GLD = '#f3b731', NAVY = '#16213a', ORG = '#d2521f', CREAM = '#f6efe2', WALL = '#efe3cf', WOOD = '#8a5a36', RED = '#c8333a', CHALK = '#eef2ea', BOARD = '#2f3d36', SEP = '#d9c39b', SEP2 = '#b89a6a';
const B = makeBoard(683, 6, 6, 10, 2, 4); const ORD = B.order;
const c = 128, ox = 540 - (B.cols - 1) * c / 2, oy = 770 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
const tChr = at(0, 'christmas'), tOne = at(0, 'one'), tStor = at(1, 'storied'), tHund = at(1, 'hundred'), tOneOne = at(2, 'one');
const tY05 = at(2, 'two'), tY11 = at(2, 'twenty'), tJan = at(3, 'january'), tScore = at(3, 'twenty'), tHalf = at(3, 'halftime'), tPath = at(3, 'came');
const gone = {}; { let tt = tPath; ORD.forEach((id, i) => { gone[id] = tt; tt += i < 2 ? 0.5 : 0.16; }); }
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: S(0) + 0.15, file: 'drop_002.ogg', vol: 0.4 }, { t: tOne, file: 'click_002.ogg', vol: 0.5 }, { t: tStor, file: 'impactBell_heavy_001.ogg', vol: 0.28 },
  { t: tY05, file: 'bubble_01.ogg', vol: 0.5 }, { t: tY11, file: 'bubble_01.ogg', vol: 0.5 }, { t: tScore, file: 'click_002.ogg', vol: 0.5 },
  { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.7 }, { t: gone[ORD[1]], file: 'swish-1.wav', vol: 0.6 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function panel(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function clip(ctx) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.clip(); }
function title(ctx, s, t0, t, col = INK, bg = 'rgba(255,255,255,0.93)') { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 20 ? 56 : 72, c: col, dur: 0.4 }); }
function card(ctx, k, x, y, w, h, bg, fn, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill(); fn(); ctx.restore(); }
function ball(ctx, x, y, s, rot, col = '#7a3e1d') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 46, 28, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(18, 0); ctx.stroke(); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 7, -6); ctx.lineTo(i * 7, 6); ctx.stroke(); } ctx.restore(); }
function tree(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#2e6b45'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(0, -330 + i * 95); ctx.lineTo(-80 - i * 36, -190 + i * 95); ctx.lineTo(80 + i * 36, -190 + i * 95); ctx.fill(); }
  ctx.fillStyle = WOOD; ctx.fillRect(-20, 190, 40, 60); ctx.fillStyle = GLD; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 14 : 34; ctx.lineTo(Math.cos(a) * r, -340 + Math.sin(a) * r); } ctx.fill();
  const L = [[-40, -200], [50, -150], [-90, -70], [70, -20], [-120, 60], [10, 90], [120, 120]]; L.forEach(([a, b], i) => { ctx.fillStyle = ['#ffd85a', '#ff7a6b', '#8fd3ff'][i % 3]; ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 4 + i); ctx.beginPath(); ctx.arc(a, b, 9, 0, 7); ctx.fill(); }); ctx.globalAlpha = 1; ctx.restore(); }
// 0: Christmas morning living room; a TV shows the matchup split green and navy, a 1 PM ET clock; two fans in team colors tease each other
function s0(ctx, t) { clip(ctx); panel(ctx, WALL, '#e3d2b6'); ctx.fillStyle = '#c7ab84'; ctx.fillRect(0, 1080, 1080, 360); ctx.fillStyle = WOOD; ctx.fillRect(0, 1070, 1080, 14);
  tree(ctx, 900, 820, 0.95, t); for (let i = 0; i < 3; i++) { ctx.fillStyle = [RED, GRN, NAVY][i]; ctx.fillRect(800 + i * 70, 1010 - i * 10, 60, 60 + i * 10); ctx.fillStyle = GLD; ctx.fillRect(826 + i * 70, 1010 - i * 10, 8, 60 + i * 10); }
  const kt = ramp(t, 0.05, 0.5); ctx.save(); ctx.translate(430, 560); ctx.scale(kt, kt); ctx.fillStyle = '#1b1d22'; ctx.beginPath(); ctx.roundRect(-330, -200, 660, 400, 24); ctx.fill();
  ctx.fillStyle = GRN; ctx.fillRect(-305, -178, 305, 356); ctx.fillStyle = NAVY; ctx.fillRect(0, -178, 305, 356); ctx.fillStyle = GLD; ctx.fillRect(-305, 140, 305, 38); ctx.fillStyle = ORG; ctx.fillRect(0, 140, 305, 38);
  text(ctx, 'PACKERS', -152, -10, { size: 58, c: GLD }); text(ctx, 'BEARS', 152, -10, { size: 64, c: ORG }); text(ctx, 'AT', 0, 70, { size: 40, c: '#fff' }); ctx.fillStyle = '#1b1d22'; ctx.fillRect(-30, 200, 60, 70); ctx.fillRect(-120, 262, 240, 16); ctx.restore();
  card(ctx, pop(t, tChr - 0.1, 0.4), 430, 255, 560, 90, RED, () => text(ctx, 'CHRISTMAS DAY', 0, 18, { size: 56, c: '#fff' }), -0.02);
  card(ctx, pop(t, tOne - 0.1, 0.4), 160, 880, 230, 230, '#fff', () => { ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, -18, 70, 0, 7); ctx.stroke(); const a = -Math.PI / 2 + Math.PI / 6; ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(Math.cos(a) * 38, -18 + Math.sin(a) * 38); ctx.moveTo(0, -18); ctx.lineTo(0, -78); ctx.stroke(); text(ctx, '1 PM ET', 0, 96, { size: 44, c: INK }); });
  const tease = t > S(0) + 1.2 ? Math.sin(t * 7) * 14 : 0;
  fig(ctx, { x: 360, y: 1320, s: 1.05, seed: 701, t, mood: 'grin', look: 1, arms: [[40, 10], [95 + tease, 90]], c: GRN, headFill: '#e3b48c', lw: 7 });
  fig(ctx, { x: 640, y: 1320, s: 1.05, seed: 702, t, mood: 'happy', look: -1, arms: [[-95 - tease, -90], [-40, -10]], c: NAVY, headFill: '#9a6646', lw: 7 });
  ctx.fillStyle = GLD; ctx.beginPath(); ctx.arc(360, 1112, 10, 0, 7); ctx.fill(); ctx.fillStyle = ORG; ctx.beginPath(); ctx.arc(640, 1112, 10, 0, 7); ctx.fill();
  ctx.restore(); title(ctx, 'PACKERS AT BEARS', 0, t, GRN); }
// 1: sepia, old-time players in leather caps line up over a ball; MOST STORIED RIVALRY card; a counter runs to 100+ YEARS
function s1(ctx, t) { clip(ctx); panel(ctx, '#efe0c0', SEP); ctx.fillStyle = SEP2; ctx.fillRect(0, 980, 1080, 460); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 6; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(0, 1020 + i * 90); ctx.lineTo(1080, 1020 + i * 90); ctx.stroke(); }
  const crouch = Math.sin(t * 3) * 4;
  for (let i = 0; i < 3; i++) { fig(ctx, { x: 160 + i * 120, y: 1240 + crouch, s: 0.85, seed: 711 + i, t, mood: 'angry', look: 1, arms: [[60, 100], [80, 120]], c: '#4a3a2a', headFill: '#6b4a2b', lw: 6 });
    fig(ctx, { x: 920 - i * 120, y: 1240 - crouch, s: 0.85, seed: 721 + i, t, mood: 'angry', look: -1, arms: [[-60, -100], [-80, -120]], c: '#2f2a28', headFill: '#5a3f29', lw: 6 }); }
  ball(ctx, 540, 1250, 1, 0.1, '#6b3b1a');
  card(ctx, pop(t, tStor - 0.15, 0.4), 540, 420, 800, 120, '#5a4027', () => text(ctx, 'MOST STORIED RIVALRY', 0, 22, { size: 62, c: '#f6e7c8' }), -0.02);
  const kh = pop(t, tHund - 0.2, 0.4); card(ctx, kh, 540, 650, 520, 190, '#fffaf0', () => { const n = Math.round(lerp(0, 100, ramp(t, tHund - 0.2, 0.7))); text(ctx, `${n}${n >= 100 ? '+' : ''}`, 0, 30, { size: 130, c: '#5a4027' }); text(ctx, 'YEARS', 0, 82, { size: 40, c: '#8a6a44' }); }, 0.02);
  ctx.fillStyle = 'rgba(80,60,30,0.08)'; for (let i = 0; i < 40; i++) { const x = (i * 263 + Math.floor(t * 12) * 97) % 1080, y = (i * 389 + Math.floor(t * 12) * 53) % 1440; ctx.fillRect(x, y, 3, 3); }
  ctx.restore(); title(ctx, 'THE RIVALRY', S(1), t, '#5a4027'); }
// 2: close on a Christmas tree; navy 2005 ornament and green 2011 ornament pop in; a 1-1 card; a gold ornament with a question mark swings
function s2(ctx, t) { clip(ctx); panel(ctx, '#1d3b2c', '#13281e');
  ctx.fillStyle = '#2e6b45'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(540, 160 + i * 170); ctx.lineTo(80 - i * 20, 520 + i * 200); ctx.lineTo(1000 + i * 20, 520 + i * 200); ctx.fill(); }
  for (let i = 0; i < 14; i++) { ctx.fillStyle = ['#ffd85a', '#ff7a6b', '#8fd3ff'][i % 3]; ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7); ctx.beginPath(); ctx.arc(140 + (i * 157) % 800, 600 + (i * 211) % 700, 11, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
  const orn = (x, y, k, col, band, l1, l2, sw) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y - 250); ctx.rotate(Math.sin(t * 2 + x) * 0.06 + sw); ctx.strokeStyle = '#ddd'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 120); ctx.stroke(); ctx.translate(0, 250); ctx.scale(k, k);
    ctx.fillStyle = '#c9ced6'; ctx.fillRect(-26, -148, 52, 30); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, 130, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.beginPath(); ctx.ellipse(-80, -62, 22, 12, -0.7, 0, 7); ctx.fill(); ctx.fillStyle = band; ctx.fillRect(-130, -14, 260, 28);
    text(ctx, l1, 0, -40, { size: 64, c: '#fff' }); text(ctx, l2, 0, 80, { size: 38, c: '#fff' }); ctx.restore(); };
  orn(290, 600, pop(t, tY05 - 0.1, 0.45), NAVY, ORG, '2005', 'BEARS WIN', 0); orn(790, 600, pop(t, tY11 - 0.1, 0.45), GRN, GLD, '2011', 'PACKERS WIN', 0);
  const kq = pop(t, E(2) - 1.0, 0.45); if (kq > 0) orn(540, 1020, kq, '#b8862a', '#fff1c2', '?', '2026', Math.sin(t * 5) * 0.12);
  card(ctx, pop(t, tOneOne - 0.1, 0.4), 540, 300, 520, 110, '#fff', () => text(ctx, '1 - 1', 0, 34, { size: 92, c: RED }), 0.02);
  ctx.restore(); title(ctx, 'ON CHRISTMAS', S(2), t, RED); }
// 3: a locker-room chalkboard; the halftime score is chalked up; the plays are arrows that clear one drive at a time; the coach points
function s3(ctx, t) { clip(ctx); panel(ctx, '#7c8288', '#5d6368'); ctx.fillStyle = WOOD; ctx.beginPath(); ctx.roundRect(30, 190, 1020, 1210, 26); ctx.fill(); ctx.fillStyle = BOARD; ctx.beginPath(); ctx.roundRect(56, 216, 968, 1158, 16); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.04)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(200 + i * 150, 400 + (i % 3) * 300, 160, 50, 0.3, 0, 7); ctx.fill(); }
  const kS = ramp(t, tScore - 0.15, 0.5); if (kS > 0) { ctx.globalAlpha = kS; text(ctx, 'HALFTIME', 330, 300, { size: 40, c: CHALK }); text(ctx, 'GB 21', 640, 300, { size: 46, c: GLD }); text(ctx, 'CHI 3', 860, 300, { size: 46, c: '#f08a5d' }); ctx.globalAlpha = 1; }
  const prog = ramp(t, S(3) - 0.2, 0.7), next = ORD.find(id => !(gone[id] != null && t >= gone[id]));
  for (const a of B.arrows) { let pts = a.points; const fl = gone[a.id] != null && t >= gone[a.id]; if (fl) { pts = snake(a, (t - gone[a.id]) * 0.9); if (pts.length < 2) continue; }
    const hot = fl || (a.id === next && t > tPath - 0.3); strokePath(ctx, pts.map(P), { w: hot ? 12 : 8, c: hot ? '#f6a15f' : CHALK, seed: 690 + a.id, amp: 0.6, prog });
    if (prog > 0.98) { const h = P(pts.at(-1)), q = P(pts.at(-2)), an = Math.atan2(h[1] - q[1], h[0] - q[0]); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(an); ctx.strokeStyle = hot ? '#f6a15f' : CHALK; ctx.lineWidth = hot ? 10 : 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-22, -18); ctx.lineTo(4, 0); ctx.lineTo(-22, 18); ctx.stroke(); ctx.restore(); } }
  const done = ORD.filter(id => gone[id] != null && t >= gone[id]).length; ctx.fillStyle = 'rgba(10,14,20,0.85)'; ctx.beginPath(); ctx.roundRect(290, 1270, 500, 84, 20); ctx.fill(); text(ctx, `DRIVES ${done}/${ORD.length}`, 540, 1327, { size: 46, c: done === ORD.length ? '#f6a15f' : '#fff' });
  const pt = t > tPath ? Math.sin(t * 6) * 8 : 0; fig(ctx, { x: 985, y: 1250, s: 0.72, seed: 731, t, mood: t > tPath + 1 ? 'grin' : 'worried', look: -1, arms: [[-100 + pt, -110], [-20, -40]], c: NAVY, headFill: '#e0b088', lw: 6 });
  ctx.restore(); title(ctx, t < tPath ? 'LAST JANUARY' : 'ONE DRIVE AT A TIME', S(3), t, NAVY); }
function s4(ctx, t) { panel(ctx, NAVY, '#0c1424'); ctx.fillStyle = 'rgba(255,255,255,0.06)'; for (let i = 0; i < 8; i++) ctx.fillRect(0, 200 + i * 160, 1080, 6); ball(ctx, 120, 1330, 1.3, -0.5);
  ctx.fillStyle = 'rgba(255,255,255,0.93)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'SAME RULE. REAL GAME.', 540, 238, { size: 58, c: INK });
  ctx.fillStyle = '#05080f'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CLEAR IT BEFORE KICKOFF', GRN, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
