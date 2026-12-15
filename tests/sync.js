// Comprova que la vista d'orador (speaker.html) i la presentació es mantenen sincronitzades via BroadcastChannel.
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:5050/';
(async () => {
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 1920, height: 1080 } });
  const deck = await ctx.newPage(), sp = await ctx.newPage(), errs = [];
  for (const p of [deck, sp]) { p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && !/404/.test(m.text()) && errs.push(m.text())); }
  await deck.goto(BASE + 'index.html#1'); await deck.waitForSelector('html[data-ready="1"]');
  await sp.goto(BASE + 'speaker.html'); await sp.waitForTimeout(1500);
  const cur = () => deck.evaluate(() => { const c = window.CANSAT.current(); return c.dataset.a ? 'A' + c.dataset.a : c.dataset.n + '·pas' + (c.dataset.step || 0); });
  const res = [];
  await deck.keyboard.press('ArrowRight'); for (let i = 0; i < 12; i++) await deck.keyboard.press('ArrowRight');
  await sp.waitForTimeout(400);
  res.push(['deck→speaker', await cur(), await sp.evaluate(() => document.body.innerText.slice(0, 120).replace(/\s+/g, ' '))]);
  await sp.keyboard.press('ArrowRight'); await sp.waitForTimeout(400); res.push(['speaker → deck (→)', await cur()]);
  await sp.keyboard.press('a'); await sp.waitForTimeout(400); res.push(['speaker A → annex', await cur()]);
  console.log(res, 'errors', errs); await b.close();
})();
