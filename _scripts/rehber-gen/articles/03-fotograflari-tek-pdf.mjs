import { cta, ad, note, steps, table } from "../lib.mjs";

export default {
  order: 3,
  slug: "birden-fazla-fotografi-tek-pdf-yapma",
  cat: "arac",
  keyword: "birden fazla fotoğrafı tek pdf yapma",
  secondary: ["telefonda fotoğrafı pdf yapma", "resimleri pdf yapma iphone", "android fotoğrafı pdf yapma", "belgeyi telefonla tarama"],
  title: "Birden Fazla Fotoğrafı Tek PDF Yapma: Telefonda 3 Yol",
  desc: "Kimlik, diploma, fatura fotoğraflarını sıralı tek PDF yap. iPhone ve Android'de uygulamasız 3 yöntem, doğru sayfa sırası ve dosya boyutu ayarıyla.",
  h1: "Telefonda birden fazla fotoğrafı tek PDF yapma",
  crumb: "Fotoğrafları tek PDF yapma",
  cardText: "Uygulama indirmeden, doğru sırayla, forma sığacak boyutta tek PDF.",
  lead: "Okul kaydı, burs, iş başvurusu… Herkes \"tek PDF olarak yükleyin\" diyor, senin elinde ise galeride 6 ayrı fotoğraf var. Telefonda uygulama indirmeden tek dosya yapmanın üç yolunu anlatıyorum.",
  short: `<p>Fotoğrafları <a href="/jpg-to-pdf/">JPG to PDF</a> aracında seç, küçük resimleri sürükleyerek sırala, sayfa boyutunu <strong>A4</strong>, kaliteyi <strong>Dengeli</strong> bırak ve "PDF oluştur"a bas. iPhone'da ayrıca <strong>Dosyalar</strong> uygulamasında fotoğrafları seçip <strong>••• → PDF Oluştur</strong> diyebilirsin. Dosya büyük çıkarsa <a href="/pdf-sikistirma/">PDF sıkıştırma</a> ile küçült.</p>`,
  body: `
<h2 id="once">Başlamadan önce: iyi bir fotoğraf iyi bir PDF demek</h2>
<p>PDF'i yapan araç ne kadar iyi olursa olsun, eğri ve gölgeli çekilmiş bir belge kötü görünür. Benim dikkat ettiğim üç şey var:</p>
<ul>
<li><strong>Düz zemin ve gün ışığı.</strong> Belgeyi koyu renkli bir masaya koy, pencere ışığında çek. Flaş parlama yapar.</li>
<li><strong>Telefonu belgeye paralel tut.</strong> Üstten, tam ortadan çek. Yamuk çekilen sayfa PDF'te de yamuk durur.</li>
<li><strong>Kenarları kırp.</strong> Galeride düzenle → kırp ile masayı ve parmağını çıkar. PDF hem temiz görünür hem küçülür.</li>
</ul>
<p>iPhone'da <strong>Notlar → kamera simgesi → Belgeleri Tara</strong>, Android'de <strong>Google Drive → + → Tara</strong> belgeyi otomatik düzeltir ve kırpar. Bu iki seçenek zaten PDF de üretir; birkaç sayfayı tek seferde tarıyorsan onlar da iş görür.</p>

<h2 id="tarayicida">1. yol: Tarayıcıda JPG to PDF (iPhone, Android, bilgisayar)</h2>
<p>Bu yöntem her cihazda aynı ve sırayı, kenar boşluğunu, kaliteyi kontrol etmeni sağlıyor. Aracı kendim yazdım ve fotoğrafların bir sunucuya yüklenmemesini şart koştum: kimlik ve diploma fotoğrafları cihazında kalıyor, PDF telefonunun içinde oluşuyor.</p>
${steps([
  { t: "Aracı aç.", d: `<a href="/jpg-to-pdf/">JPG to PDF</a> sayfasında "Resimleri buraya bırak" alanına dokun.` },
  { t: "Fotoğrafları seç.", d: "Telefonda galeri açılır; sayfaları seç. JPG, PNG ve WebP kabul edilir. iPhone'dan gelen HEIC dosyaları önce <a href=\"/heic-to-jpg/\">HEIC to JPG</a> ile çevrilmeli." },
  { t: "Sırala.", d: "Küçük resimleri sürükleyerek sırayı ayarla ya da ‹ › düğmelerini kullan. Dosya adları sıralıysa \"Ada göre sırala\" tek dokunuşla düzeltir. Yan duran fotoğrafı ⟳ ile döndür." },
  { t: "Sayfa ayarlarını seç.", d: "Resmî evrak için Sayfa boyutu: A4, Yön: Otomatik, Kenar boşluğu: Dar (5 mm). Fotoğraf albümü gibi bir şeyse \"Resim boyutunda\" seç." },
  { t: "Kaliteyi seç.", d: "\"Dengeli (önerilen)\" çoğu form sınırına sığar. Baskıya gidecekse \"Yüksek\", sınır çok düşükse \"Küçük dosya\"." },
  { t: "PDF oluştur ve kontrol et.", d: "İnen PDF'i aç, sayfaların sırasını ve okunurluğu kontrol et. iPhone'da dosya Dosyalar → İndirilenler'e, Android'de İndirilenler klasörüne düşer." },
])}
${cta({ href: "/jpg-to-pdf/", title: "Fotoğraflarını tek PDF yap", text: "Sürükle-sırala, A4 ya da resim boyutu, filigran yok. Fotoğrafların yüklenmez.", btn: "JPG to PDF aracını aç" })}

<h2 id="iphone">2. yol: iPhone'da Dosyalar uygulamasıyla</h2>
<p>iPhone'un kendi içinde gizli bir PDF yapıcı var. Fotoğraflar önce Dosyalar uygulamasına alınmalı.</p>
${steps([
  "Fotoğraflar uygulamasında sayfaları seç, <strong>Paylaş → Dosyalar'a Kaydet</strong> de ve bir klasör seç.",
  "Dosyalar uygulamasında o klasöre git, sağ üstteki <strong>•••</strong> menüsünden <strong>Seç</strong>'e dokun ve fotoğrafları işaretle.",
  "Sağ alttaki <strong>•••</strong> menüsünden <strong>PDF Oluştur</strong>'a dokun. Aynı klasörde tek bir PDF belirir.",
])}
<p>Eksiği şu: sayfa sırası seçim sırasına değil, dosya adına göre belirlenir ve kenar boşluğu, A4 ayarı yoktur. Fotoğraflar farklı boyuttaysa PDF'teki sayfalar da farklı boyutta olur. Resmî bir başvuruda bu dağınık görünür; orada 1. yolu tercih ederim.</p>
<p>Bir başka iPhone yolu da yazdır ekranı: fotoğrafları seç, <strong>Paylaş → Yazdır</strong>'a gir, önizlemede iki parmakla sayfayı büyüt. Açılan ekran PDF'tir; paylaş simgesiyle Dosyalar'a kaydedebilirsin.</p>

<h2 id="android">3. yol: Android'de yazdır menüsüyle</h2>
<p>Android'de marka ve sürüme göre menü adları değişiyor, ama mantık aynı:</p>
${steps([
  "Galeri ya da Google Fotoğraflar'da fotoğrafları seç.",
  "<strong>Paylaş</strong> ya da <strong>⋮</strong> menüsünden <strong>Yazdır</strong>'a dokun.",
  "Üstteki yazıcı seçiminden <strong>PDF olarak kaydet</strong>'i seç, kâğıt boyutunu A4 yap.",
  "PDF simgesine dokun, kaydedilecek klasörü seç.",
])}
${note("Bazı galeri uygulamalarında birden fazla fotoğraf seçilince Yazdır seçeneği görünmez. O durumda 1. yol her telefonda aynı şekilde çalışır.", "info")}
${ad({ id: "yazilim" })}

<h2 id="karsilastirma">Üç yolun karşılaştırması</h2>
${table(["", "Tarayıcıda JPG to PDF", "iPhone Dosyalar", "Android Yazdır"], [
  ["Sırayı ayarlama", "Sürükle-bırak", "Dosya adına göre", "Seçim sırasına göre"],
  ["A4 sayfa", "Var", "Yok", "Var"],
  ["Kenar boşluğu", "4 seçenek", "Yok", "Sınırlı"],
  ["Dosya boyutu kontrolü", "4 kalite seviyesi", "Yok", "Yok"],
  ["Bilgisayarda da çalışır mı", "Evet", "Mac'te benzer", "Hayır"],
])}

<h2 id="boyut">PDF çok büyük çıktıysa</h2>
<p>6 sayfalık bir PDF, telefon fotoğraflarıyla rahatça 15-20 MB olur. Çoğu form ise 2-5 MB istiyor. İki seçeneğin var:</p>
<ul>
<li>PDF'i oluşturmadan önce kaliteyi <strong>Küçük dosya</strong> yap.</li>
<li>Oluşan PDF'i <a href="/pdf-sikistirma/">PDF sıkıştırma</a> aracında <strong>Dengeli</strong> seviyede küçült. Taranmış belgelerde %50-90 küçülme normaldir.</li>
</ul>
<p>Sınırları ve seviyelerin farkını <a href="/rehber/e-devlet-pdf-boyutu-kucultme/">e-Devlet için PDF küçültme</a> rehberinde ayrıntılı yazdım.</p>

<h2 id="pdf-birlestir">Elinde zaten birkaç PDF varsa</h2>
<p>Bazen bir kısmı PDF, bir kısmı fotoğraftır: örneğin e-Devlet'ten indirdiğin ikametgâh PDF'tir, kimlik ise fotoğraf. Önce fotoğrafları bu rehberdeki yolla PDF yap, sonra <a href="/pdf-birlestirme/">PDF birleştirme</a> aracında hepsini sıralayıp tek dosyada topla. Gereksiz bir sayfa kaldıysa <a href="/pdf-sayfa-silme/">PDF sayfa silme</a> ile çıkar.</p>

<h2 id="sayfa-boyutu">A4 mü, resim boyutu mu?</h2>
<p>Resmî evrakta <strong>A4</strong> seç. Kurumdaki görevli belgeyi yazdırabilir ve A4 olmayan sayfalar kâğıda garip ölçekte basılır. Yatay çekilmiş bir fotoğrafı (ör. kimliğin iki yüzü yan yana) A4'e koyarken Yön'ü <strong>Otomatik</strong> bırakırsan araç sayfayı fotoğrafa göre yatay ya da dikey açar. Fotoğraf albümü, menü, portfolyo gibi ekranda bakılacak işlerde ise <strong>Resim boyutunda</strong> seçeneği her sayfayı fotoğrafın kendi oranında bırakır, beyaz boşluk kalmaz. Kenar boşluğunda Dar (5 mm) çoğu zaman en dengeli sonucu veriyor; Yok seçersen yazıcı kenarları kesebilir.</p>

<h2 id="isim">Dosyaya düzgün bir isim ver</h2>
<p>"IMG_2041.pdf" ya da "belge (3).pdf" diye gönderilen dosya, karşı tarafta onlarca başvurunun arasında kaybolur. <strong>Ad-Soyad_Belge-türü.pdf</strong> biçimi iş görür: <code>Ayse-Yilmaz_Diploma.pdf</code>. Türkçe karakter ve boşluk kullanmamak, bazı eski sistemlerde yükleme hatasını önler.</p>
`,
  faq: [
    { q: "Telefonda fotoğrafları tek PDF yapmak için uygulama gerekir mi?", a: "Hayır. JPG to PDF aracı telefon tarayıcısında çalışır. iPhone'da Dosyalar uygulamasındaki PDF Oluştur, Android'de Yazdır → PDF olarak kaydet seçenekleri de uygulamasız yollardır." },
    { q: "PDF'teki sayfa sırasını nasıl değiştiririm?", a: "JPG to PDF aracında küçük resimleri sürükleyerek ya da ‹ › düğmeleriyle sıralayabilirsin. PDF zaten oluştuysa PDF birleştirme aracıyla sayfa sırasını yeniden kurabilirsin." },
    { q: "Fotoğraflarım bir siteye yükleniyor mu?", a: "Bu sitedeki JPG to PDF aracında hayır. PDF tamamen tarayıcında, cihazının işlemcisiyle oluşturulur; fotoğraflar hiçbir sunucuya gönderilmez." },
    { q: "Oluşan PDF neden bu kadar büyük?", a: "Telefon fotoğrafları yüksek çözünürlüklüdür ve her sayfa 2-4 MB tutar. Kaliteyi Dengeli ya da Küçük dosya seçebilir veya oluşan PDF'i PDF sıkıştırma aracıyla küçültebilirsin." },
    { q: "iPhone fotoğrafı HEIC ise ne yapmalıyım?", a: "Önce HEIC to JPG aracıyla JPG'ye çevir, sonra JPG to PDF'e at. Kalıcı çözüm için Ayarlar → Kamera → Formatlar → En Uyumlu seçilebilir." },
  ],
  howto: {
    name: "Birden fazla fotoğraf tek PDF nasıl yapılır?",
    time: "PT3M",
    tools: ["Telefon ya da bilgisayar tarayıcısı", "JPG to PDF aracı"],
    steps: [
      { n: "Fotoğrafları seç", t: "JPG to PDF aracında Resim seç'e dokunup sayfaları seç.", anchor: "tarayicida" },
      { n: "Sırala ve döndür", t: "Küçük resimleri sürükleyerek sırala, yan duranları döndür.", anchor: "tarayicida" },
      { n: "Sayfa ayarlarını yap", t: "Sayfa boyutu A4, kenar boşluğu Dar, kalite Dengeli seç.", anchor: "tarayicida" },
      { n: "PDF oluştur", t: "PDF oluştur'a bas ve inen dosyayı açıp kontrol et.", anchor: "tarayicida" },
      { n: "Gerekirse sıkıştır", t: "Dosya form sınırını aşıyorsa PDF sıkıştırma aracında Dengeli seviyede küçült.", anchor: "boyut" },
    ],
  },
  related: ["e-devlet-pdf-boyutu-kucultme", "iphone-fotografi-jpg-yapma", "dijital-davetiye-nasil-hazirlanir"],
  sideTool: { href: "/jpg-to-pdf/", name: "JPG to PDF", desc: "Resimleri sıralayıp tek PDF yap", icon: "JP" },
  adSide: "egitim-ai",
  adCtx: "pdf",
};
