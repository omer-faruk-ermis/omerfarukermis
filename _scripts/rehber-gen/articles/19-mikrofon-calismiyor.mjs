import { cta, ad, note, steps, table } from "../lib.mjs";

export default {
  order: 19,
  featured: 6,
  slug: "mikrofon-calismiyor-ne-yapmali",
  cat: "teknik",
  keyword: "mikrofon çalışmıyor ne yapmalıyım",
  secondary: ["bilgisayar mikrofonu ses almıyor", "laptop mikrofonu çalışmıyor", "zoom mikrofon çalışmıyor", "discord mikrofon sesi gitmiyor", "kulaklık mikrofonu çalışmıyor", "windows 11 mikrofon izni"],
  title: "Mikrofon Çalışmıyor mu? Windows, Mac, Zoom ve Discord Çözümü",
  desc: "Mikrofon çalışmıyor mu? Sorunun cihazda mı uygulamada mı olduğunu 30 saniyede bul. Windows ve Mac izinleri, Zoom, Discord ve kulaklık için çözüm.",
  h1: "Mikrofon çalışmıyor: Windows, Mac, Zoom ve Discord için adım adım çözüm",
  crumb: "Mikrofon çalışmıyor",
  cardText: "Sorun cihazda mı, izinde mi, uygulamada mı? 30 saniyelik test ve 12 çözüm.",
  lead: "Toplantı başlamak üzere, karşı taraf \"sesin gelmiyor\" diyor. Mikrofon sorunlarının çoğu bozuk donanımdan değil, kapalı bir izinden ya da yanlış seçilmiş bir cihazdan çıkıyor. En hızlı kontrolden en derin ayara doğru gidiyorum.",
  short: `<p>Önce <a href="/mikrofon-testi/">online mikrofon testi</a> ile mikrofonun ses alıp almadığına bak. Test çalışıyorsa sorun uygulamadadır: Zoom, Discord ya da Teams ayarlarında doğru giriş cihazını seç. Test de ses almıyorsa Windows'ta <strong>Ayarlar &gt; Gizlilik ve güvenlik &gt; Mikrofon</strong> izinlerini aç, Ses ayarlarında doğru girişi seç; kulaklıktaki sessiz düğmesini ve kabloyu kontrol et.</p>`,
  body: `
<h2 id="once-test">1. adım: sorun nerede, 30 saniyede bul</h2>
<p>Mikrofon sorununu çözmenin en hızlı yolu onu ikiye bölmek: mikrofon bilgisayara ses veriyor mu, yoksa sadece bir uygulama mı onu duymuyor? Bunun için hiçbir şey kurmana gerek yok.</p>
${steps([
  { t: "<a href=\"/mikrofon-testi/\">Mikrofon testi</a> sayfasını aç.", d: "Mikrofonu test et'e bas, tarayıcı izin sorunca İzin ver de." },
  { t: "Normal sesle birkaç cümle konuş.", d: "Seviye çubuğu ve dalga hareket etmeli. Sayfa sonucu yazar: çalışıyor, kısık, ses gelmiyor ya da patlıyor." },
  { t: "5 saniye kaydet ve dinle.", d: "Sesin cızırtılı, robotik ya da uzaktan geliyor gibiyse kulağınla fark edersin." },
])}
${table(["Test sonucu", "Anlamı", "Bak"], [
  ["Çubuk hareket ediyor, ses net", "Mikrofon sağlam. Sorun uygulamanın ayarında", "<a href=\"#zoom\">Zoom</a>, <a href=\"#discord\">Discord</a>, Teams bölümü"],
  ["Çubuk hareket ediyor ama çok az", "Ses kısık ya da yanlış mikrofon (ör. kamera mikrofonu) seçili", "<a href=\"#windows\">Windows ses ayarları</a>"],
  ["Hiç hareket yok, \"bulunan mikrofon\" var", "Mikrofon algılanıyor ama sessiz: düğme, izin ya da kablo", "<a href=\"#fiziksel\">Fiziksel kontroller</a> ve izinler"],
  ["\"Mikrofon bulunamadı\" ya da izin hatası", "Sistem izni kapalı ya da cihaz hiç tanınmıyor", "<a href=\"#windows\">Windows</a> / <a href=\"#mac\">Mac</a> izinleri, sürücü"],
])}

<h2 id="fiziksel">Fiziksel kontroller: en çok gözden kaçanlar</h2>
<ul>
<li><strong>Kulaklıktaki sessiz düğmesi.</strong> Çoğu oyuncu ve ofis kulaklığında kablonun üstünde ya da mikrofon kolunda bir anahtar var. Bazılarında mikrofon kolu yukarı kalkınca kendiliğinden susar.</li>
<li><strong>Laptop klavyesindeki mikrofon tuşu.</strong> F tuşlarından birinde üstü çizili mikrofon simgesi varsa ona bas. Tuşun ışığı yanıyorsa çoğu modelde mikrofon kapalı demektir.</li>
<li><strong>Tek girişli laptop ve iki fişli kulaklık.</strong> Laptop'ta tek bir 3,5 mm giriş varsa ve kulaklığının iki fişi (yeşil ve pembe) varsa, mikrofon fişi takılmamış olur. Ya kulaklığı tek fişli (4 halkalı) bir modelle değiştir ya da ucuz bir çevirici (splitter) kullan.</li>
<li><strong>USB mikrofon.</strong> Başka bir USB girişine tak. USB çoklayıcı (hub) kullanıyorsan doğrudan bilgisayara bağla.</li>
<li><strong>Bluetooth kulaklık.</strong> Bluetooth kulaklıklar mikrofonu ancak \"eller serbest\" (Hands-Free) modunda kullanır. Windows'ta giriş cihazı olarak \"Kulaklık (… Hands-Free)\" adlı olanı seçmezsen mikrofon çalışmaz. Bu modda müzik kalitesinin düşmesi normal.</li>
</ul>

<h2 id="windows">Windows 10 ve 11'de mikrofon ayarları</h2>
<h3>İzinleri aç</h3>
${steps([
  { t: "Ayarlar'ı aç.", d: "<kbd>Win</kbd> + <kbd>I</kbd>." },
  { t: "Gizlilik ve güvenlik &gt; Mikrofon'a git.", d: "Windows 10'da: Gizlilik &gt; Mikrofon." },
  { t: "Üç anahtarı da aç.", d: "\"Mikrofon erişimi\", \"Uygulamaların mikrofonunuza erişmesine izin verin\" ve sayfanın altındaki \"Masaüstü uygulamalarının mikrofonunuza erişmesine izin verin\". Zoom ve Discord gibi programlar bu son anahtara bağlı; en çok unutulan da o." },
])}
<h3>Doğru girişi seç ve seviyeyi ayarla</h3>
${steps([
  { t: "Ayarlar &gt; Sistem &gt; Ses'e git.", d: "Giriş bölümünde bilgisayarın gördüğü mikrofonlar listelenir." },
  { t: "Kullandığın mikrofonu seç.", d: "Webcam'in de mikrofonu varsa Windows onu seçmiş olabilir. Kulaklığının ya da USB mikrofonunun adını seç." },
  { t: "Cihazın özelliklerine gir.", d: "Giriş ses düzeyini %70-90 arasına çek, \"Testi başlat\" ile konuşup seviyeyi gör." },
])}
<p>Mikrofon listede hiç görünmüyorsa eski ses panelini aç: <kbd>Win</kbd> + <kbd>R</kbd>, <code>mmsys.cpl</code> yaz, Enter. <strong>Kayıt</strong> sekmesinde boş bir yere sağ tıkla, \"Devre dışı aygıtları göster\"i işaretle. Gri görünen mikrofonuna sağ tıklayıp Etkinleştir de. Aynı penceredeki Özellikler &gt; Gelişmiş sekmesinde \"Uygulamaların bu aygıtın özel denetimini almasına izin ver\" kutusunu kaldırmak da bir programın mikrofonu kilitleyip ötekilere vermemesi sorununu çözer.</p>
<h3>Sürücü ve sorun giderici</h3>
<p>Aygıt Yöneticisi'nde (<kbd>Win</kbd> + <kbd>X</kbd> menüsünde) \"Ses girişleri ve çıkışları\" altında mikrofonunda sarı ünlem varsa sürücü sorunu var. Sağ tıkla &gt; Cihazı kaldır, sonra bilgisayarı yeniden başlat; Windows sürücüyü tekrar kurar. Olmazsa laptop üreticisinin destek sayfasından ses (çoğunlukla Realtek) sürücüsünü indir. Windows'un kendi ses kaydı sorun gidericisi de bazen izinleri ve varsayılan cihazı tek seferde düzeltiyor.</p>
${note("<strong>Sorun Windows güncellemesinden sonra mı başladı?</strong> O zaman sorun neredeyse her zaman izinlerde ya da varsayılan cihazdadır. Büyük Windows güncellemeleri bazen mikrofon iznini kapatır ya da varsayılan girişi değiştirir.", "tip")}

<h2 id="mac">Mac'te mikrofon çalışmıyorsa</h2>
${steps([
  { t: "Sistem Ayarları &gt; Gizlilik ve Güvenlik &gt; Mikrofon.", d: "Listede Zoom, Discord, Chrome gibi uygulamanın anahtarını aç. Uygulama listede yoksa bir kez mikrofonu kullanmayı denemesi gerekir; izin penceresi o zaman çıkar." },
  { t: "Sistem Ayarları &gt; Ses &gt; Giriş.", d: "Doğru cihazı seç, giriş seviyesi çubuğunun konuşurken hareket ettiğini gör, giriş ses düzeyini yükselt." },
  { t: "Uygulamayı tamamen kapatıp aç.", d: "İzni verdikten sonra uygulama yeniden başlatılmadan mikrofonu görmez. <kbd>Cmd</kbd> + <kbd>Q</kbd> ile çık." },
])}

<h2 id="tarayici">Tarayıcıda (Meet, web Zoom, online testler)</h2>
<p>Adres çubuğunun solundaki kilit ya da ayar simgesine tıkla, Mikrofon iznini \"İzin ver\" yap ve sayfayı yenile. Chrome'da tüm sitelerin izinleri <code>chrome://settings/content/microphone</code> adresinde; en üstteki listeden doğru mikrofonu seçebilirsin. Bir kez \"Engelle\" dediysen tarayıcı tekrar sormaz; bu yüzden izin penceresini görmüyorsan buradan açman gerekir.</p>
${ad({ id: "egitim-youtube" })}

<h2 id="zoom">Zoom'da mikrofon çalışmıyorsa</h2>
<ul>
<li><strong>Bilgisayar sesine katıl.</strong> Toplantıya girerken \"Bilgisayar Sesine Katıl\" (Join with Computer Audio) dememişsen mikrofon simgesi yerine \"Sese Katıl\" yazar. Ona tıkla.</li>
<li><strong>Doğru mikrofonu seç.</strong> Toplantıda mikrofon simgesinin yanındaki küçük oka tıkla, listeden kulaklığını seç. Aynı yerde \"Hoparlörü ve Mikrofonu Test Et\" seçeneği var.</li>
<li><strong>Toplantı sahibi seni sessize almış olabilir.</strong> Mikrofonu açmaya çalışınca uyarı çıkıyorsa sorun sende değil.</li>
<li><strong>Ses düzeyi kendiliğinden düşüyorsa</strong> Ayarlar &gt; Ses bölümünde \"Mikrofon ses düzeyini otomatik ayarla\" seçeneğini kapatıp seviyeyi elle ver.</li>
</ul>

<h2 id="discord">Discord'da sesin gitmiyorsa</h2>
<ul>
<li><strong>Giriş cihazı.</strong> Kullanıcı Ayarları &gt; Ses ve Görüntü bölümünde Giriş Cihazı \"Default\" yerine kulaklığının adı olsun.</li>
<li><strong>Giriş hassasiyeti.</strong> \"Ses Etkinliği\" modunda hassasiyet çubuğu çok yüksekse konuşman eşiği geçmez. Otomatik ayarı aç ya da çubuğu sola çek. Konuşurken yeşil ışık yanmalı.</li>
<li><strong>Bas-Konuş açık kalmış olabilir.</strong> Giriş modu Bas-Konuş ise tuşa basmadan sesin gitmez.</li>
<li><strong>Kanalda ya da sunucuda susturulmuşsun.</strong> İsminin yanında kırmızı mikrofon varsa yetkili biri seni susturmuştur.</li>
<li><strong>Son çare.</strong> Ses ve Görüntü sayfasının en altındaki \"Ses Ayarlarını Sıfırla\" çoğu tuhaf sorunu çözüyor.</li>
</ul>
<p>Teams'te de mantık aynı: Ayarlar &gt; Cihazlar bölümünde mikrofonu seç, \"Test araması yap\" ile kendini dinle.</p>
${cta({ href: "/mikrofon-testi/", title: "Mikrofonun gerçekten ses alıyor mu?", text: "Canlı seviye ölçer, ses dalgası, ortam gürültüsü ve 5 saniyelik kayıt. Ses cihazından çıkmaz, kayıt olmak yok.", btn: "Mikrofonu test et", ghost: { href: "/ses-kaydedici/", label: "Ses kaydedici" } })}

<h2 id="kalite">Mikrofon çalışıyor ama ses kötü</h2>
${table(["Sorun", "Muhtemel sebep", "Ne yap"], [
  ["Cızırtı, hışırtı", "Kablo teması, ucuz ses kartı, şarj aletinden parazit", "Kabloyu oynatıp dinle; laptop'u prizden çekip dene"],
  ["Robotik, kesik kesik ses", "İnternet bağlantısı (ses değil, ağ)", "<a href=\"/internet-hiz-testi/\">İnternet hız testi</a> ile ping ve jitter'a bak"],
  ["Uzaktan geliyor gibi", "Dahili laptop mikrofonu ya da yanlış cihaz", "Kulaklık mikrofonunu seç"],
  ["Ses patlıyor", "Giriş seviyesi çok yüksek", "Seviyeyi %60-70'e indir, mikrofonu ağzın hizasından biraz yana al"],
  ["Karşı taraf kendi sesini yankı olarak duyuyor", "Hoparlörden çıkan ses mikrofona giriyor", "Kulaklık kullan"],
])}
<p>Görüşmede ses kesiliyorsa ve mikrofon testi temizse büyük ihtimalle bağlantıdır. Hangi değerlerin sorun çıkardığını <a href="/rehber/internet-hizi-kac-olmali/">internet hızı kaç olmalı</a> rehberinde tablo halinde yazdım.</p>
`,
  faq: [
    { q: "Mikrofonum neden çalışmıyor?", a: "En sık sebepler: Windows ya da Mac'te mikrofon izninin kapalı olması, yanlış giriş cihazının seçilmesi, kulaklıktaki ya da klavyedeki sessiz düğmesi ve uygulamanın kendi ayarında başka bir mikrofonun seçili olması. Donanım arızası daha az görülür." },
    { q: "Mikrofonun çalışıp çalışmadığını nasıl anlarım?", a: "Online mikrofon testi sayfasında Mikrofonu test et'e basıp izin ver ve konuş. Seviye çubuğu hareket ediyorsa mikrofon ses alıyordur. 5 saniyelik kayıt alıp dinlersen kaliteyi de duyarsın." },
    { q: "Windows 11'de mikrofon izni nereden açılır?", a: "Ayarlar > Gizlilik ve güvenlik > Mikrofon yolunu izle. Mikrofon erişimi, uygulamaların erişimi ve masaüstü uygulamalarının erişimi anahtarlarının üçü de açık olmalı. Zoom ve Discord masaüstü uygulaması sayılır." },
    { q: "Kulaklığımın mikrofonu laptopta neden çalışmıyor?", a: "Laptop'ta tek 3,5 mm giriş varsa iki fişli (yeşil ve pembe) kulaklığın mikrofonu bağlanmaz; tek fişli kulaklık ya da çevirici gerekir. Bluetooth kulaklıklarda ise giriş cihazı olarak Hands-Free modu seçilmelidir." },
    { q: "Discord'da mikrofonum neden ses vermiyor?", a: "Ses ve Görüntü ayarlarında giriş cihazını kontrol et, giriş hassasiyetini otomatik yap ya da düşür, giriş modunun Bas-Konuş olmadığından emin ol. Sorun sürerse sayfanın altındaki Ses Ayarlarını Sıfırla seçeneğini kullan." },
    { q: "Zoom mikrofonu algılamıyorsa ne yapmalıyım?", a: "Toplantıda Bilgisayar Sesine Katıl'a tıkla, mikrofon simgesinin yanındaki oktan doğru cihazı seç. Windows'ta masaüstü uygulamalarının mikrofon iznini, Mac'te Gizlilik ve Güvenlik > Mikrofon altında Zoom iznini aç ve Zoom'u yeniden başlat." },
  ],
  howto: {
    name: "Çalışmayan mikrofon nasıl düzeltilir?",
    time: "PT10M",
    tools: ["Online mikrofon testi", "Windows Ayarlar ya da macOS Sistem Ayarları"],
    steps: [
      { n: "Mikrofonu test et", t: "Online mikrofon testiyle mikrofonun ses alıp almadığını kontrol et.", anchor: "once-test" },
      { n: "Fiziksel kontrolleri yap", t: "Kulaklıktaki sessiz düğmesini, klavyedeki mikrofon tuşunu, kabloyu ve Bluetooth modunu kontrol et.", anchor: "fiziksel" },
      { n: "Sistem izinlerini aç", t: "Windows'ta Gizlilik ve güvenlik > Mikrofon, Mac'te Gizlilik ve Güvenlik > Mikrofon altındaki izinleri aç.", anchor: "windows" },
      { n: "Doğru giriş cihazını seç", t: "Ses ayarlarında kullandığın mikrofonu seç ve giriş seviyesini yükselt.", anchor: "windows" },
      { n: "Uygulama ayarını düzelt", t: "Zoom, Discord ya da Teams'in ses ayarlarında aynı mikrofonu seç ve test et.", anchor: "zoom" },
    ],
  },
  related: ["laptop-kamerasi-calismiyor", "bilgisayarda-ekran-kaydi-nasil-alinir", "internet-hizi-kac-olmali"],
  sideTool: { href: "/mikrofon-testi/", name: "Mikrofon testi", desc: "Seviye ölçer + 5 sn kayıt", icon: "◉" },
  adSide: "egitim-ai",
  adCtx: "video",
};
