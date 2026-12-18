/* LUMI — sito dimostrativo v3 (nessuna dipendenza) */

/* ================= CONFIGURAZIONE ================= */
// Recapiti presi dal sito Wix attuale di LUMI Production.
const CONTACT = {
  email: "lumiproduction.business@gmail.com",
  whatsapp: "393520042391",
  instagram: "lu.mi.production",
  facebook: "LuMiProduction",
  linkedin: "company/lumi-production"
};
// true = mostra i prezzi dei pacchetti sul sito; false = mostra "su preventivo".
const SHOW_PRICES = true;

// Pacchetti dal listino della riunione del 29/09/2026.
const PACKAGES = {
  small: [
    { id: "start", name: "Start", price: 300,
      hl: ["4 reel al mese", "4 post fotografici", "1 shooting mensile"],
      all: ["Strategia base e analisi base", "Calendario editoriale e copywriting", "Preparazione, post produzione e pubblicazione", "Ottimizzazione e storie non incluse", "Campagne ADV come extra"] },
    { id: "medio", name: "Medio", price: 500,
      hl: ["4–8 reel al mese", "4–8 post fotografici", "1–2 shooting mensili"],
      all: ["Strategia e analisi avanzate", "Calendario editoriale e copywriting", "Ottimizzazione dei contenuti", "Storie: repost", "1 grafica al mese", "Campagne ADV come extra"] },
    { id: "pro", name: "Pro", price: 900,
      hl: ["8 reel al mese", "8 post fotografici", "2 shooting mensili"],
      all: ["Strategia e analisi complete", "Calendario editoriale e copywriting", "Ottimizzazione dei contenuti", "Storie: repost + eventi", "2 grafiche al mese", "Storie promozionali", "Campagne ADV come extra"] },
    { id: "premium", name: "Premium", price: 1200,
      hl: ["8–10 reel al mese", "8–10 post fotografici", "2–3 shooting mensili"],
      all: ["Strategia e analisi professionali", "Calendario editoriale e copywriting", "Ottimizzazione dei contenuti", "3 storie a settimana", "4 grafiche al mese", "Storie promozionali", "ADV: strategia, campagne, monitoraggio e report", "Budget ADV da 200 € minimo"] }
  ],
  business: [
    { id: "business", name: "Business", price: 1500,
      hl: ["8 reel al mese", "8 post fotografici", "4 grafiche social + 2 promozioni"],
      all: ["Analisi di brand, competitor e target", "Strategia comunicativa e mensile", "Gestione Instagram e Facebook", "Calendario, copywriting, pubblicazione", "Analisi mensile", "ADV base: gestione e ottimizzazione campagne", "Budget ADV 300 € incluso"] },
    { id: "business-medio", name: "Business Medio", price: 2250,
      hl: ["10 reel + 1 video istituzionale/spot", "10 post fotografici", "6 grafiche social + 2 promozioni"],
      all: ["Analisi di brand, competitor e target", "Strategia comunicativa e mensile", "Gestione Instagram e Facebook", "Calendario, copywriting, pubblicazione", "Analisi mensile", "ADV avanzata: gestione e ottimizzazione campagne", "Budget ADV 700 € incluso", "Consulenza d’immagine e coerenza dei contenuti"] },
    { id: "business-pro", name: "Business Pro", price: 3000,
      hl: ["12 reel + 2 video istituzionali/spot", "12 post fotografici", "10 grafiche social + 4 promozioni"],
      all: ["Analisi di brand, competitor e target", "Strategia comunicativa e mensile", "Gestione Instagram e Facebook", "Calendario, copywriting, pubblicazione", "Analisi mensile", "ADV professionale: gestione e ottimizzazione campagne", "Budget ADV 1.000 € incluso", "Consulenza d’immagine e coerenza dei contenuti"] }
  ]
};
// Listino grafica a consumo (provvisorio, dal preventivo: da confermare con il team).
const ADDONS = [
  { id: "volantino", name: "Volantino", price: 50 },
  { id: "locandina", name: "Locandina", price: 60 },
  { id: "bigl", name: "Biglietto da visita", price: 60 },
  { id: "logo", name: "Logo", price: 100 },
  { id: "menu", name: "Menù", price: 120 },
  { id: "brochure", name: "Brochure", price: 300 },
  { id: "brand-base", name: "Branding base", price: 400 },
  { id: "brand-full", name: "Branding completo", price: 1000 }
];

/* ================= CODICE ================= */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;
  const eur = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " €";

  const logo = $("#logo"), hdr = $("#hdr"), hero = $(".hero"), html = document.documentElement;
  const tag = $("#heroTag"), sub = $("#heroSub"), cue = $("#cue");
  const words = $$("#heroClaim .w"), beams = $$(".beam");
  const works = $(".works"), progress = $("#progress");
  const RATIO = 12154 / 4895; // proporzioni originali del logo: mai alterate

  let vw, vh, baseW, navW, sx, sy, ex, ey;

  function measure() {
    vw = innerWidth; vh = innerHeight;
    baseW = Math.min(vw * .62, 620);
    navW = vw < 860 ? 96 : 132;
    const navH = vw < 860 ? 70 : 84;
    logo.style.width = baseW + "px";
    sx = (vw - baseW) / 2;
    sy = (vh - baseW / RATIO) / 2 - vh * .04;
    ex = Math.max(0, (vw - 1440) / 2) + (parseFloat(getComputedStyle($(".hdr-in")).paddingLeft) || 20);
    ey = (navH - navW / RATIO) / 2;
  }

  /* ---- 1. Intro: una girata di rotella avvia un'unica animazione fino ai lavori ---- */
  const intro = { m: 0, w: 0, s: 0 };
  function applyIntro() {
    const { m, w, s } = intro;
    logo.style.transform = `translate(${lerp(sx, ex, m)}px,${lerp(sy, ey, m)}px) scale(${lerp(1, navW / baseW, m)})`;
    tag.style.opacity = 1 - clamp(m * 2.2);
    cue.style.opacity = 1 - clamp(m * 6);
    cue.style.pointerEvents = m > .2 ? "none" : "";
    hdr.classList.toggle("pre", m < .9);
    const n = words.length;
    words.forEach((el, i) => {
      const q = clamp(w * (n + 2) - i);
      el.style.opacity = q;
      el.style.transform = `translateY(${(1 - q) * .55}em) rotate(${(1 - q) * 4}deg)`;
    });
    sub.style.opacity = s; sub.style.transform = `translateY(${(1 - s) * 16}px)`;
    beams.forEach((b, i) => { b.style.transform = `skewX(-24deg) translateX(${(i + 1) * -6 * m}vw) translateY(${m * (i % 2 ? -8 : 10)}vh)`; });
  }

  let played = false, animating = false, lampBusy = false, pendingGo = false, lampWanted = false;
  const requestGo = () => { if (lampBusy) pendingGo = true; else playIntro(); };
  function playIntro() {
    if (played) return;
    played = true; animating = true;
    const t0 = performance.now(), K = reduce ? .3 : 1, D = { m: 1100 * K, w0: 250 * K, wd: 950 * K, s0: 800 * K, sd: 450 * K, go0: 0, gd: 3500 * K };
    const step = now => {
      const e = now - t0;
      intro.m = ease(clamp(e / D.m));
      intro.w = clamp((e - D.w0) / D.wd);
      intro.s = clamp((e - D.s0) / D.sd);
      applyIntro();
      if (e >= D.go0) {
        html.classList.remove("lock");
        const target = Math.max(0, works.offsetTop - (vw < 860 ? 74 : 92));
        scrollTo({ top: (1 - Math.cos(Math.PI * clamp((e - D.go0) / D.gd))) / 2 * target, behavior: "instant" });
      }
      if (e < D.go0 + D.gd) requestAnimationFrame(step);
      else { animating = false; html.classList.remove("lock"); unbindIntro(); }
    };
    requestAnimationFrame(step);
  }
  // Blocca la pagina e ascolta il primo gesto (rotella, tocco, tasto, clic)
  let ty0 = null;
  const onWheel = e => { e.preventDefault(); if (!played && e.deltaY > 3) requestGo(); };
  const onTs = e => { ty0 = e.touches[0].clientY; };
  const onTm = e => { e.preventDefault(); if (!played && ty0 !== null && ty0 - e.touches[0].clientY > 22) requestGo(); };
  const onKey = e => {
    if (["ArrowDown", "PageDown", " ", "End", "Enter"].includes(e.key)) { e.preventDefault(); if (!played) requestGo(); }
    else if (animating) e.preventDefault();
  };
  function unbindIntro() {
    removeEventListener("wheel", onWheel); removeEventListener("touchstart", onTs);
    removeEventListener("touchmove", onTm); removeEventListener("keydown", onKey);
  }
  // L'intro parte sempre dall'inizio: niente ripristino dello scroll del browser
  try { history.scrollRestoration = "manual"; } catch (_) {}
  function bindIntro() {
    removeEventListener("wheel", onWheel); removeEventListener("touchstart", onTs);
    removeEventListener("touchmove", onTm); removeEventListener("keydown", onKey);
    addEventListener("wheel", onWheel, { passive: false });
    addEventListener("touchstart", onTs, { passive: true });
    addEventListener("touchmove", onTm, { passive: false });
    addEventListener("keydown", onKey);
  }
  // (Ri)arma l'intro: logo grande al centro, pagina ferma in attesa del primo gesto
  function armIntro() {
    played = false; animating = false; intro.m = intro.w = intro.s = 0;
    html.classList.add("lock"); bindIntro();
    if (vw) applyIntro();
  }
  cue.addEventListener("click", requestGo);
  if (location.hash) { intro.m = intro.w = intro.s = 1; played = true; }   // link diretto a una sezione
  else { if (scrollY > 0) scrollTo({ top: 0, behavior: "instant" }); armIntro(); lampWanted = !reduce; }
  logo.addEventListener("click", () => (played && !animating) ? scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }) : requestGo());


  /* ---- 0. Faro: il puntino della "i" si accende, si gira a sinistra e illumina il logo ----
     Il logo resta il file originale: durante l'animazione il puntino è solo nascosto con clip-path
     e disegnato a parte (img/dot.png, ritagliato dall'originale); a fine animazione tutto torna intatto. */
  function startLamp(qa) {
    const dotImg = new Image();
    dotImg.onload = run;
    dotImg.src = "img/dot.png";
    function run() {
      measure();
      if (!(vw > 50 && vh > 50 && baseW > 0)) { if (qa == null) return; }   // finestra non ancora pronta: niente faro
      lampBusy = true;
      const cv = document.createElement("canvas"), lit = document.createElement("canvas");
      cv.setAttribute("aria-hidden", "true");
      Object.assign(cv.style, { position: "fixed", inset: "0", width: "100%", height: "100%", zIndex: "65", pointerEvents: "none" });
      document.body.appendChild(cv);
      const c = cv.getContext("2d"), l = lit.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1);
      let cw = 0;
      const fit = () => {
        if (cw === Math.round(vw * dpr)) return;
        cw = cv.width = lit.width = Math.round(vw * dpr); cv.height = lit.height = Math.round(vh * dpr);
        l.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      logo.style.clipPath = "polygon(0 0,91.6% 0,91.6% 23%,100% 23%,100% 100%,0 100%)";
      const T = { b0: 900, b1: 2300, s0: 1700, s1: 3400, d0: 3400, d1: 4300 };
      let vt = 0, last = performance.now();

      const geom = () => {
        const bh = baseW / RATIO;
        return { dw: (.9998 - .9215) * baseW, dh: (.2027 - .0098) * bh, cx: sx + (.9215 + .9998) / 2 * baseW, cy: sy + (.0098 + .2027) / 2 * bh };
      };
      // accumula la luce che il fascio lascia sul muro
      function sim(dt) {
        vt += dt; fit();
        if (vt < 1500 || vt > T.d1) return;
        const g = geom(), u = ease(clamp((vt - T.s0) / (T.s1 - T.s0))), k = ease(clamp((vt - 1500) / 500));
        const th = (95 + 87 * u) * Math.PI / 180, hw = (13 + 6 * u) * Math.PI / 180;
        const ax = g.cx - g.dw * .12, ay = g.cy + g.dh * .12, L = Math.max(vw, vh) * 1.3;
        const gr = l.createLinearGradient(ax, ay, ax + Math.cos(th) * L, ay + Math.sin(th) * L);
        gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(.75, "rgba(255,255,255,.85)"); gr.addColorStop(1, "rgba(255,255,255,0)");
        l.fillStyle = gr; l.globalAlpha = Math.min(1, dt / 16.7) * .06 * k;
        for (let i = 0; i < 14; i++) {
          const h = hw * (1 - i * .065);
          l.beginPath(); l.moveTo(ax, ay);
          l.lineTo(ax + Math.cos(th - h) * L, ay + Math.sin(th - h) * L);
          l.lineTo(ax + Math.cos(th + h) * L, ay + Math.sin(th + h) * L);
          l.closePath(); l.fill();
        }
        l.globalAlpha = 1;
      }
      const glow = (x, y, r, a) => {
        if (a <= .001) return;
        const gr = c.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, `rgba(255,244,205,${.95 * a})`); gr.addColorStop(.22, `rgba(253,200,50,${.6 * a})`); gr.addColorStop(1, "rgba(253,190,16,0)");
        c.fillStyle = gr; c.fillRect(x - r, y - r, r * 2, r * 2);
      };
      function draw() {
        if (!(vw > 0 && vh > 0)) return;
        const g = geom();
        c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, vw, vh);
        // buio in sala, con il muro illuminato dove è passato il fascio
        c.globalCompositeOperation = "source-over"; c.globalAlpha = 1 - ease(clamp((vt - T.d0) / (T.d1 - T.d0))); c.fillStyle = "#020e16"; c.fillRect(0, 0, vw, vh);
        c.globalCompositeOperation = "destination-out"; c.globalAlpha = 1;
        c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(lit, 0, 0); c.setTransform(dpr, 0, 0, dpr, 0, 0);
        // il faro: dal primo piano fino alla sua posizione nel logo
        const b = ease(clamp((vt - T.b0) / (T.b1 - T.b0))), appear = ease(clamp(vt / 600));
        const S = Math.exp(lerp(Math.log(Math.min(vw, vh) * .42 / g.dw), 0, b));
        const px = lerp(vw / 2, g.cx, b), py = lerp(vh / 2, g.cy, b);
        const turn = ease(clamp((vt - 1000) / 1000)) * (1 - ease(clamp((vt - T.d0) / 700)));
        const front = appear * (1 - ease(clamp((vt - 1000) / 1000)));
        c.globalCompositeOperation = "lighter";
        glow(px, py, S * g.dw * (2.4 + .12 * Math.sin(vt / 130)), front);                                  // luce verso chi guarda
        glow(px, py, S * g.dw * 1.7, .5 * appear * (1 - ease(clamp((vt - T.d0) / 600))));                // alone della lampada
        c.globalCompositeOperation = "source-over"; c.globalAlpha = appear;
        c.save(); c.translate(px, py); c.rotate(-.32 * turn); c.scale(1 - .58 * turn, 1);
        c.drawImage(dotImg, -S * g.dw / 2, -S * g.dh / 2, S * g.dw, S * g.dh); c.restore();
        c.globalAlpha = 1;
      }
      function end() {
        cv.remove(); logo.style.clipPath = ""; lampBusy = false;
        if (pendingGo) { pendingGo = false; setTimeout(playIntro, 200); }
      }
      if (qa != null) { fit(); while (vt < qa) sim(16); draw(); return; }   // solo per controlli: ?lamp=1800
      const frame = now => {
        const dt = Math.min(50, now - last) * (pendingGo ? 3 : 1); last = now;
        try { sim(dt); draw(); } catch (err) { end(); return; }
        if (vt < T.d1) requestAnimationFrame(frame); else end();
      };
      requestAnimationFrame(frame);
    }
  }

  /* ---- 2. Lavori: nastro che scorre da solo, trascinabile, con filtri ---- */
  const strip = $("#strip"), track = $("#track");
  const base = $$(".w-card", track);
  let W = 1, x = 0, vx = 0, dragging = false, hovering = false, visible = false, moved = 0, filter = "all", last = 0;
  const AUTO = reduce ? 0 : 70; // px al secondo
  const gap = () => parseFloat(getComputedStyle(track).columnGap) || 24;

  function build() {
    track.replaceChildren();
    const list = base.filter(c => filter === "all" || c.dataset.cat === filter);
    if (!list.length) return;
    list.forEach(c => track.appendChild(c));
    W = track.getBoundingClientRect().width + gap();
    const copies = Math.max(2, Math.ceil(innerWidth / W) + 1);
    for (let k = 0; k < copies; k++) list.forEach(c => {
      const cl = c.cloneNode(true);
      cl.setAttribute("aria-hidden", "true"); cl.querySelectorAll("[id]").forEach(n => n.removeAttribute("id"));
      cl.querySelectorAll("button").forEach(b => b.remove());
      const v = cl.querySelector("video");
      if (v) { const im = document.createElement("img"); im.src = v.getAttribute("poster"); im.alt = ""; im.draggable = false; v.replaceWith(im); }
      track.appendChild(cl);
    });
    x = 0;
  }

  function loop(now) {
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    if (visible && !document.hidden) {
      if (!dragging) {
        const target = hovering ? 0 : AUTO;
        vx += (target - vx) * Math.min(1, dt * 2.6);
        x -= vx * dt;
      }
      if (x <= -W) x += W; if (x > 0) x -= W;
      track.style.transform = `translate3d(${x}px,0,0)`;
    }
    requestAnimationFrame(loop);
  }
  new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; }), { rootMargin: "100px" }).observe(strip);

  // trascinamento con inerzia (mouse e touch)
  let lx = 0, lt = 0;
  strip.addEventListener("pointerdown", e => {
    if (e.target.closest(".snd")) return;
    dragging = true; moved = 0; lx = e.clientX; lt = performance.now(); vx = 0;
    strip.classList.add("drag"); strip.setPointerCapture(e.pointerId);
  });
  strip.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - lx, now = performance.now(), dt = Math.max(1, now - lt) / 1000;
    moved += Math.abs(dx); x += dx; vx = lerp(vx, -dx / dt, .35); lx = e.clientX; lt = now;
  });
  const endDrag = () => { if (dragging) { dragging = false; strip.classList.remove("drag"); vx = clamp(vx, -3500, 3500); } };
  strip.addEventListener("pointerup", endDrag); strip.addEventListener("pointercancel", endDrag);
  strip.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") hovering = true; });
  strip.addEventListener("pointerleave", () => { hovering = false; });
  strip.addEventListener("click", e => { if (moved > 6) { e.stopPropagation(); e.preventDefault(); } }, true);
  // trackpad orizzontale / frecce / tastiera
  strip.addEventListener("wheel", e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); vx += e.deltaX * 5; } }, { passive: false });
  const nudge = d => { vx += d * 1900; };
  $("#prevW").addEventListener("click", () => nudge(-1));
  $("#nextW").addEventListener("click", () => nudge(1));
  strip.addEventListener("keydown", e => { if (e.key === "ArrowRight") { nudge(1); e.preventDefault(); } if (e.key === "ArrowLeft") { nudge(-1); e.preventDefault(); } });
  // filtri
  $$(".filters button").forEach(b => b.addEventListener("click", () => {
    filter = b.dataset.f;
    $$(".filters button").forEach(o => o.setAttribute("aria-pressed", String(o === b)));
    track.classList.add("swap");
    setTimeout(() => { build(); track.classList.remove("swap"); }, 300);
  }));
  if (reduce) works.classList.add("no-anim");

  /* ---- 3. Marquee guidato dalla velocità di scroll ---- */
  const mq = $$(".mq > div").map(el => {
    el.innerHTML = el.innerHTML.repeat(3);
    return { el, x: 0, dir: +el.parentElement.dataset.dir, w: 1 };
  });
  let lastY = scrollY, vel = 0;
  function mqLoop() {
    const dy = scrollY - lastY; lastY = scrollY;
    vel = lerp(vel, dy, .12);
    mq.forEach(m => {
      if (!m.w || m.w === 1) m.w = m.el.scrollWidth / 3;
      m.x += m.dir * (.7 + Math.abs(vel) * .35) * (vel < -.5 ? -1 : 1);
      if (m.x <= -m.w) m.x += m.w;
      if (m.x >= 0) m.x -= m.w;
      m.el.style.transform = `translate3d(${m.x}px,0,0)`;
    });
    requestAnimationFrame(mqLoop);
  }
  if (!reduce) requestAnimationFrame(mqLoop);

  /* ---- 4. Testo che si accende + linea del processo ---- */
  const scrub = $("#scrub");
  scrub.innerHTML = scrub.textContent.trim().split(/\s+/).map(w => `<span class="sw">${w}</span>`).join(" ");
  const sw = $$(".sw", scrub), flow = $("#flow"), fill = $("#flowFill");
  function textFrame() {
    const r = scrub.getBoundingClientRect();
    const k = Math.round(clamp((vh * .85 - r.top) / (r.height + vh * .3)) * sw.length);
    sw.forEach((el, i) => el.classList.toggle("on", i < k));
    const f = flow.getBoundingClientRect();
    fill.style.transform = `scaleX(${clamp((vh * .8 - f.top) / (vh * .5))})`;
    // spotlight del preventivo
  }

  const progressFrame = () => { progress.style.transform = `scaleX(${clamp(scrollY / (document.documentElement.scrollHeight - vh))})`; };
  const frame = () => {
    progressFrame(); textFrame();
    if (played && !animating && scrollY <= 1) armIntro();   // tornando in cima riappare il logo grande
  };
  let tick = false;
  const req = () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; frame(); }); } };
  const layout = () => { measure(); applyIntro(); build(); frame(); };
  addEventListener("scroll", req, { passive: true });
  let rt; addEventListener("resize", () => { measure(); applyIntro(); clearTimeout(rt); rt = setTimeout(build, 200); frame(); });
    if (document.fonts) document.fonts.ready.then(() => { measure(); applyIntro(); build(); });
  layout();
  if (lampWanted) { const q = new URLSearchParams(location.search).get("lamp"); startLamp(q === null ? null : +q); }
  requestAnimationFrame(loop);

  /* ---- 5. Comparsa allo scroll ---- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("in"); io.unobserve(e.target);
      setTimeout(() => e.target.classList.add("rdy"), 1500);
    }
  }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
  $$(".rv").forEach(el => io.observe(el));

  /* ---- 6. Voce di menu attiva ---- */
  const links = $$(".nav a");
  const secs = links.map(a => a.dataset.open ? null : $(a.getAttribute("href")));
  const navIo = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach((a, i) => a.classList.toggle("act", secs[i] === e.target));
  }), { rootMargin: "-45% 0px -50% 0px" });
  secs.forEach(s => s && navIo.observe(s));

  /* ---- 7. Inclinazione delle card e pulsanti magnetici ---- */
  if (fine && !reduce) {
    $$(".tilt").forEach(el => {
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transition = "transform .12s linear";
        el.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg) translateY(-4px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transition = "transform .6s var(--ease)"; el.style.transform = ""; });
    });
    $$(".mag").forEach(el => {
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .32}px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transition = "transform .5s var(--ease), background .3s, color .3s, border-color .3s"; el.style.transform = ""; setTimeout(() => el.style.transition = "", 500); });
    });
    const q = $("#preventivo"), qbg = $(".quote-bg");
    q.addEventListener("pointermove", e => {
      const r = q.getBoundingClientRect();
      qbg.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
      qbg.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
    });
  }

  /* ---- 8. Menu mobile ---- */
  const burger = $("#burger"), nav = $("#nav");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  $$("a", nav).forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }));

  /* ---- 9. Video e lightbox ---- */
  const reel = $("#reel"), snd = $("#snd");
  new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { reel.preload = "auto"; reel.play().catch(() => {}); } else reel.pause();
  }), { threshold: .4 }).observe(reel);
  snd.addEventListener("click", e => {
    e.stopPropagation();
    reel.muted = !reel.muted;
    snd.setAttribute("aria-pressed", String(!reel.muted));
    snd.textContent = reel.muted ? "Audio off" : "Audio on";
    snd.setAttribute("aria-label", reel.muted ? "Attiva l’audio" : "Disattiva l’audio");
  });
  const lb = $("#lb"), lbi = $("#lbi");
  const closeLb = () => { lb.hidden = true; lbi.removeAttribute("src"); };
  track.addEventListener("click", e => {
    const c = e.target.closest(".w-card:not(.w-video)"); if (!c) return;
    const im = $("img", c); lbi.src = im.src; lbi.alt = im.alt; lb.hidden = false;
  });
  lb.addEventListener("click", closeLb);
  addEventListener("keydown", e => { if (e.key === "Escape") closeLb(); });

  /* ---- 10. Recapiti ---- */
  const set = (id, href) => { const a = $(id); if (a) a.href = href; };
  set("#lnkIg", "https://www.instagram.com/" + CONTACT.instagram + "/");
  set("#lnkFb", "https://www.facebook.com/" + CONTACT.facebook);
  set("#lnkLi", "https://www.linkedin.com/" + CONTACT.linkedin);
  set("#lnkWa", "https://api.whatsapp.com/send?phone=" + CONTACT.whatsapp);
  $$(".mail").forEach(a => { a.href = "mailto:" + CONTACT.email; a.textContent = CONTACT.email; });
  $$(".yr").forEach(y => y.textContent = new Date().getFullYear());

  /* ================= CONFIGURATORE PREVENTIVO ================= */
  const st = { seg: "small", pkg: { small: "start", business: "business" }, add: {} };
  const seg = $("#seg"), pkgsEl = $("#pkgs"), addEl = $("#addons"), sum = $("#summary"), pkgNote = $("#pkgNote");
  const curPkg = () => PACKAGES[st.seg].find(p => p.id === st.pkg[st.seg]);
  const priceTxt = n => SHOW_PRICES ? eur(n) : "su preventivo";

  function renderPkgs() {
    const list = PACKAGES[st.seg];
    pkgsEl.className = "pkgs" + (list.length === 3 ? " three" : "");
    pkgsEl.innerHTML = list.map((p, i) => `
      <button class="pkg" role="radio" type="button" data-id="${p.id}" aria-checked="${p.id === st.pkg[st.seg]}" style="--i:${i}">
        <span class="top"><span class="name">${p.name}</span><span class="tick"><svg viewBox="0 0 16 16"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg></span></span>
        <span class="price">${SHOW_PRICES ? eur(p.price) + " <small>/ mese</small>" : "<small>su preventivo</small>"}</span>
        <ul>${p.hl.map(h => `<li>${h}</li>`).join("")}</ul>
        <span class="full"><div><ul>${p.all.map(h => `<li>${h}</li>`).join("")}</ul></div></span>
        <span class="more">${p.id === st.pkg[st.seg] ? "Selezionato" : "Seleziona"}</span>
      </button>`).join("");
    pkgNote.textContent = st.seg === "small"
      ? "Le campagne pubblicitarie (ADV) sono un extra sui pacchetti Start, Medio e Pro; nel Premium sono comprese, con budget da 200 € minimo."
      : "Il budget ADV indicato è compreso nel prezzo mensile e usato solo per le campagne; se non viene speso interamente, la quota si accumula per i mesi successivi.";
    $$(".pkg", pkgsEl).forEach(b => {
      b.addEventListener("click", () => { st.pkg[st.seg] = b.dataset.id; renderPkgs(); renderSummary(); });
      b.addEventListener("pointermove", e => {
        const r = b.getBoundingClientRect();
        b.style.setProperty("--px", (e.clientX - r.left) + "px"); b.style.setProperty("--py", (e.clientY - r.top) + "px");
      });
    });
  }

  function renderAddons() {
    addEl.innerHTML = ADDONS.map(a => `
      <div class="addon${st.add[a.id] ? " on" : ""}" data-id="${a.id}">
        <b>${a.name}</b><span>${SHOW_PRICES ? eur(a.price) : "su preventivo"}</span>
        <div class="step"><button type="button" data-d="-1" aria-label="Meno ${a.name}">−</button><output>${st.add[a.id] || 0}</output><button type="button" data-d="1" aria-label="Più ${a.name}">+</button></div>
      </div>`).join("");
    $$(".addon", addEl).forEach(el => $$("button", el).forEach(b => b.addEventListener("click", () => {
      const id = el.dataset.id, n = clamp((st.add[id] || 0) + +b.dataset.d, 0, 20);
      st.add[id] = n; $("output", el).textContent = n; el.classList.toggle("on", n > 0); renderSummary();
    })));
  }

  const addonLines = () => ADDONS.filter(a => st.add[a.id]).map(a => ({ ...a, n: st.add[a.id] }));
  const totals = () => {
    const m = curPkg().price, u = addonLines().reduce((s, a) => s + a.price * a.n, 0);
    return { m, u, tot: m + u };
  };

  let shown = 0, raf;
  function countTo(el, to) {
    cancelAnimationFrame(raf);
    const from = shown, t0 = performance.now();
    const step = t => {
      const p = clamp((t - t0) / 600), v = Math.round(lerp(from, to, 1 - Math.pow(1 - p, 3)));
      el.textContent = eur(v); shown = v;
      if (p < 1) raf = requestAnimationFrame(step);
    };
    reduce ? (el.textContent = eur(to), shown = to) : (raf = requestAnimationFrame(step));
  }

  function renderSummary() {
    const p = curPkg(), t = totals(), lines = addonLines();
    sum.innerHTML = `
      <h3>Il tuo preventivo</h3>
      <div class="row"><span>Tipo</span><span>${st.seg === "small" ? "Piccola realtà" : "Profilo Business"}</span></div>
      <div class="row"><span>Pacchetto</span><span>${p.name}${SHOW_PRICES ? " · " + eur(p.price) + "/mese" : ""}</span></div>
      ${lines.map(a => `<div class="row"><span>${a.n}× ${a.name}</span><span>${SHOW_PRICES ? eur(a.price * a.n) : "su preventivo"}</span></div>`).join("")}
      ${SHOW_PRICES ? `<div class="row tot"><span>Stima primo mese</span><span id="totV">${eur(shown)}</span></div>` : ""}
      <p class="fine">Stima indicativa, non vincolante: il preventivo definitivo viene confermato dopo un confronto con il team. Fatturazione e IVA da definire nel preventivo.</p>`;
    if (SHOW_PRICES) countTo($("#totV"), t.tot);
  }

  function setSeg(k) {
    st.seg = k; seg.dataset.v = k;
    $$("button", seg).forEach(b => b.setAttribute("aria-checked", String(b.dataset.k === k)));
    renderPkgs(); renderSummary();
  }
  $$("button", seg).forEach(b => b.addEventListener("click", () => setSeg(b.dataset.k)));

  function buildMsg() {
    const d = Object.fromEntries(new FormData($("#qform"))), p = curPkg(), t = totals(), lines = addonLines();
    return [
      "Richiesta di preventivo — LUMI", "",
      `Nome: ${d.nome}`, `Attività: ${d.attivita}`, `Email: ${d.email}`, d.tel ? `Telefono: ${d.tel}` : "", "",
      `Tipo: ${st.seg === "small" ? "Piccola realtà" : "Profilo Business"}`,
      `Pacchetto: ${p.name}${SHOW_PRICES ? " (" + eur(p.price) + "/mese)" : ""}`,
      lines.length ? "Grafiche a consumo: " + lines.map(a => `${a.n}× ${a.name}`).join(", ") : "",
      SHOW_PRICES ? `Stima primo mese: ${eur(t.tot)}` : "",
      d.note ? "\nNote: " + d.note : ""
    ].filter((l, i, a) => l !== "" || (a[i - 1] !== "" && i)).join("\n");
  }
  const qMsg = $("#qMsg"), qform = $("#qform");
  const valid = wa => {
    const d = Object.fromEntries(new FormData(qform));
    if (!d.nome.trim() || !d.attivita.trim()) return "Inserisci nome e attività.";
    if (!wa && !/^\S+@\S+\.\S+$/.test(d.email)) return "Inserisci un’email valida.";
    return "";
  };
  qform.addEventListener("submit", e => {
    e.preventDefault();
    const err = valid(false); if (err) { qMsg.textContent = err; return; }
    location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Richiesta di preventivo — " + new FormData(qform).get("attivita"))}&body=${encodeURIComponent(buildMsg())}`;
    qMsg.textContent = "Si apre il tuo programma di posta: premi invio per inviare la richiesta.";
  });
  $("#waBtn").addEventListener("click", () => {
    const err = valid(true); if (err) { qMsg.textContent = err; return; }
    open(`https://api.whatsapp.com/send?phone=${CONTACT.whatsapp}&text=${encodeURIComponent(buildMsg())}`, "_blank", "noopener");
    qMsg.textContent = "Si apre WhatsApp con la tua richiesta già scritta.";
  });

  renderPkgs(); renderAddons(); renderSummary();

  /* ================= PANNELLO PREVENTIVO (si apre al clic) ================= */
  const panel = $("#preventivo"), px = $("#qpx"), panes = [$("#pane1"), $("#pane2")], tabs = [$("#tab1"), $("#tab2")];
  let lastFocus = null, isOpen = false;
  function setTab(i) {
    panes.forEach((p, k) => { p.hidden = k !== i; tabs[k].setAttribute("aria-selected", String(k === i)); });
    panel.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    if (i === 1) renderSummary();
  }
  function openUI(tab = 0) {
    if (isOpen) return;
    isOpen = true; lastFocus = document.activeElement;
    panel.inert = false; panel.classList.add("open");
    document.body.style.overflow = "hidden";
    setTab(tab); setTimeout(() => px.focus({ preventScroll: true }), 500);
  }
  function closeUI() {
    if (!isOpen) return;
    isOpen = false; panel.classList.remove("open"); panel.inert = true;
    document.body.style.overflow = "";
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }
  const open = () => { if (location.hash !== "#preventivo") history.pushState(null, "", "#preventivo"); openUI(); };
  const close = () => { if (location.hash === "#preventivo") history.back(); else closeUI(); };
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-open]");
    if (a) { e.preventDefault(); nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); open(); }
  });
  px.addEventListener("click", close);
  addEventListener("popstate", () => (location.hash === "#preventivo" ? openUI() : closeUI()));
  addEventListener("keydown", e => { if (e.key === "Escape" && isOpen && lb.hidden) close(); });
  tabs.forEach((t, i) => t.addEventListener("click", () => setTab(i)));
  $("#goNext").addEventListener("click", () => setTab(1));
  $("#goPrev").addEventListener("click", () => setTab(0));
  if (location.hash === "#preventivo") openUI();
})();
