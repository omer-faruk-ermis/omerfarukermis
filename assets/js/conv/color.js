/* Renk dönüşümleri (HEX/RGB/HSL/HSV/CMYK), WCAG kontrast, görselden palet (k-means). Node'da da çalışır. */
(function (g, f) { var m = f(); if (typeof module === "object" && module.exports) module.exports = m; else g.Color = m; })(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var clamp = function (x, a, b) { return Math.min(b, Math.max(a, x)); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };

  function hex(c) {
    var h = "#" + [c.r, c.g, c.b].map(function (x) { return ("0" + Math.round(x).toString(16)).slice(-2); }).join("");
    if (c.a != null && c.a < 1) h += ("0" + Math.round(c.a * 255).toString(16)).slice(-2);
    return h.toUpperCase();
  }
  function rgbToHsl(c) {
    var r = c.r / 255, g = c.g / 255, b = c.b / 255, max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, h = 0, s = 0, d = max - min;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60; if (h < 0) h += 360;
    }
    return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
  }
  function hslToRgb(h, s, l) {
    s /= 100; l /= 100; h = ((h % 360) + 360) % 360;
    var c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2, rgb;
    if (h < 60) rgb = [c, x, 0]; else if (h < 120) rgb = [x, c, 0]; else if (h < 180) rgb = [0, c, x];
    else if (h < 240) rgb = [0, x, c]; else if (h < 300) rgb = [x, 0, c]; else rgb = [c, 0, x];
    return { r: Math.round((rgb[0] + m) * 255), g: Math.round((rgb[1] + m) * 255), b: Math.round((rgb[2] + m) * 255) };
  }
  function rgbToHsv(c) {
    var r = c.r / 255, g = c.g / 255, b = c.b / 255, max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
    var hh = rgbToHsl(c).h;
    return { h: hh, s: Math.round(max ? d / max * 100 : 0), v: Math.round(max * 100) };
  }
  function rgbToCmyk(c) {
    var r = c.r / 255, g = c.g / 255, b = c.b / 255, k = 1 - Math.max(r, g, b);
    if (k >= 1) return { c: 0, m: 0, y: 0, k: 100 };
    return { c: Math.round((1 - r - k) / (1 - k) * 100), m: Math.round((1 - g - k) / (1 - k) * 100), y: Math.round((1 - b - k) / (1 - k) * 100), k: Math.round(k * 100) };
  }
  function cmykToRgb(c, m, y, k) {
    c /= 100; m /= 100; y /= 100; k /= 100;
    return { r: Math.round(255 * (1 - c) * (1 - k)), g: Math.round(255 * (1 - m) * (1 - k)), b: Math.round(255 * (1 - y) * (1 - k)) };
  }
  var NAMED = { black: "000000", white: "ffffff", red: "ff0000", green: "008000", lime: "00ff00", blue: "0000ff", yellow: "ffff00", cyan: "00ffff", aqua: "00ffff", magenta: "ff00ff", fuchsia: "ff00ff", gray: "808080", grey: "808080", silver: "c0c0c0", maroon: "800000", olive: "808000", purple: "800080", teal: "008080", navy: "000080", orange: "ffa500", pink: "ffc0cb", brown: "a52a2a", gold: "ffd700", indigo: "4b0082", violet: "ee82ee", coral: "ff7f50", tomato: "ff6347", turquoise: "40e0d0", beige: "f5f5dc", ivory: "fffff0", khaki: "f0e68c", crimson: "dc143c", salmon: "fa8072", lavender: "e6e6fa", chocolate: "d2691e", tan: "d2b48c", orchid: "da70d6", plum: "dda0dd", skyblue: "87ceeb", steelblue: "4682b4", royalblue: "4169e1", darkgreen: "006400", darkblue: "00008b", darkred: "8b0000", lightgray: "d3d3d3", lightblue: "add8e6", transparent: "00000000",
    siyah: "000000", beyaz: "ffffff", kirmizi: "ff0000", kırmızı: "ff0000", yesil: "008000", yeşil: "008000", mavi: "0000ff", sari: "ffff00", sarı: "ffff00", turuncu: "ffa500", mor: "800080", pembe: "ffc0cb", gri: "808080", kahverengi: "a52a2a", lacivert: "000080", turkuaz: "40e0d0", altin: "ffd700", altın: "ffd700", bordo: "800000" };

  /* Esnek okuma: #fff, #ffffff, #ffffff80, fff, rgb(…), rgba(…), hsl(…), cmyk(…), "255, 0, 0", renk adı */
  function parse(input) {
    var s = String(input || "").trim().toLowerCase();
    if (!s) return null;
    var num = function (x) { return parseFloat(String(x).replace(",", ".")); };
    var m;
    if (NAMED[s.replace(/\s/g, "")]) s = "#" + NAMED[s.replace(/\s/g, "")];
    if ((m = s.match(/^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/))) {
      var h = m[1];
      if (h.length <= 4) h = h.split("").map(function (c) { return c + c; }).join("");
      return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: h.length === 8 ? Math.round(parseInt(h.slice(6, 8), 16) / 255 * 100) / 100 : 1 };
    }
    var inner = s.match(/^([a-z]+)?\s*\(?\s*([^)]*)\)?$/);
    if (!inner) return null;
    var fn = inner[1] || "rgb", args = inner[2].split(/[\s,/]+/).filter(Boolean);
    var pct = function (x, max) { return /%$/.test(x) ? num(x) / 100 * max : num(x); };
    if ((fn === "rgb" || fn === "rgba") && args.length >= 3) {
      var c = { r: pct(args[0], 255), g: pct(args[1], 255), b: pct(args[2], 255), a: args[3] != null ? pct(args[3], 1) : 1 };
      if ([c.r, c.g, c.b, c.a].some(function (x) { return !isFinite(x); })) return null;
      return { r: clamp(Math.round(c.r), 0, 255), g: clamp(Math.round(c.g), 0, 255), b: clamp(Math.round(c.b), 0, 255), a: clamp(c.a, 0, 1) };
    }
    if ((fn === "hsl" || fn === "hsla") && args.length >= 3) {
      var hh = num(args[0]), ss = num(args[1]), ll = num(args[2]);
      if (![hh, ss, ll].every(isFinite)) return null;
      var o = hslToRgb(hh, clamp(ss, 0, 100), clamp(ll, 0, 100)); o.a = args[3] != null ? clamp(pct(args[3], 1), 0, 1) : 1; return o;
    }
    if ((fn === "hsv" || fn === "hsb") && args.length >= 3) {
      var H = num(args[0]), S = clamp(num(args[1]), 0, 100) / 100, V = clamp(num(args[2]), 0, 100) / 100;
      if (![H, S, V].every(isFinite)) return null;
      var L = V * (1 - S / 2), SL = (L === 0 || L === 1) ? 0 : (V - L) / Math.min(L, 1 - L);
      var q = hslToRgb(H, SL * 100, L * 100); q.a = 1; return q;
    }
    if (fn === "cmyk" && args.length >= 4) {
      var v4 = args.slice(0, 4).map(num);
      if (!v4.every(isFinite)) return null;
      var k = cmykToRgb.apply(null, v4.map(function (x) { return clamp(x, 0, 100); })); k.a = 1; return k;
    }
    return null;
  }
  function formats(c) {
    var hsl = rgbToHsl(c), hsv = rgbToHsv(c), cmyk = rgbToCmyk(c), a = c.a == null ? 1 : c.a;
    return {
      hex: hex({ r: c.r, g: c.g, b: c.b }) + (a < 1 ? ("0" + Math.round(a * 255).toString(16)).slice(-2).toUpperCase() : ""),
      rgb: a < 1 ? "rgba(" + c.r + ", " + c.g + ", " + c.b + ", " + r1(a * 100) / 100 + ")" : "rgb(" + c.r + ", " + c.g + ", " + c.b + ")",
      hsl: a < 1 ? "hsla(" + hsl.h + ", " + hsl.s + "%, " + hsl.l + "%, " + r1(a * 100) / 100 + ")" : "hsl(" + hsl.h + ", " + hsl.s + "%, " + hsl.l + "%)",
      hsv: "hsv(" + hsv.h + ", " + hsv.s + "%, " + hsv.v + "%)",
      cmyk: "cmyk(" + cmyk.c + "%, " + cmyk.m + "%, " + cmyk.y + "%, " + cmyk.k + "%)"
    };
  }
  /* WCAG 2.x göreli parlaklık ve kontrast */
  function luminance(c) {
    var f = function (v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  }
  function contrast(a, b) {
    var l1 = luminance(a), l2 = luminance(b), hi = Math.max(l1, l2), lo = Math.min(l1, l2);
    return (hi + 0.05) / (lo + 0.05);
  }
  function wcag(ratio) {
    return { aaNormal: ratio >= 4.5, aaLarge: ratio >= 3, aaaNormal: ratio >= 7, aaaLarge: ratio >= 4.5, ui: ratio >= 3 };
  }
  /* HSL açıklığı değiştirerek ton skalası */
  function shades(c, n) {
    n = n || 9; var hsl = rgbToHsl(c), out = [];
    for (var i = 1; i <= n; i++) { var l = Math.round(i * 100 / (n + 1)); out.push(hex(hslToRgb(hsl.h, hsl.s, 100 - l))); }
    return out;
  }
  function mix(a, b, t) { return { r: Math.round(a.r + (b.r - a.r) * t), g: Math.round(a.g + (b.g - a.g) * t), b: Math.round(a.b + (b.b - a.b) * t) }; }

  /* Görsel pikselinden palet: data = RGBA Uint8 dizisi. k-means++ benzeri sabit tohumlu başlatma (deterministik) */
  function palette(data, k, iter) {
    k = k || 6; iter = iter || 12;
    var px = [];
    for (var i = 0; i < data.length; i += 4) { if (data[i + 3] < 128) continue; px.push([data[i], data[i + 1], data[i + 2]]); }
    if (!px.length) return [];
    var d2 = function (p, q) { var a = p[0] - q[0], b = p[1] - q[1], c = p[2] - q[2]; return a * a + b * b + c * c; };
    /* başlangıç: en uzak nokta seçimi (farthest-first), ilk merkez ortalama */
    var mean = [0, 0, 0]; px.forEach(function (p) { mean[0] += p[0]; mean[1] += p[1]; mean[2] += p[2]; });
    var cent = [[mean[0] / px.length, mean[1] / px.length, mean[2] / px.length]];
    var step = Math.max(1, Math.floor(px.length / 4000));
    while (cent.length < k) {
      var best = null, bd = -1;
      for (var j = 0; j < px.length; j += step) {
        var md = Infinity; for (var c = 0; c < cent.length; c++) md = Math.min(md, d2(px[j], cent[c]));
        if (md > bd) { bd = md; best = px[j]; }
      }
      if (!best || bd < 1) break;
      cent.push(best.slice());
    }
    var counts;
    for (var it = 0; it < iter; it++) {
      var sum = cent.map(function () { return [0, 0, 0]; }); counts = cent.map(function () { return 0; });
      for (var q = 0; q < px.length; q++) {
        var bi = 0, bv = Infinity;
        for (var cc = 0; cc < cent.length; cc++) { var dd = d2(px[q], cent[cc]); if (dd < bv) { bv = dd; bi = cc; } }
        sum[bi][0] += px[q][0]; sum[bi][1] += px[q][1]; sum[bi][2] += px[q][2]; counts[bi]++;
      }
      cent = cent.map(function (ce, x) { return counts[x] ? [sum[x][0] / counts[x], sum[x][1] / counts[x], sum[x][2] / counts[x]] : ce; });
    }
    return cent.map(function (ce, x) { return { hex: hex({ r: ce[0], g: ce[1], b: ce[2] }), share: counts[x] / px.length }; })
      .filter(function (p) { return p.share > 0; })
      .sort(function (a, b) { return b.share - a.share; });
  }
  return { parse: parse, hex: hex, formats: formats, rgbToHsl: rgbToHsl, hslToRgb: hslToRgb, rgbToHsv: rgbToHsv, rgbToCmyk: rgbToCmyk, cmykToRgb: cmykToRgb, luminance: luminance, contrast: contrast, wcag: wcag, shades: shades, mix: mix, palette: palette };
});
