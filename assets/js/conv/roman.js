/* Romen rakamı <-> sayı (1-3999), doğrulama ve açıklama. Node'da da çalışır. */
(function (g, f) { var m = f(); if (typeof module === "object" && module.exports) module.exports = m; else g.Roman = m; })(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var PAIRS = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  var VAL = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  var STRICT = /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/;

  function toRoman(n) {
    if (typeof n === "string") n = n.trim() === "" ? NaN : Number(n.replace(/\./g, ""));
    if (!Number.isInteger(n)) throw new Error("Tam sayı girin.");
    if (n < 1 || n > 3999) throw new Error("Romen rakamları 1 ile 3999 arasında yazılır.");
    var out = "";
    for (var i = 0; i < PAIRS.length; i++) while (n >= PAIRS[i][0]) { out += PAIRS[i][1]; n -= PAIRS[i][0]; }
    return out;
  }
  /* basamak açıklaması: 1987 -> [["M",1000],["CM",900],["LXXX",80],["VII",7]] */
  function parts(n) {
    var res = [], div = [1000, 100, 10, 1];
    div.forEach(function (d) {
      var v = Math.floor(n / d) % 10 * d;
      if (v) res.push([toRoman(v), v]);
    });
    return res;
  }
  /* Gevşek okuma: değer + standart mı? IIII, VX gibi yazımlar da sayılır ama strict=false döner */
  function fromRoman(s) {
    s = String(s || "").trim().toUpperCase().replace(/\s+/g, "");
    if (!s) throw new Error("Romen rakamı girin.");
    if (!/^[IVXLCDM]+$/.test(s)) {
      var bad = s.match(/[^IVXLCDM]/)[0];
      throw new Error("“" + bad + "” bir Romen rakamı değil. Kullanılabilen harfler: I, V, X, L, C, D, M.");
    }
    var total = 0;
    for (var i = 0; i < s.length; i++) {
      var v = VAL[s[i]], nx = VAL[s[i + 1]] || 0;
      total += v < nx ? -v : v;
    }
    var strict = STRICT.test(s);
    var canonical = total >= 1 && total <= 3999 ? toRoman(total) : null;
    return { value: total, strict: strict && canonical === s, canonical: canonical };
  }
  /* Tarihi Romen rakamına çevir: "06.11.2026" -> "VI.XI.MMXXVI" */
  function date(d, m, y, sep) {
    sep = sep == null ? "." : sep;
    return [toRoman(d), toRoman(m), toRoman(y)].join(sep);
  }
  return { toRoman: toRoman, fromRoman: fromRoman, parts: parts, date: date };
});
