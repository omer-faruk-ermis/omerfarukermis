/* Resim kırpma — Cropper.js ile oran ön ayarları, döndürme/çevirme; JPG/PNG/WebP dışa aktarma. Tamamen tarayıcıda. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var tool = $("#tool"), work = $("#work"), res = $("#res"), st = FT.status($("#st"));
  var img = $("#img"), cropper = null, file = null, url = null, flipX = 1, flipY = 1;
  /* vesikalık: 35×45 mm, 300 DPI ≈ 413×531 px */
  var PRESET = { free: NaN, "1": 1, "45": 4 / 5, "916": 9 / 16, "169": 16 / 9, "43": 4 / 3, vesika: 35 / 45 };
  var ratio = FT.seg($("#ratio"), function (v) { if (v === "vesika") $("#outRes").value = "print"; else if ($("#outRes").value === "print") $("#outRes").value = "0"; if (cropper) cropper.setAspectRatio(PRESET[v]); sizeHint(); res.hidden = true; });
  OF.preload(["cropper"]);

  FT.drop($("#drop"), { accept: "image/*,.heic,.heif", multiple: false, onFiles: function (fs) {
    var f = fs[0]; if (!f) return;
    var ok = FT.accept([f], FT.isImage, { maxMB: 80, typeMsg: "yalnız resim dosyası (JPG, PNG, WebP, HEIC) seçebilirsin" });
    if (ok.length) open(ok[0]);
  } });

  function open(f) {
    res.hidden = true; st.set(null, "Resim açılıyor…");
    var p = FT.isHeic(f) ? FT.heicToJpeg(f, 0.95).then(function (b) { return new File([b], FT.base(f.name) + ".jpg", { type: "image/jpeg" }); }) : Promise.resolve(f);
    Promise.all([p, OF.load("cropper")]).then(function (a) {
      file = a[0];
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(file);
      if (cropper) { cropper.destroy(); cropper = null; }
      work.hidden = false; tool.classList.add("has-files");
      flipX = flipY = 1;
      if (/png/.test(file.type) || FT.ext(file.name) === "png") $("#fmt").value = "image/png"; else if (/webp/.test(file.type)) $("#fmt").value = "image/webp"; else $("#fmt").value = "image/jpeg";
      fmtChange();
      return new Promise(function (ok, bad) {
        img.onload = function () {
          cropper = new Cropper(img, {
            viewMode: 1, dragMode: "move", autoCropArea: 0.9, aspectRatio: PRESET[ratio.get()], background: true, responsive: true, restore: false,
            checkOrientation: true, toggleDragModeOnDblclick: false,
            ready: function () { ok(); }, crop: sizeHint
          });
        };
        img.onerror = function () { bad(new FT.Error(f.name + " açılamadı. Dosya bozuk ya da bu tarayıcı bu formatı açamıyor.")); };
        img.src = url;
      });
    }).then(function () {
      var d = cropper.getImageData();
      $("#count").textContent = f.name + " · " + Math.round(d.naturalWidth) + "×" + Math.round(d.naturalHeight) + " · " + FT.bytes(f.size);
      st.set(null, "Kırpma alanını sürükle, köşelerinden boyutlandır.");
    }).catch(function (e) { st.error(e); });
  }
  function outSize() {
    if (!cropper) return null;
    var d = cropper.getData(true), w = d.width, h = d.height, v = ratio.get(), mode = $("#outRes").value;
    if (v === "vesika" && mode === "print") return { w: 413, h: 531 };
    var max = +mode || 0;
    if (max && Math.max(w, h) > max) { var k = max / Math.max(w, h); w = Math.round(w * k); h = Math.round(h * k); }
    return { w: Math.max(1, w), h: Math.max(1, h) };
  }
  function sizeHint() {
    var s = outSize(); if (!s) return;
    $("#dim").textContent = s.w + " × " + s.h + " px";
  }
  function fmtChange() { var f = $("#fmt").value; $("#qF").hidden = f === "image/png"; }
  $("#fmt").addEventListener("change", function () { fmtChange(); res.hidden = true; });
  $("#outRes").addEventListener("change", sizeHint);
  $("#q").addEventListener("input", function () { $("#qO").textContent = "%" + this.value; });

  $("#tools").addEventListener("click", function (e) {
    var b = e.target.closest("[data-a]"); if (!b || !cropper) return;
    var a = b.dataset.a;
    if (a === "rl") cropper.rotate(-90);
    else if (a === "rr") cropper.rotate(90);
    else if (a === "fx") { flipX = -flipX; cropper.scaleX(flipX); }
    else if (a === "fy") { flipY = -flipY; cropper.scaleY(flipY); }
    else if (a === "reset") { flipX = flipY = 1; cropper.reset(); }
    res.hidden = true; sizeHint();
  });
  $("#clear").addEventListener("click", function () { if (cropper) cropper.destroy(); cropper = null; if (url) URL.revokeObjectURL(url); url = null; img.removeAttribute("src"); work.hidden = true; tool.classList.remove("has-files"); res.hidden = true; st.reset(); });

  $("#go").addEventListener("click", function () {
    if (!cropper) { st.error("Önce bir resim seç."); return; }
    var btn = this, type = $("#fmt").value, s = outSize();
    btn.disabled = true; st.set(null, "Kırpılıyor…");
    var c;
    try {
      var big = FT.safeSize(s.w, s.h);
      c = cropper.getCroppedCanvas({ width: big.w, height: big.h, fillColor: type === "image/jpeg" ? "#ffffff" : "transparent", imageSmoothingEnabled: true, imageSmoothingQuality: "high" });
    } catch (e) { st.error(e); btn.disabled = false; return; }
    if (!c) { st.error("Kırpma alanı seçilemedi. Resmi yeniden yükleyip tekrar dene."); btn.disabled = false; return; }
    FT.toBlob(c, type, +$("#q").value / 100).then(function (blob) {
      if (type === "image/webp" && blob.type !== "image/webp") throw new FT.Error("Bu tarayıcı WebP kaydedemiyor. Biçim olarak JPG ya da PNG seç.");
      var ext = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }[type];
      var name = FT.base(file.name) + "-kirpilmis." + ext;
      UI.download(blob, name);
      var w = c.width, h = c.height;
      st.done("Kırpılmış resim hazır: " + w + "×" + h + " px, " + FT.bytes(blob.size) + ". İndirme başladı.");
      res.hidden = false;
      var pv = URL.createObjectURL(blob);
      res.innerHTML = '<ul class="ft-out"><li><img src="' + pv + '" alt="Kırpılmış resim önizlemesi" width="48" height="48"><div class="meta"><div class="name">' + FT.esc(name) + '</div><div class="size">' + w + "×" + h + " px · " + FT.bytes(blob.size) + '</div></div><button type="button" class="btn btn--primary btn--sm" id="again">' + FT.ICON.dl + ' İndir</button></li></ul><div class="row"><a class="btn btn--ghost btn--sm" href="/resim-kucultme/">KB olarak küçült</a><a class="btn btn--ghost btn--sm" href="/arka-plan-silme/">Arka planı sil</a></div>';
      $("#again").addEventListener("click", function () { UI.download(blob, name); });
      c.width = c.height = 0;
      FT.track("resim-kirpma", { ratio: ratio.get(), fmt: ext });
    }).catch(function (e) { st.error(e); }).then(function () { btn.disabled = false; });
  });
});
