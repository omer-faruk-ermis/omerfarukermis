const { page } = require("./tpl.cjs");
page({
  slug: "pdf-to-word", cat: "pdf", crumb: "PDF to Word",
  title: "PDF to Word – PDF'yi Word'e Çevir (Ücretsiz, Yüklemesiz)",
  desc: "PDF dosyasındaki metni düzenlenebilir Word (.docx) belgesine çevir. Başlıklar ve paragraflar korunur, dosyan sunucuya yüklenmez, işlem tarayıcında yapılır.",
  ogTitle: "PDF to Word — PDF'yi düzenlenebilir Word'e çevir",
  ogDesc: "Metin tabanlı PDF'leri .docx yap. Dosyan cihazından çıkmaz, kayıt yok.",
  appName: "PDF to Word Dönüştürücü",
  features: ["PDF → Word (.docx)", "Paragraf ve başlık algılama", "Kalın yazı ve punto korunur", "Sayfa sonlarını koruma seçeneği", "Taranmış PDF uyarısı", "Tarayıcıda çalışır, yükleme yok"],
  h1: "PDF to Word: PDF'yi Word'e çevir",
  lead: "PDF'deki metni düzenlenebilir bir Word belgesine aktar. Satırlar paragraflara, büyük yazılar başlıklara dönüşür; dosya hiçbir sunucuya gitmez.",
  pills: ["Düzenlenebilir .docx", "Türkçe karakter sorunsuz", "Kayıt yok"],
  preloadMeta: "pdfjs",
  drop: { single: true, title: "PDF dosyasını buraya bırak", touchTitle: "PDF dosyanı seç", touchHint: "Dosyalar uygulamasından ya da İndirilenler'den", hint: "Tek PDF · metin içeren (taranmamış) dosyalarda en iyi sonucu verir", btn: "PDF seç" },
  work: `            <div id="work" class="ft" hidden>
              <div class="ft-bar"><span class="ft-count" id="count"></span><div class="row"><button type="button" class="btn btn--sm btn--ghost" id="clear">Başka dosya</button></div></div>
              <div id="warn"></div>
              <details class="ft-adv" open><summary><span>Dönüştürme ayarları</span><span data-sum></span></summary><div class="ft-opts">
                <div class="field"><label for="mode">Satırlar</label>
                  <select class="select" id="mode"><option value="para" selected>Paragrafa birleştir</option><option value="line">Her satır ayrı</option></select></div>
                <div class="field"><label for="breaks">PDF sayfaları</label>
                  <select class="select" id="breaks"><option value="1" selected>Her sayfa ayrı</option><option value="0">Kesintisiz akış</option></select></div>
                <div class="field"><label for="font">Yazı tipi</label>
                  <select class="select" id="font"><option value="Calibri" selected>Calibri</option><option value="Times New Roman">Times New Roman</option><option value="Arial">Arial</option></select></div>
              </div></details>
              <div class="ft-actionbar"><button type="button" class="btn btn--primary btn--lg" id="go">Word'e çevir</button><span class="ft-mini" data-mini></span></div>
              <div id="res" class="ft-result" hidden></div>
              <div class="pw-prev" id="prev" hidden><span class="eyebrow">Metin önizlemesi</span><div id="prevBody"></div></div>
            </div>`,
  privacy: "PDF tarayıcında açılır, metni bu cihazda okunur ve Word dosyası yine burada oluşturulur. Hiçbir sunucuya yüklenmez.",
  style: ".pw-prev{border:1px solid var(--line);border-radius:var(--r-md);background:var(--bg-sunk);padding:14px 16px;display:grid;gap:8px;max-height:340px;overflow:auto}.pw-prev p{margin:0;font-size:var(--fs-sm);color:var(--text-2)}.pw-prev .h{font-weight:700;color:var(--text)}.pw-prev .pg{font:500 11px/1 var(--f-mono);color:var(--muted);border-top:1px dashed var(--line);padding-top:8px}",
  prose: `<h2>PDF'yi Word'e çevirme nasıl yapılır?</h2>
          <p>PDF dosyanı yukarıdaki alana bırak ya da <b>PDF seç</b> düğmesiyle aç. Araç her sayfadaki metni okur, aynı hizadaki parçaları satırlara, birbirine yakın satırları paragraflara toplar. Ayarları kontrol edip <b>Word'e çevir</b>'e bastığında <code>.docx</code> dosyası iner; Word, LibreOffice, Google Dokümanlar ve telefondaki Word uygulamasında açılır.</p>
          <p>Dönüştürme baştan sona tarayıcında yapılır. PDF metni <code>pdf.js</code> ile okunur, Word belgesi <code>docx</code> kütüphanesiyle bu cihazda yazılır. Sözleşme, dilekçe, CV ya da tez gibi kişisel belgeleri bir sunucuya yüklemeden Word'e çevirmek istiyorsan bu araç tam bunun için var.</p>
          <h3>Ne korunur, ne korunmaz?</h3>
          <p>Açık konuşalım: hiçbir PDF to Word aracı düzeni birebir geri getiremez, çünkü PDF bir "baskı" formatıdır. İçinde paragraf, tablo ya da sütun bilgisi yoktur; yalnızca "şu harf şu koordinatta" bilgisi vardır. Bu araç metni sırasıyla ve doğru Türkçe karakterlerle verir, düzeni yaklaşık kurar.</p>
          <table>
            <tr><th>Öğe</th><th>Sonuç</th></tr>
            <tr><td>Metin, ğ ş ı İ ö ç</td><td>Korunur, düzenlenebilir</td></tr>
            <tr><td>Paragraflar</td><td>Satır aralığına bakılarak yeniden kurulur</td></tr>
            <tr><td>Başlıklar ve punto</td><td>Büyük yazılar Word başlığı olur, punto yaklaşık korunur</td></tr>
            <tr><td>Kalın yazı</td><td>PDF yazı tipi adında "Bold" geçiyorsa korunur</td></tr>
            <tr><td>Tablolar, sütunlar</td><td>Metin olarak gelir, tablo yapısı kurulmaz</td></tr>
            <tr><td>Resimler, logolar</td><td>Aktarılmaz</td></tr>
          </table>
          <h3>Taranmış PDF'lerde metin çıkmaz</h3>
          <p>Telefonla çekilmiş ya da tarayıcıdan geçirilmiş bir belge PDF'nin içinde sadece resimdir. Böyle bir dosyada okunacak metin olmadığı için araç bunu fark eder ve sana söyler; boş bir Word dosyası indirmezsin. Bu durumda metni elle yazmak ya da OCR (optik karakter tanıma) yapan bir program kullanmak gerekir. Bir PDF'nin metin içerip içermediğini anlamanın kolay yolu: PDF okuyucuda bir kelimeyi fareyle seçmeyi dene. Seçebiliyorsan bu araç işini görür.</p>
          <h3>En iyi sonuç için ipuçları</h3>
          <p>Word, Google Dokümanlar ya da bir e-Devlet çıktısı gibi programla üretilmiş PDF'ler en temiz sonucu verir. Çok sütunlu dergi sayfalarında sütunlar bazen tek akışa karışır; böyle bir dosyada <b>Her satır ayrı paragraf</b> seçeneği düzeltmeyi kolaylaştırır. Sayfa numarası ve üst bilgi satırları metnin arasına girer, indirdikten sonra bunları silmek bir dakikanı alır.</p>
          <h3>Hangi PDF'ler iyi çevrilir?</h3>
          <table>
            <tr><th>PDF türü</th><th>Beklenen sonuç</th></tr>
            <tr><td>Word'den "PDF olarak kaydet" ile oluşmuş belge</td><td>Çok iyi: paragraflar ve başlıklar temiz gelir</td></tr>
            <tr><td>e-Devlet, banka, fatura çıktısı</td><td>İyi: metin doğru, tablolar düz metin olur</td></tr>
            <tr><td>Akademik makale, iki sütunlu sayfa</td><td>Orta: sütun sırası yer yer karışabilir</td></tr>
            <tr><td>Taranmış belge, fotoğraftan PDF</td><td>Metin çıkmaz, araç seni uyarır</td></tr>
          </table>
          <p>Dönüştürme sırasında araç her satırın yazı boyutunu ve satırlar arasındaki boşluğu ölçer. Satır aralığı normalden belirgin şekilde büyükse yeni paragraf başlar; gövde metninden en az yüzde 18 büyük, kısa satırlar başlık sayılır. Bu sayede Word'de "Başlık 1" ve "Başlık 2" stillerini hazır bulursun ve içindekiler tablosunu tek tıkla oluşturabilirsin. Çıktıdaki sayfa boyutu A4, kenar boşlukları 2 cm'dir.</p>
          <p>Çevirdiğin belgeyi Word'de açınca ilk iş olarak <b>Giriş → Stiller</b> bölümüne bak: başlıklar ayrı stil olarak geldiği için yazı tipini ya da boyutu tek yerden değiştirebilirsin. Paragraflar arasında fazladan boş satır görürsen Bul ve Değiştir ile temizlemek birkaç saniye sürer.</p>
          <p>Ters yönde çalışman gerekiyorsa <a href="/word-to-pdf/">Word to PDF</a> aracı .docx dosyasını PDF'ye çevirir. Büyük bir PDF'nin yalnız birkaç sayfasını çevirmek istersen önce <a href="/pdf-bolme/">PDF bölme</a> ile o sayfaları ayır; sayfaları resim olarak almak için <a href="/pdf-to-jpg/">PDF to JPG</a> var.</p>`,
  faq: [
    ["PDF'yi Word'e ücretsiz çevirebilir miyim?", "Evet. Araç tamamen ücretsizdir; kayıt, e-posta, filigran ya da günlük dosya sınırı yoktur. Dönüştürme tarayıcında yapıldığı için tek sınır cihazının belleğidir."],
    ["PDF dosyam bir sunucuya yükleniyor mu?", "Hayır. PDF tarayıcında açılır, metin bu cihazda okunur ve Word dosyası yine burada oluşturulur. Dosya hiçbir sunucuya gönderilmez."],
    ["Taranmış PDF Word'e çevrilir mi?", "Hayır. Taranmış ya da fotoğraftan yapılmış PDF'lerde metin yoktur, yalnızca resim vardır. Araç bunu algılar ve sana söyler. Bu tür dosyalar için OCR yapan bir program gerekir."],
    ["Düzen ve tablolar birebir korunur mu?", "Hayır, düzen birebir korunmaz. Metin, paragraflar, başlıklar ve kalın yazı yaklaşık olarak aktarılır; tablolar düz metin olarak gelir, resimler aktarılmaz."],
    ["Türkçe karakterler bozuluyor mu?", "Programla üretilmiş PDF'lerde ğ, ş, ı, İ, ö, ç ve ü doğru aktarılır. Yazı tipini özel biçimde gömen bazı eski PDF'lerde karakterler bozuk görünebilir; bu durum PDF'nin kendisinden kaynaklanır."]
  ],
  steps: ["PDF dosyanı seç ya da sürükleyip bırak.", "Paragraf ve sayfa ayarını kontrol et.", "<b>Word'e çevir</b>'e bas; .docx dosyası hemen iner."],
  facts: ["Yalnız metin içeren PDF'lerde çalışır; taranmış belgede metin çıkmaz.", "Düzen yaklaşık kurulur: tablolar düz metin olur, resimler aktarılmaz.", "Kayıt, filigran ya da sayfa sınırı yok."]
});
