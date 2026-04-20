(function () {
  const root = document.getElementById("timeline-root");
  const filterBar = document.getElementById("filter-bar");
  const tocNav = document.getElementById("toc-nav");

  if (!window.TIMELINE_DATA || !root) return;

  const READINGS_BASE = "Readings/";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderReading(r) {
    const href = READINGS_BASE + encodeURIComponent(r.file);
    return (
      '<div class="reading-pill">' +
      "<strong>" +
      escapeHtml(r.shortTitle || r.file) +
      "</strong>" +
      (r.note ? '<span>' + escapeHtml(r.note) + "</span>" : "") +
      '<a href="' +
      href +
      '">Open file</a>' +
      "</div>"
    );
  }

  function renderEvent(ev) {
    const tags =
      ev.tags && ev.tags.length
        ? '<div class="tags">' +
          ev.tags.map((t) => '<span class="tag">' + escapeHtml(t) + "</span>").join("") +
          "</div>"
        : "";

    const readings =
      ev.readings && ev.readings.length
        ? '<div class="readings">' + ev.readings.map(renderReading).join("") + "</div>"
        : "";

    const body =
      (ev.detail ? "<p>" + escapeHtml(ev.detail) + "</p>" : "") + readings + tags;

    return (
      '<article class="event" data-tags="' +
      escapeHtml((ev.tags || []).join(",")) +
      '">' +
      '<details class="event-card">' +
      "<summary>" +
      '<span class="event-year">' +
      escapeHtml(ev.yearLabel || "") +
      "</span>" +
      "<div>" +
      '<h3 class="event-title">' +
      escapeHtml(ev.title) +
      "</h3>" +
      (ev.teaser ? '<p class="event-teaser">' + escapeHtml(ev.teaser) + "</p>" : "") +
      "</div>" +
      "</summary>" +
      '<div class="event-body">' +
      body +
      "</div>" +
      "</details>" +
      "</article>"
    );
  }

  function renderEra(era) {
    return (
      '<section class="era" id="' +
      escapeHtml(era.id) +
      '">' +
      '<header class="era-header">' +
      '<h2 class="era-label">' +
      escapeHtml(era.label) +
      "</h2>" +
      '<span class="era-range">' +
      escapeHtml(era.range) +
      "</span>" +
      "</header>" +
      (era.intro ? '<p class="era-intro">' + escapeHtml(era.intro) + "</p>" : "") +
      '<div class="events">' +
      (era.events || []).map(renderEvent).join("") +
      "</div>" +
      "</section>"
    );
  }

  function buildToc(eras) {
    if (!tocNav) return;
    tocNav.innerHTML = eras
      .map(
        (e) =>
          '<a href="#' + escapeHtml(e.id) + '">' + escapeHtml(e.label) + "</a>"
      )
      .join("");
  }

  function applyFilter(tag) {
    const events = root.querySelectorAll(".event");
    events.forEach((el) => {
      const t = el.getAttribute("data-tags") || "";
      const list = t.split(",").filter(Boolean);
      const show = tag === "all" || list.includes(tag);
      el.classList.toggle("hidden", !show);
    });

    root.querySelectorAll(".era").forEach((era) => {
      const visible = era.querySelectorAll(".event:not(.hidden)").length;
      era.classList.toggle("hidden", visible === 0);
    });
  }

  function wireFilters() {
    if (!filterBar) return;
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      const tag = btn.getAttribute("data-tag") || "all";
      filterBar.querySelectorAll(".filter-btn").forEach((b) => {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      applyFilter(tag);
    });
  }

  const eras = window.TIMELINE_DATA.eras || [];
  root.innerHTML = eras.map(renderEra).join("");
  buildToc(eras);
  wireFilters();
})();
