import { cta, ad, note, steps, table } from "../lib.mjs";

export default {
  order: 1,
  featured: 2,
  slug: "e-devlet-pdf-boyutu-kucultme",
  cat: "arac",
  keyword: "e-devlete yüklemek için pdf boyutu küçültme",
  secondary: ["pdf boyutu küçültme telefonda", "pdf mb düşürme", "e-devlet dosya boyutu çok büyük", "fotoğraf kb küçültme"],
  title: "e-Devlet İçin PDF Boyutu Küçültme: Telefonda ve PC'de",
  desc: "e-Devlet ya da başvuru formu \"dosya boyutu çok büyük\" mu diyor? PDF'i ve fotoğrafı istenen MB/KB sınırına telefonda veya bilgisayarda adım adım düşür.",
  h1: "e-Devlete yüklemek için PDF boyutu nasıl küçültülür?",
  crumb: "e-Devlet için PDF küçültme",
  cardText: "\"Dosya boyutu çok büyük\" uyarısını 2 dakikada geçmenin yolu: doğru seviye, doğru sıra.",
  lead: "Form \"en fazla 2 MB\" diyor, senin taradığın belge 14 MB. Dosyayı bozmadan, kimseye yüklemeden sınırın altına indirmenin yolunu adım adım anlatıyorum.",
  short: `<p>PDF'i <a href="/pdf-sikistirma/">PDF sıkıştırma</a> aracına bırak, <strong>Dengeli</strong> seviyeyi seç ve indir. Taranmış belgelerde boyut genelde %50-90 düşer; 14 MB'lık bir tarama çoğu zaman 1-3 MB'a iner. Hâlâ büyükse <strong>Güçlü</strong> seviyeyi dene. Belge fotoğraf olarak duruyorsa önce <a href="/resim-kucultme/">fotoğrafı küçült</a>, sonra <a href="/jpg-to-pdf/">tek PDF yap</a>.</p>`,
  body: `
<h2 id="sinir">Önce sınırı öğren: kaç MB isteniyor?</h2>
<p>e-Devlet'in tek bir dosya sınırı yok. Her kurum kendi formunu yapıyor, sınırı da kendisi koyuyor. Yükleme alanının hemen altında ya da yanında küçük bir yazı olur: "PDF, en fazla 5 MB" gibi. Önce onu oku, çünkü hedefini bilmeden küçültürsen ya gereğinden fazla bozarsın ya da yetmez.</p>
<p>Benim sık gördüğüm sınırlar şunlar:</p>
${table(["Nerede", "Sık görülen sınır", "Not"], [
  ["e-Devlet başvuru ve dilekçe formları", "1 MB, 2 MB, 5 MB", "Formun altında yazar; kuruma göre değişir"],
  ["Üniversite, burs, staj başvuruları", "1-2 MB PDF, fotoğraf 100-300 KB", "Vesikalık için ayrıca piksel ölçüsü istenebilir"],
  ["İş başvurusu (CV yükleme)", "2-5 MB", "Metin PDF'i zaten küçüktür, sorun genelde taramalarda çıkar"],
  ["UYAP (avukat/vatandaş portalı)", "Dosya başına 30 MB", "Büyük ama çok sayfalı taramalar yine aşabilir"],
  ["E-posta eki", "Gmail 25 MB, Outlook 20 MB", "Üstü otomatik Drive linkine döner"],
], "Sınırlar formdan forma değişir; yüklemeden önce formdaki yazıyı kontrol et.")}
<p>Bir kural: hedefin 2 MB ise 1,8 MB'a in. Bazı sistemler 1 MB'ı 1.000 KB, bazıları 1.024 KB sayıyor; sınırın tam üstünde kalan dosya şanssız günde reddedilir.</p>

<h2 id="neden-buyuk">PDF neden bu kadar büyük?</h2>
<p>Bilgisayarda Word'den kaydettiğin bir PDF 10 sayfa olsa bile birkaç yüz KB tutar, çünkü içinde metin vardır. Sorun taranmış belgelerde. Telefonla çektiğin ya da tarayıcıdan geçirdiğin her sayfa aslında bir fotoğraftır ve 12 megapiksellik bir fotoğraf tek başına 3-5 MB yer kaplar. Dört sayfalık bir kimlik + diploma + ikametgâh paketi bu yüzden 15 MB'ı bulur.</p>
<p>Küçültmenin mantığı da buradan çıkıyor: sayfaları ekranda okunacak kadar netlikte, daha düşük çözünürlükle yeniden kaydetmek. Bir resmî formun okunması için 300 DPI'lık baskı kalitesi gerekmez; 150 DPI civarı fazlasıyla yeter.</p>

<h2 id="adim-adim">Adım adım: PDF'i tarayıcıda küçültme</h2>
<p>Bu yöntem telefonda da bilgisayarda da aynı. Kurulum yok, üyelik yok. Bir şeyi özellikle söyleyeyim: bu aracı yazarken dosyanın hiçbir sunucuya gitmemesini şart koştum. Kimlik, tapu, diploma gibi belgeleri tanımadığın bir siteye yüklemek bana hep ters gelmişti. Sıkıştırma senin cihazının işlemcisinde yapılıyor.</p>
${steps([
  { t: "Aracı aç.", d: `<a href="/pdf-sikistirma/">PDF sıkıştırma</a> sayfasına gir. Ekranın üstünde "Küçültülecek PDF'i buraya bırak" yazan geniş bir alan görürsün.` },
  { t: "PDF'i seç.", d: "Bilgisayarda dosyayı alana sürükle. Telefonda \"PDF seç\" düğmesine dokun; iPhone'da Dosyalar, Android'de İndirilenler ya da Drive açılır." },
  { t: "Seviyeyi seç.", d: "Dört seviye var: Kayıpsız, Hafif, Dengeli, Güçlü. Taranmış belge için <strong>Dengeli</strong> ile başla. Metni seçilebilir kalması gereken bir PDF'se (sözleşme, rapor) önce <strong>Kayıpsız</strong>'ı dene." },
  { t: "\"PDF'i sıkıştır\"a bas.", d: "Birkaç saniye içinde önce ve sonra boyutu yan yana çıkar: ör. 14,2 MB → 2,1 MB." },
  { t: "Sonucu aç, kontrol et.", d: "İndirdiğin dosyayı aç ve en küçük yazıyı (T.C. kimlik no, tarih, imza) yakınlaştırıp oku. Okunuyorsa tamam." },
  { t: "Hâlâ büyükse bir seviye artır.", d: "Dengeli yetmediyse Güçlü'yü dene. Güçlü'de küçük yazılar bulanıklaşabilir; bu yüzden 5. adımı atlama." },
])}
${cta({ href: "/pdf-sikistirma/", title: "PDF'ini şimdi küçült", text: "4 seviye, önce/sonra boyutu, kayıt yok. Dosyan cihazından çıkmaz.", btn: "PDF sıkıştırma aracını aç" })}

<h2 id="seviyeler">Hangi seviye ne kadar küçültür?</h2>
<p>Aşağıdaki tablo, kendi denemelerimden çıkan kaba bir yol haritası. Senin dosyan farklı sonuç verebilir; önce/sonra kutusu zaten gerçeği gösteriyor.</p>
${table(["Seviye", "Ne yapar", "Ne zaman seç"], [
  ["Kayıpsız", "Sayfaları resme çevirmez, dosya yapısını temizler", "Word/Excel'den kaydedilmiş, metni seçilebilir PDF'ler"],
  ["Hafif", "Sayfaları yüksek kaliteyle yeniden kaydeder", "Fotoğraflı ama önemli belgeler (portfolyo, katalog)"],
  ["Dengeli", "Okunabilir netlikte, belirgin küçültme", "Taranmış kimlik, diploma, dilekçe, fatura. İlk tercih"],
  ["Güçlü", "En küçük dosya, küçük yazılar yumuşayabilir", "Sınır çok düşükse (ör. 500 KB) ve belge sade ise"],
])}
${note("<strong>Dikkat: metin seçilemez hale gelebilir.</strong> Hafif, Dengeli ve Güçlü seviyelerde sayfalar resme dönüştürülür. Form yüklemesi için bu sorun değildir, kurum belgeyi göz ile okur. Ama PDF'in içinde arama yapman gerekiyorsa orijinalini sakla.", "warn")}

<h2 id="fotograf">Belge PDF değil de fotoğrafsa</h2>
<p>Çoğu insan belgeyi telefonla fotoğraflıyor ve form PDF istiyor. Burada sıra önemli: önce fotoğrafları küçült, sonra PDF yap. Ters sırada yaparsan iki kat iş çıkar.</p>
${steps([
  { t: "Fotoğrafları küçült.", d: `<a href="/resim-kucultme/">Resim küçültme</a> aracında "Hedef KB" yöntemini seç ve sayfa başına 300 KB yaz. En uzun kenarı 1920 px'te bırak. Toplu seçebilirsin.` },
  { t: "Tek PDF yap.", d: `<a href="/jpg-to-pdf/">JPG to PDF</a> aracına küçülen fotoğrafları at, sırayı sürükleyerek düzelt, sayfa boyutunu A4 seç ve "PDF oluştur"a bas.` },
  { t: "Gerekirse son bir sıkıştırma.", d: "4 sayfa × 300 KB ≈ 1,2 MB eder. Sınır 1 MB ise PDF'i bir kez de Dengeli seviyede sıkıştır." },
])}
<p>iPhone'la çekilmiş fotoğraflar <strong>.HEIC</strong> uzantılıysa bazı formlar onları hiç tanımaz. O durumda önce <a href="/heic-to-jpg/">HEIC to JPG</a> ile çevir. Bunu ayrıca <a href="/rehber/iphone-fotografi-jpg-yapma/">iPhone fotoğrafını JPG yapma</a> rehberinde anlattım.</p>
${ad({ id: "yazilim" })}

<h2 id="vesikalik">Vesikalık ve fotoğraf yüklemede KB sınırı</h2>
<p>Bazı başvurular PDF'in yanında ayrıca vesikalık ister ve sınır çok düşüktür: "en fazla 100 KB, 600 × 800 piksel" gibi. Burada iki şey birden isteniyor: dosya boyutu (KB) ve ölçü (piksel). Önce <a href="/resim-boyutlandirma/">resim boyutlandırma</a> ile istenen piksel ölçüsüne getir, sonra resim küçültmede hedef KB'yi yaz. Ölçüsü zaten küçük bir fotoğraf 100 KB'ın altına kalite kaybı olmadan rahatça iner.</p>

<h2 id="hatalar">Sık yapılan hatalar</h2>
<ul>
<li><strong>Ekran görüntüsünü PDF yapmak.</strong> Ekran görüntüsü kenarlarda bildirimleri, saat çubuğunu da taşır ve gereksiz büyüktür. Belgeyi doğrudan çek ya da tara.</li>
<li><strong>Sayfaları ayrı ayrı sıkıştırıp sonra birleştirmek.</strong> Önce <a href="/pdf-birlestirme/">tek PDF'te birleştir</a>, sonra bir kez sıkıştır. Hem hızlı hem tutarlı.</li>
<li><strong>Gereksiz sayfayı göndermek.</strong> Boş arka yüzler boyut ekler. <a href="/pdf-sayfa-silme/">PDF sayfa silme</a> ile at.</li>
<li><strong>Yan duran sayfa.</strong> Kurumdaki görevli belgeyi yatırarak okumak zorunda kalır. <a href="/pdf-dondurme/">PDF döndürme</a> ile düzelt.</li>
<li><strong>Kontrol etmeden yüklemek.</strong> Güçlü sıkıştırmada imza ve mühür silikleşebilir. Yüklemeden önce bir kez aç.</li>
</ul>

<h2 id="telefonda">Telefonda yaparken bilmen gerekenler</h2>
<p>iPhone'da indirdiğin PDF "Dosyalar" uygulamasının İndirilenler klasörüne düşer. e-Devlet'te "Dosya seç" dediğinde aynı klasörden seçersin. Android'de Chrome indirmeleri genelde "İndirilenler"dedir. Tarayıcı içinde işlem yaptığın için telefonun internet kotası harcanmaz, ama çok sayfalı (50+) taramalarda eski telefonlar birkaç saniye bekletebilir. O durumda sekmeyi kapatma, işlem kendi cihazında sürüyor.</p>
`,
  faq: [
    { q: "e-Devlet PDF yükleme sınırı kaç MB?", a: "Tek bir sınır yok; her kurumun formu kendi sınırını yükleme alanının yanında yazar. Sık görülen değerler 1 MB, 2 MB ve 5 MB'tır. Hedef 2 MB ise güvenli olmak için 1,8 MB civarına in." },
    { q: "PDF boyutunu kaliteyi bozmadan nasıl küçültürüm?", a: "Metinli PDF'lerde Kayıpsız seviyeyi kullan; içerik değişmez. Taranmış belgelerde Dengeli seviye yaklaşık 150 DPI netlik bırakır, ekranda okumak için fark edilmez." },
    { q: "Telefonda PDF küçültmek için uygulama indirmem gerekir mi?", a: "Hayır. PDF sıkıştırma aracı telefon tarayıcısında çalışır; PDF'i seçip seviyeyi belirlemen yeterli. Dosya cihazından çıkmaz." },
    { q: "Sıkıştırdıktan sonra PDF'teki yazıyı neden seçemiyorum?", a: "Hafif, Dengeli ve Güçlü seviyeler sayfaları resme dönüştürerek küçültür. Form yüklemesinde sorun olmaz; metni seçmen gerekiyorsa Kayıpsız seviyeyi kullan ve orijinali sakla." },
    { q: "Fotoğrafı 200 KB'ın altına nasıl düşürürüm?", a: "Resim küçültme aracında Hedef KB yöntemini seç ve 200 yaz. Araç kaliteyi ve gerekirse çözünürlüğü otomatik ayarlayarak her dosyayı bu sınırın altına indirir." },
  ],
  howto: {
    name: "e-Devlet için PDF boyutu nasıl küçültülür?",
    time: "PT3M",
    tools: ["Web tarayıcısı", "PDF sıkıştırma aracı"],
    steps: [
      { n: "Sınırı öğren", t: "Yükleme alanının yanındaki en fazla MB bilgisini oku.", anchor: "sinir" },
      { n: "PDF'i araca bırak", t: "PDF sıkıştırma sayfasında dosyayı seç ya da sürükle.", anchor: "adim-adim" },
      { n: "Dengeli seviyeyi seç", t: "Taranmış belgeler için Dengeli, metinli PDF için Kayıpsız seviyeyi seç.", anchor: "seviyeler" },
      { n: "Sıkıştır ve kontrol et", t: "PDF'i sıkıştır butonuna bas, indirilen dosyada en küçük yazıyı yakınlaştırıp oku.", anchor: "adim-adim" },
      { n: "Gerekirse Güçlü seviyeyi dene", t: "Dosya hâlâ sınırın üstündeyse bir seviye artır ve yeniden kontrol et.", anchor: "seviyeler" },
    ],
  },
  related: ["birden-fazla-fotografi-tek-pdf-yapma", "iphone-fotografi-jpg-yapma", "chatgpt-ile-excel-formulu-yazdirma"],
  sideTool: { href: "/pdf-sikistirma/", name: "PDF sıkıştırma", desc: "PDF boyutunu küçült, önce/sonra gör", icon: "↧" },
  adSide: "egitim-ai",
  adCtx: "pdf",
};
