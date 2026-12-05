import { cta, ad, note, steps, table } from "../lib.mjs";

export default {
  order: 13,

  slug: "dijital-davetiye-nasil-hazirlanir",
  cat: "davetiye",
  keyword: "dijital davetiye nasıl hazırlanır",
  secondary: ["online davetiye yapma", "whatsapp davetiye linki", "karekodlu davetiye", "e-davetiye hazırlama", "dijital düğün davetiyesi"],
  title: "Dijital Davetiye Nasıl Hazırlanır? Adım Adım 2026",
  desc: "Dijital davetiye hazırlamanın 3 yolu, hazırlaman gereken bilgiler, WhatsApp'tan gönderme metni, karekodlu kart, LCV takibi ve dolandırıcılık uyarısı.",
  h1: "Dijital davetiye nasıl hazırlanır? Adım adım rehber",
  crumb: "Dijital davetiye nasıl hazırlanır",
  cardText: "Bilgi listesi, 3 hazırlama yolu, WhatsApp gönderimi, QR kart ve LCV takibi.",
  lead: "Dijital davetiye platformunu kendim kodladım; düğün, nişan, kına ve sünnet için davetiyeler hazırlıyorum. Bu yazıda işin mutfağını anlatıyorum: ne hazırlaman gerekiyor, hangi yolu seçmelisin, linki misafire nasıl göndermelisin.",
  short: `<p>Dijital davetiye hazırlamak için önce bilgileri topla (isimler, tarih-saat, mekân ve harita linki, fotoğraf, şarkı), sonra bir yol seç: hazır şablonla kendin yap, birine yaptır ya da kodla. Bitince linki WhatsApp'tan kişisel bir mesajla gönder, katılımı formdan takip et. Basılı karta QR kod koyarak ikisini birleştirebilirsin.</p>`,
  body: `
<h2 id="nedir">Dijital davetiye nedir, ne işe yarar?</h2>
<p>Dijital davetiye (online davetiye, e-davetiye ya da web davetiye diye de geçer) basılı kartın işini bir web sayfasıyla yapar. Misafir linke dokunur; isimleri, tarihi, geri sayımı, salonun haritasını ve katılım formunu aynı yerde görür. Basılı kartın yapamadığı şeyler de var: müzik çalar, tek dokunuşla yol tarifi açar, "takvime ekle" der, kimin geleceğini sana bildirir.</p>
<p>Basılı davetiyeden vazgeçmen gerekmiyor. Benim en çok önerdiğim yöntem karma: büyüklere elden birkaç basılı kart, geri kalan herkese link. Kartın arkasındaki QR kod da aynı linke gider.</p>

<h2 id="hazirlik">Başlamadan önce hazırlaman gerekenler</h2>
<p>Davetiyeyi yapan sen de olsan, ben de olsam en çok vakit kaybettiren şey eksik bilgi. Aşağıdaki listeyi tek bir notta topla, iş yarı yarıya biter.</p>
${table(["Ne", "Örnek", "İpucu"], [
  ["İsimler", "Ayşe &amp; Mehmet", "Davetiye aile adına olacaksa anne-baba adları da"],
  ["Davet sözü", "1-3 cümle", `Hazır metin için <a href="/rehber/dugun-davetiyesi-sozleri/">düğün davetiyesi sözleri</a>`],
  ["Etkinlikler", "Kına: 11 Haziran Cuma 20.00 · Düğün: 12 Haziran Cumartesi 19.00", "Her etkinlik için ayrı tarih, saat ve adres"],
  ["Konum linki", "Google Haritalar paylaşım linki", "Haritada salonu bul, \"Paylaş\"a dokun, linki kopyala"],
  ["Fotoğraflar", "3-15 fotoğraf", "Dikey ve yatay karışık olabilir; çok büyük dosyaları önce küçült"],
  ["Şarkı", "Şarkı adı ya da MP3", "Sesi davetiyenin açılışına uygun bir bölümden başlat"],
  ["LCV bilgisi", "Son katılım tarihi, kaç kişi sorusu", "Yemekli düğünde kişi sayısını mutlaka sor"],
  ["İletişim", "Tek bir telefon numarası", "Misafirin kimi arayacağını bilmesi yeterli"],
])}
<p>Fotoğrafların telefondan geliyorsa boyutları 5-10 MB olabilir; davetiyeyi yavaşlatır. Önce <a href="/resim-kucultme/">resim küçültme</a> aracıyla her birini 300-500 KB civarına indir. iPhone'dan gelen HEIC dosyalarını <a href="/heic-to-jpg/">HEIC to JPG</a> ile çevirebilirsin.</p>

<h2 id="uc-yol">Dijital davetiye hazırlamanın 3 yolu</h2>
<h3>1. Hazır şablonla kendin yap</h3>
<p>Canva gibi tasarım araçlarında davetiye şablonu seçip isimleri değiştirerek tek sayfalık bir görsel ya da kısa bir video hazırlayabilirsin. Ücretsiz ya da düşük maliyetli. Eksiği şu: ortaya çıkan şey çoğunlukla bir resim ya da PDF olur. Harita linkine tıklanmaz, katılım formu yoktur, değişiklik olursa herkese yeniden göndermen gerekir.</p>
<h3>2. Birine yaptır</h3>
<p>Davetiyeyi web sayfası olarak hazırlayan bir hizmet alırsın. Müzik, geri sayım, konum, LCV formu hazır gelir; tarih değişirse link aynı kalır, sadece sayfa güncellenir. Ben bu işi yapıyorum: bilgilerini gönderiyorsun, 48 saat içinde taslak linkini telefonuna atıyorum. Beğenmezsen ödeme yapmıyorsun. Paketler ilk dönem için 990 ₺, 1.790 ₺ ve 2.990 ₺, tek sefer.</p>
<h3>3. Kendin kodla</h3>
<p>HTML ve CSS biliyorsan tek sayfalık bir davetiyeyi kendin yapıp ücretsiz bir barındırma hizmetinde yayınlayabilirsin. Kod bilmiyorsan bile ChatGPT ya da Claude gibi bir yapay zekâya yazdırmak mümkün; ben de kendi platformumu büyük ölçüde yapay zekâya yazdırdım. Ama dikkat: sesin telefonlarda doğru çalması, sayfanın WhatsApp'ta önizleme kartıyla açılması, formun yanıtları bir yere kaydetmesi gibi detaylar zaman alıyor. Kendi düğününün telaşında bunu öğrenmek istemeyebilirsin.</p>
${table(["", "Hazır şablon (görsel/PDF)", "Hizmet (web davetiye)", "Kendin kodla"], [
  ["Maliyet", "Ücretsiz ya da düşük", "Paket ücreti (ör. 990-2.990 ₺)", "Ücretsiz, ama vakit ister"],
  ["Süre", "1-2 saat", "Taslak 24-48 saat", "Birkaç gün"],
  ["Müzik, geri sayım", "Yok ya da videoda", "Var", "Yaparsan var"],
  ["Tıklanır harita", "Çoğunlukla yok", "Var", "Yaparsan var"],
  ["Katılım (LCV) formu", "Yok", "Var", "Ayrıca kurman gerekir"],
  ["Sonradan değişiklik", "Yeniden gönderim", "Link aynı kalır", "Link aynı kalır"],
])}
${cta({
  eyebrow: "Dijital davetiye",
  href: "/davetiye/",
  title: "Uğraşmak istemiyorsan, 48 saatte taslağını hazırlayayım",
  text: "Zarf açılışı, müzik, geri sayım, konum, takvime ekle ve WhatsApp'tan katılım formu. Önce taslak linkini telefonunda aç, beğenmezsen hiçbir ücret ödemezsin.",
  btn: "Paketleri ve örnekleri gör",
  ghost: { href: "/davetiye/ornekler/", label: "Canlı örnekleri aç" },
  wa: "Merhaba Ömer, dijital davetiye için bilgi almak istiyorum.",
})}

<h2 id="adim-adim">Adım adım: bilgiden linke</h2>
${steps([
  { t: "Bilgileri tek notta topla.", d: "Yukarıdaki tabloyu kullan. Tarih ve gün adını takvimden bir kez daha kontrol et." },
  { t: "Yolunu seç.", d: "Şablon, hizmet ya da kod. Misafir listen kalabalıksa ve LCV önemliyse web davetiye tercih et." },
  { t: "Taslağı telefonunda aç.", d: "Davetiyeyi misafirlerin çoğu telefonda ve mobil veriyle açacak. Bilgisayarda değil, kendi telefonunda kontrol et." },
  { t: "Üç kişiye test ettir.", d: "Biri iPhone, biri Android, biri de teknolojiyle arası iyi olmayan bir büyüğün olsun. Haritayı ve formu denesinler." },
  { t: "Linki gönder.", d: "Toplu değil, mümkünse kişiye adıyla hitap eden kısa bir mesajla. Aşağıda örnek metinler var." },
  { t: "Katılımı takip et, hatırlat.", d: "Son katılım tarihinden 2-3 gün önce cevap vermeyenlere kısa bir hatırlatma gönder." },
])}

<h2 id="whatsapp">WhatsApp'tan gönderme: hazır mesaj metinleri</h2>
<p>Link tek başına gidince bazı misafirler "bu ne, açayım mı" diye tereddüt ediyor. Üstüne bir iki cümle yaz:</p>
<blockquote>"Sevgili Ayşe teyze, 12 Haziran'da evleniyoruz ve seni mutlaka aramızda görmek istiyoruz. Davetiyemiz bu linkte, salonun konumu ve katılım formu da içinde."</blockquote>
<blockquote>"Arkadaşlar, düğün davetiyemiz hazır! Linke dokunun, gelip gelemeyeceğinizi formdan iki dokunuşla bildirin."</blockquote>
<p>Daha fazla örnek için <a href="/rehber/dugun-davetiyesi-sozleri/">düğün davetiyesi sözleri</a> rehberindeki WhatsApp bölümüne bak. Aile gruplarına gönderirken büyükleri ayrıca telefonla aramak, mesajın yerini tutmasa da çok fark ediyor.</p>
${ad({ id: "davetiye", kind: "banner" })}

<h2 id="qr">Karekodlu basılı kart: ikisinin ortası</h2>
<p>Elden vermek istediğin büyükler için 20-30 adet sade bir kart bastır, arkasına davetiye linkinin QR kodunu koy. Misafir kamerasıyla okutunca doğrudan davetiyeye gider. Kendi QR kodunu ücretsiz <a href="/qr-kod-olusturucu/">QR kod oluşturucu</a> ile yapabilirsin; baskı için SVG indir, hata düzeltme seviyesini Q ya da H seç ki kart biraz yıpransa da okunsun.</p>
${note("<strong>QR kodu basmadan önce test et.</strong> Kodu yazıcıdan normal kâğıda bas, iki farklı telefonla okut. Kartın üzerinde en az 2,5 × 2,5 cm yer ver; daha küçük kodlar eski telefonlarda zor okunur.", "tip")}

<h2 id="lcv">Katılımı (LCV) nasıl takip edersin?</h2>
<p>LCV, Fransızca \"lütfen cevap veriniz\" ifadesinin kısaltması; misafirin gelip gelmeyeceğini bildirmesi demek. Yemekli düğünde salona kişi sayısı vermen gerektiği için en kritik kısım bu. İyi bir LCV formu üç şey sorar: ad soyad, kaç kişi, hangi etkinlik (kına, düğün ya da ikisi). Yanıtlar bir listede toplanmalı ki toplamı tek bakışta gör. Benim hazırladığım davetiyelerde yanıtlar WhatsApp üzerinden geliyor; Premium pakette Google E-Tablolar'a da düşüyor.</p>
<p>Son katılım tarihini düğünden 7-10 gün önceye koy. Salon genelde kesin sayıyı birkaç gün önce istiyor, arada hatırlatmaya da vaktin kalıyor.</p>

<h2 id="guvenlik">Güvenlik: sahte "davetiye" dosyalarına dikkat</h2>
<p>Son yıllarda WhatsApp'ta \"davetiye\" adıyla APK uzantılı dosyalar gönderilerek telefonlara zararlı yazılım yükletildiği haberleri çıktı. Misafirlerin bu yüzden haklı olarak tedirgin. Senin davetiyen bu tedirginliği artırmamalı:</p>
<ul>
<li>Doğru bir dijital davetiye <strong>https://</strong> ile başlayan normal bir web sayfasıdır. Hiçbir şey indirtmez, uygulama kurdurmaz.</li>
<li>Davetiyeyi <strong>dosya olarak değil, link olarak</strong> gönder. Görsel davetiye gönderiyorsan JPG ya da PDF olsun; APK asla.</li>
<li>Misafirlerine şunu söyleyebilirsin: \"Bizim davetiyemiz bir web sayfası, hiçbir şey indirmeniz gerekmiyor.\"</li>
<li>Sana da \"davetiye\" diye APK dosyası gelirse açma; tanıdığından gelse bile önce ona telefonla sor.</li>
</ul>

<h2 id="maliyet">Basılı mı dijital mi: maliyeti nasıl hesaplarsın?</h2>
<p>Burada sana uydurma bir piyasa ortalaması vermeyeceğim; matbaa fiyatları şehre, kâğıda ve adede göre çok değişiyor. Bunun yerine teklif alırken toplamı nasıl hesaplayacağını yazayım:</p>
${table(["Kalem", "Basılı davetiye", "Dijital davetiye"], [
  ["Temel maliyet", "Adet fiyatı × davetiye sayısı", "Tek sefer paket ücreti, misafir sayısından bağımsız"],
  ["Ek kalemler", "Zarf, isim yazımı, kurdele/mum mühür", "Ekstra özellikler (ör. alan adı, ek dil)"],
  ["Dağıtım", "Elden dağıtım ya da kargo, yol ve zaman", "WhatsApp, SMS, e-posta: ücretsiz"],
  ["Değişiklik", "Yeniden baskı", "Sayfa güncellenir, link aynı kalır"],
  ["Süre", "Baskı + dağıtım: genelde 1-3 hafta", "Taslak 24-48 saat"],
])}
<p>Basılı davetiyede misafir sayısı arttıkça maliyet doğrusal artıyor; dijitalde artmıyor. 300 kişilik bir düğünde fark belirgin, 30 kişilik bir nişanda ise basılı kart hâlâ makul olabilir.</p>
<p>Örnek tasarımları görmek istersen <a href="/davetiye/ornekler/minimal-modern/">minimal modern</a>, <a href="/davetiye/ornekler/botanik/">botanik</a>, <a href="/davetiye/ornekler/gece-mavisi/">gece mavisi</a>, <a href="/davetiye/ornekler/sunnet-dugunu/">sünnet düğünü</a> ve <a href="/davetiye/ornekler/dogum-gunu/">doğum günü</a> örneklerini telefonunda açabilirsin.</p>
`,
  faq: [
    { q: "Dijital davetiye nasıl hazırlanır?", a: "Önce isimler, tarih-saat, mekân ve harita linki, fotoğraflar ve şarkı gibi bilgileri topla. Sonra hazır bir şablonla kendin yap, bir hizmete yaptır ya da kodla. Taslağı telefonda test et, linki WhatsApp'tan kişisel bir mesajla gönder ve katılımı formdan takip et." },
    { q: "Dijital davetiye ücretsiz yapılabilir mi?", a: "Görsel ya da PDF şeklinde bir davetiye tasarım araçlarındaki ücretsiz şablonlarla yapılabilir. Müzik, tıklanır harita ve katılım formu olan bir web davetiye için ya kod yazman ya da bir hizmet alman gerekir." },
    { q: "Dijital davetiye WhatsApp'tan nasıl gönderilir?", a: "Davetiye linkini kopyala ve kişiye adıyla hitap eden kısa bir mesajın altına yapıştır. Link, isimlerin ve tarihin göründüğü bir önizleme kartıyla açılır. Aile gruplarına da aynı şekilde gönderebilirsin." },
    { q: "Karekodlu davetiye nedir?", a: "Basılı bir kartın üzerine dijital davetiyenin linkini taşıyan QR kod basılmasıdır. Misafir kodu telefon kamerasıyla okutunca davetiye sayfası açılır. QR kodu ücretsiz QR kod oluşturucu ile yapabilirsin." },
    { q: "Dijital davetiye linki güvenli mi?", a: "https:// ile açılan ve hiçbir şey indirtmeyen bir web sayfasıysa güvenlidir. Davetiye adıyla gönderilen APK uzantılı dosyalar ise zararlı yazılım olabilir; bunları açmamak gerekir." },
    { q: "Dijital davetiye kaç gün önce gönderilir?", a: "Düğün için 3-4 hafta, nişan için 2-3 hafta önce göndermek uygundur. Son katılım tarihinden birkaç gün önce cevap vermeyenlere hatırlatma mesajı atmak iyi olur." },
  ],
  howto: {
    name: "Dijital davetiye nasıl hazırlanır?",
    time: "PT2H",
    tools: ["Akıllı telefon", "Davetiye şablonu ya da dijital davetiye hizmeti", "QR kod oluşturucu"],
    steps: [
      { n: "Bilgileri topla", t: "İsimler, davet sözü, tarih-saat, mekân ve harita linki, fotoğraflar, şarkı ve LCV bilgisini tek notta topla.", anchor: "hazirlik" },
      { n: "Hazırlama yolunu seç", t: "Hazır şablonla kendin yap, bir hizmete yaptır ya da kodla.", anchor: "uc-yol" },
      { n: "Taslağı telefonda test et", t: "Davetiyeyi iPhone ve Android telefonda aç, haritayı ve katılım formunu dene.", anchor: "adim-adim" },
      { n: "Linki WhatsApp'tan gönder", t: "Kişiye adıyla hitap eden kısa bir mesajla davetiye linkini paylaş.", anchor: "whatsapp" },
      { n: "Basılı karta QR kod ekle", t: "Elden verilecek kartlar için davetiye linkinin QR kodunu oluştur ve bas.", anchor: "qr" },
      { n: "Katılımı takip et", t: "LCV yanıtlarını takip et, son tarihten önce cevap vermeyenlere hatırlatma gönder.", anchor: "lcv" },
    ],
  },
  related: ["dugun-davetiyesi-sozleri", "kina-gecesi-davetiye-sozleri", "nisan-davetiyesi-sozleri"],
  sideTool: { href: "/qr-kod-olusturucu/", name: "QR kod oluşturucu", desc: "Davetiye linkine karekod, PNG/SVG", icon: "QR" },
  adCtx: "genel",
  endCta: cta({
    eyebrow: "Dijital davetiye",
    href: "/davetiye/",
    title: "Bilgilerini gönder, 48 saatte taslak linkin telefonunda",
    text: "Temel 990 ₺, Standart 1.790 ₺, Premium 2.990 ₺ (ilk dönem, tek sefer). Misafir sayısı ve paylaşım sınırsız. Önce taslak, beğenmezsen ödeme yok.",
    btn: "Dijital davetiye yaptır",
    ghost: { href: "/davetiye/ornekler/", label: "Örnekleri aç" },
    wa: "Merhaba Ömer, dijital davetiye için bilgi almak istiyorum.",
  }),
};
