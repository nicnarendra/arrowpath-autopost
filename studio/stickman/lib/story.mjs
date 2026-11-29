// Shared bits for Arrow Path story skits: phone frame for the real-game insert, outro with the Play card.
import { P01, boardCard } from './apboard.mjs';
export const PHONE = { x: 230, y: 330, w: 619, h: 1100 };
export function realPanel(ctx, R, label, bg = '#10132c', fg = '#7fe0bd') {
  ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1500, [0, 0, 40, 40]); ctx.fill();
  R.text(ctx, label, 540, 250, { size: 58, c: fg });
  R.box(ctx, PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, { fill: '#2b3160', lw: 6, c: '#2b3160', seed: 95 });
}
export function outro(ctx, t, R, K, si, title, color, word = 'arrow') {
  const { writeText, fig, pop, box, text } = R; const { S, at } = K;
  writeText(ctx, title, 540, 230, S(si), t, { size: title.length > 22 ? 64 : 78, c: color, dur: 0.5 });
  boardCard(ctx, P01, 640, 760, 68, 0, { hearts: 3 });
  fig(ctx, { x: 175, y: 1090, s: 0.9, seed: 52, t, mood: 'grin', arms: [[-150, -175], [80, 60]], legs: [[-14, -10], [14, 10]] });
  const k = pop(t, at(si, word), 0.4); if (k > 0) { ctx.save(); ctx.translate(540, 1290); ctx.scale(k, k); box(ctx, -380, -60, 760, 120, { fill: '#2f9a5a', lw: 5, seed: 51 }); text(ctx, 'Arrow Path · FREE on Google Play', 0, 20, { size: 50, c: '#fff' }); ctx.restore(); }
}
export function warmPanel(ctx, color, B = 1440) { ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(0, 0, 1080, B, [0, 0, 40, 40]); ctx.fill(); }
