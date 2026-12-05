/* PDF ve görsel araçları için ortak yardımcılar. core.js'ten sonra (defer) yüklenir.
   Tüm işlemler tarayıcıda yapılır; hiçbir dosya sunucuya gönderilmez.
   window.FT */
(function () {
  "use strict";
  var LIB = {
    pdfjs: "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",
    pdfjsWorker: "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js",
    pdflib: "https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js",
    jszip: "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js",
    sortable: "https://cdnjs.cloudflare.com/ajax/libs/Sortable/1.15.6/Sortable.min.js",
    heic2any: "https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js",
    qrcode: "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js"
  };
  var doc = document;
  var MAX_SIDE = 16384, MAX_AREA = 50e6; /* tarayıcı canvas sınırlarının güvenli altı */

  function load(name, globalName) {
    return UI.load(LIB[name]).then(function () {
      var g = window[globalName];
      if (!g) throw new FTError("Gerekli kütüphane yüklenemedi. İnternet bağlantını kontrol edip sayfayı yenile.");
      return g;
    }, function () {
      throw new FTError("Araç bileşeni indirilemedi. İnternet bağlantını kontrol edip tekrar dene (dosyan yine de cihazından çıkmaz).");
    });
  }
  function FTError(msg) { this.message = msg; this.friendly = true; }
  FTError.prototype = Object.create(Error.prototype);

  /* Kütüphane hatalarını anlaşılır Türkçeye çevir */
  function friendly(e) {
    if (!e) return "Bilinmeyen bir hata oluştu.";
    if (e.friendly) return e.message;
    var n = (e.name || "") + " " + (e.message || String(e));
    if (/Password|Encrypted|encrypt/i.test(n)) return "Bu PDF şifre korumalı. Şifresini kaldırıp tekrar dene.";
    if (/InvalidPDF|Invalid PDF|Failed to parse|No PDF header|parse PDF/i.test(n)) return "Dosya okunamadı. Bozuk olabilir ya da gerçek bir PDF değil.";
    if (/MissingPDF/i.test(n)) return "Dosya boş görünüyor.";
    if (/RangeError|allocation|memory|Array buffer/i.test(n)) return "Dosya bu cihazın belleği için çok büyük. Daha az sayfa ya da daha düşük çözünürlükle dene.";
    if (/decode|source image|InvalidStateError|EncodingError/i.test(n)) return "Görsel açılamadı. Dosya bozuk ya da tarayıcının desteklemediği bir formatta.";
    return "İşlem tamamlanamadı: " + (e.message || e);
  }

  /* ---------- dosya yardımcıları ---------- */
  function ext(name) { var m = /\.([a-z0-9]+)$/i.exec(name || ""); return m ? m[1].toLowerCase() : ""; }
  function base(name) { return String(name || "dosya").replace(/\.[^.]+$/, "").replace(/[\\/:*?"<>|]+/g, "-").slice(0, 80) || "dosya"; }
  function isPdf(f) { return f.type === "application/pdf" || ext(f.name) === "pdf"; }
  function isHeic(f) { return /hei[cf]/i.test(f.type) || /^(heic|heif)$/.test(ext(f.name)); }
  function isImage(f) { return /^image\//.test(f.type) || /^(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/.test(ext(f.name)); }
  function kindOf(f) {
    var e = ext(f.name), t = f.type;
    if (/jpe?g/.test(t) || e === "jpg" || e === "jpeg") return "jpg";
    if (/png/.test(t) || e === "png") return "png";
    if (/webp/.test(t) || e === "webp") return "webp";
    if (isHeic(f)) return "heic";
    if (/gif/.test(t) || e === "gif") return "gif";
    if (/bmp/.test(t) || e === "bmp") return "bmp";
    if (/avif/.test(t) || e === "avif") return "avif";
    if (isPdf(f)) return "pdf";
    return e || "?";
  }
  /* Dosyaları türe ve boyuta göre süz, reddedilenleri kullanıcıya söyle */
  function accept(files, test, opts) {
    opts = opts || {};
    var ok = [], bad = [], big = [], maxMB = opts.maxMB || 300;
    files.forEach(function (f) {
      if (!test(f)) bad.push(f.name);
      else if (f.size > maxMB * 1048576) big.push(f.name);
      else if (f.size === 0) bad.push(f.name);
      else ok.push(f);
    });
    var msgs = [];
    if (bad.length) msgs.push((bad.length === 1 ? bad[0] : bad.length + " dosya") + " eklenmedi: " + (opts.typeMsg || "bu dosya türü desteklenmiyor") + ".");
    if (big.length) msgs.push((big.length === 1 ? big[0] : big.length + " dosya") + " " + maxMB + " MB sınırını aşıyor; tarayıcı belleği yetmeyebilir.");
    if (msgs.length) { UI.toast(msgs.join(" "), 4200); if (lastStatus) lastStatus.error(msgs.join(" ")); }
    return ok;
  }
  function buf(file) { return file.arrayBuffer ? file.arrayBuffer() : new Response(file).arrayBuffer(); }

  /* ---------- görsel ---------- */
  /* Dosyayı çiz-hazır nesneye çevirir (EXIF yönü uygulanmış). {src, width, height, close()} */
  function decode(file) {
    var fail = function () { throw new FTError(file.name + " açılamadı. Dosya bozuk ya da bu tarayıcı " + kindOf(file).toUpperCase() + " formatını açamıyor."); };
    if (window.createImageBitmap) {
      return createImageBitmap(file, { imageOrientation: "from-image" }).then(function (b) {
        return { src: b, width: b.width, height: b.height, close: function () { try { b.close(); } catch (e) {} } };
      }).catch(function () { return viaImg(file).catch(fail); });
    }
    return viaImg(file).catch(fail);
  }
  function viaImg(file) {
    return new Promise(function (res, rej) {
      var url = URL.createObjectURL(file), img = new Image();
      img.decoding = "async";
      img.onload = function () { res({ src: img, width: img.naturalWidth, height: img.naturalHeight, close: function () { URL.revokeObjectURL(url); } }); };
      img.onerror = function () { URL.revokeObjectURL(url); rej(new Error("decode")); };
      img.src = url;
    });
  }
  /* Canvas sınırına göre güvenli boyut */
  function safeSize(w, h) {
    var k = Math.min(1, MAX_SIDE / Math.max(w, h), Math.sqrt(MAX_AREA / (w * h)));
    return { w: Math.max(1, Math.round(w * k)), h: Math.max(1, Math.round(h * k)), scaled: k < 1 };
  }
  /* Görseli hedef boyuta yüksek kalitede çiz. opts: {w,h,bg,rotate(0/90/180/270),fit:"stretch"|"cover"|"contain"} */
  function draw(im, opts) {
    opts = opts || {};
    var rot = ((opts.rotate || 0) % 360 + 360) % 360, swap = rot === 90 || rot === 270;
    var sw = im.width, sh = im.height;
    var ow = opts.w || (swap ? sh : sw), oh = opts.h || (swap ? sw : sh);
    var s = safeSize(ow, oh); ow = s.w; oh = s.h;
    var c = doc.createElement("canvas"); c.width = ow; c.height = oh;
    var x = c.getContext("2d");
    if (opts.bg) { x.fillStyle = opts.bg; x.fillRect(0, 0, ow, oh); }
    x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high";
    /* çok büyük küçültmelerde ara adımlar daha keskin sonuç verir */
    var src = im.src, cw = swap ? oh : ow, ch = swap ? ow : oh;
    var tw = cw, th = ch, dx = 0, dy = 0;
    if (opts.fit === "contain" || opts.fit === "cover") {
      var k = (opts.fit === "contain" ? Math.min : Math.max)(cw / sw, ch / sh);
      tw = sw * k; th = sh * k; dx = (cw - tw) / 2; dy = (ch - th) / 2;
    }
    var curW = sw, curH = sh;
    while (curW / 2 > tw * 1.05 && curH / 2 > th * 1.05 && curW > 2048) {
      var t = doc.createElement("canvas"); t.width = Math.round(curW / 2); t.height = Math.round(curH / 2);
      var tx = t.getContext("2d"); tx.imageSmoothingQuality = "high"; tx.drawImage(src, 0, 0, t.width, t.height);
      src = t; curW = t.width; curH = t.height;
    }
    x.save();
    x.translate(ow / 2, oh / 2); x.rotate(rot * Math.PI / 180); x.translate(-cw / 2, -ch / 2);
    x.drawImage(src, 0, 0, curW, curH, dx, dy, tw, th);
    x.restore();
    return c;
  }
  function toBlob(canvas, type, q) {
    return new Promise(function (res, rej) {
      if (canvas.toBlob) canvas.toBlob(function (b) { b ? res(b) : rej(new FTError("Görsel kodlanamadı. Çözünürlüğü düşürüp tekrar dene.")); }, type, q);
      else {
        try { fetch(canvas.toDataURL(type, q)).then(function (r) { return r.blob(); }).then(res, rej); } catch (e) { rej(e); }
      }
    });
  }
  function hasAlpha(canvas) {
    try {
      var w = canvas.width, h = canvas.height, step = Math.max(1, Math.floor(Math.sqrt(w * h / 40000)));
      var d = canvas.getContext("2d").getImageData(0, 0, w, h).data;
      for (var y = 0; y < h; y += step) for (var x = 0; x < w; x += step) if (d[(y * w + x) * 4 + 3] < 250) return true;
    } catch (e) {}
    return false;
  }

  /* ---------- PDF ---------- */
  /* tek, paylaşılan pdf.js worker: sayfa açıkken bir kez kurulur, internet kesilse de çalışmaya devam eder */
  var sharedWorker = null;
  function pdfWorker(lib) { if (!sharedWorker) { try { sharedWorker = new lib.PDFWorker({ name: "ft" }); } catch (e) { sharedWorker = null; } } return sharedWorker || undefined; }
  /* şifre sorma: tarayıcı prompt'u yerine panel içinde form (uygulama içi tarayıcılar prompt'u engelleyebiliyor) */
  function askPassword(name, wrong) {
    return new Promise(function (res) {
      var host = doc.querySelector("#st");
      if (!host) { res(window.prompt((wrong ? "Şifre yanlış. " : "") + (name || "Bu PDF") + " şifreli. Şifreyi yaz:")); return; }
      var old = doc.querySelector(".ft-pass"); if (old) old.remove();
      var f = doc.createElement("form"); f.className = "ft-pass";
      f.innerHTML = '<label for="ftPass">' + (wrong ? "<b>Şifre yanlış.</b> " : "") + esc(name || "Bu PDF") + ' şifreli. Şifreyi yaz (şifre de cihazından çıkmaz):</label>' +
        '<div class="row"><input class="input" type="password" id="ftPass" autocomplete="off"><button class="btn btn--primary" type="submit">Aç</button><button class="btn btn--ghost" type="button" data-x>Vazgeç</button></div>';
      host.parentNode.insertBefore(f, host);
      var inp = f.querySelector("input"); setTimeout(function () { inp.focus(); }, 30);
      f.addEventListener("submit", function (e) { e.preventDefault(); f.remove(); res(inp.value); });
      f.querySelector("[data-x]").addEventListener("click", function () { f.remove(); res(null); });
    });
  }
  function pdfjs() {
    return load("pdfjs", "pdfjsLib").then(function (lib) {
      lib.GlobalWorkerOptions.workerSrc = LIB.pdfjsWorker;
      return lib;
    });
  }
  /* pdf.js ile aç; şifreliyse kullanıcıdan şifre iste */
  function openPdf(data, name) {
    return pdfjs().then(function (lib) {
      var u8 = data instanceof Uint8Array ? data : new Uint8Array(data);
      var task = lib.getDocument({ data: u8.slice(), isEvalSupported: false, worker: pdfWorker(lib) });
      var asked = 0;
      task.onPassword = function (update, reason) {
        asked++;
        if (asked > 6) { task.destroy(); return; }
        askPassword(name, reason === 2).then(function (p) { if (p === null) task.destroy(); else update(p); });
      };
      return task.promise.catch(function (e) {
        if (/Password/i.test(e && e.name) || asked) throw new FTError((name ? name + ": " : "") + "PDF şifresi girilmediği için açılamadı.");
        throw new FTError((name ? name + ": " : "") + friendly(e));
      });
    });
  }
  function pdflib() { return load("pdflib", "PDFLib"); }
  /* pdf-lib ile düzenleme için yükle; şifreli dosyaları anlaşılır şekilde reddet */
  function loadPdfDoc(data, name) {
    return pdflib().then(function (L) {
      return L.PDFDocument.load(data, { updateMetadata: false }).catch(function (e) {
        var n = (e && (e.name + " " + e.message)) || "";
        if (/encrypt/i.test(n)) throw new FTError((name ? name + ": " : "") + "Bu PDF şifre korumalı ya da düzenlemeye kilitli. Önce korumayı kaldırıp tekrar dene.");
        throw new FTError((name ? name + ": " : "") + friendly(e));
      });
    });
  }
  /* pdf.js sayfasını verilen genişlikte canvas'a çiz */
  function renderPage(page, opts) {
    opts = opts || {};
    var vp0 = page.getViewport({ scale: 1, rotation: (page.rotate + (opts.rotate || 0)) % 360 });
    var scale = opts.scale || (opts.width ? opts.width / vp0.width : 1);
    var s = safeSize(vp0.width * scale, vp0.height * scale);
    if (s.scaled) scale = s.w / vp0.width;
    var vp = page.getViewport({ scale: scale, rotation: (page.rotate + (opts.rotate || 0)) % 360 });
    var c = doc.createElement("canvas");
    c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
    var ctx = c.getContext("2d", { alpha: false });
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height);
    return page.render({ canvasContext: ctx, viewport: vp }).promise.then(function () { c._scaled = s.scaled; return c; });
  }
  /* Sayfa küçük resimlerini görünür oldukça sırayla çiz */
  function thumbQueue(pdf, width) {
    var q = [], busy = false, dpr = Math.min(2, window.devicePixelRatio || 1);
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); q.push(e.target); pump(); } });
    }, { rootMargin: "200px" }) : null;
    function pump() {
      if (busy || !q.length) return;
      busy = true;
      var el = q.shift(), n = +el.getAttribute("data-page");
      pdf.getPage(n).then(function (p) { return renderPage(p, { width: (width || 160) * dpr }); }).then(function (c) {
        var pv = el.querySelector(".ft-pv"); pv.innerHTML = ""; pv.appendChild(c);
        c.setAttribute("role", "img"); c.setAttribute("aria-label", "Sayfa " + n + " önizlemesi");
      }).catch(function () {
        var pv = el.querySelector(".ft-pv"); pv.innerHTML = '<span class="muted mono" style="font-size:11px">önizleme yok</span>';
      }).then(function () { busy = false; pump(); });
    }
    return { add: function (el) { if (io) io.observe(el); else { q.push(el); pump(); } }, stop: function () { q = []; if (io) io.disconnect(); } };
  }
  /* "1-3, 5, 8-" -> [{from:1,to:3},{from:5,to:5},{from:8,to:max}] */
  function parseRanges(str, max) {
    var out = [], parts = String(str || "").replace(/[–—]/g, "-").replace(/\s+/g, "").split(/[,;]+/).filter(Boolean);
    if (!parts.length) throw new FTError("Sayfa aralığı yaz. Örnek: 1-3, 5, 8-");
    parts.forEach(function (p) {
      var m = /^(\d*)-(\d*)$/.exec(p), a, b;
      if (m) { a = m[1] ? +m[1] : 1; b = m[2] ? +m[2] : max; }
      else if (/^\d+$/.test(p)) { a = b = +p; }
      else throw new FTError("“" + p + "” anlaşılamadı. Örnek biçim: 1-3, 5, 8-");
      if (a < 1 || b < 1 || a > max || b > max) throw new FTError("“" + p + "” geçersiz: bu PDF " + max + " sayfa.");
      if (a > b) { var t = a; a = b; b = t; }
      out.push({ from: a, to: b });
    });
    return out;
  }
  function rangeList(r) { var a = []; for (var i = r.from; i <= r.to; i++) a.push(i); return a; }

  /* ---------- ZIP ---------- */
  function zip(items, zipName, onProgress) {
    return load("jszip", "JSZip").then(function (JSZip) {
      var z = new JSZip(), used = {};
      items.forEach(function (it) {
        var n = it.name, i = 2;
        while (used[n]) { n = it.name.replace(/(\.[^.]+)?$/, "-" + i++ + "$1"); }
        used[n] = 1; z.file(n, it.blob);
      });
      return z.generateAsync({ type: "blob", compression: "STORE" }, function (m) { onProgress && onProgress(m.percent / 100); });
    }).then(function (blob) { UI.download(blob, zipName); return blob; });
  }

  /* ---------- arayüz parçaları ---------- */
  var lastStatus = null;
  /* mobil eylem çubuğundaki kısa durum satırı */
  function mini(text, kind) {
    var m = doc.querySelector(".ft-actionbar [data-mini]"); if (!m) return;
    if (text == null) { var c = doc.querySelector("#count") || doc.querySelector("#fmeta"); text = c ? c.textContent : ""; kind = ""; }
    m.textContent = text; m.className = "ft-mini" + (kind ? " is-" + kind : "");
  }
  function status(el) {
    el.classList.add("ft-status"); el.setAttribute("aria-live", "polite");
    el.innerHTML = '<p class="ft-msg"></p><div class="progress" hidden><i></i></div>';
    var msg = el.querySelector(".ft-msg"), bar = el.querySelector(".progress"), fill = bar.querySelector("i");
    el.hidden = true;
    var api = {
      set: function (p, text) {
        el.hidden = false; el.classList.remove("is-error", "is-done");
        if (text != null) { msg.textContent = text; mini(text); }
        if (p == null) bar.hidden = true; else { bar.hidden = false; fill.style.setProperty("--p", Math.round(Math.max(0, Math.min(1, p)) * 100) + "%"); }
      },
      done: function (text) { el.hidden = false; bar.hidden = true; el.classList.remove("is-error"); el.classList.add("is-done"); msg.textContent = text; mini(text, "done"); },
      error: function (e) { el.hidden = false; bar.hidden = true; el.classList.remove("is-done"); el.classList.add("is-error"); msg.textContent = typeof e === "string" ? e : friendly(e); mini(msg.textContent, "error"); if (window.console) console.warn(e); },
      /* bağlantı içeren mesaj (yalnız kendi sabit metinlerimiz için) */
      html: function (h, kind) { el.hidden = false; bar.hidden = true; el.classList.remove("is-done", "is-error"); if (kind) el.classList.add("is-" + kind); msg.innerHTML = h; mini(msg.textContent, kind); },
      reset: function () { el.hidden = true; el.classList.remove("is-error", "is-done"); msg.textContent = ""; mini(null); }
    };
    lastStatus = api;
    return api;
  }
  var ICON = {
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    rot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M20 11a8 8 0 1 1-2.3-5.7L20 8"/><path d="M20 3v5h-5"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 20h14"/></svg>'
  };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  /* Sıralanabilir liste: SortableJS (dokunmatik destekli) + klavye için ‹ › düğmeleri */
  function sortable(listEl, onEnd) {
    return load("sortable", "Sortable").then(function (S) {
      return S.create(listEl, { animation: 160, ghostClass: "is-drag", handle: ".ft-pv", delay: 120, delayOnTouchOnly: true, onEnd: onEnd });
    }).catch(function () { /* sıralama düğmeleri yine çalışır */ });
  }
  /* Türkçe ondalıklı boyut: 2,66 MB */
  function bytes(b) {
    if (!isFinite(b)) return "—";
    var u = ["B", "KB", "MB", "GB"], i = 0;
    while (b >= 1024 && i < u.length - 1) { b /= 1024; i++; }
    return (i ? new Intl.NumberFormat("tr-TR", { maximumFractionDigits: b < 10 ? 2 : 1 }).format(b) : b) + " " + u[i];
  }
  /* HEIC -> JPEG Blob: önce tarayıcının çözücüsü (Safari), olmazsa heic2any (tembel yüklenir) */
  function heicToJpeg(file, q) {
    return decode(file).then(function (im) {
      var c = draw(im, { bg: "#ffffff" }); im.close();
      return toBlob(c, "image/jpeg", q || 0.92);
    }, function () {
      return load("heic2any", "heic2any").then(function (h2a) {
        return h2a({ blob: file, toType: "image/jpeg", quality: q || 0.92 }).then(function (r) { return Array.isArray(r) ? r[0] : r; }, function () {
          throw new FTError(file.name + ": HEIC dosyası çözülemedi. Dosya bozuk olabilir.");
        });
      });
    });
  }
  function pct(before, after) { if (!before) return ""; var d = (after - before) / before * 100; return (d > 0 ? "+" : "−") + "%" + Math.abs(d).toFixed(0); }
  function track(slug, extra) { UI.track("tool_use", Object.assign({ tool: slug }, extra || {})); }
  /* hero altındaki dropzone'u kur; seçildiğinde panel "has-files" olur */
  function drop(zone, opts) {
    try {
      if (window.matchMedia && matchMedia("(pointer: coarse)").matches) {
        var t = zone.querySelector(".ft-t-main"), h = zone.querySelector(".hint");
        if (t && zone.dataset.touchTitle) t.textContent = zone.dataset.touchTitle;
        if (h && zone.dataset.touchHint) h.textContent = zone.dataset.touchHint;
      }
    } catch (e) {}
    return UI.dropzone(zone, opts);
  }
  /* ---------- sayfa açılınca: mobilde ayarları katla, boşta kütüphaneleri önceden yükle ---------- */
  var GLOBALS = { pdflib: "PDFLib", jszip: "JSZip", sortable: "Sortable", heic2any: "heic2any", qrcode: "qrcode" };
  function adv() {
    var small = window.matchMedia && matchMedia("(max-width: 720px)").matches;
    Array.prototype.forEach.call(doc.querySelectorAll("details.ft-adv"), function (d) {
      if (small) d.removeAttribute("open");
      var sum = d.querySelector("[data-sum]");
      if (!sum) return;
      var upd = function () {
        var parts = [];
        Array.prototype.forEach.call(d.querySelectorAll(".field"), function (f) {
          var hid = f.closest("[hidden]"); if (hid && d.contains(hid)) return;
          var sel = f.querySelector("select"), on = f.querySelector('.seg [aria-pressed="true"]'), out = f.querySelector("output");
          if (sel) parts.push(sel.options[sel.selectedIndex].text.replace(/\s*\(.*$/, ""));
          else if (on) parts.push(on.textContent.replace(/\s*\(.*$/, ""));
          else if (out) parts.push(out.textContent);
        });
        sum.textContent = parts.join(" · ");
      };
      d.addEventListener("change", upd); d.addEventListener("input", upd); d.addEventListener("click", function () { setTimeout(upd, 0); });
      upd();
    });
  }
  /* <meta name="ft-preload" content="pdflib sortable">: sayfa yüklenip tarayıcı boşa çıkınca aracın kütüphanelerini indir.
     Böylece sayfa açıldıktan sonra internet kesilse bile araç çalışır. */
  function preload() {
    var m = doc.querySelector('meta[name="ft-preload"]'); if (!m) return;
    var names = m.content.split(/\s+/).filter(Boolean);
    var run = function () {
      names.reduce(function (p, n) {
        return p.then(function () {
          if (n === "pdfjs") return pdfjs().then(function (lib) { pdfWorker(lib); });
          return load(n, GLOBALS[n]);
        }).catch(function () { /* sessiz: kullanıcı dosya seçince yeniden denenir */ });
      }, Promise.resolve()).then(function () { doc.documentElement.setAttribute("data-ft-ready", "1"); });
    };
    var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 1200); };
    var go = function () { idle(run, { timeout: 4000 }); };
    if (doc.readyState === "complete") go(); else window.addEventListener("load", go);
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", function () { adv(); preload(); }); else { adv(); preload(); }


  /* JPEG EXIF yönü (1-8). pdf-lib ham JPEG gömdüğünde EXIF'i uygulamaz; 1 değilse yeniden çizmek gerekir */
  function jpegOrientation(u8) {
    try {
      if (u8[0] !== 0xFF || u8[1] !== 0xD8) return 1;
      var dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength), i = 2;
      while (i < u8.length - 10) {
        if (u8[i] !== 0xFF) return 1;
        var m = u8[i + 1], len = dv.getUint16(i + 2);
        if (m === 0xE1 && dv.getUint32(i + 4) === 0x45786966) {
          var t = i + 10, le = dv.getUint16(t) === 0x4949, ifd = t + dv.getUint32(t + 4, le), n = dv.getUint16(ifd, le);
          for (var k = 0; k < n; k++) { var e = ifd + 2 + k * 12; if (dv.getUint16(e, le) === 0x0112) return dv.getUint16(e + 8, le) || 1; }
          return 1;
        }
        if (m === 0xDA) return 1;
        i += 2 + len;
      }
    } catch (e) {}
    return 1;
  }
  /* <div class="seg" data-seg><button data-v="a" aria-pressed="true">… -> {get(), set(v)} */
  function seg(el, onChange) {
    var btns = Array.prototype.slice.call(el.querySelectorAll("[data-v]"));
    btns.forEach(function (b) {
      b.type = "button";
      b.addEventListener("click", function () { api.set(b.getAttribute("data-v")); onChange && onChange(api.get()); });
    });
    var api = {
      get: function () { var b = btns.filter(function (x) { return x.getAttribute("aria-pressed") === "true"; })[0] || btns[0]; return b.getAttribute("data-v"); },
      set: function (v) { btns.forEach(function (x) { x.setAttribute("aria-pressed", String(x.getAttribute("data-v") === v)); }); }
    };
    return api;
  }
  /* Dosya/sayfa kartı. opts: {no, name, sub, tools:["rot","del"], move:true} */
  function card(opts) {
    var li = doc.createElement("li"); li.className = "ft-th";
    var t = (opts.tools || []).map(function (k) { return '<button type="button" class="icon-btn" data-act="' + k + '" aria-label="' + ({ rot: "90° döndür", del: "Kaldır" })[k] + '" title="' + ({ rot: "90° döndür", del: "Kaldır" })[k] + '">' + ICON[k === "del" ? "x" : k] + "</button>"; }).join("");
    li.innerHTML = (opts.no != null ? '<span class="ft-no">' + opts.no + "</span>" : "") + (t ? '<div class="ft-tools">' + t + "</div>" : "") +
      '<div class="ft-pv"><span class="ft-spin" aria-hidden="true"></span></div>' +
      (opts.name ? '<div class="ft-cap"><span class="ft-name" title="' + esc(opts.name) + '">' + esc(opts.name) + "</span></div>" : "") +
      '<div class="ft-cap"><span class="ft-sub">' + (opts.sub || "") + "</span>" +
      (opts.move ? '<span class="ft-move"><button type="button" class="icon-btn" data-act="left" aria-label="Öne al" title="Öne al">' + ICON.left + '</button><button type="button" class="icon-btn" data-act="right" aria-label="Sona al" title="Sona al">' + ICON.right + "</button></span>" : "") + "</div>";
    return li;
  }
  function renumber(list) { Array.prototype.forEach.call(list.children, function (li, i) { var n = li.querySelector(".ft-no"); if (n) n.textContent = i + 1; }); }
  /* liste içindeki ‹ › düğmeleriyle taşı */
  function moveItem(li, dir) {
    var p = li.parentNode;
    if (dir < 0 && li.previousElementSibling) p.insertBefore(li, li.previousElementSibling);
    else if (dir > 0 && li.nextElementSibling) p.insertBefore(li.nextElementSibling, li);
  }

  window.FT = {
    LIB: LIB, Error: FTError, friendly: friendly, ICON: ICON, esc: esc,
    ext: ext, base: base, isPdf: isPdf, isImage: isImage, isHeic: isHeic, kindOf: kindOf, accept: accept, buf: buf,
    decode: decode, draw: draw, toBlob: toBlob, hasAlpha: hasAlpha, safeSize: safeSize,
    pdfjs: pdfjs, pdflib: pdflib, openPdf: openPdf, loadPdfDoc: loadPdfDoc, renderPage: renderPage, thumbQueue: thumbQueue,
    parseRanges: parseRanges, rangeList: rangeList, zip: zip, status: status, sortable: sortable, pct: pct, track: track, drop: drop,
    load: load, bytes: bytes, heicToJpeg: heicToJpeg, mini: mini, jpegOrientation: jpegOrientation, seg: seg, card: card, renumber: renumber, moveItem: moveItem
  };
})();
