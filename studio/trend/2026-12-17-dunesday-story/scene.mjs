// Arrow Path trend story, 17 Dec 2026: "Dunesday" (Avengers: Doomsday and Dune: Part Three both open Fri 18 Dec,
// previews Thu 17 Dec; together they broke AMC/Odeon's presale record, over $100M; AMC set aside 12M+ US seats
// (TheWrap via Yahoo, 14 Dec). Titles in words only: no logos, posters, characters, likenesses or footage.
// Story first (marquee, ticket rush, seats, the aisles clear one by one), then the real game.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp } = R;
const WINE = '#2a0d16', RED = '#8e1b2c', SAND = '#e3a75b', DUSK = '#c4652f', PURP = '#6d3fb0', GREEN = '#4fc38a', GOLD = '#ffd24a', CREAM = '#fff4dc';
const B = makeBoard(211, 6, 6, 10, 2, 4); const ORD = B.order;
const c = 104, ox = 540 - (B.cols - 1) * c / 2, oy = 760 - (B.rows - 1) * c / 2 + 40, P = ([u, v]) => [ox + u * c, oy + v * c];
const tSame = at(0, 'same'), tRec = at(1, 'record'), tThu = at(2, 'thursday'), tTw = at(2, 'twelve'), tAisle = at(3, 'one'), tThen = at(3, 'then');
const gone = {}; { let tt = tAisle; ORD.forEach((id, i) => { gone[id] = tt; tt += i < 2 ? 0.5 : 0.17; }); }
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: tSame, file: 'impactBell_heavy_001.ogg', vol: 0.4 }, { t: tRec, file: 'impactBell_heavy_001.ogg', vol: 0.5 },
  { t: tThu, file: 'click_002.ogg', vol: 0.5 }, { t: tTw, file: 'drop_002.ogg', vol: 0.5 },
  { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.7 }, { t: gone[ORD[1]], file: 'swish-1.wav', vol: 0.6 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function lobby(ctx, t, cheer = 0.3) {
  const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, '#14060b'); g.addColorStop(1, WINE);
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill();
  ctx.fillStyle = RED; for (let i = 0; i < 9; i++) { ctx.globalAlpha = 0.25; ctx.fillRect(i * 130 - 20, 0, 60, 1440); } ctx.globalAlpha = 1; // curtain folds
  for (let r = 0; r < 4; r++) for (let i = 0; i < 24; i++) { const x = 25 + i * 45 + (r % 2) * 22, y = 1300 + r * 40, b = Math.abs(Math.sin(t * 6 + i * 1.7 + r)) * 9 * cheer;
    ctx.fillStyle = ['#3a1520', '#552030', '#1e0a10'][(i + r) % 3]; ctx.beginPath(); ctx.arc(x, y - b, 17, 0, 7); ctx.fill(); ctx.fillRect(x - 16, y - b + 12, 32, 30); }
}
function bulbs(ctx, x, y, w, h, t) { for (let i = 0; i <= 18; i++) for (const [bx, by] of [[x + i * w / 18, y], [x + i * w / 18, y + h]]) {
  ctx.fillStyle = (Math.floor(t * 6) + i) % 2 ? GOLD : '#a8781a'; ctx.beginPath(); ctx.arc(bx, by, 7, 0, 7); ctx.fill(); } }
function posterDoom(ctx, x, y, w, h, t) { const g = ctx.createLinearGradient(x, y, x, y + h); g.addColorStop(0, '#120624'); g.addColorStop(1, PURP);
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h); for (let i = 0; i < 40; i++) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i)); ctx.fillRect(x + (i * 97) % w, y + (i * 53) % (h * 0.6), 3, 3); } ctx.globalAlpha = 1;
  ctx.fillStyle = GREEN; ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(x + w / 2, y + h * 0.58, w * 0.26, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  ctx.strokeStyle = '#c9b6ff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(x + w / 2, y + h * 0.58, w * 0.42, w * 0.08, -0.25, 0, 7); ctx.stroke();
  text(ctx, 'DOOMSDAY', x + w / 2, y + h - 40, { size: 46, c: '#fff' }); }
function posterDune(ctx, x, y, w, h, t) { const g = ctx.createLinearGradient(x, y, x, y + h); g.addColorStop(0, '#f6d29a'); g.addColorStop(1, DUSK);
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#fff6d8'; for (const [sx, r] of [[0.35, 30], [0.62, 20]]) { ctx.beginPath(); ctx.arc(x + w * sx, y + h * 0.25, r, 0, 7); ctx.fill(); }
  for (let k = 0; k < 3; k++) { ctx.fillStyle = ['#d98c45', '#b8642c', '#8a4420'][k]; ctx.beginPath(); ctx.moveTo(x, y + h * (0.55 + k * 0.12));
    for (let i = 0; i <= 10; i++) ctx.lineTo(x + i * w / 10, y + h * (0.55 + k * 0.12) + Math.sin(i * 0.9 + k * 2 + t * 0.3) * 18); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.fill(); }
  text(ctx, 'DUNE: PART THREE', x + w / 2, y + h - 40, { size: 40, c: CREAM }); }
function title(ctx, s, t0, t, col = CREAM) { writeText(ctx, s, 540, 115, t0, t, { size: s.length > 18 ? 64 : 84, c: col, dur: 0.4 }); }
// 0: the marquee: two posters, one date
function s0(ctx, t) { lobby(ctx, t, t > tSame ? 1 : 0.3); title(ctx, 'DUNESDAY', 0, t, SAND);
  ctx.fillStyle = '#120408'; ctx.fillRect(60, 200, 960, 110); bulbs(ctx, 60, 200, 960, 110, t); text(ctx, 'NOW SHOWING · SAME WEEKEND', 540, 272, { size: 46, c: GOLD });
  const kk = ss(clamp((t - 0.3) / 0.8)); posterDoom(ctx, 90, 380 + (1 - kk) * 60, 420, 620, t); posterDune(ctx, 570, 380 + (1 - kk) * 60, 420, 620, t);
  const k = pop(t, tSame, 0.4); if (k > 0) { ctx.save(); ctx.translate(540, 1110); ctx.scale(k, k); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.roundRect(-250, -60, 500, 110, 55); ctx.fill(); text(ctx, 'OPENS DEC 18', 0, 22, { size: 58, c: WINE }); ctx.restore(); } }
// 1: the ticket rush: stubs pour into the booth, the counter runs past $100M
function ticket(ctx, x, y, a, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-44, -24, 88, 48, 6); ctx.fill();
  ctx.fillStyle = WINE; ctx.beginPath(); ctx.arc(-44, 0, 9, 0, 7); ctx.arc(44, 0, 9, 0, 7); ctx.fill(); ctx.strokeStyle = WINE; ctx.setLineDash([5, 5]); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(18, -20); ctx.lineTo(18, 20); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
function s1(ctx, t) { lobby(ctx, t, 0.6); title(ctx, 'PRESALE RECORD', S(1), t, GOLD);
  ctx.fillStyle = '#3d1220'; ctx.fillRect(170, 820, 740, 380); ctx.fillStyle = '#120408'; ctx.fillRect(170, 780, 740, 60); text(ctx, 'TICKETS', 540, 825, { size: 44, c: GOLD });
  const n = Math.floor(clamp((t - S(1)) / 2.6) * 34); for (let i = 0; i < n; i++) { const r = (x) => Math.sin(i * 12.9898 + x) * 0.5 + 0.5, tf = clamp((t - S(1) - i * 0.076) / 0.5);
    ticket(ctx, lerp(540 + (r(1) - 0.5) * 900, 230 + r(2) * 640, ss(tf)), lerp(-60, 1150 - Math.floor(i / 6) * 34 - r(3) * 20, ss(tf)), (r(4) - 0.5) * 1.6, i % 2 ? SAND : '#b79cf0'); }
  const v = Math.round(100 * ss(clamp((t - S(1) - 0.2) / (tRec - S(1) + 0.1))));
  ctx.fillStyle = '#05020a'; ctx.beginPath(); ctx.roundRect(190, 260, 700, 170, 24); ctx.fill(); text(ctx, `$${v} MILLION`, 540, 375, { size: 92, c: '#fff' });
  const k = pop(t, tRec, 0.35); if (k > 0) { ctx.save(); ctx.translate(540, 560); ctx.rotate(-0.08); ctx.scale(k, k); ctx.strokeStyle = '#e8484f'; ctx.lineWidth = 10; ctx.strokeRect(-300, -70, 600, 130); text(ctx, 'ALL-TIME RECORD', 0, 22, { size: 62, c: '#e8484f' }); ctx.restore(); } }
// 2: Thursday previews, twelve million seats
function chair(ctx, x, y, s, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x - 18 * s, y - 26 * s, 36 * s, 30 * s, 6 * s); ctx.fill(); ctx.fillRect(x - 20 * s, y + 2 * s, 40 * s, 12 * s); }
function s2(ctx, t) { lobby(ctx, t, 0.4); title(ctx, t < tTw ? 'PREVIEWS THURSDAY' : '12 MILLION SEATS', t < tTw ? S(2) : tTw, t, CREAM);
  const kc = ramp(t, tThu - 0.2, 0.4); ctx.save(); ctx.translate(540, 360); ctx.scale(1, Math.max(0.05, kc)); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-170, -120, 340, 240, 18); ctx.fill();
  ctx.fillStyle = '#e8484f'; ctx.fillRect(-170, -120, 340, 70); text(ctx, 'THU', 0, -68, { size: 48, c: '#fff' }); text(ctx, 'DEC 17', 0, 70, { size: 84, c: WINE }); ctx.restore();
  const fill = ramp(t, tTw - 0.3, 1.4); let i = 0; for (let r = 0; r < 7; r++) for (let q = 0; q < 12; q++, i++) { const x = 155 + q * 70 + (q >= 6 ? 30 : 0), y = 620 + r * 82, on = i / 84 < fill;
    chair(ctx, x, y, 1, on ? (i % 2 ? SAND : '#9a7be0') : '#4a1a28'); if (on) { ctx.fillStyle = ['#c98b5e', '#8a5a3c', '#e0b48a'][i % 3]; ctx.beginPath(); ctx.arc(x, y - 44, 15, 0, 7); ctx.fill(); } } }
// 3: top view: patrons are arrows; each clear aisle lets the next row in
function lanes(ctx, t, prog = 1) { for (const a of B.arrows) { let pts = a.points; const fl = gone[a.id] != null && t >= gone[a.id]; if (fl) { pts = snake(a, (t - gone[a.id]) * 0.9); if (pts.length < 2) continue; }
    const next = !fl && ORD.find(id => !(gone[id] != null && t >= gone[id])) === a.id && t > tAisle - 0.6, col = fl || next ? GOLD : SAND;
    strokePath(ctx, pts.map(P), { w: 20, c: col, seed: 100 + a.id, amp: 0.4, prog }); strokePath(ctx, pts.map(P), { w: 4, c: 'rgba(255,255,255,0.7)', seed: 130 + a.id, amp: 0.3, prog });
    if (prog > 0.98) { const h = P(pts.at(-1)), q = P(pts.at(-2)), an = Math.atan2(h[1] - q[1], h[0] - q[0]); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(an); ctx.fillStyle = col; ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(36, 0); ctx.lineTo(-12, -26); ctx.lineTo(-12, 26); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); } } }
function s3(ctx, t) { lobby(ctx, t, 0.2); title(ctx, t < tThen ? 'ONE CLEAR AISLE' : 'THEN THE NEXT', t < tThen ? S(3) : tThen, t, GOLD);
  const g = ctx.createLinearGradient(0, 210, 0, 300); g.addColorStop(0, '#fffbe8'); g.addColorStop(1, '#ffd98a'); ctx.fillStyle = g; ctx.shadowColor = '#ffe9b0'; ctx.shadowBlur = 50; ctx.fillRect(140, 220, 800, 40); ctx.shadowBlur = 0;
  ctx.fillStyle = '#3d1220'; ctx.beginPath(); ctx.roundRect(ox - 80, oy - 80, (B.cols - 1) * c + 160, (B.rows - 1) * c + 160, 24); ctx.fill();
  for (let r = 0; r < B.rows; r++) for (let q = 0; q < B.cols; q++) chair(ctx, ox + q * c, oy + r * c + 30, 0.7, '#5a2232');
  lanes(ctx, t, ramp(t, S(3) - 0.2, 0.5)); const done = ORD.filter(id => gone[id] != null && t >= gone[id]).length;
  text(ctx, `SEATED ${done}/${ORD.length}`, 540, 1215, { size: 50, c: done === ORD.length ? GREEN : CREAM }); }
function s4(ctx, t) { lobby(ctx, t, 0.2); text(ctx, 'SAME RULE. REAL GAME.', 540, 230, { size: 62, c: GOLD });
  ctx.fillStyle = '#3d1220'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CAN YOU CLEAR THE THEATER?', RED, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
