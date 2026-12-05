import { cta, ad, note, steps, table } from "../lib.mjs";

export default {
  order: 21,
  slug: "internet-hizi-kac-olmali",
  cat: "teknik",
  keyword: "internet hızı kaç olmalı",
  secondary: ["internet hızı nasıl ölçülür", "iyi internet hızı kaç mbps", "ping kaç olmalı", "mbps mb/s farkı", "internet hızı düşük ne yapmalı", "taahhüt edilen hız altında"],
  title: "İnternet Hızı Kaç Olmalı? Doğru Ölçüm ve Mbps Tablosu 2026",
  desc: "Ev için internet hızı kaç olmalı, ping ve yükleme hızı neden önemli, hız testi nasıl doğru yapılır? Kişi sayısına göre Mbps tablosu ve çözümler.",
  h1: "İnternet hızı kaç olmalı? Doğru ölçüm ve kullanıma göre Mbps tablosu",
  crumb: "İnternet hızı kaç olmalı",
  cardText: "Kaç kişiye kaç Mbps, ping ve jitter ne demek, hız testini yanıltan 6 hata.",
  lead: "Paket seçerken ya da \"internetim yavaş\" diye operatörü ararken iki soru var: aslında ne kadar hıza ihtiyacım var ve şu an gerçekte ne kadar alıyorum? İkisini de rakamla cevaplıyorum.",
  short: `<p>Tek kişilik bir ev için 25 Mbps yeterli; 2-3 kişi aynı anda video izleyip görüntülü görüşme yapıyorsa 50-100 Mbps, 4K izleyen ve büyük dosya indiren kalabalık bir ev için 100 Mbps ve üstü rahat ettirir. Hız kadar <strong>ping</strong> (40 ms altı iyi) ve <strong>yükleme hızı</strong> (görüntülü görüşme için en az 5 Mbps) da önemli. Ölçümü kabloyla ve günün farklı saatlerinde yap.</p>`,
  body: `
<h2 id="terimler">Önce terimler: Mbps, MB/s, ping, jitter</h2>
${table(["Terim", "Ne demek", "İyi değer"], [
  ["İndirme (download)", "İnternetten cihazına gelen veri hızı. Video izleme, sayfa açma, dosya indirme", "25 Mbps ve üstü"],
  ["Yükleme (upload)", "Cihazından internete giden hız. Görüntülü görüşme, canlı yayın, buluta yedekleme", "5 Mbps ve üstü"],
  ["Ping (gecikme)", "Bir verinin sunucuya gidip gelme süresi, milisaniye", "40 ms altı"],
  ["Jitter", "Ping'in ne kadar dalgalandığı", "10 ms altı"],
])}
<p><strong>Mbps ile MB/s aynı şey değil.</strong> Operatörler hızı megabit (Mbps) ile satar, bilgisayar indirme hızını megabayt (MB/s) ile gösterir. 1 bayt 8 bittir; yani 100 Mbps bağlantıda bir dosya en iyi ihtimalle saniyede yaklaşık 12,5 MB iner. \"100 meg aldım ama 12 MB ile iniyor\" şikâyetinin çoğu bu karışıklıktan çıkıyor. Dönüşümleri <a href="/mb-gb-cevirme/">MB GB çevirme</a> aracıyla kontrol edebilirsin.</p>

<h2 id="kac-mbps">Hangi iş kaç Mbps ister?</h2>
<p>Aşağıdaki değerler tek bir kullanım için gereken yaklaşık hızlardır. Platformların kendi yardım sayfalarındaki önerilere yakın tuttum; gerçekte biraz pay bırakmak iyi olur.</p>
${table(["Kullanım", "Yaklaşık gereken hız", "Not"], [
  ["Web, e-posta, WhatsApp", "1-5 Mbps", "Hızdan çok ping hissedilir"],
  ["HD (1080p) video izleme", "5 Mbps", "Netflix ve YouTube'un HD önerisi bu civarda"],
  ["4K video izleme", "15-25 Mbps", "Platforma göre değişir; 4K HDR daha fazla ister"],
  ["Görüntülü görüşme (Zoom, Meet, Teams)", "İndirme ve yükleme 3-4 Mbps", "Yükleme hızı ve jitter kritik"],
  ["Online oyun", "5-10 Mbps", "Asıl önemli olan ping: 40 ms altı rahat, 100 ms üstü hissedilir"],
  ["Canlı yayın (1080p)", "Yükleme 6-10 Mbps", "Yükleme hızı düşük paketlerde en çok burada sorun çıkar"],
  ["Büyük dosya, oyun indirme", "Ne kadar yüksek o kadar iyi", "50 GB'lık oyun 100 Mbps'de yaklaşık bir saat sürer"],
])}

<h2 id="ev-icin">Ev için hesap: kişi sayısı ve aynı anda yapılan işler</h2>
<p>Hız ihtiyacı evdeki toplam kullanıma göre toplanır. Akşam saat 21.00'de evde aynı anda ne oluyor, onu düşün: biri dizi izliyor, biri telefonda Instagram'da, biri görüntülü görüşmede, arka planda telefonlar fotoğraf yedekliyor.</p>
${table(["Ev", "Tipik kullanım", "Önerilen paket"], [
  ["1 kişi", "Video, sosyal medya, ara sıra görüşme", "25-35 Mbps"],
  ["2-3 kişi", "Aynı anda 2 HD yayın + görüşme", "50 Mbps"],
  ["3-4 kişi, evden çalışan var", "4K yayın + görüşme + oyun", "100 Mbps"],
  ["5+ kişi ya da yoğun indirme", "Birden fazla 4K, oyun indirme, canlı yayın", "100 Mbps üstü, mümkünse fiber"],
])}
<p>Paket hızı tek başına bir şey söylemez; modemin evin içinde dağıttığı Wi-Fi de en az o kadar önemli. 100 Mbps paketin, modemden iki duvar ötede 20 Mbps olarak gelmesi çok sık görülür.</p>

<h2 id="olcum">İnternet hızı nasıl doğru ölçülür?</h2>
${steps([
  { t: "Mümkünse kabloyla bağlan.", d: "Laptop'u Ethernet kablosuyla modeme tak. Böylece paketin hızını ölçersin; Wi-Fi'yi ayrıca ölçersin." },
  { t: "Diğer cihazları durdur.", d: "Evde biri 4K izlerken ya da bilgisayar güncelleme indirirken yapılan ölçüm düşük çıkar." },
  { t: "VPN'i kapat.", d: "VPN trafiği başka bir ülkeden dolaştırır; hızı düşürür, ping'i yükseltir. Açık olup olmadığından emin değilsen <a href=\"/ip-adresim/\">IP adresim</a> sayfasında görünen konuma bak." },
  { t: "Testi başlat.", d: "<a href=\"/internet-hiz-testi/\">İnternet hız testi</a> önce ping ve jitter'ı, sonra 8'er saniye indirme ve yükleme hızını ölçer. Yaklaşık 20 saniye sürer." },
  { t: "Farklı saatlerde tekrarla.", d: "Sabah, öğle ve akşam 20.00-23.00 arası birer ölçüm. Akşam düşüşü varsa sorun operatör tarafındaki yoğunluktur." },
  { t: "Sonuçları sakla.", d: "Tarih, saat ve değerleri not et ya da ekran görüntüsü al. Operatörle konuşurken elinde bu liste olsun." },
])}
${cta({ href: "/internet-hiz-testi/", title: "İndirme, yükleme, ping ve jitter: 20 saniyede", text: "Kayıt yok, uygulama yok. Sonuç 4K, oyun ve görüntülü görüşme için yeterli mi, hemen söyler. Son testlerin tarayıcında saklanır.", btn: "Hız testini başlat", ghost: { href: "/ip-adresim/", label: "IP adresimi göster" } })}
${note("<strong>Farklı test siteleri farklı sonuç verir.</strong> Her test başka bir sunucuya bağlanır ve hesaplama yöntemi farklıdır. Birkaç Mbps'lik fark normaldir. Tek bir ölçüme değil, aynı aracın farklı saatlerdeki ortalamasına bak.", "tip")}

<h2 id="dusuk">Ölçüm düşük çıkıyorsa: önce evin içine bak</h2>
${table(["Durum", "Muhtemel sebep", "Dene"], [
  ["Kabloyla hızlı, Wi-Fi ile yavaş", "Modem uzak, duvar, kalabalık kanal", "Modemi evin ortasına al, 5 GHz ağa bağlan, gerekirse mesh ya da ikinci erişim noktası"],
  ["Her yerde yavaş, sadece akşam", "Operatör tarafında yoğunluk", "Farklı günlerde akşam ölçümlerini kaydet, operatöre bildir"],
  ["Her saatte paket hızının çok altında", "Hat, altyapı ya da modem sorunu", "Modemi yeniden başlat, arıza kaydı aç"],
  ["Hız iyi ama görüşmede ses kesiliyor", "Ping ya da jitter yüksek", "Kabloyla bağlan, aynı anda indirme yapma"],
  ["Tek cihazda yavaş", "Cihazın Wi-Fi kartı, eski sürücü, arka planda güncelleme", "Başka bir cihazla karşılaştır"],
])}
<p>Modemi yeniden başlatmak gerçekten işe yarar: güç kablosunu çek, 30 saniye bekle, geri tak. Modem birkaç haftadır kapanmadıysa bu bile fark yaratabilir. 2,4 GHz ağ daha uzağa gider ama yavaştır ve komşu ağlarla karışır; aynı odadaysan 5 GHz'i seç.</p>
${ad({ ctx: "genel" })}

<h2 id="hak">Taahhüt edilen hız gelmiyorsa hakların</h2>
<p>Tüketici Hakları Yönetmeliği'nde 2022'de yapılan değişiklikle, taahhüt edilen hız Bilgi Teknolojileri ve İletişim Kurumu'nun (BTK) belirlediği adrese dayalı hız ölçüm ölçütlerine göre sağlanamıyorsa abonenin taahhüdünü cayma bedeli ödemeden sonlandırabildiği haberlere yansıdı. Cihaz bedelinin kalan kısmı bu kapsamın dışında kalabiliyor. Yapman gerekenler:</p>
<ol>
<li>Farklı gün ve saatlerde, kabloyla yaptığın ölçümleri tarih ve saatiyle kaydet.</li>
<li>Operatörün müşteri hizmetlerine arıza ve hız kaydı aç, kayıt numarasını al.</li>
<li>Çözülmezse yazılı başvuru yap; sonuç alamazsan BTK'ya ve tüketici hakem heyetine başvurabilirsin.</li>
</ol>
${note("Bu bölüm bilgi amaçlıdır. Ölçüm şartları ve cayma bedeli kuralları sözleşmeye ve güncel mevzuata göre değişebilir; başvurmadan önce BTK'nın ve operatörünün güncel metinlerini kontrol et.", "warn")}

<h2 id="paket">Paket seçerken 4 soru</h2>
<ul>
<li><strong>Adresimde hangi altyapı var?</strong> Fiber, VDSL ve ADSL'in ulaşabildiği hızlar çok farklı. Operatörlerin sitesindeki altyapı sorgulamada adresini gir; \"100 Mbps\" paketi alsan da hattın taşıyabileceği hız sınırlı olabilir.</li>
<li><strong>Yükleme hızı kaç?</strong> Evden çalışıyorsan, canlı yayın yapıyorsan ya da büyük dosya gönderiyorsan paketin yükleme hızını mutlaka sor.</li>
<li><strong>Taahhüt kaç ay, cayma bedeli nasıl hesaplanıyor?</strong> Kampanyalı fiyat taahhüt bitince ne olacak?</li>
<li><strong>Modem dahil mi, Wi-Fi standardı ne?</strong> Eski bir modem yüksek hızlı paketi evin içine taşıyamaz.</li>
</ul>
`,
  faq: [
    { q: "İyi bir internet hızı kaç Mbps?", a: "Tek kişi için 25 Mbps, 2-3 kişilik bir ev için 50 Mbps, aynı anda 4K izleyen ve evden çalışan 3-4 kişilik bir ev için 100 Mbps rahat bir değerdir. Görüntülü görüşme için yükleme hızının en az 5 Mbps, ping'in 40 ms altında olması iyi sayılır." },
    { q: "Ping kaç olmalı?", a: "40 ms altı iyi, 40-100 ms arası kabul edilebilir, 100 ms üstü online oyunda ve görüntülü görüşmede gecikme olarak hissedilir. Jitter'ın 10 ms altında olması ses kesilmelerini önler." },
    { q: "100 Mbps internet saniyede kaç MB indirir?", a: "1 bayt 8 bit olduğu için 100 Mbps bağlantı en iyi koşulda saniyede yaklaşık 12,5 MB indirir. Pratikte sunucu ve Wi-Fi koşullarına göre biraz daha düşük olur." },
    { q: "İnternet hız testi neden her seferinde farklı çıkıyor?", a: "Evdeki diğer cihazların kullanımı, Wi-Fi sinyali, günün saati ve testin bağlandığı sunucu sonucu değiştirir. Doğru fikir için kabloyla bağlanıp farklı saatlerde birkaç ölçüm alarak ortalamaya bak." },
    { q: "Wi-Fi'de hız neden düşük çıkıyor?", a: "Modemden uzaklık, duvarlar, komşu ağlarla çakışan kanallar ve 2,4 GHz bant hızı düşürür. Modemi evin ortasına almak, 5 GHz ağa bağlanmak ve gerekirse mesh sistem kullanmak en etkili çözümlerdir." },
    { q: "Taahhüt edilen hız gelmezse aboneliği cezasız iptal edebilir miyim?", a: "2022'deki yönetmelik değişikliğine göre hız, BTK'nın belirlediği adrese dayalı ölçüm ölçütlerine göre sağlanamıyorsa cayma bedeli ödemeden fesih hakkı doğabiliyor. Ölçümlerini kaydet, operatöre başvur ve güncel mevzuatı BTK'dan kontrol et." },
  ],
  howto: {
    name: "İnternet hızı doğru nasıl ölçülür?",
    time: "PT5M",
    tools: ["Online internet hız testi", "Ethernet kablosu (önerilir)"],
    steps: [
      { n: "Kabloyla bağlan", t: "Mümkünse bilgisayarı Ethernet kablosuyla modeme bağla.", anchor: "olcum" },
      { n: "Diğer kullanımları durdur", t: "Evdeki diğer cihazlarda video, indirme ve güncellemeleri durdur, VPN'i kapat.", anchor: "olcum" },
      { n: "Testi çalıştır", t: "İnternet hız testinde indirme, yükleme, ping ve jitter değerlerini ölç.", anchor: "olcum" },
      { n: "Farklı saatlerde tekrarla", t: "Sabah, öğle ve akşam yoğun saatlerde ölçümü tekrarla ve sonuçları kaydet.", anchor: "olcum" },
      { n: "Sonucu ihtiyaçla karşılaştır", t: "Ölçülen değerleri evdeki kişi sayısı ve kullanım tablosuyla karşılaştır.", anchor: "ev-icin" },
    ],
  },
  related: ["mikrofon-calismiyor-ne-yapmali", "laptop-kamerasi-calismiyor", "bilgisayarda-ekran-kaydi-nasil-alinir"],
  sideTool: { href: "/internet-hiz-testi/", name: "İnternet hız testi", desc: "İndirme, yükleme, ping, jitter", icon: "↯" },
  adSide: "yazilim",
  adCtx: "genel",
  disclaimer: "Bu rehber bilgi amaçlıdır. Hız önerileri platformların yardım sayfalarındaki değerlere yakın, yuvarlanmış rakamlardır; mevzuat kısmı için BTK ve operatörünün güncel metinlerini kontrol et. Son kontrol: 6 Kasım 2026.",
};
