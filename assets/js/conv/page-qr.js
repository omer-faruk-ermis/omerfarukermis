/* /qr-kod-okuyucu/ — görselden, ekran görüntüsünden, panodan ve kameradan QR okuma.
   Önce yerleşik BarcodeDetector (varsa), yoksa jsQR 1.4.0 (tembel yüklenir). Hiçbir görüntü sunucuya gitmez. */
(function () {
  "use strict";
  var JSQR = "https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js";
  var SHORT = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "is.gd", "cutt.ly", "rb.gy", "ow.ly", "shorturl.at", "s.id", "t.ly", "qrco.de", "buff.ly", "rebrand.ly", "tiny.cc", "v.gd", "lnkd.in", "bl.ink", "short.io", "qr.net"];
  var RISKY_TLD = ["zip", "mov", "xyz", "top", "click", "country", "gq", "tk", "ml", "cf", "ga", "work", "rest", "cam", "kim"];

  /* ---------- saf yardımcılar (testte window.QRPage üzerinden erişilir) ---------- */
  function unesc(s) { return s.replace(/\\([\\;,:"])/g, "$1"); }
  function wifi(t) {
    var o = {}, body = t.replace(/^WIFI:/i, ""), re = /([A-Z]+):((?:\\.|[^;\\])*);/gi, m;
    while ((m = re.exec(body))) o[m[1].toUpperCase()] = unesc(m[2]);
    return { ssid: o.S || "", pass: o.P || "", type: (o.T || "nopass").toUpperCase(), hidden: /^true$/i.test(o.H || "") };
  }
  function vcard(t) {
    var o = { tel: [], email: [] }, lines = t.replace(/\r?\n[ \t]/g, "").split(/\r?\n/);
    lines.forEach(function (l) {
      var i = l.indexOf(":"); if (i < 0) return;
      var key = l.slice(0, i).split(";")[0].toUpperCase(), val = unesc(l.slice(i + 1).trim());
      if (key === "FN") o.name = val;
      else if (key === "N" && !o.name) o.name = val.split(";").filter(Boolean).reverse().join(" ");
      else if (key === "TEL") o.tel.push(val);
      else if (key === "EMAIL") o.email.push(val);
      else if (key === "ORG") o.org = val.replace(/;/g, " ");
      else if (key === "TITLE") o.title = val;
      else if (key === "URL") o.url = val;
      else if (key === "ADR") o.adr = val.split(";").filter(Boolean).join(", ");
    });
    return o;
  }
  function mecard(t) {
    var o = { tel: [], email: [] }, re = /([A-Z]+):((?:\\.|[^;\\])*);/gi, m, body = t.replace(/^MECARD:/i, "");
    while ((m = re.exec(body))) {
      var k = m[1].toUpperCase(), v = unesc(m[2]);
      if (k === "N") o.name = v.split(",").reverse().join(" ").trim(); else if (k === "TEL") o.tel.push(v); else if (k === "EMAIL") o.email.push(v);
      else if (k === "ORG") o.org = v; else if (k === "URL") o.url = v; else if (k === "ADR") o.adr = v;
    }
    return o;
  }
  function risks(u) {
    var r = [], host = u.hostname.toLowerCase(), bad = false;
    if (u.protocol === "http:") r.push("Bağlantı şifrelenmemiş (http). Bu sayfaya şifre veya kart bilgisi girme.");
    if (/(^|\.)xn--/.test(host)) { r.push("Alan adında Latin dışı harfler var (punycode). Bilinen bir markayı taklit ediyor olabilir."); bad = true; }
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.indexOf(":") > -1) { r.push("Alan adı yerine çıplak IP adresi kullanılmış. Güvenilir siteler bunu nadiren yapar."); bad = true; }
    if (SHORT.indexOf(host.replace(/^www\./, "")) > -1) r.push("Kısaltılmış bağlantı: gerçek hedef adres gizli. Açınca başka bir siteye yönlenebilirsin.");
    if (u.username || u.password) { r.push("Adreste @ işaretinden önce kullanıcı bilgisi var. Asıl gidilen site @ işaretinden sonraki kısımdır: " + host); bad = true; }
    var tld = host.split(".").pop();
    if (RISKY_TLD.indexOf(tld) > -1) r.push("“." + tld + "” uzantısı oltalama sitelerinde sık kullanılıyor.");
    if (host.split(".").length > 4) r.push("Çok sayıda alt alan adı var. Asıl alan adı sondaki iki parçadır: " + host.split(".").slice(-2).join("."));
    if (/login|giris|verify|dogrula|hesap|sifre|banka|odeme|edevlet|e-devlet|ptt|kargo/i.test(host) && host.split(".").length > 2) r.push("Alan adında giriş/banka/kargo gibi kelimeler var. Resmî kurumların gerçek adresiyle karşılaştır.");
    return { list: r, bad: bad };
  }
  function classify(t) {
    var s = String(t || "").trim();
    if (/^WIFI:/i.test(s)) return { type: "wifi", label: "Wi-Fi ağı", data: wifi(s) };
    if (/^BEGIN:VCARD/i.test(s)) return { type: "vcard", label: "Kişi kartı (vCard)", data: vcard(s) };
    if (/^MECARD:/i.test(s)) return { type: "vcard", label: "Kişi kartı (MeCard)", data: mecard(s) };
    if (/^mailto:/i.test(s)) return { type: "email", label: "E-posta", data: { to: decodeURIComponent(s.slice(7).split("?")[0]) } };
    if (/^MATMSG:/i.test(s)) { var mm = /TO:([^;]*)/i.exec(s); return { type: "email", label: "E-posta", data: { to: mm ? mm[1] : "" } }; }
    if (/^tel:/i.test(s)) return { type: "tel", label: "Telefon numarası", data: { tel: s.slice(4) } };
    if (/^(smsto|sms):/i.test(s)) { var p = s.replace(/^(smsto|sms):/i, "").split(/[:?]/); return { type: "sms", label: "SMS", data: { tel: p[0], body: (p[1] || "").replace(/^body=/i, "") } }; }
    if (/^geo:/i.test(s)) { var g = s.slice(4).split(/[,;?]/); return { type: "geo", label: "Konum", data: { lat: +g[0], lon: +g[1] } }; }
    var urlStr = /^https?:\/\//i.test(s) ? s : /^www\.[^\s]+\.[^\s]+$/i.test(s) ? "https://" + s : null;
    if (urlStr) { try { var u = new URL(urlStr); return { type: "url", label: "Web bağlantısı", data: { url: u.href, host: u.hostname, risk: risks(u) } }; } catch (e) {} }
    if (/^[a-z][a-z0-9+.-]*:/i.test(s) && !/\s/.test(s)) return { type: "scheme", label: "Uygulama bağlantısı", data: { scheme: s.split(":")[0].toLowerCase() } };
    return { type: "text", label: "Düz metin", data: {} };
  }
  window.QRPage = { classify: classify, wifi: wifi, vcard: vcard, risks: risks };

  document.addEventListener("DOMContentLoaded", function () {
    var $ = function (s) { return document.querySelector(s); };
    var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    var out = $("#qrOut"), msg = $("#qrMsg"), detector = null, hist = [], used = false;
    var work = document.createElement("canvas"), wctx = work.getContext("2d", { willReadFrequently: true });

    function say(t, kind) { msg.hidden = !t; msg.className = "dv-msg" + (kind ? " dv-msg--" + kind : ""); msg.textContent = t || ""; }
    function getDetector() {
      if (detector !== null) return Promise.resolve(detector);
      detector = false;
      if (!("BarcodeDetector" in window)) return Promise.resolve(false);
      return window.BarcodeDetector.getSupportedFormats().then(function (f) {
        if (f.indexOf("qr_code") > -1) detector = new window.BarcodeDetector({ formats: ["qr_code"] });
        return detector;
      }).catch(function () { return false; });
    }
    function bytesText(code) {
      try { if (code.binaryData && code.binaryData.length) return new TextDecoder("utf-8", { fatal: true }).decode(new Uint8Array(code.binaryData)); } catch (e) {}
      return code.data;
    }
    /* çalışma kanvasındaki görüntüyü çöz */
    function decodeWork() {
      return getDetector().then(function (d) {
        if (!d) return null;
        return d.detect(work).then(function (r) { return r && r.length ? r[0].rawValue : null; }).catch(function () { return null; });
      }).then(function (v) {
        if (v) return v;
        return UI.load(JSQR).then(function () {
          var img = wctx.getImageData(0, 0, work.width, work.height);
          var c = window.jsQR(img.data, img.width, img.height, { inversionAttempts: "attemptBoth" });
          return c ? bytesText(c) : null;
        });
      });
    }
    function draw(src, w, h, max) {
      var k = Math.min(1, max / Math.max(w, h));
      work.width = Math.max(1, Math.round(w * k)); work.height = Math.max(1, Math.round(h * k));
      wctx.fillStyle = "#fff"; wctx.fillRect(0, 0, work.width, work.height);
      wctx.drawImage(src, 0, 0, work.width, work.height);
    }
    function fromFile(file) {
      if (!file || !/^image\//.test(file.type)) { say("Lütfen bir görsel dosyası seç (PNG, JPG, WebP, GIF).", "err"); return; }
      say("Görsel okunuyor…");
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        $("#qrThumb").src = url; $("#qrThumb").hidden = false;
        var sizes = [1400, 900, 600, 2400], i = 0;
        (function next() {
          if (i >= sizes.length) { say("Bu görselde QR kod bulunamadı. Kodun tamamı görünür, net ve yeterince büyük olmalı. Ekran görüntüsünü QR koda yakın kırpıp tekrar dene.", "err"); out.hidden = true; return; }
          draw(img, img.naturalWidth, img.naturalHeight, sizes[i++]);
          decodeWork().then(function (v) { if (v != null) { say(""); show(v, "görsel"); } else next(); }).catch(function (e) { say("Okuyucu yüklenemedi: " + e.message, "err"); });
        })();
      };
      img.onerror = function () { say("Görsel açılamadı. HEIC ise önce JPG'ye çevir.", "err"); };
      img.src = url;
    }

    /* ---------- sonuç ---------- */
    function show(text, from) {
      var c = classify(text), d = c.data, h = "";
      h += '<div class="row between"><span class="qr-type">' + esc(c.label) + '</span><span class="cv-note">' + text.length + " karakter · " + esc(from) + "</span></div>";
      if (c.type === "url") {
        h += '<div><span class="result-label">Gideceğin site</span><div class="qr-host">' + esc(d.host) + "</div></div>";
        h += '<div class="qr-warn' + (d.risk.bad ? " is-bad" : "") + '"><b>' + (d.risk.list.length ? "Açmadan önce dikkat:" : "Açmadan önce alan adını kontrol et.") + "</b>" +
          (d.risk.list.length ? "<ul>" + d.risk.list.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<span>Belirgin bir risk işareti yok, ama QR kodlar sahte etiketle değiştirilebilir. Adres beklediğin siteyle aynı mı?</span>") + "</div>";
        h += '<pre class="qr-text" id="qrText">' + esc(text) + "</pre>";
        h += '<div class="row"><button type="button" class="btn btn--primary btn--sm" id="qrOpen">Bağlantıyı aç</button><button type="button" class="btn btn--ghost btn--sm" data-copy>Bağlantıyı kopyala</button></div>';
      } else if (c.type === "wifi") {
        h += '<dl class="cv-kv"><div><dt>Ağ adı</dt><dd>' + esc(d.ssid) + '</dd><span></span></div><div><dt>Şifre</dt><dd>' + (d.pass ? esc(d.pass) : "<i>yok</i>") + "</dd>" + (d.pass ? '<button type="button" class="btn btn--ghost btn--sm" data-copy="' + esc(d.pass) + '">Kopyala</button>' : "<span></span>") + '</div><div><dt>Güvenlik</dt><dd>' + esc(d.type === "NOPASS" ? "Şifresiz" : d.type) + '</dd><span></span></div>' + (d.hidden ? '<div><dt>Gizli ağ</dt><dd>Evet</dd><span></span></div>' : "") + "</dl>";
        h += '<p class="cv-note">Tarayıcılar Wi-Fi ağına doğrudan bağlanamaz. Şifreyi kopyalayıp telefonun Wi-Fi ayarlarında bu ağı seçerek yapıştırabilirsin.</p>';
      } else if (c.type === "vcard") {
        var rows = [["Ad", d.name], ["Kurum", d.org], ["Unvan", d.title]].concat(d.tel.map(function (t) { return ["Telefon", t, "tel:" + t]; }), d.email.map(function (m) { return ["E-posta", m, "mailto:" + m]; }), [["Web", d.url], ["Adres", d.adr]]);
        h += '<dl class="cv-kv">' + rows.filter(function (r) { return r[1]; }).map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd>" + (r[2] ? '<a class="btn btn--ghost btn--sm" href="' + esc(r[2]) + '">' + (r[0] === "Telefon" ? "Ara" : "Yaz") + "</a>" : "<span></span>") + "</div>"; }).join("") + "</dl>";
        h += '<div class="row"><button type="button" class="btn btn--primary btn--sm" id="qrVcf">Rehbere ekle (.vcf)</button><button type="button" class="btn btn--ghost btn--sm" data-copy>Metni kopyala</button></div>';
      } else if (c.type === "email") {
        h += '<div class="qr-host">' + esc(d.to) + '</div><div class="row"><a class="btn btn--primary btn--sm" href="mailto:' + esc(d.to) + '">E-posta yaz</a><button type="button" class="btn btn--ghost btn--sm" data-copy="' + esc(d.to) + '">Adresi kopyala</button></div>';
      } else if (c.type === "tel" || c.type === "sms") {
        h += '<div class="qr-host">' + esc(d.tel) + "</div>" + (d.body ? '<pre class="qr-text">' + esc(d.body) + "</pre>" : "") + '<div class="row"><a class="btn btn--primary btn--sm" href="' + (c.type === "sms" ? "sms:" : "tel:") + esc(d.tel) + '">' + (c.type === "sms" ? "SMS gönder" : "Ara") + '</a><button type="button" class="btn btn--ghost btn--sm" data-copy="' + esc(d.tel) + '">Numarayı kopyala</button></div>';
      } else if (c.type === "geo") {
        h += '<div class="qr-host">' + d.lat + ", " + d.lon + '</div><div class="row"><a class="btn btn--primary btn--sm" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps?q=' + d.lat + "," + d.lon + '">Haritada aç</a><button type="button" class="btn btn--ghost btn--sm" data-copy>Koordinatı kopyala</button></div>';
      } else {
        if (c.type === "scheme") h += '<div class="qr-warn"><b>Bu kod bir uygulama bağlantısı içeriyor (' + esc(d.scheme) + ':).</b><span>Güvenlik nedeniyle doğrudan açılmaz. Ne olduğundan eminsen metni kopyalayıp kullan.</span></div>';
        h += '<pre class="qr-text" id="qrText">' + esc(text) + '</pre><div class="row"><button type="button" class="btn btn--primary btn--sm" data-copy>Metni kopyala</button>' + (c.type === "text" && text.length < 200 ? '<a class="btn btn--ghost btn--sm" target="_blank" rel="noopener noreferrer" href="https://www.google.com/search?q=' + encodeURIComponent(text) + '">Google\'da ara</a>' : "") + "</div>";
      }
      out.innerHTML = h; out.hidden = false; out.dataset.text = text; out.dataset.type = c.type;
      hist = [text].concat(hist.filter(function (x) { return x !== text; })).slice(0, 8);
      $("#qrHist").innerHTML = hist.map(function (x, i) { return '<li><button type="button" data-h="' + i + '" title="' + esc(x) + '">' + esc(x.slice(0, 80)) + "</button></li>"; }).join("");
      $("#qrHistBox").hidden = false;
      if (!used) { used = true; UI.track("tool_use", { tool: "qr-kod-okuyucu", type: c.type }); }
      UI.done("QR kod okundu");
      out.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    var armed = 0;
    out.addEventListener("click", function (e) {
      var b = e.target.closest("[data-copy]");
      if (b) { UI.copy(b.getAttribute("data-copy") || out.dataset.text); return; }
      if (e.target.closest("#qrVcf")) {
        var t = out.dataset.text;
        if (/^MECARD:/i.test(t)) { var v = mecard(t); t = "BEGIN:VCARD\nVERSION:3.0\nFN:" + (v.name || "") + "\n" + v.tel.map(function (x) { return "TEL:" + x + "\n"; }).join("") + v.email.map(function (x) { return "EMAIL:" + x + "\n"; }).join("") + (v.org ? "ORG:" + v.org + "\n" : "") + "END:VCARD"; }
        UI.download(new Blob([t], { type: "text/vcard;charset=utf-8" }), "kisi.vcf"); return;
      }
      var o = e.target.closest("#qrOpen");
      if (o) {
        var c = classify(out.dataset.text);
        if (Date.now() - armed > 6000) { armed = Date.now(); o.textContent = "Eminim, " + c.data.host + " adresini aç"; o.classList.remove("btn--primary"); o.classList.add("btn--ghost"); return; }
        armed = 0; window.open(c.data.url, "_blank", "noopener,noreferrer"); o.textContent = "Bağlantıyı aç"; o.classList.add("btn--primary");
      }
    });
    $("#qrHist").addEventListener("click", function (e) { var b = e.target.closest("[data-h]"); if (b) show(hist[+b.dataset.h], "geçmiş"); });

    UI.dropzone($("#qrDrop"), { accept: "image/*", onFiles: function (f) { stopCam(); fromFile(f[0]); } });

    /* ---------- kamera ---------- */
    var stream = null, scanning = false, video = $("#qrVideo"), camHtml = $("#qrCamTxt").innerHTML;
    function camTxt(on) { $("#qrCamTxt").innerHTML = on ? "Kamerayı kapat" : camHtml; }
    function stopCam() {
      scanning = false;
      if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
      stream = null; $("#qrStage").hidden = true; camTxt(false); $("#qrCam").classList.add("btn--primary");
    }
    function tick() {
      if (!scanning) return;
      if (video.readyState >= 2 && video.videoWidth) {
        draw(video, video.videoWidth, video.videoHeight, 720);
        decodeWork().then(function (v) {
          if (!scanning) return;
          if (v != null) { if (navigator.vibrate) navigator.vibrate(60); stopCam(); show(v, "kamera"); }
          else setTimeout(tick, 180);
        }).catch(function () { setTimeout(tick, 400); });
      } else setTimeout(tick, 150);
    }
    $("#qrCam").addEventListener("click", function () {
      if (stream) { stopCam(); return; }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { say("Bu tarayıcı kameraya erişime izin vermiyor. Görsel yükleyerek okuyabilirsin.", "err"); return; }
      say("Kamera izni isteniyor…");
      navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 } }, audio: false }).then(function (s) {
        stream = s; video.srcObject = s; $("#qrStage").hidden = false; say("");
        camTxt(true); $("#qrCam").classList.remove("btn--primary");
        return video.play();
      }).then(function () { scanning = true; UI.load(JSQR).catch(function () {}); tick(); }).catch(function (e) {
        stopCam();
        say(e && e.name === "NotAllowedError" ? "Kamera izni verilmedi. Adres çubuğundaki kilit simgesinden izni açabilir ya da görsel yükleyebilirsin." : e && e.name === "NotFoundError" ? "Kamera bulunamadı. Görsel yükleyerek okuyabilirsin." : "Kamera açılamadı: " + (e && e.message || e), "err");
      });
    });
    document.addEventListener("visibilitychange", function () { if (document.hidden && stream) stopCam(); });
  });
})();
