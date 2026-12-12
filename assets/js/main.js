/* ============================================================
   Acero Agronegócios: animações e interações da landing page
   (mesma base do site do Ed Faria: GSAP + ScrollTrigger)
   1. Menu (âncoras, seção ativa, mobile, fundo ao rolar)
   2. Intro com a logo (1x por sessão)
   3. Capa (linhas de lavoura)
   4. Animações no scroll
   5. Sobre ("Conheça nossa história") e linha do tempo
   6. Seletor de unidades
   7. Trabalhe Conosco (validação do PDF e mensagens)
   8. Eventos, projetos e pessoas (galeria com filtros e foto ampliada)
   ============================================================ */

(() => {
  "use strict";

  /* ---------- CONFIGURAÇÃO (edite aqui) ---------- */

  const INTRO_KEY = "acero_intro_done";
  const INTRO_ONCE_PER_SESSION = true;
  const MAX_PDF_MB = 5; // tamanho máximo da ficha anexada

  // Destino das candidaturas: pendente com o RH (e-mail ou sistema).
  // Enquanto estiver vazio, o formulário só valida e mostra a mensagem de sucesso.
  const TRABALHE_ENDPOINT = "";

  const MSG_SUCESSO = "Sua candidatura foi enviada. Obrigado pelo interesse em fazer parte da Acero.";
  const MSG_ERRO_PDF = "Confira se a ficha está em PDF e tente anexá-la novamente.";
  const MSG_ERRO_CAMPOS = "Preencha os campos obrigatórios e aceite a Política de Privacidade para continuar.";
  const MSG_ERRO_ENVIO = "Não foi possível enviar agora. Tente novamente em alguns minutos.";

  const hasGsap = typeof window.gsap !== "undefined";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];

  /* ---------- 1. MENU ---------- */

  const nav = $("#nav");
  const onScroll = () => nav && nav.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const toggle = $("#nav-toggle");
  const links = $("#nav-links");
  function setMenu(open) {
    links.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    document.body.classList.toggle("is-locked", open);
    if (open && hasGsap && !reduceMotion) {
      gsap.fromTo(links.children, { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power3.out", stagger: 0.05, delay: 0.15 });
    }
  }
  if (toggle && links) {
    toggle.addEventListener("click", () => setMenu(!links.classList.contains("is-open")));
    links.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && links.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
    });
    window.matchMedia("(min-width: 981px)").addEventListener("change", (e) => {
      if (e.matches) {
        setMenu(false);
        if (hasGsap) gsap.set(links.children, { clearProps: "all" });
      }
    });
  }

  // seção ativa no menu (a área "Sobre" agrupa história, diretoria e diretrizes)
  const navLinks = $$("[data-nav]");
  const spyTargets = navLinks.map((a) => $("#" + a.dataset.nav)).filter(Boolean);
  if ("IntersectionObserver" in window && spyTargets.length) {
    const visible = new Map();
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => visible.set(en.target.id, en.isIntersecting));
      const current = spyTargets.find((t) => visible.get(t.id));
      navLinks.forEach((a) => {
        if (current && a.dataset.nav === current.id) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    spyTargets.forEach((t) => spy.observe(t));
  }

  /* ---------- 3. CAPA ---------- */

  // linhas de lavoura convergindo para o horizonte (grafismo no lugar da foto)
  function buildField() {
    const svg = $("#field");
    if (!svg) return [];
    const NS = "http://www.w3.org/2000/svg";
    const vx = 1060, vy = 300; // ponto de fuga
    const paths = [];
    for (let i = 0; i < 16; i++) {
      const x0 = -420 + i * 105;
      const cx = x0 + (vx - x0) * 0.62;
      const cy = 900 - (900 - vy) * 0.18;
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", "M" + x0 + " 900 Q" + cx.toFixed(1) + " " + cy.toFixed(1) + " " + vx + " " + vy);
      if (i === 10) p.classList.add("is-green");
      svg.appendChild(p);
      paths.push(p);
    }
    return paths;
  }
  const fieldPaths = buildField();

  function drawField(paths) {
    if (!paths.length || !hasGsap || reduceMotion) return;
    paths.forEach((p) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = len;
      p.style.strokeDashoffset = len;
    });
    gsap.to(paths, { strokeDashoffset: 0, duration: 2.2, ease: "power3.inOut", stagger: 0.06 });
  }

  function revealHero() {
    if (!hasGsap) return;
    const heroItems = $$(".hero .reveal-up");
    if (heroItems.length && !reduceMotion) {
      gsap.from(heroItems, { y: 46, opacity: 0, duration: 1, ease: "power4.out", stagger: 0.1, delay: 0.1 });
    }
    gsap.from(".nav", { opacity: 0, duration: 0.8, ease: "power2.out", clearProps: "opacity" });
    drawField(fieldPaths);
  }

  if (hasGsap && !reduceMotion && $(".hero__field")) {
    gsap.to(".hero__content", {
      yPercent: -10, opacity: 0.3, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
    gsap.to(".hero__field", {
      yPercent: 12, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
  }

  /* ---------- 2. INTRO ---------- */

  const intro = $("#intro");
  const introLogo = $("#intro-logo");
  let introEnded = false;

  function endIntro(instant = false) {
    if (introEnded) return;
    introEnded = true;
    try { sessionStorage.setItem(INTRO_KEY, "1"); } catch (_) {}
    document.body.classList.remove("is-intro");
    if (intro) {
      if (instant || !hasGsap) intro.remove();
      else gsap.to(intro, { autoAlpha: 0, duration: 0.6, ease: "power2.inOut", onComplete: () => intro.remove() });
    }
    revealHero();
  }

  function playIntro() {
    gsap.timeline({ onComplete: () => endIntro() })
      .fromTo(introLogo, { opacity: 0, scale: 0.88 }, { opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" }, 0.2)
      .to(introLogo, { opacity: 0, scale: 1.04, duration: 0.4, ease: "power2.in" }, "+=0.55");
  }

  /* ---------- 4. SCROLL ---------- */

  // Quebra em palavras (preserva <strong> etc.)
  function splitWords(el) {
    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(" "));
            const w = document.createElement("span");
            w.className = "w";
            w.textContent = part;
            frag.appendChild(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1) {
          walk(child);
        }
      });
    };
    walk(el);
    return el.querySelectorAll(".w");
  }

  function setupScroll() {
    if (!hasGsap || reduceMotion) return;
    $$(".reveal-up").forEach((el) => {
      if (el.closest(".hero")) return;
      gsap.from(el, {
        y: 28, opacity: 0, duration: 1.1, ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 90%" },
      });
    });

    $$(".split-words").forEach((el) => {
      const words = splitWords(el);
      gsap.fromTo(words, { opacity: 0.2 }, {
        opacity: 1, stagger: 0.05, ease: "none",
        scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 55%", scrub: true },
      });
    });

    // contadores (data-count, data-prefix, data-suffix)
    $$("[data-count]").forEach((el) => {
      const obj = { v: 0 };
      const pre = el.dataset.prefix || "";
      const suf = el.dataset.suffix || "";
      const target = +el.dataset.count;
      // anos (ex.: 2002) sem separador de milhar; números grandes com ponto
      const fmt = (n) => pre + (target < 10000 ? String(Math.round(n)) : Math.round(n).toLocaleString("pt-BR")) + suf;
      el.textContent = fmt(0);
      gsap.to(obj, {
        v: target, duration: 1.8, ease: "power2.out",
        onUpdate: () => (el.textContent = fmt(obj.v)),
        scrollTrigger: { trigger: el, start: "top 92%" },
      });
    });
  }

  const refresh = () => { if (window.ScrollTrigger) ScrollTrigger.refresh(); };

  /* ---------- 5. SOBRE + LINHA DO TEMPO ---------- */

  const aboutBtn = $("#about-toggle");
  const aboutMore = $("#about-more");
  if (aboutBtn && aboutMore) {
    const label = $(".about-toggle__label", aboutBtn);
    aboutBtn.addEventListener("click", () => {
      const open = aboutBtn.getAttribute("aria-expanded") !== "true";
      aboutBtn.setAttribute("aria-expanded", open);
      if (label) label.textContent = open ? "Mostrar menos" : "Conheça nossa história";
      if (open) {
        aboutMore.hidden = false;
        if (hasGsap && !reduceMotion) gsap.fromTo(aboutMore, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: 0.6, ease: "power3.out", onComplete: refresh });
        else refresh();
      } else if (hasGsap && !reduceMotion) {
        gsap.to(aboutMore, { height: 0, opacity: 0, duration: 0.4, ease: "power2.in", onComplete: () => { aboutMore.hidden = true; gsap.set(aboutMore, { clearProps: "all" }); refresh(); } });
      } else { aboutMore.hidden = true; refresh(); }
    });
  }

  // linha do tempo: um ano aberto por vez + abertura suave
  const tls = $$("#timeline details");
  tls.forEach((d) => {
    const summary = $("summary", d);
    const body = $(".tl__body", d);
    summary.addEventListener("click", (e) => {
      if (!hasGsap || reduceMotion) {
        if (!d.open) tls.forEach((o) => { if (o !== d) o.open = false; });
        setTimeout(refresh, 0);
        return;
      }
      e.preventDefault();
      if (d.open) {
        gsap.to(body, { height: 0, opacity: 0, duration: 0.35, ease: "power2.in", onComplete: () => { d.open = false; gsap.set(body, { clearProps: "all" }); refresh(); } });
      } else {
        tls.forEach((o) => { if (o !== d && o.open) o.open = false; });
        d.open = true;
        gsap.fromTo(body, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: 0.5, ease: "power3.out", onComplete: refresh });
      }
    });
  });

  /* ---------- 6. UNIDADES ---------- */

  const unitBtns = $$("[data-unit]");
  const unitCards = $$("[data-unit-card]");
  function showUnit(id, animate = true) {
    const card = unitCards.find((c) => c.dataset.unitCard === id);
    if (!card) return;
    unitBtns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.unit === id));
    unitCards.forEach((c) => c.classList.toggle("is-active", c === card));
    if (animate && hasGsap && !reduceMotion) {
      gsap.fromTo(card, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" });
    }
    refresh();
  }
  unitBtns.forEach((b) => b.addEventListener("click", () => showUnit(b.dataset.unit)));
  // link direto para uma unidade (ex.: index.html#unidade-jaiba)
  const fromHash = location.hash.match(/^#unidade-(.+)$/);
  if (fromHash) showUnit(fromHash[1], false);

  /* ---------- 7. TRABALHE CONOSCO ---------- */

  const formTrabalhe = $("#form-trabalhe");
  if (formTrabalhe) {
    const status = $("#trabalhe-status");
    const file = $("#t-ficha");
    const say = (msg, isError) => {
      status.textContent = msg;
      status.classList.toggle("is-error", !!isError);
      status.hidden = false;
    };
    const isPdf = (f) => !!f && (f.type === "application/pdf" || /\.pdf$/i.test(f.name)) && f.size <= MAX_PDF_MB * 1024 * 1024;

    file.addEventListener("change", () => {
      const f = file.files[0];
      const ok = !f || isPdf(f);
      file.setAttribute("aria-invalid", !ok);
      if (!ok) say(MSG_ERRO_PDF, true);
      else if (status.classList.contains("is-error")) status.hidden = true;
    });

    formTrabalhe.addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = file.files[0];
      if (f && !isPdf(f)) { file.setAttribute("aria-invalid", "true"); say(MSG_ERRO_PDF, true); file.focus(); return; }
      if (!formTrabalhe.checkValidity()) {
        const firstBad = formTrabalhe.querySelector(":invalid");
        if (firstBad === file) say(MSG_ERRO_PDF, true);
        else say(MSG_ERRO_CAMPOS, true);
        if (firstBad) firstBad.focus();
        return;
      }
      if (TRABALHE_ENDPOINT) {
        try {
          const res = await fetch(TRABALHE_ENDPOINT, { method: "POST", body: new FormData(formTrabalhe) });
          if (!res.ok) throw new Error(res.status);
        } catch (_) { say(MSG_ERRO_ENVIO, true); return; }
      }
      say(MSG_SUCESSO, false);
      formTrabalhe.reset();
      file.removeAttribute("aria-invalid");
    });
  }

  /* ---------- manifesto: linhas de lavoura se desenham ao entrar na tela ---------- */
  const mfPaths = $$(".manifesto__field path");
  if (mfPaths.length && hasGsap && window.ScrollTrigger && !reduceMotion) {
    mfPaths.forEach((p) => { const len = p.getTotalLength(); p.style.strokeDasharray = len; p.style.strokeDashoffset = len; });
    gsap.to(mfPaths, {
      strokeDashoffset: 0, duration: 2, ease: "power3.inOut", stagger: 0.05,
      scrollTrigger: { trigger: ".manifesto", start: "top 75%" },
    });
    gsap.fromTo(".manifesto__field", { yPercent: -6 }, {
      yPercent: 6, ease: "none",
      scrollTrigger: { trigger: ".manifesto", start: "top bottom", end: "bottom top", scrub: true },
    });
  }

  /* ---------- 8. EVENTOS, PROJETOS E PESSOAS (galeria + foto ampliada) ---------- */
  const gallery = $("#gallery");
  if (gallery) {
    const items = $$(".gallery__item", gallery);
    const filterBtns = $$(".gallery-filters .filter");

    // fotos entram aos poucos conforme o scroll (como no site do Ed Faria)
    if (hasGsap && window.ScrollTrigger && !reduceMotion) {
      gsap.set(items, { opacity: 0 });
      ScrollTrigger.batch(items, {
        start: "top 94%",
        onEnter: (batch) => gsap.fromTo(batch, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.06 }),
      });
    }

    const applyFilter = (f) => {
      items.forEach((it) => it.classList.toggle("is-hidden", f !== "todos" && it.dataset.cat !== f));
      if (hasGsap) gsap.set(items, { opacity: 1, y: 0 });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    };
    filterBtns.forEach((btn) =>
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn));
        const f = btn.dataset.filter;
        if (!hasGsap || reduceMotion) return applyFilter(f);
        gsap.to(gallery, {
          opacity: 0, y: 20, duration: 0.25, ease: "power2.in",
          onComplete: () => {
            applyFilter(f);
            gsap.to(gallery, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" });
          },
        });
      })
    );

    // foto ampliada
    const lb = $("#lightbox");
    const lbImg = $("#lb-img");
    const lbCap = $("#lb-cap");
    let current = 0;
    let opener = null;
    const visible = () => items.filter((it) => !it.classList.contains("is-hidden"));

    function showPhoto(idx) {
      const list = visible();
      current = (idx + list.length) % list.length;
      const it = list[current];
      const img = $("img", it);
      lbImg.src = img.dataset.full || img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = `${it.dataset.label} · ${current + 1}/${list.length}`;
      if (hasGsap && !reduceMotion) gsap.fromTo(lbImg, { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" });
      // já deixa a próxima carregando
      const next = $("img", list[(current + 1) % list.length]);
      if (next) new Image().src = next.dataset.full || next.src;
    }
    function openLb(item) {
      opener = $(".gallery__open", item);
      lb.hidden = false;
      document.body.classList.add("is-locked");
      if (hasGsap && !reduceMotion) gsap.fromTo(lb, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      showPhoto(visible().indexOf(item));
      $("#lb-close").focus();
    }
    function closeLb() {
      const done = () => { lb.hidden = true; lbImg.removeAttribute("src"); };
      if (hasGsap && !reduceMotion) gsap.to(lb, { opacity: 0, duration: 0.25, onComplete: done });
      else done();
      document.body.classList.remove("is-locked");
      if (opener) opener.focus();
    }
    gallery.addEventListener("click", (e) => {
      const item = e.target.closest(".gallery__item");
      if (item) openLb(item);
    });
    $("#lb-close").addEventListener("click", closeLb);
    $("#lb-prev").addEventListener("click", () => showPhoto(current - 1));
    $("#lb-next").addEventListener("click", () => showPhoto(current + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") showPhoto(current - 1);
      if (e.key === "ArrowRight") showPhoto(current + 1);
      // mantém o foco dentro da foto ampliada
      if (e.key === "Tab") {
        const f = $$("button", lb);
        const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
    // arrastar para o lado no celular
    let touchX = null;
    lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) showPhoto(current + (dx < 0 ? 1 : -1));
      touchX = null;
    });
  }

  /* ---------- capa versão B: carrossel de banners ---------- */
  const banner = $("#banner");
  if (banner) {
    const slides = $$(".banner__slide", banner);
    const box = banner.closest(".hero-banner");
    const dots = $$(".banner__dot", box);
    let current = 0, timer = null;
    // os banners pesam ~1,2 MB cada (sem compressão): carrega só o atual e o próximo
    const load = (k) => {
      const img = slides[(k + slides.length) % slides.length].querySelector("img[data-src]");
      if (!img) return;
      img.srcset = img.dataset.srcset; img.src = img.dataset.src;
      img.removeAttribute("data-src"); img.removeAttribute("data-srcset");
    };
    const go = (i) => {
      current = (i + slides.length) % slides.length;
      load(current); load(current + 1);
      slides.forEach((s, k) => { s.classList.toggle("is-active", k === current); s.setAttribute("aria-hidden", k !== current); });
      dots.forEach((d, k) => d.setAttribute("aria-current", k === current));
    };
    const stop = () => { clearInterval(timer); timer = null; };
    const play = () => { if (!reduceMotion && !timer) timer = setInterval(() => go(current + 1), 6000); };
    dots.forEach((d, k) => d.addEventListener("click", () => { stop(); go(k); play(); }));
    banner.addEventListener("mouseenter", stop);
    banner.addEventListener("mouseleave", play);
    banner.addEventListener("focusin", stop);
    // arrastar com o dedo no celular
    let x0 = null;
    banner.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    banner.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { stop(); go(current + (dx < 0 ? 1 : -1)); play(); }
    });
    load(1);
    play();
  }


  /* ---------- start ---------- */

  setupScroll();

  let introSeen = false;
  if (INTRO_ONCE_PER_SESSION) {
    try { introSeen = sessionStorage.getItem(INTRO_KEY) === "1"; } catch (_) {}
  }
  if (new URLSearchParams(location.search).has("nointro") || location.hash) introSeen = true;

  if (!intro || !hasGsap || introSeen || reduceMotion) endIntro(true);
  else playIntro();
})();
