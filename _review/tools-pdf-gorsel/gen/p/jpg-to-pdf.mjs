import { dropzone, privacy, adv, FACTS_PDF } from "../lib.mjs";
export default {
  cat: "pdf",
  title: "JPG to PDF – Resimleri PDF'ye Çevir (Ücretsiz)",
  desc: "JPG, PNG, WebP ve iPhone HEIC resimlerini tek PDF dosyasına çevir, sayfa sırasını sürükleyerek ayarla. Dosyaların yüklenmez, işlem tarayıcında yapılır.",
  ogTitle: "JPG to PDF — Resimleri tek PDF yap",
  ogDesc: "Fotoğrafları sırala, sayfa boyutunu seç, PDF'yi indir. Dosyalar cihazından çıkmaz.",
  appName: "JPG to PDF Dönüştürücü",
  crumb: "JPG to PDF",
  h1: "JPG to PDF: resimleri PDF'ye çevir",
  lead: "Fotoğrafları ve taramaları seç, sürükleyerek sırala, A4 ya da resim boyutunda tek PDF olarak indir. JPG, PNG, WebP ve iPhone HEIC desteklenir.",
  features: ["JPG, PNG, WebP → PDF", "Sürükle-bırak sıralama", "A4, Letter veya resim boyutu", "Dikey/yatay yön ve kenar boşluğu", "Kalite ve dosya boyutu ayarı", "Tarayıcıda çalışır, yükleme yok"],
  pills: ["Toplu resim", "Sürükle-sırala", "Filigran yok"],
  tool: `
          <div class="ft" id="tool">
            ${dropzone({ title: "Resimleri buraya bırak", hint: "JPG, PNG, WebP veya iPhone HEIC · birden fazla seçebilirsin · Ctrl+V ile yapıştırma da çalışır", btn: "Resim seç", addTitle: "+ Resim ekle", touchHint: "Galeriden ya da kameradan · iPhone HEIC de olur · birden fazla seçebilirsin" })}
            <div id="work" class="ft" hidden>
              <div class="ft-bar">
                <span class="ft-count" id="count"></span>
                <div class="row"><button type="button" class="btn btn--sm btn--ghost" id="sortName">Ada göre sırala</button><button type="button" class="btn btn--sm btn--ghost" id="clear">Hepsini kaldır</button></div>
              </div>
              <ul class="ft-thumbs ft-thumbs--files ft-sortable" id="list" aria-label="Sayfa sırası"></ul>
              <p class="hint" style="margin:0">Sıralamak için küçük resmi sürükle ya da ‹ › düğmelerini kullan. Yan duran fotoğrafı ⟳ ile döndür.</p>
              <details class="ft-adv" open><summary><span>Sayfa ayarları</span><span data-sum></span></summary><div class="ft-opts">
                <div class="field"><label for="size">Sayfa boyutu</label>
                  <select class="select" id="size"><option value="a4">A4 (210 × 297 mm)</option><option value="letter">Letter (ABD)</option><option value="fit">Resim boyutunda</option></select></div>
                <div class="field"><span class="label" id="oriL">Yön</span>
                  <div class="seg" id="ori" role="group" aria-labelledby="oriL"><button data-v="auto" aria-pressed="true">Otomatik</button><button data-v="p" aria-pressed="false">Dikey</button><button data-v="l" aria-pressed="false">Yatay</button></div></div>
                <div class="field"><label for="margin">Kenar boşluğu</label>
                  <select class="select" id="margin"><option value="0">Yok</option><option value="5">Dar (5 mm)</option><option value="10" selected>Normal (10 mm)</option><option value="20">Geniş (20 mm)</option></select></div>
                <div class="field"><label for="quality">Kalite</label>
                  <select class="select" id="quality"><option value="orig">Orijinal (yeniden sıkıştırma yok)</option><option value="high">Yüksek</option><option value="mid" selected>Dengeli (önerilen)</option><option value="low">Küçük dosya</option></select></div>
              </div></details>
              <div class="row"><button type="button" class="btn btn--primary btn--lg" id="go">PDF oluştur</button></div>
              <div id="res" class="ft-result" hidden></div>
            </div>
            <div id="st"></div>
            ${privacy("Resimlerin PDF'ye bu cihazda dönüşür.")}
          </div>`,
  steps: ["Resimleri seç ya da sürükleyip bırak.", "Sırayı, sayfa boyutunu ve kenar boşluğunu ayarla.", "<b>PDF oluştur</b>'a bas; dosya hemen iner."],
  facts: FACTS_PDF,
  preload: "pdflib sortable",
  scripts: ["/jpg-to-pdf/app.js"],
  prose: `
          <h2>JPG'yi PDF'ye çevirme nasıl yapılır?</h2>
          <p>Yukarıdaki alana resimlerini bırak ya da <b>Resim seç</b> düğmesiyle telefonundan, bilgisayarından seç. Her resim PDF'de bir sayfa olur. Küçük resimleri sürükleyerek sayfa sırasını değiştirebilir, yan çekilmiş bir fotoğrafı ⟳ düğmesiyle 90° döndürebilirsin. Ayarları seçip <b>PDF oluştur</b>'a bastığında dosya birkaç saniye içinde iner. Kayıt, e-posta ya da bekleme sırası yok.</p>
          <p>Bu araç dosyalarını hiçbir yere göndermez. Dönüştürme, tarayıcının içinde çalışan <code>pdf-lib</code> kütüphanesiyle yapılır. Kimlik fotokopisi, maaş bordrosu, dekont ya da sözleşme gibi kişisel belgeleri PDF'ye çevirirken bu fark önemli: popüler PDF siteleri dosyayı işlemek için kendi sunucularına yükler, burada dosya cihazından çıkmaz.</p>
          <h3>Hangi ayarı seçmeliyim?</h3>
          <table>
            <tr><th>Ayar</th><th>Ne işe yarar?</th><th>Öneri</th></tr>
            <tr><td>Sayfa boyutu: A4</td><td>Her resmi A4 sayfaya ortalar.</td><td>Okul, resmî başvuru, çıktı alınacak belgeler</td></tr>
            <tr><td>Sayfa boyutu: Resim boyutunda</td><td>Sayfa resmin kendi oranını alır, beyaz boşluk kalmaz.</td><td>Ekran görüntüleri, portfolyo, sunum</td></tr>
            <tr><td>Yön: Otomatik</td><td>Yatay resmi yatay, dikey resmi dikey sayfaya koyar.</td><td>Karışık fotoğraflarda en iyisi</td></tr>
            <tr><td>Kalite: Dengeli</td><td>Resmi en fazla 2200 piksele indirir, %80 JPEG kalitesiyle kaydeder.</td><td>E-posta ve e-Devlet yüklemeleri</td></tr>
            <tr><td>Kalite: Orijinal</td><td>JPG dosyasını yeniden sıkıştırmadan olduğu gibi gömer.</td><td>Baskı, arşiv, en yüksek kalite</td></tr>
          </table>
          <h3>Birden fazla fotoğrafı tek PDF yapmak</h3>
          <p>Bir defada onlarca resim seçebilirsin. Telefonla çekilmiş ödev sayfaları, bir sözleşmenin tüm sayfaları ya da bir faturanın ön ve arka yüzü tek dosyada birleşir. Dosya adları <code>IMG_0012</code> gibi sıralıysa <b>Ada göre sırala</b> düğmesi sırayı otomatik düzeltir. Telefonla çekilen fotoğraflardaki yön bilgisi (EXIF) okunur, bu yüzden dik çektiğin sayfa PDF'de yan durmaz.</p>
          <h3>PDF dosyası çok büyük çıkarsa</h3>
          <p>Telefon kameraları 12-50 megapiksel çeker; 20 fotoğraf, orijinal kalitede kolayca 60-80 MB tutar. Bir kuruma e-postayla gönderecek ya da 5 MB sınırı olan bir forma yükleyeceksen kaliteyi <b>Dengeli</b> veya <b>Küçük dosya</b> yap. Bu ayarlar metni okunur bırakırken boyutu çoğu zaman 10 kata kadar düşürür. Hazır bir PDF'yi küçültmek için <a href="/pdf-sikistirma/">PDF sıkıştırma</a> aracını, fotoğrafları önce tek tek küçültmek için <a href="/resim-kucultme/">resim küçültme</a> aracını kullanabilirsin.</p>
          <h3>iPhone fotoğrafları (HEIC)</h3>
          <p>iPhone fotoğrafları varsayılan olarak HEIC formatında kaydeder ve bu format PDF'ye doğrudan gömülemez. Önce <a href="/heic-to-jpg/">HEIC to JPG</a> aracıyla JPG'ye çevir, sonra buraya ekle. Elindeki PDF'yi yeniden resme çevirmek istersen <a href="/pdf-to-jpg/">PDF to JPG</a>, birden fazla PDF'yi birleştirmek için <a href="/pdf-birlestirme/">PDF birleştirme</a> aracı var.</p>
          <h3>Yükleme sınırları ve sık yapılan hatalar</h3>
          <p>e-Devlet belge yüklemelerinde sınır çoğu zaman 5 MB, YÖK ve üniversite başvurularında 2 MB civarındadır. Telefonla çekilmiş 10 fotoğrafı <b>Dengeli</b> kalitede birleştirmek genelde 3-4 MB tutar; sınıra takılırsan <b>Küçük dosya</b>'yı seç. En sık yapılan hata, sayfaların sırasını kontrol etmeden indirmek: numaralı küçük resimlere bir kez göz at. İkinci sık hata, belgeyi gölgeli ve eğik çekmek; fotoğrafı gün ışığında, kâğıdı düz bir zemine koyup tam üstten çekersen PDF okunaklı çıkar. Kimlik kartının ön ve arka yüzünü ayrı sayfa olarak eklemek de kurumların çoğunun beklediği düzendir.</p>`,
  faq: [
    ["Birden fazla resmi tek PDF yapabilir miyim?", "Evet. Resimleri seç, sırasını sürükleyerek ayarla; hepsi tek PDF dosyasında birleşir. Her resim ayrı bir sayfa olur."],
    ["Resimlerim bir sunucuya yükleniyor mu?", "Hayır. Dönüştürme tamamen tarayıcında yapılır; dosyalar cihazından çıkmaz. Sayfa açıldıktan sonra araç bileşenleri yüklenir; sonrasında internet kesilse bile çalışır."],
    ["Hangi formatlar destekleniyor?", "JPG, JPEG, PNG, WebP ve iPhone'un HEIC fotoğrafları. HEIC dosyaları eklenirken cihazında JPG'ye çevrilir. Sayfa boyutu olarak A4, Letter veya resmin orijinal boyutu seçilebilir."],
    ["Telefondan JPG'yi PDF'ye çevirebilir miyim?", "Evet. Sayfa Android ve iPhone tarayıcılarında çalışır. Resim seç düğmesi galeriyi açar; oluşan PDF, telefonun İndirilenler klasörüne kaydedilir."],
    ["PDF'de filigran ya da sayfa sınırı var mı?", "Yok. Araç ücretsizdir, PDF'ye filigran eklemez ve resim sayısını sınırlamaz. Tek sınır cihazının belleğidir; yüzlerce yüksek çözünürlüklü fotoğrafta Dengeli kaliteyi seç."],
  ],
};
