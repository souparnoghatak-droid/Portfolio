(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var navWrap = document.getElementById("navWrap");
  var menuBtn = document.querySelector(".menu-btn");
  var navLinks = document.getElementById("navLinks");
  var cursorGlow = document.querySelector(".cursor-glow");

  /* ---------------- Nav scroll state ---------------- */
  window.addEventListener("scroll", function () {
    if (navWrap) navWrap.classList.toggle("scrolled", window.scrollY > 20);
  }, { passive: true });

  /* ---------------- Mobile menu ---------------- */
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------------- Cursor glow (desktop/pointer only) ---------------- */
  if (cursorGlow && window.matchMedia("(hover: hover)").matches) {
    window.addEventListener("pointermove", function (e) {
      cursorGlow.style.left = e.clientX + "px";
      cursorGlow.style.top = e.clientY + "px";
    });
  }

  /* ---------------- Scroll reveal ---------------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });

    // Safety net: never leave content permanently invisible
    setTimeout(function () {
      revealEls.forEach(function (el) { el.classList.add("visible"); });
    }, 3000);
  }

  /* ---------------- Footer year ---------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     DIFFUSION CANVAS — noise resolving into the "SG" monogram,
     echoing the GAN/diffusion project it illustrates.
  --------------------------------------------------------- */
  var canvas = document.getElementById("diffusionCanvas");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var DPR = Math.min(window.devicePixelRatio || 1, 2);
    var SIZE = 300;
    canvas.width = SIZE * DPR;
    canvas.height = SIZE * DPR;
    ctx.scale(DPR, DPR);

    var GRID = 24;
    var cell = SIZE / GRID;

    var off = document.createElement("canvas");
    off.width = GRID;
    off.height = GRID;
    var octx = off.getContext("2d");
    octx.fillStyle = "#000";
    octx.fillRect(0, 0, GRID, GRID);
    octx.fillStyle = "#fff";
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.font = "800 " + Math.floor(GRID * 0.6) + "px Manrope, sans-serif";
    octx.fillText("SG", GRID / 2, GRID * 0.56);
    var targetData = octx.getImageData(0, 0, GRID, GRID).data;

    var accentA = [139, 92, 246]; // purple
    var accentB = [103, 232, 249]; // cyan

    var cells = [];
    for (var y = 0; y < GRID; y++) {
      for (var x = 0; x < GRID; x++) {
        var idx = (y * GRID + x) * 4;
        cells.push({
          x: x, y: y,
          noise: Math.random(),
          target: targetData[idx] > 128 ? 1 : 0,
          colorMix: Math.random()
        });
      }
    }

    var CYCLE_MS = reduceMotion ? 0 : 3800;
    var HOLD_MS = 2400;
    var phaseStart = performance.now();
    var state = "resolving";

    function reseed() { cells.forEach(function (c) { c.noise = Math.random(); }); }

    function draw(now) {
      var elapsed = now - phaseStart;
      ctx.clearRect(0, 0, SIZE, SIZE);

      var t = 1;
      if (!reduceMotion) {
        if (state === "resolving") {
          t = Math.min(elapsed / CYCLE_MS, 1);
          if (t >= 1) { state = "holding"; phaseStart = now; }
        } else if (state === "holding") {
          t = 1;
          if (elapsed >= HOLD_MS) { state = "reseeding"; phaseStart = now; reseed(); }
        } else if (state === "reseeding") {
          t = Math.max(1 - elapsed / (CYCLE_MS * 0.5), 0);
          if (t <= 0) { state = "resolving"; phaseStart = now; }
        }
      }

      var ease = t * t * (3 - 2 * t);

      cells.forEach(function (c) {
        var mix = c.target === 1 ? ease : ease * 0.1;
        var flicker = (1 - ease) * (Math.sin(c.x + c.y + now * 0.004) * 0.5 + 0.5) * c.noise;
        var v = Math.min(mix + flicker * (1 - ease), 1);

        var base = c.colorMix > 0.5 ? accentA : accentB;
        var r = 10 + (base[0] - 10) * v;
        var g = 10 + (base[1] - 10) * v;
        var b = 14 + (base[2] - 14) * v;

        ctx.fillStyle = "rgb(" + (r | 0) + "," + (g | 0) + "," + (b | 0) + ")";
        var pad = 1.2;
        ctx.fillRect(c.x * cell + pad, c.y * cell + pad, cell - pad * 2, cell - pad * 2);
      });

      if (!reduceMotion) requestAnimationFrame(draw);
    }

    if (reduceMotion) draw(performance.now());
    else requestAnimationFrame(draw);
  }
})();
