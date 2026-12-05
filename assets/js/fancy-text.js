/* Süslü yazı / ters yazı dönüşümleri — saf fonksiyonlar (tarayıcı + Node).
   window.FancyText = { styles, convert(id, text, opts), hasTurkish, graphemes, reverse, flip, mirror, ... }
   Türkçe: ç ş ğ ü ö İ (ve büyükleri) Unicode matematik alfabelerinde yok. Bu harfler NFD ile
   taban harf + birleşik işarete ayrılır (ç = c + U+0327), taban harf stillendirilir, işaret korunur.
   "keep" seçeneğinde Türkçe harf olduğu gibi bırakılır. Hiçbir karakter düşürülmez. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.FancyText = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var cp = String.fromCodePoint;
  var A = 65, a = 97, Z0 = 48;
  var TR_RE = /[çşğüöıİÇŞĞÜÖ]/;
  var TR_MARK = /[̧̆̇̈]/; /* breve, dot above, diaeresis, cedilla */

  function graphemes(s) {
    s = String(s == null ? "" : s);
    if (typeof Intl !== "undefined" && Intl.Segmenter) {
      var out = [], it = new Intl.Segmenter("tr", { granularity: "grapheme" }).segment(s);
      for (var x of it) out.push(x.segment);
      return out;
    }
    /* yedek: taban + ardından gelen birleşik işaretler */
    return s.match(/[\s\S][̀-ͯ⃐-⃿️]*/gu) || [];
  }

  /* ---------- matematik alfabeleri ---------- */
  function mathMap(up, low, dig, exc) {
    return function (ch) {
      if (exc && exc[ch]) return exc[ch];
      var c = ch.charCodeAt(0);
      if (ch.length === 1) {
        if (c >= 65 && c <= 90 && up) return cp(up + c - A);
        if (c >= 97 && c <= 122 && low) return cp(low + c - a);
        if (c >= 48 && c <= 57 && dig) return cp(dig + c - Z0);
      }
      return null;
    };
  }
  function table(from, to, opt) {
    var f = Array.from(from), t = Array.from(to), m = {};
    f.forEach(function (c, i) { if (t[i] && t[i] !== "_") m[c] = t[i]; });
    return function (ch) { return m[ch] || (opt && opt.fold && m[ch.toLowerCase()]) || (opt && opt.foldUp && m[ch.toUpperCase()]) || null; };
  }
  var LAT = "abcdefghijklmnopqrstuvwxyz", UP = LAT.toUpperCase(), DIG = "0123456789";

  var SMALLCAPS = table(LAT + UP, "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ" + "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ");
  var SUPER = table(LAT + UP + DIG + "+-=()", "ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖᑫʳˢᵗᵘᵛʷˣʸᶻ" + "ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾᑫᴿˢᵀᵁⱽᵂˣʸᶻ" + "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾");
  var CIRCLE = function (ch) {
    var c = ch.charCodeAt(0);
    if (ch.length !== 1) return null;
    if (c >= 65 && c <= 90) return cp(0x24b6 + c - A);
    if (c >= 97 && c <= 122) return cp(0x24d0 + c - a);
    if (c === 48) return "⓪";
    if (c >= 49 && c <= 57) return cp(0x2460 + c - 49);
    return null;
  };
  function upperOnly(base, dig0, dig1) {
    return function (ch) {
      if (ch.length !== 1) return null;
      var c = ch.charCodeAt(0);
      if (c >= 97 && c <= 122) c -= 32;
      if (c >= 65 && c <= 90) return cp(base + c - A);
      if (dig1 && c === 48) return dig0;
      if (dig1 && c >= 49 && c <= 57) return cp(dig1 + c - 49);
      return null;
    };
  }
  var PAREN = function (ch) {
    if (ch.length !== 1) return null;
    var c = ch.charCodeAt(0);
    if (c >= 65 && c <= 90) c += 32;
    if (c >= 97 && c <= 122) return cp(0x249c + c - a);
    if (c >= 49 && c <= 57) return cp(0x2474 + c - 49);
    return null;
  };
  var WIDE = function (ch) {
    if (ch === " ") return "　";
    if (ch.length !== 1) return null;
    var c = ch.charCodeAt(0);
    if (c >= 33 && c <= 126) return cp(0xff01 + c - 33);
    return null;
  };

  /* ---------- ters / ayna ---------- */
  var FLIP_SRC = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,!?'\"()[]{}<>_&;";
  var FLIP_DST = "ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz∀ꓭƆꓷƎℲ⅁HIſꓘ˥WNOԀῸꓤS⊥∩ΛMX⅄Z0ƖᄅƐㄣϛ9ㄥ86˙'¡¿,„)(][}{><‾⅋؛";
  var FLIP = table(FLIP_SRC, FLIP_DST);
  var FLIP_TR = { "ı": "ı", "İ": "Ị", "ç": "ɔ̒", "Ç": "Ɔ̒", "ş": "s̒", "Ş": "S̒", "ğ": "ƃ̯", "Ğ": "⅁̯", "ü": "n̤", "Ü": "∩̤", "ö": "o̤", "Ö": "O̤" };
  var MIRROR_SRC = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789()[]{}<>?/\\";
  var MIRROR_DST = "ɒdɔbɘʇϱʜiįʞlmnoqpɿƨƚυvwxγzAᙠƆᗡƎꟻᎮHIႱﻼ⅃MИOꟼϘЯƧTUVWXYZ0߁ςƐμटმ٢8୧)(][}{><⸮\\/";
  var MIRROR = table(MIRROR_SRC, MIRROR_DST);
  var MIRROR_TR = { "ı": "ı", "İ": "İ", "ç": "ɔ̧", "Ç": "Ɔ̧", "ş": "ƨ̧", "Ş": "Ƨ̧", "ğ": "ϱ̆", "Ğ": "Ꭾ̆", "ü": "ü", "Ü": "Ü", "ö": "ö", "Ö": "Ö" };

  /* ---------- stil listesi ---------- */
  /* t: dönüşüm türü. map: karakter eşleyici. comb: her karakterden sonra eklenecek işaret. */
  var S = [
    { id: "bold", name: "Kalın", map: mathMap(0x1d400, 0x1d41a, 0x1d7ce) },
    { id: "italic", name: "İtalik", map: mathMap(0x1d434, 0x1d44e, null, { h: "ℎ", "ı": "𝚤" }) },
    { id: "bolditalic", name: "Kalın italik", map: mathMap(0x1d468, 0x1d482, 0x1d7ce) },
    { id: "script", name: "El yazısı", map: mathMap(0x1d49c, 0x1d4b6, null, { B: "ℬ", E: "ℰ", F: "ℱ", H: "ℋ", I: "ℐ", L: "ℒ", M: "ℳ", R: "ℛ", e: "ℯ", g: "ℊ", o: "ℴ" }) },
    { id: "boldscript", name: "Kalın el yazısı", map: mathMap(0x1d4d0, 0x1d4ea, 0x1d7ce) },
    { id: "fraktur", name: "Gotik", map: mathMap(0x1d504, 0x1d51e, null, { C: "ℭ", H: "ℌ", I: "ℑ", R: "ℜ", Z: "ℨ" }) },
    { id: "boldfraktur", name: "Kalın gotik", map: mathMap(0x1d56c, 0x1d586, 0x1d7ce) },
    { id: "double", name: "Çift çizgili", map: mathMap(0x1d538, 0x1d552, 0x1d7d8, { C: "ℂ", H: "ℍ", N: "ℕ", P: "ℙ", Q: "ℚ", R: "ℝ", Z: "ℤ" }) },
    { id: "sans", name: "Sade (sans)", map: mathMap(0x1d5a0, 0x1d5ba, 0x1d7e2) },
    { id: "sansbold", name: "Sade kalın", map: mathMap(0x1d5d4, 0x1d5ee, 0x1d7ec) },
    { id: "sansitalic", name: "Sade italik", map: mathMap(0x1d608, 0x1d622) },
    { id: "sansbolditalic", name: "Sade kalın italik", map: mathMap(0x1d63c, 0x1d656, 0x1d7ec) },
    { id: "mono", name: "Daktilo (mono)", map: mathMap(0x1d670, 0x1d68a, 0x1d7f6) },
    { id: "circle", name: "Baloncuk", map: CIRCLE },
    { id: "circleblack", name: "Dolu baloncuk", map: upperOnly(0x1f150, "⓿", 0x2776) },
    { id: "square", name: "Kare", map: upperOnly(0x1f130) },
    { id: "squareblack", name: "Dolu kare", map: upperOnly(0x1f170) },
    { id: "paren", name: "Parantezli", map: PAREN },
    { id: "wide", name: "Geniş (tam genişlik)", map: WIDE },
    { id: "smallcaps", name: "Küçük büyük harf", map: SMALLCAPS },
    { id: "super", name: "Üst simge (minik)", map: SUPER },
    { id: "strike", name: "Üstü çizili", comb: "̶", tr: true },
    { id: "underline", name: "Altı çizili", comb: "̲", tr: true },
    { id: "dunderline", name: "Çift altı çizili", comb: "̳", tr: true },
    { id: "overline", name: "Üstü çizgili", comb: "̅", tr: true },
    { id: "slash", name: "Eğik çizgili", comb: "̸", tr: true },
    { id: "xabove", name: "Çarpılı", comb: "̽", tr: true },
    { id: "wavy", name: "Dalgalı", comb: "̰", tr: true },
    { id: "dots", name: "Altı noktalı", comb: "̤", tr: true },
    { id: "upside", name: "Ters (baş aşağı)", t: "flip" },
    { id: "mirror", name: "Ayna", t: "mirror" },
    { id: "spaced", name: "Aralıklı", t: "join", sep: " ", tr: true, grow: true },
    { id: "hearts", name: "Kalpli", t: "join", sep: "♥", tr: true, grow: true },
    { id: "stars", name: "Yıldızlı", t: "join", sep: "⋆", tr: true, grow: true },
    { id: "wing", name: "Kanatlı çerçeve", t: "wrap", pre: "꧁༺ ", post: " ༻꧂", tr: true, grow: true },
    { id: "sparkle", name: "Parıltılı çerçeve", t: "wrap", pre: "✧･ﾟ: ", post: " :ﾟ･✧", tr: true, grow: true },
    { id: "bracket", name: "Köşeli çerçeve", t: "wrap", pre: "【", post: "】", tr: true, grow: true },
    { id: "japan", name: "Kanji çerçeve", t: "wrap", pre: "『", post: "』", tr: true, grow: true }
  ];
  var BY = {}; S.forEach(function (s) { BY[s.id] = s; });

  /* tek bir grafem kümesini stillendir: taban harf + birleşik işaretler */
  function styleCluster(g, map, keepTr) {
    var direct = map(g);
    if (direct) return direct;
    if (keepTr && TR_RE.test(g)) return g;
    var d = g.normalize("NFD"), base = Array.from(d)[0], rest = d.slice(base.length);
    if (!rest) return g; /* karşılığı yoksa karakter olduğu gibi kalır */
    var m = map(base);
    if (!m) return g;
    return m + rest;
  }

  function convert(id, text, opts) {
    var s = BY[id]; text = String(text == null ? "" : text);
    if (!s) return text;
    var keepTr = !!(opts && opts.keepTr);
    var gs = graphemes(text);
    if (s.map) return gs.map(function (g) { return /\s/.test(g) && s.id !== "wide" ? g : styleCluster(g, s.map, keepTr); }).join("");
    if (s.comb) return gs.map(function (g) { return /\s/.test(g) ? g : g + s.comb; }).join("");
    if (s.t === "flip") return flip(text);
    if (s.t === "mirror") return mirror(text);
    if (s.t === "join") return text.split(/(\s+)/).map(function (w) { return /^\s+$/.test(w) ? (s.sep === " " ? w.replace(/ /g, "   ") : w) : graphemes(w).join(s.sep); }).join("");
    if (s.t === "wrap") return text ? s.pre + text + s.post : "";
    return text;
  }

  function reverse(text) { return graphemes(text).reverse().join(""); }
  function flipCluster(g, map, trMap) {
    if (trMap[g]) return trMap[g];
    var m = map(g); if (m) return m;
    var d = g.normalize("NFD"), base = Array.from(d)[0], rest = d.slice(base.length);
    if (rest && map(base)) return map(base) + rest;
    return g;
  }
  function lines(text, fn) { return String(text == null ? "" : text).split("\n").map(fn).join("\n"); }
  function flip(text) { return lines(text, function (l) { return graphemes(l).reverse().map(function (g) { return flipCluster(g, FLIP, FLIP_TR); }).join(""); }); }
  function flipNoReverse(text) { return graphemes(text).map(function (g) { return flipCluster(g, FLIP, FLIP_TR); }).join(""); }
  function mirror(text) { return lines(text, function (l) { return graphemes(l).reverse().map(function (g) { return flipCluster(g, MIRROR, MIRROR_TR); }).join(""); }); }
  function reverseLines(text) { return lines(text, function (l) { return reverse(l); }); }
  function reverseWords(text) { return lines(text, function (l) { return l.split(/(\s+)/).reverse().join(""); }); }
  function reverseEachWord(text) { return lines(text, function (l) { return l.split(/(\s+)/).map(function (w) { return /^\s+$/.test(w) ? w : reverse(w); }).join(""); }); }
  function reverseLineOrder(text) { return String(text == null ? "" : text).split("\n").reverse().join("\n"); }

  return {
    styles: S, byId: BY, convert: convert, graphemes: graphemes,
    hasTurkish: function (t) { return TR_RE.test(String(t || "")); },
    TR_MARK: TR_MARK,
    reverse: reverseLines, reverseAll: reverse, flip: flip, flipNoReverse: flipNoReverse, mirror: mirror,
    reverseWords: reverseWords, reverseEachWord: reverseEachWord, reverseLineOrder: reverseLineOrder
  };
});
