// Arrow Path trend story, 4 Jan 2027 (posts Sun 3 Jan 7 PM ET): Denver Broncos at New England Patriots, NFL Week 17 Sunday Night Football,
// Sun 3 Jan 8:20 PM ET on NBC and Peacock (patriots.com 22 Dec; NBC Sports Boston 28 Dec). Broncos 11-4, lead the AFC West by one game;
// Patriots 8-7, holding the final wild card spot after a 34-0 loss to the Jets; rematch of last January's AFC Championship Game, Patriots won 10-7.
// Team names in words only: plain team colors, no logos, marks, mascots, uniform designs, numbers, likenesses or footage. No stadium drawn.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, pop, ramp, ss, lerp, clamp } = R;
const INK = '#22252b', DOR = '#fb4f14', DNV = '#0a2343', PNV = '#0b2240', PRD = '#c60c30', PSL = '#b0b7bc';
const tSun = at(0, 'Sunday'), tEig = at(0, 'eight'), tRem = at(1, 'rematch'), tAfc = at(1, 'AFC'), tTen = at(1, 'ten');
const tEl = at(2, 'eleven'), tLead = at(2, 'leads'), tOne = at(2, 'one');
const tEi = at(3, 'eight'), tWild = at(3, 'wild'), tThir = at(3, 'thirty'), tLoss = at(3, 'loss');
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: S(0) + 0.2, file: 'drop_002.ogg', vol: 0.35 }, { t: tEig, file: 'click_002.ogg', vol: 0.5 }, { t: tRem, file: 'swish-1.wav', vol: 0.5 },
  { t: tTen + 0.3, file: 'impactBell_heavy_001.ogg', vol: 0.2 }, { t: tLead, file: 'click_002.ogg', vol: 0.45 }, { t: tWild, file: 'drop_002.ogg', vol: 0.4 },
  { t: tThir, file: 'bubble_01.ogg', vol: 0.4 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function panel(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function clip(ctx) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.clip(); }
function title(ctx, s, t0, t, col = INK, bg = 'rgba(255,255,255,0.93)') { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 20 ? 56 : 72, c: col, dur: 0.4 }); }
function card(ctx, k, x, y, w, h, bg, fn, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill(); fn(); ctx.restore(); }
function snow(ctx, t, n = 70, a = 0.85) { ctx.fillStyle = `rgba(255,255,255,${a})`; for (let i = 0; i < n; i++) { const x = ((i * 137) % 1080 + Math.sin(t * 1.3 + i) * 22 + 1080) % 1080, y = ((i * 211) % 1440 + t * (60 + (i % 5) * 18)) % 1440; ctx.beginPath(); ctx.arc(x, y, 3 + (i % 3) * 2, 0, 7); ctx.fill(); } }
function scarf(ctx, x, y, c1, c2, t) { ctx.fillStyle = c1; ctx.fillRect(x - 26, y, 52, 14); ctx.fillStyle = c2; ctx.save(); ctx.translate(x + 14, y + 10); ctx.rotate(0.3 + Math.sin(t * 6) * 0.15); ctx.fillRect(0, 0, 14, 60); ctx.restore(); }
// 0: a snowy small-town street at night; snow falls past warm lamp posts; two fans walk side by side, one in an orange scarf, one in navy and red; SUNDAY NIGHT and 8:20 PM ET cards
function s0(ctx, t) { clip(ctx); panel(ctx, '#0d1a33', '#2a3f66');
  for (let i = 0; i < 5; i++) { const x = 40 + i * 220, h = 260 + (i * 97) % 180; ctx.fillStyle = '#1b2440'; ctx.fillRect(x, 1000 - h, 190, h); ctx.fillStyle = '#ffd98a'; for (let w = 0; w < 4; w++) if ((i + w) % 3) ctx.fillRect(x + 25 + (w % 2) * 85, 1000 - h + 40 + Math.floor(w / 2) * 90, 50, 55);
    ctx.fillStyle = '#f2f5fa'; ctx.beginPath(); ctx.moveTo(x - 10, 1000 - h); ctx.lineTo(x + 95, 1000 - h - 50); ctx.lineTo(x + 200, 1000 - h); ctx.fill(); }
  ctx.fillStyle = '#e9eef6'; ctx.fillRect(0, 1000, 1080, 440); ctx.fillStyle = '#c9d3e3'; ctx.fillRect(0, 1000, 1080, 30);
  for (const x of [170, 910]) { ctx.fillStyle = '#2b2f38'; ctx.fillRect(x - 7, 700, 14, 330); const g = ctx.createRadialGradient(x, 690, 5, x, 690, 200); g.addColorStop(0, 'rgba(255,220,140,0.55)'); g.addColorStop(1, 'rgba(255,220,140,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, 690, 200, 0, 7); ctx.fill(); ctx.fillStyle = '#ffe2a0'; ctx.beginPath(); ctx.arc(x, 690, 22, 0, 7); ctx.fill(); }
  const wx = lerp(330, 470, ramp(t, 0, 7)), st = Math.sin(t * 6) * 30;
  fig(ctx, { x: wx, y: 1290, s: 0.95, seed: 1601, t, mood: 'grin', look: 1, legs: [[-st, 0], [st, 0]], arms: [[-40, 30], [70, -20]], c: '#3a3d44', headFill: '#e3b48c', lw: 7 }); scarf(ctx, wx, 1290 - 205, DOR, DOR, t);
  fig(ctx, { x: wx + 200, y: 1290, s: 0.95, seed: 1602, t, mood: 'smile', look: -1, legs: [[st, 0], [-st, 0]], arms: [[-70, -20], [40, 30]], c: '#3a3d44', headFill: '#9a6646', lw: 7 }); scarf(ctx, wx + 200, 1290 - 205, PNV, PRD, t);
  snow(ctx, t); card(ctx, pop(t, tSun - 0.1, 0.4), 360, 320, 560, 100, '#fff', () => text(ctx, 'SUNDAY NIGHT', 0, 22, { size: 60, c: PNV }), -0.02);
  card(ctx, pop(t, tEig - 0.1, 0.4), 760, 460, 300, 100, DOR, () => text(ctx, '8:20 PM ET', 0, 18, { size: 56, c: '#fff' }), 0.03);
  ctx.restore(); title(ctx, 'BRONCOS AT PATRIOTS', 0, t, PNV); }
// 1: an old film projector throws a flickering picture onto a screen; it rewinds with lines, then shows a cold, sleety scoreboard at 10-7 under an AFC TITLE GAME banner; LAST JANUARY and REMATCH cards
function s1(ctx, t) { clip(ctx); panel(ctx, '#151619', '#24262c'); const rw = t < tAfc - 0.1, fl = 0.85 + Math.sin(t * 40) * 0.05;
  ctx.fillStyle = 'rgba(255,245,210,0.08)'; ctx.beginPath(); ctx.moveTo(540, 1260); ctx.lineTo(120, 300); ctx.lineTo(960, 300); ctx.fill();
  ctx.fillStyle = `rgba(222,228,236,${fl})`; ctx.fillRect(120, 280, 840, 560);
  ctx.save(); ctx.beginPath(); ctx.rect(120, 280, 840, 560); ctx.clip();
  if (rw) { for (let i = 0; i < 12; i++) { ctx.fillStyle = 'rgba(40,40,50,0.35)'; ctx.fillRect(120, 280 + ((i * 60 + t * 900) % 560), 840, 12); } text(ctx, '◀◀', 540, 600, { size: 120, c: 'rgba(30,30,40,0.7)' }); }
  else { ctx.fillStyle = '#9fb0c4'; ctx.fillRect(120, 280, 840, 560); ctx.fillStyle = '#4f7a52'; ctx.fillRect(120, 700, 840, 140); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3; for (let i = 0; i < 40; i++) { const x = 120 + (i * 97 + t * 300) % 840, y = 280 + (i * 53 + t * 700) % 560; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 26); ctx.stroke(); }
    ctx.fillStyle = 'rgba(14,16,20,0.92)'; ctx.beginPath(); ctx.roundRect(230, 400, 620, 250, 24); ctx.fill(); const ks = ramp(t, tTen - 0.9, 0.8);
    text(ctx, 'PATRIOTS', 390, 460, { size: 36, c: '#ff8a9c' }); text(ctx, 'BRONCOS', 690, 460, { size: 36, c: '#ffa070' });
    text(ctx, String(Math.round(ks * 10)), 390, 590, { size: 110, c: '#fff' }); text(ctx, String(Math.round(ks * 7)), 690, 590, { size: 110, c: '#fff' }); }
  ctx.restore(); ctx.strokeStyle = '#555'; ctx.lineWidth = 10; ctx.strokeRect(120, 280, 840, 560);
  ctx.fillStyle = '#3c3f46'; ctx.beginPath(); ctx.roundRect(440, 1180, 200, 130, 18); ctx.fill(); for (const [x, y] of [[490, 1150], [600, 1150]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(t * (rw ? -8 : 3)); ctx.fillStyle = '#2a2c31'; ctx.beginPath(); ctx.arc(0, 0, 60, 0, 7); ctx.fill(); ctx.fillStyle = '#5a5e66'; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(Math.cos(k * 2.1) * 30, Math.sin(k * 2.1) * 30, 13, 0, 7); ctx.fill(); } ctx.restore(); }
  ctx.fillStyle = '#ffeebb'; ctx.beginPath(); ctx.arc(540, 1260, 18, 0, 7); ctx.fill();
  card(ctx, pop(t, tRem - 0.1, 0.4), 260, 960, 340, 100, PRD, () => text(ctx, 'REMATCH', 0, 22, { size: 62, c: '#fff' }), -0.04);
  card(ctx, pop(t, tAfc - 0.1, 0.4), 760, 990, 420, 90, '#fff', () => text(ctx, 'AFC TITLE GAME', 0, 18, { size: 48, c: PNV }), 0.04);
  ctx.restore(); title(ctx, 'LAST JANUARY', S(1), t, PRD); }
// 2: a snowy mountain range; an orange climber plants a flag on the top peak marked AFC WEST while a pack of climbers sits one ledge lower; 11-4 and +1 GAME cards
function s2(ctx, t) { clip(ctx); panel(ctx, '#8ec5ea', '#dff0fa'); ctx.save(); ctx.translate(-420, -300); ctx.scale(1.6, 1.6);
  ctx.fillStyle = '#7c8aa3'; ctx.beginPath(); ctx.moveTo(0, 1200); ctx.lineTo(220, 760); ctx.lineTo(420, 1000); ctx.lineTo(640, 560); ctx.lineTo(860, 980); ctx.lineTo(1080, 820); ctx.lineTo(1080, 1440); ctx.lineTo(0, 1440); ctx.fill();
  ctx.fillStyle = '#f4f7fb'; ctx.beginPath(); ctx.moveTo(640, 560); ctx.lineTo(560, 715); ctx.lineTo(610, 690); ctx.lineTo(650, 730); ctx.lineTo(720, 715); ctx.fill(); ctx.beginPath(); ctx.moveTo(220, 760); ctx.lineTo(170, 860); ctx.lineTo(240, 840); ctx.lineTo(290, 845); ctx.fill();
  ctx.fillStyle = '#5f6d86'; ctx.fillRect(520, 820, 260, 18); ctx.fillStyle = '#eef3f9'; ctx.fillRect(520, 812, 260, 10);
  const up = ss(ramp(t, S(2) - 0.1, Math.max(1, tLead - S(2)))), cy = lerp(820, 565, up), cx = lerp(560, 640, up);
  fig(ctx, { x: cx, y: cy, s: 0.6, seed: 1621, t, mood: up >= 1 ? 'grin' : 'happy', look: 1, arms: [[-40, -20], [up >= 1 ? 50 : 40, up >= 1 ? -90 : -60]], c: DOR, headFill: '#e3b48c', lw: 5 });
  const fp = pop(t, tLead, 0.4); if (fp > 0) { ctx.strokeStyle = '#4a3a2a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(668, 565); ctx.lineTo(668, 565 - 150 * fp); ctx.stroke(); ctx.fillStyle = DOR; ctx.beginPath(); ctx.moveTo(668, 565 - 150 * fp); ctx.lineTo(668 + 150 * fp, 565 - 120 * fp); ctx.lineTo(668, 565 - 90 * fp); ctx.fill(); if (fp > 0.9) text(ctx, 'AFC WEST', 735, 448, { size: 22, c: '#fff' }); }
  const cols = ['#e31837', '#0080c6', '#a5acaf']; for (let i = 0; i < 3; i++) fig(ctx, { x: 600 + i * 70, y: 812, s: 0.5, seed: 1631 + i, t, mood: 'worried', look: -1, arms: [[-30, -60], [30, -60]], c: cols[i], headFill: i % 2 ? '#9a6646' : '#e3b48c', lw: 4 }); ctx.restore();
  card(ctx, pop(t, tEl - 0.1, 0.4), 230, 360, 260, 110, DOR, () => text(ctx, '11-4', 0, 26, { size: 76, c: '#fff' }), -0.04);
  card(ctx, pop(t, tOne - 0.05, 0.4), 250, 520, 300, 100, DNV, () => text(ctx, '+1 GAME', 0, 22, { size: 60, c: '#fff' }), 0.04);
  ctx.restore(); title(ctx, 'ON TOP OF THE WEST', S(2), t, DOR); }
// 3: a row of seven playoff seats under a PLAYOFF SEATS sign; a navy-and-red fan perches on the very last seat edge, wobbling, while a dark rain cloud marked 34-0 drifts over and soaks him; 8-7 and LAST WILD CARD cards
function s3(ctx, t) { clip(ctx); panel(ctx, '#d9dee6', '#aeb7c4'); ctx.fillStyle = '#8a929e'; ctx.fillRect(0, 1250, 1080, 190);
  ctx.fillStyle = PNV; ctx.beginPath(); ctx.roundRect(240, 300, 600, 90, 20); ctx.fill(); text(ctx, 'PLAYOFF SPOTS', 540, 362, { size: 50, c: '#fff' });
  for (let i = 0; i < 7; i++) { const x = 90 + i * 135, last = i === 6; ctx.fillStyle = last ? '#e6b800' : '#596273'; ctx.beginPath(); ctx.roundRect(x, 1080, 110, 30, 8); ctx.fill(); ctx.fillRect(x, 980, 16, 110); ctx.fillStyle = '#3a404c'; ctx.fillRect(x + 10, 1110, 12, 140); ctx.fillRect(x + 88, 1110, 12, 140);
    if (!last) fig(ctx, { x: x + 55, y: 1220, s: 0.55, seed: 1641 + i, t, mood: 'smile', look: 1, arms: [[-30, 10], [30, 10]], c: ['#e31837', '#fb4f14', '#0080c6', '#203731', '#5a2d82', '#00338d'][i], headFill: i % 2 ? '#9a6646' : '#e3b48c', lw: 4 }); }
  const wob = Math.sin(t * 7) * 0.12, lx = 90 + 6 * 135 + 80; ctx.save(); ctx.translate(lx, 1100); ctx.rotate(wob); fig(ctx, { x: 0, y: 120, s: 0.6, seed: 1650, t, mood: t > tThir ? 'shock' : 'worried', look: -1, arms: [[-60, -30], [50, -70]], c: PNV, headFill: '#e3b48c', lw: 5 }); ctx.fillStyle = PRD; ctx.fillRect(-18, -30, 36, 10); ctx.restore();
  const cl = ss(ramp(t, tThir - 0.5, 0.8)), cxx = lerp(1300, lx - 80, cl); ctx.fillStyle = '#41464f'; for (const [dx, dy, r] of [[-70, 10, 60], [0, -20, 80], [80, 10, 60]]) { ctx.beginPath(); ctx.arc(cxx + dx, 620 + dy, r, 0, 7); ctx.fill(); }
  if (cl > 0.3) text(ctx, '34-0', cxx, 640, { size: 56, c: '#fff' });
  if (cl >= 1) { ctx.strokeStyle = 'rgba(120,160,220,0.8)'; ctx.lineWidth = 4; for (let i = 0; i < 16; i++) { const x = lx - 150 + (i * 15), y = 700 + ((i * 47 + t * 600) % 280); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 24); ctx.stroke(); } }
  card(ctx, pop(t, tEi - 0.1, 0.4), 200, 520, 230, 100, PNV, () => text(ctx, '8-7', 0, 24, { size: 72, c: '#fff' }), -0.05);
  card(ctx, pop(t, tWild - 0.1, 0.4), 340, 680, 460, 90, PRD, () => text(ctx, 'LAST WILD CARD', 0, 18, { size: 50, c: '#fff' }), 0.03);
  ctx.restore(); title(ctx, 'HANGING ON', S(3), t, PRD); }
function s4(ctx, t) { panel(ctx, PNV, '#3a1a12'); snow(ctx, t, 40, 0.4);
  ctx.fillStyle = 'rgba(255,255,255,0.93)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'FIND THE FREE ONE', 540, 238, { size: 58, c: DOR });
  ctx.fillStyle = '#05080f'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CLEAR IT BEFORE 8:20 PM ET', DOR, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
