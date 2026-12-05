import { cta, ad, note, steps, table } from "../lib.mjs";

export default {
  order: 23,
  featured: 8,
  slug: "yapay-zeka-ile-video-yapma",
  cat: "ai",
  keyword: "yapay zeka ile video nasıl yapılır",
  secondary: ["yapay zeka video oluşturma 2026", "ai video yapma programları", "yazıdan video oluşturma", "yüzsüz youtube kanalı yapay zeka", "veo kling runway karşılaştırma", "yapay zeka video maliyeti"],
  title: "Yapay Zekâ ile Video Nasıl Yapılır? 2026 Araçlar ve Maliyet",
  desc: "Yapay zekâ ile video yapmanın 4 yolu, 2026'da öne çıkan araçlar, saniye başına maliyet, adım adım iş akışı, prompt kalıbı ve YouTube etiketleme kuralı.",
  h1: "Yapay zekâ ile video nasıl yapılır? 2026 araçları, iş akışı ve maliyet",
  crumb: "Yapay zekâ ile video",
  cardText: "Üretken video, avatar, seslendirme + kurgu ve kodla video: hangisi, ne kadar, nasıl.",
  lead: "\"Yapay zekâ ile video\" dendiğinde dört ayrı şey kastediliyor ve her birinin aracı, maliyeti, işe yaradığı yer farklı. Kendi içeriklerim için senaryo, ses, görsel ve kurguyu birbirine bağlayan bir hat kullanıyorum; burada hangi yolun ne zaman mantıklı olduğunu ve bir videonun baştan sona nasıl çıktığını anlatıyorum.",
  short: `<p>Önce türünü seç: <strong>üretken video</strong> (yazıdan ya da görselden klip: Veo, Kling, Runway), <strong>konuşan avatar</strong> (HeyGen, Synthesia), <strong>seslendirme + görsel + kurgu</strong> (ChatGPT/Claude ile senaryo, ElevenLabs ile ses, CapCut ile kurgu) ya da <strong>kodla video</strong> (Remotion). Çoğu kısa video için en ucuz ve kontrollü yol üçüncüsü; üretken klipleri yalnız gereken sahnelerde kullan. Gerçekçi yapay içeriği YouTube'da yüklerken etiketle.</p>`,
  body: `
<h2 id="dort-yol">Yapay zekâ ile video yapmanın 4 yolu</h2>
${table(["Yol", "Ne üretir", "Örnek araçlar", "En uygun olduğu iş"], [
  ["1. Üretken video", "Yazıdan ya da görselden 5-10 saniyelik klip, bazılarında sesiyle", "Google Veo (Gemini, Flow), Kling, Runway, Hailuo", "Reklam sahnesi, b-roll, hayali sahneler"],
  ["2. Konuşan avatar", "Bir insanın ya da senin dijital kopyanın metni okuması", "HeyGen, Synthesia", "Eğitim, şirket içi duyuru, çok dilli anlatım"],
  ["3. Seslendirme + görsel + kurgu", "Senaryo, yapay ses, görseller ve hazır kliplerden kurgu", "ChatGPT/Claude, ElevenLabs, görsel modelleri, CapCut", "Shorts, bilgi videoları, yüzsüz kanallar"],
  ["4. Kodla video", "Şablondan, veriden toplu video", "Remotion (React), FFmpeg", "Aynı formatta çok sayıda video, otomasyon"],
], "Araç isimleri Kasım 2026 durumuna göredir; bu alanda ürünler birkaç ayda değişiyor.")}
<p>Bir not: OpenAI'nin Sora uygulaması 2026 baharında kapatıldı. Eski rehberlerde hâlâ önerildiğini görebilirsin; o yüzden bir aracı seçmeden önce hâlâ çalıştığına ve fiyatına bak.</p>

<h2 id="maliyet">Ne kadar tutar?</h2>
<p>Üretken video saniye başına ücretlendiriliyor ve model, çözünürlük ve ses olup olmamasına göre fiyat çok değişiyor. Üçüncü taraf fiyat karşılaştırmalarına göre Kasım 2026'da API fiyatları kabaca şu aralıkta:</p>
${table(["Kalem", "Yaklaşık maliyet", "Not"], [
  ["Üretken video (hızlı/ucuz modeller)", "Saniyesi 0,03-0,12 $", "720p, sessiz ya da kısa klip"],
  ["Üretken video (en üst modeller, sesli)", "Saniyesi 0,30-0,40 $ ve üstü", "1080p, ses dahil"],
  ["Abonelik (Veo, Kling, Runway vb.)", "Aylık 10-100 $ arası paketler", "Kredi sistemi; kredi dolunca ek ödeme"],
  ["Yapay ses", "Ücretsiz plan ya da aylık birkaç dolar", "Ticari kullanım için genelde ücretli plan gerekir"],
  ["Kurgu (CapCut, DaVinci Resolve)", "Ücretsiz sürüm yeterli", "Bazı efektler ücretli"],
], "Fiyatlar sık değişiyor; satın almadan önce aracın kendi fiyat sayfasına bak.")}
<p>Hesap şöyle: 60 saniyelik bir Shorts'un tamamını üst seviye bir modelle ürettirirsen tek bir deneme 20 dolar civarına çıkabilir, ve ilk denemede istediğin sonucu almazsın. Sahnelerin çoğu ses + görsel + kurguyla yapılıp sadece 2-3 sahne üretken klip olursa maliyet birkaç dolara iner. Bu yüzden önerim karma kullanım.</p>

<h2 id="is-akisi">Adım adım: bir kısa videonun iş akışı</h2>
${steps([
  { t: "Fikir ve kanca.", d: "Videonun ilk 2 saniyesinde ne söyleyeceğini yaz. Yapay zekâ fikir listesi verir, ama hangisinin senin izleyicine uyduğuna sen karar verirsin." },
  { t: "Senaryo.", d: "ChatGPT ya da Claude'a hedef süreyi ver: 45 saniyelik bir video yaklaşık 110-130 kelimedir. Cümleleri kısa tut, okuyunca kontrol et." },
  { t: "Seslendirme.", d: "Kendi sesini <a href=\"/ses-kaydedici/\">ses kaydedici</a> ile kaydedebilir ya da yapay ses kullanabilirsin. Hızlı bir deneme için <a href=\"/yaziyi-sese-cevirme/\">yazıyı sese çevirme</a> aracı tarayıcıda çalışır." },
  { t: "Sahne listesi.", d: "Senaryoyu 3-5 saniyelik parçalara böl, her parçanın yanına ne görüneceğini yaz: ekran kaydı, görsel, üretken klip, yazı." },
  { t: "Görseller ve klipler.", d: "Önce sabit görselleri üret; sadece hareketin gerçekten gerektiği sahnelerde görselden video (image-to-video) kullan. Aynı karakteri korumak için hep aynı referans görselden başla." },
  { t: "Kurgu ve altyazı.", d: "CapCut ya da benzeri bir editörde sesi alta koy, sahneleri sese göre kes, otomatik altyazıyı ekle ve Türkçe hatalarını elle düzelt." },
  { t: "Kontrol ve yayın.", d: "Videoyu telefonda baştan sona izle. Yanlış bilgi, bozuk el ve yüz, yanlış yazılmış metin var mı bak. Gerçekçi yapay içerik varsa yüklerken etiketle." },
])}
${ad({ id: "egitim-otomasyon" })}

<h2 id="prompt">Üretken video için prompt kalıbı</h2>
<p>Kısa ve belirsiz prompt'lar rastgele sonuç verir. İyi çalışan bir sıra: <strong>özne + eylem + ortam + kamera + ışık + stil + ses</strong>. Çoğu model İngilizce prompt'ta daha tutarlı; Türkçe yazıp yapay zekâya çevirtebilirsin.</p>
<pre><code>Yaşlı bir çay ustası, İstanbul'da sabah erken saatte küçük bir
dükkânda ince belli bardağa çay dolduruyor. Yakın plan, kamera
yavaşça sağdan sola kayıyor. Pencereden gelen yumuşak gün ışığı,
buhar görünür. Belgesel tarzı, doğal renkler. Ses: kaşık sesi,
uzaktan martılar. 8 saniye, dikey 9:16.</code></pre>
<p>Bir sahneyi 2-3 farklı varyasyonla üret, en iyisini seç. Klipler 5-10 saniye olduğu için uzun bir sahneyi tek seferde değil, parça parça düşün.</p>

<h2 id="kodla">Kodla video: aynı formatta çok sayıda video</h2>
<p>Haftada bir video yapıyorsan elle kurgu yeter. Ama aynı şablonda düzenli video üretiyorsan (günlük döviz kuru, maç sonucu, haber özeti, ürün tanıtımı) kodla video daha mantıklı. Remotion, videoyu bir web sayfası gibi React bileşenleriyle tarif etmeni sağlıyor; metin, ses ve görseller değişiyor, şablon aynı kalıyor. Kodu yazmak için yazılımcı olman gerekmiyor; Claude Code gibi bir ajanla şablon kurulabiliyor. Ajanla çalışmanın temelini <a href="/rehber/claude-code-nedir/">Claude Code nedir</a> rehberinde anlattım.</p>
${cta({ eyebrow: "Eğitim · AI içerik otomasyonu", href: "/egitim/ai-icerik-otomasyonu/", title: "Senaryodan paylaşıma video hattını kendin kur", text: "6 hafta: senaryo ajanı, seslendirme, görsel şablonları, Remotion ile kurgu ve zamanlanmış paylaşım. Her kritik noktada insan onayı.", btn: "Programı incele", wa: "Merhaba Ömer, AI içerik otomasyonu eğitimi hakkında bilgi almak istiyorum." })}

<h2 id="kurallar">Yasal ve platform kuralları</h2>
<ul>
<li><strong>YouTube'da etiketleme.</strong> Gerçek gibi görünen ama yapay zekâyla üretilmiş ya da değiştirilmiş içerik (gerçek bir kişinin söylemediği bir şeyi söylemesi, olmamış bir olay gibi görünen sahne) yüklenirken \"değiştirilmiş veya sentetik içerik\" olarak işaretlenmeli. Açıkça hayali animasyonlar ve basit düzenlemeler için gerekmiyor.</li>
<li><strong>Seri üretim içerik.</strong> YouTube, birbirinin tekrarı, az emekle seri üretilmiş videoları para kazanma programında kabul etmiyor. Yapay zekâ kullanmak yasak değil; sorun özgün katkının olmaması.</li>
<li><strong>Gerçek kişiler.</strong> Bir başkasının yüzünü ya da sesini izinsiz kullanmak hem platform kurallarına hem kişilik haklarına aykırı.</li>
<li><strong>Müzik ve marka.</strong> Yapay zekâ müzik araçlarının ticari kullanım şartlarını oku; telifli şarkıyı prompt'la taklit ettirmek risklidir.</li>
</ul>
${note("<strong>Kalite kontrolünü atlama.</strong> Üretken videoda en sık hatalar: fazladan parmak, okunmayan ya da anlamsız yazılar, sahneler arası değişen yüz. Yayından önce her klibi tam ekranda bir kez izle.", "tip")}

<h2 id="hangisi">Hangi yolu seçmeli?</h2>
${table(["Durumun", "Önerim"], [
  ["Yüzünü göstermeden bilgi videosu yapacaksın", "Senaryo + kendi sesin ya da yapay ses + görseller + kurgu"],
  ["Ürün reklamı için etkileyici 2-3 sahne lazım", "Üretken video, kısa ve çok varyasyonlu"],
  ["Şirket içi eğitimi 5 dilde anlatacaksın", "Konuşan avatar"],
  ["Her gün aynı formatta video çıkacak", "Kodla video (Remotion) + otomasyon"],
  ["Sadece telefonda hızlı bir şey", "CapCut'ın yapay zekâ özellikleri ve otomatik altyazı"],
])}
<p>Video hazırsa sıradaki iş onu doğru paketlemek. Shorts için kanca, süre ve paylaşım saati gibi konuları <a href="/rehber/youtube-shorts-nasil-viral-olur/">YouTube Shorts nasıl viral olur</a> rehberinde yazdım. Ekran üzerinden anlatım yapacaksan <a href="/rehber/bilgisayarda-ekran-kaydi-nasil-alinir/">ekran kaydı</a> rehberi de işine yarar.</p>
`,
  faq: [
    { q: "Yapay zekâ ile ücretsiz video yapılır mı?", a: "Kısmen. Senaryo, yapay ses ve kurgu için ücretsiz planlar yeterli olabilir; CapCut ve DaVinci Resolve'un ücretsiz sürümleri var. Üretken video araçları ise genellikle sınırlı ücretsiz kredi verir, düzenli kullanım için abonelik ya da kredi satın almak gerekir." },
    { q: "Yazıdan video yapan yapay zekâ hangisi?", a: "Kasım 2026 itibarıyla öne çıkanlar Google Veo (Gemini ve Flow üzerinden), Kling, Runway ve Hailuo'dur. OpenAI'nin Sora uygulaması 2026 baharında kapatıldı. Araçlar hızlı değiştiği için seçmeden önce güncel durumu ve fiyatı kontrol et." },
    { q: "Yapay zekâ ile video yapmak ne kadar tutar?", a: "Üretken video saniye başına ücretlendirilir; üçüncü taraf karşılaştırmalara göre ucuz modellerde saniyesi yaklaşık 0,03-0,12 dolar, en üst sesli modellerde 0,30-0,40 dolar civarındadır. Videonun çoğunu seslendirme, görsel ve kurguyla yapıp sadece birkaç sahneyi üretken klip yapmak maliyeti ciddi düşürür." },
    { q: "Yapay zekâ ile yapılan video YouTube'da para kazanır mı?", a: "Kazanabilir, ancak YouTube seri üretilmiş, tekrarlayan ve özgün katkı içermeyen içeriği para kazanma programına kabul etmez. Gerçekçi yapay içeriğin yüklemede değiştirilmiş veya sentetik içerik olarak etiketlenmesi de gerekir." },
    { q: "Yapay zekâ videosunda aynı karakter nasıl korunur?", a: "Karakteri önce sabit bir görsel olarak üret, sonra her sahnede bu görseli referans alarak görselden videoya dönüştür. Prompt'ta karakterin kıyafetini ve ayırt edici özelliklerini her seferinde aynı kelimelerle tarif etmek de tutarlılığı artırır." },
    { q: "Yüzsüz YouTube kanalı yapay zekâ ile kurulur mu?", a: "Kurulabilir. En yaygın yol senaryoyu yapay zekâya taslak olarak yazdırıp düzeltmek, kendi sesini ya da yapay sesi kullanmak ve görsellerle kurgulamaktır. Kanalı ayakta tutan şey araç değil, konunun ve anlatımın özgün olmasıdır." },
  ],
  howto: {
    name: "Yapay zekâ ile kısa video nasıl yapılır?",
    time: "PT2H",
    tools: ["ChatGPT ya da Claude", "Yapay ses aracı", "Görsel ve video üretme aracı", "Video editörü"],
    steps: [
      { n: "Fikir ve kancayı belirle", t: "Videonun konusunu ve ilk 2 saniyede söylenecek cümleyi yaz.", anchor: "is-akisi" },
      { n: "Senaryoyu yaz", t: "Hedef süreye göre (45 saniye için yaklaşık 120 kelime) senaryoyu yapay zekâyla taslak olarak çıkar ve düzelt.", anchor: "is-akisi" },
      { n: "Seslendirmeyi hazırla", t: "Kendi sesini kaydet ya da yapay ses aracıyla seslendir.", anchor: "is-akisi" },
      { n: "Görsel ve klipleri üret", t: "Sahne listesine göre görselleri üret, gereken sahnelerde görselden video kullan.", anchor: "prompt" },
      { n: "Kurgula ve altyazı ekle", t: "Video editöründe sahneleri sese göre kes, altyazıyı ekleyip düzelt.", anchor: "is-akisi" },
      { n: "Kontrol et ve etiketle", t: "Videoyu tam ekranda izle, hataları düzelt, gerçekçi yapay içeriği yüklerken etiketle.", anchor: "kurallar" },
    ],
  },
  related: ["youtube-shorts-nasil-viral-olur", "yapay-zeka-ile-para-kazanma", "claude-code-nedir"],
  linkFrom: ["youtube-shorts-nasil-viral-olur"],
  sideTool: { href: "/egitim/ai-icerik-otomasyonu/", name: "AI içerik otomasyonu", desc: "6 haftada video hattı kur", icon: "▶" },
  adSide: "egitim-youtube",
  adCtx: "video",
  disclaimer: "Bu rehber bilgi amaçlıdır. Araç adları, fiyat aralıkları ve platform kuralları 6 Kasım 2026'da üçüncü taraf karşılaştırmalar ve platform duyurularından derlendi; satın almadan önce aracın kendi sayfasını kontrol et.",
};
