import { cta, ad, note, steps, table } from "../lib.mjs";

export default {
  order: 16,
  slug: "youtube-kanali-acma",
  cat: "youtube",
  keyword: "youtube kanalı açma 2026 adım adım",
  secondary: ["youtube kanalı nasıl açılır", "youtube para kazanma şartları 2026", "youtube kanal adı nasıl seçilir", "youtube banner boyutu"],
  title: "YouTube Kanalı Açma 2026: Adım Adım Kurulum ve İlk Video",
  desc: "YouTube kanalı açma adım adım: hesap, kanal adı ve @kullanıcı adı, doğrulama, profil ve banner ölçüleri, ilk video ayarları ve 2026 para kazanma şartları.",
  h1: "YouTube kanalı açma 2026: adım adım kurulum ve ilk 10 video",
  crumb: "YouTube kanalı açma",
  cardText: "5 dakikada kanal, doğru ölçülerle görseller ve ilk 10 videonun planı.",
  lead: "Kanal açmak 5 dakika sürüyor; asıl iş sonrasında başlıyor. 15 yıldır içerik üretiyorum. Aynı kanalda bir video çok izlenir, bir başkası birkaç izlenmede kalır; aradaki farkın bir kısmı kanalın baştan nasıl kurulduğunda. Kanalı doğru kurmanın ve ilk videolarda nelere dikkat ettiğimin listesini çıkardım.",
  short: `<p>Google hesabınla youtube.com'a gir, sağ üstteki profil resmine tıkla ve <strong>Kanal oluştur</strong>'u seç. Kanal adını ve <strong>@kullanıcı adını</strong> yaz, profil fotoğrafını ekle. Sonra <strong>youtube.com/verify</strong> adresinden telefonla doğrula (15 dakikadan uzun video ve özel kapak için gerekli). YouTube Studio'dan banner, açıklama ve bağlantıları ekleyip ilk videonu yükle.</p>`,
  body: `
<h2 id="once-karar">Açmadan önce 3 karar</h2>
<p>Kanalı açmak kolay, sonradan değiştirmek zahmetli. Üç şeye önceden karar ver:</p>
<ol>
<li><strong>Konu.</strong> \"Her şeyden biraz\" kanalı büyümüyor. İzleyicinin \"bu kanal X anlatıyor\" diyebileceği tek bir cümle bul. Benimki: yapay zekâ araçları, ücretsiz siteler, içerik üretimi.</li>
<li><strong>Yüzün görünecek mi?</strong> Görünmeyen kanallar da büyüyor ama güven daha yavaş oluşuyor. Kararsızsan sesle başla.</li>
<li><strong>Kişisel hesap mı, ayrı hesap mı?</strong> İş kanalıysa ayrı bir Google hesabı açmanı öneririm; ileride ekip üyesi eklemek ve kanalı devretmek kolay olur.</li>
</ol>

<h2 id="kanal-olustur">Adım adım kanal oluşturma</h2>
${steps([
  { t: "Google hesabıyla giriş yap.", d: "youtube.com'a git, sağ üstten oturum aç. Hesabın yoksa Gmail hesabı açman yeterli." },
  { t: "\"Kanal oluştur\"a tıkla.", d: "Sağ üstteki profil resmine tıkla, menüden Kanal oluştur'u seç. Bilgisayarda yapmanı öneririm; Studio ayarları masaüstünde daha rahat." },
  { t: "Adı ve @kullanıcı adını yaz.", d: "Kanal adı görünen isimdir, sonradan değişebilir. @kullanıcı adı (handle) kanal linkin olur: youtube.com/@ermisfaruk gibi. Kısa, akılda kalan ve Türkçe karakter içermeyen bir handle seç." },
  { t: "Profil fotoğrafını yükle.", d: "Yüzün ya da logon. Küçük boyutta da tanınacak, sade bir görsel olsun." },
  { t: "Telefonla doğrula.", d: "youtube.com/verify adresinden SMS ya da sesli aramayla doğrula. Bu adım olmadan 15 dakikadan uzun video yükleyemez, özel kapak (thumbnail) koyamaz, canlı yayın açamazsın." },
  { t: "YouTube Studio'da kanalı özelleştir.", d: "studio.youtube.com → Özelleştirme. Banner, açıklama, bağlantılar ve filigranı buradan eklersin." },
])}

<h2 id="olculer">Görsel ölçüleri</h2>
${table(["Görsel", "Önerilen ölçü", "Dikkat"], [
  ["Profil fotoğrafı", "800 × 800 px", "Daire olarak kırpılır; köşelere yazı koyma"],
  ["Banner (kanal kapağı)", "2048 × 1152 px", "Her cihazda görünen güvenli alan ortadaki 1235 × 338 px"],
  ["Video kapağı (thumbnail)", "1280 × 720 px (16:9)", "Telefonda küçük görünür; en fazla 3-4 kelime"],
  ["Filigran", "150 × 150 px", "Abone ol düğmesi gibi çalışır; şeffaf PNG iyi durur"],
])}
<p>Elindeki görsel bu ölçülerde değilse <a href="/resim-boyutlandirma/">resim boyutlandırma</a> aracıyla piksel olarak ayarla. Studio dosyayı büyük bulursa <a href="/resim-kucultme/">resim küçültme</a> ile KB'sini düşür. Logo için arka planı kaldırman gerekiyorsa <a href="/arka-plan-silme/">arka plan silme</a> aracı şeffaf PNG verir.</p>

<h2 id="aciklama">Kanal açıklaması ve bağlantılar</h2>
<p>Açıklamanın ilk iki cümlesi arama sonuçlarında ve kanal sayfasında görünür. Ne anlattığını ve ne sıklıkla video geldiğini yaz. Örnek:</p>
<blockquote>Yapay zekâ araçlarını, ücretsiz siteleri ve içerik üretimini işine yarayacak kadar kısa anlatıyorum. Her salı ve cuma yeni video. İş birlikleri için: ad@ornek.com</blockquote>
<p>Bağlantılar kısmına Instagram, web siten ve iletişim e-postanı ekle. E-posta adresini görünür bırakmak marka teklifleri için önemli.</p>
${ad({ id: "egitim-youtube" })}

<h2 id="ilk-video">İlk videoyu yüklerken ayarlar</h2>
${steps([
  { t: "Başlık.", d: "İnsanların arayacağı kelimeyle başla ve merak bırak. 100 karakter sınırı var ama telefonda 50-60 karakterden sonrası kesilir." },
  { t: "Açıklama.", d: "İlk 2 satırda videonun ne vaat ettiğini yaz. Altına bölümleri (00:00 Giriş, 01:20 Kurulum…) ekle; zaman damgaları videoda bölüm oluşturur." },
  { t: "Kapak.", d: "Videonun kendisi kadar önemli. Bir yüz, büyük 2-3 kelime, net bir kontrast. Kendi videolarımda en çok zamanı buraya harcıyorum." },
  { t: "\"Çocuklar için yapıldı mı?\"", d: "Bu soruya dürüst cevap ver. Çocuklara yönelik değilse \"Hayır\". Yanlış işaretlemek yorumları ve bazı özellikleri kapatır." },
  { t: "Görünürlük.", d: "İlk yüklemeyi \"Planlandı\" yap ve izleyicinin en aktif olduğu saate ayarla. Türkiye'de akşam 19.00-22.00 arası genelde iyi çalışır." },
])}

<h2 id="ilk-10">İlk 10 video için plan</h2>
<p>İlk videolarda kimse seni beklemiyor; izlenme aramadan ve önerilenlerden gelecek. Bu yüzden ilk 10 videoda şunu yapıyorum:</p>
<ul>
<li><strong>Aranan sorulara cevap ver.</strong> \"X nasıl yapılır\", \"X mi Y mi\" tarzı videolar ilk aylarda en istikrarlı izlenmeyi getirir. YouTube arama çubuğuna konunu yaz ve çıkan önerileri not al.</li>
<li><strong>Aynı formatı tekrarla.</strong> 10 farklı deneme yerine bir formatı 10 kez yap; neyin işe yaradığını ancak böyle görürsün.</li>
<li><strong>Shorts'la destekle.</strong> Her uzun videodan 2-3 kısa video çıkar. Nasıl tutturulacağını <a href="/rehber/youtube-shorts-nasil-viral-olur/">Shorts nasıl viral olur</a> rehberinde anlattım.</li>
<li><strong>Analiz'e bak, his'e değil.</strong> Studio'da \"İzleyici tutma\" grafiği, videonun hangi saniyesinde insanların çıktığını gösterir. İlk 30 saniyede büyük düşüş varsa giriş uzundur.</li>
</ul>

<h2 id="para-kazanma">2026'da para kazanma şartları</h2>
<p>YouTube İş Ortağı Programı'na (YPP) iki basamakta girilir. Kasım 2026 itibarıyla şartlar şöyle:</p>
${table(["Basamak", "Şart", "Açılanlar"], [
  ["1. basamak", "500 abone + son 90 günde 3 herkese açık video + son 365 günde 3.000 saat izlenme <em>ya da</em> son 90 günde 3 milyon Shorts izlenmesi", "Kanal üyeliği, Süper Teşekkürler, Süper Sohbet, alışveriş"],
  ["2. basamak (reklam geliri)", "1.000 abone + 4.000 saat izlenme (365 gün) <em>ya da</em> 10 milyon Shorts izlenmesi (90 gün)", "Reklam ve YouTube Premium geliri"],
])}
${note("<strong>1 Şubat 2027'de değişiyor.</strong> YouTube'un Ağustos 2026'da duyurduğu güncellemeye göre reklam geliri için yeni başvurularda eşik 8.000 saat ya da 20 milyon Shorts izlenmesi olacak; 500 aboneli ilk basamak aynı kalıyor. Başvurmadan önce YouTube Yardım'daki güncel şartlara bak.", "warn")}
<p>Para kazanmayı hedefle ama ilk ayların ölçüsü yapma. İlk 6 ayda asıl kazanç, hangi videonun neden tuttuğunu öğrenmek. Türkiye'de YouTube gelirinin vergilendirilmesinde içerik üreticilerine özel bir istisna ve banka üzerinden stopaj uygulaması var; gelir başlayınca bir mali müşavirle konuş.</p>
`,
  endCta: cta({ eyebrow: "Eğitim · YouTube", href: "/egitim/youtube-kanal-buyutme/", title: "Kanalı açtın, şimdi büyütmeye geçelim", text: "6 haftalık program: fikir bulma, başlık ve kapak, izleyiciyi tutan senaryo, Shorts sistemi ve yapay zekâyla kurgu. Canlı ders, 14 gün koşulsuz iade.", btn: "Programı incele", wa: "Merhaba Ömer, YouTube kanal büyütme eğitimi hakkında bilgi almak istiyorum." }),
  faq: [
    { q: "YouTube kanalı açmak ücretli mi?", a: "Hayır, ücretsizdir. Bir Google hesabı yeterli. Ekipman olarak başlangıçta telefon kamerası ve basit bir yaka mikrofonu iş görür." },
    { q: "YouTube kanal adı sonradan değiştirilebilir mi?", a: "Evet. Kanal adı ve @kullanıcı adı YouTube Studio → Özelleştirme → Temel bilgiler bölümünden değiştirilebilir; @kullanıcı adı değişikliğinde 14 gün içinde ikinci bir değişiklik sınırı vardır." },
    { q: "YouTube'da para kazanmak için kaç abone gerekir?", a: "Kasım 2026 itibarıyla reklam geliri için 1.000 abone ve 4.000 saat izlenme ya da 90 günde 10 milyon Shorts izlenmesi gerekir. 500 aboneyle kanal üyeliği gibi hayran destekleri açılır. 1 Şubat 2027'den itibaren reklam eşiği 8.000 saat ya da 20 milyon Shorts izlenmesine çıkıyor." },
    { q: "Telefonla YouTube kanalı açılır mı?", a: "Evet, YouTube uygulamasında profil → Kanal oluştur ile açılabilir. Ancak banner, açıklama ve analiz ayarları bilgisayardaki YouTube Studio'da daha rahat yapılır." },
    { q: "YouTube banner boyutu kaç olmalı?", a: "2048 × 1152 piksel önerilir. Her cihazda görünen güvenli alan ortadaki 1235 × 338 pikseldir; yazı ve logoyu bu alana yerleştir." },
    { q: "Haftada kaç video yüklemeliyim?", a: "Sürdürebileceğin kadar. Haftada 1 düzenli video, 3 hafta yükleyip 2 ay kaybolmaktan iyidir. Uzun videoları haftada 3-4 Shorts ile desteklemek başlangıç için dengeli bir plan." },
  ],
  howto: {
    name: "YouTube kanalı nasıl açılır?",
    time: "PT10M",
    tools: ["Google hesabı", "Bilgisayar ya da telefon"],
    steps: [
      { n: "Google hesabıyla giriş yap", t: "youtube.com'da sağ üstten Google hesabınla oturum aç.", anchor: "kanal-olustur" },
      { n: "Kanal oluştur", t: "Profil resmine tıklayıp Kanal oluştur'u seç.", anchor: "kanal-olustur" },
      { n: "Ad ve @kullanıcı adı belirle", t: "Kanal adını ve kanal linkin olacak @kullanıcı adını yaz.", anchor: "kanal-olustur" },
      { n: "Telefonla doğrula", t: "youtube.com/verify adresinden SMS ile doğrula.", anchor: "kanal-olustur" },
      { n: "Kanalı özelleştir", t: "YouTube Studio'da profil fotoğrafı, banner, açıklama ve bağlantıları ekle.", anchor: "olculer" },
      { n: "İlk videoyu yükle", t: "Başlık, açıklama, kapak ve görünürlük ayarlarını yapıp videoyu planla.", anchor: "ilk-video" },
    ],
  },
  related: ["youtube-shorts-nasil-viral-olur", "claude-code-nedir", "instagram-cekilisi-nasil-yapilir"],
  sideTool: { href: "/resim-boyutlandirma/", name: "Resim boyutlandırma", desc: "Banner ve kapak ölçüsüne getir", icon: "⤡" },
  adSide: "egitim-otomasyon",
  adCtx: "video",
};
