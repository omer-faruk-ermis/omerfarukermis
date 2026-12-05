/* Toplu görsel işleme çekirdeği + format dönüştürücü (PNG→JPG, JPG→PNG, WebP→JPG, HEIC→JPG).
   ImgBatch(cfg): ortak liste/ilerleme/ZIP. Dönüştürücü sayfaları: <div id="tool" data-convert="png-jpg"> */
window.ImgBatch = function (cfg) {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var tool = $("#tool"), work = $("#work"), list = $("#list"), st = FT.status($("#st"));
  var items = [], seq = 0;

  FT.drop($("#drop"), { accept: cfg.accept, multiple: true, onFiles: add });
  var more = $("#more"); if (more) more.addEventListener("click", function () { $("#drop input").click(); });
  $("#clear").addEventListener("click", function () { items.forEach(revoke); items = []; list.innerHTML = ""; refresh(); st.reset(); });

  function revoke(it) { if (it.thumb) URL.revokeObjectURL(it.thumb); if (it.outUrl) URL.revokeObjectURL(it.outUrl); }
  function add(files) {
    files = FT.accept(files, cfg.test, { typeMsg: cfg.typeMsg || "bu dosya türü desteklenmiyor", maxMB: cfg.maxMB || 100 });
    files.forEach(function (f) {
      var it = { id: seq++, file: f };
      var li = document.createElement("li"); it.li = li;
      var canThumb = !FT.isHeic(f);
      if (canThumb) it.thumb = URL.createObjectURL(f);
      li.innerHTML = (canThumb ? '<img src="' + it.thumb + '" alt="" width="48" height="48" loading="lazy">' : '<img alt="" width="48" height="48">') +
        '<div class="meta"><div class="name" title="' + FT.esc(f.name) + '">' + FT.esc(f.name) + '</div><div class="size">' + FT.bytes(f.size) + '<span class="dim"></span><span class="after"></span></div></div>' +
        '<button type="button" class="icon-btn" data-del aria-label="Kaldır" title="Kaldır">' + FT.ICON.x + "</button>";
      li.querySelector("[data-del]").addEventListener("click", function () { revoke(it); items = items.filter(function (x) { return x !== it; }); li.remove(); refresh(); });
      if (canThumb) { var im = li.querySelector("img"); im.onload = function () { it.w = im.naturalWidth; it.h = im.naturalHeight; li.querySelector(".dim").textContent = " · " + it.w + "×" + it.h; cfg.onMeta && cfg.onMeta(items); }; }
      list.appendChild(li); items.push(it);
    });
    if (files.length) st.reset();
    refresh();
  }
  function refresh() {
    work.hidden = !items.length; tool.classList.toggle("has-files", items.length > 0);
    var sum = items.reduce(function (s, it) { return s + it.file.size; }, 0);
    $("#count").textContent = items.length + " dosya · " + FT.bytes(sum);
    cfg.onMeta && cfg.onMeta(items);
  }

  $("#go").addEventListener("click", function () {
    if (!items.length) { st.error("Önce dosya ekle."); return; }
    var opts; try { opts = cfg.options(); } catch (e) { st.error(e); return; }
    var btn = this; btn.disabled = true;
    var outs = [], fails = 0, before = 0, after = 0, todo = items.slice();
    var chain = (cfg.prepare ? cfg.prepare(opts, todo) : Promise.resolve());
    todo.forEach(function (it, i) {
      chain = chain.then(function () {
        st.set(i / todo.length, (i + 1) + " / " + todo.length + " · " + it.file.name);
        var a = it.li.querySelector(".after"); a.textContent = " → işleniyor…";
        return cfg.process(it.file, opts, it).then(function (o) {
          if (it.outUrl) URL.revokeObjectURL(it.outUrl);
          it.out = o; it.outUrl = URL.createObjectURL(o.blob);
          outs.push({ blob: o.blob, name: o.name });
          before += it.file.size; after += o.blob.size;
          var d = o.blob.size - it.file.size;
          a.innerHTML = " → <b class=\"" + (d < 0 ? "is-good" : o.neutral ? "" : "is-bad") + "\">" + FT.bytes(o.blob.size) + " (" + FT.pct(it.file.size, o.blob.size) + ")</b>" + (o.w ? " · " + o.w + "×" + o.h : "") + (o.note ? " · " + FT.esc(o.note) : "");
          var img = it.li.querySelector("img"); if (!it.thumb || o.preview) img.src = it.outUrl;
          var old = it.li.querySelector("[data-dl]"); if (old) old.remove();
          var b = document.createElement("button"); b.type = "button"; b.className = "btn btn--sm"; b.textContent = "İndir"; b.setAttribute("data-dl", "");
          b.addEventListener("click", function () { UI.download(o.blob, o.name); });
          it.li.insertBefore(b, it.li.querySelector("[data-del]"));
        }).catch(function (e) { fails++; a.innerHTML = ' → <b class="is-bad">' + FT.esc(FT.friendly(e)) + "</b>"; });
      });
    });
    chain.then(function () {
      if (!outs.length) { st.error(fails === 1 ? "Dosya işlenemedi; ayrıntı listede." : "Dosyalar işlenemedi; ayrıntı listede."); return; }
      var summary = outs.length + " dosya hazır" + (fails ? ", " + fails + " dosya atlandı" : "") + ". Toplam " + FT.bytes(before) + " → " + FT.bytes(after) + " (" + FT.pct(before, after) + ").";
      cfg.done && cfg.done(outs, before, after);
      FT.track(cfg.slug, { files: outs.length });
      if (outs.length === 1) { UI.download(outs[0].blob, outs[0].name); st.done(summary + " İndirme başladı."); return; }
      st.set(0.99, "ZIP hazırlanıyor…");
      return FT.zip(outs, cfg.zipName || "resimler.zip").then(function () { st.done(summary + " ZIP indirildi; tek tek de indirebilirsin."); });
    }).catch(function (e) { st.error(e); }).then(function () { btn.disabled = false; });
  });
  return { items: function () { return items; }, st: st };
};

/* ---------- format dönüştürücü ---------- */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var tool = document.querySelector("#tool[data-convert]");
  if (!tool) return;
  var $ = function (s) { return document.querySelector(s); };
  var conv = tool.getAttribute("data-convert"); /* png-jpg | jpg-png | webp-jpg | heic-jpg */
  var from = conv.split("-")[0];
  var TESTS = {
    png: function (f) { return FT.kindOf(f) === "png"; },
    jpg: function (f) { return FT.kindOf(f) === "jpg"; },
    webp: function (f) { return FT.kindOf(f) === "webp"; },
    heic: function (f) { return FT.isHeic(f); }
  };
  var fmtSeg = $("#fmt") ? FT.seg($("#fmt"), syncFmt) : null;
  function outFmt() { return fmtSeg ? fmtSeg.get() : conv.split("-")[1]; }
  function syncFmt() { var j = outFmt() === "jpg"; if ($("#fQ")) $("#fQ").hidden = !j; if ($("#fBg")) $("#fBg").hidden = !j; $("#go").textContent = (from === "heic" ? "HEIC" : from.toUpperCase()) + " → " + outFmt().toUpperCase() + " çevir"; }
  syncFmt();
  var q = $("#q"); if (q) q.addEventListener("input", function () { $("#qOut").textContent = "%" + q.value; });
  var bg = $("#bg"), bgTxt = $("#bgTxt");
  if (bg) { bg.addEventListener("input", function () { bgTxt.value = bg.value; }); bgTxt.addEventListener("change", function () { if (/^#[0-9a-f]{6}$/i.test(bgTxt.value)) bg.value = bgTxt.value; else bgTxt.value = bg.value; }); }

  /* HEIC: önce tarayıcının kendi çözücüsü (Safari), olmazsa heic2any */
  function heicToBlob(file, type, quality) {
    return FT.decode(file).then(function (im) { return { im: im }; }, function () {
      return FT.load("heic2any", "heic2any").then(function (h2a) {
        return h2a({ blob: file, toType: type, quality: quality }).then(function (r) { return { blob: Array.isArray(r) ? r[0] : r }; }, function (e) {
          throw new FT.Error(file.name + ": HEIC dosyası çözülemedi" + (e && e.code === 1 ? " (desteklenmeyen HEIC türü)" : "") + ". Dosya bozuk olabilir.");
        });
      });
    });
  }
  ImgBatch({
    slug: conv.replace("-", "-to-"),
    accept: { png: "image/png,.png", jpg: "image/jpeg,.jpg,.jpeg", webp: "image/webp,.webp", heic: "image/heic,image/heif,.heic,.heif" }[from],
    test: TESTS[from],
    typeMsg: "yalnız " + (from === "heic" ? "HEIC/HEIF" : from.toUpperCase()) + " dosyaları eklenebilir",
    maxMB: 100,
    zipName: conv.replace("-", "-to-") + ".zip",
    options: function () { return { fmt: outFmt(), q: q ? +q.value / 100 : 0.9, bg: bg ? bg.value : "#ffffff" }; },
    process: function (file, o) {
      var type = o.fmt === "jpg" ? "image/jpeg" : "image/png", ext = o.fmt === "jpg" ? ".jpg" : ".png";
      var name = FT.base(file.name) + ext;
      var start = from === "heic" ? heicToBlob(file, type, o.q) : FT.decode(file).then(function (im) { return { im: im }; });
      return start.then(function (r) {
        var note = from === "heic" ? function (bl) { return bl.size > file.size ? o.fmt.toUpperCase() + " dosyası HEIC'ten büyük olur; bu normal" : ""; } : function () { return ""; };
        if (r.blob) return FT.decode(r.blob).then(function (im) { var w = im.width, h = im.height; im.close(); return { blob: r.blob, name: name, w: w, h: h, preview: true, note: note(r.blob), neutral: from === "heic" }; });
        var im = r.im, c = FT.draw(im, { bg: o.fmt === "jpg" ? o.bg : null }), w = c.width, h = c.height; im.close();
        return FT.toBlob(c, type, o.q).then(function (b) { c.width = c.height = 0; return { blob: b, name: name, w: w, h: h, preview: from === "heic", note: note(b), neutral: from === "heic" || from === "jpg" }; });
      });
    }
  });
});
