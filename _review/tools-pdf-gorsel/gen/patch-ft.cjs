// Tek seferlik: filetools.js'e geri bildirim düzeltmelerini uygular (çalıştırıldı, tekrar çalıştırma)
const fs = require("fs"); const F = "C:/Youtube/omerfarukermis/assets/js/filetools.js"; let s = fs.readFileSync(F, "utf8");
function rep(a, b) { if (!s.includes(a)) { console.log("YOK:", a.slice(0, 70)); return; } s = s.replace(a, () => b); }
rep(`    if (bad.length) UI.toast((bad.length === 1 ? bad[0] : bad.length + " dosya") + ": " + (opts.typeMsg || "bu dosya türü desteklenmiyor"), 4200);
    if (big.length) UI.toast((big.length === 1 ? big[0] : big.length + " dosya") + " " + maxMB + " MB sınırını aşıyor; tarayıcı belleği yetmeyebilir.", 4200);
    return ok;`,
`    var msgs = [];
    if (bad.length) msgs.push((bad.length === 1 ? bad[0] : bad.length + " dosya") + " eklenmedi: " + (opts.typeMsg || "bu dosya türü desteklenmiyor") + ".");
    if (big.length) msgs.push((big.length === 1 ? big[0] : big.length + " dosya") + " " + maxMB + " MB sınırını aşıyor; tarayıcı belleği yetmeyebilir.");
    if (msgs.length) { UI.toast(msgs.join(" "), 4200); if (lastStatus) lastStatus.error(msgs.join(" ")); }
    return ok;`);
rep(`      var asked = 0;
      task.onPassword = function (update, reason) {
        asked++;
        var p = window.prompt((reason === 2 ? "Şifre yanlış. " : "") + (name ? name + " şifreli. " : "Bu PDF şifreli. ") + "Açmak için şifreyi yaz (şifre de cihazından çıkmaz):");
        if (p === null || asked > 4) { task.destroy(); return; }
        update(p);
      };`,
`      var asked = 0;
      task.onPassword = function (update, reason) {
        asked++;
        if (asked > 6) { task.destroy(); return; }
        askPassword(name, reason === 2).then(function (p) { if (p === null) task.destroy(); else update(p); });
      };`);
rep(`      var task = lib.getDocument({ data: u8.slice(), isEvalSupported: false });`,
`      var task = lib.getDocument({ data: u8.slice(), isEvalSupported: false, worker: pdfWorker(lib) });`);
rep(`  function pdfjs() {`, `  /* tek, paylaşılan pdf.js worker: sayfa açıkken bir kez kurulur, internet kesilse de çalışmaya devam eder */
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
  function pdfjs() {`);
rep(`  function status(el) {
    el.classList.add("ft-status");`, `  var lastStatus = null;
  /* mobil eylem çubuğundaki kısa durum satırı */
  function mini(text, kind) {
    var m = doc.querySelector(".ft-actionbar [data-mini]"); if (!m) return;
    if (text == null) { var c = doc.querySelector("#count") || doc.querySelector("#fmeta"); text = c ? c.textContent : ""; kind = ""; }
    m.textContent = text; m.className = "ft-mini" + (kind ? " is-" + kind : "");
  }
  function status(el) {
    el.classList.add("ft-status");`);
rep(`        if (text != null) msg.textContent = text;`, `        if (text != null) { msg.textContent = text; mini(text); }`);
rep(`      done: function (text) { el.hidden = false; bar.hidden = true; el.classList.remove("is-error"); el.classList.add("is-done"); msg.textContent = text; },
      error: function (e) { el.hidden = false; bar.hidden = true; el.classList.remove("is-done"); el.classList.add("is-error"); msg.textContent = typeof e === "string" ? e : friendly(e); if (window.console) console.warn(e); },
      reset: function () { el.hidden = true; el.classList.remove("is-error", "is-done"); msg.textContent = ""; }
    };
    return api;`, `      done: function (text) { el.hidden = false; bar.hidden = true; el.classList.remove("is-error"); el.classList.add("is-done"); msg.textContent = text; mini(text, "done"); },
      error: function (e) { el.hidden = false; bar.hidden = true; el.classList.remove("is-done"); el.classList.add("is-error"); msg.textContent = typeof e === "string" ? e : friendly(e); mini(msg.textContent, "error"); if (window.console) console.warn(e); },
      /* bağlantı içeren mesaj (yalnız kendi sabit metinlerimiz için) */
      html: function (h, kind) { el.hidden = false; bar.hidden = true; el.classList.remove("is-done", "is-error"); if (kind) el.classList.add("is-" + kind); msg.innerHTML = h; mini(msg.textContent, kind); },
      reset: function () { el.hidden = true; el.classList.remove("is-error", "is-done"); msg.textContent = ""; mini(null); }
    };
    lastStatus = api;
    return api;`);
rep(`  function pct(before, after) {`, `  /* Türkçe ondalıklı boyut: 2,66 MB */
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
  function pct(before, after) {`);
rep(`  function drop(zone, opts) {
    return UI.dropzone(zone, opts);
  }`, `  function drop(zone, opts) {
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
          if (f.hidden || f.closest("[hidden]")) return;
          var sel = f.querySelector("select"), on = f.querySelector('.seg [aria-pressed="true"]'), out = f.querySelector("output");
          if (sel) parts.push(sel.options[sel.selectedIndex].text.replace(/\\s*\\(.*$/, ""));
          else if (on) parts.push(on.textContent.replace(/\\s*\\(.*$/, ""));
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
    var names = m.content.split(/\\s+/).filter(Boolean);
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
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", function () { adv(); preload(); }); else { adv(); preload(); }`);
rep(`    load: load, jpegOrientation`, `    load: load, bytes: bytes, heicToJpeg: heicToJpeg, mini: mini, jpegOrientation`);
fs.writeFileSync(F, s);
