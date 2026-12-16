// Arrow Path trend story, 20 Dec 2026 (posts Sat 19 Dec 7 PM ET): year-end holiday travel. AAA (9 Dec): 121.46 million
// travelers Wed 23 Dec to Sun 3 Jan; 108.4 million road trips (nearly 90% drive); about 7.9 million fly; Dec 23 one of the
// busiest days; drive in the morning. Names in words only: no club logo, car brands, road-sign shields or marks.
import fs from 'fs';
import { kit } from '../../lib/kit.mjs';
import { snake } from '../../lib/apboard.mjs';
import { makeBoard } from '../../stickman/meta/run.mjs';
import { PHONE, outro } from '../../stickman/lib/story.mjs';

const url = import.meta.url, LEAD = 0.3;
const K = await kit(url, { lead: LEAD, tail: 2.2 }); const { S, E, at, R } = K;
const { fig, text, writeText, strokePath, pop, ramp, ss, lerp, clamp } = R;
const SKY = '#ffd9a8', SKY2 = '#ffb27a', GRASS = '#7fb36a', ROAD = '#3d4350', LINE = '#f4f1e6', INK = '#1d2a3a', RED = '#d6453d', GREEN = '#2f9a5a', GOLD = '#f2b632';
const CARS = ['#d6453d', '#3f7fd1', '#f2b632', '#2f9a5a', '#e8edf3', '#8a5fbf'];
const B = makeBoard(419, 6, 6, 10, 2, 4); const ORD = B.order;
const c = 106, ox = 540 - (B.cols - 1) * c / 2, oy = 790 - (B.rows - 1) * c / 2, P = ([u, v]) => [ox + u * c, oy + v * c];
const tMil = at(0, 'one'), tDrive = at(1, 'drive'), tRoad = at(1, 'road'), tDec = at(1, 'december'), tWed = at(2, 'wednesday'), tBusy = at(2, 'busiest'), tMorn = at(2, 'morning');
const tOne = at(3, 'every'), tPath = at(3, 'clear');
const gone = {}; { let tt = tPath; ORD.forEach((id, i) => { gone[id] = tt; tt += i < 2 ? 0.5 : 0.16; }); }
fs.writeFileSync(new URL('./sfx.json', url), JSON.stringify([
  { t: tMil, file: 'drop_002.ogg', vol: 0.45 }, { t: tRoad, file: 'click_002.ogg', vol: 0.5 }, { t: tBusy, file: 'impactBell_heavy_001.ogg', vol: 0.4 }, { t: tMorn, file: 'bubble_01.ogg', vol: 0.5 },
  { t: gone[ORD[0]], file: 'swish-1.wav', vol: 0.7 }, { t: gone[ORD[1]], file: 'swish-1.wav', vol: 0.6 }]));
fs.writeFileSync(new URL('./insert.json', url), JSON.stringify({ ...PHONE, t0: S(4) + 0.4, t1: S(5) + 0.05 }));

function panel(ctx, top, bot) { const g = ctx.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.fill(); }
function clip(ctx) { ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, 1080, 1440, [0, 0, 40, 40]); ctx.clip(); }
function title(ctx, s, t0, t, col = INK) { ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.roundRect(70, 50, 940, 110, 30); ctx.fill(); writeText(ctx, s, 540, 128, t0, t, { size: s.length > 20 ? 56 : 72, c: col, dur: 0.4 }); }
function car(ctx, x, y, s, col, face = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s * face, s); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-110, -50, 220, 55, 16); ctx.fill(); ctx.beginPath(); ctx.roundRect(-60, -92, 120, 50, [22, 30, 4, 4]); ctx.fill();
  ctx.fillStyle = '#cfe6f5'; ctx.fillRect(-48, -82, 44, 34); ctx.fillRect(8, -82, 42, 34); ctx.fillStyle = '#ffe9a0'; ctx.fillRect(98, -36, 12, 14); ctx.fillStyle = INK; for (const wx of [-62, 62]) { ctx.beginPath(); ctx.arc(wx, 6, 26, 0, 7); ctx.fill(); ctx.fillStyle = '#9aa0a6'; ctx.beginPath(); ctx.arc(wx, 6, 10, 0, 7); ctx.fill(); ctx.fillStyle = INK; } ctx.restore(); }
function bag(ctx, x, y, w, h, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, 10); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 14, y - h); ctx.lineTo(x - 14, y - h - 16); ctx.lineTo(x + 14, y - h - 16); ctx.lineTo(x + 14, y - h); ctx.stroke(); }
function big(ctx, n, y, label, col = INK) { ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.roundRect(140, y - 90, 800, 170, 30); ctx.fill(); text(ctx, n, 540, y - 4, { size: 96, c: col }); text(ctx, label, 540, y + 58, { size: 40, c: '#5b6472' }); }
// 0: a family loads the car on a winter evening; the traveler count runs up to 121.46 million
function s0(ctx, t) { clip(ctx); panel(ctx, SKY2, SKY); ctx.fillStyle = '#fff6e0'; ctx.beginPath(); ctx.arc(860, 300, 70, 0, 7); ctx.fill();
  ctx.fillStyle = '#b5754f'; ctx.fillRect(80, 520, 420, 560); ctx.fillStyle = '#7a3f2f'; ctx.beginPath(); ctx.moveTo(50, 540); ctx.lineTo(290, 380); ctx.lineTo(530, 540); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(50, 528, 480, 16);
  ctx.fillStyle = '#ffe7a3'; ctx.fillRect(140, 640, 100, 110); ctx.fillRect(340, 640, 100, 110); ctx.fillStyle = '#5a3424'; ctx.fillRect(240, 880, 100, 200); ctx.fillStyle = '#2f7d4f'; ctx.beginPath(); ctx.arc(290, 850, 34, 0, 7); ctx.fill(); ctx.strokeStyle = RED; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(290, 850, 34, 0, 7); ctx.stroke();
  ctx.fillStyle = '#9a9a9a'; ctx.fillRect(0, 1080, 1080, 360); ctx.fillStyle = '#f2f2f2'; ctx.fillRect(0, 1070, 1080, 20);
  car(ctx, 760, 1210, 1.35, CARS[1]); ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(650, 1062, 220, 30, 10); ctx.fill();
  const nb = Math.floor(clamp((t - 0.4) / 2.2) * 4); [[RED, 90, 70], [GOLD, 70, 60], [GREEN, 80, 50], ['#8a5fbf', 60, 44]].slice(0, nb).forEach(([col, w, h], i) => bag(ctx, 620 + i * 80, 1060 - (i % 2) * 6, w, h, col));
  const arm = Math.sin(t * 4) * 20; fig(ctx, { x: 560, y: 1330, s: 1.0, seed: 301, t, mood: 'happy', arms: [[60, -120 + arm], [90, -140]], c: INK, headFill: '#c99a6b', lw: 6 });
  fig(ctx, { x: 420, y: 1330, s: 0.7, seed: 302, t, mood: 'grin', walk: true, arms: [[-60, -100], [60, -160]], c: INK, headFill: '#8a5a3c', lw: 5 });
  const k = clamp((t - tMil + 0.2) / 2.2), n = (121.46 * ss(k)).toFixed(2); if (t > tMil - 0.2) big(ctx, `${n} MILLION`, 300, 'YEAR-END TRAVELERS · AAA FORECAST');
  ctx.restore(); title(ctx, 'HOLIDAY TRAVEL IS HERE', 0, t); }
// 1: the highway: cars stream in, 108.4 million road trips, Dec 23 to Jan 3; a small plane for flyers
function s1(ctx, t) { clip(ctx); panel(ctx, '#9fd0f0', '#dff0fb'); ctx.fillStyle = GRASS; ctx.fillRect(0, 760, 1080, 680);
  ctx.fillStyle = ROAD; ctx.beginPath(); ctx.moveTo(470, 760); ctx.lineTo(610, 760); ctx.lineTo(1080, 1440); ctx.lineTo(0, 1440); ctx.fill();
  ctx.strokeStyle = LINE; ctx.lineWidth = 6; ctx.setLineDash([40, 40]); ctx.lineDashOffset = -t * 200; for (const f of [-0.33, 0.33]) { ctx.beginPath(); ctx.moveTo(540 + f * 140, 760); ctx.lineTo(540 + f * 1080, 1440); ctx.stroke(); } ctx.setLineDash([]);
  const nC = Math.floor(clamp((t - S(1)) / 3) * 12); for (let i = 0; i < nC; i++) { const lane = i % 3 - 1, d = ((i * 0.37 + (t - S(1)) * 0.08) % 1), y = 780 + d * 620, x = 540 + lane * (70 + d * 290), sc = 0.12 + d * 0.55; car(ctx, x, y, sc, CARS[i % 6]); }
  const px = lerp(-150, 1250, clamp((t - S(1)) / 5)); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(px, 560, 90, 18, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(px - 10, 560); ctx.lineTo(px - 40, 500); ctx.lineTo(px + 10, 560); ctx.fill(); ctx.beginPath(); ctx.moveTo(px - 70, 560); ctx.lineTo(px - 90, 530); ctx.lineTo(px - 60, 560); ctx.fill();
  if (t > tDrive - 0.2) { const k = pop(t, tDrive - 0.2, 0.4); ctx.save(); ctx.translate(540, 300); ctx.scale(k, k); ctx.translate(-540, 0); big(ctx, t > tRoad - 0.1 ? '108.4 MILLION' : '9 IN 10 DRIVE', 0, t > tRoad - 0.1 ? 'ROAD TRIPS' : 'OF HOLIDAY TRAVELERS', GREEN); ctx.restore(); }
  if (t > tDec - 0.2) { const k = pop(t, tDec - 0.2, 0.4); ctx.save(); ctx.translate(540, 560); ctx.scale(k, k); ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-330, -50, 660, 100, 26); ctx.fill(); text(ctx, 'DEC 23 TO JAN 3', 0, 18, { size: 56, c: GOLD }); ctx.restore(); }
  ctx.restore(); title(ctx, 'MOST WILL DRIVE', S(1), t, GREEN); }
// 2: calendar: Wednesday the 23rd is circled; a clock says leave in the morning, not the afternoon
function s2(ctx, t) { clip(ctx); panel(ctx, '#f6efe4', '#efe3d0');
  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'], nums = [20, 21, 22, 23, 24, 25, 26]; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(70, 220, 940, 380, 24); ctx.fill(); ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(70, 220, 940, 80, [24, 24, 0, 0]); ctx.fill(); text(ctx, 'DECEMBER', 540, 276, { size: 46, c: '#fff' });
  days.forEach((d, i) => { const x = 137 + i * 134; text(ctx, d, x, 350, { size: 32, c: '#8a8f98' }); const hot = i === 3 && t > tWed - 0.1; if (hot) { const k = pop(t, tWed - 0.1, 0.35); ctx.fillStyle = 'rgba(214,69,61,0.18)'; ctx.beginPath(); ctx.arc(x, 470, 70 * k, 0, 7); ctx.fill(); }
    text(ctx, String(nums[i]), x, 490, { size: hot ? 78 : 58, c: hot ? RED : INK }); if (i === 5) text(ctx, 'XMAS', x, 560, { size: 26, c: GREEN }); });
  if (t > tWed) { ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(539, 470, 74, 66, 0, 0, 7 * ramp(t, tWed, 0.5)); ctx.stroke(); }
  if (t > tBusy - 0.1) { const k = pop(t, tBusy - 0.1, 0.35); ctx.save(); ctx.translate(540, 680); ctx.rotate(-0.04); ctx.scale(k, k); ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(-300, -50, 600, 100, 24); ctx.fill(); text(ctx, 'ONE OF THE BUSIEST DAYS', 0, 18, { size: 44, c: '#fff' }); ctx.restore(); }
  for (const [cx, lab, good] of [[300, 'MORNING', true], [780, 'AFTERNOON', false]]) { const k = pop(t, good ? Math.min(tMorn - 0.1, tBusy + 0.7) : Math.min(tMorn + 0.25, tBusy + 1.0), 0.35); if (k <= 0) continue; ctx.save(); ctx.translate(cx, 1050); ctx.scale(k, k); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 150, 0, 7); ctx.fill(); ctx.strokeStyle = good ? GREEN : RED; ctx.lineWidth = 14; ctx.stroke();
    const h = good ? 8 : 16; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(h / 12 * 2 * Math.PI) * 70, -Math.cos(h / 12 * 2 * Math.PI) * 70); ctx.moveTo(0, 0); ctx.lineTo(0, -110); ctx.stroke();
    text(ctx, lab, 0, 220, { size: 50, c: good ? GREEN : RED }); text(ctx, good ? 'GO' : 'JAMMED', 0, 280, { size: 40, c: '#5b6472' }); ctx.restore(); }
  fig(ctx, { x: 540, y: 1380, s: 0.8, seed: 303, t, mood: t > tMorn ? 'grin' : 'worried', arms: [[-100, -60], [100, -60]], c: INK, headFill: '#e0b48c', lw: 6 });
  ctx.restore(); title(ctx, 'WEDNESDAY, DEC 23', S(2), t, RED); }
// 3: an interchange from above: lanes are arrows, a car sits at each head; lanes open one at a time
function lanes(ctx, t, prog = 1) { for (const a of B.arrows) { let pts = a.points; const fl = gone[a.id] != null && t >= gone[a.id]; if (fl) { pts = snake(a, (t - gone[a.id]) * 0.9); if (pts.length < 2) continue; }
    const next = !fl && ORD.find(id => !(gone[id] != null && t >= gone[id])) === a.id && t > tOne - 0.4;
    strokePath(ctx, pts.map(P), { w: 40, c: '#565d6b', seed: 400 + a.id, amp: 0.15, prog }); ctx.setLineDash([14, 16]); strokePath(ctx, pts.map(P), { w: 3, c: fl || next ? GOLD : 'rgba(255,255,255,0.75)', seed: 430 + a.id, amp: 0.1, prog }); ctx.setLineDash([]);
    if (prog > 0.98) { const h = P(pts.at(-1)), q = P(pts.at(-2)), an = Math.atan2(h[1] - q[1], h[0] - q[0]); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(an); ctx.fillStyle = CARS[a.id % 6]; ctx.beginPath(); ctx.roundRect(-30, -17, 60, 34, 8); ctx.fill();
      ctx.fillStyle = '#cfe6f5'; ctx.fillRect(8, -12, 14, 24); ctx.fillStyle = next || fl ? GOLD : '#fff'; ctx.beginPath(); ctx.moveTo(52, 0); ctx.lineTo(36, -12); ctx.lineTo(36, 12); ctx.closePath(); ctx.fill(); ctx.restore(); } } }
function s3(ctx, t) { clip(ctx); ctx.fillStyle = GRASS; ctx.fillRect(0, 0, 1080, 1440); for (let i = 0; i < 40; i++) { ctx.fillStyle = '#6aa257'; ctx.beginPath(); ctx.arc((i * 233) % 1080, (i * 151) % 1240 + 200, 16 + i % 3 * 6, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#7c8391'; ctx.beginPath(); ctx.roundRect(ox - 80, oy - 80, (B.cols - 1) * c + 160, (B.rows - 1) * c + 160, 30); ctx.fill(); lanes(ctx, t, ramp(t, S(3) - 0.2, 0.6));
  const done = ORD.filter(id => gone[id] != null && t >= gone[id]).length; ctx.fillStyle = 'rgba(29,42,58,0.85)'; ctx.beginPath(); ctx.roundRect(290, 1260, 500, 90, 22); ctx.fill(); text(ctx, `LANES CLEAR ${done}/${ORD.length}`, 540, 1320, { size: 48, c: done === ORD.length ? GOLD : '#fff' });
  ctx.restore(); title(ctx, t < tPath + 1.0 ? 'EVERY CAR NEEDS A LANE' : 'ONE LANE AT A TIME', S(3), t, GREEN); }
function s4(ctx, t) { panel(ctx, SKY2, SKY); ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.roundRect(190, 170, 700, 100, 30); ctx.fill(); text(ctx, 'SAME RULE. REAL GAME.', 540, 238, { size: 58, c: INK });
  ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(PHONE.x - 14, PHONE.y - 14, PHONE.w + 28, PHONE.h + 28, 40); ctx.fill(); }
function s5(ctx, t) { outro(ctx, t, R, K, 5, 'CAN YOU CLEAR THE TRAFFIC?', GREEN, 'arrow'); }
await K.run([[0, s0], [S(1) - 0.15, s1], [S(2) - 0.15, s2], [S(3) - 0.15, s3], [S(4) - 0.15, s4], [S(5) - 0.15, s5]], { end: 'Search "Arrow Path" on Google Play' });
