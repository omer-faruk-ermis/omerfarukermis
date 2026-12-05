/* Şifre oluşturucu — saf fonksiyonlar (tarayıcı + Node).
   Rastgele kaynak dışarıdan verilir: below(n) → [0,n) tamsayı (crypto tabanlı). */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Sifre = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var SETS = {
    lower: "abcdefghijklmnopqrstuvwxyz",
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    digits: "0123456789",
    symbols: "!@#$%^&*()-_=+[]{};:,.?/~<>"
  };
  var AMBIGUOUS = "Il1|O0oS5Z2B8`'\";:.,{}[]()/\\~<>";

  /* Kısa, yaygın, yazması kolay Türkçe kelimeler (passphrase için) */
  var WORDS = ("ada adam akşam alan altın anahtar araba arı armut aslan ateş avlu ayna ayva bacak badem bahçe balık bal bardak barış basamak başak bayrak bebek beyaz bilet bina bisiklet " +
    "biber boya bulut buğday burun büyük ceket ceviz cadde cam cevap çanta çarşı çatı çay çekiç çiçek çilek çizgi çorba çöl dağ dal damla dalga defter deniz dere derin " +
    "dev dilim dolap domates dost duvar düğme dünya ekmek elma emek enerji erik eski etek evren fare fasulye fener fidan fikir fincan fırça fırın fırtına gazete gece gemi " +
    "genç gezgin gök göl gölge güneş gül güz hamak harita hava havuz hayal hazine hece hediye hızlı horoz ırmak ışık ıslak ilkbahar incir inci iplik irmik iskele işaret " +
    "kalem kale kapı kaplan karınca kar kartal kavun kaya kayık kazan kedi kelebek kemer kepçe kervan keten kiraz kitap koltuk konak kova köprü köy kule kum kumsal kurt " +
    "kuş kutu kuzu lale lamba limon liman lokum maden mangal manav martı masa masal mavi mektup melodi mercan mevsim meyve minder mısır mum mutfak müzik nar nehir nergis " +
    "not ocak oda okul orman otobüs oyun ördek örtü özgür pamuk pancar papatya pazar pencere perde pide papyon pirinç portakal pusula radyo rakam rüzgar saat sabah sahil " +
    "salı sandal saray sarı sebze sepet sergi sevgi sıcak simit sincap soğan sokak sonbahar su sürü şehir şeker şemsiye şimşek şato tabak tahta takvim tarla taş tavşan " +
    "tekne tepe terazi tilki toprak tren tuz tünel uçak uçurtma ufuk umut uzay uzun üzüm vadi vapur vazo yaprak yayla yaz yelken yemiş yeşil yıldız yol yonca yorgan yumurta " +
    "yüzük zambak zeytin zil zincir zirve akasya ahşap alev ambar ardıç arpa asma ayakkabı ayçiçeği bakır balkon bamya baston battaniye bavul baykuş berrak bilye bisküvi " +
    "boncuk börek buzul cep ceylan cüzdan çakıl çam çark çekirdek çınar çivi dalgıç davul dede defne dolma dondurma dürbün ejder ekran eldiven elmas erguvan eşarp fındık " +
    "fıstık flüt gelincik gergedan gitar göçmen gümüş güvercin halat halı hamsi harman havlu hindi ıhlamur ipek istasyon kadife kahve kakao kanarya kanepe karpuz kavak keman " +
    "kestane kibrit kilim kirpi kömür kumru kurabiye lahana leylek mantar marul mendil mercimek meşe mısra mimar mozaik muz nane nohut orkide pala palamut papağan pasta " +
    "patates pekmez pelikan peynir pırasa piyano reçel saksı sardalya sedir semaver seramik servi sinema sirke soba sucuk sumak sünger şahin şelale şimdi tarçın tencere " +
    "tespih tohum turna turşu tüy vişne yalı yamaç yastık yengeç yosun yufka yunus zebra zencefil zümrüt").split(/\s+/);
  WORDS = WORDS.filter(function (w, i) { return w && WORDS.indexOf(w) === i; });

  var TR_ASCII = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u" };
  function ascii(w) { return w.replace(/[çğıöşüâîû]/g, function (c) { return TR_ASCII[c]; }); }

  function pool(opts) {
    var chosen = [];
    ["lower", "upper", "digits", "symbols"].forEach(function (k) {
      if (!opts[k]) return;
      var s = SETS[k];
      if (k === "symbols" && opts.symbolSet) s = opts.symbolSet;
      if (opts.excludeAmbiguous) s = s.split("").filter(function (c) { return AMBIGUOUS.indexOf(c) < 0; }).join("");
      if (opts.exclude) s = s.split("").filter(function (c) { return opts.exclude.indexOf(c) < 0; }).join("");
      if (s) chosen.push(s);
    });
    return chosen;
  }

  /* opts: {length, lower, upper, digits, symbols, excludeAmbiguous, exclude, symbolSet} */
  function password(opts, below) {
    var sets = pool(opts), len = Math.max(4, Math.min(256, opts.length | 0 || 16));
    if (!sets.length) throw new Error("En az bir karakter türü seçin");
    var all = sets.join(""), out = [];
    /* her seçili türden en az bir karakter */
    sets.forEach(function (s) { if (out.length < len) out.push(s[below(s.length)]); });
    while (out.length < len) out.push(all[below(all.length)]);
    for (var i = out.length - 1; i > 0; i--) { var j = below(i + 1), t = out[i]; out[i] = out[j]; out[j] = t; }
    return out.join("");
  }

  /* opts: {words, separator, capitalize, addNumber, asciiOnly} */
  function passphrase(opts, below) {
    var n = Math.max(2, Math.min(12, opts.words | 0 || 4));
    var list = [];
    for (var i = 0; i < n; i++) {
      var w = WORDS[below(WORDS.length)];
      if (opts.asciiOnly) w = ascii(w);
      if (opts.capitalize) w = w.charAt(0).toLocaleUpperCase("tr-TR") + w.slice(1);
      list.push(w);
    }
    if (opts.addNumber) { var k = below(n); list[k] = list[k] + below(100); }
    var sep = opts.separator == null ? "-" : opts.separator;
    return list.join(sep);
  }

  function log2(x) { return Math.log(x) / Math.LN2; }
  function entropy(opts, mode) {
    if (mode === "phrase") {
      var n = Math.max(2, Math.min(12, opts.words | 0 || 4));
      return n * log2(WORDS.length) + (opts.addNumber ? log2(100) + log2(n) : 0);
    }
    var size = pool(opts).join("").length;
    return size ? (Math.max(4, opts.length | 0 || 16)) * log2(size) : 0;
  }
  /* Kullanıcının yazdığı bir şifre için kaba entropi tahmini */
  function estimate(pw) {
    pw = String(pw || "");
    if (!pw) return 0;
    var size = 0;
    if (/[a-zçğıöşü]/.test(pw)) size += 26;
    if (/[A-ZÇĞİÖŞÜ]/.test(pw)) size += 26;
    if (/\d/.test(pw)) size += 10;
    if (/[^a-zA-Z0-9çğıöşüÇĞİÖŞÜ]/.test(pw)) size += 33;
    var uniq = new Set(pw).size;
    var e = Array.from(pw).length * log2(size || 1);
    if (uniq < pw.length / 2) e *= 0.6;
    if (/^(?:123|abc|qwe|asd|şifre|sifre|password|parola)/i.test(pw)) e *= 0.4;
    return e;
  }
  function strength(bits) {
    if (bits < 36) return { level: 0, label: "Çok zayıf" };
    if (bits < 50) return { level: 1, label: "Zayıf" };
    if (bits < 70) return { level: 2, label: "Orta" };
    if (bits < 90) return { level: 3, label: "Güçlü" };
    return { level: 4, label: "Çok güçlü" };
  }
  /* saniyede 10 milyar tahmin yapan çevrimdışı saldırıda ortalama kırılma süresi */
  function crackTime(bits, rate) {
    rate = rate || 1e10;
    var sec = Math.pow(2, bits - 1) / rate;
    if (!isFinite(sec) || sec > 1e18 * 31557600) return "evrenin yaşından uzun";
    if (sec < 1) return "anında";
    var units = [[31557600 * 1e9, "milyar yıl"], [31557600 * 1e6, "milyon yıl"], [31557600 * 1e3, "bin yıl"], [31557600, "yıl"], [2629800, "ay"], [86400, "gün"], [3600, "saat"], [60, "dakika"], [1, "saniye"]];
    for (var i = 0; i < units.length; i++) {
      if (sec >= units[i][0]) {
        var v = sec / units[i][0];
        var txt = v >= 10 ? Math.round(v).toLocaleString("tr-TR") : String(Math.round(v * 10) / 10).replace(".", ",");
        return txt + " " + units[i][1];
      }
    }
    return "anında";
  }
  return { SETS: SETS, AMBIGUOUS: AMBIGUOUS, WORDS: WORDS, password: password, passphrase: passphrase, entropy: entropy, estimate: estimate, strength: strength, crackTime: crackTime, ascii: ascii, pool: pool };
});
