const { page } = require("./tpl.cjs");
page({
  slug: "excel-to-pdf", cat: "pdf", crumb: "Excel to PDF",
  title: "Excel to PDF – Excel'i PDF'ye Çevir (Ücretsiz, Yüklemesiz)",
  desc: "Excel (.xlsx, .xls) ya da CSV tablosunu PDF'ye çevir: sayfa seç, yatay/dikey yönü ve sayfaya sığdırmayı ayarla. Dosyan hiçbir sunucuya yüklenmez.",
  ogTitle: "Excel to PDF — tabloyu sayfaya sığdırıp PDF yap",
  ogDesc: "Excel ve CSV dosyalarını Türkçe karakterleri bozmadan PDF'ye çevir. Dosyan cihazından çıkmaz.",
  appName: "Excel to PDF Dönüştürücü",
  features: ["Excel (.xlsx, .xls), ODS ve CSV → PDF", "Çalışma sayfası seçimi veya tüm sayfalar", "Sayfa genişliğine sığdırma", "Dikey, yatay, A4 ve A3", "Her sayfada tekrar eden başlık satırı", "Türkçe karakter desteği, tarayıcıda çalışır"],
  h1: "Excel to PDF: Excel'i PDF'ye çevir",
  lead: "Excel ya da CSV dosyanı seç, çalışma sayfasını belirle, tabloyu sayfa genişliğine sığdırıp PDF olarak indir. Türkçe karakterler bozulmaz, dosya hiçbir sunucuya gitmez.",
  pills: ["Sayfaya sığdır", "Başlık her sayfada", "CSV de olur"],
  drop: { single: true, title: "Excel dosyasını buraya bırak", touchTitle: "Excel dosyanı seç", touchHint: "Dosyalar uygulamasından · .xlsx, .xls, .csv", hint: ".xlsx, .xls, .ods ya da .csv · tek dosya", btn: "Excel seç" },
  work: `            <div id="work" class="ft" hidden>
              <div class="ft-bar"><span class="ft-count" id="count"></span><div class="row"><button type="button" class="btn btn--sm btn--ghost" id="clear">Başka dosya</button></div></div>
              <details class="ft-adv" open><summary><span>PDF ayarları</span><span data-sum></span></summary><div class="ft-opts">
                <div class="field" id="sheetF"><label for="sheet">Çalışma sayfası</label><select class="select" id="sheet"><option value="0">İlk sayfa</option></select></div>
                <div class="field"><span class="label" id="fitL">Genişlik</span>
                  <div class="seg" id="fit" role="group" aria-labelledby="fitL"><button data-v="fit" aria-pressed="true">Sayfaya sığdır</button><button data-v="flow" aria-pressed="false">Taşabilir</button></div></div>
                <div class="field"><span class="label" id="oriL">Yön</span>
                  <div class="seg" id="ori" role="group" aria-labelledby="oriL"><button data-v="auto" aria-pressed="true">Otomatik</button><button data-v="p" aria-pressed="false">Dikey</button><button data-v="l" aria-pressed="false">Yatay</button></div></div>
                <div class="field"><label for="size">Kâğıt</label><select class="select" id="size"><option value="a4" selected>A4</option><option value="a3">A3 (geniş tablolar)</option><option value="letter">Letter</option></select></div>
                <div class="field"><label for="grid">Görünüm</label><select class="select" id="grid"><option value="grid" selected>Kılavuz çizgili</option><option value="striped">Satırlar renkli</option><option value="plain">Çizgisiz</option></select></div>
                <div class="field"><span class="label">Başlık</span><label class="xl-check"><input type="checkbox" id="head" checked> İlk satır başlık, her sayfada tekrarla</label></div>
              </div></details>
              <div class="xl-prev"><span class="eyebrow" id="prevInfo">Önizleme</span><div class="xl-scroll" id="prevBody"></div></div>
              <div class="ft-actionbar"><button type="button" class="btn btn--primary btn--lg" id="go">PDF oluştur</button><span class="ft-mini" data-mini></span></div>
              <div id="res" class="ft-result" hidden></div>
            </div>`,
  privacy: "Tablon tarayıcında okunur ve PDF bu cihazda oluşturulur. Hiçbir sunucuya yüklenmez.",
  style: `.xl-prev{display:grid;gap:8px;min-width:0}.xl-scroll{overflow:auto;max-height:340px;border:1px solid var(--line);border-radius:var(--r-md);background:#fff}
.xl-scroll table{border-collapse:collapse;font-size:12px;color:#111;min-width:100%;margin:0}.xl-scroll td,.xl-scroll th{border:1px solid #d6d6d6;padding:4px 8px;white-space:nowrap;max-width:240px;overflow:hidden;text-overflow:ellipsis;color:#111;text-align:left}.xl-scroll th{background:#e8ece4;font-weight:700;position:sticky;top:0}
.xl-check{display:flex;gap:10px;align-items:center;min-height:44px;font-size:var(--fs-sm);cursor:pointer}.xl-check input{width:20px;height:20px;accent-color:var(--accent)}`,
  prose: `<h2>Excel'i PDF'ye çevirme nasıl yapılır?</h2>
          <p>Excel dosyanı yukarıdaki alana bırak ya da <b>Excel seç</b> düğmesiyle aç. Dosyada birden fazla çalışma sayfası varsa hangisini çevireceğini seç; istersen hepsini tek PDF'de toplayabilirsin. Önizlemede tablonun ilk satırlarını görürsün. Yerleşimi ayarlayıp <b>PDF oluştur</b>'a bastığında dosya hemen iner.</p>
          <p>Tablo tarayıcında <code>SheetJS</code> ile okunur, PDF <code>jsPDF</code> ile bu cihazda yazılır. Maaş listesi, stok sayımı, fiyat teklifi ya da not çizelgesi gibi kişisel ve ticari verileri bir sunucuya göndermeden PDF'ye çevirebilirsin. PDF'ye Türkçe karakterleri destekleyen bir yazı tipi gömülür; ğ, ş, ı ve İ harfleri soru işaretine dönmez.</p>
          <h3>Geniş tabloyu tek sayfaya sığdırmak</h3>
          <p>Excel'den PDF almanın en sinir bozucu yanı, sağdaki sütunların ayrı bir sayfaya kaçmasıdır. <b>Sayfaya sığdır</b> seçeneği her sütundaki en uzun değeri ölçer ve yazı boyutunu tüm sütunlar sayfa genişliğine sığacak kadar küçültür. Çok geniş tablolarda yazı fazla küçülürse araç seni uyarır; o zaman yönü <b>Yatay</b> yap ya da kâğıdı <b>A3</b> seç.</p>
          <table>
            <tr><th>Tablo</th><th>Önerilen ayar</th></tr>
            <tr><td>5-6 sütunlu liste (ad, telefon, tutar)</td><td>Dikey, A4, sayfaya sığdır</td></tr>
            <tr><td>10-15 sütunlu rapor</td><td>Yatay, A4, sayfaya sığdır</td></tr>
            <tr><td>20 sütundan geniş tablo</td><td>Yatay, A3 ya da "Taşabilir"</td></tr>
            <tr><td>Uzun liste, yüzlerce satır</td><td>Başlık satırını her sayfada tekrarla</td></tr>
          </table>
          <p>Otomatik yön seçeneği, tabloda 6'dan fazla sütun varsa sayfayı kendiliğinden yatay yapar; çoğu rapor için ayrıca bir şey seçmen gerekmez.</p>
          <p><b>Taşabilir</b> seçeneğinde yazı boyutu sabit kalır, sığmayan sütunlar sonraki sayfalara bölünür. Çıktıyı yan yana koyup okuyacaksan bu daha okunaklıdır.</p>
          <h3>Ne korunur, ne korunmaz?</h3>
          <p>Hücrelerdeki değerler Excel'de gördüğün biçimiyle aktarılır: tarih, para birimi ve ondalık biçimleri korunur, formüllerin sonucu yazılır. Hücre renkleri, yazı tipleri, birleştirilmiş hücreler, grafikler, resimler ve Excel'de ayarladığın yazdırma alanı aktarılmaz; tablo sade ve okunaklı bir düzende yeniden çizilir. Her sayfanın üstünde sayfa adı, altında sayfa numarası yer alır. Gizli satır ve sütunlar da PDF'ye girer; çıkmasını istemediğin verileri Excel'de silip dosyayı yeniden kaydet.</p>
          <h3>Birden fazla çalışma sayfası</h3>
          <p>Dosyada Ocak, Şubat, Mart gibi ayrı sayfalar varsa <b>Çalışma sayfası</b> listesinden birini seçebilir ya da <b>Tüm sayfalar</b> ile hepsini tek PDF'de toplayabilirsin. Her çalışma sayfası yeni bir PDF sayfasından başlar ve üstünde adı yazar; böylece çıktıda hangi tablonun hangi aya ait olduğu karışmaz. Boş sayfalar atlanır, tablonun sonundaki boş satır ve sütunlar da otomatik temizlenir.</p>
          <h3>CSV dosyaları</h3>
          <p>Bankadan, e-ticaret panelinden ya da muhasebe programından aldığın CSV dosyaları da çevrilir. Türkçe Excel'in kaydettiği noktalı virgüllü CSV'ler ve eski Windows Türkçe kodlaması otomatik tanınır.</p>
          <h3>Telefonda Excel'i PDF yapmak</h3>
          <p>Araç Android ve iPhone tarayıcılarında da çalışır. Telefonuna gelen bir Excel dosyasını Dosyalar uygulamasından seç, ayarlar bölümünü açıp çalışma sayfasını ve yönü belirle, sonra <b>PDF oluştur</b>'a bas. Dosya İndirilenler klasörüne kaydedilir ve WhatsApp ya da e-postayla hemen paylaşılabilir. Yüz binlerce satırlık çok büyük tablolar telefonun belleğini zorlayabilir; böyle bir dosyayı bilgisayarda çevirmek daha hızlıdır. Kısa listelerde, örneğin 200 satırlık bir öğrenci listesinde, işlem bir iki saniye sürer.</p>
          <p>PDF'yi başka belgelerle tek dosyada toplamak için <a href="/pdf-birlestirme/">PDF birleştirme</a>, boyutunu küçültmek için <a href="/pdf-sikistirma/">PDF sıkıştırma</a> aracını kullanabilirsin. Word belgeleri için <a href="/word-to-pdf/">Word to PDF</a> aracı var.</p>`,
  faq: [
    ["Excel'i PDF'ye ücretsiz çevirebilir miyim?", "Evet. Araç ücretsizdir; kayıt, filigran ya da dosya sınırı yoktur. Dönüştürme tarayıcında yapılır."],
    ["Excel dosyam bir sunucuya yükleniyor mu?", "Hayır. Tablo tarayıcında okunur ve PDF bu cihazda oluşturulur. Dosya hiçbir sunucuya gönderilmez."],
    ["Geniş tablo tek sayfaya sığar mı?", "Sayfaya sığdır seçeneği yazı boyutunu küçülterek tüm sütunları sayfa genişliğine sığdırır. Çok geniş tablolarda Yatay yönü ya da A3 kâğıdı seçmek daha okunaklı sonuç verir."],
    ["Türkçe karakterler PDF'de bozulur mu?", "Hayır. PDF'ye Türkçe karakterleri destekleyen bir yazı tipi gömülür; ğ, ş, ı, İ, ö, ç ve ü doğru görünür."],
    ["Hücre renkleri ve grafikler aktarılır mı?", "Hayır. Hücre değerleri Excel'deki biçimiyle aktarılır; renkler, yazı tipleri, birleştirilmiş hücreler, grafikler ve resimler aktarılmaz. Tablo sade bir düzende yeniden çizilir."]
  ],
  steps: ["Excel ya da CSV dosyanı seç.", "Çalışma sayfasını, yönü ve sığdırma ayarını seç.", "<b>PDF oluştur</b>'a bas; dosya hemen iner."],
  facts: ["Değerler biçimiyle gelir; renk, grafik ve birleştirilmiş hücre aktarılmaz.", "Türkçe karakterli yazı tipi PDF'ye gömülür.", ".xlsx, .xls, .ods ve .csv dosyaları okunur."]
});
