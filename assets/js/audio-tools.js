/* Ses dönüştürme / kesme ortak yardımcıları (window.AT). Tamamen tarayıcıda çalışır.
   decode -> kanallar (Float32Array) -> kes / fade / mono -> WAV ya da MP3 (lamejs, tembel yüklenir). */
(function () {
  "use strict";
  var LAME = "https://cdnjs.cloudflare.com/ajax/libs/lamejs/1.2.1/lame.min.js";
  var AC = window.AudioContext || window.webkitAudioContext;
  var OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  var AT = { RATE: 44100 };

  /* Dosyayı çöz. 44,1 kHz'e yeniden örneklenir (MP3 için standart). */
  AT.decode = function (file) {
    return file.arrayBuffer().then(function (buf) {
      return new Promise(function (res, rej) {
        var ctx;
        try { ctx = OAC ? new OAC(2, 1, AT.RATE) : new AC(); } catch (e) { ctx = new AC(); }
        var done = false;
        var p = ctx.decodeAudioData(buf, function (ab) { done = true; res(ab); }, function (e) { if (!done) rej(e || new Error("decode")); });
        if (p && p.catch) p.catch(function (e) { if (!done) rej(e); });
      });
    });
  };

  /* AudioBuffer'dan [start,end) saniye aralığını kanal dizisi olarak al */
  AT.slice = function (ab, start, end, mono) {
    var rate = ab.sampleRate, s = Math.max(0, Math.floor((start || 0) * rate)), e = Math.min(ab.length, Math.ceil((end == null ? ab.duration : end) * rate));
    if (e <= s) e = Math.min(ab.length, s + 1);
    var ch = Math.min(2, ab.numberOfChannels), out = [];
    for (var c = 0; c < ch; c++) out.push(ab.getChannelData(c).slice(s, e));
    if (mono && out.length > 1) {
      var m = new Float32Array(out[0].length), L = out[0], R = out[1];
      for (var i = 0; i < m.length; i++) m[i] = (L[i] + R[i]) * 0.5;
      out = [m];
    }
    return { ch: out, rate: rate, length: e - s };
  };

  /* yumuşak giriş / çıkış (saniye), eşit güç eğrisi */
  AT.fade = function (d, fin, fout) {
    var n = d.length, a = Math.min(n, Math.round((fin || 0) * d.rate)), b = Math.min(n, Math.round((fout || 0) * d.rate));
    d.ch.forEach(function (x) {
      var i, g;
      for (i = 0; i < a; i++) { g = Math.sin((i / a) * Math.PI / 2); x[i] *= g * g; }
      for (i = 0; i < b; i++) { g = Math.sin((i / b) * Math.PI / 2); x[n - 1 - i] *= g * g; }
    });
    return d;
  };

  AT.wav = function (d) {
    var ch = d.ch.length, len = d.length, rate = d.rate;
    var buf = new ArrayBuffer(44 + len * ch * 2), v = new DataView(buf);
    function s(o, t) { for (var i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); }
    s(0, "RIFF"); v.setUint32(4, 36 + len * ch * 2, true); s(8, "WAVE"); s(12, "fmt ");
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, ch, true); v.setUint32(24, rate, true);
    v.setUint32(28, rate * ch * 2, true); v.setUint16(32, ch * 2, true); v.setUint16(34, 16, true); s(36, "data"); v.setUint32(40, len * ch * 2, true);
    var o = 44;
    for (var i = 0; i < len; i++) for (var c = 0; c < ch; c++) { var x = d.ch[c][i]; x = x > 1 ? 1 : x < -1 ? -1 : x; v.setInt16(o, x < 0 ? x * 0x8000 : x * 0x7fff, true); o += 2; }
    return new Blob([buf], { type: "audio/wav" });
  };

  function toI16(f) { var o = new Int16Array(f.length); for (var i = 0; i < f.length; i++) { var x = f[i]; x = x > 1 ? 1 : x < -1 ? -1 : x; o[i] = x < 0 ? x * 0x8000 : x * 0x7fff; } return o; }

  /* MP3: onProgress(0..1). Ana iş parçacığını kilitlememek için parça parça kodlar. */
  AT.mp3 = function (d, kbps, onProgress) {
    return window.UI.load(LAME).then(function () {
      if (!window.lamejs) throw new Error("MP3 kodlayıcı yüklenemedi");
      var ch = d.ch.length, enc = new lamejs.Mp3Encoder(ch, d.rate, kbps || 192), out = [];
      var L = toI16(d.ch[0]), R = ch > 1 ? toI16(d.ch[1]) : null, BLOCK = 1152, i = 0, total = L.length;
      return new Promise(function (res, rej) {
        (function step() {
          try {
            var t0 = performance.now();
            while (i < total && performance.now() - t0 < 40) {
              var end = Math.min(total, i + BLOCK * 40);
              for (; i < end; i += BLOCK) {
                var b = R ? enc.encodeBuffer(L.subarray(i, i + BLOCK), R.subarray(i, i + BLOCK)) : enc.encodeBuffer(L.subarray(i, i + BLOCK));
                if (b.length) out.push(new Uint8Array(b));
              }
            }
            if (onProgress) onProgress(total ? i / total : 1);
            if (i < total) return setTimeout(step, 0);
            var f = enc.flush(); if (f.length) out.push(new Uint8Array(f));
            res(new Blob(out, { type: "audio/mpeg" }));
          } catch (e) { rej(e); }
        })();
      });
    });
  };
  AT.preloadMp3 = function () { return window.UI.load(LAME).catch(function () {}); };

  /* dalga formu için sütun başına min/max */
  AT.peaks = function (ab, cols) {
    var ch = Math.min(2, ab.numberOfChannels), n = ab.length, step = n / cols, out = new Float32Array(cols * 2);
    var data = []; for (var c = 0; c < ch; c++) data.push(ab.getChannelData(c));
    for (var x = 0; x < cols; x++) {
      var a = Math.floor(x * step), b = Math.min(n, Math.floor((x + 1) * step)), mn = 0, mx = 0, inc = Math.max(1, Math.floor((b - a) / 400));
      for (var i = a; i < b; i += inc) for (c = 0; c < ch; c++) { var v = data[c][i]; if (v < mn) mn = v; if (v > mx) mx = v; }
      out[x * 2] = mn; out[x * 2 + 1] = mx;
    }
    return out;
  };

  /* "1:23,5" / "83" / "01:02:03" -> saniye */
  AT.parseTime = function (s) {
    s = String(s || "").trim().replace(",", ".");
    if (!s) return NaN;
    var p = s.split(":").map(Number), t = 0;
    for (var i = 0; i < p.length; i++) { if (!isFinite(p[i])) return NaN; t = t * 60 + p[i]; }
    return t;
  };
  AT.fmtTime = function (sec, dec) {
    sec = Math.max(0, sec || 0);
    var d = dec == null ? 1 : dec, h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec - h * 3600 - m * 60;
    var ss = s.toFixed(d); if (s < 10) ss = "0" + ss;
    return (h ? h + ":" + (m < 10 ? "0" : "") : "") + m + ":" + ss.replace(".", ",");
  };
  AT.baseName = function (n) { return String(n || "ses").replace(/\.[^.]+$/, "").replace(/[\\/:*?"<>|]+/g, "-").slice(0, 80) || "ses"; };
  AT.estimate = function (sec, fmt, kbps, ch) { return fmt === "wav" ? sec * AT.RATE * ch * 2 + 44 : sec * kbps * 125; };

  /* çözme hatası için dürüst açıklama */
  AT.decodeError = function (file) {
    var n = (file && file.name || "").toLowerCase(), ua = navigator.userAgent;
    var isChromium = /Chrome\/|Edg\//.test(ua), isFF = /Firefox\//.test(ua), isSafari = /Safari\//.test(ua) && !isChromium;
    var tip = isChromium ? "Dosya iPhone ile çekilmiş bir MOV ise Safari'de (Mac/iPhone) dene." : isFF ? "Chrome ya da Edge ile tekrar dene; Firefox bazı MP4/AAC dosyalarını çözemez." : isSafari ? "Chrome ya da Edge ile tekrar dene; Safari WebM/Opus ve bazı MKV dosyalarını çözemez." : "Güncel Chrome ya da Edge ile tekrar dene.";
    var html = "Tarayıcın bu dosyadaki ses kodeğini çözemedi. En sık sebepler: videoda ses kanalı yok, ses <b>AC-3 / E-AC-3 (Dolby)</b>, <b>DTS</b> ya da <b>FLAC-in-MKV</b> gibi tarayıcıların desteklemediği bir kodekte, ya da dosya yarım inmiş. " + tip;
    if (/\.(mkv|avi|wmv|flv)$/.test(n)) html += " " + n.split(".").pop().toUpperCase() + " kapsayıcısı tarayıcılarda sınırlı desteklenir; önce MP4'e çevirmek gerekebilir.";
    return html;
  };

  window.AT = AT;
})();
