import { pdfToImageTool, FACTS_PDF } from "../lib.mjs";
export default {
  cat: "pdf",
  title: "PDF to JPG – PDF'yi Resme Çevir (Ücretsiz)",
  desc: "PDF sayfalarını yüksek kaliteli JPG resimlere dönüştür, istediğin sayfaları seç, tek tek ya da ZIP olarak indir. Dosyan sunucuya gönderilmez.",
  ogTitle: "PDF to JPG — PDF sayfalarını resme çevir",
  ogDesc: "150 veya 300 DPI, sayfa seçimi, ZIP indirme. PDF dosyan cihazından çıkmaz.",
  appName: "PDF to JPG Dönüştürücü",
  crumb: "PDF to JPG",
  h1: "PDF to JPG: PDF'yi resme çevir",
  lead: "PDF'nin her sayfasını ayrı bir JPG resim yap. Çözünürlüğü ve kaliteyi sen seç; tek sayfayı ya da hepsini ZIP olarak indir.",
  features: ["PDF sayfalarını JPG'ye çevirme", "72-300 DPI çözünürlük", "JPG kalite ayarı", "Sayfa seçimi", "ZIP ile toplu indirme", "Şifreli PDF desteği", "Tarayıcıda çalışır"],
  pills: ["300 DPI'a kadar", "ZIP indirme", "Kayıt yok"],
  tool: pdfToImageTool("jpg"),
  steps: ["PDF dosyasını seç ya da sürükle.", "Çözünürlüğü seç; istersen yalnız bazı sayfaları işaretle.", "<b>JPG'ye çevir</b>'e bas; resimler tek tek ya da ZIP olarak iner."],
  facts: FACTS_PDF,
  preload: "pdfjs jszip",
  scripts: ["/assets/js/pdf-to-image.js"],
  prose: `
          <h2>PDF'yi JPG'ye çevirme nasıl yapılır?</h2>
          <p>PDF dosyanı yukarıdaki alana bırak. Sayfalar küçük resimler halinde listelenir. Tüm sayfaları çevirmek için doğrudan <b>JPG'ye çevir</b> düğmesine bas; yalnız birkaç sayfa lazımsa önce o sayfaların küçük resimlerine tıkla. Tek sayfa seçtiysen JPG dosyası doğrudan iner, birden fazla sayfada hepsi tek bir ZIP dosyasında toplanır. ZIP'i açmadan tek tek indirmek için listedeki <b>İndir</b> düğmelerini de kullanabilirsin.</p>
          <p>Dönüştürme, Mozilla'nın Firefox'ta da kullandığı <code>pdf.js</code> motoruyla tarayıcının içinde yapılır. Yani PDF'nin bir sunucuya yüklenmez, başka birinin bilgisayarında işlenmez. Banka dökümü, tapu, sağlık raporu gibi belgeleri resme çevirirken bunu bilmek iyi olur.</p>
          <h3>Hangi çözünürlüğü seçmeliyim?</h3>
          <table>
            <tr><th>DPI</th><th>A4 sayfa kaç piksel olur?</th><th>Ne zaman?</th></tr>
            <tr><td>72</td><td>595 × 842</td><td>Hızlı önizleme, mesajla gönderme</td></tr>
            <tr><td>96</td><td>794 × 1123</td><td>Ekranda okuma, web sitesine koyma</td></tr>
            <tr><td>150</td><td>1240 × 1754</td><td>WhatsApp, e-posta, sunum. Çoğu iş için yeterli</td></tr>
            <tr><td>300</td><td>2480 × 3508</td><td>Çıktı alma, küçük yazıların okunması, OCR</td></tr>
          </table>
          <p>DPI iki katına çıkınca piksel sayısı dört katına, dosya boyutu da yaklaşık üç-dört katına çıkar. 100 sayfalık bir PDF'yi 300 DPI ile çevirmek telefonda biraz sürebilir; ilerleme çubuğu kaçıncı sayfada olduğunu gösterir.</p>
          <h3>JPG mi, PNG mi?</h3>
          <p>Fotoğraf ve taranmış sayfa içeren PDF'lerde JPG daha küçük dosya verir. Kalite ayarını %85 civarında bırakırsan fark gözle seçilmez. Sayfada ince çizgiler, tablo, logo ya da düz renkler çoğunluktaysa <a href="/pdf-to-png/">PDF to PNG</a> aracı kayıpsız ve daha keskin sonuç verir.</p>
          <h3>Sık karşılaşılan durumlar</h3>
          <ul>
            <li><b>Şifreli PDF:</b> Açılış şifresi olan dosyada araç şifreyi sorar. Şifre de sayfadan dışarı gönderilmez.</li>
            <li><b>Instagram ya da sunum için tek sayfa:</b> Sadece o sayfayı seçip 150 DPI ile çevir, JPG doğrudan iner.</li>
            <li><b>Resimleri yeniden PDF yapmak:</b> Düzenlediğin resimleri <a href="/jpg-to-pdf/">JPG to PDF</a> ile tekrar tek dosyada topla.</li>
            <li><b>PDF çok büyükse:</b> Resme çevirmek yerine <a href="/pdf-sikistirma/">PDF sıkıştırma</a> ile boyutu düşürmek daha pratik olabilir.</li>
          </ul>
          <h3>Telefonda PDF'yi JPG yapmak</h3>
          <p>Araç Android ve iPhone tarayıcılarında da çalışır. <b>PDF seç</b>'e dokununca Dosyalar uygulaması açılır; WhatsApp'tan ya da e-postadan indirdiğin PDF'ler genellikle İndirilenler klasöründedir. Telefonda tek tek indirilen JPG'ler galeriye değil İndirilenler'e düşer; iPhone'da dosyayı açıp paylaş menüsünden <b>Resmi Kaydet</b> diyerek Fotoğraflar'a alabilirsin. Çok sayfalı belgelerde 150 DPI hem hızlı hem yeterince net sonuç verir; 300 DPI'ı yalnız gerçekten baskı alacaksan seç, çünkü eski telefonlarda bellek yetmeyebilir.</p>
          <h3>Sık yapılan hatalar</h3>
          <p>En yaygın hata gereğinden yüksek çözünürlük seçmek: 300 DPI'lık 50 sayfa, telefona ve WhatsApp'a yüklenemeyecek kadar büyük bir ZIP verir. Ekranda bakılacak resimler için 150 DPI yeter. İkinci hata, yazı ağırlıklı sayfalarda JPG kalitesini %60'ın altına indirmek; harflerin çevresinde gri lekeler oluşur. Belgeyi bir forma resim olarak yükleyeceksen önce kurumun KB sınırına bak; gerekirse çıkan JPG'yi <a href="/resim-kucultme/">resim küçültme</a> aracında hedef KB ile küçült.</p>`,
  faq: [
    ["PDF'nin tüm sayfaları resme çevrilir mi?", "Evet. Tüm sayfaları veya seçtiğin sayfaları JPG olarak ayrı ayrı ya da ZIP halinde indirebilirsin."],
    ["Çözünürlüğü seçebilir miyim?", "Evet; 72 DPI (önizleme), 96 DPI (ekran), 150 DPI (yüksek) ve 300 DPI (baskı kalitesi) seçenekleri vardır. JPG kalitesini de %40-100 arasında ayarlayabilirsin."],
    ["PDF dosyam güvende mi?", "Dosya sunucuya gönderilmez; dönüştürme tamamen tarayıcında yapılır. Sayfayı kapattığında dosya bellekten de silinir."],
    ["Şifreli PDF'yi JPG'ye çevirebilir miyim?", "Açılış şifresini biliyorsan evet. Araç şifreyi sorar, PDF'yi cihazında açar ve sayfaları resme çevirir."],
  ],
};
