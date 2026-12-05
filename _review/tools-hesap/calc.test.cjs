/* Hesaplama fonksiyonlarının birim testleri.  node _review/tools-hesap/calc.test.cjs */
const path = require("path");
const J = (p) => path.join(__dirname, "../../assets/js", p);
const P = require(J("tr-params-2026.js"));
const T = require(J("calc/tarih.js"));
const M = require(J("calc/maas.js"));
const Z = require(J("calc/tazminat.js"));
const F = require(J("calc/finans.js"));
const G = require(J("calc/genel.js"));
const K = require(J("calc/kit.js"));

let pass = 0, fail = 0;
function eq(name, got, exp, tol = 0.005) {
  const ok = typeof exp === "number" ? Math.abs(got - exp) <= tol : JSON.stringify(got) === JSON.stringify(exp);
  if (ok) pass++; else { fail++; console.log("FAIL", name, "→ got", got, "expected", exp); }
}

/* --- Türkçe sayı ayrıştırma --- */
eq("num 1.234,56", K.parse("1.234,56"), 1234.56);
eq("num 33.030", K.parse("33.030"), 33030);
eq("num 1.250.000", K.parse("1.250.000"), 1250000);
eq("num 12,5", K.parse("12,5"), 12.5);
eq("num 1234.56", K.parse("1234.56"), 1234.56);
eq("num %20", K.parse("%20"), 20);
eq("num 50 TL", K.parse("50 TL"), 50);
eq("num empty", isNaN(K.parse("")), true);
eq("num -3,5", K.parse("-3,5"), -3.5);

/* --- Brüt → net (2026) --- */
const au = M.bruttenNete(33030);
au.aylar.forEach((a) => eq("asgari net ay " + a.ay, a.net, 28075.50));
eq("asgari sgk", au.aylar[0].sgk, 4624.20);
eq("asgari issizlik", au.aylar[0].issizlik, 330.30);
eq("asgari gv matrah", au.aylar[0].gvMatrah, 28075.50);
eq("asgari isveren sgk", au.aylar[0].isverenSgk, 7184.03);
eq("asgari isveren issizlik", au.aylar[0].isverenIssizlik, 660.60);
eq("asgari maliyet", au.aylar[0].maliyet, 40874.63);
eq("asgari maliyet 5 puan", M.ay(33030, 1, 0, { tesvik: 0.05 }).maliyet, 39223.13);
eq("asgari maliyet 2 puan", M.ay(33030, 1, 0, { tesvik: 0.02 }).maliyet, 40214.03);
eq("GV istisna Ocak", M.gvIstisna(1), 4211.33);
eq("GV istisna Haziran", M.gvIstisna(6), 4211.33);
eq("GV istisna Temmuz", M.gvIstisna(7), 4537.75);
eq("GV istisna Ağustos", M.gvIstisna(8), 5615.10);
eq("GV istisna Aralık", M.gvIstisna(12), 5615.10);
eq("tarife 190.000", M.tarife(190000), 28500);
eq("tarife 400.000", M.tarife(400000), 70500);
eq("tarife 1.500.000", M.tarife(1500000), 367500);
eq("tarife 5.300.000", M.tarife(5300000), 1697500);
eq("tarife 6.000.000", M.tarife(6000000), 1697500 + 700000 * 0.40);
/* 50.000 brüt, Ocak: elle hesap */
const b50 = M.ay(50000, 1, 0);
eq("50k sgk", b50.sgk, 7000); eq("50k issz", b50.issizlik, 500); eq("50k matrah", b50.gvMatrah, 42500);
eq("50k gv", b50.gv, 6375); eq("50k gv ödenecek", b50.gvOdenecek, 6375 - 4211.33);
eq("50k damga", b50.damga, 379.50 - 250.70); eq("50k net", b50.net, 50000 - 7000 - 500 - 2163.67 - 128.80);
/* SGK tavanı */
eq("tavan sgk matrah", M.ay(400000, 1, 0).sgkMatrah, 297270);
/* Netten brüte tersini bulmalı */
const nb = M.nettenBrute(28075.50);
nb.aylar.forEach((a) => eq("netten brüte asgari ay " + a.ay, a.brut, 33030, 0.02));
const nb2 = M.nettenBrute(60000);
nb2.aylar.forEach((a) => eq("netten brüte 60k net ay " + a.ay, a.net, 60000, 0.011));
const bn = M.bruttenNete(80000);
eq("80k yıl sonu net düşer", bn.aylar[11].net < bn.aylar[0].net, true);
const back = M.nettenBrute(bn.aylar.map((a) => a.net));
back.aylar.forEach((a, i) => eq("80k gidiş-dönüş ay " + (i + 1), a.brut, 80000, 0.02));

/* --- Kıdem --- */
const k1 = Z.kidem({ giris: "2021-03-01", cikis: "2026-03-01", brut: 50000 });
eq("kıdem 5 yıl brüt", k1.brut, 250000); eq("kıdem damga", k1.damga, 1897.50); eq("kıdem net", k1.net, 248102.50);
const k2 = Z.kidem({ giris: "2016-01-01", cikis: "2026-09-15", brut: 100000 });
eq("kıdem tavan 2. dönem", k2.tavan, 73729.87); eq("kıdem tavan aşıldı", k2.tavanAsildi, true);
eq("kıdem süre", [k2.sure.y, k2.sure.m, k2.sure.d], [10, 8, 14]);
eq("kıdem tavanlı brüt", k2.brut, Math.round((73729.87 * 10 + 73729.87 * 8 / 12 + 73729.87 * 14 / 365) * 100) / 100);
eq("kıdem tavan 1. dönem", Z.kidem({ giris: "2020-01-01", cikis: "2026-05-10", brut: 90000 }).tavan, 64948.77);
eq("kıdem 1 yıldan az hak yok", Z.kidem({ giris: "2026-01-01", cikis: "2026-10-01", brut: 40000 }).hakVar, false);

/* --- İhbar --- */
eq("ihbar 5 ay", Z.ihbar({ giris: "2026-01-01", cikis: "2026-05-20", brut: 30000 }).hafta, 2);
eq("ihbar tam 6 ay", Z.ihbar({ giris: "2026-01-01", cikis: "2026-07-01", brut: 30000 }).hafta, 4);
eq("ihbar 1,5 yıl tam", Z.ihbar({ giris: "2024-01-01", cikis: "2025-07-01", brut: 30000 }).hafta, 4);
eq("ihbar 2 yıl", Z.ihbar({ giris: "2024-01-01", cikis: "2026-01-01", brut: 30000 }).hafta, 6);
eq("ihbar tam 3 yıl", Z.ihbar({ giris: "2023-01-01", cikis: "2026-01-01", brut: 30000 }).hafta, 6);
const ih = Z.ihbar({ giris: "2022-01-01", cikis: "2026-01-01", brut: 30000, gvOran: 0.15 });
eq("ihbar 4 yıl gün", ih.gun, 56); eq("ihbar brüt", ih.brut, 56000); eq("ihbar gv", ih.gv, 8400);
eq("ihbar damga", ih.damga, 425.04); eq("ihbar net", ih.net, 47174.96);

/* --- İşsizlik --- */
const is1 = F.issizlik({ brutlar: [100000, 100000, 100000, 100000], primGun: 1100 });
eq("işsizlik tavan brüt", is1.brut, 26424); eq("işsizlik tavan net", is1.net, 26223.44); eq("işsizlik 10 ay", is1.gun, 300);
const is2 = F.issizlik({ brutlar: [33030, 33030, 33030, 33030], primGun: 700 });
eq("işsizlik taban brüt", is2.brut, 13212); eq("işsizlik taban net", is2.net, 13111.72); eq("işsizlik 6 ay", is2.gun, 180);
eq("işsizlik 40k", F.issizlik({ brutlar: [40000, 40000, 40000, 40000], primGun: 950 }).brut, 16000);
eq("işsizlik 8 ay", F.issizlik({ brutlar: [40000], primGun: 950 }).gun, 240);
eq("işsizlik hak yok", F.issizlik({ brutlar: [40000], primGun: 500 }).hak, false);

/* --- Kira --- */
eq("kira 20000 × %31,49", F.kira(20000, 31.49).yeni, 26298);
eq("kira oranı Ekim 2026", F.kiraOrani("2026-10").oran, 31.49);
eq("kira oranı Eylül 2026", F.kiraOrani("2026-09").oran, 31.79);
eq("kira oranı Kasım 2026", F.kiraOrani("2026-11").oran, 31.23);
eq("kira oranı Ocak 2026 → Aralık 2025 verisi", F.kiraOrani("2026-01").veriAyi, "2025-12");

/* --- Kredi --- */
eq("kredi taksit 100k %3 12ay", F.kredi({ tutar: 100000, faiz: 3, vade: 12 }).taksit, 10046.21);
const kr = F.kredi({ tutar: 100000, faiz: 3, vade: 12, kkdf: 0.15, bsmv: 0.15 });
eq("kredi etkin aylık", kr.etkinAylik, 3.9);
eq("kredi vergili taksit", kr.taksit, Math.round(F.taksit(100000, 0.039, 12) * 100) / 100);
eq("kredi kalan 0", kr.rows[11].kalan, 0);
eq("kredi anapara toplamı", kr.rows.reduce((s, r) => s + r.anapara, 0), 100000, 0.01);
eq("kredi ilk ay faiz", kr.rows[0].faiz, 3000); eq("kredi ilk ay kkdf", kr.rows[0].kkdf, 450); eq("kredi ilk ay bsmv", kr.rows[0].bsmv, 450);
eq("kredi faizsiz", F.kredi({ tutar: 12000, faiz: 0, vade: 12 }).taksit, 1000);

/* --- Tapu --- */
const tp = F.tapu({ bedel: 3000000, rayic: 2000000, doner: 0 });
eq("tapu alıcı", tp.alici, 60000); eq("tapu satıcı", tp.satici, 60000); eq("tapu toplam", tp.toplamHarc, 120000);
eq("tapu rayiç esas", F.tapu({ bedel: 1000000, rayic: 1500000 }).matrah, 1500000);

/* --- Yıllık izin --- */
eq("izin günü 1", F.izinGunu(1, 30), 14); eq("izin günü 5", F.izinGunu(5, 30), 14); eq("izin günü 6", F.izinGunu(6, 30), 20);
eq("izin günü 14", F.izinGunu(14, 30), 20); eq("izin günü 15", F.izinGunu(15, 30), 26); eq("izin 50 yaş", F.izinGunu(2, 50), 20);
eq("izin 18 yaş", F.izinGunu(1, 18), 20); eq("izin yer altı", F.izinGunu(3, 30, true), 18); eq("izin 0 yıl", F.izinGunu(0, 30), 0);
const iz = F.izin({ giris: "2019-04-15", tarih: "2026-11-06" });
eq("izin kıdem yıl", iz.kidemYil, 7); eq("izin hak", iz.hak, 20); eq("izin toplam", iz.toplam, 14 * 5 + 20 * 2);

/* --- Tarih --- */
eq("gün 2026 yılı", T.aralik("2026-01-01", "2027-01-01").gun, 365);
eq("gün artık yıl", T.aralik("2024-01-01", "2025-01-01").gun, 366);
eq("gün dahil", T.aralik("2026-01-01", "2026-01-31", { dahil: true }).gun, 31);
eq("iş günü Pzt-Cuma dahil", T.aralik("2026-11-02", "2026-11-06", { dahil: true }).isGunu, 5);
eq("iş günü Kasım 2026", T.aralik("2026-11-01", "2026-12-01").isGunu, 21);
eq("iş günü Mayıs 2026 tatilli", T.aralik("2026-05-01", "2026-06-01", { tatil: true, P }).isGunu, 21 - 1 - 1 - 3);
eq("ekle 100 gün", T.ekle("2026-01-01", 100), "2026-04-11");
eq("ekle -1 gün", T.ekle("2026-03-01", -1), "2026-02-28");
eq("ekle 5 iş günü (Cuma'dan)", T.ekle("2026-11-06", 5, { isGunu: true }), "2026-11-13");
eq("diffYMD", T.diffYMD("1990-05-20", "2026-11-06"), { y: 36, m: 5, d: 17, neg: false });
const y1 = T.yas("1990-05-20", "2026-11-06");
eq("yaş yıl", y1.y, 36); eq("yaş toplam gün", y1.toplamGun, 13319); eq("sonraki doğum günü", y1.sonrakiDogumGunu, "2027-05-20");
eq("doğduğu gün", y1.dogduguGun, "Pazar");
eq("29 Şubat 28 Şubat'ta", T.yas("2000-02-29", "2001-02-28").y, 0);
eq("29 Şubat 1 Mart'ta", T.yas("2000-02-29", "2001-03-01").y, 1);
eq("29 Şubat sonraki", T.yas("2000-02-29", "2026-11-06").sonrakiDogumGunu, "2027-03-01");
eq("geçersiz tarih", isNaN(T.parse("2026-02-31")), true);

/* --- Yüzde / KDV --- */
eq("250'nin %20'si", G.yuzde.yuzdesi(250, 20), 50);
eq("80→100 %25", G.yuzde.degisim(80, 100), 25);
eq("1000 −%15", G.yuzde.cikar(1000, 15), 850);
eq("1000 +%20", G.yuzde.ekle(1000, 20), 1200);
eq("50, 200'ün %25'i", G.yuzde.oran(50, 200), 25);
eq("120 → %20 öncesi", G.yuzde.oncesi(120, 20), 100);
eq("100→80 −%20", G.yuzde.degisim(100, 80), -20);
eq("KDV dahil 1200", G.kdv(1200, 20, "dahil"), { haric: 1000, kdv: 200, dahil: 1200, oran: 20 });
eq("KDV hariç 1000", G.kdv(1000, 20, "haric").dahil, 1200);
eq("KDV %10 dahil 550", G.kdv(550, 10, "dahil").haric, 500);
eq("KDV %1 hariç 1000", G.kdv(1000, 1, "haric").kdv, 10);
eq("KDV %18 özel", G.kdv(100, 18, "haric").dahil, 118);

/* --- Not ortalaması --- */
const gn = G.gano([{ kredi: 4, harf: "AA" }, { kredi: 3, harf: "BB" }, { kredi: 2, harf: "CC" }]);
eq("GANO", gn.donem, (16 + 9 + 4) / 9);
eq("GANO önceki", G.gano([{ kredi: 30, harf: "BA" }], null, { gano: 3, kredi: 30 }).genel, 3.25);
const ls = G.lise([{ saat: 6, puan: 90 }, { saat: 4, puan: 80 }, { saat: 2, puan: 70 }]);
eq("lise ort", ls.ortalama, (540 + 320 + 140) / 12); eq("lise belge", ls.belge, "tesekkur");
eq("lise takdir", G.lise([{ saat: 5, puan: 90 }, { saat: 5, puan: 85 }]).belge, "takdir");
eq("lise başarısız ders belge yok", G.lise([{ saat: 5, puan: 100 }, { saat: 1, puan: 40 }]).belge, null);

/* --- Vize final --- */
eq("vize final ortalama", G.vizeFinal({ vize: 50, vizeOran: 40, final: 70 }).ortalama, 62);
eq("gereken final", G.vizeFinal({ vize: 40, vizeOran: 40, gecme: 50 }).gereken, (50 - 16) / 0.6);
eq("gereken final tam", G.vizeFinal({ vize: 40, vizeOran: 40, gecme: 50 }).gerekenTam, 57);
eq("baraj", G.vizeFinal({ vize: 100, vizeOran: 40, gecme: 50, baraj: 45 }).gereken, 45);
eq("imkânsız", G.vizeFinal({ vize: 0, vizeOran: 50, gecme: 60 }).mumkun, false);

/* --- Sağlık --- */
eq("VKİ 70/1,75", Math.round(G.vki(175, 70).vki * 10) / 10, 22.9);
eq("VKİ sınıf", G.vki(175, 70).sinif.k, "normal");
eq("VKİ obez", G.vki(170, 105).sinif.k, "obez2");
eq("sağlıklı min 170", G.vki(170, 60).min, 53.465, 0.01);
eq("sağlıklı max 170", G.vki(170, 60).max, 71.961, 0.01);
const ik = G.idealKilo(180, "e");
eq("Devine erkek 180", ik.devine, 50 + 2.3 * (180 / 2.54 - 60));
eq("Robinson kadın 165", G.idealKilo(165, "k").robinson, 49 + 1.7 * (165 / 2.54 - 60));
eq("BMI22 170", G.idealKilo(170, "k").bmi22, 63.58);

/* --- Gebelik --- */
const gb = G.gebelik({ sat: "2026-01-01", bugun: "2026-05-01" });
eq("TDT", gb.dogum, "2026-10-08"); eq("gebelik gün", gb.gun, 120); eq("hafta", gb.hafta, 17); eq("hafta+gün", gb.gunArti, 1);
eq("trimester", gb.trimester, 2); eq("kalan", gb.kalan, 160);
eq("döngü 35", G.gebelik({ sat: "2026-01-01", bugun: "2026-05-01", dongu: 35 }).dogum, "2026-10-15");
eq("1. trimester", G.gebelik({ sat: "2026-01-01", bugun: "2026-02-15" }).trimester, 1);

/* --- Ek: sabit brüt, artan oranlı ihbar vergisi, Türkçe iyelik eki --- */
const sb = M.sabitBrut(40000);
eq("sabit brüt yıllık ort. net", M.bruttenNete(sb).toplam.net / 12, 40000, 0.05);
eq("sabit brüt asgari", M.sabitBrut(28075.5), 33030, 0.02);
eq("ihbar kümülatif %27", Z.ihbar({ giris: "2022-01-01", cikis: "2026-11-06", brut: 50000, kumMatrah: 467500 }).gv, 25200);
const ihJ = Z.ihbar({ giris: "2022-01-01", cikis: "2026-05-06", brut: 50000, kumMatrah: 170000 });
eq("ihbar dilim atlaması", ihJ.gv, Math.round(((190000 - 170000) * 0.15 + (170000 + ihJ.brut - 190000) * 0.20) * 100) / 100);
[[20, "'si"], [15, "'i"], [30, "'u"], [100, "'ü"], [6, "'sı"], [12.5, "'i"], [40, "'ı"], [1000, "'i"], [3, "'ü"], [9, "'u"], [60, "'ı"], [70, "'i"], [2000000, "'u"]]
  .forEach(([n, e]) => eq("iyelik eki " + n, G.iyelik(n), e));

console.log(`\n${pass} geçti, ${fail} başarısız`);
process.exit(fail ? 1 : 0);
