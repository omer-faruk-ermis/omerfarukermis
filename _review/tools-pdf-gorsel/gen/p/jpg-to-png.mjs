import { convTool, FACTS_IMG } from "../lib.mjs";
export default {
  cat: "gorsel",
  appCat: "MultimediaApplication",
  title: "JPG to PNG – JPG'yi PNG'ye Çevir (Toplu, Ücretsiz)",
  desc: "JPG ve JPEG resimleri kayıpsız PNG formatına dönüştür. Toplu çevirme, ZIP indirme, kayıt yok. Dönüştürme tarayıcında yapılır; dosyan yüklenmez.",
  ogTitle: "JPG to PNG — kayıpsız ve toplu",
  ogDesc: "JPG resimleri PNG yap, ZIP olarak indir. Dosyalar cihazından çıkmaz.",
  appName: "JPG to PNG Dönüştürücü",
  crumb: "JPG to PNG",
  h1: "JPG to PNG dönüştürücü",
  lead: "JPG ve JPEG fotoğrafları PNG'ye çevir. Daha fazla bozulma olmadan düzenlemeye, tasarım programlarına ve PNG isteyen sitelere hazır.",
  features: ["JPG/JPEG → PNG toplu dönüştürme", "Kayıpsız PNG çıktısı", "EXIF yönü düzeltme", "ZIP indirme", "Tarayıcıda çalışır"],
  pills: ["Kayıpsız çıktı", "Toplu çevirme", "ZIP indirme"],
  tool: convTool({ conv: "jpg-png", from: "JPG", q: false, hint: "JPG ve JPEG · birden fazla seçebilirsin" }),
  steps: ["JPG dosyalarını seç ya da sürükle.", "<b>Çevir</b>'e bas.", "PNG'leri tek tek ya da ZIP olarak indir."],
  facts: FACTS_IMG,
  preload: "jszip",
  scripts: ["/assets/js/img-convert.js"],
  prose: `
          <h2>JPG'yi PNG'ye ne zaman çevirmelisin?</h2>
          <p>JPG fotoğraflar için tasarlanmış, kayıplı bir formattır: her kaydedişte görüntü biraz daha bozulur. PNG ise kayıpsızdır; dosyayı ne kadar açıp kaydedersen kaydet pikseller değişmez. Şu durumlarda JPG'yi PNG'ye çevirmek mantıklıdır:</p>
          <ul>
            <li>Resmi bir tasarım programında (Canva, Photoshop, Figma) defalarca düzenleyip kaydedeceksen.</li>
            <li>Bir site, uygulama ya da baskı firması özellikle PNG istiyorsa.</li>
            <li>Üzerine yazı, ok, işaret ekleyeceğin ekran görüntülerinde keskin kenar istiyorsan.</li>
            <li>Sonradan arka planını silip şeffaf yapmayı planlıyorsan.</li>
          </ul>
          <h3>Nasıl kullanılır?</h3>
          <p>JPG dosyalarını yukarıya bırak, <b>Çevir</b>'e bas. Tek dosya hemen iner; birden fazla dosyada tüm PNG'ler tek ZIP içinde gelir. Listede her dosyanın eski ve yeni boyutunu görürsün. Telefonla çekilmiş fotoğraflardaki yön bilgisi (EXIF) uygulanır, bu yüzden dik çekilen fotoğraf PNG'de yan durmaz.</p>
          <h3>PNG dosyası neden daha büyük?</h3>
          <p>Bu normal. JPG, gözün fark etmeyeceği ayrıntıları atarak küçülür; PNG her pikseli olduğu gibi saklar. Bir telefon fotoğrafı JPG olarak 2-3 MB ise PNG olarak 8-15 MB olabilir. Dönüştürme kaliteyi artırmaz: JPG'de kaybolmuş ayrıntı geri gelmez, sadece bundan sonra kaybolmaz.</p>
          <table>
            <tr><th></th><th>JPG</th><th>PNG</th></tr>
            <tr><td>Sıkıştırma</td><td>Kayıplı</td><td>Kayıpsız</td></tr>
            <tr><td>Şeffaflık</td><td>Yok</td><td>Var</td></tr>
            <tr><td>Fotoğraf boyutu</td><td>Küçük</td><td>Büyük (3-5 kat)</td></tr>
            <tr><td>Yazı, logo, çizim</td><td>Kenarlarda bozulma</td><td>Keskin</td></tr>
            <tr><td>En iyi kullanım</td><td>Fotoğraf, web, paylaşım</td><td>Grafik, ekran görüntüsü, düzenleme</td></tr>
          </table>
          <h3>Şeffaf arka plan olur mu?</h3>
          <p>Hayır; JPG'de şeffaflık bilgisi olmadığı için PNG'ye çevirmek arka planı kendiliğinden saydam yapmaz. Bunun için <a href="/arka-plan-silme/">arka plan silme</a> aracını kullan; o araç da tamamen tarayıcında çalışır ve sonucu şeffaf PNG olarak verir.</p>
          <h3>Telefonda kullanım</h3>
          <p>Araç Android ve iPhone tarayıcılarında da çalışır. <b>JPG seç</b>'e dokunduğunda galeri açılır; birden fazla fotoğrafı aynı anda işaretleyebilirsin. Dönüşen PNG'ler İndirilenler klasörüne kaydedilir. iPhone'da birden fazla dosya ZIP olarak iner; Dosyalar uygulamasında ZIP'e dokununca klasör olarak açılır. Telefonda çok büyük fotoğrafları (48 MP ve üzeri) PNG yapmak birkaç saniye sürebilir, çünkü her piksel kayıpsız saklanır.</p>
          <h3>Gizlilik</h3>
          <p>Fotoğrafların bir sunucuya yüklenmez. Dönüştürme tarayıcının kendi resim motoruyla cihazında yapılır; internet yalnız sayfayı ve araç bileşenlerini açmak için kullanılır; sonrasında bağlantı kesilse bile çevirme çalışır. Çok sayıda dosyayı aynı anda çevirebilirsin, tek sınır cihazının belleğidir.</p>
          <p>PNG'leri yeniden küçültmek için <a href="/png-to-jpg/">PNG to JPG</a>, boyut ve ölçü ayarı için <a href="/resim-kucultme/">resim küçültme</a> ve <a href="/resim-boyutlandirma/">resim boyutlandırma</a> araçlarına bakabilirsin.</p>
          <h3>Sık yapılan hatalar</h3>
          <p>Bir forma yüklemek için boyut küçültmek istiyorsan JPG'yi PNG'ye çevirmek ters etki yapar; dosya büyür. Böyle durumlarda <a href="/resim-kucultme/">resim küçültme</a> aracını kullan. PNG'ye çevirmek bulanık bir fotoğrafı da netleştirmez; yalnız bundan sonra yapacağın düzenlemelerde yeni kayıp olmasını engeller. Arka planı şeffaf yapmak istiyorsan PNG'ye çevirmek yetmez, ayrıca arka planın silinmesi gerekir. Tasarım programına aktaracağın görsellerde ise PNG doğru seçim; katmanlar arasında taşıdıkça kalite kaybı birikmez.</p>`,
  faq: [
    ["JPG'yi PNG'ye çevirmek kaliteyi artırır mı?", "Hayır. JPG'de kaybolan ayrıntı geri gelmez; PNG yalnız bundan sonraki kayıtlarda yeni kayıp olmasını engeller."],
    ["PNG dosyası neden JPG'den büyük çıkıyor?", "PNG kayıpsız olduğu için her pikseli saklar. Fotoğraflarda PNG dosyası JPG'nin 3-5 katı olabilir; bu normaldir."],
    ["JPG'yi PNG yapınca arka plan şeffaf olur mu?", "Hayır. Şeffaf arka plan için arka plan silme aracını kullanman gerekir; o da sonucu şeffaf PNG olarak verir."],
    ["Toplu JPG to PNG yapabilir miyim?", "Evet. İstediğin kadar JPG seç; hepsi PNG'ye çevrilir ve tek ZIP dosyası olarak iner."],
  ],
};
