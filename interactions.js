/* =========================================================================
   PELANGI — interactions.js
   Scroll progress · count-up stats · back-to-top · hero parallax · magnetic btns
   Runs after site.js. All guarded + reduced-motion aware.
   ========================================================================= */
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Scroll progress bar ---------- */
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  document.body.appendChild(bar);
  function updateProgress() {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const p = max > 0 ? h.scrollTop / max : 0;
    bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });
  updateProgress();

  /* ---------- Back-to-top ---------- */
  const toTop = document.createElement("button");
  toTop.className = "to-top";
  toTop.setAttribute("aria-label", "Back to top");
  toTop.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 13V3m0 0L3.5 7.5M8 3l4.5 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  document.body.appendChild(toTop);
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));
  function toggleTop() { toTop.classList.toggle("show", window.scrollY > window.innerHeight * 0.9); }
  window.addEventListener("scroll", toggleTop, { passive: true });
  toggleTop();

  /* ---------- Edge-crossing helper (fires as element enters, any viewport) ---------- */
  function entering(el, frac) {
    const r = el.getBoundingClientRect();
    const h = window.innerHeight || document.documentElement.clientHeight;
    return r.top < h * (frac || 0.9) && r.bottom > 0;
  }
  const inViewWatchers = [];
  function runWatchers() { for (let i = inViewWatchers.length - 1; i >= 0; i--) { if (inViewWatchers[i]()) inViewWatchers.splice(i, 1); } }
  window.addEventListener("scroll", runWatchers, { passive: true });
  window.addEventListener("resize", runWatchers, { passive: true });
  window.addEventListener("load", runWatchers);

  /* ---------- Count-up stats ---------- */
  // Parses a label like "20+ yrs" / "100%" / "Grade A" → animates the leading number.
  function countUp(el) {
    if (el.dataset.counted) return;
    const raw = el.textContent.trim();
    const m = raw.match(/^(\D*)(\d[\d,.]*)(.*)$/s);
    if (!m) { el.dataset.counted = "1"; return; }
    el.dataset.counted = "1";
    const pre = m[1], target = parseFloat(m[2].replace(/,/g, "")), post = m[3];
    const decimals = (m[2].split(".")[1] || "").length;
    if (reduce || !isFinite(target)) return;
    const dur = 1300, t0 = performance.now();
    function tick(now) {
      const k = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - k, 3);
      const val = (target * eased).toFixed(decimals);
      el.textContent = pre + val + post;
      if (k < 1) requestAnimationFrame(tick);
      else el.textContent = pre + m[2] + post;
    }
    requestAnimationFrame(tick);
  }
  document.querySelectorAll(".hero-stat .n").forEach(stat => {
    inViewWatchers.push(() => { if (entering(stat, 0.96)) { countUp(stat); return true; } return false; });
  });

  /* ---------- Process top-line + dot pop when section enters ---------- */
  document.querySelectorAll(".proc-grid").forEach(grid => {
    inViewWatchers.push(() => { if (entering(grid, 0.82)) { grid.classList.add("proc-in"); return true; } return false; });
  });

  // initial pass (above-the-fold elements fire immediately)
  runWatchers();
  setTimeout(runWatchers, 200);
  // Fallback: hero stats live in the first screen — guarantee they count after load.
  function countFirstScreenStats() {
    document.querySelectorAll(".hero-stat .n").forEach(stat => {
      const r = stat.getBoundingClientRect();
      if (!stat.dataset.counted && r.top < window.innerHeight) countUp(stat);
    });
  }
  window.addEventListener("load", () => setTimeout(countFirstScreenStats, 350));
  setTimeout(countFirstScreenStats, 900);

  /* ---------- Hero content subtle parallax ---------- */
  const heroCopy = document.querySelector(".hero-copy");
  const heroVid = document.querySelector(".hero-bg");
  if (!reduce && heroCopy) {
    let raf = null;
    function onScroll() {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight) {
          heroCopy.style.transform = "translateY(" + (y * 0.14) + "px)";
          heroCopy.style.opacity = String(Math.max(0, 1 - y / (window.innerHeight * 0.85)));
          if (heroVid) heroVid.style.transform = "scale(1.05) translateY(" + (y * 0.06) + "px)";
        }
        raf = null;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Magnetic primary buttons (desktop, fine pointer) ---------- */
  if (!reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".btn-wa, .btn-ghost").forEach(btn => {
      const strength = 14;
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const mx = (e.clientX - r.left) / r.width - 0.5;
        const my = (e.clientY - r.top) / r.height - 0.5;
        btn.style.transform = "translate(" + (mx * strength) + "px," + (my * strength - 2) + "px)";
      });
      btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
    });
  }
})();
