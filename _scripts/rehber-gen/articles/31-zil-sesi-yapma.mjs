import { cta, ad, note, steps, table } from "../lib.mjs";

export default {
  order: 31,
  slug: "zil-sesi-yapma",
  cat: "arac",
  keyword: "zil sesi yapma",
  secondary: ["telefonda zil sesi yapma", "şarkıdan zil sesi yapma", "iphone zil sesi yapma garageband", "android zil sesi ayarlama", "videodan zil sesi yapma", "mp3 zil sesi kesme"],
  title: "Zil Sesi Yapma: Android ve iPhone'da Şarkıdan Zil Sesi",
  desc: "Telefonda zil sesi yapma adım adım: şarkıyı 30 saniyeye kes, videodan sesi al, Android'de ayarla, iPhone'da GarageBand ile zil sesi yap. Program gerekmez.",
  h1: "Zil sesi yapma: Android ve iPhone'da kendi zil sesini hazırla",
  crumb: "Zil sesi yapma",
  cardText: "Şarkıyı 30 saniyeye kes, videodan sesi al; Android'de ayarla, iPhone'da GarageBand yolu.",
  lead: "Telefonun hazır zil sesleri birkaç hafta sonra sıkıyor, sevdiğin şarkının nakaratı ise elinin altında. Kendi zil sesini yapmak üç işten ibaret: sesi bul, doğru yerinden kes, telefona tanıt. Android'de bu birkaç dakika sürüyor; iPhone'da bir ara adım daha var.",
  short: `<p>Şarkıyı <a href="/ses-kesme/">ses kesme</a> aracında aç, nakaratın başladığı yere tıkla ve <strong>Zil sesi (30 sn)</strong> düğmesine bas; MP3 olarak indir. Ses bir videodaysa önce <a href="/mp4-to-mp3/">MP4 to MP3</a> ile sesi ayır. Android'de dosyayı <strong>Ayarlar &gt; Ses ve titreşim &gt; Zil sesi</strong> bölümünden seç. iPhone'da MP3'ü GarageBand'de açıp <strong>Paylaş &gt; Zil Sesi</strong> ile dışa aktar.</p>`,
  body: `
<h2 id="hazirlik">Başlamadan önce: hangi ses, ne kadar uzun?</h2>
<p>Zil sesi uzun olmak zorunda değil; telefon çoğu zaman 20-30 saniye içinde açılır ya da sesli mesaja düşer. iPhone zaten 30 saniyeden uzun zil sesini kabul etmiyor (bildirim sesi için sınır daha da kısa). Bu yüzden bütün şarkı yerine en tanınır 30 saniyeyi seçmek hem iki telefonda da çalışır hem dosyayı küçültür.</p>
${table(["", "Android", "iPhone"], [
  ["Dosya biçimi", "MP3, M4A, OGG, WAV", "M4R (GarageBand bunu kendisi yapar)"],
  ["Süre", "Sınır yok, 20-30 sn önerilir", "En fazla 30 sn"],
  ["Ayarlama yeri", "Ayarlar &gt; Ses / Ses ve titreşim", "GarageBand &gt; Paylaş &gt; Zil Sesi, sonra Ayarlar &gt; Sesler"],
  ["Bilgisayar gerekir mi?", "Hayır", "Hayır (GarageBand ücretsiz)"],
])}
<p>Ses kaynağın üç yerden gelebilir: telefonda ya da bilgisayarda duran bir MP3, bir video (düğün videosu, çocuğunun kahkahası, bir dizi sahnesi) ya da kendi kaydettiğin bir ses. Kendi sesini ya da bir yakınının sesini kaydetmek istiyorsan <a href="/ses-kaydedici/">ses kaydedici</a> ile tarayıcıdan kaydedip aynı adımlarla devam edebilirsin.</p>
${note("<strong>Telif notu:</strong> Satın aldığın ya da sende kayıtlı bir şarkıdan kendine zil sesi yapmak kişisel kullanımdır. Aynı dosyayı internette dağıtmak ya da satmak ayrı bir konu; bu rehber yalnızca kendi telefonun için.", "info")}

<h2 id="videodan">1. adım (gerekirse): videodan sesi ayır</h2>
<p>Ses bir video dosyasının içindeyse önce onu ses dosyasına çevirmen gerekir. Dosya telefonda ya da bilgisayarında olmalı; YouTube gibi sitelerden indirme yapmıyoruz.</p>
${steps([
  { t: "<a href=\"/mp4-to-mp3/\">MP4 to MP3</a> sayfasını aç.", d: "Telefonda da bilgisayarda da tarayıcıda çalışır, dosya sunucuya yüklenmez." },
  { t: "Video dosyasını seç ya da sürükle.", d: "MP4, MOV ve çoğu telefon videosu kabul edilir." },
  { t: "MP3 olarak indir.", d: "Uzun bir videoysa kesme işini bir sonraki adımda yapacaksın, burada bütün sesi almak yeterli." },
])}

<h2 id="kesme">2. adım: 30 saniyelik zil sesini kes</h2>
${steps([
  { t: "<a href=\"/ses-kesme/\">Ses kesme</a> aracını aç ve MP3'ü yükle.", d: "Dalga formu ekrana gelir; sesin yüksek olduğu yerler kalın görünür." },
  { t: "Nakaratın başladığı yere tıkla.", d: "Dinle düğmesiyle başlangıcı kontrol et. Şarkının ilk notası yerine en tanınır yerinden başlamak telefon çaldığında işe yarar." },
  { t: "Zil sesi (30 sn) düğmesine bas.", d: "Seçim 30 saniyeye ayarlanır ve sonuna 2 saniyelik yumuşak çıkış eklenir; zil sesi aniden kesilmez." },
  { t: "Gerekirse başa fade in ekle.", d: "Sessiz başlayıp yükselen bir giriş, toplantıda çalan telefonun ilk saniyesinde herkesi irkiltmez." },
  { t: "MP3 olarak indir.", d: "Dosya adını \"zil-nakarat.mp3\" gibi anlaşılır yaz, telefonda ararken kolay bulursun." },
])}
${ad({ id: "egitim-youtube" })}

<h2 id="android">3. adım: Android'de zil sesi olarak ayarla</h2>
<p>Menü adları marka ve Android sürümüne göre biraz değişir, ama yol hep aynı: Ayarlar &gt; Ses &gt; Zil sesi.</p>
<h3>Samsung</h3>
${steps([
  { t: "Ayarlar &gt; Ses ve titreşim &gt; Zil sesi'ne gir.", d: "Çift SIM varsa önce hangi hat için ayarlayacağını seç." },
  { t: "Sağ üstteki + işaretine dokun.", d: "Telefonundaki ses dosyaları listelenir. İndirilenler klasörüne bak." },
  { t: "Dosyayı seç ve Bitti de.", d: "Zil sesi listesine eklenir, artık seçili olan odur." },
])}
<h3>Xiaomi, Redmi, Poco</h3>
<p><strong>Ayarlar &gt; Ses ve titreşim &gt; Zil sesi</strong> bölümünde \"Yerel zil sesleri\" ya da \"Cihazdan seç\" seçeneğine dokun, indirdiğin MP3'ü seç. Bazı sürümlerde dosya yöneticisinde MP3'e uzun basıp \"Zil sesi olarak ayarla\" demek de çalışıyor.</p>
<h3>Diğer Android telefonlar</h3>
<p>Ayarlar &gt; Ses &gt; Telefon zil sesi &gt; Zil sesim (ya da Cihazdaki dosyalar). Dosya listede görünmüyorsa MP3'ü <code>Ringtones</code> klasörüne taşı ve telefonu yeniden başlat. Belirli bir kişiye özel zil sesi için Rehber'de kişiyi aç, Düzenle &gt; Zil sesi'ni seç.</p>

<h2 id="iphone">3. adım: iPhone'da GarageBand ile zil sesi yap</h2>
<p>iPhone, indirilen bir MP3'ü doğrudan zil sesi yapmaya izin vermiyor. Apple'ın ücretsiz uygulaması GarageBand bu işi telefonun içinde, bilgisayarsız yapıyor. İlk seferde 3-4 dakika sürer, ikincisinde bir dakika.</p>
${steps([
  { t: "MP3'ü Dosyalar uygulamasına kaydet.", d: "Safari'den indirdiysen dosya Dosyalar &gt; İndirilenler'de durur." },
  { t: "GarageBand'i aç (yüklü değilse App Store'dan ücretsiz indir).", d: "Yeni proje için herhangi bir enstrümanı (ör. Ses Kaydedici) seç." },
  { t: "Üst menüdeki parça görünümü simgesine dokun.", d: "Yan yana çizgiler gibi görünen düğme. Ardından sağ üstteki döngü (ilmek) simgesine bas." },
  { t: "Dosyalar sekmesinden MP3'ü bul ve parçaya sürükle.", d: "\"Dosyalar uygulamasından öğeye göz at\" ile İndirilenler klasörüne git, dosyaya basılı tutup zaman çizelgesine bırak." },
  { t: "Bölümü 30 saniyeye ayarla.", d: "Parçayı kesmeye gerek yok, zaten ses kesme aracında 30 saniyeye indirdin. Metronomu kapatmayı unutma, yoksa tık sesi de kayda girebilir." },
  { t: "Sol üstteki aşağı oka dokun, Şarkılarım'a git.", d: "Projeye basılı tut, Paylaş &gt; Zil Sesi'ni seç, bir ad ver ve Dışa Aktar de." },
  { t: "\"Sesi şu şekilde kullan\" menüsünden Standart Zil Sesi'ni seç.", d: "Sonradan değiştirmek istersen Ayarlar &gt; Sesler ve Dokunuş &gt; Zil Sesi listesinde en üstte çıkar." },
])}
${note("<strong>GarageBand \"çok uzun\" uyarısı veriyorsa</strong> bölüm 30 saniyeyi aşıyordur. GarageBand bölümü 8 ölçü gibi kendi birimine yuvarlayabilir; ses kesme aracında 28-29 saniyelik bir seçim yaparsan bu uyarıyla uğraşmazsın.", "tip")}
<p>Bilgisayarın varsa ikinci bir yol daha var: Mac'te Finder, Windows'ta Apple Cihazları uygulamasıyla M4R dosyasını telefona sürüklemek. Ama dosyayı M4R'ye çevirmek ve eşitleme ayarları ek iş çıkarıyor; çoğu kişi için GarageBand daha kısa.</p>

<h2 id="sorunlar">Sık karşılaşılan sorunlar</h2>
${table(["Sorun", "Sebep", "Çözüm"], [
  ["Dosya zil sesi listesinde yok", "Telefon dosyayı taramadı", "Ringtones klasörüne taşı, telefonu yeniden başlat"],
  ["Zil sesi çok kısık", "Kaynak ses düşük seviyede", "Ses kesmede daha yüksek bir bölüm seç ya da kaynağı değiştir"],
  ["Zil sesi aniden kesiliyor", "Çıkışta fade yok", "30 sn hazır ayarı 2 sn yumuşak çıkış ekler; elle seçtiysen fade out'u aç"],
  ["iPhone'da Paylaş menüsünde Zil Sesi yok", "Proje boş ya da 30 sn'den uzun", "Parçanın zaman çizelgesinde olduğuna ve süresine bak"],
  ["Telefon başka bir sese dönüyor", "Dosya silinmiş ya da SD karttan çıkarılmış", "Dosyayı dahili hafızada sakla"],
])}

<h2 id="fikirler">Zil sesi için birkaç fikir</h2>
<ul>
<li><strong>Kişiye özel zil sesi.</strong> Annen arayınca onun sevdiği türkü, iş yerinden arayınca sade bir melodi çalsın; telefona bakmadan kimin aradığını anlarsın.</li>
<li><strong>Çocuğunun sesi.</strong> \"Baba telefon!\" diye bağıran 3 saniyelik bir kayıt, tekrar ede ede 30 saniyeye çıkarılabilir.</li>
<li><strong>Alarm sesi.</strong> Aynı dosyayı alarm olarak da seçebilirsin; yumuşak başlayan bir nakarat sabah daha az sinir bozar.</li>
</ul>
<p>Bir dosyanın telefonda ne kadar yer tuttuğunu merak ediyorsan <a href="/mb-gb-cevirme/">MB GB çevirme</a> sayfasına bak; 30 saniyelik bir MP3 genellikle 0,5-1 MB arasıdır.</p>
`,
  faq: [
    { q: "Telefonda zil sesi nasıl yapılır?", a: "Şarkıyı ses kesme aracında açıp nakaratın başladığı yere tıkla, Zil sesi (30 sn) düğmesine bas ve MP3 olarak indir. Android'de Ayarlar > Ses ve titreşim > Zil sesi bölümünden dosyayı seç; iPhone'da MP3'ü GarageBand'de açıp Paylaş > Zil Sesi ile dışa aktar." },
    { q: "iPhone'da MP3 zil sesi yapılır mı?", a: "Doğrudan yapılmaz; iPhone zil sesi için M4R biçimi ister. Ücretsiz GarageBand uygulaması MP3'ü açıp Paylaş > Zil Sesi seçeneğiyle M4R zil sesine çevirir ve telefona ekler. Bilgisayar gerekmez." },
    { q: "Zil sesi kaç saniye olmalı?", a: "20-30 saniye yeterlidir. iPhone 30 saniyeden uzun zil sesini kabul etmez. Android'de sınır yoktur ama telefon genellikle 30 saniye içinde açılır ya da sesli mesaja düşer." },
    { q: "Videodan zil sesi nasıl yapılır?", a: "Önce MP4 to MP3 aracıyla videonun sesini MP3 olarak ayır, sonra ses kesme aracında istediğin 30 saniyeyi seçip indir. Ardından Android ya da iPhone adımlarıyla zil sesi olarak ayarla." },
    { q: "Android'de indirdiğim zil sesi listede görünmüyorsa ne yapmalıyım?", a: "Dosyayı dosya yöneticisiyle dahili hafızadaki Ringtones klasörüne taşı ve telefonu yeniden başlat. Zil sesi ayarlarında + ya da Cihazdan seç seçeneğiyle dosyayı elle de seçebilirsin." },
  ],
  howto: {
    name: "Şarkıdan telefon zil sesi nasıl yapılır?",
    time: "PT5M",
    tools: ["Ses kesme aracı (tarayıcı)", "Android ayarları ya da iPhone'da GarageBand"],
    steps: [
      { n: "Gerekirse videodan sesi ayır", t: "Ses bir videodaysa MP4 to MP3 aracıyla MP3 olarak ayır.", anchor: "videodan" },
      { n: "30 saniyelik bölümü kes", t: "Ses kesme aracında nakaratın başına tıkla, Zil sesi (30 sn) düğmesine bas ve MP3 indir.", anchor: "kesme" },
      { n: "Android'de ayarla", t: "Ayarlar > Ses ve titreşim > Zil sesi bölümünde + ile dosyayı seç.", anchor: "android" },
      { n: "iPhone'da GarageBand ile dışa aktar", t: "MP3'ü GarageBand'de zaman çizelgesine sürükle, Şarkılarım'da Paylaş > Zil Sesi ile dışa aktar ve Standart Zil Sesi seç.", anchor: "iphone" },
    ],
  },
  related: ["sesli-yazma-nasil-yapilir", "iphone-fotografi-jpg-yapma", "mikrofon-calismiyor-ne-yapmali"],
  linkFrom: ["iphone-fotografi-jpg-yapma"],
  sideTool: { href: "/ses-kesme/", name: "Ses kesme", desc: "30 sn zil sesi hazır ayarı", icon: "✂" },
  adSide: "egitim-otomasyon",
  adCtx: "video",
  endCta: cta({
    href: "/ses-kesme/",
    title: "Şarkıdan 30 saniyelik zil sesini şimdi kes",
    text: "MP3'ü yükle, nakaratın başına tıkla, Zil sesi (30 sn) düğmesine bas. Yumuşak çıkış otomatik eklenir, dosya cihazından çıkmaz.",
    btn: "Ses kesme aracını aç",
    ghost: { href: "/mp4-to-mp3/", label: "Videodan ses al" },
  }),
};
