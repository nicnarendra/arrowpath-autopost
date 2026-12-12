// Transparent overlay track for real-gameplay Shorts: hook/titles, 3-word captions, countdown, end card.
// usage: node overlay.mjs <timeline.json> <out.mov>
// timeline: { dur, endAt, texts:[{from,to,text,pos:"top"|"mid"|"low",size}], count:[{from,to,label}],
//             caps:[{s,e,text}], badge:{from,to}, end:{line, cta} }
import { createRequire } from 'module';
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(path.join(HERE, '..', 'package.json'));
const { createCanvas, GlobalFonts, Path2D } = require('@napi-rs/canvas');
const F = (n) => path.join(HERE, '..', 'assets', 'fonts', n);
GlobalFonts.registerFromPath(F('Inter-Black.otf'), 'IB'); GlobalFonts.registerFromPath(F('Inter-Bold.otf'), 'IBo');
GlobalFonts.registerFromPath(F('DejaVuSans-Bold.ttf'), 'DJ');
GlobalFonts.registerFromPath(F('DejaVuSerif-Italic.ttf'), 'SerifI'); GlobalFonts.registerFromPath(F('DejaVuSerif-Bold.ttf'), 'SerifB');

const [tlPath, out] = process.argv.slice(2);
const TL = JSON.parse(fs.readFileSync(tlPath, 'utf8'));
const W = 1080, H = 1920, FPS = 30;
const MINT = '#409f85', INK = '#10132c', PINK = '#ff4a67', GOLD = '#ffc93c', BG = '#f8f6f2';
const LOGO = new Path2D('M355 356H555V426H425V751H830V426H699V356H900V820H355Z M627 200L714 311H662V588H547V635H706V507H776V705H477V519H592V311H540Z');
const ease = (t) => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
const back = (x) => { x = Math.max(0, Math.min(1, x)); const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function wrap(ctx, text, maxW) { if (text.includes('\n')) return text.split('\n').flatMap(t => wrap(ctx, t, maxW)); const out = []; let cur = ''; for (const w of text.split(' ')) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t.replace(/\*/g, '')).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; } if (cur) out.push(cur); return out; }

function textBox(ctx, o, t) { // bold title in a dark rounded card; *word* = mint
  const k = ease((t - o.from) / 0.18), size = o.size || 76; ctx.save(); ctx.globalAlpha = k; ctx.font = `${size}px IB, DJ`;
  const lines = wrap(ctx, o.text, 900), lh = size * 1.16, pad = 34;
  const w = Math.max(...lines.map(l => ctx.measureText(l.replace(/\*/g, '')).width)) + pad * 2, h = lines.length * lh + pad * 1.3;
  const y = o.pos === 'mid' ? 760 - h / 2 : o.pos === 'low' ? 1190 - h / 2 : o.pos === 'head' ? Math.max(18, ((TL.frame?.y || 300) - h) / 2) : 250;
  ctx.translate(W / 2, y + h / 2); ctx.scale(0.92 + 0.08 * k, 0.92 + 0.08 * k); ctx.translate(-W / 2, -(y + h / 2));
  ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10; rr(ctx, (W - w) / 2, y, w, h, 34); ctx.fillStyle = o.bg || 'rgba(16,19,44,0.94)'; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.textBaseline = 'alphabetic';
  lines.forEach((l, i) => { const lw = ctx.measureText(l.replace(/\*/g, '')).width; let x = (W - lw) / 2;
    for (const part of l.split(/(\*[^*]+\*)/).filter(Boolean)) { const hl = part.startsWith('*'); const s = part.replace(/\*/g, ''); ctx.fillStyle = hl ? (o.hl || '#7fe0bd') : '#ffffff'; ctx.fillText(s, x, y + pad * 0.65 + lh * i + size * 0.95); x += ctx.measureText(s).width; } });
  ctx.restore();
}
function caption(ctx, c, t) { // 3 words, lower-middle, gold numbers
  const k = Math.min(1, (t - c.s) / 0.08), sc = 0.85 + 0.15 * ease(k), Y = TL.capY || 1420;
  ctx.save(); ctx.translate(W / 2, Y); ctx.scale(sc, sc); ctx.font = '72px IB, DJ'; ctx.textBaseline = 'middle';
  const txt = c.text.toUpperCase(); let w = ctx.measureText(txt).width; if (w > 900) { ctx.scale(900 / w, 900 / w); }
  rr(ctx, -w / 2 - 30, -56, w + 60, 112, 28); ctx.fillStyle = 'rgba(16,19,44,0.92)'; ctx.fill();
  let x = -w / 2; for (const p of txt.split(/(\s+)/)) { ctx.fillStyle = /[0-9%]/.test(p) ? GOLD : '#fff'; ctx.fillText(p, x, 4); x += ctx.measureText(p).width; }
  ctx.restore();
}
function countdown(ctx, o, t) {
  const n = Math.ceil(o.to - t), k = back(((t - o.from) % 1) / 0.25), R = o.r || 120; ctx.save(); ctx.translate(o.x || W / 2, o.y || 760); ctx.scale(R / 120, R / 120);
  ctx.globalAlpha = 0.95; ctx.beginPath(); ctx.arc(0, 0, 120 * (0.7 + 0.3 * k), 0, Math.PI * 2); ctx.fillStyle = 'rgba(16,19,44,0.9)'; ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = '150px IB, DJ'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(n), 0, 8); ctx.restore();
}
function frame(ctx) { const f = TL.frame; if (!f) return; ctx.save(); ctx.fillStyle = TL.bg || '#10132c'; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'destination-out'; rr(ctx, f.x, f.y, f.w, f.h, 44); ctx.fill(); ctx.globalCompositeOperation = 'source-over';
  ctx.lineWidth = 10; ctx.strokeStyle = '#2b3160'; rr(ctx, f.x - 5, f.y - 5, f.w + 10, f.h + 10, 48); ctx.stroke(); ctx.restore(); }
function badge(ctx, t) { // small "Arrow Path · Free on Google Play" pill under the header
  ctx.save(); ctx.font = '38px IBo, DJ'; const s = 'Free on Google Play'; const w = ctx.measureText(s).width + 120;
  const x = W - w - 26, y = 224; rr(ctx, x, y, w, 70, 35); ctx.fillStyle = 'rgba(64,159,133,0.95)'; ctx.fill();
  ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.fillText('▶', x + 30, y + 37); ctx.fillText(s, x + 78, y + 37); ctx.restore();
}
function endCard(ctx, t) { // t from endAt
  const k = ease(t / 0.35); ctx.save(); ctx.globalAlpha = Math.min(1, t / 0.2); ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);
  // app icon tile
  const s = 300 * (0.8 + 0.2 * back(t / 0.45)); ctx.save(); ctx.translate(W / 2, 520); ctx.shadowColor = 'rgba(16,19,44,0.18)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 18;
  rr(ctx, -s / 2, -s / 2, s, s, s * 0.22); ctx.fillStyle = '#fff'; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.scale(s / 1000 * 1.0, s / 1000 * 1.0); ctx.translate(-500, -500); ctx.translate(500, 500); ctx.scale(1.2 * 0.8, 1.2 * 0.8); ctx.translate(-627.5, -510); ctx.fillStyle = '#000'; ctx.fill(LOGO); ctx.restore();
  ctx.textAlign = 'center'; ctx.fillStyle = INK; ctx.font = '118px IB, DJ'; ctx.fillText('Arrow Path', W / 2, 850);
  ctx.font = '46px IBo, DJ'; ctx.fillStyle = '#73788a'; ctx.fillText(TL.end?.line || 'Calm arrow puzzle · No timer · Plays offline', W / 2, 935);
  const bk = back((t - 0.25) / 0.4); if (bk > 0) { ctx.save(); ctx.translate(W / 2, 1110); ctx.scale(bk, bk); rr(ctx, -440, -75, 880, 150, 75); ctx.fillStyle = INK; ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '50px IB, DJ'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('▶  Get it FREE on Google Play', 0, 4); ctx.restore(); }
  ctx.font = '44px IBo, DJ'; ctx.fillStyle = MINT; ctx.fillText(TL.end?.cta || 'Search "Arrow Path"', W / 2, 1290);
  ctx.restore();
}

// documentary style: letterbox, grain, vignette, serif subtitles and lower thirds
function docLook(ctx, t) { const v = ctx.createRadialGradient(W / 2, H / 2, 500, W / 2, H / 2, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(20,12,0,0.55)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,200,120,0.06)'; ctx.fillRect(0, 0, W, H); let s = Math.floor(t * 30) * 7919; for (let i = 0; i < 900; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; const x = s % W; s = (s * 1103515245 + 12345) & 0x7fffffff; const y = s % H; ctx.fillStyle = (i % 2) ? 'rgba(0,0,0,0.18)' : 'rgba(255,255,255,0.14)'; ctx.fillRect(x, y, 2, 2); }
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, 170); ctx.fillRect(0, H - 250, W, 250); }
function docCaption(ctx, c, t) { ctx.save(); ctx.font = '50px SerifI, DJ'; ctx.textAlign = 'center'; ctx.fillStyle = '#f3ead8'; const lines = wrap(ctx, c.text, 960); lines.forEach((l, i) => ctx.fillText(l, W / 2, H - 150 + i * 60 - (lines.length - 1) * 30)); ctx.restore(); }
function lowerThird(ctx, o, t) { const k = ease((t - o.from) / 0.4) * Math.min(1, (o.to - t) / 0.4); ctx.save(); ctx.globalAlpha = k; ctx.font = '64px SerifB, DJ'; const bw = Math.max(ctx.measureText(o.text).width, (ctx.font = '44px SerifI, DJ', ctx.measureText(o.sub || '').width)) + 90; rr(ctx, 50, (o.y || 1420) - 25, bw, 190, 14); ctx.fillStyle = 'rgba(14,10,4,0.78)'; ctx.fill(); ctx.fillStyle = '#e8c27a'; ctx.fillRect(70, o.y || 1420, 6, 150); ctx.fillStyle = '#f3ead8';
  ctx.font = '64px SerifB, DJ'; ctx.fillText(o.text, 100, (o.y || 1420) + 62); ctx.font = '44px SerifI, DJ'; ctx.fillText(o.sub || '', 100, (o.y || 1420) + 128); ctx.restore(); }
// sports-broadcast style: scoreboard strip in the header, LIVE tag, big replay/stamp words
function scoreboard(ctx, t) { const sb = TL.scoreboard || {}; ctx.save(); rr(ctx, 30, 40, 1020, 200, 26); ctx.fillStyle = '#0b1d3a'; ctx.fill();
  rr(ctx, 30, 40, 250, 200, 26); ctx.fillStyle = '#e63946'; ctx.fill(); ctx.font = '50px IB, DJ'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(sb.tag || 'FINAL', 155, 122);
  if (Math.floor(t * 2) % 2 === 0) { ctx.beginPath(); ctx.arc(95, 180, 12, 0, Math.PI * 2); ctx.fill(); } ctx.font = '40px IB, DJ'; ctx.fillText('LIVE', 170, 194);
  ctx.textAlign = 'left'; ctx.font = '48px IB, DJ'; ctx.fillText(sb.title || 'ARROW PATH CHAMPIONSHIP', 310, 118); ctx.font = '42px IBo, DJ'; ctx.fillStyle = '#ffd166'; ctx.fillText(sb.sub || '', 310, 190); ctx.restore(); }
function stampWord(ctx, o, t) { const k = back((t - o.from) / 0.3); if (k <= 0) return; ctx.save(); ctx.translate(W / 2, o.y || 900); ctx.rotate(-0.06); ctx.scale(k, k); ctx.font = `${o.size || 130}px IB, DJ`; const w = ctx.measureText(o.text).width + 80;
  rr(ctx, -w / 2, -95, w, 170, 24); ctx.fillStyle = o.bg || '#ffd166'; ctx.fill(); ctx.fillStyle = o.color || '#0b1d3a'; ctx.textAlign = 'center'; ctx.fillText(o.text, 0, 40); ctx.restore(); }
const canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-', '-c:v', 'qtrle', out], { stdio: ['pipe', 'inherit', 'inherit'] });
const N = Math.round(TL.dur * FPS);
for (let n = 0; n < N; n++) {
  const t = n / FPS; ctx.clearRect(0, 0, W, H);
  if (TL.endAt != null && t >= TL.endAt) endCard(ctx, t - TL.endAt);
  else {
    frame(ctx);
    if (TL.style === 'sports') { frame(ctx); scoreboard(ctx, t); for (const o of TL.texts || []) if (t >= o.from && t < o.to) stampWord(ctx, o, t); const c = (TL.caps || []).find(c => t >= c.s && t < c.e); if (c) caption(ctx, c, t); }
    else if (TL.style === 'doc') { docLook(ctx, t); for (const o of TL.texts || []) if (t >= o.from && t < o.to) lowerThird(ctx, o, t); const c = (TL.caps || []).find(c => t >= c.s && t < c.e); if (c) docCaption(ctx, c, t); }
    else {
    if (TL.badge && t >= TL.badge.from && t < TL.badge.to) badge(ctx, t);
    for (const o of TL.texts || []) if (t >= o.from && t < o.to) textBox(ctx, o, t);
    for (const o of TL.count || []) if (t >= o.from && t < o.to) countdown(ctx, o, t);
    const c = (TL.caps || []).find(c => t >= c.s && t < c.e); if (c) caption(ctx, c, t);
    }
  }
  const buf = Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
}
ff.stdin.end(); await new Promise(r => ff.on('close', r)); console.log('overlay', out, N, 'frames');
