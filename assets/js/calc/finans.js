/* Finans hesapları: işsizlik ödeneği, kira artışı, kredi ödeme planı, tapu harcı, yıllık izin.
   Saf fonksiyonlar. Bağımlılık: tr-params-2026.js, tarih.js */
(function (g, f) {
  var node = typeof module === "object" && module.exports;
  var m = f(g, node ? require : null);
  if (node) module.exports = m; else (g.HC = g.HC || {}).finans = m;
})(typeof self !== "undefined" ? self : this, function (g, req) {
  "use strict";
  var P = req ? req("../tr-params-2026.js") : g.TR_PARAMS;
  var T = req ? req("./tarih.js") : (g.HC && g.HC.tarih);   // yalnız izin() için gerekir
  function r2(x) { return Math.round((x + (x >= 0 ? 1e-9 : -1e-9)) * 100) / 100; }

  /* ---------- İşsizlik ödeneği ---------- */
  function issizlik(o) {
    var b = (o.brutlar || []).filter(function (x) { return isFinite(x) && x > 0; });
    if (!b.length) return null;
    var I = P.issizlik;
    var ort = b.reduce(function (s, x) { return s + x; }, 0) / b.length;
    var ham = ort * I.oran, aylik = Math.min(Math.max(ham, I.taban), I.tavan);
    var gun = 0;
    for (var i = 0; i < I.sure.length; i++) if (o.primGun >= I.sure[i][0]) { gun = I.sure[i][1]; break; }
    var hak = gun > 0 && o.kesintisiz !== false;
    var damga = r2(aylik * P.damga);
    var net = r2(aylik - damga);
    return {
      ortalama: r2(ort), ham: r2(ham), brut: r2(aylik), damga: damga, net: net, gunluk: r2(aylik / 30),
      tavanda: ham > I.tavan, tabanda: ham < I.taban, gun: gun, ay: gun / 30, hak: hak,
      toplamBrut: hak ? r2(aylik * gun / 30) : 0, toplamNet: hak ? r2(net * gun / 30) : 0
    };
  }

  /* ---------- Kira artışı ---------- */
  /* Yenileme ayı "YYYY-MM" → önceki ayın 12 aylık TÜFE ortalaması */
  function kiraOrani(yenileme, tablo) {
    tablo = tablo || P.kiraTufe;
    var y = +yenileme.slice(0, 4), m = +yenileme.slice(5, 7) - 1;
    if (m === 0) { y--; m = 12; }
    var k = y + "-" + (m < 10 ? "0" : "") + m;
    return tablo[k] == null ? null : { oran: tablo[k], veriAyi: k };
  }
  function kiraTablosu(tablo) {
    tablo = tablo || P.kiraTufe;
    return Object.keys(tablo).sort().reverse().map(function (k) {
      var y = +k.slice(0, 4), m = +k.slice(5, 7) + 1;
      if (m === 13) { y++; m = 1; }
      return { veriAyi: k, yenileme: y + "-" + (m < 10 ? "0" : "") + m, oran: tablo[k] };
    });
  }
  function kira(mevcut, oran) {
    var yeni = r2(mevcut * (1 + oran / 100));
    return { mevcut: r2(mevcut), oran: oran, yeni: yeni, fark: r2(yeni - mevcut), yillikFark: r2((yeni - mevcut) * 12) };
  }

  /* ---------- Kredi ---------- */
  /* Eşit taksit (anüite). r: aylık oran (0,03 = %3), n: ay */
  function taksit(tutar, r, n) {
    if (n <= 0) return NaN;
    if (r === 0) return tutar / n;
    var q = Math.pow(1 + r, n);
    return tutar * r * q / (q - 1);
  }
  /* o: {tutar, faiz (aylık %), vade (ay), kkdf (0,15), bsmv (0,15)} */
  function kredi(o) {
    var r = o.faiz / 100, vergi = (o.kkdf || 0) + (o.bsmv || 0);
    var re = r * (1 + vergi);
    var tk = r2(taksit(o.tutar, re, o.vade));
    var kalan = o.tutar, rows = [], tf = 0, tk1 = 0, tb = 0;
    for (var i = 1; i <= o.vade; i++) {
      var faiz = r2(kalan * r), kk = r2(faiz * (o.kkdf || 0)), bs = r2(faiz * (o.bsmv || 0));
      var t = tk, ana = r2(t - faiz - kk - bs);
      if (i === o.vade) { ana = r2(kalan); t = r2(ana + faiz + kk + bs); }
      kalan = r2(kalan - ana);
      rows.push({ no: i, taksit: t, anapara: ana, faiz: faiz, kkdf: kk, bsmv: bs, kalan: Math.max(0, kalan) });
      tf += faiz; tk1 += kk; tb += bs;
    }
    var toplam = rows.reduce(function (s, x) { return s + x.taksit; }, 0);
    return {
      taksit: tk, etkinAylik: re * 100, rows: rows, toplamOdeme: r2(toplam), toplamFaiz: r2(tf),
      toplamKkdf: r2(tk1), toplamBsmv: r2(tb), toplamMaliyet: r2(toplam - o.tutar),
      yillikNominal: r * 1200, yillikBilesik: (Math.pow(1 + re, 12) - 1) * 100
    };
  }

  /* ---------- Tapu harcı ---------- */
  /* o: {bedel, rayic (emlak vergi değeri), doner (döner sermaye), odeyen: "ayri"|"alici"} */
  function tapu(o) {
    var matrah = Math.max(o.bedel || 0, o.rayic || 0);
    var alici = r2(matrah * P.tapu.alici), satici = r2(matrah * P.tapu.satici);
    var doner = o.doner || 0;
    var aliciOder = o.odeyen === "alici" ? r2(alici + satici) : alici;
    return {
      matrah: r2(matrah), rayicEsas: (o.rayic || 0) > (o.bedel || 0), alici: alici, satici: satici,
      toplamHarc: r2(alici + satici), doner: r2(doner), toplamMasraf: r2(alici + satici + doner),
      aliciToplam: r2(aliciOder + doner), saticiToplam: o.odeyen === "alici" ? 0 : satici
    };
  }

  /* ---------- Yıllık izin ---------- */
  function izinGunu(yil, yas, yeralti) {
    var Z = P.izin, gun;
    if (yil < 1) return 0;
    if (yil <= 5) gun = 14; else if (yil < 15) gun = 20; else gun = 26;
    if (yas != null && (yas <= Z.gencYasli.enCokYas || yas >= Z.gencYasli.enAzYas)) gun = Math.max(gun, Z.gencYasli.enAz);
    if (yeralti) gun += Z.yerAltiEk;
    return gun;
  }
  /* o: {giris, tarih, dogum (ops.), yeralti} */
  function izin(o) {
    if (isNaN(T.parse(o.giris)) || isNaN(T.parse(o.tarih)) || T.parse(o.tarih) < T.parse(o.giris)) return null;
    var s = T.diffYMD(o.giris, o.tarih), tablo = [], toplam = 0;
    for (var n = 1; n <= s.y; n++) {
      var t = T.addMonths(o.giris, n * 12);
      var yas = o.dogum && !isNaN(T.parse(o.dogum)) ? T.diffYMD(o.dogum, t).y : null;
      var gun = izinGunu(n, yas, o.yeralti);
      toplam += gun;
      tablo.push({ yil: n, tarih: t, yas: yas, gun: gun });
    }
    var sonraki = T.addMonths(o.giris, (s.y + 1) * 12);
    var yasSimdi = o.dogum && !isNaN(T.parse(o.dogum)) ? T.diffYMD(o.dogum, o.tarih).y : null;
    var yasSonraki = o.dogum && !isNaN(T.parse(o.dogum)) ? T.diffYMD(o.dogum, sonraki).y : null;
    return {
      sure: s, kidemYil: s.y, hak: tablo.length ? tablo[tablo.length - 1].gun : 0, tablo: tablo, toplam: toplam,
      sonrakiTarih: sonraki, sonrakiGun: izinGunu(s.y + 1, yasSonraki, o.yeralti), kalanGun: T.diffDays(o.tarih, sonraki), yas: yasSimdi
    };
  }

  return { issizlik: issizlik, kiraOrani: kiraOrani, kiraTablosu: kiraTablosu, kira: kira, taksit: taksit, kredi: kredi, tapu: tapu, izin: izin, izinGunu: izinGunu };
});
