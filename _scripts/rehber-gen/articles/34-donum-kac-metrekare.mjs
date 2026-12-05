import { cta, ad, note, steps, table } from "../lib.mjs";

export default {
  order: 34,
  slug: "donum-kac-metrekare",
  cat: "arac",
  keyword: "1 dönüm kaç metrekare",
  secondary: ["dönüm kaç m2", "evlek kaç metrekare", "hektar kaç dönüm", "ar kaç metrekare", "eski dönüm kaç metrekare", "metrekareyi dönüme çevirme", "dekar kaç dönüm"],
  title: "1 Dönüm Kaç Metrekare? Evlek, Ar, Hektar ve Eski Dönüm",
  desc: "1 dönüm 1.000 m². Evlek, ar, dekar, hektar ve eski Osmanlı dönümü tablosu; tapudaki metrekareyi dönüme çevirme ve tarla hesabı için örnekler burada.",
  h1: "1 dönüm kaç metrekare? Evlek, ar, hektar ve eski dönüm tablosu",
  crumb: "1 dönüm kaç metrekare",
  cardText: "Dönüm, evlek, ar, dekar, hektar ve eski dönüm tablosu; tapu ve tarla için örnek hesaplar.",
  lead: "Tarla, bağ ya da arsa konuşulurken dönüm, tapuda ise metrekare yazar. İkisi arasında gidip gelmek basit bir çarpım, ama evlek, ar, hektar ve köylerde hâlâ duyulan eski dönüm devreye girince karışıyor. Hepsini tek tabloda topladım, altına da gerçek hayattan örnek hesaplar koydum.",
  short: `<p><strong>1 dönüm = 1.000 metrekare.</strong> 1 evlek 250 m² (dönümün dörtte biri), 1 ar 100 m², 1 dekar 1.000 m² (dönümle aynı), 1 hektar 10.000 m² yani 10 dönümdür. Eski Osmanlı dönümü ise yaklaşık 919,3 m²'dir. Metrekareyi dönüme çevirmek için 1.000'e böl: 4.750 m² = 4,75 dönüm. Hızlı hesap için <a href="/metrekare-donum-cevirme/">metrekare dönüm çevirme</a> aracını kullanabilirsin.</p>`,
  body: `
<h2 id="tablo">Dönüm, evlek, ar, hektar: tek tablo</h2>
${table(["Birim", "Metrekare", "Dönüm karşılığı", "Nerede kullanılır"], [
  ["1 metrekare (m²)", "1", "0,001 dönüm", "Tapu, imar, ilan"],
  ["1 ar", "100 m²", "0,1 dönüm", "Eski tapu kayıtları, Avrupa"],
  ["1 evlek", "250 m²", "0,25 dönüm", "Köy ve bağ bahçe konuşmalarında"],
  ["1 dönüm", "1.000 m²", "1 dönüm", "Tarla, bahçe, arsa"],
  ["1 dekar (da)", "1.000 m²", "1 dönüm", "Tarım istatistikleri, destek ödemeleri"],
  ["1 hektar (ha)", "10.000 m²", "10 dönüm", "Büyük araziler, orman, resmî raporlar"],
  ["1 km²", "1.000.000 m²", "1.000 dönüm", "İl, ilçe yüz ölçümü"],
  ["Eski dönüm (Osmanlı)", "≈ 919,3 m²", "≈ 0,92 dönüm", "Eski kayıtlar, miras konuşmaları"],
  ["1 acre (dönüm değil)", "≈ 4.046,9 m²", "≈ 4,05 dönüm", "ABD ve İngiltere ilanları"],
])}
<p>Bugün Türkiye'de kullanılan dönüm, metre sistemine geçişle 1.000 m²'ye eşitlenmiş \"yeni dönüm\"dür; tarım bakanlığı istatistiklerinde ve destek ödemelerinde aynı değer <strong>dekar</strong> adıyla geçer. Yani \"30 dekar buğday\" ile \"30 dönüm buğday\" aynı alan.</p>

<h2 id="cevirme">Metrekareyi dönüme, dönümü metrekareye çevirme</h2>
${table(["Ne çeviriyorsun", "İşlem", "Örnek"], [
  ["m² → dönüm", "1.000'e böl", "4.750 m² ÷ 1.000 = 4,75 dönüm"],
  ["dönüm → m²", "1.000 ile çarp", "3,2 dönüm × 1.000 = 3.200 m²"],
  ["m² → evlek", "250'ye böl", "1.500 m² ÷ 250 = 6 evlek"],
  ["evlek → dönüm", "4'e böl", "6 evlek ÷ 4 = 1,5 dönüm"],
  ["hektar → dönüm", "10 ile çarp", "2,4 ha × 10 = 24 dönüm"],
  ["dönüm → hektar", "10'a böl", "85 dönüm ÷ 10 = 8,5 ha"],
  ["ar → m²", "100 ile çarp", "12 ar × 100 = 1.200 m²"],
])}
<p>Bu çarpım ve bölmeleri elle yapmak istemiyorsan <a href="/metrekare-donum-cevirme/">metrekare dönüm çevirme</a> aracına tapudaki metrekareyi yaz; dönüm, evlek, hektar ve eski dönüm karşılığı aynı anda listelenir. Uzunluk, ağırlık ve diğer alan birimleri için de <a href="/birim-cevirici/">birim çevirici</a> var.</p>
${ad({ id: "yazilim" })}

<h2 id="ornekler">Gerçek hayattan örnek hesaplar</h2>
<h3>Tapuda 6.384 m² yazan tarla kaç dönüm?</h3>
<p>6.384 ÷ 1.000 = <strong>6,384 dönüm</strong>. Konuşurken \"6 dönüm 1,5 evlek\" de denir: 0,384 dönüm × 4 = 1,536 evlek. Yani 6 dönüm, 1 buçuk evlekten biraz fazla.</p>
<h3>Dikdörtgen tarlanın alanı</h3>
${steps([
  { t: "Kenarları metre cinsinden ölç.", d: "Örnek: 80 m × 45 m." },
  { t: "Çarp, metrekareyi bul.", d: "80 × 45 = 3.600 m²." },
  { t: "1.000'e böl.", d: "3.600 ÷ 1.000 = 3,6 dönüm (3 dönüm 2,4 evlek)." },
])}
<p>Tarla dikdörtgen değilse (yamuk ya da üçgen parçaları varsa) alanı üçgenlere bölüp ayrı ayrı hesaplamak gerekir. Bu durumda en doğru değer tapudaki ya da e-Devlet'teki parsel bilgisindeki metrekaredir; ölçerek bulduğun değer yalnızca tahmindir.</p>
<h3>Dönüm fiyatından toplam fiyat</h3>
<p>İlanda \"dönümü 450.000 TL\" yazıyor, tarla 7.250 m². Önce dönüme çevir: 7.250 ÷ 1.000 = 7,25 dönüm. Sonra çarp: 7,25 × 450.000 = <strong>3.262.500 TL</strong>. Ters yönden metrekare fiyatı: 450.000 ÷ 1.000 = 450 TL/m².</p>
<h3>Hektar verilen araziyi dönüme çevirmek</h3>
<p>Bir raporda \"12,5 hektar zeytinlik\" yazıyorsa: 12,5 × 10 = <strong>125 dönüm</strong>, yani 125.000 m².</p>
<h3>Bir futbol sahası kaç dönüm?</h3>
<p>Uluslararası maçların oynandığı 105 m × 68 m'lik saha 7.140 m², yani yaklaşık <strong>7,1 dönüm</strong>. Büyük bir alanı gözünde canlandırmak için kullanışlı bir ölçü.</p>

<h2 id="eski-donum">Eski dönüm ve bölgesel farklar</h2>
<p>Osmanlı döneminde dönüm, kenarları 40'ar \"arşın\" olan bir kare olarak tanımlanırdı ve yaklaşık <strong>919,3 m²</strong> ederdi. Eski tapu kayıtlarında, miras paylaşımında ya da bazı köylerde hâlâ bu değerle konuşulduğunu görebilirsin. Fark küçük görünür ama büyük arazide büyür: 50 eski dönüm ≈ 45.965 m², yani yeni dönümle yaklaşık 46 dönüm; aradaki fark 4 dönüm.</p>
${table(["Eski dönüm", "≈ Metrekare", "≈ Yeni dönüm"], [
  ["1", "919,3", "0,92"],
  ["5", "4.596,5", "4,60"],
  ["10", "9.193", "9,19"],
  ["25", "22.982,5", "22,98"],
  ["50", "45.965", "45,97"],
  ["100", "91.930", "91,93"],
])}
${note("<strong>Resmî işlemlerde tapudaki metrekare esastır.</strong> Alım satım, miras ya da kamulaştırmada \"dönüm\" ancak konuşma dili. Eski bir senette dönüm yazıyorsa ve fark önemliyse tapu müdürlüğünden ya da e-Devlet'teki Tapu Bilgileri Sorgulama ekranından parselin güncel metrekaresine bak.", "warn")}
<p>Bazı bölgelerde evlek ya da \"zincir\" gibi yerel ölçüler farklı değerlerle de kullanılabiliyor. Bir köyde \"bizim burada dönüm şöyledir\" dendiğinde metrekare karşılığını mutlaka sor; yukarıdaki tablo standart değerleri gösterir.</p>

<h2 id="gozde-canlandir">Bir dönüm ne kadar büyük?</h2>
<p>Rakamı gözünde canlandırmak için kare düşün: 1 dönüm, kenarları yaklaşık <strong>31,6 metre</strong> olan bir kare. 1 evlek kenarı 15,8 metrelik bir kare, 1 hektar ise tam 100 m × 100 m. Ortalama bir apartman dairesi 100-120 m² olduğuna göre, bir dönüm yaklaşık 8-10 dairenin taban alanı kadar. Tarlayı adımla ölçmeye kalkarsan bir yetişkin adımı ortalama 70-80 cm; 40 adım yaklaşık 30 metre eder, kaba bir tahmin için yeterli ama tapu yerine geçmez.</p>

<h2 id="sik-hatalar">Sık yapılan hatalar</h2>
<ul>
<li><strong>Dönüm ile hektarı karıştırmak.</strong> 1 hektar 10 dönüm. \"5 hektar\" ile \"5 dönüm\" arasında 10 kat fark var.</li>
<li><strong>Nokta ve virgülü karıştırmak.</strong> Türkçede binlik ayırıcı nokta, ondalık virgül: 6.384 m² altı bin üç yüz seksen dört metrekare; 6,384 dönüm altı virgül üç yüz seksen dört dönüm.</li>
<li><strong>Hisseli tapuda tüm parseli hesaplamak.</strong> Tapuda hisse oranı varsa (ör. 1/4) senin payın parsel alanının o kadarıdır: 8.000 m² × 1/4 = 2.000 m² = 2 dönüm.</li>
<li><strong>Acre'ı dönüm sanmak.</strong> Yabancı ilanlardaki acre yaklaşık 4 dönüm.</li>
</ul>
`,
  faq: [
    { q: "1 dönüm kaç metrekare?", a: "1 dönüm 1.000 metrekaredir. Tarım istatistiklerinde aynı alan dekar olarak geçer. Eski Osmanlı dönümü ise yaklaşık 919,3 metrekaredir; resmî işlemlerde tapudaki metrekare esas alınır." },
    { q: "1 evlek kaç metrekare?", a: "1 evlek 250 metrekaredir, yani dönümün dörtte biri. 4 evlek 1 dönüm eder." },
    { q: "1 hektar kaç dönüm?", a: "1 hektar 10.000 metrekaredir ve 10 dönüme eşittir. Hektarı dönüme çevirmek için 10 ile çarp, dönümü hektara çevirmek için 10'a böl." },
    { q: "Metrekare dönüme nasıl çevrilir?", a: "Metrekareyi 1.000'e böl. Örneğin 4.750 m² ÷ 1.000 = 4,75 dönüm. Dönümü metrekareye çevirmek için 1.000 ile çarp." },
    { q: "Dekar ile dönüm aynı mı?", a: "Evet. Bugün kullanılan dönüm 1.000 metrekaredir ve dekar da 1.000 metrekaredir. Tarım ve destek belgelerinde dekar, günlük konuşmada dönüm denir." },
  ],
  related: ["kira-artis-orani-nasil-hesaplanir", "kdv-dahil-fiyat-nasil-hesaplanir", "e-devlet-pdf-boyutu-kucultme"],
  linkFrom: ["kdv-dahil-fiyat-nasil-hesaplanir"],
  sideTool: { href: "/metrekare-donum-cevirme/", name: "Metrekare dönüm çevirme", desc: "Dönüm, evlek, hektar, eski dönüm", icon: "▦" },
  adSide: "egitim-ai",
  adCtx: "hesap",
  endCta: cta({
    href: "/metrekare-donum-cevirme/",
    title: "Tapudaki metrekareyi tek adımda dönüme çevir",
    text: "Metrekareyi yaz; dönüm, evlek, ar, hektar ve eski dönüm karşılığını aynı anda gör. Kayıt yok, ücretsiz.",
    btn: "Dönüm çeviriciyi aç",
    ghost: { href: "/birim-cevirici/", label: "Birim çevirici" },
  }),
};
