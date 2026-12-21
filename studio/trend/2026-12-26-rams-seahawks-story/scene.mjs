// Arrow Path trend story, 26 Dec 2026 (posts Fri 25 Dec 7 PM ET, Christmas night): Rams at Seahawks, the last NFL game
// on Christmas Day, 8:15 PM ET on Fox (CBS Sports schedule). Per CBS: Seattle's first Christmas game; Seattle is the reigning
// Super Bowl champion (Super Bowl LX, 29-13 over New England, Feb 2026) and beat the Rams 31-27 in last season's NFC
// Championship (NBC Sports / Seahawks.com). Team names in words only: plain team colors, no logos, marks, uniform designs,
// trophy designs, likenesses or footage. No venue drawn.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp } = R;
const INK = '#22252b', RBLUE = '#1e45a0', RGOLD = '#f2c230', SNAVY = '#0d2547', SGRN = '#6cc04a', SGREY = '#a5acaf', NIGHT = '#101a33', WALL = '#2a2f45', WOOD = '#7a5233', RED = '#c8333a', CREAM = '#f6efe2', TURF = '#2f7d3b', TURF2 = '#2a7036', LED = '#ffb23e';
const B = makeBoard(911, 6, 6, 10, 2, 4); const ORD = B.order;
const c = 124, ox = 540 - (B.cols - 1) * c / 2, oy = 790 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
const tChr = at(0, 'christmas'), tEight = at(0, 'eight'), tFirst = at(1, 'first'), tSup = at(1, 'super'), tJan = at(2, 'january');
const t31 = at(2, 'thirty'), t27 = at(2, 'twenty'), tReach = at(2, 'reach'), tRev = at(3, 'revenge'), tPath = at(3, 'one');
const gone = {}; { let tt = tPath; ORD.forEach((id, i) => { gone[id] = tt; tt += i < 2 ? 0.5 : 0.16; }); }
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: S(0) + 0.15, file: 'drop_002.ogg', vol: 0.4 }, { t: tEight, file: 'click_002.ogg', vol: 0.5 }, { t: tFirst, file: 'bubble_01.ogg', vol: 0.5 },
  { t: tSup, file: 'impactBell_heavy_001.ogg', vol: 0.28 }, { t: t31, file: 'click_002.ogg', vol: 0.5 }, { t: t27, file: 'click_002.ogg', vol: 0.45 },
  { t: tRev, file: 'drop_002.ogg', vol: 0.4 }, { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.7 }, { t: gone[ORD[1]], file: 'swish-1.wav', vol: 0.6 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function panel(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function clip(ctx) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.clip(); }
function title(ctx, s, t0, t, col = INK, bg = 'rgba(255,255,255,0.93)') { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 20 ? 56 : 72, c: col, dur: 0.4 }); }
function card(ctx, k, x, y, w, h, bg, fn, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill(); fn(); ctx.restore(); }
function ball(ctx, x, y, s, rot, col = '#7a3e1d') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 46, 28, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(18, 0); ctx.stroke(); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 7, -6); ctx.lineTo(i * 7, 6); ctx.stroke(); } ctx.restore(); }
function snow(ctx, t, n, x0, y0, w, h) { ctx.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < n; i++) { const x = x0 + ((i * 137 + Math.sin(t + i) * 20) % w + w) % w, y = y0 + ((i * 211 + t * (60 + (i % 5) * 18)) % h); ctx.beginPath(); ctx.arc(x, y, 3 + (i % 3) * 2, 0, 7); ctx.fill(); } }
// 0: Christmas night living room; the window shows falling snow; the TV shows the matchup split blue-gold and navy-green; an 8:15 PM ET
// clock pops; three people on the couch pass a popcorn bowl
function s0(ctx, t) { clip(ctx); panel(ctx, WALL, '#1d2133'); ctx.fillStyle = '#3a3248'; ctx.fillRect(0, 1060, 1080, 380);
  ctx.fillStyle = NIGHT; ctx.beginPath(); ctx.roundRect(720, 220, 300, 380, 12); ctx.fill(); ctx.save(); ctx.beginPath(); ctx.roundRect(720, 220, 300, 380, 12); ctx.clip(); snow(ctx, t, 26, 720, 200, 300, 420); ctx.restore();
  ctx.strokeStyle = WOOD; ctx.lineWidth = 14; ctx.strokeRect(720, 220, 300, 380); ctx.beginPath(); ctx.moveTo(870, 220); ctx.lineTo(870, 600); ctx.moveTo(720, 410); ctx.lineTo(1020, 410); ctx.stroke();
  for (let i = 0; i < 9; i++) { ctx.fillStyle = ['#ffd85a', '#ff7a6b', '#8fd3ff'][i % 3]; ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t * 4 + i); ctx.beginPath(); ctx.arc(70 + i * 110, 205 + (i % 2) * 18, 10, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
  const kt = ramp(t, 0.05, 0.5); ctx.save(); ctx.translate(370, 500); ctx.scale(kt, kt); ctx.fillStyle = '#0b0c10'; ctx.beginPath(); ctx.roundRect(-320, -190, 640, 380, 22); ctx.fill();
  ctx.fillStyle = RBLUE; ctx.fillRect(-296, -168, 296, 336); ctx.fillStyle = SNAVY; ctx.fillRect(0, -168, 296, 336); ctx.fillStyle = RGOLD; ctx.fillRect(-296, 130, 296, 38); ctx.fillStyle = SGRN; ctx.fillRect(0, 130, 296, 38);
  text(ctx, 'RAMS', -148, -10, { size: 76, c: RGOLD }); text(ctx, 'SEAHAWKS', 148, -10, { size: 50, c: SGRN }); text(ctx, 'AT', 0, 70, { size: 40, c: '#fff' }); ctx.restore();
  ctx.fillStyle = 'rgba(140,180,255,0.10)'; ctx.beginPath(); ctx.moveTo(60, 690); ctx.lineTo(680, 690); ctx.lineTo(820, 1100); ctx.lineTo(-80, 1100); ctx.fill();
  card(ctx, pop(t, tChr - 0.1, 0.4), 370, 770, 560, 92, RED, () => text(ctx, 'CHRISTMAS NIGHT', 0, 19, { size: 54, c: '#fff' }), 0.02);
  card(ctx, pop(t, tEight - 0.1, 0.4), 870, 790, 250, 250, CREAM, () => { ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, -20, 72, 0, 7); ctx.stroke(); const m = -Math.PI / 2 + Math.PI / 2, h = -Math.PI / 2 + (8.25 / 12) * 2 * Math.PI; ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(Math.cos(m) * 58, -20 + Math.sin(m) * 58); ctx.moveTo(0, -20); ctx.lineTo(Math.cos(h) * 38, -20 + Math.sin(h) * 38); ctx.stroke(); text(ctx, '8:15 PM ET', 0, 100, { size: 42, c: INK }); }, -0.03);
  const pass = ss(clamp((Math.sin(t * 1.6) + 1) / 2, 0, 1));
  fig(ctx, { x: 250, y: 1310, s: 1.0, seed: 801, t, mood: 'grin', look: 1, arms: [[40, 20], [70 + pass * 30, 70]], c: RBLUE, headFill: '#e3b48c', lw: 7 });
  fig(ctx, { x: 520, y: 1310, s: 1.0, seed: 802, t, mood: 'happy', look: t % 3 < 1.5 ? -1 : 1, arms: [[-70, -50], [70, 50]], c: '#6b5a7a', headFill: '#c58c62', lw: 7 });
  fig(ctx, { x: 790, y: 1310, s: 1.0, seed: 803, t, mood: 'smug', look: -1, arms: [[-80 - (1 - pass) * 30, -70], [-30, -20]], c: SNAVY, headFill: '#8e5d3e', lw: 7 });
  ctx.fillStyle = '#5b2f3c'; ctx.beginPath(); ctx.roundRect(90, 1250, 900, 150, 40); ctx.fill(); ctx.fillStyle = '#6e3a48'; ctx.beginPath(); ctx.roundRect(60, 1190, 120, 210, 30); ctx.roundRect(900, 1190, 120, 210, 30); ctx.fill();
  const bx = lerp(330, 710, pass); ctx.fillStyle = RED; ctx.beginPath(); ctx.ellipse(bx, 1185, 70, 26, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#fff6d8'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(bx - 48 + i * 16, 1165 - (i % 2) * 10, 13, 0, 7); ctx.fill(); }
  ctx.restore(); title(ctx, 'RAMS AT SEAHAWKS', 0, t, SNAVY); }
// 1: Seattle rain at night; a present unwraps to show 1ST CHRISTMAS GAME; a plain gold cup rises behind a CHAMPIONS ribbon; a fan
// under an umbrella jumps
function s1(ctx, t) { clip(ctx); panel(ctx, '#35465e', '#1d2838');
  ctx.strokeStyle = 'rgba(200,220,255,0.35)'; ctx.lineWidth = 3; for (let i = 0; i < 70; i++) { const x = (i * 97) % 1100, y = ((i * 173 + t * 900) % 1500) - 60; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 40); ctx.stroke(); }
  ctx.fillStyle = '#26303f'; ctx.fillRect(0, 1180, 1080, 260); for (let i = 0; i < 4; i++) { const k = ((t * 0.8 + i * 0.25) % 1); ctx.strokeStyle = `rgba(200,220,255,${0.5 * (1 - k)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(180 + i * 240, 1290, 20 + k * 70, 6 + k * 18, 0, 0, 7); ctx.stroke(); }
  const kg = pop(t, tFirst - 0.15, 0.45), open = ramp(t, tFirst + 0.1, 0.5);
  if (kg > 0) { ctx.save(); ctx.translate(270, 700); ctx.scale(kg * 0.9, kg * 0.9); ctx.fillStyle = SGRN; ctx.fillRect(-180, -100, 360, 260); ctx.fillStyle = SNAVY; ctx.fillRect(-24, -100, 48, 260);
    ctx.save(); ctx.translate(-190, -100); ctx.translate(0, -open * 60); ctx.rotate(-open * 0.5); ctx.fillStyle = '#5aa83c'; ctx.fillRect(0, -50, 380, 50); ctx.fillStyle = SNAVY; ctx.fillRect(166, -50, 48, 50); ctx.restore();
    if (open > 0) { ctx.globalAlpha = open; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-210, -330 + (1 - open) * 120, 420, 190, 24); ctx.fill(); text(ctx, '1ST', 0, -250 + (1 - open) * 120, { size: 70, c: SNAVY }); text(ctx, 'CHRISTMAS GAME', 0, -180 + (1 - open) * 120, { size: 40, c: SNAVY }); ctx.globalAlpha = 1; } ctx.restore(); }
  const kc = ramp(t, tSup - 0.25, 0.7); if (kc > 0) { ctx.save(); ctx.translate(780, 900 - kc * 160); ctx.globalAlpha = clamp(kc * 1.5, 0, 1);
    ctx.fillStyle = 'rgba(255,220,120,0.18)'; ctx.beginPath(); ctx.arc(0, -60, 210 + Math.sin(t * 5) * 8, 0, 7); ctx.fill();
    ctx.fillStyle = '#e8b93a'; ctx.beginPath(); ctx.moveTo(-110, -200); ctx.lineTo(110, -200); ctx.quadraticCurveTo(100, -40, 0, -10); ctx.quadraticCurveTo(-100, -40, -110, -200); ctx.fill();
    ctx.strokeStyle = '#e8b93a'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(-120, -150, 36, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke(); ctx.beginPath(); ctx.arc(120, -150, 36, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
    ctx.fillStyle = '#c99a22'; ctx.fillRect(-18, -12, 36, 70); ctx.fillRect(-80, 56, 160, 34); ctx.fillStyle = SNAVY; ctx.beginPath(); ctx.roundRect(-190, 110, 380, 80, 18); ctx.fill(); text(ctx, 'CHAMPIONS', 0, 166, { size: 50, c: SGRN }); ctx.restore(); }
  const jump = Math.abs(Math.sin(t * 5)) * (t > tSup ? 40 : 6);
  fig(ctx, { x: 600, y: 1250 - jump, s: 0.95, seed: 811, t, mood: t > tSup ? 'grin' : 'happy', look: 1, arms: [[-120, -150], [-30, 40]], c: SNAVY, headFill: '#d9a57d', lw: 7 });
  ctx.save(); ctx.translate(540, 1010 - jump); ctx.fillStyle = SGRN; ctx.beginPath(); ctx.arc(0, 0, 130, Math.PI, 0); ctx.fill(); ctx.strokeStyle = '#222'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 120); ctx.stroke(); ctx.restore();
  ctx.restore(); title(ctx, t < tSup - 0.2 ? "SEATTLE'S FIRST" : 'SUPER BOWL CHAMPS', S(1), t, SNAVY); }
// 2: a dot-matrix scoreboard: NFC CHAMPIONSHIP; SEA 31 and LA 27 count up; a ticket stamped SUPER BOWL slides in; one fan cheers, one slumps
function s2(ctx, t) { clip(ctx); panel(ctx, '#141821', '#0a0d13');
  ctx.fillStyle = '#05070b'; ctx.beginPath(); ctx.roundRect(70, 230, 940, 560, 26); ctx.fill(); ctx.fillStyle = 'rgba(255,178,62,0.06)'; for (let y = 250; y < 780; y += 16) for (let x = 90; x < 1000; x += 16) ctx.fillRect(x, y, 6, 6);
  const kh = ramp(t, tJan - 0.1, 0.4); if (kh > 0) { ctx.globalAlpha = kh; text(ctx, 'NFC CHAMPIONSHIP', 540, 320, { size: 56, c: LED }); ctx.globalAlpha = 1; }
  const n31 = Math.round(lerp(0, 31, ramp(t, t31 - 0.2, 0.6))), n27 = Math.round(lerp(0, 27, ramp(t, t27 - 0.2, 0.6)));
  text(ctx, 'SEA', 300, 450, { size: 70, c: SGRN }); text(ctx, 'LA', 780, 450, { size: 70, c: RGOLD }); text(ctx, String(n31), 300, 660, { size: 200, c: t > t31 ? '#fff' : '#777' }); text(ctx, String(n27), 780, 660, { size: 200, c: t > t27 ? '#fff' : '#777' });
  ctx.fillStyle = '#333'; ctx.fillRect(536, 400, 8, 320);
  const kk = ramp(t, tReach - 0.25, 0.5); if (kk > 0) { ctx.save(); ctx.translate(lerp(1300, 540, ss(kk)), 900); ctx.rotate(-0.05); ctx.fillStyle = CREAM; ctx.beginPath(); ctx.roundRect(-300, -70, 600, 140, 18); ctx.fill(); ctx.fillStyle = '#141821'; ctx.beginPath(); ctx.arc(-300, 0, 26, 0, 7); ctx.arc(300, 0, 26, 0, 7); ctx.fill();
    ctx.setLineDash([10, 10]); ctx.strokeStyle = '#999'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-180, -60); ctx.lineTo(-180, 60); ctx.stroke(); ctx.setLineDash([]); text(ctx, 'ADMIT', -240, 14, { size: 28, c: '#666' }); text(ctx, 'SUPER BOWL', 60, 22, { size: 64, c: RED }); ctx.restore(); }
  const cheer = t > t31 ? Math.abs(Math.sin(t * 6)) * 30 : 0;
  fig(ctx, { x: 300, y: 1330 - cheer, s: 1.0, seed: 821, t, mood: t > t31 ? 'grin' : 'worried', look: 1, arms: [[-140, -160], [140, 160]], c: SNAVY, headFill: '#e0b088', lw: 7 });
  fig(ctx, { x: 780, y: 1330, s: 1.0, seed: 822, t, mood: t > t27 + 0.4 ? 'sad' : 'worried', look: -1, tilt: t > t27 + 0.4 ? 14 : 0, arms: [[-30, -60], [30, 60]], c: RBLUE, headFill: '#b7805a', lw: 7 });
  ctx.restore(); title(ctx, 'LAST JANUARY', S(2), t, SNAVY); }
// 3: top-down turf with yard lines; the plays are painted arrows that clear one by one; a REMATCH card; a Rams coach with a clipboard
function s3(ctx, t) { clip(ctx); panel(ctx, TURF, TURF2); for (let i = 0; i < 9; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)'; ctx.fillRect(0, 180 + i * 140, 1080, 140); }
  ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 5; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(40, 180 + i * 140); ctx.lineTo(1040, 180 + i * 140); ctx.stroke(); for (let j = 0; j < 20; j++) { ctx.beginPath(); ctx.moveTo(60 + j * 50, 250 + i * 140); ctx.lineTo(60 + j * 50, 262 + i * 140); ctx.stroke(); } }
  const prog = ramp(t, S(3) - 0.2, 0.7), next = ORD.find(id => !(gone[id] != null && t >= gone[id]));
  for (const a of B.arrows) { let pts = a.points; const fl = gone[a.id] != null && t >= gone[a.id]; if (fl) { pts = snake(a, (t - gone[a.id]) * 0.9); if (pts.length < 2) continue; }
    const hot = fl || (a.id === next && t > tPath - 0.3); const col = hot ? RGOLD : '#ffffff'; strokePath(ctx, pts.map(P), { w: hot ? 13 : 9, c: col, seed: 910 + a.id, amp: 0.4, prog });
    if (prog > 0.98) { const h = P(pts.at(-1)), q = P(pts.at(-2)), an = Math.atan2(h[1] - q[1], h[0] - q[0]); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(an); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-26, -20); ctx.lineTo(10, 0); ctx.lineTo(-26, 20); ctx.fill(); ctx.restore(); } }
  card(ctx, pop(t, tRev - 0.15, 0.4) * (t < tPath + 0.2 ? 1 : 1 - ramp(t, tPath + 0.2, 0.3)), 540, 330, 520, 110, RBLUE, () => text(ctx, 'REMATCH', 0, 28, { size: 80, c: RGOLD }), -0.03);
  const done = ORD.filter(id => gone[id] != null && t >= gone[id]).length; ctx.fillStyle = 'rgba(10,14,20,0.85)'; ctx.beginPath(); ctx.roundRect(290, 1270, 500, 84, 20); ctx.fill(); text(ctx, `PLAYS ${done}/${ORD.length}`, 540, 1327, { size: 46, c: done === ORD.length ? RGOLD : '#fff' });
  const pt = t > tPath ? Math.sin(t * 6) * 8 : 0; fig(ctx, { x: 95, y: 1250, s: 0.72, seed: 831, t, mood: t > tPath + 1 ? 'grin' : 'angry', look: 1, arms: [[100 + pt, 110], [40, 60]], c: RBLUE, headFill: '#e0b088', lw: 6 });
  ctx.fillStyle = '#f2f2f2'; ctx.save(); ctx.translate(140, 1130); ctx.rotate(0.2); ctx.fillRect(-28, -36, 56, 72); ctx.fillStyle = WOOD; ctx.fillRect(-14, -42, 28, 10); ctx.restore();
  ctx.restore(); title(ctx, t < tPath ? 'THE REMATCH' : 'ONE PLAY AT A TIME', S(3), t, RBLUE); }
function s4(ctx, t) { panel(ctx, SNAVY, '#061226'); ctx.fillStyle = 'rgba(108,192,74,0.08)'; for (let i = 0; i < 8; i++) ctx.fillRect(0, 200 + i * 160, 1080, 6); ball(ctx, 120, 1330, 1.3, -0.5);
  ctx.fillStyle = 'rgba(255,255,255,0.93)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'SAME RULE. REAL GAME.', 540, 238, { size: 58, c: INK });
  ctx.fillStyle = '#05080f'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CLEAR IT BEFORE 8:15 PM ET', SNAVY, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
