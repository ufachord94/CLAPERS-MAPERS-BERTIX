/* CANSAT-50 · Telemetria: Web Serial (115.200 baud) + pla B (gravació CSV a 2 Hz). */
(function () {
  'use strict';
  const { val, fmt } = window.CANSAT;
  const $ = (id) => document.getElementById(id);
  const BAUD = val('baud');
  const PERIOD = val('periode_mostra');
  const WINDOW_S = 60;

  // Columnes per defecte (capçalera de l'annex B); es reassignen si arriba la capçalera.
  let col = { t: 0, temp: 1, pres: 2, lux: 11 };
  const buf = [];                 // {t, temp, pres, lux}
  let mode = 'idle', replayTimer = null, port = null, reader = null;

  const series = [
    { key: 'temp', el: $('tm-temp'), cv: $('tm-c-temp'), unit: '°C', d: 1 },
    { key: 'pres', el: $('tm-pres'), cv: $('tm-c-pres'), unit: 'hPa', d: 1 },
    { key: 'lux', el: $('tm-lux'), cv: $('tm-c-lux'), unit: 'lux', d: 0 },
  ];

  function status(state, text) {
    const s = $('tm-status'); s.dataset.state = state; s.querySelector('span').textContent = text;
  }

  // ---------- Parser de línies ----------
  function onLine(line) {
    line = line.trim();
    if (!line) return;
    if (line.startsWith('ERROR')) { status('error', line.replace(/^ERROR:\s*/, '')); showRaw(line); return; }
    const f = line.split(',');
    if (f[0] === 'Temps_ms') {
      const idx = (n) => f.indexOf(n);
      col = { t: idx('Temps_ms'), temp: idx('Temp_C'), pres: idx('Pressio_hPa'), lux: idx('Llum_lux') };
      return;
    }
    const n = f.map(Number);
    if (f.length < 12 || n.some(Number.isNaN)) return;
    const s = { t: n[col.t] / 1000, temp: n[col.temp], pres: n[col.pres], lux: n[col.lux] };
    if (buf.length && s.t < buf[buf.length - 1].t) buf.length = 0;   // la placa s'ha reiniciat
    buf.push(s);
    while (buf.length && s.t - buf[0].t > WINDOW_S) buf.shift();
    showRaw(line);
    render();
  }
  function showRaw(line) {
    // Mostra la trama sense les columnes de l'MPU6050 (5-10)
    const f = line.split(',');
    const shown = f.length >= 12 ? [...f.slice(0, 5), '·'.repeat(3), f[11]].join(',') : line;
    $('tm-raw').innerHTML = '<b>Última trama</b> · ' + shown.replace(/</g, '&lt;');
  }

  // ---------- Dibuix ----------
  function render() {
    const last = buf[buf.length - 1];
    series.forEach(s => {
      if (last) s.el.innerHTML = fmt(last[s.key], s.d) + `<u>${s.unit}</u>`;
      spark(s);
    });
  }
  function spark(s) {
    const cv = s.cv, dpr = Math.max(2, devicePixelRatio || 1);
    const W = cv.clientWidth, H = cv.clientHeight;
    if (!W) return;
    if (cv.width !== W * dpr) { cv.width = W * dpr; cv.height = H * dpr; }
    const g = cv.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    const padL = 120, padR = 16, padT = 14, padB = 30;
    const x0 = padL, x1 = W - padR, y0 = padT, y1 = H - padB;
    // Eix de temps
    g.strokeStyle = '#232A36'; g.lineWidth = 1;
    g.beginPath(); g.moveTo(x0, y1 + .5); g.lineTo(x1, y1 + .5); g.stroke();
    g.font = '400 18px "JetBrains Mono"'; g.fillStyle = '#A6AEBB'; g.textBaseline = 'top';
    g.textAlign = 'left'; g.fillText('-60 s', x0, y1 + 6);
    g.textAlign = 'right'; g.fillText('ara', x1, y1 + 6);
    if (buf.length < 2) return;
    const tN = buf[buf.length - 1].t, tA = tN - WINDOW_S;
    let lo = Infinity, hi = -Infinity;
    buf.forEach(p => { lo = Math.min(lo, p[s.key]); hi = Math.max(hi, p[s.key]); });
    const minSpan = { temp: 1, pres: 1, lux: 20 }[s.key];
    if (hi - lo < minSpan) { const m = (hi + lo) / 2; lo = m - minSpan / 2; hi = m + minSpan / 2; }
    const X = (t) => x0 + (t - tA) / WINDOW_S * (x1 - x0);
    const Y = (v) => y1 - (v - lo) / (hi - lo) * (y1 - y0);
    // Etiquetes directes de mínim i màxim (sense llegenda)
    g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillStyle = '#A6AEBB';
    g.fillText(fmt(hi, s.d), x0 - 16, y0 + 2); g.fillText(fmt(lo, s.d), x0 - 16, y1 - 2);
    g.strokeStyle = '#1A202B'; g.setLineDash([2, 6]);
    [y0, y1].forEach(y => { g.beginPath(); g.moveTo(x0, y + .5); g.lineTo(x1, y + .5); g.stroke(); });
    g.setLineDash([]);
    // Línia
    g.strokeStyle = '#E8E6E1'; g.lineWidth = 2.5; g.lineJoin = 'round';
    g.beginPath();
    buf.forEach((p, i) => { const x = X(p.t), y = Y(p[s.key]); i ? g.lineTo(x, y) : g.moveTo(x, y); });
    g.stroke();
    // Punt actual en accent
    const L = buf[buf.length - 1];
    g.fillStyle = '#FF6A13'; g.beginPath(); g.arc(X(L.t), Y(L[s.key]), 7, 0, Math.PI * 2); g.fill();
  }

  // ---------- Web Serial ----------
  async function connect() {
    stopReplay();
    if (!('serial' in navigator)) { status('error', 'Aquest navegador no té Web Serial: usa Chrome o Edge'); return; }
    try {
      port = await navigator.serial.requestPort();
      await port.open({ baudRate: BAUD });
      buf.length = 0; mode = 'live';
      status('live', 'En directe · ESP32');
      const dec = new TextDecoderStream();
      port.readable.pipeTo(dec.writable).catch(() => {});
      reader = dec.readable.getReader();
      let pending = '';
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        pending += value;
        const lines = pending.split(/\r?\n/);
        pending = lines.pop();
        lines.forEach(onLine);
      }
    } catch (e) {
      if (e.name === 'NotFoundError') status('idle', 'Cap port triat');
      else status('error', 'Connexió perduda: passa al pla B');
      console.warn('[serial]', e);
    } finally {
      if (mode === 'live') mode = 'idle';
    }
  }
  navigator.serial?.addEventListener('disconnect', () => status('error', 'Cable desconnectat: passa al pla B'));

  // ---------- Pla B: gravació ----------
  async function loadRecording() {
    for (const [url, sim] of [['data/telemetria_gravada.csv', false], ['data/telemetria_SIMULAT.csv', true]]) {
      try { const r = await fetch(url, { cache: 'no-store' }); if (r.ok) return { text: await r.text(), sim }; } catch (_) { /* file:// */ }
    }
    if (window.TELEMETRIA_SIMULAT) return { text: window.TELEMETRIA_SIMULAT, sim: true };
    return null;
  }
  async function replay() {
    if (reader) { try { await reader.cancel(); } catch (_) {} reader = null; }
    stopReplay();
    const rec = await loadRecording();
    if (!rec) { status('error', 'No hi ha cap gravació a /data'); return; }
    $('tm-simulat').hidden = !rec.sim;
    const lines = rec.text.split(/\r?\n/).filter(Boolean);
    buf.length = 0; mode = 'replay';
    status('replay', rec.sim ? 'Gravació simulada · 2 Hz' : 'Gravació · 2 Hz');
    let i = 0;
    const tick = () => {
      if (i >= lines.length) { i = 0; buf.length = 0; }
      onLine(lines[i++]);
      if (lines[i - 1].startsWith('Temps_ms')) onLine(lines[i++]);
    };
    tick();
    replayTimer = setInterval(tick, PERIOD);
  }
  function stopReplay() { clearInterval(replayTimer); replayTimer = null; }

  $('tm-connect').addEventListener('click', connect);
  $('tm-replay').addEventListener('click', replay);
  if (!('serial' in navigator)) $('tm-connect').title = 'Web Serial només funciona a Chrome o Edge, amb localhost o https';

  // Redibuixa en entrar a la pantalla (els canvas tenen mida només quan són visibles)
  window.CANSAT.onSlide((s, why) => {
    if (!s.classList.contains('s11')) return;
    requestAnimationFrame(render);
    if (why === 'lectura' && mode === 'idle') replay();     // a la versió per llegir, reprodueix la gravació sola
  });
  // PDF (mode print): mostra l'estat als 76 s de la gravació SIMULADA, marcada com a tal
  if (window.CANSAT.mode === 'print' && window.TELEMETRIA_SIMULAT) {
    window.TELEMETRIA_SIMULAT.split(/\r?\n/).filter(Boolean).slice(0, 153).forEach(onLine);
    $('tm-simulat').hidden = false; status('replay', 'Gravació simulada · 2 Hz');
    requestAnimationFrame(render);
  }
  // Exposat per a les proves amb Playwright
  window.CANSAT_TM = { onLine, render, replay, buf };
})();
