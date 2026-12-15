/* CANSAT-50 · capa espacial: cel d'estrelles amb paral·laxi, Terra 3D a la portada,
   barra de progrés de la missió i xifres que compten. No canvia cap dada: només presentació. */
(function () {
  'use strict';
  const C = window.CANSAT; if (!C) return;
  const MODE = C.mode;
  if (MODE === 'print' || MODE === 'lectura') return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = document.getElementById('stage');
  const live = MODE === 'deck' && !reduce;

  // ---------------- Titulars paraula a paraula (els <span data-v> queden sencers) ----------------
  if (!reduce && MODE === 'deck') document.querySelectorAll('.slide .headline').forEach(h => {
    let i = 0;
    [...h.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/([ \t\n\r]+)/).forEach(t => { if (!t) return; if (/^[ \t\n\r]+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
          const w = document.createElement('span'); w.className = 'w'; w.style.setProperty('--i', i++); w.textContent = t; frag.appendChild(w); });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') { n.classList.add('w'); n.style.setProperty('--i', i++); }
    });
  });

  // ---------------- Cel d'estrelles (paral·laxi en canviar de pantalla) ----------------
  const sky = document.getElementById('starfield');
  let skyTarget = 0, skyX = 0;
  if (sky) {
    const W = sky.width = 1920, H = sky.height = 1080, g = sky.getContext('2d');
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const stars = Array.from({ length: 260 }, () => ({ x: rnd() * W, y: rnd() * H, z: .15 + rnd() * .85, b: .25 + rnd() * .75, ph: rnd() * 6.28, sp: .6 + rnd() * 1.8 }));
    let shoot = null, nextShoot = 6000;
    function draw(t) {
      g.clearRect(0, 0, W, H);
      skyX += (skyTarget - skyX) * .045;
      for (const s of stars) {
        const x = ((s.x - skyX * s.z - t * .006 * s.z) % W + W) % W;
        const a = (live ? s.b * (.8 + .2 * Math.sin(t / 1000 * s.sp * .5 + s.ph)) : s.b) * .7;
        g.globalAlpha = a; g.fillStyle = s.z > .8 ? '#FFF4E6' : '#DCE6FF';
        g.beginPath(); g.arc(x, s.y, .5 + s.z * 1.3, 0, 6.283); g.fill();
      }
      if (live) {
        if (false && !shoot && t > nextShoot) shoot = { x: 200 + Math.random() * 1400, y: 60 + Math.random() * 300, t0: t };
        if (shoot) {
          const k = (t - shoot.t0) / 900, x = shoot.x + k * 520, y = shoot.y + k * 170;
          const grd = g.createLinearGradient(x - 160, y - 52, x, y);
          grd.addColorStop(0, 'rgba(255,255,255,0)'); grd.addColorStop(1, 'rgba(255,255,255,.85)');
          g.globalAlpha = Math.max(0, 1 - k); g.strokeStyle = grd; g.lineWidth = 2;
          g.beginPath(); g.moveTo(x - 160, y - 52); g.lineTo(x, y); g.stroke();
          if (k >= 1) { shoot = null; nextShoot = t + 9000 + Math.random() * 9000; }
        }
      }
      g.globalAlpha = 1;
    }
    if (live) { const loop = (t) => { if (!document.hidden) draw(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
    else draw(0);
  }

  // ---------------- Barra de progrés de la missió ----------------
  const track = document.createElement('div');
  track.className = 'mtrack'; track.innerHTML = '<i></i><b></b>';
  if (MODE === 'deck') stage.appendChild(track);

  // ---------------- Xifres que compten fins al valor real ----------------
  const COUNT = [['s01', '.specs b > [data-v]'], ['s06', '.giant b > [data-v]'], ['s15', '.mc b > [data-v]'], ['s16', '.bg-tot [data-v]'], ['s09', '.mb-seg b [data-v]']];
  const NF = (d) => new Intl.NumberFormat('ca-ES', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: 'always' });
  function countUp(el) {
    const fin = el.dataset.final || (el.dataset.final = el.textContent);
    if (!/^[\d.]+(,\d+)?$/.test(fin)) return;
    const d = (fin.split(',')[1] || '').length, v = parseFloat(fin.replace(/\./g, '').replace(',', '.')), f = NF(d);
    const t0 = performance.now(), T = 1300;
    (function step(t) {
      const k = Math.min(1, (t - t0) / T), e = 1 - Math.pow(1 - k, 3);
      el.textContent = k < 1 ? f.format(v * e) : fin;
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  // ---------------- Terra 3D (three.js, textures de la NASA) ----------------
  const globe = document.getElementById('globe');
  let G = null;
  function initGlobe() {
    if (G !== null || !globe || !window.THREE || MODE !== 'deck') return;
    G = false;
    try {
      const T = window.THREE, cv = document.getElementById('globe-c');
      const day = document.getElementById('tex-day'), clouds = document.getElementById('tex-clouds');
      const renderer = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1)); renderer.setSize(1120, 1120, false);
      renderer.outputEncoding = T.sRGBEncoding;
      const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 100);
      cam.position.set(0, 1.55, 5.2); cam.lookAt(0, .05, 0);
      const tex = (img) => { const t = new T.Texture(img); t.encoding = T.sRGBEncoding; t.anisotropy = 4; t.needsUpdate = true; return t; };
      const earth = new T.Mesh(new T.SphereGeometry(1, 96, 96), new T.MeshPhongMaterial({ map: tex(day), specular: 0x2a3a55, shininess: 14 }));
      const sky = new T.Mesh(new T.SphereGeometry(1.012, 96, 96), new T.MeshLambertMaterial({ map: tex(clouds), transparent: true, opacity: .55, depthWrite: false }));
      const atm = new T.Mesh(new T.SphereGeometry(1.16, 64, 64), new T.ShaderMaterial({
        vertexShader: 'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: 'varying vec3 n;void main(){float i=pow(.7-dot(n,vec3(0,0,1.)),3.2);gl_FragColor=vec4(.42,.66,1.,1.)*i;}',
        side: T.BackSide, blending: T.AdditiveBlending, transparent: true, depthWrite: false }));
      const spin = new T.Group(); spin.add(earth, sky); spin.rotation.y = -1.62; scene.add(spin, atm);
      scene.add(new T.AmbientLight(0x30405a, .55));
      const sun = new T.DirectionalLight(0xffffff, 1.35); sun.position.set(-4, 2.2, 3.5); scene.add(sun);
      // Òrbita del TR a escala: r = R + 572,4 km
      const rO = 1 + C.val('altitud') / C.val('R_terra');
      const orbit = new T.Group(); orbit.rotation.set(1.15, 0, -.42); scene.add(orbit);
      const pts = []; for (let i = 0; i <= 256; i++) { const a = i / 256 * Math.PI * 2; pts.push(new T.Vector3(Math.cos(a) * rO, 0, Math.sin(a) * rO)); }
      const ring = new T.Line(new T.BufferGeometry().setFromPoints(pts), new T.LineBasicMaterial({ color: 0xff6a13, transparent: true, opacity: .75 }));
      orbit.add(ring);
      const sat = new T.Mesh(new T.SphereGeometry(.022, 16, 16), new T.MeshBasicMaterial({ color: 0xffd2b0 }));
      const glowC = document.createElement('canvas'); glowC.width = glowC.height = 64;
      const gg = glowC.getContext('2d'), rg = gg.createRadialGradient(32, 32, 0, 32, 32, 32);
      rg.addColorStop(0, 'rgba(255,170,110,1)'); rg.addColorStop(.3, 'rgba(255,106,19,.6)'); rg.addColorStop(1, 'rgba(255,106,19,0)');
      gg.fillStyle = rg; gg.fillRect(0, 0, 64, 64);
      const glow = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(glowC), blending: T.AdditiveBlending, depthWrite: false }));
      glow.scale.set(.2, .2, 1); sat.add(glow); orbit.add(sat);
      let last = 0, ang = .6;
      function frame(t) {
        const dt = last ? Math.min(.05, (t - last) / 1000) : 0; last = t;
        spin.rotation.y += dt * .035; sky.rotation.y += dt * .012; ang += dt * (Math.PI * 2 / 14);
        sat.position.set(Math.cos(ang) * rO, 0, Math.sin(ang) * rO);
        renderer.render(scene, cam);
      }
      G = { frame, renderer };
      frame(0);
      globe.classList.add('ready');
    } catch (e) { G = false; }
  }
  let raf = null;
  function runGlobe(on) {
    if (!G) return;
    if (on && !raf && live) { const loop = (t) => { if (!document.querySelector('.s01.is-active')) { raf = null; return; } G.frame(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
  }

  C.onSlide((s, why) => {
    const n = +s.dataset.n || 0, inAnnex = !!s.dataset.a;
    document.documentElement.classList.toggle('in-annex', inAnnex);
    if (n) { skyTarget = (n - 1) * 120; track.style.setProperty('--p', ((n - 1) / 17 * 100) + '%'); }
    if (s.classList.contains('s01')) { initGlobe(); runGlobe(true); }
    if (live && !why) COUNT.forEach(([c, sel]) => { if (s.classList.contains(c)) s.querySelectorAll(sel).forEach(countUp); });
  });
  const cur = C.current && C.current();
  if (cur && cur.classList.contains('s01')) { initGlobe(); runGlobe(true); }
})();
