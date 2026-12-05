import { pdfToImageTool, FACTS_PDF } from "../lib.mjs";
export default {
  cat: "pdf",
  title: "PDF to PNG – PDF Sayfalarını PNG'ye Çevir",
  desc: "PDF sayfalarını kayıpsız ve keskin PNG resimlere dönüştür. 300 DPI'a kadar çözünürlük, sayfa seçimi ve ZIP indirme. Dosyan cihazından çıkmaz.",
  ogTitle: "PDF to PNG — kayıpsız, keskin sayfa resimleri",
  ogDesc: "PDF sayfalarını PNG yap, ZIP olarak indir. Tarayıcıda çalışır, yükleme yok.",
  appName: "PDF to PNG Dönüştürücü",
  crumb: "PDF to PNG",
  h1: "PDF to PNG: sayfaları kayıpsız resme çevir",
  lead: "Tablo, grafik, logo ve yazı ağırlıklı PDF'ler için en net sonuç. Her sayfa ayrı bir PNG olur; çözünürlüğü sen seçersin.",
  features: ["PDF sayfalarını PNG'ye çevirme", "Kayıpsız çıktı", "72-300 DPI", "Sayfa seçimi", "ZIP indirme", "Tarayıcıda çalışır"],
  pills: ["Kayıpsız", "300 DPI'a kadar", "ZIP indirme"],
  tool: pdfToImageTool("png"),
  steps: ["PDF dosyasını seç.", "Çözünürlüğü seç, gerekirse sayfaları işaretle.", "<b>PNG'ye çevir</b>'e bas, resimleri indir."],
  facts: FACTS_PDF,
  preload: "pdfjs jszip",
  scripts: ["/assets/js/pdf-to-image.js"],
  prose: `
          <h2>PDF'yi PNG'ye neden çevirirsin?</h2>
          <p>PNG kayıpsız bir resim formatıdır: pikseller sıkıştırılırken bozulmaz. Bu yüzden PDF'deki küçük yazılar, tablo çizgileri, grafikler ve logolar JPG'de görülen bulanık kenarlar olmadan çıkar. Bir raporun grafiğini sunuma koymak, bir faturanın tablosunu ekran görüntüsü gibi paylaşmak ya da bir çizimi tasarım programında kullanmak istiyorsan PNG doğru seçimdir.</p>
          <h3>Adım adım</h3>
          <ol>
            <li>PDF dosyasını yukarıdaki alana bırak ya da <b>PDF seç</b>'e dokun.</li>
            <li>Çözünürlüğü seç. Ekranda kullanacaksan 96 veya 150 DPI, baskı için 300 DPI yeterli.</li>
            <li>Bütün sayfalar mı lazım, yoksa birkaçı mı? Gerekli sayfaların küçük resimlerine tıkla.</li>
            <li><b>PNG'ye çevir</b>'e bas. Tek sayfa doğrudan iner, birden fazla sayfa ZIP olarak gelir.</li>
          </ol>
          <h3>PNG mi JPG mi? Kısa karşılaştırma</h3>
          <table>
            <tr><th></th><th>PNG</th><th>JPG</th></tr>
            <tr><td>Sıkıştırma</td><td>Kayıpsız</td><td>Kayıplı (ayarlanabilir)</td></tr>
            <tr><td>Yazı ve çizgi</td><td>Çok keskin</td><td>Kenarlarda hafif bulanıklık</td></tr>
            <tr><td>Fotoğraf ve tarama</td><td>Büyük dosya</td><td>Küçük dosya, iyi görünüm</td></tr>
            <tr><td>150 DPI A4 metin sayfası</td><td>~250-600 KB</td><td>~150-350 KB</td></tr>
          </table>
          <p>PDF'nin içinde çoğunlukla fotoğraf ya da taranmış sayfa varsa <a href="/pdf-to-jpg/">PDF to JPG</a> aracı aynı görünümü daha küçük dosyayla verir. Çıkan PNG'leri küçültmek istersen <a href="/resim-kucultme/">resim küçültme</a>, JPG'ye dönüştürmek istersen <a href="/png-to-jpg/">PNG to JPG</a> aracını kullanabilirsin.</p>
          <h3>Gizlilik</h3>
          <p>PDF sayfaları, tarayıcında çalışan <code>pdf.js</code> ile çizilir ve resme dönüştürülür. Dosyan bir sunucuya yüklenmez, kuyrukta beklemez, işlem sonrası bir yerde saklanmaz. Sayfayı kapattığında her şey bellekten silinir. Şifreli PDF'lerde şifreyi sorar; şifre de cihazında kalır.</p>
          <h3>Şeffaf arka plan olur mu?</h3>
          <p>PDF sayfaları kâğıt gibi beyaz zeminle çizilir, bu yüzden çıktı PNG'lerin arka planı beyazdır. Bir logoyu ya da imzayı şeffaf yapmak istiyorsan PNG'yi <a href="/arka-plan-silme/">arka plan silme</a> aracına yükleyebilirsin.</p>
          <h3>Örnek kullanım alanları</h3>
          <ul>
            <li><b>Sunum hazırlamak:</b> Rapordaki bir grafiği 150 DPI PNG olarak alıp PowerPoint ya da Google Slaytlar'a yapıştır; yazılar büyütünce bile dağılmaz.</li>
            <li><b>Web sitesi ve blog:</b> Bir broşürün sayfasını 96 DPI ile çevirip yazının içine görsel olarak koy.</li>
            <li><b>Ödev ve tez:</b> Makaledeki tabloyu ya da şekli ayrı bir resim olarak kullanmak için yalnız o sayfayı seç.</li>
            <li><b>Tasarım:</b> Vektör çizim içeren PDF'yi 300 DPI PNG yapıp Canva veya Photoshop'ta katman olarak aç.</li>
          </ul>
          <h3>Sık yapılan hatalar</h3>
          <p>Fotoğraf ağırlıklı bir katalog ya da taranmış belgeyi PNG'ye çevirmek gereksiz büyük dosyalar üretir; 20 sayfalık bir taramada ZIP kolayca 100 MB'ı geçer. Bu tür PDF'lerde JPG daha doğru seçimdir. Tersine, ince çizgili teknik çizimleri ya da küçük puntolu tabloları JPG yapmak harflerin çevresinde bozulmaya yol açar; burada PNG kullan. Çıktıyı sunumda kullanacaksan 150 DPI, büyük ekranda ya da baskıda kullanacaksan 300 DPI seçmek yeterli. Çok sayfalı belgelerde yalnız gereken sayfaları işaretlemek hem süreyi hem dosya boyutunu kısaltır. Dönüşüm bitince her PNG'yi tek tek ya da hepsini birden ZIP olarak indirebilirsin.</p>`,
  faq: [
    ["PDF to PNG dönüştürmede kalite kaybı olur mu?", "PNG kayıpsız olduğu için sıkıştırmadan kaynaklı kayıp olmaz. Netliği belirleyen tek şey seçtiğin çözünürlüktür; baskı için 300 DPI seç."],
    ["Sadece bir sayfayı PNG yapabilir miyim?", "Evet. Sayfanın küçük resmine tıklayıp seç ve çevir; tek sayfa olduğu için PNG doğrudan iner, ZIP açman gerekmez."],
    ["PDF dosyam bir sunucuya yükleniyor mu?", "Hayır. Dönüştürme tamamen tarayıcında, cihazının işlemcisiyle yapılır. Dosya internete gönderilmez."],
    ["PNG dosyaları neden büyük çıkıyor?", "PNG kayıpsız olduğu için fotoğraf içeren sayfalarda dosya büyür. Böyle PDF'lerde JPG çıktısı ya da daha düşük DPI daha uygun olur."],
  ],
};
