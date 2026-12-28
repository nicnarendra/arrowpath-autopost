// Arrow Path trend story, 2 Jan 2027 (posts Fri 1 Jan 7 PM ET): Wake Forest vs Texas, College Football Playoff quarterfinal (Rose Bowl),
// Fri 1 Jan 8 PM ET on ESPN (CFP preview, collegefootballplayoff.com, 20 Dec). No. 4 Wake Forest 12-1, ACC champion (beat Miami 34-31), first-round bye,
// school-record 12 wins and CFP debut (CBS Sports 19 Dec); No. 5 Texas 11-3, beat No. 12 Boise State 44-18 in the first round;
// only previous meeting: Texas won 41-0 on 6 Oct 1973.
// Team names in words only: plain team colors, no logos, marks, mascots, uniform designs, numbers, likenesses or footage. No venue or parade drawn.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp } = R;
const INK = '#22252b', WGLD = '#c9a548', WBLK = '#17171a', TOR = '#bf5700', BSB = '#0033a0', SEP = '#e9dcc0', SEPD = '#6b5434';
const B = makeBoard(1453, 6, 6, 10, 2, 4); const ORD = B.order;
const c = 124, ox = 540 - (B.cols - 1) * c / 2, oy = 830 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
const tQ = at(0, 'quarterfinal'), tEig = at(0, 'eight'), tRec = at(1, 'record'), tAcc = at(1, 'ACC'), tFirst = at(1, 'first');
const tBeat = at(2, 'beating'), tFor = at(2, 'forty'), tNin = at(3, 'nineteen'), tWon = at(3, 'won'), tNoth = at(3, 'nothing');
const gone = {}; { let tt = tNoth + 0.3; ORD.forEach((id, i) => { gone[id] = tt; tt += i < 2 ? 0.45 : 0.15; }); }
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: S(0) + 0.2, file: 'drop_002.ogg', vol: 0.4 }, { t: tEig, file: 'click_002.ogg', vol: 0.5 }, { t: tAcc, file: 'impactBell_heavy_001.ogg', vol: 0.22 },
  { t: tFirst, file: 'click_002.ogg', vol: 0.45 }, { t: tFor + 0.6, file: 'bubble_01.ogg', vol: 0.4 }, { t: tNin, file: 'drop_002.ogg', vol: 0.4 },
  { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.7 }, { t: gone[ORD[1]], file: 'swish-1.wav', vol: 0.6 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function panel(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function clip(ctx) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.clip(); }
function title(ctx, s, t0, t, col = INK, bg = 'rgba(255,255,255,0.93)') { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 20 ? 56 : 72, c: col, dur: 0.4 }); }
function card(ctx, k, x, y, w, h, bg, fn, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill(); fn(); ctx.restore(); }
function star(ctx, x, y, r, col) { ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); }
function pennant(ctx, x, y, w, col, txt, sway) { ctx.save(); ctx.translate(x, y); ctx.rotate(sway); ctx.fillStyle = '#7a5a3a'; ctx.fillRect(-6, -10, 12, 200); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(6 + w, 45); ctx.lineTo(6, 90); ctx.closePath(); ctx.fill(); text(ctx, txt, 6 + w * 0.38, 58, { size: 30, c: '#fff' }); ctx.restore(); }
// 0: a hillside at sunset on New Year's Day; two friends on a picnic blanket, one in gold, one in burnt orange, each waving a pennant; the sky darkens toward kickoff; QUARTERFINAL card and an 8 PM ET card
function s0(ctx, t) { clip(ctx); const dk = ramp(t, S(0), Math.max(1.5, tEig - S(0) + 0.5)); panel(ctx, '#f6a35b', '#fbd38a'); ctx.globalAlpha = ss(dk); panel(ctx, '#2b2f5e', '#c86a4a'); ctx.globalAlpha = 1;
  ctx.fillStyle = `rgba(255,200,90,${1 - dk})`; ctx.beginPath(); ctx.arc(540, lerp(760, 940, dk), 120, 0, 7); ctx.fill();
  if (dk > 0.5) for (let i = 0; i < 30; i++) { ctx.fillStyle = `rgba(255,255,255,${(dk - 0.5) * 1.6})`; ctx.fillRect((i * 173) % 1080, 200 + (i * 97) % 500, 4, 4); }
  ctx.fillStyle = '#3d6b3a'; ctx.beginPath(); ctx.moveTo(0, 900); ctx.quadraticCurveTo(300, 800, 620, 900); ctx.quadraticCurveTo(880, 980, 1080, 880); ctx.lineTo(1080, 1440); ctx.lineTo(0, 1440); ctx.fill();
  ctx.fillStyle = '#2f5a2e'; ctx.beginPath(); ctx.moveTo(0, 1060); ctx.quadraticCurveTo(540, 980, 1080, 1060); ctx.lineTo(1080, 1440); ctx.lineTo(0, 1440); ctx.fill();
  ctx.fillStyle = '#e8e1d2'; ctx.beginPath(); ctx.moveTo(260, 1300); ctx.lineTo(820, 1300); ctx.lineTo(760, 1200); ctx.lineTo(320, 1200); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#c94a3a'; ctx.lineWidth = 6; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(320 + i * 110, 1200); ctx.lineTo(260 + i * 140, 1300); ctx.stroke(); }
  const w = Math.sin(t * 4) * 0.12;
  fig(ctx, { x: 420, y: 1250, s: 0.95, seed: 1441, t, mood: 'grin', look: 1, arms: [[-50, 20], [60, -120]], c: WGLD, headFill: '#e3b48c', lw: 7 }); pennant(ctx, 480, 1010, 150, WBLK, 'WAKE', w);
  fig(ctx, { x: 660, y: 1250, s: 0.95, seed: 1442, t, mood: 'happy', look: -1, arms: [[-60, -120], [50, 20]], c: TOR, headFill: '#9a6646', lw: 7 }); pennant(ctx, 600, 1010, 150, TOR, 'TEXAS', -w);
  card(ctx, pop(t, tQ - 0.1, 0.4), 540, 330, 600, 100, WBLK, () => text(ctx, 'QUARTERFINAL', 0, 22, { size: 62, c: WGLD }), -0.02);
  card(ctx, pop(t, tEig - 0.1, 0.4), 540, 470, 260, 100, '#fff', () => text(ctx, '8 PM ET', 0, 18, { size: 58, c: INK }), 0.03);
  ctx.restore(); title(ctx, 'WAKE FOREST VS TEXAS', 0, t, TOR); }
// 1: a dark trophy room; twelve gold stars light up one by one across the wall; a trophy rises on a pedestal under an ACC CHAMPS banner; a gold fan receives a ticket stamped FIRST EVER
function s1(ctx, t) { clip(ctx); panel(ctx, '#1f1f24', '#0e0e11'); ctx.fillStyle = '#2c2c33'; ctx.fillRect(0, 1220, 1080, 220);
  const ks = ramp(t, tRec - 0.2, Math.max(0.9, tAcc - tRec)), n = Math.round(ks * 12);
  for (let i = 0; i < 12; i++) { const x = 170 + (i % 6) * 148, y = 280 + Math.floor(i / 6) * 140; star(ctx, x, y, 50, i < n ? WGLD : '#3a3a42'); }
  card(ctx, pop(t, tRec + 0.7, 0.4), 900, 560, 170, 90, WGLD, () => text(ctx, '12', 0, 22, { size: 64, c: WBLK }), 0.05);
  const tr = ramp(t, tAcc - 0.3, 0.6), ty = lerp(1260, 900, ss(tr)); ctx.fillStyle = '#555' ; ctx.fillRect(450, ty + 120, 180, 400);
  ctx.fillStyle = WGLD; ctx.beginPath(); ctx.moveTo(470, ty - 80); ctx.lineTo(610, ty - 80); ctx.quadraticCurveTo(600, ty + 20, 540, ty + 40); ctx.quadraticCurveTo(480, ty + 20, 470, ty - 80); ctx.fill(); ctx.fillRect(525, ty + 40, 30, 50); ctx.fillRect(490, ty + 90, 100, 30);
  ctx.lineWidth = 10; ctx.strokeStyle = WGLD; ctx.beginPath(); ctx.arc(462, ty - 40, 26, Math.PI / 2, Math.PI * 1.5); ctx.stroke(); ctx.beginPath(); ctx.arc(618, ty - 40, 26, -Math.PI / 2, Math.PI / 2); ctx.stroke();
  card(ctx, pop(t, tAcc, 0.4), 540, 700, 440, 90, WGLD, () => text(ctx, 'ACC CHAMPS', 0, 20, { size: 54, c: WBLK }), -0.02);
  const tk = ramp(t, tFirst - 0.5, 0.6), kx = lerp(1180, 820, ss(tk));
  fig(ctx, { x: 240, y: 1300, s: 0.9, seed: 1451, t, mood: tk >= 1 ? 'grin' : 'smile', look: 1, arms: [[-40, 10], [tk >= 1 ? 80 : 40, tk >= 1 ? -90 : -10]], c: WGLD, headFill: '#e3b48c', lw: 6 });
  if (tk > 0) { ctx.save(); ctx.translate(kx, 1110); ctx.rotate(-0.08); ctx.fillStyle = '#fff3d6'; ctx.beginPath(); ctx.roundRect(-150, -60, 300, 120, 12); ctx.fill(); ctx.setLineDash([8, 8]); ctx.strokeStyle = SEPD; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(80, -60); ctx.lineTo(80, 60); ctx.stroke(); ctx.setLineDash([]); text(ctx, 'PLAYOFF', -30, 0, { size: 40, c: WBLK }); text(ctx, 'ADMIT ONE', -30, 40, { size: 24, c: SEPD }); ctx.restore(); }
  card(ctx, pop(t, tFirst + 0.2, 0.35), 780, 1000, 300, 80, '#d43b2a', () => text(ctx, 'FIRST EVER', 0, 16, { size: 46, c: '#fff' }), 0.1);
  ctx.restore(); title(ctx, 'A SCHOOL RECORD', S(1), t, WGLD, WBLK); }
// 2: a tug of war on a field; the burnt orange team hauls the blue team over the center line; a scoreboard counts to 44-18 over Boise State
function s2(ctx, t) { clip(ctx); panel(ctx, '#bfe3f5', '#e9f6fb'); ctx.fillStyle = '#4c9a46'; ctx.fillRect(0, 980, 1080, 460); ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(540, 980); ctx.lineTo(540, 1440); ctx.stroke();
  const pl = ss(ramp(t, tBeat - 0.3, Math.max(1.2, tFor - tBeat + 1.0))), sh = -pl * 150, jig = Math.sin(t * 14) * 4;
  ctx.strokeStyle = '#c9a26a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(80 + sh, 1140); ctx.lineTo(1000 + sh, 1140); ctx.stroke(); ctx.fillStyle = '#d43b2a'; ctx.fillRect(530 + sh, 1124, 20, 32);
  for (let i = 0; i < 3; i++) fig(ctx, { x: 270 + i * 95 + sh, y: 1260, s: 0.85, seed: 1461 + i, t, mood: 'angry', look: 1, legs: [[-40, -10], [20, 20]], arms: [[60, -110 + jig], [80, -110 - jig]], c: TOR, headFill: i % 2 ? '#9a6646' : '#e3b48c', lw: 6 });
  for (let i = 0; i < 3; i++) fig(ctx, { x: 620 + i * 95 + sh, y: 1260, s: 0.85, seed: 1471 + i, t, mood: pl > 0.6 ? 'shock' : 'worried', look: -1, legs: [[-20, 20], [40, -10]], arms: [[-60, -110 - jig], [-80, -110 + jig]], c: BSB, headFill: i % 2 ? '#e3b48c' : '#9a6646', lw: 6 });
  const ks = ramp(t, tFor - 0.3, 0.9); ctx.fillStyle = 'rgba(14,16,20,0.92)'; ctx.beginPath(); ctx.roundRect(160, 240, 760, 230, 26); ctx.fill();
  text(ctx, 'TEXAS', 360, 295, { size: 38, c: '#f08a3a' }); text(ctx, 'BOISE STATE', 720, 295, { size: 38, c: '#9fb8ff' });
  text(ctx, String(Math.round(ks * 44)), 360, 425, { size: 110, c: '#fff' }); text(ctx, String(Math.round(ks * 18)), 720, 425, { size: 110, c: '#fff' });
  card(ctx, pop(t, tFor + 0.7, 0.35), 540, 525, 300, 70, TOR, () => text(ctx, 'FIRST ROUND', 0, 14, { size: 40, c: '#fff' }), -0.03);
  ctx.restore(); title(ctx, 'HOW TEXAS GOT HERE', S(2), t, TOR); }
// 3: an old sepia map unrolls; its routes are the arrows, inked in brown; a 1973 stamp lands and a 41-0 card pins to the corner; at "nothing" the routes start lifting off the paper one by one
function s3(ctx, t) { clip(ctx); panel(ctx, '#3b2e22', '#2a2018'); const un = ss(ramp(t, S(3) - 0.2, 0.7)), top = 240, h = lerp(40, 1120, un);
  ctx.fillStyle = SEP; ctx.fillRect(110, top, 860, h); ctx.fillStyle = 'rgba(107,84,52,0.12)'; for (let i = 0; i < 40; i++) ctx.fillRect(110 + (i * 211) % 860, top + (i * 131) % Math.max(1, h), 30, 8);
  ctx.fillStyle = '#d8c7a2'; ctx.beginPath(); ctx.ellipse(540, top + h, 450, 26, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(540, top, 450, 22, 0, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.rect(110, top, 860, h); ctx.clip(); const next = ORD.find(id => !(gone[id] != null && t >= gone[id]));
  for (const a of B.arrows) { let pts = a.points; const fl = gone[a.id] != null && t >= gone[a.id]; if (fl) { pts = snake(a, (t - gone[a.id]) * 0.9); if (pts.length < 2) continue; }
    const hot = fl || (a.id === next && t > tNoth - 0.3); strokePath(ctx, pts.map(P), { w: 18, c: hot ? TOR : SEPD, seed: 1480 + a.id, amp: 0.4, prog: 1 });
    { const hh = P(pts.at(-1)), q = P(pts.at(-2)), an = Math.atan2(hh[1] - q[1], hh[0] - q[0]); ctx.save(); ctx.translate(hh[0], hh[1]); ctx.rotate(an); ctx.fillStyle = hot ? TOR : SEPD; ctx.beginPath(); ctx.moveTo(-24, -22); ctx.lineTo(10, 0); ctx.lineTo(-24, 22); ctx.closePath(); ctx.fill(); ctx.restore(); } }
  ctx.restore();
  card(ctx, pop(t, tNin + 0.3, 0.35), 820, 330, 240, 100, 'rgba(160,40,30,0.9)', () => text(ctx, '1973', 0, 22, { size: 66, c: SEP }), 0.12);
  card(ctx, pop(t, tWon + 0.2, 0.35), 260, 1290, 260, 100, TOR, () => text(ctx, '41-0', 0, 24, { size: 72, c: '#fff' }), -0.06);
  ctx.restore(); title(ctx, t < tNoth + 0.3 ? 'THEIR ONLY MEETING' : 'A NEW ROUTE TONIGHT', S(3), t, SEPD, SEP); }
function s4(ctx, t) { panel(ctx, WBLK, '#3a2410'); for (let i = 0; i < 12; i++) star(ctx, 80 + (i * 233) % 940, 320 + (i * 157) % 1000, 10 + (i % 3) * 4, i % 2 ? WGLD : TOR);
  ctx.fillStyle = 'rgba(255,255,255,0.93)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'SAME RULE. REAL GAME.', 540, 238, { size: 58, c: INK });
  ctx.fillStyle = '#05080f'; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CLEAR IT BEFORE 8 PM ET', TOR, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
