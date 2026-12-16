// Arrow Path trend story, 19 Dec 2026 (posts Fri 18 Dec 7 PM ET): College Football Playoff first round.
// 12-team bracket; Fri 18 Dec 8 PM ET No. 9 Indiana at No. 8 BYU; Sat 19 Dec Iowa at Tennessee 12 PM, Boise State at
// Texas 3:30 PM, Texas Tech at Miami 7:30 PM; byes Georgia, Utah, Notre Dame, Wake Forest; title game Jan 25, Las Vegas
// (NCAA.com 6 Dec, NBC 11 Dec). Names in words only: no logos, team colors, uniforms, trophy designs or marks.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp } = R;
const NIGHT = '#141d3a', DUSK = '#f08a4b', SAND = '#e7b77a', TURF = '#3f8f4a', TURF2 = '#37803f', CHALK = '#ffffff', GOLD = '#f2b632', INK = '#1d2a3a', SILVER = '#c9d2de';
const HEL = ['#e8edf3', '#9aa7b8', '#f2b632', '#cfd6df'];
const B = makeBoard(311, 6, 6, 10, 2, 4); const ORD = B.order;
const c = 106, ox = 540 - (B.cols - 1) * c / 2, oy = 790 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
const tTwelve = at(0, 'twelve'), tTrophy = at(0, 'trophy'), tVegas = at(0, 'vegas'), tInd = at(1, 'indiana'), tByu = at(1, 'byu'), tEight = at(1, 'eastern');
const tTen = at(2, 'tennessee'), tTex = at(2, 'texas'), tMia = at(2, 'miami'), tBye = at(2, 'georgia'), tOne = at(3, 'every'), tPath = at(3, 'closes');
const gone = {}; { let tt = tPath; ORD.forEach((id, i) => { gone[id] = tt; tt += i < 2 ? 0.5 : 0.16; }); }
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: tTwelve, file: 'drop_002.ogg', vol: 0.45 }, { t: tTrophy, file: 'impactBell_heavy_001.ogg', vol: 0.35 }, { t: tInd, file: 'click_002.ogg', vol: 0.5 },
  { t: tTen, file: 'click_002.ogg', vol: 0.45 }, { t: tTex, file: 'click_002.ogg', vol: 0.45 }, { t: tMia, file: 'click_002.ogg', vol: 0.45 },
  { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.7 }, { t: gone[ORD[1]], file: 'swish-1.wav', vol: 0.6 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function panel(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function title(ctx, s, t0, t, col = INK) { ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 20 ? 56 : 72, c: col, dur: 0.4 }); }
function player(ctx, x, y, s, seed, t, o = {}) { const f = fig(ctx, { x, y, s, seed, t, c: INK, headFill: o.skin || '#b8794f', hair: false, lw: 6, ...o });
  const [hx, hy] = f.head, r = f.r, col = o.helmet || HEL[seed % 4]; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(hx, hy - r * 0.05, r * 1.12, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3 * s; ctx.stroke(); const d = o.face || 1; ctx.beginPath(); ctx.moveTo(hx + d * r * 0.3, hy + r * 0.15); ctx.lineTo(hx + d * r * 1.15, hy + r * 0.15); ctx.moveTo(hx + d * r * 0.3, hy + r * 0.45); ctx.lineTo(hx + d * r * 1.1, hy + r * 0.45); ctx.moveTo(hx + d * r * 1.1, hy - r * 0.1); ctx.lineTo(hx + d * r * 1.1, hy + r * 0.6); ctx.stroke(); return f; }
function cup(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.moveTo(-70, -150); ctx.lineTo(70, -150); ctx.quadraticCurveTo(60, -40, 14, -20); ctx.lineTo(14, 30); ctx.lineTo(50, 60); ctx.lineTo(-50, 60); ctx.lineTo(-14, 30); ctx.lineTo(-14, -20); ctx.quadraticCurveTo(-60, -40, -70, -150); ctx.fill();
  ctx.fillStyle = '#7a5a2a'; ctx.fillRect(-70, 60, 140, 34); ctx.strokeStyle = GOLD; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(-74, -105, 32, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke(); ctx.beginPath(); ctx.arc(74, -105, 32, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke(); ctx.restore(); }
function stars(ctx, t, n = 50) { for (let i = 0; i < n; i++) { ctx.globalAlpha = 0.4 + 0.5 * Math.abs(Math.sin(t * 1.3 + i)); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc((i * 211) % 1080, (i * 97) % 560 + 190, 2 + i % 2, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
// 0: desert highway at dusk; 12 helmets line up; trophy and a Las Vegas road sign on the horizon
function s0(ctx, t) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.clip(); panel(ctx, '#3b3a78', DUSK); ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.arc(540, 760, 120, 0, 7); ctx.fill();
  ctx.fillStyle = '#8d5a6a'; ctx.beginPath(); ctx.moveTo(0, 790); for (let x = 0; x <= 1080; x += 90) ctx.lineTo(x, 760 - Math.abs(Math.sin(x * 0.011)) * 110); ctx.lineTo(1080, 820); ctx.lineTo(0, 820); ctx.fill();
  ctx.fillStyle = SAND; ctx.beginPath(); ctx.roundRect(0, 800, 1080, 640, [0, 0, 40, 40]); ctx.fill(); ctx.fillStyle = '#4a4a55'; ctx.beginPath(); ctx.moveTo(500, 800); ctx.lineTo(580, 800); ctx.lineTo(900, 1440); ctx.lineTo(180, 1440); ctx.fill();
  const dash = (t * 260) % 160; ctx.fillStyle = GOLD; for (let k = -1; k < 6; k++) { const yy = 820 + k * 160 + dash; const w = lerp(4, 22, (yy - 800) / 640); ctx.fillRect(540 - w / 2, yy, w, 60 * (yy - 760) / 640); }
  const kc = pop(t, tTrophy, 0.5); if (kc > 0) { ctx.save(); ctx.globalAlpha = clamp(kc); cup(ctx, 540, 700, 0.75 * kc); ctx.restore(); }
  const ks = pop(t, at(0, 'road') - 0.1, 0.4); if (ks > 0) { ctx.save(); ctx.translate(880, 1020); ctx.scale(ks, ks); ctx.fillStyle = '#5b5b66'; ctx.fillRect(-8, 0, 16, 190); ctx.fillStyle = '#2f7d4f'; ctx.beginPath(); ctx.roundRect(-150, -120, 300, 140, 14); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke();
    text(ctx, 'LAS VEGAS', 0, -62, { size: 48, c: '#fff' }); text(ctx, 'JAN 25', 0, -6, { size: 40, c: '#fff' }); ctx.restore(); }
  const n = Math.floor(clamp((t - tTwelve + 0.2) / 1.2) * 12); for (let i = 0; i < n; i++) { const row = i < 6 ? 0 : 1, x = 120 + (i % 6) * 168 + row * 40, y = 1170 + row * 150; const kk = pop(t, tTwelve - 0.2 + i * 0.1, 0.3);
    ctx.save(); ctx.translate(x, y); ctx.scale(kk, kk); ctx.fillStyle = HEL[i % 4]; ctx.beginPath(); ctx.arc(0, 0, 52, Math.PI, Math.PI * 2.1); ctx.lineTo(48, 26); ctx.lineTo(-52, 26); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(20, 4); ctx.lineTo(70, 4); ctx.moveTo(20, 22); ctx.lineTo(66, 22); ctx.moveTo(66, -6); ctx.lineTo(66, 30); ctx.stroke(); text(ctx, String(i + 1), -8, -6, { size: 34, c: INK }); ctx.restore(); }
  ctx.restore(); title(ctx, 'THE PLAYOFF STARTS TONIGHT', 0, t); if (t > tTwelve) { ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.roundRect(330, 1000, 420, 100, 26); ctx.fill(); text(ctx, `${n} TEAMS`, 540, 1068, { size: 62, c: INK }); } }
// 1: Friday night under the mountains; a lit stadium; the matchup card
function s1(ctx, t) { panel(ctx, NIGHT, '#26345e'); stars(ctx, t);
  ctx.fillStyle = '#3a4a73'; ctx.beginPath(); ctx.moveTo(0, 720); [[160, 420], [300, 600], [470, 360], [650, 590], [820, 400], [1080, 640]].forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(1080, 760); ctx.lineTo(0, 760); ctx.fill();
  ctx.fillStyle = '#fff'; [[160, 420], [470, 360], [820, 400]].forEach(([x, y]) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 50, y + 60); ctx.lineTo(x + 50, y + 60); ctx.fill(); });
  ctx.fillStyle = '#5c6a8a'; ctx.beginPath(); ctx.ellipse(540, 960, 520, 230, 0, Math.PI, Math.PI * 2); ctx.fill(); ctx.fillStyle = TURF; ctx.beginPath(); ctx.ellipse(540, 980, 420, 130, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = CHALK; ctx.lineWidth = 3; for (let k = -4; k <= 4; k++) { ctx.beginPath(); ctx.moveTo(540 + k * 80, 865); ctx.lineTo(540 + k * 92, 1095); ctx.stroke(); }
  for (const lx of [90, 990]) { ctx.fillStyle = '#9aa7b8'; ctx.fillRect(lx - 8, 560, 16, 300); ctx.fillStyle = '#fff6c8'; ctx.fillRect(lx - 50, 540, 100, 40); ctx.globalAlpha = 0.18 + 0.05 * Math.sin(t * 3); ctx.beginPath(); ctx.moveTo(lx - 50, 580); ctx.lineTo(540, 1000); ctx.lineTo(lx + 50, 580); ctx.fill(); ctx.globalAlpha = 1; }
  const crowd = (i) => (Math.sin(t * 6 + i) > 0.6 ? -8 : 0); for (let i = 0; i < 36; i++) { const a = Math.PI + (i + 0.5) / 36 * Math.PI, x = 540 + Math.cos(a) * 480, y = 960 + Math.sin(a) * 200 + crowd(i); ctx.fillStyle = ['#e8edf3', '#f2b632', '#cfd6df'][i % 3]; ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); ctx.fill(); }
  const k1 = pop(t, tInd, 0.35), k2 = pop(t, tByu, 0.35);
  if (k1 > 0) player(ctx, lerp(-100, 380, ss(k1)), 1290, 1.0, 91, t, { mood: 'angry', lean: 10, arms: [[60, -40], [70, 20]], legs: [[-30, -20], [20, 10]], face: 1, helmet: '#e8edf3' });
  if (k2 > 0) player(ctx, lerp(1180, 700, ss(k2)), 1290, 1.0, 92, t, { mood: 'angry', lean: -10, arms: [[-60, -40], [-70, 20]], legs: [[-20, -10], [30, 20]], face: -1, skin: '#8a5a3c', helmet: '#f2b632' });
  const k = pop(t, tInd - 0.1, 0.4); if (k > 0) { ctx.save(); ctx.translate(540, 330); ctx.scale(k, k); ctx.fillStyle = 'rgba(255,255,255,0.94)'; ctx.beginPath(); ctx.roundRect(-430, -110, 860, 220, 28); ctx.fill();
    text(ctx, '#9 INDIANA', -200, -30, { size: 58, c: INK }); text(ctx, 'at', 0, -30, { size: 44, c: '#6b7787' }); if (t > tByu - 0.1) text(ctx, '#8 BYU', 230, -30, { size: 58, c: INK });
    if (t > tEight - 0.3) text(ctx, 'FRIDAY · 8 PM ET', 0, 60, { size: 50, c: '#c8302c', scale: lerp(0.6, 1, pop(t, tEight - 0.3, 0.3)) }); ctx.restore(); }
  title(ctx, 'FRIDAY NIGHT', S(1), t); }
// 2: Saturday: three game tiles drop in; four bye teams wait on a bench
function tile(ctx, y, t0, t, time, away, home) { const k = pop(t, t0, 0.35); if (k <= 0) return; ctx.save(); ctx.translate(lerp(1200, 540, ss(clamp(k))), y); ctx.fillStyle = '#1f2b4d'; ctx.beginPath(); ctx.roundRect(-440, -80, 880, 160, 22); ctx.fill();
  ctx.fillStyle = GOLD; ctx.beginPath(); ctx.roundRect(-440, -80, 220, 160, [22, 0, 0, 22]); ctx.fill(); text(ctx, time, -330, 16, { size: 52, c: INK }); text(ctx, away, 110, -24, { size: 44, c: SILVER }); text(ctx, `at ${home}`, 110, 40, { size: 58, c: '#fff' }); ctx.restore(); }
function s2(ctx, t) { panel(ctx, '#9fd0f0', '#dff0fb'); ctx.fillStyle = TURF; ctx.beginPath(); ctx.roundRect(0, 1020, 1080, 420, [0, 0, 40, 40]); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 4; for (let x = 60; x < 1080; x += 120) { ctx.beginPath(); ctx.moveTo(x, 1020); ctx.lineTo(x - 40, 1440); ctx.stroke(); }
  title(ctx, 'SATURDAY: THREE MORE', S(2), t); tile(ctx, 290, tTen - 0.15, t, '12 PM', 'IOWA', 'TENNESSEE'); tile(ctx, 480, tTex - 0.15, t, '3:30 PM', 'BOISE STATE', 'TEXAS'); tile(ctx, 670, tMia - 0.15, t, '7:30 PM', 'TEXAS TECH', 'MIAMI');
  const kb = pop(t, tBye - 0.2, 0.4); if (kb > 0) { ctx.save(); ctx.globalAlpha = clamp(kb * 1.5); ctx.fillStyle = '#7a5a3a'; ctx.fillRect(90, 1210, 900, 26); ctx.fillRect(110, 1236, 18, 70); ctx.fillRect(952, 1236, 18, 70);
    const names = ['GEORGIA', 'UTAH', 'NOTRE DAME', 'WAKE FOREST']; names.forEach((nm, i) => { const x = 200 + i * 227, tap = Math.sin(t * 5 + i * 1.7) > 0.5; player(ctx, x, 1300, 0.62, 120 + i, t, { mood: i % 2 ? 'smug' : 'neutral', arms: [[-30, 40], [tap ? 50 : 30, tap ? -60 : 40]], legs: [[-60, 40], [60, -40]], skin: ['#b8794f', '#e0b48c', '#8a5a3c', '#c99a6b'][i] });
      if (t > tBye + i * 0.35) text(ctx, nm, x, 1390, { size: 32, c: '#fff' }); }); text(ctx, 'FIRST-ROUND BYE', 540, 1120, { size: 52, c: '#fff' }); ctx.restore(); } }
// 3: the bracket drawn on the field: chalk paths become arrows that clear one at a time
function paths(ctx, t, prog = 1) { for (const a of B.arrows) { let pts = a.points; const fl = gone[a.id] != null && t >= gone[a.id]; if (fl) { pts = snake(a, (t - gone[a.id]) * 0.9); if (pts.length < 2) continue; }
    const next = !fl && ORD.find(id => !(gone[id] != null && t >= gone[id])) === a.id && t > tOne - 0.4, col = fl || next ? GOLD : CHALK;
    strokePath(ctx, pts.map(P), { w: 24, c: col, seed: 200 + a.id, amp: 0.3, prog });
    if (prog > 0.98) { const h = P(pts.at(-1)), q = P(pts.at(-2)), an = Math.atan2(h[1] - q[1], h[0] - q[0]); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(an); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(40, 0); ctx.lineTo(6, -26); ctx.lineTo(6, 26); ctx.closePath(); ctx.fill(); ctx.restore(); } } }
function s3(ctx, t) { ctx.fillStyle = TURF; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); for (let i = 0; i < 12; i++) { ctx.fillStyle = i % 2 ? TURF : TURF2; ctx.fillRect(0, 190 + i * 104, 1080, 104); }
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(0, 190 + i * 104); ctx.lineTo(1080, 190 + i * 104); ctx.stroke(); }
  title(ctx, t < tPath + 1.0 ? 'EVERY GAME CLOSES A PATH' : 'ONE WAY OUT', S(3), t, '#2f7d4f'); paths(ctx, t, ramp(t, S(3) - 0.2, 0.6));
  const done = ORD.filter(id => gone[id] != null && t >= gone[id]).length; const tEnd = gone[ORD.at(-1)] + 0.5, kc = pop(t, tEnd, 0.5); if (kc > 0) cup(ctx, 540, 840, 1.3 * kc); ctx.fillStyle = 'rgba(20,29,58,0.8)'; ctx.beginPath(); ctx.roundRect(300, 1250, 480, 90, 22); ctx.fill(); text(ctx, `CLEARED ${done}/${ORD.length}`, 540, 1310, { size: 50, c: done === ORD.length ? GOLD : '#fff' }); }
function s4(ctx, t) { panel(ctx, NIGHT, '#26345e'); stars(ctx, t, 30); ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'SAME RULE. REAL GAME.', 540, 238, { size: 58, c: INK });
  ctx.fillStyle = '#0c1226'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CAN YOU CLEAR THE BRACKET?', '#2f7d4f', 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
