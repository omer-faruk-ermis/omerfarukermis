import { dropzone, privacy, fileBar, FACTS_PDF } from "../lib.mjs";
export default {
  cat: "pdf",
  title: "PDF Sayfa Silme – PDF'den Sayfa Çıkar (Ücretsiz)",
  desc: "PDF'deki gereksiz sayfaları tıklayarak işaretle ya da numarasını yaz, kalan sayfaları yeni PDF olarak indir. Kalite kaybı yok, dosyan cihazından çıkmaz.",
  ogTitle: "PDF Sayfa Silme — tıkla, sil, indir",
  ogDesc: "Boş, hatalı ya da gereksiz sayfaları PDF'den at. Kayıt yok, yükleme yok.",
  appName: "PDF Sayfa Silme Aracı",
  crumb: "PDF sayfa silme",
  h1: "PDF sayfa silme",
  lead: "Boş sayfaları, yanlış taranan kâğıtları ya da paylaşmak istemediğin bölümleri PDF'den çıkar. Sayfaları küçük resimlerine bakarak seçersin; kalanlar yeni PDF olarak iner.",
  features: ["Tıklayarak sayfa seçme", "Numara ile sayfa silme (1-3, 7)", "Seçimi tersine çevirme", "Sayfa önizlemesi", "Kalite kaybı olmadan kaydetme", "Tarayıcıda çalışır"],
  pills: ["Görerek seç", "Kalite kaybı yok", "Kayıt yok"],
  tool: `
          <div class="ft" id="tool">
            ${dropzone({ title: "PDF dosyasını buraya bırak", hint: "Tek PDF · sayfaları önizleyip silinecekleri seçeceksin", btn: "PDF seç", single: true })}
            <div id="work" class="ft" hidden>
              ${fileBar()}
              <div class="ft-opts">
                <div class="field"><label for="ranges">Silinecek sayfalar</label><input class="input" id="ranges" autocomplete="off" inputmode="numeric" placeholder="Örnek: 2, 5-7"></div>
                <div class="field"><span class="label">Seçim</span><button type="button" class="btn btn--ghost" id="invert">Seçimi tersine çevir</button></div>
              </div>
              <p class="hint" id="info" style="margin:0"></p>
              <ul class="ft-thumbs ft-pick ft-del" id="pages" aria-label="PDF sayfaları"></ul>
              <div class="row"><button type="button" class="btn btn--primary btn--lg" id="go" disabled>Silinecek sayfaları seç</button></div>
              <div id="res" class="ft-result" hidden></div>
            </div>
            <div id="st"></div>
            ${privacy("Sayfalar bu cihazda silinir.")}
          </div>`,
  steps: ["PDF dosyasını seç.", "Silinecek sayfalara tıkla ya da numaralarını yaz.", "<b>Sil ve indir</b>'e bas; kalan sayfalar yeni PDF olur."],
  facts: FACTS_PDF,
  preload: "pdflib pdfjs",
  scripts: ["/assets/js/pdf-pages.js", "/pdf-sayfa-silme/app.js"],
  prose: `
          <h2>PDF'den sayfa nasıl silinir?</h2>
          <p>PDF dosyanı yukarıdaki alana bırak. Her sayfa küçük bir resim olarak listelenir. Silmek istediğin sayfalara tıkla; işaretlenen sayfa kırmızı çarpıyla soluklaşır. Sayfa numaralarını biliyorsan kutuya <code>2, 5-7</code> gibi yazman da yeterli; tıkladıkça kutu, yazdıkça küçük resimler kendiliğinden güncellenir. <b>Sil ve indir</b>'e bastığında kalan sayfalar aynı sırayla yeni bir PDF'ye kopyalanır ve dosya <code>-duzenlenmis.pdf</code> ekiyle iner. Orijinal dosyan değişmez.</p>
          <h3>Seçimi tersine çevir ne işe yarar?</h3>
          <p>Bazen silmek istediğin sayfa sayısı, tutmak istediğinden çok daha fazladır. Örneğin 60 sayfalık bir rapordan yalnız 3 sayfayı saklamak istiyorsan önce o 3 sayfayı işaretle, sonra <b>Seçimi tersine çevir</b>'e bas: geriye kalan 57 sayfa silinecek olarak işaretlenir. Belirli sayfaları ayrı dosya olarak almak için <a href="/pdf-bolme/">PDF bölme</a> aracındaki "Seçerek çıkar" modu da aynı sonucu verir.</p>
          <h3>Sık kullanılan durumlar</h3>
          <table>
            <tr><th>Durum</th><th>Ne yapmalı?</th></tr>
            <tr><td>Tarayıcıdan boş arka yüzler çıktı</td><td>Boş sayfalara tıkla ya da <code>2, 4, 6</code> yaz</td></tr>
            <tr><td>Fatura ekinde reklam sayfası var</td><td>Son sayfayı işaretle, sil</td></tr>
            <tr><td>Kişisel bilgi içeren sayfayı paylaşmak istemiyorsun</td><td>O sayfayı sil, kalanını gönder</td></tr>
            <tr><td>Kapak ve içindekiler gereksiz</td><td><code>1-3</code> yaz</td></tr>
          </table>
          <h3>Kalite bozulur mu?</h3>
          <p>Hayır. Kalan sayfalar yeniden çizilmez, resme dönüştürülmez; <code>pdf-lib</code> onları olduğu gibi yeni dosyaya taşır. Metin seçilebilir ve aranabilir kalır, bağlantılar ve yazı tipleri korunur. Silinen sayfalardaki resimler artık kullanılmadığı için yeni dosya çoğu zaman orijinalden küçük çıkar.</p>
          <h3>Telefonda sayfa silme</h3>
          <p>Araç telefon tarayıcısında da aynı şekilde çalışır. Sayfalar ekranda üçerli dizilir, silmek istediğin sayfalara dokunman yeterli. Çok sayfalı belgelerde aşağı kaydırdıkça önizlemeler çizilir; telefonun belleği yorulmaz. Yeni PDF İndirilenler klasörüne kaydedilir ve oradan doğrudan e-postaya ya da mesajlaşma uygulamasına eklenebilir.</p>
          <h3>Gizlilik</h3>
          <p>Bu tür araçlara genellikle hassas belgeler yüklenir: banka ekstresi, sağlık raporu, kira sözleşmesi. Bu sayfa dosyayı hiçbir sunucuya göndermez; tüm işlem tarayıcında, cihazının belleğinde yapılır. iLovePDF ya da Smallpdf gibi sitelerde dosya önce onların sunucusuna yüklenir. Burada ise araç bileşenleri sayfa açılınca yüklenir; sonrasında internet kesilse bile silme işlemi çalışır.</p>
          <p>Silme sonrası sayfaların yönü bozuksa <a href="/pdf-dondurme/">PDF döndürme</a>, dosyayı başka PDF'lerle birleştirmek için <a href="/pdf-birlestirme/">PDF birleştirme</a>, e-posta için küçültmek gerekirse <a href="/pdf-sikistirma/">PDF sıkıştırma</a> aracına geç.</p>
          <h3>Sık yapılan hatalar</h3>
          <p>Silme işleminden önce küçük resimlere bir kez bak: taranmış belgelerde boş görünen sayfanın arkasında soluk bir imza ya da kaşe olabilir. Silinen sayfalar yeni dosyada yer almaz ama orijinal dosyan olduğu gibi kalır, yani yanlış bir seçim yaparsan aynı PDF'yi tekrar açıp baştan başlayabilirsin. Sayfa numarası yazarken küçük resimlerin sol üstündeki sırayı esas al; belgenin kendi içinde basılı numaralar farklı olabilir. Silme sonrası dosya bir forma yüklenecekse boyutu kontrol et; gerekirse <a href="/pdf-sikistirma/">PDF sıkıştırma</a> ile küçült.</p>`,
  faq: [
    ["PDF'den birden fazla sayfa aynı anda silinebilir mi?", "Evet. İstediğin kadar sayfayı tıklayarak işaretle ya da 2, 5-7 gibi aralık yaz; hepsi tek seferde silinir."],
    ["Sayfa silince PDF'nin kalitesi düşer mi?", "Hayır. Kalan sayfalar yeniden çizilmeden kopyalanır; metin, görseller ve yazı tipleri aynen korunur."],
    ["Tüm sayfaları silebilir miyim?", "Hayır, bir PDF'de en az bir sayfa kalmalıdır. Araç tüm sayfalar seçildiğinde silme düğmesini kapatır."],
    ["Dosyam bir sunucuya yükleniyor mu?", "Hayır. Sayfa silme tamamen tarayıcında yapılır; PDF dosyan cihazından dışarı çıkmaz."],
  ],
};
