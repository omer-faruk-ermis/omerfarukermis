import { cta, ad, note, steps, table } from "../lib.mjs";

export default {
  order: 35,
  slug: "klavye-tuslari-calismiyor",
  cat: "teknik",
  keyword: "klavye tuşları çalışmıyor",
  secondary: ["laptop klavyesi çalışmıyor", "klavye harf yazmıyor", "klavye yanlış harf yazıyor", "klavye ğ ş ı yazmıyor", "fn tuşu çalışmıyor", "mac klavye çalışmıyor", "windows 11 klavye sorunu"],
  title: "Klavye Tuşları Çalışmıyor mu? Windows, Mac ve Laptop Çözümü",
  desc: "Klavye tuşları çalışmıyor ya da yanlış harf mi yazıyor? Önce hangi tuşun bozuk olduğunu test et. Windows, Mac ve laptop için dil, Fn ve sürücü çözümü.",
  h1: "Klavye tuşları çalışmıyor: Windows, Mac ve laptop için adım adım çözüm",
  crumb: "Klavye tuşları çalışmıyor",
  cardText: "Bazı tuşlar mı, bütün klavye mi? Yanlış harf, ğ ş ı sorunu, Fn kilidi ve sürücü: test et, sonra çöz.",
  lead: "Bir tuş basmıyor, \"ş\" yerine \";\" çıkıyor ya da laptop klavyesi tamamen susmuş. Klavye sorunlarının büyük kısmı bozuk donanımdan değil, bir ayardan, bir kısayoldan ya da yanlış dil düzeninden çıkıyor. Önce sorunu teşhis ediyoruz, sonra en kolay çözümden en derine iniyoruz.",
  short: `<p>Önce <a href="/klavye-testi/">online klavye testi</a> ile hangi tuşların sinyal gönderdiğine bak. Test tuşu görüyorsa sorun ayardadır: Windows'ta dil düzeninin <strong>Türkçe Q</strong> olduğunu kontrol et (<kbd>Win</kbd> + <kbd>Boşluk</kbd> ile değişir), Filtre Tuşları'nı kapat, Num Lock ve Fn kilidine bak. Test tuşu hiç görmüyorsa kabloyu ya da pili kontrol et, Aygıt Yöneticisi'nden klavye sürücüsünü kaldırıp yeniden başlat; laptop'ta sıvı ya da toz şüphesi varsa servise git.</p>`,
  body: `
<h2 id="teshis">1. adım: sorun ayarda mı, donanımda mı?</h2>
<p>Klavye bir tuşa bastığında bilgisayara bir kod gönderir; ekrana hangi harfin yazılacağına ise işletim sistemi, seçili dil düzenine bakarak karar verir. Bu yüzden ilk soru şu: tuş kod gönderiyor mu?</p>
${steps([
  { t: "<a href=\"/klavye-testi/\">Klavye testi</a> sayfasını aç.", d: "Türkçe Q düzeninde bir klavye ekrana çizilir, kurulum gerekmez." },
  { t: "Sorunlu tuşlara tek tek bas.", d: "Basılan tuş ekranda yanar; altında tarayıcının gördüğü <code>key</code> ve <code>code</code> değeri yazar." },
  { t: "Aynı anda birkaç tuşa bas.", d: "Oyunda ya da kısayolda sorun varsa birlikte basılan tuşların hepsi yanmalı. Yanmayan varsa bu ghosting'dir, ayar değil klavyenin sınırıdır." },
])}
${table(["Test sonucu", "Anlamı", "Bak"], [
  ["Tuş yanıyor ama başka harf yazıyor", "Donanım sağlam, dil düzeni yanlış", "<a href=\"#yanlis-harf\">Yanlış harf ve ğ ş ı</a>"],
  ["Tuş hiç yanmıyor", "Sinyal yok: kir, sıvı, kablo ya da sürücü", "<a href=\"#fiziksel\">Fiziksel kontroller</a>, <a href=\"#windows\">sürücü</a>"],
  ["Tuş bir basışta iki kez yanıyor", "Çift basma (chatter), yıpranmış anahtar", "<a href=\"#fiziksel\">Temizlik</a> ya da anahtar değişimi"],
  ["Hiçbir tuş yanmıyor", "Klavye bağlı değil ya da tümüyle devre dışı", "<a href=\"#fiziksel\">Bağlantı</a>, <a href=\"#laptop\">laptop</a>"],
  ["Test çalışıyor ama bir programda çalışmıyor", "Programın kendi kısayolu ya da kilidi", "Programın klavye ayarları"],
])}
${note("<strong>Fn tuşu testte görünmez.</strong> Çoğu laptop'ta Fn tuşu klavyenin kendi devresinde işlenir ve bilgisayara ayrı bir kod göndermez. Fn testte yanmıyorsa bozuk olduğu anlamına gelmez; Fn + F tuşlarıyla ses ya da parlaklığın değişip değişmediğine bak.", "tip")}

<h2 id="yanlis-harf">Yanlış harf yazıyor, ğ ş ı ç çıkmıyor</h2>
<p>\"ş\" yerine \";\", \"ı\" yerine \"i\", \"ç\" yerine \".\" çıkıyorsa Windows klavyeyi İngilizce (ABD) düzeninde okuyor demektir. Bu en sık karşılaşılan klavye sorunu ve en kolay çözüleni.</p>
${steps([
  { t: "Görev çubuğunun sağındaki dil kısaltmasına bak.", d: "TUR yerine ENG yazıyorsa tıkla ve Türkçe Q'yu seç. Kısayol: <kbd>Win</kbd> + <kbd>Boşluk</kbd>. Bazen yanlışlıkla <kbd>Alt</kbd> + <kbd>Shift</kbd> basınca da düzen değişir." },
  { t: "Kalıcı yapmak için Ayarlar &gt; Zaman ve dil &gt; Dil ve bölge'ye git.", d: "Türkçe'nin yanındaki üç noktaya tıkla, Dil seçenekleri &gt; Klavyeler bölümünde \"Türkçe Q\" olsun. Kullanmadığın İngilizce ya da Türkçe F düzenini kaldır." },
  { t: "Türkçe F ile Türkçe Q'yu karıştırma.", d: "Tuşların üstünde F, G, Ğ, I diye başlayan bir sıra varsa klavyen F klavyedir, düzen olarak Türkçe F seçilmeli. Q klavyede F düzeni seçilirse harflerin hepsi karışır." },
])}
<p>Mac'te aynı ayar <strong>Sistem Ayarları &gt; Klavye &gt; Metin Girişi &gt; Düzenle</strong> altında. Listede \"Türkçe Q\" olmalı; \"Türkçe Q - PC\" seçeneği Windows klavyesi bağlıyken tuşların yerini Windows'takine uydurur. Düzenler arasında geçiş <kbd>Ctrl</kbd> + <kbd>Boşluk</kbd> ya da Globe (🌐) tuşuyla olur.</p>

<h2 id="windows">Windows 10 ve 11'de klavye çalışmıyorsa</h2>
<h3>Erişilebilirlik ayarlarını kapat</h3>
<p><strong>Filtre Tuşları</strong> açıkken kısa basışlar yok sayılır; klavye \"bazen yazıyor bazen yazmıyor\" gibi davranır. Sağ <kbd>Shift</kbd> tuşuna 8 saniye basılı tutmak bu özelliği yanlışlıkla açabilir. Ayarlar &gt; Erişilebilirlik &gt; Klavye bölümünde Filtre Tuşları, Yapışkan Tuşlar ve Geçiş Tuşları'nı kapat.</p>
<h3>Sürücüyü yeniden kur</h3>
${steps([
  { t: "<kbd>Win</kbd> + <kbd>X</kbd> menüsünden Aygıt Yöneticisi'ni aç.", d: "Klavye hiç çalışmıyorsa fareyle Başlat'a sağ tıkla." },
  { t: "Klavyeler bölümünü genişlet.", d: "Sarı ünlem işareti varsa sürücü sorunu var demektir." },
  { t: "Klavyeye sağ tıkla &gt; Cihazı kaldır, sonra bilgisayarı yeniden başlat.", d: "Windows açılışta sürücüyü kendisi kurar. Laptop'ta bu işe yaramazsa üreticinin destek sayfasından yonga seti (chipset) ve klavye sürücüsünü indir." },
])}
<h3>Hızlı başlatmayı kapat</h3>
<p>Bilgisayar kapatıp açınca klavye çalışmıyor ama yeniden başlatınca çalışıyorsa sebep Hızlı Başlatma olabilir. Denetim Masası &gt; Güç Seçenekleri &gt; Güç düğmelerinin yapacaklarını seçin &gt; Şu anda kullanılamayan ayarları değiştirin yolunda \"Hızlı başlatmayı aç\" kutusunu kaldır.</p>
<p>Klavye tamamen çalışmıyor ve şifre girmen gerekiyorsa Windows giriş ekranındaki erişilebilirlik simgesinden <strong>Ekran klavyesi</strong>ni açabilirsin. Masaüstünde de <kbd>Win</kbd> + <kbd>Ctrl</kbd> + <kbd>O</kbd> ya da Başlat'a \"osk\" yazarak açılır.</p>
${ad({ id: "egitim-ai" })}

<h2 id="laptop">Laptop klavyesi çalışmıyorsa</h2>
<ul>
<li><strong>Num Lock ve sayı tuşları.</strong> Sayısal tuş takımı olmayan küçük laptop'larda Num Lock açıkken U, I, O, J, K, L gibi harfler rakam yazar. Num Lock'u kapat (çoğunlukla Fn + Ins ya da Fn + F11).</li>
<li><strong>Fn kilidi.</strong> F1-F12 tuşları ses, parlaklık gibi işlemleri yapıp F5 gibi davranmıyorsa Fn kilidi açıktır. Birçok modelde Fn + Esc ile değişir; bazı modellerde BIOS'ta \"Action Keys Mode\" ayarı vardır.</li>
<li><strong>Klavye kilidi ya da tablet modu.</strong> 2'si 1 arada laptop'larda ekran 360 derece döndüğünde klavye kendiliğinden kapanır. Ekranı normal konuma getir ya da tablet modunu kapat.</li>
<li><strong>Pil ve ısınma.</strong> Şişmiş pil klavyeyi alttan iterek bazı tuşların basmamasına yol açabilir. Klavyenin ortası kabarık görünüyorsa laptop'u kullanmayı bırak ve servise götür.</li>
<li><strong>Harici klavyeyle dene.</strong> USB klavye çalışıyor ve dahili çalışmıyorsa sorun donanımda ya da klavye kablosundadır; sistem sağlam.</li>
</ul>

<h2 id="fiziksel">Fiziksel kontroller: kir, sıvı, kablo ve pil</h2>
<ul>
<li><strong>Kablolu klavye.</strong> Başka bir USB girişine tak, USB çoklayıcı kullanıyorsan doğrudan bilgisayara bağla. Başka bir bilgisayarda dene; orada da çalışmıyorsa klavye bozuktur.</li>
<li><strong>Kablosuz ve Bluetooth klavye.</strong> Pili değiştir, alıcıyı (dongle) bilgisayarın önündeki girişe tak, Bluetooth'ta cihazı kaldırıp yeniden eşleştir. Klavyenin altındaki açma kapama düğmesine bak.</li>
<li><strong>Kir ve kırıntı.</strong> Bilgisayarı kapat, klavyeyi ters çevirip hafifçe silkele; tuş aralarını basınçlı hava ile temizle. Mekanik klavyede tuş başlığını (keycap) sökmek kolaydır.</li>
<li><strong>Sıvı döküldüyse.</strong> Hemen kapat, fişi ve laptop'ta mümkünse pili çıkar, ters çevirip en az 24-48 saat kurumaya bırak. Saç kurutma makinesiyle ısıtma; şekerli sıvılar kurusa da tuşları yapıştırır, temizlik için servise ver.</li>
</ul>

<h2 id="mac">Mac'te klavye çalışmıyorsa</h2>
${steps([
  { t: "Fare Tuşları ve Yavaş Tuşlar'ı kapat.", d: "Sistem Ayarları &gt; Erişilebilirlik &gt; Klavye ve İşaretçi Denetimi bölümleri. Fare Tuşları açıkken sayı tuşları ve bazı harfler imleci hareket ettirir." },
  { t: "Giriş kaynağını kontrol et.", d: "Menü çubuğundaki dil simgesinden Türkçe Q'yu seç." },
  { t: "Bluetooth klavyeyi yeniden eşleştir.", d: "Sistem Ayarları &gt; Bluetooth'ta klavyeyi unut, kapat-aç ve tekrar bağla. Magic Keyboard'u kabloyla bağlamak da eşleşmeyi tazeler." },
  { t: "Mac'i yeniden başlat.", d: "Sorun devam ediyorsa Apple'ın tanılama aracını (açılışta D tuşu; Apple çipli Mac'lerde güç düğmesine basılı tutup seçenekler ekranından) çalıştır." },
])}

<h2 id="ne-zaman-servis">Ne zaman servise gitmeli?</h2>
<p>Klavye testinde tuş hiç yanmıyor, harici klavyede ya da başka bir bilgisayarda da aynı tuş çalışmıyor ve temizlik işe yaramadıysa sorun donanımdadır. Masaüstü klavyede genellikle klavyeyi değiştirmek tamir ettirmekten ucuz. Laptop'ta ise dahili klavye değişimi modele göre değişir; servise giderken klavye testinde çalışmayan tuşların ekran görüntüsünü almak teknisyenin işini hızlandırır.</p>
<p>Diğer donanım sorunları için <a href="/rehber/laptop-kamerasi-calismiyor/">laptop kamerası çalışmıyor</a> ve <a href="/rehber/mikrofon-calismiyor-ne-yapmali/">mikrofon çalışmıyor</a> rehberlerine bak. Ekranında sabit renkli noktalar görüyorsan <a href="/olu-piksel-testi/">ölü piksel testi</a> ile kontrol edebilirsin.</p>
`,
  faq: [
    { q: "Klavye tuşları neden çalışmıyor?", a: "En sık sebepler yanlış dil düzeni, açık kalmış Filtre Tuşları, Num Lock ya da Fn kilidi, sürücü sorunu, kir veya dökülen sıvıdır. Önce bir klavye testiyle tuşun sinyal gönderip göndermediğine bakmak sorunun ayarda mı donanımda mı olduğunu gösterir." },
    { q: "Klavye ğ, ş, ı harflerini yazmıyorsa ne yapmalıyım?", a: "Windows büyük ihtimalle İngilizce düzende. Görev çubuğundaki dil kısaltmasından Türkçe Q'yu seç ya da Win + Boşluk ile geçiş yap. Kalıcı çözüm için Ayarlar > Zaman ve dil > Dil ve bölge altında kullanmadığın düzenleri kaldır." },
    { q: "Laptop klavyesinde harfler rakam yazıyorsa ne yapılır?", a: "Num Lock açıktır. Sayısal tuş takımı olmayan laptop'larda Num Lock açıkken U, I, O, J, K, L gibi harfler rakam yazar. Num Lock'u modeline göre Fn + Ins ya da Fn + F11 ile kapat." },
    { q: "Klavye hiç çalışmıyorsa şifreyi nasıl girerim?", a: "Windows giriş ekranındaki erişilebilirlik simgesinden Ekran klavyesi'ni açıp fareyle yazabilirsin. Masaüstünde Win + Ctrl + O kısayolu ya da Başlat'a osk yazmak da ekran klavyesini açar." },
    { q: "Fn tuşu klavye testinde neden yanmıyor?", a: "Fn tuşu çoğu laptop'ta klavyenin kendi devresinde işlenir ve bilgisayara ayrı bir kod göndermez. Testte görünmemesi bozuk olduğu anlamına gelmez; Fn ile birlikte ses ya da parlaklık tuşlarına basarak çalışıp çalışmadığını kontrol edebilirsin." },
  ],
  howto: {
    name: "Çalışmayan klavye tuşları nasıl düzeltilir?",
    time: "PT10M",
    tools: ["Online klavye testi", "Windows ya da macOS ayarları"],
    steps: [
      { n: "Tuşları test et", t: "Online klavye testinde sorunlu tuşlara basıp sinyal gönderip göndermediklerine bak.", anchor: "teshis" },
      { n: "Dil düzenini kontrol et", t: "Yanlış harf çıkıyorsa Win + Boşluk ile Türkçe Q düzenini seç, kullanmadığın düzenleri kaldır.", anchor: "yanlis-harf" },
      { n: "Erişilebilirlik ve kilitleri kapat", t: "Filtre Tuşları, Num Lock ve Fn kilidini kontrol et.", anchor: "windows" },
      { n: "Sürücüyü yeniden kur", t: "Aygıt Yöneticisi'nde klavyeyi kaldır ve bilgisayarı yeniden başlat.", anchor: "windows" },
      { n: "Fiziksel kontrolleri yap", t: "Kabloyu, pili ve bağlantıyı kontrol et, klavyeyi temizle; çalışmazsa servise götür.", anchor: "fiziksel" },
    ],
  },
  related: ["laptop-kamerasi-calismiyor", "mikrofon-calismiyor-ne-yapmali", "bilgisayarda-ekran-kaydi-nasil-alinir"],
  linkFrom: ["laptop-kamerasi-calismiyor", "mikrofon-calismiyor-ne-yapmali"],
  sideTool: { href: "/klavye-testi/", name: "Klavye testi", desc: "Türkçe Q, ghosting ve keycode", icon: "⌨" },
  adSide: "egitim-otomasyon",
  adCtx: "genel",
  endCta: cta({
    href: "/klavye-testi/",
    title: "Hangi tuşun çalışmadığını 30 saniyede bul",
    text: "Türkçe Q düzeninde ekran klavyesi: bastığın tuş yanar, key ve code değerini gösterir, ghosting ve çift basma uyarısı verir. Kurulum yok, ücretsiz.",
    btn: "Klavye testini aç",
  }),
};
