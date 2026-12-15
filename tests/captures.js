// Captures 1920×1080 + comprovacions: sense xarxa externa, consola neta, sense desbordaments, valors del simulador.
// Ús: node tests/captures.js [url]   (servidor a localhost:5050)
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://localhost:5050/index.html';
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: Number(process.env.DSF || 1) });
  const errors = [], external = [];
  page.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !m.text().includes('404')) errors.push(`${m.type()}: ${m.text()}`); });
  page.on('response', r => { if (r.status() >= 400 && !r.url().endsWith('telemetria_gravada.csv')) errors.push(`${r.status()} ${r.url()}`); });
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  await page.route('**/*', r => { const u = r.request().url(); if (!u.startsWith('http://localhost')) { external.push(u); return r.abort(); } r.continue(); });

  const shots = [];
  for (const n of [1, 11, 13]) {
    await page.goto(`${BASE}#${n}`); await page.waitForTimeout(1800);
    if (n === 11) {
      await page.click('#tm-replay'); await page.waitForTimeout(300);
      await page.evaluate(() => {
        const lines = window.TELEMETRIA_SIMULAT.split('\n').filter(Boolean);
        window.CANSAT_TM.buf.length = 0;
        for (let i = 0; i < 152; i++) window.CANSAT_TM.onLine(lines[i]);
      });
      await page.evaluate(() => { for (let i = 0; i < 99; i++) clearInterval(i); }); // congela la reproducció
    }
    // Desbordaments: elements de text que surten de la seva caixa o de l'escenari
    const over = await page.evaluate(() => {
      const s = document.querySelector('.slide.is-active'); const out = [];
      s.querySelectorAll('h1,h2,p,dd,dt,b,span,div,button').forEach(el => {
        if (!el.offsetParent) return;
        if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflow !== 'hidden' && el.clientWidth > 0) out.push(el.className || el.tagName);
        const r = el.getBoundingClientRect(), st = document.getElementById('stage').getBoundingClientRect();
        if (r.right > st.right + 1 || r.bottom > st.bottom + 1) out.push('fora: ' + (el.id || el.className || el.tagName));
      });
      return out;
    });
    const f = `captures/mostra-${String(n).padStart(2, '0')}.png`;
    await page.screenshot({ path: f }); shots.push(f);
    console.log(`#${n}`, over.length ? 'DESBORDA: ' + [...new Set(over)].join(', ') : 'sense desbordaments');
  }
  // Simulador: valors a l'altitud de la missió
  await page.goto(`${BASE}#13`); await page.waitForTimeout(800);
  await page.click('#orb-mission');
  const sim = await page.evaluate(() => ({ h: document.getElementById('orb-h').textContent, v: document.getElementById('orb-v').textContent, T: document.getElementById('orb-T').textContent, n: document.getElementById('orb-n').textContent, w: document.getElementById('orb-w').textContent }));
  console.log('Simulador a la missió:', JSON.stringify(sim));
  const ok = sim.v.startsWith('7.574') && sim.T.startsWith('5.760');
  console.log(ok ? 'OK: 7.574 m/s i 5.760 s' : 'FALLA: valors del simulador');
  console.log('Peticions externes:', external.length ? external : 'cap');
  console.log('Consola:', errors.length ? errors : 'neta');
  await browser.close();
  process.exit(ok && !errors.length && !external.length ? 0 : 1);
})();
