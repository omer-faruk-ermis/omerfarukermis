/* Geliştirici araçları: QR okuyucu, JSON, Base64, metin karşılaştırma, renk, lorem ipsum, URL, UUID */
const DROP_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 16V4m0 0-4 4m4-4 4 4"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>`;
const DEV_LINKS = [
  ["/json-formatlayici/", "JSON formatlayıcı", "JSON"],
  ["/base64-donusturucu/", "Base64 dönüştürücü", "B64"],
  ["/metin-karsilastirma/", "Metin karşılaştırma", "diff"],
  ["/renk-kodu-donusturucu/", "Renk kodu dönüştürücü", "HEX"],
  ["/url-encode-decode/", "URL encode decode", "%20"],
  ["/uuid-olusturucu/", "UUID oluşturucu", "v4/v7"],
  ["/lorem-ipsum-olusturucu/", "Lorem ipsum", "metin"],
  ["/qr-kod-okuyucu/", "QR kod okuyucu", "QR"],
];
const devAside = (self, extra = "") => `${extra}        <div class="panel">
          <h2 class="panel-title">Geliştirici araçları</h2>
          <nav class="aside-links" aria-label="Geliştirici araçları">
${DEV_LINKS.filter((l) => l[0] !== "/" + self + "/").map((l) => `            <a href="${l[0]}">${l[1]}<span>${l[2]}</span></a>`).join("\n")}
          </nav>
        </div>`;
const privacy = (t) => `<p class="privacy-note"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg><span>${t}</span></p>`;

/* ------------------------- QR okuyucu ------------------------- */
const qr = {
  slug: "qr-kod-okuyucu", cat: "gelistirici", ctx: "gelistirici", crumb: "QR kod okuyucu", app: "QR Kod Okuyucu",
  title: "QR Kod Okuyucu – Resimden ve Kameradan QR Okuma",
  desc: "Ücretsiz QR kod okuyucu: fotoğraf, ekran görüntüsü veya kameradan karekod okuyun. Bağlantıyı açmadan önce güvenlik uyarısı, Wi-Fi şifresi ve kişi kartı.",
  h1: "QR kod okuyucu",
  lead: "Ekran görüntüsünü sürükle, Ctrl+V ile yapıştır ya da kamerayı aç. Kod tarayıcında çözülür; bağlantıysa açmadan önce gideceğin siteyi gösteririz.",
  scripts: ["/assets/js/conv/page-qr.js"],
  tool: `          <div class="dv">
            <div class="qr-src">
            <div class="dropzone" id="qrDrop" aria-label="QR kodlu görsel seç">
              ${DROP_ICON}
              <strong><span class="qr-desk">QR kodlu görseli bırak ya da seç</span><span class="qr-touch">Galeriden seç</span></strong>
              <span class="muted"><span class="qr-desk">Fotoğraf, ekran görüntüsü, PNG/JPG/WebP · <span class="kbd">Ctrl</span> + <span class="kbd">V</span> ile yapıştırabilirsin</span><span class="qr-touch">Fotoğraf ya da ekran görüntüsü</span></span>
            </div>
            <div class="row qr-cam-row" style="justify-content:center"><span class="muted qr-desk">ya da</span><button type="button" class="btn btn--primary" id="qrCam"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span id="qrCamTxt"><span class="qr-desk">Kamerayı aç</span><span class="qr-touch">Kamerayla tara</span></span></button></div>
            </div>
            <div class="qr-stage" id="qrStage" hidden><video id="qrVideo" playsinline muted></video><div class="qr-frame"></div><p>QR kodu çerçevenin içine getir</p></div>
            <p class="dv-msg" id="qrMsg" hidden aria-live="polite"></p>
            <img class="qr-thumb" id="qrThumb" alt="Yüklenen görsel" hidden width="140" height="140">
            <div class="result qr-result" id="qrOut" hidden aria-live="polite"></div>
            ${privacy("Görsel ve kamera görüntüsü cihazından çıkmaz. Kod tarayıcıdaki okuyucuyla çözülür, hiçbir sunucuya yüklenmez.")}
          </div>`,
  aside: devAside("qr-kod-okuyucu", `        <div class="panel" id="qrHistBox" hidden>
          <h2 class="panel-title">Bu oturumda okunanlar</h2>
          <ul class="qr-hist" id="qrHist"></ul>
        </div>
`),
  prose: `
          <h2>Resimden QR kod nasıl okunur?</h2>
          <ol>
            <li>QR kodun bulunduğu fotoğrafı ya da ekran görüntüsünü yukarıdaki alana sürükle veya tıklayıp seç.</li>
            <li>Ekran görüntüsü aldıysan kaydetmene gerek yok: sayfaya tıklayıp <span class="kbd">Ctrl</span> + <span class="kbd">V</span> (Mac'te <span class="kbd">⌘</span> + <span class="kbd">V</span>) yapman yeterli.</li>
            <li>Kod çözülünce içerik türü (bağlantı, Wi-Fi, kişi kartı, telefon, düz metin) ve ona uygun düğmeler görünür.</li>
          </ol>
          <p>Telefonda en kolay yol "Kamerayı aç" düğmesidir. Tarayıcı izin ister; izin verdiğinde arka kamera açılır ve kodu çerçeveye getirdiğin anda okur. Kamera görüntüsü kaydedilmez, okuma bitince kamera kapanır.</p>

          <h2>QR koddaki bağlantıyı açmadan önce</h2>
          <p>Otopark ödeme makinelerine, restoran masalarına ve kargo bildirimlerine yapıştırılan sahte QR etiketleri ("quishing") son yıllarda yaygınlaştı. Kod seni gerçek siteye benzeyen bir sayfaya götürüp kart ya da e-Devlet şifreni isteyebilir. Bu yüzden araç bağlantıyı hemen açmaz; önce gideceğin <b>alan adını</b> büyük harflerle gösterir ve şu durumlarda uyarır:</p>
          <ul>
            <li>Bağlantı şifrelenmemiş <code>http://</code> ile başlıyorsa,</li>
            <li>bit.ly, tinyurl gibi bir <b>kısaltıcı</b> gerçek adresi gizliyorsa,</li>
            <li>alan adında Latin dışı harfler (punycode, <code>xn--</code>) varsa; örneğin Kiril "а" harfiyle yazılmış sahte bir banka adresi,</li>
            <li>alan adı yerine çıplak IP adresi kullanılmışsa ya da adreste <code>@</code> işaretiyle gizlenmiş bir kullanıcı bilgisi varsa,</li>
            <li>alan adında "giris", "dogrula", "kargo", "banka" gibi kelimeler geçiyorsa.</li>
          </ul>
          <p>Uyarı yoksa bile açmadan önce bir kez kendine sor: bu kodu beklediğim yerde mi gördüm, alan adı kurumun gerçek adresiyle aynı mı? Bağlantıyı açmak için düğmeye iki kez dokunman gerekir; ilk dokunuş gideceğin siteyi bir kez daha hatırlatır.</p>

          <h2>Wi-Fi, kişi kartı ve diğer QR türleri</h2>
          <p><b>Wi-Fi QR kodu</b> okunduğunda ağ adı, şifre ve güvenlik türü ayrı ayrı gösterilir. Tarayıcılar bir ağa kendiliğinden bağlanamaz; şifreyi tek dokunuşla kopyalayıp Wi-Fi ayarlarına yapıştırabilirsin. <b>Kartvizit QR kodları</b> (vCard, MeCard) ad, telefon, e-posta ve kurum bilgisiyle listelenir; "Rehbere ekle" düğmesi telefonunun doğrudan açabildiği bir .vcf dosyası indirir. Telefon, SMS, e-posta ve konum kodları için de uygun düğme çıkar.</p>

          <h2>QR kod okunmuyorsa</h2>
          <p>Okuyucu görseli farklı boyutlarda birkaç kez dener ve koyu zemin üzerine açık renkli (ters) kodları da tanır. Yine okunmuyorsa şunları dene: görseli QR koda yakın kırp, bulanık ya da çok küçük fotoğraf yerine yakından yeni bir fotoğraf çek, parlama ve gölgeyi azalt. Kodun dört köşesindeki kare işaretlerden biri kesilmişse okuma mümkün olmayabilir.</p>
          <p>Kendi QR kodunu yapmak istersen <a href="/qr-kod-olusturucu/">QR kod oluşturucu</a> aracını kullanabilirsin; Wi-Fi ve bağlantı kodlarını PNG ya da SVG olarak indirirsin.</p>`,
  faq: [
    ["Ekran görüntüsündeki QR kod nasıl okunur?", "Ekran görüntüsünü bu sayfadaki alana sürükleyin ya da sayfaya tıklayıp Ctrl+V ile yapıştırın. Kod tarayıcıda çözülür ve içeriği hemen gösterilir; görsel hiçbir sunucuya yüklenmez."],
    ["QR koddaki bağlantı güvenli mi nasıl anlarım?", "Açmadan önce alan adına bakın. Araç; şifrelenmemiş http bağlantılarını, kısaltılmış linkleri, Latin dışı harfli sahte alan adlarını ve IP adreslerini işaretler. Adres kurumun gerçek sitesiyle aynı değilse açmayın."],
    ["Wi-Fi QR kodundaki şifreyi görebilir miyim?", "Evet. Wi-Fi QR kodu okunduğunda ağ adı, şifre ve güvenlik türü ayrı ayrı gösterilir ve şifreyi tek dokunuşla kopyalayabilirsiniz."],
    ["Kamerayla QR okurken görüntü kaydediliyor mu?", "Hayır. Kamera görüntüsü yalnızca tarayıcınızda işlenir, kaydedilmez ve gönderilmez. Kod okunduğunda kamera otomatik olarak kapanır."],
  ],
};

/* ------------------------- JSON ------------------------- */
const json = {
  slug: "json-formatlayici", cat: "gelistirici", ctx: "gelistirici", crumb: "JSON formatlayıcı", app: "JSON Formatlayıcı",
  title: "JSON Formatlayıcı – JSON Biçimlendir, Doğrula, Küçült",
  desc: "JSON formatlayıcı ve doğrulayıcı: JSON'u biçimlendirin, küçültün, hatayı satır ve sütunuyla Türkçe görün, ağaç görünümünde inceleyin. Veri sunucuya gitmez.",
  h1: "JSON formatlayıcı",
  lead: "Dağınık JSON'u yapıştır, okunur hâle getir ya da tek satıra küçült. Hata varsa satırını, sütununu ve nedenini Türkçe söyler.",
  scripts: ["/assets/js/conv/jsonfmt.js", "/assets/js/conv/page-json.js"],
  tool: `          <div class="dv">
            <div class="dv-bar">
              <button type="button" class="btn btn--primary" id="jFormat">Biçimlendir</button>
              <button type="button" class="btn" id="jMin">Küçült</button>
              <button type="button" class="btn btn--ghost" id="jCheck">Doğrula</button>
              <span class="grow"></span>
              <button type="button" class="btn btn--ghost btn--sm" id="jSample">Örnek</button>
              <button type="button" class="btn btn--ghost btn--sm" id="jClear">Temizle</button>
            </div>
            <div class="dv-opts">
              <label class="check" for="jIndent">Girinti <select class="select" id="jIndent"><option value="2">2 boşluk</option><option value="4">4 boşluk</option><option value="tab">Sekme</option></select></label>
              <label class="check"><input type="checkbox" id="jSort"> Anahtarları A→Z sırala</label>
            </div>
            <div class="dv-io dv-io--2">
              <div class="dv-pane">
                <div class="row"><label class="label" for="jIn">Giriş JSON</label><div class="btn btn--ghost btn--sm" id="jFile">Dosya aç (.json)</div></div>
                <textarea class="textarea dv-ta" id="jIn" spellcheck="false" autocomplete="off" placeholder='{"ad": "Ömer", "araçlar": [1, 2, 3]}'></textarea>
              </div>
              <div class="dv-pane">
                <div class="row">
                  <div class="seg" role="group" aria-label="Görünüm"><button type="button" data-view="text" aria-pressed="true">Metin</button><button type="button" data-view="tree" aria-pressed="false">Ağaç</button></div>
                  <button type="button" class="btn btn--ghost btn--sm" id="jExpand">Tümünü aç/kapa</button>
                </div>
                <textarea class="textarea dv-ta" id="jOut" readonly spellcheck="false" aria-label="Sonuç JSON"></textarea>
                <div class="jt" id="jTree" hidden></div>
              </div>
            </div>
            <div class="dv-msg" id="jMsg" hidden aria-live="polite"></div>
            <div class="dv-stats" id="jStats"></div>
            <div class="row between"><span class="cv-note" id="jOutInfo"></span><div class="row"><button type="button" class="btn btn--ghost btn--sm" id="jUse">Sonucu girişe al</button><button type="button" class="btn btn--sm" id="jCopy">Kopyala</button><button type="button" class="btn btn--sm" id="jDown">İndir (.json)</button></div></div>
            ${privacy("JSON tarayıcında işlenir; API anahtarı, token ya da müşteri verisi içeren metinler bile hiçbir yere gönderilmez.")}
          </div>`,
  aside: devAside("json-formatlayici", `        <div class="panel">
          <h2 class="panel-title">Kısayollar</h2>
          <p class="cv-note" style="font-size:var(--fs-sm)"><span class="kbd">Ctrl</span> + <span class="kbd">Enter</span> biçimlendirir. Yapıştırdığın geçerli JSON kendiliğinden biçimlenir. <span class="kbd">Tab</span> iki boşluk girintiler.</p>
        </div>
`),
  prose: `
          <h2>JSON formatlayıcı ne işe yarar?</h2>
          <p>API yanıtları, log kayıtları ve yapılandırma dosyaları çoğu zaman tek satırlık, boşluksuz JSON olarak gelir. Bu hâliyle 3.000 karakterlik bir yanıtın içinde aradığın alanı bulmak zordur. Formatlayıcı JSON'u girintili ve satırlara bölünmüş hâle getirir; küçültme (minify) ise tersini yapıp gereksiz boşlukları atar ve boyutu düşürür.</p>
          <ol>
            <li>JSON'u sol kutuya yapıştır ya da "Dosya aç" ile .json dosyası seç.</li>
            <li><b>Biçimlendir</b> düğmesi 2 boşluk, 4 boşluk ya da sekme girintiyle düzenler. <b>Küçült</b> tek satıra indirir.</li>
            <li>"Ağaç" görünümünde iç içe nesneleri açıp kapatarak gezebilirsin; her nesnenin yanında kaç öğe içerdiği yazar.</li>
            <li>Sonucu kopyala ya da .json dosyası olarak indir.</li>
          </ol>

          <h2>JSON doğrulama ve hata mesajları</h2>
          <p>Tarayıcıların kendi hata mesajları ("Unexpected token } in JSON at position 214") hem İngilizce hem de konum olarak sadece karakter sırasını verir. Bu araç JSON'u kendi ayrıştırıcısıyla adım adım okur ve hatayı <b>satır ve sütun</b> numarasıyla, o satırı ve hatanın altına bir işaret koyarak gösterir. "Hatanın yerine git" düğmesi imleci doğrudan hatalı karaktere taşır.</p>
          <p>En sık karşılaşılan JSON hataları:</p>
          <table>
            <thead><tr><th>Hata</th><th>Yanlış</th><th>Doğru</th></tr></thead>
            <tbody>
              <tr><td>Sondaki virgül</td><td><code>[1, 2, 3,]</code></td><td><code>[1, 2, 3]</code></td></tr>
              <tr><td>Tek tırnak</td><td><code>{'ad': 'Ali'}</code></td><td><code>{"ad": "Ali"}</code></td></tr>
              <tr><td>Tırnaksız anahtar</td><td><code>{ad: "Ali"}</code></td><td><code>{"ad": "Ali"}</code></td></tr>
              <tr><td>Yorum satırı</td><td><code>// not</code></td><td>JSON'da yorum yoktur</td></tr>
              <tr><td>undefined / NaN</td><td><code>{"x": NaN}</code></td><td><code>{"x": null}</code></td></tr>
              <tr><td>Baştaki sıfır</td><td><code>{"kod": 007}</code></td><td><code>{"kod": "007"}</code></td></tr>
            </tbody>
          </table>
          <p>JavaScript nesnesi ile JSON aynı şey değildir. JS'de geçerli olan tek tırnak, tırnaksız anahtar ve sondaki virgül JSON standardında (RFC 8259) hatadır. Kodundan kopyaladığın bir nesne bu yüzden doğrulamadan geçmeyebilir.</p>

          <h2>Büyük sayılar ve Türkçe karakterler</h2>
          <p>JSON'daki sayılar tarayıcıda 64 bit ondalık sayıya çevrilir. 9.007.199.254.740.991'den büyük tam sayılar (ör. bazı sipariş ya da tweet kimlikleri) biçimlendirme sırasında son basamaklarını kaybedebilir. Böyle kimlikleri API tarafında metin olarak göndermek en güvenlisidir. Türkçe karakterler (ş, ğ, İ, ı) ve emoji olduğu gibi korunur; <code>\\u00e7</code> gibi kaçış dizileri ise okunur karaktere çevrilir.</p>
          <p>Anahtarları A→Z sıralama seçeneği iki JSON'u karşılaştırmadan önce işe yarar: önce iki tarafı sıralayıp biçimlendir, sonra <a href="/metin-karsilastirma/">metin karşılaştırma</a> aracında farkları gör. Base64 ile kodlanmış bir JSON'u çözmek için <a href="/base64-donusturucu/">Base64 dönüştürücü</a>yü kullanabilirsin.</p>`,
  faq: [
    ["JSON formatlayıcı verilerimi bir yere gönderiyor mu?", "Hayır. Biçimlendirme, küçültme ve doğrulama tamamen tarayıcınızda yapılır. Yapıştırdığınız JSON hiçbir sunucuya gönderilmez ve kaydedilmez."],
    ["JSON hatası satır ve sütunla nasıl bulunur?", "JSON'u yapıştırıp Doğrula düğmesine basın. Araç hatanın satır ve sütun numarasını, hatalı satırı ve nedenini Türkçe gösterir; Hatanın yerine git düğmesi imleci o karaktere taşır."],
    ["JSON küçültme (minify) ne işe yarar?", "Küçültme, girinti ve satır sonlarını kaldırarak JSON'u tek satıra indirir. Dosya boyutu düşer; API isteklerinde, yapılandırma değişkenlerinde ve veritabanında saklarken yer kazandırır."],
    ["JSON'da yorum satırı kullanılabilir mi?", "Hayır. Standart JSON yorum satırını desteklemez. // veya /* */ ile başlayan satırlar hata verir; açıklama gerekiyorsa ayrı bir alan olarak eklenmelidir."],
  ],
};

/* ------------------------- Base64 ------------------------- */
const b64 = {
  slug: "base64-donusturucu", cat: "gelistirici", ctx: "gelistirici", crumb: "Base64 dönüştürücü", app: "Base64 Dönüştürücü",
  title: "Base64 Dönüştürücü – Encode, Decode ve Dosya",
  desc: "Base64 encode ve decode: Türkçe karakterleri bozmadan metni Base64'e çevirin ya da çözün. Resim ve dosyayı Base64 data URL'e dönüştürün, önizleyin.",
  h1: "Base64 dönüştürücü",
  lead: "Metni Base64'e kodla, Base64'ü çöz ya da bir dosyayı data URL'e çevir. ş, ğ, İ gibi Türkçe karakterler UTF-8 ile doğru kodlanır.",
  scripts: ["/assets/js/conv/b64.js", "/assets/js/conv/page-b64.js"],
  tool: `          <div class="uc-tabs" role="tablist" aria-label="Kaynak türü" style="margin-bottom:16px"><button type="button" role="tab" data-tab="text" aria-selected="true">Metin</button><button type="button" role="tab" data-tab="file" aria-selected="false">Dosya → Base64</button></div>
          <div class="dv" id="tabText">
            <div class="dv-bar">
              <div class="seg" role="group" aria-label="Yön"><button type="button" data-mode="enc" aria-pressed="true">Kodla (encode)</button><button type="button" data-mode="dec" aria-pressed="false">Çöz (decode)</button></div>
              <span class="grow"></span>
              <div class="dv-opts" id="bOpts"><label class="check"><input type="checkbox" id="bUrl"> URL güvenli (Base64URL)</label><label class="check"><input type="checkbox" id="bWrap"> 76 karakterde satır böl</label></div>
            </div>
            <div class="dv-io dv-io--2">
              <div class="dv-pane"><div class="row"><label class="label" for="bIn" id="bInLbl">Metin</label><button type="button" class="btn btn--ghost btn--sm" id="bClear">Temizle</button></div><textarea class="textarea dv-ta dv-ta--wrap" id="bIn" spellcheck="false" autocomplete="off">Merhaba Dünya! Şişli'de çiğ köfte.</textarea></div>
              <div class="dv-pane"><div class="row"><label class="label" for="bOut" id="bOutLbl">Base64</label><button type="button" class="btn btn--ghost btn--sm" id="bSwap" title="Sonucu girişe al ve yönü çevir">⇄ Ters çevir</button></div><textarea class="textarea dv-ta dv-ta--wrap" id="bOut" readonly spellcheck="false"></textarea></div>
            </div>
            <p class="dv-msg" id="bMsg" hidden aria-live="polite"></p>
            <div id="bBin" hidden class="row"><img id="bBinImg" class="dv-preview" alt="Çözülen görsel önizlemesi" hidden width="200" height="140"><button type="button" class="btn btn--primary btn--sm" id="bBinDl">Dosyayı indir</button></div>
            <div class="row between"><span class="cv-note" id="bInfo"></span><button type="button" class="btn btn--sm" id="bCopy">Sonucu kopyala</button></div>
          </div>
          <div class="dv" id="tabFile" hidden>
            <div class="dropzone" id="fDrop" aria-label="Base64'e çevrilecek dosyayı seç">${DROP_ICON}<strong>Dosyayı bırak ya da seç</strong><span class="muted">Resim, PDF, yazı tipi… en fazla 25 MB</span></div>
            <div id="fRes" hidden class="dv">
              <img id="fImg" class="dv-preview" alt="Yüklenen görselin önizlemesi" hidden width="200" height="140">
              <div class="dv-stats" id="fInfo"></div>
              <div class="dv-opts"><label class="check" for="fKind">Çıktı <select class="select" id="fKind"><option value="data">Data URL (data:…;base64,…)</option><option value="raw">Yalnız Base64</option><option value="css">CSS background-image</option><option value="html">HTML &lt;img&gt; etiketi</option><option value="json">JSON nesnesi</option></select></label></div>
              <textarea class="textarea dv-ta dv-ta--wrap" id="fOut" readonly spellcheck="false" aria-label="Base64 çıktısı"></textarea>
              <div class="row"><button type="button" class="btn btn--primary btn--sm" id="fCopy">Kopyala</button><button type="button" class="btn btn--sm" id="fDl">.txt olarak indir</button></div>
            </div>
          </div>
          <div style="margin-top:14px">${privacy("Metin ve dosyalar tarayıcında kodlanır; hiçbir şey sunucuya yüklenmez.")}</div>`,
  aside: devAside("base64-donusturucu"),
  prose: `
          <h2>Base64 nedir?</h2>
          <p>Base64, her türlü veriyi (metin, resim, PDF) yalnız 64 güvenli karakterle — A-Z, a-z, 0-9, + ve / — yazmanın yoludur. Her 3 baytlık veri 4 karaktere dönüşür, bu yüzden Base64 çıktısı orijinalden yaklaşık <b>%33 daha uzundur</b>. Sonda görülen bir ya da iki <code>=</code> işareti, veri 3'ün katı olmadığında eklenen dolgudur. Base64 bir şifreleme değildir; herkes saniyeler içinde çözebilir, gizli bilgi saklamak için kullanılmaz.</p>
          <p>Nerede karşına çıkar: e-posta ekleri (MIME), HTML ve CSS içine gömülen küçük görseller (data URL), JWT token'larının parçaları, API'lerde dosya gönderimi, HTTP Basic Authentication başlığı ve yapılandırma dosyalarındaki sertifikalar.</p>

          <h2>Türkçe karakterler neden bozulur?</h2>
          <p>Tarayıcıdaki eski <code>btoa()</code> fonksiyonu yalnız Latin-1 karakterleri kabul eder; "Şişli" yazınca hata verir ya da yanlış sonuç üretir. Bu araç metni önce <b>UTF-8</b> baytlarına çevirir, sonra kodlar. Böylece "Merhaba Dünya" → <code>TWVyaGFiYSBEw7xueWE=</code> sonucu Python, PHP, Java ve Node.js'in ürettiğiyle birebir aynı olur. Çözerken de baytlar UTF-8 olarak okunur; ğ, ı, İ ve emoji bozulmadan geri gelir.</p>

          <h2>Base64 nasıl çözülür (decode)?</h2>
          <ol>
            <li>"Çöz (decode)" yönünü seç ve Base64 metnini yapıştır.</li>
            <li>Araç boşlukları, satır sonlarını, eksik <code>=</code> dolgusunu ve URL güvenli karakterleri (<code>-</code> ve <code>_</code>) kendisi düzeltir. <code>data:image/png;base64,</code> önekini de atar.</li>
            <li>Çözülen veri metinse sağ kutuda görünür. Metin değilse (resim, PDF, ZIP) türünü tahmin eder, resimse önizler ve dosya olarak indirmeni sağlar.</li>
          </ol>
          <p>Geçersiz bir karakter varsa kaçıncı karakter olduğunu söyler. Sık rastlanan sebep, Base64 metnin kopyalanırken kesilmesi ya da başına sonuna fazladan tırnak eklenmesidir.</p>

          <h2>Resmi Base64'e çevirme</h2>
          <p>"Dosya → Base64" sekmesine bir resim bırakınca data URL, yalnız Base64, CSS <code>background-image</code>, HTML <code>&lt;img&gt;</code> etiketi ve JSON nesnesi biçimlerinden birini seçebilirsin. Küçük ikonları (1-5 KB) sayfaya gömmek ek HTTP isteğini ortadan kaldırır. Büyük fotoğrafları gömmek ise sayfayı şişirir ve tarayıcı önbelleğinden yararlanamaz; 10 KB üstü görsellerde normal dosya kullanmak daha iyidir. Görseli önce küçültmek için <a href="/resim-kucultme/">resim küçültme</a> aracına bakabilirsin.</p>
          <p><b>Base64URL</b> seçeneği <code>+</code> ve <code>/</code> yerine <code>-</code> ve <code>_</code> kullanır ve sondaki <code>=</code> işaretlerini atar; URL'de ve JWT'de bu biçim kullanılır. URL'deki diğer özel karakterler için <a href="/url-encode-decode/">URL encode decode</a> aracını kullan.</p>`,
  faq: [
    ["Base64 şifreleme midir?", "Hayır. Base64 bir kodlama yöntemidir, şifreleme değildir. Base64 metni herkes anahtar olmadan saniyeler içinde çözebilir; parola veya gizli bilgi korumak için kullanılmamalıdır."],
    ["Türkçe karakterler Base64'te neden bozuluyor?", "Bazı araçlar metni UTF-8 yerine Latin-1 olarak kodlar ve ş, ğ, İ gibi harfleri bozar. Bu araç metni önce UTF-8 baytlarına çevirir; sonuç Python, PHP ve Node.js ile aynıdır."],
    ["Resim Base64'e nasıl çevrilir?", "Dosya → Base64 sekmesine resmi bırakın. Araç data URL, yalnız Base64, CSS veya HTML img etiketi biçiminde çıktı verir; tek tıkla kopyalayabilirsiniz. Dosya sunucuya yüklenmez."],
    ["Base64 dosya boyutunu neden büyütür?", "Base64 her 3 baytı 4 karakterle yazar. Bu yüzden kodlanmış veri orijinalinden yaklaşık yüzde 33 daha büyüktür; 30 KB'lık bir resim yaklaşık 40 KB Base64 metne dönüşür."],
  ],
};

/* ------------------------- metin karşılaştırma ------------------------- */
const diff = {
  slug: "metin-karsilastirma", cat: "gelistirici", ctx: "gelistirici", crumb: "Metin karşılaştırma", app: "Metin Karşılaştırma",
  title: "Metin Karşılaştırma – İki Metin Arasındaki Farkı Bul",
  desc: "İki metni karşılaştırın, eklenen ve silinen satır, kelime ve karakterleri renkli görün. Yan yana veya birleşik görünüm, benzerlik oranı. Tarayıcıda, ücretsiz.",
  h1: "Metin karşılaştırma",
  lead: "Eski ve yeni metni yan yana yapıştır. Eklenenler yeşil, silinenler kırmızı; değişen satırın içinde hangi kelimenin değiştiği ayrıca işaretlenir.",
  scripts: ["/assets/js/conv/diff.js", "/assets/js/conv/page-diff.js"],
  tool: `          <div class="dv">
            <div class="dv-io dv-io--2">
              <div class="dv-pane"><div class="row"><label class="label" for="dA">Orijinal metin</label><label class="btn btn--ghost btn--sm">Dosya aç<input type="file" id="dFileA" accept=".txt,.md,.csv,.json,.html,.js,.css,.xml,.log,text/*" hidden></label></div><textarea class="textarea dv-ta" id="dA" spellcheck="false" placeholder="İlk metni buraya yapıştır…"></textarea></div>
              <div class="dv-pane"><div class="row"><label class="label" for="dB">Değiştirilmiş metin</label><label class="btn btn--ghost btn--sm">Dosya aç<input type="file" id="dFileB" accept=".txt,.md,.csv,.json,.html,.js,.css,.xml,.log,text/*" hidden></label></div><textarea class="textarea dv-ta" id="dB" spellcheck="false" placeholder="İkinci metni buraya yapıştır…"></textarea></div>
            </div>
            <div class="dv-bar">
              <div class="seg" role="group" aria-label="Karşılaştırma birimi"><button type="button" data-mode="line" aria-pressed="true">Satır</button><button type="button" data-mode="word" aria-pressed="false">Kelime</button><button type="button" data-mode="char" aria-pressed="false">Karakter</button></div>
              <div class="seg" role="group" aria-label="Görünüm" id="dViewBox"><button type="button" data-view="side" aria-pressed="true">Yan yana</button><button type="button" data-view="unified" aria-pressed="false">Birleşik</button></div>
              <span class="grow"></span>
              <button type="button" class="btn btn--ghost btn--sm" id="dSwap">⇄ Yer değiştir</button>
              <button type="button" class="btn btn--ghost btn--sm" id="dSample">Örnek</button>
              <button type="button" class="btn btn--ghost btn--sm" id="dClear">Temizle</button>
            </div>
            <div class="dv-opts">
              <label class="check"><input type="checkbox" id="dCase"> Büyük/küçük harfi yok say</label>
              <label class="check"><input type="checkbox" id="dSpace"> Boşluk farkını yok say</label>
              <label class="check"><input type="checkbox" id="dFold" checked> Aynı satırları katla</label>
            </div>
            <div class="row between"><div class="df-stat" id="dStat" aria-live="polite"></div><div class="df-legend"><span><i style="background:color-mix(in srgb,var(--danger) 35%,transparent)"></i>Silinen</span><span><i style="background:color-mix(in srgb,var(--accent) 38%,transparent)"></i>Eklenen</span><button type="button" class="btn btn--ghost btn--sm" id="dCopy">Farkı kopyala</button></div></div>
            <div class="df-out" id="dOut"></div>
            ${privacy("Metinler tarayıcında karşılaştırılır; sözleşme, kod ya da kişisel veri içerseler de hiçbir yere gönderilmez.")}
          </div>`,
  aside: devAside("metin-karsilastirma"),
  prose: `
          <h2>İki metin arasındaki fark nasıl bulunur?</h2>
          <ol>
            <li>Eski sürümü sol kutuya, yeni sürümü sağ kutuya yapıştır. İstersen "Dosya aç" düğmesiyle .txt, .csv, .json gibi bir metin dosyası seç.</li>
            <li>Farklar sen yazarken kendiliğinden hesaplanır. Üstteki sayaç kaç satırın eklendiğini, kaçının silindiğini ve iki metnin yüzde kaç benzediğini gösterir.</li>
            <li>Satır modunda değişen satırların içinde hangi kelimenin değiştiği ayrıca koyu renkle işaretlenir.</li>
            <li>"Farkı kopyala" sonucu <code>+</code> ve <code>-</code> işaretli düz metin olarak panoya alır; e-postaya ya da bir göreve yapıştırabilirsin.</li>
          </ol>

          <h2>Satır, kelime ve karakter modu</h2>
          <table>
            <thead><tr><th>Mod</th><th>Ne zaman kullanılır?</th></tr></thead>
            <tbody>
              <tr><td>Satır</td><td>Kod, yapılandırma dosyası, CSV, liste. Hangi satırın eklendiği ya da silindiği önemliyse.</td></tr>
              <tr><td>Kelime</td><td>Sözleşme, makale, ödev, çeviri. Paragraf içinde değişen kelimeleri görmek için.</td></tr>
              <tr><td>Karakter</td><td>Kısa metinler, ürün kodu, IBAN, şifre gibi tek karakterlik farkların önemli olduğu durumlar.</td></tr>
            </tbody>
          </table>
          <p>"Büyük/küçük harfi yok say" Türkçe kurallarıyla çalışır: "İSTANBUL" ile "istanbul" aynı sayılır. "Boşluk farkını yok say" satır başındaki girintileri ve kelimeler arasındaki fazla boşlukları önemsemez; kodu yeniden girintilediğinde gerçek değişiklikleri görmeni sağlar.</p>

          <h2>Nasıl çalışıyor?</h2>
          <p>Araç, <code>git diff</code> ve benzeri araçların da temel aldığı <b>Myers fark algoritmasını</b> kullanır. Bu algoritma iki metni en az sayıda ekleme ve silmeyle birbirine dönüştüren yolu bulur; böylece sonuç gereksiz yere uzun ve karışık olmaz. Önce baştaki ve sondaki ortak kısımlar ayrılır, sonra yalnız değişen bölge karşılaştırılır. 5.000 satırlık iki dosya birkaç milisaniyede karşılaştırılır. Uzun aynı bölümler katlanır, tıklayınca açılır.</p>
          <p>Benzerlik oranı, iki metinde ortak kalan birim sayısının toplam birim sayısına oranıdır. %100 metinlerin aynı olduğunu, %0 hiçbir ortak satır ya da kelime olmadığını gösterir.</p>

          <h2>Kullanım örnekleri</h2>
          <ul>
            <li>Sözleşmenin karşı taraftan gelen yeni sürümünde neyin değiştiğini görmek.</li>
            <li>Yapay zekâ ile düzeltilen bir metinde hangi cümlelerin yeniden yazıldığını kontrol etmek.</li>
            <li>İki Excel çıktısını (CSV) satır satır karşılaştırmak.</li>
            <li>Sunucudaki yapılandırma dosyası ile yereldeki arasında fark aramak.</li>
          </ul>
          <p>JSON dosyalarını karşılaştırırken önce iki tarafı <a href="/json-formatlayici/">JSON formatlayıcı</a>da aynı girinti ve sıralı anahtarlarla biçimlendirmek, sadece gerçek farkların görünmesini sağlar. Metnin uzunluğunu ölçmek için <a href="/kelime-sayaci/">kelime sayacı</a>nı da kullanabilirsin.</p>`,
  faq: [
    ["İki metin arasındaki fark nasıl bulunur?", "Orijinal metni sol kutuya, yeni metni sağ kutuya yapıştırın. Eklenen kısımlar yeşil, silinen kısımlar kırmızı işaretlenir; kaç satır veya kelimenin değiştiği ve benzerlik oranı üstte yazar."],
    ["Metin karşılaştırma aracı verilerimi kaydediyor mu?", "Hayır. Karşılaştırma tamamen tarayıcınızda yapılır. Metinler hiçbir sunucuya gönderilmez ve sayfa kapandığında silinir."],
    ["Kelime kelime karşılaştırma yapılabilir mi?", "Evet. Kelime modunu seçtiğinizde metinler kelime kelime karşılaştırılır ve paragraf içinde değişen kelimeler ayrı ayrı işaretlenir. Karakter modu tek harflik farkları da gösterir."],
  ],
};

/* ------------------------- renk ------------------------- */
const color = {
  slug: "renk-kodu-donusturucu", cat: "gelistirici", ctx: "gelistirici", crumb: "Renk kodu dönüştürücü", app: "Renk Kodu Dönüştürücü",
  title: "Renk Kodu Dönüştürücü – HEX, RGB, HSL, CMYK Çevirme",
  desc: "HEX RGB, RGB HEX, HSL ve CMYK renk kodu dönüştürücü. Renk seçici, ton skalası, WCAG kontrast oranı kontrolü ve resimden renk paleti çıkarma. Ücretsiz.",
  h1: "Renk kodu dönüştürücü",
  lead: "Herhangi bir renk kodunu yaz ya da seç: HEX, RGB, HSL, HSV ve CMYK karşılıkları anında güncellenir. Kontrastı ölç, resimden palet çıkar.",
  scripts: ["/assets/js/conv/color.js", "/assets/js/conv/page-color.js"],
  tool: `          <div class="dv">
            <div class="cl-top" id="cTop">
              <label class="cl-swatch" for="cPick"><i id="cSwatch"></i><input type="color" id="cPick" value="#9be564" aria-label="Renk seçici"><span>Renk seç</span></label>
              <div class="cl-rows">
                <div class="cl-row"><label for="c-hex">HEX</label><input class="input" id="c-hex" spellcheck="false" autocomplete="off"><button type="button" class="btn btn--ghost btn--sm" data-copy-fmt="hex">Kopyala</button></div>
                <div class="cl-row"><label for="c-rgb">RGB</label><input class="input" id="c-rgb" spellcheck="false" autocomplete="off"><button type="button" class="btn btn--ghost btn--sm" data-copy-fmt="rgb">Kopyala</button></div>
                <div class="cl-row"><label for="c-hsl">HSL</label><input class="input" id="c-hsl" spellcheck="false" autocomplete="off"><button type="button" class="btn btn--ghost btn--sm" data-copy-fmt="hsl">Kopyala</button></div>
                <div class="cl-row"><label for="c-hsv">HSV</label><input class="input" id="c-hsv" spellcheck="false" autocomplete="off"><button type="button" class="btn btn--ghost btn--sm" data-copy-fmt="hsv">Kopyala</button></div>
                <div class="cl-row"><label for="c-cmyk">CMYK</label><input class="input" id="c-cmyk" spellcheck="false" autocomplete="off"><button type="button" class="btn btn--ghost btn--sm" data-copy-fmt="cmyk">Kopyala</button></div>
                <p class="cv-note" id="cName" aria-live="polite"></p>
              </div>
            </div>
            <div><span class="label">Açıktan koyuya tonlar</span><div class="cl-shades" id="cShades" style="margin:8px 0 18px"></div></div>
          </div>
          <div class="hc-section" style="margin-top:26px;display:grid;gap:12px">
            <div class="row between"><h2 style="font-size:var(--fs-xl);margin:0">Kontrast kontrolü (WCAG)</h2><div class="row"><button type="button" class="btn btn--ghost btn--sm" id="kUse">Seçili rengi zemin yap</button><button type="button" class="btn btn--ghost btn--sm" id="kSwap" aria-label="Yazı ve zemin rengini değiştir">⇄</button></div></div>
            <div class="cl-contrast">
              <div class="dv">
                <div class="cl-pair">
                  <div class="field"><label for="kFg">Yazı rengi</label><div class="input-group"><input class="input" id="kFg" value="#15171C" spellcheck="false"><input type="color" id="kFgPick" value="#15171c" aria-label="Yazı rengi seçici"></div></div>
                  <div class="field"><label for="kBg">Zemin rengi</label><div class="input-group"><input class="input" id="kBg" value="#9BE564" spellcheck="false"><input type="color" id="kBgPick" value="#9be564" aria-label="Zemin rengi seçici"></div></div>
                </div>
                <div><span class="result-label">Kontrast oranı</span><div class="cl-ratio" id="kRatio" aria-live="polite"></div><p class="cv-note" id="kVerdict" style="margin-top:6px"></p></div>
                <div class="cl-badges" id="kBadges"></div>
              </div>
              <div class="cl-sample" id="kSample"><span class="big">Büyük başlık 24 px</span><p>Normal metin böyle görünür. Pijamalı hasta yağız şoföre çabucak güvendi; 0123456789.</p><p style="font-size:.8rem">Küçük not ve dipnot metni.</p></div>
            </div>
          </div>
          <div class="hc-section" style="margin-top:26px;display:grid;gap:12px">
            <h2 style="font-size:var(--fs-xl);margin:0">Resimden renk paleti çıkar</h2>
            <div class="dropzone dv-drop" id="pDrop" aria-label="Palet çıkarılacak görseli seç">${DROP_ICON}<strong>Görsel bırak ya da seç</strong><span class="muted">Logo, fotoğraf, ekran görüntüsü</span></div>
            <label class="check" for="pCount">Renk sayısı <select class="select" id="pCount" style="width:auto;min-height:40px"><option>4</option><option>5</option><option selected>6</option><option>8</option><option>10</option></select></label>
            <div id="pRes" hidden class="dv">
              <img id="pImg" alt="Palet çıkarılan görsel" class="dv-preview" style="max-height:180px" width="240" height="180">
              <div class="cl-pal" id="pPal"></div>
              <div class="row"><button type="button" class="btn btn--sm" id="pCopy">HEX listesini kopyala</button><button type="button" class="btn btn--ghost btn--sm" id="pCss">CSS değişkeni olarak kopyala</button></div>
            </div>
          </div>
          <div style="margin-top:18px">${privacy("Görsel tarayıcıda analiz edilir; sunucuya yüklenmez.")}</div>`,
  css: ["/assets/css/hesap-tools.css"],
  aside: devAside("renk-kodu-donusturucu"),
  prose: `
          <h2>HEX, RGB, HSL ve CMYK arasındaki fark</h2>
          <table>
            <thead><tr><th>Biçim</th><th>Örnek</th><th>Nerede kullanılır?</th></tr></thead>
            <tbody>
              <tr><td>HEX</td><td><code>#9BE564</code></td><td>Web, CSS, Figma, marka kılavuzları</td></tr>
              <tr><td>RGB</td><td><code>rgb(155, 229, 100)</code></td><td>Ekranlar, CSS, Photoshop, video</td></tr>
              <tr><td>HSL</td><td><code>hsl(94, 71%, 65%)</code></td><td>CSS'te ton ve açıklık ayarlamak</td></tr>
              <tr><td>HSV / HSB</td><td><code>hsv(94, 56%, 90%)</code></td><td>Photoshop, Illustrator renk seçicileri</td></tr>
              <tr><td>CMYK</td><td><code>cmyk(32%, 0%, 56%, 10%)</code></td><td>Matbaa, kartvizit, broşür baskısı</td></tr>
            </tbody>
          </table>
          <p><b>HEX</b> kodu aslında RGB'nin onaltılık yazımıdır: <code>#9BE564</code> içinde 9B = 155 kırmızı, E5 = 229 yeşil, 64 = 100 mavi demektir. Üç haneli kısa yazım (<code>#FFF</code>) her haneyi ikiler: #FFFFFF. Sekiz haneli HEX'te son iki hane saydamlıktır.</p>
          <p><b>HSL</b> rengi insanın düşündüğü gibi tarif eder: ton (0-360 derece renk çemberi), doygunluk ve açıklık. Bir butonun üzerine gelince değişen rengini üretmek için açıklığı %10 düşürmek, HEX'le uğraşmaktan çok daha kolaydır.</p>
          <p><b>CMYK</b> baskı içindir ve ekrandaki rengin matbaada birebir aynı çıkacağını garanti etmez. Dönüştürücü standart matematiksel çeviriyi yapar; kesin baskı rengi için matbaanın renk profiline (ör. FOGRA39) göre prova istemek gerekir.</p>

          <h2>Renk kodu nasıl çevrilir?</h2>
          <p>Kutulardan herhangi birine yaz; araç biçimi kendisi tanır. <code>#ff0000</code>, <code>ff0000</code>, <code>rgb(255,0,0)</code>, <code>255, 0, 0</code>, <code>hsl(0,100%,50%)</code>, <code>cmyk(0,100,100,0)</code> ve "kırmızı", "lacivert", "turkuaz" gibi Türkçe renk adları da kabul edilir. Sol taraftaki kareye dokunarak sistem renk seçicisini açabilirsin. Altındaki dokuz ton, aynı rengin açıktan koyuya skalasıdır; birine dokununca o ton seçilir.</p>

          <h2>WCAG kontrast oranı nedir?</h2>
          <p>Kontrast oranı yazı ile zemin arasındaki parlaklık farkıdır ve 1:1 (aynı renk) ile 21:1 (siyah-beyaz) arasında değişir. Web erişilebilirlik standardı WCAG 2.2'ye göre:</p>
          <ul>
            <li><b>AA:</b> normal metin için en az 4,5:1, büyük metin (24 px ya da 18,5 px kalın) için 3:1</li>
            <li><b>AAA:</b> normal metin için 7:1, büyük metin için 4,5:1</li>
            <li><b>Arayüz öğeleri</b> (buton kenarı, ikon, form çerçevesi) için 3:1</li>
          </ul>
          <p>Gri metin en sık düşülen tuzaktır: beyaz zeminde <code>#767676</code> AA sınırını tam geçer, <code>#777777</code> geçemez. Kontrast düşük olduğunda güneş altında telefon ekranında ve görme zorluğu yaşayan kullanıcılarda metin okunmaz hâle gelir.</p>

          <h2>Resimden renk paleti</h2>
          <p>Bir logo ya da fotoğraf yüklediğinde görsel küçültülüp piksel renkleri k-ortalamalar (k-means) yöntemiyle gruplanır ve en baskın 4-10 renk çıkarılır. Her rengin görseldeki payı yüzde olarak yazar. Paleti HEX listesi ya da CSS değişkenleri olarak kopyalayıp doğrudan projene yapıştırabilirsin. Renk kodunu bir bağlantı içinde taşıman gerekirse <a href="/url-encode-decode/">URL encode decode</a> aracı <code>#</code> işaretini <code>%23</code> olarak kodlar.</p>`,
  faq: [
    ["HEX kodu RGB'ye nasıl çevrilir?", "HEX kodundaki her iki hane bir rengi gösterir ve onaltılık sayıdan onluğa çevrilir. Örneğin #9BE564: 9B = 155, E5 = 229, 64 = 100, yani rgb(155, 229, 100). Araç bunu yazdığınız anda yapar."],
    ["WCAG kontrast oranı kaç olmalı?", "WCAG AA seviyesi için normal metinde en az 4,5:1, büyük metinde 3:1 kontrast gerekir. AAA seviyesi için normal metinde 7:1, büyük metinde 4,5:1 istenir."],
    ["Ekrandaki renk baskıda neden farklı çıkar?", "Ekran ışıkla (RGB), matbaa mürekkeple (CMYK) renk üretir. Bazı canlı RGB renklerin CMYK karşılığı yoktur. Kesin sonuç için matbaanın renk profiline göre prova baskı isteyin."],
    ["Resimden renk kodu nasıl bulunur?", "Görseli Resimden renk paleti çıkar alanına bırakın. Araç en baskın renkleri HEX kodlarıyla ve görseldeki paylarıyla listeler; bir renge dokununca tüm formatlardaki karşılığı gösterilir."],
  ],
};

/* ------------------------- lorem ipsum ------------------------- */
const lorem = {
  slug: "lorem-ipsum-olusturucu", cat: "gelistirici", ctx: "gelistirici", crumb: "Lorem ipsum oluşturucu", app: "Lorem Ipsum Oluşturucu",
  title: "Lorem Ipsum Oluşturucu – Latince ve Türkçe Dolgu Metin",
  desc: "Lorem ipsum oluşturucu: paragraf, cümle veya kelime sayısına göre klasik Latince ya da anlamlı Türkçe dolgu metin üretin. HTML etiketli çıktı, tek tıkla kopyala.",
  h1: "Lorem ipsum oluşturucu",
  lead: "Tasarım taslağı, web sitesi ya da sunum için dolgu metin. Klasik Latince lorem ipsum ya da Türkçe harf ve kelime uzunluğunu gösteren anlamlı cümleler.",
  scripts: ["/assets/js/conv/lorem.js", "/assets/js/conv/page-misc.js"],
  tool: `          <div class="dv" id="lorem">
            <div class="dv-bar">
              <div class="seg" role="group" aria-label="Dil"><button type="button" data-type="latin" aria-pressed="true">Latince (klasik)</button><button type="button" data-type="tr" aria-pressed="false">Türkçe dolgu metin</button></div>
              <div class="seg" role="group" aria-label="Birim"><button type="button" data-unit="p" aria-pressed="true">Paragraf</button><button type="button" data-unit="s" aria-pressed="false">Cümle</button><button type="button" data-unit="w" aria-pressed="false">Kelime</button></div>
            </div>
            <div class="dv-opts">
              <div class="row" role="group" aria-label="Adet"><button type="button" class="icon-btn" id="lMinus" aria-label="Azalt" style="width:44px;height:44px">−</button><label class="sr-only" for="lCount">Adet</label><input class="input" id="lCount" type="number" min="1" max="50" value="3" style="width:90px;text-align:center;font-family:var(--f-mono)"><button type="button" class="icon-btn" id="lPlus" aria-label="Artır" style="width:44px;height:44px">+</button></div>
              <label class="check" id="lClassicBox"><input type="checkbox" id="lClassic" checked> "Lorem ipsum dolor sit amet" ile başla</label>
              <label class="check"><input type="checkbox" id="lHtml"> HTML &lt;p&gt; etiketleri</label>
              <button type="button" class="btn btn--primary" id="lGen">Yeniden oluştur</button>
            </div>
            <label class="sr-only" for="lOut">Üretilen metin</label>
            <textarea class="textarea dv-ta dv-ta--wrap" id="lOut" readonly style="min-height:300px;font-family:var(--f-body);font-size:.95rem"></textarea>
            <div class="row between"><div class="dv-stats" id="lStats"></div><div class="row"><button type="button" class="btn btn--primary btn--sm" id="lCopy">Kopyala</button><button type="button" class="btn btn--sm" id="lDown">.txt indir</button></div></div>
          </div>`,
  aside: devAside("lorem-ipsum-olusturucu"),
  prose: `
          <h2>Lorem ipsum nedir?</h2>
          <p>Lorem ipsum, matbaacılıkta ve grafik tasarımda yüzyıllardır kullanılan anlamsız dolgu metindir. Kökeni Cicero'nun MÖ 45'te yazdığı <i>De finibus bonorum et malorum</i> (İyinin ve Kötünün Sınırları) adlı eserine dayanır; kelimeler kesilip karıştırıldığı için okunur bir anlam taşımaz. Amaç, tasarıma bakan kişinin içeriği okumaya dalmadan yalnız yazı tipine, satır aralığına ve sayfa düzenine odaklanmasıdır.</p>
          <p>Klasik başlangıç cümlesi şudur: <i>"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."</i> Seçenek işaretliyse üretilen metin bu cümleyle başlar; böylece okuyan herkes metnin dolgu olduğunu ilk bakışta anlar.</p>

          <h2>Türkçe dolgu metin neden gerekli?</h2>
          <p>Latince metin Türkçe bir tasarımı tam temsil etmez. Türkçede ortalama kelime daha uzundur, "ğ, ş, ı, İ, ç, ö, ü" harfleri sık geçer ve bazı yazı tiplerinde bu harfler eksik ya da bozuk görünür. Latince lorem ipsum ile hazırlanan bir menüde "Kampanyalarımız" gibi uzun bir kelime gelince taşma yaşanabilir. Türkçe dolgu metin seçeneği gündelik, nötr konulu gerçek cümlelerden oluşur:</p>
          <ul>
            <li>Yazı tipinde Türkçe karakterlerin düzgün görünüp görünmediğini test edersin.</li>
            <li>Gerçek kelime uzunluklarıyla satır kırılmalarını ve taşmaları erkenden fark edersin.</li>
            <li>Müşteriye gösterilen taslak daha doğal durur, "bu yazı neden Latince" sorusu gelmez.</li>
          </ul>
          <p>Cümleler bilinçli olarak sıradan seçildi (hava durumu, pazar yeri, toplantı notu gibi); yanlışlıkla canlı siteye kaçarsa kimseyi yanıltmaz ama yine de yayından önce dolgu metinleri aramak iyi bir alışkanlıktır.</p>

          <h2>Nasıl kullanılır?</h2>
          <ol>
            <li>Dili seç: Latince ya da Türkçe.</li>
            <li>Birimi seç: paragraf (en fazla 50), cümle (200) ya da kelime (2.000) ve adedi yaz.</li>
            <li>Web sayfasına doğrudan yapıştıracaksan "HTML &lt;p&gt; etiketleri" seçeneğini aç; her paragraf etiketli gelir.</li>
            <li>"Kopyala" ile panoya al ya da .txt olarak indir. Beğenmezsen "Yeniden oluştur" yeni bir karışım üretir.</li>
          </ol>

          <h2>Kaç kelime gerekir?</h2>
          <table>
            <thead><tr><th>Alan</th><th>Önerilen uzunluk</th></tr></thead>
            <tbody>
              <tr><td>Ürün kartı açıklaması</td><td>15-30 kelime</td></tr>
              <tr><td>Blog yazısı özeti</td><td>2-3 cümle</td></tr>
              <tr><td>Hakkımızda bölümü</td><td>2-3 paragraf</td></tr>
              <tr><td>Blog yazısı şablonu</td><td>6-10 paragraf (600-1.000 kelime)</td></tr>
              <tr><td>Meta açıklama denemesi</td><td>20-25 kelime (150 karakter)</td></tr>
            </tbody>
          </table>
          <p>Üretilen metnin kelime ve karakter sayısı kutunun altında yazar. Kendi metnini sosyal medya ya da meta açıklama sınırlarına göre ölçmek için <a href="/karakter-sayaci/">karakter sayacı</a>, okuma süresi için <a href="/kelime-sayaci/">kelime sayacı</a> aracını kullanabilirsin.</p>`,
  faq: [
    ["Lorem ipsum ne anlama gelir?", "Lorem ipsum anlamlı bir metin değildir. Cicero'nun MÖ 45 tarihli bir eserinden alınıp kesilmiş ve karıştırılmış Latince kelimelerden oluşur; tasarımda içerik yerine geçici olarak kullanılır."],
    ["Türkçe lorem ipsum var mı?", "Evet. Türkçe dolgu metin seçeneği, Türkçe karakterleri ve gerçek kelime uzunluklarını içeren nötr gündelik cümleler üretir. Yazı tipi ve satır taşması testleri için Latinceden daha gerçekçidir."],
    ["Lorem ipsum metni HTML olarak alınabilir mi?", "Evet. HTML p etiketleri seçeneğini açtığınızda her paragraf p etiketiyle gelir ve doğrudan web sayfasına yapıştırılabilir."],
  ],
};

/* ------------------------- URL ------------------------- */
const url = {
  slug: "url-encode-decode", cat: "gelistirici", ctx: "gelistirici", crumb: "URL encode decode", app: "URL Encode Decode",
  title: "URL Encode Decode – URL Kodlama ve Çözme (Türkçe)",
  desc: "URL encode ve decode aracı: Türkçe karakterleri ve boşlukları yüzde kodlamayla (%C3%A7, %20) kodlayın ya da çözün. Sorgu parametrelerini tek tek ayırır.",
  h1: "URL encode decode",
  lead: "Türkçe karakterli bir adresi URL'ye uygun hâle getir ya da %C5%9F gibi kodlarla dolu bir bağlantıyı okunur metne çevir. Sorgu parametreleri ayrı ayrı listelenir.",
  scripts: ["/assets/js/conv/page-misc.js"],
  tool: `          <div class="dv" id="urlTool">
            <div class="dv-bar">
              <div class="seg" role="group" aria-label="Yön"><button type="button" data-mode="enc" aria-pressed="true">Kodla (encode)</button><button type="button" data-mode="dec" aria-pressed="false">Çöz (decode)</button></div>
              <span class="grow"></span>
              <button type="button" class="btn btn--ghost btn--sm" id="uSample">Örnek</button>
              <button type="button" class="btn btn--ghost btn--sm" id="uClear">Temizle</button>
            </div>
            <div class="dv-opts">
              <label class="check" for="uScope">Kapsam <select class="select" id="uScope"><option value="comp">Parça / parametre (encodeURIComponent)</option><option value="full">Tam adres (encodeURI)</option></select></label>
              <label class="check"><input type="checkbox" id="uPlus"> Boşluk = + (form kodlaması)</label>
            </div>
            <div class="dv-io dv-io--2">
              <div class="dv-pane"><label class="label" for="uIn" id="uInLbl">Kodlanacak metin</label><textarea class="textarea dv-ta dv-ta--wrap" id="uIn" spellcheck="false" autocomplete="off" style="min-height:180px">çiğ köfte &amp; ayran</textarea></div>
              <div class="dv-pane"><div class="row"><label class="label" for="uOut" id="uOutLbl">URL kodlu</label><button type="button" class="btn btn--ghost btn--sm" id="uSwap">⇄ Ters çevir</button></div><textarea class="textarea dv-ta dv-ta--wrap" id="uOut" readonly spellcheck="false" style="min-height:180px"></textarea></div>
            </div>
            <div class="dv-msg" id="uMsg" hidden aria-live="polite"></div>
            <div class="row between"><span class="cv-note" id="uInfo"></span><button type="button" class="btn btn--primary btn--sm" id="uCopy">Sonucu kopyala</button></div>
            <div id="uParts" hidden><h3 style="font-size:var(--fs-md);margin:6px 0">Adresin parçaları</h3><dl class="cv-kv" id="uPartsBody"></dl><div id="uQuery"></div></div>
          </div>`,
  aside: devAside("url-encode-decode"),
  prose: `
          <h2>URL encode (yüzde kodlama) nedir?</h2>
          <p>İnternet adresleri yalnız sınırlı bir karakter kümesini — İngilizce harfler, rakamlar ve <code>- _ . ~</code> — doğrudan taşıyabilir. Boşluk, Türkçe harfler, <code>&amp;</code>, <code>?</code>, <code>#</code> gibi karakterler önce UTF-8 baytlarına çevrilir, sonra her bayt <code>%</code> işareti ve iki onaltılık rakamla yazılır. Buna <b>yüzde kodlama</b> (percent-encoding) denir.</p>
          <table>
            <thead><tr><th>Karakter</th><th>Kodlu hâli</th><th>Karakter</th><th>Kodlu hâli</th></tr></thead>
            <tbody>
              <tr><td>boşluk</td><td><code>%20</code> veya <code>+</code></td><td>ç</td><td><code>%C3%A7</code></td></tr>
              <tr><td>&amp;</td><td><code>%26</code></td><td>ğ</td><td><code>%C4%9F</code></td></tr>
              <tr><td>?</td><td><code>%3F</code></td><td>ı</td><td><code>%C4%B1</code></td></tr>
              <tr><td>#</td><td><code>%23</code></td><td>İ</td><td><code>%C4%B0</code></td></tr>
              <tr><td>/</td><td><code>%2F</code></td><td>ş</td><td><code>%C5%9F</code></td></tr>
              <tr><td>=</td><td><code>%3D</code></td><td>ü</td><td><code>%C3%BC</code></td></tr>
            </tbody>
          </table>
          <p>Türkçe harfler UTF-8'de iki bayt tuttuğu için iki <code>%</code> grubuyla yazılır. Tarayıcının adres çubuğu bunları okunur gösterir ama arka planda gönderilen adres her zaman kodludur.</p>

          <h2>encodeURIComponent mi encodeURI mi?</h2>
          <p><b>Parça / parametre</b> seçeneği (encodeURIComponent) <code>/ ? &amp; = #</code> dahil tüm özel karakterleri kodlar. Bir arama kelimesini, form değerini ya da yönlendirme adresini parametre olarak eklerken bunu kullan; aksi hâlde "çiğ köfte &amp; ayran" içindeki <code>&amp;</code> yeni bir parametre başlatır ve değer yarıda kesilir.</p>
          <p><b>Tam adres</b> seçeneği (encodeURI) adresin yapısını bozan karakterlere dokunmaz; yalnız boşluk ve Türkçe harf gibi geçersiz karakterleri kodlar. Elinde Türkçe karakterli eksiksiz bir adres varsa ve onu e-postaya ya da SMS'e güvenle koymak istiyorsan bunu seç.</p>
          <p><b>Boşluk = +</b> seçeneği HTML formlarının kullandığı <code>application/x-www-form-urlencoded</code> biçimine uyar. Çözerken bu seçenek açıksa <code>+</code> işaretleri boşluğa çevrilir.</p>

          <h2>URL nasıl çözülür (decode)?</h2>
          <p>"Çöz" yönünü seçip kodlu bağlantıyı yapıştır. Araç <code>%C5%9Fehir</code> gibi dizileri "şehir"e çevirir. Hatalı bir <code>%</code> dizisi varsa (ör. <code>%G1</code> ya da yarım kalmış <code>%C5</code>) kaçıncı karakterde olduğunu söyler. Yapıştırdığın metin tam bir adresse protokol, alan adı, yol ve çapa ayrı satırlarda; sorgu parametreleri ise anahtar-değer olarak tek tek ve çözülmüş hâliyle listelenir. Reklam bağlantılarındaki <code>utm_source</code> gibi takip parametrelerini görmek ve temiz bağlantı paylaşmak için de işe yarar.</p>
          <p>Base64URL ile kodlanmış token'lar için <a href="/base64-donusturucu/">Base64 dönüştürücü</a>yü, JSON gövdeli API yanıtları için <a href="/json-formatlayici/">JSON formatlayıcı</a>yı kullanabilirsin.</p>`,
  faq: [
    ["URL encode ne demek?", "URL encode, adreslerde kullanılamayan boşluk, Türkçe harf ve özel karakterleri yüzde işareti ve onaltılık kodla yazmaktır. Örneğin boşluk %20, ç harfi %C3%A7 olur."],
    ["URL'de boşluk %20 mi + mı olmalı?", "Adresin yol kısmında boşluk %20 yazılır. Form gönderimlerinde ve sorgu parametrelerinde + da boşluk anlamına gelir. Emin değilseniz %20 her yerde doğru çalışır."],
    ["Türkçe karakterli URL nasıl düzeltilir?", "Adresi Kodla yönünde, Tam adres kapsamıyla yapıştırın. Türkçe harfler ve boşluklar yüzde kodlarına çevrilir, adresin yapısı bozulmaz ve bağlantı her uygulamada çalışır."],
  ],
};

/* ------------------------- UUID ------------------------- */
const uuid = {
  slug: "uuid-olusturucu", cat: "gelistirici", ctx: "gelistirici", crumb: "UUID oluşturucu", app: "UUID Oluşturucu",
  title: "UUID Oluşturucu – v4 ve v7 GUID Üret (Toplu)",
  desc: "UUID ve GUID oluşturucu: kriptografik olarak rastgele UUID v4 veya zaman sıralı UUID v7 üretin, 1000 adede kadar toplu indirin. UUID doğrulama ve çözümleme.",
  h1: "UUID oluşturucu",
  lead: "Tek tıkla benzersiz kimlik. Rastgele UUID v4 ya da veritabanı indeksine dost, zamana göre sıralı UUID v7; büyük harf, tiresiz, süslü parantezli biçimler.",
  scripts: ["/assets/js/conv/uuid.js", "/assets/js/conv/page-misc.js"],
  tool: `          <div class="dv" id="uuidTool">
            <div class="result" style="display:grid;gap:10px"><span class="result-label">Yeni UUID</span><div class="cv-big" id="gOne" style="font-family:var(--f-mono);font-size:clamp(1rem,.7rem + 1.6vw,1.6rem);letter-spacing:0" aria-live="polite"></div><div class="row"><button type="button" class="btn btn--primary btn--sm" id="gCopyOne">Kopyala</button><button type="button" class="btn btn--sm" id="gGen">Yeni oluştur</button></div></div>
            <div class="dv-bar">
              <div class="seg" role="group" aria-label="Sürüm"><button type="button" data-ver="4" aria-pressed="true">UUID v4 (rastgele)</button><button type="button" data-ver="7" aria-pressed="false">UUID v7 (zaman sıralı)</button></div>
              <label class="check" for="gCount">Adet <input class="input" id="gCount" type="number" min="1" max="1000" value="5" style="width:96px;font-family:var(--f-mono)"></label>
            </div>
            <div class="dv-opts">
              <label class="check"><input type="checkbox" id="gUpper"> BÜYÜK HARF</label>
              <label class="check"><input type="checkbox" id="gNoDash"> Tiresiz</label>
              <label class="check"><input type="checkbox" id="gBraces"> {Süslü parantez}</label>
              <label class="check"><input type="checkbox" id="gQuotes"> "Tırnak", virgül (SQL/JSON listesi)</label>
            </div>
            <label class="sr-only" for="gOut">UUID listesi</label>
            <textarea class="textarea dv-ta" id="gOut" readonly spellcheck="false" style="min-height:200px"></textarea>
            <div class="row between"><span class="cv-note" id="gInfo"></span><div class="row"><button type="button" class="btn btn--sm" id="gCopy">Listeyi kopyala</button><button type="button" class="btn btn--sm" id="gDown">.txt indir</button></div></div>
            <div class="hc-section" style="display:grid;gap:10px;margin-top:10px">
              <h2 style="font-size:var(--fs-xl);margin:0">UUID doğrula ve çözümle</h2>
              <label class="sr-only" for="vIn">Doğrulanacak UUID</label>
              <input class="input" id="vIn" spellcheck="false" autocomplete="off" placeholder="Bir UUID yapıştır: sürüm, varyant ve zaman bilgisi" style="font-family:var(--f-mono)">
              <div id="vOut" aria-live="polite"></div>
            </div>
            ${privacy("UUID'ler tarayıcının kriptografik rastgele sayı üreteciyle (crypto) cihazında üretilir; hiçbir sunucu görmez ve kaydetmez.")}
          </div>`,
  aside: devAside("uuid-olusturucu"),
  prose: `
          <h2>UUID nedir?</h2>
          <p>UUID (Universally Unique Identifier), 128 bitlik ve <code>550e8400-e29b-41d4-a716-446655440000</code> biçiminde yazılan bir kimliktir: 32 onaltılık karakter, 8-4-4-4-12 düzeninde tirelerle ayrılır. Microsoft dünyasında aynı şeye <b>GUID</b> denir. Asıl özelliği, merkezi bir sayaç olmadan farklı bilgisayarlarda üretilen kimliklerin pratikte hiç çakışmamasıdır. Veritabanı kayıtları, dosya adları, sipariş numaraları, API istek kimlikleri ve dağıtık sistemlerde birincil anahtar olarak kullanılır.</p>
          <p>Kimliğin içindeki 13. karakter sürümü gösterir: <code>xxxxxxxx-xxxx-<b>4</b>xxx-…</code> bir v4, <code>…-<b>7</b>xxx-…</code> bir v7 UUID'dir. 17. karakter (8, 9, a veya b) standart RFC 9562 varyantını belirtir.</p>

          <h2>UUID v4 mü v7 mi?</h2>
          <table>
            <thead><tr><th></th><th>UUID v4</th><th>UUID v7</th></tr></thead>
            <tbody>
              <tr><td>İçerik</td><td>122 bit rastgele</td><td>48 bit Unix zaman damgası (ms) + 74 bit rastgele</td></tr>
              <tr><td>Sıralama</td><td>Rastgele dağılır</td><td>Oluşturulma zamanına göre sıralanır</td></tr>
              <tr><td>Veritabanı indeksi</td><td>B-tree indekste sayfa bölünmesine yol açar</td><td>Otomatik artan sayıya yakın performans</td></tr>
              <tr><td>Bilgi sızıntısı</td><td>Yok</td><td>Oluşturulma zamanı okunabilir</td></tr>
              <tr><td>Uygun kullanım</td><td>Token, dosya adı, genel amaç</td><td>Tablo birincil anahtarı, log, olay kaydı</td></tr>
            </tbody>
          </table>
          <p>2024'te yayımlanan RFC 9562 standardı v7'yi resmîleştirdi; PostgreSQL 18, birçok ORM ve programlama dili bunu doğrudan desteklemeye başladı. Yeni bir projede veritabanı anahtarı için v7, dışarıya verilen ve tahmin edilmemesi gereken kimlikler için v4 iyi bir varsayılandır.</p>

          <h2>İki UUID'nin çakışma ihtimali var mı?</h2>
          <p>Teorik olarak var, pratikte yok. v4'te 2<sup>122</sup> ≈ 5,3 × 10<sup>36</sup> olası değer vardır. Yüzde elli çakışma ihtimaline ulaşmak için yaklaşık 2,7 × 10<sup>18</sup> UUID üretmek gerekir; saniyede bir milyar UUID üretsen bile bu yaklaşık 85 yıl sürer. Bu güvence, rastgele sayıların gerçekten iyi bir kaynaktan gelmesine bağlıdır. Bu araç tarayıcının kriptografik üreteci <code>crypto.getRandomValues</code> / <code>crypto.randomUUID</code> ile çalışır; <code>Math.random</code> kullanmaz.</p>

          <h2>Biçim seçenekleri ve doğrulama</h2>
          <p>Bazı sistemler UUID'yi büyük harfle (SQL Server), bazıları tiresiz 32 karakter olarak ya da süslü parantez içinde (<code>{…}</code>, Windows kayıt defteri, .NET) bekler. "Tırnak, virgül" seçeneği listeyi doğrudan bir SQL <code>IN (…)</code> ifadesine ya da JSON dizisine yapıştırılabilir hâle getirir. En fazla 1.000 UUID'yi tek seferde üretip .txt olarak indirebilirsin.</p>
          <p>Doğrulama kutusuna bir UUID yapıştırırsan biçimi, sürümü ve varyantı kontrol edilir. v1 ve v7 UUID'lerde kimliğin içine gömülü oluşturulma tarihi de gösterilir. Rastgele parola gerekiyorsa <a href="/sifre-olusturucu/">şifre oluşturucu</a>, rastgele sayı için <a href="/rastgele-sayi-uretici/">rastgele sayı üretici</a> aracını kullanabilirsin.</p>`,
  faq: [
    ["UUID ile GUID arasında fark var mı?", "Hayır. GUID, Microsoft'un UUID için kullandığı addır. İkisi de 128 bitlik, 8-4-4-4-12 düzeninde yazılan aynı standarttaki kimliktir."],
    ["UUID v4 ve v7 farkı nedir?", "UUID v4 tamamen rastgeledir. UUID v7 ilk 48 bitinde milisaniye cinsinden zaman damgası taşır, bu yüzden oluşturulma sırasına göre sıralanır ve veritabanı indekslerinde daha hızlı çalışır."],
    ["Üretilen UUID'ler gerçekten benzersiz mi?", "Pratikte evet. UUID v4'te 5,3 × 10 üzeri 36 olası değer vardır ve araç tarayıcının kriptografik rastgele sayı üretecini kullanır; iki UUID'nin çakışma ihtimali yok denecek kadar azdır."],
  ],
};

/* ek bölümler ve açıklama düzeltmeleri */
diff.desc = "İki metni karşılaştırın; eklenen ve silinen satır, kelime ve karakterleri renkli görün. Yan yana veya birleşik görünüm, benzerlik oranı. Ücretsiz.";
lorem.desc = "Lorem ipsum oluşturucu: paragraf, cümle veya kelime sayısına göre Latince ya da anlamlı Türkçe dolgu metin üretin. HTML etiketli çıktı, tek tıkla kopyala.";
uuid.desc = "UUID ve GUID oluşturucu: kriptografik rastgele UUID v4 ya da zaman sıralı UUID v7 üretin, 1000 adede kadar toplu indirin. UUID doğrulama ve çözümleme.";
json.prose += `
          <h2>Dosyayla çalışmak</h2>
          <p>"Dosya aç" ile bilgisayarındaki bir .json dosyasını seçersen içerik okunur ve hemen biçimlendirilir. Birkaç megabaytlık dosyalar sorunsuz açılır; ağaç görünümü ise hız için ilk 4.000 öğeyi gösterir. Düzenlediğin sonucu "İndir" ile yeni bir dosya olarak kaydedebilirsin.</p>`;
b64.prose += `
          <h2>Komut satırında Base64</h2>
          <p>Aynı işlemi terminalde yapmak istersen Linux ve macOS'ta <code>echo -n "metin" | base64</code> kodlar, <code>base64 -d</code> çözer. Windows PowerShell'de <code>[Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes("metin"))</code> kullanılır. Sonuçlar bu araçla aynıdır.</p>`;
diff.prose += `
          <h2>Büyük metinler ve dosyalar</h2>
          <p>Kutulara on binlerce satır yapıştırabilirsin; araç değişen bölgeye odaklandığı için çoğu dosya bir saniyenin altında karşılaştırılır. Metinler çok farklıysa (ör. tamamen yeniden yazılmış iki belge) karşılaştırma blok hâlinde "silindi / eklendi" olarak gösterilir. Word ya da PDF belgesini karşılaştırmak için önce metnini kopyalayıp buraya yapıştırman yeterli; biçimlendirme (kalın, renk) karşılaştırılmaz, yalnız yazı karşılaştırılır. Satır sonu farkları (Windows CRLF ve Linux LF) otomatik olarak eşitlenir, bu yüzden yalnız satır sonu değişen dosyalar aynı görünür.</p>`;
lorem.prose += `
          <p>Latince metin üretilirken kelimeler klasik lorem ipsum sözlüğünden rastgele seçilir, cümle uzunlukları 6 ile 14 kelime arasında değişir ve ara sıra virgül eklenir. Böylece paragraflar gerçek bir metin gibi farklı uzunluklarda görünür.</p>`;
url.prose += `
          <h2>Sık yapılan hatalar</h2>
          <ul>
            <li><b>Çift kodlama:</b> Zaten kodlu bir adresi tekrar kodlarsan <code>%20</code>, <code>%2520</code>'ye dönüşür ve bağlantı bozulur. Çözüp kontrol et; çıktı hâlâ % dizileri içeriyorsa adres iki kez kodlanmıştır.</li>
            <li><b>Tam adresi bileşen olarak kodlamak:</b> <code>https://</code> içindeki iki nokta ve eğik çizgiler de kodlanır, adres çalışmaz. Tam adres için "Tam adres" kapsamını seç.</li>
            <li><b>Parametre değerini kodlamamak:</b> Değerin içindeki <code>&amp;</code>, <code>=</code> ya da <code>#</code> adresin yapısını değiştirir. Değerleri her zaman ayrı ayrı kodla.</li>
            <li><b>Türkçe alan adları:</b> "örnek.com" gibi alan adları yüzde kodlamayla değil, punycode ile (<code>xn--rnek-zoa.com</code>) yazılır; bu araç yalnız yol ve parametreleri kodlar.</li>
          </ul>`;
url.prose += `
          <p>Tüm kodlama ve çözme işlemi tarayıcında yapılır; yapıştırdığın bağlantılar, içindeki oturum anahtarları ya da kişisel bilgiler hiçbir sunucuya gönderilmez.</p>`;
uuid.prose += `
          <p>Üretilen kimlikler hiçbir yerde saklanmaz; sayfayı yenilediğinde liste yeniden oluşturulur. Aynı listeyi daha sonra kullanmak istiyorsan .txt olarak indir.</p>
          <p>Kodda üretmek istersen JavaScript'te <code>crypto.randomUUID()</code>, Python'da <code>uuid.uuid4()</code>, PostgreSQL'de <code>gen_random_uuid()</code> ve 18 sürümüyle gelen <code>uuidv7()</code> kullanılır.</p>`;

export default [qr, json, b64, diff, color, lorem, url, uuid];
