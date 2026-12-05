/* Brüt ↔ net maaş (2026). Kümülatif gelir vergisi matrahı, asgari ücret GV/damga istisnası,
   SGK tavan/taban, işveren maliyeti. Algoritma: _plan/tools-research.md §3.6 */
(function (g, f) {
  var node = typeof module === "object" && module.exports;
  var m = f(g, node ? require : null);
  if (node) module.exports = m; else (g.HC = g.HC || {}).maas = m;
})(typeof self !== "undefined" ? self : this, function (g, req) {
  "use strict";
  var P = req ? req("../tr-params-2026.js") : g.TR_PARAMS;
  function r2(x) { return Math.round((x + (x >= 0 ? 1e-9 : -1e-9)) * 100) / 100; }

  /* Gelir vergisi tarifesi: matrah M için toplam vergi */
  function tarife(M, dilim) {
    dilim = dilim || P.gelirVergisi.ucret;
    var t = 0, alt = 0;
    for (var i = 0; i < dilim.length; i++) {
      var ust = dilim[i][0], oran = dilim[i][1];
      if (M > alt) t += (Math.min(M, ust) - alt) * oran;
      alt = ust;
    }
    return t;
  }
  function dilimOrani(M) {
    var d = P.gelirVergisi.ucret;
    for (var i = 0; i < d.length; i++) if (M <= d[i][0]) return d[i][1];
    return d[d.length - 1][1];
  }

  /* Asgari ücret GV istisnası, ay = 1..12 */
  function gvIstisna(ay) {
    var au = P.asgari.gvMatrah, once = (ay - 1) * au;
    return r2(tarife(once + au) - tarife(once));
  }

  /* Tek ay bordrosu. kumOnce: yıl başından önceki ayların GV matrahı toplamı
     opts.tesvik: 0 / 0.02 / 0.05 (işveren SGK indirimi) */
  function ay(brut, ayNo, kumOnce, opts) {
    opts = opts || {};
    var S = P.sgk;
    var sgkMatrah = Math.min(Math.max(brut, S.taban), S.tavan);
    var sgk = r2(sgkMatrah * S.isci);
    var issizlik = r2(sgkMatrah * S.isciIssizlik);
    var gvMatrah = r2(brut - sgk - issizlik);
    var kum = kumOnce + gvMatrah;
    var gv = r2(tarife(kum) - tarife(kumOnce));
    var ist = gvIstisna(ayNo);
    var gvOdenecek = r2(Math.max(0, gv - ist));
    var gvIstUygulanan = r2(gv - gvOdenecek);
    var damgaHesap = r2(brut * P.damga);
    var damga = r2(Math.max(0, damgaHesap - P.asgari.damgaIstisna));
    var net = r2(brut - sgk - issizlik - gvOdenecek - damga);
    var tesvik = opts.tesvik || 0;
    var isverenSgk = r2(sgkMatrah * (S.isveren - tesvik));
    var isverenIssizlik = r2(sgkMatrah * S.isverenIssizlik);
    return {
      ay: ayNo, brut: r2(brut), sgkMatrah: r2(sgkMatrah), sgk: sgk, issizlik: issizlik, gvMatrah: gvMatrah,
      kumMatrah: r2(kum), dilim: dilimOrani(kum), gv: gv, gvIstisna: gvIstUygulanan, gvOdenecek: gvOdenecek,
      damgaHesap: damgaHesap, damgaIstisna: r2(damgaHesap - damga), damga: damga, net: net,
      isverenSgk: isverenSgk, isverenIssizlik: isverenIssizlik, maliyet: r2(brut + isverenSgk + isverenIssizlik)
    };
  }

  function toplamla(aylar) {
    var keys = ["brut", "sgk", "issizlik", "gvMatrah", "gv", "gvIstisna", "gvOdenecek", "damga", "damgaIstisna", "net", "isverenSgk", "isverenIssizlik", "maliyet"];
    var t = {};
    keys.forEach(function (k) { t[k] = r2(aylar.reduce(function (s, a) { return s + a[k]; }, 0)); });
    return t;
  }

  /* Brütten nete 12 ay. brut: sayı ya da 12 elemanlı dizi */
  function bruttenNete(brut, opts) {
    var list = Array.isArray(brut) ? brut : Array(12).fill(brut);
    var kum = 0, aylar = [];
    for (var i = 0; i < 12; i++) { var a = ay(list[i], i + 1, kum, opts); kum = a.kumMatrah; aylar.push(a); }
    return { aylar: aylar, toplam: toplamla(aylar) };
  }

  /* Belirli ayda hedef nete ulaşan brüt (ikili arama, kuruşa yuvarlanır) */
  function brutBul(hedefNet, ayNo, kumOnce, opts) {
    var lo = 0, hi = Math.max(hedefNet * 2.5, 1000);
    while (ay(hi, ayNo, kumOnce, opts).net < hedefNet) hi *= 2;
    for (var i = 0; i < 80; i++) {
      var mid = (lo + hi) / 2;
      if (ay(mid, ayNo, kumOnce, opts).net < hedefNet) lo = mid; else hi = mid;
    }
    var best = r2(hi), bestDiff = Infinity;
    [-0.02, -0.01, 0, 0.01, 0.02].forEach(function (d) {
      var b = r2(hi + d); if (b < 0) return;
      var diff = Math.abs(ay(b, ayNo, kumOnce, opts).net - hedefNet);
      if (diff < bestDiff - 1e-9) { bestDiff = diff; best = b; }
    });
    return best;
  }

  /* Netten brüte 12 ay. net: sayı ya da 12 elemanlı dizi */
  function nettenBrute(net, opts) {
    var list = Array.isArray(net) ? net : Array(12).fill(net);
    var kum = 0, aylar = [];
    for (var i = 0; i < 12; i++) {
      var b = brutBul(list[i], i + 1, kum, opts);
      var a = ay(b, i + 1, kum, opts); kum = a.kumMatrah; aylar.push(a);
    }
    return { aylar: aylar, toplam: toplamla(aylar) };
  }

  /* Yıl boyunca sabit kalan ve yıllık ortalama neti hedefe eşitleyen tek brüt */
  function sabitBrut(hedefNet, opts) {
    var hedef = hedefNet * 12, lo = 0, hi = Math.max(hedefNet * 2.5, 1000);
    while (bruttenNete(hi, opts).toplam.net < hedef) hi *= 2;
    for (var i = 0; i < 60; i++) { var mid = (lo + hi) / 2; if (bruttenNete(mid, opts).toplam.net < hedef) lo = mid; else hi = mid; }
    return r2(hi);
  }

  return { sabitBrut: sabitBrut, tarife: tarife, gvIstisna: gvIstisna, ay: ay, bruttenNete: bruttenNete, nettenBrute: nettenBrute, brutBul: brutBul, dilimOrani: dilimOrani, r2: r2, P: P };
});
