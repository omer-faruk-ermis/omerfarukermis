/* Resim boyutlandırma — piksel, yüzde veya hazır ölçü; oran koruma, kırpma/sığdırma. ImgBatch kullanır. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var mode = FT.seg($("#mode"), sync), first = null, lastEdit = "w";
  var q = $("#q"); q.addEventListener("input", function () { $("#qOut").textContent = "%" + q.value; });
  function sync() {
    var m = mode.get();
    $("#fPx").hidden = m !== "px"; $("#fPct").hidden = m !== "pct"; $("#fPre").hidden = m !== "preset"; $("#fFit").hidden = m !== "preset";
    $("#fBg").hidden = !(m === "preset" && $("#fit").value === "contain");
  }
  $("#fit").addEventListener("change", sync);
  sync();
  var W = $("#w"), H = $("#h"), lock = $("#lock");
  function ratio() { return first && first.w ? first.h / first.w : null; }
  W.addEventListener("input", function () { lastEdit = "w"; var r = ratio(); if (lock.checked && r && W.value) H.value = Math.max(1, Math.round(+W.value * r)); });
  H.addEventListener("input", function () { lastEdit = "h"; var r = ratio(); if (lock.checked && r && H.value) W.value = Math.max(1, Math.round(+H.value / r)); });
  var bg = $("#bg"), bgTxt = $("#bgTxt");
  bg.addEventListener("input", function () { bgTxt.value = bg.value; });
  bgTxt.addEventListener("change", function () { if (/^#[0-9a-f]{6}$/i.test(bgTxt.value)) bg.value = bgTxt.value; else bgTxt.value = bg.value; });

  var MIME = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" }, EXT = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" };

  /* hedef ölçüyü hesapla */
  function target(o, w, h) {
    if (o.mode === "pct") return { w: Math.round(w * o.pct / 100), h: Math.round(h * o.pct / 100), fit: "stretch" };
    if (o.mode === "preset") return { w: o.pw, h: o.ph, fit: o.fit };
    var tw = o.w, th = o.h;
    if (o.lock) {
      if (tw && th) { var k = Math.min(tw / w, th / h); return { w: Math.round(w * k), h: Math.round(h * k), fit: "stretch" }; }
      if (tw) return { w: tw, h: Math.round(h * tw / w), fit: "stretch" };
      return { w: Math.round(w * th / h), h: th, fit: "stretch" };
    }
    return { w: tw || w, h: th || h, fit: "stretch" };
  }

  ImgBatch({
    slug: "resim-boyutlandirma",
    accept: "image/jpeg,image/png,image/webp,image/gif,image/bmp,.jpg,.jpeg,.png,.webp,.gif,.bmp",
    test: function (f) { return /^(jpg|png|webp|gif|bmp)$/.test(FT.kindOf(f)); },
    typeMsg: "yalnız JPG, PNG, WebP, GIF ve BMP eklenebilir",
    maxMB: 100,
    zipName: "boyutlandirilmis-resimler.zip",
    onMeta: function (items) {
      var f = items[0];
      if (f && f.w && f !== first) { first = f; if (!W.value && !H.value) { W.value = f.w; H.value = f.h; } $("#orig").textContent = "İlk resim: " + f.w + " × " + f.h + " px"; }
      if (!f) first = null;
    },
    options: function () {
      var m = mode.get(), o = { mode: m, lock: lock.checked, fmt: $("#fmt").value, q: +q.value / 100, fit: $("#fit").value, bg: bg.value };
      if (m === "px") { o.w = parseInt(W.value, 10) || 0; o.h = parseInt(H.value, 10) || 0; if (!o.w && !o.h) throw new FT.Error("Genişlik ya da yükseklik yaz."); if (o.w > 16000 || o.h > 16000) throw new FT.Error("En fazla 16000 piksel girilebilir."); }
      if (m === "pct") { o.pct = UI.num($("#pct").value); if (!(o.pct > 0 && o.pct <= 400)) throw new FT.Error("Yüzdeyi 1 ile 400 arasında yaz."); }
      if (m === "preset") { var v = $("#preset").value.split("x"); o.pw = +v[0]; o.ph = +v[1]; }
      return o;
    },
    process: function (file, o) {
      var kind = FT.kindOf(file);
      return FT.decode(file).then(function (im) {
        var t = target(o, im.width, im.height);
        var type = o.fmt === "same" ? (MIME[kind] || "image/png") : MIME[o.fmt];
        if (kind === "gif" || kind === "bmp") type = o.fmt === "same" ? "image/png" : type;
        var transparentOk = type !== "image/jpeg";
        var c = FT.draw(im, { w: Math.max(1, t.w), h: Math.max(1, t.h), fit: t.fit, bg: t.fit === "contain" ? (transparentOk && o.bg === "transparent" ? null : o.bg) : (transparentOk ? null : "#ffffff") });
        im.close();
        return FT.toBlob(c, type, o.q).then(function (b) {
          var r = { blob: b, name: FT.base(file.name) + "-" + c.width + "x" + c.height + EXT[type], w: c.width, h: c.height, preview: true };
          c.width = c.height = 0; return r;
        });
      });
    }
  });
});
