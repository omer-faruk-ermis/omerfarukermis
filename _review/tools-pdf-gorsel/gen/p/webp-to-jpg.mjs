import { convTool, FACTS_IMG } from "../lib.mjs";
export default {
  cat: "gorsel",
  appCat: "MultimediaApplication",
  title: "WebP to JPG – WebP'yi JPG veya PNG'ye Çevir",
  desc: "Web'den indirdiğin WebP resimleri JPG veya PNG'ye dönüştür, her programda açılsın. Toplu dönüştürme, kalite ayarı ve ZIP indirme; işlem tarayıcında.",
  ogTitle: "WebP to JPG — açılmayan resimleri düzelt",
  ogDesc: "WebP'yi JPG ya da PNG yap, toplu çevir, ZIP indir. Yükleme yok.",
  appName: "WebP to JPG Dönüştürücü",
  crumb: "WebP to JPG",
  h1: "WebP to JPG dönüştürücü",
  lead: "Google görsellerden ya da sitelerden indirdiğin WebP dosyaları açılmıyor mu? JPG veya PNG'ye çevir, her programda açılsın.",
  features: ["WebP → JPG toplu dönüştürme", "WebP → PNG (şeffaflık korunur)", "JPG kalite ayarı", "ZIP indirme", "Tarayıcıda çalışır"],
  pills: ["JPG veya PNG", "Toplu çevirme", "ZIP indirme"],
  tool: convTool({ conv: "webp-jpg", from: "WebP", fmtChoice: true, bg: true, hint: "Birden fazla WebP seçebilirsin" }),
  steps: ["WebP dosyalarını seç ya da sürükle.", "Çıktıyı seç: JPG (küçük) ya da PNG (şeffaflık korunur).", "<b>Çevir</b>'e bas, dosyaları indir."],
  facts: FACTS_IMG,
  preload: "jszip",
  scripts: ["/assets/js/img-convert.js"],
  prose: `
          <h2>WebP nedir, neden açılmıyor?</h2>
          <p>WebP, Google'ın web sayfalarını hızlandırmak için geliştirdiği bir resim formatıdır. Aynı görüntüyü JPG'den yaklaşık %25-35 daha küçük saklar; bu yüzden Google Görseller, haber siteleri, e-ticaret siteleri ve WordPress temaları resimleri giderek daha çok WebP olarak sunar. Sorun, sağ tıklayıp kaydettiğin dosyanın da WebP olmasıdır. Eski Windows fotoğraf görüntüleyicileri, bazı Office sürümleri, e-Devlet ve kurum formları, baskı firmaları ve birçok mobil uygulama WebP kabul etmez. Çözüm basit: dosyayı JPG ya da PNG'ye çevirmek.</p>
          <h3>Nasıl çevrilir?</h3>
          <ol>
            <li>WebP dosyalarını yukarıdaki alana sürükle ya da seç. Aynı anda onlarca dosya ekleyebilirsin.</li>
            <li>Çıktı formatını seç. Fotoğraflar için <b>JPG</b>, logo ve şeffaf arka planlı görseller için <b>PNG</b>.</li>
            <li>JPG seçtiysen kaliteyi ayarla (%85 önerilir) ve şeffaf alanlar varsa hangi renkle doldurulacağını belirle.</li>
            <li><b>Çevir</b>'e bas. Tek dosya doğrudan iner, birden fazlası ZIP olarak gelir.</li>
          </ol>
          <h3>JPG mi PNG mi?</h3>
          <table>
            <tr><th>WebP içeriği</th><th>Önerilen çıktı</th><th>Neden?</th></tr>
            <tr><td>Fotoğraf, ürün görseli</td><td>JPG</td><td>Küçük dosya, her yerde açılır</td></tr>
            <tr><td>Logo, ikon, şeffaf arka plan</td><td>PNG</td><td>Şeffaflık korunur</td></tr>
            <tr><td>Ekran görüntüsü, yazılı görsel</td><td>PNG</td><td>Yazılar keskin kalır</td></tr>
            <tr><td>Forma yüklenecek görsel</td><td>JPG</td><td>Kurumlar çoğunlukla JPG ister</td></tr>
          </table>
          <h3>Hareketli WebP</h3>
          <p>WebP, GIF gibi animasyon da içerebilir. JPG ve PNG tek kareli formatlar olduğu için hareketli WebP dosyalarında yalnız ilk kare dönüştürülür. Animasyonu korumak gerekiyorsa dosyayı WebP olarak bırakmak en iyisi.</p>
          <h3>WebP'yi hiç indirmemek mümkün mü?</h3>
          <p>Bazı tarayıcı eklentileri resmi doğrudan JPG olarak kaydetmeyi sağlar, ama her bilgisayara eklenti kurmak pratik değil. Ayrıca site WebP'den başka format sunmuyorsa eklenti de arka planda aynı dönüşümü yapar. En kısa yol, WebP'yi indirip bu sayfaya bırakmaktır; toplu çeviri sayesinde bir ürün sayfasındaki tüm görselleri tek seferde JPG yapabilirsin.</p>
          <h3>Dosyalar nerede işleniyor?</h3>
          <p>Senin tarayıcında. Modern tarayıcılar WebP'yi zaten okuyabildiği için dönüştürme, resmi bir tuvale çizip JPG ya da PNG olarak yeniden kaydetmekten ibarettir; bunun için dosyanı bir sunucuya göndermeye gerek yok. Bu araç da göndermez. Sayfa açıldıktan sonra internet kesilse bile dönüştürme çalışır.</p>
          <p>Çevirdiğin görselleri küçültmek için <a href="/resim-kucultme/">resim küçültme</a>, ölçüsünü değiştirmek için <a href="/resim-boyutlandirma/">resim boyutlandırma</a>, birden fazla görseli PDF yapmak için <a href="/jpg-to-pdf/">JPG to PDF</a> aracını kullanabilirsin. PNG dosyaların varsa <a href="/png-to-jpg/">PNG to JPG</a> da aynı şekilde çalışır.</p>
          <h3>Sık yapılan hatalar</h3>
          <p>Logoları ya da şeffaf zeminli ürün görsellerini JPG'ye çevirmek, şeffaf alanları seçtiğin renkle doldurur; şeffaflık lazımsa PNG seç. Dosyanın uzantısını elle <code>.jpg</code> yapmak da çözüm değildir: içerik WebP olarak kalır ve dosyayı kabul etmeyen program yine açamaz. Gerçek dönüşüm, resmin yeniden kodlanmasıyla olur; bu araç tam olarak bunu yapar. Çevirdikten sonra dosya boyutu biraz artabilir; bu normaldir, çünkü JPG aynı görüntüyü WebP kadar verimli saklayamaz.</p>`,
  faq: [
    ["WebP nedir, neden JPG'ye çevrilir?", "Google'ın web için geliştirdiği resim formatıdır; bazı eski programlar ve siteler WebP kabul etmediği için JPG'ye çevrilir."],
    ["WebP'yi PNG'ye de çevirebilir miyim?", "Evet, çıktı formatı olarak JPG veya PNG seçebilirsin; PNG şeffaflığı korur."],
    ["Hareketli WebP destekleniyor mu?", "Hareketli WebP dosyalarında yalnızca ilk kare dönüştürülür."],
    ["WebP dosyalarım bir yere yükleniyor mu?", "Hayır. Dönüştürme tarayıcında yapılır; dosyaların cihazından çıkmaz."],
    ["WebP to JPG ücretli mi?", "Hayır. Kayıt, filigran veya dosya sayısı sınırı yoktur; tüm dönüştürmeler ücretsizdir ve tarayıcında yapılır."],
  ],
};
