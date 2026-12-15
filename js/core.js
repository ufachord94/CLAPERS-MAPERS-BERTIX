/* CANSAT-50 · nucli: dades, format, escalat, navegació, fragments, annex, sincronització amb la vista d'orador.
   Scripts clàssics (no mòduls) perquè funcioni també amb doble clic (file://).
   Modes (?mode=): (cap) presentació · preview (miniatura de la vista d'orador) · print (totes les pantalles, estat final) */
(function () {
  'use strict';
  const D = {};
  (window.DADES?.dades || []).forEach(e => { D[e.id] = e; });
  const params = new URLSearchParams(location.search);
  const MODE = document.documentElement.dataset.mode || params.get('mode') || 'deck';
  document.documentElement.dataset.mode = MODE;

  // ---------- Format numèric català ----------
  const nf = (d) => new Intl.NumberFormat('ca-ES', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: 'always' });
  const decimalsOf = (v) => { const s = String(v); return s.includes('.') && !s.includes('e') ? s.split('.')[1].length : 0; };
  const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  function sciParts(v) { const e = Math.floor(Math.log10(Math.abs(v))); return { m: +(v / 10 ** e).toPrecision(4), e }; }
  function sci(v) { const { m, e } = sciParts(v); return nf(decimalsOf(m)).format(m) + '×10' + String(e).replace(/./g, c => SUP[c]); }
  function fmt(v, d) { return typeof v !== 'number' ? String(v) : nf(d ?? decimalsOf(v)).format(v); }
  function val(id) { const e = D[id]; if (!e) { console.warn('[dades] id inexistent:', id); return NaN; } return e.valor; }

  function fillData(root = document) {
    root.querySelectorAll('[data-v]').forEach(el => {
      const e = D[el.dataset.v];
      if (!e) { el.textContent = '¿' + el.dataset.v + '?'; console.warn('[dades] id inexistent:', el.dataset.v); return; }
      el.textContent = el.dataset.f === 'sci' ? sci(e.valor) : fmt(e.valor, el.dataset.d != null ? +el.dataset.d : undefined);
      if (el.setAttribute && !(el instanceof SVGElement)) el.title = `${e.context} · TR p. ${e.pagina_TR ?? '—'} · ${e.estat}`;
      if (e.estat === 'PENDENT') el.classList.add('is-pendent');
    });
  }
  // KaTeX amb xifres de dades.json: {{id}} · {{id|2}} (decimals) · {{id|sci}}
  function texFill(src) {
    return src.replace(/\{\{(\w+)(?:\|(\w+))?\}\}/g, (_, id, opt) => {
      const v = val(id);
      const tex = (str) => str.replace(/,/g, '{,}').replace(/\./g, '\\,');   // coma decimal i espai de milers
      if (opt === 'sci') { const { m, e } = sciParts(v); return tex(fmt(m, decimalsOf(m))) + '\\times10^{' + e + '}'; }
      if (typeof v !== 'number') return String(v);
      return tex(fmt(v, opt != null ? +opt : undefined));
    });
  }
  function renderTex() {
    if (!window.katex) { console.error('[katex] no carregat'); return; }
    document.querySelectorAll('.tex[data-tex]').forEach(el => {
      try { katex.render(texFill(el.dataset.tex), el, { displayMode: !el.classList.contains('inline'), throwOnError: true, strict: false }); }
      catch (e) { console.error('[katex]', e.message); el.textContent = el.dataset.tex; }
    });
  }

  // ---------- Diapositives ----------
  const stage = document.getElementById('stage');
  const all = [...document.querySelectorAll('.slide')];
  const main = all.filter(s => s.dataset.n);
  const annex = all.filter(s => s.dataset.a);
  let deck = main, cur = 0, inAnnex = false, lastMain = 0;
  const listeners = [];

  // Capçalera i peu comuns (s'injecten si la pantalla no en té)
  all.forEach(s => {
    if (!s.querySelector('.chrome')) s.insertAdjacentHTML('afterbegin', '<header class="chrome"><span class="mission">CANSAT-50</span><span class="phase"></span><span class="clock"></span></header>');
    if (!s.querySelector('.foot')) s.insertAdjacentHTML('beforeend', `<footer class="foot"><span class="src"></span><span class="num"></span></footer>`);
    if (s.dataset.source) { const src = s.querySelector('.foot .src') || s.querySelector('.foot span'); if (src && !src.textContent.trim()) src.textContent = s.dataset.source; }
    s.querySelectorAll('.phase').forEach(el => el.textContent = s.dataset.phase || '');
    s.querySelectorAll('.clock').forEach(el => el.textContent = s.dataset.clock != null ? clockText(+s.dataset.clock) : '');
    s.querySelectorAll('.foot .num').forEach(el => el.textContent = s.dataset.n ? `${String(s.dataset.n).padStart(2, '0')} / ${main.length}` : `A${s.dataset.a} / A${annex.length}`);
  });
  function clockText(sec) {
    const sign = sec < 0 ? '-' : '+', a = Math.abs(sec);
    return `T${sign}${String(Math.floor(a / 60)).padStart(2, '0')}:${String(a % 60).padStart(2, '0')}`;
  }

  // ---------- Escalat 16:9 ----------
  function fit() {
    if (!stage || MODE === 'print' || MODE === 'lectura') return;
    stage.style.transform = `scale(${Math.min(innerWidth / 1920, innerHeight / 1080)})`;
  }
  addEventListener('resize', fit);

  // ---------- Fragments ----------
  const frags = (s) => [...s.querySelectorAll('.frag')];
  function setFrags(s, n) { frags(s).forEach((f, i) => f.classList.toggle('on', i < n)); s.dataset.step = n; }
  const stepOf = (s) => +(s.dataset.step || 0);

  // ---------- Navegació ----------
  const chan = ('BroadcastChannel' in window) ? new BroadcastChannel('cansat50') : null;
  function state() { const s = deck[cur]; return { n: s.dataset.n ? +s.dataset.n : null, a: s.dataset.a ? +s.dataset.a : null, step: stepOf(s), steps: frags(s).length }; }
  function broadcast() { if (chan && MODE === 'deck') chan.postMessage({ type: 'state', ...state() }); }

  function show(i, step) {
    i = Math.max(0, Math.min(deck.length - 1, i));
    all.forEach(s => s.classList.remove('is-active'));
    cur = i;
    const s = deck[cur];
    setFrags(s, step === 'all' ? frags(s).length : (step || 0));
    void s.offsetWidth;                 // reinicia les animacions CSS d'entrada
    s.classList.add('is-active');
    if (MODE === 'deck') history.replaceState(null, '', (inAnnex ? '#A' + s.dataset.a : '#' + s.dataset.n) + '');
    listeners.forEach(fn => fn(s));
    broadcast();
  }
  function next() {
    const s = deck[cur];
    if (stepOf(s) < frags(s).length) { setFrags(s, stepOf(s) + 1); listeners.forEach(fn => fn(s, 'frag')); broadcast(); return; }
    if (cur < deck.length - 1) show(cur + 1, 0);
  }
  function prev() {
    const s = deck[cur];
    if (stepOf(s) > 0) { setFrags(s, stepOf(s) - 1); broadcast(); return; }
    if (cur > 0) show(cur - 1, 'all');
  }
  function toggleAnnex(force) {
    const want = force ?? !inAnnex;
    if (want === inAnnex) return;
    if (want) { lastMain = cur; deck = annex; inAnnex = true; show(0, 'all'); }
    else { deck = main; inAnnex = false; show(lastMain, 'all'); }
    const b = document.getElementById('annex-badge'); if (b) b.hidden = !inAnnex;
  }
  function goTo(ref) {   // 7 · A3 · {n, a, step}
    if (typeof ref === 'string' && /^a\d+$/i.test(ref)) { toggleAnnex(true); show(+ref.slice(1) - 1, 'all'); return; }
    const n = typeof ref === 'object' ? ref : { n: +ref };
    if (n.a) { toggleAnnex(true); show(n.a - 1, n.step ?? 'all'); return; }
    toggleAnnex(false);
    const i = main.findIndex(s => +s.dataset.n === n.n);
    if (i >= 0) show(i, n.step ?? 0);
  }

  // ---------- Teclat ----------
  let digits = '';
  function onKey(ev) {
    const t = ev.target;
    if (t.matches?.('input, textarea, select')) return;
    const k = ev.key;
    if (/^[0-9]$/.test(k)) { digits += k; return; }
    if (k === 'Enter' && digits) { goTo(inAnnex ? 'A' + digits : digits); digits = ''; ev.preventDefault(); return; }
    digits = '';
    if (t.matches?.('button') && (k === ' ' || k === 'Enter')) return;
    if (['ArrowRight', 'PageDown', ' '].includes(k)) { next(); ev.preventDefault(); }
    else if (['ArrowLeft', 'PageUp'].includes(k)) { prev(); ev.preventDefault(); }
    else if (k === 'Home') show(0, 0);
    else if (k === 'End') show(deck.length - 1, 'all');
    else if (k === 'a' || k === 'A') toggleAnnex();
    else if (k === 'p' || k === 'P') openSpeaker();
    else if (k === 'f' || k === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.(); }
  }
  if (MODE === 'deck') {
    addEventListener('keydown', onKey);
    stage.addEventListener('click', (ev) => { if (!ev.target.closest('button, input, a, canvas, label, .hand, pre')) next(); });
  }

  // ---------- Vista d'orador ----------
  let speakerWin = null;
  function openSpeaker() {
    speakerWin = window.open('speaker.html', 'cansat50-orador', 'width=1400,height=860');
    setTimeout(broadcast, 800);
  }
  chan?.addEventListener('message', ({ data }) => {
    if (MODE !== 'deck') return;
    if (data.type === 'cmd') { ({ next, prev, annex: () => toggleAnnex() })[data.cmd]?.(); }
    if (data.type === 'goto') goTo(data.ref);
    if (data.type === 'hello') broadcast();
  });

  // ---------- Votació a mà alçada (pantalla 1 → 18) ----------
  const VKEY = 'cansat50.vots';
  function renderVote() {
    const v = localStorage.getItem(VKEY);
    const el = document.getElementById('vote');
    if (el) el.textContent = v == null ? '— mans' : `${v} ${v === '1' ? 'mà' : 'mans'}`;
    const r = document.getElementById('vote-result');
    if (r) r.textContent = v == null ? 'Votació inicial: no registrada.' : `A l'inici, ${v} ${v === '1' ? 'persona creia' : 'persones creien'} que sí que es podia.`;
  }
  addEventListener('keydown', (ev) => {
    if (inAnnex || +deck[cur]?.dataset.n !== 1) return;
    let v = +(localStorage.getItem(VKEY) ?? 0);
    if (ev.key === '+' || ev.key === '=') v++; else if (ev.key === '-') v = Math.max(0, v - 1); else return;
    localStorage.setItem(VKEY, v); renderVote();
  });

  window.CANSAT = {
    D, val, fmt, sci, fillData, mode: MODE,
    go: (i) => show(i, 0), goTo, next, prev,
    onSlide: (fn) => listeners.push(fn),
    current: () => deck[cur], slides: main, annex,
  };

  // ---------- Arrencada ----------
  if (!window.DADES) console.error('[dades] data/dades.js no s\'ha carregat');
  fillData();
  renderTex();
  renderVote();
  fit();
  document.fonts.ready.then(() => {
    if (MODE === 'lectura') {             // versió per llegir: cada pantalla s'activa en entrar a la vista
      const scale = () => document.querySelectorAll('.read-frame').forEach(f => f.style.setProperty('--k', f.clientWidth / 1920));
      addEventListener('resize', scale); scale();
      const io = new IntersectionObserver(es => es.forEach(e => {
        const s = e.target.querySelector('.slide');
        if (e.isIntersecting && !s.classList.contains('is-active')) { setFrags(s, frags(s).length); s.classList.add('is-active'); listeners.forEach(fn => fn(s, 'lectura')); }
      }), { threshold: .35 });
      document.querySelectorAll('.read-frame').forEach(f => io.observe(f));
      document.documentElement.dataset.ready = '1';
      return;
    }
    if (MODE === 'print') {               // totes visibles, estat final
      all.forEach(s => { setFrags(s, frags(s).length); s.classList.add('is-active'); listeners.forEach(fn => fn(s, 'print')); });
      document.documentElement.dataset.ready = '1';
      return;
    }
    const h = location.hash.slice(1);
    if (/^A\d+$/i.test(h)) goTo(h);
    else { const i = main.findIndex(s => s.dataset.n === h); show(i >= 0 ? i : 0, params.get('step') === 'all' ? 'all' : 0); }
    document.documentElement.dataset.ready = '1';
  });
  addEventListener('hashchange', () => {
    const h = location.hash.slice(1);
    const s = deck[cur];
    if ((s.dataset.n && h === s.dataset.n) || (s.dataset.a && h.toUpperCase() === 'A' + s.dataset.a)) return;
    goTo(/^A/i.test(h) ? h : h);
  });
})();
