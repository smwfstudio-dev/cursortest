/* ============================================================
   SMWFstudio – script.js
   Menu mobilne, pasek postępu scrolla, animacje pojawiania,
   stan nagłówka i bieżący rok w stopce. Bez zależności.
   ============================================================ */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var header = document.getElementById("siteHeader");
    var nav = document.getElementById("primaryNav");
    var toggle = document.getElementById("navToggle");
    var progress = document.getElementById("scrollProgress");

    /* ---- Mobile menu ---- */
    function closeMenu() {
      if (!nav) return;
      nav.classList.remove("open");
      if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Otwórz menu");
      }
    }

    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.setAttribute("aria-label", open ? "Zamknij menu" : "Otwórz menu");
      });

      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeMenu();
      });

      document.addEventListener("click", function (e) {
        if (nav.classList.contains("open") &&
            !nav.contains(e.target) && !toggle.contains(e.target)) {
          closeMenu();
        }
      });
    }

    /* ---- Header state + scroll progress ---- */
    function onScroll() {
      var y = window.scrollY || document.documentElement.scrollTop;
      if (header) header.classList.toggle("scrolled", y > 12);

      if (progress) {
        var docH = document.documentElement.scrollHeight - window.innerHeight;
        var pct = docH > 0 ? (y / docH) * 100 : 0;
        progress.style.width = pct + "%";
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* ---- Reveal on scroll ---- */
    var revealables = document.querySelectorAll(".reveal");
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealables.forEach(function (el) { el.classList.add("is-visible"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            var delay = Array.prototype.indexOf.call(el.parentNode.children, el);
            el.style.transitionDelay = Math.min(delay * 70, 280) + "ms";
            el.classList.add("is-visible");
            io.unobserve(el);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

      revealables.forEach(function (el) { io.observe(el); });
    }

    /* ---- Footer year ---- */
    var yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  });
})();
