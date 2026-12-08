// Arrow Path story, texting style: "Mom found a new game" (chat UI; real screenshots and a real clip as messages)
import fs from 'fs';
import { createRequire } from 'module';
import { kit } from '../../lib/kit.mjs';
import { W, H, ease, clamp, back, rr, wrap, txt, endCard } from '../common.mjs';
const require = createRequire(new URL('../../package.json', import.meta.url));
const { loadImage } = require('@napi-rs/canvas');
const SHOT = await loadImage(new URL('./shot.png', import.meta.url).pathname);
const VD = new URL('./vid/', import.meta.url).pathname; const VID = []; for (const f of fs.readdirSync(VD).sort()) VID.push(await loadImage(VD + f)); // real gameplay frames (studio/real recording)
const K = await kit(import.meta.url, { lead: 0.3, tail: 0.6 });
const { S, E, at, R } = K;
const BLUE = '#2f7cf6', GREY = '#e9e9eb', TOP = 250, BOTTOM = 1820, PADX = 50, MAXW = 700, FS = 50;
// messages: who, kind, text, show time
const M = [
  { me: 0, text: 'why is my phone on level 90??', t: 0.05 },
  { me: 1, text: 'you left it on the sofa', t: S(1) - 0.2 },
  { me: 0, text: "i was on level 12. now i can't stop. HELP", t: S(2) - 0.2 },
  { me: 0, img: true, h: 760, t: at(2, 'help') + 0.15 },
  { me: 1, text: 'tap the arrow with nothing in front of it. that one first', t: S(3) - 0.2 },
  { me: 0, vid: true, h: 748, t: at(3, 'tap') + 0.1 },
  { me: 0, text: 'wait. it actually worked', t: S(4) - 0.2 },
  { me: 0, text: "level 91. don't touch my phone", t: S(5) - 0.2 },
  { me: 1, text: "dad. it's 1am", t: S(6) - 0.2 },
];
// layout: bubble heights, then the scroll so the newest message stays on screen
const mctx = (await import('module')).createRequire(new URL('../../package.json', import.meta.url))('@napi-rs/canvas').createCanvas(10, 10).getContext('2d'); mctx.font = `${FS}px IBo, DJ`;
let y = TOP; for (const m of M) { if (m.text) { m.lines = wrap(mctx, m.text, MAXW - 70); m.w = Math.min(MAXW, Math.max(...m.lines.map(l => mctx.measureText(l).width)) + 70); m.h = m.lines.length * 62 + 44; } else m.w = 430; m.y = y; y += m.h + 22; }
const scrollAt = (t) => { let s = 0, from = 0, prev = 0; for (const m of M) { if (t < m.t) break; const need = Math.max(0, m.y + m.h - (BOTTOM - TOP) - TOP + 30); if (need !== s) { prev = s; s = need; from = m.t; } }
  return prev + (s - prev) * ease((t - from) / 0.3); };
function header(ctx, t) { ctx.fillStyle = '#f6f6f8'; ctx.fillRect(0, 0, W, 210); ctx.fillStyle = '#d8d8de'; ctx.fillRect(0, 208, W, 2);
  ctx.strokeStyle = BLUE; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(70, 80); ctx.lineTo(45, 105); ctx.lineTo(70, 130); ctx.stroke();
  ctx.fillStyle = '#7cc6a4'; ctx.beginPath(); ctx.arc(W / 2, 85, 50, 0, Math.PI * 2); ctx.fill(); txt(ctx, 'D', W / 2, 104, { size: 54, c: '#fff' });
  txt(ctx, 'Dad', W / 2, 180, { size: 40, font: 'IBo', c: '#111' }); txt(ctx, t > M[8].t ? '1:04 AM' : t > M[6].t ? '12:47 AM' : '11:58 PM', 980, 115, { size: 38, font: 'IBo', c: '#8a8a90', align: 'right' }); }
function bubble(ctx, m, t, sy) { const k = back((t - m.t) / 0.28); if (k <= 0) return; const x = m.me ? W - PADX - m.w : PADX, y0 = m.y - sy;
  ctx.save(); ctx.translate(m.me ? x + m.w : x, y0 + m.h); ctx.scale(k, k); ctx.translate(-(m.me ? x + m.w : x), -(y0 + m.h));
  rr(ctx, x, y0, m.w, m.h, 40); ctx.fillStyle = m.img || m.vid ? '#000' : m.me ? BLUE : GREY; ctx.fill();
  if (m.text) m.lines.forEach((l, i) => txt(ctx, l, x + 35, y0 + 22 + 50 + i * 62, { size: FS, font: 'IBo', c: m.me ? '#fff' : '#111', align: 'left' }));
  if (m.img) { ctx.save(); rr(ctx, x + 10, y0 + 10, m.w - 20, m.h - 20, 32); ctx.clip(); ctx.drawImage(SHOT, x + 10, y0 + 10, m.w - 20, m.h - 20); ctx.restore(); }
  if (m.vid) { const i = Math.floor(clamp((t - m.t - 0.25) * 30 * 1.4, 0, VID.length - 1)); ctx.save(); rr(ctx, x + 10, y0 + 10, m.w - 20, m.h - 20, 32); ctx.clip(); ctx.drawImage(VID[i], x + 10, y0 + 10, m.w - 20, m.h - 20); ctx.restore();
    if (t < m.t + 0.25) txt(ctx, '▶', x + m.w / 2, y0 + m.h / 2 + 30, { size: 90, c: '#fff' }); }
  ctx.restore(); }
function typing(ctx, t, sy) { const nx = M.find(m => !m.me && t >= m.t - 0.7 && t < m.t); if (!nx) return; const y0 = nx.y - sy; rr(ctx, PADX, y0, 170, 90, 45); ctx.fillStyle = GREY; ctx.fill();
  for (let i = 0; i < 3; i++) { ctx.fillStyle = `rgba(80,80,90,${0.4 + 0.6 * Math.max(0, Math.sin(t * 8 - i))})`; ctx.beginPath(); ctx.arc(PADX + 50 + i * 35, y0 + 45, 11, 0, Math.PI * 2); ctx.fill(); } }
function chat(ctx, t) { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); const sy = scrollAt(t); ctx.save(); ctx.beginPath(); ctx.rect(0, 212, W, H - 212); ctx.clip();
  for (const m of M) bubble(ctx, m, t, sy); typing(ctx, t, sy); ctx.restore(); header(ctx, t);
  if (t < 3.0) { const k = clamp(t / 0.2) * clamp((3.0 - t) / 0.3); ctx.save(); ctx.globalAlpha = k; rr(ctx, 90, 1560, 900, 150, 34); ctx.fillStyle = 'rgba(16,19,44,0.92)'; ctx.fill(); txt(ctx, 'Dad found my game', W / 2, 1655, { size: 60, c: '#fff' }); ctx.restore(); } }
function end(ctx, t) { endCard(ctx, t - S(7) + 0.15, { line: 'The puzzle your dad won\'t give back', cta: 'Search "Arrow Path" on Google Play' }); }
await K.run([[0, chat], [S(7) - 0.15, end]], { caption: false, bg: (ctx) => { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); } });
