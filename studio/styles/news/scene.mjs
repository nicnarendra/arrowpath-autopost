// Arrow Path story, TV news parody: "Man stuck on level 47" (fictional channel ARROW 24; real game footage)
import { createRequire } from 'module';
import { kit } from '../../lib/kit.mjs';
import { W, H, ease, clamp, back, rr, txt, pillCaption, endCard } from '../common.mjs';
const require = createRequire(new URL('../../package.json', import.meta.url));
const { loadImage } = require('@napi-rs/canvas');
const SHOT = await loadImage(new URL('./shot.png', import.meta.url).pathname);
const K = await kit(import.meta.url, { lead: 0.3, tail: 0.6 });
const { S, at } = K;
const RED = '#d7192d', NAVY = '#0c1a3a', GOLD = '#ffcf33';
const HEAD = ['MAN STUCK ON LEVEL 47 FOR 3 DAYS', "WITNESSES: 'EVERY ARROW WAS BLOCKED'", 'EXPERTS: TAP THE FREE ARROW FIRST', 'LIVE: THE MOMENT IT WORKED', 'UPDATE: HE IS NOW ON LEVEL 48'];
const TICK = 'ARROW 24  •  Local man stuck on level 47 for three days  •  Experts urge calm  •  Officials confirm: there is no timer  •  Arrow Path is free on Google Play  •  ';
function studio(ctx, t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#16336b'); g.addColorStop(1, '#0a1530'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = 0.18; ctx.strokeStyle = '#7fb0ff'; ctx.lineWidth = 2; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(540, 700, 120 + i * 70 + (t * 30) % 70, 0, Math.PI * 2); ctx.stroke(); } ctx.restore(); }
function bug(ctx, t) { rr(ctx, 40, 60, 260, 84, 12); ctx.fillStyle = RED; ctx.fill(); txt(ctx, 'ARROW 24', 170, 118, { size: 46, c: '#fff' });
  if (Math.floor(t * 2) % 2 === 0) { ctx.fillStyle = '#ff3344'; ctx.beginPath(); ctx.arc(860, 102, 14, 0, Math.PI * 2); ctx.fill(); } txt(ctx, 'LIVE', 930, 118, { size: 46, c: '#fff' }); }
function anchor(ctx, t, x, y, { mood = 'serious', hair = '#3b2416', skin = '#f0c29b', suit = '#1d2b52', glasses = false, talk = true } = {}) {
  ctx.save(); ctx.fillStyle = suit; ctx.beginPath(); ctx.moveTo(x - 170, y + 330); ctx.quadraticCurveTo(x - 160, y + 150, x, y + 140); ctx.quadraticCurveTo(x + 160, y + 150, x + 170, y + 330); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x - 40, y + 145); ctx.lineTo(x + 40, y + 145); ctx.lineTo(x, y + 230); ctx.fill(); ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(x - 12, y + 160); ctx.lineTo(x + 12, y + 160); ctx.lineTo(x + 18, y + 260); ctx.lineTo(x, y + 285); ctx.lineTo(x - 18, y + 260); ctx.fill();
  ctx.fillStyle = skin; ctx.fillRect(x - 28, y + 100, 56, 50); ctx.beginPath(); ctx.ellipse(x, y + 30, 88, 104, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = hair; ctx.beginPath(); ctx.ellipse(x, y - 40, 96, 60, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(x - 96, y - 42, 30, 70);
  ctx.fillStyle = '#1d1d2e'; for (const dx of [-32, 32]) { ctx.beginPath(); ctx.arc(x + dx, y + 20, 9, 0, Math.PI * 2); ctx.fill(); }
  if (glasses) { ctx.strokeStyle = '#1d1d2e'; ctx.lineWidth = 5; for (const dx of [-32, 32]) { ctx.beginPath(); ctx.arc(x + dx, y + 20, 24, 0, Math.PI * 2); ctx.stroke(); } }
  const m = talk ? Math.abs(Math.sin(t * 14)) * 12 : 0; ctx.fillStyle = '#7a2b2b'; ctx.beginPath(); if (mood === 'smile') ctx.arc(x, y + 62, 26, 0.1 * Math.PI, 0.9 * Math.PI); else ctx.ellipse(x, y + 72, 22, 4 + m, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
function desk(ctx) { ctx.fillStyle = '#0b1736'; ctx.beginPath(); ctx.moveTo(60, 1080); ctx.lineTo(1020, 1080); ctx.lineTo(980, 1300); ctx.lineTo(100, 1300); ctx.fill(); ctx.fillStyle = '#2a5bd7'; ctx.fillRect(60, 1080, 960, 14); }
function screen(ctx, x, y, w, h, draw) { ctx.save(); rr(ctx, x, y, w, h, 16); ctx.fillStyle = '#0d1022'; ctx.fill(); ctx.clip(); draw(); ctx.restore(); ctx.strokeStyle = '#5d86ff'; ctx.lineWidth = 6; rr(ctx, x, y, w, h, 16); ctx.stroke(); }
function lower(ctx, t, i, t0) { const k = ease((t - t0) / 0.3); ctx.save(); ctx.translate((1 - k) * -W, 0);
  rr(ctx, 30, 1330, 330, 70, 8); ctx.fillStyle = RED; ctx.fill(); txt(ctx, i === 3 ? 'LIVE' : i === 4 ? 'UPDATE' : 'BREAKING NEWS', 195, 1380, { size: 40, c: '#fff' });
  ctx.fillStyle = '#fff'; ctx.fillRect(30, 1400, 1020, 110); ctx.font = '50px IB, DJ'; let s = HEAD[i]; let w = ctx.measureText(s).width; ctx.save(); ctx.translate(55, 1475); if (w > 970) ctx.scale(970 / w, 1); txt(ctx, s, 0, 0, { size: 50, c: NAVY, align: 'left' }); ctx.restore(); ctx.restore(); }
function ticker(ctx, t) { ctx.fillStyle = GOLD; ctx.fillRect(0, 1510, W, 70); ctx.save(); ctx.beginPath(); ctx.rect(0, 1510, W, 70); ctx.clip(); ctx.font = '40px IBo, DJ'; const w = ctx.measureText(TICK).width; const x = -((t * 180) % w);
  txt(ctx, TICK.repeat(4), x, 1558, { size: 40, font: 'IBo', c: NAVY, align: 'left' }); ctx.restore(); }
function frame(ctx, t, i, body) { studio(ctx, t); body(); bug(ctx, t); lower(ctx, t, i, S(i) - 0.1); ticker(ctx, t); }
function sc0(ctx, t) { frame(ctx, t, 0, () => { screen(ctx, 600, 230, 420, 560, () => ctx.drawImage(SHOT, 600, 230, 420, 747)); txt(ctx, 'LEVEL 47', 810, 850, { size: 48, c: GOLD }); anchor(ctx, t, 330, 640); desk(ctx); }); }
function sc1(ctx, t) { frame(ctx, t, 1, () => { screen(ctx, 90, 220, 900, 860, () => { ctx.fillStyle = '#1b2448'; ctx.fillRect(90, 220, 900, 860); anchor(ctx, t, 540, 520, { hair: '#111', skin: '#111', suit: '#111', talk: false });
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; for (let y = 230; y < 1080; y += 8) ctx.fillRect(90, y, 900, 3); txt(ctx, 'WITNESS · VOICE DISGUISED', 540, 1040, { size: 40, c: '#fff' }); }); }); }
function sc2(ctx, t) { frame(ctx, t, 2, () => { anchor(ctx, t, 290, 620, { talk: false, mood: 'serious' }); anchor(ctx, t, 790, 620, { hair: '#9aa0a6', skin: '#d9a77c', suit: '#3c3c48', glasses: true });
    ctx.fillStyle = '#fff'; ctx.fillRect(560, 1000, 460, 60); txt(ctx, 'PUZZLE EXPERT', 790, 1045, { size: 36, c: NAVY }); desk(ctx); }); }
export const PHONE = { x: 270, y: 230, w: 540, h: 960 };
function sc3(ctx, t) { frame(ctx, t, 3, () => { screen(ctx, PHONE.x - 12, PHONE.y - 12, PHONE.w + 24, PHONE.h + 24, () => {}); txt(ctx, 'FOOTAGE: THIS MORNING', 540, 1260, { size: 40, c: '#fff' }); }); }
function sc4(ctx, t) { frame(ctx, t, 4, () => { screen(ctx, 600, 230, 420, 560, () => { ctx.fillStyle = '#2f9a5a'; ctx.fillRect(600, 230, 420, 560); txt(ctx, 'LEVEL 48', 810, 540, { size: 70, c: '#fff' }); }); anchor(ctx, t, 330, 640, { mood: 'smile', talk: false }); desk(ctx); }); }
function end(ctx, t) { endCard(ctx, t - S(5) + 0.15, { line: 'Calm arrow puzzle · No timer · Plays offline' }); }
await K.run([[0, sc0], [S(1) - 0.15, sc1], [S(2) - 0.15, sc2], [S(3) - 0.15, sc3], [S(4) - 0.15, sc4], [S(5) - 0.15, end]], { bg: (ctx) => { ctx.fillStyle = '#0a1530'; ctx.fillRect(0, 0, W, H); }, caption: pillCaption(1700, { size: 54 }) });
