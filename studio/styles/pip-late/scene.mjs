// Arrow Path story, cartoon style: "Free Pip" (arrows are characters with faces; only Bob can go first)
import { kit } from '../../lib/kit.mjs';
import { W, H, ease, clamp, back, rr, txt, pillCaption, endCard } from '../common.mjs';
const K = await kit(import.meta.url, { lead: 0.3, tail: 0.6 });
const { S, at } = K;
const CELL = 150, CX = 540, TOPY = 430;
// a column of characters, all pointing up: Bob (top, free) > Lola > Gus > Pip (bottom)
const CH = [
  { name: 'Bob', col: '#ffc23c', y: TOPY, len: 1.3 },
  { name: 'Lola', col: '#ff7eb3', y: TOPY + 240, len: 1.3 },
  { name: 'Gus', col: '#5aa9ff', y: TOPY + 480, len: 1.3 },
  { name: 'Pip', col: '#56d48b', y: TOPY + 720, len: 0.9 },
];
const SIDE = [{ x: 230, y: 760, dir: 1, col: '#c3b1ff' }, { x: 850, y: 600, dir: -1, col: '#ffa36c' }]; // both face the column, so they wait too
function bg(ctx) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#fff4c2'); g.addColorStop(1, '#ffd9e8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.shadowColor = 'rgba(30,40,80,0.12)'; ctx.shadowBlur = 40; rr(ctx, 90, 300, 900, 1120, 60); ctx.fillStyle = '#fffdf8'; ctx.fill(); ctx.restore();
  ctx.fillStyle = 'rgba(30,40,80,0.08)'; for (let x = 150; x < 990; x += 75) for (let y = 360; y < 1400; y += 75) { ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill(); } }
function face(ctx, x, y, mood, t, look = 0) { // eyes + mouth at the arrow head
  for (const dx of [-26, 26]) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + dx, y, 22, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#1d1d2e'; ctx.lineWidth = 4; ctx.stroke();
    if (mood === 'bonk') { ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x + dx - 10, y - 10); ctx.lineTo(x + dx + 10, y + 10); ctx.moveTo(x + dx + 10, y - 10); ctx.lineTo(x + dx - 10, y + 10); ctx.stroke(); }
    else { ctx.fillStyle = '#1d1d2e'; ctx.beginPath(); ctx.arc(x + dx + look * 6, y - 6 + (mood === 'sad' ? 6 : 0), 10, 0, Math.PI * 2); ctx.fill(); } }
  ctx.strokeStyle = '#1d1d2e'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath();
  if (mood === 'happy' || mood === 'wheee') ctx.arc(x, y + 34, 22, 0.15 * Math.PI, 0.85 * Math.PI); else if (mood === 'sad' || mood === 'bonk') ctx.arc(x, y + 62, 20, 1.15 * Math.PI, 1.85 * Math.PI); else { ctx.moveTo(x - 16, y + 44); ctx.lineTo(x + 16, y + 44); }
  ctx.stroke(); if (mood === 'wheee') { ctx.fillStyle = '#1d1d2e'; ctx.beginPath(); ctx.ellipse(x, y + 46, 12, 14, 0, 0, Math.PI * 2); ctx.fill(); } }
function arrowChar(ctx, c, t, { dy = 0, mood = 'neutral', glow = false, scale = 1, flash = 0 } = {}) {
  const top = c.y + dy, bot = top + CELL * c.len * 1.4, x = CX; ctx.save();
  if (glow) { ctx.shadowColor = c.col; ctx.shadowBlur = 50; }
  ctx.strokeStyle = flash > 0 ? '#ff3b5c' : c.col; ctx.lineWidth = 78 * scale; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, bot); ctx.lineTo(x, top + 40); ctx.stroke();
  ctx.fillStyle = flash > 0 ? '#ff3b5c' : c.col; ctx.beginPath(); ctx.moveTo(x, top - 50); ctx.lineTo(x - 85, top + 60); ctx.lineTo(x + 85, top + 60); ctx.closePath(); ctx.fill(); ctx.restore();
  face(ctx, x, top + 120, mood, t); txt(ctx, c.name, x + 120, top + 140, { size: 40, font: 'IB', c: '#3a3a55', align: 'left' }); }
function side(ctx, s) { ctx.save(); ctx.strokeStyle = s.col; ctx.lineWidth = 60; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(s.x - s.dir * 70, s.y); ctx.lineTo(s.x + s.dir * 40, s.y); ctx.stroke();
  ctx.fillStyle = s.col; ctx.beginPath(); ctx.moveTo(s.x + s.dir * 110, s.y); ctx.lineTo(s.x + s.dir * 30, s.y - 65); ctx.lineTo(s.x + s.dir * 30, s.y + 65); ctx.fill(); ctx.restore(); face(ctx, s.x - s.dir * 20, s.y - 10, 'neutral', 0); }
function stars(ctx, x, y, t) { for (let i = 0; i < 5; i++) { const a = t * 4 + i * 1.256; txt(ctx, '★', x + Math.cos(a) * 90, y + Math.sin(a) * 30, { size: 44, c: '#ffcf33' }); } }
function speech(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.font = '40px IBo, DJ'; const w = ctx.measureText(s).width + 50; rr(ctx, -w / 2, -45, w, 90, 45); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = '#3a3a55'; ctx.lineWidth = 4; ctx.stroke(); txt(ctx, s, 0, 14, { size: 40, font: 'IBo', c: '#3a3a55' }); ctx.restore(); }
function title(ctx, s, t0, t, c = '#3a3a55') { const k = back((t - t0) / 0.35); if (k <= 0) return; ctx.save(); ctx.translate(W / 2, 200); ctx.scale(k, k); txt(ctx, s, 0, 0, { size: 78, c }); ctx.restore(); }
function board(ctx, t, opt = {}) { for (const s of SIDE) side(ctx, s); CH.forEach((c, i) => arrowChar(ctx, c, t, (opt.per || (() => ({})))(i))); }
function intro(ctx, t) { board(ctx, t, { per: i => ({ mood: i === 3 ? 'sad' : 'neutral' }) }); title(ctx, 'Pip is late.', 0.05, t);
  const k = back((t - at(0, 'late')) / 0.3); speech(ctx, 790, CH[3].y + 60, "I'm LATE!", k); txt(ctx, '8:59 AM', 900, 360, { size: 46, c: '#ff5c7a' }); }
function bonk(ctx, t) { const tb = at(1, 'bonks'); const j = t > tb && t < tb + 0.6 ? Math.sin((t - tb) / 0.6 * Math.PI) * -70 : 0;
  board(ctx, t, { per: i => i === 3 ? { dy: j, mood: t > tb ? 'bonk' : 'sad', flash: t > tb && t < tb + 0.3 ? 1 : 0 } : i === 2 ? { mood: t > tb ? 'sad' : 'neutral' } : {} });
  if (t > tb) stars(ctx, CX, CH[3].y + 40, t); title(ctx, 'BONK.', tb, t, '#ff3b5c'); }
function waiting(ctx, t) { board(ctx, t, { per: i => ({ mood: i === 0 ? 'neutral' : 'sad' }) }); title(ctx, 'Everyone is waiting…', S(2), t);
  speech(ctx, 260, CH[2].y + 120, 'waiting on Lola', back((t - at(2, 'gus')) / 0.3)); speech(ctx, 820, CH[1].y + 120, 'waiting on Bob', back((t - at(2, 'bob') + 0.3) / 0.3)); }
function bob(ctx, t) { const tg = at(3, 'nothing'); board(ctx, t, { per: i => i === 0 ? { glow: t > tg, mood: t > tg ? 'happy' : 'neutral' } : { mood: 'sad' } });
  title(ctx, 'Asleep. Nothing in his way.', tg - 0.1, t, '#2f9a5a'); if (t > tg) { ctx.save(); ctx.strokeStyle = '#2f9a5a'; ctx.setLineDash([16, 14]); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(CX, CH[0].y - 70); ctx.lineTo(CX, 300); ctx.stroke(); ctx.restore(); } }
function home(ctx, t) { const tt = at(4, 'wake') + 0.15; const go = (i) => tt + i * 0.38; const off = (i) => t < go(i) ? 0 : -Math.pow((t - go(i)) * 2.2, 2) * 260;
  board(ctx, t, { per: i => ({ dy: off(i), mood: t > go(i) ? 'wheee' : i === 0 ? 'happy' : 'sad' }) });
  if (t > tt - 0.4 && t < tt + 0.4) { const k = clamp((t - tt + 0.4) / 0.4); txt(ctx, '☝', CX + 140, CH[0].y + 230 - k * 40, { size: 120, c: '#3a3a55' }); }
  title(ctx, 'Off to school!', go(3), t, '#2f9a5a');
  if (t > go(3)) for (let i = 0; i < 40; i++) { const a = i * 2.4, r = (t - go(3)) * (300 + (i % 7) * 60); ctx.fillStyle = ['#ffc23c', '#ff7eb3', '#5aa9ff', '#56d48b'][i % 4]; ctx.fillRect(CX + Math.cos(a) * r, 860 + Math.sin(a) * r * 0.8 + (t - go(3)) * 200, 16, 26); } }
export const PHONE = { x: 270, y: 330, w: 540, h: 960 };
function real(ctx, t) { title(ctx, 'The real game', S(5), t, '#3a3a55'); ctx.save(); ctx.shadowColor = 'rgba(30,40,80,0.25)'; ctx.shadowBlur = 50; rr(ctx, PHONE.x - 18, PHONE.y - 18, PHONE.w + 36, PHONE.h + 36, 50); ctx.fillStyle = '#1d1d2e'; ctx.fill(); ctx.restore(); }
function end(ctx, t) { endCard(ctx, t - S(6) + 0.15, { line: 'Wake Bob. Free every arrow.', cta: 'Search "Arrow Path" on Google Play' }); }
await K.run([[0, intro], [S(1) - 0.15, bonk], [S(2) - 0.15, waiting], [S(3) - 0.15, bob], [S(4) - 0.15, home], [S(5) - 0.15, real], [S(6) - 0.15, end]],
  { bg, caption: pillCaption(1580, { bg: 'rgba(58,58,85,0.92)' }) });
