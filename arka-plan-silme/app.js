/* Arka plan silme — @imgly/background-removal (ONNX, WebAssembly) tamamen tarayıcıda.
   Kütüphane ilk dosya seçildiğinde yüklenir; model ilk seferde indirilip tarayıcı önbelleğinde tutulur. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var LIB = "https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/+esm";
  var $ = function (s) { return document.querySelector(s); };
  var tool = $("#tool"), work = $("#work"), st = FT.status($("#st"));
  var bgMode = FT.seg($("#bgMode"), compose), quality = FT.seg($("#model"));
  var mod = null, file = null, fg = null, fgImg = null, origUrl = null, outUrl = null, busy = false;

  function lib() {
    if (!mod) mod = import(LIB).catch(function (e) { mod = null; console.warn(e); throw new FT.Error("Arka plan silme kütüphanesi indirilemedi. İnternet bağlantını kontrol edip tekrar dene."); });
    return mod;
  }
  FT.drop($("#drop"), { accept: "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp", multiple: false, onFiles: function (fs) {
    var f = FT.accept(fs, function (x) { return /^(jpg|png|webp)$/.test(FT.kindOf(x)); }, { typeMsg: "yalnız JPG, PNG ve WebP desteklenir", maxMB: 40 })[0];
    if (f) start(f);
  } });
  $("#other").addEventListener("click", function () { $("#drop input").click(); });
  $("#again").addEventListener("click", function () { if (file) start(file); });

  function start(f) {
    if (busy) { UI.toast("Önceki fotoğraf hâlâ işleniyor, biraz bekle."); return; }
    file = f; fg = null; busy = true;
    if (origUrl) URL.revokeObjectURL(origUrl);
    origUrl = URL.createObjectURL(f);
    $("#orig").src = origUrl; $("#fname").textContent = f.name; $("#fmeta").textContent = FT.bytes(f.size);
    work.hidden = false; tool.classList.add("has-files");
    $("#out").hidden = true; $("#outWait").hidden = false; $("#dl").disabled = true; $("#dlJpg").disabled = true; $("#again").disabled = true;
    var model = quality.get(), seen = {}, t0 = performance.now();
    st.set(0.02, "Yapay zekâ modeli hazırlanıyor…");
    lib().then(function (m) {
      return FT.decode(f).then(function (im) {
        /* çok büyük fotoğrafları modele vermeden önce makul boyuta indir (bellek) */
        var k = Math.min(1, 3000 / Math.max(im.width, im.height));
        var c = FT.draw(im, { w: Math.round(im.width * k), h: Math.round(im.height * k) }); im.close();
        return FT.toBlob(c, "image/png");
      }).then(function (input) {
        return m.removeBackground(input, {
          model: model,
          output: { format: "image/png" },
          progress: function (key, cur, total) {
            if (/^fetch:/.test(key)) {
              seen[key] = [cur, total];
              var a = 0, b = 0; Object.keys(seen).forEach(function (k) { a += seen[k][0]; b += seen[k][1]; });
              var cached = performance.now() - t0 < 1500 && cur === total;
              st.set(b ? 0.05 + 0.75 * a / b : 0.1, cached ? "Model önbellekten açılıyor…" : "Model indiriliyor (yalnız ilk seferde): " + FT.bytes(a) + " / " + FT.bytes(b));
            } else if (/^compute:/.test(key)) {
              st.set(0.85 + 0.14 * (total ? cur / total : 0.5), "Arka plan ayıklanıyor…");
            }
          }
        });
      });
    }).then(function (blob) {
      fg = blob;
      return FT.decode(blob).then(function (im) { fgImg = im; });
    }).then(function () {
      compose();
      st.done("Hazır (" + ((performance.now() - t0) / 1000).toFixed(1) + " sn). Arka planı seç, PNG olarak indir.");
      FT.track("arka-plan-silme", { model: model });
    }).catch(function (e) {
      $("#outWait").hidden = true;
      var m = FT.friendly(e);
      if (/memory|bellek|Aborted|OrtRun/i.test(String(e && e.message))) m = "Cihazın belleği bu fotoğraf için yetmedi. Daha küçük bir fotoğraf ya da Hızlı modeli dene.";
      st.error(m);
    }).then(function () { busy = false; $("#again").disabled = false; });
  }

  /* seçilen zemine göre son görüntü */
  function render() {
    var mode = bgMode.get(), color = mode === "white" ? "#ffffff" : mode === "color" ? $("#bgc").value : null;
    var c = FT.draw(fgImg, { bg: color });
    return { canvas: c, transparent: !color };
  }
  function compose() {
    $("#fColor").hidden = bgMode.get() !== "color";
    if (!fgImg) return;
    var r = render();
    FT.toBlob(r.canvas, "image/png").then(function (b) {
      if (outUrl) URL.revokeObjectURL(outUrl);
      outUrl = URL.createObjectURL(b);
      var o = $("#out"); o.src = outUrl; o.hidden = false; $("#outWait").hidden = true;
      $("#dl").disabled = false; $("#dlJpg").disabled = r.transparent;
      $("#dl").dataset.size = b.size;
    });
  }
  $("#bgc").addEventListener("input", function () { $("#bgTxt").value = this.value; compose(); });
  $("#bgTxt").addEventListener("change", function () { if (/^#[0-9a-f]{6}$/i.test(this.value)) $("#bgc").value = this.value; else this.value = $("#bgc").value; compose(); });
  Array.prototype.forEach.call(document.querySelectorAll("[data-swatch]"), function (b) { b.addEventListener("click", function () { $("#bgc").value = $("#bgTxt").value = b.getAttribute("data-swatch"); bgMode.set("color"); compose(); }); });
  $("#dl").addEventListener("click", function () {
    if (!fgImg) return;
    FT.toBlob(render().canvas, "image/png").then(function (b) { UI.download(b, FT.base(file.name) + "-arka-plansiz.png"); });
  });
  $("#dlJpg").addEventListener("click", function () {
    if (!fgImg) return;
    FT.toBlob(render().canvas, "image/jpeg", 0.92).then(function (b) { UI.download(b, FT.base(file.name) + "-yeni-zemin.jpg"); });
  });
});
