(function () {
  var root = document.getElementById("timeline-root");
  var sections = window.TIMELINE_SECTIONS;
  if (!root || !sections || !sections.length) return;

  var docEl = document.documentElement;
  var live = document.getElementById("live-chapter");
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shortLabel(title, maxLen) {
    var t = String(title).trim();
    if (t.length <= maxLen) return t;
    var cut = t.slice(0, maxLen);
    var sp = cut.lastIndexOf(" ");
    if (sp > maxLen * 0.55) cut = cut.slice(0, sp);
    return cut.trim() + "\u2026";
  }

  function renderChapter(ch, index) {
    var kicker = ch.kicker ? '<p class="chapter-kicker">' + esc(ch.kicker) + "</p>" : "";
    var pull =
      ch.pullQuote && ch.pullQuote.trim()
        ? '<blockquote class="pull reveal-p">' + esc(ch.pullQuote.trim()) + "</blockquote>"
        : "";
    var paras = (ch.paragraphs || [])
      .map(function (p) {
        return '<p class="reveal-p">' + esc(p) + "</p>";
      })
      .join("");
    return (
      '<article id="chapter-' +
      index +
      '" class="chapter" data-chapter-index="' +
      index +
      '" data-chapter-title="' +
      esc(ch.title) +
      '">' +
      '<div class="chapter-marker" aria-hidden="true"></div>' +
      kicker +
      '<h2 class="chapter-title">' +
      esc(ch.title) +
      "</h2>" +
      pull +
      '<div class="prose">' +
      paras +
      "</div>" +
      "</article>"
    );
  }

  function buildRailItem(ch, index) {
    var label = shortLabel(ch.title, 52);
    return (
      '<li class="rail-item" role="none">' +
      '<button type="button" class="rail-node" data-index="' +
      index +
      '"' +
      (index === 0 ? ' aria-current="true"' : "") +
      ">" +
      '<span class="rail-node__track" aria-hidden="true"></span>' +
      '<span class="rail-node__dot" aria-hidden="true"></span>' +
      '<span class="rail-node__text">' +
      '<span class="rail-node__kicker">' +
      esc(ch.kicker || String(index + 1)) +
      "</span>" +
      '<span class="rail-node__label">' +
      esc(label) +
      "</span>" +
      "</span>" +
      "</button>" +
      "</li>"
    );
  }

  function buildDockItem(ch, index) {
    return (
      '<button type="button" class="dock-chip" data-index="' +
      index +
      '" aria-label="' +
      esc(ch.kicker + ": " + ch.title) +
      '">' +
      '<span class="dock-chip__kicker">' +
      esc(ch.kicker || String(index + 1)) +
      "</span>" +
      "</button>"
    );
  }

  var chaptersHtml = sections.map(renderChapter).join("");
  var railHtml = sections.map(buildRailItem).join("");
  var dockHtml = sections.map(buildDockItem).join("");

  root.innerHTML =
    '<div class="timeline-app">' +
    '<div class="read-progress" aria-hidden="true"><div class="read-progress__bar"></div></div>' +
    '<header class="site-head">' +
    '<div class="site-head__row">' +
    '<div class="site-head__brand">' +
    '<h1 class="site-title">What intelligence became</h1>' +
    '<p class="site-lede">Scroll the spine. Use arrow keys or <kbd>J</kbd> / <kbd>K</kbd> between chapters.</p>' +
    "</div>" +
    '<button type="button" class="theme-toggle" aria-pressed="false" title="Toggle appearance">' +
    '<svg class="theme-toggle__svg theme-toggle__svg--sun" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="currentColor"/><path fill="currentColor" d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="currentColor" stroke-width="1.5"/></svg>' +
    '<svg class="theme-toggle__svg theme-toggle__svg--moon" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>' +
    '<span class="visually-hidden">Toggle dark theme</span>' +
    "</button>" +
    "</div>" +
    "</header>" +
    '<div class="timeline-layout">' +
    '<aside class="chapter-rail" aria-label="Chapters">' +
    '<p class="rail-heading">Chapters</p>' +
    '<ol class="rail-list">' +
    railHtml +
    "</ol>" +
    "</aside>" +
    '<div class="chapter-stream">' +
    chaptersHtml +
    "</div>" +
    "</div>" +
    '<nav class="chapter-dock" aria-label="Chapter shortcuts">' +
    '<div class="dock-scroll">' +
    dockHtml +
    "</div>" +
    '<p class="dock-current" aria-live="polite"></p>' +
    "</nav>" +
    '<button type="button" class="to-top" aria-label="Back to top">' +
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>' +
    "</button>" +
    "</div>";

  var app = root.querySelector(".timeline-app");
  var progressBar = root.querySelector(".read-progress__bar");
  var railNodes = root.querySelectorAll(".rail-node");
  var dockChips = root.querySelectorAll(".dock-chip");
  var chapterEls = root.querySelectorAll(".chapter");
  var dockCurrent = root.querySelector(".dock-current");
  var toTop = root.querySelector(".to-top");
  var themeToggle = root.querySelector(".theme-toggle");
  var siteLede = root.querySelector(".site-lede");

  var activeIndex = 0;
  var scrollScheduled = false;
  var totalChapters = chapterEls.length;

  function scrollToChapter(index) {
    if (index < 0 || index >= totalChapters) return;
    var el = chapterEls[index];
    el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  }

  function setRailActive(index) {
    railNodes.forEach(function (btn, i) {
      btn.classList.toggle("is-active", i === index);
      if (i === index) btn.setAttribute("aria-current", "true");
      else btn.removeAttribute("aria-current");
    });
    dockChips.forEach(function (btn, i) {
      btn.classList.toggle("is-active", i === index);
    });
    var ch = sections[index];
    if (dockCurrent && ch) {
      dockCurrent.textContent = ch.kicker ? ch.kicker + " · " + ch.title : ch.title;
    }
    if (live && ch) live.textContent = "Now reading: " + ch.title;
    if (history.replaceState) {
      var base = window.location.pathname + window.location.search;
      history.replaceState(null, "", index === 0 ? base : base + "#c" + index);
    }
    activeIndex = index;
  }

  function pickChapterFromScroll() {
    var focusY = window.scrollY + window.innerHeight * 0.28;
    var best = 0;
    for (var i = 0; i < chapterEls.length; i++) {
      var top = chapterEls[i].offsetTop;
      if (top <= focusY + 8) best = i;
    }
    if (best !== activeIndex) setRailActive(best);
  }

  function updateProgress() {
    var doc = document.documentElement;
    var scrollable = doc.scrollHeight - window.innerHeight;
    var p = scrollable <= 0 ? 1 : Math.min(1, Math.max(0, window.scrollY / scrollable));
    progressBar.style.transform = "scaleX(" + p + ")";
  }

  function onScroll() {
    if (!scrollScheduled) {
      scrollScheduled = true;
      requestAnimationFrame(function () {
        scrollScheduled = false;
        pickChapterFromScroll();
        updateProgress();
        toTop.classList.toggle("is-visible", window.scrollY > 420);
      });
    }
  }

  railNodes.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var idx = parseInt(btn.getAttribute("data-index"), 10);
      scrollToChapter(idx);
    });
  });

  dockChips.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var idx = parseInt(btn.getAttribute("data-index"), 10);
      scrollToChapter(idx);
    });
  });

  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });

  function applyTheme(dark) {
    docEl.classList.toggle("theme-dark", dark);
    themeToggle.setAttribute("aria-pressed", dark ? "true" : "false");
    try {
      localStorage.setItem("ai-history-theme", dark ? "dark" : "light");
    } catch (e) {}
  }

  (function initTheme() {
    var stored = null;
    try {
      stored = localStorage.getItem("ai-history-theme");
    } catch (e) {}
    if (stored === "dark") applyTheme(true);
    else if (stored === "light") applyTheme(false);
    else if (window.matchMedia("(prefers-color-scheme: dark)").matches) applyTheme(true);
  })();

  themeToggle.addEventListener("click", function () {
    applyTheme(!docEl.classList.contains("theme-dark"));
  });

  document.addEventListener("keydown", function (e) {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    var k = e.key;
    if (k === "ArrowDown" || k === "j" || k === "J") {
      if (activeIndex < totalChapters - 1) {
        e.preventDefault();
        scrollToChapter(activeIndex + 1);
      }
    } else if (k === "ArrowUp" || k === "k" || k === "K") {
      if (activeIndex > 0) {
        e.preventDefault();
        scrollToChapter(activeIndex - 1);
      }
    } else if (k === "Home" && e.ctrlKey) {
      e.preventDefault();
      scrollToChapter(0);
    } else if (k === "End" && e.ctrlKey) {
      e.preventDefault();
      scrollToChapter(totalChapters - 1);
    }
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  if (siteLede && window.matchMedia("(max-width: 960px)").matches) {
    siteLede.textContent = "Swipe the dock below. Keys: J / K.";
  }

  var revealNodes = root.querySelectorAll(".reveal-p");
  if (!reducedMotion && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) en.target.classList.add("is-in");
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );
    revealNodes.forEach(function (p) {
      io.observe(p);
    });
  } else {
    revealNodes.forEach(function (p) {
      p.classList.add("is-in");
    });
  }

  (function hashJump() {
    var m = /^#c(\d+)$/.exec(window.location.hash);
    if (m) {
      var n = parseInt(m[1], 10);
      if (n >= 0 && n < totalChapters) {
        requestAnimationFrame(function () {
          chapterEls[n].scrollIntoView({ behavior: "auto", block: "start" });
          setRailActive(n);
          requestAnimationFrame(onScroll);
        });
        return;
      }
    }
    setRailActive(0);
  })();

  requestAnimationFrame(function () {
    requestAnimationFrame(onScroll);
  });
})();
