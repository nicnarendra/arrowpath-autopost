// Arrow Path short-video renderer.
// usage: node studio/render.mjs <spec.json> <out-dir> [--stills t1,t2,...]
// spec: { format: "quiz"|"clear"|"levels", seed, grid:[w,h], hook, hook2?, cta? , music?: true }
// Writes <out-dir>/video.mp4 (1080x1920, 30fps, with audio) and <out-dir>/render.json (duration, moves).
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import { spawn, spawnSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const A = (p) => path.join(HERE, 'assets', p);
GlobalFonts.registerFromPath(A('fonts/Inter-Black.otf'), 'Black');
GlobalFonts.registerFromPath(A('fonts/Inter-Bold.otf'), 'Bold');

const W = 1080, H = 1920, FPS = 30, SR = 48000;
const [specPath, outDir, ...rest] = process.argv.slice(2);
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
fs.mkdirSync(outDir, { recursive: true });
const stillsArg = rest.indexOf('--stills') >= 0 ? rest[rest.indexOf('--stills') + 1] : null;

// ---------------------------------------------------------------- random
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const PALETTE = ['#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#C77DFF', '#FF9F45', '#2EC4B6', '#F15BB5'];

// ---------------------------------------------------------------- puzzle
function headDir(a) { const c = a.cells, n = c.length; return [c[n - 1][0] - c[n - 2][0], c[n - 1][1] - c[n - 2][1]]; }
function ray(a, w, h) { const [dx, dy] = headDir(a); let [x, y] = a.cells[a.cells.length - 1]; const out = []; for (;;) { x += dx; y += dy; if (x < 0 || y < 0 || x >= w || y >= h) return out; out.push([x, y]); } }
function isFree(a, alive, w, h) {
  const occ = new Set(); for (const b of alive) if (b !== a) for (const [x, y] of b.cells) occ.add(x + ',' + y);
  return ray(a, w, h).every(([x, y]) => !occ.has(x + ',' + y));
}
function solve(arrows, w, h) {
  const alive = [...arrows], order = [];
  while (alive.length) { const i = alive.findIndex(a => isFree(a, alive, w, h)); if (i < 0) return null; order.push(alive[i]); alive.splice(i, 1); }
  return order;
}
function generate(w, h, R, { fill = 0.78, minLen = 2, maxLen = 5, minFree = 1, maxFree = 3 } = {}) {
  for (let attempt = 0; attempt < 4000; attempt++) {
    const grid = Array.from({ length: h }, () => Array(w).fill(-1)), arrows = [];
    let filled = 0, tries = 0;
    while (filled < fill * w * h && tries++ < 600) {
      const sx = Math.floor(R() * w), sy = Math.floor(R() * h); if (grid[sy][sx] >= 0) continue;
      const len = minLen + Math.floor(R() * (maxLen - minLen + 1));
      const cells = [[sx, sy]], used = new Set([sx + ',' + sy]); let d = Math.floor(R() * 4);
      while (cells.length < len) {
        const opts = R() < 0.65 ? [d, (d + 1) % 4, (d + 3) % 4] : [(d + 1) % 4, (d + 3) % 4, d];
        let moved = false;
        for (const nd of opts) {
          const [x, y] = cells[cells.length - 1], nx = x + DIRS[nd][0], ny = y + DIRS[nd][1];
          if (nx < 0 || ny < 0 || nx >= w || ny >= h || grid[ny][nx] >= 0 || used.has(nx + ',' + ny)) continue;
          cells.push([nx, ny]); used.add(nx + ',' + ny); d = nd; moved = true; break;
        }
        if (!moved) break;
      }
      if (cells.length < minLen) continue;
      const a = { cells };
      const own = new Set(cells.map(c => c.join(',')));
      if (ray(a, w, h).some(c => own.has(c.join(',')))) continue; // would block itself
      a.id = arrows.length; a.color = PALETTE[Math.floor(R() * PALETTE.length)];
      for (const [x, y] of cells) grid[y][x] = a.id;
      arrows.push(a); filled += cells.length;
    }
    if (filled < fill * w * h * 0.85) continue;
    const free = arrows.filter(a => isFree(a, arrows, w, h)).length;
    if (free < minFree || free > maxFree) continue;
    const order = solve(arrows, w, h);
    if (order) return { w, h, arrows, order };
  }
  throw new Error('could not generate a solvable board');
}

// ---------------------------------------------------------------- geometry
function polyLen(P) { let s = 0; for (let i = 1; i < P.length; i++) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return s; }
function sub(P, a, b) { // points of polyline between arc lengths a..b
  const out = []; let s = 0;
  for (let i = 1; i < P.length; i++) {
    const [x0, y0] = P[i - 1], [x1, y1] = P[i], L = Math.hypot(x1 - x0, y1 - y0); if (!L) continue;
    const s0 = s, s1 = s + L; s = s1;
    if (s1 <= a || s0 >= b) continue;
    const t0 = Math.max(0, (a - s0) / L), t1 = Math.min(1, (b - s0) / L);
    const p0 = [x0 + (x1 - x0) * t0, y0 + (y1 - y0) * t0], p1 = [x0 + (x1 - x0) * t1, y0 + (y1 - y0) * t1];
    if (!out.length) out.push(p0); out.push(p1);
  }
  return out;
}

// ---------------------------------------------------------------- drawing helpers
const ease = (t) => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
const easeIn = (t) => t < 0 ? 0 : t > 1 ? 1 : t * t;
function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function wrap(ctx, text, maxW) { const words = text.split(' '), lines = []; let cur = ''; for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t.replace(/\*/g, '')).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; } if (cur) lines.push(cur); return lines; }
function richLine(ctx, line, cx, y, hi = '#FFD93D') { // *word* = highlighted
  const parts = line.split(/(\*[^*]+\*)/).filter(Boolean); const total = parts.reduce((s, p) => s + ctx.measureText(p.replace(/\*/g, '')).width, 0);
  let x = cx - total / 2; ctx.textAlign = 'left';
  for (const p of parts) { const hl = p.startsWith('*'); const t = p.replace(/\*/g, ''); ctx.fillStyle = hl ? hi : '#FFFFFF'; ctx.fillText(t, x, y); x += ctx.measureText(t).width; }
  ctx.textAlign = 'center';
}
function headline(ctx, text, y, size = 78, alpha = 1) {
  if (!text) return; ctx.save(); ctx.globalAlpha = alpha; ctx.font = `${size}px Black`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 18;
  let lines = wrap(ctx, text, 940); while (lines.length > 3 && size > 50) { size -= 6; ctx.font = `${size}px Black`; lines = wrap(ctx, text, 940); }
  lines.forEach((l, i) => richLine(ctx, l, W / 2, y + i * size * 1.12));
  ctx.restore();
}
function background(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0E1130'); g.addColorStop(1, '#241A52');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

// ---------------------------------------------------------------- board scene
// A board scene animates one puzzle: labels, taps and exits, all on a timeline.
function makeBoard(P, { top = 470, maxH = 930, maxW = 940 } = {}) {
  const cell = Math.floor(Math.min(maxW / P.w, maxH / P.h));
  const bw = cell * P.w, bh = cell * P.h, bx = (W - bw) / 2, by = top + (maxH - bh) / 2;
  const center = ([x, y]) => [bx + (x + 0.5) * cell, by + (y + 0.5) * cell];
  for (const a of P.arrows) {
    const pts = a.cells.map(center); const [dx, dy] = headDir(a); const last = pts[pts.length - 1];
    const ext = Math.max(W, H); pts.push([last[0] + dx * ext, last[1] + dy * ext]);
    a.poly = pts; a.len = (a.cells.length - 1) * cell; a.exitAt = null; a.label = null; a.mark = null;
  }
  return { P, cell, bx, by, bw, bh, center, taps: [], shakes: [] };
}
function arrowState(B, a, t) { // arc-length offset of tail along poly
  if (a.exitAt == null || t < a.exitAt) return 0;
  const k = (t - a.exitAt) / 0.55; return easeIn(k) * (polyLen(a.poly) - a.len) * 0.9;
}
function drawBoard(ctx, B, t, alpha = 1, moves = null) {
  const { cell, bx, by, bw, bh } = B; ctx.save(); ctx.globalAlpha = alpha;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 40; rrect(ctx, bx - 26, by - 26, bw + 52, bh + 52, 44); ctx.fillStyle = '#161A3D'; ctx.fill();
  ctx.shadowBlur = 0; ctx.lineWidth = 4; ctx.strokeStyle = '#2E3577'; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.10)';
  for (let y = 0; y < B.P.h; y++) for (let x = 0; x < B.P.w; x++) { const [cx, cy] = B.center([x, y]); ctx.beginPath(); ctx.arc(cx, cy, cell * 0.06, 0, Math.PI * 2); ctx.fill(); }
  // taps (ripples)
  for (const tp of B.taps) { const k = (t - tp.t) / 0.4; if (k < 0 || k > 1) continue; ctx.beginPath(); ctx.arc(tp.x, tp.y, cell * (0.3 + 0.6 * k), 0, Math.PI * 2); ctx.strokeStyle = `rgba(255,255,255,${0.7 * (1 - k)})`; ctx.lineWidth = 8; ctx.stroke(); }
  const lw = Math.max(8, cell * 0.24);
  ctx.save(); rrect(ctx, bx - 26, by - 26, bw + 52, bh + 52, 44); ctx.clip(); // arrows leave through the board edge
  for (const a of B.P.arrows) {
    const s = arrowState(B, a, t); const pts = sub(a.poly, s, s + a.len); if (pts.length < 2) continue;
    const gone = a.exitAt != null ? Math.max(0, Math.min(1, (t - a.exitAt - 0.25) / 0.35)) : 0; if (gone >= 1) continue;
    ctx.save(); ctx.globalAlpha = alpha * (1 - gone);
    const glow = a.mark === 'ok' ? '#6BCB77' : a.mark === 'no' ? '#FF4D4D' : null;
    if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = 30; }
    ctx.strokeStyle = a.color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(...pts[0]); for (const p of pts.slice(1)) ctx.lineTo(...p);
    const [hx, hy] = pts[pts.length - 1], [px, py] = pts[pts.length - 2]; const L = Math.hypot(hx - px, hy - py) || 1; const ux = (hx - px) / L, uy = (hy - py) / L;
    // shorten the shaft so the head sits at the cell centre + a bit
    ctx.stroke();
    const hs = cell * 0.36; ctx.fillStyle = a.color; ctx.beginPath();
    ctx.moveTo(hx + ux * hs * 0.9, hy + uy * hs * 0.9); ctx.lineTo(hx - uy * hs * 0.75 - ux * hs * 0.2, hy + ux * hs * 0.75 - uy * hs * 0.2); ctx.lineTo(hx + uy * hs * 0.75 - ux * hs * 0.2, hy - ux * hs * 0.75 - uy * hs * 0.2); ctx.closePath(); ctx.fill();
    ctx.restore();
    if (a.label && (a.exitAt == null || t < a.exitAt + 0.15)) { // badge on the arrow's body
      const mid = a.poly[Math.floor((a.cells.length - 1) / 2)]; const r = Math.max(30, cell * 0.36);
      ctx.save(); ctx.globalAlpha = alpha; ctx.beginPath(); ctx.arc(mid[0], mid[1], r, 0, Math.PI * 2);
      ctx.fillStyle = a.mark === 'ok' ? '#2FBF5B' : a.mark === 'no' ? '#E5484D' : '#FFFFFF'; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 12; ctx.fill(); ctx.shadowBlur = 0;
      ctx.fillStyle = a.mark ? '#FFFFFF' : '#14183A'; ctx.font = `${Math.round(r * 1.15)}px Black`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(a.label, mid[0], mid[1] + r * 0.05); ctx.restore();
    }
  }
  ctx.restore();
  if (moves != null) { ctx.font = '40px Bold'; ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic'; ctx.fillText(`MOVES ${moves}`, bx + bw + 20, by - 50); }
  ctx.restore();
}
function tapAt(B, a, t, ev) { const h = a.poly[a.cells.length - 1]; B.taps.push({ t, x: h[0], y: h[1] }); a.exitAt = t + 0.05; ev.push({ t, s: 'pop' }); }
function movesAt(times, t) { return times.filter(x => x <= t).length; }

// ---------------------------------------------------------------- end card
function endCard(ctx, k, cta) {
  ctx.save(); ctx.globalAlpha = ease(k);
  ctx.fillStyle = 'rgba(10,12,35,0.86)'; ctx.fillRect(0, 0, W, H);
  // logo: arrow + wordmark
  const y = 800; ctx.strokeStyle = '#FFD93D'; ctx.fillStyle = '#FFD93D'; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(390, y - 40); ctx.lineTo(390, y - 160); ctx.lineTo(640, y - 160); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(705, y - 160); ctx.lineTo(630, y - 210); ctx.lineTo(630, y - 110); ctx.closePath(); ctx.fill();
  ctx.font = '120px Black'; ctx.textAlign = 'center'; ctx.fillStyle = '#FFFFFF'; ctx.fillText('ARROW PATH', W / 2, y + 120);
  ctx.font = '46px Bold'; ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillText('The relaxing arrow puzzle', W / 2, y + 200);
  rrect(ctx, 200, y + 290, 680, 130, 65); ctx.fillStyle = '#2FBF5B'; ctx.fill();
  ctx.font = '54px Black'; ctx.fillStyle = '#FFFFFF'; ctx.fillText('FREE on Google Play', W / 2, y + 375);
  ctx.font = '44px Bold'; ctx.fillStyle = '#FFD93D'; ctx.fillText(cta || 'Link below', W / 2, y + 510);
  ctx.restore();
}

// ---------------------------------------------------------------- formats
// Each returns { dur, draw(ctx,t), ev:[{t,s}] }
function fmtQuiz(R) {
  const [gw, gh] = spec.grid || [6, 8];
  let P, free, blocked;
  for (let i = 0; i < 200; i++) {
    try { P = generate(gw, gh, R, { minFree: 1, maxFree: 1, minLen: 2, maxLen: 4, fill: [0.78, 0.7, 0.85, 0.65][i % 4] }); } catch { continue; }
    free = P.arrows.filter(a => isFree(a, P.arrows, gw, gh)); blocked = P.arrows.filter(a => !isFree(a, P.arrows, gw, gh) && a.cells.length >= 2);
    if (free.length === 1 && blocked.length >= 2) break;
  }
  if (!free || free.length !== 1) throw new Error('quiz board not found');
  const B = makeBoard(P); const ev = [];
  const picks = [free[0], ...blocked.sort(() => R() - 0.5).slice(0, 2)].sort(() => R() - 0.5);
  'ABC'.split('').forEach((l, i) => picks[i].label = l);
  const answer = picks.find(a => a === free[0]).label;
  const T0 = 0.2, TR = 4.6; // reveal time
  for (let k = 0; k < 3; k++) ev.push({ t: 1.6 + k, s: 'tick' });
  ev.push({ t: TR, s: 'ding' });
  tapAt(B, free[0], TR + 0.5, ev);
  const alive = P.arrows.filter(a => a !== free[0]); const order = solve(alive, gw, gh);
  let t = TR + 1.3; const times = [TR + 0.5]; order.forEach((a, i) => { tapAt(B, a, t, ev); times.push(t); t += Math.max(0.11, 0.26 - i * 0.012); });
  const clearEnd = t + 0.5, dur = clearEnd + 2.4;
  ev.push({ t: clearEnd - 0.2, s: 'win' });
  return {
    dur, ev, answer, moves: order.length + 1,
    draw(ctx, t) {
      background(ctx);
      for (const a of picks) a.mark = t >= TR ? (a.label === answer ? 'ok' : 'no') : null;
      headline(ctx, spec.hook || 'Only *ONE* arrow can escape. A, B or C?', 220, 80);
      drawBoard(ctx, B, t, ease((t - 0) / 0.25 + 0.4), t > TR + 0.4 ? movesAt(times, t) : null);
      ctx.textAlign = 'center';
      if (t < TR) {
        const n = 3 - Math.floor(Math.max(0, t - 1.6)); ctx.font = '50px Bold'; ctx.fillStyle = '#FFFFFF';
        ctx.fillText('Comment your answer before the reveal', W / 2, 1620);
        if (t >= 1.6) { ctx.beginPath(); ctx.arc(W / 2, 1500, 58, 0, Math.PI * 2); ctx.fillStyle = '#FFD93D'; ctx.fill(); ctx.fillStyle = '#14183A'; ctx.font = '76px Black'; ctx.textBaseline = 'middle'; ctx.fillText(String(Math.max(1, n)), W / 2, 1504); ctx.textBaseline = 'alphabetic'; }
      } else if (t < clearEnd) {
        ctx.font = '64px Black'; ctx.fillStyle = '#6BCB77'; ctx.fillText(`It's ${answer}!`, W / 2, 1530);
        ctx.font = '44px Bold'; ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillText(t > TR + 1.3 ? 'Now watch the whole board clear' : `Only ${answer} has a clear path`, W / 2, 1610);
      }
      if (t > clearEnd) endCard(ctx, (t - clearEnd) / 0.4, spec.cta);
    }
  };
}
function fmtClear(R) {
  const [gw, gh] = spec.grid || [7, 9];
  const P = generate(gw, gh, R, { minFree: 1, maxFree: 2, minLen: 2, maxLen: 5, fill: 0.82 });
  const B = makeBoard(P); const ev = []; const think = spec.think ?? 2.4;
  let t = think; const times = [];
  P.order.forEach((a, i) => { tapAt(B, a, t, ev); times.push(t); t += Math.max(0.1, 0.32 - i * 0.015); });
  const clearEnd = t + 0.5, dur = clearEnd + 2.4; ev.push({ t: clearEnd - 0.2, s: 'win' });
  return {
    dur, ev, moves: P.order.length,
    draw(ctx, t) {
      background(ctx);
      headline(ctx, spec.hook || 'Can you find the *first move*?', 220, 82);
      drawBoard(ctx, B, t, ease(t / 0.25 + 0.4), t >= think ? movesAt(times, t) : null);
      ctx.textAlign = 'center'; ctx.font = '48px Bold'; ctx.fillStyle = '#FFFFFF';
      if (t < think) ctx.fillText(spec.hook2 || 'Tap an arrow only when its path is clear', W / 2, 1600);
      else if (t < clearEnd) { ctx.fillStyle = '#FFD93D'; ctx.fillText(spec.hook3 || 'So satisfying...', W / 2, 1600); }
      if (t > clearEnd) endCard(ctx, (t - clearEnd) / 0.4, spec.cta);
    }
  };
}
function fmtLevels(R) {
  const P1 = generate(4, 5, R, { minFree: 1, maxFree: 2, minLen: 2, maxLen: 3, fill: 0.75 });
  const [gw, gh] = spec.grid || [9, 12];
  const P2 = generate(gw, gh, R, { minFree: 1, maxFree: 3, minLen: 2, maxLen: 6, fill: 0.85 });
  const B1 = makeBoard(P1, { top: 560, maxH: 900, maxW: 760 }), B2 = makeBoard(P2); const ev = [];
  let t = 1.0; const t1 = [];
  P1.order.forEach(a => { tapAt(B1, a, t, ev); t1.push(t); t += 0.3; });
  const sw = t + 0.6; ev.push({ t: sw, s: 'whoosh' });
  t = sw + 1.4; const t2 = [];
  P2.order.forEach((a, i) => { tapAt(B2, a, t, ev); t2.push(t); t += Math.max(0.075, 0.2 - i * 0.006); });
  const clearEnd = t + 0.5, dur = clearEnd + 2.4; ev.push({ t: clearEnd - 0.2, s: 'win' });
  return {
    dur, ev, moves: P2.order.length,
    draw(ctx, t) {
      background(ctx);
      headline(ctx, spec.hook || 'Level 1 vs Level *100*', 220, 88);
      const lvl = t < sw ? 'LEVEL 1' : 'LEVEL 100';
      ctx.font = '60px Black'; ctx.textAlign = 'center'; ctx.fillStyle = t < sw ? '#6BCB77' : '#FF6B6B'; ctx.fillText(lvl, W / 2, 365);
      if (t < sw + 0.3) drawBoard(ctx, B1, t, 1 - ease((t - sw) / 0.3), movesAt(t1, t));
      if (t > sw) drawBoard(ctx, B2, t, ease((t - sw - 0.2) / 0.4), t > sw + 1.4 ? movesAt(t2, t) : null);
      if (t > sw && t < clearEnd) { ctx.font = '48px Bold'; ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center'; ctx.fillText(spec.hook2 || 'Could you clear this one?', W / 2, 1640); }
      if (t > clearEnd) endCard(ctx, (t - clearEnd) / 0.4, spec.cta);
    }
  };
}

// ---------------------------------------------------------------- audio
function decode(file) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-i', A('audio/' + file), '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], { maxBuffer: 1 << 28 });
  return new Float32Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.length / 4);
}
function buildAudio(dur, ev, file) {
  const SFX = { pop: ['bubble_01.ogg', 0.55], tick: ['click_002.ogg', 0.6], ding: ['impactBell_heavy_001.ogg', 0.45], win: ['impactBell_heavy_001.ogg', 0.4], whoosh: ['swish-1.wav', 0.5] };
  const cache = {}; const out = new Float32Array(Math.ceil((dur + 0.5) * SR));
  for (const e of ev) {
    const [f, vol] = SFX[e.s]; const s = cache[f] ||= decode(f); const o = Math.floor(e.t * SR);
    const pitch = e.s === 'pop' ? 0.9 + Math.random() * 0.25 : 1; // tiny variation so taps don't sound robotic
    for (let i = 0; i < s.length / pitch && o + i < out.length; i++) out[o + i] += s[Math.floor(i * pitch)] * vol;
  }
  const wav = path.join(outDir, 'sfx.f32'); fs.writeFileSync(wav, Buffer.from(out.buffer)); return wav;
}

// ---------------------------------------------------------------- main
const R = rng(spec.seed || 1);
const scene = { quiz: fmtQuiz, clear: fmtClear, levels: fmtLevels }[spec.format](R);
const canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
if (stillsArg) {
  for (const t of stillsArg.split(',').map(Number)) { scene.draw(ctx, t); fs.writeFileSync(path.join(outDir, `st-${t.toFixed(1)}.png`), canvas.toBuffer('image/png')); }
  process.exit(0);
}
const pic = path.join(outDir, 'picture.mp4');
const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', pic], { stdio: ['pipe', 'inherit', 'inherit'] });
const N = Math.round(scene.dur * FPS);
for (let n = 0; n < N; n++) { scene.draw(ctx, n / FPS); const buf = Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
ff.stdin.end(); await new Promise(r => ff.on('close', r));
const sfx = buildAudio(scene.dur, scene.ev);
const music = spec.music === false ? [] : ['-stream_loop', '-1', '-i', A('audio/bgm-decisions.mp3')];
const fc = spec.music === false ? '[1:a]volume=1.0[a]' :
  `[2:a]atrim=0:${scene.dur.toFixed(2)},volume=0.16,afade=t=in:d=0.4,afade=t=out:st=${(scene.dur - 0.8).toFixed(2)}:d=0.8[m];[1:a][m]amix=inputs=2:normalize=0,alimiter=limit=0.9[a]`;
const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', pic, '-f', 'f32le', '-ar', String(SR), '-ac', '1', '-i', sfx, ...music,
  '-filter_complex', fc, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-ac', '2', '-shortest',
  '-map_metadata', '-1', '-map_chapters', '-1', '-movflags', '+faststart', path.join(outDir, 'video.mp4')], { stdio: 'inherit' });
if (r.status !== 0) process.exit(1);
fs.rmSync(pic); fs.rmSync(sfx);
fs.writeFileSync(path.join(outDir, 'render.json'), JSON.stringify({ format: spec.format, seed: spec.seed, duration: +scene.dur.toFixed(2), moves: scene.moves, answer: scene.answer || null }, null, 2));
console.log(`rendered ${spec.format} ${scene.dur.toFixed(1)}s, ${scene.moves} moves${scene.answer ? ', answer ' + scene.answer : ''}`);
