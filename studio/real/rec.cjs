// Record the real Arrow Path game (web build from the AAB) at 1080x1920.
// usage: node rec.cjs plan.json outdir
// plan: { level, hearts, theme, actions: [ {wait:s} | {tap:"free"|"blocked"} | {clear:true, gap:s, accel, min} | {shot:"name"} ] }
// writes outdir/frames/*.jpg, outdir/frames.txt (ffconcat), outdir/events.json (tap times for sound)
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const [planPath, out] = process.argv.slice(2);
const plan = JSON.parse(fs.readFileSync(planPath, 'utf8'));
fs.mkdirSync(path.join(out, 'frames'), { recursive: true });

(async () => {
  const b = await chromium.launch({ args: ['--force-device-scale-factor=2.6666667'] });
  const ctx = await b.newContext({ viewport: { width: 405, height: 720 }, deviceScaleFactor: 1080 / 405, isMobile: true, hasTouch: true });
  const p = await ctx.newPage();
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(600);
  await p.evaluate((pl) => {
    const s = JSON.parse(localStorage.getItem('arrow-path-v1') || '{}');
    Object.assign(s, { packVersion: 4, version: 2, level: pl.level, unlocked: Math.max(pl.level, s.unlocked || 1), hearts: pl.hearts ?? 3, removed: [], hintsLeft: 99, sound: false, theme: pl.theme || 'white', completed: [] });
    localStorage.setItem('arrow-path-v1', JSON.stringify(s)); localStorage.setItem('arrow-path-analytics-choice', 'denied'); const so = JSON.parse(localStorage.getItem('arrow-path-social-v1') || '{}'); Object.assign(so, { version: 2, points: pl.coins ?? 1000, mainLevelHighWater: pl.level }); localStorage.setItem('arrow-path-social-v1', JSON.stringify(so));
  }, plan);
  await p.reload(); await p.waitForTimeout(1200);

  // board model from the DOM
  const arrows = async () => p.evaluate(() => [...document.querySelectorAll('#arrows g.arrow')].filter(g => !g.classList.contains('removed') && !g.classList.contains('leaving') && !g.classList.contains('escaping') && getComputedStyle(g).display !== 'none' && g.getAttribute('aria-hidden') !== 'true').map(g => {
    const d = g.querySelector('path.body').getAttribute('d'); const pts = [...d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map(m => [Math.round(+m[1]), Math.round(+m[2])]);
    const cells = []; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let k = (i === 1 ? 0 : 1); k <= n; k++) cells.push([x0 + Math.sign(x1 - x0) * k, y0 + Math.sign(y1 - y0) * k]); }
    const h = pts.at(-1), q = pts.at(-2); const dir = [Math.sign(h[0] - q[0]), Math.sign(h[1] - q[1])];
    const head = g.querySelector('polygon.head').getBoundingClientRect(); const body = g.querySelector('path.body').getBoundingClientRect();
    return { id: g.id, cells, head: h, dir, len: cells.length, hx: head.x + head.width / 2, hy: head.y + head.height / 2, bx: body.x + body.width / 2, by: body.y + body.height / 2 };
  }));
  const isFree = (a, all) => { const [x, y] = a.head, [dx, dy] = a.dir; return !all.some(o => o.id !== a.id && o.cells.some(([u, v]) => dx ? v === y && (u - x) * dx > 0 : u === x && (v - y) * dy > 0)); };
  const point = (a) => { // a tap point on the arrow's own body, near the head
    const c = a.cells.at(-2) || a.cells.at(-1); return null; };

  // screencast
  const cdp = await ctx.newCDPSession(p); const frames = []; let n = 0;
  cdp.on('Page.screencastFrame', async (f) => { const name = `f${String(n++).padStart(5, '0')}.jpg`; fs.writeFileSync(path.join(out, 'frames', name), Buffer.from(f.data, 'base64')); frames.push({ name, t: f.metadata.timestamp }); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
  // keep the page repainting so the screencast emits steady frames
  await p.evaluate(() => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0.01;pointer-events:none;z-index:99999'; document.body.appendChild(d); let k = 0; (function tick() { d.style.transform = `translateX(${(k++ % 2)}px)`; requestAnimationFrame(tick); })(); });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1080, maxHeight: 1920, everyNthFrame: 1 });
  const t0 = Date.now() / 1000; const events = []; const now = () => Date.now() / 1000 - t0;
  const tapAt = async (a, kind) => {
    // the game's own keyboard path for a tap (same action as a finger tap, no coordinate misses)
    await p.evaluate((id) => { const el = document.getElementById(id); if (el) el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); }, a.id);
    events.push({ t: now(), kind, id: a.id });
  };
  const state = () => p.evaluate(() => document.querySelector('#count').textContent + ' ' + document.querySelector('#hearts').getAttribute('aria-label'));
  for (const st of plan.actions) {
    if (st.wait) { await p.waitForTimeout(st.wait * 1000); continue; }
    if (st.mark) { events.push({ t: now(), kind: 'mark', name: st.mark }); continue; }
    if (st.options) { // screen points (1080x1920) of the free arrow the 'tap free' step will pick, plus the longest blocked ones
      const all = await arrows(); const fr = all.filter(a => isFree(a, all)).sort((x, y) => y.len - x.len)[0]; const bl = all.filter(a => !isFree(a, all)).sort((x, y) => y.len - x.len).slice(0, st.options - 1);
      const pt = async (a) => p.evaluate((cell) => { const svg = document.querySelector('#board'); const m = svg.getScreenCTM(); const P = svg.createSVGPoint(); P.x = cell[0]; P.y = cell[1]; const s = P.matrixTransform(m); return [s.x * 1080 / 405, s.y * 1920 / 720]; }, a.cells.at(-1));
      events.push({ t: now(), kind: 'options', free: { id: fr.id, at: await pt(fr) }, blocked: await Promise.all(bl.map(async a => ({ id: a.id, at: await pt(a) }))) }); continue; }
    if (st.click) { await p.evaluate((sel) => document.querySelector(sel)?.click(), st.click); events.push({ t: now(), kind: st.sound || 'tick', name: st.click }); await p.waitForTimeout((st.after ?? 0.6) * 1000); continue; }
    if (st.tap === 'hinted') {
      const id = await p.evaluate(() => document.querySelector('#arrows g.arrow.hinted')?.id);
      const all = await arrows(); const pick = all.find(a => a.id === id) || all.filter(a => isFree(a, all))[0];
      if (pick) await tapAt(pick, 'pop'); await p.waitForTimeout((st.after ?? 0.6) * 1000); continue;
    }
    if (st.tap) {
      const all = await arrows(); let pick;
      if (st.tap === 'free') pick = all.filter(a => isFree(a, all)).sort((x, y) => y.len - x.len)[0];
      else pick = all.filter(a => !isFree(a, all)).sort((x, y) => y.len - x.len)[st.nth || 0];
      if (pick) await tapAt(pick, st.tap === 'free' ? 'pop' : 'error');
      await p.waitForTimeout((st.after ?? 0.6) * 1000); continue;
    }
    if (st.clear) {
      let g = st.gap ?? 0.4; let guard = 0;
      let lastId = null, same = 0; while (guard++ < 400) { const all = await arrows(); if (!all.length) break; const fr = all.filter(a => isFree(a, all)); if (!fr.length) break;
        if (fr[0].id === lastId && ++same > 2) { console.error('stuck on', lastId); break; } if (fr[0].id !== lastId) same = 0; lastId = fr[0].id; const before = await state(); await tapAt(fr[0], 'pop'); await p.waitForTimeout(g * 1000); if (process.env.DEBUG) console.log(fr[0].id, before, '->', await state()); g = Math.max(st.min ?? 0.12, g * (st.accel ?? 0.95)); }
      events.push({ t: now(), kind: 'cleared' });
      await p.waitForTimeout((st.after ?? 2.0) * 1000); continue;
    }
  }
  await cdp.send('Page.stopScreencast'); await p.waitForTimeout(300);
  // ffconcat with real frame durations, timeline starting at first frame
  const T0 = frames[0].t; const lines = ['ffconcat version 1.0'];
  frames.forEach((f, i) => { const d = i + 1 < frames.length ? frames[i + 1].t - f.t : 0.1; lines.push(`file frames/${f.name}`, `duration ${Math.max(0.001, d).toFixed(4)}`); });
  lines.push(`file frames/${frames.at(-1).name}`);
  fs.writeFileSync(path.join(out, 'frames.txt'), lines.join('\n') + '\n');
  const shift = T0 - t0; // screencast clock vs ours (approx: both wall clock seconds)
  fs.writeFileSync(path.join(out, 'events.json'), JSON.stringify(events.map(e => ({ ...e, t: +(e.t - (T0 - t0)).toFixed(3) })), null, 1));
  console.log(JSON.stringify({ frames: frames.length, dur: +(frames.at(-1).t - T0).toFixed(2), events: events.length }));
  await b.close();
})();
