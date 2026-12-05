/* PDF sıkıştırma — kayıpsız (pdf-lib yeniden yazma) ya da sayfaları JPEG olarak yeniden kodlama (pdf.js + pdf-lib). */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var tool = $("#tool"), work = $("#work"), res = $("#res");
  var st = FT.status($("#st"));
  var LV = {
    lossless: { label: "Kayıpsız" },
    light: { label: "Hafif", scale: 2, q: 0.8 },
    mid: { label: "Dengeli", scale: 1.5, q: 0.65 },
    strong: { label: "Güçlü", scale: 1.1, q: 0.5 }
  };
  var level = FT.seg($("#level"), sync), file = null, bytes = null, pages = 0, last = null;

  FT.drop($("#drop"), { accept: "application/pdf,.pdf", multiple: false, onFiles: function (fs) {
    var f = FT.accept(fs, FT.isPdf, { typeMsg: "PDF değil; bu araç yalnız PDF dosyası alır", maxMB: 400 })[0];
    if (!f) return;
    st.set(null, "PDF okunuyor…"); res.hidden = true;
    FT.buf(f).then(function (ab) {
      bytes = new Uint8Array(ab); file = f;
      return FT.openPdf(bytes, f.name);
    }).then(function (d) {
      pages = d.numPages; d.destroy();
      $("#fname").textContent = f.name;
      $("#fmeta").textContent = pages + " sayfa · " + FT.bytes(f.size);
      work.hidden = false; tool.classList.add("has-files"); st.reset();
    }).catch(function (e) { st.error(e); });
  } });
  $("#other").addEventListener("click", function () { $("#drop input").click(); });
  function sync() {
    var v = level.get();
    $("#warn").hidden = v === "lossless";
    $("#warnStrong").hidden = v !== "strong";
    $("#lvInfo").textContent = { lossless: "Metin ve kalite aynen kalır. PDF yeniden düzenlenir; kazanç genellikle %0-20.", light: "Sayfalar 144 DPI, %80 JPEG kalitesiyle yeniden kodlanır. Görünüm neredeyse aynı.", mid: "108 DPI, %65 kalite. Taranmış belgeler için en iyi denge.", strong: "80 DPI, %50 kalite. En küçük dosya; küçük yazılar bulanıklaşabilir." }[v];
  }
  sync();

  function raster(cfg) {
    var pdf, out, L;
    return Promise.all([FT.openPdf(bytes, file.name), FT.pdflib()]).then(function (a) {
      pdf = a[0]; L = a[1];
      return L.PDFDocument.create();
    }).then(function (d) {
      out = d;
      var chain = Promise.resolve();
      for (var i = 1; i <= pdf.numPages; i++) (function (n) {
        chain = chain.then(function () {
          st.set((n - 1) / pdf.numPages, "Sayfa " + n + " / " + pdf.numPages + " sıkıştırılıyor…");
          return pdf.getPage(n).then(function (p) {
            var vp = p.getViewport({ scale: 1 });
            return FT.renderPage(p, { scale: cfg.scale }).then(function (c) {
              return FT.toBlob(c, "image/jpeg", cfg.q).then(FT.buf).then(function (jb) {
                c.width = c.height = 0; p.cleanup();
                return out.embedJpg(jb).then(function (img) {
                  out.addPage([vp.width, vp.height]).drawImage(img, { x: 0, y: 0, width: vp.width, height: vp.height });
                });
              });
            });
          });
        });
      })(i);
      return chain;
    }).then(function () {
      pdf.destroy();
      out.setTitle(FT.base(file.name)); out.setProducer("pdf-lib (tarayıcıda) · omerfarukermis.com");
      return out.save({ useObjectStreams: true });
    });
  }
  function lossless() {
    st.set(0.4, "PDF yeniden düzenleniyor…");
    return FT.loadPdfDoc(bytes, file.name).then(function (d) { return d.save({ useObjectStreams: true }); });
  }

  $("#go").addEventListener("click", function () {
    if (!bytes) return;
    var v = level.get(), btn = this; btn.disabled = true; res.hidden = true;
    var t0 = performance.now();
    (v === "lossless" ? lossless() : raster(LV[v])).then(function (outBytes) {
      var blob = new Blob([outBytes], { type: "application/pdf" }), before = file.size, after = blob.size;
      var name = FT.base(file.name) + "-sikistirilmis.pdf", smaller = after < before * 0.98;
      last = { blob: blob, name: name };
      res.hidden = false;
      res.innerHTML = '<div class="stat-grid"><div class="stat"><b>' + FT.bytes(before) + '</b><span>önce</span></div><div class="stat"><b>' + FT.bytes(after) + '</b><span>sonra</span></div><div class="stat"><b class="' + (smaller ? "is-good" : "") + '">' + FT.pct(before, after) + '</b><span>değişim</span></div></div>' +
        (smaller ? "" : '<p class="ft-warn"><span><b>Bu PDF küçülmedi.</b> Dosya zaten iyi sıkıştırılmış ya da çoğunlukla metinden oluşuyor. ' + (v === "strong" ? "Orijinal dosyayı kullanman daha iyi." : "Daha güçlü bir seviye deneyebilir ya da orijinali kullanabilirsin.") + "</span></p>") +
        '<div class="row"><button type="button" class="btn btn--primary" id="dl">' + FT.ICON.dl + " Sıkıştırılmış PDF'yi indir</button></div>";
      $("#dl").addEventListener("click", function () { UI.download(last.blob, last.name); });
      if (smaller) { UI.download(blob, name); st.done(LV[v].label + " sıkıştırma tamam: " + FT.bytes(before) + " → " + FT.bytes(after) + " (" + ((performance.now() - t0) / 1000).toFixed(1) + " sn). İndirme başladı."); }
      else st.done("İşlem bitti ama dosya küçülmedi; indirmek istersen düğme aşağıda.");
      FT.track("pdf-sikistirma", { level: v, ratio: Math.round(after / before * 100) });
    }).catch(function (e) { st.error(e); }).then(function () { btn.disabled = false; });
  });
});
