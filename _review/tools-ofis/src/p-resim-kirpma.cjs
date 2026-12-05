const { page } = require("./tpl.cjs");
const I = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${d}"/></svg>`;
page({
  slug: "resim-kirpma", cat: "gorsel", crumb: "Resim kırpma",
  title: "Resim Kırpma – Fotoğraf Kırp: 1:1, 9:16, Vesikalık",
  desc: "Fotoğrafı online kırp: 1:1, 4:5, 9:16, 16:9 ve vesikalık 35×45 mm oranları, döndürme ve aynalama. JPG, PNG ya da WebP indir; resim yüklenmez.",
  ogTitle: "Resim kırpma — Instagram, hikâye ve vesikalık oranları",
  ogDesc: "Fotoğrafı istediğin orana kırp, döndür, JPG/PNG/WebP indir. Resim cihazından çıkmaz.",
  appName: "Online Resim Kırpma",
  features: ["Serbest kırpma ve hazır oranlar", "1:1, 4:5, 9:16, 16:9, 4:3", "Vesikalık 35×45 mm (413×531 px, 300 DPI)", "90° döndürme, yatay/dikey aynalama", "JPG, PNG, WebP çıktı ve kalite ayarı", "Tarayıcıda çalışır, yükleme yok"],
  h1: "Resim kırpma: fotoğrafı istediğin orana kırp",
  lead: "Fotoğrafını seç, kırpma çerçevesini sürükle, Instagram, hikâye ya da vesikalık oranlarından birini seç. Döndür, aynala ve JPG, PNG ya da WebP olarak indir.",
  pills: ["Vesikalık 35×45", "9:16 hikâye", "Döndür ve aynala"],
  drop: { single: true, title: "Resmi buraya bırak", touchTitle: "Fotoğrafını seç", touchHint: "Galeriden ya da kameradan · iPhone HEIC de olur", hint: "JPG, PNG, WebP veya iPhone HEIC · Ctrl+V ile yapıştırma da çalışır", btn: "Resim seç" },
  work: `            <div id="work" class="ft" hidden>
              <div class="ft-bar"><span class="ft-count" id="count"></span><div class="row"><button type="button" class="btn btn--sm btn--ghost" id="clear">Başka resim</button></div></div>
              <div class="field"><span class="label" id="ratioL">Oran</span>
                <div class="seg rk-ratio" id="ratio" role="group" aria-labelledby="ratioL"><button data-v="free" aria-pressed="true">Serbest</button><button data-v="1" aria-pressed="false">1:1</button><button data-v="45" aria-pressed="false">4:5</button><button data-v="916" aria-pressed="false">9:16</button><button data-v="169" aria-pressed="false">16:9</button><button data-v="43" aria-pressed="false">4:3</button><button data-v="vesika" aria-pressed="false">Vesikalık</button></div></div>
              <div class="rk-stage"><img id="img" alt="Kırpılacak resim"></div>
              <div class="rk-tools" id="tools" role="toolbar" aria-label="Döndür ve aynala">
                <button type="button" class="btn btn--sm btn--ghost" data-a="rl">${I("M4 11a8 8 0 1 0 2.3-5.7L4 8M4 3v5h5")}Sola döndür</button>
                <button type="button" class="btn btn--sm btn--ghost" data-a="rr">${I("M20 11a8 8 0 1 1-2.3-5.7L20 8M20 3v5h-5")}Sağa döndür</button>
                <button type="button" class="btn btn--sm btn--ghost" data-a="fx">${I("M12 3v18M8 7l-5 5 5 5M16 7l5 5-5 5")}Yatay çevir</button>
                <button type="button" class="btn btn--sm btn--ghost" data-a="fy">${I("M3 12h18M7 8l5-5 5 5M7 16l5 5 5-5")}Dikey çevir</button>
                <button type="button" class="btn btn--sm btn--ghost" data-a="reset">Sıfırla</button>
              </div>
              <details class="ft-adv" open><summary><span>Çıktı ayarları</span><span data-sum></span></summary><div class="ft-opts">
                <div class="field"><label for="fmt">Biçim</label><select class="select" id="fmt"><option value="image/jpeg">JPG</option><option value="image/png">PNG (kayıpsız, şeffaflık)</option><option value="image/webp">WebP (küçük dosya)</option></select></div>
                <div class="field"><label for="outRes">Boyut</label><select class="select" id="outRes"><option value="0" selected>Kırpılan alanın kendi boyutu</option><option value="2048">En fazla 2048 px</option><option value="1080">En fazla 1080 px (Instagram)</option><option value="print">Vesikalık baskı (413×531 px)</option></select></div>
                <div class="field" id="qF"><label for="q">Kalite</label><div class="ft-range"><input type="range" id="q" min="50" max="100" value="92"><output id="qO">%92</output></div></div>
              </div></details>
              <div class="ft-actionbar"><button type="button" class="btn btn--primary btn--lg" id="go">Kırp ve indir</button><span class="ft-mini" data-mini></span><span class="rk-dim mono" id="dim"></span></div>
              <div id="res" class="ft-result" hidden></div>
            </div>`,
  privacy: "Resim tarayıcında açılır ve bu cihazda kırpılır. Hiçbir sunucuya yüklenmez.",
  style: `.rk-ratio{flex-wrap:wrap!important}.rk-ratio button{flex:1 1 auto;min-height:40px}
.rk-stage{height:min(62vh,520px);background:var(--bg-sunk);border:1px solid var(--line);border-radius:var(--r-md);overflow:hidden}
.rk-stage img{display:block;max-width:100%}
.rk-tools{display:flex;flex-wrap:wrap;gap:8px}.rk-tools .btn{gap:6px;min-height:40px}.rk-tools svg{width:16px;height:16px}
.rk-dim{font-size:var(--fs-xs);color:var(--muted);margin-left:auto}
.rk-stage .cropper-view-box{outline:2px solid #9be564}.rk-stage .cropper-point{background-color:#9be564;width:10px;height:10px;opacity:1}.rk-stage .cropper-line{background-color:#9be564}
@media (max-width:720px){.rk-stage{height:52vh}.rk-dim{display:none}.rk-stage .cropper-point{width:16px;height:16px}}`,
  prose: `<h2>Resim kırpma nasıl yapılır?</h2>
          <p>Fotoğrafını yukarıdaki alana bırak ya da <b>Resim seç</b> düğmesiyle galeriden aç. Resmin üzerinde bir kırpma çerçevesi belirir: çerçeveyi sürükleyerek konumunu, köşelerinden çekerek boyutunu değiştirirsin. Resmin kendisini parmağınla kaydırabilir, iki parmakla ya da fare tekerleğiyle yakınlaştırabilirsin. İstediğin kadrajı bulunca <b>Kırp ve indir</b>'e bas; kırpılmış resim hemen iner.</p>
          <p>Kırpma tarayıcında yapılır; fotoğrafın hiçbir sunucuya gönderilmez. Kimlik ya da pasaport fotoğrafı, aile fotoğrafları gibi kişisel görüntüleri bir siteye yüklemeden kırpmak için güvenli bir yol.</p>
          <h3>Hangi oran nerede kullanılır?</h3>
          <table>
            <tr><th>Oran</th><th>Kullanım yeri</th><th>Önerilen boyut</th></tr>
            <tr><td>1:1 (kare)</td><td>Instagram gönderisi, profil fotoğrafı, WhatsApp</td><td>1080 × 1080 px</td></tr>
            <tr><td>4:5 (dikey)</td><td>Instagram'da akışta en çok yer kaplayan dikey gönderi</td><td>1080 × 1350 px</td></tr>
            <tr><td>9:16</td><td>Instagram ve WhatsApp hikâyesi, Reels, TikTok, YouTube Shorts kapağı</td><td>1080 × 1920 px</td></tr>
            <tr><td>16:9</td><td>YouTube kapak görseli, sunum, masaüstü duvar kâğıdı</td><td>1920 × 1080 px</td></tr>
            <tr><td>4:3</td><td>Fotoğraf baskısı, eski kamera oranı, tablet</td><td>2048 × 1536 px</td></tr>
            <tr><td>Vesikalık</td><td>Başvuru formları, öğrenci belgesi, iş başvurusu</td><td>35 × 45 mm, 413 × 531 px</td></tr>
          </table>
          <h3>Vesikalık fotoğraf kırpma</h3>
          <p><b>Vesikalık</b> seçeneği çerçeveyi 35 × 45 mm oranına kilitler ve çıktıyı 300 DPI baskı çözünürlüğüne, yani 413 × 531 piksele ayarlar. Yüzün çerçevenin ortasında, başın üst kısmı ile çene arasının fotoğraf yüksekliğinin yaklaşık yüzde 70-80'ini kaplamasına dikkat et. Biyometrik fotoğraf isteyen pasaport ve kimlik başvurularında arka planın düz ve açık renk olması da gerekir; arka planı temizlemek için <a href="/arka-plan-silme/">arka plan silme</a> aracını kullanabilirsin.</p>
          <h3>Kırpma ile küçültme arasındaki fark</h3>
          <p>Kırpma resmin bir bölümünü keser, kalan kısmın çözünürlüğünü değiştirmez. Küçültme ise resmin tamamını korur, piksel sayısını ya da dosya boyutunu azaltır. Bir başvuru formu "en az 600 × 800 piksel, en fazla 500 KB" istiyorsa önce burada doğru oranda kırp, ardından dosya boyutunu küçült. Kırptığın alan istenen ölçüden küçükse fotoğrafı büyütmek netliği artırmaz; daha yakından ve daha iyi ışıkta yeniden çekmek en iyi sonucu verir.</p>
          <h3>Döndürme ve aynalama</h3>
          <p>Yan çekilmiş bir fotoğrafı <b>Sola döndür</b> ya da <b>Sağa döndür</b> ile 90° çevirebilirsin. Ön kamerayla çekilen selfie'lerde yazılar ters görünüyorsa <b>Yatay çevir</b> görüntüyü aynalar. Telefonların fotoğrafa yazdığı yön bilgisi (EXIF) otomatik okunur, bu yüzden dik çektiğin fotoğraf burada yan durmaz.</p>
          <h3>Kırpma çerçevesini hassas ayarlamak</h3>
          <p>Bilgisayarda çerçeveyi fareyle sürüklerken resmin kendisini tekerlekle yakınlaştırıp uzaklaştırabilirsin; küçük bir alanı keserken bu, kenarı tam yerine oturtmayı kolaylaştırır. Telefonda iki parmakla yakınlaştırma aynı işi görür. Çıktının kaç piksel olacağını <b>Kırp ve indir</b> düğmesinin yanında görürsün. Yanlış bir adım atarsan <b>Sıfırla</b> düğmesi resmi ve çerçeveyi ilk hâline döndürür, dosyayı yeniden seçmen gerekmez.</p>
          <h3>Hangi biçimde kaydetmeliyim?</h3>
          <p><b>JPG</b> fotoğraflar için en uyumlu biçimdir, her yerde açılır. <b>PNG</b> kayıpsızdır ve şeffaf arka planı korur; ekran görüntüleri ve logolar için iyidir ama dosya büyük olur. <b>WebP</b> aynı kalitede JPG'den yaklaşık yüzde 25-35 daha küçüktür, web siteleri için uygundur. Bir başvuru sistemi en fazla 200 KB gibi bir sınır koyuyorsa kırptıktan sonra <a href="/resim-kucultme/">resim küçültme</a> aracıyla hedef KB'ye indir; piksel ölçüsünü değiştirmek için <a href="/resim-boyutlandirma/">resim boyutlandırma</a> aracı var.</p>`,
  faq: [
    ["Fotoğrafımı online kırpmak güvenli mi?", "Evet. Resim tarayıcında açılır ve bu cihazda kırpılır; hiçbir sunucuya yüklenmez. Kayıt ya da e-posta istenmez."],
    ["Vesikalık fotoğraf kaç piksel olmalı?", "Standart vesikalık 35 × 45 mm'dir. 300 DPI baskı çözünürlüğünde bu 413 × 531 piksele denk gelir. Vesikalık oranını seçtiğinde araç çıktıyı bu boyuta ayarlar."],
    ["Instagram için hangi oranda kırpmalıyım?", "Gönderi için 1:1 kare ya da akışta daha çok yer kaplayan 4:5 dikey oran, hikâye ve Reels için 9:16 oranı kullanılır. Genişlik olarak 1080 piksel yeterlidir."],
    ["Kırpınca fotoğrafın kalitesi düşer mi?", "Kırpma, seçtiğin alanı orijinal çözünürlükte keser; ayrıca küçültme yapmaz. JPG ve WebP'de kalite ayarını yüzde 90 üzerinde tutarsan fark gözle görülmez, PNG ise kayıpsızdır."],
    ["Telefonda resim kırpabilir miyim?", "Evet. Sayfa Android ve iPhone tarayıcılarında çalışır. Çerçeveyi parmağınla sürükleyip köşelerinden boyutlandırabilir, iki parmakla yakınlaştırabilirsin. iPhone HEIC fotoğrafları da açılır."]
  ],
  steps: ["Fotoğrafını seç ya da sürükleyip bırak.", "Oranı seç, çerçeveyi sürükle; gerekirse döndür ya da aynala.", "Biçimi seçip <b>Kırp ve indir</b>'e bas."],
  facts: ["Vesikalık seçeneği 35×45 mm, 413×531 px (300 DPI) çıktı verir.", "EXIF yön bilgisi okunur; dik çekilen fotoğraf yan durmaz.", "Kayıt, filigran ya da boyut sınırı yok."]
});
