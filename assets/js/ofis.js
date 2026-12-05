/* Ofis araçları (PDF↔Word, Excel → PDF, kırpma, birleştirme) için ortak yükleyici.
   filetools.js'ten sonra (defer) yüklenir. Hiçbir dosya sunucuya gönderilmez. window.OF */
(function () {
  "use strict";
  var J = "https://cdn.jsdelivr.net/npm/";
  var LIB = {
    docx: [J + "docx@8.5.0/build/index.umd.js", "docx"],
    mammoth: [J + "mammoth@1.8.0/mammoth.browser.min.js", "mammoth"],
    xlsx: [J + "xlsx@0.18.5/dist/xlsx.full.min.js", "XLSX"],
    jspdf: [J + "jspdf@2.5.2/dist/jspdf.umd.min.js", "jspdf"],
    autotable: [J + "jspdf-autotable@3.8.4/dist/jspdf.plugin.autotable.min.js", "jspdf"],
    html2pdf: [J + "html2pdf.js@0.10.2/dist/html2pdf.bundle.min.js", "html2pdf"],
    cropper: [J + "cropperjs@1.6.2/dist/cropper.min.js", "Cropper"]
  };
  var CSS = { cropper: J + "cropperjs@1.6.2/dist/cropper.min.css" };
  var FONTS = {
    regular: J + "@expo-google-fonts/roboto@0.2.3/Roboto_400Regular.ttf",
    bold: J + "@expo-google-fonts/roboto@0.2.3/Roboto_700Bold.ttf"
  };
  var cache = {};
  function css(name) {
    if (!CSS[name] || document.querySelector('link[data-of="' + name + '"]')) return;
    var l = document.createElement("link"); l.rel = "stylesheet"; l.href = CSS[name]; l.setAttribute("data-of", name);
    document.head.appendChild(l);
  }
  function load(name) {
    if (name === "pdfjs") return FT.pdfjs();
    if (name === "fonts") return fonts();
    var l = LIB[name]; if (!l) return Promise.reject(new Error(name));
    css(name);
    if (cache[name]) return cache[name];
    cache[name] = UI.load(l[0]).then(function () {
      var g = window[l[1]];
      if (!g) throw new FT.Error("Gerekli kütüphane yüklenemedi. İnternet bağlantını kontrol edip sayfayı yenile.");
      return g;
    }, function () {
      delete cache[name];
      throw new FT.Error("Araç bileşeni indirilemedi. İnternet bağlantını kontrol edip tekrar dene (dosyan yine de cihazından çıkmaz).");
    });
    return cache[name];
  }
  function all(names) { return names.reduce(function (p, n) { return p.then(function (acc) { return load(n).then(function (g) { acc.push(g); return acc; }); }); }, Promise.resolve([])); }
  /* Türkçe karakterli PDF için Roboto TTF (base64) */
  var fontP = null;
  function b64(ab) {
    var u = new Uint8Array(ab), s = "", CH = 0x8000;
    for (var i = 0; i < u.length; i += CH) s += String.fromCharCode.apply(null, u.subarray(i, i + CH));
    return btoa(s);
  }
  function fonts() {
    if (fontP) return fontP;
    fontP = Promise.all([FONTS.regular, FONTS.bold].map(function (u) {
      return fetch(u).then(function (r) { if (!r.ok) throw new Error("font"); return r.arrayBuffer(); }).then(b64);
    })).then(function (a) { return { regular: a[0], bold: a[1] }; }, function () {
      fontP = null;
      throw new FT.Error("Türkçe yazı tipi indirilemedi. İnternet bağlantını kontrol edip tekrar dene.");
    });
    return fontP;
  }
  function addFonts(doc, f) {
    doc.addFileToVFS("Roboto-Regular.ttf", f.regular); doc.addFont("Roboto-Regular.ttf", "Roboto", "normal");
    doc.addFileToVFS("Roboto-Bold.ttf", f.bold); doc.addFont("Roboto-Bold.ttf", "Roboto", "bold");
    doc.setFont("Roboto", "normal");
  }
  /* sayfa açılıp tarayıcı boşa çıkınca kütüphaneleri önceden indir (sonra internet kesilse de çalışır) */
  function preload(names) {
    var run = function () { names.reduce(function (p, n) { return p.then(function () { return load(n); }).catch(function () {}); }, Promise.resolve()); };
    var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 1200); };
    var go = function () { idle(run, { timeout: 4000 }); };
    if (document.readyState === "complete") go(); else window.addEventListener("load", go);
  }
  window.OF = { LIB: LIB, load: load, all: all, fonts: fonts, addFonts: addFonts, preload: preload };
})();
