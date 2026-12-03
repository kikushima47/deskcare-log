/* ==========================================================================
   デスクケアログ 共通スクリプト
   依存ライブラリなし / GitHub Pages でそのまま動作
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- mobile nav ---------- */
  var navToggle = document.getElementById("navToggle");
  var globalNav = document.getElementById("globalNav");
  if (navToggle && globalNav) {
    navToggle.addEventListener("click", function () {
      var open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      globalNav.classList.toggle("open", !open);
    });
    globalNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        navToggle.setAttribute("aria-expanded", "false");
        globalNav.classList.remove("open");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        navToggle.setAttribute("aria-expanded", "false");
        globalNav.classList.remove("open");
      }
    });
  }

  /* ---------- article filter + sort ---------- */
  var grid = document.getElementById("articleGrid");
  if (grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".card"));
    var chips = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
    var sortSelect = document.getElementById("sortSelect");
    var countEl = document.getElementById("resultCount");
    var emptyEl = document.getElementById("emptyState");
    var activeFilter = "all";

    // 件数バッジを実データから数え直す
    chips.forEach(function (chip) {
      var key = chip.getAttribute("data-filter");
      var n = key === "all" ? cards.length : cards.filter(function (c) {
        return c.getAttribute("data-category") === key;
      }).length;
      var badge = chip.querySelector(".n");
      if (badge) badge.textContent = n;
    });

    function applyFilter(key) {
      activeFilter = key;
      var shown = 0;
      cards.forEach(function (card) {
        var hit = key === "all" || card.getAttribute("data-category") === key;
        card.classList.toggle("is-hidden", !hit);
        if (hit) shown++;
      });
      chips.forEach(function (chip) {
        chip.setAttribute("aria-pressed", String(chip.getAttribute("data-filter") === key));
      });
      if (countEl) countEl.textContent = shown;
      if (emptyEl) emptyEl.classList.toggle("show", shown === 0);
      var url = new URL(window.location.href);
      if (key === "all") url.searchParams.delete("cat");
      else url.searchParams.set("cat", key);
      history.replaceState(null, "", url.pathname + (url.search || "") + url.hash);
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        applyFilter(chip.getAttribute("data-filter"));
      });
    });

    if (sortSelect) {
      sortSelect.addEventListener("change", function () {
        var mode = sortSelect.value;
        cards.sort(function (a, b) {
          if (mode === "popular") {
            return Number(b.getAttribute("data-pop") || 0) - Number(a.getAttribute("data-pop") || 0);
          }
          return String(b.getAttribute("data-date") || "").localeCompare(String(a.getAttribute("data-date") || ""));
        });
        cards.forEach(function (card) { grid.appendChild(card); });
        applyFilter(activeFilter);
      });
    }

    // 記事ページのサイドバーから ?cat=keyboard で来た場合に対応
    var initial = new URLSearchParams(window.location.search).get("cat");
    if (initial && chips.some(function (c) { return c.getAttribute("data-filter") === initial; })) {
      applyFilter(initial);
      var anchor = document.getElementById("articles");
      if (anchor && window.location.hash === "#articles") {
        anchor.scrollIntoView();
      }
    }
  }

  /* ---------- reading progress + back to top ---------- */
  var progress = document.getElementById("progress");
  var toTop = document.getElementById("toTop");
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + "%";
    if (toTop) toTop.classList.toggle("show", y > 640);
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  onScroll();

  /* ---------- TOC active state ---------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc a[href^='#']"));
  if (tocLinks.length && "IntersectionObserver" in window) {
    var map = {};
    tocLinks.forEach(function (link) {
      var id = decodeURIComponent(link.getAttribute("href").slice(1));
      var target = document.getElementById(id);
      if (target) map[id] = link;
    });
    var current = null;
    var tocObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var link = map[entry.target.id];
        if (!link || link === current) return;
        if (current) current.classList.remove("is-active");
        link.classList.add("is-active");
        current = link;
      });
    }, { rootMargin: "-15% 0px -70% 0px", threshold: 0 });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) tocObserver.observe(el);
    });
  }
})();
