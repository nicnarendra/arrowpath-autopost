// Arrow Path trend story, 30 Dec 2026 (posts Tue 29 Dec 7 PM ET): Houston vs Oregon, Alamo Bowl, Tue 29 Dec 9 PM ET, ESPN
// (NCAA.com bowl schedule, 24 Dec: No. 18 Houston vs No. 17 Oregon, 9:00 p.m. ET, ESPN; KPTV 6 Dec: Oregon 8-4 No. 17,
// Houston 9-3 No. 18 in the final CFP rankings; TheGameHaus preview 16 Dec: Houston 34.6 and Oregon 34.2 points per game).
// Team names in words only: plain team colors, no logos, marks, mascots, uniform designs, numbers, likenesses or footage. No venue drawn.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp } = R;
const INK = '#22252b', HRED = '#c8102e', OGRN = '#154733', OYEL = '#fee123', NIGHT = '#121a2b', HEDGE = '#2f6b3a', HEDGE2 = '#24552d', SAND = '#e6d3a3';
const B = makeBoard(1307, 6, 6, 10, 2, 4); const ORD = B.order;
const c = 124, ox = 540 - (B.cols - 1) * c / 2, oy = 800 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
const tAla = at(0, 'alamo'), tNine = at(0, 'nine'), t17 = at(1, 'seventeenth'), t18 = at(1, 'eighteenth'), tTwin = at(1, 'offenses');
const tH = at(2, 'thirty'), tO = at(2, 'oregon'), tClose = at(3, 'close'), tPath = at(3, 'open');
const gone = {}; { let tt = tPath; ORD.forEach((id, i) => { gone[id] = tt; tt += i < 2 ? 0.5 : 0.16; }); }
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: S(0) + 0.2, file: 'drop_002.ogg', vol: 0.4 }, { t: tNine, file: 'click_002.ogg', vol: 0.5 }, { t: t17, file: 'bubble_01.ogg', vol: 0.45 }, { t: t18, file: 'bubble_01.ogg', vol: 0.4 },
  { t: tTwin, file: 'impactBell_heavy_001.ogg', vol: 0.24 }, { t: tO + 0.6, file: 'drop_002.ogg', vol: 0.4 },
  { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.7 }, { t: gone[ORD[1]], file: 'swish-1.wav', vol: 0.6 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function panel(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function clip(ctx) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.clip(); }
function title(ctx, s, t0, t, col = INK, bg = 'rgba(255,255,255,0.93)') { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 20 ? 56 : 72, c: col, dur: 0.4 }); }
function card(ctx, k, x, y, w, h, bg, fn, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill(); fn(); ctx.restore(); }
function ball(ctx, x, y, s, rot, col = '#7a3e1d') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 46, 28, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(18, 0); ctx.stroke(); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 7, -6); ctx.lineTo(i * 7, 6); ctx.stroke(); } ctx.restore(); }
function burst(ctx, x, y, k, col) { if (k <= 0 || k >= 1) return; ctx.save(); ctx.globalAlpha = 1 - k; ctx.strokeStyle = col; ctx.lineWidth = 6; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, r0 = 20 + k * 60, r1 = 40 + k * 140; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); ctx.stroke(); } ctx.restore(); }
// 0: a rooftop watch party at night under fireworks; an outdoor screen split red-white and green-yellow; two fans tap cups; ALAMO BOWL card and a 9 PM ET clock
function s0(ctx, t) { clip(ctx); panel(ctx, NIGHT, '#1f2a44'); ctx.fillStyle = '#ffffff'; for (let i = 0; i < 40; i++) ctx.fillRect((i * 211) % 1070, (i * 83) % 420 + 180, 3, 3);
  ctx.fillStyle = '#0d1220'; [[0, 780, 160, 400], [150, 840, 130, 340], [870, 760, 210, 420], [760, 860, 120, 320]].forEach(([x, y, w, h]) => ctx.fillRect(x, y, w, h));
  ctx.fillStyle = 'rgba(255,214,120,0.55)'; for (let i = 0; i < 30; i++) ctx.fillRect([20, 170, 890, 780][i % 4] + (i * 37) % 100, 800 + (i * 53) % 300, 10, 14);
  const lt = (t - S(0)) % 1.6; burst(ctx, 230, 330, lt / 1.2, HRED); burst(ctx, 850, 300, ((t - S(0) + 0.8) % 1.6) / 1.2, OYEL);
  ctx.fillStyle = '#2a2f3a'; ctx.fillRect(520, 860, 40, 260); ctx.fillStyle = '#111'; ctx.fillRect(250, 470, 580, 380); const on = ramp(t, S(0) + 0.1, 0.4); ctx.globalAlpha = on;
  ctx.fillStyle = HRED; ctx.fillRect(266, 486, 274, 348); ctx.fillStyle = OGRN; ctx.fillRect(540, 486, 274, 348); ctx.globalAlpha = 1;
  if (on > 0.5) { text(ctx, 'HOUSTON', 403, 680, { size: 46, c: '#fff' }); text(ctx, 'OREGON', 677, 680, { size: 46, c: OYEL }); ball(ctx, 540, 780, 0.8, Math.sin(t * 2) * 0.3); }
  ctx.fillStyle = '#3b3f4a'; ctx.fillRect(0, 1120, 1080, 320); ctx.strokeStyle = '#555b68'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 1120); ctx.lineTo(1080, 1120); ctx.stroke();
  const tap = ramp(t, tNine + 0.2, 0.5), bump = Math.sin(clamp(tap, 0, 1) * Math.PI) * 30;
  fig(ctx, { x: 330, y: 1300, s: 1.0, seed: 1301, t, mood: tap > 0.5 ? 'grin' : 'smile', look: 1, arms: [[-40, -10], [lerp(80, 120, tap) + bump * 0.3, -90]], c: HRED, headFill: '#c58a5f', lw: 7 });
  fig(ctx, { x: 750, y: 1300, s: 1.0, seed: 1302, t, mood: tap > 0.5 ? 'happy' : 'smile', look: -1, arms: [[lerp(-80, -120, tap) - bump * 0.3, -90], [40, -10]], c: OGRN, headFill: '#e3b48c', lw: 7 });
  [[lerp(450, 520, tap), HRED], [lerp(630, 560, tap), OGRN]].forEach(([x, col]) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - 22, 1120); ctx.lineTo(x - 28, 1060); ctx.lineTo(x + 28, 1060); ctx.lineTo(x + 22, 1120); ctx.closePath(); ctx.fill(); });
  card(ctx, pop(t, tAla - 0.1, 0.4), 540, 300, 520, 110, OYEL, () => text(ctx, 'ALAMO BOWL', 0, 24, { size: 66, c: OGRN }), -0.02);
  card(ctx, pop(t, tNine - 0.1, 0.4), 540, 960, 260, 100, '#fff', () => text(ctx, '9 PM ET', 0, 18, { size: 54, c: INK }), 0.03);
  ctx.restore(); title(ctx, 'HOUSTON VS OREGON', 0, t, HRED); }
// 1: two climbers on side-by-side ranking ladders; green stops at rung 17, red one rung lower at 18; then an ALMOST TWINS stamp
function s1(ctx, t) { clip(ctx); panel(ctx, '#eef3f7', '#d4e0ea'); ctx.fillStyle = '#b9c8d6'; ctx.fillRect(0, 1300, 1080, 140);
  const lad = (x, col) => { ctx.strokeStyle = col; ctx.lineWidth = 12; [x - 70, x + 70].forEach(xx => { ctx.beginPath(); ctx.moveTo(xx, 1300); ctx.lineTo(xx, 260); ctx.stroke(); }); ctx.lineWidth = 8; for (let i = 0; i < 12; i++) { const y = 1240 - i * 88; ctx.beginPath(); ctx.moveTo(x - 70, y); ctx.lineTo(x + 70, y); ctx.stroke(); } };
  lad(350, '#8c6a43'); lad(730, '#8c6a43');
  for (let i = 0; i < 12; i++) text(ctx, String(25 - i), 540, 1252 - i * 88, { size: 34, c: '#6b7787' });
  const kg = ramp(t, S(1) - 0.1, Math.max(0.6, t17 - S(1) + 0.4)), kr = ramp(t, S(1) + 0.1, Math.max(0.6, t18 - S(1) + 0.3)), cl = Math.sin(t * 10) * 14;
  const yg = lerp(1260, 1260 - 8 * 88, ss(kg)), yr = lerp(1260, 1260 - 7 * 88, ss(kr));
  fig(ctx, { x: 350, y: yg, s: 0.75, seed: 1311, t, mood: kg > 0.95 ? 'grin' : 'smile', look: 1, legs: [[-30, cl], [30, -cl]], arms: [[-70, -110 - cl], [70, -110 + cl]], c: OGRN, headFill: '#e3b48c', lw: 6 });
  fig(ctx, { x: 730, y: yr, s: 0.75, seed: 1312, t, mood: kr > 0.95 ? 'grin' : 'smile', look: -1, legs: [[-30, -cl], [30, cl]], arms: [[-70, -110 + cl], [70, -110 - cl]], c: HRED, headFill: '#c58a5f', lw: 6 });
  card(ctx, pop(t, t17 - 0.1, 0.4), 160, yg - 160, 220, 90, OGRN, () => text(ctx, 'NO. 17', 0, 18, { size: 50, c: OYEL }), -0.04);
  card(ctx, pop(t, t18 - 0.1, 0.4), 920, yr - 160, 220, 90, HRED, () => text(ctx, 'NO. 18', 0, 18, { size: 50, c: '#fff' }), 0.04);
  card(ctx, pop(t, tTwin - 0.1, 0.4), 540, 300, 560, 110, INK, () => text(ctx, 'ALMOST TWINS', 0, 22, { size: 62, c: OYEL }), -0.03);
  ctx.restore(); title(ctx, 'RANKED SIDE BY SIDE', S(1), t, OGRN); }
// 2: a big balance scale; footballs drop onto each pan while counters run to 34.6 and 34.2; the beam settles almost level
function s2(ctx, t) { clip(ctx); panel(ctx, '#f6ecdc', '#e8d7bb'); ctx.fillStyle = '#c9b48f'; ctx.fillRect(0, 1260, 1080, 180);
  const kh = ramp(t, tH - 0.2, Math.max(0.8, tO - tH)), ko = ramp(t, tO - 0.1, 1.0), wh = kh * 34.6, wo = ko * 34.2, tilt = clamp((wo - wh) / 60, -0.25, 0.25), cx = 540, cy = 560;
  ctx.fillStyle = '#6b4a2a'; ctx.fillRect(cx - 14, cy, 28, 700); ctx.fillRect(cx - 140, 1240, 280, 30); ctx.beginPath(); ctx.arc(cx, cy, 26, 0, 7); ctx.fill();
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(tilt); ctx.fillStyle = '#8b6338'; ctx.fillRect(-380, -12, 760, 24); ctx.restore();
  const pan = (side, n, col, val, label, tc) => { const ex = cx + side * 380 * Math.cos(tilt), ey = cy + side * 380 * Math.sin(tilt);
    ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - 110, ey + 240); ctx.moveTo(ex, ey); ctx.lineTo(ex + 110, ey + 240); ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(ex, ey + 250, 140, 26, 0, 0, 7); ctx.fill();
    const m = Math.round(n / 34.6 * 9); for (let i = 0; i < m; i++) { const r = i < 4 ? 0 : i < 7 ? 1 : 2, cc = i < 4 ? i : i < 7 ? i - 4 : i - 7, per = [4, 3, 2][r]; ball(ctx, ex + (cc - (per - 1) / 2) * 64, ey + 220 - r * 40, 0.62, ((i * 31) % 5 - 2) * 0.1); }
    ctx.fillStyle = 'rgba(10,14,20,0.88)'; ctx.beginPath(); ctx.roundRect(ex - 150, ey + 300, 300, 170, 24); ctx.fill(); text(ctx, label, ex, ey + 350, { size: 34, c: tc }); text(ctx, val.toFixed(1), ex, ey + 440, { size: 84, c: '#fff' }); };
  pan(-1, wh, HRED, wh, 'HOUSTON', '#ff9aa6'); pan(1, wo, OGRN, wo, 'OREGON', OYEL);
  card(ctx, pop(t, tO + 1.0, 0.4), 540, 300, 500, 90, INK, () => text(ctx, '0.4 APART', 0, 18, { size: 54, c: OYEL }), 0.02);
  ctx.restore(); title(ctx, 'POINTS PER GAME', S(2), t, HRED); }
// 3: a hedge maze seen from above; the arrows are sandy paths between hedges that clear one by one; a small runner waves at the exit
function s3(ctx, t) { clip(ctx); panel(ctx, HEDGE, HEDGE2); ctx.fillStyle = 'rgba(0,0,0,0.12)'; for (let i = 0; i < 80; i++) { ctx.beginPath(); ctx.arc((i * 137) % 1080, (i * 89) % 1240 + 180, 18 + (i % 3) * 6, 0, 7); ctx.fill(); }
  const prog = ramp(t, S(3) - 0.2, 0.7), next = ORD.find(id => !(gone[id] != null && t >= gone[id]));
  for (const a of B.arrows) { let pts = a.points; const fl = gone[a.id] != null && t >= gone[a.id]; if (fl) { pts = snake(a, (t - gone[a.id]) * 0.9); if (pts.length < 2) continue; }
    const hot = fl || (a.id === next && t > tClose - 0.3); strokePath(ctx, pts.map(P), { w: 40, c: '#1c4424', seed: 1330 + a.id, amp: 0.2, prog });
    strokePath(ctx, pts.map(P), { w: 26, c: hot ? OYEL : SAND, seed: 1330 + a.id, amp: 0.2, prog });
    if (prog > 0.98) { const h = P(pts.at(-1)), q = P(pts.at(-2)), an = Math.atan2(h[1] - q[1], h[0] - q[0]); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(an); ctx.fillStyle = hot ? HRED : '#7d6a45'; ctx.beginPath(); ctx.moveTo(-26, -24); ctx.lineTo(10, 0); ctx.lineTo(-26, 24); ctx.closePath(); ctx.fill(); ctx.restore(); } }
  card(ctx, pop(t, tClose - 0.15, 0.4) * (1 - ramp(t, tPath + 1.4, 0.3)), 540, 290, 560, 100, HRED, () => text(ctx, 'FIND THE OPEN PATH', 0, 18, { size: 46, c: '#fff' }), 0.02);
  const done = ORD.filter(id => gone[id] != null && t >= gone[id]).length; ctx.fillStyle = 'rgba(245,240,225,0.94)'; ctx.beginPath(); ctx.roundRect(290, 1290, 500, 84, 20); ctx.fill(); text(ctx, `PATHS ${done}/${ORD.length}`, 540, 1347, { size: 46, c: done === ORD.length ? HRED : INK });
  const wv = t > tPath ? Math.sin(t * 7) * 20 : 0; fig(ctx, { x: 990, y: 1330, s: 0.7, seed: 1331, t, mood: t > tPath + 1 ? 'grin' : 'worried', look: -1, arms: [[-60 + wv, -130], [-20, -40]], c: OGRN, headFill: '#e3b48c', lw: 6 });
  ctx.restore(); title(ctx, t < tPath ? 'SO CLOSE' : 'FIRST TO FIND IT', S(3), t, OGRN); }
function s4(ctx, t) { panel(ctx, OGRN, '#0c2a1e'); ctx.fillStyle = 'rgba(254,225,35,0.08)'; for (let i = 0; i < 8; i++) ctx.fillRect(0, 200 + i * 160, 1080, 6); ball(ctx, 120, 1330, 1.3, -0.5);
  ctx.fillStyle = 'rgba(255,255,255,0.93)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'SAME RULE. REAL GAME.', 540, 238, { size: 58, c: INK });
  ctx.fillStyle = '#05080f'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CLEAR IT BEFORE 9 PM ET', HRED, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
