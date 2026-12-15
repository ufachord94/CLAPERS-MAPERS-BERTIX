/* CANSAT-50 · Simulador orbital: Terra i òrbita a escala, v, T, voltes/dia i finestra recalculats en viu.
   Fórmules del TR (2.2.3 i 4.1.2). Constants de data/dades.json. */
(function () {
  'use strict';
  const { val, fmt } = window.CANSAT;
  const $ = (id) => document.getElementById(id);
  const G = val('G'), M = val('M_terra'), R = val('R_terra') * 1e3, GM = G * M;
  const H_MIN = 200, H_MAX = 36000, SPAN = Math.log(H_MAX / H_MIN);
  const H_MIS = val('altitud');
  const REFS = [
    { h: val('ref_iss'), label: 'ISS*', cls: '' },
    { h: H_MIS, label: 'TR', cls: 'mis' },
    { h: val('ref_gps'), label: 'GPS', cls: '' },
    { h: val('ref_geo'), label: 'GEO', cls: '' },
  ];
  const TIME_SCALE = val('periode') / 8;   // 1 volta de la missió = 8 s a pantalla
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const range = $('orb-range'), cv = $('orb-canvas');
  let h = H_MIS, theta = -Math.PI / 2, last = 0, running = false;

  const toX = (hk) => Math.round(Math.log(hk / H_MIN) / SPAN * 1000);
  const toH = (x) => H_MIN * Math.exp(x / 1000 * SPAN);

  function physics(hk) {
    const r = R + hk * 1e3;
    const v = Math.sqrt(GM / r);
    const T = 2 * Math.PI * Math.sqrt(r ** 3 / GM);
    const n = 86400 / T;
    const w = 2 * Math.PI / T;
    const eps = 10 * Math.PI / 180;
    const lam = Math.acos(R * Math.cos(eps) / r) - eps;
    return { r, v, T, n, win: 2 * lam / w };
  }
  function dur(s) {
    s = Math.round(s);
    if (s < 3600) return `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s`;
    return `${Math.floor(s / 3600)} h ${String(Math.floor(s % 3600 / 60)).padStart(2, '0')} min`;
  }

  function update(hk, exact) {
    h = hk;
    const p = physics(h);
    $('orb-h').innerHTML = fmt(h, exact ? 1 : (h < 1000 ? 0 : 0)) + '<u>km</u>';
    $('orb-v').innerHTML = fmt(p.v, 0) + '<u>m/s</u>';
    $('orb-T').innerHTML = fmt(p.T, 0) + '<u>s · ' + (p.T < 3 * 3600 ? fmt(p.T / 60, 1) + ' min' : dur(p.T)) + '</u>';
    $('orb-n').innerHTML = fmt(p.n, 2);
    $('orb-w').innerHTML = h > 35000 ? 'fix al cel<u>GEO</u>' : dur(p.win);
    draw();
  }

  // ---------- Dibuix ----------
  function draw() {
    const dpr = Math.max(2, devicePixelRatio || 1);
    const W = cv.clientWidth, H = cv.clientHeight;
    if (!W) return;
    if (cv.width !== W * dpr) { cv.width = W * dpr; cv.height = H * dpr; }
    const g = cv.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2;
    const r = R + h * 1e3;
    const k = (Math.min(W, H) / 2 - 70) / r;           // px per metre: l'òrbita sempre hi cap
    const Rp = R * k, rp = r * k;

    // Anells de referència visibles
    g.font = '400 18px "JetBrains Mono"'; g.textAlign = 'left'; g.textBaseline = 'middle';
    REFS.forEach(ref => {
      if (ref.cls === 'mis' && Math.abs(ref.h - h) < 1) return;
      const rr = (R + ref.h * 1e3) * k;
      if (rr > Math.min(W, H) / 2 - 10 || Math.abs(rr - rp) < 6) return;
      g.strokeStyle = ref.cls === 'mis' ? 'rgba(255,106,19,.45)' : 'rgba(166,174,187,.35)';
      g.setLineDash([3, 7]); g.lineWidth = 1.2;
      g.beginPath(); g.arc(cx, cy, rr, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
      g.fillStyle = ref.cls === 'mis' ? '#FF6A13' : '#A6AEBB';
      g.fillText(ref.label, cx + rr * Math.cos(-0.78) + 8, cy + rr * Math.sin(-0.78) - 10);
    });

    // Terra
    // Atmosfera i Terra (foto Blue Marble de la NASA)
    const halo = g.createRadialGradient(cx, cy, Rp * .92, cx, cy, Rp * 1.18);
    halo.addColorStop(0, 'rgba(110,170,255,.45)'); halo.addColorStop(1, 'rgba(110,170,255,0)');
    g.fillStyle = halo; g.beginPath(); g.arc(cx, cy, Rp * 1.18, 0, Math.PI * 2); g.fill();
    const img = document.getElementById('img-earth');
    if (img && img.complete && img.naturalWidth) { g.save(); g.beginPath(); g.arc(cx, cy, Rp, 0, Math.PI * 2); g.clip(); const e = Rp * 1.075; g.drawImage(img, cx - e, cy - e, 2 * e, 2 * e); g.restore(); }
    else { g.fillStyle = '#1B2A44'; g.beginPath(); g.arc(cx, cy, Rp, 0, Math.PI * 2); g.fill(); }
    if (Rp > 30) { g.font = '500 18px "JetBrains Mono"'; const t = 'Terra · R = ' + fmt(R / 1e3, 0) + ' km', tw = g.measureText(t).width;
      g.fillStyle = 'rgba(5,7,13,.72)'; g.fillRect(cx - tw / 2 - 10, cy - 15, tw + 20, 30); g.fillStyle = '#EEECE6'; g.textAlign = 'center'; g.fillText(t, cx, cy); }

    // Òrbita actual
    g.strokeStyle = '#FF6A13'; g.lineWidth = 2.5;
    g.beginPath(); g.arc(cx, cy, rp, 0, Math.PI * 2); g.stroke();

    // Satèl·lit + vector velocitat (tangent, longitud ∝ v)
    const sx = cx + rp * Math.cos(theta), sy = cy + rp * Math.sin(theta);
    const p = physics(h);
    const L = p.v / 7800 * 150;
    const tx = -Math.sin(theta), ty = Math.cos(theta);   // sentit antihorari visual
    const ex = sx - tx * L, ey = sy - ty * L;
    g.strokeStyle = '#E8E6E1'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex, ey); g.stroke();
    const a = Math.atan2(ey - sy, ex - sx);
    g.fillStyle = '#E8E6E1'; g.beginPath();
    g.moveTo(ex, ey); g.lineTo(ex - 16 * Math.cos(a - .4), ey - 16 * Math.sin(a - .4)); g.lineTo(ex - 16 * Math.cos(a + .4), ey - 16 * Math.sin(a + .4)); g.closePath(); g.fill();
    g.font = '500 22px "JetBrains Mono"'; g.textAlign = 'center';
    g.fillText('v', ex - tx * 18 + Math.cos(theta) * 18, ey - ty * 18 + Math.sin(theta) * 18);
    g.fillStyle = '#FF6A13'; g.beginPath(); g.arc(sx, sy, 9, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#0B0E14'; g.lineWidth = 3; g.stroke();

    // Barra d'escala
    const nice = [100, 200, 500, 1000, 2000, 5000, 10000, 20000].find(km => km * 1e3 * k > 80) || 20000;
    const bl = nice * 1e3 * k;
    g.strokeStyle = '#A6AEBB'; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(16, H - 22); g.lineTo(16 + bl, H - 22); g.moveTo(16, H - 28); g.lineTo(16, H - 16); g.moveTo(16 + bl, H - 28); g.lineTo(16 + bl, H - 16); g.stroke();
    g.fillStyle = '#A6AEBB'; g.font = '400 18px "JetBrains Mono"'; g.textAlign = 'left';
    g.fillText(fmt(nice, 0) + ' km', 24 + bl, H - 22);
  }

  // ---------- Animació (només quan la pantalla és visible) ----------
  function loop(t) {
    if (!running) return;
    const dt = last ? (t - last) / 1000 : 0; last = t;
    if (!reduce) { theta -= dt * TIME_SCALE * 2 * Math.PI / physics(h).T; draw(); }
    requestAnimationFrame(loop);
  }
  window.CANSAT.onSlide((s) => {
    const on = s.classList.contains('s13');
    if (on && !running) { running = true; last = 0; requestAnimationFrame(loop); requestAnimationFrame(draw); }
    if (!on && window.CANSAT.mode !== 'lectura') running = false;
  });

  // ---------- Controls ----------
  const ticks = $('orb-ticks');
  REFS.forEach(ref => {
    const sp = document.createElement('span');
    sp.className = ref.cls; sp.style.left = (toX(ref.h) / 10) + '%';
    sp.textContent = ref.label;
    ticks.appendChild(sp);
  });
  range.addEventListener('input', () => update(toH(+range.value), false));
  $('orb-mission').addEventListener('click', () => { range.value = toX(H_MIS); update(H_MIS, true); });
  addEventListener('keydown', (ev) => {
    if (!window.CANSAT.current()?.classList.contains('s13') || ev.target === range) return;
    if (ev.key === 'ArrowUp' || ev.key === 'ArrowDown') {
      range.value = Math.max(0, Math.min(1000, +range.value + (ev.key === 'ArrowUp' ? 10 : -10)));
      update(toH(+range.value), false); ev.preventDefault();
    }
  });
  range.value = toX(H_MIS);
  update(H_MIS, true);
  window.CANSAT_ORB = { physics, update };
})();
