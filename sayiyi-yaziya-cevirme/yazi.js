/* Sayıyı Türkçe yazıya çevirme — saf fonksiyonlar (tarayıcı + Node).
   BigInt ile 999 katrilyona kadar tam doğruluk. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.TRYazi = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var ONES = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"];
  var TENS = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"];
  var SCALES = ["", "bin", "milyon", "milyar", "trilyon", "katrilyon"];
  var MAX_DIGITS = SCALES.length * 3;

  function triple(n) {
    var h = Math.floor(n / 100), t = Math.floor(n % 100 / 10), o = n % 10, out = [];
    if (h) out.push(h === 1 ? "yüz" : ONES[h] + " yüz");
    if (t) out.push(TENS[t]);
    if (o) out.push(ONES[o]);
    return out.join(" ");
  }

  /* intStr: yalnız rakamlardan oluşan string (baştaki sıfırlar olabilir) */
  function integerWords(intStr) {
    intStr = String(intStr).replace(/^0+(?=\d)/, "");
    if (!/^\d+$/.test(intStr)) throw new Error("Geçersiz sayı");
    if (intStr.length > MAX_DIGITS) throw new Error("Sayı çok büyük (en fazla " + MAX_DIGITS + " basamak)");
    if (/^0+$/.test(intStr)) return "sıfır";
    var groups = [];
    for (var i = intStr.length; i > 0; i -= 3) groups.unshift(+intStr.slice(Math.max(0, i - 3), i));
    var parts = [];
    groups.forEach(function (g, idx) {
      if (!g) return;
      var scale = SCALES[groups.length - 1 - idx];
      if (scale === "bin" && g === 1) parts.push("bin");          /* "bir bin" denmez */
      else parts.push(triple(g) + (scale ? " " + scale : ""));
    });
    return parts.join(" ");
  }

  /* Kullanıcı girişini {neg, int, frac} parçalarına ayırır.
     Türkçe biçim: 1.250.300,45  — virgül ondalık, nokta binlik.
     Virgül yoksa: birden çok nokta → binlik; tek nokta + 3 hane → binlik (1.250); aksi halde ondalık (12.5). */
  function parse(input) {
    var s = String(input == null ? "" : input).trim().replace(/[\s  '’_]/g, "").replace(/(TL|₺|TRY|lira)$/i, "");
    if (!s) return null;
    var neg = false;
    if (/^[-−–]/.test(s)) { neg = true; s = s.slice(1); }
    else if (s[0] === "+") s = s.slice(1);
    var intPart, frac = "";
    if (s.indexOf(",") > -1) {
      if (s.split(",").length > 2) {
        /* 1,250,300.45 gibi İngilizce biçim */
        if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) { intPart = s.split(".")[0].replace(/,/g, ""); frac = s.split(".")[1] || ""; }
        else return null;
      } else {
        var p = s.split(",");
        intPart = p[0].replace(/\./g, ""); frac = p[1];
      }
    } else {
      var dots = s.split(".").length - 1;
      if (dots > 1) intPart = s.replace(/\./g, "");
      else if (dots === 1) {
        var q = s.split(".");
        if (q[1].length === 3 && q[0].length && q[0] !== "0") intPart = q[0] + q[1];
        else { intPart = q[0] || "0"; frac = q[1]; }
      } else intPart = s;
    }
    if (!/^\d+$/.test(intPart || "") || !/^\d*$/.test(frac)) return null;
    return { neg: neg, int: intPart.replace(/^0+(?=\d)/, ""), frac: frac };
  }

  /* Düz sayı: 3,14 → "üç virgül on dört"; 0,05 → "sıfır virgül sıfır beş" */
  function numberToWords(input) {
    var p = typeof input === "object" && input ? input : parse(input);
    if (!p) throw new Error("Geçersiz sayı");
    var out = integerWords(p.int);
    if (p.frac && /[1-9]/.test(p.frac)) {
      var f = p.frac.replace(/0+$/, "");
      var lead = f.match(/^0*/)[0].length;
      out += " virgül " + (lead ? Array(lead + 1).join("sıfır ") : "") + integerWords(f.slice(lead));
    }
    return (p.neg && out !== "sıfır" ? "eksi " : "") + out;
  }

  /* Kuruşa yuvarla (yarım yukarı), taşmayı tam kısma aktar */
  function toMoney(p) {
    var f = (p.frac + "000").slice(0, 3);
    var kurus = Math.round(+f / 10);
    var lira = BigInt(p.int || "0");
    if (kurus === 100) { kurus = 0; lira += 1n; }
    return { neg: p.neg, lira: lira.toString(), kurus: kurus };
  }

  var CURRENCIES = {
    lira: ["lira", "kuruş"],
    tl: ["Türk lirası", "kuruş"],
    tlKisa: ["TL", "kr"],
    usd: ["dolar", "sent"],
    eur: ["avro", "sent"],
    gbp: ["sterlin", "peni"]
  };

  /* opts: {currency:"lira", kurus:true, joined:false, full:false (para birimi dahil tamamen bitişik), hash:false (#…#), prefix:"" ("yalnız"), upper:false} */
  function amountToWords(input, opts) {
    opts = opts || {};
    var p = typeof input === "object" && input ? input : parse(input);
    if (!p) throw new Error("Geçersiz tutar");
    var m = toMoney(p);
    var cur = CURRENCIES[opts.currency || "lira"] || CURRENCIES.lira;
    var showKurus = opts.kurus !== false;
    var main = m.lira === "0" && m.kurus && showKurus ? "" : integerWords(m.lira);
    var sub = showKurus && m.kurus ? integerWords(String(m.kurus)) : "";
    if (opts.joined) { main = main.replace(/ /g, ""); sub = sub.replace(/ /g, ""); }
    var out = [];
    if (main) out.push(main + " " + cur[0]);
    if (sub) out.push(sub + " " + cur[1]);
    var s = out.join(" ");
    if (m.neg && s && (m.lira !== "0" || m.kurus)) s = "eksi " + s;
    if (opts.full) s = s.replace(/\s+/g, "").toLocaleLowerCase("tr-TR");
    if (opts.prefix) s = opts.prefix + " " + s;
    if (opts.hash) s = "#" + s + "#";
    if (opts.upper) s = s.toLocaleUpperCase("tr-TR");
    return s;
  }

  /* 1250300.45 → "1.250.300,45" */
  function formatTR(p) {
    var i = (p.int || "0").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (p.neg ? "-" : "") + i + (p.frac ? "," + p.frac : "");
  }

  return { parse: parse, integerWords: integerWords, numberToWords: numberToWords, amountToWords: amountToWords, toMoney: toMoney, formatTR: formatTR, MAX_DIGITS: MAX_DIGITS };
});
