// Arrow Path trend story, 24 Dec 2026 (posts Wed 23 Dec 7 PM ET, on Festivus): Festivus, 23 Dec. Per History.com: real-life
// tradition begun by writer Dan O'Keefe's father in 1966; "Seinfeld" episode "The Strike" aired 18 Dec 1997; unadorned aluminum
// pole; airing of grievances; feats of strength, over when the head of the household is pinned. Show and names in words only:
// no characters, likenesses, set or footage from the show.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp } = R;
const INK = '#22252b', TEAL = '#1f6f78', ORANGE = '#e8742a', CREAM = '#f6efe2', WALL = '#e9dcc4', WOOD = '#8a5a36', ALU = '#c9ced6', ALU2 = '#8e959f', RED = '#c8333a', MAT = '#2b5c8a', MAT2 = '#264f78', GOLD = '#f2c14e';
const B = makeBoard(659, 6, 6, 10, 2, 4); const ORD = B.order;
const c = 106, ox = 540 - (B.cols - 1) * c / 2, oy = 780 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
const tFest = at(0, 'festivus'), tDec = at(0, 'december'), tRest = at(0, 'rest'), tWriter = at(1, 'writer'), tY1 = at(1, 'nineteen'), tShow = at(1, 'seinfeld');
const tNoTree = at(2, 'tree'), tPole = at(2, 'aluminum'), tAir = at(2, 'airing'), tFeat = at(3, 'feats'), tPath = at(3, 'over'), tPin = at(3, 'pinned');
const gone = {}; { let tt = tPath; ORD.forEach((id, i) => { gone[id] = tt; tt += i < 2 ? 0.5 : 0.16; }); }
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: tFest, file: 'drop_002.ogg', vol: 0.45 }, { t: tDec, file: 'click_002.ogg', vol: 0.5 }, { t: tY1, file: 'click_002.ogg', vol: 0.45 }, { t: tShow, file: 'bubble_01.ogg', vol: 0.5 },
  { t: tPole, file: 'impactBell_heavy_001.ogg', vol: 0.3 }, { t: tAir, file: 'error_002.ogg', vol: 0.35 },
  { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.7 }, { t: gone[ORD[1]], file: 'swish-1.wav', vol: 0.6 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function panel(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function clip(ctx) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.clip(); }
function title(ctx, s, t0, t, col = INK, bg = 'rgba(255,255,255,0.92)') { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 20 ? 56 : 72, c: col, dur: 0.4 }); }
function card(ctx, k, x, y, w, h, bg, fn, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill(); fn(); ctx.restore(); }
function pole(ctx, x, yb, h, k = 1) { if (k <= 0) return; const hh = h * k; const g = ctx.createLinearGradient(x - 14, 0, x + 14, 0); g.addColorStop(0, ALU2); g.addColorStop(0.45, '#f4f6f9'); g.addColorStop(1, ALU2); ctx.fillStyle = g; ctx.fillRect(x - 12, yb - hh, 24, hh); ctx.fillStyle = ALU2; ctx.beginPath(); ctx.ellipse(x, yb, 70, 16, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fillRect(x - 6, yb - hh + 10, 4, hh - 20); }
function room(ctx) { panel(ctx, WALL, '#dccbac'); ctx.fillStyle = '#c9b38c'; ctx.fillRect(0, 1060, 1080, 380); ctx.fillStyle = WOOD; ctx.fillRect(0, 1050, 1080, 14); ctx.fillStyle = '#f2e6cf'; ctx.fillRect(700, 300, 260, 300); ctx.strokeStyle = WOOD; ctx.lineWidth = 10; ctx.strokeRect(700, 300, 260, 300); ctx.beginPath(); ctx.moveTo(830, 300); ctx.lineTo(830, 600); ctx.moveTo(700, 450); ctx.lineTo(960, 450); ctx.stroke(); }
// 0: a living room with a bare aluminum pole; the date and the banner pop in; two people cheer
function s0(ctx, t) { clip(ctx); room(ctx); pole(ctx, 540, 1120, 760, ramp(t, 0.1, 0.8));
  card(ctx, pop(t, tFest - 0.1, 0.4), 540, 330, 640, 140, TEAL, () => { text(ctx, 'HAPPY FESTIVUS', 0, 24, { size: 72, c: CREAM }); }, -0.03);
  card(ctx, pop(t, tDec - 0.1, 0.4), 230, 560, 240, 240, '#fff', () => { ctx.fillStyle = RED; ctx.fillRect(-120, -120, 240, 64); text(ctx, 'DEC', 0, -72, { size: 44, c: '#fff' }); text(ctx, '23', 0, 80, { size: 130, c: INK }); });
  card(ctx, pop(t, tRest - 0.1, 0.4), 540, 760, 680, 90, ORANGE, () => text(ctx, 'THE HOLIDAY FOR THE REST OF US', 0, 16, { size: 40, c: '#fff' }), 0.02);
  const cheer = t > tRest ? Math.sin(t * 8) * 12 : 0;
  fig(ctx, { x: 290, y: 1300, s: 1.05, seed: 601, t, mood: 'grin', arms: [[-150 + cheer, -170], [150, 170]], c: INK, headFill: '#e3b48c', lw: 6 });
  fig(ctx, { x: 800, y: 1300, s: 1.0, seed: 602, t, mood: 'happy', arms: [[-150, -170], [150 - cheer, 170]], c: INK, headFill: '#8a5a3c', lw: 6 });
  ctx.restore(); title(ctx, 'IT\u2019S FESTIVUS', 0, t, TEAL); }
// 1: where it came from: 1966 family table with a notebook, then a 1997 TV set with a laugh track
function s1(ctx, t) { clip(ctx); panel(ctx, '#f3ead8', '#e5d6b8');
  ctx.strokeStyle = WOOD; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(140, 720); ctx.lineTo(940, 720); ctx.stroke();
  const k1 = pop(t, tY1 - 0.1, 0.4), k2 = pop(t, tShow - 0.1, 0.4); ctx.fillStyle = WOOD; for (const [x, k] of [[300, k1], [780, k2]]) if (k > 0) { ctx.beginPath(); ctx.arc(x, 720, 22 * k, 0, 7); ctx.fill(); }
  card(ctx, k1, 300, 640, 220, 90, TEAL, () => text(ctx, '1966', 0, 30, { size: 72, c: CREAM }));
  card(ctx, k2, 780, 640, 220, 90, ORANGE, () => text(ctx, '1997', 0, 30, { size: 72, c: '#fff' }));
  const kw = pop(t, tWriter - 0.15, 0.45); if (kw > 0) { ctx.save(); ctx.translate(300, 1020); ctx.scale(kw, kw); ctx.fillStyle = WOOD; ctx.fillRect(-230, 60, 460, 30); ctx.fillRect(-200, 90, 20, 140); ctx.fillRect(180, 90, 20, 140); ctx.restore();
    fig(ctx, { x: 200, y: 1250, s: 0.8, seed: 611, t, mood: 'happy', arms: [[30, 70], [100, 80]], c: INK, headFill: '#e9c29b', lw: 5 }); fig(ctx, { x: 400, y: 1250, s: 0.65, seed: 612, t, mood: 'grin', arms: [[-100, -80], [20, 40]], c: INK, headFill: '#e9c29b', lw: 5 });
    ctx.fillStyle = '#fffdf6'; ctx.save(); ctx.translate(300, 1060); ctx.rotate(-0.08); ctx.fillRect(-60, -24, 120, 30); ctx.strokeStyle = '#9aa'; ctx.lineWidth = 2; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-50, -16 + i * 8); ctx.lineTo(50, -16 + i * 8); ctx.stroke(); } ctx.restore(); text(ctx, "A WRITER'S FAMILY", 300, 880, { size: 34, c: TEAL }); }
  if (k2 > 0) { ctx.save(); ctx.translate(780, 1060); ctx.scale(k2, k2); ctx.fillStyle = '#5b4636'; ctx.beginPath(); ctx.roundRect(-190, -150, 380, 290, 26); ctx.fill(); ctx.fillStyle = '#6bb3c9'; ctx.beginPath(); ctx.roundRect(-160, -125, 270, 220, 30); ctx.fill();
    ctx.fillStyle = '#2a3f50'; ctx.fillRect(-160, 20, 270, 75); for (let i = 0; i < 3; i++) { const b = Math.abs(Math.sin(t * 5 + i)) * 10; ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-110 + i * 85, -20 - b, 18, 0, 7); ctx.fill(); ctx.fillRect(-114 + i * 85, -4 - b, 8, 50); }
    ctx.fillStyle = '#ccc'; ctx.beginPath(); ctx.arc(150, -60, 16, 0, 7); ctx.arc(150, 0, 16, 0, 7); ctx.fill(); ctx.fillRect(-150, 140, 30, 40); ctx.fillRect(120, 140, 30, 40); ctx.restore();
    if (t > tShow + 0.3) { const a = clamp((t - tShow - 0.3) * 3, 0, 1); ctx.globalAlpha = a; text(ctx, 'HA HA HA', 780 + Math.sin(t * 6) * 6, 870, { size: 48, c: ORANGE }); ctx.globalAlpha = 1; } text(ctx, 'SEINFELD MADE IT FAMOUS', 780, 1290, { size: 34, c: ORANGE }); }
  ctx.restore(); title(ctx, 'WHERE IT CAME FROM', S(1), t, TEAL); }
// 2: the bare pole replaces a tree (tree crossed out), then a man at the dinner table airs grievances while the other covers his ears
function s2(ctx, t) { clip(ctx); room(ctx);
  const kt = pop(t, S(2) - 0.1, 0.4); if (kt > 0 && t < tAir) { ctx.save(); ctx.translate(250, 720); ctx.scale(kt, kt); ctx.fillStyle = '#2e7d4f'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(0, -260 + i * 90); ctx.lineTo(-90 - i * 30, -120 + i * 90); ctx.lineTo(90 + i * 30, -120 + i * 90); ctx.fill(); } ctx.fillStyle = WOOD; ctx.fillRect(-18, 150, 36, 60);
    if (t > tNoTree - 0.1) { const k = ramp(t, tNoTree - 0.1, 0.3); ctx.strokeStyle = RED; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(-170, -250); ctx.lineTo(lerp(-170, 170, k), lerp(-250, 200, k)); ctx.stroke(); } ctx.restore(); }
  pole(ctx, t < tAir ? 560 : 1010, 1120, 760, ramp(t, tPole - 0.2, 0.6)); if (t > tPole && t < tAir) card(ctx, pop(t, tPole, 0.3), 560, 250, 440, 80, ALU2, () => text(ctx, 'NO DECORATIONS', 0, 15, { size: 42, c: '#fff' }));
  if (t > tAir - 0.3) { const k = ramp(t, tAir - 0.3, 0.4); ctx.globalAlpha = k; ctx.fillStyle = WOOD; ctx.fillRect(120, 1100, 760, 26); ctx.fillRect(160, 1126, 22, 160); ctx.fillRect(820, 1126, 22, 160); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(500, 1094, 70, 14, 0, 0, 7); ctx.fill();
    const rant = Math.sin(t * 9) * 20; fig(ctx, { x: 290, y: 1300, s: 1.1, seed: 621, t, mood: 'angry', arms: [[-120 + rant, -160], [80, 40]], c: INK, headFill: '#e3b48c', lw: 6 });
    fig(ctx, { x: 700, y: 1300, s: 1.0, seed: 622, t, mood: 'worried', look: -1, arms: [[-170, -60], [170, 60]], c: INK, headFill: '#c98f63', lw: 6 });
    const lines = ['YOU NEVER CALL!', 'MY LEFTOVERS?!', 'THAT SWEATER...']; lines.forEach((s, i) => { const kk = pop(t, tAir + 0.3 + i * 0.6, 0.3); card(ctx, kk, 360 + i * 60, 420 + i * 150, 520, 110, '#fff', () => { text(ctx, s, 0, 16, { size: 46, c: RED }); }, (i - 1) * 0.05); });
    ctx.globalAlpha = 1; }
  ctx.restore(); title(ctx, t < tAir ? 'NO TREE. JUST A POLE.' : 'THE AIRING OF GRIEVANCES', S(2), t, t < tAir ? TEAL : RED); }
// 3: a wrestling mat from above; the moves are arrows that clear one at a time; two arm-wrestlers at the edge
function s3(ctx, t) { clip(ctx); panel(ctx, MAT2, MAT); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(540, 780, 440, 0, 7); ctx.stroke(); ctx.strokeStyle = 'rgba(232,116,42,0.5)'; ctx.beginPath(); ctx.arc(540, 780, 120, 0, 7); ctx.stroke();
  const prog = ramp(t, S(3) - 0.2, 0.6), next = ORD.find(id => !(gone[id] != null && t >= gone[id]));
  for (const a of B.arrows) { let pts = a.points; const fl = gone[a.id] != null && t >= gone[a.id]; if (fl) { pts = snake(a, (t - gone[a.id]) * 0.9); if (pts.length < 2) continue; }
    const hot = fl || (a.id === next && t > tPath - 0.3); ctx.setLineDash(hot ? [] : [18, 14]); strokePath(ctx, pts.map(P), { w: hot ? 12 : 9, c: hot ? GOLD : CREAM, seed: 660 + a.id, amp: 0.2, prog }); ctx.setLineDash([]);
    if (prog > 0.98) { const h = P(pts.at(-1)), q = P(pts.at(-2)), an = Math.atan2(h[1] - q[1], h[0] - q[0]); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(an); ctx.fillStyle = hot ? GOLD : CREAM; ctx.beginPath(); ctx.moveTo(28, 0); ctx.lineTo(-8, -20); ctx.lineTo(-8, 20); ctx.closePath(); ctx.fill(); ctx.restore(); } }
  card(ctx, pop(t, tFeat - 0.1, 0.4), 540, 245, 600, 90, ORANGE, () => text(ctx, 'FEATS OF STRENGTH', 0, 18, { size: 52, c: '#fff' }));
  const done = ORD.filter(id => gone[id] != null && t >= gone[id]).length; ctx.fillStyle = 'rgba(20,30,45,0.9)'; ctx.beginPath(); ctx.roundRect(280, 1300, 520, 90, 22); ctx.fill(); text(ctx, `MOVES CLEARED ${done}/${ORD.length}`, 540, 1360, { size: 46, c: done === ORD.length ? GOLD : '#fff' });
  ctx.restore(); title(ctx, t < tPin ? 'NOT OVER UNTIL...' : 'ONE MOVE AT A TIME', S(3), t, ORANGE); }
function s4(ctx, t) { panel(ctx, WALL, '#dccbac'); pole(ctx, 120, 1300, 900, 1); ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'SAME RULE. REAL GAME.', 540, 238, { size: 58, c: INK });
  ctx.fillStyle = '#05080f'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'YOUR FESTIVUS FEAT OF STRENGTH', TEAL, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
