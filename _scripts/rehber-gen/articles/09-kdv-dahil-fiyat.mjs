import { cta, ad, note, steps, table } from "../lib.mjs";

const n = (s) => `<span class="num">${s}</span>`;

export default {
  order: 9,
  slug: "kdv-dahil-fiyat-nasil-hesaplanir",
  cat: "maas",
  keyword: "kdv dahil fiyat nasıl hesaplanır",
  secondary: ["kdv hariç fiyat bulma", "tersten kdv hesaplama", "%20 kdv nasıl hesaplanır", "kdv oranları 2026"],
  title: "KDV Dahil Fiyat Nasıl Hesaplanır? Ekleme ve Ayırma",
  desc: "KDV hariç tutarı 1,20 ile çarp, KDV dahil fiyatı 1,20'ye böl. %1, %10, %20 oranlarıyla örnekler, sık yapılan hata ve iskontolu faturada doğru sıra.",
  h1: "KDV dahil fiyat nasıl hesaplanır?",
  crumb: "KDV dahil fiyat hesabı",
  cardText: "1,20 ile çarp, 1,20'ye böl. Ama 1.200 × 0,20 neden KDV değil? Örnekli, tablolu.",
  lead: "Teklif verirken, fatura keserken ya da \"bu fiyata KDV dahil mi?\" diye sorarken aynı iki işlem lazım. İkisini de, herkesin bir kez düştüğü hatayla birlikte anlatıyorum.",
  short: `<p><strong>KDV eklemek için</strong> KDV hariç tutarı (1 + oran) ile çarp: 1.000 TL × 1,20 = 1.200 TL. <strong>KDV ayırmak için</strong> KDV dahil tutarı (1 + oran)'a böl: 1.200 ÷ 1,20 = 1.000 TL, KDV 200 TL. 2026'da oranlar %1, %10 ve %20. KDV dahil fiyatı 0,20 ile çarpmak yanlış sonuç verir.</p>`,
  body: `
<h2 id="oranlar">2026 KDV oranları</h2>
<p>Türkiye'de üç KDV oranı var ve 10 Temmuz 2023'ten beri değişmedi:</p>
${table(["Oran", "Nerede uygulanır (genel olarak)"], [
  ["%20", "Genel oran: elektronik, mobilya, çoğu hizmet, yazılım, danışmanlık, otomobil yedek parça ve listede ayrıca sayılmayan her şey"],
  ["%10", "Bazı gıda ürünleri, tekstil ve hazır giyim, lokanta ve yemek hizmetleri, bazı sağlık ürünleri gibi kanuna ekli listedekiler"],
  ["%1", "Temel gıdaların bir kısmı (ekmek, un gibi), gazete ve dergi, bazı tarım ürünleri ve kanuna ekli listedekiler"],
], "Hangi ürünün hangi oranda olduğu KDV Kanunu'na ekli listelerde belirtilir; emin değilsen mali müşavirine sor")}
<p>Bir ürünün oranını tahmin etmek yerine faturaya bak. Fatura kesen tarafsan ve emin değilsen, yanlış oran sonradan cezalı düzeltme demek; bu yüzden ilk kez kestiğin ürün grubu için mali müşavirine bir kez sormak ucuz bir sigorta.</p>

<h2 id="ekleme">KDV hariç fiyata KDV ekleme</h2>
<p>Elinde KDV'siz bir fiyat var (teklif, toptan liste, \"+KDV\" yazan etiket) ve müşterinin ödeyeceği tutarı bulmak istiyorsun.</p>
<p><strong>KDV dahil fiyat = KDV hariç fiyat × (1 + oran / 100)</strong></p>
${steps([
  { t: "Oranı ondalığa çevir.", d: "%20 → 0,20; %10 → 0,10; %1 → 0,01." },
  { t: "1 ekle.", d: "%20 için çarpan 1,20; %10 için 1,10; %1 için 1,01." },
  { t: "KDV hariç tutarla çarp.", d: "1.000 TL × 1,20 = <strong>1.200 TL</strong>." },
  { t: "KDV tutarını bul.", d: "Dahil tutardan hariç tutarı çıkar: 1.200 − 1.000 = 200 TL. Ya da doğrudan 1.000 × 0,20." },
])}

<h2 id="ayirma">KDV dahil fiyattan KDV'yi ayırma (tersten KDV)</h2>
<p>Daha sık lazım olan bu. Mağazada etiket KDV dahil, sen KDV'siz fiyatı ya da içindeki KDV'yi merak ediyorsun. Ya da bir müşteri "her şey dahil 24.000 TL" dedi, fatura keseceksin.</p>
<p><strong>KDV hariç fiyat = KDV dahil fiyat ÷ (1 + oran / 100)</strong></p>
${steps([
  { t: "Çarpanı bul.", d: "%20 için 1,20." },
  { t: "KDV dahil tutarı çarpana böl.", d: "1.200 ÷ 1,20 = <strong>1.000 TL</strong> (KDV hariç)." },
  { t: "KDV'yi bul.", d: "1.200 − 1.000 = <strong>200 TL</strong>." },
])}
${note("<strong>En yaygın hata: dahil fiyatı 0,20 ile çarpmak.</strong> 1.200 × 0,20 = 240 TL yapar, ama içindeki KDV 200 TL. Çünkü KDV, KDV dahil fiyat üzerinden değil, KDV hariç fiyat üzerinden hesaplanır. Aynı şekilde 1.200'den %20 \"indirince\" de 960 TL bulursun, bu da yanlış. Doğrusu her zaman 1,20'ye bölmek.", "warn")}
<p>Pratik kısayol: %20 KDV dahil bir tutarın içindeki KDV, tutarın tam olarak <strong>1/6</strong>'sıdır (0,20 ÷ 1,20). %10'da 1/11, %1'de 1/101. 1.200 TL'nin altıda biri 200 TL; hesap makinesi yoksa bile kafadan bulursun.</p>
${cta({ href: "/kdv-hesaplama/", title: "KDV'yi ekle ya da ayır, üç oranla birden", text: "Tutarı yaz, yönü seç: KDV hariç tutar, KDV ve KDV dahil toplam %1, %10, %20 için yan yana çıkar.", btn: "KDV hesaplama aracını aç" })}

<h2 id="ornekler">Örnek tablo: üç oranla aynı hesap</h2>
${table(["İşlem", "%20", "%10", "%1"], [
  ["1.000 TL'ye KDV ekle", n("1.200,00"), n("1.100,00"), n("1.010,00")],
  ["İçindeki KDV", n("200,00"), n("100,00"), n("10,00")],
  ["1.200 TL KDV dahil → hariç", n("1.000,00"), n("1.090,91"), n("1.188,12")],
  ["1.200 TL içindeki KDV", n("200,00"), n("109,09"), n("11,88")],
  ["2.499 TL KDV dahil → hariç", n("2.082,50"), n("2.271,82"), n("2.474,26")],
], "Tutarlar TL, kuruşa yuvarlanmıştır")}

<h2 id="iskonto">İskonto ve KDV: hangisi önce?</h2>
<p>Faturada indirim varsa sıra şu: <strong>önce iskonto, sonra KDV</strong>. KDV, malın gerçekten satıldığı bedel üzerinden alınır.</p>
<p>Örnek: KDV hariç liste fiyatı 1.000 TL, %10 iskonto yapıyorsun.</p>
<ol>
<li>İskontolu tutar: 1.000 × 0,90 = 900 TL</li>
<li>KDV (%20): 900 × 0,20 = 180 TL</li>
<li>Toplam: 900 + 180 = <strong>1.080 TL</strong></li>
</ol>
<p>Sonucu değiştirmez gibi görünse de (1.200 × 0,90 da 1.080 eder) faturada KDV matrahı 900 TL olarak yazılmalı. İskontoyu KDV'li tutardan düşüp faturaya öyle yazarsan matrah yanlış görünür. Yüzdeli indirimleri hızlı hesaplamak için <a href="/yuzde-hesaplama/">yüzde hesaplama</a> aracı iyi iş görür.</p>
${ad({ id: "yazilim" })}

<h2 id="etiket">Etikette yazan fiyat KDV dahil mi?</h2>
<p>Tüketiciye satışta evet. Mağazada, internet sitesinde ya da menüde son kullanıcıya gösterilen fiyatın tüm vergiler dahil olması gerekir; kasada "üstüne KDV eklenecek" demek tüketici mevzuatına aykırıdır. "+KDV" ifadesini daha çok toptan satışta, firmalar arası tekliflerde ve hizmet sözleşmelerinde görürsün. Bir firmadan teklif aldıysan ve fiyatın yanında hiçbir şey yazmıyorsa, imzalamadan önce sor. Aradaki fark %20; 50.000 TL'lik bir işte 10.000 TL eder.</p>
<h2 id="telefonda">Telefonun hesap makinesiyle</h2>
<p>Telefonundaki hesap makinesi yeterli, sadece % tuşuna güvenme. Bazı hesap makinelerinde "1.200 − 20 %" işlemi 960 verir, ki bu tersten KDV için yanlış. Güvenli yol her zaman çarpma ve bölme:</p>
<ul>
<li>KDV eklemek: <code>1000 × 1.2</code></li>
<li>KDV ayırmak: <code>1200 ÷ 1.2</code></li>
</ul>
<p>Bilgisayardaysan <a href="/hesap-makinesi/">online hesap makinesi</a> klavyeyle çalışır, işlem geçmişini de tutar.</p>

<h2 id="fatura">Faturada tutarı yazıyla yazmak</h2>
<p>Fatura, çek ya da senet keserken toplam tutarın yazıyla da yazılması gerekir: "Yalnız binyüzseksen Türk Lirası" gibi. Türkçede bu yazımın kendine has kuralları var (bitişik yazılır, "bir bin" denmez). Hata yapmamak için <a href="/sayiyi-yaziya-cevirme/">sayıyı yazıya çevirme</a> aracını kullanabilirsin.</p>

<h2 id="serbest">Serbest çalışanlar için bir not</h2>
<p>Ben de uzun süre teklif verirken "fiyat KDV dahil mi hariç mi" cümlesini yazmayı unuttum ve her seferinde %20'lik bir belirsizlik kaldı. Tekliflerinde fiyatın yanına mutlaka <strong>"+KDV"</strong> ya da <strong>"KDV dahil"</strong> yaz. Kurumsal müşteriler genelde KDV hariç fiyat bekler, bireysel müşteriler KDV dahil fiyatı duymak ister. Aynı rakamı iki farklı şekilde anlayan iki taraf, iş bitince tatsız bir konuşma yapar.</p>
`,
  faq: [
    { q: "KDV dahil fiyat nasıl hesaplanır?", a: "KDV hariç fiyat (1 + oran/100) ile çarpılır. %20 KDV için 1.000 TL × 1,20 = 1.200 TL. Aradaki 200 TL KDV tutarıdır." },
    { q: "KDV dahil fiyattan KDV nasıl çıkarılır?", a: "KDV dahil fiyat (1 + oran/100)'e bölünür. 1.200 TL ÷ 1,20 = 1.000 TL KDV hariç fiyat, aradaki 200 TL KDV'dir. %20 KDV'de içteki KDV tutarın 1/6'sıdır." },
    { q: "1.200 TL'nin KDV'si neden 240 TL değil?", a: "KDV, KDV hariç tutar üzerinden hesaplanır. 1.200 TL KDV dahil ise hariç tutar 1.000 TL'dir ve KDV 200 TL'dir. 1.200 × 0,20 işlemi KDV'nin KDV'sini de hesaba katar." },
    { q: "2026'da KDV oranları nedir?", a: "Genel oran %20, indirimli oranlar %10 ve %1'dir. Oranlar 10 Temmuz 2023'ten beri değişmedi; hangi ürünün hangi oranda olduğu KDV Kanunu'na ekli listelerde yer alır." },
    { q: "İskonto KDV'den önce mi sonra mı düşülür?", a: "Önce iskonto düşülür, KDV iskontolu tutar üzerinden hesaplanır. 1.000 TL'ye %10 iskonto yapılırsa matrah 900 TL, KDV 180 TL, toplam 1.080 TL olur." },
    { q: "Mağazadaki etiket fiyatı KDV dahil mi?", a: "Evet. Tüketiciye gösterilen fiyatın tüm vergiler dahil olması gerekir. +KDV ifadesi daha çok firmalar arası tekliflerde ve toptan satışta kullanılır; teklifte belirtilmemişse imzalamadan önce sorulmalıdır." },
  ],
  howto: {
    name: "KDV dahil fiyattan KDV nasıl ayrılır?",
    time: "PT1M",
    tools: ["Hesap makinesi", "KDV hesaplama aracı"],
    steps: [
      { n: "Çarpanı bul", t: "KDV oranını 100'e bölüp 1 ekle; %20 için çarpan 1,20'dir.", anchor: "ayirma" },
      { n: "Dahil tutarı çarpana böl", t: "KDV dahil fiyatı çarpana böl; sonuç KDV hariç fiyattır.", anchor: "ayirma" },
      { n: "KDV tutarını bul", t: "KDV dahil fiyattan KDV hariç fiyatı çıkar.", anchor: "ayirma" },
    ],
  },
  related: ["kira-artis-orani-nasil-hesaplanir", "brutten-nete-maas-hesaplama", "asgari-ucret-2026-net-ne-kadar"],
  sideTool: { href: "/kdv-hesaplama/", name: "KDV hesaplama", desc: "%1, %10, %20 KDV dahil ve hariç", icon: "KDV" },
  adSide: "yazilim",
  adCtx: "hesap",
  disclaimer: "Bu rehber bilgi amaçlıdır; 2026 parametreleri 6 Kasım 2026 itibarıyla kontrol edildi. Ürün bazında oran ve fatura düzeni için mali müşavirine danış.",
};
