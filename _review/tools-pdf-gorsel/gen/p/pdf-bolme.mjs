import { dropzone, privacy, fileBar, FACTS_PDF } from "../lib.mjs";
export default {
  cat: "pdf",
  title: "PDF Bölme – PDF Sayfa Ayırma ve Çıkarma",
  desc: "PDF dosyasını sayfa aralıklarına böl, her sayfayı ayrı PDF yap ya da seçtiğin sayfaları çıkar. Ücretsiz ve kayıtsız; dosyan tarayıcıdan çıkmaz.",
  ogTitle: "PDF Bölme — sayfa ayır, aralık çıkar",
  ogDesc: "Aralıkla, her sayfayı ayrı ya da seçerek böl; ZIP olarak indir. PDF cihazından çıkmaz.",
  appName: "PDF Bölme Aracı",
  crumb: "PDF bölme",
  h1: "PDF bölme ve sayfa ayırma",
  lead: "Büyük bir PDF'yi parçalara ayır: sayfa aralığı yaz, her sayfayı ayrı dosya yap ya da sadece lazım olan sayfaları tıklayıp çıkar.",
  features: ["Sayfa aralığına göre bölme", "Her sayfayı ayrı PDF yapma", "Her N sayfada bölme", "Seçili sayfaları çıkarma", "ZIP indirme", "Tarayıcıda çalışır"],
  pills: ["4 bölme modu", "ZIP indirme", "Kalite kaybı yok"],
  tool: `
          <div class="ft" id="tool">
            ${dropzone({ title: "Bölünecek PDF'yi buraya bırak", hint: "Tek PDF · sayfa sayısı sınırı yok", btn: "PDF seç", single: true })}
            <div id="work" class="ft" hidden>
              ${fileBar()}
              <div class="field"><span class="label" id="modeL">Nasıl bölünsün?</span>
                <div class="seg" id="mode" role="group" aria-labelledby="modeL"><button data-v="ranges" aria-pressed="true">Aralıklara göre</button><button data-v="each" aria-pressed="false">Her sayfa ayrı</button><button data-v="every" aria-pressed="false">Her N sayfada</button><button data-v="select" aria-pressed="false">Seçerek çıkar</button></div></div>
              <div class="ft-opts">
                <div class="field" id="fRanges"><label for="ranges">Sayfa aralıkları</label><input class="input" id="ranges" autocomplete="off" inputmode="numeric" placeholder="Örnek: 1-3, 4-8, 9-">
                  <label class="check" style="margin-top:6px"><input type="checkbox" id="joinRanges"> Aralıkları tek PDF'de topla</label>
                  <span class="hint">Her aralık ayrı bir PDF olur. Virgülle ayır.</span></div>
                <div class="field" id="fEvery" hidden><label for="every">Kaç sayfada bir?</label><input class="input" id="every" type="number" min="1" value="2" inputmode="numeric"></div>
              </div>
              <p class="hint" id="selInfo" hidden style="margin:0"></p>
              <ul class="ft-thumbs ft-pick" id="pages" aria-label="PDF sayfaları"></ul>
              <div class="row"><button type="button" class="btn btn--primary btn--lg" id="go">PDF'yi böl</button></div>
              <div id="res" class="ft-result" hidden></div>
            </div>
            <div id="st"></div>
            ${privacy("Bölme işlemi bu cihazda yapılır.")}
          </div>`,
  steps: ["PDF dosyasını seç.", "Bölme şeklini seç: aralık, her sayfa, her N sayfa ya da tıklayarak.", "<b>PDF'yi böl</b>'e bas; parçalar tek tek ya da ZIP olarak iner."],
  facts: FACTS_PDF,
  preload: "pdflib pdfjs jszip",
  scripts: ["/assets/js/pdf-pages.js", "/pdf-bolme/app.js"],
  prose: `
          <h2>PDF nasıl bölünür?</h2>
          <p>PDF dosyanı yukarıya bırak; tüm sayfalar küçük resim olarak görünür. Sonra dört yoldan birini seç ve <b>PDF'yi böl</b>'e bas. Tek parça çıkıyorsa PDF doğrudan iner, birden fazla parça çıkıyorsa hepsi tek bir ZIP dosyasında toplanır. ZIP açmak istemezsen sonuç listesindeki <b>İndir</b> düğmeleriyle parçaları tek tek de alabilirsin.</p>
          <table>
            <tr><th>Mod</th><th>Örnek</th><th>Sonuç</th></tr>
            <tr><td>Aralıklara göre</td><td><code>1-3, 4-10, 11-</code></td><td>3 ayrı PDF</td></tr>
            <tr><td>Aralıklar + tek PDF'de topla</td><td><code>1, 4-6, 12</code></td><td>5 sayfalık tek PDF</td></tr>
            <tr><td>Her sayfa ayrı</td><td>20 sayfalık PDF</td><td>20 tek sayfalık PDF (ZIP)</td></tr>
            <tr><td>Her N sayfada</td><td>N = 2, 10 sayfa</td><td>5 PDF: 1-2, 3-4, 5-6…</td></tr>
            <tr><td>Seçerek çıkar</td><td>Küçük resimlere tıkla</td><td>Seçilen sayfalar tek PDF</td></tr>
          </table>
          <h3>Ne işe yarar?</h3>
          <ul>
            <li><b>Tek bir sayfayı göndermek:</b> 40 sayfalık sözleşmeden yalnız imza sayfasını ayırıp e-postayla gönder.</li>
            <li><b>Çift taraflı taramaları ayırmak:</b> Tarayıcıdan tek dosya olarak çıkan iki kişinin evrakını "Her N sayfada" ile ikişer sayfalık dosyalara böl.</li>
            <li><b>Boyut sınırına takılmamak:</b> 10 MB sınırı olan bir başvuru formuna büyük PDF'yi parçalar halinde yükle.</li>
            <li><b>Kitap ve ders notu:</b> Bölümleri ayrı dosyalar yap, tablette daha kolay aç.</li>
          </ul>
          <h3>Bölünen sayfalarda kalite düşer mi?</h3>
          <p>Hayır. Bölme işlemi sayfaları yeniden çizmez; <code>pdf-lib</code> kütüphanesi sayfa nesnelerini olduğu gibi yeni dosyalara kopyalar. Metin seçilebilir kalır, yazı tipleri ve görseller aynen korunur. Bir sayfa birden fazla parçada kullanılıyorsa (ör. ortak bir logo), o veriler her parçaya ayrıca eklenir; bu yüzden parçaların toplam boyutu orijinalden biraz büyük olabilir.</p>
          <h3>Dosyam nereye gidiyor?</h3>
          <p>Hiçbir yere. Bölme tarayıcının içinde, cihazının belleğinde yapılır. Popüler PDF sitelerinin çoğu dosyayı kendi sunucusuna yükleyip orada işler; bu araçta ise dosya bilgisayarından ya da telefonundan çıkmaz. Sayfa açıldıktan sonra araç bileşenleri arka planda yüklenir; sonrasında internet kesilse bile bölme çalışır.</p>
          <h3>Telefonda PDF bölme</h3>
          <p>Araç Android ve iPhone tarayıcılarında da çalışır. PDF seçtikten sonra küçük resimler ekrana sığacak şekilde üçerli dizilir; çıkarmak istediğin sayfalara parmağınla dokunman yeterli. Birden fazla parça çıktığında telefon tek bir ZIP dosyası indirir. iPhone'da ZIP dosyasına Dosyalar uygulamasında dokunduğunda otomatik açılır, Android'de ise dosya yöneticisinden çıkarabilirsin. ZIP ile uğraşmak istemiyorsan sonuç listesindeki her parçayı ayrı ayrı indir.</p>
          <h3>İlgili araçlar</h3>
          <p>Gereksiz sayfaları atıp kalanını tek dosya olarak tutmak istiyorsan <a href="/pdf-sayfa-silme/">PDF sayfa silme</a> daha kısa yol. Ayırdığın parçaları başka dosyalarla tekrar birleştirmek için <a href="/pdf-birlestirme/">PDF birleştirme</a>, yan duran sayfaları düzeltmek için <a href="/pdf-dondurme/">PDF döndürme</a>, sayfaları resim olarak almak için <a href="/pdf-to-jpg/">PDF to JPG</a> aracını kullanabilirsin.</p>
          <h3>Sık yapılan hatalar</h3>
          <p>Aralık yazarken sayfa numarası olarak PDF okuyucusunun gösterdiği sırayı kullan; belgenin içine basılı sayfa numarası (ör. kapak sonrası "1") farklı olabilir. Küçük resimlerin sol üstündeki numara her zaman doğru olandır. Aralıkları virgülle ayırmayı unutma: <code>1-3 4-6</code> yerine <code>1-3, 4-6</code> yaz. Her parçayı ayrı dosya istemiyorsan "Aralıkları tek PDF'de topla" kutusunu işaretle; bu, sayfa çıkarma ile aynı sonucu verir.</p>`,
  faq: [
    ["PDF'den belirli sayfaları nasıl çıkarırım?", "Sayfa numaralarını veya aralığı (ör. 1-3, 5) gir ya da küçük resimlere tıklayarak seç; seçilen sayfalar yeni PDF olarak indirilir."],
    ["Her sayfayı ayrı PDF yapabilir miyim?", "Evet, “Her sayfa ayrı” seçeneğiyle tüm sayfalar ayrı PDF'ler halinde ZIP olarak iner."],
    ["PDF'den sayfa silebilir miyim?", "Evet. PDF sayfa silme aracında silmek istediğin sayfaları işaretle; kalan sayfalar yeni PDF olarak kaydedilir."],
    ["Şifreli PDF bölünebilir mi?", "Açılış şifresi veya düzenleme kilidi olan PDF'ler bölünemez. Önce korumayı kaldırıp dosyayı tekrar yükle."],
  ],
};
