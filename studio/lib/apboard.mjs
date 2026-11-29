// Arrow Path board for stickman scenes: crisp game-style card, real rules, snake-style exits.
export const P01 = { cols: 8, rows: 9, arrows: [{ id: 0, points: [[6, 4], [6, 5], [6, 6], [6, 7], [6, 8], [5, 8], [4, 8]] }, { id: 1, points: [[0, 8], [1, 8], [2, 8], [2, 7], [2, 6], [2, 5], [3, 5], [4, 5], [5, 5], [5, 4]] }, { id: 2, points: [[7, 5], [7, 4], [7, 3], [7, 2], [7, 1], [6, 1], [5, 1]] }, { id: 3, points: [[0, 7], [1, 7], [1, 6], [1, 5], [0, 5], [0, 4], [0, 3], [0, 2]] }, { id: 4, points: [[4, 2], [4, 3], [4, 4], [3, 4], [2, 4], [1, 4], [1, 3], [2, 3], [2, 2], [2, 1], [1, 1]] }, { id: 5, points: [[0, 1], [0, 0], [1, 0], [2, 0], [3, 0]] }, { id: 6, points: [[4, 7], [5, 7], [5, 6], [4, 6], [3, 6], [3, 7]] }, { id: 7, points: [[3, 3], [3, 2], [3, 1], [4, 1], [4, 0], [5, 0], [6, 0]] }] };
export const dir = a => { const p = a.points, h = p.at(-1), q = p.at(-2); return [h[0] - q[0], h[1] - q[1]]; };
export const isFree = (a, alive) => { const [x, y] = a.points.at(-1), [dx, dy] = dir(a); return !alive.some(b => b.id !== a.id && b.points.some(([u, v]) => dx ? v === y && (u - x) * dx > 0 : u === x && (v - y) * dy > 0)); };
export const order = (B) => { const alive = [...B.arrows], o = []; while (alive.length) { const i = alive.findIndex(a => isFree(a, alive)); if (i < 0) return null; o.push(alive[i].id); alive.splice(i, 1); } return o; };
function polyAlong(P, a, b) { const out = []; let s = 0; for (let i = 1; i < P.length; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i], L = Math.hypot(x1 - x0, y1 - y0); if (!L) continue; const s0 = s, s1 = s + L; s = s1; if (s1 <= a || s0 >= b) continue; const t0 = Math.max(0, (a - s0) / L), t1 = Math.min(1, (b - s0) / L); const p0 = [x0 + (x1 - x0) * t0, y0 + (y1 - y0) * t0], p1 = [x0 + (x1 - x0) * t1, y0 + (y1 - y0) * t1]; if (!out.length) out.push(p0); out.push(p1); } return out; }
const travel = (dt) => dt <= 0 ? 0 : dt < 0.12 ? 16 * dt * dt / 0.24 : 16 * (dt - 0.06);
export function snake(a, dt) { const p = a.points, [dx, dy] = dir(a), h = p.at(-1); return polyAlong([...p, [h[0] + dx * 40, h[1] + dy * 40]], travel(dt), travel(dt) + p.length - 1); }
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
export function arrow(ctx, pts, cell, color) {
  const n = pts.length; if (n < 2) return; const [hx, hy] = pts[n - 1], [px, py] = pts[n - 2]; const L = Math.hypot(hx - px, hy - py) || 1, ux = (hx - px) / L, uy = (hy - py) / L;
  const tx = hx + ux * cell * 0.16, ty = hy + uy * cell * 0.16, bx = hx - ux * cell * 0.36, by = hy - uy * cell * 0.36, half = cell * 0.25;
  ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = cell * 0.16; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(...pts[0]); for (let i = 1; i < n - 1; i++) ctx.lineTo(...pts[i]); ctx.lineTo(bx + ux * cell * 0.04, by + uy * cell * 0.04); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(bx - uy * half, by + ux * half); ctx.lineTo(bx + uy * half, by - ux * half); ctx.closePath(); ctx.fill(); ctx.restore();
}
// draw a game-style board card. gone: {id: time it was tapped}; col: {id: colour}; shake: {id: time}
export function boardCard(ctx, B, cx, cy, cell, t, { gone = {}, col = {}, shake = {}, hearts = null, alpha = 1 } = {}) {
  const w = (B.cols + 0.8) * cell, h = (B.rows + 0.8) * cell + (hearts != null ? cell * 1.1 : 0), x = cx - w / 2, y = cy - h / 2;
  ctx.save(); ctx.globalAlpha = alpha; ctx.shadowColor = 'rgba(16,19,44,0.12)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14; rr(ctx, x, y, w, h, cell * 0.6); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore();
  ctx.save(); ctx.globalAlpha = alpha;
  if (hearts != null) { ctx.font = `${Math.round(cell * 0.6)}px DejaVu Sans, sans-serif`; ctx.textBaseline = 'middle'; for (let i = 0; i < 3; i++) { ctx.fillStyle = i < hearts ? '#ff4a67' : '#e6e6ee'; ctx.fillText('♥', x + cell * 0.6 + i * cell * 0.75, y + cell * 0.65); } }
  const ox = x + cell * 0.9, oy = y + cell * 0.9 + (hearts != null ? cell * 1.1 : 0); const P = ([u, v]) => [ox + u * cell, oy + v * cell];
  const top = hearts != null ? y + cell * 1.2 : y; ctx.beginPath(); ctx.rect(x, top, w, y + h - top); ctx.clip();
  for (const a of B.arrows) { let pts = a.points, sx = 0; if (gone[a.id] != null && t >= gone[a.id]) { pts = snake(a, t - gone[a.id]); if (pts.length < 2) continue; }
    if (shake[a.id] != null && t >= shake[a.id] && t < shake[a.id] + 0.4) sx = Math.sin((t - shake[a.id]) * 55) * cell * 0.07;
    ctx.save(); ctx.translate(sx, 0); arrow(ctx, pts.map(P), cell, col[a.id] || '#10132c'); ctx.restore(); }
  ctx.restore();
  return (id) => P(B.arrows.find(a => a.id === id).points.at(-1));
}
