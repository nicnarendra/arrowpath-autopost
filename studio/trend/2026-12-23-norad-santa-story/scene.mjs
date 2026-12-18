// Arrow Path trend story, 23 Dec 2026 (posts Tue 22 Dec 7 PM ET): NORAD Tracks Santa. Per Fox (2026): tracking from
// 6 a.m. ET on Dec 24; first call Dec 24 1955 from a newspaper ad's number reached the Continental Air Defense Command,
// where Col. Harry Shoup had staff check radar. Stars and Stripes (1 Dec 2026): 71 years. Names in words only: no
// emblems, insignia or likenesses; the colonel is a generic drawn figure.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp } = R;
const INK = '#1d2a3a', NIGHT = '#0d1a33', NIGHT2 = '#1c3460', RED = '#c8333a', GOLD = '#f2c14e', SNOW = '#f4f7fb', GREEN = '#2e7d4f', SEPIA = '#efe2c4', SEPIA2 = '#d9c59c', RADAR = '#3dff8a', ARMY = '#4b5a3a';
const B = makeBoard(637, 6, 6, 10, 2, 4); const ORD = B.order;
const c = 106, ox = 540 - (B.cols - 1) * c / 2, oy = 760 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
const tTrack = at(0, 'tracking'), tSix = at(0, 'six'), tYear = at(1, 'nineteen'), tCalled = at(1, 'called'), tAd = at(1, 'newspaper'), tReach = at(1, 'reached'), tMil = at(1, 'military');
const tCol = at(2, 'colonel'), tPick = at(2, 'picked'), tHang = at(2, 'instead'), tRadar = at(2, 'radar'), tTeam = at(2, 'team'), tSanta2 = at(2, 'santa'), tYears = at(3, 'seventy'), tPath = at(3, 'still'), tRoof = at(3, 'rooftop');
const gone = {}; { let tt = tPath; ORD.forEach((id, i) => { gone[id] = tt; tt += i < 2 ? 0.5 : 0.16; }); }
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: tSix, file: 'click_002.ogg', vol: 0.5 }, { t: tYear, file: 'drop_002.ogg', vol: 0.45 }, { t: tReach, file: 'error_002.ogg', vol: 0.35 }, { t: tPick, file: 'click_002.ogg', vol: 0.5 },
  { t: tRadar, file: 'bubble_01.ogg', vol: 0.5 }, { t: tYears, file: 'impactBell_heavy_001.ogg', vol: 0.3 },
  { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.7 }, { t: gone[ORD[1]], file: 'swish-1.wav', vol: 0.6 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function panel(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function clip(ctx) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.clip(); }
function title(ctx, s, t0, t, col = INK, bg = 'rgba(255,255,255,0.92)') { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 20 ? 56 : 72, c: col, dur: 0.4 }); }
function snow(ctx, t, n = 70, a = 0.8) { ctx.fillStyle = `rgba(255,255,255,${a})`; for (let i = 0; i < n; i++) { const x = (i * 137.5 + Math.sin(t * 0.8 + i) * 30) % 1080, y = ((i * 91 + t * (40 + (i % 5) * 12)) % 1440); ctx.beginPath(); ctx.arc(x, y, 3 + (i % 3), 0, 7); ctx.fill(); } }
function sleigh(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#2a1a10';
  for (let i = 0; i < 3; i++) { const dx = 70 + i * 55, b = Math.sin(t * 8 + i) * 4; ctx.beginPath(); ctx.ellipse(dx, b, 22, 10, 0, 0, 7); ctx.fill(); ctx.fillRect(dx - 14, b, 4, 16); ctx.fillRect(dx + 12, b, 4, 16); ctx.beginPath(); ctx.arc(dx + 24, b - 10, 8, 0, 7); ctx.fill(); }
  ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(30, -4); ctx.lineTo(200, -4); ctx.stroke();
  ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(-40, -30); ctx.lineTo(30, -30); ctx.lineTo(30, 0); ctx.quadraticCurveTo(-30, 10, -40, -30); ctx.fill(); ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-50, 14); ctx.lineTo(36, 14); ctx.stroke();
  ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(0, -42, 14, 0, 7); ctx.fill(); ctx.fillStyle = SNOW; ctx.beginPath(); ctx.arc(0, -36, 9, 0, Math.PI); ctx.fill(); ctx.restore(); }
function house(ctx, x, y, w, h, col, lit) { ctx.fillStyle = col; ctx.fillRect(x, y, w, h); ctx.fillStyle = SNOW; ctx.beginPath(); ctx.moveTo(x - 14, y); ctx.lineTo(x + w / 2, y - h * 0.55); ctx.lineTo(x + w + 14, y); ctx.fill();
  ctx.fillStyle = lit ? '#ffd774' : '#3a4a6a'; ctx.fillRect(x + w * 0.2, y + h * 0.25, w * 0.22, h * 0.25); ctx.fillRect(x + w * 0.58, y + h * 0.25, w * 0.22, h * 0.25); ctx.fillStyle = '#5a3a28'; ctx.fillRect(x + w * 0.42, y + h * 0.6, w * 0.16, h * 0.4); }
function card(ctx, k, x, y, w, h, bg, fn, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill(); fn(); ctx.restore(); }
// 0: a snowy town at night; a kid at the window with a tablet; the tracker card and the 6 AM ET clock pop in; the sleigh crosses the sky
function s0(ctx, t) { clip(ctx); panel(ctx, NIGHT, NIGHT2); ctx.fillStyle = '#fffbe6'; ctx.beginPath(); ctx.arc(880, 300, 60, 0, 7); ctx.fill(); ctx.fillStyle = NIGHT2; ctx.beginPath(); ctx.arc(905, 285, 55, 0, 7); ctx.fill();
  const sx = lerp(-260, 1300, ramp(t, 0.2, 6.5)); sleigh(ctx, sx, 300 + Math.sin(t * 2) * 20, 0.9, t);
  [[40, 900, 220, 200, '#8b3a3a', 1], [300, 960, 200, 170, '#3a5f8b', 0], [560, 900, 230, 210, '#4f7a4a', 1], [830, 950, 210, 180, '#7a5a3a', 1]].forEach(([x, y, w, h, col, l]) => house(ctx, x, y, w, h, col, l));
  ctx.fillStyle = SNOW; ctx.fillRect(0, 1120, 1080, 320); snow(ctx, t);
  card(ctx, pop(t, tTrack - 0.1, 0.4), 540, 520, 760, 130, RED, () => { text(ctx, 'NORAD TRACKS SANTA', 0, -6, { size: 60, c: '#fff' }); text(ctx, 'CHRISTMAS EVE · DEC 24', 0, 44, { size: 34, c: GOLD }); });
  card(ctx, pop(t, tSix - 0.1, 0.4), 540, 690, 420, 110, '#101828', () => { ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(-140, 0, 34, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-140, 0); ctx.lineTo(-140, 24); ctx.moveTo(-140, 0); ctx.lineTo(-140, -22); ctx.stroke(); text(ctx, '6 AM ET', 50, 20, { size: 60, c: GOLD }); });
  const f = fig(ctx, { x: 540, y: 1330, s: 1.0, seed: 501, t, mood: t > tSix ? 'grin' : 'happy', arms: [[-30, 70], [30, 70]], c: INK, headFill: '#e6b98f', lw: 6 });
  const [h1x, h1y] = f.hands[0], [h2x, h2y] = f.hands[1]; ctx.fillStyle = '#222'; ctx.beginPath(); ctx.roundRect((h1x + h2x) / 2 - 70, Math.min(h1y, h2y) - 60, 140, 95, 10); ctx.fill(); ctx.fillStyle = '#1f3a66'; ctx.fillRect((h1x + h2x) / 2 - 60, Math.min(h1y, h2y) - 52, 120, 78); ctx.fillStyle = RED; ctx.beginPath(); ctx.arc((h1x + h2x) / 2 - 20 + Math.sin(t * 2) * 30, Math.min(h1y, h2y) - 14, 7, 0, 7); ctx.fill();
  ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(f.head[0] - f.r, f.head[1] - f.r * 0.6); ctx.lineTo(f.head[0] + f.r * 0.2, f.head[1] - f.r * 2.4); ctx.lineTo(f.head[0] + f.r, f.head[1] - f.r * 0.6); ctx.fill(); ctx.fillStyle = SNOW; ctx.beginPath(); ctx.arc(f.head[0] + f.r * 0.2, f.head[1] - f.r * 2.4, 9, 0, 7); ctx.fill();
  ctx.restore(); title(ctx, 'THE SANTA TRACKER', 0, t, RED); }
// 1: 1955 in sepia: a kid with a rotary phone reads a newspaper ad; the cord runs across to a red phone at an air defense desk
function s1(ctx, t) { clip(ctx); panel(ctx, SEPIA, SEPIA2); ctx.fillStyle = 'rgba(90,60,30,0.06)'; for (let i = 0; i < 40; i++) ctx.fillRect((i * 173) % 1080, (i * 97) % 1440, 3, 40);
  card(ctx, pop(t, tYear - 0.1, 0.4), 540, 260, 300, 110, '#5a3a20', () => text(ctx, '1955', 0, 30, { size: 88, c: SEPIA }), -0.04);
  const ka = pop(t, tAd - 0.2, 0.45); if (ka > 0) { ctx.save(); ctx.translate(300, 560); ctx.rotate(-0.06); ctx.scale(ka, ka); ctx.fillStyle = '#f7efdc'; ctx.fillRect(-200, -140, 400, 280); ctx.strokeStyle = '#6b5235'; ctx.lineWidth = 3; ctx.strokeRect(-200, -140, 400, 280);
    for (let i = 0; i < 6; i++) { ctx.fillStyle = '#bfae8c'; ctx.fillRect(-180, -120 + i * 18, i % 2 ? 140 : 160, 8); } ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.strokeRect(10, -120, 175, 230); text(ctx, 'CALL', 97, -70, { size: 34, c: RED }); text(ctx, 'SANTA', 97, -28, { size: 40, c: RED }); text(ctx, 'CHRISTMAS', 97, 30, { size: 26, c: INK }); text(ctx, 'NEWSPAPER AD', -90, 110, { size: 22, c: '#6b5235' }); ctx.restore(); }
  const kid = fig(ctx, { x: 250, y: 1250, s: 0.85, seed: 511, t, mood: t > tReach ? 'shock' : 'happy', arms: [[-150, -170], [60, 90]], c: '#3a2a1a', headFill: '#e6b98f', lw: 6 });
  const [px, py] = kid.hands[0]; ctx.fillStyle = '#222'; ctx.beginPath(); ctx.ellipse(px, py - 10, 16, 34, 0.4, 0, 7); ctx.fill();
  ctx.fillStyle = '#2b2b2b'; ctx.beginPath(); ctx.roundRect(360, 1100, 120, 80, 14); ctx.fill(); ctx.strokeStyle = SEPIA; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(420, 1140, 26, 0, 7); ctx.stroke();
  const kc = ramp(t, tCalled, 1.4); if (kc > 0) { ctx.strokeStyle = '#2b2b2b'; ctx.lineWidth = 5; ctx.beginPath(); for (let i = 0; i <= 40 * kc; i++) { const u = i / 40, x = lerp(480, 760, u), y = lerp(1140, 980, u) + Math.sin(u * 30) * 10; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
  const kd = pop(t, tReach - 0.15, 0.4); if (kd > 0) { ctx.save(); ctx.translate(840, 980); ctx.scale(kd, kd); ctx.fillStyle = ARMY; ctx.fillRect(-150, 10, 300, 200); ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(-70, -40, 140, 60, 16); ctx.fill(); ctx.fillStyle = '#7a1c22'; ctx.beginPath(); ctx.roundRect(-80, -70, 160, 34, 16); ctx.fill();
    const ring = Math.sin(t * 40) > 0 && t < tCol; if (ring) { ctx.strokeStyle = RED; ctx.lineWidth = 4; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(0, -40, 110, s > 0 ? -0.6 : Math.PI - 0.5, s > 0 ? -0.1 : Math.PI + 0.0); ctx.stroke(); } } ctx.restore(); }
  card(ctx, pop(t, tMil - 0.1, 0.4), 800, 760, 400, 100, ARMY, () => text(ctx, 'AIR DEFENSE', 0, 18, { size: 50, c: SEPIA }), 0.03);
  ctx.restore(); title(ctx, t < tReach ? 'A CALL FOR SANTA' : 'WRONG NUMBER', S(1), t, '#5a3a20'); }
// 2: the radar room: a colonel answers the red phone, the sweep turns, a blip with a sleigh appears
function s2(ctx, t) { clip(ctx); panel(ctx, '#0f1c14', '#1d3324');
  const cx = 540, cy = 560, r = 330; ctx.fillStyle = '#06140b'; ctx.beginPath(); ctx.arc(cx, cy, r + 20, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(61,255,138,0.35)'; ctx.lineWidth = 3; for (const rr of [110, 220, 330]) { ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.stroke();
  const on = ramp(t, tTeam - 0.3, 0.5); if (on > 0) { const a = t * 2.6; ctx.save(); ctx.globalAlpha = on; for (let i = 0; i < 18; i++) { ctx.strokeStyle = `rgba(61,255,138,${0.5 - i * 0.027})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a - i * 0.04) * r, cy + Math.sin(a - i * 0.04) * r); ctx.stroke(); } ctx.restore(); }
  const kb = pop(t, tRadar - 0.1, 0.4); if (kb > 0) { const bx = cx + 110 + Math.sin(t) * 20, by = cy - 150; ctx.fillStyle = RADAR; ctx.beginPath(); ctx.arc(bx, by, 14 * kb, 0, 7); ctx.fill(); ctx.strokeStyle = RADAR; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(bx, by, 30 + (t * 40) % 40, 0, 7); ctx.stroke(); sleigh(ctx, bx - 60, by - 60, 0.5 * kb, t); text(ctx, 'SANTA?', bx, by + 70, { size: 36, c: RADAR }); }
  const f = fig(ctx, { x: 330, y: 1300, s: 1.25, seed: 521, t, mood: t < tHang ? 'shock' : t < tRadar ? 'neutral' : 'grin', look: 1, arms: [[-165, 95], [120, 60]], c: '#e8efe9', headFill: '#e0b48c', lw: 6 });
  const [hx, hy] = f.head, rr = f.r; ctx.fillStyle = ARMY; ctx.beginPath(); ctx.ellipse(hx, hy - rr * 0.75, rr * 1.15, rr * 0.35, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(hx - rr * 1.25, hy - rr * 0.8, rr * 2.5, rr * 0.2);
  const [sx, sy] = f.sh; ctx.fillStyle = ARMY; ctx.beginPath(); ctx.moveTo(sx - rr * 1.2, sy); ctx.lineTo(sx + rr * 1.2, sy); ctx.lineTo(sx + rr * 0.8, sy + rr * 2.6); ctx.lineTo(sx - rr * 0.8, sy + rr * 2.6); ctx.closePath(); ctx.fill(); ctx.fillStyle = GOLD; for (const d of [-1, 1]) ctx.fillRect(sx + d * rr * 0.9 - 10, sy + 4, 20, 8);
  if (t > tTeam - 0.2) { const f2 = fig(ctx, { x: 860, y: 1330, s: 0.95, seed: 522, t, mood: t > tRadar ? 'shock' : 'neutral', look: -1, arms: [[-120 + Math.sin(t * 3) * 6, -150], [60, 80]], c: '#e8efe9', headFill: '#8a5a3c', lw: 6 }); const [s2x, s2y] = f2.sh, r2 = f2.r; ctx.fillStyle = ARMY; ctx.beginPath(); ctx.moveTo(s2x - r2 * 1.2, s2y); ctx.lineTo(s2x + r2 * 1.2, s2y); ctx.lineTo(s2x + r2 * 0.8, s2y + r2 * 2.6); ctx.lineTo(s2x - r2 * 0.8, s2y + r2 * 2.6); ctx.closePath(); ctx.fill(); }
  if (t > tPick - 0.1) { const [px, py] = f.hands[0]; ctx.save(); ctx.translate(px + 6, py + 26); ctx.rotate(-0.35); ctx.fillStyle = '#7a1c22'; ctx.beginPath(); ctx.roundRect(-9, -42, 18, 84, 9); ctx.fill(); ctx.beginPath(); ctx.ellipse(-4, -42, 16, 12, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(-4, 42, 16, 12, 0, 0, 7); ctx.fill(); ctx.restore(); }
  const k3 = pop(t, tHang - 0.1, 0.35); if (k3 > 0 && t < tTeam) card(ctx, k3, 720, 1060, 460, 100, '#fff', () => text(ctx, 'A CHILD ON THE LINE', 0, 16, { size: 40, c: RED }), -0.03);
  card(ctx, pop(t, tTeam - 0.1, 0.35), 620, 960, 460, 100, RADAR, () => text(ctx, 'CHECK THE RADAR', 0, 18, { size: 46, c: '#06140b' }), 0.02);
  ctx.restore(); title(ctx, t < tHang ? 'THE COLONEL PICKS UP' : 'FIND SANTA', S(2), t, '#1d3324'); }
// 3: snowy rooftops from above; the sleigh routes are arrows that clear one at a time
function s3(ctx, t) { clip(ctx); panel(ctx, '#15284a', '#203a66');
  for (let v = 0; v < 6; v++) for (let u = 0; u < 6; u++) { const [x, y] = P([u, v]); ctx.fillStyle = ['#8b3a3a', '#3a5f8b', '#4f7a4a', '#7a5a3a'][(u + v * 3) % 4]; ctx.beginPath(); ctx.roundRect(x - 44, y - 44, 88, 88, 8); ctx.fill(); ctx.fillStyle = SNOW; ctx.beginPath(); ctx.roundRect(x - 40, y - 40, 80, 38, 6); ctx.fill(); ctx.fillStyle = '#5a3a28'; ctx.fillRect(x + 18, y - 34, 14, 14); }
  snow(ctx, t, 40, 0.5);
  const prog = ramp(t, S(3) - 0.2, 0.6), next = ORD.find(id => !(gone[id] != null && t >= gone[id]));
  for (const a of B.arrows) { let pts = a.points; const fl = gone[a.id] != null && t >= gone[a.id]; if (fl) { pts = snake(a, (t - gone[a.id]) * 0.9); if (pts.length < 2) continue; }
    const hot = fl || (a.id === next && t > tPath - 0.3); ctx.setLineDash(hot ? [] : [18, 14]); strokePath(ctx, pts.map(P), { w: hot ? 12 : 9, c: hot ? GOLD : '#ffffff', seed: 640 + a.id, amp: 0.2, prog }); ctx.setLineDash([]);
    if (prog > 0.98) { const h = P(pts.at(-1)), q = P(pts.at(-2)), an = Math.atan2(h[1] - q[1], h[0] - q[0]); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(an); ctx.fillStyle = hot ? GOLD : '#fff'; ctx.beginPath(); ctx.moveTo(28, 0); ctx.lineTo(-8, -20); ctx.lineTo(-8, 20); ctx.closePath(); ctx.fill(); ctx.restore();
      const tl = P(pts[0]); ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(tl[0], tl[1], 20, 0, 7); ctx.fill(); ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.stroke(); } }
  card(ctx, pop(t, tYears - 0.1, 0.4), 540, 245, 520, 90, RED, () => text(ctx, '71 YEARS LATER', 0, 18, { size: 50, c: '#fff' }));
  const done = ORD.filter(id => gone[id] != null && t >= gone[id]).length; ctx.fillStyle = 'rgba(13,26,51,0.9)'; ctx.beginPath(); ctx.roundRect(250, 1300, 580, 90, 22); ctx.fill(); text(ctx, `ROOFTOPS CLEARED ${done}/${ORD.length}`, 540, 1360, { size: 46, c: done === ORD.length ? GOLD : '#fff' });
  ctx.restore(); title(ctx, t < tRoof + 0.6 ? "FOLLOW SANTA'S ROUTE" : 'ONE ROOFTOP AT A TIME', S(3), t, RED); }
function s4(ctx, t) { panel(ctx, NIGHT, NIGHT2); snow(ctx, t, 50, 0.6); ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'SAME RULE. REAL GAME.', 540, 238, { size: 58, c: INK });
  ctx.fillStyle = '#05080f'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, "CAN YOU CLEAR SANTA'S ROUTE?", RED, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
