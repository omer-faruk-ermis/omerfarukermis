/* Rehber: içindekiler vurgusu, hub filtre/arama, kopyala geri bildirimi. Bağımlılık: core.js (UI) */
(function () {
  "use strict";
  var doc = document;
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }

  function initToc() {
    var links = $$(".rh-toc--side a");
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var heads = $$(".rh-article h2[id]").filter(function (h) { return map[h.id]; });
    var current = null;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          if (current) current.classList.remove("is-active");
          current = map[e.target.id]; current.classList.add("is-active");
        }
      });
    }, { rootMargin: "-80px 0px -70% 0px" });
    heads.forEach(function (h) { io.observe(h); });
    /* mobil: içindekilerden tıklayınca kapat */
    $$(".rh-toc--inline a").forEach(function (a) { a.addEventListener("click", function () { var d = a.closest("details"); if (d) d.open = false; }); });
  }

  function initCopy() {
    $$(".soz-copy").forEach(function (b) {
      b.addEventListener("click", function () {
        b.classList.add("is-done"); b.textContent = "Kopyalandı";
        if (window.UI) UI.track("soz_copy", { page: location.pathname, id: b.getAttribute("data-copy") });
        setTimeout(function () { b.classList.remove("is-done"); b.textContent = "Kopyala"; }, 1800);
      });
    });
  }

  var FOLD = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u" };
  function norm(s) { return String(s || "").toLocaleLowerCase("tr-TR").replace(/[çğıöşüâîû]/g, function (c) { return FOLD[c]; }).trim(); }
  function initHub() {
    var grid = doc.querySelector(".rh-grid--all");
    if (!grid) return;
    var cards = $$(".rh-card", grid), btns = $$(".rh-filters button"), q = doc.getElementById("rh-q");
    var count = doc.querySelector(".rh-count"), empty = doc.querySelector(".rh-empty");
    var cat = "all";
    function apply() {
      var term = norm(q && q.value), n = 0;
      cards.forEach(function (c) {
        var ok = (cat === "all" || c.getAttribute("data-cat") === cat) && (!term || term.split(/\s+/).every(function (t) { return norm(c.getAttribute("data-q")).indexOf(t) > -1; }));
        c.hidden = !ok; if (ok) n++;
      });
      btns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-f") === cat)); });
      if (count) count.textContent = (cat === "all" && !term) ? "" : n + " rehber gösteriliyor";
      if (empty) empty.hidden = n > 0;
    }
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        cat = b.getAttribute("data-f"); apply();
        try { history.replaceState(null, "", cat === "all" ? location.pathname : "#" + cat); } catch (e) {}
      });
    });
    if (q) q.addEventListener("input", apply);
    var h = location.hash.slice(1);
    if (h && btns.some(function (b) { return b.getAttribute("data-f") === h; })) { cat = h; apply(); }
  }

  function ready() { initToc(); initCopy(); initHub(); }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", ready); else ready();
})();
