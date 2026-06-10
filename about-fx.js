/* =========================================================================
   PELANGI — About pull-quote: left→right per-word slide-in
   Splits the quote into words, re-splits on language change, triggers on scroll.
   Transform/opacity stay readable (sandbox-safe).
   ========================================================================= */
(function () {
  const pull = document.querySelector(".about-pull");
  if (!pull) return;
  const quote = pull.querySelector("p");
  const qby = pull.querySelector(".qby");

  function splitWords() {
    if (!quote) return;
    const text = quote.textContent.replace(/\s+/g, " ").trim();
    quote.textContent = "";
    const frag = document.createDocumentFragment();
    const words = text.split(" ");
    words.forEach((word, i) => {
      const span = document.createElement("span");
      span.className = "aw";
      span.textContent = word;
      span.style.animationDelay = (i * 0.06).toFixed(2) + "s";
      frag.appendChild(span);
      frag.appendChild(document.createTextNode(" "));
    });
    quote.appendChild(frag);
    if (qby) qby.style.animationDelay = (words.length * 0.06 + 0.05).toFixed(2) + "s";
    pull.classList.add("lr");
  }
  splitWords();

  document.addEventListener("langchange", () => {
    const wasIn = pull.classList.contains("in");
    splitWords();
    if (wasIn) { pull.classList.remove("in"); void pull.offsetWidth; pull.classList.add("in"); }
  });

  // Scroll trigger (with safety net so it never stays faint)
  let fired = false;
  function check() {
    if (fired) return;
    const r = pull.getBoundingClientRect();
    const h = window.innerHeight || document.documentElement.clientHeight;
    if (r.top < h * 0.82 && r.bottom > 0) {
      fired = true;
      pull.classList.add("in");
      window.removeEventListener("scroll", check);
    }
  }
  window.addEventListener("scroll", check, { passive: true });
  window.addEventListener("resize", check, { passive: true });
  window.addEventListener("load", check);
  check();
  setTimeout(() => pull.classList.add("in"), 2600);
})();
