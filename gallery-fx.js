/* =========================================================================
   PELANGI — Parallax + 3D hover-tilt gallery (GSAP + ScrollTrigger)
   Degrades gracefully: without GSAP the cards are fully visible & static.
   ========================================================================= */
(function () {
  const section = document.querySelector(".pgallery");
  if (!section) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof window.gsap !== "undefined";

  /* ---------- 3D hover tilt (works with or without GSAP) ---------- */
  const MAX_TILT = 9; // degrees
  document.querySelectorAll("[data-tilt]").forEach(card => {
    const media = card.querySelector(".tilt-media");
    let raf = null, tx = 0, ty = 0;

    function apply(rx, ry) {
      if (hasGSAP) {
        window.gsap.to(card, { rotateX: rx, rotateY: ry, duration: 0.5, ease: "power2.out", transformPerspective: 900, transformOrigin: "center" });
      } else {
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
    }

    function onMove(e) {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;   // 0..1
      const py = (e.clientY - r.top) / r.height;   // 0..1
      ty = (px - 0.5) * 2 * MAX_TILT;              // rotateY
      tx = -(py - 0.5) * 2 * MAX_TILT;             // rotateX
      // glare position
      const glare = card.querySelector(".tilt-glare");
      if (glare) { glare.style.setProperty("--mx", (px * 100) + "%"); glare.style.setProperty("--my", (py * 100) + "%"); }
      if (!raf) raf = requestAnimationFrame(() => { apply(tx, ty); raf = null; });
    }
    function onLeave() {
      if (raf) { cancelAnimationFrame(raf); raf = null; }
      apply(0, 0);
    }

    if (!reduce && window.matchMedia("(hover: hover)").matches) {
      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerleave", onLeave);
    }
  });

  if (!hasGSAP || reduce) return;

  /* ---------- GSAP scroll effects ---------- */
  if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);

  // Entrance: created INSIDE onEnter so cards are never left pre-hidden if the
  // trigger doesn't fire — content stays visible (CSS base) until it animates in.
  if (window.ScrollTrigger) {
    const cards = window.gsap.utils.toArray(".pgallery .tilt-card");
    window.ScrollTrigger.create({
      trigger: ".pgallery-grid", start: "top 86%", once: true,
      onEnter: () => window.gsap.from(cards, { y: 56, opacity: 0, duration: 1.1, ease: "power3.out", stagger: 0.12 })
    });
    window.ScrollTrigger.create({
      trigger: ".pgallery", start: "top 82%", once: true,
      onEnter: () => window.gsap.from(".pgallery .sec-head", { y: 30, opacity: 0, duration: 1, ease: "power3.out" })
    });

    // Parallax depth: each column drifts at its own speed while the section scrolls
    window.gsap.utils.toArray(".pg-col").forEach(col => {
      const speed = parseFloat(col.getAttribute("data-speed")) || 0;
      window.gsap.fromTo(col,
        { y: speed },
        {
          y: -speed, ease: "none",
          scrollTrigger: { trigger: ".pgallery", start: "top bottom", end: "bottom top", scrub: 1 }
        }
      );
    });

    window.addEventListener("load", () => window.ScrollTrigger.refresh());
  }
})();
