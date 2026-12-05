import { cta, ad, note, steps, table } from "../lib.mjs";

export default {
  order: 22,
  slug: "sesli-yazma-nasil-yapilir",
  cat: "teknik",
  keyword: "sesli yazma nasıl yapılır",
  secondary: ["telefonda sesli yazma", "bilgisayarda sesle yazma", "iphone dikte açma", "gboard sesle yazma türkçe", "windows sesli yazma win+h", "google dokümanlar sesle yazma"],
  title: "Sesli Yazma Nasıl Yapılır? Telefonda ve Bilgisayarda Türkçe",
  desc: "Sesli yazma nasıl açılır: Android Gboard, iPhone dikte, Windows Win+H, Mac ve Google Dokümanlar. Türkçe noktalama komutları ve doğru sonuç için ipuçları.",
  h1: "Sesli yazma nasıl yapılır? Telefonda ve bilgisayarda Türkçe dikte",
  crumb: "Sesli yazma",
  cardText: "Android, iPhone, Windows, Mac ve tarayıcıda sesle yazmayı aç; noktalamayı sesle ekle.",
  lead: "Uzun bir mesajı, toplantı notunu ya da bir yazının ilk taslağını yazmak yerine söylemek çok daha hızlı. Neredeyse her cihazda sesle yazma zaten var, sadece nerede olduğunu bilmek gerekiyor. Türkçede noktalama gibi küçük tuzakları da anlatıyorum.",
  short: `<p>Android'de Gboard klavyedeki <strong>mikrofon</strong> simgesine, iPhone'da klavyedeki mikrofona dokunup konuş. Windows'ta herhangi bir metin kutusundayken <kbd>Win</kbd> + <kbd>H</kbd>, Mac'te Sistem Ayarları &gt; Klavye &gt; Dikte. Hiçbir şey kurmadan tarayıcıda denemek için <a href="/sesi-yaziya-cevirme/">sesi yazıya çevirme</a> aracını aç; \"virgül\", \"nokta\", \"yeni satır\" diyerek noktalamayı da sesle eklersin.</p>`,
  body: `
<h2 id="ozet">Hangi cihazda nasıl açılır?</h2>
${table(["Cihaz", "Nasıl açılır", "Türkçe", "İnternet"], [
  ["Android (Gboard)", "Klavyede mikrofon simgesi", "Var", "Gerekmeyebilir (çevrimdışı paket)"],
  ["iPhone, iPad", "Klavyede mikrofon simgesi", "Var", "Cihaza göre değişir"],
  ["Windows 10/11", "<kbd>Win</kbd> + <kbd>H</kbd>", "Var", "Gerekir"],
  ["Mac", "Dikte kısayolu (mikrofon tuşu ya da Fn iki kez)", "Var", "Modele göre"],
  ["Google Dokümanlar", "Araçlar &gt; Sesle yazma (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd>)", "Var", "Gerekir, yalnız Chrome"],
  ["Tarayıcı (bu site)", "<a href=\"/sesi-yaziya-cevirme/\">Sesi yazıya çevirme</a>", "Var", "Gerekir (Chrome, Edge)"],
])}

<h2 id="android">Android telefonda sesli yazma (Gboard)</h2>
${steps([
  { t: "Mesaj yazacağın kutuya dokun.", d: "WhatsApp, Notlar, e-posta, fark etmez." },
  { t: "Klavyedeki mikrofon simgesine dokun.", d: "Gboard'da sağ üstte durur. Samsung klavyesinde mikrofon bazen virgül tuşuna uzun basınca ya da araç çubuğunda çıkar." },
  { t: "Konuş.", d: "Söylediklerin anında yazıya döner. Durdurmak için mikrofona tekrar dokun." },
])}
<p>Dil yanlış algılanıyorsa Gboard ayarlarında <strong>Sesle yazma</strong> bölümüne gir, dil listesinde Türkçe olsun. Aynı bölümden çevrimdışı tanıma için Türkçe dil paketini indirirsen internet yokken de çalışır. Klavyende mikrofon hiç yoksa Ayarlar &gt; Uygulamalar &gt; Gboard &gt; İzinler'den mikrofon iznini aç.</p>

<h2 id="iphone">iPhone'da dikte</h2>
${steps([
  { t: "Ayarlar &gt; Genel &gt; Klavye.", d: "\"Dikteyi Etkinleştir\" anahtarını aç." },
  { t: "Türkçe klavye ekli olsun.", d: "Dikte, o an seçili klavyenin dilini kullanır. İngilizce klavye açıkken Türkçe konuşursan anlamsız sonuç çıkar. Dünya simgesiyle Türkçe klavyeye geç." },
  { t: "Klavyedeki mikrofona dokun ve konuş.", d: "Konuşurken klavyeyle de düzeltme yapabilirsin. Bitince mikrofona tekrar dokun." },
])}
<p>Yeni iOS sürümleri bazı dillerde noktalamayı kendiliğinden koyuyor. Türkçede sonucu kontrol et; noktalar eksik kalırsa \"nokta\", \"virgül\", \"soru işareti\" diyerek ekleyebilirsin.</p>

<h2 id="windows">Windows'ta sesle yazma: Win + H</h2>
${steps([
  { t: "Yazı yazabileceğin bir alana tıkla.", d: "Word, Not Defteri, tarayıcıdaki bir form, WhatsApp masaüstü." },
  { t: "<kbd>Win</kbd> + <kbd>H</kbd> tuşlarına bas.", d: "Ekranın üstünde küçük bir sesle yazma çubuğu açılır ve dinlemeye başlar." },
  { t: "Konuş, bitince mikrofona tıkla ya da tekrar <kbd>Win</kbd> + <kbd>H</kbd>.", d: "Çubuktaki dişli simgesinden otomatik noktalamayı açabilirsin." },
])}
<p>Windows'un sesle yazması Türkçeyi destekliyor ve hangi dilde dinleyeceğini o an seçili giriş dilinden (görev çubuğundaki TUR/ENG) alıyor. Türkçe yazacaksan giriş dilinin TUR olduğundan emin ol. Tanıma Microsoft'un sunucularında yapıldığı için internet gerekiyor. Mikrofon çubuğu açılıyor ama hiçbir şey yazmıyorsa sorun büyük ihtimalle mikrofondadır: <a href="/rehber/mikrofon-calismiyor-ne-yapmali/">mikrofon çalışmıyor</a> rehberindeki izin adımlarına bak.</p>

<h2 id="mac">Mac'te dikte</h2>
<p>Sistem Ayarları &gt; Klavye bölümünde <strong>Dikte</strong>'yi aç, dil listesine Türkçe ekle. Sonra yazı alanındayken kısayolu kullan: yeni Mac'lerde klavyenin üst sırasındaki mikrofon tuşu, eskilerde <kbd>Fn</kbd> tuşuna iki kez basmak. Menü çubuğundaki dil simgesinden Türkçe ile İngilizce arasında geçebilirsin.</p>

<h2 id="google-docs">Google Dokümanlar'da sesle yazma</h2>
<p>Uzun metinler için en rahat seçeneklerden biri. Chrome'da bir Google Dokümanı aç, Araçlar &gt; Sesle yazma'ya tıkla (ya da <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>). Açılan mikrofon kutusunun üstünden dili Türkçe seç, mikrofona tıkla ve konuş. Yalnızca Chrome'da çalışır.</p>

<h2 id="tarayici">Hiçbir ayar yapmadan: tarayıcıda sesi yazıya çevirme</h2>
<p>Bu sitedeki <a href="/sesi-yaziya-cevirme/">sesi yazıya çevirme</a> aracını, Türkçede noktalamayı sesle koymak zor olduğu için yaptım. Araç bazı kelimeleri komut olarak anlıyor ve işarete çeviriyor:</p>
${table(["Söyle", "Yazılır"], [
  ["virgül", ","],
  ["nokta", "."],
  ["soru işareti", "?"],
  ["ünlem işareti", "!"],
  ["iki nokta", ":"],
  ["yeni satır", "alt satıra geçer"],
  ["yeni paragraf", "boş satır bırakır"],
])}
<p>Örnek: \"merhaba ahmet virgül yarınki toplantı saat üçte nokta yeni satır gelirken raporu getirir misin soru işareti\" dediğinde iki düzgün satır çıkar. Bitince Kopyala ile WhatsApp'a ya da e-postaya yapıştırırsın, ya da TXT olarak indirirsin.</p>
${cta({ href: "/sesi-yaziya-cevirme/", title: "Konuş, Türkçe yazıya dönsün", text: "Sesli noktalama, otomatik büyük harf, kopyala ve TXT indir. Kayıt ve hesap yok. Chrome ve Edge'de çalışır.", btn: "Sesle yazmaya başla", ghost: { href: "/yaziyi-sese-cevirme/", label: "Tersi: yazıyı sese çevir" } })}
${note("<strong>Gizlilik notu.</strong> Telefonların, Windows'un, Google Dokümanlar'ın ve tarayıcıların sesle yazma özellikleri sesi çoğunlukla kendi tanıma sunucularına gönderir. Şifre, TC kimlik numarası, hasta bilgisi gibi gizli şeyleri dikte etme. Bu sitedeki araç sesini kaydetmez; ancak Chrome ve Edge tanıma için sesi Google ya da Microsoft'a iletir.", "warn")}
${ad({ id: "egitim-ai" })}

<h2 id="dogruluk">Daha doğru sonuç için 7 ipucu</h2>
<ol>
<li><strong>Kulaklık mikrofonu kullan.</strong> Telefonu ağzına 15-20 cm mesafede tut; laptop'ta dahili mikrofon yerine kulaklık mikrofonu çok daha temiz sonuç verir.</li>
<li><strong>Cümle cümle konuş.</strong> Çok hızlı ve nefes almadan konuşunca kelimeler birleşiyor. Normal tempoda, cümle sonlarında kısa duraklarla.</li>
<li><strong>Arka plan gürültüsünü kes.</strong> Televizyon ve müzik tanıma kalitesini belirgin şekilde düşürür.</li>
<li><strong>Özel isimleri sonra düzelt.</strong> Şirket, ilaç ve kişi adlarını tanıma sık yanlış yazar; bir kez yazıp sonra düzeltmek dikte etmeye çalışmaktan hızlı.</li>
<li><strong>Sayıları net söyle.</strong> \"İki bin yirmi yedi\" genelde 2027 olarak yazılır; tarih ve tutarları yine de kontrol et.</li>
<li><strong>Taslak için kullan, son okumayı sen yap.</strong> Sesle yazma ilk taslakta zaman kazandırır; gönderilecek metni bir kez gözden geçir.</li>
<li><strong>Yapay zekâyla temizle.</strong> Dağınık bir dikteyi ChatGPT ya da Claude'a yapıştırıp \"anlamını değiştirmeden noktalama ve yazım hatalarını düzelt\" demek, uzun notları dakikalar içinde okunur hale getiriyor.</li>
</ol>

<h2 id="kayit">Hazır bir ses kaydını yazıya dökmek</h2>
<p>Yukarıdaki yöntemlerin hepsi canlı konuşma içindir. Elinde bir ses kaydı (ders, röportaj, toplantı) varsa iki yol var: kaydı oynatırken telefonun ya da bilgisayarın sesle yazmasına dinletmek (kalite düşer ama hızlıdır) ya da ses dosyasını doğrudan yazıya döken yapay zekâ tabanlı bir transkripsiyon hizmeti kullanmak. Kendi sesini önce kaydedip sonra yazıya dökmek istiyorsan <a href="/ses-kaydedici/">ses kaydedici</a> ile kaydı alabilirsin. Uzun kayıtları düzenli olarak yazıya döküp özetlemek gibi işleri yapay zekâya devretmeyi <a href="/egitim/yapay-zeka-egitimi/">yapay zekâ eğitiminde</a> anlatıyorum.</p>
<p>Yazdığın metnin uzunluğunu kontrol etmen gerekiyorsa (ödev, form, sosyal medya) <a href="/kelime-sayaci/">kelime sayacı</a> işini görür.</p>
`,
  faq: [
    { q: "Telefonda sesli yazma nasıl açılır?", a: "Android'de Gboard klavyedeki mikrofon simgesine dokun; çıkmıyorsa Gboard'un mikrofon iznini aç. iPhone'da Ayarlar > Genel > Klavye > Dikteyi Etkinleştir'i aç, sonra klavyedeki mikrofona dokun. Türkçe klavyenin seçili olması gerekir." },
    { q: "Bilgisayarda sesle nasıl yazılır?", a: "Windows'ta bir metin alanına tıklayıp Win + H tuşlarına bas. Mac'te Sistem Ayarları > Klavye > Dikte'yi açıp kısayolu kullan. Tarayıcıda Google Dokümanlar'ın Sesle yazma özelliği ya da online sesi yazıya çevirme aracı da kullanılabilir." },
    { q: "Windows sesli yazma Türkçe destekliyor mu?", a: "Evet. Win + H ile açılan sesle yazma Türkçeyi destekler; dinleme dili o an seçili giriş dilinden alınır. Tanıma bulutta yapıldığı için internet bağlantısı gerekir." },
    { q: "Sesle yazarken nokta ve virgül nasıl konur?", a: "Çoğu sistemde \"nokta\", \"virgül\", \"soru işareti\" demek yeterlidir. Türkçede otomatik noktalama her zaman çalışmadığı için bu komutları kullanmak ya da metni sonra düzeltmek gerekir. Online sesi yazıya çevirme aracı \"yeni satır\" ve \"yeni paragraf\" komutlarını da tanır." },
    { q: "Sesli yazma internetsiz çalışır mı?", a: "Android'de Gboard için Türkçe çevrimdışı dil paketi indirilirse internetsiz çalışabilir. Windows'un Win + H özelliği, Google Dokümanlar ve tarayıcı tabanlı araçlar internet gerektirir." },
    { q: "Ses kaydını yazıya nasıl dökerim?", a: "Canlı dikte araçları ses dosyası kabul etmez. Kaydı oynatıp sesle yazmaya dinletebilir ya da ses dosyasını doğrudan yazıya döken yapay zekâ tabanlı bir transkripsiyon hizmeti kullanabilirsin. Gizli içerikli kayıtlarda hizmetin veri politikasını kontrol et." },
  ],
  howto: {
    name: "Telefonda ve bilgisayarda sesli yazma nasıl yapılır?",
    time: "PT2M",
    tools: ["Mikrofon", "Gboard, iPhone klavyesi, Windows ya da tarayıcı"],
    steps: [
      { n: "Sesle yazmayı aç", t: "Android'de Gboard mikrofonunu, iPhone'da Dikte'yi, Windows'ta Win+H kısayolunu ya da tarayıcıda sesi yazıya çevirme aracını kullan.", anchor: "ozet" },
      { n: "Dili Türkçe yap", t: "Klavye ya da giriş dilinin Türkçe olduğundan emin ol.", anchor: "iphone" },
      { n: "Konuş ve noktalamayı söyle", t: "Normal tempoda konuş; virgül, nokta, yeni satır gibi komutlarla noktalamayı ekle.", anchor: "tarayici" },
      { n: "Metni kontrol et", t: "Özel isimleri, sayıları ve noktalamayı gözden geçirip düzelt.", anchor: "dogruluk" },
    ],
  },
  related: ["mikrofon-calismiyor-ne-yapmali", "chatgpt-ile-cv-hazirlama", "chatgpt-ile-excel-formulu-yazdirma"],
  sideTool: { href: "/sesi-yaziya-cevirme/", name: "Sesi yazıya çevirme", desc: "Türkçe, sesli noktalama", icon: "✎" },
  adSide: "egitim-ai",
  adCtx: "metin",
};
