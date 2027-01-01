// Arrow Path trend story, 6 Jan 2027 (posts Tue 5 Jan 7 PM ET): Minnesota Timberwolves at Houston Rockets, NBA, Tue 5 Jan 8 PM ET on NBC and Peacock
// (NBC Sports 2026-27 schedule release). ESPN game page (read 1 Jan 21:20Z): Houston 22-11, 14-3 at home, three-game losing streak; Minnesota 22-13;
// Minnesota won the first meeting in Houston 117-107 on 5 Nov. ESPN power rankings 30 Dec: Rockets lead the NBA in offense; Wolves third-ranked defense.
// Team names in words only: plain team colors, no logos, marks, mascots, uniform designs, numbers, likenesses or footage. No arena drawn.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, pop, ramp, ss, lerp, clamp } = R;
const INK = '#22252b', MNV = '#0c2340', MBL = '#236192', MGR = '#78be20', HRD = '#ce1141', HSV = '#c4ced4', PAP = '#f3ead6';
const tTue = at(0, 'Tuesday'), tEig = at(0, 'eight'), tNBC = at(0, 'NBC');
const tTw = at(1, 'twenty'), tFour = at(1, 'fourteen'), tHome = at(1, 'home'), tLost = at(1, 'lost'), tStr = at(1, 'straight');
const tMin = at(2, 'twenty'), tWon = at(2, 'won'), tHun = at(2, 'hundred');
const tWol = at(3, 'Wolves'), tOff = at(3, 'offense'), tDef = at(3, 'defense'), tTop = at(3, 'top');
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: S(0) + 0.2, file: 'swish-1.wav', vol: 0.4 }, { t: tEig, file: 'click_002.ogg', vol: 0.5 }, { t: tLost, file: 'drop_002.ogg', vol: 0.4 },
  { t: tStr, file: 'drop_002.ogg', vol: 0.35 }, { t: tWon - 0.1, file: 'click_002.ogg', vol: 0.5 }, { t: tHun + 0.3, file: 'bubble_01.ogg', vol: 0.45 },
  { t: tWol, file: 'impactBell_heavy_001.ogg', vol: 0.18 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function panel(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function clip(ctx) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.clip(); }
function title(ctx, s, t0, t, col = INK, bg = 'rgba(255,255,255,0.93)') { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 20 ? 52 : 72, c: col, dur: 0.4 }); }
function card(ctx, k, x, y, w, h, bg, fn, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill(); fn(); ctx.restore(); }
function ball(ctx, x, y, r) { ctx.fillStyle = '#e8772e'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.strokeStyle = '#3a1e0e'; ctx.lineWidth = r * 0.1; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.moveTo(x - r, y); ctx.lineTo(x + r, y); ctx.moveTo(x, y - r); ctx.lineTo(x, y + r); ctx.stroke(); }
// 0: split sky: left a cold pine forest under a green aurora, right a warm orange evening with a toy rocket on a pad; a traveler in a navy-green scarf walks from the cold side to the warm side with a suitcase; TUESDAY NIGHT, 8 PM ET, NBC cards
function s0(ctx, t) { clip(ctx);
  let g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, '#07142a'); g.addColorStop(1, '#1d3b5c'); ctx.fillStyle = g; ctx.fillRect(0, 0, 540, 1440);
  g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, '#f08a4b'); g.addColorStop(1, '#f7c978'); ctx.fillStyle = g; ctx.fillRect(540, 0, 540, 1440);
  for (let k = 0; k < 3; k++) { ctx.strokeStyle = `rgba(120,190,32,${0.35 - k * 0.1})`; ctx.lineWidth = 40 - k * 10; ctx.beginPath(); for (let x = 0; x <= 540; x += 20) { const y = 330 + k * 50 + Math.sin(x / 70 + t * 1.2 + k) * 40; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
  ctx.fillStyle = '#0a2a1e'; for (let i = 0; i < 7; i++) { const x = 20 + i * 78; ctx.beginPath(); ctx.moveTo(x, 1000); ctx.lineTo(x + 38, 760 - (i % 2) * 60); ctx.lineTo(x + 76, 1000); ctx.fill(); }
  ctx.fillStyle = '#e9f1f7'; ctx.fillRect(0, 1000, 540, 440); ctx.fillStyle = '#d9a35e'; ctx.fillRect(540, 1000, 540, 440);
  ctx.fillStyle = '#8a8f96'; ctx.fillRect(840, 940, 160, 60); ctx.fillRect(860, 640, 16, 300);
  const lift = ss(ramp(t, tEig - 0.3, 1.4)) * 380; ctx.save(); ctx.translate(920, 880 - lift);
  ctx.fillStyle = HSV; ctx.beginPath(); ctx.moveTo(0, -200); ctx.quadraticCurveTo(50, -120, 45, 40); ctx.lineTo(-45, 40); ctx.quadraticCurveTo(-50, -120, 0, -200); ctx.fill(); ctx.fillStyle = HRD; ctx.beginPath(); ctx.arc(0, -90, 22, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-45, -10); ctx.lineTo(-80, 60); ctx.lineTo(-45, 40); ctx.fill(); ctx.beginPath(); ctx.moveTo(45, -10); ctx.lineTo(80, 60); ctx.lineTo(45, 40); ctx.fill();
  if (lift > 2) { ctx.fillStyle = '#ffd34d'; ctx.beginPath(); ctx.moveTo(-28, 40); ctx.lineTo(0, 130 + Math.sin(t * 30) * 20); ctx.lineTo(28, 40); ctx.fill(); } ctx.restore();
  const w = ramp(t, S(0) + 0.3, Math.max(2, tNBC - S(0))), wx = lerp(140, 640, w), st = Math.sin(t * 9) * 30;
  fig(ctx, { x: wx, y: 1240, s: 1.0, seed: 1801, t, mood: w > 0.55 ? 'grin' : 'smile', look: 1, legs: [[st, -10], [-st, 0]], arms: [[50, -20], [-40, -20 + st]], c: MNV, headFill: '#e3b48c', lw: 7 });
  ctx.fillStyle = MGR; ctx.fillRect(wx - 34, 1240 - 190, 68, 16); ctx.fillStyle = '#6b4a2c'; ctx.fillRect(wx + 40, 1120, 80, 70);
  card(ctx, pop(t, tTue - 0.1, 0.4), 300, 560, 480, 100, '#fff', () => text(ctx, 'TUESDAY NIGHT', 0, 20, { size: 56, c: MNV }), -0.03);
  card(ctx, pop(t, tEig - 0.1, 0.4), 760, 330, 280, 100, HRD, () => text(ctx, '8 PM ET', 0, 20, { size: 60, c: '#fff' }), 0.03);
  card(ctx, pop(t, tEig + 0.4, 0.4), 760, 450, 180, 80, '#fff', () => text(ctx, 'NBC', 0, 16, { size: 48, c: INK }), -0.02);
  ctx.restore(); title(ctx, 'TIMBERWOLVES AT ROCKETS', 0, t, MNV); }
// 1: a red figure rides a glass elevator; the floor display reads 22-11 and a HOME 14-3 doormat sits by the door, then the car drops three floors, an L lighting on each one
function s1(ctx, t) { clip(ctx); panel(ctx, '#2b2f36', '#4a505a');
  ctx.strokeStyle = '#6b7280'; ctx.lineWidth = 10; ctx.strokeRect(300, 230, 480, 1120); for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(300, 230 + i * 187); ctx.lineTo(780, 230 + i * 187); ctx.stroke(); }
  const drops = [tLost, tLost + 0.5, tStr].map(x => ss(ramp(t, x - 0.1, 0.4))).reduce((a, b) => a + b, 0), cy = 330 + drops * 187;
  const L = ['L', 'L', 'L']; for (let i = 0; i < 3; i++) { const on = drops > i + 0.5; ctx.fillStyle = on ? HRD : '#3b4048'; ctx.beginPath(); ctx.roundRect(820, 560 + i * 187, 110, 110, 16); ctx.fill(); text(ctx, L[i], 875, 640 + i * 187, { size: 70, c: on ? '#fff' : '#5a606a' }); }
  ctx.fillStyle = 'rgba(200,230,255,0.25)'; ctx.fillRect(320, cy, 440, 280); ctx.strokeStyle = HSV; ctx.lineWidth = 8; ctx.strokeRect(320, cy, 440, 280);
  ctx.fillStyle = '#111'; ctx.beginPath(); ctx.roundRect(440, cy - 80, 200, 70, 12); ctx.fill(); { const dn = drops > 0.3; ctx.fillStyle = dn ? '#ff5a5a' : '#7CFC8A'; ctx.beginPath(); if (dn) { ctx.moveTo(515, cy - 62); ctx.lineTo(565, cy - 62); ctx.lineTo(540, cy - 26); } else { ctx.moveTo(515, cy - 26); ctx.lineTo(565, cy - 26); ctx.lineTo(540, cy - 62); } ctx.fill(); }
  fig(ctx, { x: 540, y: cy + 270, s: 0.9, seed: 1811, t, mood: drops > 0.5 ? 'shock' : 'happy', look: 0, arms: drops > 0.5 ? [[-70, -100], [70, -100]] : [[40, -30], [-40, -30]], c: HRD, headFill: '#9a6646', lw: 7 });
  card(ctx, pop(t, tTw - 0.1, 0.4), 160, 360, 230, 100, HRD, () => text(ctx, '22-11', 0, 22, { size: 64, c: '#fff' }), -0.04);
  card(ctx, pop(t, tHome - 0.2, 0.4), 160, 520, 240, 130, PAP, () => { text(ctx, 'HOME', 0, -14, { size: 36, c: '#6b4a2c' }); text(ctx, '14-3', 0, 44, { size: 56, c: HRD }); }, 0.03);
  card(ctx, pop(t, tStr + 0.2, 0.4), 540, 1290, 560, 100, '#fff', () => text(ctx, 'LOST 3 STRAIGHT', 0, 20, { size: 56, c: HRD }), -0.02);
  ctx.restore(); title(ctx, 'HOUSTON', S(1), t, HRD); }
// 2: a cork board; a navy-blue figure pins up an instant photo that develops from grey to a scoreboard 117-107 under a NOV 5 calendar page; 22-13 card
function s2(ctx, t) { clip(ctx); panel(ctx, '#e8e2d4', '#d4cab4'); ctx.fillStyle = '#b48a5a'; ctx.beginPath(); ctx.roundRect(90, 260, 900, 760, 18); ctx.fill(); ctx.fillStyle = '#c89c68'; ctx.fillRect(120, 290, 840, 700);
  for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(120,80,40,0.25)'; ctx.fillRect(130 + (i * 173) % 820, 300 + (i * 97) % 680, 6, 6); }
  ctx.fillStyle = '#fff'; ctx.save(); ctx.translate(290, 470); ctx.rotate(-0.06); ctx.fillRect(-110, -130, 220, 260); ctx.fillStyle = '#c0392b'; ctx.fillRect(-110, -130, 220, 70); text(ctx, 'NOV', 0, -80, { size: 44, c: '#fff' }); text(ctx, '5', 0, 70, { size: 120, c: INK }); ctx.restore();
  const pin = ss(ramp(t, tWon - 0.6, 0.6)), dev = ramp(t, tHun - 0.2, 1.4), py = lerp(1200, 560, pin);
  ctx.save(); ctx.translate(680, py); ctx.rotate(0.05); ctx.fillStyle = '#fafafa'; ctx.fillRect(-190, -200, 380, 420); ctx.fillStyle = `rgb(${lerp(140, 14, dev)},${lerp(140, 20, dev)},${lerp(140, 30, dev)})`; ctx.fillRect(-165, -175, 330, 310);
  ctx.globalAlpha = dev; text(ctx, 'MIN', -80, -100, { size: 40, c: MGR }); text(ctx, 'HOU', 80, -100, { size: 40, c: '#ff6b7d' }); text(ctx, '117', -80, 30, { size: 82, c: '#fff' }); text(ctx, '107', 80, 30, { size: 82, c: '#fff' }); ctx.globalAlpha = 1;
  text(ctx, 'FIRST MEETING', 0, 190, { size: 30, c: INK }); ctx.fillStyle = '#d43b2a'; ctx.beginPath(); ctx.arc(0, -190, 14, 0, 7); ctx.fill(); ctx.restore();
  fig(ctx, { x: 360, y: 1340, s: 1.0, seed: 1821, t, mood: dev > 0.5 ? 'grin' : 'smile', look: 1, arms: [[90, -130 + (1 - pin) * 60], [-40, -20]], c: MBL, headFill: '#e3b48c', lw: 8 }); ctx.fillStyle = MNV; ctx.beginPath(); ctx.arc(360, 1340 - 222, 40, Math.PI, 0); ctx.fill();
  card(ctx, pop(t, tMin - 0.1, 0.4), 820, 1180, 250, 100, MNV, () => text(ctx, '22-13', 0, 22, { size: 64, c: '#fff' }), 0.04);
  ctx.restore(); title(ctx, 'MINNESOTA', S(2), t, MNV); }
// 3: a red ball launcher fires basketballs across the panel; a navy-and-green wall of shields slides up and bounces them back; NO. 1 OFFENSE vs TOP 3 DEFENSE cards
function s3(ctx, t) { clip(ctx); panel(ctx, '#1b2433', '#2f3d52'); ctx.fillStyle = '#3c4a60'; ctx.fillRect(0, 1100, 1080, 340);
  ctx.fillStyle = HRD; ctx.save(); ctx.translate(150, 900); ctx.rotate(-0.15); ctx.fillRect(-40, -60, 200, 120); ctx.restore(); ctx.fillStyle = '#5a1020'; ctx.beginPath(); ctx.arc(140, 1000, 60, 0, 7); ctx.fill(); ctx.fillStyle = '#222'; ctx.fillRect(90, 1040, 100, 60);
  const wall = ss(ramp(t, tWol - 0.3, 0.6)), wy = lerp(1500, 620, wall);
  for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? MGR : MNV; ctx.beginPath(); ctx.roundRect(760, wy + i * 120, 120, 110, 18); ctx.fill(); ctx.strokeStyle = MBL; ctx.lineWidth = 6; ctx.stroke(); }
  fig(ctx, { x: 960, y: 1240, s: 0.9, seed: 1831, t, mood: wall > 0.5 ? 'smug' : 'worried', look: -1, arms: [[-80, -110], [-70, -60]], c: MNV, headFill: '#9a6646', lw: 7 });
  for (let k = 0; k < 4; k++) { const p = ((t - S(3)) * 1.1 + k * 0.25) % 1; if (t < S(3)) continue; let x = lerp(300, 740, p), y = 880 - Math.sin(p * Math.PI) * 180;
    if (wall > 0.8 && p > 0.85) { const b = (p - 0.85) / 0.15; x = 740 - b * 200; y = 880 - 60 + b * 200; } ball(ctx, x, y, 30); }
  card(ctx, pop(t, tOff - 0.2, 0.4), 280, 340, 440, 110, HRD, () => text(ctx, 'NO. 1 OFFENSE', 0, 22, { size: 56, c: '#fff' }), -0.03);
  card(ctx, pop(t, tTop - 0.2, 0.4), 780, 480, 420, 110, MGR, () => text(ctx, 'TOP 3 DEFENSE', 0, 22, { size: 54, c: MNV }), 0.03);
  ctx.restore(); title(ctx, 'OFFENSE VS DEFENSE', S(3), t, INK); }
function s4(ctx, t) { panel(ctx, MNV, '#2a0a14');
  ctx.fillStyle = 'rgba(255,255,255,0.93)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'SPOT THE FREE PATH', 540, 238, { size: 56, c: MNV });
  ctx.fillStyle = '#05080f'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CLEAR IT BEFORE 8 PM ET TIP OFF', MNV, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
