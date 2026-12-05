/* /renk-kodu-donusturucu/ arayüzü: format dönüşümü, tonlar, WCAG kontrast, görselden palet. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var KEYS = ["hex", "rgb", "hsl", "hsv", "cmyk"], cur = null, used = false;

  function setColor(c, from) {
    if (!c) return;
    cur = c;
    var f = Color.formats(c), hex6 = Color.hex({ r: c.r, g: c.g, b: c.b });
    KEYS.forEach(function (k) { var el = $("#c-" + k); if (el !== from) { el.value = f[k]; el.removeAttribute("aria-invalid"); } });
    $("#cSwatch").style.background = f.rgb;
    $("#cPick").value = hex6.toLowerCase();
    var white = Color.contrast(c, { r: 255, g: 255, b: 255 }), black = Color.contrast(c, { r: 0, g: 0, b: 0 });
    $("#cName").textContent = hex6 + " · üstünde " + (white >= black ? "beyaz" : "siyah") + " yazı okunur";
    $("#cShades").innerHTML = Color.shades(c, 9).map(function (h) { return '<button type="button" data-hex="' + h + '" style="background:' + h + '" title="' + h + '" aria-label="' + h + ' rengini seç"><span>' + h.slice(1) + "</span></button>"; }).join("");
    try { history.replaceState(null, "", "?renk=" + hex6.slice(1)); } catch (e) {}
    if (!used && from) { used = true; setTimeout(function () { UI.track("tool_use", { tool: "renk-kodu-donusturucu" }); }, 1000); }
  }
  KEYS.forEach(function (k) {
    var el = $("#c-" + k);
    el.addEventListener("input", function () {
      var c = Color.parse(el.value);
      if (c) setColor(c, el); else el.setAttribute("aria-invalid", "true");
    });
    el.addEventListener("blur", function () { if (cur) setColor(cur, null); });
  });
  $("#cPick").addEventListener("input", function () { setColor(Color.parse(this.value), this); });
  document.addEventListener("click", function (e) {
    var cp = e.target.closest("[data-copy-fmt]");
    if (cp) { UI.copy($("#c-" + cp.dataset.copyFmt).value); return; }
    var s = e.target.closest("[data-hex]");
    if (s && s.closest("#cShades, #pPal")) { setColor(Color.parse(s.dataset.hex), s); window.scrollTo({ top: $("#cTop").getBoundingClientRect().top + scrollY - 90, behavior: "smooth" }); }
  });

  /* kontrast */
  function contrast() {
    var fg = Color.parse($("#kFg").value), bg = Color.parse($("#kBg").value);
    $("#kFg").toggleAttribute("aria-invalid", !fg); $("#kBg").toggleAttribute("aria-invalid", !bg);
    if (!fg || !bg) { $("#kRatio").textContent = "—"; $("#kBadges").innerHTML = ""; return; }
    $("#kFgPick").value = Color.hex(fg).toLowerCase().slice(0, 7); $("#kBgPick").value = Color.hex(bg).toLowerCase().slice(0, 7);
    var r = Color.contrast(fg, bg), w = Color.wcag(r);
    $("#kRatio").textContent = (Math.floor(r * 100) / 100).toFixed(2).replace(".", ",") + " : 1";
    var b = function (ok, t) { return '<span class="' + (ok ? "y" : "n") + '">' + (ok ? "✓ " : "✗ ") + t + "</span>"; };
    $("#kBadges").innerHTML = b(w.aaNormal, "AA normal metin") + b(w.aaLarge, "AA büyük metin") + b(w.aaaNormal, "AAA normal") + b(w.aaaLarge, "AAA büyük") + b(w.ui, "Arayüz öğeleri");
    var s = $("#kSample"); s.style.color = Color.formats(fg).rgb; s.style.background = Color.formats(bg).rgb;
    $("#kVerdict").textContent = r >= 7 ? "Mükemmel: her boyutta rahat okunur." : r >= 4.5 ? "İyi: normal metin için WCAG AA'yı geçer." : r >= 3 ? "Yalnız büyük başlık ve ikonlar için yeterli." : "Yetersiz: çoğu kişi zorlanarak okur.";
  }
  ["#kFg", "#kBg"].forEach(function (s) { $(s).addEventListener("input", contrast); });
  $("#kFgPick").addEventListener("input", function () { $("#kFg").value = this.value.toUpperCase(); contrast(); });
  $("#kBgPick").addEventListener("input", function () { $("#kBg").value = this.value.toUpperCase(); contrast(); });
  $("#kSwap").addEventListener("click", function () { var x = $("#kFg").value; $("#kFg").value = $("#kBg").value; $("#kBg").value = x; contrast(); });
  $("#kUse").addEventListener("click", function () { if (cur) { $("#kBg").value = Color.hex(cur); var bw = Color.contrast(cur, { r: 255, g: 255, b: 255 }) >= Color.contrast(cur, { r: 0, g: 0, b: 0 }); $("#kFg").value = bw ? "#FFFFFF" : "#000000"; contrast(); } });

  /* görselden palet */
  var palette = [];
  UI.dropzone($("#pDrop"), { accept: "image/*", onFiles: function (files) {
    var f = files[0]; if (!/^image\//.test(f.type)) { UI.toast("Bir görsel seç"); return; }
    var url = URL.createObjectURL(f), img = new Image();
    img.onload = function () {
      var k = Math.min(1, 160 / Math.max(img.naturalWidth, img.naturalHeight)), cv = document.createElement("canvas");
      cv.width = Math.max(1, Math.round(img.naturalWidth * k)); cv.height = Math.max(1, Math.round(img.naturalHeight * k));
      var ctx = cv.getContext("2d", { willReadFrequently: true }); ctx.drawImage(img, 0, 0, cv.width, cv.height);
      palette = Color.palette(ctx.getImageData(0, 0, cv.width, cv.height).data, +$("#pCount").value);
      $("#pImg").src = url; $("#pImg").hidden = false;
      $("#pPal").innerHTML = palette.map(function (p) { return '<button type="button" data-hex="' + p.hex + '" style="background:' + p.hex + '" title="' + p.hex + ' rengini seç"><b>' + p.hex + " · %" + Math.round(p.share * 100) + "</b></button>"; }).join("");
      $("#pRes").hidden = false;
      if (palette[0]) setColor(Color.parse(palette[0].hex), null);
      UI.track("tool_use", { tool: "renk-kodu-donusturucu", action: "palette" }); UI.done("Palet çıkarıldı");
    };
    img.src = url;
  } });
  $("#pCopy").addEventListener("click", function () { if (palette.length) UI.copy(palette.map(function (p) { return p.hex; }).join(", ")); });
  $("#pCss").addEventListener("click", function () { if (palette.length) UI.copy(":root {\n" + palette.map(function (p, i) { return "  --renk-" + (i + 1) + ": " + p.hex + ";"; }).join("\n") + "\n}"); });

  var q = new URLSearchParams(location.search).get("renk");
  setColor(Color.parse(q && /^[0-9a-f]{3,8}$/i.test(q) ? q : "#9BE564"), null);
  contrast();
});
