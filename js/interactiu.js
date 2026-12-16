/* CANSAT-50 · Interactius de les pantalles 5 i 6.
   05: la llauna i l'ISS a la mateixa òrbita (control d'altitud) → mateixa velocitat.
   06: bola taronja arrossegable sobre la franja a escala + taula r · h · v · T.
   Totes les constants surten de data/dades.json (G, M_terra, R_terra, altitud, ref_geo, massa_vol, iss_massa). */
(function () {
  'use strict';
  const { val, fmt, onSlide, mode } = window.CANSAT;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || mode === 'print';
  const GM = val('G') * val('M_terra'), RT = val('R_terra');
  const phys = (hKm) => { const r = (RT + hKm) * 1e3; return { v: Math.sqrt(GM / r), T: 2 * Math.PI * Math.sqrt(r * r * r / GM) }; };
  const tTxt = (T, hKm) => { if (hKm === val('altitud')) return `${fmt(val('periode_min'))} min`; if (hKm === val('ref_geo')) return val('geo_T_text'); const m = T / 60; if (m < 120) return `${fmt(m, m < 100 ? 1 : 0)} min`; const h = Math.floor(m / 60); return `${h} h ${String(Math.round(m - h * 60)).padStart(2, '0')} min`; };
  const isActive = (cls) => window.CANSAT.current()?.classList.contains(cls);
  const earth = document.getElementById('img-earth');

  // ================= 05 · Dos satèl·lits, una sola velocitat =================
  const cv = document.getElementById('s05-c');
  if (cv) {
    const range = document.getElementById('s05-range'), oH = document.getElementById('s05-h'), oV = document.getElementById('s05-v');
    const CW = 600, CH = 470, g = cv.getContext('2d');
    cv.width = CW * 2; cv.height = CH * 2; g.scale(2, 2);
    const cx = CW / 2, cy = CH / 2, Rp = 150, SEP = 0.85;
    const mCan = val('massa_vol_kg'), mIss = val('iss_massa');
    let h = val('altitud'), theta = -Math.PI / 2, running = false, last = 0;

    function sat(x, y, a, kind) {
      g.save(); g.translate(x, y); g.rotate(a);
      if (kind === 'iss') {
        g.fillStyle = '#EEECE6'; g.fillRect(-17, -1.5, 34, 3);                 // biga
        g.fillStyle = '#8FB4E8'; [-17, -11, 7, 13].forEach(px => g.fillRect(px, -9, 4, 18));   // panells
        g.fillStyle = '#EEECE6'; g.fillRect(-4, -4, 8, 8);
      } else {
        g.fillStyle = '#FF6A13'; g.beginPath(); g.roundRect ? g.roundRect(-6, -9, 12, 18, 3) : g.rect(-6, -9, 12, 18); g.fill();
        g.strokeStyle = '#05070D'; g.lineWidth = 1.5; g.stroke();
      }
      g.restore();
    }
    function arrow(x, y, a, L, col) {
      const tx = Math.cos(a), ty = Math.sin(a), ex = x + tx * L, ey = y + ty * L;
      g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(x, y); g.lineTo(ex, ey); g.stroke();
      g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex - 11 * Math.cos(a - .45), ey - 11 * Math.sin(a - .45)); g.lineTo(ex - 11 * Math.cos(a + .45), ey - 11 * Math.sin(a + .45)); g.closePath(); g.fill();
    }
    function label(x, y, txt, sub, col, align) {
      g.textAlign = align; g.font = '600 19px Sora'; g.fillStyle = col;
      g.lineWidth = 5; g.strokeStyle = 'rgba(5,7,13,.85)';
      g.strokeText(txt, x, y); g.fillText(txt, x, y);
      g.font = '400 16px Sora'; g.fillStyle = '#A9B1C0'; g.strokeText(sub, x, y + 21); g.fillText(sub, x, y + 21);
    }
    function draw() {
      g.clearRect(0, 0, CW, CH);
      const rp = Rp * (RT + h) / RT;
      // halo i Terra
      const halo = g.createRadialGradient(cx, cy, Rp * .95, cx, cy, Rp * 1.18);
      halo.addColorStop(0, 'rgba(90,160,255,.35)'); halo.addColorStop(1, 'rgba(90,160,255,0)');
      g.fillStyle = halo; g.beginPath(); g.arc(cx, cy, Rp * 1.18, 0, 7); g.fill();
      g.save(); g.beginPath(); g.arc(cx, cy, Rp, 0, 7); g.clip();
      if (earth && earth.complete && earth.naturalWidth) g.drawImage(earth, cx - Rp * 1.075, cy - Rp * 1.075, Rp * 2.15, Rp * 2.15);
      else { g.fillStyle = '#1B3B6F'; g.fill(); }
      g.restore();
      // òrbita
      g.setLineDash([5, 7]); g.strokeStyle = 'rgba(238,236,230,.4)'; g.lineWidth = 1.5;
      g.beginPath(); g.arc(cx, cy, rp, 0, 7); g.stroke(); g.setLineDash([]);
      // satèl·lits: mateix radi, mateixa velocitat angular
      const v = phys(h).v, L = 22 + v / 8000 * 46;
      [[theta, 'can', '#FF8A3D', 'CANSAT-50', `${fmt(mCan, 3)} kg`], [theta - SEP, 'iss', '#EEECE6', 'ISS', `${fmt(mIss)} kg`]].forEach(([a, kind, col, t, sub]) => {
        const x = cx + rp * Math.cos(a), y = cy + rp * Math.sin(a), tan = a + Math.PI / 2;
        arrow(x, y, tan, L, col);
        sat(x, y, tan, kind);
        const ox = Math.cos(a), oy = Math.sin(a), lx = x + ox * 34, ly = y + oy * 34;
        label(lx, ly + (oy > 0 ? 14 : -6), t, sub, col, ox > .35 ? 'left' : ox < -.35 ? 'right' : 'center');
      });
    }
    function update() {
      const p = phys(h);
      oH.textContent = `${fmt(h, h === val('altitud') ? 1 : 0)} km`;
      oV.textContent = `${fmt(p.v / 1000, 2)} km/s`;
      draw();
    }
    function loop(t) {
      if (!running) return;
      const dt = last ? Math.min(.1, (t - last) / 1000) : 0; last = t;
      theta += dt * 2 * Math.PI / (phys(h).T / 576);     // 96 min → 10 s a l'altura del TR
      draw(); requestAnimationFrame(loop);
    }
    range.value = h;
    range.addEventListener('input', () => { h = +range.value; update(); });
    range.addEventListener('change', () => range.blur());   // les fletxes tornen a passar pantalla
    range.addEventListener('dblclick', () => { h = val('altitud'); range.value = h; update(); });
    addEventListener('keydown', (ev) => {
      if (!isActive('s05') || ev.target === range || (ev.key !== 'ArrowUp' && ev.key !== 'ArrowDown')) return;
      h = Math.max(200, Math.min(2000, Math.round(h) + (ev.key === 'ArrowUp' ? 50 : -50))); range.value = h; update(); ev.preventDefault();
    });
    onSlide((s) => {
      const on = s.classList.contains('s05');
      if (on && !running && !reduce) { running = true; last = 0; requestAnimationFrame(loop); }
      if (!on && mode === 'deck') running = false;
      if (on) update();
    });
    if (earth && !earth.complete) earth.addEventListener('load', update);
    update();
  }

  // ================= 06 · Bola arrossegable + taula de dades =================
  const strip = document.getElementById('s06-strip');
  if (strip) {
    const NS = 'http://www.w3.org/2000/svg';
    const mk = (tag, at, parent, txt) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (txt != null) e.textContent = txt; parent.appendChild(e); return e; };
    const hTR = val('altitud'), hGEO = val('ref_geo'), rG = RT + hGEO;
    const W = 1728, k = (W - 60) / rG, y = 60, xMin = (RT + 160) * k, xMax = W - 8;
    const xTR = (RT + hTR) * k, xGEO = rG * k;
    const geoLab = document.getElementById('s06-geo-lab');
    const hit = mk('rect', { x: RT * k, y: 0, width: W - RT * k, height: 120, fill: 'transparent', style: 'cursor:grab' }, strip);
    const lab = mk('text', { x: 0, y: y - 26, fill: '#FF8A3D', 'font-size': 24, 'font-family': 'Sora', 'font-weight': 600, 'text-anchor': 'start' }, strip);
    const ball = mk('circle', { cx: xTR, cy: y, r: 14, fill: '#FF6A13', stroke: '#05070D', 'stroke-width': 3, style: 'cursor:grab' }, strip);
    const td = (id) => document.getElementById(id);
    const fill = (pfx, hKm) => {
      const p = phys(hKm);
      td(pfx + 'r').textContent = `${fmt(RT + hKm, hKm === hTR ? 1 : 0)} km`;
      td(pfx + 'h').textContent = `${fmt(hKm, hKm === hTR ? 1 : 0)} km`;
      td(pfx + 'v').textContent = `${fmt(p.v / 1000, 2)} km/s`;
      td(pfx + 'T').textContent = tTxt(p.T, hKm);
    };
    function setX(x) {
      x = Math.max(xMin, Math.min(xMax, x));
      let hKm = x / k - RT;
      if (Math.abs(x - xTR) < 8) { x = xTR; hKm = hTR; }          // imant a la missió del TR
      else if (Math.abs(x - xGEO) < 10) { x = xGEO; hKm = hGEO; }  // imant a GEO
      else hKm = Math.round(hKm / 10) * 10;
      ball.setAttribute('cx', x);
      const T = tTxt(phys(hKm).T, hKm);
      lab.textContent = `${fmt(hKm, hKm === hTR ? 1 : 0)} km · ${T}`;
      const right = x > W - 420;
      lab.setAttribute('x', right ? x - 22 : x + 22); lab.setAttribute('text-anchor', right ? 'end' : 'start');
      if (geoLab) geoLab.style.opacity = x > W - 560 && x < xGEO - 2 ? 0 : 1;
      fill('s06-', hKm);
    }
    const toSvgX = (ev) => { const pt = strip.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; return pt.matrixTransform(strip.getScreenCTM().inverse()).x; };
    let drag = false;
    const down = (ev) => { drag = true; strip.setPointerCapture?.(ev.pointerId); setX(toSvgX(ev)); ev.preventDefault(); ev.stopPropagation(); };
    hit.addEventListener('pointerdown', down); ball.addEventListener('pointerdown', down);
    strip.addEventListener('pointermove', (ev) => { if (drag) setX(toSvgX(ev)); });
    strip.addEventListener('pointerup', () => { drag = false; });
    strip.addEventListener('pointercancel', () => { drag = false; });
    strip.addEventListener('click', (ev) => ev.stopPropagation());   // no avançar de pantalla en clicar la franja
    strip.addEventListener('dblclick', () => setX(xTR));
    addEventListener('keydown', (ev) => {
      if (!isActive('s06') || (ev.key !== 'ArrowUp' && ev.key !== 'ArrowDown')) return;
      setX(+ball.getAttribute('cx') + (ev.key === 'ArrowUp' ? 40 : -40)); ev.preventDefault();
    });
    // fila fixa de referència (missió del TR)
    const p0 = phys(hTR);
    td('s06-r0').textContent = `${fmt(RT + hTR, 1)} km`; td('s06-h0').textContent = `${fmt(hTR, 1)} km`;
    td('s06-v0').textContent = `${fmt(p0.v / 1000, 2)} km/s`; td('s06-T0').textContent = `${fmt(val('periode_min'))} min`;
    setX(xTR);
  }
})();
