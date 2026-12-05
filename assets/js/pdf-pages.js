/* Tek PDF + sayfa ızgarası kullanan araçların ortak kısmı (bölme, sayfa silme, döndürme).
   PdfPages({ tools:["rot"], onLoad(state), onPick(li, n, state), pick:true }) -> api */
window.PdfPages = function (opts) {
  "use strict";
  opts = opts || {};
  var $ = function (s) { return document.querySelector(s); };
  var tool = $("#tool"), work = $("#work"), grid = $("#pages");
  var st = FT.status($("#st"));
  var S = { file: null, bytes: null, doc: null, pdfjs: null, count: 0 }, queue = null;

  FT.drop($("#drop"), { accept: "application/pdf,.pdf", multiple: false, onFiles: function (fs) {
    var f = FT.accept(fs, FT.isPdf, { typeMsg: "PDF değil; bu araç yalnız PDF dosyası alır", maxMB: 300 })[0];
    if (f) open(f);
  } });
  $("#other").addEventListener("click", function () { $("#drop input").click(); });

  function open(f) {
    st.set(null, "PDF açılıyor…");
    if (queue) queue.stop();
    if (S.pdfjs) { S.pdfjs.destroy(); S.pdfjs = null; }
    var res = $("#res"); if (res) res.hidden = true;
    FT.buf(f).then(function (ab) {
      S.bytes = new Uint8Array(ab);
      return FT.loadPdfDoc(S.bytes, f.name);
    }).then(function (doc) {
      S.doc = doc; S.file = f; S.count = doc.getPageCount();
      $("#fname").textContent = f.name;
      $("#fmeta").textContent = S.count + " sayfa · " + FT.bytes(f.size);
      grid.innerHTML = "";
      for (var i = 1; i <= S.count; i++) {
        var li = FT.card({ no: i, sub: "Sayfa " + i, tools: opts.tools || [] });
        li.setAttribute("data-page", i);
        if (opts.pick !== false) { li.setAttribute("role", "button"); li.setAttribute("tabindex", "0"); li.setAttribute("aria-pressed", "false"); li.setAttribute("aria-label", (opts.pickLabel || "Sayfa {n} seç").replace("{n}", i)); }
        grid.appendChild(li);
      }
      work.hidden = false; tool.classList.add("has-files");
      st.reset();
      opts.onLoad && opts.onLoad(S);
      return FT.openPdf(S.bytes, f.name).then(function (p) {
        S.pdfjs = p; queue = FT.thumbQueue(p, 130);
        Array.prototype.forEach.call(grid.children, function (li) { queue.add(li); });
      }).catch(function () {
        Array.prototype.forEach.call(grid.querySelectorAll(".ft-pv"), function (pv) { pv.innerHTML = '<span class="muted mono" style="font-size:11px">önizleme yok</span>'; });
      });
    }).catch(function (e) { st.error(e); });
  }
  function act(e) {
    var li = e.target.closest(".ft-th"); if (!li) return;
    var b = e.target.closest("[data-act]");
    opts.onPick && opts.onPick(li, +li.getAttribute("data-page"), S, b ? b.getAttribute("data-act") : null);
  }
  grid.addEventListener("click", act);
  grid.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("ft-th")) { e.preventDefault(); act(e); } });

  return {
    S: S, st: st, grid: grid,
    cards: function () { return Array.prototype.slice.call(grid.children); },
    picked: function () { return this.cards().filter(function (li) { return li.getAttribute("aria-pressed") === "true"; }).map(function (li) { return +li.getAttribute("data-page"); }); },
    setPicked: function (nums) { var set = {}; nums.forEach(function (n) { set[n] = 1; }); this.cards().forEach(function (li) { li.setAttribute("aria-pressed", String(!!set[li.getAttribute("data-page")])); }); },
    /* verilen 0 tabanlı sayfa indekslerinden yeni PDF baytı üret */
    build: function (idx, title) {
      return FT.pdflib().then(function (L) { return L.PDFDocument.create(); }).then(function (out) {
        return out.copyPages(S.doc, idx).then(function (pages) {
          pages.forEach(function (p) { out.addPage(p); });
          out.setTitle(title || FT.base(S.file.name)); out.setProducer("pdf-lib (tarayıcıda) · omerfarukermis.com");
          return out.save({ useObjectStreams: true });
        });
      }).then(function (b) { return new Blob([b], { type: "application/pdf" }); });
    },
    result: function (html, blobs) {
      var res = $("#res"); res.hidden = false; res.innerHTML = html;
      Array.prototype.forEach.call(res.querySelectorAll("[data-dl]"), function (b) { b.addEventListener("click", function () { var o = blobs[+b.getAttribute("data-dl")]; UI.download(o.blob, o.name); }); });
    }
  };
};
