/* Genel hesaplar: yüzde, KDV, not ortalaması, vize-final, VKİ, ideal kilo, gebelik. Saf fonksiyonlar. */
(function (g, f) {
  var node = typeof module === "object" && module.exports;
  var m = f(g, node ? require : null);
  if (node) module.exports = m; else (g.HC = g.HC || {}).genel = m;
})(typeof self !== "undefined" ? self : this, function (g, req) {
  "use strict";
  var T = req ? req("./tarih.js") : g.HC && g.HC.tarih;
  function r2(x) { return Math.round((x + (x >= 0 ? 1e-9 : -1e-9)) * 100) / 100; }
  function ok() { for (var i = 0; i < arguments.length; i++) if (!isFinite(arguments[i])) return false; return true; }

  /* ---------- Yüzde ---------- */
  var yuzde = {
    yuzdesi: function (x, y) { return ok(x, y) ? x * y / 100 : NaN; },          // x'in %y'si
    oran: function (x, y) { return ok(x, y) && y !== 0 ? x / y * 100 : NaN; },   // x, y'nin yüzde kaçı
    degisim: function (a, b) { return ok(a, b) && a !== 0 ? (b - a) / Math.abs(a) * 100 : NaN; }, // a → b değişim %
    ekle: function (x, y) { return ok(x, y) ? x * (1 + y / 100) : NaN; },        // x'e %y ekle
    cikar: function (x, y) { return ok(x, y) ? x * (1 - y / 100) : NaN; },       // x'ten %y indir
    oncesi: function (x, y) { return ok(x, y) && y !== -100 ? x / (1 + y / 100) : NaN; } // %y artmış x'in eski hali
  };

  /* ---------- KDV ---------- */
  /* mod: "haric" (girilen tutar KDV hariç) | "dahil" (girilen tutar KDV dahil); oran: 20 = %20 */
  function kdv(tutar, oran, mod) {
    if (!ok(tutar, oran)) return null;
    var k = oran / 100, haric, dahil;
    if (mod === "dahil") { dahil = tutar; haric = tutar / (1 + k); }
    else { haric = tutar; dahil = tutar * (1 + k); }
    haric = r2(haric); dahil = r2(dahil);
    return { haric: haric, kdv: r2(dahil - haric), dahil: dahil, oran: oran };
  }

  /* ---------- Not ortalaması ---------- */
  var HARF = { AA: 4, BA: 3.5, BB: 3, CB: 2.5, CC: 2, DC: 1.5, DD: 1, FD: 0.5, FF: 0 };
  /* rows: [{kredi, harf}] ; olcek: {AA:4,...} ; onceki: {gano, kredi} */
  function gano(rows, olcek, onceki) {
    olcek = olcek || HARF;
    var tk = 0, tp = 0;
    rows.forEach(function (r) {
      var k = +r.kredi, p = olcek[r.harf];
      if (isFinite(k) && k > 0 && p != null && isFinite(p)) { tk += k; tp += k * p; }
    });
    var donem = tk ? tp / tk : NaN, genel = donem, gk = tk;
    if (onceki && onceki.kredi > 0 && isFinite(onceki.gano)) {
      gk = tk + onceki.kredi;
      genel = gk ? (tp + onceki.gano * onceki.kredi) / gk : NaN;
    }
    return { donem: donem, genel: genel, kredi: tk, puan: tp, genelKredi: gk };
  }
  /* rows: [{saat, puan}] */
  function lise(rows) {
    var ts = 0, tp = 0, basarisiz = 0, n = 0;
    rows.forEach(function (r) {
      var s = +r.saat, p = +r.puan;
      if (isFinite(s) && s > 0 && isFinite(p) && r.puan !== "" && r.puan != null) { ts += s; tp += s * p; n++; if (p < 50) basarisiz++; }
    });
    var ort = ts ? tp / ts : NaN;
    var belge = null;
    if (isFinite(ort) && !basarisiz) { if (ort >= 85) belge = "takdir"; else if (ort >= 70) belge = "tesekkur"; }
    return { ortalama: ort, saat: ts, ders: n, basarisiz: basarisiz, belge: belge };
  }

  /* ---------- Vize final ---------- */
  /* o: {vize, vizeOran (40), final (ops.), gecme (50), baraj (0)} */
  function vizeFinal(o) {
    var vo = o.vizeOran / 100, fo = 1 - vo;
    if (!ok(o.vize, vo) || fo <= 0) return null;
    var gecme = isFinite(o.gecme) ? o.gecme : 50, baraj = isFinite(o.baraj) ? o.baraj : 0;
    var ham = (gecme - o.vize * vo) / fo;
    var gereken = Math.max(ham, baraj, 0);
    var res = { gerekenHam: ham, gereken: gereken, gerekenTam: Math.ceil(gereken - 1e-9), mumkun: gereken <= 100, finalOran: fo * 100 };
    if (isFinite(o.final)) {
      res.ortalama = o.vize * vo + o.final * fo;
      res.gecti = res.ortalama >= gecme - 1e-9 && o.final >= baraj;
    }
    return res;
  }

  /* ---------- VKİ ---------- */
  function vkiSinif(v) {
    if (v < 18.5) return { k: "zayif", ad: "Zayıf" };
    if (v < 25) return { k: "normal", ad: "Normal" };
    if (v < 30) return { k: "fazla", ad: "Fazla kilolu" };
    if (v < 35) return { k: "obez1", ad: "Obez (I. derece)" };
    if (v < 40) return { k: "obez2", ad: "Obez (II. derece)" };
    return { k: "obez3", ad: "Morbid obez (III. derece)" };
  }
  function vki(boyCm, kg) {
    if (!ok(boyCm, kg) || boyCm <= 0 || kg <= 0) return null;
    var m = boyCm / 100, v = kg / (m * m);
    var min = 18.5 * m * m, max = 24.9 * m * m;
    return { vki: v, sinif: vkiSinif(v), min: min, max: max, hedef: kg < min ? min - kg : kg > max ? kg - max : 0 };
  }

  /* ---------- İdeal kilo ---------- */
  function idealKilo(boyCm, cinsiyet) {
    if (!ok(boyCm) || boyCm <= 0) return null;
    var inc = boyCm / 2.54 - 60, e = cinsiyet !== "k", m = boyCm / 100;
    var r = {
      devine: e ? 50 + 2.3 * inc : 45.5 + 2.3 * inc,
      robinson: e ? 52 + 1.9 * inc : 49 + 1.7 * inc,
      miller: e ? 56.2 + 1.41 * inc : 53.1 + 1.36 * inc,
      hamwi: e ? 48 + 2.7 * inc : 45.5 + 2.2 * inc,
      bmi22: 22 * m * m,
      min: 18.5 * m * m, max: 24.9 * m * m, kisa: inc < 0
    };
    r.ortalama = (r.devine + r.robinson + r.miller + r.hamwi) / 4;
    return r;
  }

  /* ---------- Gebelik ---------- */
  var KILOMETRE = [
    { h: 4, t: "Gebelik testi pozitif çıkabilir" },
    { h: 6, t: "İlk ultrasonda kalp atımı görülebilir" },
    { h: 11, t: "İkili tarama testi ve NT ölçümü (11–14. hafta)" },
    { h: 14, t: "İkinci trimester başlar" },
    { h: 16, t: "Üçlü/dörtlü tarama testi (16–20. hafta)" },
    { h: 20, t: "Detaylı ultrason (18–22. hafta)" },
    { h: 24, t: "Şeker yükleme testi (24–28. hafta)" },
    { h: 28, t: "Üçüncü trimester başlar" },
    { h: 37, t: "Bebek miadında (term) sayılır" },
    { h: 40, t: "Tahmini doğum tarihi" }
  ];
  /* o: {sat, bugun, dongu (28)} */
  function gebelik(o) {
    var ts = T.parse(o.sat), tb = T.parse(o.bugun);
    if (isNaN(ts) || isNaN(tb)) return null;
    var dz = (isFinite(o.dongu) ? o.dongu : 28) - 28;
    var basla = T.addDays(o.sat, dz);
    var gun = T.diffDays(basla, o.bugun);
    var hafta = Math.floor(gun / 7), artan = ((gun % 7) + 7) % 7;
    var hNo = hafta + 1;
    var trim = hNo <= 13 ? 1 : hNo <= 27 ? 2 : 3;
    var dogum = T.addDays(basla, 280);
    return {
      gun: gun, hafta: hafta, gunArti: artan, haftaNo: hNo, trimester: gun < 0 ? 0 : trim,
      dogum: dogum, kalan: T.diffDays(o.bugun, dogum), dollenme: T.addDays(basla, 14), ilerleme: Math.max(0, Math.min(1, gun / 280)),
      takvim: KILOMETRE.map(function (k) { return { hafta: k.h, olay: k.t, tarih: T.addDays(basla, k.h * 7 - (k.h === 40 ? 0 : 7)) }; }),
      trimesterler: [
        { no: 1, bas: basla, bit: T.addDays(basla, 13 * 7 - 1) },
        { no: 2, bas: T.addDays(basla, 13 * 7), bit: T.addDays(basla, 27 * 7 - 1) },
        { no: 3, bas: T.addDays(basla, 27 * 7), bit: dogum }
      ]
    };
  }

  /* Sayıya gelen 3. tekil iyelik eki: 20 → 'si, 15 → 'i, 30 → 'u, 100 → 'ü, 6 → 'sı */
  var BIR = ["sıfır", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"];
  var ON = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"];
  function sonKelime(n) {
    var s = String(Math.abs(Math.round(n * 100) / 100)), p = s.split(".");
    var k = p[1] ? parseInt(p[1].replace(/^0+/, "") || "0", 10) : parseInt(p[0], 10);
    if (p[1] && !k) k = parseInt(p[0], 10);
    if (k === 0) return "sıfır";
    if (k % 10) return BIR[k % 10];
    if (Math.floor(k / 10) % 10) return ON[Math.floor(k / 10) % 10];
    if (Math.floor(k / 100) % 10) return "yüz";
    if (k % 1e6) return "bin";
    if (k % 1e9) return "milyon";
    return "milyar";
  }
  function iyelik(n) {
    if (!isFinite(n)) return "'i";
    var w = sonKelime(n), v = (w.match(/[aeıioöuü]/g) || ["e"]).pop();
    var h = { a: "ı", ı: "ı", e: "i", i: "i", o: "u", u: "u", ö: "ü", ü: "ü" }[v];
    return "'" + (/[aeıioöuü]$/.test(w) ? "s" : "") + h;
  }

  return { iyelik: iyelik, yuzde: yuzde, kdv: kdv, HARF: HARF, gano: gano, lise: lise, vizeFinal: vizeFinal, vki: vki, vkiSinif: vkiSinif, idealKilo: idealKilo, gebelik: gebelik };
});
