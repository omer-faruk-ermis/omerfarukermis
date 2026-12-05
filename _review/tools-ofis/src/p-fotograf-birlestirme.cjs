const { page } = require("./tpl.cjs");
page({
  slug: "fotograf-birlestirme", cat: "gorsel", crumb: "Fotoğraf birleştirme",
  title: "Fotoğraf Birleştirme – Resimleri Yan Yana, Kolaj Yap",
  desc: "2-9 fotoğrafı yan yana, alt alta ya da ızgara kolaj olarak tek resimde birleştir. Boşluk, kenarlık ve arka plan rengini seç; fotoğrafların yüklenmez.",
  ogTitle: "Fotoğraf birleştirme — yan yana, alt alta, kolaj",
  ogDesc: "Fotoğrafları tek resimde birleştir, boşluk ve arka plan rengini ayarla. Resimler cihazından çıkmaz.",
  appName: "Fotoğraf Birleştirme ve Kolaj",
  features: ["2-9 fotoğraf", "Yan yana, alt alta ve ızgara kolaj", "Boşluk, kenarlık, köşe yuvarlama", "Arka plan rengi", "Sürükleyerek sıralama", "JPG veya PNG, tarayıcıda çalışır"],
  h1: "Fotoğraf birleştirme: resimleri yan yana koy",
  lead: "2 ile 9 arası fotoğrafı seç; yan yana, alt alta ya da ızgara kolaj olarak tek resimde birleştir. Boşluğu, kenarlığı ve arka plan rengini sen belirle.",
  pills: ["Yan yana / alt alta", "Izgara kolaj", "Filigran yok"],
  drop: { title: "Fotoğrafları buraya bırak", add: "+ Fotoğraf ekle", touchTitle: "Fotoğraflarını seç", touchHint: "Galeriden 2-9 fotoğraf · iPhone HEIC de olur", hint: "2-9 fotoğraf · JPG, PNG, WebP veya HEIC · birden fazla seçebilirsin", btn: "Fotoğraf seç" },
  work: `            <div id="work" class="ft" hidden>
              <div class="ft-bar"><span class="ft-count" id="count"></span><div class="row"><button type="button" class="btn btn--sm btn--ghost" id="clear">Hepsini kaldır</button></div></div>
              <ul class="ft-thumbs ft-sortable fb-list" id="list" aria-label="Fotoğraf sırası"></ul>
              <div class="field"><span class="label" id="layL">Düzen</span>
                <div class="seg" id="lay" role="group" aria-labelledby="layL"><button data-v="row" aria-pressed="true">Yan yana</button><button data-v="col" aria-pressed="false">Alt alta</button><button data-v="grid" aria-pressed="false">Izgara</button></div></div>
              <div class="fb-pv ft-checker" id="pv"></div>
              <details class="ft-adv" open><summary><span>Kolaj ayarları</span><span data-sum></span></summary><div class="ft-opts">
                <div class="field" id="colsF" hidden><label for="cols">Sütun</label><select class="select" id="cols"><option value="0" selected>Otomatik</option><option value="2">2 sütun</option><option value="3">3 sütun</option><option value="4">4 sütun</option></select></div>
                <div class="field" id="aspF" hidden><label for="asp">Hücre oranı</label><select class="select" id="asp"><option value="1" selected>Kare (1:1)</option><option value="45">Dikey (4:5)</option><option value="43">Yatay (4:3)</option><option value="916">Hikâye (9:16)</option></select></div>
                <div class="field" id="fitF" hidden><span class="label" id="fitL">Yerleşim</span><div class="seg" id="fit" role="group" aria-labelledby="fitL"><button data-v="cover" aria-pressed="true">Doldur</button><button data-v="contain" aria-pressed="false">Sığdır</button></div></div>
                <div class="field"><label for="gap">Boşluk</label><div class="ft-range"><input type="range" id="gap" min="0" max="60" value="12"><output id="gapO">12 px</output></div></div>
                <div class="field"><label for="pad">Kenarlık</label><div class="ft-range"><input type="range" id="pad" min="0" max="80" value="12"><output id="padO">12 px</output></div></div>
                <div class="field"><label for="rad">Köşe</label><div class="ft-range"><input type="range" id="rad" min="0" max="60" value="0"><output id="radO">0 px</output></div></div>
                <div class="field"><label for="bg">Arka plan</label><div class="ft-color"><input type="color" id="bg" value="#ffffff" aria-label="Arka plan rengi"><input class="input" id="bgHex" value="#ffffff" aria-label="Renk kodu" maxlength="7"></div></div>
                <div class="field"><label for="w">Genişlik</label><select class="select" id="w"><option value="1080">1080 px (Instagram)</option><option value="2048" selected>2048 px</option><option value="3000">3000 px (baskı)</option></select></div>
                <div class="field"><label for="fmt">Biçim</label><select class="select" id="fmt"><option value="image/jpeg" selected>JPG</option><option value="image/png">PNG</option></select></div>
              </div></details>
              <div class="ft-actionbar"><button type="button" class="btn btn--primary btn--lg" id="go">Birleştir ve indir</button><span class="ft-mini" data-mini></span><span class="mono fb-dim" id="dim"></span></div>
              <div id="res" class="ft-result" hidden></div>
            </div>`,
  privacy: "Fotoğraflar tarayıcında açılır ve bu cihazda birleştirilir. Hiçbir sunucuya yüklenmez.",
  style: `.fb-list{grid-template-columns:repeat(auto-fill,minmax(104px,1fr))}.fb-list .ft-pv{aspect-ratio:1}
.fb-pv{border:1px solid var(--line);border-radius:var(--r-md);padding:12px;display:grid;place-items:center;min-height:200px}
.fb-pv canvas{max-width:100%;max-height:480px;width:auto;height:auto;box-shadow:0 2px 10px rgba(0,0,0,.2)}
.ft-range output{white-space:nowrap}.fb-dim{font-size:var(--fs-xs);color:var(--muted);margin-left:auto}
@media (max-width:520px){.fb-list{grid-template-columns:repeat(3,minmax(0,1fr))}}@media (max-width:720px){.fb-dim{display:none}.fb-pv canvas{max-height:360px}}`,
  prose: `<h2>Fotoğrafları birleştirme nasıl yapılır?</h2>
          <p>Birleştirmek istediğin fotoğrafları yukarıdaki alana bırak ya da <b>Fotoğraf seç</b> düğmesiyle galeriden seç. En az 2, en fazla 9 fotoğraf ekleyebilirsin. Küçük resimleri sürükleyerek ya da ‹ › düğmeleriyle sıralarsın; önizleme her değişiklikte hemen güncellenir. Düzeni ve ayarları seçip <b>Birleştir ve indir</b>'e bastığında tek parça resim cihazına iner.</p>
          <p>Birleştirme tarayıcının içinde, cihazının kendi işlemcisiyle yapılır. Fotoğrafların hiçbir sunucuya gönderilmez; aile fotoğraflarını, çocuklarının resimlerini ya da belge fotoğraflarını gönül rahatlığıyla kullanabilirsin.</p>
          <h3>Üç düzen, üç kullanım</h3>
          <table>
            <tr><th>Düzen</th><th>Nasıl çalışır?</th><th>Nerede işe yarar?</th></tr>
            <tr><td><b>Yan yana</b></td><td>Tüm fotoğraflar aynı yüksekliğe getirilir, hiçbir kısmı kesilmez.</td><td>Önce/sonra karşılaştırması, iki ürünün yan yana fotoğrafı</td></tr>
            <tr><td><b>Alt alta</b></td><td>Tüm fotoğraflar aynı genişliğe getirilir ve üst üste dizilir.</td><td>Ekran görüntülerini tek uzun resim yapmak, WhatsApp sohbet kanıtı</td></tr>
            <tr><td><b>Izgara</b></td><td>Fotoğraflar eşit hücrelere yerleşir; Doldur seçeneği hücreyi kırparak doldurur, Sığdır seçeneği fotoğrafın tamamını gösterir.</td><td>Instagram kolajı, doğum günü ve tatil anıları, ürün kataloğu</td></tr>
          </table>
          <h3>Boşluk, kenarlık ve arka plan</h3>
          <p><b>Boşluk</b> fotoğrafların arasındaki mesafeyi, <b>Kenarlık</b> dış çerçevenin kalınlığını belirler. Değerler 1080 piksel genişliğe göre verilir, daha büyük çıktıda orantılı büyür; böylece önizlemede gördüğün görünüm indirdiğin dosyada aynen korunur. <b>Köşe</b> ayarı fotoğrafların köşelerini yuvarlar. Arka plan rengini renk seçiciden ya da <code>#15171c</code> gibi bir renk koduyla verebilirsin; beyaz klasik bir albüm görünümü, siyah ya da koyu gri ise daha modern bir hava verir. Boşluğu ve kenarlığı sıfıra çekersen fotoğraflar arasında hiç çizgi kalmaz.</p>
          <h3>Sıralama ve fotoğraf ekleme</h3>
          <p>Fotoğrafları seçtiğin sırayla eklenir. Sırayı değiştirmek için küçük resmi tutup sürükle ya da altındaki ‹ › düğmelerini kullan; ızgarada fotoğraflar soldan sağa, yukarıdan aşağıya dizilir. Sonradan fotoğraf eklemek için üstteki <b>+ Fotoğraf ekle</b> alanına dokun; yanlış seçtiğin fotoğrafı × ile kaldırabilirsin. Izgarada son satır eksik kalırsa, örneğin 5 fotoğrafta, son satırdaki fotoğraflar ortalanır.</p>
          <h3>Instagram ve WhatsApp için ipuçları</h3>
          <p>Instagram gönderisi için <b>Izgara</b> düzeni, <b>Kare</b> hücre ve <b>1080 px</b> genişlik en temiz sonucu verir; 4 fotoğrafta 2×2, 9 fotoğrafta 3×3 ızgara oluşur. Hikâye paylaşacaksan hücre oranını <b>Hikâye (9:16)</b> yap. WhatsApp fotoğrafları sıkıştırdığı için ince ayrıntılar kaybolabilir; önemli bir belgeyi gönderiyorsan dosyayı "belge" olarak paylaş. Birleşik resim beklediğinden büyük çıkarsa <a href="/resim-kucultme/">resim küçültme</a> aracıyla istediğin KB'ye indir.</p>
          <h3>Çıktı boyutu ve biçimi</h3>
          <p>Genişlik seçeneği birleşik resmin piksel genişliğini belirler; yükseklik, seçtiğin düzene ve fotoğrafların oranına göre kendiliğinden hesaplanır ve önizlemenin altında görünür. Sosyal medya için 1080 px yeterlidir; baskı alacaksan ya da resmi büyük ekranda göstereceksen 3000 px seç. <b>JPG</b> fotoğraflarda küçük dosya verir, <b>PNG</b> kayıpsızdır ama dosya birkaç kat büyük olur. Fotoğraflar arasında çok farklı oranlar varsa, örneğin bir yatay ve bir dikey fotoğrafı yan yana koyuyorsan, dikey fotoğraf daha dar görünür; eşit görünüm için ızgara düzenini ve Doldur seçeneğini kullan.</p>
          <p>Fotoğrafları birleştirmeden önce kadrajı düzeltmek için <a href="/resim-kirpma/">resim kırpma</a>, ölçülerini değiştirmek için <a href="/resim-boyutlandirma/">resim boyutlandırma</a> aracını kullanabilirsin. Fotoğrafları tek resim yerine çok sayfalı bir belge olarak göndermek istiyorsan <a href="/jpg-to-pdf/">JPG to PDF</a> aracı her fotoğrafı ayrı bir PDF sayfası yapar.</p>`,
  faq: [
    ["Kaç fotoğrafı birleştirebilirim?", "En az 2, en fazla 9 fotoğraf. Yan yana ve alt alta düzenlerde fotoğraflar tek sıra olur, ızgara düzeninde 2×2, 3×3 gibi eşit hücrelere yerleşir."],
    ["Fotoğraflarım bir sunucuya yükleniyor mu?", "Hayır. Fotoğraflar tarayıcında açılır ve bu cihazda birleştirilir; hiçbir sunucuya gönderilmez."],
    ["Fotoğraflar birleştirirken kesilir mi?", "Yan yana ve alt alta düzenlerde fotoğrafların hiçbir kısmı kesilmez. Izgara düzeninde Doldur seçeneği hücreyi doldurmak için kenarlardan kırpar; Sığdır seçeneği fotoğrafın tamamını gösterir."],
    ["Fotoğrafların arasındaki beyaz çizgiyi nasıl kaldırırım?", "Boşluk ve Kenarlık ayarlarını 0'a çek. Çizginin rengini değiştirmek istersen Arka plan rengini seç."],
    ["Telefonda fotoğraf birleştirebilir miyim?", "Evet. Sayfa Android ve iPhone tarayıcılarında çalışır. Galeriden birden fazla fotoğraf seçebilir, iPhone'un HEIC fotoğraflarını da ekleyebilirsin; sonuç İndirilenler klasörüne kaydedilir."]
  ],
  steps: ["2-9 fotoğraf seç; sırayı sürükleyerek ayarla.", "Yan yana, alt alta ya da ızgara düzenini seç; boşluk ve rengi ayarla.", "<b>Birleştir ve indir</b>'e bas."],
  facts: ["Yan yana ve alt alta düzenlerde fotoğraflar kesilmez.", "Boşluk ve kenarlık değerleri 1080 px'e göre orantılı büyür.", "Kayıt, filigran ya da çözünürlük sınırı yok."]
});
