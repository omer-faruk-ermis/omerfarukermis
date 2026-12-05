import { cta, ad, note, table, sozler } from "../lib.mjs";

const kisa = [
  { tag: "kısa", t: "Az konuşur, çok fotoğraf çeker." },
  { tag: "kısa", t: "Çay demlenirken yazıldı." },
  { tag: "kısa", t: "Ankara · kahve · yarım kalmış kitaplar" },
  { tag: "kısa", t: "Bugün de denedim." },
  { tag: "kısa", t: "Gün batımı koleksiyoncusu." },
  { tag: "kısa", t: "Önce kahve, sonra karar." },
  { tag: "kısa", t: "Yavaş ama yolda." },
  { tag: "kısa", t: "Burada sadece iyi günler var, kötüleri arşivde." },
  { tag: "kısa", t: "Deniz görünce susarım." },
  { tag: "kısa", t: "Kendi hızımda." },
  { tag: "kısa", t: "Kısa boy, uzun hikâye." },
  { tag: "kısa", t: "Fotoğraf benden, hikâye senden." },
  { tag: "kısa", t: "Hafta içi ciddi, hafta sonu kayıp." },
];

const havali = [
  { tag: "havalı", t: "Planım yok, ama sonu iyi bitecek." },
  { tag: "havalı", t: "Sessizim, çünkü işimi yapıyorum." },
  { tag: "havalı", t: "Kimseyle yarışmıyorum, dünkü hâlimi geçmeye çalışıyorum." },
  { tag: "havalı", t: "Kapı açık, ama herkes giremez." },
  { tag: "havalı", t: "Bir kere söylerim, sonra yaparım." },
  { tag: "havalı", t: "Gürültü yapmadan büyüyorum." },
  { tag: "havalı", t: "Fikrim değişebilir, karakterim değişmez." },
  { tag: "havalı", t: "Arkamdan konuşan, önümden geçemedi." },
  { tag: "havalı", t: "Sakin görünüyorsam, kararımı vermişimdir." },
  { tag: "havalı", t: "Ne istediğimi biliyorum, nasıl alacağımı öğreniyorum." },
];

const anlamli = [
  { tag: "anlamlı", t: "İyi insanlar biriktiriyorum, eşya değil." },
  { tag: "anlamlı", t: "Her şeyi bilmiyorum, ama merak etmeyi bırakmadım." },
  { tag: "anlamlı", t: "Bazı günler çiçek, bazı günler toprak. İkisi de büyümek." },
  { tag: "anlamlı", t: "Annemin duası, babamın sabrı, benim inadım." },
  { tag: "anlamlı", t: "Kırıldığım yerden daha sağlam kaynadım." },
  { tag: "anlamlı", t: "Elimde olanla mutlu, olmayanla meşgul değilim." },
  { tag: "anlamlı", t: "Geç kalmadım, sıramı bekliyordum." },
  { tag: "anlamlı", t: "Kalbim kalabalık değil, ama içindekiler yerinde." },
  { tag: "anlamlı", t: "Her yeni sabah bir taslak. Bugün biraz daha düzeltiyorum." },
  { tag: "anlamlı", t: "Bildiğim kadar değil, yaşadığım kadar anlatırım." },
];

const komik = [
  { tag: "komik", t: "Spora başladım. Yarın." },
  { tag: "komik", t: "Fotoğraflarım filtreli, kahkahalarım filtresiz." },
  { tag: "komik", t: "Diyetteyim, ama bu fotoğraftaki tatlı sayılmaz." },
  { tag: "komik", t: "Pazartesi sendromunun kurucu üyesi." },
  { tag: "komik", t: "Annem bu hesabı takip ediyor, ona göre." },
  { tag: "komik", t: "Plan yapmayı seven ama uymayan biri." },
  { tag: "komik", t: "Bio yazmaya çalışırken 20 dakikam gitti." },
  { tag: "komik", t: "Uykum gelmeden yatmam, yatınca da kalkmam." },
  { tag: "komik", t: "Ben çay demlerken herkes meşgul olur." },
  { tag: "komik", t: "Wi-Fi şifresi kadar karmaşığım." },
];

const is = [
  { tag: "iş / marka", t: "El yapımı mum ve sabun · Siparişler DM'den · Türkiye'nin her yerine kargo" },
  { tag: "iş / marka", t: "Kadıköy'de küçük bir fırın · Her sabah 07.00'de taze ekmek · Menü aşağıda" },
  { tag: "iş / marka", t: "Diyetisyen · Online ve yüz yüze görüşme · Randevu için linke dokun" },
  { tag: "iş / marka", t: "Düğün ve nişan fotoğrafçısı · İzmir ve çevresi · 2027 takvimi açıldı" },
  { tag: "iş / marka", t: "Ev yemekleri · Günlük menü hikâyede · Paket servis 11.00-19.00" },
  { tag: "iş / marka", t: "Grafik tasarım · Logo, menü, davetiye · İşlerim öne çıkanlarda" },
  { tag: "iş / marka", t: "İngilizce özel ders · Lise ve YDS · İlk ders ücretsiz tanışma" },
  { tag: "iş / marka", t: "Kuaför · Saç kesimi ve boya · Pazartesi kapalı · Randevu WhatsApp'tan" },
  { tag: "iş / marka", t: "Yazılımcı · Küçük işletmelere panel ve otomasyon · Örnekler linkte" },
  { tag: "iş / marka", t: "İkinci el kitap · Her hafta yeni liste · Fiyatlar gönderi açıklamasında" },
];

const cift = [
  { tag: "çift", t: "İki kişi, bir kahve, bin plan." },
  { tag: "çift", t: "Onunla her yer ev." },
  { tag: "çift", t: "12.06.2021'den beri aynı takımda." },
  { tag: "çift", t: "O konuşur, ben gülerim. Böyle anlaşırız." },
  { tag: "çift", t: "Yarım değiliz, iki tam bir aradayız." },
  { tag: "çift", t: "En sevdiğim fotoğraflar, onun çektikleri." },
  { tag: "çift", t: "Kavga ederiz, yemek söyleriz, barışırız." },
  { tag: "çift", t: "Bir ömürlük yol arkadaşım burada etiketli." },
];

export default {
  order: 30,
  slug: "instagram-bio-sozleri",
  cat: "arac",
  keyword: "instagram bio sözleri",
  secondary: ["instagram biyografi sözleri", "kısa instagram bio", "havalı bio sözleri", "anlamlı instagram bio", "komik bio sözleri", "işletme instagram bio örnekleri", "çift bio sözleri"],
  title: "Instagram Bio Sözleri: 60+ Kısa, Havalı ve Anlamlı Örnek",
  desc: "Instagram bio sözleri: kısa, havalı, anlamlı, komik, işletme ve çift için 60'tan fazla özgün örnek. Kopyala, süslü yazıyla biçimlendir, profiline ekle.",
  h1: "Instagram bio sözleri: 60+ kısa, havalı ve anlamlı örnek",
  crumb: "Instagram bio sözleri",
  cardText: "Kısa, havalı, anlamlı, komik, işletme ve çift: 60'tan fazla bio, süslü yazı ipuçlarıyla.",
  lead: "Profiline giren biri bio'na iki saniye bakar. O iki saniyede kim olduğunu ya da ne sattığını anlaması gerekiyor. Aşağıdaki sözleri bu rehber için yazdım; kopyala, kendine göre değiştir, istersen süslü yazıyla biçimlendir.",
  short: `<p>Instagram bio'su en fazla <strong>150 karakter</strong> olabilir. Kişisel hesapta tek bir kısa cümle (\"Önce kahve, sonra karar.\") yeterli; işletme hesabında ne yaptığını, nerede olduğunu ve nasıl ulaşılacağını yaz (\"Kadıköy'de küçük bir fırın · Her sabah 07.00'de taze ekmek\"). Metni <a href="/instagram-yazi-tipi/">Instagram yazı tipi</a> aracıyla kalın ya da el yazısı yapabilirsin; Türkçe harfler için \"Düz Türkçe\" seçeneği var. Aşağıda 6 kategoride 61 hazır söz var.</p>`,
  body: `
<h2 id="iyi-bio">İyi bir Instagram bio'su neyi anlatır?</h2>
<p>Bio'nun işi tek: profile gelen kişiye \"burada ne var?\" sorusunun cevabını vermek. Kişisel hesapta bu cevap bir his ya da bir tavır olabilir. İşletme hesabında ise somut olmalı: ne satıyorsun, nerede, nasıl sipariş verilir.</p>
${table(["Bio alanı", "Sınır", "Ne yazılır"], [
  ["Ad (isim alanı)", "30 karakter", "Adın ya da \"Ayşe · Pasta Atölyesi\" gibi anahtar kelimeli ad. Aramada bu alan da çıkar"],
  ["Kullanıcı adı", "30 karakter", "Harf, rakam, nokta ve alt çizgi. Türkçe harf ve boşluk olmaz"],
  ["Biyografi", "150 karakter", "Bir cümle ya da üç kısa satır. Satır başı için Enter kullanılabilir"],
  ["Bağlantılar", "En fazla 5 link", "Site, WhatsApp, menü, davetiye ya da çekiliş sayfası"],
])}
<p>150 karakter göründüğünden kısa. Uzun bir metni yazmadan önce <a href="/karakter-sayaci/">karakter sayacı</a> ile say; emoji ve süslü harfler bazen 2 karakter yer kaplar, sınırı beklediğinden önce doldurabilirsin.</p>

<h2 id="kisa">Kısa Instagram bio sözleri</h2>
<p>Tek satır, çoğu 25 karakterin altında. Ad alanı ve profil fotoğrafı zaten seni tanıtıyorsa bio'ya bu kadarı yeter.</p>
${sozler(kisa, "bio")}

<h2 id="havali">Havalı bio sözleri</h2>
<p>Kendinden emin, biraz mesafeli bir tavır. Bunları süslü bir yazı tipiyle (kalın ya da serif) yazınca daha da belirgin dururlar.</p>
${sozler(havali, "bio")}
${ad({ id: "egitim-youtube" })}

<h2 id="anlamli">Anlamlı Instagram bio sözleri</h2>
<p>Ünlü birinden alıntı yerine kendi cümlen daha samimi durur. Aşağıdakiler hazır bir başlangıç; bir kelimesini kendi hayatından bir şeyle değiştirmek bile metni senin yapar.</p>
${sozler(anlamli, "bio")}

<h2 id="komik">Komik bio sözleri</h2>
<p>Kendisiyle dalga geçebilen profil, takip etmesi en rahat profildir. Kimseyi hedef almayan, kendi hâlini anlatan şakalar en iyi tutanlar.</p>
${sozler(komik, "bio")}

<h2 id="isletme">İşletme ve marka için bio örnekleri</h2>
<p>İşletme hesabında süslü cümleye gerek yok. \"·\" (orta nokta) ile ayrılmış üç bilgi yeter: <strong>ne yapıyorsun · nerede / ne zaman · nasıl ulaşılır</strong>. Profil alanındaki iletişim düğmeleri ve link zaten geri kalanını tamamlar.</p>
${sozler(is, "bio")}
${note("<strong>Anahtar kelimeyi ad alanına koy.</strong> Instagram aramasında biyografi metninden çok ad alanı ve kullanıcı adı etkili. \"Merve Usta\" yerine \"Merve · Ankara Kuaför\" yazmak, \"ankara kuaför\" diye arayan birinin seni bulma ihtimalini artırır.", "tip")}

<h2 id="cift">Çift bio sözleri</h2>
<p>Ortak hesap ya da iki ayrı profilde birbirini tamamlayan bio'lar için. Tanıştığınız ya da evlendiğiniz tarihi eklemek metni hemen kişisel yapar.</p>
${sozler(cift, "bio")}

<h2 id="susleme">Bio'yu süslü yazıyla biçimlendirmek</h2>
<p>Instagram'ın kendi yazı tipi seçeneği yok; bio'daki kalın, italik ya da el yazısı görünen metinler aslında Unicode'daki özel harf setleri. <a href="/instagram-yazi-tipi/">Instagram yazı tipi</a> aracına metnini yazınca onlarca stil yan yana çıkıyor; birini seçip kopyalaman ve bio alanına yapıştırman yeterli.</p>
<ol class="rh-steps">
<li><strong>Sözü seç ve kopyala.</strong> Bu sayfadaki Kopyala düğmesiyle ya da kendi metninle.</li>
<li><strong><a href="/instagram-yazi-tipi/">Instagram yazı tipi</a> aracına yapıştır.</strong> Kalın, italik, el yazısı, gotik, baloncuk gibi stiller anında listelenir.</li>
<li><strong>Türkçe harflere bak.</strong> Unicode'un süslü alfabelerinde ç, ğ, ı, İ, ö, ş, ü yok. Araç bunları taban harf ve işaretle birleştirerek yazar; çoğu telefonda düzgün görünür. İşaret kayıyorsa \"Düz Türkçe\" seçeneğini kullan ya da süslemeyi yalnızca Türkçe harf geçmeyen tek bir kelimeye uygula.</li>
<li><strong>Instagram'da Profili düzenle &gt; Biyografi'ye yapıştır.</strong> Kaydetmeden önce önizlemede satırların nasıl kırıldığına bak.</li>
</ol>
${table(["Ne yapmalı", "Ne yapmamalı"], [
  ["Süslü yazıyı tek satırda, vurgu için kullan", "Bütün bio'yu süslü harfle yazmak (okunması zorlaşır)"],
  ["Ad alanında düz harf kullan", "Ad alanını süslemek (aramada bulunmazsın)"],
  ["Önizlemeyi hem Android hem iPhone'da kontrol et", "Kutucuk (▯) görünen stili bırakmak"],
  ["İşletme bilgisini düz yazmak", "Telefon numarasını süslü rakamla yazmak (tıklanmaz, kopyalanmaz)"],
])}
<p>Ekran okuyucu kullanan takipçiler süslü harfleri tek tek \"matematiksel kalın A\" gibi okuyabilir. Bu yüzden önemli bilgiyi (adres, saat, fiyat) her zaman düz yazmak hem erişilebilirlik hem de arama için doğru olan.</p>

<h2 id="ipuclari">Bio yazarken kısa ipuçları</h2>
<ul>
<li><strong>Üç satır kuralı.</strong> Ekranda ilk satırlar \"devamı\"na basmadan görünür. En önemli bilgi en üstte olsun.</li>
<li><strong>Emojiyi madde işareti gibi kullan.</strong> Her satırın başında bir tane yeter; arka arkaya beş emoji metni boğar.</li>
<li><strong>Linkine bir sebep ver.</strong> \"Menü aşağıda\", \"Randevu için linke dokun\" gibi bir cümle linke tıklanma oranını artırır.</li>
<li><strong>Mevsime göre güncelle.</strong> Çekiliş, kampanya ya da yeni ürün varsa bio'ya bir satır ekle. Çekiliş yapacaksan <a href="/rehber/instagram-cekilisi-nasil-yapilir/">Instagram çekilişi nasıl yapılır</a> rehberine bak.</li>
</ul>
`,
  faq: [
    { q: "Instagram bio kaç karakter olabilir?", a: "Instagram biyografisi en fazla 150 karakter olabilir. Ad alanı ve kullanıcı adı için sınır 30 karakterdir. Emoji ve süslü harfler bazen 2 karakter yer kapladığı için sınır beklenenden önce dolabilir." },
    { q: "Kısa ve havalı Instagram bio sözü örneği nedir?", a: "\"Kendi hızımda.\", \"Önce kahve, sonra karar.\" ya da \"Sessizim, çünkü işimi yapıyorum.\" gibi tek cümlelik metinler kısa ve havalı bio için uygundur." },
    { q: "Instagram bio'su süslü yazıyla nasıl yazılır?", a: "Metnini Instagram yazı tipi aracına yaz, beğendiğin stili kopyala ve Instagram'da Profili düzenle bölümündeki Biyografi alanına yapıştır. Instagram'ın kendi font seçeneği yoktur; süslü görünen harfler Unicode karakterleridir." },
    { q: "Süslü yazıda Türkçe harfler neden bozuk görünüyor?", a: "Unicode'un kalın, italik ve el yazısı alfabelerinde ç, ğ, ı, İ, ö, ş, ü harfleri yoktur. Araç bu harfleri taban harf ve işaretle birleştirerek yazar. İşaret kayarsa Düz Türkçe seçeneğini kullanabilir ya da süslemeyi Türkçe harf geçmeyen bir kelimeye uygulayabilirsin." },
    { q: "İşletme hesabı için Instagram bio'suna ne yazılır?", a: "Ne yaptığını, nerede ya da hangi saatlerde hizmet verdiğini ve nasıl ulaşılacağını yaz. Örnek: \"El yapımı mum ve sabun · Siparişler DM'den · Türkiye'nin her yerine kargo\". Anahtar kelimeyi ad alanına da eklemek aramada bulunmanı kolaylaştırır." },
  ],
  related: ["instagram-cekilisi-nasil-yapilir", "youtube-shorts-nasil-viral-olur", "dijital-davetiye-nasil-hazirlanir"],
  linkFrom: ["instagram-cekilisi-nasil-yapilir"],
  sideTool: { href: "/instagram-yazi-tipi/", name: "Instagram yazı tipi", desc: "Süslü yazı, Türkçe harf desteği", icon: "Aa" },
  adSide: "egitim-ai",
  adCtx: "genel",
  endCta: cta({
    href: "/instagram-yazi-tipi/",
    title: "Bio'nu süslü yazıyla biçimlendir",
    text: "Metnini yaz, kalın, italik, el yazısı ve onlarca stili yan yana gör. Türkçe harf uyarısı ve tek dokunuşla kopyalama. Kayıt yok, ücretsiz.",
    btn: "Instagram yazı tipini aç",
    ghost: { href: "/karakter-sayaci/", label: "Karakter sayacı" },
  }),
};
