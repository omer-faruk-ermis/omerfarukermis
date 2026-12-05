/* Tarih hesapları (yaş, iki tarih arası, iş günü, tarihe gün ekleme). Saf fonksiyonlar.
   Tarihler "YYYY-MM-DD" metni olarak alınır; tüm aritmetik UTC'de yapılır. */
(function (g, f) {
  var node = typeof module === "object" && module.exports;
  var m = f(g, node ? require : null);
  if (node) module.exports = m; else (g.HC = g.HC || {}).tarih = m;
})(typeof self !== "undefined" ? self : this, function (g, req) {
  "use strict";
  var DAY = 86400000;
  var GUNLER = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  var AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

  function parse(s) {
    if (s instanceof Date) return Date.UTC(s.getUTCFullYear(), s.getUTCMonth(), s.getUTCDate());
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || "").trim());
    if (!m) return NaN;
    var t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
    var d = new Date(t);
    return d.getUTCMonth() === +m[2] - 1 ? t : NaN;   // 31 Şubat gibi geçersiz tarihleri ele
  }
  function iso(t) { var d = new Date(t); return d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate()); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function today() { var d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); }
  function dim(y, m0) { return new Date(Date.UTC(y, m0 + 1, 0)).getUTCDate(); }
  function isLeap(y) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; }
  function uzun(t) { var d = new Date(t); return d.getUTCDate() + " " + AYLAR[d.getUTCMonth()] + " " + d.getUTCFullYear(); }
  function gunAdi(t) { return GUNLER[new Date(t).getUTCDay()]; }

  /* a'dan b'ye kaç gün (b − a) */
  function diffDays(a, b) { return Math.round((parse(b) - parse(a)) / DAY); }

  /* a + y yıl + m ay + d gün = b olacak şekilde ayrıştırır (a ≤ b) */
  function diffYMD(a, b) {
    var ta = parse(a), tb = parse(b), neg = false;
    if (tb < ta) { var x = ta; ta = tb; tb = x; neg = true; }
    var A = new Date(ta), B = new Date(tb);
    var y = B.getUTCFullYear() - A.getUTCFullYear();
    var m = B.getUTCMonth() - A.getUTCMonth();
    var d = B.getUTCDate() - A.getUTCDate();
    if (d < 0) {
      m--;
      var pm = B.getUTCMonth() - 1, py = B.getUTCFullYear();
      if (pm < 0) { pm = 11; py--; }
      d += dim(py, pm);
    }
    if (m < 0) { y--; m += 12; }
    return { y: y, m: m, d: d, neg: neg };
  }

  function addDays(a, n) { return iso(parse(a) + n * DAY); }
  function addMonths(a, n) {
    var A = new Date(parse(a)), y = A.getUTCFullYear(), m = A.getUTCMonth() + n, d = A.getUTCDate();
    y += Math.floor(m / 12); m = ((m % 12) + 12) % 12;
    return iso(Date.UTC(y, m, Math.min(d, dim(y, m))));
  }

  /* Resmî tatil mi? P = TR_PARAMS (tatil tablosu) */
  function isHoliday(t, P) {
    if (!P || !P.tatil) return false;
    var s = iso(t), md = s.slice(5), y = s.slice(0, 4);
    if (P.tatil.sabit.indexOf(md) > -1) return true;
    var dini = P.tatil.dini[y];
    return !!(dini && dini.indexOf(s) > -1);
  }
  function isWorkday(t, opts) {
    var wd = new Date(t).getUTCDay();
    if (wd === 0 || (wd === 6 && !(opts && opts.cumartesi))) return false;
    if (opts && opts.tatil && isHoliday(t, opts.P)) return false;
    return true;
  }

  /* İki tarih arası özet. opts: {dahil:bool, tatil:bool, cumartesi:bool, P} */
  function aralik(a, b, opts) {
    opts = opts || {};
    var ta = parse(a), tb = parse(b);
    if (isNaN(ta) || isNaN(tb)) return null;
    var neg = tb < ta;
    if (neg) { var x = ta; ta = tb; tb = x; }
    var end = tb + (opts.dahil ? DAY : 0);
    var gun = Math.round((end - ta) / DAY);
    var is = 0, haftaSonu = 0, tatil = 0;
    for (var t = ta; t < end; t += DAY) {
      var wd = new Date(t).getUTCDay();
      var hs = wd === 0 || (wd === 6 && !opts.cumartesi);
      if (hs) { haftaSonu++; continue; }
      if (opts.tatil && isHoliday(t, opts.P)) { tatil++; continue; }
      is++;
    }
    var ymd = diffYMD(iso(ta), iso(end));
    return {
      gun: gun, neg: neg, hafta: Math.floor(gun / 7), haftaGun: gun % 7,
      ay: ymd.y * 12 + ymd.m, ymd: ymd, isGunu: is, haftaSonu: haftaSonu, tatil: tatil,
      saat: gun * 24, dakika: gun * 1440
    };
  }

  /* Tarihe gün ekle/çıkar. opts.isGunu: yalnız iş günlerini say */
  function ekle(a, n, opts) {
    opts = opts || {};
    var t = parse(a);
    if (isNaN(t) || !isFinite(n)) return null;
    n = Math.trunc(n);
    if (!opts.isGunu) return iso(t + n * DAY);
    var step = n < 0 ? -1 : 1, left = Math.abs(n);
    while (left > 0) { t += step * DAY; if (isWorkday(t, opts)) left--; }
    return iso(t);
  }

  /* Yaş. 29 Şubat doğumlular artık olmayan yılda 1 Mart'ta yaş alır. */
  function yas(dogum, hedef) {
    var td = parse(dogum), th = parse(hedef);
    if (isNaN(td) || isNaN(th) || th < td) return null;
    var r = diffYMD(dogum, hedef);
    var D = new Date(td), H = new Date(th);
    var bm = D.getUTCMonth(), bd = D.getUTCDate();
    function bday(y) { return (bm === 1 && bd === 29 && !isLeap(y)) ? Date.UTC(y, 2, 1) : Date.UTC(y, bm, bd); }
    var ny = H.getUTCFullYear(), next = bday(ny);
    if (next <= th) next = bday(++ny);
    var gun = Math.round((th - td) / DAY);
    var isToday = bday(H.getUTCFullYear()) === th;
    return {
      y: r.y, m: r.m, d: r.d, toplamAy: r.y * 12 + r.m, toplamHafta: Math.floor(gun / 7), toplamGun: gun,
      toplamSaat: gun * 24, sonrakiDogumGunu: iso(next), kalanGun: isToday ? 0 : Math.round((next - th) / DAY),
      yeniYas: isToday ? r.y : r.y + 1, dogduguGun: gunAdi(td), bugunDogumGunu: isToday
    };
  }

  return { parse: parse, iso: iso, today: function () { return iso(today()); }, diffDays: diffDays, diffYMD: diffYMD,
    addDays: addDays, addMonths: addMonths, aralik: aralik, ekle: ekle, yas: yas, isHoliday: isHoliday,
    isWorkday: isWorkday, uzun: uzun, gunAdi: gunAdi, isLeap: isLeap, AYLAR: AYLAR, GUNLER: GUNLER, DAY: DAY };
});
