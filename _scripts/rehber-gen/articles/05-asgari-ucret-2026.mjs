import { cta, ad, note, table } from "../lib.mjs";

const n = (s) => `<span class="num">${s}</span>`;

export default {
  order: 5,
  featured: 1,
  featStat: "28.075,50 ₺",
  featNote: "2026 net asgari ücret · brüt 33.030 ₺",
  slug: "asgari-ucret-2026-net-ne-kadar",
  cat: "maas",
  keyword: "2026 asgari ücret net ne kadar",
  secondary: ["asgari ücret brüt 2026", "asgari ücret işveren maliyeti 2026", "asgari ücret kesintileri", "asgari ücret saatlik 2026"],
  title: "2026 Asgari Ücret Net Ne Kadar? Brüt, Kesinti, Maliyet",
  desc: "2026 asgari ücret net 28.075,50 TL, brüt 33.030 TL. Kesintiler, günlük ve saatlik ücret, işveren maliyeti ve ay ay vergi istisnası tek sayfada.",
  h1: "2026 asgari ücret net ne kadar?",
  crumb: "2026 asgari ücret",
  cardText: "Net 28.075,50 TL. Brütten nete her kesinti, saatlik ücret ve işverene toplam maliyet.",
  lead: "Asgari ücretin \"eline geçen\" kısmı ile bordrodaki brüt rakam arasında neden 5 bin TL fark var? 2026 rakamlarını kalem kalem açıyorum; işveren tarafını da unutmadan.",
  short: `<p>2026'da asgari ücret <strong>brüt 33.030 TL, net 28.075,50 TL</strong>. Aradaki fark %14 SGK işçi payı (4.624,20 TL) ve %1 işsizlik sigortası (330,30 TL). Gelir vergisi ve damga vergisi istisna nedeniyle sıfır. İşverene toplam maliyeti teşviksiz 40.874,63 TL. Temmuz'da ara zam yapılmadı; rakam 31 Aralık 2026'ya kadar geçerli.</p>`,
  body: `
<h2 id="tablo">2026 asgari ücret tablosu</h2>
<p>Asgari ücret 26 Aralık 2025 tarihli Resmî Gazete'de yayımlandı ve 1 Ocak 2026'dan itibaren geçerli. 2025'e göre artış %27,01. Yılın ikinci yarısında ara zam yapılmadı, yani aşağıdaki rakamlar Ocak'tan Aralık'a kadar aynı.</p>
${table(["Kalem", "Aylık tutar"], [
  ["Brüt asgari ücret", n("33.030,00 TL")],
  ["SGK işçi payı (%14)", n("− 4.624,20 TL")],
  ["İşsizlik sigortası işçi payı (%1)", n("− 330,30 TL")],
  ["Gelir vergisi", n("0 TL (istisna)")],
  ["Damga vergisi", n("0 TL (istisna)")],
  ["<strong>Net asgari ücret</strong>", n("<strong>28.075,50 TL</strong>")],
], "Bekâr, çocuksuz, tek işveren; 2026 tüm aylar")}
<p>Bekâr ya da evli, çocuklu ya da çocuksuz fark etmez; net tutar herkes için aynı. Eskiden evli ve çocuklu çalışana ek ödeme olarak yansıyan asgari geçim indirimi (AGİ) 2022'de kaldırıldı ve yerine asgari ücretin vergiden tamamen muaf tutulması geldi. Bu yüzden bordronda artık AGİ satırı görmezsin.</p>

<h2 id="gunluk-saatlik">Günlük ve saatlik asgari ücret</h2>
<p>Yarı zamanlı çalışıyorsan ya da birkaç günlük iş için ücret konuşuyorsan bu rakamlar lazım olur. Günlük ücret ayı 30 gün sayarak, saatlik ücret ise haftalık 45 saat üzerinden aylık 225 saat sayarak bulunur.</p>
${table(["", "Brüt", "Net"], [
  ["Aylık", n("33.030,00 TL"), n("28.075,50 TL")],
  ["Günlük (÷ 30)", n("1.101,00 TL"), n("935,85 TL")],
  ["Saatlik (÷ 225)", n("146,80 TL"), n("124,78 TL")],
], "Saatlik tutarlar yuvarlanmıştır")}
<p>Fazla mesaide saatlik ücretin %50 fazlası ödenir. Asgari ücretli biri için bir saat fazla mesai brüt 146,80 × 1,5 = 220,20 TL eder. Fazla mesai ücreti asgari ücret istisnasının dışında kalan kısımdır; o ay gelir vergisi ve damga vergisi kesintisi çıkabilir.</p>

<h2 id="kesintiler">Kesintiler tek tek: neden 5 bin TL eksik?</h2>
<p>Brütten nete inerken sırayla şu hesap yapılıyor. Kendi bordronla karşılaştırmak istersen satır satır takip edebilirsin.</p>
<ol>
<li><strong>SGK işçi payı:</strong> 33.030 × 0,14 = 4.624,20 TL. Bunun %9'u emeklilik (malullük, yaşlılık, ölüm), %5'i genel sağlık sigortası.</li>
<li><strong>İşsizlik sigortası:</strong> 33.030 × 0,01 = 330,30 TL. İşten çıkarılırsan alacağın işsizlik maaşı bu kesintiden gelir.</li>
<li><strong>Gelir vergisi matrahı:</strong> 33.030 − 4.624,20 − 330,30 = 28.075,50 TL. Bu tutar %15 dilimde 4.211,33 TL vergi doğurur ama asgari ücret istisnası aynı tutarı siler.</li>
<li><strong>Damga vergisi:</strong> 33.030 × binde 7,59 = 250,70 TL. Bu da istisnayla sıfırlanır.</li>
</ol>
<p>Sonuç: 28.075,50 TL. Gelir vergisi matrahı ile net maaşın aynı rakam olması tesadüf değil; asgari ücretlide vergi kesilmediği için matrah doğrudan net olur.</p>

<h2 id="isveren">İşverene maliyeti: 40.874,63 TL</h2>
<p>Küçük bir işletmen varsa ya da ilk kez eleman alacaksan asıl merak ettiğin satır burası. Brüt ücretin üstüne işveren SGK payı ve işveren işsizlik payı eklenir.</p>
${table(["Kalem", "Oran", "Tutar"], [
  ["Brüt ücret", "", n("33.030,00 TL")],
  ["İşveren SGK payı", "%21,75", n("7.184,03 TL")],
  ["İşveren işsizlik payı", "%2", n("660,60 TL")],
  ["<strong>Toplam maliyet (teşviksiz)</strong>", "%23,75", n("<strong>40.874,63 TL</strong>")],
  ["İmalat dışı, 2 puan Hazine indirimi", "%21,75", n("40.214,03 TL")],
  ["İmalat, 5 puan Hazine indirimi", "%18,75", n("39.223,13 TL")],
])}
<p>Bunun yanında asgari ücret desteği olarak işverene çalışan başına ayda <strong>1.270 TL</strong> ödeniyor. Destek prime esas günlere göre hesaplanır ve şartları (borcun olmaması, bildirgelerin zamanında verilmesi gibi) SGK tarafından kontrol edilir. Kesin maliyet için mali müşavirine teşvik durumunu sormanı öneririm; 2026'da imalat dışı sektörlerde Hazine indirimi 4 puandan 2 puana düştü, bunu bilmeyen çok işveren var.</p>
${cta({ href: "/brut-net-maas-hesaplama/", title: "Kendi maaşını 12 ay için hesapla", text: "Asgari ücretin üstünde maaş alıyorsan net tutar yıl içinde değişir. Brütünü yaz, her ayın netini, kesintiyi ve işveren maliyetini tek tabloda gör.", btn: "Brüt net maaş hesaplama" })}

<h2 id="istisna">Asgari ücret istisnası ay ay</h2>
<p>Asgari ücretin üstünde maaş alan herkes de bu istisnadan yararlanır. Yani 60 bin TL brüt alan biri de, verginin asgari ücrete denk gelen kısmını ödemez. Ama istisna tutarı her ay aynı değil. Asgari ücretin kümülatif matrahı Temmuz'da 190.000 TL'lik ilk dilimi aştığı için istisna yılın ikinci yarısında büyüyor:</p>
${table(["Ay", "Gelir vergisi istisnası", "Damga vergisi istisnası"], [
  ["Ocak – Haziran", n("4.211,33 TL"), n("250,70 TL")],
  ["Temmuz", n("4.537,75 TL"), n("250,70 TL")],
  ["Ağustos – Aralık", n("5.615,10 TL"), n("250,70 TL")],
], "Kaynak: 2026 gelir vergisi tarifesi ile asgari ücret matrahı (28.075,50 TL) üzerinden hesap")}
<p>Bazı sitelerde yalnız Ocak rakamını (4.211,33 TL) görürsün; Ağustos bordronda istisna daha yüksek çıktıysa hata yok, tablo bu.</p>
${ad({ ctx: "hesap" })}

<h2 id="diger">Asgari ücrete bağlı diğer rakamlar</h2>
<p>Asgari ücret açıklanınca bir sürü başka tutar da onunla birlikte değişiyor. 2026 için en çok sorulanlar:</p>
<ul>
<li><strong>SGK prime esas kazanç tabanı:</strong> 33.030 TL. Kimsenin primi bunun altından yatırılamaz.</li>
<li><strong>SGK tavanı:</strong> 297.270 TL (asgari ücretin 9 katı). Bunun üstündeki maaş kısmından SGK kesilmez.</li>
<li><strong>İşsizlik maaşı:</strong> brüt en az 13.212 TL, en fazla 26.424 TL. Detay için <a href="/issizlik-maasi-hesaplama/">işsizlik maaşı hesaplama</a>.</li>
<li><strong>Kıdem tazminatı tavanı</strong> asgari ücrete değil memur katsayılarına bağlı; 1 Temmuz 2026'dan itibaren 73.729,87 TL. Ayrıntısı <a href="/rehber/kidem-tazminati-nasil-hesaplanir/">kıdem tazminatı rehberinde</a>.</li>
</ul>

<h2 id="2027">2027 asgari ücret ne zaman açıklanacak?</h2>
<p>Asgari Ücret Tespit Komisyonu genellikle Aralık ayında üç toplantı yapar ve yeni rakam Aralık'ın ikinci yarısında açıklanır; Resmî Gazete'de yayımlanınca 1 Ocak 2027'den itibaren geçerli olur. Ortada dolaşan tahminleri buraya yazmıyorum, çünkü tahmin rakamı bir maaş hesabının temeli olamaz. Açıklandığı gün bu sayfayı ve <a href="/brut-net-maas-hesaplama/">maaş hesaplama aracını</a> güncelleyeceğim.</p>
${note("<strong>Kısmi süreli çalışıyorsan:</strong> Asgari ücret tam süreli (haftada 45 saat) çalışma içindir. Haftada 20 saat çalışan birinin ücreti, çalıştığı saatle orantılı hesaplanır ve SGK primi de o güne göre yatar. Bordronda gün sayısı 30'dan azsa bu yüzdendir.", "tip")}
`,
  faq: [
    { q: "2026 asgari ücret net ne kadar?", a: "2026'da net asgari ücret aylık 28.075,50 TL'dir. Brüt tutar 33.030 TL'dir; aradaki fark %14 SGK işçi payı ve %1 işsizlik sigortası kesintisidir." },
    { q: "2026'da asgari ücrete Temmuz zammı yapıldı mı?", a: "Hayır. 2026'da ara zam yapılmadı; 33.030 TL brüt ve 28.075,50 TL net tutar 1 Ocak - 31 Aralık 2026 arasında geçerlidir." },
    { q: "Asgari ücretin işverene maliyeti ne kadar?", a: "Teşviksiz toplam maliyet 40.874,63 TL'dir. İmalat dışı sektörde 2 puan indirimle 40.214,03 TL, imalatta 5 puan indirimle 39.223,13 TL olur. Ayrıca işverene çalışan başına aylık 1.270 TL asgari ücret desteği ödenir." },
    { q: "2026 saatlik asgari ücret ne kadar?", a: "Aylık 225 saat üzerinden brüt saatlik ücret 146,80 TL, net saatlik ücret yaklaşık 124,78 TL'dir. Günlük brüt ücret 1.101 TL'dir." },
    { q: "Asgari ücretten gelir vergisi kesilir mi?", a: "Hayır. Asgari ücret gelir vergisi ve damga vergisinden istisnadır. Asgari ücretin üstünde maaş alanlar da verginin asgari ücrete denk gelen kısmını ödemez." },
    { q: "Evli ve çocuklu olunca asgari ücret değişir mi?", a: "Hayır. Asgari geçim indirimi (AGİ) 2022'de kaldırıldığı için medeni durum ve çocuk sayısı net asgari ücreti değiştirmez; herkes için 28.075,50 TL'dir." },
  ],
  related: ["brutten-nete-maas-hesaplama", "kidem-tazminati-nasil-hesaplanir", "kira-artis-orani-nasil-hesaplanir"],
  sideTool: { href: "/brut-net-maas-hesaplama/", name: "Brüt net maaş 2026", desc: "Brütten nete, netten brüte 12 ay bordro", icon: "₺" },
  adSide: "egitim-ai",
  adCtx: "hesap",
  disclaimer: "Bu rehber bilgi amaçlıdır; 2026 parametreleri 6 Kasım 2026 itibarıyla kontrol edildi. Kesin tutar için bordronu ve resmî kaynakları kontrol et.",
};
