import { dropzone, privacy, fileBar, FACTS_PDF } from "../lib.mjs";
export default {
  cat: "pdf",
  title: "PDF Sıkıştırma – PDF Boyutunu Küçült (Ücretsiz)",
  desc: "PDF dosyasının boyutunu küçült, sıkıştırma seviyesini sen seç, önce ve sonra boyutunu gör. Taranmış belgeler için ideal; dosyan hiçbir yere yüklenmez.",
  ogTitle: "PDF Sıkıştırma — PDF boyutunu MB'den KB'ye düşür",
  ogDesc: "4 seviye, önce/sonra boyut karşılaştırması. PDF dosyan cihazından çıkmaz.",
  appName: "PDF Sıkıştırma Aracı",
  crumb: "PDF sıkıştırma",
  h1: "PDF sıkıştırma: PDF boyutunu küçült",
  lead: "E-postaya sığmayan, forma yüklenmeyen PDF'leri küçült. Seviyeyi seç, önce ve sonra boyutunu karşılaştır, sonucu indir.",
  features: ["Kayıpsız PDF optimizasyonu", "3 seviye görsel sıkıştırma", "Önce/sonra boyut karşılaştırma", "Şifreli PDF açma", "Tarayıcıda çalışır, yükleme yok"],
  pills: ["4 seviye", "Önce / sonra boyutu", "Kayıt yok"],
  tool: `
          <div class="ft" id="tool">
            ${dropzone({ title: "Küçültülecek PDF'yi buraya bırak", hint: "Tek PDF · taranmış belgelerde %50-90 küçülme", btn: "PDF seç", single: true })}
            <div id="work" class="ft" hidden>
              ${fileBar()}
              <div class="field"><span class="label" id="levelL">Sıkıştırma seviyesi</span>
                <div class="seg" id="level" role="group" aria-labelledby="levelL"><button data-v="lossless" aria-pressed="false">Kayıpsız</button><button data-v="light" aria-pressed="false">Hafif</button><button data-v="mid" aria-pressed="true">Dengeli</button><button data-v="strong" aria-pressed="false">Güçlü</button></div>
                <span class="hint" id="lvInfo"></span></div>
              <p class="ft-warn" id="warn"><span><b>Sayfalar resme dönüştürülür.</b> Bu seviyede metin seçilemez ve aranamaz hale gelir; taranmış belgeler ve fotoğraflı PDF'ler için idealdir. Metni korumak istiyorsan <b>Kayıpsız</b>'ı seç.<span id="warnStrong" hidden> Güçlü seviyede küçük yazılar bulanıklaşabilir; önemli belgelerde sonucu açıp kontrol et.</span></span></p>
              <div class="row"><button type="button" class="btn btn--primary btn--lg" id="go">PDF'yi sıkıştır</button></div>
              <div id="res" class="ft-result" hidden></div>
            </div>
            <div id="st"></div>
            ${privacy("Sıkıştırma bu cihazda yapılır; iLovePDF veya Smallpdf'teki gibi bir sunucuya yükleme yok.")}
          </div>`,
  steps: ["PDF dosyasını seç.", "Seviyeyi seç: metin korunsun mu, yoksa en küçük boyut mu?", "<b>PDF'yi sıkıştır</b>'a bas; önce/sonra boyutunu gör, indir."],
  facts: FACTS_PDF,
  preload: "pdfjs pdflib",
  scripts: ["/pdf-sikistirma/app.js"],
  prose: `
          <h2>PDF boyutu nasıl küçültülür?</h2>
          <p>PDF'yi yukarıdaki alana bırak, bir sıkıştırma seviyesi seç ve <b>PDF'yi sıkıştır</b>'a bas. İşlem bitince eski ve yeni boyut yan yana görünür, küçülen dosya otomatik iner. Sonuç seni tatmin etmezse başka bir seviye seçip tekrar dene; orijinal dosyan değişmez.</p>
          <h3>Seviyeler arasındaki fark</h3>
          <table>
            <tr><th>Seviye</th><th>Ne yapar?</th><th>Metin seçilebilir mi?</th><th>Tipik küçülme</th></tr>
            <tr><td>Kayıpsız</td><td>PDF'nin iç yapısını yeniden düzenler, gereksiz nesneleri toplar.</td><td>Evet</td><td>%0-20</td></tr>
            <tr><td>Hafif</td><td>Her sayfayı 144 DPI resim olarak %80 kaliteyle yeniden kodlar.</td><td>Hayır</td><td>%30-70</td></tr>
            <tr><td>Dengeli</td><td>108 DPI, %65 kalite. Taramalar için önerilen ayar.</td><td>Hayır</td><td>%50-85</td></tr>
            <tr><td>Güçlü</td><td>80 DPI, %50 kalite. En küçük dosya.</td><td>Hayır</td><td>%70-90</td></tr>
          </table>
          <p>Hangi seviyenin işe yarayacağı PDF'nin içeriğine bağlı. Telefonla ya da tarayıcıyla taranmış belgeler aslında sayfa büyüklüğünde fotoğraflardır; bunlarda <b>Dengeli</b> seviye 10 MB'lık dosyayı çoğu zaman 1-2 MB'a indirir. Word'den kaydedilmiş, çoğunlukla yazıdan oluşan PDF'ler zaten küçüktür; onları resme çevirmek boyutu büyütebilir. Böyle durumlarda araç sana dosyanın küçülmediğini söyler ve otomatik indirme yapmaz.</p>
          <h3>Neden bazı siteler daha fazla küçültüyor?</h3>
          <p>Sunucu tabanlı araçlar (iLovePDF, Smallpdf, Adobe) PDF'nin içindeki her resmi tek tek bulup yeniden kodlayabilen ağır yazılımlar çalıştırır; metin korunurken resimler küçülür. Bunun bedeli, dosyanın onların sunucusuna yüklenmesidir. Bu araç ise tamamen tarayıcında çalışır: dosyan hiçbir yere gitmez. Kimlik, maaş bordrosu, sağlık raporu, tapu gibi belgelerde bu takası bilerek yapmak iyi olur. Metnin seçilebilir kalması şart değilse (çoğu resmî başvuruda değildir) sonuç sunucu tabanlı araçlarla aynı ölçüde küçük olur.</p>
          <h3>e-Devlet, okul ve iş başvurusu için ipuçları</h3>
          <ul>
            <li>Birçok başvuru sistemi 2 MB, 5 MB ya da 10 MB sınırı koyar. Önce <b>Dengeli</b>'yi dene; sınırın altına inmezse <b>Güçlü</b>'ye geç.</li>
            <li>Belgeyi sıkıştırmadan önce gereksiz sayfaları <a href="/pdf-sayfa-silme/">PDF sayfa silme</a> ile atmak boyutu ayrıca düşürür.</li>
            <li>Fotoğraflardan PDF hazırlıyorsan <a href="/jpg-to-pdf/">JPG to PDF</a> aracında kaliteyi "Dengeli" seçmek, sonradan sıkıştırmaktan daha iyi sonuç verir.</li>
            <li>Sadece fotoğrafları küçültmek istiyorsan <a href="/resim-kucultme/">resim küçültme</a> aracı daha uygun.</li>
            <li>Çok büyük dosyaları parçalara ayırmak için <a href="/pdf-bolme/">PDF bölme</a> aracını kullanabilirsin.</li>
          </ul>
          <h3>Sık yapılan hatalar</h3>
          <p>İmza atılacak ya da üzerinde metin aranacak belgelerde resme çeviren seviyeleri seçmek sorun çıkarabilir; böyle dosyalarda önce <b>Kayıpsız</b>'ı dene. Taranmış belgelerde ise Kayıpsız neredeyse hiç kazandırmaz, doğrudan <b>Dengeli</b> ile başla. Bir başka hata, aynı dosyayı art arda defalarca sıkıştırmak: her turda kalite biraz daha düşer ama boyut pek azalmaz. Hedefin 2 MB ise Dengeli sonuç 2,4 MB çıktığında Güçlü'ye geçmek, Dengeli'yi ikinci kez çalıştırmaktan daha iyi sonuç verir. Sıkıştırılmış dosyayı göndermeden önce açıp küçük yazıların okunduğunu kontrol et. Özellikle tapu, diploma ve resmî yazılarda kaşe ve imza alanlarının seçilebilir netlikte kalması önemlidir; bulanıksa bir alt seviyeye, yani Hafif ya da Dengeli seviyeye dön.</p>`,
  faq: [
    ["PDF boyutu ne kadar küçülür?", "Taranmış ve resim ağırlıklı PDF'lerde genellikle %50–90 küçülme sağlanır; metin ağırlıklı PDF'lerde kazanç az olabilir."],
    ["Sıkıştırma sonrası metin seçilebilir mi?", "Kayıpsız seviyede evet. Hafif, Dengeli ve Güçlü seviyelerde sayfalar resme dönüştürülerek sıkıştırıldığı için metin seçilemez hale gelir."],
    ["Dosyam yükleniyor mu?", "Hayır, sıkıştırma tamamen tarayıcında yapılır; dosya cihazından çıkmaz."],
    ["PDF neden küçülmedi, hatta büyüdü?", "Dosya zaten optimize edilmiş ya da çoğunlukla metinden oluşuyorsa resme dönüştürmek boyutu artırabilir. Araç bu durumda uyarır ve otomatik indirmez; orijinali kullanabilirsin."],
    ["Şifreli PDF sıkıştırılabilir mi?", "Açılış şifresini biliyorsan evet. Hafif, Dengeli ve Güçlü seviyelerde araç şifreyi sorar ve sonucu şifresiz yeni bir PDF olarak kaydeder. Kayıpsız seviye şifreli dosyalarla çalışmaz; önce şifreyi kaldırman gerekir."],
  ],
};
