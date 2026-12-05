/* Türkçe büyük/küçük harf dönüştürücü — saf fonksiyonlar (tarayıcı + Node).
   Tüm dönüşümler tr-TR yerel ayarıyla: i→İ, ı→I, I→ı, İ→i. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.TRHarf = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var L = "tr-TR";
  function setLocale(l) { L = l === "en" ? "en-US" : "tr-TR"; }
  function up(s) { return String(s).toLocaleUpperCase(L); }
  function low(s) { return String(s).toLocaleLowerCase(L); }

  /* Başlık düzeninde (ilk kelime hariç) küçük kalan bağlaç ve edatlar */
  var SMALL = new Set(["ve", "ile", "veya", "ya", "yahut", "ama", "fakat", "de", "da", "ki", "mi", "mı", "mu", "mü", "için", "gibi", "kadar", "göre", "a", "an", "the", "of", "and", "or", "in", "on", "at", "to", "for"]);

  function capWords(s, keepSmall) {
    var first = true;
    return low(s).replace(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu, function (w, idx, all) {
      var prev = all.slice(0, idx);
      var startOfSentence = first || /[.!?…:]\s*$/.test(prev) || /\n\s*$/.test(prev);
      first = false;
      if (keepSmall && !startOfSentence && SMALL.has(w)) return w;
      return up(w.charAt(0)) + w.slice(1);
    });
  }
  function sentence(s) {
    return low(s).replace(/(^\s*|[.!?…]\s+|\n\s*)([^\s])/gu, function (m, a, b) { return a + up(b); });
  }
  function invert(s) {
    return Array.from(String(s)).map(function (c) {
      var u = up(c), l = low(c);
      if (u === l) return c;
      return c === u ? l : u;
    }).join("");
  }
  function alternate(s) {
    var i = 0;
    return Array.from(String(s)).map(function (c) {
      var u = up(c), l = low(c);
      if (u === l) return c;
      return (i++ % 2) ? u : l;
    }).join("");
  }
  var SLUG_MAP = { "ç": "c", "ğ": "g", "ı": "i", "i̇": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u", "é": "e", "è": "e", "ä": "a", "à": "a", "á": "a", "ñ": "n", "ß": "ss", "æ": "ae", "ø": "o", "å": "a" };
  function slug(s) {
    return low(s)
      .replace(/i̇/g, "i")
      .replace(/[çğıöşüâîûéèäàáñßæøå]/g, function (c) { return SLUG_MAP[c]; })
      .normalize("NFKD").replace(/[̀-ͯ]/g, "")
      .replace(/&/g, " ve ")
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .replace(/-{2,}/g, "-");
  }

  var MODES = {
    upper: up,
    lower: low,
    title: function (s) { return capWords(s, true); },
    words: function (s) { return capWords(s, false); },
    sentence: sentence,
    invert: invert,
    alternate: alternate,
    slug: slug
  };
  /* lang: "tr" (varsayılan) ya da "en" — İngilizce metinde i→I */
  function convert(text, mode, lang) {
    setLocale(lang);
    try { return (MODES[mode] || up)(String(text == null ? "" : text)); } finally { setLocale("tr"); }
  }

  return { convert: convert, upper: up, lower: low, title: MODES.title, words: MODES.words, sentence: sentence, invert: invert, alternate: alternate, slug: slug, modes: Object.keys(MODES) };
});
