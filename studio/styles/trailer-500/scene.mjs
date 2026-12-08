// Arrow Path story, movie-trailer style: kinetic type, light rays, real gameplay cut-in
import { kit } from '../../lib/kit.mjs';
import { W, H, ease, clamp, back, rr, txt, endCard, LOGO } from '../common.mjs';
const K = await kit(import.meta.url, { lead: 0.3, tail: 0.6 });
const { S, E, at, WORDS, SEG } = K;
const GOLD = '#ff6b6b';
function dark(ctx, t) { ctx.fillStyle = '#050608'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++) { const a = -0.9 + i * 0.35 + Math.sin(t * 0.3 + i) * 0.05; const g = ctx.createLinearGradient(540, -200, 540 + Math.sin(a) * 2200, Math.cos(a) * 2200); g.addColorStop(0, 'rgba(255,90,90,0.12)'); g.addColorStop(1, 'rgba(255,210,140,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(540, -200); ctx.lineTo(540 + Math.sin(a - 0.05) * 2400, Math.cos(a - 0.05) * 2400); ctx.lineTo(540 + Math.sin(a + 0.05) * 2400, Math.cos(a + 0.05) * 2400); ctx.fill(); } ctx.restore();
  for (let i = 0; i < 60; i++) { const x = (i * 173 + t * 12 * (1 + i % 3)) % W, y = (i * 311 + t * 20) % H; ctx.fillStyle = `rgba(255,230,190,${0.15 + 0.25 * ((i * 7) % 5) / 5})`; ctx.fillRect(x, y, 3, 3); }
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, 170); ctx.fillRect(0, H - 170, W, 170); }
function words(ctx, t, si, { y = 900, size = 110, color = '#f4ecdf' } = {}) { // spoken words slam in one by one, centred lines
  const ws = WORDS.filter(w => w.start >= SEG[si].start - 0.01 && w.start <= SEG[si].end); const shown = ws.filter(w => t >= w.start - 0.05); if (!shown.length) return;
  ctx.save(); ctx.font = `${size}px IB, DJ`; const lines = []; let cur = []; for (const w of shown) { const test = [...cur, w].map(x => x.text.toUpperCase()).join(' '); if (ctx.measureText(test).width > 900 && cur.length) { lines.push(cur); cur = [w]; } else cur.push(w); } if (cur.length) lines.push(cur);
  lines.forEach((ln, li) => { const s = ln.map(x => x.text.toUpperCase()).join(' '); let x = W / 2 - ctx.measureText(s).width / 2; const yy = y + (li - (lines.length - 1) / 2) * size * 1.15;
    for (const w of ln) { const k = clamp((t - w.start + 0.05) / 0.18), sc = 1.5 - 0.5 * ease(k), ww = ctx.measureText(w.text.toUpperCase()).width;
      ctx.save(); ctx.globalAlpha = k; ctx.translate(x + ww / 2, yy); ctx.scale(sc, sc); ctx.shadowColor = 'rgba(255,190,110,0.6)'; ctx.shadowBlur = 30; txt(ctx, w.text.toUpperCase(), 0, 0, { size, c: color }); ctx.restore(); x += ww + ctx.measureText(' ').width; } });
  ctx.restore(); }
function flash(ctx, t, t0) { const k = 1 - clamp((t - t0) / 0.25); if (k > 0 && t >= t0) { ctx.save(); ctx.globalAlpha = k * 0.8; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
function sc0(ctx, t) { dark(ctx, t); words(ctx, t, 0); }
function sc1(ctx, t) { dark(ctx, t); flash(ctx, t, S(1) - 0.15); words(ctx, t, 1, { y: 650 });
  for (let i = 0; i < 3; i++) { const b = 1 + (i === 2 ? 0.08 * Math.abs(Math.sin(t * 6)) : 0), k = back((t - (at(1, 'three') + 0.6) - i * 0.15) / 0.35); if (k <= 0) continue; ctx.save(); ctx.translate(320 + i * 220, 1120); ctx.scale(k * b, k * b); ctx.shadowColor = '#ff2d55'; ctx.shadowBlur = 50; txt(ctx, '♥', 0, 60, { size: 200, font: 'DJ', c: i < 3 ? '#ff2d55' : '#3a1820' }); ctx.restore(); } }
function sc2(ctx, t) { dark(ctx, t); flash(ctx, t, S(2) - 0.15); words(ctx, t, 2, { size: 120 }); }
export const PHONE = { x: 270, y: 300, w: 540, h: 960 };
function sc3(ctx, t) { dark(ctx, t); flash(ctx, t, S(3) - 0.15); words(ctx, t, 3, { y: 1420, size: 90, color: GOLD }); ctx.save(); ctx.shadowColor = 'rgba(255,190,110,0.5)'; ctx.shadowBlur = 60; rr(ctx, PHONE.x - 10, PHONE.y - 10, PHONE.w + 20, PHONE.h + 20, 30); ctx.fillStyle = '#111'; ctx.fill(); ctx.restore(); }
function sc4(ctx, t) { dark(ctx, t); flash(ctx, t, S(4) - 0.15); const tt = at(4, 'find');
  if (t < tt) words(ctx, t, 4, { size: 100 }); else { const k = ease((t - tt) / 0.5); ctx.save(); ctx.globalAlpha = k; ctx.translate(W / 2, 960); ctx.scale(1.15 - 0.15 * k, 1.15 - 0.15 * k);
    const g = ctx.createLinearGradient(-400, -80, 400, 80); g.addColorStop(0, '#b8862f'); g.addColorStop(0.5, '#fff3d0'); g.addColorStop(1, '#b8862f'); ctx.font = '150px IB, DJ'; ctx.textAlign = 'center'; ctx.fillStyle = g; ctx.shadowColor = 'rgba(255,190,110,0.7)'; ctx.shadowBlur = 40; ctx.fillText('CAN YOU', 0, -20); ctx.fillText('FIND IT?', 0, 140); ctx.restore(); } }
function end(ctx, t) { endCard(ctx, t - S(5) + 0.15, { line: 'Level 500 is waiting · Free on Android', bg: '#0b0c10', ink: '#f4ecdf' }); }
await K.run([[0, sc0], [S(1) - 0.15, sc1], [S(2) - 0.15, sc2], [S(3) - 0.15, sc3], [S(4) - 0.15, sc4], [S(5) - 0.15, end]], { bg: (ctx) => { ctx.fillStyle = '#050608'; ctx.fillRect(0, 0, W, H); }, caption: false });
