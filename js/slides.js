/* CANSAT-50 · gràfics i animacions de les pantalles 4, 6, 9, 10, 12, 14, 15 i 16.
   Totes les xifres surten de data/dades.json via CANSAT.val. Regles de dataviz: etiquetes directes, un sol accent. */
(function () {
  'use strict';
  const { val, fmt, onSlide } = window.CANSAT;
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || window.CANSAT.mode === 'print';
  const $ = (s, r = document) => r.querySelector(s);
  function el(tag, attrs = {}, parent, text) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  const INK = '#EEECE6', INK2 = '#A9B1C0', RULE = 'rgba(238,236,230,.22)', ACC = '#FF6A13', ACC_T = '#FF8A3D', KO = '#FF7A7A', BAR = '#8A94A8', PEND = '#FFD84D';
  const dur = (s) => { s = Math.round(s); return `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s`; };

  // ================= 04 · Bala de canó =================
  const s04 = $('.s04');
  if (s04) {
    const svg = $('.cannon', s04), ball = $('.ball', svg), orbit = $('.t3', svg);
    let raf = null, t0 = 0;
    const sync = () => s04.querySelectorAll('.legend-direct li').forEach(li => svg.querySelector('.' + li.dataset.for).classList.toggle('drawn', li.classList.contains('on')));
    function spin(t) {
      if (!s04.classList.contains('is-active') || !orbit.classList.contains('drawn')) { ball.style.opacity = 0; raf = null; return; }
      if (!t0) t0 = t;
      const L = orbit.getTotalLength(), p = orbit.getPointAtLength(((t - t0) / 6000 % 1) * L);
      const m = orbit.getCTM(), sm = svg.getCTM().inverse().multiply(m);
      ball.setAttribute('cx', sm.a * p.x + sm.c * p.y + sm.e); ball.setAttribute('cy', sm.b * p.x + sm.d * p.y + sm.f);
      ball.style.opacity = 1;
      raf = reduce ? null : requestAnimationFrame(spin);
    }
    onSlide((s) => { if (s !== s04) return; sync(); if (!raf) { t0 = 0; raf = requestAnimationFrame(spin); } });
  }

  // ================= 06 · Franja a escala des del centre de la Terra =================
  const strip = $('#s06-strip');
  if (strip) {
    const R = val('R_terra'), rL = R + val('altitud'), rG = R + val('ref_geo');
    const W = 1728, k = (W - 60) / rG, y = 60;
    el('line', { x1: 0, y1: y, x2: W, y2: y, stroke: RULE, 'stroke-width': 2 }, strip);
    const er = R * k, dfs = el('defs', {}, strip), cp = el('clipPath', { id: 's06-clip' }, dfs), cc = el('clipPath', { id: 's06-disc' }, dfs);
    el('rect', { x: 0, y: 0, width: W, height: 120 }, cp); el('circle', { cx: 0, cy: y, r: er }, cc);
    el('image', { 'clip-path': 'url(#s06-disc)', href: (document.getElementById('img-earth') || {}).src || '', x: -er * 1.075, y: y - er * 1.075, width: 2.15 * er, height: 2.15 * er }, el('g', { 'clip-path': 'url(#s06-clip)' }, strip));
    el('text', { x: 14, y: y + 50, fill: '#FFFFFF', 'font-size': 22, 'font-family': 'JetBrains Mono', 'paint-order': 'stroke', stroke: 'rgba(5,7,13,.8)', 'stroke-width': 5 }, strip, 'Terra');
    [[rL, ACC, `${fmt(val('altitud'), 1)} km`, 'start'], [rG, INK, `${fmt(val('ref_geo'))} km`, 'end']].forEach(([r, c, t, a]) => {
      el('circle', { cx: r * k, cy: y, r: 11, fill: c }, strip);
      el('text', { x: r * k + (a === 'start' ? 18 : -18), y: y - 26, 'text-anchor': a, fill: c === ACC ? ACC_T : INK, 'font-size': 24, 'font-family': 'JetBrains Mono' }, strip, t);
    });
    el('text', { x: W / 2, y: y + 50, 'text-anchor': 'middle', fill: INK2, 'font-size': 22, 'font-family': 'Space Grotesk' }, strip, 'Altituds dibuixades a escala, des del centre de la Terra');
  }

  // ================= 09 · Barra de massa del filament =================
  const b9 = $('#s09-bar');
  if (b9) {
    const tot = val('filament_total'), net = val('massa_xassis'), sup = val('massa_suports');
    b9.innerHTML = `<div class="mb-seg net" style="--w:${net / tot * 100}%"><b>${fmt(net, 2)} g</b><span>xassís net</span></div>` +
                   `<div class="mb-seg sup" style="--w:${sup / tot * 100}%"><b>${fmt(sup, 2)} g</b><span>suports retirats</span></div>`;
  }

  // ================= 10 · Paquets pel bus I2C =================
  const s10 = $('.s10');
  if (s10) {
    const g = $('#s10-packets', s10);
    const targets = [{ x: 560 + 90, ok: true }, { x: 930 + 90, ok: false }, { x: 1300 + 90, ok: true }];
    let raf = null, start = 0;
    const pk = el('circle', { r: 11, fill: ACC, opacity: 0, cx: 330, cy: 270 }, g), rp = el('circle', { r: 11, fill: INK, opacity: 0, cx: 330, cy: 270 }, g);
    const nope = el('text', { 'text-anchor': 'middle', fill: KO, 'font-size': 22, 'font-family': 'JetBrains Mono', opacity: 0 }, g, 'sense resposta');
    function frame(t) {
      if (!s10.classList.contains('is-active')) { raf = null; return; }
      if (!start) start = t;
      const T = 1800, ph = ((t - start) % (T * 3)) / T, i = Math.floor(ph), f = ph - i, tg = targets[i];
      const go = Math.min(f / .45, 1), back = Math.max((f - .5) / .45, 0);
      // petició: ESP32 → sensor per SDA; resposta: sensor → ESP32
      pk.setAttribute('cx', 330 + (tg.x - 330) * go); pk.setAttribute('cy', 270); pk.setAttribute('opacity', f < .5 ? 1 : 0);
      rp.setAttribute('cx', tg.x - (tg.x - 330) * back); rp.setAttribute('cy', 270);
      rp.setAttribute('opacity', tg.ok && f >= .5 ? 1 : 0);
      nope.setAttribute('x', tg.x); nope.setAttribute('y', 140 + 98); nope.setAttribute('opacity', !tg.ok && f >= .45 ? 1 : 0);
      raf = requestAnimationFrame(frame);
    }
    onSlide((s) => { if (s === s10 && !raf && !reduce) { start = 0; raf = requestAnimationFrame(frame); } });
  }

  // ================= 12 · Resultats dels sensors =================
  function hbars(svg, title, rows, max, unit, d = 0, y0 = 0, x0 = 170) {
    const w = 450 - x0;
    el('text', { x: 0, y: y0 + 24, fill: INK2, 'font-size': 22, 'font-family': 'JetBrains Mono' }, svg, title);
    rows.forEach((r, i) => {
      const y = y0 + 50 + i * 58;
      el('text', { x: 0, y: y + 30, fill: INK, 'font-size': 24, 'font-family': 'Space Grotesk' }, svg, r.label);
      el('rect', { x: x0, y: y + 6, width: Math.max(2, r.v / max * w), height: 34, fill: r.pend ? 'url(#hatch)' : BAR, rx: 3 }, svg);
      const t = el('text', { x: x0 + r.v / max * w + 12, y: y + 31, fill: INK, 'font-size': 24, 'font-family': 'JetBrains Mono', 'font-weight': 500 }, svg, fmt(r.v, d) + unit);
      if (r.pend) { t.setAttribute('fill', PEND); el('text', { x: x0 + r.v / max * w + 12, y: y + 56, fill: PEND, 'font-size': 17, 'font-family': 'JetBrains Mono', 'font-weight': 700 }, svg, r.pend); }
    });
  }
  function defs(svg) {
    const d = el('defs', {}, svg), p = el('pattern', { id: 'hatch', width: 10, height: 10, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, d);
    el('rect', { width: 10, height: 10, fill: '#F2C230' }, p); el('rect', { width: 5, height: 10, fill: '#FFD84D' }, p);
  }
  const th = $('#s12-th');
  if (th) {
    defs(th);
    hbars(th, 'Temperatura (°C)', [{ label: 'Terrassa', v: val('temp_terrassa') }, { label: 'Menjador', v: val('temp_menjador') }, { label: 'Lavabo', v: val('temp_lavabo') }], 35, ' °C');
    hbars(th, 'Humitat relativa (%)', [{ label: 'Terrassa', v: val('hum_terrassa') }, { label: 'Menjador', v: val('hum_menjador'), pend: 'PENDENT #16' }, { label: 'Lavabo', v: val('hum_lavabo') }], 100, ' %', 0, 235);
  }
  const pr = $('#s12-p');
  if (pr) {
    defs(pr);
    const lo = 950, hi = 1160, yS = (v) => 420 - (v - lo) / (hi - lo) * 360, x = 250;
    el('line', { x1: x, y1: yS(lo), x2: x, y2: yS(hi), stroke: RULE, 'stroke-width': 2 }, pr);
    [1000, 1050, 1150].forEach(v => el('text', { x: x - 16, y: yS(v) + 7, 'text-anchor': 'end', fill: INK2, 'font-size': 18, 'font-family': 'JetBrains Mono' }, pr, fmt(v)));
    const lim = val('bme_max');
    el('line', { x1: 60, y1: yS(lim), x2: 500, y2: yS(lim), stroke: KO, 'stroke-width': 2, 'stroke-dasharray': '8 6' }, pr);
    el('text', { x: 500, y: yS(lim) + 28, 'text-anchor': 'end', fill: KO, 'font-size': 19, 'font-family': 'JetBrains Mono' }, pr, `límit del sensor: ${fmt(lim)} hPa`);
    const pts = [{ v: val('pressio_repos'), t: 'En repòs' }, { v: val('pressio_bufant'), t: 'Bufant', pend: true }];
    el('line', { x1: x, y1: yS(pts[0].v), x2: x, y2: yS(pts[1].v), stroke: BAR, 'stroke-width': 3 }, pr);
    pts.forEach(p => {
      el('circle', { cx: x, cy: yS(p.v), r: 12, fill: p.pend ? 'url(#hatch)' : BAR, stroke: p.pend ? PEND : 'none', 'stroke-width': 2 }, pr);
      el('text', { x: x + 26, y: yS(p.v) + 8, fill: p.pend ? PEND : INK, 'font-size': 24, 'font-family': 'JetBrains Mono', 'font-weight': 500 }, pr, `${fmt(p.v)} hPa`);
      el('text', { x: x + 26, y: yS(p.v) + 36, fill: INK2, 'font-size': 20, 'font-family': 'Space Grotesk' }, pr, p.t + (p.pend ? ' · PENDENT #2' : ''));
    });
  }
  const lx = $('#s12-l');
  if (lx) {
    defs(lx);
    hbars(lx, 'Il·luminació (lux)', [{ label: 'Llanterna màx.', v: val('lux_max') }, { label: 'Llanterna mín.', v: val('lux_min') }, { label: 'Llums apagats', v: val('lux_fosc') }], 1000, ' lux', 0, 0, 210);
    el('text', { x: 0, y: 300, fill: INK2, 'font-size': 20, 'font-family': 'Space Grotesk' }, lx, 'Distingeix molta llum, poca llum i foscor.');
  }

  // ================= 14 · Triangle de la finestra =================
  const w = $('#s14-svg');
  if (w) {
    const R = val('R_terra'), r = R + val('altitud'), k = 520 / R, cx = 490, cy = 700;
    const Rp = R * k, rp = r * k, a = Math.acos(R / r), a10 = val('finestra_10') / val('finestra_0') * a;
    const P = (rad, ang) => [cx + rad * Math.sin(ang), cy - rad * Math.cos(ang)];
    el('circle', { cx, cy, r: Rp, fill: 'rgba(8,12,22,.62)', stroke: 'rgba(120,170,255,.55)', 'stroke-width': 3 }, w);
    el('circle', { cx, cy, r: rp, fill: 'none', stroke: 'rgba(166,174,187,.35)', 'stroke-width': 1.5, 'stroke-dasharray': '4 8' }, w);
    const arc = (ang, col, sw) => { const [x1, y1] = P(rp, -ang), [x2, y2] = P(rp, ang); return el('path', { d: `M${x1} ${y1} A${rp} ${rp} 0 0 1 ${x2} ${y2}`, fill: 'none', stroke: col, 'stroke-width': sw, 'stroke-linecap': 'round' }, w); };
    arc(a, 'rgba(255,106,19,.45)', 8); arc(a10, ACC, 8);
    const [sx, sy] = P(Rp, 0), [hx, hy] = P(rp, a);
    el('line', { x1: sx - 330, y1: sy, x2: sx + 330, y2: sy, stroke: '#A6AEBB', 'stroke-width': 1.5, 'stroke-dasharray': '6 6' }, w);
    el('text', { x: sx - 330, y: sy - 14, fill: '#A6AEBB', 'font-size': 20, 'font-family': 'JetBrains Mono' }, w, 'horitzó');
    el('path', { d: `M${cx} ${cy} L${sx} ${sy} L${hx} ${hy} Z`, fill: 'rgba(232,230,225,.05)', stroke: '#E8E6E1', 'stroke-width': 2 }, w);
    el('path', { d: `M${sx + 22} ${sy} V${sy + 22} H${sx}`, fill: 'none', stroke: '#E8E6E1', 'stroke-width': 1.5 }, w);
    const [ax1, ay1] = P(70, 0), [ax2, ay2] = P(70, a);
    el('path', { d: `M${ax1} ${ay1} A70 70 0 0 1 ${ax2} ${ay2}`, fill: 'none', stroke: ACC, 'stroke-width': 2 }, w);
    el('text', { x: cx + 70, y: cy - 150, fill: ACC, 'font-size': 24, 'font-family': 'JetBrains Mono' }, w, `α = ${fmt(val('alpha_horitzo'), 2)}°`);
    el('circle', { cx: sx, cy: sy, r: 10, fill: '#E8E6E1' }, w);
    el('text', { x: sx - 16, y: sy + 40, 'text-anchor': 'end', fill: '#E8E6E1', 'font-size': 22, 'font-family': 'Space Grotesk' }, w, 'Estació a Catalunya');
    el('circle', { cx: hx, cy: hy, r: 10, fill: ACC }, w);
    el('text', { x: hx + 16, y: hy - 16, fill: '#E8E6E1', 'font-size': 22, 'font-family': 'Space Grotesk' }, w, 'satèl·lit a l\'horitzó');
    el('text', { x: cx - 16, y: cy - 12, 'text-anchor': 'end', fill: '#A6AEBB', 'font-size': 20, 'font-family': 'JetBrains Mono' }, w, 'centre de la Terra');
    el('text', { x: cx, y: cy - rp - 22, 'text-anchor': 'middle', fill: ACC, 'font-size': 22, 'font-family': 'JetBrains Mono' }, w, 'arc visible: 2α');
    $('#s14-w0').textContent = dur(val('finestra_0'));
    $('#s14-w10').textContent = dur(val('finestra_10'));
  }

  // ================= 15 · Pila de Tsiolkovski i comparació a escala =================
  const st = $('#s15-stack');
  if (st) {
    const nF = val('blocs_combustible'), nT = val('blocs_total');
    for (let i = 0; i < nT; i++) {
      const b = document.createElement('i');
      b.className = i === 0 ? 'pay' : 'fuel'; b.style.setProperty('--d', (nT - i) * 30 + 'ms');
      st.appendChild(b);
    }
    void nF;
    const cmp = $('#s15-cmp'), mS = val('massa_vol'), mC = val('massa_combustible_g'), Hmax = 560;
    cmp.innerHTML = `<div class="mc"><div class="mc-bar sat" style="--h:${Math.max(4, mS / mC * Hmax)}px"></div><b>${fmt(mS)} g</b><span>satèl·lit</span></div>` +
                    `<div class="mc"><div class="mc-bar fuel" style="--h:${Hmax}px"></div><b>${fmt(val('combustible_prototip'), 2)} kg</b><span>combustible, com a mínim</span></div>`;
  }

  // ================= 16 · Pressupost =================
  const bud = $('#s16-budget');
  if (bud) {
    const items = [['ESP32', 'cost_esp32'], ['BME280', 'cost_bme280'], ['MPU6050 (cremat)', 'cost_mpu6050', 'dead'], ['BH1750', 'cost_bh1750'], ['PLA', 'cost_pla'], ['Cablatge', 'cost_cablatge']];
    const MAX = 60, lim = val('pressupost_limit'), tot = val('cost_total'), extra = val('cost_mpu6050');
    const pc = (v) => v / MAX * 100;
    let x = 0, html = '<div class="bg-track">';
    items.forEach(([n, id, cls], i) => {
      const v = val(id);
      html += `<div class="bg-seg ${cls || ''} ${i % 2 ? 'dn' : 'up'}" style="left:${pc(x)}%;--w:${pc(v)}%;--d:${i * 160}ms"><span class="bg-l"><b>${n}</b> ${fmt(v, 2)} €</span></div>`;
      x += v;
    });
    html += `<div class="bg-seg extra" style="left:${pc(tot)}%;--w:${pc(extra)}%"><span class="bg-l"><b>MPU6050 nou</b> +${fmt(extra, 2)} €</span></div>`;
    html += `<div class="bg-lim" style="left:${pc(lim)}%"><span>límit ${fmt(lim)} €</span></div>`;
    html += `<div class="bg-tot" style="left:${pc(tot)}%"><span>${fmt(tot, 2)} €</span></div>`;
    html += `</div><div class="bg-axis">${[0, 10, 20, 30, 40, 50, 60].map(v => `<span style="left:${pc(v)}%">${v} €</span>`).join('')}</div>`;
    bud.innerHTML = html;
    const s16 = bud.closest('.slide');
    onSlide((s) => { if (s === s16) s16.classList.toggle('show-extra', $('.budget-note', s16).classList.contains('on')); });
  }
})();
