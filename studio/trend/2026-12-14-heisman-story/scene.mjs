// Arrow Path trend story, 14 Dec 2026: Ohio State receiver Jeremiah Smith won the 2026 Heisman Trophy (12 Dec).
// Story first (award night, 20 touchdown catches, defenses wall him in, he finds the gap), then the field lanes become the real game.
// Generic drawn players in team colours only: no logos, marks, the trophy's statue, likenesses or footage.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, circlePts, fillPoly, pop, ramp, ss, lerp, clamp, marks, sweat } = R;
const RED = '#e0452f', GOLD = '#f3c341', SCAR = '#bb0000', GRAY = '#a7b1bc', NIGHT = '#0d1024', DEF = '#24324f', TURF = '#2e8b3e', TURF2 = '#287a37';
const B = makeBoard(57, 6, 7, 11, 2, 4); const ORD = B.order;
const c = 116, ox = 540 - (B.cols - 1) * c / 2, oy = 990 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + (B.rows - 1 - v) * c]; // mirrored so the open lane runs toward the end zone
const FIELD = [40, 430, 1000, 995];
const blockedIds = [ORD[ORD.length - 1], ORD[ORD.length - 2]];
const tWon = at(0, 'won'), tLeft = at(2, 'left'), tRight = at(2, 'right'), tGap = at(3, 'gap'), tTook = at(3, 'took'), tEnd = at(3, 'end');
const gone = {}; { let tt = tTook; ORD.forEach((id, i) => { gone[id] = tt; tt += i === 0 ? 0.5 : 0.15; }); }
const tCleared = Math.max(...Object.values(gone)) + 0.5;
const tTD = Math.min(tCleared, E(3) - 0.6);
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: tWon, file: 'impactBell_heavy_001.ogg', vol: 0.45 },
  { t: tLeft + 0.1, file: 'error_002.ogg', vol: 0.7 }, { t: tRight + 0.1, file: 'error_002.ogg', vol: 0.7 },
  { t: tGap, file: 'click_002.ogg', vol: 0.7 }, { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.8 }, { t: tTD, file: 'impactBell_heavy_001.ogg', vol: 0.4 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) - 0.15 }));

function rnd(i) { const x = Math.sin(i * 91.7 + 13.1) * 43758.5; return x - Math.floor(x); }
function panel(ctx, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function football(ctx, x, y, s = 1, rot = -0.4) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = '#8b4a22'; ctx.beginPath(); ctx.ellipse(0, 0, 34, 20, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#3a1a08'; ctx.lineWidth = 3; ctx.stroke();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(12, 0); for (let i = -8; i <= 8; i += 8) { ctx.moveTo(i, -5); ctx.lineTo(i, 5); } ctx.stroke(); ctx.restore(); }
function helmet(ctx, f, s, col, face = 1) { const [hx, hy] = f.head, r = 42 * s;
  ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(hx, hy, r, Math.PI * 1.02, Math.PI * 2.0); ctx.lineTo(hx + r, hy + r * 0.15); ctx.lineTo(hx - r, hy + r * 0.15); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#111'; ctx.lineWidth = 3 * s; ctx.stroke(); ctx.fillStyle = '#ffffff'; ctx.fillRect(hx - 5 * s, hy - r, 10 * s, r * 0.9);
  ctx.strokeStyle = '#d9d9d9'; ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.moveTo(hx + face * r * 0.55, hy + r * 0.1); ctx.lineTo(hx + face * r * 1.05, hy + r * 0.25); ctx.lineTo(hx + face * r * 0.9, hy + r * 0.75); ctx.stroke(); ctx.restore(); }
function jersey(ctx, f, x, y, s, col, trim) { const [sx, sy] = f.sh;
  const pts = [[sx - 40 * s, sy + 4 * s], [sx + 40 * s, sy + 4 * s], [x + 30 * s, y], [x - 30 * s, y]];
  fillPoly(ctx, pts, col, 7, 0.4); strokePath(ctx, pts, { w: 3 * s, c: trim, close: true, amp: 0.3 });
  ctx.fillStyle = trim; ctx.fillRect(sx - 40 * s, sy + 14 * s, 80 * s, 7 * s); }
function player(ctx, t, x, y, s, team, mood, arms, seed, legs, lean = 0) {
  const f = fig(ctx, { x, y, s, seed, t, mood, arms, lean, legs: legs || [[-16, -10], [16, 10]], c: '#f4efe6', headFill: '#7a4b30', hair: false, lw: 6 });
  const rec = team === 'r'; jersey(ctx, f, x, y, s, rec ? SCAR : DEF, rec ? GRAY : '#e8edf3'); helmet(ctx, f, s, rec ? GRAY : DEF, team === 'r' ? 1 : -1); return f; }
function title(ctx, s, t0, t, col = '#ffffff') { writeText(ctx, s, 540, 125, t0, t, { size: s.length > 18 ? 66 : 84, c: col, dur: 0.4 }); }
// award night: spotlights, flashes, a gold football trophy on a stand (not the real trophy's statue)
function stage(ctx, t) { panel(ctx, '#1b1035');
  for (let i = 0; i < 9; i++) { ctx.fillStyle = i % 2 ? '#24164a' : '#1f1240'; ctx.fillRect(i * 120, 200, 120, 1000); }
  ctx.fillStyle = '#3a2410'; ctx.fillRect(0, 1180, 1080, 260); ctx.fillStyle = '#5a3a1c'; ctx.fillRect(0, 1180, 1080, 18);
  for (const [sx, dir] of [[80, 1], [1000, -1]]) { const sw = Math.sin(t * 1.4 + (dir > 0 ? 0 : 2)) * 60;
    const g = ctx.createLinearGradient(sx, 0, 540, 1200); g.addColorStop(0, 'rgba(255,240,190,0.55)'); g.addColorStop(1, 'rgba(255,240,190,0.05)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(sx - 20, 180); ctx.lineTo(sx + 20, 180); ctx.lineTo(540 + sw + 200, 1200); ctx.lineTo(540 + sw - 200, 1200); ctx.closePath(); ctx.fill(); }
  for (let i = 0; i < 8; i++) { const k = (t * 1.7 + rnd(i + 3)) % 1; if (k < 0.1) { const n = Math.floor(t * 1.7 + rnd(i + 3)); const x = 60 + rnd(i * 5 + n) * 960, y = 1230 + rnd(i * 9 + n) * 160;
    ctx.fillStyle = `rgba(255,255,255,${1 - k / 0.1})`; ctx.beginPath(); ctx.arc(x, y, 18, 0, 7); ctx.fill(); } } }
function trophy(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#2b1a0c'; ctx.fillRect(-70, 40, 140, 70); ctx.fillStyle = GOLD; ctx.fillRect(-60, 50, 120, 10);
  ctx.fillStyle = GOLD; ctx.fillRect(-14, -20, 28, 62); ctx.save(); ctx.rotate(-0.5); ctx.fillStyle = '#e8b52e'; ctx.beginPath(); ctx.ellipse(0, -70, 70, 42, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = '#fff3c4'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-26, -70); ctx.lineTo(26, -70); for (let i = -18; i <= 18; i += 12) { ctx.moveTo(i, -80); ctx.lineTo(i, -60); } ctx.stroke(); ctx.restore();
  const sh = (Date.now ? 0 : 0); ctx.restore(); }
function field(ctx, t) { panel(ctx, NIGHT);
  for (const lx of [120, 960]) { ctx.fillStyle = '#39405f'; ctx.fillRect(lx - 6, 190, 12, 220); ctx.fillStyle = '#fff6d0'; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.arc(lx - 45 + j * 30, 190 + i * 26, 10, 0, 7); ctx.fill(); } }
  for (let i = 0; i < 120; i++) { const x = 200 + rnd(i) * 680, y = 330 + rnd(i + 400) * 80, b = Math.sin(t * 6 + i) * 3; ctx.fillStyle = [SCAR, '#4a5478', GRAY, '#5b6487'][i % 4]; ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.arc(x, y + b, 10, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1; const [fx, fy, fw, fh] = FIELD;
  for (let i = 0; i < 10; i++) { ctx.fillStyle = i % 2 ? TURF : TURF2; ctx.fillRect(fx, fy + i * fh / 10, fw, fh / 10 + 1); }
  ctx.fillStyle = SCAR; ctx.fillRect(fx, fy, fw, 110); text(ctx, 'END ZONE', 540, fy + 78, { size: 60, c: '#ffffff' });
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 5; for (let y = fy + 110; y < fy + fh; y += 98) { ctx.beginPath(); ctx.moveTo(fx, y); ctx.lineTo(fx + fw, y); ctx.stroke(); }
  ctx.lineWidth = 3; for (let y = fy + 130; y < fy + fh; y += 20) { ctx.beginPath(); ctx.moveTo(380, y); ctx.lineTo(380, y + 8); ctx.moveTo(700, y); ctx.lineTo(700, y + 8); ctx.stroke(); }
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; ctx.strokeRect(fx, fy, fw, fh); }
function lanes(ctx, t, { prog = 1, open = false, flash = {}, gone: g = {} } = {}) {
  ctx.save(); ctx.beginPath(); ctx.rect(FIELD[0], FIELD[1] + 110, FIELD[2], FIELD[3] - 110); ctx.clip();
  for (const a of B.arrows) { let pts = a.points; if (g[a.id] != null && t >= g[a.id]) { pts = snake(a, (t - g[a.id]) * 0.9); if (pts.length < 2) continue; }
    const fl = flash[a.id]; const hot = fl != null && t > fl && t < fl + 0.7; const isOpen = open && a.id === ORD[0];
    const col = isOpen ? GOLD : hot ? RED : '#e9edf2';
    strokePath(ctx, pts.map(P), { w: 24, c: '#10151f', seed: 90 + a.id, amp: 0.3, prog });
    strokePath(ctx, pts.map(P), { w: 16, c: col, seed: 100 + a.id, amp: 0.4, prog });
    if (prog >= 0.98) { const h = P(pts.at(-1)), q = P(pts.at(-2)), ang = Math.atan2(h[1] - q[1], h[0] - q[0]);
      ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(ang); ctx.fillStyle = col; ctx.strokeStyle = '#10151f'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(40, 0); ctx.lineTo(-14, -30); ctx.lineTo(-14, 30); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      if (hot) { ctx.save(); ctx.globalAlpha = 1 - (t - fl) / 0.7; text(ctx, 'SHUT', h[0], h[1] - 50, { size: 48, c: RED }); ctx.restore(); } }
    if (isOpen && !(g[a.id] != null && t >= g[a.id])) { // dotted route traced along the gap
      const k = ramp(t, tGap, 0.5); ctx.save(); ctx.setLineDash([14, 14]); ctx.lineDashOffset = -t * 60; ctx.strokeStyle = GOLD; ctx.lineWidth = 7;
      const h = P(pts.at(-1)), q = P(pts.at(-2)), d = [h[0] - q[0], h[1] - q[1]], L = Math.hypot(...d) || 1;
      ctx.beginPath(); ctx.moveTo(h[0], h[1]); ctx.lineTo(h[0] + d[0] / L * 900 * k, h[1] + d[1] / L * 900 * k); ctx.stroke(); ctx.restore(); }
  }
  ctx.restore(); }
// 0: award night
function s0(ctx, t) { stage(ctx, t); title(ctx, 'HEISMAN TROPHY 2026', 0.0, t, GOLD);
  const k = pop(t, 0.35, 0.35); if (k > 0) { ctx.save(); ctx.translate(540, 300); ctx.scale(k, k); ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.beginPath(); ctx.roundRect(-330, -70, 660, 140, 24); ctx.fill();
    text(ctx, 'JEREMIAH SMITH', 0, 10, { size: 64, c: SCAR }); text(ctx, 'OHIO STATE  ·  WIDE RECEIVER', 0, 55, { size: 34, c: '#333' }); ctx.restore(); }
  const up = ramp(t, tWon, 0.5); const f = player(ctx, t, 540, 1100, 1.15, 'r', t > tWon ? 'grin' : 'happy', [[-150, lerp(-40, -170, up)], [150, lerp(-40, -170, up)]], 31);
  const tx = 540, ty = lerp(1020, f.head[1] - 120, up); trophy(ctx, tx, ty, lerp(0.8, 1.1, up)); if (t > tWon) marks(ctx, f.head[0], f.head[1] - 260, 1, 32); }
// 1: twenty touchdown catches: footballs drop into the end zone, the count climbs
function s1(ctx, t) { field(ctx, t); title(ctx, '20 TOUCHDOWN CATCHES', S(1), t, '#ffffff');
  const t0 = S(1) + 0.2, t1 = E(1) - 0.4, n = Math.min(20, Math.floor(clamp((t - t0) / (t1 - t0)) * 20 + (t > t0 ? 1 : 0)));
  for (let i = 0; i < n; i++) { const ti = t0 + i * (t1 - t0) / 20, k = ramp(t, ti, 0.25), x = 150 + (i % 10) * 86, yE = 600 + Math.floor(i / 10) * 50, y = lerp(1300, yE, k) - Math.sin(k * Math.PI) * 200; football(ctx, x, y, 0.9, -0.4 + i * 0.2); }
  ctx.save(); ctx.fillStyle = 'rgba(5,7,13,0.85)'; ctx.beginPath(); ctx.roundRect(390, 190, 300, 120, 20); ctx.fill(); ctx.restore();
  text(ctx, `TD  ${n}`, 540, 275, { size: 80, c: GOLD, scale: 1 + 0.08 * Math.max(0, 1 - ((t - t0) % ((t1 - t0) / 20)) * 8) });
  const run = (t * 0.35) % 1, f = player(ctx, t, lerp(220, 860, ss(run)), 1250, 0.9, 'r', 'grin', [[-40, -150], [60, 40]], 33, [[-30, 20], [30, -20]].map(([a, b]) => Math.sin(t * 14) > 0 ? [a, b] : [b, a]), 10);
  if (t > at(1, 'no')) { const kk = pop(t, at(1, 'no'), 0.35); ctx.save(); ctx.translate(540, 1370); ctx.scale(kk, kk); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.roundRect(-300, -40, 600, 70, 35); ctx.fill(); text(ctx, 'MOST IN THE NATION', 0, 14, { size: 44, c: '#1b1035' }); ctx.restore(); } }
// 2: defenders spread out and become walls; left shut, right shut
function s2(ctx, t) { field(ctx, t); title(ctx, 'WALLED IN', S(2), t, '#ff9d7a');
  const k = ramp(t, S(2) + 0.3, 1.0); lanes(ctx, t, { prog: k, flash: { [blockedIds[0]]: tLeft, [blockedIds[1]]: tRight } });
  ctx.save(); ctx.globalAlpha = 1 - ramp(t, S(2) + 0.35, 0.6); for (const [x, sd] of [[260, 3], [420, 4], [660, 5], [820, 6]]) player(ctx, t, x, 900, 0.8, 'd', 'angry', [[-120, -50], [120, 50]], sd); ctx.restore();
  const tg = t > tRight ? tRight : tLeft, bump = t > tLeft ? Math.max(0, 1 - (t - tg) / 0.4) : 0, dir = t > tRight ? 1 : -1;
  const f = player(ctx, t, 540 + dir * bump * 60, 1360, 0.8, 'r', t > tLeft ? 'worried' : 'neutral', [[-50, 40], [50, 40]], 34); if (t > tRight) sweat(ctx, f.head[0] + 36, f.head[1] - 8, 0.8, t); }
// 3: the gap: gold route, lanes peel away, he runs it into the end zone
function s3(ctx, t) { field(ctx, t);
  if (t < tTD) title(ctx, 'HE FINDS THE GAP', tGap - 0.05, t, GOLD); else title(ctx, 'TOUCHDOWN!', tTD, t, GOLD);
  lanes(ctx, t, { open: true, gone });
  const k = ss(clamp((t - tTook) / Math.max(0.6, tTD - tTook))), y = lerp(1360, 520, k), x = 540 + Math.sin(k * 9) * 60 * (1 - k);
  const f = player(ctx, t, x, y, 0.8, 'r', k > 0.95 ? 'grin' : 'smug', k > 0.95 ? [[-150, -170], [150, -170]] : [[-60, -60], [80, 60]], 35, [[-30, 20], [30, -20]].map(([a, b]) => Math.sin(t * 16) > 0 || k > 0.95 ? [a, b] : [b, a]), k > 0 && k < 0.95 ? -8 : 0);
  football(ctx, f.hands[1][0] + 8, f.hands[1][1] + 4, 0.8);
  if (t > tTD) { for (let b = 0; b < 4; b++) { const bt = tTD + b * 0.18, kk = ramp(t, bt, 0.6), cx = [240, 840, 400, 700][b], cy = [560, 520, 320, 330][b];
      if (kk > 0 && kk < 1) for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; ctx.strokeStyle = [GOLD, '#ffffff', SCAR, '#ffd27a'][b]; ctx.globalAlpha = 1 - kk; ctx.lineWidth = 6; ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * 30 * kk, cy + Math.sin(a) * 30 * kk); ctx.lineTo(cx + Math.cos(a) * 150 * kk, cy + Math.sin(a) * 150 * kk); ctx.stroke(); } }
    ctx.globalAlpha = 1; } }
// 4: same rule in the real game: the field lanes shrink into the phone, the real board takes over
function s4(ctx, t) { panel(ctx, NIGHT); text(ctx, 'SAME RULE. REAL GAME.', 540, 230, { size: 62, c: GOLD });
  ctx.fillStyle = '#2b3160'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill();
  const k = ss((t - S(4) + 0.15) / 0.6); if (k < 1) { ctx.save(); ctx.globalAlpha = 1 - k; const sc = lerp(1, 0.55, k); ctx.translate(540, 990); ctx.scale(sc, sc); ctx.translate(-540, -990); lanes(ctx, t, {}); ctx.restore(); } }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CAN YOU FIND IT?', '#bb0000', 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
