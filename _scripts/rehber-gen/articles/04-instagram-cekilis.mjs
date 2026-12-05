import { cta, ad, note, steps, table } from "../lib.mjs";

export default {
  order: 4,
  slug: "instagram-cekilisi-nasil-yapilir",
  cat: "arac",
  keyword: "instagram çekilişi nasıl yapılır",
  secondary: ["instagram çekiliş yapma sitesi", "instagram yorumlardan çekiliş", "instagram çekiliş kuralları", "çekiliş metni örnekleri"],
  title: "Instagram Çekilişi Nasıl Yapılır? Kurallar, Metin, Araç",
  desc: "Instagram çekilişini adil yap: kural metni, yorumları toplama, etiket şartı, kazanan ve yedek seçimi, tutanak ve duyuru. Ücretsiz araçla adım adım.",
  h1: "Instagram çekilişi nasıl yapılır? Adım adım, adil ve şeffaf",
  crumb: "Instagram çekilişi nasıl yapılır",
  cardText: "Kural metninden kazanan duyurusuna: itiraz gelmeyen çekilişin 7 adımı.",
  lead: "Çekiliş, küçük bir hesabın en hızlı büyüme yollarından biri. Ama kuralları belirsiz, kazananı \"gizli\" seçilen bir çekiliş takipçiden çok şikâyet getiriyor. Baştan sona nasıl yaptığımı anlatıyorum.",
  short: `<p>Önce kuralı yaz (takip et, en az 2 arkadaş etiketle, bitiş tarihi), gönderiyi paylaş. Süre bitince gönderinin yorumlarını kopyala, <a href="/kura-cekme/">kura çekme</a> aracında <strong>Instagram çekilişi</strong> sekmesine yapıştır, en az etiket sayısını ve "her kullanıcıya tek hak" seçeneğini işaretle, kazanan ve yedek sayısını girip <strong>Kura çek</strong>'e bas. Ekranı kaydet, sonucu .txt olarak indirip hikâyede paylaş.</p>`,
  body: `
<h2 id="plan">1. Çekilişi planla: ödül, süre, hedef</h2>
<p>Çekiliş bir pazarlama aracı. Ne istediğini bilmezsen sonunda sadece hediye avcılarıyla dolu bir hesabın olur. Başlamadan üç soruyu yanıtla:</p>
<ul>
<li><strong>Kimi çekmek istiyorum?</strong> Ödül hedef kitlenle ilgili olmalı. Bir kuaför için saç bakım seti, bir yazılımcı için kitap. Telefon ya da kulaklık gibi herkesin istediği ödül, hesabına hiç ilgisi olmayan binlerce kişi getirir.</li>
<li><strong>Ne kadar sürecek?</strong> 3 ile 7 gün arası iyi çalışır. Daha kısası yetişmez, daha uzunu unutulur.</li>
<li><strong>Kaç kazanan, kaç yedek?</strong> Kazanan 48 saat içinde dönmezse yedeğe geçeceğini baştan yaz. 1 kazanana 2 yedek benim kullandığım oran.</li>
</ul>

<h2 id="kural-metni">2. Kural metnini yaz</h2>
<p>İtirazların neredeyse tamamı belirsiz kurallardan çıkıyor. Kuralları gönderi açıklamasına madde madde yaz. Örnek bir metin:</p>
<blockquote>ÇEKİLİŞ: [Ödül adı] kazanmak için:<br>1. @hesabin'ı takip et<br>2. Bu gönderiye en az 2 arkadaşını etiketle (her yorum 1 hak, aynı kişi en fazla 1 kez kazanır)<br>3. Gönderiyi beğen<br>Son katılım: 14 Kasım 2026 Cuma 23.59 · Sonuç: 15 Kasım 20.00'de hikâyede<br>1 kazanan + 2 yedek. Kazanan 48 saat içinde DM'den dönmezse yedeğe geçilir. Kargo Türkiye içi ücretsiz. Bu çekiliş Instagram ile bağlantılı değildir, Instagram tarafından desteklenmez ya da yönetilmez.</blockquote>
<p>Son cümle süs değil. Instagram'ın tanıtım yönergeleri, çekiliş yapan hesabın katılımcılara Instagram'ın çekilişle ilişkili olmadığını açıkça bildirmesini istiyor. Ayrıca insanları kendi fotoğraflarında yer almayan içeriklerde yanlış etiketlemeye teşvik etmek de yönergelere aykırı.</p>
${note("<strong>Yasal kısım.</strong> Türkiye'de çekilişler Milli Piyango İdaresi'nin piyango ve çekiliş yönetmeliğine tabi. Her çekiliş izne tabi değil; ödülün değeri, katılımın ücretli olup olmadığı ve dağıtım biçimi gibi şartlara göre izin gerekebiliyor ve izinsiz düzenlenen çekilişlerde idari para cezası riski var. Şirket hesabıyla yüksek değerli ödül veriyorsan Milli Piyango İdaresi'ne ya da bir hukukçuya danış. Ben bu konuda hukuki görüş veremem; yalnızca kontrol edilmesi gereken bir başlık olduğunu söylüyorum.", "warn")}

<h2 id="yayin">3. Paylaş ve süreci takip et</h2>
<p>Gönderiyi paylaştıktan sonra hikâyede birkaç kez hatırlat. Bitime 24 saat kala bir hikâye, 1 saat kala bir hikâye yeterli. Geri sayım çıkartması hikâyede işe yarıyor. Bitiş saatini kendin takip etmek istersen <a href="/geri-sayim/">geri sayım</a> aracında tarihi gir, sekmede açık kalsın.</p>
<p>Süre bitince yorumları kapatmak (Gelişmiş ayarlar → Yorumları kapat) sonradan yazılan yorumlarla gelen \"ben de katılmıştım\" tartışmasını önler.</p>

<h2 id="yorumlari-topla">4. Yorumları topla</h2>
<p>Çekilişin en can sıkıcı kısmı bu. Instagram, yorumları dışarı aktarmanın resmî bir yolunu vermiyor. Benim yöntemim şu:</p>
${steps([
  { t: "Bilgisayardan instagram.com'a gir.", d: "Telefonda kopyalama çok zahmetli. Gönderiyi bilgisayarda aç." },
  { t: "Tüm yorumları yükle.", d: "Yorumların altındaki ⊕ (daha fazla yükle) simgesine, yeni yorum gelmeyene kadar bas. Yanıtlar ayrıca \"yanıtları gör\" ile açılmalı." },
  { t: "Seç ve kopyala.", d: "Yorum alanının başından sonuna kadar fareyle seç ve Ctrl+C ile kopyala. Kullanıcı adları, saatler, \"Yanıtla\" yazıları da kopyalanır; sorun değil." },
])}
<p>Yorum sayısı birkaç yüzü geçiyorsa bu iş uzar ve Instagram bazen yüklemeyi yavaşlatır. Binlerce yorumlu büyük çekilişlerde ücretli, Instagram'a bağlanan çekiliş servisleri kullanılıyor; onlar hesabına erişim izni istiyor, bunu bilerek karar ver.</p>

<h2 id="kura">5. Kurayı çek</h2>
<p><a href="/kura-cekme/">Kura çekme</a> aracını bu iş için yaptım. Yapıştırdığın karışık metinden kullanıcı adlarını, yorumları ve etiketleri ayıklıyor, \"Yanıtla\", \"beğenme\", saat gibi satırları atlıyor.</p>
${steps([
  { t: "\"Instagram çekilişi\" sekmesine geç.", d: "Kura çekme sayfasında üstteki üç sekmeden üçüncüsü." },
  { t: "Kopyaladığın yorumları sol kutuya yapıştır.", d: "Araç katılımcı sayısını hemen gösterir." },
  { t: "Kuralı ayarla.", d: "\"En az etiket\" alanına kural metnindeki sayıyı yaz (ör. 2). Belirli bir kelime şartın varsa \"Yorumda geçen kelime\"ye yaz. Kendi hesabını ve çalışanlarını \"Hariç tutulacak hesaplar\"a ekle." },
  { t: "\"Her kullanıcıya tek hak\" seçeneğini işaretle.", d: "Aynı kişi 40 yorum yaptıysa 40 hak almasın istiyorsan. Kuralda \"her yorum 1 hak\" yazdıysan bu kutuyu boş bırak." },
  { t: "Kazanan ve yedek sayısını gir, \"Kura çek\"e bas.", d: "Seçim, tarayıcının kriptografik rastgele sayı üreteciyle yapılır; sonucu kimse önceden bilemez, ben de." },
  { t: "Sonucu kaydet.", d: "\"Kopyala\" ya da \".txt indir\" ile çekiliş tutanağını al: tarih, katılımcı sayısı, uygulanan kurallar, kazanan ve yedekler." },
])}
${cta({ href: "/kura-cekme/", title: "Instagram çekilişini ücretsiz çek", text: "Etiket şartı, tek hak, hariç tutma, kazanan + yedek ve indirilebilir tutanak. Giriş yapman ya da hesabını bağlaman gerekmez.", btn: "Kura çekme aracını aç" })}

<h2 id="seffaflik">6. Şeffaf ol: ekranı kaydet</h2>
<p>Kurayı çekerken ekran kaydı al. Telefonda Denetim Merkezi'ndeki kayıt düğmesi, Windows'ta <kbd>Win</kbd> + <kbd>G</kbd> yeterli. Videoda yorumların yapıştırıldığı, kuralların seçildiği ve sonucun çıktığı an görünsün. Bunu hikâyede paylaşmak, \"ayarlanmış\" yorumlarını baştan keser. Canlı yayında çekiliş yapmak istersen <a href="/cark-cevir/">çark çevir</a> aracına kazanan adaylarını yazıp çarkı yayında çevirmek seyirciyle daha eğlenceli oluyor.</p>
${ad({ id: "egitim-youtube" })}

<h2 id="duyuru">7. Kazananı duyur ve ödülü teslim et</h2>
<ul>
<li>Sonucu kural metninde söz verdiğin saatte paylaş. Kazanan ve yedeklerin kullanıcı adlarını yaz.</li>
<li>Kazanana DM'den sen yaz; adres ve telefon dışında bilgi isteme. Kart bilgisi, \"kargo ücreti\", kod asla isteme.</li>
<li>Hikâyede ve açıklamada uyar: \"Kazananlara yalnızca bu hesaptan yazıyoruz. Başka hesaptan gelen 'kazandınız' mesajları sahtedir.\" Çekilişlerden sonra taklit hesap açılması çok yaygın.</li>
<li>48 saat dolarsa yedeğe geç ve bunu da duyur.</li>
<li>Ödül ulaşınca kazananın izniyle bir hikâye paylaş. Bir sonraki çekilişe güveni bu getirir.</li>
</ul>

<h2 id="hatalar">Sık yapılan hatalar</h2>
${table(["Hata", "Ne olur", "Çözüm"], [
  ["Bitiş saati yazmamak", "\"Ben de yorum yapmıştım\" tartışması", "Gün ve saat yaz, süre bitince yorumları kapat"],
  ["Çok fazla şart koymak", "Katılım düşer, kurallar kontrol edilemez", "En fazla 3 şart"],
  ["Kazananı elle seçmek", "Güven kaybı, şikâyet", "Kayıtlı ve rastgele bir araçla çek"],
  ["Yedek belirlememek", "Kazanan dönmezse çekiliş tekrarlanır", "Baştan 1-2 yedek seç"],
  ["Ödülü hedef kitleden kopuk seçmek", "Çekiliş biter bitmez takipçi kaybı", "İşinle ilgili ödül ver"],
])}
`,
  faq: [
    { q: "Instagram çekilişi için hangi site kullanılır?", a: "Yorumları kopyalayıp yapıştırdığın, hesabına erişim istemeyen bir kura aracı yeterlidir. Bu sitedeki kura çekme aracının Instagram çekilişi sekmesi etiket şartı, tek hak ve hariç tutma kurallarını uygular, tutanak verir." },
    { q: "Instagram çekilişinde aynı kişinin birden fazla yorumu sayılır mı?", a: "Bu senin kuralına bağlı. \"Her yorum 1 hak\" yazdıysan sayılır; adil bulmuyorsan \"her kullanıcıya tek hak\" seçeneğini işaretle, çok yorum yapan avantaj sağlamaz." },
    { q: "Instagram çekilişi yapmak için izin gerekir mi?", a: "Her çekiliş izne tabi değildir; ödülün değeri ve çekilişin biçimine göre Milli Piyango İdaresi izni gerekebilir. Şirket adına değerli ödül veriyorsan resmî kurumdan ya da bir hukukçudan teyit al." },
    { q: "Çekiliş sonucunu nasıl kanıtlarım?", a: "Kura çekerken ekran kaydı al ve hikâyede paylaş. Aracın verdiği .txt tutanağında tarih, katılımcı sayısı, kurallar, kazanan ve yedekler yazar." },
    { q: "Kazanan dönmezse ne yapmalıyım?", a: "Kural metninde yazdığın süre (ör. 48 saat) dolunca sıradaki yedeğe geç ve bunu hikâyede duyur. Yedekleri kurayı çektiğin anda belirlemiş olmalısın." },
  ],
  howto: {
    name: "Instagram çekilişi nasıl yapılır?",
    time: "PT15M",
    tools: ["Bilgisayar tarayıcısı", "Kura çekme aracı"],
    steps: [
      { n: "Kural metnini yaz", t: "Şartları, bitiş tarihini, kazanan ve yedek sayısını gönderi açıklamasına yaz.", anchor: "kural-metni" },
      { n: "Yorumları kopyala", t: "Süre bitince gönderiyi bilgisayarda açıp tüm yorumları yükle ve kopyala.", anchor: "yorumlari-topla" },
      { n: "Kura aracına yapıştır", t: "Kura çekme aracında Instagram çekilişi sekmesine yorumları yapıştır.", anchor: "kura" },
      { n: "Kuralları ayarla ve çek", t: "En az etiket, tek hak ve hariç tutulacak hesapları ayarla, kazanan ve yedek sayısını girip Kura çek'e bas.", anchor: "kura" },
      { n: "Kaydet ve duyur", t: "Ekran kaydını ve tutanağı paylaş, kazanana DM'den yaz.", anchor: "duyuru" },
    ],
  },
  related: ["youtube-shorts-nasil-viral-olur", "youtube-kanali-acma", "dijital-davetiye-nasil-hazirlanir"],
  sideTool: { href: "/kura-cekme/", name: "Kura çekme", desc: "İsimden kura, takım ve Instagram çekilişi", icon: "K" },
  adSide: "egitim-otomasyon",
  adCtx: "genel",
};
