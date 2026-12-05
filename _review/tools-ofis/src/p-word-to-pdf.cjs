const { page } = require("./tpl.cjs");
page({
  slug: "word-to-pdf", cat: "pdf", crumb: "Word to PDF",
  title: "Word to PDF – Word'ü PDF'ye Çevir (Ücretsiz, Yüklemesiz)",
  desc: "Word (.docx) belgesini A4 PDF'ye çevir: başlıklar, listeler, tablolar ve resimler korunur. Dosyan sunucuya yüklenmez, dönüştürme tarayıcında yapılır.",
  ogTitle: "Word to PDF — .docx belgesini PDF yap",
  ogDesc: "Word dosyanı önizle, A4 PDF olarak indir. Dosyan cihazından çıkmaz, kayıt yok.",
  appName: "Word to PDF Dönüştürücü",
  features: ["Word (.docx) → PDF", "A4 dikey veya yatay", "Kenar boşluğu ve yazı boyutu ayarı", "Başlık, liste, tablo ve resim desteği", "Metni seçilebilir PDF için yazdır seçeneği", "Tarayıcıda çalışır, yükleme yok"],
  h1: "Word to PDF: Word'ü PDF'ye çevir",
  lead: "Word belgeni seç, A4 sayfada önizle ve PDF olarak indir. Başlıklar, listeler, tablolar ve resimler aktarılır; dosya hiçbir sunucuya gitmez.",
  pills: ["A4 önizleme", "Tablo ve resim", "Kayıt yok"],
  drop: { single: true, title: "Word dosyasını buraya bırak", touchTitle: "Word dosyanı seç", touchHint: "Dosyalar uygulamasından ya da İndirilenler'den · .docx", hint: "Tek .docx dosyası · eski .doc formatı için önce Word'de .docx olarak kaydet", btn: "Word dosyası seç" },
  work: `            <div id="work" class="ft" hidden>
              <div class="ft-bar"><span class="ft-count" id="count"></span><div class="row"><button type="button" class="btn btn--sm btn--ghost" id="clear">Başka dosya</button></div></div>
              <div id="warn"></div>
              <details class="ft-adv" open><summary><span>Sayfa ayarları</span><span data-sum></span></summary><div class="ft-opts">
                <div class="field"><span class="label" id="oriL">Yön</span>
                  <div class="seg" id="ori" role="group" aria-labelledby="oriL"><button data-v="p" aria-pressed="true">Dikey</button><button data-v="l" aria-pressed="false">Yatay</button></div></div>
                <div class="field"><label for="margin">Kenar boşluğu</label>
                  <select class="select" id="margin"><option value="10">Dar (10 mm)</option><option value="20" selected>Normal (20 mm)</option><option value="25">Geniş (25 mm)</option></select></div>
                <div class="field"><label for="fs">Yazı boyutu</label>
                  <select class="select" id="fs"><option value="10">10 punto</option><option value="11" selected>11 punto</option><option value="12">12 punto</option></select></div>
              </div></details>
              <div class="wp-sheet" id="sheet"><div class="wp-doc" id="doc"></div></div>
              <div class="ft-actionbar"><button type="button" class="btn btn--primary btn--lg" id="go">PDF indir</button><button type="button" class="btn btn--ghost" id="print">Yazdır / PDF kaydet</button><span class="ft-mini" data-mini></span></div>
              <div id="res" class="ft-result" hidden></div>
            </div>`,
  privacy: "Word belgesi tarayıcında açılır, PDF yine bu cihazda oluşturulur. Hiçbir sunucuya yüklenmez.",
  style: `.wp-sheet{--m:20mm;background:var(--surface-2);border:1px solid var(--line);border-radius:var(--r-md);padding:16px;max-height:560px;overflow:auto}
.wp-doc{background:#fff;color:#111;max-width:210mm;margin:0 auto;padding:var(--m);box-shadow:0 2px 10px rgba(0,0,0,.18);font-family:Calibri,Carlito,"Segoe UI",Arial,sans-serif;font-size:11pt;line-height:1.45;overflow-wrap:anywhere}
.wp-sheet.is-land .wp-doc{max-width:297mm}.wp-doc>:first-child{margin-top:0}
.wp-doc h1,.wp-doc h2,.wp-doc h3,.wp-doc h4{font-family:inherit;color:#111;letter-spacing:0;line-height:1.25;margin:1em 0 .4em}.wp-doc h1{font-size:1.75em}.wp-doc h2{font-size:1.4em}.wp-doc h3{font-size:1.2em}
.wp-doc p{margin:0 0 .6em;color:#111;font-size:1em;max-width:none}.wp-doc ul,.wp-doc ol{margin:0 0 .6em;padding-left:1.6em}.wp-doc li{color:#111}
.wp-doc table{border-collapse:collapse;width:100%;margin:0 0 .8em;font-size:.95em}.wp-doc td,.wp-doc th{border:1px solid #888;padding:4px 6px;vertical-align:top;color:#111}
.wp-doc img{max-width:100%;height:auto}.wp-doc a{color:#1a4fb4}
.wp-render{padding:0!important;box-shadow:none!important;max-width:none!important;margin:0!important}
@media (max-width:520px){.wp-sheet{padding:8px;max-height:460px}.wp-doc{padding:14px}}
#wpPrint{display:none}
@media print{html.wp-printing body>*:not(#wpPrint){display:none!important}html.wp-printing #wpPrint{display:block}html.wp-printing,html.wp-printing body{background:#fff!important}#wpPrint .wp-doc{box-shadow:none;padding:0;max-width:none;margin:0}}`,
  prose: `<h2>Word'ü PDF'ye çevirme nasıl yapılır?</h2>
          <p>Word belgeni yukarıdaki alana bırak ya da <b>Word dosyası seç</b> düğmesiyle aç. Belge birkaç saniye içinde A4 sayfa görünümünde önizlenir. Yönü, kenar boşluğunu ve yazı boyutunu seçip <b>PDF indir</b>'e bastığında PDF dosyası cihazına iner. Kayıt olman, e-posta adresi vermen ya da sırada beklemen gerekmez.</p>
          <p>Dönüştürme tarayıcında yapılır: <code>.docx</code> dosyası <code>mammoth.js</code> ile okunur, PDF yine bu cihazda üretilir. Dilekçe, CV, ödev ya da teklif gibi belgeleri bir sunucuya göndermeden PDF'ye çevirmek istiyorsan bu araç bunun için var.</p>
          <h3>İki yol: PDF indir ve Yazdır</h3>
          <table>
            <tr><th>Yol</th><th>Nasıl çalışır?</th><th>Ne zaman seçmeli?</th></tr>
            <tr><td><b>PDF indir</b></td><td>Her sayfa yüksek çözünürlüklü görüntü olarak PDF'ye yerleşir. Tek tıkla iner, her cihazda aynı görünür.</td><td>Hızlıca gönderilecek dilekçe, ödev, form</td></tr>
            <tr><td><b>Yazdır / PDF kaydet</b></td><td>Tarayıcının yazdır penceresi açılır; hedef olarak "PDF olarak kaydet"i seçersin. Metin seçilebilir ve aranabilir kalır, dosya daha küçük olur.</td><td>Metnin kopyalanabilmesi gereken belgeler, uzun raporlar</td></tr>
          </table>
          <h3>Biçim ne kadar korunur?</h3>
          <p>Dürüst olalım: tarayıcıda çalışan bir dönüştürücü Microsoft Word'ün kendi "PDF olarak kaydet" özelliği kadar birebir sonuç vermez. Bu araç belgenin <b>içeriğini</b> taşır: başlıklar, kalın ve italik yazılar, madde işaretli ve numaralı listeler, tablolar, resimler ve bağlantılar PDF'de yer alır. Özel yazı tipleri, yazı renkleri, üst bilgi ve alt bilgi, sayfa numaraları, metin kutuları, WordArt ve çok sütunlu sayfa düzeni sade hâle gelir. Sayfa sonları da Word'dekiyle aynı yerde olmayabilir; önizlemede gördüğün akış PDF'ye yansır.</p>
          <p>Biçimin tamamen aynı kalması gereken resmî bir belge hazırlıyorsan, bilgisayarında Word varsa Dosya → Farklı Kaydet → PDF yolu en doğru sonucu verir. Word'ün olmadığı bir bilgisayarda, telefonda ya da okul ve iş yeri bilgisayarında hızlıca PDF gerekiyorsa bu araç işini görür.</p>
          <h3>Önizleme neden önemli?</h3>
          <p>PDF'ye geçmeden önce belgen sayfada A4 görünümünde gösterilir. Yazı boyutunu 10, 11 ya da 12 punto yapabilir, kenar boşluğunu daraltıp genişletebilirsin. Geniş tablolar dikey sayfaya sığmıyorsa <b>Yatay</b> yönü seç; tablonun tamamı tek satırda görünür. Önizlemede bir şey eksikse, örneğin bir metin kutusundaki yazı görünmüyorsa, bu yazıyı Word'de normal paragrafa taşıyıp dosyayı yeniden seçmek en kısa çözümdür. Resimler belgenin içine gömülü olduğu sürece PDF'de de yer alır.</p>
          <h3>Sık karşılaşılan durumlar</h3>
          <p><b>Eski .doc dosyası:</b> Bu araç yalnız <code>.docx</code> okur. Word'de dosyayı açıp "Word Belgesi (.docx)" olarak kaydet, sonra tekrar dene. <b>PDF çok büyük çıktı:</b> Görüntü tabanlı PDF'ler metin tabanlılardan büyüktür; e-Devlet ya da üniversite sistemindeki boyut sınırına takılırsan <a href="/pdf-sikistirma/">PDF sıkıştırma</a> aracıyla küçült ya da <b>Yazdır</b> yolunu kullan. <b>Birden fazla belgeyi tek PDF yapmak:</b> her birini ayrı çevir, sonra <a href="/pdf-birlestirme/">PDF birleştirme</a> ile birleştir.</p>
          <h3>Telefonda Word'ü PDF yapmak</h3>
          <p>Araç Android ve iPhone tarayıcılarında da çalışır. E-postayla ya da WhatsApp'tan gelen bir .docx dosyasını önce telefonuna kaydet, sonra bu sayfada <b>Word dosyası seç</b> ile Dosyalar uygulamasından aç. PDF indir düğmesi dosyayı İndirilenler klasörüne kaydeder. iPhone'da Yazdır seçeneğini kullanırsan açılan pencerede önizlemeye iki parmakla dokunup paylaş menüsünden "Dosyalara Kaydet"i seçerek metni seçilebilir PDF elde edebilirsin. Uzun belgelerde, örneğin 50 sayfalık bir raporda, telefonun belleği yetmeyebilir; böyle bir durumda belgeyi bilgisayarda çevir.</p>
          <p>Ters yönde bir ihtiyacın varsa <a href="/pdf-to-word/">PDF to Word</a> aracı metin içeren PDF'leri düzenlenebilir Word dosyasına çevirir. Excel tablolarını PDF yapmak için <a href="/excel-to-pdf/">Excel to PDF</a> aracını kullanabilirsin.</p>`,
  faq: [
    ["Word'ü PDF'ye ücretsiz çevirebilir miyim?", "Evet. Araç ücretsizdir; kayıt, filigran ya da günlük dosya sınırı yoktur. Dönüştürme tarayıcında yapıldığı için tek sınır cihazının belleğidir."],
    ["Word dosyam bir sunucuya yükleniyor mu?", "Hayır. Belge tarayıcında açılır, PDF yine bu cihazda oluşturulur. Dosya hiçbir sunucuya gönderilmez."],
    ["Biçimlendirme birebir korunur mu?", "Tam olarak değil. Başlıklar, kalın ve italik yazı, listeler, tablolar, resimler ve bağlantılar korunur; özel yazı tipleri, renkler, üst ve alt bilgi, metin kutuları ve sayfa sonları sade hâle gelir."],
    ["PDF'deki metni seçip kopyalayabilir miyim?", "PDF indir düğmesi sayfaları görüntü olarak kaydeder, metin seçilemez. Metni seçilebilir bir PDF için Yazdır / PDF kaydet düğmesine basıp hedef olarak PDF olarak kaydet seçeneğini kullan."],
    ["Eski .doc dosyalarını çevirebilir miyim?", "Hayır, araç yalnız .docx okur. Dosyayı Word'de açıp Farklı Kaydet ile Word Belgesi (.docx) olarak kaydettikten sonra çevirebilirsin."]
  ],
  steps: ["Word (.docx) dosyanı seç.", "Önizlemeyi kontrol et; yön, kenar boşluğu ve yazı boyutunu seç.", "<b>PDF indir</b>'e bas ya da metni seçilebilir PDF için <b>Yazdır</b>'ı kullan."],
  facts: ["Yalnız .docx okunur; .doc dosyasını önce .docx olarak kaydet.", "İçerik korunur, birebir düzen korunmaz: yazı tipi, renk ve üst/alt bilgi sadeleşir.", "PDF indir görüntü tabanlıdır; Yazdır seçeneği metni seçilebilir bırakır."]
});
