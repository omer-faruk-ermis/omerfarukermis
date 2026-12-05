/* PDF döndürme — sayfaları 90° adımlarla döndürür (pdf-lib setRotation; yeniden çizim yok). */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var rot = {};
  var P = PdfPages({ tools: ["rot"], pickLabel: "Sayfa {n}: 90° sağa döndür", onLoad: function (S) { rot = {}; for (var i = 1; i <= S.count; i++) rot[i] = 0; sync(); },
    onPick: function (li, n) { turn(n, 90); sync(); } });
  function turn(n, d) {
    rot[n] = ((rot[n] + d) % 360 + 360) % 360;
    var li = P.grid.querySelector('[data-page="' + n + '"]');
    var c = li.querySelector(".ft-pv > canvas"), r = rot[n];
    li.querySelector(".ft-pv").style.setProperty("--r", r + "deg");
    if (c) c.style.transform = "rotate(" + r + "deg)" + (r % 180 ? " scale(.74)" : "");
    li.querySelector(".ft-sub").textContent = "Sayfa " + n + (r ? " · " + r + "°" : "");
    li.classList.toggle("is-rot", r !== 0);
  }
  /* küçük resim sonradan çizilirse dönüşü uygula */
  new MutationObserver(function (ms) { ms.forEach(function (m) { if (!Array.prototype.some.call(m.addedNodes, function (x) { return x.nodeName === "CANVAS"; })) return; var li = m.target.closest(".ft-th"); if (li) { var n = +li.getAttribute("data-page"); if (rot[n]) turn(n, 0); } }); }).observe(P.grid, { childList: true, subtree: true });
  function changed() { return Object.keys(rot).filter(function (n) { return rot[n]; }).length; }
  function sync() { var n = changed(); $("#go").disabled = !n; $("#info").textContent = n ? n + " sayfa döndürülecek." : "Döndürmek istediğin sayfaya tıkla (her tıklama 90° sağa) ya da hepsini birden döndür."; }
  function all(d) { Object.keys(rot).forEach(function (n) { turn(+n, d); }); sync(); }
  $("#allR").addEventListener("click", function () { all(90); });
  $("#allL").addEventListener("click", function () { all(-90); });
  $("#reset").addEventListener("click", function () { Object.keys(rot).forEach(function (n) { turn(+n, -rot[n]); }); sync(); });
  $("#go").addEventListener("click", function () {
    var S = P.S, st = P.st; if (!S.doc) return;
    var btn = this; btn.disabled = true; st.set(0.5, "Sayfalar döndürülüyor…");
    var name = FT.base(S.file.name) + "-dondurulmus.pdf";
    FT.pdflib().then(function (L) {
      /* orijinal belgeyi bozmamak için kopyası üzerinde çalış */
      return L.PDFDocument.load(S.bytes).then(function (d) {
        d.getPages().forEach(function (p, i) { var r = rot[i + 1]; if (r) p.setRotation(L.degrees((p.getRotation().angle + r) % 360)); });
        return d.save({ useObjectStreams: true });
      });
    }).then(function (bytes) {
      var blob = new Blob([bytes], { type: "application/pdf" });
      UI.download(blob, name);
      st.done(changed() + " sayfa döndürüldü. İndirme başladı (" + FT.bytes(blob.size) + ").");
      P.result('<ul class="ft-out"><li><div class="meta"><div class="name">' + FT.esc(name) + '</div><div class="size">' + S.count + " sayfa · " + FT.bytes(blob.size) + '</div></div><button type="button" class="btn btn--sm" data-dl="0">Tekrar indir</button></li></ul>', [{ blob: blob, name: name }]);
      FT.track("pdf-dondurme", { pages: changed() });
    }).catch(function (e) { st.error(e); }).then(function () { btn.disabled = false; sync(); });
  });
});
