/* Kıdem ve ihbar tazminatı (2026). Saf fonksiyonlar. Bağımlılık: tarih.js, tr-params-2026.js */
(function (g, f) {
  var node = typeof module === "object" && module.exports;
  var m = f(g, node ? require : null);
  if (node) module.exports = m; else (g.HC = g.HC || {}).tazminat = m;
})(typeof self !== "undefined" ? self : this, function (g, req) {
  "use strict";
  var P = req ? req("../tr-params-2026.js") : g.TR_PARAMS;
  var T = req ? req("./tarih.js") : g.HC.tarih;
  function r2(x) { return Math.round((x + (x >= 0 ? 1e-9 : -1e-9)) * 100) / 100; }

  /* Çıkış tarihine göre tavan dönemi */
  function tavanBul(cikis) {
    var list = P.kidemTavan, t = cikis;
    for (var i = 0; i < list.length; i++) if (t >= list[i].from && t <= list[i].to) return { tavan: list[i].tavan, donem: list[i], durum: "ok" };
    if (t > list[list.length - 1].to) return { tavan: list[list.length - 1].tavan, donem: list[list.length - 1], durum: "sonraki" };
    return { tavan: null, donem: null, durum: "eski" };
  }

  /* opts: {giris, cikis, brut, ekler (aylık düzenli yan ödemeler toplamı), tavanUygula (vars. true)} */
  function kidem(o) {
    var s = T.diffYMD(o.giris, o.cikis);
    if (T.parse(o.cikis) < T.parse(o.giris)) return null;
    var giy = r2((o.brut || 0) + (o.ekler || 0));
    var tv = tavanBul(o.cikis);
    var esas = tv.tavan && o.tavanUygula !== false ? Math.min(giy, tv.tavan) : giy;
    var brutT = r2(esas * s.y + esas * s.m / 12 + esas * s.d / 365);
    var damga = r2(brutT * P.damga);
    return {
      sure: s, toplamGun: T.diffDays(o.giris, o.cikis), giydirilmis: giy, tavan: tv.tavan, tavanDurum: tv.durum,
      tavanDonem: tv.donem, tavanAsildi: !!(tv.tavan && giy > tv.tavan), esas: r2(esas), hakVar: s.y >= 1,
      yillik: r2(esas), aylik: r2(esas * s.m / 12), gunluk: r2(esas * s.d / 365),
      brut: brutT, damga: damga, net: r2(brutT - damga)
    };
  }

  /* Hizmet süresine (ay) göre ihbar süresi (hafta) */
  function ihbarHafta(ayFloat) {
    var L = P.ihbar;
    for (var i = 0; i < L.length; i++) {
      if (L[i].dahil ? ayFloat <= L[i].ustAy : ayFloat < L[i].ustAy) return L[i].hafta;
    }
    return L[L.length - 1].hafta;
  }

  function tarife(M) {
    var d = P.gelirVergisi.ucret, v = 0, alt = 0;
    for (var i = 0; i < d.length; i++) { if (M > alt) v += (Math.min(M, d[i][0]) - alt) * d[i][1]; alt = d[i][0]; }
    return v;
  }
  /* opts: {giris, cikis, brut, ekler, gvOran (0.15…0.40)}
     opts.kumMatrah verilirse vergi kümülatif matrah üzerinden artan oranlı hesaplanır (dilim atlaması dahil) */
  function ihbar(o) {
    if (T.parse(o.cikis) < T.parse(o.giris)) return null;
    var s = T.diffYMD(o.giris, o.cikis);
    var ayF = s.y * 12 + s.m + (s.d > 0 ? s.d / 31 : 0);
    var hafta = ihbarHafta(ayF), gun = hafta * 7;
    var giy = r2((o.brut || 0) + (o.ekler || 0));
    var gunluk = giy / 30;
    var brutT = r2(gun * gunluk);
    var gvOran = o.gvOran == null ? 0.15 : o.gvOran, gv;
    if (isFinite(o.kumMatrah)) { gv = r2(tarife(o.kumMatrah + brutT) - tarife(o.kumMatrah)); gvOran = brutT ? gv / brutT : 0; }
    else gv = r2(brutT * gvOran);
    var damga = r2(brutT * P.damga);
    return { sure: s, hafta: hafta, gun: gun, giydirilmis: giy, gunluk: r2(gunluk), brut: brutT, gvOran: gvOran, gv: gv, damga: damga, net: r2(brutT - gv - damga) };
  }

  return { kidem: kidem, ihbar: ihbar, ihbarHafta: ihbarHafta, tavanBul: tavanBul };
});
