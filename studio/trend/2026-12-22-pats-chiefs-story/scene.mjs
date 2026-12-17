// Arrow Path trend story, 22 Dec 2026 (posts Mon 21 Dec 7 PM ET, 75 min before kickoff): Patriots at Chiefs, NFL Week 15
// Monday night, 8:15 PM ET. Per patriots.com preview: Chiefs 9-4, Patriots 7-6; New England has lost three straight to
// Kansas City. Team names in words only: no logos, helmets, uniforms' marks, stadium or player likenesses.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp } = R;
const INK = '#1d2a3a', NAV = '#1f3566', RED = '#c8333a', KRED = '#d8262f', GOLD = '#f2b632', SIL = '#c7ccd4', TURF = '#2f8a46', TURF2 = '#2a7d3f', NIGHT = '#0e1630', WHITE = '#f6f6f2';
const B = makeBoard(611, 6, 6, 10, 2, 4); const ORD = B.order;
const c = 106, ox = 540 - (B.cols - 1) * c / 2, oy = 760 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
const tPats = at(0, 'patriots'), tKick = at(0, 'kickoff'), tChiefs = at(1, 'chiefs'), tPats1 = at(1, 'patriots'), tPlay = at(1, 'playoff');
const tLost = at(2, 'lost'), tThree = at(2, 'three'), tMon = at(2, 'monday'), tEnd = at(2, 'end'), tOne = at(3, 'every'), tPath = at(3, 'open');
const gone = {}; { let tt = tPath; ORD.forEach((id, i) => { gone[id] = tt; tt += i < 2 ? 0.5 : 0.16; }); }
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: tPats, file: 'drop_002.ogg', vol: 0.45 }, { t: tKick, file: 'click_002.ogg', vol: 0.5 }, { t: tPlay, file: 'bubble_01.ogg', vol: 0.5 }, { t: tThree, file: 'impactBell_heavy_001.ogg', vol: 0.35 },
  { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.7 }, { t: gone[ORD[1]], file: 'swish-1.wav', vol: 0.6 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function panel(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function clip(ctx) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.clip(); }
function title(ctx, s, t0, t, col = INK, bg = 'rgba(255,255,255,0.92)') { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 20 ? 56 : 72, c: col, dur: 0.4 }); }
function jersey(ctx, f, col, num, trim = '#fff') { const [sx, sy] = f.sh, r = f.r; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(sx - r * 1.2, sy - r * 0.1); ctx.lineTo(sx + r * 1.2, sy - r * 0.1); ctx.lineTo(sx + r * 0.8, sy + r * 2.6); ctx.lineTo(sx - r * 0.8, sy + r * 2.6); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = trim; ctx.lineWidth = 4; ctx.stroke(); if (num) text(ctx, String(num), sx, sy + r * 1.6, { size: r * 1.3, c: trim }); }
function lights(ctx, t) { for (const x of [120, 960]) { ctx.fillStyle = '#3a4560'; ctx.fillRect(x - 8, 220, 16, 330); ctx.fillStyle = '#fffbe0'; ctx.beginPath(); ctx.roundRect(x - 60, 190, 120, 50, 8); ctx.fill();
    const g = ctx.createRadialGradient(x, 215, 10, x, 215, 520); g.addColorStop(0, 'rgba(255,250,220,0.35)'); g.addColorStop(1, 'rgba(255,250,220,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, 215); ctx.lineTo(x < 540 ? x + 600 : x - 600, 900); ctx.lineTo(x < 540 ? x + 150 : x - 150, 1000); ctx.fill(); } }
function crowd(ctx, t, y0, rows, cols) { for (let r = 0; r < rows; r++) for (let i = 0; i < 24; i++) { const x = 20 + i * 44 + (r % 2) * 22, y = y0 + r * 34, jump = Math.max(0, Math.sin(t * 6 + i * 1.7 + r)) * 8; ctx.fillStyle = cols[(i + r) % cols.length]; ctx.beginPath(); ctx.arc(x, y - jump, 14, 0, 7); ctx.fill(); } }
// 0: a night stadium fills up; the matchup and kickoff time pop in
function s0(ctx, t) { clip(ctx); panel(ctx, NIGHT, '#22305a'); lights(ctx, t); ctx.fillStyle = '#28324d'; ctx.fillRect(0, 560, 1080, 240); crowd(ctx, t, 600, 6, [NAV, KRED, SIL, GOLD, KRED, NAV, '#fff']);
  ctx.fillStyle = TURF; ctx.fillRect(0, 800, 1080, 640); for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? TURF : TURF2; ctx.fillRect(0, 800 + i * 110, 1080, 110); } ctx.strokeStyle = WHITE; ctx.lineWidth = 5; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(0, 800 + i * 110); ctx.lineTo(1080, 800 + i * 110); ctx.stroke(); }
  const k = pop(t, tPats - 0.1, 0.4); if (k > 0) { ctx.save(); ctx.translate(540, 360); ctx.scale(k, k); ctx.fillStyle = NAV; ctx.beginPath(); ctx.roundRect(-440, -80, 420, 160, [30, 0, 0, 30]); ctx.fill(); ctx.fillStyle = KRED; ctx.beginPath(); ctx.roundRect(20, -80, 420, 160, [0, 30, 30, 0]); ctx.fill();
    text(ctx, 'PATRIOTS', -230, 22, { size: 64, c: '#fff' }); text(ctx, 'CHIEFS', 230, 22, { size: 64, c: GOLD }); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 54, 0, 7); ctx.fill(); text(ctx, 'AT', 0, 16, { size: 44, c: INK }); ctx.restore(); }
  const k2 = pop(t, tKick - 0.1, 0.4); if (k2 > 0) { ctx.save(); ctx.translate(540, 520); ctx.scale(k2, k2); ctx.fillStyle = '#101010'; ctx.beginPath(); ctx.roundRect(-300, -50, 600, 100, 16); ctx.fill(); ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.stroke(); text(ctx, 'MON · 8:15 PM ET', 0, 18, { size: 56, c: GOLD }); ctx.restore(); }
  const f1 = fig(ctx, { x: 360, y: 1250, s: 1.0, seed: 401, t, mood: 'grin', arms: [[-150 + Math.sin(t * 7) * 15, -175], [150, 175]], c: INK, headFill: '#e2b48d', lw: 6 }); jersey(ctx, f1, NAV, 12, SIL);
  const f2 = fig(ctx, { x: 720, y: 1250, s: 1.0, seed: 402, t, mood: 'happy', arms: [[-150, -175], [150 + Math.sin(t * 7 + 1) * 15, 175]], c: INK, headFill: '#8a5a3c', lw: 6 }); jersey(ctx, f2, KRED, 15, GOLD);
  ctx.restore(); title(ctx, 'MONDAY NIGHT IS HERE', 0, t, NAV); }
// 1: standings: two bars fill to 9-4 and 7-6; a fan with a pennant points at the playoff line
function s1(ctx, t) { clip(ctx); panel(ctx, '#eef1f6', '#dfe5ee');
  const rows = [['CHIEFS', 9, 4, KRED, GOLD, tChiefs], ['PATRIOTS', 7, 6, NAV, SIL, tPats1]];
  rows.forEach(([nm, w, l, col, acc, t0], i) => { const y = 330 + i * 250, k = ramp(t, t0 - 0.1, 0.9); if (t < t0 - 0.15) return; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(80, y - 90, 920, 190, 26); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(80, y - 90, 30, 190, [26, 0, 0, 26]); ctx.fill();
    text(ctx, nm, 300, y - 20, { size: 54, c: col }); for (let g = 0; g < 13; g++) { const on = g < Math.round(k * 13), win = g < w; ctx.fillStyle = on ? (win ? col : '#c3c8d0') : '#eef0f3'; ctx.beginPath(); ctx.roundRect(150 + g * 60, y + 30, 50, 40, 8); ctx.fill(); }
    text(ctx, `${Math.round(w * k)}-${Math.round(l * k)}`, 860, y - 10, { size: 96, c: INK }); });
  const kp = pop(t, tPlay - 0.1, 0.35); if (kp > 0) { ctx.save(); ctx.translate(540, 760); ctx.rotate(-0.04); ctx.scale(kp, kp); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.roundRect(-330, -50, 660, 100, 24); ctx.fill(); text(ctx, 'CHASING A PLAYOFF SPOT', 0, 17, { size: 46, c: INK }); ctx.restore(); }
  const f = fig(ctx, { x: 300, y: 1260, s: 0.95, seed: 411, t, mood: t > tPlay ? 'grin' : 'worried', arms: [[-60, -100], [120, 150]], c: INK, headFill: '#f0c9a0', lw: 6 }); jersey(ctx, f, NAV, 7, SIL);
  const [hx, hy] = f.hands[1]; ctx.strokeStyle = '#6b4a35'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx, hy - 150); ctx.stroke(); const wv = Math.sin(t * 5) * 10; ctx.fillStyle = NAV; ctx.beginPath(); ctx.moveTo(hx, hy - 150); ctx.lineTo(hx + 190, hy - 115 + wv); ctx.lineTo(hx, hy - 80); ctx.fill(); text(ctx, 'GO PATS', hx + 75, hy - 105, { size: 26, c: '#fff' });
  ctx.restore(); title(ctx, 'WHERE THEY STAND', S(1), t, INK); }
// 2: the losing streak: three red L tiles stamp down, then a gold Monday tile slides in; a coach with a headset studies a clipboard
function s2(ctx, t) { clip(ctx); panel(ctx, '#1b2440', '#2c3a63'); ctx.fillStyle = 'rgba(255,255,255,0.05)'; for (let i = 0; i < 12; i++) ctx.fillRect(i * 96, 0, 2, 1440);
  for (let i = 0; i < 3; i++) { const t0 = tThree + i * 0.25 - 0.2, k = pop(t, t0, 0.3); if (k <= 0) continue; const x = 220 + i * 200; ctx.save(); ctx.translate(x, 420); ctx.scale(k, k); ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(-80, -90, 160, 180, 18); ctx.fill(); text(ctx, 'L', 0, 40, { size: 130, c: '#fff' }); ctx.restore(); }
  if (t > tThree + 0.6) text(ctx, 'LAST THREE VS THE CHIEFS', 420, 600, { size: 40, c: SIL });
  const km = pop(t, tMon - 0.1, 0.35); if (km > 0) { ctx.save(); ctx.translate(840, 420); ctx.scale(km, km); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.roundRect(-80, -90, 160, 180, 18); ctx.fill(); text(ctx, '?', 0, 45, { size: 130, c: INK }); text(ctx, 'MON', 0, 140, { size: 40, c: GOLD }); ctx.restore(); }
  if (t > tEnd - 0.1) { const k = ramp(t, tEnd - 0.1, 0.6); ctx.strokeStyle = GOLD; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(120, 330); ctx.lineTo(lerp(120, 700, k), lerp(330, 510, k)); ctx.stroke(); }
  const f = fig(ctx, { x: 420, y: 1230, s: 1.3, seed: 421, t, mood: t > tEnd ? 'smug' : 'worried', look: 1, arms: [[-40, 60], [110, 60]], c: WHITE, headFill: '#d6a77f', lw: 6 }); jersey(ctx, f, NAV, null, SIL);
  const [hx, hy] = f.head, r = f.r; ctx.strokeStyle = '#111'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(hx, hy, r * 1.1, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(hx - r * 1.05, hy, 12, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(hx - r * 1.05, hy + 6); ctx.quadraticCurveTo(hx - r * 0.8, hy + r * 0.9, hx - r * 0.2, hy + r * 0.55); ctx.stroke();
  const [cx, cy] = f.hands[1]; ctx.fillStyle = '#f2ead8'; ctx.save(); ctx.translate(cx + 80, cy - 40); ctx.rotate(0.15); ctx.fillRect(-60, -80, 120, 160); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-40, -40); ctx.lineTo(0, 20); ctx.lineTo(40, -30); ctx.moveTo(-30, 40); ctx.arc(-30, 40, 10, 0, 7); ctx.stroke(); ctx.restore();
  ctx.restore(); title(ctx, t < tMon ? 'THREE STRAIGHT LOSSES' : 'MONDAY: END THE RUN?', S(2), t, NAV); }
// 3: the field from above: routes are arrows, a receiver at each head; routes open one at a time
function s3(ctx, t) { clip(ctx); for (let i = 0; i < 13; i++) { ctx.fillStyle = i % 2 ? TURF : TURF2; ctx.fillRect(0, i * 112, 1080, 112); } ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 4; for (let i = 0; i < 13; i++) { ctx.beginPath(); ctx.moveTo(0, i * 112); ctx.lineTo(1080, i * 112); ctx.stroke(); for (const hx of [380, 700]) { ctx.beginPath(); ctx.moveTo(hx, i * 112 + 50); ctx.lineTo(hx, i * 112 + 62); ctx.stroke(); } }
  const prog = ramp(t, S(3) - 0.2, 0.6), next = ORD.find(id => !(gone[id] != null && t >= gone[id]));
  for (const a of B.arrows) { let pts = a.points; const fl = gone[a.id] != null && t >= gone[a.id]; if (fl) { pts = snake(a, (t - gone[a.id]) * 0.9); if (pts.length < 2) continue; }
    const hot = fl || (a.id === next && t > tOne - 0.3); ctx.setLineDash(hot ? [] : [18, 14]); strokePath(ctx, pts.map(P), { w: hot ? 12 : 9, c: hot ? GOLD : WHITE, seed: 620 + a.id, amp: 0.2, prog }); ctx.setLineDash([]);
    if (prog > 0.98) { const h = P(pts.at(-1)), q = P(pts.at(-2)), an = Math.atan2(h[1] - q[1], h[0] - q[0]); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(an); ctx.fillStyle = hot ? GOLD : WHITE; ctx.beginPath(); ctx.moveTo(28, 0); ctx.lineTo(-8, -20); ctx.lineTo(-8, 20); ctx.closePath(); ctx.fill(); ctx.restore();
      const tl = P(pts[0]); ctx.fillStyle = NAV; ctx.beginPath(); ctx.arc(tl[0], tl[1], 22, 0, 7); ctx.fill(); ctx.strokeStyle = SIL; ctx.lineWidth = 4; ctx.stroke(); } }
  const done = ORD.filter(id => gone[id] != null && t >= gone[id]).length; ctx.fillStyle = 'rgba(14,22,48,0.88)'; ctx.beginPath(); ctx.roundRect(280, 1300, 520, 90, 22); ctx.fill(); text(ctx, `ROUTES OPEN ${done}/${ORD.length}`, 540, 1360, { size: 48, c: done === ORD.length ? GOLD : '#fff' });
  ctx.restore(); title(ctx, t < tPath + 1.0 ? 'EVERY RECEIVER NEEDS A LANE' : 'ONE ROUTE AT A TIME', S(3), t, NAV); }
function s4(ctx, t) { panel(ctx, NIGHT, '#22305a'); lights(ctx, t); ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'SAME RULE. REAL GAME.', 540, 238, { size: 58, c: INK });
  ctx.fillStyle = '#05080f'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CAN YOU CLEAR THE FIELD?', NAV, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
