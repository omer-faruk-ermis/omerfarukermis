/* Resim küçültme — kalite ya da hedef KB ile, isteğe bağlı en uzun kenar sınırıyla. ImgBatch kullanır. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var mode = FT.seg($("#mode"), sync), q = $("#q");
  q.addEventListener("input", function () { $("#qOut").textContent = "%" + q.value; });
  function sync() { var t = mode.get() === "target"; $("#fQ").hidden = t; $("#fT").hidden = !t; }
  sync();

  function outType(kind, fmt, alpha) {
    if (fmt === "jpg") return "image/jpeg";
    if (fmt === "webp") return "image/webp";
    if (kind === "webp") return "image/webp";
    if (kind === "png" && alpha) return "image/webp"; /* şeffaflık korunarak kayıplı sıkıştırma */
    return "image/jpeg";
  }
  var EXT = { "image/jpeg": ".jpg", "image/webp": ".webp" };

  ImgBatch({
    slug: "resim-kucultme",
    accept: "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp",
    test: function (f) { return /^(jpg|png|webp)$/.test(FT.kindOf(f)); },
    typeMsg: "yalnız JPG, PNG ve WebP küçültülebilir",
    maxMB: 100,
    zipName: "kucultulmus-resimler.zip",
    options: function () {
      var o = { mode: mode.get(), q: +q.value / 100, max: +$("#max").value || 0, fmt: $("#fmt").value, target: 0 };
      if (o.mode === "target") {
        o.target = UI.num($("#target").value) * 1024;
        if (!(o.target >= 10 * 1024)) throw new FT.Error("Hedef boyutu en az 10 KB olarak yaz (ör. 200).");
      }
      return o;
    },
    process: function (file, o) {
      var kind = FT.kindOf(file);
      return FT.decode(file).then(function (im) {
        var k = o.max ? Math.min(1, o.max / Math.max(im.width, im.height)) : 1;
        var w = Math.round(im.width * k), h = Math.round(im.height * k);
        var probe = FT.draw(im, { w: Math.min(w, 400), h: Math.round(Math.min(w, 400) * h / w) });
        var alpha = kind !== "jpg" && FT.hasAlpha(probe);
        var type = outType(kind, o.fmt, alpha), bg = type === "image/jpeg" ? "#ffffff" : null;
        var name = FT.base(file.name) + EXT[type];
        function enc(scale, quality) {
          var c = FT.draw(im, { w: Math.max(1, Math.round(w * scale)), h: Math.max(1, Math.round(h * scale)), bg: bg });
          return FT.toBlob(c, type, quality).then(function (b) { var r = { blob: b, w: c.width, h: c.height }; c.width = c.height = 0; return r; });
        }
        var job;
        if (o.mode !== "target") job = enc(1, o.q);
        else {
          /* hedef KB: önce kaliteyi ikili aramayla düşür, yetmezse çözünürlüğü küçült */
          var best = null;
          var tryScale = function (scale, round) {
            var lo = 0.3, hi = 0.92, it = 0, found = null;
            var step = function () {
              if (it++ >= 6) return Promise.resolve(found);
              var mid = (lo + hi) / 2;
              return enc(scale, mid).then(function (r) {
                if (r.blob.size <= o.target) { found = r; lo = mid; } else { hi = mid; if (!best || r.blob.size < best.blob.size) best = r; }
                return step();
              });
            };
            return enc(scale, hi).then(function (r) {
              if (r.blob.size <= o.target) return r;
              return step().then(function (f) {
                if (f) return f;
                if (round >= 6) return best;
                return enc(scale, 0.3).then(function (low) {
                  var ns = scale * Math.max(0.3, Math.min(0.9, Math.sqrt(o.target / low.blob.size) * 0.95));
                  return tryScale(ns, round + 1);
                });
              });
            });
          };
          job = tryScale(1, 0).then(function (r) { if (r.blob.size > o.target) r.note = "hedefe inilemedi"; else if (r.w < w) r.note = Math.round(o.target / 1024) + " KB'a sığdırmak için " + r.w + "×" + r.h + " px'e küçültüldü"; return r; });
        }
        return job.then(function (r) {
          im.close();
          /* orijinalden büyükse ve format/ölçü değişmediyse orijinali koru */
          var sameFmt = (type === "image/jpeg" && kind === "jpg") || (type === "image/webp" && kind === "webp");
          if (r.blob.size >= file.size && sameFmt && k === 1 && o.mode !== "target") return { blob: file, name: file.name, w: w, h: h, note: "zaten optimize, orijinal korundu" };
          return { blob: r.blob, name: name, w: r.w, h: r.h, note: r.note };
        });
      });
    }
  });
});
