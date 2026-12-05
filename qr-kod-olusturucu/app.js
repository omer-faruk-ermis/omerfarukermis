/* QR kod oluşturucu — qrcode-generator ile matris, SVG/PNG çizimi bizde. Hiçbir veri gönderilmez, kod süresiz. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var form = $("#qrForm"), box = $("#qrBox"), msg = $("#qrMsg"), payloadEl = $("#payload");
  var type = FT.seg($("#type"), function () { showType(); render(); });
  var ec = FT.seg($("#ec"), render);
  var lib = null, matrix = null, timer = 0, urlNote = "";

  function showType() { var t = type.get(); Array.prototype.forEach.call(document.querySelectorAll("[data-type]"), function (f) { f.hidden = f.getAttribute("data-type") !== t; }); }
  showType();
  function v(id) { var e = $("#" + id); return e ? e.value.trim() : ""; }
  function wifiEsc(s) { return s.replace(/([\\;,:"])/g, "\\$1"); }
  function phone(s, wa) {
    var d = s.replace(/[^\d+]/g, "");
    if (wa) { d = d.replace(/^\+/, "").replace(/^00/, ""); if (/^0\d{10}$/.test(d)) d = "9" + d; else if (/^5\d{9}$/.test(d)) d = "90" + d; return d; }
    if (/^0\d{10}$/.test(d)) d = "+9" + d; else if (/^5\d{9}$/.test(d)) d = "+90" + d;
    return d;
  }
  function vEsc(s) { return s.replace(/([\\;,])/g, "\\$1"); }
  /* seçilen türe göre QR içeriği */
  function payload() {
    switch (type.get()) {
      case "url": var u = v("url"); if (!u) return "";
        if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return u;
        if (!/\s/.test(u) && /^[\w\-.çğıöşü]+\.[a-z]{2,}([\/?#:]|$)/i.test(u)) { urlNote = "Başına https:// ekledik; telefon kamerası bağlantıyı böyle açar."; return "https://" + u; }
        urlNote = "bad"; return "";
      case "text": return $("#text").value;
      case "wifi": if (!v("ssid")) return ""; var enc = $("#wenc").value;
        return "WIFI:T:" + enc + ";S:" + wifiEsc(v("ssid")) + ";" + (enc !== "nopass" ? "P:" + wifiEsc($("#wpass").value) + ";" : "") + ($("#whid").checked ? "H:true;" : "") + ";";
      case "wa": var n = phone(v("wanum"), true); if (!n) return ""; var t = v("watext"); return "https://wa.me/" + n + (t ? "?text=" + encodeURIComponent(t) : "");
      case "vcard": if (!v("vfn") && !v("vln") && !v("vtel")) return "";
        var L = ["BEGIN:VCARD", "VERSION:3.0", "N:" + vEsc(v("vln")) + ";" + vEsc(v("vfn")) + ";;;", "FN:" + vEsc((v("vfn") + " " + v("vln")).trim())];
        if (v("vorg")) L.push("ORG:" + vEsc(v("vorg"))); if (v("vtitle")) L.push("TITLE:" + vEsc(v("vtitle")));
        if (v("vtel")) L.push("TEL;TYPE=CELL:" + phone(v("vtel"))); if (v("vmail")) L.push("EMAIL:" + v("vmail")); if (v("vweb")) L.push("URL:" + v("vweb"));
        L.push("END:VCARD"); return L.join("\r\n");
      case "tel": var p = phone(v("tel")); return p ? "tel:" + p : "";
      case "mail": if (!v("mto")) return ""; var q = []; if (v("msub")) q.push("subject=" + encodeURIComponent(v("msub"))); if (v("mbody")) q.push("body=" + encodeURIComponent(v("mbody")));
        return "mailto:" + v("mto") + (q.length ? "?" + q.join("&") : "");
    }
    return "";
  }
  function lum(hex) { var c = [1, 3, 5].map(function (i) { var x = parseInt(hex.substr(i, 2), 16) / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; }
  function colors() { return { fg: $("#fg").value, bg: $("#bgc").value, transparent: $("#transp").checked }; }
  function margin() { return +$("#margin").value; }

  function render() {
    clearTimeout(timer);
    timer = setTimeout(draw, 120);
  }
  function draw() {
    urlNote = "";
    var data = payload();
    payloadEl.textContent = data || "—";
    if (!data) { box.innerHTML = '<p class="muted" style="margin:0;text-align:center;font-size:var(--fs-sm)">Bilgileri doldur, QR kod burada oluşsun.</p>'; matrix = null; setDl(false); msg.innerHTML = urlNote === "bad" ? '<span style="color:var(--warn)">Bu bir web adresi gibi görünmüyor. Düz yazı için “Metin” türünü seç.</span>' : ""; return; }
    (lib ? Promise.resolve(lib) : FT.load("qrcode", "qrcode").then(function (q) { lib = q; return q; })).then(function (qrcode) {
      var qr = qrcode(0, ec.get());
      qr.addData(unescape(encodeURIComponent(data)), "Byte");
      try { qr.make(); } catch (e) { throw new FT.Error("İçerik bu hata düzeltme seviyesi için çok uzun. Metni kısalt ya da seviyeyi L yap."); }
      var n = qr.getModuleCount(), m = [];
      for (var r = 0; r < n; r++) { m[r] = []; for (var c = 0; c < n; c++) m[r][c] = qr.isDark(r, c); }
      matrix = m;
      box.innerHTML = svg(512);
      var k = colors(), cr = (Math.max(lum(k.fg), lum(k.bg)) + 0.05) / (Math.min(lum(k.fg), lum(k.bg)) + 0.05);
      var warn = [];
      if (cr < 3) warn.push("Renk kontrastı düşük; bazı telefonlar okuyamayabilir.");
      if (lum(k.fg) > lum(k.bg)) warn.push("Açık renkli kod koyu zeminde bazı okuyucularda çalışmaz; koyu kod + açık zemin daha güvenli.");
      if (urlNote && type.get() === "url") warn.unshift(urlNote);
      msg.innerHTML = (warn.length ? '<span style="color:var(--warn)">' + warn.join(" ") + "</span> " : "") + '<span class="muted">' + n + "×" + n + " modül · " + new Blob([data]).size + " bayt</span>";
      setDl(true);
    }).catch(function (e) { matrix = null; setDl(false); box.innerHTML = ""; msg.innerHTML = '<span style="color:var(--danger)">' + FT.esc(FT.friendly(e)) + "</span>"; });
  }
  function svg(px) {
    var n = matrix.length, mg = margin(), s = n + mg * 2, k = colors(), d = "";
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (matrix[r][c]) {
      var run = 1; while (c + run < n && matrix[r][c + run]) run++;
      d += "M" + (c + mg) + " " + (r + mg) + "h" + run + "v1h-" + run + "z"; c += run - 1;
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + s + " " + s + '"' + (px ? ' width="' + px + '" height="' + px + '"' : "") + ' shape-rendering="crispEdges" role="img" aria-label="QR kod">' +
      (k.transparent ? "" : '<rect width="' + s + '" height="' + s + '" fill="' + k.bg + '"/>') + '<path d="' + d + '" fill="' + k.fg + '"/></svg>';
  }
  function png() {
    var n = matrix.length, mg = margin(), s = n + mg * 2, want = +$("#px").value, sc = Math.max(1, Math.floor(want / s)), k = colors();
    var c = document.createElement("canvas"); c.width = c.height = s * sc;
    var x = c.getContext("2d");
    if (!k.transparent) { x.fillStyle = k.bg; x.fillRect(0, 0, c.width, c.height); }
    x.fillStyle = k.fg;
    for (var r = 0; r < n; r++) for (var col = 0; col < n; col++) if (matrix[r][col]) x.fillRect((col + mg) * sc, (r + mg) * sc, sc, sc);
    return FT.toBlob(c, "image/png");
  }
  function setDl(on) { $("#dlPng").disabled = !on; $("#dlSvg").disabled = !on; }
  function fname() { var t = type.get(); return "qr-" + ({ url: "link", text: "metin", wifi: "wifi", wa: "whatsapp", vcard: "kartvizit", tel: "telefon", mail: "eposta" })[t]; }
  $("#dlPng").addEventListener("click", function () { if (!matrix) return; png().then(function (b) { UI.download(b, fname() + ".png"); FT.track("qr-kod-olusturucu", { type: type.get(), fmt: "png" }); }); });
  $("#dlSvg").addEventListener("click", function () { if (!matrix) return; UI.download(new Blob([svg(0)], { type: "image/svg+xml" }), fname() + ".svg"); FT.track("qr-kod-olusturucu", { type: type.get(), fmt: "svg" }); });
  form.addEventListener("input", render);
  form.addEventListener("change", render);
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  $("#fg").addEventListener("input", function () { $("#fgTxt").value = this.value; });
  $("#bgc").addEventListener("input", function () { $("#bgTxt").value = this.value; });
  [["fgTxt", "fg"], ["bgTxt", "bgc"]].forEach(function (p) { $("#" + p[0]).addEventListener("change", function () { if (/^#[0-9a-f]{6}$/i.test(this.value)) $("#" + p[1]).value = this.value; else this.value = $("#" + p[1]).value; render(); }); });
  $("#swap").addEventListener("click", function () { var a = $("#fg").value; $("#fg").value = $("#bgc").value; $("#bgc").value = a; $("#fgTxt").value = $("#fg").value; $("#bgTxt").value = $("#bgc").value; render(); });
  draw();
});
