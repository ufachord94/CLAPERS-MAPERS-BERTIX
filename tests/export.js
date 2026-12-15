// Exporta dist/CANSAT-50.pdf (una pàgina per pantalla, vectorial) i el vídeo/GIF de la demo de telemetria SIMULADA.
// Ús: servidor a :5050 (npm run serve:py) i després: node tests/export.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const BASE = process.env.BASE || 'http://localhost:5050/';
const OUT = path.join(__dirname, '..', 'dist');
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch();
  // 1 · PDF
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto(BASE + 'index.html?mode=print');
  await p.waitForSelector('html[data-ready="1"]');
  await p.waitForTimeout(800);
  await p.pdf({ path: path.join(OUT, 'CANSAT-50.pdf'), width: '1920px', height: '1080px', printBackground: true, preferCSSPageSize: true });
  const pdf = fs.readFileSync(path.join(OUT, 'CANSAT-50.pdf'), 'latin1');
  console.log('PDF pàgines:', (pdf.match(/\/Type\s*\/Page[^s]/g) || []).length);
  // 2 · Vídeo de la demo (gravació SIMULADA, no dades reals)
  const ctx = await b.newContext({ viewport: { width: 1920, height: 1080 }, recordVideo: { dir: OUT, size: { width: 1280, height: 720 } } });
  const v = await ctx.newPage();
  await v.goto(BASE + 'index.html#11');
  await v.waitForSelector('html[data-ready="1"]');
  await v.click('#tm-replay');
  await v.waitForTimeout(Number(process.env.SECS || 45) * 1000);
  const tmp = await v.video().path();
  await ctx.close();
  const webm = path.join(OUT, 'demo-telemetria-SIMULADA.webm');
  fs.renameSync(tmp, webm);
  try {
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', webm, '-vf', 'fps=5,scale=800:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=32[p];[b][p]paletteuse=dither=none', path.join(OUT, 'demo-telemetria-SIMULADA.gif')]);
    console.log('GIF fet');
  } catch (e) { console.log('ffmpeg no disponible: només WEBM'); }
  console.log('Vídeo:', webm);
  await b.close();
})();
