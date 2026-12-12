// Arrow Path trend story, 13 Dec 2026: NBA Cup final (Celtics 94, Spurs 84, 11 Dec, Indianapolis).
// Story first (arena, defense locks the lanes, the one open lane, final score), then the court lanes become the real game.
// Generic drawn players in team colours only: no logos, marks, likenesses or footage.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake, isFree } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, circlePts, fillPoly, pop, ramp, ss, lerp, clamp, marks, sweat, crossMark } = R;
const RED = '#e0452f', GOLD = '#f3c341', CEL = '#1f8a4c', SPR = '#2a2c31', SIL = '#c7ccd3', NAVY = '#131a2e', WOOD = '#c98f57';
const B = makeBoard(23, 6, 7, 11, 2, 4); const ORD = B.order;
const c = 116, ox = 540 - (B.cols - 1) * c / 2, oy = 975 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
const blockedIds = [ORD[ORD.length - 1], ORD[ORD.length - 2]];
const tPass = at(2, 'pass'), tDrive = at(2, 'drive'), tOpen = at(3, 'open'), tFound = at(3, 'found'), tWon = at(3, 'won'), tScore = at(3, 'ninety');
const gone = {}; { let tt = tFound + 0.1; ORD.forEach((id, i) => { gone[id] = tt; tt += i === 0 ? 0.55 : 0.17; }); }
const tCleared = Math.max(...Object.values(gone)) + 0.6;
// sound cues: blocked buzz on both tries, swish on the open lane, bell on the final score
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: tPass + 0.15, file: 'error_002.ogg', vol: 0.7 }, { t: tDrive + 0.15, file: 'error_002.ogg', vol: 0.7 },
  { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.8 }, { t: tScore, file: 'impactBell_heavy_001.ogg', vol: 0.5 }]));
// real game clip goes into the phone during line 4 (insert_real.py reads this)
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.5, t1: S(5) - 0.2 }));

function rnd(i) { const x = Math.sin(i * 91.7 + 13.1) * 43758.5; return x - Math.floor(x); }
function arena(ctx, t) {
  ctx.fillStyle = NAVY; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill();
  for (let i = 0; i < 150; i++) { const x = 20 + rnd(i) * 1040, y = 330 + rnd(i + 500) * 120, b = Math.sin(t * 6 + i) * 3;
    ctx.fillStyle = ['#3b4566', '#4a5478', CEL, '#5b6487', SIL][i % 5]; ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(x, y + b, 11, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 6; i++) { const k = (t * 1.3 + rnd(i + 40)) % 1; if (k < 0.12) { const x = 40 + rnd(i * 7 + Math.floor(t * 1.3)) * 1000, y = 340 + rnd(i * 3 + Math.floor(t * 1.3)) * 100;
    ctx.fillStyle = `rgba(255,255,255,${1 - k / 0.12})`; ctx.beginPath(); ctx.arc(x, y, 14, 0, 7); ctx.fill(); } }
  // court
  ctx.fillStyle = WOOD; ctx.fillRect(40, 470, 1000, 955);
  ctx.strokeStyle = 'rgba(90,50,20,0.18)'; ctx.lineWidth = 2; for (let y = 500; y < 1425; y += 34) { ctx.beginPath(); ctx.moveTo(40, y); ctx.lineTo(1040, y); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 6; ctx.strokeRect(40, 470, 1000, 955);
  ctx.fillStyle = 'rgba(31,138,76,0.25)'; ctx.fillRect(380, 470, 320, 400); ctx.strokeRect(380, 470, 320, 400);
  ctx.beginPath(); ctx.arc(540, 870, 160, 0, Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(120, 470); ctx.lineTo(120, 640); ctx.arc(540, 560, 440, Math.PI - 0.2, 0.2, true); ctx.lineTo(960, 470); ctx.stroke();
  ctx.beginPath(); ctx.arc(540, 1425, 150, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.fillRect(470, 500, 140, 8); strokePath(ctx, circlePts(540, 535, 34, 18, 20), { w: 6, c: '#ff7a2f', seed: 9, close: true, amp: 0.2 });
}
function scoreboard(ctx, t) {
  const fin = t >= tScore; const k = fin ? pop(t, tScore, 0.35) : 1;
  ctx.fillStyle = '#05070d'; ctx.beginPath(); ctx.roundRect(150, 175, 780, 135, 20); ctx.fill(); ctx.strokeStyle = '#39415e'; ctx.lineWidth = 5; ctx.stroke();
  const sa = fin ? 84 : 72, bo = fin ? 94 : 76;
  text(ctx, 'SPURS', 270, 262, { size: 50, c: SIL }); text(ctx, 'CELTICS', 810, 262, { size: 50, c: '#7fe0a6' });
  ctx.save(); ctx.translate(540, 245); ctx.scale(k, k); text(ctx, `${sa}  -  ${bo}`, 0, 22, { size: 84, c: GOLD }); ctx.restore();
  text(ctx, fin ? 'FINAL' : '4th QTR  6:19 LEFT', 540, 300, { size: 34, c: fin ? '#7fe0a6' : '#ff9d7a' });
}
function title(ctx, s, t0, t, col = '#ffffff') { writeText(ctx, s, 540, 125, t0, t, { size: s.length > 20 ? 64 : 82, c: col, dur: 0.4 }); }
function jersey(ctx, f, x, y, s, col, trim) { // tank top on a stick figure, plain colours
  const [sx, sy] = f.sh; fillPoly(ctx, [[sx - 30 * s, sy + 8 * s], [sx + 30 * s, sy + 8 * s], [x + 34 * s, y], [x - 34 * s, y]], col, 7, 0.4);
  strokePath(ctx, [[sx - 30 * s, sy + 8 * s], [sx + 30 * s, sy + 8 * s], [x + 34 * s, y], [x - 34 * s, y]], { w: 3 * s, c: trim, close: true, amp: 0.3 }); }
function player(ctx, t, x, y, s, team, mood, arms, seed, legs) {
  const f = fig(ctx, { x, y, s, seed, t, mood, arms, legs: legs || [[-16, -10], [16, 10]], c: '#f4efe6', headFill: '#8a5a3c', hair: false, lw: 6 });
  jersey(ctx, f, x, y, s, team === 'c' ? CEL : SPR, team === 'c' ? '#fff' : SIL); return f; }
function ball(ctx, x, y, r = 24) { ctx.fillStyle = '#ef7d2d'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.strokeStyle = '#3a1d0b'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x + r, y); ctx.moveTo(x, y - r); ctx.lineTo(x, y + r); ctx.stroke(); }
function lanes(ctx, t, { prog = 1, ring = false, shake = {}, gone: g = {} } = {}) {
  ctx.save(); ctx.beginPath(); ctx.rect(40, 470, 1000, 955); ctx.clip();
  for (const a of B.arrows) { let pts = a.points; if (g[a.id] != null && t >= g[a.id]) { pts = snake(a, (t - g[a.id]) * 0.9); if (pts.length < 2) continue; }
    let sx = 0; const sh = shake[a.id]; if (sh != null && t > sh && t < sh + 0.45) sx = Math.sin((t - sh) * 60) * 10;
    const isOpen = a.id === ORD[0] && ring;
    ctx.save(); ctx.translate(sx, 0);
    strokePath(ctx, pts.map(P), { w: 22, c: isOpen ? GOLD : CEL, seed: 100 + a.id, amp: 0.4, prog });
    strokePath(ctx, pts.map(P), { w: 4, c: 'rgba(255,255,255,0.7)', seed: 130 + a.id, amp: 0.3, prog });
    if (prog >= 0.98) { const h = P(pts.at(-1)), q = P(pts.at(-2)), ang = Math.atan2(h[1] - q[1], h[0] - q[0]);
      ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(ang); ctx.fillStyle = isOpen ? GOLD : CEL; ctx.strokeStyle = '#fff'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(40, 0); ctx.lineTo(-14, -30); ctx.lineTo(-14, 30); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
    if (sh != null && t > sh) { const h = P(pts.at(-1)); crossMark(ctx, h[0], h[1] - 4, ramp(t, sh, 0.25), 1.6, 200 + a.id); }
    if (isOpen && !(g[a.id] != null && t >= g[a.id])) { const h = P(pts.at(-1)); strokePath(ctx, circlePts(h[0], h[1], 66, 66, 26), { w: 8, c: GOLD, seed: 150, close: true, prog: ramp(t, tOpen, 0.3) }); }
    ctx.restore(); }
  ctx.restore();
}
// 0: hook: arena, score, a Spurs guard bringing the ball up against Boston's defense
function s0(ctx, t) { arena(ctx, t); scoreboard(ctx, t); title(ctx, 'NBA CUP FINAL', 0.0, t, GOLD);
  if (t > at(0, 'spurs') - 0.05) { const k = pop(t, at(0, 'spurs') - 0.05, 0.3); ctx.save(); ctx.translate(540, 420); ctx.scale(k, k); ctx.fillStyle = 'rgba(5,7,13,0.88)'; ctx.beginPath(); ctx.roundRect(-250, -48, 500, 84, 42); ctx.fill(); text(ctx, 'SPURS vs CELTICS', 0, 18, { size: 56, c: '#ffffff' }); ctx.restore(); }
  for (const [x, y, sd] of [[330, 900, 3], [540, 820, 4], [750, 900, 5]]) player(ctx, t, x, y + Math.sin(t * 5 + sd) * 4, 0.85, 'c', 'angry', [[-110, -60], [110, 60]], sd);
  const bx = 540, by = 1300; const f = player(ctx, t, bx, by, 1, 's', 'worried', [[-30, -10], [40, 20]], 8);
  const b = Math.abs(Math.sin(t * 7)); ball(ctx, f.hands[1][0] + 10, f.hands[1][1] + 10 + b * 90); }
// 1: the defenders spread into lanes, which become arrows on the court
function s1(ctx, t) { arena(ctx, t); scoreboard(ctx, t); title(ctx, 'EVERY LANE LOCKED', S(1), t, '#ff9d7a');
  const k = ramp(t, S(1) + 0.15, 1.1); lanes(ctx, t, { prog: k });
  ctx.save(); ctx.globalAlpha = 1 - ramp(t, S(1) + 0.2, 0.6); for (const [x, y, sd] of [[330, 900, 3], [540, 820, 4], [750, 900, 5]]) player(ctx, t, x, y, 0.85, 'c', 'angry', [[-110, -60], [110, 60]], sd); ctx.restore(); }
// 2: every try bounces off a lane
function s2(ctx, t) { arena(ctx, t); scoreboard(ctx, t); title(ctx, 'BLOCKED. BLOCKED.', S(2), t, RED);
  const shake = { [blockedIds[0]]: tPass, [blockedIds[1]]: tDrive }; lanes(ctx, t, { shake });
  const f = player(ctx, t, 150, 1330, 0.8, 's', t > tPass ? 'cry' : 'worried', [[-20, 10], [120, -60]], 8, [[-14, -8], [14, 8]]); sweat(ctx, f.head[0] + 34, f.head[1] - 6, 0.8, t);
  const tg = t > tDrive ? tDrive : tPass, h = P(B.arrows.find(a => a.id === (t > tDrive ? blockedIds[1] : blockedIds[0])).points.at(-1)), d = clamp((t - tg + 0.35) / 0.35);
  const bx = d < 1 ? lerp(f.hands[1][0], h[0], d) : lerp(h[0], f.hands[1][0], clamp((t - tg) / 0.5)), by = d < 1 ? lerp(f.hands[1][1], h[1], d) - Math.sin(d * Math.PI) * 120 : lerp(h[1], f.hands[1][1], clamp((t - tg) / 0.5));
  if (t > tPass - 0.35) ball(ctx, bx, by); }
// 3: the one open lane, Boston's run, final score
function s3(ctx, t) { arena(ctx, t); scoreboard(ctx, t);
  if (t < tWon) title(ctx, 'ONE LANE OPEN', tOpen - 0.05, t, GOLD); else title(ctx, 'CELTICS WIN THE CUP', tWon, t, '#7fe0a6');
  lanes(ctx, t, { ring: true, gone });
  if (t > tCleared - 0.3) { const k = ramp(t, tCleared - 0.3, 0.4);
    for (let i = 0; i < 70; i++) { const x = rnd(i + 900) * 1080, y = ((t - tCleared) * (180 + rnd(i) * 160) + rnd(i + 70) * 1400) % 1400; ctx.fillStyle = [GOLD, CEL, '#ffffff', '#7fe0a6'][i % 4]; ctx.globalAlpha = k; ctx.fillRect(x, y, 14, 22); }
    ctx.globalAlpha = 1; const f = player(ctx, t, 540, 1250, 1.05, 'c', 'grin', [[-150, -170], [150, -170]], 21); marks(ctx, f.head[0], f.head[1] - 70, 1, 22);
    // generic trophy
    const s = pop(t, tCleared, 0.4), tx = 540, ty = f.head[1] - 160; if (s > 0) { ctx.save(); ctx.translate(tx, ty); ctx.scale(s, s); fillPoly(ctx, [[-50, -60], [50, -60], [30, 10], [-30, 10]], GOLD, 3, 0.3); ctx.fillStyle = GOLD; ctx.fillRect(-10, 10, 20, 34); ctx.fillRect(-40, 44, 80, 16); ctx.restore(); } } }
// 4: same rule in the real game: the court lanes shrink into the phone, the real board takes over
function s4(ctx, t) { ctx.fillStyle = NAVY; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill();
  text(ctx, 'SAME RULE. REAL GAME.', 540, 230, { size: 62, c: '#7fe0bd' });
  ctx.fillStyle = '#2b3160'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill();
  const k = ss((t - S(4) + 0.15) / 0.6); if (k < 1) { ctx.save(); ctx.globalAlpha = 1 - k; const sc = lerp(1, 0.55, k); ctx.translate(540, 975); ctx.scale(sc, sc); ctx.translate(-540, -975); lanes(ctx, t, {}); ctx.restore(); } }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CAN YOU FIND IT?', '#1f8a4c', 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
