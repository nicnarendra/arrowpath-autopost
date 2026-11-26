// Arrow Path stickman Short #2: "traffic jam" (cars from above are arrows; same rule as the game)
import { kit } from '../../lib/kit.mjs';
import { P01, boardCard, order as solveOrder } from '../../lib/apboard.mjs';
const ORD = solveOrder(P01);
const K = await kit(import.meta.url, { lead: 0.3, tail: 2.2 });
const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, circlePts, box, card, fillPoly, pop, ramp, ss, lerp, clamp, marks, sweat, line, bubble, crossMark } = R;
const INK = '#1d1d1f', RED = '#e0452f', GREEN = '#2f9a5a', NAVY = '#27406b', GREY = '#9aa0a6', MINT = '#409f85';
const FILLS = ['#f6c6c0', '#c9dcf5', '#f7e3a3', '#cfe9d6', '#e2d3f2', '#fbd5b0'];

// ---- a jam of 2-cell cars on a 6 x 7 grid, built so exactly one car can leave first
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const COLS = 6, ROWS = 7;
const dir = a => { const p = a.points, h = p.at(-1), q = p.at(-2); return [h[0] - q[0], h[1] - q[1]]; };
const isFree = (a, alive) => { const [x, y] = a.points.at(-1), [dx, dy] = dir(a); return !alive.some(b => b.id !== a.id && b.points.some(([u, v]) => dx ? v === y && (u - x) * dx > 0 : u === x && (v - y) * dy > 0)); };
const solve = (arr) => { const alive = [...arr], o = []; while (alive.length) { const i = alive.findIndex(a => isFree(a, alive)); if (i < 0) return null; o.push(alive[i].id); alive.splice(i, 1); } return o; };
const JAM = (() => { for (let s = 1; s < 50000; s++) { const r = rng(s), grid = new Set(), cars = [];
  for (let k = 0; k < 400 && cars.length < 14; k++) { const x = Math.floor(r() * COLS), y = Math.floor(r() * ROWS), d = [[1, 0], [0, 1], [-1, 0], [0, -1]][Math.floor(r() * 4)];
    const p = [[x, y], [x + d[0], y + d[1]]]; if (p.some(([u, v]) => u < 0 || v < 0 || u >= COLS || v >= ROWS || grid.has(u + ',' + v))) continue;
    p.forEach(([u, v]) => grid.add(u + ',' + v)); cars.push({ id: cars.length, points: p, fill: FILLS[cars.length % FILLS.length] }); }
  if (cars.length < 13) continue; const free = cars.filter(c => isFree(c, cars)); if (free.length !== 1) continue; const o = solve(cars); if (o) return { cars, order: o }; } })();

function carTop(ctx, a, c, x0, y0, off, alpha, ring, asArrow) {
  const [dx, dy] = dir(a), [t0, h0] = a.points; const ox = dx * off * c, oy = dy * off * c;
  const cx = x0 + (t0[0] + h0[0]) / 2 * c + ox, cy = y0 + (t0[1] + h0[1]) / 2 * c + oy, horiz = dx !== 0;
  const L = c * 1.7, Wd = c * 0.78; ctx.save(); ctx.globalAlpha = alpha;
  if (asArrow) { // the same car drawn as an Arrow Path arrow
    const P = ([x, y]) => [x0 + x * c + ox, y0 + y * c + oy]; const h = a.points[1]; const b = [h[0] - dx * 0.4, h[1] - dy * 0.4];
    strokePath(ctx, [P(a.points[0]), P(b)], { w: c * 0.17, c: ring ? MINT : INK, seed: 200 + a.id, amp: 0.5 });
    fillPoly(ctx, [P([h[0] + dx * 0.15, h[1] + dy * 0.15]), P([b[0] - dy * 0.3, b[1] + dx * 0.3]), P([b[0] + dy * 0.3, b[1] - dx * 0.3])], ring ? MINT : INK, 220 + a.id, 0.3);
  } else {
    const w = horiz ? L : Wd, h = horiz ? Wd : L; box(ctx, cx - w / 2, cy - h / 2, w, h, { fill: a.fill, lw: 4, seed: 300 + a.id });
    const fx = cx + dx * L * 0.22, fy = cy + dy * L * 0.22; // windshield
    if (horiz) line(ctx, fx, cy - Wd * 0.32, fx, cy + Wd * 0.32, { w: 4, seed: 320 + a.id }); else line(ctx, cx - Wd * 0.32, fy, cx + Wd * 0.32, fy, { w: 4, seed: 320 + a.id });
    const ax = cx - dx * L * 0.12, ay = cy - dy * L * 0.12; // little arrow on the roof
    fillPoly(ctx, [[ax + dx * 18 , ay + dy * 18], [ax - dx * 8 - dy * 14, ay - dy * 8 + dx * 14], [ax - dx * 8 + dy * 14, ay - dy * 8 - dx * 14]], INK, 340 + a.id, 0.2);
    if (ring) strokePath(ctx, circlePts(cx, cy, L * 0.75, L * 0.75, 30), { w: 7, c: MINT, seed: 360 + a.id, close: true });
  }
  ctx.restore();
}
function jam(ctx, t, { gone = {}, ringId = null, morph = 0, cy = 900, c = 140 } = {}) {
  const x0 = 540 - (COLS - 1) * c / 2, y0 = cy - (ROWS - 1) * c / 2;
  box(ctx, x0 - c * 0.7, y0 - c * 0.7, (COLS - 1) * c + c * 1.4, (ROWS - 1) * c + c * 1.4, { fill: morph > 0.5 ? '#ffffff' : '#e9e9e4', lw: 5, seed: 401 });
  for (const a of JAM.cars) { let off = 0, al = 1; if (gone[a.id] != null && t > gone[a.id]) { const k = clamp((t - gone[a.id]) / 0.6); off = k * k * 8; al = 1 - k; if (k >= 1) continue; }
    if (morph > 0 && morph < 1) { carTop(ctx, a, c, x0, y0, off, al * (1 - morph), false, false); carTop(ctx, a, c, x0, y0, off, al * morph, a.id === ringId, true); }
    else carTop(ctx, a, c, x0, y0, off, al, a.id === ringId, morph >= 1); }
}
function sideCar(ctx, x, y, s, fill, seed) { box(ctx, x - 110 * s, y - 70 * s, 220 * s, 70 * s, { fill, lw: 5, seed }); box(ctx, x - 60 * s, y - 120 * s, 120 * s, 52 * s, { fill: '#ffffff', lw: 4, seed: seed + 1 });
  for (const wx of [-65, 65]) { strokePath(ctx, circlePts(x + wx * s, y, 26 * s, 26 * s, 20), { w: 5, seed: seed + 2, close: true }); } }

function street(ctx, t) { // 0-1
  writeText(ctx, t > S(1) ? 'EVERYONE BLOCKS SOMEONE' : 'STUCK. AGAIN.', 540, 220, t > S(1) ? S(1) : 0.15, t, { size: t > S(1) ? 74 : 104, c: RED, dur: 0.5 });
  strokePath(ctx, [[0, 1180], [1080, 1180]], { w: 6, seed: 2 }); for (let x = 40; x < 1080; x += 160) line(ctx, x, 1250, x + 80, 1250, { w: 5, seed: 3 + x });
  sideCar(ctx, 150, 1150, 1, FILLS[0], 10); sideCar(ctx, 930, 1150, 1, FILLS[1], 14);
  sideCar(ctx, 540, 1150, 1.15, FILLS[2], 18);
  fig(ctx, { x: 540, y: 1060, s: 0.42, seed: 22, t, mood: 'angry', arms: [[-60, -30], [60, 30]], legs: [[-10, -5], [10, 5]] });
  const beep = Math.floor(t * 3) % 2 === 0; if (t < S(1)) text(ctx, 'BEEP!', 700, 900, { size: 80, c: RED, alpha: beep ? 1 : 0.35, rot: -0.1 });
  if (t > S(1)) { [150, 540, 930].forEach((x, i) => crossMark(ctx, x, 830, ramp(t, at(1, 'blocking') + i * 0.2, 0.3), 1.3, 30 + i)); }
}
function above(ctx, t) { // 2-3
  const tSpot = at(2, 'clear'), tGo = at(3, 'drives'), tNext = at(3, 'next');
  writeText(ctx, t > S(3) ? 'NOW THE NEXT ONE CAN GO' : 'ONE CAR HAS A CLEAR LANE', 540, 200, t > S(3) ? S(3) : S(2), t, { size: 72, c: GREEN, dur: 0.5 });
  const gone = { [JAM.order[0]]: tGo }; if (t > tNext) gone[JAM.order[1]] = tNext + 0.3;
  const ring = t > tSpot && t < tGo + 0.3 ? JAM.order[0] : (t > tNext - 0.2 && t < tNext + 0.6 ? JAM.order[1] : null);
  jam(ctx, t, { gone, ringId: ring });
}
function morph(ctx, t) { // 4-5: the jam becomes a real Arrow Path board
  writeText(ctx, t > S(5) ? 'TAP ONLY IF THE PATH IS CLEAR' : "THAT'S ARROW PATH", 540, 200, t > S(5) ? S(5) : S(4), t, { size: t > S(5) ? 64 : 100, c: NAVY, dur: 0.5 });
  const m = ss(clamp((t - at(4, 'exactly')) / 0.8));
  if (m < 1) { ctx.save(); ctx.globalAlpha = 1 - m; jam(ctx, t, { gone: { [JAM.order[0]]: -1, [JAM.order[1]]: -1 } }); ctx.restore(); }
  const t0 = at(5, 'tap') + 0.4, gone = {}, col = {}; let tt = t0;
  ORD.forEach((id, i) => { gone[id] = tt; tt += i < 1 ? 0.8 : 0.42; });
  ORD.forEach(id => { if (t > gone[id] - 0.45) col[id] = MINT; });
  if (m > 0) { const scale = lerp(0.92, 1, m); ctx.save(); ctx.translate(540, 900); ctx.scale(scale, scale); ctx.translate(-540, -900);
    boardCard(ctx, P01, 540, 900, 108, t, { gone, col, hearts: 3, alpha: m }); ctx.restore(); }
  const done = tt + 0.4; if (t > done) { text(ctx, 'BOARD CLEARED!', 540, 920, { size: 100, c: GREEN, scale: lerp(0.6, 1, pop(t, done, 0.4)) }); marks(ctx, 540, 800, 1.4, 41); }
}
function outro(ctx, t) { // 6
  writeText(ctx, 'ARROW PATH', 540, 260, S(6), t, { size: 120, c: NAVY, dur: 0.5 });
  const k = pop(t, at(6, 'free'), 0.4); if (k > 0) { ctx.save(); ctx.translate(540, 420); ctx.scale(k, k); box(ctx, -330, -60, 660, 120, { fill: GREEN, lw: 5, seed: 51 }); text(ctx, 'FREE on Google Play', 0, 22, { size: 64, c: '#fff' }); ctx.restore(); }
  boardCard(ctx, P01, 640, 900, 74, 0, { hearts: 3 });
  fig(ctx, { x: 200, y: 1250, s: 0.95, seed: 52, t, mood: 'grin', arms: [[-150, -175], [80, 60]], legs: [[-14, -10], [14, 10]] });
}

await K.run([[0, street], [S(2) - 0.15, above], [S(4) - 0.15, morph], [S(6) - 0.15, outro]],
  { end: 'Download Arrow Path free', disclaimer: 'Link in the comments' });
