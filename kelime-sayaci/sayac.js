/* Türkçe metin sayacı — saf fonksiyonlar (tarayıcı + Node).
   Kelime sayacı ve karakter sayacı sayfaları bu dosyayı kullanır. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.TRSayac = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  /* Kelime: harf/rakam dizisi. Kesme işareti ve tire kelimeyi bölmez (Ankara'da, çay-şeker),
     rakamlar arasındaki nokta/virgül de bölmez (1.250,50). */
  var WORD_RE = /[\p{L}\p{M}\p{N}]+(?:(?:['’\-]|(?<=\p{N})[.,:](?=\p{N}))[\p{L}\p{M}\p{N}]+)*/gu;
  var ABBR = ["dr", "prof", "doç", "doc", "yrd", "av", "sn", "bkz", "örn", "orn", "no", "tel", "st", "mr", "mrs", "vd", "s", "sf", "c", "md", "alb", "yzb", "gn", "ltd", "şti", "sti", "a.ş", "inc", "cad", "sok", "mah", "apt", "kat"];
  var STOP = new Set(("ve ile bir bu şu o da de ki mi mı mu mü için gibi çok daha ama en ne ya veya hem olan olarak kadar her sonra önce göre değil var yok ise ben sen biz siz onlar onu bunu şunu bunun onun benim senin bizim sizin " +
    "kendi diye çünkü eğer ancak fakat yani hep hiç bazı tüm bütün şey şeyi zaten artık ayrıca bile sadece yalnız yine gibi kez defa olur oldu olduğu olduğunu olan olması olarak oluyor ederek eden etti etmek yapılan yaptı " +
    "the a an and or of to in is it on for with as at by be this that are was").split(/\s+/));

  var seg = null;
  try { if (typeof Intl !== "undefined" && Intl.Segmenter) seg = new Intl.Segmenter("tr", { granularity: "grapheme" }); } catch (e) {}

  function graphemes(text) {
    if (!text) return 0;
    if (seg) { var n = 0, it = seg.segment(text)[Symbol.iterator](); while (!it.next().done) n++; return n; }
    return Array.from(text).length;
  }
  function words(text) { return (String(text || "").match(WORD_RE) || []); }
  function lowerTR(s) { return s.toLocaleLowerCase("tr-TR"); }

  function sentences(text) {
    text = String(text || "").trim();
    if (!text) return 0;
    var parts = text.split(/(?<=[.!?…؟。])["'”’)\]]*\s+|\n\s*\n|\n(?=\s*[-•*\d]+[.)]?\s)/u);
    var n = 0, carry = "";
    for (var i = 0; i < parts.length; i++) {
      var p = carry + parts[i];
      if (!/[\p{L}\p{N}]/u.test(p)) { carry = ""; continue; }
      var m = /([\p{L}.]+)\.$/u.exec(p.trim());
      if (m && i < parts.length - 1 && ABBR.indexOf(lowerTR(m[1])) > -1) { carry = p + " "; continue; }
      carry = ""; n++;
    }
    if (carry) n++;
    return n;
  }
  function paragraphs(text) {
    text = String(text || "").replace(/\r\n?/g, "\n").trim();
    if (!text) return 0;
    var blocks = /\n[ \t]*\n/.test(text) ? text.split(/\n[ \t]*\n+/) : text.split(/\n+/);
    return blocks.filter(function (b) { return /[\p{L}\p{N}]/u.test(b); }).length;
  }
  /* Türkçede hece sayısı = ünlü sayısı */
  function syllables(text) { return (String(text || "").match(/[aeıioöuüâîûAEIİOÖUÜÂÎÛ]/g) || []).length; }

  function keywords(list, opts) {
    opts = opts || {};
    var min = opts.minLength || 3, includeStop = !!opts.includeStop, limit = opts.limit || 10;
    var map = new Map(), total = 0;
    list.forEach(function (w) {
      var k = lowerTR(w).replace(/['’].*$/, "");
      if (/^\p{N}+([.,]\p{N}+)*$/u.test(k)) return;
      total++;
      if (k.length < min || (!includeStop && STOP.has(k))) return;
      map.set(k, (map.get(k) || 0) + 1);
    });
    return Array.from(map.entries())
      .sort(function (a, b) { return b[1] - a[1] || a[0].localeCompare(b[0], "tr"); })
      .slice(0, limit)
      .map(function (e) { return { word: e[0], count: e[1], density: total ? e[1] / total * 100 : 0 }; });
  }

  function analyze(text, opts) {
    text = String(text || "");
    opts = opts || {};
    var w = words(text);
    var chars = graphemes(text);
    var noSpace = graphemes(text.replace(/\s+/g, ""));
    var letters = (text.match(/\p{L}/gu) || []).length;
    var uniq = new Set(w.map(function (x) { return lowerTR(x); }));
    var longest = w.reduce(function (a, b) { return graphemes(b) > graphemes(a) ? b : a; }, "");
    var wpm = opts.wpm || 200, spm = opts.spm || 130;
    return {
      words: w.length,
      chars: chars,
      charsNoSpace: noSpace,
      letters: letters,
      sentences: sentences(text),
      paragraphs: paragraphs(text),
      lines: text ? text.split(/\r\n|\r|\n/).length : 0,
      syllables: syllables(text),
      unique: uniq.size,
      avgWordLength: w.length ? w.reduce(function (s, x) { return s + graphemes(x); }, 0) / w.length : 0,
      longest: longest,
      readingSeconds: w.length / wpm * 60,
      speakingSeconds: w.length / spm * 60,
      keywords: keywords(w, opts)
    };
  }

  /* "3 dk 20 sn" */
  function duration(sec) {
    sec = Math.round(sec);
    if (sec < 1) return "0 sn";
    var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    return [h && h + " sa", m && m + " dk", s && s + " sn"].filter(Boolean).join(" ");
  }

  /* ---------- SMS (GSM 03.38) ---------- */
  var GSM = "@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !\"#¤%&'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà";
  var GSM_EXT = "^{}\\[~]|€\f";
  function sms(text) {
    text = String(text || "");
    var chars = Array.from(text), units = 0, bad = [];
    var gsm = true;
    chars.forEach(function (c) {
      if (GSM.indexOf(c) > -1) units += 1;
      else if (GSM_EXT.indexOf(c) > -1) units += 2;
      else { gsm = false; if (bad.indexOf(c) < 0) bad.push(c); }
    });
    var len, single, multi;
    if (gsm) { len = units; single = 160; multi = 153; }
    else { len = chars.reduce(function (s, c) { return s + (c.codePointAt(0) > 0xffff ? 2 : 1); }, 0); single = 70; multi = 67; }
    var parts = len === 0 ? 0 : len <= single ? 1 : Math.ceil(len / multi);
    var cap = parts <= 1 ? single : parts * multi;
    return { encoding: gsm ? "GSM-7" : "Unicode (UCS-2)", length: len, parts: parts, perPart: parts > 1 ? multi : single, remaining: cap - len, unicodeChars: bad };
  }
  /* SMS'te Unicode'a düşüren Türkçe harfleri sadeleştir (ö, ü, Ç GSM'de var) */
  function smsSafe(text) {
    var map = { "ç": "c", "ğ": "g", "Ğ": "G", "ı": "i", "İ": "I", "ş": "s", "Ş": "S", "â": "a", "Â": "A", "î": "i", "Î": "I", "û": "u", "Û": "U", "’": "'", "‘": "'", "“": "\"", "”": "\"", "–": "-", "—": "-", "…": "..." };
    return String(text || "").replace(/[çğĞıİşŞâÂîÎûÛ’‘“”–—…]/g, function (c) { return map[c]; });
  }

  return { analyze: analyze, words: words, graphemes: graphemes, sentences: sentences, paragraphs: paragraphs, syllables: syllables, keywords: keywords, duration: duration, sms: sms, smsSafe: smsSafe };
});
