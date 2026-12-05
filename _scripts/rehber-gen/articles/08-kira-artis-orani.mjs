import { cta, ad, note, steps, table } from "../lib.mjs";

const n = (s) => `<span class="num">${s}</span>`;

export default {
  order: 8,
  slug: "kira-artis-orani-nasil-hesaplanir",
  cat: "maas",
  keyword: "kira artış oranı 2026 nasıl hesaplanır",
  secondary: ["kasım 2026 kira artış oranı", "kira zammı hesaplama", "%25 kira sınırı kalktı mı", "12 aylık tüfe ortalaması"],
  title: "Kira Artış Oranı 2026 Nasıl Hesaplanır? Kasım: %31,23",
  desc: "Kira artışı 12 aylık TÜFE ortalamasıyla sınırlı. Kasım 2026 üst sınırı %31,23. Hangi ayın oranı uygulanır, yeni kira nasıl hesaplanır, örnekli anlattım.",
  h1: "Kira artış oranı 2026 nasıl hesaplanır?",
  crumb: "Kira artış oranı 2026",
  cardText: "Kasım 2026 üst sınırı %31,23. Hangi ayın oranı geçerli, ev sahibi daha fazlasını isteyebilir mi?",
  lead: "Ev sahibi \"bu yıl %50 artırıyorum\" dedi, sen yasal sınırı merak ediyorsun. Hangi ayın oranının geçerli olduğunu, yeni kirayı nasıl hesaplayacağını ve 5 yıl kuralını anlatıyorum.",
  short: `<p>Konut ve çatılı iş yerinde yıllık kira artışı, <strong>bir önceki ayın 12 aylık TÜFE ortalamasını</strong> geçemez. Kasım 2026'da yenilenen sözleşmeler için üst sınır <strong>%31,23</strong>. Yeni kira = mevcut kira × 1,3123. Örnek: 20.000 TL kira en fazla 26.246 TL olabilir. Daha düşük oranda anlaşmak serbest.</p>`,
  body: `
<h2 id="kural">Kural: TBK 344 ve 12 aylık TÜFE ortalaması</h2>
<p>Kira artışının sınırı Türk Borçlar Kanunu'nun 344. maddesinde yazıyor. Özetle: yenilenen kira yılında uygulanacak artış, bir önceki kira yılının <strong>tüketici fiyat endeksindeki on iki aylık ortalamalara göre değişimini</strong> geçemez. Bu kural konutlar ve çatılı iş yerleri (dükkân, ofis, depo) için aynıdır.</p>
<p>Burada en sık yapılan hata, TÜİK'in açıkladığı "yıllık enflasyon" rakamını kullanmak. Haberlerde manşet olan yıllık TÜFE (önceki yılın aynı ayına göre) ile kira için kullanılan <strong>12 aylık ortalama</strong> farklı sayılar ve aralarında çoğu zaman birkaç puan fark olur. Kasım 2026 yenilemelerinde geçerli olan 12 aylık ortalama %31,23. Kirada bu ikincisi geçerli.</p>

<h2 id="hangi-ay">Hangi ayın oranı uygulanır?</h2>
<p>Sözleşmenin yenilendiği ay değil, <strong>bir önceki ayın</strong> verisi kullanılır. TÜİK her ayın 3'ünde bir önceki ayın enflasyonunu açıklar. Sözleşmen 15 Kasım'da yenileniyorsa 3 Kasım'da açıklanan Ekim verisi geçerlidir.</p>
${table(["Yenileme ayı (2026)", "Veri ayı", "Üst sınır"], [
  ["Ocak", "Aralık 2025", n("%34,88")],
  ["Şubat", "Ocak 2026", n("%33,98")],
  ["Mart", "Şubat 2026", n("%33,39")],
  ["Nisan", "Mart 2026", n("%32,82")],
  ["Mayıs", "Nisan 2026", n("%32,43")],
  ["Haziran", "Mayıs 2026", n("%32,24")],
  ["Temmuz", "Haziran 2026", n("%32,03")],
  ["Ağustos", "Temmuz 2026", n("%31,90")],
  ["Eylül", "Ağustos 2026", n("%31,79")],
  ["Ekim", "Eylül 2026", n("%31,49")],
  ["<strong>Kasım</strong>", "Ekim 2026", n("<strong>%31,23</strong>")],
  ["Aralık", "Kasım 2026", "3 Aralık'ta açıklanır"],
], "TÜFE 12 aylık ortalamalara göre değişim (%). Kaynak: TÜİK bültenleri; resmî teyit için data.tuik.gov.tr")}
${note("<strong>Rakamı TÜİK'ten teyit et.</strong> Bu tablo 6 Kasım 2026'da kontrol edildi. Ev sahibinle tartışmaya girmeden önce TÜİK'in Tüketici Fiyat Endeksi bülteninde \"12 aylık ortalamalara göre değişim\" satırına bir kez bakmanı öneririm. Bülteni ekran görüntüsüyle göndermek tartışmayı kısa keser.", "tip")}

<h2 id="hesap">Yeni kira nasıl hesaplanır?</h2>
${steps([
  { t: "Yenileme ayını belirle.", d: "Sözleşmedeki başlangıç tarihine bak. 15 Kasım 2023'te başladıysa her yıl 15 Kasım'da yenilenir." },
  { t: "Bir önceki ayın oranını bul.", d: "Kasım yenilemesi için Ekim 2026 verisi: %31,23." },
  { t: "Çarpanı hesapla.", d: "1 + 31,23 / 100 = 1,3123." },
  { t: "Mevcut kirayla çarp.", d: "20.000 × 1,3123 = <strong>26.246 TL</strong>. Bu, ev sahibinin isteyebileceği en yüksek kiradır." },
  { t: "Farkı yaz.", d: "Aylık fark 6.246 TL, yıllık 74.952 TL. Bütçeni buna göre planla." },
])}
<p>Birkaç örnek daha, Kasım 2026 yenilemesi için:</p>
${table(["Mevcut kira", "Üst sınır (%31,23)", "Aylık artış"], [
  [n("10.000 TL"), n("13.123 TL"), n("3.123 TL")],
  [n("15.000 TL"), n("19.684,50 TL"), n("4.684,50 TL")],
  [n("20.000 TL"), n("26.246 TL"), n("6.246 TL")],
  [n("30.000 TL"), n("39.369 TL"), n("9.369 TL")],
])}
${cta({ href: "/kira-artis-hesaplama/", title: "Yeni kiranı saniyede hesapla", text: "Mevcut kiranı yaz, yenileme ayını seç. Oran tablodan otomatik gelir; ev sahibiyle daha düşük bir oranda anlaştıysan elle de girebilirsin.", btn: "Kira artış hesaplama" })}

<h2 id="yuzde-25">%25 sınırı ne oldu?</h2>
<p>Konut kiralarında artışı %25 ile sınırlayan geçici düzenleme 11 Haziran 2022'de başladı ve <strong>1 Temmuz 2023'te sona erdi</strong>. O tarihten beri tek sınır 12 aylık TÜFE ortalaması. Hâlâ "%25'ten fazla artıramaz" diyen yazılar görürsen eski tarihlidir.</p>

<h2 id="sozlesme">Sözleşmede farklı oran yazıyorsa?</h2>
<ul>
<li><strong>Sözleşmedeki oran TÜFE ortalamasından yüksekse</strong> (ör. "her yıl %50 artış"), yasal üst sınır geçerlidir. Kiracı aleyhine olan kısım uygulanmaz.</li>
<li><strong>Sözleşmedeki oran daha düşükse</strong> (ör. "%20 artış"), sözleşmedeki oran geçerlidir. Ev sahibi tek taraflı olarak yükseltemez.</li>
<li><strong>Sözleşmede artış maddesi hiç yoksa</strong>, artış yine TÜFE ortalamasıyla sınırlıdır; tarafların anlaşması gerekir.</li>
<li><strong>Daha düşük artışta anlaşmak serbest.</strong> Üst sınır bir tavan, zorunlu oran değil. Anlaştığınız oranı yazılı (mesaj bile olur) kayda geçirmeni öneririm.</li>
</ul>
${ad({ ctx: "hesap" })}

<h2 id="bes-yil">5 yıl kuralı ve kira tespit davası</h2>
<p>Beş yıldan uzun süren kira ilişkilerinde, beşinci yıldan sonraki yenileme döneminde kira artık sadece TÜFE ile değil, <strong>hakkaniyete göre</strong> belirlenebilir. Ev sahibi, aynı bölgedeki benzer evlerin kiralarının çok üstüne çıktığını düşünüyorsa kira tespit davası açabilir. Hâkim; emsal kiraları, evin durumunu ve önceki yılın TÜFE değişimini birlikte değerlendirir. 1 Eylül 2023'ten beri kira uyuşmazlıklarında dava açmadan önce arabulucuya başvurmak zorunlu; kendi durumun için bir avukata danışmak en doğrusu.</p>

<h2 id="mesaj">Ev sahibine ne yazmalısın?</h2>
<p>Çoğu kira tartışması rakamdan değil, üsluptan büyüyor. Ev sahibi yasal sınırın üstünde bir rakam söylediyse, kısa ve kayıt altında kalan bir mesaj işini görür. Ben şöyle bir şablon öneriyorum, kendine göre düzenle:</p>
<blockquote>Merhaba, sözleşmemiz 15 Kasım'da yenileniyor. TÜİK'in Ekim 2026 verisine göre 12 aylık TÜFE ortalaması %31,23. Mevcut kiram 20.000 TL olduğu için yeni kiram en fazla 26.246 TL oluyor. Kasım'dan itibaren bu tutarı yatıracağım. Bülten linkini de ekliyorum.</blockquote>
<p>Bu mesaj hem rakamı hem dayanağını söylüyor, tartışmaya kapı aralamıyor. Ev sahibiysen tersi de geçerli: artışı bildirirken oranı ve hangi ayın verisini kullandığını yaz, kiracı da aynı tabloya bakıp onaylasın.</p>

<h2 id="tahliye">"Artışı kabul etmezsen çık" denebilir mi?</h2>
<p>Hayır, en azından bu gerekçeyle doğrudan olmaz. Konut kiralarında sözleşme süresi bitince kiracı çıkmazsa sözleşme aynı şartlarla bir yıl uzar. Ev sahibi, kanunda sayılan nedenler (kendisinin ya da yakınının konut ihtiyacı, esaslı onarım, kiracının iki haklı ihtarı gibi) ya da sözleşmenin başlangıcından itibaren 10 yıllık uzama süresi dolmadan sırf daha yüksek kira için kiracıyı çıkaramaz. Yasal sınır kadar artırılmış kirayı düzenli ödeyen kiracı korunur.</p>
<h2 id="dikkat">Ev sahibi ve kiracı için pratik notlar</h2>
<ul>
<li>Artışı sözlü konuşsanız bile yeni tutarı mesaj ya da e-postayla teyit edin. İleride "ne konuşmuştuk" tartışması bitsin.</li>
<li>Kirayı elden değil banka havalesiyle öde, açıklamaya "Kasım 2026 kirası" gibi ay yaz.</li>
<li>Kiracıysan ve ev sahibi yasal sınırın üstünde isterse, farkı ödemek zorunda değilsin; sınır kadar artırılmış kirayı ödemeye devam et.</li>
<li>Ev alıyorsan kira yerine satın alma maliyetini de hesapla: <a href="/tapu-harci-hesaplama/">tapu harcı</a> ve <a href="/kredi-hesaplama/">kredi taksiti</a> araçları işini kolaylaştırır.</li>
</ul>
`,
  faq: [
    { q: "Kasım 2026 kira artış oranı ne kadar?", a: "Kasım 2026'da yenilenen konut ve iş yeri kira sözleşmeleri için yasal üst sınır %31,23'tür. Bu oran Ekim 2026 TÜFE'sinin 12 aylık ortalamasına göre değişimdir." },
    { q: "Kira artışında hangi ayın TÜFE'si kullanılır?", a: "Sözleşmenin yenilendiği aydan bir önceki ayın 12 aylık TÜFE ortalaması kullanılır. Kasım yenilemesinde 3 Kasım'da açıklanan Ekim verisi geçerlidir." },
    { q: "Yeni kira nasıl hesaplanır?", a: "Mevcut kira (1 + oran/100) ile çarpılır. Kasım 2026 için 20.000 TL × 1,3123 = 26.246 TL. Bu tutar ev sahibinin isteyebileceği en yüksek kiradır." },
    { q: "Kira artışında %25 sınırı devam ediyor mu?", a: "Hayır. Konut kiralarındaki %25 sınırı 1 Temmuz 2023'te sona erdi. Şu anki tek sınır 12 aylık TÜFE ortalamasıdır." },
    { q: "Ev sahibi sözleşmedeki yüksek oranı uygulayabilir mi?", a: "Sözleşmede yazan oran 12 aylık TÜFE ortalamasından yüksekse yasal sınır geçerlidir. Sözleşmedeki oran daha düşükse düşük oran uygulanır." },
    { q: "İş yeri kiralarında da aynı oran mı geçerli?", a: "Evet. TBK 344. madde konut ve çatılı iş yeri kiralarının ikisine de uygulanır; dükkân, ofis ve depo kiralarında da üst sınır 12 aylık TÜFE ortalamasıdır." },
  ],
  howto: {
    name: "Kira artışı nasıl hesaplanır?",
    time: "PT2M",
    tools: ["Kira artış hesaplama aracı"],
    steps: [
      { n: "Yenileme ayını belirle", t: "Kira sözleşmesinin başlangıç tarihine bakarak yenileme ayını bul.", anchor: "hesap" },
      { n: "Bir önceki ayın oranını bul", t: "Yenileme ayından bir önceki ayın 12 aylık TÜFE ortalamasını tablodan al.", anchor: "hangi-ay" },
      { n: "Çarpanı hesapla", t: "1 + oran / 100 formülüyle çarpanı bul. Kasım 2026 için 1,3123.", anchor: "hesap" },
      { n: "Mevcut kirayla çarp", t: "Mevcut kirayı çarpanla çarp; sonuç yasal üst sınırdır.", anchor: "hesap" },
    ],
  },
  related: ["kdv-dahil-fiyat-nasil-hesaplanir", "asgari-ucret-2026-net-ne-kadar", "brutten-nete-maas-hesaplama"],
  sideTool: { href: "/kira-artis-hesaplama/", name: "Kira artış hesaplama", desc: "TÜFE 12 aylık ortalamayla yeni kira", icon: "Ev" },
  adSide: "yazilim",
  adCtx: "hesap",
  disclaimer: "Bu rehber bilgi amaçlıdır; 2026 parametreleri 6 Kasım 2026 itibarıyla kontrol edildi. Kesin oran için kira sözleşmeni ve TÜİK bültenini kontrol et.",
};
