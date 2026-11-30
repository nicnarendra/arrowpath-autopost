// Shared helpers for the non-stickman story styles: fonts, pill captions, the Google Play end card.
import { createRequire } from 'module';
import path from 'path';
import { fileURLToPath } from 'url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(path.join(HERE, '..', 'package.json'));
const { GlobalFonts, Path2D } = require('@napi-rs/canvas');
const F = (n) => path.join(HERE, '..', 'assets', 'fonts', n);
GlobalFonts.registerFromPath(F('Inter-Black.otf'), 'IB'); GlobalFonts.registerFromPath(F('Inter-Bold.otf'), 'IBo'); GlobalFonts.registerFromPath(F('DejaVuSans-Bold.ttf'), 'DJ');
GlobalFonts.registerFromPath(F('NotoSans.ttf'), 'NS');
export const W = 1080, H = 1920;
export const ease = (t) => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const back = (x) => { x = clamp(x); const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
export const LOGO = new Path2D('M355 356H555V426H425V751H830V426H699V356H900V820H355Z M627 200L714 311H662V588H547V635H706V507H776V705H477V519H592V311H540Z');
export function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
export function wrap(ctx, text, maxW) { const out = []; let cur = ''; for (const w of String(text).split(' ')) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; } if (cur) out.push(cur); return out; }
export function txt(ctx, s, x, y, { size = 60, font = 'IB', c = '#fff', align = 'center', alpha = 1, base = 'alphabetic' } = {}) { ctx.save(); ctx.globalAlpha *= alpha; ctx.font = `${size}px ${font}, DJ`; ctx.fillStyle = c; ctx.textAlign = align; ctx.textBaseline = base; ctx.fillText(s, x, y); ctx.restore(); }
// caption pill (cue from the kit), numbers in gold
export function pillCaption(y = 1560, { bg = 'rgba(16,19,44,0.9)', fg = '#fff', font = 'IB', size = 64, upper = true } = {}) {
  return (ctx, c, t) => { const s = upper ? c.text.toUpperCase() : c.text; const k = Math.min(1, (t - c.start) / 0.08);
    ctx.save(); ctx.translate(W / 2, y); ctx.scale(0.88 + 0.12 * ease(k), 0.88 + 0.12 * ease(k)); ctx.font = `${size}px ${font}, DJ`; ctx.textBaseline = 'middle';
    let w = ctx.measureText(s).width; if (w > 920) { ctx.scale(920 / w, 920 / w); }
    rr(ctx, -w / 2 - 30, -size * 0.8, w + 60, size * 1.6, 26); ctx.fillStyle = bg; ctx.fill();
    let x = -w / 2; for (const p of s.split(/(\s+)/)) { ctx.fillStyle = /[0-9%]/.test(p) ? '#ffc93c' : fg; ctx.textAlign = 'left'; ctx.fillText(p, x, 3); x += ctx.measureText(p).width; }
    ctx.restore(); };
}
// Google Play end card (drawn from a start time)
export function endCard(ctx, t, { line = 'Calm arrow puzzle · No timer · Plays offline', cta = 'Search "Arrow Path" on Google Play', bg = '#f8f6f2', ink = '#10132c' } = {}) {
  const a = clamp(t / 0.25); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const s = 300 * (0.8 + 0.2 * back(t / 0.45)); ctx.save(); ctx.translate(W / 2, 560); ctx.shadowColor = 'rgba(16,19,44,0.18)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 18;
  rr(ctx, -s / 2, -s / 2, s, s, s * 0.22); ctx.fillStyle = '#fff'; ctx.fill(); ctx.shadowColor = 'transparent'; ctx.scale(s / 1000 * 0.96, s / 1000 * 0.96); ctx.translate(-627.5, -510); ctx.fillStyle = '#000'; ctx.fill(LOGO); ctx.restore();
  txt(ctx, 'Arrow Path', W / 2, 890, { size: 118, c: ink }); txt(ctx, line, W / 2, 975, { size: 44, font: 'IBo', c: '#73788a' });
  const bk = back((t - 0.25) / 0.4); if (bk > 0) { ctx.save(); ctx.translate(W / 2, 1150); ctx.scale(bk, bk); rr(ctx, -440, -75, 880, 150, 75); ctx.fillStyle = ink; ctx.fill(); txt(ctx, '▶  Get it FREE on Google Play', 0, 18, { size: 50, c: bg }); ctx.restore(); }
  txt(ctx, cta, W / 2, 1330, { size: 44, font: 'IBo', c: '#409f85' }); ctx.restore();
}
