/* Kriptografik rastgelelik yardımcıları (tarayıcı + Node).
   crypto.getRandomValues + reddetme örneklemesi: modulo yanlılığı yok.
   Çark çevir, kura çekme, yazı tura ve rastgele sayı üretici bu dosyayı kullanır. */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Rastgele = api;
})(typeof self !== "undefined" ? self : this, function (root) {
  "use strict";
  var C = (root && root.crypto) || (typeof globalThis !== "undefined" && globalThis.crypto);
  var buf = new Uint32Array(64), pos = 64;

  function u32() {
    if (pos >= buf.length) { C.getRandomValues(buf); pos = 0; }
    return buf[pos++];
  }
  var TWO32 = 4294967296;

  /* [0, n) aralığında tamsayı, n ≤ 2^53 */
  function below(n) {
    n = Math.floor(n);
    if (!(n > 0)) throw new Error("Aralık geçersiz");
    if (n <= TWO32) {
      var lim = TWO32 - (TWO32 % n);
      var x;
      do { x = u32(); } while (x >= lim);
      return x % n;
    }
    if (n > Number.MAX_SAFE_INTEGER) throw new Error("Aralık çok büyük");
    var MAX = 9007199254740992; /* 2^53 */
    var lim2 = MAX - (MAX % n), y;
    do { y = (u32() & 0x1fffff) * TWO32 + u32(); } while (y >= lim2);
    return y % n;
  }
  /* [min, max] dahil */
  function int(min, max) {
    min = Math.ceil(min); max = Math.floor(max);
    if (max < min) { var t = min; min = max; max = t; }
    return min + below(max - min + 1);
  }
  /* [0,1) — 53 bit */
  function float() { return ((u32() & 0x1fffff) * TWO32 + u32()) / 9007199254740992; }
  /* ondalıklı: d basamak, uçlar dahil */
  function decimal(min, max, d) {
    var k = Math.pow(10, d || 0);
    return int(Math.round(min * k), Math.round(max * k)) / k;
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = below(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function pick(arr) { return arr[below(arr.length)]; }
  /* ağırlıklı seçim: index döndürür. weights ≥ 0 */
  function weighted(weights) {
    var total = 0, i;
    for (i = 0; i < weights.length; i++) total += Math.max(0, +weights[i] || 0);
    if (!(total > 0)) throw new Error("Ağırlık toplamı 0");
    /* tamsayı ağırlıkta tam adil; ondalıkta 1e6 hassasiyet */
    var scale = weights.every(function (w) { return Math.floor(w) === +w; }) ? 1 : 1e6;
    var T = Math.round(total * scale), r = below(T), acc = 0;
    for (i = 0; i < weights.length; i++) {
      acc += Math.round(Math.max(0, +weights[i] || 0) * scale);
      if (r < acc) return i;
    }
    return weights.length - 1;
  }
  /* [min,max] aralığından count adet TEKRARSIZ tamsayı */
  function unique(min, max, count) {
    min = Math.ceil(min); max = Math.floor(max);
    var range = max - min + 1;
    if (count > range) throw new Error("Aralıkta yeterli sayı yok");
    var out = [], i;
    if (range <= 2000000 && count > range / 8) {
      var pool = new Array(range);
      for (i = 0; i < range; i++) pool[i] = min + i;
      for (i = 0; i < count; i++) { var j = i + below(range - i), t = pool[i]; pool[i] = pool[j]; pool[j] = t; out.push(pool[i]); }
      return out;
    }
    var seen = new Set();
    while (out.length < count) { var v = min + below(range); if (!seen.has(v)) { seen.add(v); out.push(v); } }
    return out;
  }
  /* diziden count adet tekrarsız öğe (sıralı) */
  function sample(arr, count) {
    return unique(0, arr.length - 1, Math.min(count, arr.length)).map(function (i) { return arr[i]; });
  }
  return { u32: u32, below: below, int: int, float: float, decimal: decimal, shuffle: shuffle, pick: pick, weighted: weighted, unique: unique, sample: sample };
});
