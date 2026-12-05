import { convTool, FACTS_IMG } from "../lib.mjs";
export default {
  cat: "gorsel",
  appCat: "MultimediaApplication",
  title: "HEIC to JPG – iPhone Fotoğrafını JPG'ye Çevir",
  desc: "iPhone'un HEIC/HEIF fotoğraflarını JPG veya PNG'ye dönüştür. Toplu çevirme ve ZIP indirme. Fotoğrafların cihazından dışarı çıkmaz, yüklenmez.",
  ogTitle: "HEIC to JPG — iPhone fotoğraflarını her yerde aç",
  ogDesc: "HEIC fotoğrafları JPG ya da PNG yap, toplu çevir. Fotoğraflar cihazından çıkmaz.",
  appName: "HEIC to JPG Dönüştürücü",
  crumb: "HEIC to JPG",
  h1: "HEIC to JPG: iPhone fotoğraflarını çevir",
  lead: "Windows'ta açılmayan, forma yüklenmeyen iPhone fotoğraflarını JPG yap. Toplu çevir, ZIP olarak indir; fotoğrafların hiçbir yere gitmez.",
  features: ["HEIC/HEIF → JPG", "HEIC → PNG", "Toplu dönüştürme", "JPG kalite ayarı", "ZIP indirme", "Tarayıcıda çalışır"],
  pills: ["iPhone HEIC", "Toplu çevirme", "Fotoğraflar yüklenmez"],
  tool: convTool({ conv: "heic-jpg", from: "HEIC", fmtChoice: true, hint: "iPhone'dan aktarılan .heic / .heif dosyaları · birden fazla seçebilirsin" }),
  steps: ["HEIC fotoğrafları seç ya da sürükle.", "JPG veya PNG seç, kaliteyi ayarla.", "<b>Çevir</b>'e bas; fotoğraflar tek tek ya da ZIP olarak iner."],
  facts: FACTS_IMG,
  preload: "heic2any jszip",
  scripts: ["/assets/js/img-convert.js"],
  prose: `
          <h2>HEIC dosyası nedir?</h2>
          <p>HEIC (High Efficiency Image Container), iPhone'ların iOS 11'den beri varsayılan olarak kullandığı fotoğraf formatıdır. Aynı kalitedeki bir fotoğrafı JPG'nin yaklaşık yarısı kadar yer kaplayarak saklar; bu yüzden Apple onu tercih eder. Sorun şu ki Windows'un eski sürümleri, birçok web sitesi, e-Devlet ve okul sistemleri, baskı firmaları ve Android telefonlar HEIC'i doğrudan açamaz. Fotoğrafı bilgisayara aktardığında "bu dosya açılamıyor" uyarısı görüyorsan çözüm onu JPG'ye çevirmektir.</p>
          <h3>HEIC'i JPG'ye çevirme adımları</h3>
          <ol>
            <li>HEIC dosyalarını yukarıdaki alana bırak. iPhone'da bu sayfayı açtıysan <b>HEIC seç</b>'e dokunup Fotoğraflar'dan da seçebilirsin.</li>
            <li>Çıktı formatını seç: paylaşım ve formlar için <b>JPG</b>, düzenleme için <b>PNG</b>.</li>
            <li>JPG kalitesini ayarla. %85 orijinalden ayırt edilemez, dosya boyutu da makul kalır.</li>
            <li><b>Çevir</b>'e bas. Tek fotoğraf hemen iner, çok sayıda fotoğraf ZIP olarak gelir.</li>
          </ol>
          <p>İlk HEIC dosyasında araç yaklaşık 1,3 MB'lık bir çözücü kütüphanesi indirir; sonraki dosyalar daha hızlı işlenir. Safari gibi HEIC'i kendisi okuyabilen tarayıcılarda bu adıma gerek kalmaz.</p>
          <h3>iPhone'da fotoğrafları JPG çekmek</h3>
          <p>Her seferinde çevirmek istemiyorsan iPhone'u doğrudan JPG çekecek şekilde ayarlayabilirsin: <b>Ayarlar → Kamera → Formatlar → En Uyumlu</b>. Bu ayardan sonra çekilen fotoğraflar JPG, videolar H.264 olarak kaydedilir; dosyalar biraz daha fazla yer kaplar. Bilgisayara aktarırken otomatik dönüşüm için <b>Ayarlar → Fotoğraflar → Mac'e veya PC'ye Aktar → Otomatik</b> seçeneği de işe yarar.</p>
          <h3>Fotoğrafların neden güvende?</h3>
          <p>Kişisel fotoğraflar en hassas dosyalardır. Çoğu online HEIC dönüştürücü fotoğrafı kendi sunucusuna yükleyip orada çevirir. Bu araçta ise dönüştürme <code>heic2any</code> kütüphanesiyle tamamen senin tarayıcında yapılır; fotoğraf telefonundan ya da bilgisayarından dışarı çıkmaz. Sayfa açıldıktan sonra çözücü kütüphane arka planda yüklenir; sonrasında internet kesilse bile dönüştürme çalışır.</p>
          <h3>Windows'ta HEIC açmanın diğer yolları</h3>
          <p>Windows 10 ve 11'de Microsoft Store'dan "HEIF Görüntü Uzantıları" ile "HEVC Video Uzantıları" kurulursa Fotoğraflar uygulaması HEIC dosyalarını açabilir; ancak HEVC uzantısı bazı bilgisayarlarda ücretlidir ve dosyayı JPG'ye dönüştürmez. Bir forma yükleyecek, e-postayla gönderecek ya da baskıya verecek olsan da yine JPG gerekir. Bu sayfa kurulum istemeden, ücretsiz ve tarayıcıdan aynı işi görür.</p>
          <h3>Bilmen gerekenler</h3>
          <ul>
            <li>Canlı Fotoğraf (Live Photo) HEIC dosyalarında yalnız ana kare dönüştürülür.</li>
            <li>Konum, tarih ve kamera bilgisi gibi EXIF verileri JPG'ye aktarılmaz; paylaşım için bu bir avantajdır.</li>
            <li>Çok büyük toplu işlemlerde (100+ fotoğraf) bilgisayar telefondan daha hızlıdır.</li>
          </ul>
          <p>Çevirdiğin fotoğrafları küçültmek için <a href="/resim-kucultme/">resim küçültme</a>, tek PDF yapmak için <a href="/jpg-to-pdf/">JPG to PDF</a>, ölçüsünü değiştirmek için <a href="/resim-boyutlandirma/">resim boyutlandırma</a> aracını kullanabilirsin.</p>
          <h3>Sık yapılan hatalar</h3>
          <p>Dosya uzantısını elle <code>.jpg</code> yapmak HEIC'i JPG'ye çevirmez; içerik aynı kalır ve dosya yine açılmaz. Bir diğer hata, iPhone'dan fotoğrafları e-postayla "Gerçek boyut" yerine küçültülmüş göndermek ve ardından çevirmek; kalite baştan düşmüş olur. En iyisi orijinal HEIC dosyalarını kabloyla, AirDrop'la ya da iCloud'dan indirip burada çevirmektir.</p>`,
  faq: [
    ["HEIC dosyası nedir?", "iPhone'ların varsayılan fotoğraf formatıdır; JPG'ye göre daha küçük ama Windows ve birçok sitede doğrudan açılmaz."],
    ["iPhone'da fotoğrafları JPG çekebilir miyim?", "Evet: Ayarlar > Kamera > Formatlar > \"En Uyumlu\" seçilirse fotoğraflar JPG olarak kaydedilir."],
    ["Fotoğraflarım yükleniyor mu?", "Hayır, dönüştürme cihazında yapılır; fotoğrafların hiçbir sunucuya gönderilmez."],
    ["Birden fazla HEIC'i aynı anda çevirebilir miyim?", "Evet. İstediğin kadar HEIC fotoğrafı seç; hepsi JPG'ye çevrilir ve tek ZIP dosyası olarak iner."],
  ],
};
