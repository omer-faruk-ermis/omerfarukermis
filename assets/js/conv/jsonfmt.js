/* JSON doğrulama (satır:sütun + Türkçe hata), biçimlendirme, küçültme, anahtar sıralama. Node'da da çalışır.
   Doğrulama kendi küçük ayrıştırıcımızla yapılır; tarayıcıların farklı hata mesajlarına bağlı kalmayız. */
(function (g, f) { var m = f(); if (typeof module === "object" && module.exports) module.exports = m; else g.JsonFmt = m; })(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  function JErr(msg, pos) { this.message = msg; this.pos = pos; }

  function check(src) {
    var i = 0, n = src.length;
    var ch = function () { return src[i]; };
    var desc = function (c) { return c === undefined ? "metnin sonu" : c === "\n" ? "satır sonu" : "“" + c + "”"; };
    var fail = function (msg) {
      if (src[i] === "/" && (src[i + 1] === "/" || src[i + 1] === "*")) msg = "JSON yorum satırı (// veya /* */) desteklemez; yorumu silin.";
      throw new JErr(msg, i);
    };
    function ws() { while (i < n && (src[i] === " " || src[i] === "\t" || src[i] === "\n" || src[i] === "\r")) i++; }
    function value(depth) {
      if (depth > 500) fail("İç içe yapı çok derin.");
      ws();
      var c = ch();
      if (c === "{") return obj(depth);
      if (c === "[") return arr(depth);
      if (c === '"') return str();
      if (c === "-" || (c >= "0" && c <= "9")) return num();
      if (src.startsWith("true", i)) { i += 4; return; }
      if (src.startsWith("false", i)) { i += 5; return; }
      if (src.startsWith("null", i)) { i += 4; return; }
      if (c === "'") fail("Tek tırnak kullanılmış. JSON'da metinler çift tırnakla (\") yazılır.");
      if (c === "}" || c === "]") fail("Değer bekleniyordu ama " + desc(c) + " geldi. Fazladan bir virgül olabilir.");
      if (src.startsWith("undefined", i) || src.startsWith("NaN", i) || src.startsWith("Infinity", i)) fail("undefined, NaN ve Infinity JSON'da geçerli değildir.");
      if (c === "/" ) fail("JSON yorum satırı (// veya /* */) desteklemez.");
      fail("Değer bekleniyordu ama " + desc(c) + " geldi.");
    }
    function obj(depth) {
      i++; ws();
      if (ch() === "}") { i++; return; }
      for (;;) {
        ws();
        if (ch() === "}") fail("Son öğeden sonra fazladan virgül var.");
        if (ch() !== '"') fail(ch() === "'" ? "Anahtar tek tırnakla yazılmış; çift tırnak (\") kullanın." : "Anahtar çift tırnak içinde olmalı, " + desc(ch()) + " geldi.");
        str(); ws();
        if (ch() !== ":") fail("Anahtardan sonra iki nokta (:) bekleniyordu, " + desc(ch()) + " geldi.");
        i++; value(depth + 1); ws();
        if (ch() === ",") { i++; continue; }
        if (ch() === "}") { i++; return; }
        fail("Virgül (,) ya da kapanış süslü parantezi (}) bekleniyordu, " + desc(ch()) + " geldi.");
      }
    }
    function arr(depth) {
      i++; ws();
      if (ch() === "]") { i++; return; }
      for (;;) {
        ws();
        if (ch() === "]") fail("Son öğeden sonra fazladan virgül var.");
        value(depth + 1); ws();
        if (ch() === ",") { i++; continue; }
        if (ch() === "]") { i++; return; }
        fail("Virgül (,) ya da kapanış köşeli parantezi (]) bekleniyordu, " + desc(ch()) + " geldi.");
      }
    }
    function str() {
      i++;
      while (i < n) {
        var c = src[i];
        if (c === '"') { i++; return; }
        if (c === "\\") {
          var e = src[i + 1];
          if (e === "u") { if (!/^[0-9a-fA-F]{4}$/.test(src.substr(i + 2, 4))) { i++; fail("Geçersiz \\u kaçış dizisi."); } i += 6; continue; }
          if ('"\\/bfnrt'.indexOf(e) < 0) { i++; fail("Geçersiz kaçış karakteri: \\" + (e || "")); }
          i += 2; continue;
        }
        if (c === "\n" || c === "\r") fail("Metin kapanmadan satır bitti; kapanış tırnağı eksik.");
        if (c < " ") fail("Metin içinde kaçışsız kontrol karakteri var (sekme yerine \\t yazın).");
        i++;
      }
      fail("Metin kapanmadan dosya bitti; kapanış tırnağı eksik.");
    }
    function num() {
      var m = /^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?/.exec(src.slice(i, i + 400));
      if (!m) fail("Geçersiz sayı.");
      i += m[0].length;
      if (/[0-9.]/.test(ch() || "")) fail("Geçersiz sayı biçimi (baştaki sıfır ya da fazladan nokta).");
    }
    ws();
    if (i >= n) throw new JErr("Metin boş.", 0);
    value(0); ws();
    if (i < n) fail("JSON bitti ama sonrasında " + desc(ch()) + " var. Birden fazla kök değer olabilir ya da bir virgül eksik.");
  }

  function lineCol(src, pos) {
    var line = 1, col = 1;
    for (var k = 0; k < pos && k < src.length; k++) { if (src[k] === "\n") { line++; col = 1; } else col++; }
    return { line: line, col: col };
  }
  /* -> {ok:true, value} | {ok:false, message, pos, line, col, excerpt} */
  function validate(src) {
    src = String(src == null ? "" : src).replace(/^﻿/, "");
    try { check(src); }
    catch (e) {
      if (!(e instanceof JErr)) throw e;
      var lc = lineCol(src, e.pos), lines = src.split("\n");
      return { ok: false, message: e.message, pos: e.pos, line: lc.line, col: lc.col, excerpt: lines[lc.line - 1] || "" };
    }
    return { ok: true, value: JSON.parse(src) };
  }
  function sortKeys(v) {
    if (Array.isArray(v)) return v.map(sortKeys);
    if (v && typeof v === "object") { var o = {}; Object.keys(v).sort(function (a, b) { return a.localeCompare(b, "tr"); }).forEach(function (k) { o[k] = sortKeys(v[k]); }); return o; }
    return v;
  }
  function format(src, indent, opts) {
    var r = validate(src); if (!r.ok) return r;
    var v = opts && opts.sort ? sortKeys(r.value) : r.value;
    r.text = JSON.stringify(v, null, indent == null ? 2 : indent); return r;
  }
  function minify(src, opts) {
    var r = validate(src); if (!r.ok) return r;
    var v = opts && opts.sort ? sortKeys(r.value) : r.value;
    r.text = JSON.stringify(v); return r;
  }
  function stats(v) {
    var s = { objects: 0, arrays: 0, keys: 0, values: 0, depth: 0 };
    (function walk(x, d) {
      s.depth = Math.max(s.depth, d);
      if (Array.isArray(x)) { s.arrays++; x.forEach(function (y) { walk(y, d + 1); }); }
      else if (x && typeof x === "object") { s.objects++; Object.keys(x).forEach(function (k) { s.keys++; walk(x[k], d + 1); }); }
      else s.values++;
    })(v, 0);
    return s;
  }
  return { validate: validate, format: format, minify: minify, sortKeys: sortKeys, stats: stats, lineCol: lineCol };
});
