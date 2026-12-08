// Arrow Path "metaphor" stickman story engine (Dec 2026): an everyday jam drawn as an Arrow Path board.
// Each episode folder has lines.json (6 lines), story.json (look + words) and a 2-line scene.mjs that calls run(import.meta.url).
// Beats: 0 hook (jam) · 1 everything blocked · 2 except one (ring) · 3 cascade clears · 4 real game (clip inserted later) · 5 outro.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake, dir, isFree } from '../../lib/apboard.mjs';
import { realPanel, outro, warmPanel } from '../lib/story.mjs';

function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const solve = (arr) => { const alive = [...arr], o = []; while (alive.length) { const i = alive.findIndex(a => isFree(a, alive)); if (i < 0) return null; o.push(alive[i].id); alive.splice(i, 1); } return o; };
export function makeBoard(seed, cols, rows, n, minLen = 2, maxLen = 4) {
  for (let s = seed; s < seed + 200000; s++) { const r = rng(s), used = new Set(), arrows = [];
    for (let k = 0; k < 900 && arrows.length < n; k++) { let x = Math.floor(r() * cols), y = Math.floor(r() * rows); if (used.has(x + ',' + y)) continue; const pts = [[x, y]], L = minLen + Math.floor(r() * (maxLen - minLen + 1)); const loc = new Set([x + ',' + y]);
      for (let j = 1; j < L; j++) { const ds = [[1, 0], [0, 1], [-1, 0], [0, -1]].filter(([dx, dy]) => { const u = x + dx, v = y + dy; return u >= 0 && v >= 0 && u < cols && v < rows && !used.has(u + ',' + v) && !loc.has(u + ',' + v); }); if (!ds.length) break; const [dx, dy] = ds[Math.floor(r() * ds.length)]; x += dx; y += dy; pts.push([x, y]); loc.add(x + ',' + y); }
      if (pts.length < minLen) continue; pts.forEach(([u, v]) => used.add(u + ',' + v)); arrows.push({ id: arrows.length, points: pts }); }
    if (arrows.length < n) continue; if (arrows.filter(a => isFree(a, arrows)).length !== 1) continue; const o = solve(arrows); if (o) return { cols, rows, arrows, order: o }; }
}

export async function run(url) {
  const st = JSON.parse(fs.readFileSync(new URL('./story.json', url)));
  const K = await kit(url, { lead: 0.3, tail: 2.2 }); const { S, at, R } = K;
  const { fig, text, writeText, strokePath, circlePts, fillPoly, pop, ramp, marks, sweat, bubble, checkMark } = R;
  const B = makeBoard(st.seed || 7, st.cols || 7, st.rows || 8, st.n || 11, 2, st.maxLen || 4); const ORD = B.order;
  const RED = '#e0452f', GREEN = '#2f9a5a', INK = st.ink || '#1d1d1f', COLS = st.colors;
  const c = st.cell || 104, ox = 540 - (B.cols - 1) * c / 2, oy = 760 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
  const kind = st.kind;
  function setting(ctx, t) { warmPanel(ctx, st.bg); if (st.floor) { ctx.fillStyle = st.floor; ctx.fillRect(60, oy - c * 0.8, 960, (B.rows - 1) * c + c * 1.6); }
    if (kind === 'car') { ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 4; ctx.setLineDash([24, 22]); for (let i = 0; i < B.cols; i++) { ctx.beginPath(); ctx.moveTo(ox + i * c, oy - c * 0.6); ctx.lineTo(ox + i * c, oy + (B.rows - 0.4) * c); ctx.stroke(); } ctx.setLineDash([]); }
    if (st.door) { ctx.fillStyle = '#7a5236'; ctx.fillRect(st.door[0], st.door[1], st.door[2], st.door[3]); text(ctx, st.doorLabel || 'EXIT', st.door[0] + st.door[2] / 2, st.door[1] - 16, { size: 40, c: GREEN }); } }
  function head(ctx, a, pts, col, glow) { const h = P(pts.at(-1)), q = P(pts.at(-2)); const L = Math.hypot(h[0] - q[0], h[1] - q[1]) || 1, ux = (h[0] - q[0]) / L, uy = (h[1] - q[1]) / L, ang = Math.atan2(uy, ux);
    ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(ang); if (glow) { ctx.shadowColor = GREEN; ctx.shadowBlur = 40; }
    ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 4;
    if (kind === 'car') { ctx.beginPath(); ctx.roundRect(-46, -28, 80, 56, 14); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#cfe7ff'; ctx.fillRect(8, -20, 16, 40); ctx.fillStyle = INK; for (const [x, y] of [[-30, -32], [16, -32], [-30, 26], [16, 26]]) ctx.fillRect(x, y, 16, 7); }
    else if (kind === 'plate') { ctx.beginPath(); ctx.ellipse(0, 0, 40, 40, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 0, 24, 24, 0, 0, 7); ctx.stroke(); }
    else if (kind === 'kite') { ctx.beginPath(); ctx.moveTo(50, 0); ctx.lineTo(0, -34); ctx.lineTo(-30, 0); ctx.lineTo(0, 34); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(50, 0); ctx.lineTo(-30, 0); ctx.moveTo(0, -34); ctx.lineTo(0, 34); ctx.stroke(); }
    else if (kind === 'person') { ctx.rotate(-ang); ctx.beginPath(); ctx.arc(0, -10, 26, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(ux * 9 - 0, -10 + uy * 9, 5, 0, 7); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-22, 16, 44, 30, 10); ctx.fill(); ctx.stroke(); }
    else if (kind === 'box') { ctx.rotate(-ang); ctx.fillRect(-40, -40, 80, 80); ctx.strokeRect(-40, -40, 80, 80); ctx.beginPath(); ctx.moveTo(-40, -40); ctx.lineTo(40, 40); ctx.moveTo(40, -40); ctx.lineTo(-40, 40); ctx.globalAlpha = 0.35; ctx.stroke(); ctx.globalAlpha = 1; fillPoly(ctx, [[ux * 62, uy * 62], [ux * 40 - uy * 18, uy * 40 + ux * 18], [ux * 40 + uy * 18, uy * 40 - ux * 18]], INK, 3, 0.2); }
    else if (kind === 'yarn') { ctx.beginPath(); ctx.arc(0, 0, 36, 0, 7); ctx.fill(); ctx.stroke(); ctx.globalAlpha = 0.5; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(0, 0, 34, 12 + Math.abs(i) * 4, i * 0.6, 0, 7); ctx.stroke(); } ctx.globalAlpha = 1; }
    else { fillPoly(ctx, [[30, 0], [-12, -24], [-12, 24]], col, 4, 0.2); }
    ctx.restore(); }
  function board(ctx, t, { gone = {}, ring = null } = {}) {
    for (const a of B.arrows) { let pts = a.points; if (gone[a.id] != null && t >= gone[a.id]) { pts = snake(a, (t - gone[a.id]) * 0.8); if (pts.length < 2) continue; }
      const col = COLS[a.id % COLS.length], wd = kind === 'yarn' ? 18 : kind === 'kite' ? 5 : kind === 'person' ? 10 : kind === 'car' ? 30 : 22;
      if (kind === 'person') { pts.slice(0, -1).forEach((p, i) => { const [x, y] = P(p); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 22, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke(); }); }
      else if (kind === 'box') { pts.slice(0, -1).forEach(p => { const [x, y] = P(p); ctx.fillStyle = col; ctx.globalAlpha = 0.75; ctx.fillRect(x - 36, y - 36, 72, 72); ctx.globalAlpha = 1; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(x - 36, y - 36, 72, 72); }); }
      else strokePath(ctx, pts.map(P), { w: wd, c: kind === 'kite' ? INK : col, seed: 100 + a.id, amp: kind === 'yarn' ? 2.5 : 0.5 });
      if (kind === 'car') strokePath(ctx, pts.map(P), { w: 3, c: 'rgba(255,255,255,0.6)', seed: 130 + a.id, amp: 0.3 });
      head(ctx, a, pts, col, a.id === ring);
      if (a.id === ring) { const h = P(pts.at(-1)); strokePath(ctx, circlePts(h[0], h[1], 70, 70, 26), { w: 8, c: GREEN, seed: 150, close: true }); }
      if (st.labels && pts.length === a.points.length) { const [lx, ly] = P(a.points[0]); text(ctx, a.id === ORD[0] ? st.firstLabel : st.labels[a.id % st.labels.length], lx, ly - 34, { size: 30, c: INK }); } }
  }
  const HX = st.heroX || 170, hero = (ctx, t, mood, arms) => fig(ctx, { x: HX, y: 1395, s: 0.9, seed: st.heroSeed || 81, t, mood, arms, legs: [[-12, -8], [12, 8]] });
  const T = st.titles;
  function s0(ctx, t) { setting(ctx, t); board(ctx, t); writeText(ctx, T[0], 540, 230, 0.05, t, { size: T[0].length > 20 ? 66 : 84, c: RED, dur: 0.45 });
    const f = hero(ctx, t, 'cry', [[-100, -150], [100, -150]]); sweat(ctx, f.head[0] + 40, f.head[1] - 10, 0.9, t); }
  function s1(ctx, t) { setting(ctx, t); board(ctx, t); writeText(ctx, T[1], 540, 230, S(1), t, { size: T[1].length > 20 ? 64 : 80, c: RED, dur: 0.5 }); hero(ctx, t, 'sad', [[-20, 20], [20, 20]]); }
  function s2(ctx, t) { setting(ctx, t); const tg = at(2, st.exceptWord || 'except'); board(ctx, t, { ring: t > tg ? ORD[0] : null }); writeText(ctx, T[2], 540, 230, tg - 0.05, t, { size: 84, c: GREEN, dur: 0.4 });
    if (t > tg + 0.4 && st.bubble) { const h = P(B.arrows.find(a => a.id === ORD[0]).points.at(-1)); bubble(ctx, Math.min(800, Math.max(280, h[0])), Math.min(1250, h[1] + 130), 400, 90, st.bubble, pop(t, tg + 0.4, 0.3), '#fff', 160, 40); }
    const f = hero(ctx, t, 'shock', [[-20, 20], [90, -120]]); marks(ctx, f.head[0], f.head[1] - 80, 0.9, 82); }
  function s3(ctx, t) { setting(ctx, t); const t0 = S(3) + 0.25; const gone = {}; let tt = t0; ORD.forEach((id, i) => { gone[id] = tt; tt += i === 0 ? 0.8 : 0.3; });
    board(ctx, t, { gone }); writeText(ctx, T[3], 540, 230, S(3), t, { size: T[3].length > 20 ? 62 : 78, c: GREEN, dur: 0.6 });
    hero(ctx, t, t > tt ? 'grin' : 'happy', [[-120, -150], [120, -150]]); if (t > tt) checkMark(ctx, 900, 1250, ramp(t, tt, 0.3), 1.2, 83); }
  function s4(ctx, t) { realPanel(ctx, R, T[4], st.realBg || '#1e2a3a', '#a8e6ff'); }
  function s5(ctx, t) { outro(ctx, t, R, K, 5, T[5], st.outroColor || '#27406b', 'arrow'); }
  await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play', disclaimer: st.disclaimer || '' });
}
