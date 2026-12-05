import { dropzone, privacy, fileBar } from "../lib.mjs";
export default {
  cat: "gorsel",
  appCat: "MultimediaApplication",
  title: "Arka Plan Silme – Fotoğraf Arka Planını Kaldır",
  desc: "Fotoğrafın arka planını yapay zekâyla otomatik sil, şeffaf PNG ya da istediğin renkte zeminle indir. Fotoğraf yüklenmez, işlem tarayıcında yapılır.",
  ogTitle: "Arka Plan Silme — şeffaf PNG, yükleme yok",
  ogDesc: "Yapay zekâ modeli tarayıcında çalışır; fotoğrafın hiçbir sunucuya gitmez.",
  appName: "Arka Plan Silme Aracı",
  crumb: "Arka plan silme",
  h1: "Arka plan silme",
  lead: "Ürün, portre ya da logo fotoğrafının arka planını otomatik kaldır. Sonucu şeffaf PNG olarak ya da beyaz/renkli zeminle indir. Yapay zekâ modeli senin tarayıcında çalışır.",
  features: ["Otomatik arka plan kaldırma", "Şeffaf PNG çıktı", "Beyaz veya renkli zemin", "Hızlı ve yüksek kalite model", "Tarayıcıda çalışan yapay zekâ, yükleme yok"],
  pills: ["Şeffaf PNG", "Yapay zekâ cihazında", "Kayıt yok"],
  style: `
  .bg-cmp { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  @media (max-width: 520px) { .bg-cmp { grid-template-columns: 1fr; } }
  .bg-cmp figure { margin: 0; display: grid; gap: 6px; }
  .bg-cmp figcaption { font: 500 var(--fs-xs)/1 var(--f-mono); color: var(--muted); text-transform: uppercase; letter-spacing: .06em; }
  .bg-frame { aspect-ratio: 4 / 3; border-radius: var(--r-md); border: 1px solid var(--line); overflow: hidden; display: grid; place-items: center; background-color: var(--bg-sunk); }
  .bg-frame.ft-checker { background-color: #fff; }
  .bg-frame img { max-width: 100%; max-height: 100%; width: auto; height: auto; object-fit: contain; }
  .bg-wait { display: grid; justify-items: center; gap: 10px; color: #333; font-size: var(--fs-sm); text-align: center; padding: 12px; }
  .swatches { display: flex; gap: 6px; flex-wrap: wrap; }
  .swatches button { width: 34px; height: 34px; border-radius: 8px; border: 1px solid var(--line-strong); cursor: pointer; }`,
  tool: `
          <div class="ft" id="tool">
            <div class="field"><span class="label" id="modelL">Model</span>
              <div class="seg" id="model" role="group" aria-labelledby="modelL"><button data-v="isnet_quint8" aria-pressed="true">Hızlı (~53 MB)</button><button data-v="isnet_fp16" aria-pressed="false">Yüksek kalite (~95 MB)</button></div>
              <span class="hint">Model yalnız ilk kullanımda indirilir, sonra tarayıcı önbelleğinden açılır.</span></div>
            ${dropzone({ title: "Fotoğrafı buraya bırak", hint: "JPG, PNG veya WebP · tek fotoğraf · en iyi sonuç: belirgin bir konu (kişi, ürün, hayvan)", btn: "Fotoğraf seç", single: true, touchTitle: "Fotoğrafını seç", touchHint: "Galeriden ya da kameradan · tek fotoğraf" })}
            <div id="work" class="ft" hidden>
              ${fileBar('<button type="button" class="btn btn--sm btn--ghost" id="again" disabled>Tekrar işle</button>').replace("Başka PDF seç", "Başka fotoğraf")}
              <div class="bg-cmp">
                <figure><figcaption>Orijinal</figcaption><div class="bg-frame"><img id="orig" alt="Orijinal fotoğraf"></div></figure>
                <figure><figcaption>Sonuç</figcaption><div class="bg-frame ft-checker"><img id="out" alt="Arka planı silinmiş fotoğraf" hidden><div class="bg-wait" id="outWait"><span class="ft-spin" style="display:block;width:26px;height:26px;border-radius:50%;border:2px solid #ccc;border-top-color:#3f8a17;animation:ft-spin .8s linear infinite"></span>İşleniyor…</div></div></figure>
              </div>
              <div class="ft-opts">
                <div class="field"><span class="label" id="bgL">Yeni zemin</span><div class="seg" id="bgMode" role="group" aria-labelledby="bgL"><button data-v="none" aria-pressed="true">Şeffaf</button><button data-v="white" aria-pressed="false">Beyaz</button><button data-v="color" aria-pressed="false">Renk</button></div></div>
                <div class="field" id="fColor" hidden><label for="bgTxt">Zemin rengi</label><div class="ft-color"><input type="color" id="bgc" value="#9be564" aria-label="Renk seç"><input class="input" id="bgTxt" value="#9be564" maxlength="7" spellcheck="false"></div>
                  <div class="swatches" aria-label="Hazır renkler"><button type="button" data-swatch="#f2f2f2" style="background:#f2f2f2" aria-label="Açık gri"></button><button type="button" data-swatch="#15171c" style="background:#15171c" aria-label="Siyah"></button><button type="button" data-swatch="#1e66f5" style="background:#1e66f5" aria-label="Mavi"></button><button type="button" data-swatch="#e64553" style="background:#e64553" aria-label="Kırmızı"></button><button type="button" data-swatch="#ffb547" style="background:#ffb547" aria-label="Turuncu"></button></div></div>
              </div>
              <div class="ft-actionbar"><button type="button" class="btn btn--primary btn--lg" id="dl" disabled>PNG indir</button><button type="button" class="btn btn--lg" id="dlJpg" disabled>JPG indir</button><span class="ft-mini" data-mini></span></div>
            </div>
            <div id="st"></div>
            ${privacy("Yapay zekâ modeli bir kez indirilir ve senin cihazında çalışır; remove.bg gibi servisler ise fotoğrafı kendi sunucularında işler.")}
          </div>`,
  steps: ["Fotoğrafı seç. İlk seferde model indirilir (~53 MB).", "Arka plan birkaç saniyede kaldırılır.", "Şeffaf, beyaz ya da renkli zemin seç; PNG veya JPG indir."],
  facts: ["remove.bg gibi servisler fotoğrafı sunucularına yükler. Burada model cihazında çalışır, fotoğraf dışarı çıkmaz.", "Çözünürlük sınırı ya da kredi sistemi yok; sonuç tam boyutta iner.", "Model bir kez indirildikten sonra önbellekten açılır, sonraki fotoğraflar hızlanır."],
  scripts: ["/arka-plan-silme/app.js"],
  prose: `
          <h2>Fotoğrafın arka planı nasıl silinir?</h2>
          <p>Fotoğrafı yukarıdaki alana bırak; gerisi otomatik. Araç fotoğraftaki ana konuyu (kişi, ürün, hayvan, nesne) bulur, geri kalan her şeyi şeffaf yapar. Sonuç sağda dama desenli zeminde görünür; dama deseni şeffaf alanı gösterir. İstersen zemini beyaz ya da istediğin bir renk yap, sonra <b>PNG indir</b>'e bas. Renkli zeminli bir sonuç istiyorsan <b>JPG indir</b> daha küçük dosya verir.</p>
          <h3>İlk kullanımda neden bekliyorum?</h3>
          <p>Arka planı ayıran şey, tarayıcında çalışan bir yapay zekâ modelidir (IS-Net). İlk fotoğrafta bu model ve onu çalıştıran WebAssembly motoru indirilir: Hızlı modelde toplam yaklaşık 53 MB, Yüksek kalite modelde yaklaşık 95 MB. İlerleme çubuğu kaç MB indiğini gösterir. Model tarayıcının önbelleğine kaydedildiği için sonraki fotoğraflarda ve sonraki ziyaretlerinde bu bekleme olmaz; işlem cihazına göre 2-15 saniye sürer. Mobil veride ilk denemeyi Wi-Fi'da yapmanı öneririz.</p>
          <h3>Fotoğrafın neden hiçbir yere gitmiyor?</h3>
          <p>remove.bg, Canva ve benzeri servislerde fotoğraf önce şirketin sunucusuna yüklenir, model orada çalışır ve sonuç sana geri gönderilir. Bu sayfada ise model bir kez senin cihazına indirilir ve işlemi senin işlemcin yapar. Fotoğraf; yüzün, çocuğun, evinin içi ya da henüz satışa çıkmamış bir ürün olsa bile cihazından çıkmaz. Model ilk kullanımda bir kez indirilir (Hızlı modelde ~53 MB); aynı sayfada sonraki fotoğraflar için yeniden indirilmez.</p>
          <h3>Hangi fotoğraflarda iyi çalışır?</h3>
          <table>
            <tr><th>Fotoğraf</th><th>Sonuç</th></tr>
            <tr><td>Düz zeminde ürün</td><td>Çok iyi; e-ticaret görseli için ideal</td></tr>
            <tr><td>Portre, vesikalık, selfie</td><td>Çok iyi; saç kenarları Yüksek kalite modelde daha temiz</td></tr>
            <tr><td>Evcil hayvan</td><td>İyi; tüylü kenarlarda hafif kayıp olabilir</td></tr>
            <tr><td>Kalabalık, iç içe nesneler</td><td>Değişken; model ana konuyu tahmin eder</td></tr>
            <tr><td>Cam, duman, ince tel</td><td>Zor; yarı saydam alanlar kısmen silinebilir</td></tr>
          </table>
          <h3>Sonucu nerede kullanırsın?</h3>
          <ul>
            <li><b>E-ticaret:</b> Trendyol, Hepsiburada, Etsy gibi pazaryerlerinin istediği beyaz zeminli ürün fotoğrafı.</li>
            <li><b>Vesikalık ve CV:</b> Arka planı beyaz yap, sonra <a href="/resim-boyutlandirma/">resim boyutlandırma</a> ile vesikalık ölçüsüne getir.</li>
            <li><b>Kapak ve sosyal medya:</b> Şeffaf PNG'yi YouTube kapağına, Instagram gönderisine, sunuma yerleştir.</li>
            <li><b>Logo ve imza:</b> Kâğıttan taranmış imza ya da logoyu şeffaf yap.</li>
          </ul>
          <p>Şeffaf PNG dosyası büyük gelirse <a href="/resim-kucultme/">resim küçültme</a> aracında WebP çıktısını seç; şeffaflık korunur, boyut küçülür. iPhone fotoğrafı açılmıyorsa önce <a href="/heic-to-jpg/">HEIC to JPG</a> ile çevir.</p>
          <h3>Daha temiz sonuç için</h3>
          <p>Konunun arka plandan net ayrıldığı fotoğraflar en iyi sonucu verir: düz bir duvarın önünde çekilmiş portre, masa üstünde tek bir ürün gibi. Konu ile zemin aynı renkteyse (beyaz gömlek, beyaz duvar) kenarlar kayabilir; mümkünse farklı renkte bir zemin önünde yeniden çek. Saç ve tüy gibi ince ayrıntılarda <b>Yüksek kalite</b> modeli belirgin fark yaratır. Çok küçük fotoğraflar (500 pikselin altı) yerine telefonun orijinal fotoğrafını kullan; araç büyük fotoğrafları zaten 3000 piksele indirerek işler. Sonucu yazdıracaksan beyaz zeminli JPG, bir tasarıma yerleştireceksen şeffaf PNG indir.</p>`,
  faq: [
    ["Arka plan silme ücretsiz mi?", "Evet. Kayıt, kredi ya da çözünürlük sınırı yoktur; sonuç fotoğrafın tam boyutunda (en fazla 3000 piksel) iner ve filigran eklenmez."],
    ["Fotoğrafım bir sunucuya yükleniyor mu?", "Hayır. Yapay zekâ modeli tarayıcına indirilir ve fotoğraf cihazında işlenir. Fotoğraf hiçbir sunucuya gönderilmez."],
    ["İlk seferde neden uzun sürüyor?", "İlk kullanımda yaklaşık 53 MB'lık model ve çalışma motoru indirilir. Bu dosyalar tarayıcı önbelleğinde tutulur; sonraki fotoğraflar birkaç saniyede işlenir."],
    ["Şeffaf arka planlı PNG nasıl indirilir?", "Yeni zemin olarak Şeffaf seçiliyken PNG indir düğmesine bas. Beyaz veya renkli zemin istersen zemini seçip PNG ya da JPG indirebilirsin."],
  ],
};
