/* =========================================================================
   PELANGI — shared site behavior
   ========================================================================= */
(function () {
  const WA_NUMBER = "6285785129301"; // Pelangi Art Shop WhatsApp (E.164, no +)

  /* ---------- WhatsApp click-to-chat ---------- */
  const waMessages = {
    general: {
      en: "Hello Pelangi, I'd like to discuss a custom teak piece.",
      id: "Halo Pelangi, saya ingin mendiskusikan furnitur jati custom."
    },
    contact: {
      en: "Hello Pelangi, I have a question about a commission.",
      id: "Halo Pelangi, saya ingin bertanya tentang pesanan custom."
    }
  };
  function waLink(kind, productName) {
    const lang = (window.PELANGI_LANG && window.PELANGI_LANG.current) || "en";
    let msg;
    if (productName) {
      msg = lang === "id"
        ? `Halo Pelangi, saya tertarik dengan "${productName}". Bisa info lebih lanjut?`
        : `Hello Pelangi, I'm interested in the "${productName}". Could you tell me more?`;
    } else {
      const m = waMessages[kind] || waMessages.general;
      msg = m[lang] || m.en;
    }
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  }
  function refreshWaLinks() {
    document.querySelectorAll("[data-wa]").forEach(a => {
      a.href = waLink(a.getAttribute("data-wa") || "general", a.getAttribute("data-wa-product") || "");
      a.target = "_blank";
      a.rel = "noopener";
    });
  }

  /* ---------- Floating WhatsApp button (all pages) ---------- */
  function mountWaFloat() {
    if (document.querySelector(".wa-float")) return;
    const a = document.createElement("a");
    a.className = "wa-float";
    a.setAttribute("data-wa", "general");
    a.setAttribute("aria-label", "Chat on WhatsApp");
    a.href = "#";
    a.innerHTML =
      '<span class="wa-float-pulse" aria-hidden="true"></span>' +
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Zm4.4-5.6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-1.9-1.2 7.3 7.3 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.4v-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.2.2 1.9 2.9 4.6 4 .6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.4-.2Z"/></svg>' +
      '<span class="wa-float-label" data-i18n="wa.float">Chat with us</span>';
    document.body.appendChild(a);
  }
  mountWaFloat();

  /* ---------- About gallery (crossfade + Ken Burns autoplay) ---------- */
  document.querySelectorAll("[data-gallery]").forEach(gal => {
    const slides = Array.from(gal.querySelectorAll(".ag-slide"));
    const dots = Array.from(gal.querySelectorAll(".ag-dot"));
    if (slides.length < 2) return;
    const interval = parseInt(gal.getAttribute("data-interval"), 10) || 5000;
    let i = 0, timer = null;
    function show(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle("is-active", k === i));
      dots.forEach((d, k) => d.classList.toggle("is-on", k === i));
    }
    function start() { stop(); timer = setInterval(() => show(i + 1), interval); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    dots.forEach((d, k) => d.addEventListener("click", () => { show(k); start(); }));
    gal.addEventListener("mouseenter", stop);
    gal.addEventListener("mouseleave", start);
    // pause when offscreen / tab hidden
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es) => {
        es.forEach(e => { if (e.isIntersecting) start(); else stop(); });
      }, { threshold: 0.2 }).observe(gal);
    } else start();
    document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); else start(); });
  });

  /* ---------- Header scroll state ---------- */
  const header = document.querySelector(".site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Hero background video: ensure it plays (muted autoplay nudge) ---------- */
  const heroVid = document.querySelector(".hero-bg");
  if (heroVid) {
    const tryPlay = () => { const p = heroVid.play(); if (p && p.catch) p.catch(() => {}); };
    heroVid.addEventListener("canplay", tryPlay, { once: true });
    tryPlay();
    // resume on first user interaction if a policy blocked it
    const kick = () => { tryPlay(); window.removeEventListener("pointerdown", kick); window.removeEventListener("scroll", kick); };
    window.addEventListener("pointerdown", kick, { passive: true });
    window.addEventListener("scroll", kick, { passive: true });
  }

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => document.body.classList.toggle("menu-open"));
    document.querySelectorAll(".mobile-menu a").forEach(a =>
      a.addEventListener("click", () => document.body.classList.remove("menu-open"))
    );
  }

  /* ---------- Language toggle ---------- */
  document.querySelectorAll(".lang-toggle button").forEach(btn => {
    btn.addEventListener("click", () => {
      window.PELANGI_LANG.apply(btn.dataset.lang);
      refreshWaLinks();
    });
  });

  /* ---------- Reveal on scroll (scroll-based; robust in all viewports) ---------- */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  if (reduce) {
    reveals.forEach(r => r.classList.add("in"));
  } else {
    let pending = reveals.slice();
    function revealCheck() {
      const h = window.innerHeight || document.documentElement.clientHeight;
      pending = pending.filter(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < h * 0.94 && rect.bottom > 0) { el.classList.add("in"); return false; }
        return true;
      });
      if (!pending.length) window.removeEventListener("scroll", revealCheck);
    }
    window.addEventListener("scroll", revealCheck, { passive: true });
    window.addEventListener("resize", revealCheck, { passive: true });
    window.addEventListener("load", revealCheck);
    revealCheck();
    // safety net: never leave content hidden
    setTimeout(revealCheck, 250);
    setTimeout(() => reveals.forEach(r => r.classList.add("in")), 2600);
  }

  /* ---------- Lightbox ---------- */
  const lb = document.querySelector(".lightbox");
  if (lb) {
    const lbStage = lb.querySelector(".lb-stage");
    const lbTag = lb.querySelector(".lb-tag");
    const triggers = [...document.querySelectorAll("[data-lightbox]")];
    let idx = 0;

    // Resolve the full-resolution image source for a trigger (gallery img or placeholder)
    function mediaFor(trigger) {
      const img = trigger.querySelector("img");
      if (img) return { type: "img", src: img.currentSrc || img.src, alt: img.alt || "" };
      const ph = trigger.querySelector(".ph");
      return { type: "ph", node: ph };
    }

    function buildSlide(trigger) {
      const m = mediaFor(trigger);
      const slide = document.createElement("div");
      slide.className = "lb-slide";
      if (m.type === "img") {
        const im = document.createElement("img");
        im.className = "lb-img";
        im.src = m.src;
        im.alt = m.alt;
        slide.appendChild(im);
      } else if (m.node) {
        const clone = m.node.cloneNode(true);
        clone.classList.add("lb-media");
        slide.appendChild(clone);
      }
      return slide;
    }

    function open(i, dir) {
      idx = (i + triggers.length) % triggers.length;
      const trigger = triggers[idx];
      const incoming = buildSlide(trigger);
      if (dir === undefined) dir = 0;

      // remove any existing slide immediately (no opacity fade → never blank)
      lbStage.innerHTML = "";
      if (dir !== 0) {
        incoming.classList.add(dir > 0 ? "from-right" : "from-left");
        lbStage.appendChild(incoming);
        void incoming.offsetWidth;                              // reflow
        incoming.classList.remove("from-right", "from-left");   // glide to center
      } else {
        lbStage.appendChild(incoming);
      }

      lbTag.textContent = trigger.getAttribute("data-lb-label") || "";
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
    }
    function close() {
      lb.classList.remove("open");
      document.body.style.overflow = "";
      setTimeout(() => { lbStage.innerHTML = ""; }, 280);
    }
    triggers.forEach((t, i) => t.addEventListener("click", () => open(i, 0)));
    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".lb-next").addEventListener("click", () => open(idx + 1, 1));
    lb.querySelector(".lb-prev").addEventListener("click", () => open(idx - 1, -1));
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") open(idx + 1, 1);
      if (e.key === "ArrowLeft") open(idx - 1, -1);
    });
  }

  /* ---------- Catalog filter (gallery page) ---------- */
  document.querySelectorAll("[data-filter-group]").forEach(group => {
    const btns = group.querySelectorAll("[data-filter]");
    const targets = document.querySelectorAll("[data-cat]");
    btns.forEach(b => b.addEventListener("click", () => {
      btns.forEach(x => x.classList.remove("on"));
      b.classList.add("on");
      const f = b.dataset.filter;
      targets.forEach(t => {
        const show = f === "all" || t.dataset.cat === f;
        t.style.display = show ? "" : "none";
      });
    }));
  });

  /* ---------- Init ---------- */
  function init() {
    if (window.PELANGI_LANG) window.PELANGI_LANG.apply(window.PELANGI_LANG.current);
    refreshWaLinks();
    document.addEventListener("langchange", refreshWaLinks);
    onScroll();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.PELANGI = { waLink, refreshWaLinks };
})();
