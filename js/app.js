(function () {
  var root = document.getElementById("timeline-root");
  if (!root || !window.TIMELINE_SECTIONS) return;

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderChapter(ch) {
    var kicker = ch.kicker ? '<p class="chapter-kicker">' + esc(ch.kicker) + "</p>" : "";
    var pull =
      ch.pullQuote && ch.pullQuote.trim()
        ? '<blockquote class="pull">' + esc(ch.pullQuote.trim()) + "</blockquote>"
        : "";
    var paras = (ch.paragraphs || [])
      .map(function (p) {
        return "<p>" + esc(p) + "</p>";
      })
      .join("");
    return (
      '<article class="chapter">' +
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

  var html = window.TIMELINE_SECTIONS.map(renderChapter).join('<hr class="chapter-break" role="presentation" />');
  root.innerHTML = html;
})();
