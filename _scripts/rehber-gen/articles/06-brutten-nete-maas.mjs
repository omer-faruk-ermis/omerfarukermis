import { cta, ad, note, steps, table } from "../lib.mjs";

const n = (s) => `<span class="num">${s}</span>`;

export default {
  order: 6,
  slug: "brutten-nete-maas-hesaplama",
  cat: "maas",
  keyword: "brütten nete maaş hesaplama nasıl yapılır",
  secondary: ["brüt maaştan kesintiler 2026", "net maaş neden düşer", "kümülatif vergi matrahı", "netten brüte hesaplama"],
  title: "Brütten Nete Maaş Hesaplama Nasıl Yapılır? 2026 Örnekli",
  desc: "Brüt maaştan SGK, işsizlik, gelir ve damga vergisi nasıl düşülür? 2026 dilimleriyle 50.000 TL brüt örneği, yıl içinde net maaşın neden düştüğü.",
  h1: "Brütten nete maaş hesaplama nasıl yapılır?",
  crumb: "Brütten nete maaş",
  cardText: "50.000 TL brüt kaç net eder, Ekim'de neden azalır? 2026 dilimleriyle satır satır bordro.",
  lead: "İş görüşmesinde brüt konuşulur, hesaba net yatar. Arayı kapatan dört kesintiyi gerçek bir 2026 örneğiyle tek tek hesaplıyorum; sonunda yıl içinde netin neden düştüğünü de göreceksin.",
  short: `<p>Brütten SGK işçi payı (%14) ve işsizlik sigortası (%1) düşülür, kalan tutar gelir vergisi matrahıdır. Matraha 2026 dilimine göre %15-40 vergi uygulanır, asgari ücret istisnası düşülür; brütün binde 7,59'u damga vergisidir (250,70 TL istisna). Örnek: <strong>50.000 TL brüt, Ocak'ta 40.207,53 TL net</strong> eder.</p>`,
  body: `
<h2 id="formul">Formül: dört kesinti, bir istisna</h2>
<p>Bordro karmaşık görünür ama mantığı basit. Brüt maaştan sırayla şunlar çıkar:</p>
${table(["Kesinti", "Nasıl hesaplanır", "2026 oranı"], [
  ["SGK işçi payı", "Brüt × oran", "%14"],
  ["İşsizlik sigortası işçi payı", "Brüt × oran", "%1"],
  ["Gelir vergisi", "(Brüt − SGK − işsizlik) üzerinden dilimli; asgari ücret istisnası düşülür", "%15 – %40"],
  ["Damga vergisi", "Brüt × binde 7,59; 250,70 TL istisna düşülür", "‰7,59"],
])}
<p>SGK ve işsizlik kesintisi brütün tamamına uygulanır ama bir tavanı var: 2026'da prime esas kazanç tavanı 297.270 TL. Brütün bunun üstündeyse fazlasından SGK kesilmez.</p>

<h2 id="ornek">Adım adım örnek: 50.000 TL brüt (Ocak 2026)</h2>
<p>Aşağıdaki rakamlar sitedeki <a href="/brut-net-maas-hesaplama/">brüt net maaş hesaplama</a> aracının bire bir çıktısı. Kendi bordronla yan yana koyarak takip et.</p>
${steps([
  { t: "SGK işçi payı:", d: `50.000 × 0,14 = <strong>7.000 TL</strong>` },
  { t: "İşsizlik sigortası:", d: `50.000 × 0,01 = <strong>500 TL</strong>` },
  { t: "Gelir vergisi matrahı:", d: `50.000 − 7.000 − 500 = <strong>42.500 TL</strong>` },
  { t: "Gelir vergisi:", d: `Ocak'ta kümülatif matrah 42.500 TL, ilk dilimdeyiz: 42.500 × 0,15 = 6.375 TL. Asgari ücret istisnası (4.211,33 TL) düşülür: <strong>2.163,67 TL</strong>.` },
  { t: "Damga vergisi:", d: `50.000 × 0,00759 = 379,50 TL. İstisna (250,70 TL) düşülür: <strong>128,80 TL</strong>.` },
  { t: "Net maaş:", d: `50.000 − 7.000 − 500 − 2.163,67 − 128,80 = <strong>40.207,53 TL</strong>.` },
])}

<h2 id="dilimler">2026 gelir vergisi dilimleri</h2>
<p>Ücretliler için 2026 tarifesi aşağıda. Buradaki kritik kelime <strong>kümülatif</strong>: dilim, o ayki matraha değil, yıl başından o aya kadar biriken toplam matraha göre belirlenir.</p>
${table(["Kümülatif matrah", "Oran", "Vergi"], [
  [n("0 – 190.000 TL"), "%15", "Matrah × 0,15"],
  [n("190.000 – 400.000 TL"), "%20", n("28.500 + (M − 190.000) × 0,20")],
  [n("400.000 – 1.500.000 TL"), "%27", n("70.500 + (M − 400.000) × 0,27")],
  [n("1.500.000 – 5.300.000 TL"), "%35", n("367.500 + (M − 1.500.000) × 0,35")],
  [n("5.300.000 TL üzeri"), "%40", n("1.697.500 + (M − 5.300.000) × 0,40")],
], "GVK 103. madde, 332 Seri No'lu GV Genel Tebliği")}

<h2 id="neden-duser">Net maaş yıl içinde neden düşer?</h2>
<p>Her yıl Mayıs-Haziran gibi "maaşım neden azaldı?" mesajları gelir. Zam yok, kesinti yok, ama hesaba daha az para yatmış. Sebep kümülatif matrah. 50.000 TL brüt alan birinin matrahı her ay 42.500 TL artıyor; Mayıs'ta toplam 212.500 TL'ye çıkıp 190.000 TL sınırını geçiyor ve fazlası %20'den vergilendiriliyor. Ekim'de 400.000 TL'yi geçip %27'ye çıkıyor.</p>
${table(["Ay", "Kümülatif matrah", "Dilim", "Net maaş"], [
  ["Ocak – Nisan", n("42.500 → 170.000"), "%15", n("40.207,53 TL")],
  ["Mayıs", n("212.500"), "%15 → %20", n("39.082,53 TL")],
  ["Haziran", n("255.000"), "%20", n("38.082,53 TL")],
  ["Temmuz", n("297.500"), "%20", n("38.408,95 TL")],
  ["Ağustos – Eylül", n("340.000 → 382.500"), "%20", n("39.486,30 TL")],
  ["Ekim", n("425.000"), "%20 → %27", n("37.736,30 TL")],
  ["Kasım – Aralık", n("467.500 → 510.000"), "%27", n("36.511,30 TL")],
], "50.000 TL brüt, teşviksiz, 2026. Yıllık toplam net 466.135,63 TL")}
<p>Temmuz ve Ağustos'ta netin biraz <em>artması</em> tuhaf görünebilir. O aylarda asgari ücret istisnası büyüyor (4.211,33 → 4.537,75 → 5.615,10 TL), çünkü asgari ücretin kendi kümülatif matrahı da 190.000 TL'yi geçiyor. Ocak'ta yeni yıl başlayınca matrah sıfırlanır ve net tekrar en yüksek seviyeye döner.</p>
${note("<strong>Maaşın daha yüksekse etki daha sert.</strong> 80.000 TL brüt alan birinin neti Ocak'ta 61.654,83 TL iken Temmuz'da 53.821,25 TL'ye iniyor, Aralık'ta 54.898,60 TL. Yıllık bütçe yaparken Ocak netini 12 ile çarpma; yıllık toplam neti kullan.", "warn")}
${cta({ href: "/brut-net-maas-hesaplama/", title: "12 ayın netini tek tabloda gör", text: "Brütünü yaz; her ayın SGK, vergi, damga kesintisini ve netini ay ay gösteririm. Yıl içinde zam aldıysan zam ayını da seçebilirsin.", btn: "Brüt net maaş hesaplama" })}

<h2 id="netten-brute">Netten brüte nasıl hesaplanır?</h2>
<p>Tersi biraz daha zor, çünkü gelir vergisi dilimli olduğu için formülü geriye çeviremezsin. Bordro programları da araç da şunu yapar: bir brüt tahmin eder, netini hesaplar, hedef nete eşit olana kadar tahmini düzeltir. Örnek: Ocak'ta eline 40.000 TL net geçmesi için brütün yaklaşık <strong>49.709,72 TL</strong> olması gerekir.</p>
<p>Burada bir tuzak var. "Net 40.000 TL'ye anlaştık" diyorsan, işveren yıl boyu her ay 40.000 TL net ödemek için brütü ay ay artırmak zorunda: aynı hesapla Kasım-Aralık'ta brüt 55.692,02 TL'ye çıkıyor. Bu yüzden iş teklifinde net konuşuluyorsa "yıl boyu net mi, Ocak neti mi?" sorusunu sor. Sözleşmede brüt yazıyorsa netin yıl içinde düşeceğini baştan bil.</p>
${ad({ id: "yazilim" })}

<h2 id="isveren">İşveren maliyeti: brütün üstüne ne eklenir?</h2>
<p>Çalışanın brütü işverenin toplam maliyeti değil. Üstüne %21,75 işveren SGK payı ve %2 işveren işsizlik payı eklenir. 50.000 TL brüt için:</p>
${table(["", "Teşviksiz", "İmalat dışı (2 puan)", "İmalat (5 puan)"], [
  ["İşveren SGK", n("10.875 TL"), n("9.875 TL"), n("8.375 TL")],
  ["İşveren işsizlik", n("1.000 TL"), n("1.000 TL"), n("1.000 TL")],
  ["<strong>Toplam maliyet</strong>", n("<strong>61.875 TL</strong>"), n("<strong>60.875 TL</strong>"), n("<strong>59.375 TL</strong>")],
])}
<p>Kendi işini yapan biri olarak söyleyeyim: eleman almadan önce bu tabloyu bir kez hesapla. Çalışanın eline 40 bin geçmesi için senin cebinden 60 binin üstünde çıkıyor.</p>

<h2 id="kontrol">Bordronu kontrol ederken dikkat et</h2>
<ul>
<li><strong>Yemek ve yol yardımı:</strong> Nakit ödenen yemek ve yol parası brüte eklenir ve vergilendirilir; yemek kartında günlük belli bir tutara kadar istisna vardır.</li>
<li><strong>Prim ve ikramiye:</strong> O ayın brütünü büyütür, kümülatif matrahı hızlandırır; sonraki aylarda üst dilime daha erken geçersin.</li>
<li><strong>Eksik gün:</strong> Rapor veya ücretsiz izin varsa SGK günü 30'dan az olur; kesintiler gün sayısına göre değişir.</li>
<li><strong>Yıl ortasında iş değişikliği:</strong> Yeni işverene önceki kümülatif matrahını bildirmezsen ilk aylarda %15'ten kesilir, yıl sonunda beyanname ile fark çıkabilir.</li>
</ul>
`,
  faq: [
    { q: "Brüt maaştan hangi kesintiler yapılır?", a: "2026'da brüt maaştan %14 SGK işçi payı, %1 işsizlik sigortası, %15-40 arası dilimli gelir vergisi ve binde 7,59 damga vergisi kesilir. Gelir ve damga vergisinden asgari ücrete denk gelen tutar istisna olarak düşülür." },
    { q: "50.000 TL brüt maaş kaç TL net eder?", a: "2026 Ocak ayında 50.000 TL brüt maaş 40.207,53 TL net eder. Kümülatif vergi matrahı arttıkça net düşer; Kasım ve Aralık'ta 36.511,30 TL olur. Yıllık toplam net 466.135,63 TL'dir." },
    { q: "Net maaşım neden Mayıs ya da Ekim'de düştü?", a: "Gelir vergisi yıl başından biriken kümülatif matraha göre hesaplanır. Matrah 190.000 TL'yi geçince %20, 400.000 TL'yi geçince %27 dilime girersin ve aynı brütle daha az net alırsın. Ocak'ta matrah sıfırlanır." },
    { q: "Netten brüte nasıl hesaplanır?", a: "Gelir vergisi dilimli olduğu için formül tersine çevrilemez; bir brüt tahmin edilip neti hedefe eşitlenene kadar düzeltilir. Örneğin Ocak 2026'da 40.000 TL net için yaklaşık 49.709,72 TL brüt gerekir." },
    { q: "İşveren maliyeti nasıl hesaplanır?", a: "Brüt maaşa %21,75 işveren SGK payı ve %2 işveren işsizlik payı eklenir. 50.000 TL brüt için teşviksiz maliyet 61.875 TL'dir; imalat dışı 2 puan indirimle 60.875 TL olur." },
  ],
  howto: {
    name: "Brütten nete maaş nasıl hesaplanır?",
    time: "PT5M",
    tools: ["Hesap makinesi", "Brüt net maaş hesaplama aracı"],
    steps: [
      { n: "SGK işçi payını düş", t: "Brüt maaşı 0,14 ile çarp ve brütten çıkar.", anchor: "ornek" },
      { n: "İşsizlik sigortasını düş", t: "Brüt maaşı 0,01 ile çarp ve çıkar; kalan tutar gelir vergisi matrahıdır.", anchor: "ornek" },
      { n: "Gelir vergisini hesapla", t: "Kümülatif matrahın girdiği dilime göre vergiyi bul, o ayın asgari ücret istisnasını düş.", anchor: "dilimler" },
      { n: "Damga vergisini hesapla", t: "Brütü 0,00759 ile çarp, 250,70 TL istisnayı düş.", anchor: "ornek" },
      { n: "Neti bul", t: "Brütten dört kesintiyi çıkar; kalan tutar net maaştır.", anchor: "ornek" },
    ],
  },
  related: ["asgari-ucret-2026-net-ne-kadar", "kidem-tazminati-nasil-hesaplanir", "kdv-dahil-fiyat-nasil-hesaplanir"],
  sideTool: { href: "/brut-net-maas-hesaplama/", name: "Brüt net maaş 2026", desc: "Brütten nete, netten brüte 12 ay bordro", icon: "₺" },
  adSide: "egitim-ai",
  adCtx: "hesap",
  disclaimer: "Bu rehber bilgi amaçlıdır; 2026 parametreleri 6 Kasım 2026 itibarıyla kontrol edildi. Kesin tutar için bordronu ve resmî kaynakları kontrol et.",
};
