import { batchTool, FACTS_IMG } from "../lib.mjs";
export default {
  cat: "gorsel",
  appCat: "MultimediaApplication",
  title: "Resim Boyutlandırma – Piksel ve Yüzdeyle Ayarla",
  desc: "Resim ve fotoğrafları piksel, yüzde veya hazır ölçülerle (vesikalık, Instagram, YouTube) yeniden boyutlandır. En-boy oranı korunur, toplu işlem yapılır.",
  ogTitle: "Resim Boyutlandırma — piksel, yüzde, hazır ölçü",
  ogDesc: "Vesikalık, Instagram, YouTube ölçüleri; oran koruma, toplu işlem. Yükleme yok.",
  appName: "Resim Boyutlandırma Aracı",
  crumb: "Resim boyutlandırma",
  h1: "Resim boyutlandırma",
  lead: "Fotoğrafın piksel ölçüsünü değiştir: genişlik-yükseklik yaz, yüzdeyle küçült ya da vesikalık, Instagram, YouTube gibi hazır ölçülerden birini seç.",
  features: ["Piksel ile boyutlandırma", "Yüzde ile boyutlandırma", "Hazır ölçüler (vesikalık, Instagram, YouTube)", "En-boy oranını koruma", "Kırp veya sığdır", "Toplu işlem ve ZIP"],
  pills: ["Hazır ölçüler", "Oran koruma", "Toplu işlem"],
  tool: batchTool({
    drop: { title: "Resimleri buraya bırak", hint: "JPG, PNG, WebP, GIF, BMP · birden fazla seçebilirsin", btn: "Resim seç", addTitle: "+ Resim ekle" },
    goLabel: "Boyutlandır",
    opts: `<div class="field"><span class="label" id="modeL">Nasıl?</span><div class="seg" id="mode" role="group" aria-labelledby="modeL"><button data-v="px" aria-pressed="true">Piksel</button><button data-v="pct" aria-pressed="false">Yüzde</button><button data-v="preset" aria-pressed="false">Hazır ölçü</button></div></div>
              <div class="ft-opts">
                <div class="field" id="fPx"><span class="label">Genişlik × yükseklik (px)</span>
                  <div class="row" style="flex-wrap:nowrap;gap:8px"><input class="input" id="w" type="number" min="1" max="16000" inputmode="numeric" aria-label="Genişlik" placeholder="Genişlik"><span class="muted">×</span><input class="input" id="h" type="number" min="1" max="16000" inputmode="numeric" aria-label="Yükseklik" placeholder="Yükseklik"></div>
                  <label class="check" style="margin-top:6px"><input type="checkbox" id="lock" checked> En-boy oranını koru</label>
                  <span class="hint" id="orig"></span></div>
                <div class="field" id="fPct" hidden><label for="pct">Yüzde</label><div class="input-group"><input class="input" id="pct" inputmode="decimal" value="50"><span class="addon">%</span></div><span class="hint">50 = yarı boyut, 200 = iki kat.</span></div>
                <div class="field" id="fPre" hidden><label for="preset">Hazır ölçü</label><select class="select" id="preset">
                  <option value="531x709">Vesikalık 4,5×6 cm (531×709)</option>
                  <option value="591x709">Biyometrik 5×6 cm (591×709)</option>
                  <option value="1080x1080">Instagram kare (1080×1080)</option>
                  <option value="1080x1350">Instagram dikey (1080×1350)</option>
                  <option value="1080x1920">Hikâye / Reels / TikTok (1080×1920)</option>
                  <option value="1280x720">YouTube kapak (1280×720)</option>
                  <option value="1920x1080">Full HD (1920×1080)</option>
                  <option value="1500x500">X (Twitter) başlık (1500×500)</option>
                  <option value="1584x396">LinkedIn kapak (1584×396)</option>
                  <option value="851x315">Facebook kapak (851×315)</option>
                  <option value="500x500">Profil fotoğrafı (500×500)</option>
                </select></div>
                <div class="field" id="fFit" hidden><label for="fit">Oran farklıysa</label><select class="select" id="fit"><option value="cover">Kırp (alanı doldur)</option><option value="contain">Sığdır (kenar boşluğu)</option><option value="stretch">Uzat (oran bozulur)</option></select></div>
                <div class="field" id="fBg" hidden><label for="bgTxt">Boşluk rengi</label><div class="ft-color"><input type="color" id="bg" value="#ffffff" aria-label="Renk seç"><input class="input" id="bgTxt" value="#ffffff" maxlength="7" spellcheck="false"></div></div>
                <div class="field"><label for="fmt">Çıktı formatı</label><select class="select" id="fmt"><option value="same">Aynı format</option><option value="jpg">JPG</option><option value="png">PNG</option><option value="webp">WebP</option></select></div>
                <div class="field"><label for="q">Kalite (JPG/WebP)</label><div class="ft-range"><input type="range" id="q" min="40" max="100" step="5" value="90"><output id="qOut" for="q">%90</output></div></div>
              </div>`,
  }),
  steps: ["Resimleri seç ya da sürükle.", "Piksel, yüzde ya da hazır ölçü seç.", "<b>Boyutlandır</b>'a bas; dosyalar yeni ölçüleriyle iner."],
  facts: FACTS_IMG,
  preload: "jszip",
  scripts: ["/assets/js/img-convert.js", "/resim-boyutlandirma/app.js"],
  prose: `
          <h2>Resim nasıl yeniden boyutlandırılır?</h2>
          <p>Resimlerini yukarıdaki alana bırak ve üç yöntemden birini seç. <b>Piksel</b> modunda genişlik ya da yükseklikten birini yazman yeterli; "En-boy oranını koru" açıkken diğeri otomatik hesaplanır. İkisini birden yazarsan resim, oranı bozulmadan o kutunun içine sığacak şekilde küçültülür. <b>Yüzde</b> modu, onlarca fotoğrafı aynı oranda küçültmek için en hızlı yoldur. <b>Hazır ölçü</b> modunda vesikalıktan YouTube kapağına kadar sık kullanılan ölçüler hazırdır.</p>
          <h3>Oran farklı olunca ne olur?</h3>
          <p>Telefon fotoğrafları genellikle 4:3, Instagram kare ise 1:1'dir. Ölçüler uyuşmadığında üç seçenek var:</p>
          <ul>
            <li><b>Kırp:</b> Resim alanı tamamen doldurur, taşan kenarlar ortadan eşit kesilir. Profil fotoğrafı ve vesikalık için en iyisi.</li>
            <li><b>Sığdır:</b> Resmin tamamı görünür, boş kalan kenarlar seçtiğin renkle dolar. Ürün fotoğrafları ve logolar için uygun.</li>
            <li><b>Uzat:</b> Resim tam ölçüye çekilir; insanlar ve nesneler basık ya da uzun görünebilir. Yalnız oranın önemsiz olduğu durumlarda kullan.</li>
          </ul>
          <h3>Hazır ölçüler tablosu</h3>
          <table>
            <tr><th>Kullanım</th><th>Piksel</th><th>Oran</th></tr>
            <tr><td>Vesikalık (4,5 × 6 cm, 300 DPI)</td><td>531 × 709</td><td>3:4</td></tr>
            <tr><td>Biyometrik (5 × 6 cm, 300 DPI)</td><td>591 × 709</td><td>5:6</td></tr>
            <tr><td>Instagram gönderi</td><td>1080 × 1080 / 1080 × 1350</td><td>1:1 / 4:5</td></tr>
            <tr><td>Hikâye, Reels, TikTok</td><td>1080 × 1920</td><td>9:16</td></tr>
            <tr><td>YouTube kapak görseli</td><td>1280 × 720</td><td>16:9</td></tr>
            <tr><td>X (Twitter) başlık</td><td>1500 × 500</td><td>3:1</td></tr>
          </table>
          <p>Vesikalık ölçüleri baskı içindir; başvuru sistemleri genellikle piksel yerine KB sınırı da koyar. Ölçüyü burada ayarladıktan sonra <a href="/resim-kucultme/">resim küçültme</a> aracında hedef KB'yi girerek dosyayı sınırın altına indirebilirsin.</p>
          <h3>Büyütmek kaliteyi artırır mı?</h3>
          <p>Hayır. Küçültme kaliteyi korur, çünkü fazla pikseller birleştirilir. Büyütmede ise olmayan ayrıntı uydurulamaz; resim yumuşar ve bulanıklaşır. %150'ye kadar büyütme çoğu ekranda kabul edilebilir görünür, daha fazlası belirgin şekilde bulanık olur. Araç küçültmede kademeli ve yüksek kaliteli yeniden örnekleme kullanır, bu yüzden ince yazılar ve çizgiler dişli görünmez.</p>
          <h3>Piksel, santimetre ve DPI ilişkisi</h3>
          <p>Ekranda yalnız piksel önemlidir; santimetre, baskıda anlam kazanır. Dönüşüm basit: <code>piksel = cm ÷ 2,54 × DPI</code>. Örneğin 10 × 15 cm fotoğraf baskısı için 300 DPI'da 1181 × 1772 piksel gerekir. Fotoğrafçılar ve matbaalar genellikle 300 DPI ister; ofis yazıcısında 150-200 DPI da iyi sonuç verir. Elindeki resmin pikseli yetmiyorsa büyütmek yerine baskı ölçüsünü küçültmek daha net sonuç verir.</p>
          <h3>Gizlilik</h3>
          <p>Resimlerin hiçbir sunucuya gitmez; boyutlandırma tarayıcının içinde, cihazının işlemcisiyle yapılır. Yüzlerce fotoğrafı aynı anda işleyebilir, ZIP olarak indirebilirsin. Format değiştirmek için <a href="/png-to-jpg/">PNG to JPG</a> ya da <a href="/webp-to-jpg/">WebP to JPG</a>, arka planı kaldırmak için <a href="/arka-plan-silme/">arka plan silme</a> aracını kullanabilirsin.</p>
          <h3>Sık yapılan hatalar</h3>
          <p>Oran kilidi kapalıyken iki ölçüyü birden yazmak, yüzleri basık ya da uzun gösterir; hazır ölçülerde bunun yerine <b>Kırp</b> ya da <b>Sığdır</b> seç. Küçük bir resmi büyük bir ölçüye çıkarmak netlik kazandırmaz. Vesikalıkta yüzün kırpılmaması için fotoğrafı baş ve omuzlar ortada olacak şekilde çek.</p>`,
  faq: [
    ["Resmi bozmadan nasıl boyutlandırırım?", "\"En-boy oranını koru\" seçeneğiyle yalnızca genişlik veya yüksekliği gir; diğeri otomatik hesaplanır."],
    ["Vesikalık fotoğraf ölçüsü kaç piksel?", "Vesikalık 4,5 × 6 cm'dir; 300 DPI'da yaklaşık 531 × 709 piksele karşılık gelir."],
    ["Resmi büyütmek kaliteyi düşürür mü?", "Evet, orijinalden büyük boyutlara çıkarmak bulanıklığa yol açar; küçültme kaliteyi korur."],
    ["Birden fazla resmi aynı anda boyutlandırabilir miyim?", "Evet. Tüm resimler seçtiğin ölçüye göre işlenir ve tek ZIP dosyası olarak iner."],
  ],
};
