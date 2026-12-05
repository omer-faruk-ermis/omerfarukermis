import { dropzone, privacy, fileBar, FACTS_PDF } from "../lib.mjs";
export default {
  cat: "pdf",
  title: "PDF Döndürme – PDF Sayfalarını Çevir (Ücretsiz)",
  desc: "Yan ya da ters duran PDF sayfalarını tek tek veya hepsini birden 90° döndür ve kalıcı olarak kaydet. Kalite kaybı yok, dosyan hiçbir yere yüklenmez.",
  ogTitle: "PDF Döndürme — yan duran sayfaları düzelt",
  ogDesc: "Sayfaya tıkla, 90° döndür, kaydet. Kalite kaybı yok, dosya cihazından çıkmaz.",
  appName: "PDF Döndürme Aracı",
  crumb: "PDF döndürme",
  h1: "PDF döndürme",
  lead: "Yan taranmış ya da ters duran sayfaları düzelt. İstediğin sayfayı tek tek, ya da tüm belgeyi tek düğmeyle 90° çevir ve kalıcı olarak kaydet.",
  features: ["Tek sayfa döndürme", "Tüm sayfaları döndürme", "90°, 180°, 270°", "Sayfa önizlemesi", "Kalite kaybı yok", "Tarayıcıda çalışır"],
  pills: ["Tek tek ya da toplu", "Kalite kaybı yok", "Kayıt yok"],
  tool: `
          <div class="ft" id="tool">
            ${dropzone({ title: "PDF dosyasını buraya bırak", hint: "Tek PDF · sayfaları görüp döndüreceksin", btn: "PDF seç", single: true })}
            <div id="work" class="ft" hidden>
              ${fileBar()}
              <div class="row"><button type="button" class="btn btn--sm" id="allL">⟲ Tümünü sola</button><button type="button" class="btn btn--sm" id="allR">⟳ Tümünü sağa</button><button type="button" class="btn btn--sm btn--ghost" id="reset">Sıfırla</button></div>
              <p class="hint" id="info" style="margin:0"></p>
              <ul class="ft-thumbs ft-pick" id="pages" aria-label="PDF sayfaları"></ul>
              <div class="row"><button type="button" class="btn btn--primary btn--lg" id="go" disabled>Kaydet ve indir</button></div>
              <div id="res" class="ft-result" hidden></div>
            </div>
            <div id="st"></div>
            ${privacy("Döndürme bu cihazda yapılır.")}
          </div>`,
  steps: ["PDF dosyasını seç.", "Döndürmek istediğin sayfaya tıkla; her tıklama 90° sağa çevirir.", "<b>Kaydet ve indir</b>'e bas."],
  facts: FACTS_PDF,
  preload: "pdflib pdfjs",
  scripts: ["/assets/js/pdf-pages.js", "/pdf-dondurme/app.js"],
  prose: `
          <h2>PDF sayfaları nasıl döndürülür?</h2>
          <p>PDF'yi yukarıdaki alana bırak; tüm sayfalar küçük resim olarak açılır. Yan duran bir sayfaya her tıkladığında sayfa 90° saat yönünde döner: bir tık 90°, iki tık 180° (baş aşağı duran sayfalar için), üç tık 270°. Tüm belge yan taranmışsa <b>Tümünü sağa</b> ya da <b>Tümünü sola</b> düğmesi her sayfayı birden çevirir. Yanlış yaptıysan <b>Sıfırla</b> her şeyi ilk haline döndürür. Bitince <b>Kaydet ve indir</b>'e bas; yeni dosya <code>-dondurulmus.pdf</code> ekiyle iner.</p>
          <h3>Döndürme kalıcı mı?</h3>
          <p>Evet. Bir PDF okuyucusunda (Adobe Reader, Chrome, Edge) "görünümü döndür" dediğinde değişiklik yalnız o an ekranda geçerlidir; dosyayı başkasına gönderdiğinde sayfa yine yan açılır. Bu araç ise her sayfanın kendi döndürme bilgisini PDF'nin içine yazar. Dosya hangi programda, hangi cihazda açılırsa açılsın sayfa düz görünür ve düz yazdırılır.</p>
          <h3>Kalite neden bozulmaz?</h3>
          <p>Döndürme işlemi sayfayı resme çevirmez, yeniden çizmez. PDF'de her sayfanın bir <code>/Rotate</code> değeri vardır (0, 90, 180 veya 270); araç yalnız bu değeri değiştirir. Bu yüzden metin seçilebilir kalır, dosya boyutu neredeyse aynı çıkar ve 300 sayfalık bir belge bile birkaç saniyede kaydedilir.</p>
          <h3>Ne zaman lazım olur?</h3>
          <ul>
            <li>Tarayıcıya kâğıt ters ya da yan konduğunda çıkan PDF'lerde.</li>
            <li>Telefonla taranan belgelerde, uygulama yönü yanlış algıladığında.</li>
            <li>Dikey bir rapora yatay tablolar eklendiğinde, sadece o sayfaları çevirmek için.</li>
            <li>Birleştirilen PDF'lerde bazı sayfaların yönü farklı kaldığında.</li>
          </ul>
          <h3>Telefonda kullanım</h3>
          <p>Telefonda sayfa küçük resimleri üçerli dizilir; döndürmek istediğin sayfaya dokunman yeterli. Sayfanın köşesindeki ⟳ düğmesi de aynı işi yapar. Kaydettiğin dosya İndirilenler klasörüne düşer ve oradan WhatsApp, e-posta ya da Google Drive'a doğrudan gönderilebilir. Çok sayfalı belgelerde önizlemeler sen kaydırdıkça çizilir, bu yüzden 200 sayfalık bir PDF bile telefonu yormadan açılır.</p>
          <h3>Dosyam güvende mi?</h3>
          <p>PDF hiçbir sunucuya yüklenmez. Sayfa önizlemeleri <code>pdf.js</code>, kaydetme <code>pdf-lib</code> ile tarayıcının içinde yapılır. Bu yüzden imzalı sözleşme, tapu, diploma gibi belgeleri gönül rahatlığıyla düzeltebilirsin. Bu kütüphaneler sayfa açılınca arka planda yüklenir; sonrasında internet kesilse bile araç çalışır.</p>
          <p>Düzelttiğin dosyada fazladan sayfalar varsa <a href="/pdf-sayfa-silme/">PDF sayfa silme</a>, başka dosyalarla birleştirmek için <a href="/pdf-birlestirme/">PDF birleştirme</a>, sayfaları ayırmak için <a href="/pdf-bolme/">PDF bölme</a> aracını kullanabilirsin. Fotoğraflardan PDF hazırlıyorsan <a href="/jpg-to-pdf/">JPG to PDF</a> aracında her resmi eklerken de döndürebilirsin.</p>
          <h3>Sık yapılan hatalar</h3>
          <p>En sık hata, PDF okuyucusundaki "döndür" düğmesiyle sayfayı düzelttiğini sanıp dosyayı göndermektir; o döndürme kaydedilmez ve alıcı sayfayı yine yan görür. Bu araçta kaydedilen dosya her yerde düz açılır. İkinci hata, karışık yönlü belgelerde <b>Tümünü sağa</b>'ya basmak; düz duran sayfalar da döner. Böyle belgelerde yalnız yan duran sayfalara tek tek tıkla. Ters duran (baş aşağı) sayfalar için iki kez tıklamak yeterli, yani 180°. Kaydetmeden önce küçük resimlerin hepsinin düz göründüğünü kontrol et.</p>`,
  faq: [
    ["PDF'de sadece bir sayfayı döndürebilir miyim?", "Evet. Yalnız döndürmek istediğin sayfanın küçük resmine tıkla; diğer sayfalar olduğu gibi kalır."],
    ["Döndürülen PDF kaydedilince düz mü açılır?", "Evet. Döndürme bilgisi PDF dosyasının içine yazılır; dosya her programda ve yazıcıda düz görünür."],
    ["Döndürme PDF kalitesini düşürür mü?", "Hayır. Sayfalar resme çevrilmez, yalnız yön bilgisi değişir. Metin seçilebilir kalır ve dosya boyutu neredeyse aynıdır."],
    ["PDF dosyam internete yükleniyor mu?", "Hayır. Döndürme tamamen tarayıcında yapılır; dosyan cihazından çıkmaz."],
  ],
};
