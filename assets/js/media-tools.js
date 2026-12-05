/* Ses, video ve cihaz testi araçları için ortak yardımcılar (window.MT).
   core.js'ten sonra (defer) yüklenir. Kamera, mikrofon ve ekran görüntüsü cihazda işlenir. */
(function () {
  "use strict";
  var doc = document, nav = navigator;
  var md = nav.mediaDevices;

  var MT = {};
  MT.$ = function (s, c) { return (c || doc).querySelector(s); };
  MT.esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  /* ---------- destek / ortam ---------- */
  var ua = nav.userAgent || "";
  MT.isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (nav.platform === "MacIntel" && nav.maxTouchPoints > 1);
  MT.isIOS = /iPhone|iPad|iPod/i.test(ua) || (nav.platform === "MacIntel" && nav.maxTouchPoints > 1);
  MT.isFirefox = /Firefox\//.test(ua);
  MT.isSafari = /Safari\//.test(ua) && !/Chrome|Chromium|CriOS|Edg|OPR|FxiOS/.test(ua);
  MT.secure = window.isSecureContext !== false;
  MT.hasGUM = !!(md && md.getUserMedia);
  MT.hasDisplay = !!(md && md.getDisplayMedia) && !MT.isMobile;
  MT.hasRecorder = typeof window.MediaRecorder === "function";
  MT.browser = (function () {
    if (/Edg\//.test(ua)) return "Edge";
    if (/OPR\//.test(ua)) return "Opera";
    if (/YaBrowser/.test(ua)) return "Yandex";
    if (/SamsungBrowser/.test(ua)) return "Samsung Internet";
    if (/Firefox\/|FxiOS/.test(ua)) return "Firefox";
    if (/Chrome\/|CriOS/.test(ua)) return "Chrome";
    if (/Safari\//.test(ua)) return "Safari";
    return "Tarayıcı";
  })();

  /* ---------- durum kartı ---------- */
  var ICON = {
    error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/></svg>',
    warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.01"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/></svg>'
  };
  /* MT.state(el, {type, title, html, action:{label, fn}}) ; MT.state(el, null) temizler */
  MT.state = function (el, o) {
    if (!el) return;
    if (!o) { el.innerHTML = ""; el.hidden = true; return; }
    el.hidden = false;
    el.innerHTML = '<div class="mt-state mt-state--' + (o.type || "info") + '" role="' + (o.type === "error" ? "alert" : "status") + '">' + ICON[o.type || "info"] +
      '<div><b>' + MT.esc(o.title) + "</b>" + (o.html ? "<div>" + o.html + "</div>" : "") +
      (o.action ? '<button type="button" class="btn btn--sm btn--ghost">' + MT.esc(o.action.label) + "</button>" : "") + "</div></div>";
    if (o.action) el.querySelector("button").addEventListener("click", o.action.fn);
  };

  /* ---------- izin / hata mesajları ---------- */
  var FIX_PERM = {
    Chrome: "Adres çubuğundaki ayar simgesine (kilit / ⚙) tıkla, <b>{dev}</b> iznini <b>İzin ver</b> yap ve sayfayı yenile.",
    Edge: "Adres çubuğundaki kilit simgesine tıkla, <b>{dev}</b> için <b>İzin ver</b> seç ve sayfayı yenile.",
    Firefox: "Adres çubuğundaki üstü çizili {dev} simgesine tıkla, engeli kaldır ve sayfayı yenile.",
    Safari: "Safari menüsü › Bu web sitesi için ayarlar › <b>{dev}</b>: İzin Ver. iPhone'da: Ayarlar › Safari › {dev}."
  };
  MT.errorInfo = function (e, dev) {
    dev = dev || "Mikrofon";
    var n = (e && (e.name || "")) + "", m = (e && e.message) || "";
    if (!MT.secure) return { type: "error", title: "Güvenli bağlantı gerekiyor", html: "Tarayıcılar kamera, mikrofon ve ekrana yalnız <b>https://</b> ile açılan sayfalarda izin verir. Adresi https ile aç." };
    if (/NotAllowed|PermissionDenied|Security/.test(n)) {
      var sys = /system|Permission denied by system/i.test(m);
      return { type: "error", title: dev + " izni verilmedi", html: sys
        ? "İzin işletim sistemi tarafından engellenmiş. Windows: Ayarlar › Gizlilik ve güvenlik › " + dev + " › masaüstü uygulamalarının erişimini aç. macOS: Sistem Ayarları › Gizlilik ve Güvenlik › " + dev + " › tarayıcını işaretle."
        : (/dismiss/i.test(m) ? "İzin penceresi kapatıldı. Tekrar dene ve çıkan pencerede <b>İzin ver</b>'e bas. " : "") + (FIX_PERM[MT.browser] || FIX_PERM.Chrome).replace(/\{dev\}/g, dev.toLowerCase()) };
    }
    if (/NotFound|DevicesNotFound/.test(n)) return { type: "error", title: dev + " bulunamadı", html: "Bu cihaza bağlı bir " + dev.toLowerCase() + " görünmüyor. Kablosunu çıkarıp tak, Bluetooth ise eşleştirmeyi kontrol et, sonra tekrar dene." };
    if (/NotReadable|TrackStart/.test(n)) return { type: "error", title: dev + " açılamadı", html: dev + " büyük ihtimalle başka bir uygulamada açık (Zoom, Teams, Discord, OBS, WhatsApp masaüstü). O uygulamayı kapatıp tekrar dene. Sorun sürerse cihazı çıkarıp tak ya da bilgisayarı yeniden başlat." };
    if (/Overconstrained|ConstraintNotSatisfied/.test(n)) return { type: "warn", title: "Bu ayar desteklenmiyor", html: "Seçilen çözünürlük ya da cihaz bu donanımda yok. Ayarı <b>Otomatik</b> yapıp tekrar dene." };
    if (/Abort/.test(n)) return { type: "error", title: dev + " başlatılamadı", html: "Tarayıcı cihazı açarken işlemi yarıda kesti. Sayfayı yenileyip tekrar dene." };
    if (!MT.hasGUM) return { type: "error", title: "Tarayıcın bu özelliği desteklemiyor", html: "Bu tarayıcı kamera ve mikrofon erişimi vermiyor. Chrome, Edge, Firefox ya da Safari'nin güncel sürümüyle aç. Uygulama içi tarayıcılar (Instagram, TikTok) çoğu zaman izin vermez." };
    return { type: "error", title: "Bir sorun çıktı", html: MT.esc(m || n || "Bilinmeyen hata") };
  };
  MT.precheck = function (el, dev) {
    if (!MT.secure || !MT.hasGUM) { MT.state(el, MT.errorInfo({ name: "TypeError" }, dev)); return false; }
    return true;
  };

  /* ---------- cihazlar ---------- */
  MT.devices = function (kind) {
    if (!md || !md.enumerateDevices) return Promise.resolve([]);
    return md.enumerateDevices().then(function (l) { return l.filter(function (d) { return d.kind === kind; }); }).catch(function () { return []; });
  };
  MT.fillSelect = function (sel, list, current, fallback) {
    sel.innerHTML = list.map(function (d, i) {
      return '<option value="' + MT.esc(d.deviceId) + '"' + (d.deviceId === current ? " selected" : "") + ">" + MT.esc(d.label || (fallback || "Cihaz") + " " + (i + 1)) + "</option>";
    }).join("") || '<option value="">' + (fallback || "Cihaz") + " bulunamadı</option>";
    sel.disabled = list.length < 2;
  };
  MT.stop = function (s) { if (s) s.getTracks().forEach(function (t) { t.stop(); }); };

  /* ---------- kayıt biçimleri ---------- */
  MT.mimes = function (kind) {
    var c = kind === "video"
      ? [["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "MP4 (H.264)"], ["video/mp4;codecs=avc1,opus", "MP4 (H.264)"], ["video/mp4", "MP4"], ["video/webm;codecs=vp9,opus", "WebM (VP9)"], ["video/webm;codecs=vp8,opus", "WebM (VP8)"], ["video/webm", "WebM"]]
      : [["audio/webm;codecs=opus", "WebM (Opus)"], ["audio/ogg;codecs=opus", "OGG (Opus)"], ["audio/mp4", "M4A (AAC)"], ["audio/webm", "WebM"]];
    if (!MT.hasRecorder) return [];
    var seen = {};
    return c.filter(function (m) {
      var ok = false; try { ok = MediaRecorder.isTypeSupported(m[0]); } catch (e) {}
      if (!ok || seen[m[1]]) return false; seen[m[1]] = 1; return true;
    }).map(function (m) { return { mime: m[0], label: m[1] }; });
  };
  MT.ext = function (mime) {
    mime = mime || "";
    if (/mp4/.test(mime)) return /^audio/.test(mime) ? "m4a" : "mp4";
    if (/ogg/.test(mime)) return "ogg";
    if (/wav/.test(mime)) return "wav";
    if (/mpeg|mp3/.test(mime)) return "mp3";
    return "webm";
  };
  MT.stamp = function () {
    var d = new Date(), p = function (n) { return (n < 10 ? "0" : "") + n; };
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + "_" + p(d.getHours()) + "-" + p(d.getMinutes()) + "-" + p(d.getSeconds());
  };
  MT.clock = function (ms, tenths) {
    ms = Math.max(0, ms || 0);
    var s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    var out = (h ? h + ":" + (m < 10 ? "0" : "") : "") + (h || m >= 10 ? "" : "0") + m + ":" + (r < 10 ? "0" : "") + r;
    return tenths ? out + "," + Math.floor((ms % 1000) / 100) : out;
  };

  /* ---------- analiz ---------- */
  var AC = window.AudioContext || window.webkitAudioContext;
  MT.hasAudio = !!AC;
  MT.analyser = function (stream, fft) {
    var ctx = new AC();
    if (ctx.state === "suspended") ctx.resume().catch(function () {});
    var src = ctx.createMediaStreamSource(stream);
    var an = ctx.createAnalyser();
    an.fftSize = fft || 2048; an.smoothingTimeConstant = 0.78;
    src.connect(an);
    var td = new Float32Array(an.fftSize), fd = new Uint8Array(an.frequencyBinCount);
    return {
      ctx: ctx, node: an, td: td, fd: fd, rate: ctx.sampleRate,
      sample: function () {
        an.getFloatTimeDomainData(td);
        var sum = 0, pk = 0;
        for (var i = 0; i < td.length; i++) { var v = td[i]; sum += v * v; v = v < 0 ? -v : v; if (v > pk) pk = v; }
        var rms = Math.sqrt(sum / td.length);
        return { rms: rms, peak: pk, db: MT.db(rms), peakDb: MT.db(pk) };
      },
      freq: function () { an.getByteFrequencyData(fd); return fd; },
      close: function () { try { src.disconnect(); ctx.close(); } catch (e) {} }
    };
  };
  MT.db = function (v) { return v > 0.00001 ? Math.max(-100, 20 * Math.log10(v)) : -100; };
  MT.pct = function (db, floor) { floor = floor || -60; return Math.max(0, Math.min(1, (db - floor) / -floor)); };

  /* ---------- çizim ---------- */
  var colCache = null, colAt = 0;
  MT.colors = function () {
    var now = Date.now();
    if (colCache && now - colAt < 600) return colCache;
    var cs = getComputedStyle(doc.documentElement);
    colCache = { accent: cs.getPropertyValue("--accent").trim() || "#9be564", warn: cs.getPropertyValue("--warn").trim() || "#ffb547", danger: cs.getPropertyValue("--danger").trim() || "#ff6b5e", muted: cs.getPropertyValue("--muted").trim() || "#8a9099", line: cs.getPropertyValue("--line").trim() || "rgba(255,255,255,.1)", text: cs.getPropertyValue("--text").trim() || "#f4f1ea" };
    colAt = now; return colCache;
  };
  MT.fit = function (cv) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    var g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { g: g, w: w, h: h };
  };
  /* osiloskop */
  MT.drawWave = function (cv, td) {
    var f = MT.fit(cv), g = f.g, w = f.w, h = f.h, c = MT.colors();
    g.clearRect(0, 0, w, h);
    g.strokeStyle = c.line; g.lineWidth = 1; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
    g.strokeStyle = c.accent; g.lineWidth = 2; g.lineJoin = "round"; g.beginPath();
    var step = td.length / w;
    for (var x = 0; x < w; x++) {
      var v = td[Math.floor(x * step)] || 0, y = h / 2 - v * h * 0.46;
      if (x) g.lineTo(x, y); else g.moveTo(x, y);
    }
    g.stroke();
  };
  /* logaritmik spektrum çubukları */
  MT.drawBars = function (cv, fd, rate, n) {
    var f = MT.fit(cv), g = f.g, w = f.w, h = f.h, c = MT.colors();
    n = n || Math.max(24, Math.min(64, Math.floor(w / 9)));
    g.clearRect(0, 0, w, h);
    var nyq = (rate || 48000) / 2, lo = Math.log10(40), hi = Math.log10(Math.min(16000, nyq)), bw = w / n;
    for (var i = 0; i < n; i++) {
      var f0 = Math.pow(10, lo + (hi - lo) * i / n), f1 = Math.pow(10, lo + (hi - lo) * (i + 1) / n);
      var a = Math.floor(f0 / nyq * fd.length), b = Math.max(a + 1, Math.floor(f1 / nyq * fd.length)), m = 0;
      for (var k = a; k < b && k < fd.length; k++) if (fd[k] > m) m = fd[k];
      var v = m / 255, bh = Math.max(2, v * (h - 4));
      g.fillStyle = v > 0.9 ? c.warn : c.accent; g.globalAlpha = 0.35 + v * 0.65;
      var r = Math.min(3, bw / 3);
      roundRect(g, i * bw + 1.5, h - bh, Math.max(1, bw - 3), bh, r); g.fill();
    }
    g.globalAlpha = 1;
  };
  function roundRect(g, x, y, w, h, r) {
    g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h); g.lineTo(x, y + h); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath();
  }
  /* kayan dalga (kaydedici): her karede bir tepe değeri eklenir */
  MT.scroller = function (cv) {
    var hist = [];
    return {
      push: function (pk) { hist.push(pk); if (hist.length > 2000) hist.splice(0, hist.length - 2000); },
      reset: function () { hist = []; },
      draw: function (live) {
        var f = MT.fit(cv), g = f.g, w = f.w, h = f.h, c = MT.colors(), step = 4, n = Math.floor(w / step);
        g.clearRect(0, 0, w, h);
        g.fillStyle = c.line; g.fillRect(0, h / 2 - 0.5, w, 1);
        var part = hist.slice(-n);
        for (var i = 0; i < part.length; i++) {
          var v = Math.min(1, Math.sqrt(part[i]) * 1.15), bh = Math.max(2, v * (h - 8));
          g.fillStyle = live && i > part.length - 4 ? c.text : c.accent; g.globalAlpha = 0.4 + 0.6 * (i / part.length);
          g.fillRect(w - (part.length - i) * step, (h - bh) / 2, step - 1.5, bh);
        }
        g.globalAlpha = 1;
      }
    };
  };

  /* ---------- WAV ---------- */
  MT.wav = function (ab) {
    var ch = Math.min(2, ab.numberOfChannels), len = ab.length, rate = ab.sampleRate;
    var buf = new ArrayBuffer(44 + len * ch * 2), v = new DataView(buf);
    function s(o, t) { for (var i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); }
    s(0, "RIFF"); v.setUint32(4, 36 + len * ch * 2, true); s(8, "WAVE"); s(12, "fmt ");
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, ch, true); v.setUint32(24, rate, true);
    v.setUint32(28, rate * ch * 2, true); v.setUint16(32, ch * 2, true); v.setUint16(34, 16, true); s(36, "data"); v.setUint32(40, len * ch * 2, true);
    var data = []; for (var c = 0; c < ch; c++) data.push(ab.getChannelData(c));
    var o = 44;
    for (var i = 0; i < len; i++) for (c = 0; c < ch; c++) { var x = Math.max(-1, Math.min(1, data[c][i])); v.setInt16(o, x < 0 ? x * 0x8000 : x * 0x7fff, true); o += 2; }
    return new Blob([buf], { type: "audio/wav" });
  };
  MT.decode = function (blob) {
    return blob.arrayBuffer().then(function (b) {
      var ctx = new AC();
      return new Promise(function (res, rej) { ctx.decodeAudioData(b, res, rej); }).then(function (ab) { ctx.close(); return ab; });
    });
  };

  /* ---------- tam ekran ---------- */
  MT.fullscreen = function (el) {
    var f = el.requestFullscreen || el.webkitRequestFullscreen;
    if (f) { try { var p = f.call(el); if (p && p.catch) p.catch(function () {}); return true; } catch (e) {} }
    return false;
  };
  MT.exitFullscreen = function () {
    var f = doc.exitFullscreen || doc.webkitExitFullscreen;
    if ((doc.fullscreenElement || doc.webkitFullscreenElement) && f) try { var p = f.call(doc); if (p && p.catch) p.catch(function () {}); } catch (e) {}
  };

  /* ---------- seg yardımcı ---------- */
  MT.seg = function (el, onChange) {
    el.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-v]"); if (!b || b.disabled) return;
      el.querySelectorAll("button[data-v]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      onChange && onChange(b.getAttribute("data-v"));
    });
    return function () { var b = el.querySelector('[aria-pressed="true"]'); return b && b.getAttribute("data-v"); };
  };

  window.MT = MT;
})();
