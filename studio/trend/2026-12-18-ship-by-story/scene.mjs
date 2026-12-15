// Arrow Path trend story, 18 Dec 2026: Christmas shipping deadlines. Postal Service ship-by dates for Dec 25 (lower 48):
// Ground Advantage and First-Class Mail Dec 17, Priority Mail Dec 18, Priority Mail Express Dec 19; it calls the week of
// Dec 14 the busiest of the year (USPS newsroom, 8 Dec). Names in words only: no logos, trade dress, eagle mark or
// blue collection box. Story first (snowy street, tear-off calendar, parcel mountain, sorting room), then the real game.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp } = R;
const SKY = '#cfe3f2', SNOW = '#ffffff', XRED = '#c8302c', XGREEN = '#2f7d4f', KRAFT = '#c8955a', INK = '#1d2a3a', GOLD = '#f2b632';
const B = makeBoard(227, 6, 6, 10, 2, 4); const ORD = B.order;
const c = 106, ox = 540 - (B.cols - 1) * c / 2, oy = 780 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
const t17 = at(0, 'ground'), t18 = at(1, 'priority'), t19 = at(1, 'express'), tBusy = at(2, 'busiest'), tOne = at(3, 'every'), tPath = at(3, 'clear');
const gone = {}; { let tt = tPath; ORD.forEach((id, i) => { gone[id] = tt; tt += i < 2 ? 0.55 : 0.17; }); }
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: t17, file: 'click_002.ogg', vol: 0.5 }, { t: t18, file: 'click_002.ogg', vol: 0.5 }, { t: t19, file: 'click_002.ogg', vol: 0.5 },
  { t: tBusy, file: 'impactBell_heavy_001.ogg', vol: 0.45 }, { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.7 }, { t: gone[ORD[1]], file: 'swish-1.wav', vol: 0.6 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function snowfall(ctx, t, n = 70) { ctx.fillStyle = SNOW; for (let i = 0; i < n; i++) { const x = (i * 137.5 + Math.sin(t + i) * 30) % 1080, y = ((i * 89 + t * (60 + i % 5 * 18)) % 1500) - 40; ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(x, y, 3 + i % 4, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
function street(ctx, t) { ctx.fillStyle = SKY; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill();
  for (let i = 0; i < 5; i++) { const x = i * 230 - 30, h = 380 + (i % 3) * 90; ctx.fillStyle = ['#8a5a4a', '#6f7f9a', '#9a6b54', '#5d6f86', '#8c6a5a'][i]; ctx.fillRect(x, 1180 - h, 210, h);
    ctx.fillStyle = SNOW; ctx.fillRect(x - 6, 1180 - h - 14, 222, 22); for (let r = 0; r < 3; r++) for (let q = 0; q < 2; q++) { ctx.fillStyle = (i + r + q) % 3 ? '#ffe7a3' : '#f7d06b'; ctx.fillRect(x + 35 + q * 90, 1180 - h + 50 + r * 100, 50, 60); } }
  ctx.fillStyle = SNOW; ctx.beginPath(); ctx.roundRect(0, 1170, 1080, 270, [0, 0, 40, 40]); ctx.fill();
  for (let i = 0; i < 12; i++) { ctx.fillStyle = [XRED, XGREEN, GOLD, '#3f7fd1'][i % 4]; ctx.beginPath(); ctx.arc(40 + i * 92, 640 + Math.sin(i) * 10, 9, 0, 7); ctx.fill(); }
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 12; i++) ctx.lineTo(40 + i * 92, 630 + Math.sin(i) * 10); ctx.stroke(); }
function gift(ctx, x, y, w, h, col, rib = GOLD) { ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - h, w, h); ctx.fillStyle = rib; ctx.fillRect(x - 6, y - h, 12, h); ctx.fillRect(x - w / 2, y - h / 2 - 6, w, 12);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 3; ctx.strokeRect(x - w / 2, y - h, w, h); }
function parcel(ctx, x, y, s = 1, a = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = KRAFT; ctx.fillRect(-34 * s, -26 * s, 68 * s, 52 * s); ctx.fillStyle = '#a8743f'; ctx.fillRect(-34 * s, -5 * s, 68 * s, 10 * s);
  ctx.fillStyle = '#fff'; ctx.fillRect(4 * s, -20 * s, 24 * s, 14 * s); ctx.restore(); }
function title(ctx, s, t0, t, col = XRED) { ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 18 ? 60 : 78, c: col, dur: 0.4 }); }
// 0: snowy street; someone hurries to the mailbox with gifts; a calendar circles the 17th
function s0(ctx, t) { street(ctx, t); title(ctx, 'LAST CALL TO SHIP', 0, t);
  ctx.fillStyle = XRED; ctx.beginPath(); ctx.roundRect(780, 900, 150, 210, [70, 70, 10, 10]); ctx.fill(); ctx.fillStyle = INK; ctx.fillRect(805, 980, 100, 14); ctx.fillStyle = XRED; ctx.fillRect(840, 1110, 30, 70); text(ctx, 'MAIL', 855, 1060, { size: 34, c: SNOW });
  const wx = lerp(150, 640, ss(clamp((t - 0.2) / 3.2))); const f = fig(ctx, { x: wx, y: 1180, s: 1.0, seed: 81, t, mood: 'worried', walk: t < 3.4, arms: [[50, -150], [80, -150]], c: INK, headFill: '#b8794f', hair: true, lw: 6 });
  gift(ctx, wx + 55, 1010, 90, 70, XGREEN); gift(ctx, wx + 50, 940, 70, 60, XRED, SNOW);
  const k = pop(t, t17 - 0.2, 0.4); ctx.save(); ctx.translate(540, 360); ctx.scale(Math.max(k, 0.001), Math.max(k, 0.001)); ctx.fillStyle = SNOW; ctx.beginPath(); ctx.roundRect(-160, -120, 320, 240, 20); ctx.fill();
  ctx.fillStyle = XRED; ctx.fillRect(-160, -120, 320, 66); text(ctx, 'DECEMBER', 0, -72, { size: 40, c: SNOW }); text(ctx, '17', 0, 80, { size: 110, c: INK });
  ctx.strokeStyle = XRED; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(0, 40, 95, 70, 0, 0, 7 * ramp(t, t17, 0.6)); ctx.stroke(); text(ctx, 'GROUND + FIRST-CLASS', 0, 175, { size: 40, c: INK }); ctx.restore(); snowfall(ctx, t); }
// 1: three parcels, three dates
function s1(ctx, t) { street(ctx, t); title(ctx, 'SHIP-BY DATES', S(1), t, XGREEN);
  const rows = [[t17 - 99, '17', 'GROUND'], [t18, '18', 'PRIORITY'], [t19, '19', 'EXPRESS']];
  rows.forEach(([tt, d, lab], i) => { const y = 380 + i * 250, k = pop(t, Math.max(S(1) + 0.1, tt), 0.35); if (k <= 0) return; ctx.save(); ctx.translate(540, y); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.roundRect(-420, -95, 840, 190, 26); ctx.fill(); parcel(ctx, -300, 0, 2.0, -0.06);
    text(ctx, `DEC ${d}`, 30, 0, { size: 82, c: XRED }); text(ctx, lab, 260, 20, { size: 46, c: INK }); ctx.restore(); });
  const vx = lerp(-260, 1300, clamp((t - S(1)) / (E(1) - S(1) + 0.4))); ctx.fillStyle = SNOW; ctx.beginPath(); ctx.roundRect(vx - 150, 1060, 300, 110, 16); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = XRED; ctx.fillRect(vx - 150, 1100, 300, 16); ctx.fillStyle = INK; for (const wx of [-90, 90]) { ctx.beginPath(); ctx.arc(vx + wx, 1172, 26, 0, 7); ctx.fill(); } snowfall(ctx, t, 40); }
// 2: the parcel mountain: busiest week of the year
function s2(ctx, t) { street(ctx, t); title(ctx, 'BUSIEST WEEK OF THE YEAR', S(2), t);
  const n = Math.floor(clamp((t - S(2)) / 2.4) * 60); for (let i = 0; i < n; i++) { const row = Math.floor(i / 10), x = 330 + (i % 10) * 64 + (row % 2) * 30 - row * 6, y = 1160 - row * 50;
    const tf = clamp((t - S(2) - i * 0.04) / 0.35); parcel(ctx, x, lerp(-60, y, ss(tf)), 1.3, Math.sin(i) * 0.15); }
  fig(ctx, { x: 180, y: 1180, s: 0.9, seed: 82, t, mood: t > tBusy ? 'shock' : 'worried', arms: [[-60, -160], [60, -160]], c: INK, headFill: '#8a5a3c', hair: false, lw: 6 });
  const k = pop(t, tBusy, 0.4); if (k > 0) { ctx.save(); ctx.translate(780, 330); ctx.rotate(0.06); ctx.scale(k, k); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.roundRect(-210, -60, 420, 120, 24); ctx.fill(); text(ctx, 'WEEK OF DEC 14', 0, 18, { size: 46, c: INK }); ctx.restore(); } snowfall(ctx, t, 40); }
// 3: sorting room from above: belts are lanes; parcels leave one clear belt at a time
function belts(ctx, t, prog = 1) { for (const a of B.arrows) { let pts = a.points; const fl = gone[a.id] != null && t >= gone[a.id]; if (fl) { pts = snake(a, (t - gone[a.id]) * 0.9); if (pts.length < 2) continue; }
    const next = !fl && ORD.find(id => !(gone[id] != null && t >= gone[id])) === a.id && t > tOne - 0.4, col = fl || next ? XGREEN : '#6b7787';
    strokePath(ctx, pts.map(P), { w: 30, c: col, seed: 100 + a.id, amp: 0.2, prog }); strokePath(ctx, pts.map(P), { w: 3, c: 'rgba(255,255,255,0.6)', seed: 130 + a.id, amp: 0.2, prog });
    if (prog > 0.98) { const h = P(pts.at(-1)), q = P(pts.at(-2)), an = Math.atan2(h[1] - q[1], h[0] - q[0]); parcel(ctx, h[0], h[1], 0.8, an); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(an);
      ctx.fillStyle = next || fl ? GOLD : SNOW; ctx.beginPath(); ctx.moveTo(48, 0); ctx.lineTo(30, -14); ctx.lineTo(30, 14); ctx.closePath(); ctx.fill(); ctx.restore(); } } }
function s3(ctx, t) { ctx.fillStyle = '#e9edf2'; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill();
  ctx.strokeStyle = '#d3d9e1'; ctx.lineWidth = 2; for (let x = 0; x < 1080; x += 60) { ctx.beginPath(); ctx.moveTo(x, 200); ctx.lineTo(x, 1440); ctx.stroke(); }
  title(ctx, t < tPath + 1.2 ? 'ONE CLEAR PATH' : 'ONE AT A TIME', S(3), t, XGREEN);
  ctx.fillStyle = '#c7ced8'; ctx.beginPath(); ctx.roundRect(ox - 90, oy - 90, (B.cols - 1) * c + 180, (B.rows - 1) * c + 180, 24); ctx.fill(); belts(ctx, t, ramp(t, S(3) - 0.2, 0.5));
  const done = ORD.filter(id => gone[id] != null && t >= gone[id]).length; text(ctx, `SHIPPED ${done}/${ORD.length}`, 540, 1290, { size: 54, c: done === ORD.length ? XGREEN : INK }); }
function s4(ctx, t) { street(ctx, t); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'SAME RULE. REAL GAME.', 540, 238, { size: 58, c: XRED });
  ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); snowfall(ctx, t, 30); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CAN YOU CLEAR IT BEFORE CHRISTMAS?', XGREEN, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
