/* =========================================================================
   PELANGI — testimonial special effect
   Word-by-word cascade · cursor spotlight · floating quote-mark parallax
   Sandbox-safe (transform-only words) + reduced-motion aware.
   ========================================================================= */
(function () {
  const section = document.querySelector(".testimonial");
  if (!section) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Split main quote into word spans (re-run on language change) ---------- */
  const quote = section.querySelector(".t-words");
  function splitWords() {
    if (!quote) return;
    const text = quote.textContent.replace(/\s+/g, " ").trim();
    quote.textContent = "";
    const frag = document.createDocumentFragment();
    text.split(" ").forEach((word, i) => {
      const span = document.createElement("span");
      span.className = "tw";
      span.textContent = word;
      span.style.animationDelay = Math.min(i * 0.035, 1.1) + "s";
      frag.appendChild(span);
      frag.appendChild(document.createTextNode(" "));
    });
    quote.appendChild(frag);
  }
  splitWords();
  document.addEventListener("langchange", () => {
    // i18n resets textContent → re-split, then re-trigger if already visible
    splitWords();
    if (quote.classList.contains("in")) { quote.classList.remove("in"); void quote.offsetWidth; quote.classList.add("in"); }
  });

  /* ---------- Reveal trigger (scroll-based, with safety net) ---------- */
  let fired = false;
  function tryReveal() {
    if (fired) return;
    const r = section.getBoundingClientRect();
    const h = window.innerHeight || document.documentElement.clientHeight;
    if (r.top < h * 0.78 && r.bottom > 0) {
      fired = true;
      if (quote) quote.classList.add("in");
      section.classList.add("in-view");
      window.removeEventListener("scroll", tryReveal);
    }
  }
  window.addEventListener("scroll", tryReveal, { passive: true });
  window.addEventListener("resize", tryReveal, { passive: true });
  window.addEventListener("load", tryReveal);
  tryReveal();
  // safety: never leave words mid-state
  setTimeout(() => { if (quote) quote.classList.add("in"); section.classList.add("in-view"); }, 2600);

  /* ---------- Cursor spotlight ---------- */
  const spot = section.querySelector(".t-spotlight");
  if (spot && !reduce && window.matchMedia("(hover: hover)").matches) {
    let raf = null, mx = 70, my = 30;
    section.addEventListener("pointermove", (e) => {
      const r = section.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width) * 100;
      my = ((e.clientY - r.top) / r.height) * 100;
      if (!raf) raf = requestAnimationFrame(() => {
        spot.style.setProperty("--tx", mx + "%");
        spot.style.setProperty("--ty", my + "%");
        raf = null;
      });
    });
  }

  /* ---------- Floating quote-mark parallax ---------- */
  const mark = section.querySelector(".t-quote-mark");
  if (mark && !reduce) {
    let raf = null;
    function onScroll() {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const r = section.getBoundingClientRect();
        const h = window.innerHeight || 1;
        const prog = 1 - (r.top + r.height / 2) / (h + r.height); // ~0..1 through viewport
        mark.style.transform = "translateY(" + (prog * 60 - 30) + "px)";
        raf = null;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
})();
