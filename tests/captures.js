// Captures 1920×1080 de totes les pantalles (estat final) + comprovacions:
// sense xarxa externa, consola neta, sense desbordaments, contrast, valors del simulador.
// Ús: node tests/captures.js [base-url]      (servidor a localhost:5050)   DSF=2 per a captures nítides
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = process.argv[2] || 'http://localhost:5050/index.html';
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;
(async () => {
  fs.mkdirSync('captures', { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: Number(process.env.DSF || 1) });
  const errors = [], external = [];
  page.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !m.text().includes('404') && !/GL Driver Message|GPU stall|WebGL/.test(m.text())) errors.push(`${m.type()}: ${m.text()}`); });
  page.on('response', r => { if (r.status() >= 400 && !r.url().endsWith('telemetria_gravada.csv')) errors.push(`${r.status()} ${r.url()}`); });
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  await page.route('**/*', r => { const u = r.request().url(); if (!u.startsWith('http://localhost')) { external.push(u); return r.abort(); } r.continue(); });
  await page.emulateMedia({ reducedMotion: 'reduce' });   // estat final immediat per a les captures

  await page.goto(BASE + '#1'); await page.waitForFunction(() => document.documentElement.dataset.ready === '1');
  const refs = await page.evaluate(() => [...CANSAT.slides.map(s => s.dataset.n), ...CANSAT.annex.map(s => 'A' + s.dataset.a)]);
  const report = [];
  for (const ref of refs) {
    if (ONLY && !ONLY.includes(ref)) continue;
    await page.evaluate((r) => CANSAT.goTo(r.startsWith('A') ? { a: +r.slice(1), step: 'all' } : { n: +r, step: 'all' }), ref);
    if (ref === '11') {
      await page.evaluate(() => {
        document.getElementById('tm-replay').click();
      });
      await page.waitForTimeout(300);
      await page.evaluate(() => {
        for (let i = 0; i < 99; i++) clearInterval(i);
        const lines = window.TELEMETRIA_SIMULAT.split('\n').filter(Boolean);
        window.CANSAT_TM.buf.length = 0;
        for (let i = 0; i < 152; i++) window.CANSAT_TM.onLine(lines[i]);
      });
    }
    if (ref === '16') await page.evaluate(() => { const s = CANSAT.current(); s.classList.add('show-extra'); });
    await page.waitForTimeout(ref === '13' || ref === '4' ? 500 : 250);
    const issues = await page.evaluate(() => {
      const s = CANSAT.current(), out = [], st = document.getElementById('stage').getBoundingClientRect();
      const lum = (c) => { const m = c.match(/[\d.]+/g); if (!m) return null; const [r, g, b] = m.slice(0, 3).map(x => { x = x / 255; return x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return { L: .2126 * r + .7152 * g + .0722 * b, a: m[3] == null ? 1 : +m[3] }; };
      // Fons real: puja pels pares que contenen visualment l'element; si troba un degradat, no es pot mesurar (null)
      const bgOf = (el) => { const r0 = el.getBoundingClientRect(), cx = r0.left + r0.width / 2, cy = r0.top + r0.height / 2;
        let e = el; while (e) { const cs = getComputedStyle(e), r = e.getBoundingClientRect();
          const inside = cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom;
          if (inside || e.classList.contains('slide')) { if (cs.backgroundImage !== 'none' && !e.classList.contains('grid-bg') && !e.classList.contains('slide') && !e.classList.contains('stage')) return null; const l = lum(cs.backgroundColor); if (l && l.a > .9) return l.L; }
          e = e.parentElement; } return lum(getComputedStyle(document.getElementById('stage')).backgroundColor).L; };
      s.querySelectorAll('h1,h2,p,li,dd,dt,b,span,td,th,figcaption,blockquote,button,pre').forEach(el => {
        if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') return;
        const cs = getComputedStyle(el);
        if (cs.visibility === 'hidden' || +cs.opacity === 0) return;
        const r = el.getBoundingClientRect();
        if (r.width === 0) return;
        if (r.right > st.right + 1 || r.bottom > st.bottom + 1 || r.left < st.left - 1) out.push('fora de pantalla: ' + (el.id || el.className || el.tagName) + ' «' + el.textContent.slice(0, 30) + '»');
        if (el.scrollWidth > el.clientWidth + 2 && cs.overflow === 'visible' && el.clientWidth > 0 && !['inline'].includes(cs.display)) out.push('desborda: ' + (el.className || el.tagName) + ' «' + el.textContent.slice(0, 30) + '»');
        // contrast de text propi (no imatges)
        const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.replace(/[\u200b\s]/g, ''));
        if (own) { const f = lum(cs.color), b = bgOf(el); if (f && b != null) { const cr = (Math.max(f.L, b) + .05) / (Math.min(f.L, b) + .05); if (cr < 4.5 && !(parseFloat(cs.fontSize) >= 24 && cr >= 3)) out.push(`contrast ${cr.toFixed(2)}: «${el.textContent.trim().slice(0, 30)}»`); } }
        const fs = parseFloat(cs.fontSize);
        if (own && fs < 14 && !el.closest('.annex-badge')) out.push(`text petit ${fs}px: «${el.textContent.trim().slice(0, 30)}»`);
      });
      // Sobreposicions entre blocs de text principals
      return [...new Set(out)];
    });
    const f = `captures/${/^A/.test(ref) ? 'annex-' + ref : 'pantalla-' + ref.padStart(2, '0')}.png`;
    await page.screenshot({ path: f });
    report.push({ ref, issues });
    console.log(ref.padStart(3), issues.length ? '⚠ ' + issues.join(' | ') : 'ok');
  }
  // Simulador a l'altitud de la missió
  await page.evaluate(() => CANSAT.goTo({ n: 13 }));
  await page.click('#orb-mission');
  const sim = await page.evaluate(() => ['orb-h', 'orb-v', 'orb-T', 'orb-n', 'orb-w'].map(id => document.getElementById(id).textContent));
  const simOK = sim[1].startsWith('7.574') && sim[2].startsWith('5.760');
  console.log('Simulador:', sim.join(' · '), simOK ? '→ OK (7.574 m/s, 5.760 s)' : '→ FALLA');
  // Titulars seguits
  const heads = await page.evaluate(() => CANSAT.slides.map(s => s.dataset.n + '. ' + s.querySelector('.headline').textContent.replace(/\s+/g, ' ').trim()));
  fs.writeFileSync('captures/titulars.txt', heads.join('\n') + '\n');
  console.log('Peticions externes:', external.length ? external : 'cap');
  console.log('Consola:', errors.length ? errors : 'neta');
  await browser.close();
  const bad = report.filter(r => r.issues.length).length;
  process.exit(simOK && !errors.length && !external.length && !bad ? 0 : 1);
})();
