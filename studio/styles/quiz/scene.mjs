// Arrow Path story, TV quiz-show style: "For one million coins" (a real level, A-D on real arrows; C is the free one)
import { createRequire } from 'module';
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { W, H, ease, clamp, back, rr, txt, pillCaption, endCard } from '../common.mjs';
const require = createRequire(new URL('../../package.json', import.meta.url));
const { loadImage } = require('@napi-rs/canvas');
const SHOT = await loadImage(new URL('./shot.png', import.meta.url).pathname);
const OPT = JSON.parse(fs.readFileSync(new URL('./options.json', import.meta.url))); // from studio/real/rec.cjs {options: 4}
const K = await kit(import.meta.url, { lead: 0.3, tail: 0.6 });
const { S, at } = K;
export const SCREEN = { x: 243, y: 250, w: 594, h: 1056 }; const SC = SCREEN.w / 1080;
const P = ([x, y]) => [SCREEN.x + x * SC, SCREEN.y + y * SC];
const LET = ['A', 'B', 'C', 'D'];
const WHERE = ([x, y]) => (y < 700 ? 'top' : y > 1300 ? 'bottom' : 'middle') + ' ' + (x < 400 ? 'left' : x > 680 ? 'right' : 'centre'); const PTS = [OPT.blocked[0], OPT.blocked[1], OPT.free, OPT.blocked[2]].map(P); const ANSWER = 2;
const PURPLE = '#2a0f5c', GOLD = '#ffcc4d', BLUE = '#2b6cff';
function stage(ctx, t) { const g = ctx.createRadialGradient(540, 700, 100, 540, 900, 1300); g.addColorStop(0, '#4b1fa0'); g.addColorStop(1, '#0d0425'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const a = -0.5 + i * 0.2 + Math.sin(t * 0.8 + i) * 0.12; ctx.fillStyle = 'rgba(120,160,255,0.07)'; ctx.beginPath(); ctx.moveTo(100 + i * 176, 0); ctx.lineTo(100 + i * 176 + Math.sin(a) * 2000 - 120, 1900); ctx.lineTo(100 + i * 176 + Math.sin(a) * 2000 + 120, 1900); ctx.fill(); } ctx.restore();
  ctx.save(); ctx.shadowColor = '#7aa2ff'; ctx.shadowBlur = 50; rr(ctx, SCREEN.x - 16, SCREEN.y - 16, SCREEN.w + 32, SCREEN.h + 32, 26); ctx.fillStyle = '#0b0b1e'; ctx.fill(); ctx.restore(); }
function shot(ctx) { ctx.save(); rr(ctx, SCREEN.x, SCREEN.y, SCREEN.w, SCREEN.h, 16); ctx.clip(); ctx.drawImage(SHOT, SCREEN.x, SCREEN.y, SCREEN.w, SCREEN.h); ctx.restore(); }
function badges(ctx, t, t0, reveal = null) { PTS.forEach(([x, y], i) => { const k = back((t - t0 - i * 0.18) / 0.3); if (k <= 0) return; const ok = reveal != null && i === ANSWER, bad = reveal != null && i !== ANSWER;
  ctx.save(); ctx.translate(x - 34, y + 34); ctx.scale(k, k); ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.fillStyle = ok ? '#22c55e' : bad ? '#e63946' : '#ff9f1c'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.stroke(); txt(ctx, LET[i], 0, 14, { size: 40, c: '#fff' }); ctx.restore();
  if (ok) { ctx.save(); ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(x, y, 62 + Math.sin(t * 8) * 6, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); } }); }
function pills(ctx, t, t0, reveal = null) { LET.forEach((L, i) => { const k = back((t - t0 - i * 0.1) / 0.3); if (k <= 0) return; const x = 150 + (i % 2) * 450, y = 1400 + Math.floor(i / 2) * 120;
  ctx.save(); ctx.translate(x + 180, y); ctx.scale(k, k); rr(ctx, -200, -48, 400, 96, 48); ctx.fillStyle = reveal != null ? (i === ANSWER ? '#22c55e' : '#3b1d6e') : '#1b0b45'; ctx.fill(); ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.stroke();
  txt(ctx, `${L} · ${WHERE([OPT.blocked[0], OPT.blocked[1], OPT.free, OPT.blocked[2]][i])}`, 0, 16, { size: 40, font: 'IBo', c: '#fff' }); ctx.restore(); }); }
function head(ctx, s, t0, t, c = GOLD) { const k = back((t - t0) / 0.35); if (k <= 0) return; ctx.save(); ctx.translate(W / 2, 160); ctx.scale(k, k); txt(ctx, s, 0, 0, { size: 70, c }); ctx.restore(); }
function sweat(ctx, t) { const x = 950, y = 1180; ctx.fillStyle = '#f0c29b'; ctx.beginPath(); ctx.arc(x, y, 70, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#1d1d2e'; for (const dx of [-24, 24]) { ctx.beginPath(); ctx.arc(x + dx, y - 8, 8, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = '#1d1d2e'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y + 45, 20, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke(); for (let i = 0; i < 3; i++) { const k = ((t * 1.3 + i * 0.33) % 1); ctx.fillStyle = `rgba(110,190,255,${1 - k})`; ctx.beginPath(); ctx.ellipse(x - 70 + i * 60, y - 60 + k * 90, 10, 15, 0, 0, Math.PI * 2); ctx.fill(); } }
function sc0(ctx, t) { stage(ctx, t); shot(ctx); badges(ctx, t, at(0, 'which')); head(ctx, 'FOR 1,000,000 COINS', 0.05, t); }
function sc1(ctx, t) { stage(ctx, t); shot(ctx); badges(ctx, t, -1); pills(ctx, t, S(1)); head(ctx, 'A, B, C OR D?', S(1), t); if (t > at(1, 'contestant')) sweat(ctx, t); }
function sc2(ctx, t) { stage(ctx, t); shot(ctx); badges(ctx, t, -1); pills(ctx, t, -1); head(ctx, "YOU'RE THE LIFELINE", S(2), t, '#7fe0ff'); sweat(ctx, t);
  const k = back((t - at(2, 'comment')) / 0.3); if (k > 0) { ctx.save(); ctx.translate(540, 760); ctx.rotate(-0.05); ctx.scale(k, k); rr(ctx, -380, -70, 760, 140, 30); ctx.fillStyle = GOLD; ctx.fill(); txt(ctx, 'COMMENT A, B, C OR D', 0, 22, { size: 58, c: PURPLE }); ctx.restore(); } }
function sc3(ctx, t) { stage(ctx, t); head(ctx, 'FINAL ANSWER?', S(3), t); pills(ctx, t, -1); }
function sc4(ctx, t) { stage(ctx, t); shot(ctx); badges(ctx, t, -1, true); pills(ctx, t, -1, true); head(ctx, "IT'S C!", S(4), t, '#22c55e');
  if (t > S(4) + 0.2) for (let i = 0; i < 70; i++) { const a = i * 2.4, r = (t - S(4)) * (380 + (i % 9) * 50); ctx.fillStyle = ['#ffcc4d', '#22c55e', '#ff7eb3', '#7fe0ff'][i % 4]; ctx.fillRect(540 + Math.cos(a) * r, 500 + Math.sin(a) * r * 0.6 + (t - S(4)) * 260, 14, 24); } }
function end(ctx, t) { endCard(ctx, t - S(5) + 0.15, { line: 'Calm arrow puzzle · No timer · Plays offline' }); }
await K.run([[0, sc0], [S(1) - 0.15, sc1], [S(2) - 0.15, sc2], [S(3) - 0.15, sc3], [S(4) - 0.15, sc4], [S(5) - 0.15, end]], { bg: (ctx) => { ctx.fillStyle = '#0d0425'; ctx.fillRect(0, 0, W, H); }, caption: ((cap) => (ctx, c, t) => { if (t < S(5) - 0.2) cap(ctx, c, t); })(pillCaption(1680, { size: 54, bg: 'rgba(13,4,37,0.92)' })) });
