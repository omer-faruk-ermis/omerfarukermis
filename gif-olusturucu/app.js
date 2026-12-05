/* GIF oluşturucu: resimler -> sıralama -> canlı önizleme -> gif.js (web worker) ile hareketli GIF. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = MT.$;
  var GIFJS = "https://cdn.jsdelivr.net/npm/gif.js@0.2.0/dist/gif.js", WORKER = "https://cdn.jsdelivr.net/npm/gif.js@0.2.0/dist/gif.worker.js";
  var drop = $("#drop"), work = $("#work"), st = $("#st"), list = $("#frames"), pv = $("#pv"), go = $("#go"), result = $("#result");
  var frames = [], n = 0, fit = "contain", busy = false, out = null, pvTimer = 0, pvIdx = 0, workerUrl = null;

  var input = UI.dropzone(drop, { accept: "image/*", multiple: true, onFiles: add });
  MT.seg($("#fit"), function (v) { fit = v; changed(); });
  ["delay", "width", "ratio", "bg", "loop", "q"].forEach(function (id) { $("#" + id).addEventListener(id === "bg" ? "input" : "change", changed); });
  $("#clearAll").addEventListener("click", function () { frames.forEach(function (f) { URL.revokeObjectURL(f.url); }); frames = []; render(); });

  function add(files) {
    var imgs = files.filter(function (f) { return /^image\//.test(f.type) || /\.(jpe?g|png|webp|gif|bmp|avif)$/i.test(f.name); });
    if (!imgs.length) { MT.state(st, { type: "error", title: "Resim bulunamadı", html: "JPG, PNG ya da WebP dosyası seç. iPhone HEIC fotoğraflarını önce <a href=\"/heic-to-jpg/\">JPG'ye çevir</a>." }); return; }
    MT.state(st, null);
    Promise.all(imgs.map(function (f) {
      return new Promise(function (res) {
        var url = URL.createObjectURL(f), im = new Image();
        im.onload = function () { res({ id: ++n, name: f.name, url: url, img: im, w: im.naturalWidth, h: im.naturalHeight }); };
        im.onerror = function () { URL.revokeObjectURL(url); res(null); };
        im.src = url;
      });
    })).then(function (list2) {
      var bad = list2.filter(function (x) { return !x; }).length;
      frames = frames.concat(list2.filter(Boolean));
      if (bad) MT.state(st, { type: "warn", title: bad + " dosya açılamadı", html: "Tarayıcın bu resim biçimini okuyamadı (HEIC olabilir). Diğerleri eklendi." });
      render();
      UI.load(GIFJS).catch(function () {});
    });
  }

  function size() {
    var W = +$("#width").value, r = $("#ratio").value, f = frames[0];
    var ratio = r === "first" ? (f ? f.w / f.h : 1) : +r;
    var H = Math.round(W / ratio);
    if (H > 1600) { H = 1600; }
    return { W: W, H: Math.max(16, H) };
  }
  function draw(g, f, W, H) {
    g.fillStyle = $("#bg").value; g.fillRect(0, 0, W, H);
    var s = fit === "cover" ? Math.max(W / f.w, H / f.h) : Math.min(W / f.w, H / f.h), w = f.w * s, h = f.h * s;
    g.imageSmoothingQuality = "high";
    g.drawImage(f.img, (W - w) / 2, (H - h) / 2, w, h);
  }

  function render() {
    var has = frames.length > 0;
    drop.hidden = has; work.hidden = !has; result.hidden = true;
    $("#cnt").textContent = frames.length + " kare";
    list.innerHTML = frames.map(function (f, i) {
      return '<li class="gf-fr" data-id="' + f.id + '"><span class="gf-no">' + (i + 1) + '</span><img src="' + f.url + '" alt="Kare ' + (i + 1) + '" width="104" height="104" loading="lazy">' +
        '<div class="row"><button type="button" class="icon-btn" data-a="l" aria-label="Kare ' + (i + 1) + ' sola"' + (i ? "" : " disabled") + '>‹</button>' +
        '<button type="button" class="icon-btn" data-a="d" aria-label="Kare ' + (i + 1) + ' sil"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg></button>' +
        '<button type="button" class="icon-btn" data-a="r" aria-label="Kare ' + (i + 1) + ' sağa"' + (i < frames.length - 1 ? "" : " disabled") + '>›</button></div></li>';
    }).join("") + '<li><button type="button" class="gf-add" id="addMore">+ Kare ekle</button></li>';
    $("#addMore").addEventListener("click", function () { input.click(); });
    changed();
  }
  list.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-a]"); if (!b) return;
    var id = +b.closest("[data-id]").dataset.id, i = frames.findIndex(function (f) { return f.id === id; }), a = b.dataset.a;
    if (a === "d") { URL.revokeObjectURL(frames[i].url); frames.splice(i, 1); }
    else { var j = a === "l" ? i - 1 : i + 1; if (j < 0 || j >= frames.length) return; var t = frames[i]; frames[i] = frames[j]; frames[j] = t; }
    render();
  });

  function changed() {
    result.hidden = true;
    clearTimeout(pvTimer);
    if (!frames.length) return;
    var s = size(); pv.width = s.W; pv.height = s.H;
    var d = +$("#delay").value;
    $("#pvMeta").textContent = "Önizleme · " + s.W + "×" + s.H + " px · " + UI.fmt(frames.length * d / 1000, 1) + " sn";
    pvIdx = 0;
    (function tick() {
      if (!frames.length) return;
      var f = frames[pvIdx % frames.length];
      draw(pv.getContext("2d"), f, s.W, s.H);
      list.querySelectorAll(".gf-fr").forEach(function (li) { li.classList.toggle("is-on", +li.dataset.id === f.id); });
      pvIdx++; pvTimer = setTimeout(tick, d);
    })();
  }

  function getWorker() {
    if (workerUrl) return Promise.resolve(workerUrl);
    return fetch(WORKER).then(function (r) { if (!r.ok) throw new Error("GIF bileşeni indirilemedi"); return r.text(); })
      .then(function (t) { workerUrl = URL.createObjectURL(new Blob([t.replace(/\/\/# sourceMappingURL=.*$/m, "")], { type: "application/javascript" })); return workerUrl; });
  }

  go.addEventListener("click", function () {
    if (busy || !frames.length) return;
    busy = true; go.disabled = true; result.hidden = true;
    var pr = $("#prog"), bar = $("#progBar"), m = $("#progMsg");
    pr.hidden = false; bar.style.setProperty("--p", "3%"); m.textContent = "GIF bileşeni yükleniyor…";
    var s = size(), d = +$("#delay").value, loop = +$("#loop").value;
    Promise.all([UI.load(GIFJS), getWorker()]).then(function (r) {
      return new Promise(function (res, rej) {
        var gif = new window.GIF({ workers: Math.min(4, navigator.hardwareConcurrency || 2), quality: +$("#q").value, width: s.W, height: s.H, workerScript: r[1], repeat: loop, background: $("#bg").value });
        var c = document.createElement("canvas"); c.width = s.W; c.height = s.H; var g = c.getContext("2d", { willReadFrequently: true });
        frames.forEach(function (f) { draw(g, f, s.W, s.H); gif.addFrame(g, { copy: true, delay: d }); });
        gif.on("progress", function (p) { bar.style.setProperty("--p", Math.round(5 + p * 95) + "%"); m.textContent = "GIF oluşturuluyor… %" + Math.round(p * 100); });
        gif.on("finished", res);
        gif.on("abort", function () { rej(new Error("İşlem durduruldu")); });
        m.textContent = "GIF oluşturuluyor… %0";
        gif.render();
      });
    }).then(function (blob) {
      out = blob; pr.hidden = true; result.hidden = false;
      var img = $("#resImg"); if (img.src) URL.revokeObjectURL(img.src);
      img.src = URL.createObjectURL(blob); img.width = s.W; img.height = s.H;
      $("#resMeta").textContent = s.W + "×" + s.H + " · " + frames.length + " kare · " + UI.bytes(blob.size);
      if (blob.size > 15 * 1024 * 1024) MT.state(st, { type: "warn", title: "GIF büyük çıktı (" + UI.bytes(blob.size) + ")", html: "Bazı uygulamalar 15 MB üstünü kabul etmez. Genişliği düşür ya da kare sayısını azalt." });
      UI.track("tool_use", { tool: "gif-olusturucu", step: "done", frames: frames.length, w: s.W });
    }).catch(function (e) {
      pr.hidden = true;
      MT.state(st, { type: "error", title: "GIF oluşturulamadı", html: MT.esc((e && e.message) || "Bilinmeyen hata") + ". İnternet bağlantını kontrol edip tekrar dene." });
    }).then(function () { busy = false; go.disabled = false; });
  });
  $("#dl").addEventListener("click", function () { if (out) UI.download(out, "hareketli-" + MT.stamp() + ".gif"); });
});
