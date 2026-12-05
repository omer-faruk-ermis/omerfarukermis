/* Fotoğraf birleştirme — 2-9 fotoğrafı yan yana, alt alta ya da ızgara olarak tek resimde birleştirir (canvas). Tamamen tarayıcıda. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var tool = $("#tool"), work = $("#work"), list = $("#list"), res = $("#res"), st = FT.status($("#st"));
  var items = {}, seq = 0, sortReady = false, MAX = 9, raf = 0;
  var lay = FT.seg($("#lay"), function () { opts(); draw(); }), fit = FT.seg($("#fit"), function () { draw(); });
  var ASPECT = { "1": 1, "45": 4 / 5, "43": 4 / 3, "916": 9 / 16 };

  FT.drop($("#drop"), { accept: "image/*,.heic,.heif", multiple: true, onFiles: add });

  function add(files) {
    var ok = FT.accept(files, FT.isImage, { maxMB: 60, typeMsg: "yalnız resim dosyası (JPG, PNG, WebP, HEIC) eklenebilir" });
    var room = MAX - list.children.length;
    if (ok.length > room) { st.error("En fazla " + MAX + " fotoğraf birleştirebilirsin; " + (ok.length - room) + " dosya eklenmedi."); ok = ok.slice(0, Math.max(0, room)); }
    ok.forEach(function (f) {
      var id = "p" + seq++;
      var li = FT.card({ no: 0, name: f.name, sub: FT.bytes(f.size), tools: ["del"], move: true });
      li.dataset.id = id; list.appendChild(li);
      var it = items[id] = { li: li, name: f.name };
      var p = FT.isHeic(f) ? FT.heicToJpeg(f, 0.92) : Promise.resolve(f);
      it.ready = p.then(FT.decode).then(function (im) {
        if (!items[id]) { im.close(); return; }
        it.im = im;
        var c = FT.draw(im, { w: Math.round(160 * im.width / Math.max(im.width, im.height)), h: Math.round(160 * im.height / Math.max(im.width, im.height)) });
        var pv = li.querySelector(".ft-pv"); pv.innerHTML = ""; pv.appendChild(c);
        li.querySelector(".ft-sub").textContent = im.width + "×" + im.height;
        draw();
      }).catch(function (e) {
        if (!items[id]) return;
        it.bad = true; li.querySelector(".ft-sub").textContent = "açılamadı";
        st.error(e);
      });
    });
    refresh();
    if (ok.length && !sortReady) { sortReady = true; FT.sortable(list, function () { FT.renumber(list); draw(); }); }
  }
  function order() { return Array.prototype.map.call(list.children, function (li) { return items[li.dataset.id]; }).filter(function (it) { return it && it.im && !it.bad; }); }
  function refresh() {
    var n = list.children.length;
    work.hidden = n === 0; tool.classList.toggle("has-files", n > 0);
    $("#count").textContent = n + " / " + MAX + " fotoğraf";
    FT.renumber(list); opts(); res.hidden = true;
    if (n === 1) st.set(null, "Birleştirmek için en az bir fotoğraf daha ekle."); else if (n > 1) st.reset();
    draw();
  }
  function opts() { var g = lay.get() === "grid"; $("#colsF").hidden = !g; $("#aspF").hidden = !g; $("#fitF").hidden = !g; }

  list.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]"); if (!b) return;
    var li = b.closest(".ft-th"), id = li.dataset.id;
    if (b.dataset.act === "del") { if (items[id] && items[id].im) items[id].im.close(); delete items[id]; li.remove(); refresh(); }
    else { FT.moveItem(li, b.dataset.act === "left" ? -1 : 1); FT.renumber(list); draw(); }
  });
  $("#clear").addEventListener("click", function () { Object.keys(items).forEach(function (k) { if (items[k].im) items[k].im.close(); }); items = {}; list.innerHTML = ""; refresh(); st.reset(); });
  ["#cols", "#asp", "#gap", "#pad", "#bg", "#rad"].forEach(function (s) { $(s).addEventListener("input", function () { syncOut(); draw(); }); $(s).addEventListener("change", draw); });
  $("#bgHex").addEventListener("change", function () { var v = this.value.trim(); if (/^#?[0-9a-f]{6}$/i.test(v)) { $("#bg").value = v[0] === "#" ? v : "#" + v; draw(); } });
  function syncOut() { $("#gapO").textContent = $("#gap").value + " px"; $("#padO").textContent = $("#pad").value + " px"; $("#radO").textContent = $("#rad").value + " px"; $("#bgHex").value = $("#bg").value; }
  syncOut();

  /* düzeni hesapla: her fotoğraf için {x,y,w,h} kutusu; W genişliğinde, değerler 1080 px'e göre ölçeklenir */
  function layout(arr, W) {
    var k = W / 1080, g = +$("#gap").value * k, b = +$("#pad").value * k, n = arr.length, boxes = [], H;
    var L = lay.get();
    if (L === "row") {
      var sum = arr.reduce(function (s, it) { return s + it.im.width / it.im.height; }, 0);
      var h = (W - 2 * b - g * (n - 1)) / sum, x = b;
      arr.forEach(function (it) { var w = h * it.im.width / it.im.height; boxes.push({ x: x, y: b, w: w, h: h }); x += w + g; });
      H = h + 2 * b;
    } else if (L === "col") {
      var y = b, cw = W - 2 * b;
      arr.forEach(function (it) { var hh = cw * it.im.height / it.im.width; boxes.push({ x: b, y: y, w: cw, h: hh }); y += hh + g; });
      H = y - g + b;
    } else {
      var c = +$("#cols").value || Math.ceil(Math.sqrt(n)); c = Math.min(c, n);
      var r = Math.ceil(n / c), cw2 = (W - 2 * b - g * (c - 1)) / c, ch = cw2 / ASPECT[$("#asp").value];
      arr.forEach(function (it, i) {
        var row = Math.floor(i / c), col = i % c, inRow = row === r - 1 ? n - row * c : c;
        var off = (c - inRow) * (cw2 + g) / 2;
        boxes.push({ x: b + off + col * (cw2 + g), y: b + row * (ch + g), w: cw2, h: ch, cell: true });
      });
      H = 2 * b + r * ch + g * (r - 1);
    }
    return { W: W, H: Math.max(1, H), boxes: boxes };
  }
  function rr(x, X, Y, w, h, r) { r = Math.min(r, w / 2, h / 2); x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
  function render(W, transparent) {
    var arr = order(); if (arr.length < 1) return null;
    var Lo = layout(arr, W), s = FT.safeSize(Lo.W, Lo.H);
    if (s.scaled) Lo = layout(arr, W * s.w / Lo.W);
    var cv = document.createElement("canvas"); cv.width = Math.round(Lo.W); cv.height = Math.round(Lo.H);
    var x = cv.getContext("2d"), k = Lo.W / 1080, rad = +$("#rad").value * k;
    if (!transparent) { x.fillStyle = $("#bg").value; x.fillRect(0, 0, cv.width, cv.height); }
    x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high";
    var cover = fit.get() === "cover";
    arr.forEach(function (it, i) {
      var bx = Lo.boxes[i], iw = it.im.width, ih = it.im.height, sx = 0, sy = 0, sw = iw, sh = ih, dx = bx.x, dy = bx.y, dw = bx.w, dh = bx.h;
      if (bx.cell) {
        var kk = (cover ? Math.max : Math.min)(bx.w / iw, bx.h / ih);
        if (cover) { sw = bx.w / kk; sh = bx.h / kk; sx = (iw - sw) / 2; sy = (ih - sh) / 2; }
        else { dw = iw * kk; dh = ih * kk; dx = bx.x + (bx.w - dw) / 2; dy = bx.y + (bx.h - dh) / 2; }
      }
      x.save();
      if (rad > 0) { rr(x, dx, dy, dw, dh, rad); x.clip(); }
      x.drawImage(it.im.src, sx, sy, sw, sh, dx, dy, dw, dh);
      x.restore();
    });
    return cv;
  }
  function draw() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function () {
      var box = $("#pv"), c = render(900);
      box.innerHTML = "";
      if (!c) { box.innerHTML = '<span class="hint">Önizleme fotoğraflar açılınca görünür.</span>'; $("#dim").textContent = ""; return; }
      c.setAttribute("role", "img"); c.setAttribute("aria-label", "Birleştirilmiş fotoğraf önizlemesi");
      box.appendChild(c);
      var W = +$("#w").value, s = layout(order(), W);
      $("#dim").textContent = Math.round(s.W) + " × " + Math.round(s.H) + " px";
      res.hidden = true;
    });
  }
  $("#w").addEventListener("change", draw);
  $("#fmt").addEventListener("change", function () { res.hidden = true; });

  $("#go").addEventListener("click", function () {
    var btn = this, pend = Object.keys(items).map(function (k) { return items[k].ready; });
    btn.disabled = true; st.set(null, "Fotoğraflar hazırlanıyor…");
    Promise.all(pend).then(function () {
      var arr = order();
      if (arr.length < 2) throw new FT.Error("Birleştirmek için en az 2 fotoğraf ekle.");
      var type = $("#fmt").value, c = render(+$("#w").value, false);
      return FT.toBlob(c, type, 0.92).then(function (blob) {
        var ext = type === "image/png" ? "png" : "jpg", name = "birlesik-" + arr.length + "-foto." + ext, w = c.width, h = c.height;
        c.width = c.height = 0;
        UI.download(blob, name);
        st.done("Birleşik fotoğraf hazır: " + w + "×" + h + " px, " + FT.bytes(blob.size) + ". İndirme başladı.");
        res.hidden = false;
        res.innerHTML = '<div class="stat-grid"><div class="stat"><b>' + arr.length + '</b><span>fotoğraf</span></div><div class="stat"><b>' + w + "×" + h + '</b><span>piksel</span></div><div class="stat"><b>' + FT.bytes(blob.size) + '</b><span>' + ext.toUpperCase() + '</span></div></div><div class="row"><button type="button" class="btn btn--primary" id="again">' + FT.ICON.dl + ' Tekrar indir</button><a class="btn btn--ghost" href="/resim-kucultme/">KB olarak küçült</a></div>';
        $("#again").addEventListener("click", function () { UI.download(blob, name); });
        FT.track("fotograf-birlestirme", { n: arr.length, layout: lay.get() });
      });
    }).catch(function (e) { st.error(e); }).then(function () { btn.disabled = false; });
  });
});
