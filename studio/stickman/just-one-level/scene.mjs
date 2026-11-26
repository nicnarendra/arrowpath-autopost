// Arrow Path stickman Short: "just one level" (board = the real P01 level from the Arrow Path playable)
import { kit } from '../../lib/kit.mjs';
const K = await kit(import.meta.url, { lead: 0.3, tail: 2.2 });
const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, circlePts, box, card, fillPoly, phone, pop, ramp, ss, lerp, clamp, marks, sweat, line, bubble } = R;
const INK = '#1d1d1f', RED = '#e0452f', GREEN = '#2f9a5a', NAVY = '#27406b', GREY = '#9aa0a6', MINT = '#409f85';

// ---- the real level
const BOARD = { cols: 8, rows: 9, arrows: [{ id: 0, points: [[6, 4], [6, 5], [6, 6], [6, 7], [6, 8], [5, 8], [4, 8]] }, { id: 1, points: [[0, 8], [1, 8], [2, 8], [2, 7], [2, 6], [2, 5], [3, 5], [4, 5], [5, 5], [5, 4]] }, { id: 2, points: [[7, 5], [7, 4], [7, 3], [7, 2], [7, 1], [6, 1], [5, 1]] }, { id: 3, points: [[0, 7], [1, 7], [1, 6], [1, 5], [0, 5], [0, 4], [0, 3], [0, 2]] }, { id: 4, points: [[4, 2], [4, 3], [4, 4], [3, 4], [2, 4], [1, 4], [1, 3], [2, 3], [2, 2], [2, 1], [1, 1]] }, { id: 5, points: [[0, 1], [0, 0], [1, 0], [2, 0], [3, 0]] }, { id: 6, points: [[4, 7], [5, 7], [5, 6], [4, 6], [3, 6], [3, 7]] }, { id: 7, points: [[3, 3], [3, 2], [3, 1], [4, 1], [4, 0], [5, 0], [6, 0]] }] };
const dir = a => { const p = a.points, h = p.at(-1), q = p.at(-2); return [h[0] - q[0], h[1] - q[1]]; };
const isFree = (a, alive) => { const [x, y] = a.points.at(-1), [dx, dy] = dir(a); return !alive.some(b => b.id !== a.id && b.points.some(([u, v]) => dx ? v === y && (u - x) * dx > 0 : u === x && (v - y) * dy > 0)); };
const ORDER = (() => { const alive = [...BOARD.arrows], o = []; while (alive.length) { const i = alive.findIndex(a => isFree(a, alive)); o.push(alive[i].id); alive.splice(i, 1); } return o; })();
const TINY = ORDER[0];
const LONG = BOARD.arrows.filter(a => !isFree(a, BOARD.arrows)).sort((a, b) => b.points.length - a.points.length)[0].id;

function heart(ctx, x, y, s, fill) { const p = []; for (let i = 0; i <= 40; i++) { const u = i / 40 * Math.PI * 2; p.push([x + s * 16 * Math.sin(u) ** 3 / 16, y - s * (13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u)) / 16]); } fillPoly(ctx, p, fill, 9, 0.2); strokePath(ctx, p, { w: 4, seed: 9, close: true, amp: 0.4 }); }
function hearts(ctx, x, y, n) { for (let i = 0; i < 3; i++) heart(ctx, x + (i - 1) * 100, y, 34, i < n ? RED : '#e9e9ef'); }

// board: gone = {id: time it left}, col = {id: colour}, shake = {id: time}
function board(ctx, cx, cy, c, t, { gone = {}, col = {}, shake = {} } = {}) {
  const w = (BOARD.cols + 1) * c, h = (BOARD.rows + 1) * c, x0 = cx - w / 2 + c, y0 = cy - h / 2 + c;
  card(ctx, cx - w / 2 - 20, cy - h / 2 - 20, w + 40, h + 40, '#ffffff', 77);
  ctx.save(); ctx.beginPath(); ctx.rect(cx - w / 2 - 18, cy - h / 2 - 18, w + 36, h + 36); ctx.clip();
  for (const a of BOARD.arrows) {
    let k = 0; if (gone[a.id] != null && t >= gone[a.id]) { k = clamp((t - gone[a.id]) / 0.35); if (k >= 1) continue; }
    const [dx, dy] = dir(a); let ox = dx * k * k * 9 * c, oy = dy * k * k * 9 * c;
    if (shake[a.id] != null && t >= shake[a.id] && t < shake[a.id] + 0.35) ox += Math.sin((t - shake[a.id]) * 60) * 7;
    const cc = col[a.id] || INK;
    const P = ([x, y]) => [x0 + x * c + ox, y0 + y * c + oy];
    ctx.save(); ctx.globalAlpha = 1 - k;
    strokePath(ctx, a.points.map(P), { w: c * 0.17, c: cc, seed: 100 + a.id, amp: 0.8 });
    const hd = a.points.at(-1), b = [hd[0] - dx * 0.4, hd[1] - dy * 0.4];
    fillPoly(ctx, [P([hd[0] + dx * 0.15, hd[1] + dy * 0.15]), P([b[0] - dy * 0.27, b[1] + dx * 0.27]), P([b[0] + dy * 0.27, b[1] - dx * 0.27])], cc, 120 + a.id, 0.4);
    ctx.restore();
  }
  ctx.restore();
  return (id) => { const a = BOARD.arrows.find(q => q.id === id), hd = a.points.at(-1); return [x0 + hd[0] * c, y0 + hd[1] * c]; };
}
function tap(ctx, x, y, t, t0) { const k = clamp((t - t0) / 0.4); if (t < t0 || k >= 1) return; ctx.save(); ctx.globalAlpha = 1 - k; strokePath(ctx, circlePts(x, y, 30 + k * 50, 30 + k * 50, 30), { w: 6, c: NAVY, seed: 5, close: true }); ctx.restore(); }
function clock(ctx, x, y, label, seed) { strokePath(ctx, circlePts(x, y, 95, 95, 36), { w: 6, seed, close: true }); text(ctx, label, x, y + 22, { size: 58, c: NAVY }); }

function hook(ctx, t) { // 0
  clock(ctx, 820, 330, '11:00', 3); text(ctx, 'PM', 820, 470, { size: 44, c: GREY });
  // bed
  box(ctx, 120, 1060, 840, 70, { fill: '#e8eef8', lw: 5, seed: 4 }); box(ctx, 120, 1000, 180, 70, { fill: '#fff', lw: 5, seed: 6 });
  const f = fig(ctx, { x: 470, y: 1040, s: 1.15, seed: 8, t, mood: 'happy', look: 1, arms: [[60, 100], [40, 80]], legs: [[70, 90], [80, 95]], lean: -8 });
  ctx.save(); ctx.translate(f.hands[0][0] + 50, f.hands[0][1] - 60); ctx.rotate(0.2); phone(ctx, 0, 0, 0.8, 12); ctx.restore();
  bubble(ctx, 300, 520, 440, 150, 'Just ONE level.', pop(t, at(0, 'just'), 0.3), '#fff8de', 14, 58);
  writeText(ctx, 'ARROW PATH', 540, 210, at(0, 'arrow'), t, { size: 96, c: NAVY, dur: 0.5 });
}
function rules(ctx, t) { // 1-2
  const blockedScene = t > S(2) - 0.1;
  writeText(ctx, blockedScene ? 'BLOCKED = LOSE A HEART' : 'TAP ONLY IF THE PATH IS CLEAR', 540, 200, blockedScene ? S(2) : S(1), t, { size: blockedScene ? 74 : 64, c: blockedScene ? RED : GREEN, dur: 0.5 });
  const tClear = at(1, 'clear'), tTap = at(2, 'tap');
  const col = {}; const shake = {};
  if (!blockedScene && t > at(1, 'arrow')) col[TINY] = MINT;
  if (blockedScene && t > tTap) { col[LONG] = t < tTap + 0.6 ? RED : INK; shake[LONG] = tTap; }
  const headOf = board(ctx, 540, 880, 82, t, { gone: blockedScene ? {} : { [TINY]: tClear + 0.3 }, col, shake });
  hearts(ctx, 540, 1390, blockedScene && t > tTap ? 2 : 3);
  if (!blockedScene) tap(ctx, ...headOf(TINY), t, tClear + 0.25); else tap(ctx, ...headOf(LONG), t, tTap);
}
function oops(ctx, t) { // 3-4
  writeText(ctx, t > S(4) ? 'ONE HEART LEFT' : 'THE LONG ONE. OBVIOUSLY.', 540, 200, t > S(4) ? S(4) : S(3), t, { size: 74, c: RED, dur: 0.5 });
  const t1 = at(3, 'tapped'), t2 = S(4) + 0.1;
  const shake = {}; let n = 3; if (t > t1) { shake[LONG] = t > t2 ? t2 : t1; n = 2; } if (t > t2) n = 1;
  const flash = (t > t1 && t < t1 + 0.6) || (t > t2 && t < t2 + 0.6);
  const headOf = board(ctx, 640, 760, 62, t, { col: flash ? { [LONG]: RED } : {}, shake });
  hearts(ctx, 640, 1120, n); if (t > t1) tap(ctx, ...headOf(LONG), t, t > t2 ? t2 : t1);
  const f = fig(ctx, { x: 240, y: 1300, s: 1.05, seed: 21, t, mood: t > t2 ? 'cry' : 'shock', look: 1, arms: [[100, 140], [-30, -10]], legs: [[-14, -10], [14, 10]] });
  if (t > t1) sweat(ctx, f.head[0] - 50, f.head[1] - 10, 0.9, t);
}
function solve(ctx, t) { // 5-6
  const tSpot = at(5, 'tiny'), tGo = at(6, 'slid');
  writeText(ctx, t > S(6) ? 'EVERYTHING OPENS UP' : 'FIND THE CLEAR LANE', 540, 200, t > S(6) ? S(6) : S(5), t, { size: 76, c: GREEN, dur: 0.5 });
  const gone = {}; ORDER.forEach((id, i) => { gone[id] = tGo + i * 0.32; });
  const col = t > tSpot ? { [TINY]: MINT } : {};
  const headOf = board(ctx, 540, 820, 78, t, { gone, col });
  ORDER.forEach((id, i) => tap(ctx, ...headOf(id), t, gone[id] - 0.05));
  hearts(ctx, 540, 1300, 1);
  if (t > tSpot && t < tGo) { const [x, y] = headOf(TINY); strokePath(ctx, circlePts(x, y, 70, 70, 30), { w: 6, c: MINT, seed: 31, close: true, prog: ramp(t, tSpot, 0.4) }); }
  if (t > tGo + ORDER.length * 0.32) { text(ctx, 'LEVEL CLEAR!', 540, 820, { size: 110, c: GREEN, scale: lerp(0.6, 1, pop(t, tGo + ORDER.length * 0.32, 0.4)) }); marks(ctx, 540, 720, 1.4, 33); }
}
function late(ctx, t) { // 7
  clock(ctx, 820, 330, '2:00', 41); text(ctx, 'AM', 820, 470, { size: 44, c: GREY });
  fillPoly(ctx, circlePts(220, 300, 80, 80, 30), '#f3e6a0', 42, 0.3); strokePath(ctx, circlePts(220, 300, 80, 80, 30), { w: 5, seed: 43, close: true });
  box(ctx, 120, 1060, 840, 70, { fill: '#e8eef8', lw: 5, seed: 44 });
  const f = fig(ctx, { x: 470, y: 1040, s: 1.15, seed: 8, t, mood: 'dizzy', look: 1, arms: [[60, 100], [40, 80]], legs: [[70, 90], [80, 95]], lean: -8 });
  ctx.save(); ctx.translate(f.hands[0][0] + 50, f.hands[0][1] - 60); ctx.rotate(0.2); phone(ctx, 0, 0, 0.8, 12); ctx.restore();
  const k = pop(t, at(7, 'level'), 0.4); if (k > 0) { ctx.save(); ctx.translate(540, 640); ctx.rotate(-0.05); ctx.scale(k, k); card(ctx, -260, -90, 520, 170, '#fff8de', 45); text(ctx, 'LEVEL 112', 0, 25, { size: 88, c: NAVY }); ctx.restore(); }
}
function outro(ctx, t) { // 8
  writeText(ctx, 'ARROW PATH', 540, 260, S(8), t, { size: 120, c: NAVY, dur: 0.5 });
  const k = pop(t, at(8, 'free'), 0.4); if (k > 0) { ctx.save(); ctx.translate(540, 420); ctx.scale(k, k); box(ctx, -330, -60, 660, 120, { fill: GREEN, lw: 5, seed: 51 }); text(ctx, 'FREE on Google Play', 0, 22, { size: 64, c: '#fff' }); ctx.restore(); }
  board(ctx, 700, 860, 46, 0, {});
  fig(ctx, { x: 270, y: 1120, s: 1.05, seed: 52, t, mood: 'grin', arms: [[-150, -175], [80, 60]], legs: [[-14, -10], [14, 10]] });
}

await K.run([[0, hook], [S(1) - 0.15, rules], [S(3) - 0.15, oops], [S(5) - 0.15, solve], [S(7) - 0.15, late], [S(8) - 0.15, outro]],
  { end: 'Download Arrow Path free', disclaimer: 'Link in the comments' });
