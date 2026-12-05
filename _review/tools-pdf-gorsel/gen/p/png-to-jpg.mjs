import { convTool, FACTS_IMG } from "../lib.mjs";
export default {
  cat: "gorsel",
  appCat: "MultimediaApplication",
  title: "PNG to JPG – PNG'yi JPG'ye Çevir (Toplu, Ücretsiz)",
  desc: "PNG resimlerini kalite ayarıyla JPG'ye dönüştür, toplu çevirip ZIP indir. Şeffaf alan için arka plan rengi seç. Dosyan hiçbir yere yüklenmez.",
  ogTitle: "PNG to JPG — toplu ve kalite ayarlı",
  ogDesc: "PNG'leri JPG yap, şeffaf alana renk seç, ZIP indir. Tarayıcıda çalışır.",
  appName: "PNG to JPG Dönüştürücü",
  crumb: "PNG to JPG",
  h1: "PNG to JPG dönüştürücü",
  lead: "PNG'yi JPG'ye çevir; fotoğraflarda dosya boyutu genelde 3-5 kat küçülür. Kaliteyi sen seç, şeffaf alanların rengini belirle, onlarca dosyayı tek ZIP'te indir.",
  features: ["PNG → JPG toplu dönüştürme", "JPG kalite ayarı", "Şeffaf alan için arka plan rengi", "ZIP indirme", "Tarayıcıda çalışır"],
  pills: ["Toplu çevirme", "Kalite ayarı", "ZIP indirme"],
  tool: convTool({ conv: "png-jpg", from: "PNG", bg: true, hint: "Birden fazla PNG seçebilirsin · Ctrl+V ile ekran görüntüsü yapıştır" }),
  steps: ["PNG dosyalarını seç ya da sürükle.", "Kaliteyi ve şeffaf alan rengini ayarla.", "<b>Çevir</b>'e bas; tek dosya doğrudan, çok dosya ZIP olarak iner."],
  facts: FACTS_IMG,
  preload: "jszip",
  scripts: ["/assets/js/img-convert.js"],
  prose: `
          <h2>PNG'yi JPG'ye neden çevirirsin?</h2>
          <p>PNG kayıpsız bir formattır: ekran görüntüleri, logolar ve çizimler için iyi bir formattır ama fotoğraflarda dosya boyutu çok büyür. 1920 × 1080 bir fotoğraf PNG olarak 3-5 MB tutarken aynı görüntü %85 kaliteli JPG olarak çoğu zaman 300-600 KB'a iner. E-postaya ek yapmak, bir forma yüklemek, web sitesine koymak ya da telefonda yer açmak istiyorsan JPG daha pratiktir. Bazı kurum siteleri ve eski programlar da yalnız JPG kabul eder.</p>
          <h3>Nasıl kullanılır?</h3>
          <ol>
            <li>PNG dosyalarını yukarıdaki alana sürükle ya da <b>PNG seç</b>'e bas. Ekran görüntüsünü kopyaladıysan sayfada <span class="kbd">Ctrl</span>+<span class="kbd">V</span> yapman yeterli.</li>
            <li>JPG kalitesini ayarla. %85 çoğu iş için en iyi denge; çok küçük dosya gerekiyorsa %60-70'e in.</li>
            <li>PNG'nde şeffaf alan varsa (logo, ikon) bu alanların hangi renkle doldurulacağını seç. Varsayılan beyaz.</li>
            <li><b>Çevir</b>'e bas. Tek dosya doğrudan iner, birden fazlası tek ZIP olarak gelir. Listede her dosyanın önceki ve sonraki boyutunu görürsün.</li>
          </ol>
          <h3>Kalite ayarı ne anlama geliyor?</h3>
          <table>
            <tr><th>Kalite</th><th>Görünüm</th><th>Kullanım</th></tr>
            <tr><td>%90-100</td><td>Orijinalden ayırt edilemez</td><td>Baskı, arşiv</td></tr>
            <tr><td>%80-85</td><td>Gözle fark yok, dosya çok daha küçük</td><td>Web, e-posta, sosyal medya</td></tr>
            <tr><td>%60-75</td><td>Yakından bakınca hafif bozulma</td><td>Boyut sınırı olan formlar</td></tr>
            <tr><td>%10-50</td><td>Belirgin bloklaşma</td><td>Yalnız önizleme</td></tr>
          </table>
          <h3>Şeffaflık ne olur?</h3>
          <p>JPG formatı şeffaflığı desteklemez. Bu yüzden PNG'deki saydam pikseller seçtiğin renkle doldurulur. Logoyu beyaz bir belgeye koyacaksan beyaz, koyu bir sunuma koyacaksan sunumun arka plan rengini seçmek en temiz sonucu verir. Şeffaflığın korunması gerekiyorsa dosyayı PNG olarak bırak ya da <a href="/resim-kucultme/">resim küçültme</a> aracında WebP çıktısını dene; WebP hem küçük hem şeffaf olabilir.</p>
          <h3>Ekran görüntülerini JPG yapmak</h3>
          <p>Windows'ta <span class="kbd">Win</span>+<span class="kbd">Shift</span>+<span class="kbd">S</span> ile aldığın ekran görüntüsü panoya PNG olarak kopyalanır. Bu sayfayı açıp <span class="kbd">Ctrl</span>+<span class="kbd">V</span> yaparsan görüntü listeye eklenir, <b>Çevir</b> ile JPG olarak iner; ayrıca dosya kaydetmene gerek kalmaz. Yazı içeren ekran görüntülerinde kaliteyi %90'ın üzerinde tutmak harflerin etrafındaki bulanıklığı önler.</p>
          <h3>Dosyaların güvende</h3>
          <p>Çevirme işlemi tarayıcının yerleşik resim motoruyla, senin cihazında yapılır. Dosyalar hiçbir sunucuya yüklenmez, bir kuyrukta beklemez, sonradan silinmeyi beklemez. Bu yüzden kimlik fotoğrafı, belge taraması ya da müşteri dosyası gibi hassas görselleri de rahatça çevirebilirsin.</p>
          <p>Tersini mi arıyorsun? <a href="/jpg-to-png/">JPG to PNG</a> aracı var. Çevirdiğin JPG'leri tek belge yapmak için <a href="/jpg-to-pdf/">JPG to PDF</a>, ölçüsünü değiştirmek için <a href="/resim-boyutlandirma/">resim boyutlandırma</a> aracını kullanabilirsin.</p>
          <h3>Sık yapılan hatalar</h3>
          <p>Şeffaf logoları beyaz zeminle JPG'ye çevirip koyu bir tasarıma koymak, logonun çevresinde beyaz bir kutu bırakır; böyle durumlarda zemin rengini tasarımın rengine ayarla ya da dosyayı PNG olarak bırak. Bir diğer hata, metin içeren ekran görüntülerinde kaliteyi %70'in altına indirmek; harflerin çevresinde lekeler oluşur. Ekran görüntülerinde %90, fotoğraflarda %80-85 iyi sonuç verir.</p>`,
  faq: [
    ["PNG'yi JPG'ye çevirince ne değişir?", "Dosya boyutu genellikle küçülür; JPG şeffaflığı desteklemediği için şeffaf alanlar seçtiğin renkle doldurulur."],
    ["Toplu dönüştürme yapabilir miyim?", "Evet, çok sayıda PNG'yi aynı anda çevirip tek ZIP olarak indirebilirsin."],
    ["Kaliteyi ayarlayabilir miyim?", "Evet, %10–100 arasında JPG kalitesi seçilebilir; %85 iyi bir dengedir."],
    ["PNG dosyalarım bir sunucuya yükleniyor mu?", "Hayır. Dönüştürme tarayıcında yapılır; dosyaların cihazından çıkmaz."],
  ],
};
