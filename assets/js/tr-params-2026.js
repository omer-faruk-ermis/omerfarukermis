/* ==========================================================================
   Türkiye 2026 mevzuat parametreleri — TEK KAYNAK.
   Maaş, tazminat, işsizlik, kira, kredi, tapu, KDV ve izin hesaplayıcılarının
   hepsi buradan okur. Yıl/dönem değişince yalnız bu dosyayı güncelleyin.
   Son güncelleme: 6 Kasım 2026
   Tarayıcıda window.TR_PARAMS, Node'da module.exports.
   ========================================================================== */
(function (g) {
  "use strict";
  var P = {
    year: 2026,
    updated: "2026-11-06",
    updatedText: "6 Kasım 2026",

    /* --- Asgari ücret 2026 (1 Ocak–31 Aralık 2026; Temmuz'da ara zam yok) ---
       https://www.alomaliye.com/2025/12/23/2026-yili-asgari-ucreti-2026-yili-asgari-ucret-bilgilendirme/
       https://kpmgvergi.com/yayinlar/mali-bultenler/sosyal-guvenlik/2026-yili-asgari-ucreti-aciklandi/3342
       https://www.ey.com/tr_tr/insights/tax/2026-asgari-ucret  (RG 26.12.2025) */
    asgari: {
      brut: 33030.00,
      net: 28075.50,
      gunlukBrut: 1101.00,
      gvMatrah: 28075.50,          // 33.030 − %14 SGK − %1 işsizlik
      damgaIstisna: 250.70,        // 33.030 × 0,00759
      isverenDestegi: 1270          // asgari ücret desteği, TL/ay
    },

    /* --- SGK prim oranları 2026 (KVSK %2,25 varsayımı) ---
       https://www.alomaliye.com/2025/12/21/2025-2026-isveren-tesvik-ve-sgk-prim-oranlari-karsilastirma-tablosu/
       https://www.alomaliye.com/2026/07/29/sgk-primleri-rehberi-2026/ */
    sgk: {
      isci: 0.14,                  // MYÖ %9 + GSS %5
      isciIssizlik: 0.01,
      isveren: 0.2175,             // MYÖ %12 + GSS %7,5 + KVSK %2,25
      isverenIssizlik: 0.02,
      tesvik: { yok: 0, imalatDisi: 0.02, imalat: 0.05 },  // hazine indirimi (puan)
      taban: 33030.00,             // prime esas kazanç alt sınırı (aylık)
      tavan: 297270.00             // 9 × brüt asgari ücret
    },

    /* --- Gelir vergisi tarifesi 2026 (GVK 103, 332 Seri No'lu GV Genel Tebliği, RG 31.12.2025) ---
       https://www.alomaliye.com/2025/12/31/2026-yili-vergi-dilimleri/
       https://www.pwc.com.tr/tr/hizmetlerimiz/vergi/bultenler/2026/2026-yili-bazi-gelir-vergisi-rakamlari.html
       Her satır: [dilim üst sınırı, oran] */
    gelirVergisi: {
      ucret: [[190000, 0.15], [400000, 0.20], [1500000, 0.27], [5300000, 0.35], [Infinity, 0.40]],
      ucretDisi: [[190000, 0.15], [400000, 0.20], [1000000, 0.27], [5300000, 0.35], [Infinity, 0.40]]
    },

    /* --- Damga vergisi: ücret, kıdem/ihbar tazminatı, işsizlik ödeneği binde 7,59 --- */
    damga: 0.00759,

    /* --- Kıdem tazminatı tavanı (çıkış tarihine göre) ---
       https://www.hurriyet.com.tr/yazarlar/noyan-dogan/calisanin-kidem-tazminati-artti-43232416
       https://www.alomaliye.com/2026/07/06/2026-kidem-tazminati-tavani-2-donem-guncel-tutar-ve-merak-edilenler/
       https://www.parasut.com/blog/kidem-tazminati-hesaplamak
       2025 dönemleri kaynakla teyit edilmedi. 1 Ocak 2027 tavanı Aralık 2026 sonunda açıklanacak. */
    kidemTavan: [
      { from: "2025-01-01", to: "2025-06-30", tavan: 46655.43, teyit: false },
      { from: "2025-07-01", to: "2025-12-31", tavan: 53919.68, teyit: false },
      { from: "2026-01-01", to: "2026-06-30", tavan: 64948.77, teyit: true },
      { from: "2026-07-01", to: "2026-12-31", tavan: 73729.87, teyit: true }
    ],

    /* --- İhbar süreleri (4857 s. İş Kanunu md. 17); kıdem ay cinsinden üst sınır --- */
    ihbar: [
      { ustAy: 6, dahil: false, hafta: 2 },    // 6 aydan az
      { ustAy: 18, dahil: true, hafta: 4 },    // 6 ay – 1,5 yıl
      { ustAy: 36, dahil: true, hafta: 6 },    // 1,5 – 3 yıl
      { ustAy: Infinity, dahil: true, hafta: 8 } // 3 yıldan fazla
    ],

    /* --- Yıllık ücretli izin (İş Kanunu md. 53) --- */
    izin: {
      kademe: [{ yilEnFazla: 5, gun: 14 }, { yilAlti: 15, gun: 20 }, { gun: 26 }],
      gencYasli: { enCokYas: 18, enAzYas: 50, enAz: 20 },  // 18 yaş ve altı, 50 yaş ve üstü en az 20 gün
      yerAltiEk: 4
    },

    /* --- İşsizlik ödeneği 2026 ---
       https://www.haberturk.com/2026-issizlik-maasi-ne-kadar-oldu-zamli-issizlik-maasi-kac-tl-ye-yukseldi-en-dusuk-ve-en-yuksek-issizlik-odenegi-ne-kadar-3849742
       https://www.kariyer.net/kariyer-rehberi/?p=22851 */
    issizlik: {
      oran: 0.40,                  // son 4 ay brüt ortalamasının %40'ı
      tavanOran: 0.80,             // brüt asgari ücretin %80'i
      taban: 13212.00,             // 33.030 × %40
      tavan: 26424.00,             // 33.030 × %80
      sure: [[1080, 300], [900, 240], [600, 180]],   // [en az prim günü, ödeme günü]
      kesintisizGun: 120
    },

    /* --- KDV oranları (10.07.2023'ten beri değişmedi) ---
       https://www.gib.gov.tr/  ·  https://www.tahanci.av.tr/kdv-hesaplama/ */
    kdv: [1, 10, 20],

    /* --- Kira artış oranı: TÜFE 12 aylık ortalamaya göre değişim (%), VERİ AYINA göre.
       Yenileme ayında bir önceki ayın verisi uygulanır (ör. Kasım 2026 yenilemesi = Ekim 2026 verisi).
       https://data.tuik.gov.tr/  (resmî)
       https://www.capital.com.tr/haberler/tum-haberler/ekim-2026-kira-artis-orani-aciklandi-iste-konut-ve-is-yerleri-icin-yeni-kira-artis-hesaplamasi
       https://teklifimgelsin.com/blog/kira-artis-orani  (Ekim 2026 verisi %31,23 — 3 Kasım 2026 TÜİK bülteni; TÜİK'ten teyit edin)
       Her ayın 3'ünde yeni satır ekleyin. */
    kiraTufe: {
      "2025-01": 56.35, "2025-02": 53.83, "2025-03": 51.26, "2025-04": 48.73,
      "2025-05": 45.80, "2025-06": 43.23, "2025-07": 41.13, "2025-08": 39.62,
      "2025-09": 38.36, "2025-10": 37.15, "2025-11": 35.91, "2025-12": 34.88,
      "2026-01": 33.98, "2026-02": 33.39, "2026-03": 32.82, "2026-04": 32.43,
      "2026-05": 32.24, "2026-06": 32.03, "2026-07": 31.90, "2026-08": 31.79,
      "2026-09": 31.49, "2026-10": 31.23
    },

    /* --- Tapu harcı (492 s. Harçlar Kanunu) --- alıcı binde 20 + satıcı binde 20
       https://www.kazimceylan.av.tr/tapu-harci-hesaplama
       https://www.allianz.com.tr/tr_TR/seninle-guzel/tapu-harci-ne-kadar.html */
    tapu: { alici: 0.02, satici: 0.02 },

    /* --- Kredi vergileri (faiz tutarı üzerinden). Konut kredisi muaf.
       https://www.hesapkurdu.com/konut-kredisi/rehber/kredi-faizleri-dusecek-mi
       https://www.enuygunfinans.com/finans-rehberi/ihtiyac-kredisi-sozlesmesinde-sik-gecen-terimler-ve-anlamlari/ */
    kredi: {
      ihtiyac: { kkdf: 0.15, bsmv: 0.15 },
      tasit: { kkdf: 0.15, bsmv: 0.15 },
      konut: { kkdf: 0, bsmv: 0 }
    },

    /* --- Resmî tatiller (iş günü hesabı için). Sabit günler her yıl; dinî bayramlar yıla göre.
       Arife günleri yarım gün olduğundan iş günü sayılır. Diyanet takvimiyle teyit edin. */
    tatil: {
      sabit: ["01-01", "04-23", "05-01", "05-19", "07-15", "08-30", "10-29"],
      dini: {
        "2025": ["2025-03-30", "2025-03-31", "2025-04-01", "2025-06-06", "2025-06-07", "2025-06-08", "2025-06-09"],
        "2026": ["2026-03-20", "2026-03-21", "2026-03-22", "2026-05-27", "2026-05-28", "2026-05-29", "2026-05-30"],
        "2027": ["2027-03-09", "2027-03-10", "2027-03-11", "2027-05-16", "2027-05-17", "2027-05-18", "2027-05-19"]
      }
    },

    /* Sayfalarda gösterilen kaynak bağlantıları */
    kaynak: {
      asgari: "https://www.alomaliye.com/2025/12/23/2026-yili-asgari-ucreti-2026-yili-asgari-ucret-bilgilendirme/",
      vergi: "https://www.alomaliye.com/2025/12/31/2026-yili-vergi-dilimleri/",
      sgk: "https://www.alomaliye.com/2026/07/29/sgk-primleri-rehberi-2026/",
      kidem: "https://www.alomaliye.com/2026/07/06/2026-kidem-tazminati-tavani-2-donem-guncel-tutar-ve-merak-edilenler/",
      issizlik: "https://www.kariyer.net/kariyer-rehberi/?p=22851",
      tuik: "https://data.tuik.gov.tr/",
      tapu: "https://www.allianz.com.tr/tr_TR/seninle-guzel/tapu-harci-ne-kadar.html",
      mevzuat: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=4857&MevzuatTur=1&MevzuatTertip=5"
    }
  };
  if (typeof module === "object" && module.exports) module.exports = P;
  else g.TR_PARAMS = P;
})(typeof self !== "undefined" ? self : this);
