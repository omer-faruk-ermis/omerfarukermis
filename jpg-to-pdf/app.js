/* JPG to PDF — resimleri tarayıcıda tek PDF'ye çevirir (pdf-lib). */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var tool = $("#tool"), work = $("#work"), list = $("#list"), res = $("#res");
  var st = FT.status($("#st")), ori = FT.seg($("#ori"));
  var items = {}, seq = 0, sortReady = false;
  var PAGE = { a4: [595.28, 841.89], letter: [612, 792] };
  var Q = { high: { q: 0.9, max: 3200 }, mid: { q: 0.8, max: 2200 }, low: { q: 0.62, max: 1600 } };

  FT.drop($("#drop"), { accept: "image/jpeg,image/png,image/webp,image/heic,image/heif,.jpg,.jpeg,.png,.webp,.heic,.heif", multiple: true, onFiles: add });

  function names(a) { return a.length === 1 ? FT.esc(a[0].name) : a.length + " dosya"; }
  function add(files) {
    var pdfs = files.filter(FT.isPdf);
    var other = files.filter(function (f) { return !FT.isPdf(f) && !/^(jpg|png|webp|heic)$/.test(FT.kindOf(f)); });
    var okFiles = FT.accept(files.filter(function (f) { return /^(jpg|png|webp|heic)$/.test(FT.kindOf(f)); }), function () { return true; }, { maxMB: 80 });
    var msg = [];
    if (pdfs.length) msg.push(names(pdfs) + ' eklenmedi: PDF bir resim değil. PDF dosyalarını tek dosyada toplamak için <a href="/pdf-birlestirme/">PDF birleştirme</a> aracını kullan.');
    if (other.length) msg.push(names(other) + " eklenmedi: yalnız JPG, PNG, WebP ve iPhone HEIC resimler eklenebilir.");
    okFiles.forEach(function (f) {
      var id = "i" + seq++;
      items[id] = { file: f, rot: 0 };
      var li = FT.card({ no: 0, name: f.name, sub: FT.bytes(f.size), tools: ["rot", "del"], move: true });
      li.dataset.id = id; items[id].li = li;
      list.appendChild(li);
      if (FT.isHeic(f)) {
        li.querySelector(".ft-sub").textContent = "HEIC → JPG çevriliyor…";
        items[id].pending = FT.heicToJpeg(f, 0.92).then(function (blob) {
          if (!items[id]) return;
          var jf = new File([blob], FT.base(f.name) + ".jpg", { type: "image/jpeg" });
          items[id].file = jf; show(id);
        }).catch(function (e) {
          if (!items[id]) return;
          items[id].bad = true; li.querySelector(".ft-sub").textContent = "çevrilemedi, eklenmeyecek";
          li.querySelector(".ft-pv").innerHTML = '<span class="mono" style="font-size:11px;color:var(--danger)">HEIC</span>';
          st.html(FT.esc(FT.friendly(e)) + ' Dosyayı önce <a href="/heic-to-jpg/">HEIC to JPG</a> aracıyla çevirmeyi dene.', "error");
        });
      } else show(id);
    });
    refresh();
    if (okFiles.length && !sortReady) { sortReady = true; FT.sortable(list, function () { FT.renumber(list); }); }
    if (okFiles.length) res.hidden = true;
    if (msg.length) st.html(msg.join(" "), "error"); else if (okFiles.length) st.reset();
  }
  /* kartın önizlemesini ve boyut bilgisini doldur */
  function show(id) {
    var it = items[id], f = it.file, li = it.li;
    it.url = URL.createObjectURL(f);
    var img = new Image(); img.alt = f.name; img.decoding = "async";
    img.onload = function () { it.w = img.naturalWidth; it.h = img.naturalHeight; li.querySelector(".ft-sub").textContent = img.naturalWidth + "×" + img.naturalHeight + " · " + FT.bytes(f.size); };
    img.onerror = function () { li.querySelector(".ft-sub").textContent = "açılamadı"; it.bad = true; };
    img.src = it.url;
    var pv = li.querySelector(".ft-pv"); pv.innerHTML = ""; pv.appendChild(img);
    if (it.rot) img.style.transform = "rotate(" + it.rot + "deg)" + (it.rot % 180 ? " scale(.75)" : "");
    refresh();
  }
  function refresh() {
    var n = list.children.length;
    work.hidden = n === 0; tool.classList.toggle("has-files", n > 0);
    $("#count").textContent = n + " resim · " + FT.bytes(order().reduce(function (s, id) { return s + items[id].file.size; }, 0));
    FT.renumber(list);
  }
  function order() { return Array.prototype.map.call(list.children, function (li) { return li.dataset.id; }); }

  list.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]"); if (!b) return;
    var li = b.closest(".ft-th"), it = items[li.dataset.id], act = b.dataset.act;
    if (act === "del") { if (it.url) URL.revokeObjectURL(it.url); delete items[li.dataset.id]; li.remove(); refresh(); }
    else if (act === "rot") { it.rot = (it.rot + 90) % 360; var im = li.querySelector(".ft-pv img"); if (im) im.style.transform = "rotate(" + it.rot + "deg)" + (it.rot % 180 ? " scale(.75)" : ""); }
    else { FT.moveItem(li, act === "left" ? -1 : 1); FT.renumber(list); }
  });
  $("#clear").addEventListener("click", function () { order().forEach(function (id) { if (items[id].url) URL.revokeObjectURL(items[id].url); delete items[id]; }); list.innerHTML = ""; refresh(); res.hidden = true; st.reset(); });
  $("#sortName").addEventListener("click", function () {
    var coll = new Intl.Collator("tr", { numeric: true, sensitivity: "base" });
    Array.prototype.slice.call(list.children).sort(function (a, b) { return coll.compare(items[a.dataset.id].file.name, items[b.dataset.id].file.name); }).forEach(function (li) { list.appendChild(li); });
    FT.renumber(list);
  });

  /* tek resmi PDF'ye göm: gerekirse yeniden çiz (döndürme, EXIF, WebP, kalite) */
  function embed(pdf, it, qual) {
    var f = it.file, kind = FT.kindOf(f);
    return FT.buf(f).then(function (ab) {
      var u8 = new Uint8Array(ab);
      var raw = qual === "orig" && it.rot === 0 && (kind === "png" || (kind === "jpg" && FT.jpegOrientation(u8) === 1));
      if (raw) return kind === "png" ? pdf.embedPng(u8) : pdf.embedJpg(u8);
      return FT.decode(f).then(function (im) {
        var cfg = Q[qual] || { q: 0.95, max: 99999 };
        var k = Math.min(1, cfg.max / Math.max(im.width, im.height));
        var rot = it.rot % 180 !== 0;
        var w = Math.round(im.width * k), h = Math.round(im.height * k);
        var c = FT.draw(im, { w: rot ? h : w, h: rot ? w : h, rotate: it.rot, fit: "stretch", bg: kind === "png" && qual === "orig" ? null : "#ffffff" });
        im.close();
        var png = kind === "png" && qual === "orig";
        return FT.toBlob(c, png ? "image/png" : "image/jpeg", cfg.q).then(FT.buf).then(function (b) {
          c.width = c.height = 0;
          return png ? pdf.embedPng(b) : pdf.embedJpg(b);
        });
      });
    });
  }

  $("#go").addEventListener("click", function () {
    var btn = this, wait = order().map(function (id) { return items[id].pending; }).filter(Boolean);
    if (wait.length) { btn.disabled = true; st.set(null, "HEIC fotoğraflar çevriliyor…"); Promise.all(wait).then(function () { btn.disabled = false; order().forEach(function (id) { items[id].pending = null; }); btn.click(); }); return; }
    var ids = order().filter(function (id) { return !items[id].bad; });
    if (!ids.length) { st.error("Önce en az bir resim ekle."); return; }
    btn.disabled = true; res.hidden = true;
    var size = $("#size").value, mm = +$("#margin").value, qual = $("#quality").value, o = ori.get();
    var m = mm * 72 / 25.4;
    st.set(0, "Hazırlanıyor…");
    var pdf, PDFLib;
    FT.pdflib().then(function (L) { PDFLib = L; return L.PDFDocument.create(); }).then(function (d) {
      pdf = d; pdf.setTitle(ids.length === 1 ? FT.base(items[ids[0]].file.name) : "Resimler"); pdf.setCreator("omerfarukermis.com JPG to PDF"); pdf.setProducer("pdf-lib (tarayıcıda)");
      var chain = Promise.resolve();
      ids.forEach(function (id, i) {
        chain = chain.then(function () {
          st.set(i / ids.length, (i + 1) + " / " + ids.length + " resim işleniyor…");
          return embed(pdf, items[id], qual).then(function (img) {
            var iw = img.width, ih = img.height, pw, ph;
            if (size === "fit") { pw = Math.min(14400, iw * 0.75 + 2 * m); ph = Math.min(14400, ih * 0.75 + 2 * m); }
            else {
              var p = PAGE[size], land = o === "l" || (o === "auto" && iw > ih);
              pw = land ? p[1] : p[0]; ph = land ? p[0] : p[1];
            }
            var aw = pw - 2 * m, ah = ph - 2 * m, k = Math.min(aw / iw, ah / ih);
            var dw = iw * k, dh = ih * k;
            pdf.addPage([pw, ph]).drawImage(img, { x: (pw - dw) / 2, y: (ph - dh) / 2, width: dw, height: dh });
          });
        });
      });
      return chain;
    }).then(function () {
      st.set(0.98, "PDF kaydediliyor…");
      return pdf.save();
    }).then(function (bytes) {
      var blob = new Blob([bytes], { type: "application/pdf" });
      var name = FT.base(items[ids[0]].file.name) + (ids.length > 1 ? "-" + ids.length + "-sayfa" : "") + ".pdf";
      UI.download(blob, name);
      st.done("PDF hazır: " + ids.length + " sayfa, " + FT.bytes(blob.size) + ". İndirme başladı.");
      res.hidden = false;
      res.innerHTML = '<div class="stat-grid"><div class="stat"><b>' + ids.length + '</b><span>sayfa</span></div><div class="stat"><b>' + FT.bytes(blob.size) + '</b><span>PDF boyutu</span></div></div><div class="row"><button type="button" class="btn btn--primary" id="again">' + FT.ICON.dl + ' Tekrar indir</button><a class="btn btn--ghost" href="/pdf-sikistirma/">Daha da küçült</a></div>';
      $("#again").addEventListener("click", function () { UI.download(blob, name); });
      FT.track("jpg-to-pdf", { pages: ids.length, quality: qual });
    }).catch(function (e) { st.error(e); }).then(function () { btn.disabled = false; });
  });
});
