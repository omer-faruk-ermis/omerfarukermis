import { cta, ad, note, steps, table } from "../lib.mjs";

export default {
  order: 20,
  slug: "laptop-kamerasi-calismiyor",
  cat: "teknik",
  keyword: "laptop kamerası çalışmıyor",
  secondary: ["bilgisayar kamerası açılmıyor", "kamera bulunamadı 0xA00F4244", "windows 11 kamera izni", "webcam görüntü vermiyor", "zoom kamera çalışmıyor", "kamera siyah ekran"],
  title: "Laptop Kamerası Çalışmıyor mu? 9 Adımda Çözüm (Windows, Mac)",
  desc: "Laptop kamerası açılmıyor, siyah ekran veriyor ya da bulunamadı diyorsa: kamera kapağı, F tuşu, Windows ve Mac izinleri, sürücü ve Zoom için çözüm.",
  h1: "Laptop kamerası çalışmıyor: 9 adımda çözüm",
  crumb: "Laptop kamerası çalışmıyor",
  cardText: "Siyah ekran, \"kamera bulunamadı\", başka uygulama kullanıyor: sırayla 9 kontrol.",
  lead: "Kamera sorunlarında ilk iş paniklemeden sırayla gitmek. Çoğu zaman kamera bozuk değildir: üstünde kapağı kapalıdır, bir tuşla kapatılmıştır, iznini Windows almıştır ya da arka planda başka bir program onu tutuyordur. En kolaydan en zora doğru sıraladım.",
  short: `<p>Önce kameranın üstündeki kaydırmalı kapağı ve klavyedeki kamera tuşunu (F tuşlarından biri) kontrol et. Sonra Windows'ta <strong>Ayarlar &gt; Gizlilik ve güvenlik &gt; Kamera</strong> izinlerini aç, kamerayı kullanan diğer programları kapat ve <a href="/kamera-testi/">online kamera testi</a> ile görüntü gelip gelmediğine bak. Test çalışıyorsa sorun Zoom ya da Teams'in kendi kamera ayarındadır.</p>`,
  body: `
<h2 id="belirti">Belirtine göre nereden başlamalısın?</h2>
${table(["Ne görüyorsun?", "En olası sebep", "Adım"], [
  ["Simsiyah görüntü, kamera ışığı yanıyor ya da yanmıyor", "Gizlilik kapağı kapalı ya da kamera tuşla kapatılmış", "<a href=\"#kapak\">1-2</a>"],
  ["\"Kamera bulunamadı\", 0xA00F4244 hatası", "İzin kapalı, kamera devre dışı ya da sürücü yok", "<a href=\"#izin\">3</a>, <a href=\"#surucu\">6-7</a>"],
  ["\"Kamera başka bir uygulama tarafından kullanılıyor\"", "Zoom, Teams, tarayıcı sekmesi kamerayı tutuyor", "<a href=\"#baska-uygulama\">4</a>"],
  ["Testte görüntü var, Zoom'da yok", "Uygulamada yanlış kamera seçili", "<a href=\"#uygulama\">8</a>"],
  ["Görüntü var ama karanlık, bulanık, takılıyor", "Işık, lens, düşük fps", "<a href=\"#kalite\">Görüntü kalitesi</a>"],
])}

<h2 id="kapak">1. Gizlilik kapağı ve kamera tuşu</h2>
<p>Lenovo, HP, Dell ve Asus'un birçok modelinde kameranın üstünde küçük bir sürgü var. Kapalıyken lensin önünde kırmızı ya da çizgili bir yüzey görürsün; görüntü tamamen siyah olur ama kamera \"çalışıyor\" görünür. Sürgüyü yana çek.</p>
<p>Bazı laptoplarda ise kamera bir tuşla elektriksel olarak kapatılıyor. F tuşları sırasında üstü çizili kamera simgesi ara; bazen <kbd>Fn</kbd> ile birlikte basmak gerekir. Bazı modellerde bu düğme klavyenin değil, gövdenin yan tarafında oluyor. Tuş kapalıyken Windows kamerayı hiç görmeyebilir; bu da \"kamera bulunamadı\" hatası olarak çıkar.</p>

<h2 id="test">2. Kamerayı uygulamadan bağımsız test et</h2>
<p>Zoom'da ya da Teams'te denemek yanıltıcı olabilir, çünkü sorun uygulamanın kendisinde olabilir. Tarayıcıda <a href="/kamera-testi/">kamera testi</a> sayfasını aç, Kamerayı test et'e bas ve izin ver. Görüntü geliyorsa kamera ve sürücü sağlam demektir; doğrudan <a href="#uygulama">8. adıma</a> geç. Sayfa ayrıca kameranın gerçek çözünürlüğünü ve saniyedeki kare sayısını ölçüyor; görüntü takılıyorsa sebebini burada görürsün.</p>
${cta({ href: "/kamera-testi/", title: "Kameran çalışıyor mu, kaç fps veriyor?", text: "Canlı görüntü, gerçek çözünürlük ve ölçülen kare hızı. Birden fazla kameran varsa listeden seçip karşılaştır. Görüntü cihazından çıkmaz.", btn: "Kamerayı test et", ghost: { href: "/mikrofon-testi/", label: "Mikrofonu da test et" } })}

<h2 id="izin">3. Windows ve Mac kamera izinleri</h2>
<h3>Windows 10 ve 11</h3>
${steps([
  { t: "Ayarlar &gt; Gizlilik ve güvenlik &gt; Kamera.", d: "Windows 10'da Ayarlar &gt; Gizlilik &gt; Kamera." },
  { t: "\"Kamera erişimi\" anahtarını aç.", d: "Kapalıysa hiçbir uygulama kamerayı göremez." },
  { t: "\"Uygulamaların kameranıza erişmesine izin verin\" anahtarını aç.", d: "Altındaki listede Kamera uygulaması ve kullandığın uygulamalar açık olsun." },
  { t: "\"Masaüstü uygulamalarının kameranıza erişmesine izin verin\" anahtarını aç.", d: "Zoom, Discord, OBS, Chrome bu gruptadır. En çok unutulan anahtar bu." },
])}
<p>Windows 11'de ayrıca <strong>Ayarlar &gt; Bluetooth ve cihazlar &gt; Kameralar</strong> sayfası var. Kamera burada \"Devre dışı\" görünüyorsa üzerine tıklayıp etkinleştir. Aynı sayfada parlaklık ve kontrast ayarları da bulunuyor.</p>
<h3>Mac</h3>
<p>Sistem Ayarları &gt; Gizlilik ve Güvenlik &gt; Kamera bölümünde kullandığın uygulamanın anahtarını aç ve uygulamayı <kbd>Cmd</kbd> + <kbd>Q</kbd> ile kapatıp yeniden başlat. Mac'te kamera açıkken yanındaki yeşil ışık yanar; ışık yanıyor ama görüntü gelmiyorsa kamera başka bir uygulamada açıktır.</p>
<h3>Tarayıcı</h3>
<p>Google Meet ya da web üzerinden görüşmede adres çubuğundaki kilit simgesine tıkla, Kamera'yı \"İzin ver\" yap, sayfayı yenile. Bir kez engellediysen tarayıcı tekrar sormaz.</p>

<h2 id="baska-uygulama">4. Kamerayı tutan programı kapat</h2>
<p>Windows'ta dahili kamerayı aynı anda genellikle tek bir uygulama kullanabiliyor. Teams arka planda açık kaldıysa Zoom kamerayı alamaz. Görev çubuğunun sağındaki gizli simgelere bak; Teams, Zoom, Skype, Discord, OBS gibi programlardan çık. Tarayıcıda görüşme sekmesi açık kaldıysa onu da kapat. Emin olamıyorsan bilgisayarı yeniden başlatmak en kesin yol.</p>
${note("<strong>Antivirüs de kamerayı engelleyebilir.</strong> Bazı güvenlik programlarında \"web kamerası koruması\" özelliği var ve tanımadığı uygulamaların kameraya erişmesini sessizce engelliyor. Antivirüsünün gizlilik ayarlarına bak, kullandığın uygulamaya izin ver.", "tip")}

<h2 id="yeniden-baslat">5. Yeniden başlat ve Windows'u güncelle</h2>
<p>Basit gibi görünüyor ama gerçekten çözüyor: kamera sürücüsü bir hataya düşüp takılı kaldıysa yeniden başlatma onu sıfırlar. \"Kapat\" yerine \"Yeniden başlat\" seç; Windows'un hızlı başlatma özelliği yüzünden kapat-aç her zaman tam bir sıfırlama yapmıyor. Ardından Ayarlar &gt; Windows Update'ten bekleyen güncellemeleri ve isteğe bağlı sürücü güncellemelerini yükle.</p>

<h2 id="surucu">6-7. Aygıt Yöneticisi ve sürücü</h2>
${steps([
  { t: "<kbd>Win</kbd> + <kbd>X</kbd> &gt; Aygıt Yöneticisi'ni aç.", d: "\"Kameralar\" ya da \"Görüntüleme aygıtları\" başlığını genişlet." },
  { t: "Kamera listede hiç yoksa donanımı yeniden tara.", d: "Üst menüden Eylem &gt; Donanım değişikliklerini tara. Yine görünmüyorsa kamera tuşla ya da BIOS'ta kapatılmış olabilir ya da donanım arızalıdır." },
  { t: "Simgede aşağı ok varsa kamerayı etkinleştir.", d: "Aşağı ok, cihazın devre dışı olduğunu gösterir. Sağ tık &gt; Cihazı etkinleştir." },
  { t: "Sarı ünlem varsa sürücüyü yeniden kur.", d: "Sağ tık &gt; Cihazı kaldır, ardından bilgisayarı yeniden başlat. Windows sürücüyü yeniden kurar." },
  { t: "Hâlâ çalışmıyorsa üreticinin sürücüsünü kur.", d: "Laptop üreticisinin destek sitesinde model numaranı aratıp kamera sürücüsünü indir." },
])}
<p><strong>0xA00F4244</strong> hata kodu \"bağlı kamera bulunamadı\" anlamına gelir. Bu kodu görüyorsan sırayla tuşu, izinleri ve Aygıt Yöneticisi'ni kontrol et; bu üçü sorunların çok büyük kısmını çözer.</p>
${ad({ id: "egitim-youtube" })}

<h2 id="uygulama">8. Zoom, Teams ve Meet'te doğru kamerayı seç</h2>
<ul>
<li><strong>Zoom:</strong> Toplantıda \"Videoyu Başlat\" düğmesinin yanındaki oka tıkla, kamerayı seç. Ayarlar &gt; Video bölümünde önizleme görünüyorsa sorun çözülmüştür.</li>
<li><strong>Teams:</strong> Ayarlar &gt; Cihazlar &gt; Kamera. Önizleme burada da görünür.</li>
<li><strong>Google Meet:</strong> Toplantıda üç nokta &gt; Ayarlar &gt; Video.</li>
<li><strong>Sanal kamera kurduysan</strong> (OBS Virtual Camera, Snap Camera vb.) uygulama varsayılan olarak onu seçmiş olabilir; listeden gerçek kamerayı seç.</li>
</ul>

<h2 id="harici">9. Harici webcam kullanıyorsan</h2>
<p>Kabloyu doğrudan bilgisayara tak, USB çoklayıcıyı aradan çıkar, farklı bir USB girişi dene. Yüksek çözünürlüklü webcam'ler USB 2.0 girişinde düşük çözünürlüğe ya da düşük kare hızına düşebiliyor; <a href="/kamera-testi/">kamera testi</a> bunu \"640×480\" ya da 15 fps altı bir değerle gösterir. Mümkünse mavi renkli ya da SS işaretli (USB 3) girişe tak.</p>

<h2 id="kalite">Kamera çalışıyor ama görüntü kötü</h2>
${table(["Sorun", "Sebep", "Ne yap"], [
  ["Karanlık ve takılıyor", "Işık az; kamera pozlamayı uzatıp kare hızını düşürüyor", "Yüzüne önden ışık ver, pencereyi arkana değil önüne al"],
  ["Bulanık, sisli", "Lens parmak izi", "Gözlük beziyle lensi sil"],
  ["Yüz çok parlak, arka plan karanlık", "Işık kaynağı arkada", "Ekranın parlaklığını düşür, ışığı önden al"],
  ["Görüntü ters ya da ayna gibi", "Uygulamanın ayna ayarı", "Karşı taraf seni doğru görür; sadece sana ayna gösterilir"],
  ["Görüşmede donuyor ama testte akıcı", "İnternet yükleme hızı düşük", "<a href=\"/internet-hiz-testi/\">İnternet hız testi</a> ile yükleme hızına bak"],
])}
<p>Kamera çalışıyor ama karşı taraf seni duyamıyorsa sırada mikrofon var: <a href="/rehber/mikrofon-calismiyor-ne-yapmali/">mikrofon çalışmıyor</a> rehberi aynı mantıkla ilerliyor.</p>
`,
  faq: [
    { q: "Laptop kamerası neden siyah görüntü veriyor?", a: "En sık sebep kameranın üstündeki gizlilik kapağının kapalı olması ya da kameranın klavyedeki bir F tuşuyla kapatılmasıdır. Bunlar açıksa Windows kamera izinlerini ve kamerayı kullanan başka bir program olup olmadığını kontrol et." },
    { q: "0xA00F4244 hatası nedir?", a: "Windows'un \"bağlı kamera bulunamadı\" hatasıdır. Kamera tuşla kapatılmış, Gizlilik ve güvenlik > Kamera izni kapalı, kamera Aygıt Yöneticisi'nde devre dışı ya da sürücü bozuk olabilir. Bu sırayla kontrol etmek çoğu durumda sorunu çözer." },
    { q: "Kamera başka uygulama tarafından kullanılıyor hatası nasıl düzelir?", a: "Teams, Zoom, Skype, Discord, OBS ve görüşme açık olan tarayıcı sekmelerini kapat. Görev çubuğundaki gizli simgelerde arka planda çalışan programlara bak. Emin değilsen bilgisayarı yeniden başlat." },
    { q: "Kameramın çalışıp çalışmadığını nasıl test ederim?", a: "Online kamera testi sayfasında Kamerayı test et'e basıp izin ver. Görüntü geliyorsa kamera sağlamdır; sayfa ayrıca gerçek çözünürlüğü ve ölçülen kare hızını gösterir. Windows'taki Kamera uygulaması da hızlı bir kontrol sağlar." },
    { q: "Zoom'da kamera neden açılmıyor?", a: "Videoyu Başlat düğmesinin yanındaki oktan doğru kamerayı seç, Windows'ta masaüstü uygulamalarının kamera iznini aç, kamerayı kullanan diğer programları kapat. Mac'te Gizlilik ve Güvenlik > Kamera altında Zoom'a izin verip uygulamayı yeniden başlat." },
    { q: "Laptop kamerası görüntüsü neden bulanık ve karanlık?", a: "Lensin üstündeki parmak izi görüntüyü sisli yapar; az ışıkta kamera kare hızını düşürür ve görüntü takılır. Lensi sil, yüzüne önden ışık ver ve pencereyi arkana almamaya dikkat et." },
  ],
  howto: {
    name: "Çalışmayan laptop kamerası nasıl düzeltilir?",
    time: "PT10M",
    tools: ["Online kamera testi", "Windows Ayarlar ve Aygıt Yöneticisi"],
    steps: [
      { n: "Kapağı ve kamera tuşunu kontrol et", t: "Kameranın üstündeki sürgüyü aç, F tuşlarındaki kamera tuşuna bas.", anchor: "kapak" },
      { n: "Kamerayı test et", t: "Online kamera testiyle görüntünün gelip gelmediğine bak.", anchor: "test" },
      { n: "İzinleri aç", t: "Windows'ta Ayarlar > Gizlilik ve güvenlik > Kamera altındaki üç anahtarı aç.", anchor: "izin" },
      { n: "Kamerayı tutan programları kapat", t: "Teams, Zoom, Discord ve görüşme sekmelerini kapat ya da bilgisayarı yeniden başlat.", anchor: "baska-uygulama" },
      { n: "Sürücüyü kontrol et", t: "Aygıt Yöneticisi'nde kamerayı etkinleştir ya da kaldırıp yeniden başlatarak sürücüyü yeniden kur.", anchor: "surucu" },
      { n: "Uygulamada doğru kamerayı seç", t: "Zoom, Teams ya da Meet'in video ayarlarında doğru kamerayı seç.", anchor: "uygulama" },
    ],
  },
  related: ["mikrofon-calismiyor-ne-yapmali", "internet-hizi-kac-olmali", "bilgisayarda-ekran-kaydi-nasil-alinir"],
  sideTool: { href: "/kamera-testi/", name: "Kamera testi", desc: "Görüntü, çözünürlük ve fps", icon: "◎" },
  adSide: "egitim-otomasyon",
  adCtx: "video",
};
