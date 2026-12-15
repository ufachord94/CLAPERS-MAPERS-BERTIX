/* CANSAT-50 · nucli: dades, format, escalat, navegació, rellotge de missió.
   Scripts clàssics (no mòduls) perquè funcioni també amb doble clic (file://). */
(function () {
  'use strict';
  const D = {};
  (window.DADES?.dades || []).forEach(e => { D[e.id] = e; });

  const nf = (d) => new Intl.NumberFormat('ca-ES', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: 'always' });
  const decimalsOf = (v) => { const s = String(v); return s.includes('.') && !s.includes('e') ? s.split('.')[1].length : 0; };
  const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  function sci(v) {
    const e = Math.floor(Math.log10(Math.abs(v)));
    const m = v / 10 ** e;
    return nf(decimalsOf(+m.toPrecision(4))).format(+m.toPrecision(4)) + '×10' + String(e).replace(/./g, c => SUP[c]);
  }
  function fmt(v, d) {
    if (typeof v !== 'number') return String(v);
    return nf(d ?? decimalsOf(v)).format(v);
  }
  function val(id) {
    const e = D[id];
    if (!e) { console.warn('[dades] id inexistent:', id); return NaN; }
    return e.valor;
  }

  // Omple tots els [data-v]. Les xifres PENDENT porten distintiu.
  function fillData(root = document) {
    root.querySelectorAll('[data-v]').forEach(el => {
      const e = D[el.dataset.v];
      if (!e) { el.textContent = '¿' + el.dataset.v + '?'; el.style.background = '#FFD84D'; return; }
      el.textContent = el.dataset.f === 'sci' ? sci(e.valor) : fmt(e.valor, el.dataset.d != null ? +el.dataset.d : undefined);
      el.title = `${e.context} · TR p. ${e.pagina_TR ?? '-'} · ${e.estat}`;
      if (e.estat === 'PENDENT') el.classList.add('is-pendent');
    });
  }

  // ---------- Escalat 16:9 ----------
  const stage = document.getElementById('stage');
  function fit() {
    const s = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = `scale(${s})`;
  }
  addEventListener('resize', fit);

  // ---------- Diapositives ----------
  const slides = [...document.querySelectorAll('.slide')];
  let cur = 0;
  const listeners = [];
  function clockText(sec) {
    const sign = sec < 0 ? '-' : '+';
    const a = Math.abs(sec);
    return `T${sign}${String(Math.floor(a / 60)).padStart(2, '0')}:${String(a % 60).padStart(2, '0')}`;
  }
  function go(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    slides[cur].classList.remove('is-active');
    cur = i;
    const s = slides[cur];
    s.classList.add('is-active');
    s.querySelectorAll('.phase').forEach(el => el.textContent = s.dataset.phase || '');
    s.querySelectorAll('.clock').forEach(el => el.textContent = clockText(+s.dataset.clock || 0));
    s.querySelectorAll('.foot .num').forEach(el => el.textContent = `${String(s.dataset.n).padStart(2, '0')} / 18`);
    history.replaceState(null, '', '#' + s.dataset.n);
    listeners.forEach(fn => fn(s));
  }
  const byNumber = (n) => slides.findIndex(s => +s.dataset.n === n);

  // ---------- Teclat ----------
  let digits = '';
  addEventListener('keydown', (ev) => {
    const t = ev.target;
    if (t.matches?.('input, textarea, select')) return;
    const k = ev.key;
    if (/^[0-9]$/.test(k)) { digits += k; return; }
    if (k === 'Enter' && digits) { const i = byNumber(+digits); digits = ''; if (i >= 0) go(i); ev.preventDefault(); return; }
    digits = '';
    if (t.matches?.('button') && (k === ' ' || k === 'Enter')) return;
    if (['ArrowRight', 'PageDown', ' '].includes(k)) { go(cur + 1); ev.preventDefault(); }
    else if (['ArrowLeft', 'PageUp'].includes(k)) { go(cur - 1); ev.preventDefault(); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(slides.length - 1);
    else if (k === 'f' || k === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
  });
  stage.addEventListener('click', (ev) => {
    if (ev.target.closest('button, input, a, canvas, label, .hand')) return;
    go(cur + 1);
  });

  // ---------- Votació a mà alçada (pantalla 1 → 18) ----------
  const VKEY = 'cansat50.vots';
  const voteEl = document.getElementById('vote');
  function renderVote() {
    const v = localStorage.getItem(VKEY);
    if (voteEl) voteEl.textContent = v == null ? '— mans' : `${v} ${v === '1' ? 'mà' : 'mans'}`;
  }
  addEventListener('keydown', (ev) => {
    if (+slides[cur].dataset.n !== 1) return;
    let v = +(localStorage.getItem(VKEY) ?? 0);
    if (ev.key === '+' || ev.key === '=') v++;
    else if (ev.key === '-') v = Math.max(0, v - 1);
    else return;
    localStorage.setItem(VKEY, v); renderVote();
  });

  window.CANSAT = { D, val, fmt, sci, fillData, go, onSlide: (fn) => listeners.push(fn), current: () => slides[cur] };

  // ---------- Arrencada ----------
  if (!window.DADES) console.error('[dades] data/dades.js no s\'ha carregat');
  fillData();
  renderVote();
  fit();
  const start = byNumber(parseInt(location.hash.slice(1), 10));
  document.fonts.ready.then(() => go(start >= 0 ? start : 0));
  addEventListener('hashchange', () => { const i = byNumber(parseInt(location.hash.slice(1), 10)); if (i >= 0 && i !== cur) go(i); });
})();
