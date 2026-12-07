// Small touches only: figures that draw themselves, sections that settle in,
// a reading-progress line, and the current section lit in the nav.
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const el = (tag, attrs, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    parent.appendChild(n);
    return n;
  };

  // SpikeDistill: sparse spike raster, denser where the engine wears out
  const spk = document.getElementById("spk");
  if (spk) {
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let row = 0; row < 3; row++) {
      const y = 158 + row * 14;
      for (let x = 24; x < 590; x += 6) {
        const p = 0.06 + 0.32 * (x / 600) ** 2;
        if (rnd() < p) {
          const s = el("line", { class: "spk", x1: x, y1: y, x2: x, y2: y + 9 }, spk);
          s.style.transitionDelay = (x / 600) * 1.2 + "s";
        }
      }
    }
  }

  // RegenDyna: motor share of braking falls as speed falls
  const rg = document.getElementById("regen");
  if (rg) {
    const n = 18, x0 = 40, w = 560 / n, base = 186, h = 64;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const motor = 0.9 - 0.75 * t ** 1.6;
      const x = x0 + i * w + 2;
      const m = el("rect", { class: "acf bar", x, y: base - h * motor, width: w - 5, height: h * motor, rx: 2 }, rg);
      const f = el("rect", { class: "fill bar", x, y: base - h, width: w - 5, height: h * (1 - motor) - 2, rx: 2 }, rg);
      m.style.transitionDelay = f.style.transitionDelay = 0.3 + i * 0.05 + "s";
    }
  }

  const reveal = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) {
      e.target.classList.add(e.target.tagName === "FIGURE" ? "in" : "shown");
      reveal.unobserve(e.target);
    }
  }, { threshold: 0.18 });
  document.querySelectorAll("figure, .piece, .prose, .principles, .now, .hello").forEach((n) => reveal.observe(n));

  const bar = document.querySelector(".progress");
  const links = [...document.querySelectorAll(".top nav a")];
  const targets = links.map((a) => document.querySelector(a.getAttribute("href")));
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    let cur = -1;
    targets.forEach((t, i) => { if (t && t.getBoundingClientRect().top < innerHeight * 0.4) cur = i; });
    links.forEach((a, i) => a.classList.toggle("on", i === cur));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
