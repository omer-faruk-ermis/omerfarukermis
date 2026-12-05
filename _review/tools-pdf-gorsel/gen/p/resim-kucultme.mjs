import { batchTool, adv, FACTS_IMG } from "../lib.mjs";
export default {
  cat: "gorsel",
  appCat: "MultimediaApplication",
  title: "Resim Küçültme – Fotoğraf Boyutunu KB Olarak Küçült",
  desc: "Fotoğraf ve resimlerin dosya boyutunu kaliteyi koruyarak KB/MB cinsinden küçült. e-Devlet ve başvuru formları için ideal; fotoğrafların yüklenmez.",
  ogTitle: "Resim Küçültme — fotoğrafı istediğin KB'ye indir",
  ogDesc: "Kalite ya da hedef KB seç, toplu küçült, ZIP indir. Fotoğraflar cihazından çıkmaz.",
  appName: "Resim Küçültme Aracı",
  crumb: "Resim küçültme",
  h1: "Resim küçültme: fotoğraf boyutunu düşür",
  lead: "Fotoğrafın MB'larca yer kaplıyor, form 200 KB istiyor mu? Kaliteyi ya da hedef KB'yi seç, toplu küçült, önce/sonra boyutunu gör.",
  features: ["Kalite ayarıyla küçültme", "Hedef KB'ye otomatik küçültme", "En uzun kenar sınırı", "JPG ve WebP çıktı", "Toplu işlem ve ZIP", "Tarayıcıda çalışır"],
  pills: ["Hedef KB", "Toplu küçültme", "Önce / sonra"],
  tool: batchTool({
    drop: { title: "Fotoğrafları buraya bırak", hint: "JPG, PNG, WebP · birden fazla seçebilirsin", btn: "Fotoğraf seç", addTitle: "+ Fotoğraf ekle" },
    goLabel: "Küçült",
    opts: adv(`<div class="ft-opts">
                <div class="field"><span class="label" id="modeL">Yöntem</span><div class="seg" id="mode" role="group" aria-labelledby="modeL"><button data-v="quality" aria-pressed="true">Kaliteyle</button><button data-v="target" aria-pressed="false">Hedef KB</button></div></div>
                <div class="field" id="fQ"><label for="q">Kalite</label><div class="ft-range"><input type="range" id="q" min="10" max="95" step="5" value="75"><output id="qOut" for="q">%75</output></div><span class="hint">%70-80 gözle fark edilmez.</span></div>
                <div class="field" id="fT" hidden><label for="target">Hedef boyut</label><div class="input-group"><input class="input" id="target" inputmode="numeric" value="200"><span class="addon">KB</span></div><span class="hint">Her dosya bu sınırın altına indirilir.</span></div>
                <div class="field"><label for="max">En uzun kenar</label><select class="select" id="max"><option value="0">Değiştirme</option><option value="3840">3840 px (4K)</option><option value="2560">2560 px</option><option value="1920" selected>1920 px (önerilen)</option><option value="1280">1280 px</option><option value="1080">1080 px</option><option value="800">800 px</option></select></div>
                <div class="field"><label for="fmt">Çıktı</label><select class="select" id="fmt"><option value="auto">Otomatik</option><option value="jpg">JPG</option><option value="webp">WebP (daha küçük)</option></select><span class="hint">Otomatik: JPG kalır JPG; şeffaf PNG WebP olur.</span></div>
              </div>`),
  }),
  steps: ["Fotoğrafları seç ya da sürükle.", "Kalite ya da hedef KB seç; gerekirse en uzun kenarı sınırla.", "<b>Küçült</b>'e bas; önce/sonra boyutunu gör, indir."],
  facts: FACTS_IMG,
  preload: "jszip",
  scripts: ["/assets/js/img-convert.js", "/resim-kucultme/app.js"],
  prose: `
          <h2>Fotoğraf boyutu nasıl küçültülür?</h2>
          <p>Bir resmin dosya boyutunu iki şey belirler: <b>piksel sayısı</b> (çözünürlük) ve <b>sıkıştırma kalitesi</b>. Telefonla çekilmiş 4000 × 3000 piksellik bir fotoğraf 3-6 MB tutar. Aynı fotoğrafı en uzun kenarı 1920 piksel olacak şekilde küçültüp %75 kaliteyle kaydedersen dosya 250-450 KB'a iner ve ekranda neredeyse aynı görünür. Bu araç ikisini birlikte yapar.</p>
          <h3>İki yöntem</h3>
          <ul>
            <li><b>Kaliteyle:</b> Kaydırıcıyla kaliteyi seçersin. Sonuç boyutu fotoğrafa göre değişir. Web sitesi, e-posta ve sosyal medya için idealdir.</li>
            <li><b>Hedef KB:</b> "200 KB'tan büyük olmasın" gibi bir sınır yazarsın. Araç önce kaliteyi düşürerek dener, yetmezse çözünürlüğü kademeli küçültür ve sınırın altındaki en kaliteli sonucu verir. Başvuru formları için bu mod daha pratik.</li>
          </ul>
          <h3>Sık istenen boyut sınırları</h3>
          <table>
            <tr><th>Nerede?</th><th>Tipik sınır</th><th>Önerilen ayar</th></tr>
            <tr><td>e-Devlet, belge ve dilekçe ekleri</td><td>1-5 MB</td><td>1920 px, %75</td></tr>
            <tr><td>Okul, sınav ve iş başvurusu fotoğrafı</td><td>100-300 KB</td><td>Hedef KB + 800 px</td></tr>
            <tr><td>E-posta eki</td><td>Toplam 20-25 MB</td><td>1920 px, %70</td></tr>
            <tr><td>Web sitesi görseli</td><td>100-300 KB</td><td>1920 px, WebP</td></tr>
            <tr><td>WhatsApp profil fotoğrafı</td><td>Sınır yok, hızlı yüklenir</td><td>1080 px, %80</td></tr>
          </table>
          <p>Kurumların istediği değerler zamanla değişebilir; yüklemeden önce başvuru sayfasındaki açıklamayı kontrol et. Piksel ölçüsü de isteniyorsa (ör. vesikalık) önce <a href="/resim-boyutlandirma/">resim boyutlandırma</a> aracıyla ölçüyü ayarla, sonra burada KB'ı düşür.</p>
          <h3>PNG ve şeffaf resimler</h3>
          <p>PNG kayıpsız bir format olduğu için "kalite" ayarıyla küçülmez. Şeffaf alanı olmayan PNG'ler (ekran görüntüleri gibi) otomatik olarak JPG'ye çevrilir ve çok küçülür. Şeffaf PNG'ler ise şeffaflığı koruyan WebP formatına dönüştürülür. Mutlaka JPG gerekiyorsa çıktıyı JPG seç; şeffaf alanlar beyazla doldurulur.</p>
          <h3>Telefonda fotoğraf küçültme</h3>
          <p>Araç Android ve iPhone tarayıcılarında da çalışır. <b>Fotoğraf seç</b>'e dokununca galeri açılır; birden fazla fotoğrafı aynı anda seçebilirsin. Küçültülen dosyalar İndirilenler klasörüne kaydedilir. iPhone'da tek fotoğrafı galeriye almak için indirilen dosyayı açıp paylaş menüsünden <b>Resmi Kaydet</b>'e dokun. iPhone fotoğrafları HEIC formatındaysa önce JPG'ye çevirmen gerekir; Ayarlar'da "En Uyumlu" formatı seçiliyse fotoğraflar zaten JPG'dir.</p>
          <h3>Gizlilik: fotoğrafların yüklenmez</h3>
          <p>Bu tür sitelerin çoğu fotoğrafı sunucusuna yükleyip orada sıkıştırır. Burada sıkıştırma tarayıcının kendi resim motoruyla, senin cihazında yapılır. Kimlik, pasaport, öğrenci belgesi gibi fotoğrafları gönül rahatlığıyla küçültebilirsin. Sonuç orijinalden büyük çıkarsa araç orijinali korur ve "zaten optimize" diye belirtir.</p>
          <p>Fotoğrafları küçülttükten sonra tek PDF yapmak için <a href="/jpg-to-pdf/">JPG to PDF</a>, iPhone fotoğrafları için <a href="/heic-to-jpg/">HEIC to JPG</a>, PDF dosyalarını küçültmek için <a href="/pdf-sikistirma/">PDF sıkıştırma</a> aracını kullanabilirsin.</p>
          <h3>Sık yapılan hatalar</h3>
          <p>Aynı fotoğrafı art arda birkaç kez küçültmek kaliteyi her seferinde biraz daha bozar; bunun yerine orijinal dosyayı bir kez, doğru hedefle küçült. Hedef KB modunda sınırı tam sınıra yazmak yerine biraz altına yaz: "en fazla 200 KB" isteniyorsa 190 KB gir, çünkü bazı sistemler KB'ı 1000 baytla hesaplar. Vesikalık gibi piksel ölçüsü de istenen fotoğraflarda önce ölçüyü ayarla, sonra küçült; tersini yaparsan sonuç yeniden büyüyebilir.</p>`,
  faq: [
    ["Fotoğrafı belirli bir KB'ye nasıl düşürürüm?", "Hedef KB yöntemini seçip sınırı (ör. 200 KB) gir; araç kaliteyi ve çözünürlüğü otomatik ayarlayarak bu sınırın altına indirir."],
    ["Küçültme kaliteyi bozar mı?", "JPEG sıkıştırma hafif kayıplıdır; %70–80 kalite ayarında fark gözle neredeyse görülmez."],
    ["e-Devlet veya başvuru formları için kullanılabilir mi?", "Evet. Kurumların istediği KB ve piksel sınırına göre fotoğrafını küçültebilirsin."],
    ["Fotoğraflarım bir sunucuya yükleniyor mu?", "Hayır. Küçültme tarayıcında yapılır; fotoğrafların cihazından çıkmaz."],
  ],
};
