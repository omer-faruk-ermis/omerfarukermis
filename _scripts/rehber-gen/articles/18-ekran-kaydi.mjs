import { cta, ad, note, steps, table } from "../lib.mjs";

export default {
  order: 18,
  slug: "bilgisayarda-ekran-kaydi-nasil-alinir",
  cat: "teknik",
  keyword: "bilgisayarda ekran kaydı nasıl alınır",
  secondary: ["sesli ekran kaydı alma", "windows ekran kaydı kısayolu", "mac ekran kaydı", "programsız ekran kaydı", "laptop ekran kaydı", "ekran alıntısı aracı video"],
  title: "Bilgisayarda Ekran Kaydı Nasıl Alınır? Windows, Mac, Sesli",
  desc: "Bilgisayarda programsız ekran kaydı: Windows 11 Win+Shift+R, Windows 10 Game Bar, Mac Cmd+Shift+5 ve tarayıcıdan sesli kayıt. Ses gelmiyorsa çözümü de var.",
  h1: "Bilgisayarda ekran kaydı nasıl alınır? Windows, Mac ve tarayıcıdan sesli kayıt",
  crumb: "Bilgisayarda ekran kaydı",
  cardText: "Windows 11, Windows 10, Mac ve program kurmadan tarayıcıdan; kısayollar ve ses ayarı.",
  lead: "Bir hatayı birine göstermek, ders anlatmak ya da bir toplantıyı saklamak için ekran kaydı gerekiyor. Program indirmeden dört yolu var. Hangisinin ne kaydettiğini, sesin neden bazen gelmediğini ve dosyanın nereye düştüğünü sırayla anlatıyorum.",
  short: `<p>Windows 11'de <kbd>Win</kbd> + <kbd>Shift</kbd> + <kbd>R</kbd> ile Ekran Alıntısı Aracı'nın kaydını başlat, alanı seç, Başlat'a bas. Windows 10'da <kbd>Win</kbd> + <kbd>Alt</kbd> + <kbd>R</kbd> (Xbox Game Bar) açık pencereyi kaydeder. Mac'te <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>5</kbd>. Hiçbirini kullanamıyorsan tarayıcıdan <a href="/ekran-kaydi/">online ekran kaydı</a> aracıyla sesli kayıt alabilirsin.</p>`,
  body: `
<h2 id="hangi-yol">Önce karar ver: hangi yol sana uygun?</h2>
<p>Dört yolun hepsi ücretsiz ve filigran bırakmıyor. Farkları neyi kaydettikleri ve sesi nasıl aldıklarında.</p>
${table(["Yol", "Kısayol", "Ne kaydeder", "Ses"], [
  ["Windows 11 Ekran Alıntısı Aracı", "<kbd>Win</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>", "Seçtiğin alan ya da tüm ekran", "Güncel sürümde mikrofon + sistem sesi"],
  ["Xbox Game Bar (Windows 10/11)", "<kbd>Win</kbd>+<kbd>Alt</kbd>+<kbd>R</kbd>", "Sadece aktif uygulama penceresi", "Sistem sesi, istersen mikrofon"],
  ["macOS Ekran Görüntüsü", "<kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>5</kbd>", "Tüm ekran ya da seçili bölüm", "Sadece mikrofon"],
  ["Tarayıcıdan (/ekran-kaydi/)", "Düğmeyle", "Sekme, pencere ya da tüm ekran", "Sekme/sistem sesi + mikrofon"],
], "Kısayollar ve ses seçenekleri işletim sistemi sürümüne göre küçük farklar gösterebilir.")}
<p>Kısa özet: Windows 11 kullanıyorsan ilk yol yeter. Windows 10'da masaüstünü ya da Dosya Gezgini'ni kaydetmen gerekiyorsa Game Bar yetmez, tarayıcı yolunu kullan. Mac'te bilgisayarın içinden gelen sesi (videonun sesi, toplantıdaki karşı taraf) kaydetmek istiyorsan yine tarayıcı yolu daha kolay.</p>

<h2 id="windows-11">Windows 11: Ekran Alıntısı Aracı ile kayıt</h2>
<p>Windows 11'deki Ekran Alıntısı Aracı (İngilizcesi Snipping Tool) artık video da kaydediyor. Ses kaydı daha yeni sürümlerde geldi; araç eskiyse Microsoft Store'dan güncelle.</p>
${steps([
  { t: "Kısayola bas.", d: "<kbd>Win</kbd> + <kbd>Shift</kbd> + <kbd>R</kbd>. Kısayol çalışmazsa Başlat menüsünde \"Ekran Alıntısı Aracı\"nı aç ve üstteki kamera simgesine (Kaydet) geç." },
  { t: "Kaydedilecek alanı seç.", d: "Fareyle bir dikdörtgen çiz. Tüm ekran istiyorsan ekranın bir köşesinden karşı köşesine sürükle." },
  { t: "Sesi ayarla.", d: "Üstteki çubukta mikrofon ve hoparlör simgeleri var. Anlatım yapacaksan mikrofonu, bilgisayardan gelen sesi istiyorsan hoparlörü aç." },
  { t: "Başlat'a bas.", d: "3 saniyelik geri sayımdan sonra kayıt başlar. Duraklatıp devam edebilirsin." },
  { t: "Durdur ve kaydet.", d: "Kırmızı kare düğmesine bas. Önizleme penceresi açılır; disket simgesiyle MP4 olarak istediğin klasöre kaydet." },
])}
${note("<strong>Kısayol bir şey açmıyorsa iki sebep olabilir.</strong> Ya Ekran Alıntısı Aracı eski sürümdür ya da başka bir program (ekran görüntüsü uygulamaları, klavye yazılımları) aynı kısayolu almıştır. Aracı güncelle, sonra ilgili programın kısayol ayarına bak.", "tip")}

<h2 id="windows-10">Windows 10: Xbox Game Bar ile kayıt</h2>
<p>Game Bar oyun kaydı için yapılmış ama her uygulamada çalışır. Bilmen gereken tek sınır: <strong>bir seferde tek pencere kaydeder</strong>. Masaüstünü, Dosya Gezgini'ni ya da pencereler arası geçişleri kaydetmez; başka pencereye geçersen kayıt o pencereyi göstermez.</p>
${steps([
  { t: "Kaydetmek istediğin pencereyi öne getir.", d: "Örneğin Chrome ya da PowerPoint." },
  { t: "<kbd>Win</kbd> + <kbd>Alt</kbd> + <kbd>R</kbd> ile kaydı başlat.", d: "Sağ üstte küçük bir sayaç çıkar. <kbd>Win</kbd> + <kbd>G</kbd> ile paneli açıp Yakala bölümünden de başlatabilirsin." },
  { t: "Mikrofonu aç ya da kapat.", d: "Kayıt sırasında <kbd>Win</kbd> + <kbd>Alt</kbd> + <kbd>M</kbd>. Sayaçtaki mikrofon simgesinden de olur." },
  { t: "Aynı kısayolla durdur.", d: "Video, <strong>Videolar &gt; Yakalamalar</strong> klasörüne MP4 olarak kaydedilir." },
])}
<p>Kısayol hiç tepki vermiyorsa Ayarlar &gt; Oyun &gt; Xbox Game Bar bölümünde özelliğin açık olduğuna bak. Bazı iş bilgisayarlarında bu özellik şirket tarafından kapatılmış olabiliyor; o durumda tarayıcı yolu tek seçenek.</p>

<h2 id="mac">Mac: Cmd + Shift + 5</h2>
${steps([
  { t: "<kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>5</kbd> tuşlarına bas.", d: "Ekranın altında bir araç çubuğu açılır." },
  { t: "Kayıt türünü seç.", d: "\"Tüm Ekranı Kaydet\" ya da \"Seçili Bölümü Kaydet\" simgesine tıkla." },
  { t: "Seçenekler menüsünü aç.", d: "Kaydetme yeri (Masaüstü, Belgeler), zamanlayıcı ve mikrofon buradan seçilir. Anlatım yapacaksan \"MacBook Mikrofonu\"nu işaretle." },
  { t: "Kaydet'e bas.", d: "Durdurmak için menü çubuğundaki durdur simgesine tıkla ya da <kbd>Cmd</kbd> + <kbd>Control</kbd> + <kbd>Esc</kbd>." },
])}
<p>Kayıt varsayılan olarak masaüstüne .mov dosyası olarak düşer. QuickTime Player'daki \"Yeni Ekran Kaydı\" komutu da aynı çubuğu açar.</p>
${note("<strong>Mac'in yerleşik kaydı sistem sesini almaz.</strong> Mikrofonu açarsan hoparlörden gelen ses odadan mikrofona girer, o kadar. Bir videonun ya da toplantının sesini temiz kaydetmek istiyorsan Chrome'da <a href=\"/ekran-kaydi/\">ekran kaydı</a> aracını aç ve paylaşım penceresinde sekmeyi seçip \"sekme sesini de paylaş\" seçeneğini işaretle.", "warn")}

<h2 id="tarayicidan">Program kurmadan tarayıcıdan sesli kayıt</h2>
<p>İş bilgisayarına program kuramıyorsan, Windows 10'da tüm ekranı kaydetmen gerekiyorsa ya da Mac'te videonun sesini istiyorsan en pratik yol bu. Bu sitedeki <a href="/ekran-kaydi/">ekran kaydı</a> aracı Chrome, Edge ve Firefox'un ekran paylaşma özelliğini kullanıyor. Görüntü tarayıcının içinde video dosyasına dönüşüyor; hiçbir sunucuya gönderilmiyor.</p>
${steps([
  { t: "Ses seçeneklerini işaretle.", d: "\"Sistem / sekme sesi\" videodaki sesi, \"Mikrofon\" senin anlatımını alır. İkisi birlikte de seçilebilir." },
  { t: "Kaydı başlat'a bas.", d: "Tarayıcı ne paylaşacağını sorar: Chrome sekmesi, Pencere ya da Tüm ekran." },
  { t: "Ses anahtarını aç.", d: "Paylaşım penceresinin altındaki \"Sesi de paylaş\" seçeneğini açmazsan video sessiz olur. En sık yapılan hata bu." },
  { t: "Durdur ve indir.", d: "Kaydı izle, beğendiysen Videoyu indir'e bas. Sayfayı kapatırsan indirmediğin kayıt silinir." },
])}
${cta({ href: "/ekran-kaydi/", title: "Ekran kaydı: sekme, pencere ya da tüm ekran", text: "Program yok, filigran yok, süre sınırı yok. Sistem sesi ve mikrofon birlikte. Video cihazından çıkmaz.", btn: "Ekran kaydını başlat", ghost: { href: "/mikrofon-testi/", label: "Önce mikrofonu test et" } })}

<h2 id="ses-yok">Kayıtta ses yok: 5 olası sebep</h2>
${table(["Belirti", "Sebep", "Çözüm"], [
  ["Video tamamen sessiz", "Paylaşırken ses seçeneği kapalı kaldı", "Tarayıcıda \"Sesi de paylaş\" anahtarını aç; Ekran Alıntısı Aracı'nda hoparlör simgesini aç"],
  ["Sadece benim sesim var, videonun sesi yok", "Mac yerleşik kaydı ya da sistem sesi kapalı", "Sekme kaydı seç ve sekme sesini paylaş"],
  ["Benim sesim yok", "Mikrofon izni kapalı ya da yanlış mikrofon seçili", "<a href=\"/mikrofon-testi/\">Mikrofon testi</a> ile kontrol et, Windows'ta Gizlilik &gt; Mikrofon iznine bak"],
  ["Ses var ama çok kısık", "Mikrofon uzak ya da giriş seviyesi düşük", "Ses ayarlarında giriş seviyesini yükselt, mikrofona yaklaş"],
  ["Ses yankılı, çift duyuluyor", "Hoparlörden çıkan ses mikrofona geri giriyor", "Kulaklık tak; sistem sesini zaten kaydediyorsan hoparlörü kıs"],
])}
<p>Mikrofonun hiç ses almıyorsa sorun ekran kaydında değildir. Adım adım çözüm için <a href="/rehber/mikrofon-calismiyor-ne-yapmali/">mikrofon çalışmıyor</a> rehberine bak.</p>
${ad({ id: "egitim-youtube" })}

<h2 id="ipuclari">Düzgün bir kayıt için 6 küçük ayar</h2>
<ul>
<li><strong>Bildirimleri kapat.</strong> Windows'ta Rahatsız Etmeyin, Mac'te Odak modu. Kayıt ortasında WhatsApp mesajı çıkması en sık görülen kaza.</li>
<li><strong>Sadece gerekeni kaydet.</strong> Tek bir sekmeyi kaydetmek hem dosyayı küçültür hem de diğer sekmelerdeki kişisel bilgilerin görünmesini engeller.</li>
<li><strong>Ekran ölçeğini büyüt.</strong> Video küçük ekranda izlenecekse tarayıcıda <kbd>Ctrl</kbd> + <kbd>+</kbd> ile yazıları büyüt.</li>
<li><strong>Anlatım için kulaklıklı mikrofon kullan.</strong> Laptop'un dahili mikrofonu klavye ve fan sesini de alır.</li>
<li><strong>Uzun kayıtta disk alanına bak.</strong> Bir saatlik yüksek çözünürlüklü kayıt birkaç GB tutabilir. Dosya boyutunu <a href="/mb-gb-cevirme/">MB GB çevirme</a> ile kıyaslayabilirsin.</li>
<li><strong>Önce 10 saniyelik deneme yap.</strong> Ses geliyor mu, doğru pencere mi kaydediliyor, oynat ve dinle. Bir saatlik kaydı sessiz bulmaktan iyidir.</li>
</ul>

<h2 id="sonra">Kayıt bittikten sonra</h2>
<p>Tarayıcıda alınan kayıtlar tarayıcıya göre WebM ya da MP4 olur. WhatsApp ve çoğu platform MP4'ü sorunsuz açar; WebM dosyası açılmıyorsa VLC gibi bir oynatıcı kullan ya da kaydı Chrome'da MP4 seçeneğiyle tekrar al. Videoyu YouTube'a yükleyip \"Liste dışı\" yaparsan sadece linki olan kişiler izleyebilir; büyük dosyaları e-postayla göndermenin en kolay yolu bu.</p>
<p>Ekran kaydıyla ders ya da eğitim videosu çekmeye başladıysan bir sonraki adım kanal kurmak. <a href="/rehber/youtube-kanali-acma/">YouTube kanalı açma</a> rehberinde ayarları, ölçüleri ve para kazanma şartlarını sırayla yazdım.</p>
`,
  faq: [
    { q: "Windows 11'de ekran kaydı kısayolu nedir?", a: "Win + Shift + R kısayolu Ekran Alıntısı Aracı'nın video kaydını açar. Alanı seçip Başlat'a basarsın. Xbox Game Bar için Win + Alt + R kısayolu da Windows 11'de çalışır, ancak yalnızca aktif pencereyi kaydeder." },
    { q: "Program indirmeden sesli ekran kaydı nasıl alınır?", a: "Chrome, Edge ya da Firefox'ta online ekran kaydı aracını aç, sistem sesi ve mikrofon seçeneklerini işaretle, Kaydı başlat'a bas. Paylaşım penceresinde sekmeyi ya da ekranı seçerken \"Sesi de paylaş\" anahtarını açman gerekir." },
    { q: "Xbox Game Bar neden masaüstünü kaydetmiyor?", a: "Game Bar uygulama penceresi kaydetmek için tasarlanmıştır; masaüstünü ve Dosya Gezgini'ni kaydetmez. Tüm ekranı kaydetmek için Windows 11'de Ekran Alıntısı Aracı'nı ya da tarayıcı tabanlı bir ekran kaydı aracını kullan." },
    { q: "Mac'te ekran kaydına bilgisayarın sesi neden gelmiyor?", a: "macOS'un yerleşik ekran kaydı yalnızca mikrofonu kaydeder, sistem sesini almaz. Bir sekmenin sesini kaydetmek için Chrome'da tarayıcı tabanlı ekran kaydını kullanıp sekme sesini paylaşabilirsin." },
    { q: "Ekran kaydı nereye kaydediliyor?", a: "Xbox Game Bar kayıtları Videolar > Yakalamalar klasörüne, Mac kayıtları varsayılan olarak masaüstüne düşer. Ekran Alıntısı Aracı'nda kaydı önizleme penceresinden istediğin klasöre kaydedersin. Tarayıcı kayıtları İndirilenler klasörüne iner." },
    { q: "Ekran kaydı süre sınırı var mı?", a: "Windows ve Mac'in yerleşik araçlarında pratikte süre sınırını disk alanı belirler. Tarayıcı tabanlı kayıtta da sınır yoktur, ancak çok uzun kayıtlar bilgisayarın belleğini doldurabilir; bir saatten uzun kayıtları parçalara bölmek daha güvenlidir." },
  ],
  howto: {
    name: "Bilgisayarda sesli ekran kaydı nasıl alınır?",
    time: "PT3M",
    tools: ["Windows 11 Ekran Alıntısı Aracı, macOS ya da Chrome/Edge/Firefox"],
    steps: [
      { n: "Kayıt yolunu seç", t: "Windows 11'de Win+Shift+R, Windows 10'da Win+Alt+R, Mac'te Cmd+Shift+5 ya da tarayıcıdan online ekran kaydı.", anchor: "hangi-yol" },
      { n: "Kaydedilecek alanı seç", t: "Alanı fareyle çiz ya da paylaşım penceresinde sekme, pencere veya tüm ekranı seç.", anchor: "windows-11" },
      { n: "Sesi aç", t: "Anlatım için mikrofonu, bilgisayardan gelen ses için sistem sesini ya da \"Sesi de paylaş\" seçeneğini aç.", anchor: "tarayicidan" },
      { n: "Kaydı başlat ve durdur", t: "Başlat'a bas, işin bitince durdur düğmesine ya da aynı kısayola bas.", anchor: "windows-10" },
      { n: "Dosyayı kaydet ve kontrol et", t: "Videoyu kaydet ya da indir, açıp sesin geldiğini kontrol et.", anchor: "ses-yok" },
    ],
  },
  related: ["mikrofon-calismiyor-ne-yapmali", "youtube-kanali-acma", "yapay-zeka-ile-video-yapma"],
  linkFrom: ["youtube-kanali-acma"],
  sideTool: { href: "/ekran-kaydi/", name: "Ekran kaydı", desc: "Programsız, sesli, filigransız", icon: "●" },
  adSide: "egitim-otomasyon",
  adCtx: "video",
};
