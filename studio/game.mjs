// Arrow Path gameplay video renderer. Draws the real Arrow Path board style (taken from the official
// playable ads: same board rules, line weights, arrowheads, colours, hearts, hints and end screen)
// and animates scripted play, with optional character clips, caption boxes and a brand end card.
//
// usage: node studio/game.mjs <spec.json> <out-dir> [--stills t1,t2]
// spec: { seed, segments: [ {kind:"clip", file, dur, caption, pos}, {kind:"game", ...}, {kind:"brand", dur} ] }
// game segment: { title, sub, eyebrow, label, family: scan|order|blocked|speed|calm, board: {cols,rows,arrows}|null,
//                 gen: {cols,rows,minLen,maxLen,fill,minFree,maxFree}, script: [...], caption, badges }
import { createCanvas, GlobalFonts, Path2D, loadImage } from '@napi-rs/canvas';
import { spawn, spawnSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { fileURLToPath } from 'url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const A = (p) => path.join(HERE, 'assets', p);
const LIB = '/usr/share/fonts/truetype/liberation/';
const fontFile = (n) => fs.existsSync(A('fonts/' + n)) ? A('fonts/' + n) : LIB + n;
GlobalFonts.registerFromPath(fontFile('LiberationSans-Bold.ttf'), 'AB');
GlobalFonts.registerFromPath(fontFile('LiberationSans-Regular.ttf'), 'AR');
GlobalFonts.registerFromPath(fontFile('DejaVuSans-Bold.ttf'), 'DJ');

const W = 1080, H = 1920, FPS = 30, SR = 48000, S = 2; // S: playable css px -> video px
const C = { ink: '#10132c', bg: '#f8f6f2', mint: '#409f85', pink: '#ff4a67', gold: '#bd892f', grey: '#73788a', line: '#eeedf2', soft: '#eef5ef' };
const LOGO = new Path2D('M355 356H555V426H425V751H830V426H699V356H900V820H355Z M627 200L714 311H662V588H547V635H706V507H776V705H477V519H592V311H540Z');

const [specPath, outDir, ...rest] = process.argv.slice(2);
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
fs.mkdirSync(outDir, { recursive: true });
const stillsArg = rest.indexOf('--stills') >= 0 ? rest[rest.indexOf('--stills') + 1] : null;

// ------------------------------------------------------------ rules (identical to the game)
const dir = (a) => { const p = a.points, h = p[p.length - 1], q = p[p.length - 2]; return [h[0] - q[0], h[1] - q[1]]; };
function isFree(a, alive) {
  const [x, y] = a.points[a.points.length - 1], [dx, dy] = dir(a);
  return !alive.some(b => b.id !== a.id && b.points.some(([u, v]) => dx ? v === y && (u - x) * dx > 0 : u === x && (v - y) * dy > 0));
}
function solveOrder(arrows) {
  const alive = [...arrows], order = [];
  while (alive.length) { const i = alive.findIndex(a => isFree(a, alive)); if (i < 0) return null; order.push(alive[i].id); alive.splice(i, 1); }
  return order;
}
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
function generate(R, opts = {}) {
  let { cols = 8, rows = 10, minLen = 4, maxLen = 11, fill = 0.86, minFree = 1, maxFree = 2, turn = 0.42, tries: maxTries = 900 } = opts;
  for (let attempt = 0; attempt < 12000; attempt++) {
    if (attempt && attempt % 2000 === 0) fill = Math.max(0.6, fill - 0.04); // relax density if a board is hard to find
    const grid = Array.from({ length: rows }, () => Array(cols).fill(-1)), arrows = [];
    let filled = 0, tries = 0;
    while (filled < fill * cols * rows && tries++ < maxTries) {
      const sx = Math.floor(R() * cols), sy = Math.floor(R() * rows); if (grid[sy][sx] >= 0) continue;
      const len = minLen + Math.floor(R() * (maxLen - minLen + 1));
      const pts = [[sx, sy]], used = new Set([sx + ',' + sy]); let d = Math.floor(R() * 4);
      while (pts.length < len) {
        const opts = R() < 1 - turn ? [d, (d + 1) % 4, (d + 3) % 4] : (R() < 0.5 ? [(d + 1) % 4, (d + 3) % 4, d] : [(d + 3) % 4, (d + 1) % 4, d]);
        let moved = false;
        for (const nd of opts) {
          const [x, y] = pts[pts.length - 1], nx = x + DIRS[nd][0], ny = y + DIRS[nd][1];
          if (nx < 0 || ny < 0 || nx >= cols || ny >= rows || grid[ny][nx] >= 0 || used.has(nx + ',' + ny)) continue;
          pts.push([nx, ny]); used.add(nx + ',' + ny); d = nd; moved = true; break;
        }
        if (!moved) break;
      }
      if (pts.length < Math.min(minLen, 3)) continue;
      const a = { id: arrows.length, points: pts };
      const [hx, hy] = pts[pts.length - 1], [dx, dy] = dir(a);
      if (pts.some(([u, v]) => dx ? v === hy && (u - hx) * dx > 0 : u === hx && (v - hy) * dy > 0)) continue; // blocks itself
      for (const [x, y] of pts) grid[y][x] = a.id;
      arrows.push(a); filled += pts.length;
    }
    if (filled < fill * cols * rows * 0.9) continue;
    const free = arrows.filter(a => isFree(a, arrows)).length;
    if (free < minFree || free > maxFree) continue;
    if (solveOrder(arrows)) return { cols, rows, arrows };
  }
  throw new Error('no solvable board');
}

// ------------------------------------------------------------ helpers
const ease = (t) => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
const easeIn = (t) => t <= 0 ? 0 : t >= 1 ? 1 : t * t;
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function wrap(ctx, text, maxW) { const out = []; for (const para of String(text).split('\n')) { let cur = ''; for (const w of para.split(' ')) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t.replace(/\*/g, '')).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; } out.push(cur); } return out; }
function spaced(ctx, text, x, y, ls) { for (const ch of text) { ctx.fillText(ch, x, y); x += ctx.measureText(ch).width + ls; } return x; }
function rich(ctx, line, x, y, accent) { // *word* in accent colour
  for (const p of line.split(/(\*[^*]+\*)/).filter(Boolean)) { const hl = p.startsWith('*'); const t = p.replace(/\*/g, ''); ctx.fillStyle = hl ? accent : C.ink; ctx.fillText(t, x, y); x += ctx.measureText(t).width; }
}
function logo(ctx, x, y, size, color = '#000') { ctx.save(); ctx.translate(x, y); ctx.scale(size / 1000, size / 1000); ctx.translate(500, 500); ctx.scale(1.2, 1.2); ctx.translate(-627.5, -510); ctx.fillStyle = color; ctx.fill(LOGO); ctx.restore(); }


// snake motion: the arrow slides along its own path, head first, then out through its exit lane
function polyAlong(P, a, b) { const out = []; let s = 0;
  for (let i = 1; i < P.length; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i], L = Math.hypot(x1 - x0, y1 - y0); if (!L) continue; const s0 = s, s1 = s + L; s = s1;
    if (s1 <= a || s0 >= b) continue; const t0 = Math.max(0, (a - s0) / L), t1 = Math.min(1, (b - s0) / L);
    const p0 = [x0 + (x1 - x0) * t0, y0 + (y1 - y0) * t0], p1 = [x0 + (x1 - x0) * t1, y0 + (y1 - y0) * t1]; if (!out.length) out.push(p0); out.push(p1); }
  return out; }
function snakePts(a, travel, extra = 40) { // cell coords: shifted window `travel` cells along the path
  const p = a.points, [dx, dy] = dir(a), h = p.at(-1); const path = [...p, [h[0] + dx * extra, h[1] + dy * extra]];
  return polyAlong(path, travel, travel + (p.length - 1)); }
const SNAKE_SPEED = 16; // cells per second once moving
const snakeTravel = (dt) => dt <= 0 ? 0 : dt < 0.12 ? SNAKE_SPEED * dt * dt / 0.24 : SNAKE_SPEED * (dt - 0.06); // quick ease-in, then constant speed

// crisp arrow: shaft stops at the arrowhead's base, so no rounded blob pokes past the tip
function drawArrow(ctx, pts, cell, color, alpha = 1) {
  const n = pts.length, [hx, hy] = pts[n - 1], [px, py] = pts[n - 2];
  const L = Math.hypot(hx - px, hy - py) || 1, ux = (hx - px) / L, uy = (hy - py) / L;
  const tipX = hx + ux * cell * 0.16, tipY = hy + uy * cell * 0.16;     // tip just past the cell centre
  const baseX = hx - ux * cell * 0.36, baseY = hy - uy * cell * 0.36;   // where the shaft ends
  const half = cell * 0.25;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.fillStyle = color;
  ctx.lineWidth = cell * 0.16; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < n - 1; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.lineTo(baseX + ux * cell * 0.04, baseY + uy * cell * 0.04); ctx.stroke();
  ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(baseX - ux * cell * 0.02, baseY - uy * cell * 0.02); ctx.lineTo(baseX + ux * cell * 0.06, baseY + uy * cell * 0.06); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(tipX, tipY); ctx.lineTo(baseX - uy * half, baseY + ux * half); ctx.lineTo(baseX + uy * half, baseY - ux * half); ctx.closePath(); ctx.fill();
  ctx.restore();
}

// ------------------------------------------------------------ game segment
function buildGame(seg, R) {
  const board = seg.board || generate(R, seg.gen || {});
  const arrows = board.arrows.map(a => ({ ...a, flyAt: null, blocked: [] }));
  if (seg.badgesAuto) { const fr = arrows.filter(a => isFree(a, arrows)); const bl = arrows.filter(a => !isFree(a, arrows)).sort((a, b) => b.points.length - a.points.length).slice(0, 2); const pick = [fr[0], ...bl].filter(Boolean); for (let i = pick.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [pick[i], pick[j]] = [pick[j], pick[i]]; } seg.badges = pick.map(a => a.id); seg.answer = pick.findIndex(a => a === fr[0]) + 1; }
  const accent = seg.accent || (seg.family === 'order' ? C.gold : C.mint);
  const lives = seg.lives ?? 3; const total = arrows.length;
  // ---- script -> simulated timeline
  const evs = [], sfx = [], prompts = [{ t: 0, text: seg.prompt0 || (seg.family === 'order' ? 'Follow the gold arrow when its path is clear.' : 'Tap an arrow only when its path is clear.') }];
  let t = seg.start ?? 0.6; const alive = [...arrows]; let hearts = lives; const heartsAt = [{ t: 0, n: lives }], clearedAt = [];
  let hintFrom = null, hintId = null, endAt = null; const taps = [];
  const doTap = (a, when) => {
    taps.push({ t: when, a });
    if (isFree(a, alive)) { a.flyAt = when; alive.splice(alive.indexOf(a), 1); clearedAt.push(when); sfx.push({ t: when, s: 'pop' }); prompts.push({ t: when, text: seg.family === 'order' ? 'Follow the gold arrow when its path is clear.' : 'Nice. Find the next clear path.' }); if (hintId === a.id) hintFrom = null; }
    else { a.blocked.push(when); hearts--; heartsAt.push({ t: when, n: hearts }); sfx.push({ t: when, s: 'error' }); prompts.push({ t: when, text: 'That path is blocked. Try another arrow.' }); }
  };
  const nextFree = () => seg.family === 'order' ? (() => { const f = alive.reduce((m, a) => a.id < m.id ? a : m); return isFree(f, alive) ? f : alive.find(a => isFree(a, alive)); })() : alive.find(a => isFree(a, alive));
  for (const step of seg.script || []) {
    if (step.wait) { t += step.wait; continue; }
    if (step.hint) { const f = nextFree(); hintFrom = t; hintId = f.id; prompts.push({ t, text: 'The mint arrow has a clear way out.' }); sfx.push({ t, s: 'tick' }); t += step.hold ?? 1.2; continue; }
    if (step.wrong) { const b = alive.filter(a => !isFree(a, alive)).sort((a, b) => b.points.length - a.points.length)[0]; if (b) { doTap(b, t); t += step.after ?? 0.9; } continue; }
    if (step.tap) { const f = step.tap === 'hinted' && hintId != null ? alive.find(a => a.id === hintId) : nextFree(); if (f) { doTap(f, t); t += step.after ?? 0.55; } continue; }
    if (step.clear) { // clear everything left, speeding up
      let gap = step.from ?? 0.42; const min = step.to ?? 0.16;
      while (alive.length) { const f = nextFree(); if (!f) break; doTap(f, t); t += gap; gap = Math.max(min, gap * (step.accel ?? 0.9)); }
      continue;
    }
    if (step.end) { endAt = t + 0.35; sfx.push({ t: endAt, s: 'win' }); t = endAt + (step.hold ?? 1.6); continue; }
  }
  const dur = seg.dur ?? t;
  const titleLines = (ctx) => { ctx.font = `bold ${39 * S}px AB, DJ`; return wrap(ctx, seg.title || '', 470 * S); };

  function draw(ctx, t) {
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    const padX = 27 * S, padY = 22 * S, gap = 15 * S;
    let y = padY;
    // brand row
    logo(ctx, padX - 4, y, 33 * S); ctx.fillStyle = C.ink; ctx.font = `bold ${14 * S}px AB, DJ`; ctx.textBaseline = 'middle'; ctx.fillText('Arrow Path', padX + 33 * S + 8 * S, y + 16.5 * S);
    if (seg.level) { ctx.font = `bold ${8 * S}px AB, DJ`; const txt = seg.level; let w = 0; for (const ch of txt) w += ctx.measureText(ch).width + 1.5 * S; rr(ctx, W - padX - w - 16 * S, y + 4 * S, w + 16 * S, 25 * S, 12.5 * S); ctx.strokeStyle = '#dddde3'; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = '#717684'; spaced(ctx, txt, W - padX - w - 8 * S, y + 16.5 * S, 1.5 * S); }
    y += 33 * S + gap; ctx.textBaseline = 'alphabetic';
    // copy
    if (seg.eyebrow !== '') { ctx.font = `bold ${10 * S}px AB, DJ`; ctx.fillStyle = '#658776'; spaced(ctx, seg.eyebrow || 'ARROW PATH · DAILY PUZZLE', padX, y + 15 * S, 2 * S); y += 23 * S; }
    ctx.font = `bold ${39 * S}px AB, DJ`; const lines = titleLines(ctx);
    lines.forEach((l, i) => { ctx.save(); ctx.font = `bold ${39 * S}px AB, DJ`; rich(ctx, l, padX, y + 33 * S + i * 40.5 * S, accent); ctx.restore(); });
    y += lines.length * 40.5 * S + 4 * S;
    if (seg.sub) { ctx.font = `${12 * S}px AR, DJ`; ctx.fillStyle = C.grey; ctx.fillText(seg.sub, padX, y + 22 * S); y += 30 * S; }
    y += gap;
    // bottom block
    const foot = 16 * S, btn = 50 * S, bottomH = btn + 8 * S + foot + 11 * S;
    const by = H - padY - bottomH;
    rr(ctx, padX, by, W - 2 * padX, btn, 16 * S); ctx.fillStyle = C.ink; ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = `bold ${15 * S}px AB, DJ`; ctx.textBaseline = 'middle'; const lab = 'Install Arrow Path'; const lw = ctx.measureText(lab).width; ctx.font = `${10 * S}px AR, DJ`; const sw = ctx.measureText(' · Google Play').width;
    const cx = W / 2 - (lw + sw + 30 * S) / 2; ctx.font = `bold ${15 * S}px AB, DJ`; ctx.fillText(lab, cx, by + btn / 2); ctx.globalAlpha = 0.7; ctx.font = `${10 * S}px AR, DJ`; ctx.fillText(' · Google Play', cx + lw, by + btn / 2); ctx.globalAlpha = 1; ctx.font = `bold ${23 * S}px AB, DJ`; ctx.fillText('↗', cx + lw + sw + 12 * S, by + btn / 2);
    ctx.textBaseline = 'alphabetic'; ctx.font = `${8 * S}px AR, DJ`; ctx.fillStyle = '#969ba7'; ctx.textAlign = 'center'; ctx.fillText('Free to download · Contains ads', W / 2, by + btn + 8 * S + 8 * S); ctx.textAlign = 'left';
    // card
    const cy = y, ch = by - gap - cy; ctx.save(); ctx.shadowColor = 'rgba(16,19,44,0.05)'; ctx.shadowBlur = 36 * S; ctx.shadowOffsetY = 12 * S; rr(ctx, padX, cy, W - 2 * padX, ch, 24 * S); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); ctx.strokeStyle = C.line; ctx.lineWidth = 2; rr(ctx, padX, cy, W - 2 * padX, ch, 24 * S); ctx.stroke();
    // stats
    const hearts = heartsAt.filter(h => h.t <= t).at(-1).n, cleared = clearedAt.filter(x => x <= t).length;
    const sy = cy + 15 * S + 9 * S; ctx.textBaseline = 'middle'; ctx.font = `bold ${10 * S}px AB, DJ`; ctx.fillStyle = C.ink; spaced(ctx, seg.label || 'SCAN CHALLENGE', padX + 18 * S, sy, 1 * S);
    ctx.font = `${18 * S}px AB, DJ`; ctx.textAlign = 'center'; for (let i = 0; i < lives; i++) { ctx.fillStyle = i < hearts ? C.pink : '#e9e9ef'; ctx.fillText('♥', W / 2 + (i - (lives - 1) / 2) * 21 * S, sy); }
    ctx.textAlign = 'right'; ctx.font = `${10 * S}px AR, DJ`; ctx.fillStyle = '#9094a2'; ctx.fillText(`${cleared} / ${total} cleared`, W - padX - 18 * S, sy); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    const ty = sy + 9 * S + 8 * S; ctx.fillStyle = '#f2f3f6'; ctx.fillRect(padX + 18 * S, ty, W - 2 * padX - 36 * S, 3 * S);
    const fillK = (() => { const last = clearedAt.filter(x => x <= t); const prev = last.length ? Math.min(1, (t - last.at(-1)) / 0.2) : 1; return (Math.max(0, last.length - 1) + (last.length ? prev : 0)) / total; })();
    ctx.fillStyle = accent; ctx.fillRect(padX + 18 * S, ty, (W - 2 * padX - 36 * S) * fillK, 3 * S);
    // tools + prompt
    const toolsH = 33 * S, toolsY = cy + ch - 12 * S - toolsH, promptY = toolsY - 25 * S;
    const tools = seg.tools ?? ['✦ Show hint', '↻ Restart']; ctx.font = `${10 * S}px AR, DJ`;
    const tw = tools.map(s => ctx.measureText(s).width + 30 * S); let tx = W / 2 - (tw.reduce((a, b) => a + b, 0) + 10 * S * (tools.length - 1)) / 2;
    tools.forEach((s, i) => { rr(ctx, tx, toolsY, tw[i], toolsH, 16.5 * S); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = '#e9eaf0'; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = '#575e72'; ctx.textBaseline = 'middle'; ctx.fillText(s, tx + 15 * S, toolsY + toolsH / 2); tx += tw[i] + 10 * S; });
    const pr = prompts.filter(p => p.t <= t).at(-1).text; ctx.font = `${10 * S}px AR, DJ`; ctx.fillStyle = '#858b99'; ctx.textAlign = 'center'; ctx.fillText(pr, W / 2, promptY + 12 * S); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    // board
    const bx0 = padX + 13 * S, by0 = ty + 3 * S + 7 * S, bw = W - 2 * padX - 26 * S, bh = promptY - by0 - 3 * S;
    const s = Math.min(bw / (board.cols + 2), bh / (board.rows + 2)); const ox = bx0 + (bw - s * (board.cols + 2)) / 2 + 1.5 * s, oy = by0 + (bh - s * (board.rows + 2)) / 2 + 1.5 * s;
    const P = ([x, y]) => [ox + x * s, oy + y * s];
    ctx.save(); ctx.beginPath(); ctx.rect(bx0, by0, bw, bh); ctx.clip();
    const aliveNow = arrows.filter(a => a.flyAt == null || t < a.flyAt);
    const featuredId = seg.family === 'order' && aliveNow.length ? Math.min(...aliveNow.map(a => a.id)) : null;
    for (const a of arrows) {
      let dx = 0, dy = 0, alpha = 1;
      let pts = a.points; if (a.flyAt != null && t >= a.flyAt) { const tr = snakeTravel(t - a.flyAt); if (tr > a.points.length + Math.max(board.cols, board.rows) + 2) continue; pts = snakePts(a, tr); if (pts.length < 2) continue; }
      let col = C.ink;
      if (a.id === featuredId) col = C.gold;
      if (hintFrom != null && a.id === hintId && t >= hintFrom && (a.flyAt == null || t < a.flyAt + 0.3)) { col = C.mint; alpha *= 0.725 + 0.275 * Math.cos((t - hintFrom) * Math.PI * 2); }
      if (seg.mark && seg.mark[a.id] && t >= (seg.markFrom ?? 0)) col = seg.mark[a.id];
      const bl = a.blocked.find(b => t >= b && t < b + 0.24); if (bl != null) { col = C.pink; dx += Math.sin((t - bl) / 0.2 * Math.PI * 4) * 0.15 * s; }
      ctx.save(); ctx.translate(dx, dy); drawArrow(ctx, pts.map(P), s, col, alpha);
      ctx.restore();
    }
    // numbered badges (comment format)
    if (seg.badges && t < (seg.badgesUntil ?? 1e9)) seg.badges.forEach((id, i) => { const a = arrows.find(x => x.id === id); if (!a || (a.flyAt != null && t > a.flyAt)) return; const m = a.points[Math.floor(a.points.length / 2)]; const [x, y] = P(m); ctx.beginPath(); ctx.arc(x, y, 0.36 * s, 0, Math.PI * 2); ctx.fillStyle = accent; ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = `bold ${Math.round(0.42 * s)}px AB, DJ`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(i + 1), x, y + 1); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; });
    ctx.restore();
    // finger tap marker
    for (const tp of taps) { const k = (t - tp.t + 0.15) / 0.55; if (k < 0 || k > 1) continue; const h = tp.a.points.at(-1); const [x, y] = P(h); ctx.save(); ctx.globalAlpha = 0.55 * (1 - k); ctx.beginPath(); ctx.arc(x, y, (0.35 + 0.5 * k) * s, 0, Math.PI * 2); ctx.fillStyle = 'rgba(16,19,44,0.18)'; ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
    // end overlay (same as the game's completion screen)
    if (endAt != null && t >= endAt) {
      const k = ease((t - endAt) / 0.3); ctx.save(); ctx.globalAlpha = k; rr(ctx, padX, cy, W - 2 * padX, ch, 24 * S); ctx.fillStyle = 'rgba(255,255,255,0.97)'; ctx.fill();
      const mx = W / 2, my = cy + ch / 2 - 60 * S; rr(ctx, mx - 35 * S, my - 35 * S, 70 * S, 70 * S, 24 * S); ctx.fillStyle = C.soft; ctx.fill();
      ctx.fillStyle = accent; ctx.font = `${40 * S}px AB, DJ`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('✓', mx, my + 2 * S);
      ctx.font = `bold ${9 * S}px AB, DJ`; ctx.fillText('PUZZLE COMPLETE', mx, my + 58 * S);
      ctx.fillStyle = C.ink; ctx.font = `bold ${28 * S}px AB, DJ`; ctx.fillText(seg.win || 'You found your path.', mx, my + 88 * S);
      ctx.fillStyle = '#7b8190'; ctx.font = `${12 * S}px AR, DJ`; ctx.fillText(seg.winSub || `${total} arrows cleared`, mx, my + 118 * S);
      ctx.restore(); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    }
  }
  return { dur, draw, sfx, board, total, hearts: heartsAt.at(-1).n, answer: seg.answer, clearedAt, start: seg.start ?? 0.6 };
}


// ------------------------------------------------------------ clean high-res play screen (no fake app chrome)
// seg: { kind:"play", board|gen, script:[...same steps as game...], camera:"fit"|"follow", follow:N, title, texts:[{from,to,text}], dark }
let LAST_BOARD = null;
function buildPlay(seg, R) {
  const board = seg.board === 'prev' ? LAST_BOARD : (seg.board || generate(R, seg.gen || {})); LAST_BOARD = board;
  const arrows = board.arrows.map(a => ({ ...a, flyAt: null, blocked: [] }));
  const lives = seg.lives ?? 3, total = arrows.length, sfx = [];
  if (seg.badgesAuto) { const fr = arrows.filter(a => isFree(a, arrows)); const bl = arrows.filter(a => !isFree(a, arrows)).sort((a, b) => b.points.length - a.points.length).slice(0, 2); const pick = [fr[0], ...bl].filter(Boolean); for (let i = pick.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [pick[i], pick[j]] = [pick[j], pick[i]]; } if (seg.answerAt) { const cur = pick.indexOf(fr[0]); const want = seg.answerAt - 1; [pick[cur], pick[want]] = [pick[want], pick[cur]]; } seg.badges = pick.map(a => a.id); seg.answer = pick.indexOf(fr[0]) + 1; }
  let t = seg.start ?? 0.5; const alive = [...arrows]; let hearts = lives; const heartsAt = [{ t: 0, n: lives }], clearedAt = [], taps = [];
  let hintFrom = null, hintId = null, endAt = null;
  const doTap = (a, when) => { taps.push({ t: when, a });
    if (isFree(a, alive)) { a.flyAt = when; alive.splice(alive.indexOf(a), 1); clearedAt.push(when); sfx.push({ t: when, s: 'pop' }); }
    else { a.blocked.push(when); hearts--; heartsAt.push({ t: when, n: hearts }); sfx.push({ t: when, s: 'error' }); } };
  const nextFree = () => alive.find(a => isFree(a, alive));
  for (const st of seg.script || []) {
    if (st.wait) { t += st.wait; continue; }
    if (st.hint) { const f = nextFree(); hintFrom = t; hintId = f.id; sfx.push({ t, s: 'tick' }); t += st.hold ?? 1.0; continue; }
    if (st.wrong) { const pool = alive.filter(a => !isFree(a, alive)).sort((a, b) => b.points.length - a.points.length); const b = pool[(st.nth ?? 0) % Math.max(1, pool.length)]; if (b) { doTap(b, t); t += st.after ?? 0.9; } continue; }
    if (st.tap) { const f = st.tap === 'hinted' && hintId != null ? alive.find(a => a.id === hintId) : nextFree(); if (f) { doTap(f, t); t += st.after ?? 0.6; } continue; }
    if (st.clear) { let g = st.from ?? 0.45; const lim = st.max ?? 1e9; let n = 0; while (alive.length && n++ < lim) { const f = nextFree(); if (!f) break; doTap(f, t); t += g; g = Math.max(st.to ?? 0.16, g * (st.accel ?? 0.9)); } continue; }
    if (st.end) { endAt = t + 0.3; sfx.push({ t: endAt, s: 'win' }); t = endAt + (st.hold ?? 1.4); continue; }
  }
  const dur = seg.dur ?? t;
  // layout
  const top = seg.top ?? 560, bot = seg.bottom ?? 1660, mX = 48;
  const cardX = mX, cardY = top, cardW = W - 2 * mX, cardH = bot - top;
  const fit = Math.min((cardW - 60) / (board.cols + 0.6), (cardH - 150) / (board.rows + 0.6));
  const bw = fit * (board.cols - 1), bh = fit * (board.rows - 1);
  const bx = cardX + (cardW - bw) / 2, by = cardY + 120 + (cardH - 150 - bh) / 2;
  // camera keyframes: follow the first N taps up close, then pull back to the whole board
  const cam = [];
  if (seg.camera === 'follow') {
    const fz = seg.zoom ?? 2.3, N = seg.follow ?? 5;
    const tp = taps.filter(x => x.a.flyAt != null).slice(0, N);
    const head = a => a.points.at(-1);
    if (tp.length) cam.push({ t: 0, z: fz, c: head(tp[0].a) });
    tp.forEach((x, i) => { cam.push({ t: x.t - 0.35, z: fz, c: head(x.a) }); cam.push({ t: x.t + 0.3, z: fz, c: head(x.a) }); });
    const after = tp.length ? tp.at(-1).t + 0.5 : 0; cam.push({ t: after + 0.2, z: fz, c: tp.length ? head(tp.at(-1).a) : [board.cols / 2, board.rows / 2] }); cam.push({ t: after + 1.4, z: 1, c: [(board.cols - 1) / 2, (board.rows - 1) / 2] });
  }
  const camAt = (t) => { if (!cam.length) return { z: 1, c: [(board.cols - 1) / 2, (board.rows - 1) / 2] };
    if (t <= cam[0].t) return cam[0]; for (let i = 1; i < cam.length; i++) if (t <= cam[i].t) { const a = cam[i - 1], b = cam[i], k = ease((t - a.t) / Math.max(1e-3, b.t - a.t)); return { z: a.z + (b.z - a.z) * k, c: [a.c[0] + (b.c[0] - a.c[0]) * k, a.c[1] + (b.c[1] - a.c[1]) * k] }; } return cam.at(-1); };
  const dark = !!seg.dark, BG = dark ? '#0f1226' : C.bg, CARD = dark ? '#171b3a' : '#ffffff', INKC = dark ? '#eef1ff' : C.ink;
  function draw(ctx, t) {
    ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);
    // title
    const tx = (seg.texts || []).filter(x => t >= x.from && t < x.to).at(-1); const title = tx ? tx.text : seg.title;
    if (title) { ctx.save(); ctx.font = 'bold 82px AB, DJ'; const lines = wrap(ctx, title, 940); const k = tx ? ease((t - tx.from) / 0.2) : 1; ctx.globalAlpha = k;
      const y0 = 150 + (3 - Math.min(3, lines.length)) * 44 + (1 - k) * 20; lines.slice(0, 3).forEach((l, i) => { ctx.save(); ctx.font = 'bold 82px AB, DJ'; ctx.textAlign = 'left'; const w = ctx.measureText(l.replace(/\*/g, '')).width; let x = (W - w) / 2;
        for (const part of l.split(/(\*[^*]+\*)/).filter(Boolean)) { const hl = part.startsWith('*'); const sp = part.replace(/\*/g, ''); ctx.fillStyle = hl ? C.mint : INKC; ctx.fillText(sp, x, y0 + i * 92); x += ctx.measureText(sp).width; } ctx.restore(); }); ctx.restore(); }
    // card
    ctx.save(); ctx.shadowColor = 'rgba(16,19,44,0.10)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 18; rr(ctx, cardX, cardY, cardW, cardH, 56); ctx.fillStyle = CARD; ctx.fill(); ctx.restore();
    // HUD
    const hearts = heartsAt.filter(h => h.t <= t).at(-1).n, cleared = clearedAt.filter(x => x <= t).length;
    ctx.save(); ctx.font = '56px AB, DJ'; ctx.textBaseline = 'middle'; for (let i = 0; i < lives; i++) { ctx.fillStyle = i < hearts ? C.pink : (dark ? '#2c3160' : '#e6e6ee'); ctx.fillText('♥', cardX + 50 + i * 66, cardY + 62); }
    ctx.textAlign = 'right'; ctx.font = 'bold 40px AB, DJ'; ctx.fillStyle = dark ? '#aab0d6' : '#8b90a0'; ctx.fillText(`${cleared} / ${total}`, cardX + cardW - 50, cardY + 64); ctx.restore();
    ctx.fillStyle = dark ? '#262b55' : '#f0f1f5'; rr(ctx, cardX + 50, cardY + 104, cardW - 100, 10, 5); ctx.fill();
    const last = clearedAt.filter(x => x <= t); const fk = last.length ? (last.length - 1 + Math.min(1, (t - last.at(-1)) / 0.2)) / total : 0;
    ctx.fillStyle = C.mint; if (fk > 0) { rr(ctx, cardX + 50, cardY + 104, Math.max(10, (cardW - 100) * fk), 10, 5); ctx.fill(); }
    // board with camera
    const cm = camAt(t); const cx0 = bx + cm.c[0] * fit, cy0 = by + cm.c[1] * fit; const vx = bx + bw / 2, vy = by + bh / 2;
    ctx.save(); rr(ctx, cardX + 6, cardY + 128, cardW - 12, cardH - 134, 50); ctx.clip();
    ctx.translate(vx, vy); ctx.scale(cm.z, cm.z); ctx.translate(-cx0, -cy0);
    const P = ([x, y]) => [bx + x * fit, by + y * fit];
    ctx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(16,19,44,0.05)'; for (let y = 0; y < board.rows; y++) for (let x = 0; x < board.cols; x++) { ctx.beginPath(); ctx.arc(bx + x * fit, by + y * fit, fit * 0.05, 0, Math.PI * 2); ctx.fill(); }
    for (const a of arrows) {
      let dx = 0, dy = 0, alpha = 1;
      let pts = a.points;
      if (a.flyAt != null && t >= a.flyAt) { const tr = snakeTravel(t - a.flyAt); if (tr > a.points.length + Math.max(board.cols, board.rows) + 2) continue; pts = snakePts(a, tr); if (pts.length < 2) continue; }
      let col = INKC;
      if (hintFrom != null && a.id === hintId && t >= hintFrom && (a.flyAt == null || t < a.flyAt + 0.4)) col = C.mint;
      if (seg.preview && a.flyAt != null && t >= a.flyAt - seg.preview) col = C.mint;
      const bl = a.blocked.find(b => t >= b && t < b + 0.45); if (bl != null) { col = C.pink; dx += Math.sin((t - bl) * 55) * fit * 0.06 * (1 - (t - bl) / 0.45); }
      ctx.save(); ctx.translate(dx, dy); drawArrow(ctx, pts.map(P), fit, col, alpha); ctx.restore();
    }
    if (seg.badges && t >= (seg.badgesFrom ?? 0) && t < (seg.badgesUntil ?? 1e9)) seg.badges.forEach((id, i) => { const a = arrows.find(x => x.id === id); if (!a || (a.flyAt != null && t > a.flyAt)) return; const m = a.points[Math.floor((a.points.length - 1) / 2)]; const [x, y] = P(m); const k = ease((t - (seg.badgesFrom ?? 0)) / 0.25); ctx.save(); ctx.beginPath(); ctx.arc(x, y, 0.42 * fit * (0.6 + 0.4 * k), 0, Math.PI * 2); ctx.fillStyle = '#ff9f1c'; ctx.fill(); ctx.lineWidth = fit * 0.06; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.font = `bold ${Math.round(0.52 * fit)}px AB, DJ`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText((seg.badgeLabels?.[i] ?? String(i + 1)), x, y + 2); ctx.restore(); });
    for (const tp of taps) { const k = (t - tp.t + 0.1) / 0.5; if (k < 0 || k > 1) continue; const [x, y] = P(tp.a.points.at(-1)); ctx.save(); ctx.globalAlpha = 0.5 * (1 - k); ctx.beginPath(); ctx.arc(x, y, fit * (0.3 + 0.55 * k), 0, Math.PI * 2); ctx.lineWidth = fit * 0.06; ctx.strokeStyle = tp.a.blocked.includes(tp.t) ? C.pink : C.mint; ctx.stroke(); ctx.restore(); }
    ctx.restore();
    if (endAt != null && t >= endAt) { const k = ease((t - endAt) / 0.35); ctx.save(); ctx.globalAlpha = k; const my = cardY + cardH / 2;
      ctx.beginPath(); ctx.arc(W / 2, my - 60, 90 * (0.7 + 0.3 * k), 0, Math.PI * 2); ctx.fillStyle = C.mint; ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(W / 2 - 40, my - 58); ctx.lineTo(W / 2 - 8, my - 26); ctx.lineTo(W / 2 + 46, my - 92); ctx.stroke();
      ctx.font = 'bold 76px AB, DJ'; ctx.fillStyle = INKC; ctx.textAlign = 'center'; ctx.fillText(seg.win || 'Board cleared!', W / 2, my + 120); ctx.restore(); }
    for (const o of seg.overlays || []) if (t >= o.from && t < o.to) { const txt = (o.text || '').replace('{answer}', seg.badgeLabels?.[(seg.answer ?? 1) - 1] ?? seg.answer ?? ''); if (o.kind === 'count') countBubble(ctx, Math.ceil(o.to - t), o.label, o.y ?? 1790); else if (o.kind === 'timer') timerTag(ctx, Math.min(t, o.stop ?? 1e9) - o.from, o.label); else if (o.kind === 'stamp') stamp(ctx, txt, t - o.from, o); else captionBox(ctx, txt, o.pos || 'mid', ease((t - o.from) / 0.15), o.style); }
  }
  const draw2 = (ctx, t) => { const b = seg.shake === false ? null : taps.find(x => x.a.blocked.includes(x.t) && t >= x.t && t < x.t + 0.35); if (b) { const k = 1 - (t - b.t) / 0.35; ctx.save(); ctx.translate(Math.sin(t * 90) * 16 * k, Math.cos(t * 70) * 10 * k); draw(ctx, t); ctx.restore(); if (t - b.t < 0.12) { ctx.fillStyle = 'rgba(255,60,80,0.18)'; ctx.fillRect(0, 0, W, H); } } else draw(ctx, t); };
  return { dur, draw: draw2, sfx, total, answer: seg.answer ?? null };
}
function stamp(ctx, text, dt, o) {
  const k = dt < 0.18 ? 1.6 - 0.6 * ease(dt / 0.18) : 1; ctx.save(); ctx.translate(W / 2, o.y ?? 1000); ctx.rotate(o.rot ?? -0.08); ctx.scale(k, k); ctx.globalAlpha = Math.min(1, dt / 0.08);
  ctx.font = `bold ${o.size || 130}px AB, DJ`; const lines = String(text).split('\n'); const lh = (o.size || 130) * 1.1; const w = Math.max(...lines.map(l => ctx.measureText(l).width)) + 90, h = lines.length * lh + 50;
  rr(ctx, -w / 2, -h / 2, w, h, 30); ctx.fillStyle = o.bg || '#ff3b5c'; ctx.fill(); ctx.fillStyle = o.color || '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 25 + lh * (i + 0.5) + 4)); ctx.restore();
}

// ------------------------------------------------------------ overlays
function captionBox(ctx, text, pos = 'top', k = 1, style = 'dark') {
  if (!text) return; ctx.save(); ctx.globalAlpha = k; ctx.font = `bold ${64}px AB, DJ`;
  const lines = wrap(ctx, text, 860); const lh = 76, pad = 26; const w = Math.max(...lines.map(l => ctx.measureText(l.replace(/\*/g, '')).width)) + pad * 2, h = lines.length * lh + pad * 1.4;
  const x = (W - w) / 2, y = pos === 'top' ? 150 : pos === 'mid' ? 1470 - h / 2 : H - h - 360;
  ctx.fillStyle = 'rgba(10,12,28,0.86)'; rr(ctx, x, y, w, h, 14); ctx.fill();
  lines.forEach((l, i) => { let xx = x + pad; for (const p of l.split(/(\*[^*]+\*)/).filter(Boolean)) { const hl = p.startsWith('*'); const s = p.replace(/\*/g, ''); ctx.fillStyle = hl ? '#7fe0bd' : '#fff'; ctx.fillText(s, xx, y + pad * 0.7 + lh * i + 58); xx += ctx.measureText(s).width; } });
  ctx.restore();
}
function countBubble(ctx, n, label, Y = 1560) {
  ctx.save(); ctx.translate(0, Y - 1560); ctx.beginPath(); ctx.arc(W / 2, 1560, 80, 0, Math.PI * 2); ctx.fillStyle = 'rgba(16,19,44,0.9)'; ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = 'bold 104px AB, DJ'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(n), W / 2, 1566);
  if (label) { ctx.font = 'bold 46px AB, DJ'; ctx.fillStyle = C.ink; const w = ctx.measureText(label).width + 50; rr(ctx, W / 2 - w / 2, 1418, w, 74, 37); ctx.fillStyle = 'rgba(10,12,28,0.86)'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(label, W / 2, 1457); }
  ctx.restore();
}
function timerTag(ctx, secs, label) {
  ctx.save(); const txt = (label ? label + '  ' : '') + secs.toFixed(1) + 's'; ctx.font = 'bold 54px AB, DJ'; const w = ctx.measureText(txt).width + 56;
  rr(ctx, W / 2 - w / 2, 1514, w, 92, 46); ctx.fillStyle = 'rgba(16,19,44,0.9)'; ctx.fill(); ctx.fillStyle = '#7fe0bd'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, W / 2, 1562); ctx.restore();
}
function brandCard(ctx, t, seg) {
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H); const k = ease(t / 0.35);
  ctx.save(); ctx.globalAlpha = k; logo(ctx, W / 2 - 170, 470 - 40 * (1 - k), 340, C.ink);
  ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.font = 'bold 118px AB, DJ'; ctx.fillText('Arrow Path', W / 2, 960);
  ctx.font = '44px AR, DJ'; ctx.fillStyle = C.grey; ctx.fillText(seg.line || 'Tap an arrow only when its path is clear.', W / 2, 1040);
  rr(ctx, 140, 1150, W - 280, 132, 34); ctx.fillStyle = C.ink; ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = 'bold 50px AB, DJ'; ctx.textBaseline = 'middle'; ctx.fillText('Play free on Google Play', W / 2, 1216);
  ctx.textBaseline = 'alphabetic'; ctx.font = 'bold 40px AB, DJ'; ctx.fillStyle = C.mint; ctx.fillText(seg.cta || 'Link in the comments ↓', W / 2, 1380);
  ctx.restore(); ctx.textAlign = 'left';
}

// ------------------------------------------------------------ clips (character reactions)
async function loadClip(seg) {
  const dir = path.join(outDir, 'clip-' + path.basename(seg.file, '.mp4') + '-' + (seg.from || 0)); fs.mkdirSync(dir, { recursive: true });
  spawnSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(seg.from || 0), '-t', String(seg.dur), '-i', A('clips/' + seg.file), '-vf', `fps=${FPS},scale=${W}:${H}:force_original_aspect_ratio=increase:flags=lanczos,crop=${W}:${H}`, path.join(dir, 'f%04d.jpg')]);
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.jpg')).sort(); const imgs = [];
  for (const f of files) imgs.push(await loadImage(path.join(dir, f)));
  return { imgs, dir };
}

// ------------------------------------------------------------ assemble
// ------------------------------------------------------------ voiceover (Kokoro, free)
const VO = spec.vo || []; let voDur = {};
if (VO.length) {
  const lf = path.join(outDir, 'vo-lines.json'); const vd = path.join(outDir, 'vo');
  const lines = []; VO.forEach((v, i) => { const base = { voice: v.voice || spec.voice || 'af_heart', speed: v.speed || spec.voiceSpeed || 1.05 };
    if (v.text.includes('{answer}')) for (const n of [1, 2, 3]) lines.push({ id: `l${i}_${n}`, text: v.text.replace('{answer}', (v.answers || ['one', 'two', 'three'])[n - 1]), ...base });
    else lines.push({ id: 'l' + i, text: v.text, ...base }); });
  fs.writeFileSync(lf, JSON.stringify(lines));
  const r = spawnSync('python3', [path.join(HERE, 'vo.py'), lf, vd], { encoding: 'utf8', env: { ...process.env, KOKORO_DIR: process.env.KOKORO_DIR || ['/home/claude/tts', path.join(os.homedir(), '.cache/kokoro')].find(d => fs.existsSync(path.join(d, 'kokoro-v1.0.onnx'))) || '/home/claude/tts' } });
  if (r.status !== 0) { console.error(r.stderr); process.exit(1); }
  voDur = JSON.parse(r.stdout.trim().split('\n').at(-1));
}
const R = rng(spec.seed || 1); const parts = []; let T = 0; const allSfx = []; const meta = { segments: [] };
for (const [si, seg] of spec.segments.entries()) {
  for (const [i, v] of VO.entries()) if (v.seg === si && seg.kind === 'brand') seg.dur = Math.max(seg.dur || 2.2, (v.t || 0) + voDur['l' + i] + 0.7);
  let p;
  if (seg.kind === 'game') { const g = buildGame(seg, R); p = { answer: g.answer, dur: g.dur, draw: (ctx, t) => { g.draw(ctx, t); if (seg.caption && t < (seg.captionUntil ?? 1e9)) captionBox(ctx, seg.caption, seg.captionPos || 'mid', ease((t - (seg.captionFrom ?? 0)) / 0.15) * (t >= (seg.captionFrom ?? 0) ? 1 : 0), seg.captionStyle); for (const o of seg.overlays || []) if (t >= o.from && t < o.to) { if (o.kind === 'count') countBubble(ctx, Math.ceil(o.to - t), o.label); else if (o.kind === 'timer') timerTag(ctx, t - o.from, o.label); else captionBox(ctx, (o.text || '').replace('{answer}', g.answer ?? ''), o.pos || 'mid', ease((t - o.from) / 0.15), o.style); } } }; g.sfx.forEach(e => allSfx.push({ ...e, t: e.t + T })); meta.segments.push({ kind: 'game', arrows: g.total, dur: +g.dur.toFixed(2), answer: g.answer ?? null }); }
  else if (seg.kind === 'play') { const g = buildPlay(seg, R); p = { answer: g.answer, dur: g.dur, draw: g.draw }; g.sfx.forEach(e => allSfx.push({ ...e, t: e.t + T })); meta.segments.push({ kind: 'play', arrows: g.total, dur: +g.dur.toFixed(2) }); }
  else if (seg.kind === 'clip') { const c = await loadClip(seg); p = { dur: seg.dur, draw: (ctx, t) => { const im = c.imgs[Math.min(c.imgs.length - 1, Math.floor(t * FPS))]; if (im) ctx.drawImage(im, 0, 0, W, H); captionBox(ctx, seg.caption, seg.pos || 'top', 1, seg.style); }, cleanup: () => fs.rmSync(c.dir, { recursive: true }) }; meta.segments.push({ kind: 'clip', file: seg.file }); if (seg.sfx) allSfx.push({ t: T + 0.05, s: seg.sfx }); }
  else if (seg.kind === 'brand') { p = { dur: seg.dur || 2.2, draw: (ctx, t) => brandCard(ctx, t, seg) }; allSfx.push({ t: T + 0.05, s: 'whoosh' }); }
  p.start = T; T += p.dur; parts.push(p);
}
const DUR = T;
// burned-in Shorts captions: 3 words at a time, timed across each voice line, numbers in gold (retention rules)
const CAPS = [];
if (spec.captions !== false) for (const [i, v] of VO.entries()) {
  const part = parts[v.seg], seg = spec.segments[v.seg]; if (!part || seg.kind === 'brand' || seg.kind === 'clip') continue;
  const id = v.text.includes('{answer}') ? `l${i}_${part.answer || 1}` : 'l' + i; const d = voDur[id]; if (!d) continue;
  const words = (v.caption || v.text).replace('{answer}', seg.badgeLabels?.[(part.answer || 1) - 1] ?? String(part.answer || 1)).split(/\s+/).filter(Boolean);
  const groups = []; for (let k = 0; k < words.length; k += 3) groups.push(words.slice(k, k + 3).join(' '));
  const tot = groups.reduce((a, g) => a + g.length + 2, 0); let t0 = part.start + (v.t || 0);
  for (const g of groups) { const gd = d * (g.length + 2) / tot; CAPS.push({ s: t0, e: t0 + gd, text: g, seg: v.seg }); t0 += gd; }
}
function capBusy(seg, lt) { return (seg.overlays || []).some(o => lt >= o.from && lt < o.to && ((o.kind === 'count' && (o.y ?? 1790) > 1600) || (o.kind === 'stamp' && (o.y ?? 1000) > 1550))); }
function drawCap(ctx, t) {
  const c = CAPS.find(c => t >= c.s && t < c.e); if (!c) return; const part = parts[c.seg], seg = spec.segments[c.seg]; if (capBusy(seg, t - part.start)) return;
  const k = Math.min(1, (t - c.s) / 0.08), sc = 0.82 + 0.18 * ease(k); const Y = seg.capY ?? spec.capY ?? 1720;
  ctx.save(); ctx.translate(W / 2, Y); ctx.scale(sc, sc); ctx.font = 'bold 78px AB, DJ'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  const parts2 = c.text.toUpperCase().split(/(\s+)/); const w = ctx.measureText(c.text.toUpperCase()).width; if (w > 880) ctx.scale(880 / w, 880 / w); let x = -w / 2;
  rr(ctx, -w / 2 - 34, -62, w + 68, 124, 30); ctx.fillStyle = 'rgba(10,12,28,0.88)'; ctx.fill();
  for (const p of parts2) { const num = /[0-9%]/.test(p); ctx.fillStyle = num ? '#ffc93c' : '#ffffff'; ctx.fillText(p, x, 4); x += ctx.measureText(p).width; }
  ctx.restore();
}
const canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
const drawAt = (t) => { const p = parts.find(q => t < q.start + q.dur) || parts.at(-1); p.draw(ctx, t - p.start); drawCap(ctx, t); };
if (stillsArg) { for (const t of stillsArg.split(',').map(Number)) { drawAt(t); fs.writeFileSync(path.join(outDir, `st-${t.toFixed(1)}.png`), canvas.toBuffer('image/png')); } parts.forEach(p => p.cleanup?.()); process.exit(0); }
const pic = path.join(outDir, 'picture.mp4');
const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-tune', 'animation', '-crf', '15', '-pix_fmt', 'yuv420p', pic], { stdio: ['pipe', 'inherit', 'inherit'] });
for (let n = 0; n < Math.round(DUR * FPS); n++) { drawAt(n / FPS); const buf = Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
ff.stdin.end(); await new Promise(r => ff.on('close', r)); parts.forEach(p => p.cleanup?.());
// audio: sfx + music
const decode = (f) => { const src = f.startsWith('__vo__/') ? path.join(outDir, 'vo', f.slice(7)) : A('audio/' + f); const r = spawnSync('ffmpeg', ['-v', 'error', '-i', src, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], { maxBuffer: 1 << 28 }); return new Float32Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.length / 4); };
const SFX = { pop: ['bubble_01.ogg', 0.5], tick: ['click_002.ogg', 0.6], error: ['error_002.ogg', 0.5], win: ['impactBell_heavy_001.ogg', 0.4], whoosh: ['swish-1.wav', 0.45], drop: ['drop_002.ogg', 0.5] };
const out = new Float32Array(Math.ceil((DUR + 0.5) * SR)); const cache = {}; let seed = 7;
for (const e of allSfx) { const [f, vol] = SFX[e.s]; const s = cache[f] ||= decode(f); const o = Math.floor(e.t * SR); seed = (seed * 9301 + 49297) % 233280; const pitch = e.s === 'pop' ? 0.9 + (seed / 233280) * 0.25 : 1; for (let i = 0; i < s.length / pitch && o + i < out.length; i++) out[o + i] += s[Math.floor(i * pitch)] * vol; }
const sfxFile = path.join(outDir, 'sfx.f32'); fs.writeFileSync(sfxFile, Buffer.from(out.buffer));
const vo = new Float32Array(out.length);
for (const [i, v] of VO.entries()) { const id = v.text.includes('{answer}') ? `l${i}_${parts[v.seg].answer || 1}` : 'l' + i; const a = decode('__vo__/' + id + '.wav'); const o = Math.floor((parts[v.seg].start + (v.t || 0)) * SR); for (let j = 0; j < a.length && o + j < vo.length; j++) vo[o + j] += a[j]; }
const voFile = path.join(outDir, 'vo.f32'); fs.writeFileSync(voFile, Buffer.from(vo.buffer));
const music = spec.music === false ? null : (spec.music || 'bgm-decisions.mp3');
const args = ['-v', 'error', '-y', '-i', pic, '-f', 'f32le', '-ar', String(SR), '-ac', '1', '-i', sfxFile, '-f', 'f32le', '-ar', String(SR), '-ac', '1', '-i', voFile];
const hasVo = VO.length > 0, sfxVol = hasVo ? 0.7 : 1.0;
let fc = `[1:a]volume=${sfxVol}[s];[2:a]highpass=f=85,equalizer=f=3200:t=q:w=1.2:g=2.5,acompressor=threshold=0.08:ratio=3:attack=6:release=150:makeup=2,volume=1.15[v];[v][s]amix=inputs=2:normalize=0,alimiter=limit=0.95,loudnorm=I=-14:TP=-1.5:LRA=11[a]`;
if (music) { args.push('-stream_loop', '-1', '-i', A('audio/' + music)); const mv = (spec.musicVol ?? 0.17) * (hasVo ? 0.8 : 1);
  fc = `[2:a]highpass=f=85,equalizer=f=3200:t=q:w=1.2:g=2.5,acompressor=threshold=0.08:ratio=3:attack=6:release=150:makeup=2,volume=1.15,asplit=2[v][vk];` +
       `[3:a]atrim=0:${DUR.toFixed(2)},volume=${mv.toFixed(3)},afade=t=in:d=0.3,afade=t=out:st=${(DUR - 0.7).toFixed(2)}:d=0.7[m0];[m0][vk]sidechaincompress=threshold=0.02:ratio=5:attack=40:release=600[m];` +
       `[1:a]volume=${sfxVol}[s];[v][m][s]amix=inputs=3:normalize=0,alimiter=limit=0.95,loudnorm=I=-14:TP=-1.5:LRA=11[a]`; }
const r = spawnSync('ffmpeg', [...args, '-filter_complex', fc, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-ac', '2', '-t', DUR.toFixed(2), '-map_metadata', '-1', '-map_chapters', '-1', '-movflags', '+faststart', path.join(outDir, 'video.mp4')], { stdio: 'inherit' });
if (r.status !== 0) process.exit(1);
fs.rmSync(pic); fs.rmSync(sfxFile); fs.rmSync(voFile); fs.rmSync(path.join(outDir, 'vo'), { recursive: true, force: true }); fs.rmSync(path.join(outDir, 'vo-lines.json'), { force: true });
fs.writeFileSync(path.join(outDir, 'render.json'), JSON.stringify({ duration: +DUR.toFixed(2), ...meta }, null, 2));
console.log(`rendered ${DUR.toFixed(1)}s`, JSON.stringify(meta.segments));
