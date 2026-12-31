// Arrow Path trend story, 5 Jan 2027 (posts Mon 4 Jan 7 PM ET): Houston Texans at Green Bay Packers, NFL Week 17 Monday Night Football,
// Mon 4 Jan 8:15 PM ET on ESPN/ABC (ClutchPoints 29 Dec; packers.com 29 Dec: first MNF game in team history in January).
// Packers 8-7, wild-card hopes fading after a 21-19 loss to Chicago on Christmas; Texans 6-9, out of the playoffs, beat Philadelphia 17-13 on Christmas Eve.
// Team names in words only: plain team colors, no logos, marks, mascots, uniform designs, numbers, likenesses or footage. No stadium drawn.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, pop, ramp, ss, lerp, clamp } = R;
const INK = '#22252b', GBG = '#203731', GBY = '#ffb612', HNV = '#03202f', HRD = '#a71930', PAP = '#f3ead6';
const tMon = at(0, 'Monday'), tEig = at(0, 'eight'), tFirst = at(1, 'first'), tJan = at(1, 'January'), tHist = at(1, 'history');
const tEi = at(2, 'eight'), tFad = at(2, 'fading'), tTw = at(2, 'twenty'), tXm = at(2, 'Christmas');
const tSix = at(3, 'six'), tOut = at(3, 'out'), tBeat = at(3, 'beat'), tSev = at(3, 'seventeen');
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: S(0) + 0.2, file: 'drop_002.ogg', vol: 0.35 }, { t: tEig, file: 'click_002.ogg', vol: 0.5 }, { t: tJan, file: 'swish-1.wav', vol: 0.5 },
  { t: tJan + 1.0, file: 'impactBell_heavy_001.ogg', vol: 0.2 }, { t: tTw, file: 'click_002.ogg', vol: 0.45 }, { t: tOut, file: 'drop_002.ogg', vol: 0.4 },
  { t: tSev - 0.1, file: 'bubble_01.ogg', vol: 0.45 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function panel(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function clip(ctx) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.clip(); }
function title(ctx, s, t0, t, col = INK, bg = 'rgba(255,255,255,0.93)') { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 20 ? 56 : 72, c: col, dur: 0.4 }); }
function card(ctx, k, x, y, w, h, bg, fn, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill(); fn(); ctx.restore(); }
// 0: a frozen lake at dusk with a little red ice-fishing hut; two friends sit on buckets by a hole, one in green and gold, one in navy and red; a lantern glows; MONDAY NIGHT and 8:15 PM ET cards
function s0(ctx, t) { clip(ctx); const dk = ss(ramp(t, S(0), Math.max(1.5, tEig - S(0) + 0.6))); panel(ctx, '#f4b183', '#c9d9ec'); ctx.globalAlpha = dk; panel(ctx, '#151d3d', '#5b6f9a'); ctx.globalAlpha = 1;
  if (dk > 0.4) for (let i = 0; i < 26; i++) { ctx.fillStyle = `rgba(255,255,255,${(dk - 0.4) * 1.5})`; ctx.fillRect((i * 191) % 1080, 220 + (i * 89) % 480, 4, 4); }
  ctx.fillStyle = '#2c3a4f'; for (let i = 0; i < 14; i++) { const x = i * 85; ctx.beginPath(); ctx.moveTo(x, 860); ctx.lineTo(x + 42, 720 - (i % 3) * 30); ctx.lineTo(x + 84, 860); ctx.fill(); }
  ctx.fillStyle = '#dfe9f3'; ctx.fillRect(0, 860, 1080, 580); ctx.strokeStyle = 'rgba(150,180,210,0.5)'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(i * 200, 900 + i * 60); ctx.lineTo(i * 200 + 300, 960 + i * 60); ctx.stroke(); }
  ctx.fillStyle = '#b3342b'; ctx.fillRect(700, 820, 260, 220); ctx.fillStyle = '#7a221c'; ctx.beginPath(); ctx.moveTo(680, 830); ctx.lineTo(830, 730); ctx.lineTo(980, 830); ctx.fill(); ctx.fillStyle = '#ffd98a'; ctx.fillRect(760, 880, 70, 60); ctx.fillStyle = '#4a2a20'; ctx.fillRect(860, 900, 60, 140);
  ctx.fillStyle = '#1d2a3a'; ctx.beginPath(); ctx.ellipse(440, 1230, 90, 30, 0, 0, 7); ctx.fill();
  const bob = Math.sin(t * 3) * 6; ctx.strokeStyle = '#555'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(300, 1010); ctx.lineTo(440, 1225 + bob); ctx.stroke(); ctx.beginPath(); ctx.moveTo(590, 1000); ctx.lineTo(460, 1225 + bob); ctx.stroke();
  for (const [x, col] of [[240, '#7c8a99'], [640, '#7c8a99']]) { ctx.fillStyle = col; ctx.fillRect(x - 50, 1240, 100, 90); }
  fig(ctx, { x: 240, y: 1330, s: 0.85, seed: 1701, t, mood: 'happy', look: 1, legs: [[40, -20], [60, 0]], arms: [[60, -80], [40, 0]], c: GBG, headFill: '#e3b48c', lw: 7 }); ctx.fillStyle = GBY; ctx.beginPath(); ctx.arc(240, 1330 - 215, 34, Math.PI, 0); ctx.fill();
  fig(ctx, { x: 640, y: 1330, s: 0.85, seed: 1702, t, mood: 'smile', look: -1, legs: [[-40, -20], [-60, 0]], arms: [[-60, -80], [-40, 0]], c: HNV, headFill: '#9a6646', lw: 7 }); ctx.fillStyle = HRD; ctx.beginPath(); ctx.arc(640, 1330 - 215, 34, Math.PI, 0); ctx.fill();
  const g = ctx.createRadialGradient(440, 1180, 5, 440, 1180, 120); g.addColorStop(0, `rgba(255,210,120,${0.3 + dk * 0.5})`); g.addColorStop(1, 'rgba(255,210,120,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(440, 1180, 120, 0, 7); ctx.fill(); ctx.fillStyle = '#ffd27a'; ctx.fillRect(425, 1150, 30, 40);
  card(ctx, pop(t, tMon - 0.1, 0.4), 360, 320, 560, 100, GBY, () => text(ctx, 'MONDAY NIGHT', 0, 22, { size: 60, c: GBG }), -0.02);
  card(ctx, pop(t, tEig - 0.1, 0.4), 760, 460, 300, 100, '#fff', () => text(ctx, '8:15 PM ET', 0, 18, { size: 56, c: HNV }), 0.03);
  ctx.restore(); title(ctx, 'TEXANS AT PACKERS', 0, t, GBG); }
// 1: a big history book lies open on a desk; its pages flip, then a quill writes JANUARY on a blank page and a FIRST EVER stamp thumps down; a desk calendar shows MON
function s1(ctx, t) { clip(ctx); panel(ctx, '#3a2a1e', '#5a412d'); ctx.fillStyle = '#6e4f36'; ctx.fillRect(0, 1060, 1080, 380);
  ctx.fillStyle = '#2a4a3a'; ctx.beginPath(); ctx.roundRect(120, 400, 840, 620, 20); ctx.fill(); ctx.fillStyle = PAP; ctx.fillRect(150, 420, 380, 580); ctx.fillRect(550, 420, 380, 580); ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(530, 420, 20, 580);
  const fl = t < tJan - 0.2; if (fl) { const p = (t * 3) % 1; ctx.fillStyle = '#e8dcc0'; ctx.save(); ctx.translate(540, 710); ctx.scale(Math.cos(p * Math.PI), 1); ctx.fillRect(0, -290, 380, 580); ctx.restore(); }
  ctx.strokeStyle = 'rgba(90,70,50,0.35)'; ctx.lineWidth = 4; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.moveTo(190, 480 + i * 50); ctx.lineTo(490, 480 + i * 50); ctx.stroke(); }
  text(ctx, 'TEAM HISTORY', 340, 470, { size: 34, c: '#5a412d' });
  if (!fl) { writeText(ctx, 'JANUARY', 740, 640, tJan - 0.2, t, { size: 72, c: GBG, dur: 0.6 }); writeText(ctx, 'MONDAY NIGHT', 740, 740, tJan + 0.3, t, { size: 50, c: GBG, dur: 0.5 });
    const q = ramp(t, tJan - 0.2, 1.0); ctx.save(); ctx.translate(lerp(620, 880, q), 620 + Math.sin(t * 20) * 6); ctx.rotate(-0.6); ctx.fillStyle = '#f5f5f0'; ctx.beginPath(); ctx.ellipse(0, -60, 18, 70, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#333'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -120); ctx.stroke(); ctx.restore(); }
  card(ctx, pop(t, tJan + 0.9, 0.3), 740, 880, 320, 100, 'rgba(180,40,30,0.9)', () => text(ctx, 'FIRST EVER', 0, 20, { size: 54, c: PAP }), -0.1);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(780, 1120, 200, 200, 16); ctx.fill(); ctx.fillStyle = '#c0392b'; ctx.fillRect(780, 1120, 200, 60); text(ctx, 'JAN', 880, 1165, { size: 40, c: '#fff' }); text(ctx, 'MON', 880, 1270, { size: 60, c: INK });
  card(ctx, pop(t, tFirst - 0.1, 0.4), 280, 300, 400, 100, GBY, () => text(ctx, 'GREEN BAY', 0, 22, { size: 60, c: GBG }), -0.03);
  ctx.restore(); title(ctx, 'A FIRST FOR GREEN BAY', S(1), t, GBG); }
// 2: a dark room; a green-and-gold fan watches a tall candle marked PLAYOFF HOPES burn down and flicker; a small scoreboard reads 21-19 with a Christmas wreath; 8-7 card
function s2(ctx, t) { clip(ctx); panel(ctx, '#121a16', '#24302a'); const burn = ss(ramp(t, tEi, Math.max(1.5, S(3) - tEi))), ch = lerp(520, 170, burn), base = 1150;
  const g = ctx.createRadialGradient(560, base - ch - 40, 10, 560, base - ch - 40, 380); g.addColorStop(0, 'rgba(255,200,110,0.35)'); g.addColorStop(1, 'rgba(255,200,110,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1440);
  ctx.fillStyle = '#5a412d'; ctx.fillRect(400, base, 320, 40); ctx.fillStyle = PAP; ctx.fillRect(500, base - ch, 120, ch); ctx.fillStyle = 'rgba(220,200,170,0.8)'; ctx.beginPath(); ctx.ellipse(560, base - ch, 60, 12, 0, 0, 7); ctx.fill();
  ctx.save(); ctx.translate(560, base - ch); ctx.rotate(Math.sin(t * 13) * 0.15); ctx.fillStyle = '#ffb347'; ctx.beginPath(); ctx.moveTo(0, -90 + Math.sin(t * 20) * 8); ctx.quadraticCurveTo(28, -30, 0, -4); ctx.quadraticCurveTo(-28, -30, 0, -90 + Math.sin(t * 20) * 8); ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(560, base - ch / 2); ctx.rotate(-Math.PI / 2); text(ctx, 'PLAYOFF HOPES', 0, 12, { size: ch > 380 ? 40 : 26, c: GBG }); ctx.restore();
  { const fg = ctx.createRadialGradient(250, 1150, 10, 250, 1150, 260); fg.addColorStop(0, 'rgba(255,200,110,0.28)'); fg.addColorStop(1, 'rgba(255,200,110,0)'); ctx.fillStyle = fg; ctx.fillRect(0, 850, 560, 590); }
  fig(ctx, { x: 250, y: 1360, s: 1.25, seed: 1721, t, mood: burn > 0.5 ? 'worried' : 'smile', look: 1, arms: [[40, -60], [60, -90]], c: GBY, headFill: '#e3b48c', lw: 9 }); ctx.fillStyle = GBG; ctx.beginPath(); ctx.arc(250, 1360 - 252, 50, Math.PI, 0); ctx.fill();
  const ks = ramp(t, tTw - 0.2, 0.9); ctx.fillStyle = 'rgba(8,10,12,0.92)'; ctx.beginPath(); ctx.roundRect(600, 240, 400, 200, 22); ctx.fill(); text(ctx, 'BEARS', 700, 290, { size: 32, c: '#ff8a4a' }); text(ctx, 'PACKERS', 900, 290, { size: 32, c: GBY });
  text(ctx, String(Math.round(ks * 21)), 700, 400, { size: 90, c: '#fff' }); text(ctx, String(Math.round(ks * 19)), 900, 400, { size: 90, c: '#fff' });
  const wr = pop(t, tXm - 0.1, 0.4); if (wr > 0) { ctx.save(); ctx.translate(800, 520); ctx.scale(wr, wr); ctx.strokeStyle = '#2f7a3a'; ctx.lineWidth = 26; ctx.beginPath(); ctx.arc(0, 0, 50, 0, 7); ctx.stroke(); ctx.fillStyle = '#d43b2a'; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(Math.cos(k) * 50, Math.sin(k) * 50, 8, 0, 7); ctx.fill(); } ctx.restore(); }
  card(ctx, pop(t, tEi - 0.1, 0.4), 230, 330, 230, 100, GBY, () => text(ctx, '8-7', 0, 24, { size: 72, c: GBG }), -0.05);
  ctx.restore(); title(ctx, 'HOPES FADING', S(2), t, GBG); }
// 3: an OUT OF THE RACE sign stands by a track; a navy-and-red runner, already past it, bursts through a paper banner marked 17-13 anyway; a 6-9 card
function s3(ctx, t) { clip(ctx); panel(ctx, '#f2d9b8', '#e8c79c'); ctx.fillStyle = '#c0532f'; ctx.fillRect(0, 1060, 1080, 380); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(0, 1120 + i * 100); ctx.lineTo(1080, 1120 + i * 100); ctx.stroke(); }
  ctx.fillStyle = '#6b6f76'; ctx.fillRect(196, 760, 12, 300); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(70, 640, 270, 140, 14); ctx.fill(); ctx.strokeStyle = HRD; ctx.lineWidth = 6; ctx.strokeRect(80, 650, 250, 120); text(ctx, 'OUT OF', 205, 700, { size: 40, c: HRD }); text(ctx, 'THE RACE', 205, 752, { size: 40, c: HRD });
  const run = ramp(t, S(3), Math.max(1.5, tSev - S(3) + 0.3)), rx = lerp(320, 760, run), st = Math.sin(t * 16) * 50, burst = t > tSev + 0.1;
  ctx.fillStyle = '#6b6f76'; ctx.fillRect(820, 820, 10, 300); ctx.fillRect(1010, 820, 10, 300);
  if (!burst) { ctx.fillStyle = PAP; ctx.fillRect(830, 840, 180, 200); text(ctx, '17-13', 920, 960, { size: 56, c: HNV }); }
  else { ctx.fillStyle = PAP; ctx.save(); ctx.translate(830, 840); ctx.rotate(-0.3); ctx.fillRect(0, 0, 70, 200); ctx.restore(); ctx.save(); ctx.translate(1010, 840); ctx.rotate(0.3); ctx.fillRect(-70, 0, 70, 200); ctx.restore(); card(ctx, pop(t, tSev + 0.1, 0.35), 920, 560, 300, 110, HNV, () => text(ctx, '17-13', 0, 26, { size: 78, c: '#fff' }), 0.04); }
  fig(ctx, { x: burst ? lerp(760, 940, ramp(t, tSev + 0.1, 0.5)) : rx, y: 1240, s: 1.0, seed: 1731, t, mood: burst ? 'grin' : 'angry', look: 1, legs: [[st, -20], [-st, 0]], arms: [[60, -60 - st], [-40, -40 + st]], c: HNV, headFill: '#9a6646', lw: 7 }); ctx.fillStyle = HRD; ctx.fillRect((burst ? lerp(760, 940, ramp(t, tSev + 0.1, 0.5)) : rx) - 30, 1240 - 160, 60, 14);
  card(ctx, pop(t, tSix - 0.1, 0.4), 640, 330, 230, 100, HNV, () => text(ctx, '6-9', 0, 24, { size: 72, c: '#fff' }), -0.04);
  ctx.restore(); title(ctx, burst ? 'STILL SWINGING' : 'HOUSTON', S(3), t, HRD); }
function s4(ctx, t) { panel(ctx, GBG, '#0d1e2a');
  ctx.fillStyle = 'rgba(255,255,255,0.93)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'FIND THE CLEAR LANE', 540, 238, { size: 56, c: GBG });
  ctx.fillStyle = '#05080f'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CLEAR IT BEFORE 8:15 PM ET', GBG, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
