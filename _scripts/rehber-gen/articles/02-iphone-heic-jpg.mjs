import { cta, ad, note, steps, table } from "../lib.mjs";

export default {
  order: 2,
  slug: "iphone-fotografi-jpg-yapma",
  cat: "arac",
  keyword: "iphone fotoğrafı jpg yapma",
  secondary: ["heic dosyası nasıl açılır", "heic jpg çevirme windows", "iphone fotoğraf formatı değiştirme", "iphone en uyumlu ayarı"],
  title: "iPhone Fotoğrafı JPG Yapma: HEIC Dosyasını Çevir (2026)",
  desc: "iPhone fotoğrafların .HEIC çıkıyor, Windows açmıyor, form kabul etmiyor mu? Var olanları JPG'ye çevirmenin ve bundan sonra JPG çekmenin 4 yolu.",
  h1: "iPhone fotoğrafı JPG yapma: HEIC dosyaları nasıl çevrilir?",
  crumb: "iPhone fotoğrafı JPG yapma",
  cardText: "HEIC açılmıyorsa: var olanları toplu çevir, ayarı değiştir, bir daha uğraşma.",
  lead: "Bilgisayara aktardığın iPhone fotoğrafları IMG_4821.HEIC diye duruyor ve hiçbir yere yüklenmiyor. Elindeki fotoğrafları JPG'ye çevirmeyi ve bundan sonra hiç HEIC görmemeyi anlatıyorum.",
  short: `<p>Elindeki .HEIC dosyalarını <a href="/heic-to-jpg/">HEIC to JPG</a> aracına bırak, kaliteyi %85'te bırak, "Çevir"e bas ve ZIP olarak indir. Bundan sonrası için iPhone'da <strong>Ayarlar → Kamera → Formatlar → En Uyumlu</strong>'yu seç; yeni fotoğraflar doğrudan JPG kaydedilir. Bilgisayara aktarırken otomatik çevrilmesi için <strong>Ayarlar → Fotoğraflar → Mac'e veya PC'ye Aktar → Otomatik</strong> seçili olsun.</p>`,
  body: `
<h2 id="heic-nedir">HEIC nedir, neden JPG'ye çevirmek gerekiyor?</h2>
<p>HEIC (ya da HEIF), Apple'ın 2017'den beri iPhone'larda varsayılan yaptığı fotoğraf formatı. Aynı kalitede JPG'nin yaklaşık yarısı kadar yer tutuyor; 128 GB'lık telefonda bu ciddi bir fark. Sorun şu: dünyanın geri kalanı hâlâ JPG konuşuyor.</p>
<p>HEIC'in takıldığı yerler genelde şunlar:</p>
<ul>
<li>Windows'ta Fotoğraflar uygulaması ya da eski programlar dosyayı açmıyor, küçük resim göstermiyor.</li>
<li>e-Devlet, okul, banka, iş başvurusu formları sadece JPG/PNG kabul ediyor.</li>
<li>Bazı baskı makineleri, fotoğraf stüdyoları, eski Android'ler dosyayı tanımıyor.</li>
<li>Word, PowerPoint gibi programların eski sürümleri içe aktarmıyor.</li>
</ul>
<p>iPhone'un içinde kaldığı sürece HEIC'in hiçbir zararı yok. Dosya telefondan çıkınca dert başlıyor.</p>

<h2 id="hangi-yol">Hangi yöntem sana uygun?</h2>
${table(["Durum", "En kısa yol"], [
  ["Bilgisayarda zaten .HEIC dosyaların var", "HEIC to JPG aracıyla toplu çevir (1. yöntem)"],
  ["Bundan sonra hiç HEIC istemiyorsun", "Kamera formatını En Uyumlu yap (2. yöntem)"],
  ["Kabloyla PC'ye aktarıyorsun", "Aktarma ayarını Otomatik yap (3. yöntem)"],
  ["Tek fotoğrafı birine göndereceksin", "WhatsApp ya da Mail ile gönder, çoğu zaman kendisi JPG'ye çevirir (4. yöntem)"],
])}

<h2 id="toplu-cevir">1. yöntem: Var olan HEIC dosyalarını tarayıcıda JPG'ye çevir</h2>
<p>Bu yöntem Windows, Mac, Android ya da iPhone fark etmeksizin tarayıcıda çalışıyor. Program kurmuyorsun. Aracı yazarken fotoğrafların hiçbir sunucuya gitmemesine özellikle dikkat ettim; aile fotoğraflarını, kimlik fotoğrafını tanımadığın bir siteye yüklemek zorunda değilsin. Çevirme senin bilgisayarının işlemcisinde yapılıyor.</p>
${steps([
  { t: "Aracı aç.", d: `<a href="/heic-to-jpg/">HEIC to JPG</a> sayfasında "HEIC dosyalarını buraya bırak" yazan alanı görürsün.` },
  { t: "Dosyaları seç.", d: "Klasördeki .heic dosyalarını topluca seçip alana sürükle ya da \"HEIC seç\"e bas. Birden fazla dosya seçebilirsin; listeye sonradan \"+ Dosya ekle\" ile ekleme yapılabiliyor." },
  { t: "Formatı ve kaliteyi belirle.", d: "Çıktı formatında JPG seçili kalsın. Kalite kaydırıcısı %85'te; bu, gözle fark edilmeyen kayıpla iyi bir boyut verir. Baskıya gidecekse %92-95'e çıkar." },
  { t: "\"Çevir\"e bas.", d: "Her dosya sırayla çevrilir. 30-40 fotoğrafta bile birkaç saniye ile bir dakika arası sürer; eski bilgisayarlarda biraz daha uzun." },
  { t: "İndir.", d: "Tek tek indirebilir ya da hepsini tek ZIP dosyası olarak alabilirsin. ZIP'e sağ tıklayıp \"Tümünü ayıkla\" dersen JPG'ler klasöre açılır." },
])}
${cta({ href: "/heic-to-jpg/", title: "HEIC fotoğraflarını şimdi JPG yap", text: "Toplu çevirme, ZIP indirme, kalite ayarı. Fotoğrafların cihazından çıkmaz.", btn: "HEIC to JPG aracını aç" })}
${note("<strong>Şeffaflık ya da kayıpsız kalite lazımsa PNG seç.</strong> PNG, JPG'den 3-5 kat büyük olur ama sıkıştırma kaybı yoktur. Normal fotoğraf için JPG yeterli.", "tip")}

<h2 id="en-uyumlu">2. yöntem: iPhone'u JPG çekecek şekilde ayarla</h2>
<p>Her seferinde çevirmekle uğraşmak istemiyorsan kaynağı değiştir. Bu ayar yalnızca bundan sonra çekeceğin fotoğrafları etkiler; galerideki eski HEIC'ler olduğu gibi kalır.</p>
${steps([
  "iPhone'da <strong>Ayarlar</strong> uygulamasını aç.",
  "Aşağı kaydır, <strong>Kamera</strong>'ya dokun.",
  "En üstteki <strong>Formatlar</strong>'a gir.",
  "\"Kamera Yakalama\" başlığı altında <strong>En Uyumlu</strong>'yu seç. \"Yüksek Verimlilik\" HEIC demek, \"En Uyumlu\" JPG demek.",
])}
<p>Bedeli şu: fotoğraflar yaklaşık iki kat yer kaplar. 12 MP'lik bir fotoğraf HEIC'te 1,5-2 MB iken JPG'de 3-4 MB olur. Depolaman doluysa bu ayarı açmak yerine 3. yöntemi kullanmanı öneririm. Bir not daha: En Uyumlu seçiliyken bazı modellerde 4K 60 kare video ve ProRAW gibi seçenekler kapanabilir, çünkü onlar yüksek verimlilik formatına bağlı.</p>

<h2 id="pc-aktar">3. yöntem: Bilgisayara aktarırken otomatik JPG</h2>
<p>Telefonu kabloyla Windows'a bağlayıp fotoğrafları kopyalıyorsan, iPhone bunları aktarma sırasında çevirebilir. Telefonda HEIC olarak yer kazanırsın, bilgisayara JPG gelir.</p>
${steps([
  "<strong>Ayarlar → Fotoğraflar</strong>'a gir.",
  "En alttaki <strong>Mac'e veya PC'ye Aktar</strong> bölümünü bul.",
  "<strong>Otomatik</strong>'i seç. \"Orijinalleri Koru\" seçiliyse dosyalar HEIC olarak gelir.",
  "Telefonu kabloyla bağla, \"Bu bilgisayara güven\"e dokun ve fotoğrafları DCIM klasöründen kopyala.",
])}
${note("Bu ayar yalnızca kabloyla aktarımda çalışır. iCloud Fotoğrafları'ndan web üzerinden indirirken de \"en uyumlu\" seçeneği sorulursa onu işaretle.", "info")}
${ad({ id: "egitim-youtube" })}

<h2 id="paylasim">4. yöntem: Göndermek yeterliyse</h2>
<p>Fotoğrafı birine iletmek istiyorsan çoğu zaman bir şey yapmana gerek yok. iPhone, WhatsApp, Mail ve Mesajlar ile gönderirken fotoğrafı karşı tarafın açabileceği biçime çevirir. Safari'den bir web formuna fotoğraf yüklediğinde de iOS çoğu sitede dosyayı yükleme anında JPG'ye dönüştürür. Sorun genelde fotoğraflar bilgisayara dosya olarak geçtiğinde ya da Google Drive, OneDrive gibi bulut klasörlerinden indirildiğinde çıkıyor.</p>
<p>Bir uyarı: WhatsApp fotoğrafı ciddi biçimde küçültür. Baskı ya da resmî başvuru için WhatsApp'tan gelen fotoğrafı kullanma; orijinali al ve 1. yöntemle çevir.</p>

<h2 id="mac">Mac'te HEIC'i JPG yapmak</h2>
<p>Mac HEIC'i sorunsuz açar, ama bir forma yüklerken yine JPG gerekebilir. En kısa yol Önizleme uygulaması: fotoğrafı aç, <strong>Dosya → Dışa Aktar</strong>'ı seç, Biçim menüsünden <strong>JPEG</strong>'i işaretle, kalite kaydırıcısını ayarla ve kaydet. Birden fazla dosya için Önizleme'de hepsini birlikte açıp kenar çubuğunda tümünü seçerek aynı menüyü kullanabilirsin. Fotoğraflar uygulamasında ise <strong>Dosya → Dışa Aktar → Fotoğrafları Dışa Aktar</strong> yolunda Fotoğraf Türü olarak JPEG seçilebiliyor. Tarayıcıdaki araç da Mac'te aynı şekilde çalışır; hangisi eline yatkınsa.</p>

<h2 id="windows">Windows'ta HEIC'i çevirmeden açmak</h2>
<p>Sadece bakmak istiyorsan Microsoft Store'daki ücretsiz <strong>HEIF Görüntü Uzantıları</strong> eklentisini kurabilirsin. Kurduktan sonra Windows Fotoğraflar uygulaması HEIC dosyalarını açar ve Gezgin'de küçük resimleri gösterir. Ama dosya hâlâ HEIC'tir; bir forma yüklemen gerekiyorsa yine JPG'ye çevirmen gerekir.</p>

<h2 id="sonra">Çevirdikten sonra sık gelen ihtiyaçlar</h2>
<ul>
<li>Form 200 KB sınırı koyuyorsa JPG'yi <a href="/resim-kucultme/">resim küçültme</a> aracında "Hedef KB" ile sınırın altına indir.</li>
<li>Birkaç fotoğrafı tek dosya yapman isteniyorsa <a href="/jpg-to-pdf/">JPG to PDF</a> ile birleştir. Ayrıntısı <a href="/rehber/birden-fazla-fotografi-tek-pdf-yapma/">fotoğrafları tek PDF yapma</a> rehberinde.</li>
<li>Vesikalık gibi belirli bir piksel ölçüsü isteniyorsa <a href="/resim-boyutlandirma/">resim boyutlandırma</a>yı kullan.</li>
</ul>
`,
  faq: [
    { q: "iPhone'da fotoğraflar neden HEIC kaydediliyor?", a: "Kamera ayarlarında Yüksek Verimlilik seçili olduğu için. HEIC aynı kalitede JPG'nin yaklaşık yarısı kadar yer kaplar. Ayarlar → Kamera → Formatlar → En Uyumlu seçilirse fotoğraflar JPG kaydedilir." },
    { q: "HEIC'i JPG'ye çevirince kalite düşer mi?", a: "%85 ve üzeri JPG kalitesinde fark gözle neredeyse görülmez. Baskı için %92-95 seçebilir ya da kayıpsız PNG'ye çevirebilirsin." },
    { q: "Windows'ta HEIC dosyası nasıl açılır?", a: "Microsoft Store'dan ücretsiz HEIF Görüntü Uzantıları eklentisini kurarsan Fotoğraflar uygulaması HEIC'i açar. Bir yere yüklemen gerekiyorsa dosyayı yine JPG'ye çevirmelisin." },
    { q: "Toplu HEIC dönüştürme yapabilir miyim?", a: "Evet. HEIC to JPG aracına istediğin kadar dosyayı aynı anda bırakıp hepsini tek ZIP olarak indirebilirsin. Dosyalar cihazından çıkmaz." },
    { q: "Eski HEIC fotoğraflar ayarı değiştirince JPG olur mu?", a: "Hayır. En Uyumlu ayarı yalnızca yeni çekilen fotoğrafları etkiler. Galerideki eski fotoğrafları çevirmek için bir dönüştürücü kullanman gerekir." },
  ],
  howto: {
    name: "iPhone HEIC fotoğrafı JPG'ye nasıl çevrilir?",
    time: "PT2M",
    tools: ["Web tarayıcısı", "HEIC to JPG aracı"],
    steps: [
      { n: "Aracı aç", t: "HEIC to JPG sayfasını tarayıcıda aç.", anchor: "toplu-cevir" },
      { n: "HEIC dosyalarını seç", t: "Dosyaları alana sürükle ya da HEIC seç düğmesine bas.", anchor: "toplu-cevir" },
      { n: "Kaliteyi ayarla", t: "Çıktı formatı JPG, kalite %85 kalsın; baskı için %92-95 seç.", anchor: "toplu-cevir" },
      { n: "Çevir ve indir", t: "Çevir'e bas, dosyaları tek tek ya da ZIP olarak indir.", anchor: "toplu-cevir" },
      { n: "Kalıcı çözüm için ayarı değiştir", t: "iPhone'da Ayarlar → Kamera → Formatlar → En Uyumlu'yu seç.", anchor: "en-uyumlu" },
    ],
  },
  related: ["birden-fazla-fotografi-tek-pdf-yapma", "e-devlet-pdf-boyutu-kucultme", "youtube-kanali-acma"],
  sideTool: { href: "/heic-to-jpg/", name: "HEIC to JPG", desc: "iPhone fotoğraflarını toplu JPG yap", icon: "HE" },
  adSide: "davetiye",
  adCtx: "gorsel",
};
