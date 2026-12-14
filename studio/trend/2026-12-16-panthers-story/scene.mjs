// Arrow Path trend story, 16 Dec 2026: Panthers 52, Saints 35 (13 Dec); Carolina tied its single-game scoring record,
// touchdowns on six of its first eight drives (ESPN recap). Team names in words and plain team colours only:
// no logos, marks, likenesses or footage. Story first (stadium, drive chart, score race, the big screen's lanes clear), then the real game.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp, marks } = R;
const BLUE = '#0085ca', INK = '#101820', SIL = '#bfc0bf', SGOLD = '#d3bc8d', GOLD = '#ffd24a', NIGHT = '#0b1424';
const B = makeBoard(133, 6, 6, 10, 2, 4); const ORD = B.order;
const SCR = { x: 150, y: 470, w: 780, h: 700 }; // the stadium's big screen
const c = 110, ox = 540 - (B.cols - 1) * c / 2, oy = SCR.y + SCR.h / 2 - (B.rows - 1) * c / 2 + 20, P = ([u, v]) => [ox + u * c, oy + v * c];
const tRec = at(0, 'tied'), tCant = at(2, 'keep'), tNext1 = at(3, 'every'), tThen = at(3, 'then');
const gone = {}; { let tt = tNext1 + 0.2; ORD.forEach((id, i) => { gone[id] = tt; tt += i < 2 ? 0.55 : 0.16; }); }
const drives = [1, 1, 0, 1, 1, 0, 1, 1]; const tD0 = S(1) + 0.25, dStep = (E(1) - S(1) - 0.5) / 8;
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: tRec, file: 'impactBell_heavy_001.ogg', vol: 0.45 },
  ...drives.map((d, i) => ({ t: tD0 + i * dStep, file: d ? 'drop_002.ogg' : 'click_002.ogg', vol: d ? 0.55 : 0.4 })),
  { t: tCant, file: 'error_002.ogg', vol: 0.5 }, { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.7 }, { t: gone[ORD[1]], file: 'swish-1.wav', vol: 0.6 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function rnd(i) { const x = Math.sin(i * 91.7 + 13.1) * 43758.5; return x - Math.floor(x); }
function stadium(ctx, t, cheer = 0) {
  ctx.fillStyle = NIGHT; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill();
  for (const lx of [70, 1010]) { ctx.fillStyle = '#2a3550'; ctx.fillRect(lx - 7, 200, 14, 300); ctx.fillStyle = '#fffbe0'; ctx.shadowColor = '#fffbe0'; ctx.shadowBlur = 30; ctx.fillRect(lx - 50, 190, 100, 40); ctx.shadowBlur = 0; }
  // stands: two tiers of fans in team colours, bouncing on a cheer
  for (let r = 0; r < 7; r++) for (let i = 0; i < 26; i++) { const x = 20 + i * 41 + (r % 2) * 20, y = 1190 + r * 36, b = cheer > 0 ? Math.abs(Math.sin(t * 9 + i + r)) * 10 * cheer : Math.sin(t * 3 + i) * 1.5;
    ctx.fillStyle = (i + r * 3) % 5 === 0 ? SGOLD : [BLUE, INK, SIL, BLUE][(i + r) % 4]; ctx.beginPath(); ctx.arc(x, y - b, 15, 0, 7); ctx.fill(); ctx.fillRect(x - 14, y - b + 10, 28, 24); }
}
function screen(ctx) { const { x, y, w, h } = SCR; ctx.fillStyle = '#05080f'; ctx.beginPath(); ctx.roundRect(x - 20, y - 20, w + 40, h + 40, 24); ctx.fill();
  ctx.fillStyle = '#0f1c33'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#2a3550'; ctx.fillRect(520, y + h + 20, 40, 60); }
function scoreboard(ctx, t, pan, sai, y = 300) { ctx.fillStyle = '#05080f'; ctx.beginPath(); ctx.roundRect(170, y - 95, 740, 140, 22); ctx.fill(); ctx.strokeStyle = '#2a3550'; ctx.lineWidth = 5; ctx.stroke();
  text(ctx, 'PANTHERS', 330, y - 40, { size: 40, c: BLUE }); text(ctx, 'SAINTS', 750, y - 40, { size: 40, c: SGOLD });
  text(ctx, String(pan), 330, y + 30, { size: 80, c: '#ffffff' }); text(ctx, String(sai), 750, y + 30, { size: 80, c: '#ffffff' }); text(ctx, 'FINAL', 540, y + 10, { size: 34, c: GOLD }); }
function title(ctx, s, t0, t, col = '#ffffff') { writeText(ctx, s, 540, 115, t0, t, { size: s.length > 18 ? 64 : 82, c: col, dur: 0.4 }); }
function fireworks(ctx, t, t0, spots) { for (let b = 0; b < spots.length; b++) { const kk = ramp(t, t0 + b * 0.2, 0.7), [cx, cy, col] = spots[b];
  if (kk > 0 && kk < 1) for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; ctx.strokeStyle = col; ctx.globalAlpha = 1 - kk; ctx.lineWidth = 6; ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 30 * kk, cy + Math.sin(a) * 30 * kk); ctx.lineTo(cx + Math.cos(a) * 140 * kk, cy + Math.sin(a) * 140 * kk); ctx.stroke(); } } ctx.globalAlpha = 1; }
// 0: the stadium; the scoreboard runs up to 52-35, record banner, fireworks
function s0(ctx, t) { stadium(ctx, t, t > tRec ? 1 : 0.3); title(ctx, 'PANTHERS 52, SAINTS 35', 0, t, BLUE);
  const k = ss(clamp((t - 0.2) / 1.6)); scoreboard(ctx, t, Math.round(52 * k), Math.round(35 * k), 330);
  screen(ctx); const tk = pop(t, tRec, 0.4);
  text(ctx, 'TOUCHDOWN', 540, 760, { size: 110, c: BLUE, scale: 1 + 0.05 * Math.sin(t * 8) });
  for (let i = 0; i < 6; i++) { const x = 230 + i * 124, y = 900; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.4); ctx.fillStyle = '#8b4a22'; ctx.beginPath(); ctx.ellipse(0, 0, 40, 24, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.stroke(); ctx.restore(); }
  if (tk > 0) { ctx.save(); ctx.translate(540, 1080); ctx.scale(tk, tk); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.roundRect(-340, -50, 680, 90, 45); ctx.fill(); text(ctx, 'TIES TEAM SCORING RECORD', 0, 18, { size: 46, c: INK }); ctx.restore(); }
  fireworks(ctx, t, tRec, [[200, 520, BLUE], [880, 500, '#ffffff'], [540, 430, SIL], [300, 640, GOLD]]); }
// 1: drive chart: eight drives, six touchdowns
function s1(ctx, t) { stadium(ctx, t, 0.4); title(ctx, '6 TDs IN 8 DRIVES', S(1), t, '#ffffff'); screen(ctx);
  let n = 0; for (let i = 0; i < 8; i++) { const ti = tD0 + i * dStep, k = pop(t, ti, 0.3), x = 250 + (i % 4) * 194, y = 640 + Math.floor(i / 4) * 300;
    ctx.fillStyle = '#1b2b4a'; ctx.beginPath(); ctx.roundRect(x - 85, y - 120, 170, 240, 18); ctx.fill(); text(ctx, `DRIVE ${i + 1}`, x, y - 80, { size: 30, c: SIL });
    if (k > 0) { if (drives[i]) n++; ctx.save(); ctx.translate(x, y + 20); ctx.scale(k, k); ctx.rotate(-0.15);
      ctx.fillStyle = drives[i] ? BLUE : '#3a4660'; ctx.beginPath(); ctx.roundRect(-70, -50, 140, 100, 14); ctx.fill(); text(ctx, drives[i] ? 'TD' : '—', 0, 24, { size: 70, c: '#fff' }); ctx.restore(); } }
  ctx.fillStyle = '#05080f'; ctx.beginPath(); ctx.roundRect(390, 220, 300, 110, 20); ctx.fill(); text(ctx, `TD x ${n}`, 540, 300, { size: 70, c: GOLD }); }
// 2: the score race: Saints climb to 35, Panthers keep pulling away
function s2(ctx, t) { stadium(ctx, t, 0.2); title(ctx, '35 WASN\'T ENOUGH', S(2), t, SGOLD); screen(ctx);
  const k = ss(clamp((t - S(2) - 0.1) / (tCant - S(2) + 0.3))), base = 1110, sc = 10;
  for (const [x, v, col, lab] of [[380, 52, BLUE, 'PANTHERS'], [700, 35, SGOLD, 'SAINTS']]) { const hh = v * sc * k; ctx.fillStyle = col; ctx.fillRect(x - 90, base - hh, 180, hh);
    text(ctx, String(Math.round(v * k)), x, base - hh - 20, { size: 64, c: '#fff' }); text(ctx, lab, x, base + 50, { size: 36, c: col }); }
  const f1 = fig(ctx, { x: 175, y: 1150, s: 0.7, seed: 61, t, mood: 'grin', arms: [[-120, -150], [120, -150]], c: '#e9eef5', headFill: '#7a4b30', hair: false, lw: 5 });
  const f2 = fig(ctx, { x: 905, y: 1150, s: 0.7, seed: 62, t, mood: t > tCant ? 'cry' : 'worried', arms: [[-40, -110], [40, -110]], c: '#e9eef5', headFill: '#8a5a3c', hair: true, lw: 5 }); if (t > tCant) marks(ctx, f1.head[0], f1.head[1] - 60, 1, 63); }
// 3: the big screen turns the drives into lanes; each clear lane opens the next, the score keeps climbing
function lanes(ctx, t, prog = 1) { ctx.save(); ctx.beginPath(); ctx.rect(SCR.x, SCR.y, SCR.w, SCR.h); ctx.clip();
  for (const a of B.arrows) { let pts = a.points; const fl = gone[a.id] != null && t >= gone[a.id]; if (fl) { pts = snake(a, (t - gone[a.id]) * 0.9); if (pts.length < 2) continue; }
    const next = !fl && ORD.find(id => !(gone[id] != null && t >= gone[id])) === a.id && t > tNext1, col = fl || next ? GOLD : BLUE;
    strokePath(ctx, pts.map(P), { w: 20, c: col, seed: 100 + a.id, amp: 0.4, prog }); strokePath(ctx, pts.map(P), { w: 4, c: 'rgba(255,255,255,0.75)', seed: 130 + a.id, amp: 0.3, prog });
    if (prog > 0.98) { const h = P(pts.at(-1)), q = P(pts.at(-2)), an = Math.atan2(h[1] - q[1], h[0] - q[0]); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(an); ctx.fillStyle = col; ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(36, 0); ctx.lineTo(-12, -26); ctx.lineTo(-12, 26); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
  } ctx.restore(); }
function s3(ctx, t) { stadium(ctx, t, t > tNext1 ? 0.8 : 0.3); title(ctx, t < tThen ? 'NEXT LANE OPENS' : 'THEN THE NEXT', t < tThen ? S(3) : tThen, t, GOLD); screen(ctx); lanes(ctx, t, ramp(t, S(3) - 0.2, 0.5));
  const cleared = ORD.filter(id => gone[id] != null && t >= gone[id]).length; scoreboard(ctx, t, Math.min(52, cleared * 7), 35, 330); }
function s4(ctx, t) { stadium(ctx, t, 0.2); text(ctx, 'SAME RULE. REAL GAME.', 540, 230, { size: 62, c: GOLD });
  ctx.fillStyle = '#2b3160'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CAN YOU CLEAR THEM ALL?', BLUE, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
