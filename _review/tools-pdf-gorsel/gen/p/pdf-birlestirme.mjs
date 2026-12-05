import { dropzone, privacy, FACTS_PDF } from "../lib.mjs";
export default {
  cat: "pdf",
  title: "PDF Birleştirme – PDF Dosyalarını Ücretsiz Birleştir",
  desc: "Birden fazla PDF dosyasını sıralayıp ücretsiz olarak tek PDF'de birleştir. Kayıt yok, dosyan sunucuya yüklenmez; işlem tamamen tarayıcında yapılır.",
  ogTitle: "PDF Birleştirme — sırala, birleştir, indir",
  ogDesc: "PDF'leri sürükleyerek sırala, istediğin sayfaları seç, tek dosya yap. Yükleme yok.",
  appName: "PDF Birleştirme Aracı",
  crumb: "PDF birleştirme",
  h1: "PDF birleştirme",
  lead: "İki ya da daha fazla PDF'yi istediğin sırayla tek dosyada topla. Her dosyadan yalnız gereken sayfaları da seçebilirsin.",
  features: ["Sınırsız PDF birleştirme", "Sürükle-bırak sıralama", "Dosya başına sayfa aralığı", "İlk sayfa önizlemesi", "Filigransız çıktı", "Tarayıcıda çalışır"],
  pills: ["Sınırsız dosya", "Sayfa seçimi", "Filigran yok"],
  tool: `
          <div class="ft" id="tool">
            ${dropzone({ title: "PDF dosyalarını buraya bırak", hint: "Birden fazla PDF seçebilirsin · sonra sürükleyerek sırala", btn: "PDF seç", addTitle: "+ PDF ekle" })}
            <div id="work" class="ft" hidden>
              <div class="ft-bar">
                <span class="ft-count" id="count"></span>
                <div class="row"><button type="button" class="btn btn--sm btn--ghost" id="clear">Hepsini kaldır</button></div>
              </div>
              <ul class="ft-thumbs ft-thumbs--files ft-sortable" id="list" aria-label="Birleştirme sırası"></ul>
              <p class="hint" style="margin:0">Sırayı değiştirmek için kartı sürükle ya da ‹ › düğmelerini kullan. Bir dosyadan yalnız bazı sayfaları almak için kutuya <code>1-3, 5</code> gibi aralık yaz; boş bırakırsan tüm sayfalar eklenir.</p>
              <div class="row"><button type="button" class="btn btn--primary btn--lg" id="go">PDF'leri birleştir</button></div>
              <div id="res" class="ft-result" hidden></div>
            </div>
            <div id="st"></div>
            ${privacy("Birleştirme bu cihazda yapılır.")}
          </div>`,
  steps: ["PDF dosyalarını seç ya da sürükle.", "Kartları istediğin sıraya getir; gerekirse sayfa aralığı yaz.", "<b>PDF'leri birleştir</b>'e bas, tek dosyayı indir."],
  facts: FACTS_PDF,
  preload: "pdflib pdfjs sortable",
  scripts: ["/pdf-birlestirme/app.js"],
  prose: `
          <h2>PDF dosyaları nasıl birleştirilir?</h2>
          <p>Birleştirmek istediğin PDF'leri yukarıdaki alana bırak. Her dosya, ilk sayfasının küçük resmi ve sayfa sayısıyla bir kart olarak görünür. Kartları sürükleyerek ya da altlarındaki ‹ › düğmeleriyle sıraya koy; numaralar yeni PDF'deki sırayı gösterir. <b>PDF'leri birleştir</b>'e basınca tüm sayfalar tek dosyada toplanır ve ilk dosyanın adına <code>-birlesik</code> eklenerek iner. Unuttuğun bir dosya varsa listenin üstündeki <b>+ PDF ekle</b> alanına bırakman yeterli.</p>
          <p>Birleştirme, sayfaları yeniden çizmeden yapılır. <code>pdf-lib</code> kütüphanesi her sayfayı olduğu gibi yeni dosyaya kopyalar, bu yüzden metin seçilebilir kalır, bağlantılar ve yazı tipleri bozulmaz, kalite düşmez. Çıkan dosyanın boyutu kabaca girdilerin toplamı kadardır.</p>
          <h3>Sadece bazı sayfaları birleştirmek</h3>
          <p>Her kartın altındaki kutuya sayfa aralığı yazabilirsin. Birkaç örnek:</p>
          <table>
            <tr><th>Yazdığın</th><th>Eklenen sayfalar</th></tr>
            <tr><td><code>(boş)</code></td><td>Tüm sayfalar</td></tr>
            <tr><td><code>1-3</code></td><td>1, 2 ve 3. sayfa</td></tr>
            <tr><td><code>2, 5, 7</code></td><td>Yalnız 2, 5 ve 7. sayfa</td></tr>
            <tr><td><code>4-</code></td><td>4. sayfadan sona kadar</td></tr>
            <tr><td><code>3-1</code></td><td>1, 2, 3 (ters yazılsa da düz sırayla)</td></tr>
          </table>
          <p>Bir PDF'yi parçalara ayırmak istiyorsan <a href="/pdf-bolme/">PDF bölme</a>, gereksiz sayfaları atmak istiyorsan <a href="/pdf-sayfa-silme/">PDF sayfa silme</a> aracı daha pratik.</p>
          <h3>Dosyalarım neden güvende?</h3>
          <p>iLovePDF, Smallpdf ve benzeri sitelerde dosyan önce onların sunucusuna yüklenir, birleştirme orada yapılır ve sonuç sana geri gönderilir. Bu sayfada ise birleştirme senin tarayıcında çalışan kodla yapılır. İnternet bağlantın yalnız sayfayı ve kütüphaneyi indirmek için kullanılır; PDF'lerin bilgisayarından ya da telefonundan dışarı çıkmaz. Maaş bordrosu, kimlik fotokopisi, vekâletname gibi belgeleri birleştirirken bu fark önemlidir.</p>
          <h3>Telefonda PDF birleştirme</h3>
          <p>Araç telefonda da aynı şekilde çalışır. <b>PDF seç</b>'e dokununca Dosyalar uygulaması açılır; birden fazla dosyayı uzun basarak seçebilirsin. WhatsApp ya da e-postadan gelen PDF'ler genellikle İndirilenler klasöründedir. Kartları parmağınla sürüklemek zor gelirse ‹ › düğmeleri aynı işi yapar. Birleşen dosya yine İndirilenler klasörüne kaydedilir; oradan doğrudan WhatsApp'a ya da e-postaya ekleyebilirsin. Okul ödevi, staj dosyası ya da vize başvurusu gibi çok parçalı belgeleri tek PDF olarak teslim etmenin en kısa yolu budur.</p>
          <h3>İpuçları</h3>
          <ul>
            <li>Birleşen dosya e-postaya sığmıyorsa <a href="/pdf-sikistirma/">PDF sıkıştırma</a> ile küçült.</li>
            <li>Elinde PDF yerine fotoğraf varsa önce <a href="/jpg-to-pdf/">JPG to PDF</a> ile PDF'ye çevir, sonra buraya ekle.</li>
            <li>Yan duran sayfaları birleştirmeden önce ya da sonra <a href="/pdf-dondurme/">PDF döndürme</a> ile düzelt.</li>
            <li>Çok sayıda büyük dosyada (500 MB üzeri toplam) telefonun belleği yetmeyebilir; bilgisayar daha rahat çalışır.</li>
          </ul>
          <h3>Yükleme sınırları</h3>
          <p>Birleştirilen dosyanın boyutu kabaca parçaların toplamıdır. e-Devlet ve birçok kurum başvurusunda tek dosya için 5 MB, üniversite sistemlerinde çoğu zaman 2 MB sınırı vardır. Birleştirdikten sonra sınırı aşıyorsan dosyayı <a href="/pdf-sikistirma/">PDF sıkıştırma</a> aracında Dengeli seviyeyle küçült. Sık yapılan bir hata da aynı belgeyi iki kez eklemek; kartlardaki sayfa sayılarına ve sıra numaralarına bakarak bunu kolayca fark edersin. Taranmış sayfaların yönü karışıksa birleştirmeden önce düzeltmek, sonradan tek tek aramaktan daha kısa sürer.</p>`,
  faq: [
    ["PDF birleştirme ücretli mi?", "Hayır, ücretsizdir; kayıt, filigran veya dosya sayısı sınırı yoktur."],
    ["PDF'lerin sırasını değiştirebilir miyim?", "Evet, dosyaları sürükleyip bırakarak ya da ok düğmeleriyle birleştirme sırasını belirleyebilirsin."],
    ["Şifreli PDF birleştirilebilir mi?", "Açılış şifresi olan veya düzenlemeye kilitli PDF'ler önce şifresi kaldırılmadan birleştirilemez; şifresiz PDF'ler sorunsuz birleşir."],
    ["Birleştirince kalite düşer mi?", "Hayır. Sayfalar yeniden çizilmeden kopyalanır; metin seçilebilir kalır, görseller ve yazı tipleri aynen korunur."],
    ["Her PDF'den sadece bazı sayfaları alabilir miyim?", "Evet. Dosya kartının altındaki kutuya 1-3, 5 gibi bir sayfa aralığı yaz; boş bırakılan dosyaların tüm sayfaları eklenir."],
  ],
};
