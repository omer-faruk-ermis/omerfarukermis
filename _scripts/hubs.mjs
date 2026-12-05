#!/usr/bin/env node
/* Kategori merkez sayfalarını (/pdf-araclari/ vb.) üretir. Bir kez çalıştırılır;
   sonra araç listeleri build.mjs'teki <!--@tools-cat:...--> işaretiyle güncel kalır.
   node _scripts/hubs.mjs   (var olan sayfanın üzerine yazar) */
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const U = "https://www.omerfarukermis.com";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const HUBS = [
  { slug: "pdf-araclari", cats: "pdf", ctx: "pdf", name: "PDF araçları",
    title: "Ücretsiz PDF Araçları — Birleştir, Böl, Sıkıştır, Çevir",
    desc: "PDF birleştirme, bölme, sıkıştırma, JPG'den PDF'e ve PDF'ten JPG'ye çevirme. Ücretsiz, kayıtsız; dosyan sunucuya yüklenmeden tarayıcında işlenir.",
    h1: "PDF araçları", lead: "Birleştir, böl, sıkıştır, resme ya da resimden PDF'e çevir. Dosyan cihazından çıkmaz.",
    prose: [
      ["PDF'i yüklemeden düzenlemek mümkün mü?", "Evet. Buradaki PDF araçları pdf-lib ve pdf.js kütüphaneleriyle doğrudan tarayıcında çalışır. Dosya seçtiğinde içerik bilgisayarının ya da telefonunun belleğinde işlenir, sonuç yine orada oluşur. Sözleşme, kimlik fotokopisi, bordro gibi kişisel belgeler için bu, dosyayı bilinmeyen bir sunucuya göndermekten çok daha güvenli."],
      ["Hangi araç ne işe yarar?", "Birden fazla taranmış sayfayı tek dosyada toplamak için PDF birleştirme, büyük bir belgeden birkaç sayfayı ayırmak için PDF bölme, e-posta ya da e-Devlet yükleme sınırına takılan dosyalar için PDF sıkıştırma kullan. Telefonla çektiğin belge fotoğraflarını tek PDF yapmak için JPG'den PDF'e, PDF içindeki sayfaları resim olarak paylaşmak için PDF'ten JPG'ye araçları var."],
      ["Telefonda çalışıyor mu?", "Çalışıyor. iPhone ve Android tarayıcılarında dosya seçici açılır, işlem bitince sonuç İndirilenler klasörüne düşer. Çok büyük (100 MB üstü) dosyalarda telefon belleği yetmeyebilir; o durumda bilgisayardan dene."]
    ],
    faq: [["PDF araçları ücretli mi?", "Hayır, hepsi ücretsiz ve kayıt istemez. Dosya sayısı ya da günlük kullanım sınırı yok."], ["Dosyalarım nereye yükleniyor?", "Hiçbir yere. İşlem tarayıcında yapılır, sayfa kapanınca dosyadan iz kalmaz."], ["Şifreli PDF'leri açabilir miyim?", "Parola korumalı PDF'ler işlenemez. Önce PDF okuyucunda parolayı girip kaldırarak yeni bir kopya kaydetmen gerekir."]] },
  { slug: "resim-araclari", cats: "gorsel", ctx: "gorsel", name: "Resim araçları",
    title: "Ücretsiz Resim Araçları — Küçült, Boyutlandır, Dönüştür",
    desc: "Resim küçültme, boyutlandırma, PNG/JPG/WebP/HEIC dönüştürme, arka plan silme ve QR kod oluşturma. Ücretsiz, kayıtsız, fotoğrafların cihazından çıkmaz.",
    h1: "Resim araçları", lead: "Fotoğrafı küçült, boyutlandır, formatını değiştir, arka planını sil. Toplu çalışır, kayıt istemez.",
    prose: [
      ["Fotoğraf boyutu neden önemli?", "Telefon fotoğrafları çoğu zaman 3-8 MB arasıdır. E-Devlet, okul ve iş başvuru formları genellikle 1-2 MB sınır koyar, WhatsApp ve e-posta da büyük dosyaları sıkıştırıp bozar. Resim küçültme aracı kaliteyi gözle görülmeyecek kadar düşürerek dosyayı genellikle %70-90 küçültür."],
      ["Hangi formatı seçmeliyim?", "Fotoğraf için JPG, şeffaf arka planlı logo ve ekran görüntüsü için PNG, web siteleri için WebP iyi sonuç verir. iPhone'un HEIC fotoğrafları Windows'ta ve bazı formlarda açılmaz; HEIC'ten JPG'ye çevirerek her yerde kullanabilirsin."],
      ["Arka plan silme nasıl çalışıyor?", "Arka plan silme aracı, tarayıcında çalışan bir yapay zekâ modeli kullanır. İlk kullanımda model bir kez indirilir (birkaç saniye sürer), sonra fotoğrafın yine cihazında işlenir."]
    ],
    faq: [["Toplu resim işleyebilir miyim?", "Evet. Küçültme, boyutlandırma ve format dönüştürme araçlarına birden fazla dosya bırakıp hepsini tek ZIP olarak indirebilirsin."], ["Kalite kaybı olur mu?", "Sıkıştırmada çok az kayıp olur; kalite kaydırıcısıyla dengeyi sen seçersin. Format dönüştürmede PNG'ye geçişte kayıp olmaz."], ["Fotoğraflarım saklanıyor mu?", "Hayır. Fotoğraflar sunucuya gönderilmez, tarayıcının belleğinde işlenir."]] },
  { slug: "hesaplama-araclari", cats: "hesaplama-finans", ctx: "hesap", name: "Hesaplama araçları",
    title: "Hesaplama Araçları 2026 — Maaş, KDV, Tazminat, Yüzde",
    desc: "2026 parametreleriyle brüt-net maaş, kıdem ve ihbar tazminatı, KDV, kredi, kira artışı, yüzde, not ortalaması ve sağlık hesaplamaları. Ücretsiz ve anında.",
    h1: "Hesaplama araçları", lead: "Maaş, tazminat, vergi, kredi, not ve sağlık hesapları. 2026 yılı resmî parametreleriyle, yazdıkça sonuç.",
    prose: [
      ["2026 parametreleri", "Maaş ve tazminat hesapları 2026 yılı için açıklanan asgari ücret, gelir vergisi dilimleri, SGK prim oranları ve kıdem tazminatı tavanıyla çalışır. Kıdem tavanı yılda iki kez (Ocak ve Temmuz) değiştiği için araç çıkış tarihine göre doğru dönemin tavanını seçer. Parametreler tek bir dosyadan güncellenir ve her araç sayfasında kaynağı belirtilir."],
      ["Çalışanlar için", "İşten ayrılırken alacaklarını görmek için önce kıdem tazminatı, sonra ihbar tazminatı ve kullanılmamış yıllık izin ücretini hesapla. İşsiz kaldıysan işsizlik maaşı hesaplama aracı alacağın tutarı ve süreyi gösterir. Brüt-net maaş aracı da 12 aylık tabloyla vergi diliminin yıl içinde nasıl değiştiğini gösterir."],
      ["Günlük hesaplar", "Fatura ve fiyat için KDV ve yüzde hesaplama, ev alırken kredi ve tapu harcı, kiracıysan yasal kira artış oranı, öğrenciysen not ortalaması ve vize-final hesaplama işini görür."]
    ],
    faq: [["Hesaplamalar resmî olarak geçerli mi?", "Sonuçlar resmî oranlarla hesaplanır ama bilgi amaçlıdır. Bordro, dava ve resmî başvurularda muhasebeci ya da ilgili kurumla doğrula."], ["Parametreler ne zaman güncelleniyor?", "Asgari ücret, vergi dilimleri ve kıdem tavanı açıklandığında aynı hafta içinde güncellenir."], ["Sonucu paylaşabilir miyim?", "Evet. Hesaplama araçlarının çoğu, girdiğin değerlerle açılan bir paylaşım bağlantısı üretir."]] },
  { slug: "metin-araclari", cats: "metin", ctx: "metin", name: "Metin araçları",
    title: "Ücretsiz Metin Araçları — Kelime Sayacı, Harf Çevirme",
    desc: "Kelime ve karakter sayacı, Türkçe uyumlu büyük-küçük harf çevirme, sayıyı yazıya çevirme ve güçlü şifre oluşturucu. Ücretsiz, kayıtsız, anında.",
    h1: "Metin araçları", lead: "Kelime say, harf düzenini değiştir, tutarı yazıya çevir, güçlü şifre üret. Türkçe karakterleri doğru tanır.",
    prose: [
      ["Türkçe karakterler neden sorun çıkarır?", "Çoğu yabancı araç 'i' harfini büyütünce 'I' yapar, oysa Türkçede doğrusu 'İ'dir; 'ı' harfi de 'I' olmalıdır. Buradaki metin araçları Türkçe yerel ayarıyla çalışır, bu yüzden 'istanbul' doğru şekilde 'İSTANBUL' olur."],
      ["Kim kullanır?", "Ödev ve tez yazan öğrenciler kelime sayacını, sosyal medya yöneticileri karakter sınırlarını, muhasebeciler fatura ve çek için sayıyı yazıya çevirme aracını, herkes de yeni hesap açarken şifre oluşturucuyu kullanır."],
      ["Metnim kaydediliyor mu?", "Hayır. Yazdığın metin yalnızca tarayıcında işlenir, hiçbir yere gönderilmez."]
    ],
    faq: [["Kelime sayacı Türkçe metinlerde doğru sayıyor mu?", "Evet. Kesme işaretli ekler (Ankara'da gibi) tek kelime sayılır, noktalama işaretleri kelime sayılmaz."], ["Şifre oluşturucu güvenli mi?", "Şifreler tarayıcının kriptografik rastgele sayı üreticisiyle (crypto.getRandomValues) cihazında üretilir ve hiçbir yere gönderilmez."], ["Sayıyı yazıya çevirme kuruşları da yazıyor mu?", "Evet. 1.250,45 gibi bir tutarı 'bin iki yüz elli lira kırk beş kuruş' olarak yazar."]] },
  { slug: "zaman-araclari", cats: "zaman-tarih", ctx: "zaman", name: "Zaman araçları",
    title: "Zaman Araçları — Kronometre, Geri Sayım, Gün Hesaplama",
    desc: "Online kronometre, geri sayım sayacı, iki tarih arası gün hesaplama ve yaş hesaplama. Tam ekran, alarm sesli, ücretsiz ve kayıtsız.",
    h1: "Zaman araçları", lead: "Kronometre, geri sayım, tarih ve yaş hesapları. Tam ekran açılır, sekme kapalıyken bile doğru sayar.",
    prose: [
      ["Sınıfta, sahnede, mutfakta", "Kronometre tur süresi tutar, geri sayım sayacı süre bitince sesli uyarır. Tam ekran modu sınav, sunum ve spor antrenmanında projeksiyona yansıtmak için tasarlandı."],
      ["Tarih hesapları", "İki tarih arasındaki gün, hafta ve iş günü sayısını gün hesaplama aracı bulur; doğum tarihinden tam yaşı ve bir sonraki doğum gününe kalan süreyi yaş hesaplama aracı gösterir. Kıdem ve izin hesaplarında çalışma süresini bulmak için de kullanılır."],
      ["Sekme arka plandayken", "Sayaçlar gerçek saate göre hesaplar; sekmeyi değiştirdiğinde ya da telefon ekranı kapandığında sayım kaymaz."]
    ],
    faq: [["Geri sayım bitince ses çalıyor mu?", "Evet, süre dolunca kısa bir alarm çalar ve sekme başlığı yanıp söner. Sessiz modu da seçebilirsin."], ["Belirli bir tarihe geri sayım yapabilir miyim?", "Evet. Tarih ve saat seçip paylaşılabilir bir geri sayım bağlantısı oluşturabilirsin."], ["Kronometre turları kaydediliyor mu?", "Turları kopyalayabilir ya da dosya olarak indirebilirsin; sayfa kapanınca silinirler."]] },
  { slug: "eglence-araclari", cats: "eglence", ctx: "genel", name: "Eğlence ve karar araçları",
    title: "Çark Çevir, Kura Çekme, Yazı Tura — Karar Araçları",
    desc: "Çarkıfelek çevir, isim listesinden kura çek, yazı tura at, rastgele sayı üret. Instagram çekilişleri ve sınıf etkinlikleri için ücretsiz araçlar.",
    h1: "Eğlence ve karar araçları", lead: "Çark çevir, kura çek, yazı tura at. Çekilişler, sınıf etkinlikleri ve kararsız kaldığın anlar için.",
    prose: [
      ["Çekilişler için adil mi?", "Sonuçlar tarayıcının kriptografik rastgele sayı üreticisiyle belirlenir; kimse sonucu önceden bilemez ya da yönlendiremez. Instagram çekilişlerinde yorum listesini yapıştırıp tekrarlananları ayıklayarak kazananı seçebilirsin."],
      ["Sınıfta ve toplantıda", "Çark çevir aracı söz sırası, ödev dağıtımı ve takım seçimi için tam ekran açılır. Kura çekme aracı listeyi istediğin sayıda takıma böler."],
      ["Listeyi paylaş", "Hazırladığın çark ya da kura listesini bağlantı olarak paylaşabilirsin; açan kişi aynı listeyle karşılaşır."]
    ],
    faq: [["Çarktan çıkan ismi silebilir miyim?", "Evet. 'Kazananı çıkar' seçeneği açıkken her çevirişte çıkan isim listeden düşer."], ["Kaç isim ekleyebilirim?", "Çarka rahatça 100'e, kura çekmeye binlerce isim ekleyebilirsin."], ["Sonuçlar gerçekten rastgele mi?", "Evet, crypto.getRandomValues ile üretilir; bu, şifre üretiminde kullanılan güvenli rastgelelik kaynağıdır."]] }
];

/* --- ikinci dalga kategoriler --- */
HUBS.push(
  { slug: "ses-video-araclari", cats: "medya", ctx: "video", name: "Ses ve video araçları",
    title: "Ses ve Video Araçları — Ekran Kaydı, Mikrofon ve Kamera Testi",
    desc: "Program kurmadan ekran kaydı al, sesini kaydet, mikrofonunu ve kameranı test et, yazıyı sese çevir. Ücretsiz, kayıtsız, tarayıcında çalışır.",
    h1: "Ses ve video araçları", lead: "Ekran kaydı, ses kaydı, mikrofon ve kamera testi, yazıyı sese ve sesi yazıya çevirme. Program kurmadan, tarayıcında.",
    prose: [
      ["Program kurmadan kayıt", "Ekran kaydı ve ses kaydedici, tarayıcının yerleşik kayıt özelliğini kullanır. Kayıt cihazında oluşur ve doğrudan indirilir; hiçbir sunucuya gönderilmez. Toplantı, ders anlatımı ya da hata bildirimi için kısa kayıtlarda en hızlı yol budur."],
      ["Toplantı öncesi test", "Online görüşmeden önce mikrofon ve kamera testiyle cihazın doğru seçildiğini, sesin cızırtısız geldiğini ve görüntünün net olduğunu görebilirsin. İzin verilmediğinde ya da cihaz bulunamadığında araç ne yapman gerektiğini adım adım söyler."],
      ["Tarayıcı desteği", "Ekran kaydı masaüstü Chrome, Edge ve Firefox'ta çalışır; telefonlar ekran paylaşımına izin vermez. Sesi yazıya çevirme en iyi Chrome'da çalışır. Desteklenmeyen durumda araç bunu açıkça yazar."]
    ],
    faq: [["Kayıtlarım bir yere yükleniyor mu?", "Hayır. Kayıt tarayıcının belleğinde oluşur ve doğrudan cihazına indirilir."], ["Telefonda ekran kaydı alabilir miyim?", "Mobil tarayıcılar web sitelerine ekran paylaşımı izni vermez. Telefonda iPhone ve Android'in kendi ekran kaydı özelliğini kullan."], ["Mikrofon izni verdim ama ses gelmiyor, ne yapmalıyım?", "Önce doğru giriş cihazının seçili olduğuna bak, sonra sistem ayarlarında mikrofonun başka bir uygulama tarafından kullanılmadığını kontrol et. Mikrofon testi aracı seviye göstergesiyle bunu hemen gösterir."]] },
  { slug: "cevirici-araclar", cats: "donusturucu", ctx: "hesap", name: "Çevirici araçlar",
    title: "Çevirici Araçlar — Döviz, Birim, Roman Rakamı Çevirme",
    desc: "Döviz kuru çevirici, uzunluk, ağırlık, sıcaklık, alan ve veri birimi çeviriciler, dönüm-metrekare ve Roman rakamı çevirme. Ücretsiz ve anında.",
    h1: "Çevirici araçlar", lead: "Döviz, birim, dönüm-metrekare, Roman rakamı. Yazdıkça iki yönlü çevirir.",
    prose: [
      ["Döviz kurları nereden geliyor?", "Döviz çevirici, Avrupa Merkez Bankası'nın günlük referans kurlarını kullanır. Bunlar bankaların alış-satış kurları değildir; gerçek işlem yaparken bankanın ya da döviz bürosunun kuru biraz farklı olur."],
      ["Birim çevirme", "Uzunluk, ağırlık, sıcaklık, alan, hacim, hız, veri boyutu ve zaman birimleri tek araçta. Tarla ve arsa için dönüm, evlek ve ar gibi Türkiye'ye özgü birimler de var: 1 dönüm 1.000 metrekaredir."],
      ["Sık aranan çeviriler", "Santimetre-inç, kilogram-pound, mil-kilometre, Fahrenheit-Celsius ve MB-GB için hazır sayfalar var; açtığında doğru birim çifti seçili gelir."]
    ],
    faq: [["Döviz kurları ne sıklıkla güncelleniyor?", "Referans kurlar iş günlerinde günde bir kez yayımlanır. Araç son kuru ve tarihini gösterir."], ["1 dönüm kaç metrekare?", "1 dönüm 1.000 metrekaredir. Eski dönüm (Osmanlı dönümü) ise yaklaşık 919 metrekaredir; araç ikisini de gösterir."], ["Çeviriler doğru mu?", "Birim çevirileri uluslararası tanımlarla yapılır ve sonuçlar yuvarlamadan önce tam hassasiyetle hesaplanır."]] },
  { slug: "gelistirici-araclari", cats: "gelistirici", ctx: "gelistirici", name: "Geliştirici araçları",
    title: "Geliştirici Araçları — JSON, Base64, QR Okuyucu, Diff",
    desc: "JSON formatlayıcı, Base64 dönüştürücü, QR kod okuyucu, metin karşılaştırma, renk kodu dönüştürücü ve lorem ipsum. Ücretsiz, tarayıcında çalışır.",
    h1: "Geliştirici araçları", lead: "JSON düzenle, Base64 çevir, iki metni karşılaştır, QR kod oku, renk kodunu dönüştür. Veri cihazından çıkmaz.",
    prose: [
      ["Neden tarayıcı içi?", "API anahtarı, müşteri verisi ya da token içeren bir JSON'u bilinmeyen bir siteye yapıştırmak risklidir. Buradaki araçlar veriyi yalnızca tarayıcında işler; sayfayı kapattığında hiçbir şey kalmaz."],
      ["Günlük işler", "API yanıtını okunur hale getirmek için JSON formatlayıcı, küçük görselleri gömmek için Base64, iki yapılandırma dosyası arasındaki farkı görmek için metin karşılaştırma, tasarım için renk kodu dönüştürücü ve erişilebilirlik kontrastı."],
      ["QR kod okuyucu", "Kamerayla ya da ekran görüntüsünden QR kod okur. Bağlantıyı açmadan önce adresi gösterir; şüpheli kısaltılmış linklere karşı dikkatli ol."]
    ],
    faq: [["Yapıştırdığım veri kaydediliyor mu?", "Hayır. Veri tarayıcında işlenir, hiçbir sunucuya gönderilmez."], ["JSON hatası nerede, nasıl bulurum?", "JSON formatlayıcı hatalı satırı ve sütunu gösterir; en sık sebepler fazladan virgül ve tek tırnaktır."], ["QR kodu ekran görüntüsünden okuyabilir miyim?", "Evet. Görseli yükle ya da panodan yapıştır; araç kodu bulup içeriği gösterir."]] }
);
/* her merkeze ortak ek SSS */
const COMMON_FAQ = [
  ["Araçları telefonda kullanabilir miyim?", "Evet. Bütün araçlar telefon tarayıcısına göre tasarlandı; uygulama indirmen gerekmez."],
  ["Aradığım araç yoksa ne yapabilirim?", "Araçlar sayfasındaki 'Araç öner' kutusundan yazabilirsin. Sık istenenleri ekliyorum."],
];
for (const h of HUBS) { h.faq = [...h.faq, ...COMMON_FAQ]; if (h.slug === "eglence-araclari") { h.name = "Eğlence araçları"; h.h1 = "Eğlence araçları"; } }

for (const h of HUBS) {
  const url = `${U}/${h.slug}/`;
  const ld = { "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", name: h.name, url, inLanguage: "tr", isPartOf: { "@type": "WebSite", name: "Ücretsiz Araçlar · omerfarukermis.com", url: `${U}/araclar/` } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Araçlar", item: `${U}/araclar/` }, { "@type": "ListItem", position: 2, name: h.name, item: url }] },
    { "@type": "FAQPage", mainEntity: h.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }
  ] };
  const html = `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(h.title)}</title>
<meta name="description" content="${esc(h.desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#15171c">
<meta property="og:type" content="website"><meta property="og:locale" content="tr_TR">
<meta property="og:title" content="${esc(h.title)}"><meta property="og:description" content="${esc(h.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${U}/assets/og/${h.slug}.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap">
<link rel="stylesheet" href="/assets/css/core.css">
<script>try{var r=document.documentElement,t=localStorage.getItem("theme");if(t)r.setAttribute("data-theme",t);else if(r.dataset.defaultTheme!=="dark"&&matchMedia("(prefers-color-scheme: light)").matches)r.setAttribute("data-theme","light")}catch(e){}</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<!--@header-tools--><!--/@header-tools-->
<main id="main">
  <div class="container">
    <section class="tool-hero">
      <ol class="breadcrumb"><li><a href="/araclar/">Araçlar</a></li><li>${esc(h.name)}</li></ol>
      <h1>${esc(h.h1)}</h1>
      <p class="lead">${esc(h.lead)}</p>
    </section>
<!--@tools-cat:${h.cats}--><!--/@tools-cat:${h.cats}-->
    <div style="margin-top:40px" data-ad="banner" data-ad-context="${h.ctx}"></div>
    <section class="section--tight">
      <div class="grid grid-2" style="align-items:start">
        <article class="prose">
          <h2>Hangi aracı ne zaman kullanırım?</h2>
<!--@tools-table:${h.cats}--><!--/@tools-table:${h.cats}-->
${h.prose.map(([t, p]) => `          <h2>${esc(t)}</h2>\n          <p>${esc(p)}</p>`).join("\n")}
          <p>Diğer kategoriler: ${HUBS.filter((x) => x !== h).map((x) => `<a href="/${x.slug}/">${esc(x.name.toLocaleLowerCase("tr-TR"))}</a>`).join(", ")}.</p>
        </article>
        <section aria-labelledby="sss">
          <h2 id="sss">Sık sorulan sorular</h2>
          <div class="faq">
${h.faq.map(([q, a]) => `            <details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n")}
          </div>
          <div style="margin-top:20px" data-ad="card" data-ad-context="${h.ctx}"></div>
        </section>
      </div>
    </section>
  </div>
</main>
<!--@footer-tools--><!--/@footer-tools-->
<script src="/assets/js/site-config.js" defer></script>
<script src="/assets/js/core.js" defer></script>
</body>
</html>
`;
  fs.mkdirSync(path.join(ROOT, h.slug), { recursive: true });
  fs.writeFileSync(path.join(ROOT, h.slug, "index.html"), html);
  console.log("+", h.slug);
}
