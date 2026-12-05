export default {
  cat: "metin",
  title: "Büyük Küçük Harf Çevirme – Türkçe İ/ı Uyumlu",
  description: "Metni BÜYÜK HARF, küçük harf, Cümle düzeni ya da Her Kelime Baş Harfi biçimine çevir. Türkçe İ, ı, Ş, Ğ harfleriyle doğru çalışır; tek tıkla kopyala.",
  ogTitle: "Büyük Küçük Harf Çevirme — Türkçe İ ve ı doğru",
  ogDescription: "istanbul → İSTANBUL. Büyük harf, küçük harf, başlık ve cümle düzeni, ters çevirme ve URL slug. Türkçe kurallarla.",
  appName: "Büyük Küçük Harf Çevirici",
  crumb: "Büyük küçük harf çevirme",
  h1: "Büyük küçük harf çevirme",
  lead: "Metni yapıştır, biçimi seç, sonucu kopyala. Türkçe kurallara göre çalışır: <b>i</b> büyüyünce <b>İ</b>, <b>I</b> küçülünce <b>ı</b> olur.",
  scripts: ["/buyuk-kucuk-harf-cevirme/harf.js", "/buyuk-kucuk-harf-cevirme/app.js"],
  style: `
  .cc-modes { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-bottom: 16px; }
  .cc-modes button { min-height: 48px; padding: 8px 10px; border-radius: var(--r-md); border: 1px solid var(--line-strong); background: var(--bg-sunk); color: var(--text-2); cursor: pointer; font: 600 var(--fs-sm)/1.15 var(--f-body); transition: border-color .15s, background .15s, color .15s; text-align: left; display: grid; gap: 3px; }
  .cc-modes button small { font: 500 10px/1 var(--f-mono); letter-spacing: .06em; text-transform: uppercase; color: var(--muted); }
  .cc-modes button:hover { border-color: var(--text-2); color: var(--text); }
  .cc-modes button[aria-pressed="true"] { border-color: var(--accent); background: var(--accent-soft); color: var(--text); box-shadow: inset 0 0 0 1px var(--accent); }
  @media (max-width: 640px) { .cc-modes { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  .cc-io { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  @media (max-width: 760px) { .cc-io { grid-template-columns: 1fr; } }
  .cc-io .textarea { min-height: 240px; line-height: 1.6; }
  .cc-out { background: var(--surface-2); }
  .cc-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px; min-height: 34px; }
  .cc-head label { font-size: var(--fs-sm); font-weight: 600; color: var(--text-2); }
  .cc-foot { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; margin-top: 14px; }
  .cc-count { font: 500 var(--fs-xs)/1 var(--f-mono); color: var(--muted); }
  .compare { display: grid; gap: 8px; font-size: var(--fs-sm); }
  .compare div { display: grid; grid-template-columns: 6.5rem 1fr; gap: 10px; align-items: baseline; }
  .compare span { font: 500 var(--fs-xs)/1.3 var(--f-mono); color: var(--muted); text-transform: uppercase; letter-spacing: .05em; }
  .compare b { font: 600 var(--fs-md)/1.3 var(--f-mono); overflow-wrap: anywhere; }
  .compare .bad { color: var(--danger); text-decoration: line-through; text-decoration-thickness: 1px; }
  .compare .good { color: var(--accent); }
  .tips { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; font-size: var(--fs-sm); color: var(--text-2); }
  .tips b { color: var(--text); }
  `,
  main: `
        <div class="panel">
          <div class="cc-modes" role="group" aria-label="Dönüşüm biçimi" id="modes">
            <button type="button" data-mode="upper" aria-pressed="true">BÜYÜK HARF<small>Tümü büyük</small></button>
            <button type="button" data-mode="lower" aria-pressed="false">küçük harf<small>Tümü küçük</small></button>
            <button type="button" data-mode="title" aria-pressed="false">Başlık Düzeni<small>Bağlaçlar küçük</small></button>
            <button type="button" data-mode="words" aria-pressed="false">Her Kelime Büyük<small>Baş harfler</small></button>
            <button type="button" data-mode="sentence" aria-pressed="false">Cümle düzeni<small>Cümle başı büyük</small></button>
            <button type="button" data-mode="invert" aria-pressed="false">tERS çEVİR<small>Harfleri değiştir</small></button>
            <button type="button" data-mode="alternate" aria-pressed="false">aLtErNe<small>Bir küçük bir büyük</small></button>
            <button type="button" data-mode="slug" aria-pressed="false">url-slug<small>Bağlantı için</small></button>
          </div>
          <p class="hint" id="modeHint" style="margin:-6px 0 12px;min-height:1.2em"></p>
          <div class="cc-io">
            <div>
              <div class="cc-head"><label for="inp">Metin</label><button type="button" class="btn btn--sm btn--ghost" id="clear">Temizle</button></div>
              <textarea id="inp" class="textarea" placeholder="Örn. istanbul'da ılık bir akşam" spellcheck="false" autocomplete="off"></textarea>
            </div>
            <div>
              <div class="cc-head"><label for="out">Sonuç</label><button type="button" class="btn btn--sm btn--primary" id="copy">Kopyala</button></div>
              <textarea id="out" class="textarea cc-out" readonly placeholder="Sonuç burada görünür"></textarea>
            </div>
          </div>
          <div class="cc-foot">
            <div class="seg" role="group" aria-label="Dil kuralı">
              <button type="button" data-lang="tr" aria-pressed="true">Türkçe kural</button>
              <button type="button" data-lang="en" aria-pressed="false">İngilizce kural</button>
            </div>
            <div class="row" style="gap:8px">
              <span class="cc-count" id="count">0 karakter</span>
              <button type="button" class="btn btn--sm btn--ghost" id="swap">Sonucu metne aktar</button>
              <button type="button" class="btn btn--sm btn--ghost" id="dl">.txt indir</button>
            </div>
          </div>
        </div>`,
  aside: `
        <div class="panel">
          <h2 class="panel-title">Neden Türkçe kural?</h2>
          <div class="compare">
            <div><span>Metin</span><b>istanbul ılık</b></div>
            <div><span>Sıradan araç</span><b class="bad">ISTANBUL ILIK</b></div>
            <div><span>Bu araç</span><b class="good">İSTANBUL ILIK</b></div>
          </div>
        </div>
        <div class="panel">
          <h2 class="panel-title">Hangisi ne zaman?</h2>
          <ul class="tips">
            <li><b>Cümle düzeni:</b> Caps Lock açık kalmış metni düzeltmek için.</li>
            <li><b>Başlık Düzeni:</b> Kitap, makale ve sunum başlıkları.</li>
            <li><b>Her Kelime Büyük:</b> İsim listeleri, adres ve etiketler.</li>
            <li><b>url-slug:</b> Blog yazısı ve ürün sayfası bağlantıları.</li>
          </ul>
        </div>`,
  prose: `
          <h2>Büyük küçük harf çevirme nasıl yapılır?</h2>
          <p>Metni soldaki kutuya yaz ya da yapıştır. Üstteki biçimlerden birini seçtiğinde sonuç sağda hemen belirir. <b>Kopyala</b> düğmesi sonucu panoya alır. Aynı metne birden fazla dönüşüm uygulamak istersen <b>Sonucu metne aktar</b> düğmesini kullan. Telefonda kutular alt alta dizilir.</p>

          <h2>Türkçede İ ve ı sorunu</h2>
          <p>Türkçede iki ayrı i harfi vardır: noktalı <b>i/İ</b> ve noktasız <b>ı/I</b>. İngilizcede ise yalnızca i/I çifti bulunur. Programların çoğu İngilizce kuralı kullandığı için "istanbul" kelimesini "ISTANBUL" yapar. Bu yazım Türkçede yanlıştır, doğrusu "İSTANBUL"dur. Ters yönde de aynı hata olur: "IŞIK" kelimesi küçültülünce "işik" çıkar, doğrusu "ışık"tır.</p>
          <p>Bu araç tüm dönüşümleri Türkçe dil kuralıyla yapar. Ş, Ğ, Ç, Ö, Ü harfleri zaten sorun çıkarmaz; asıl fark i harfindedir. İngilizce bir metni çeviriyorsan alttaki <b>İngilizce kural</b> düğmesine bas. Böylece "this is it" metni "THİS İS İT" değil, "THIS IS IT" olur.</p>
          <table>
            <tr><th>Harf</th><th>Büyüğü (Türkçe)</th><th>Küçüğü (Türkçe)</th></tr>
            <tr><td>i</td><td>İ</td><td>i</td></tr>
            <tr><td>ı</td><td>I</td><td>ı</td></tr>
            <tr><td>I</td><td>I</td><td>ı</td></tr>
            <tr><td>İ</td><td>İ</td><td>i</td></tr>
          </table>

          <h2>Dönüşüm biçimleri</h2>
          <ul>
            <li><b>BÜYÜK HARF:</b> Tüm harfleri büyütür. Tabela, afiş ve form alanları için.</li>
            <li><b>küçük harf:</b> Tüm harfleri küçültür. E-posta adresi ve etiketlerde işe yarar.</li>
            <li><b>Başlık Düzeni:</b> Her kelimenin ilk harfini büyütür. "ve, ile, veya, de, da, ki, mi" gibi bağlaçları cümle başında değilse küçük bırakır: "Suç ve Ceza".</li>
            <li><b>Her Kelime Büyük:</b> İstisnasız her kelimenin baş harfini büyütür.</li>
            <li><b>Cümle düzeni:</b> Metni küçültür, sonra her cümlenin ve satırın ilk harfini büyütür. Özel isimler küçük kalacağı için sonucu bir kez gözden geçir.</li>
            <li><b>tERS çEVİR:</b> Büyük harfleri küçük, küçükleri büyük yapar. Yanlışlıkla Caps Lock açıkken yazdığın metni kurtarır.</li>
            <li><b>aLtErNe:</b> Harfleri sırayla küçük ve büyük yazar. Sosyal medyada alaycı bir ton için kullanılır.</li>
            <li><b>url-slug:</b> Türkçe karakterleri sadeleştirir, boşlukları tireye çevirir: "Çok Güzel Şişli" → <code>cok-guzel-sisli</code>.</li>
          </ul>

          <h2>Kesme işaretli kelimeler</h2>
          <p>Başlık düzeninde "ANKARA'DA" kelimesi "Ankara'Da" olmaz, "Ankara'da" olur. Kesme işaretinden sonraki ek küçük kalır, tireyle ayrılan kelimelerin ise ikisi de büyür. Tüm işlem tarayıcında yapılır; metin hiçbir sunucuya gönderilmez.</p>
          <p>Metnin uzunluğunu da ölçmek istersen <a href="/kelime-sayaci/">kelime sayacı</a> ya da <a href="/karakter-sayaci/">karakter sayacı</a> işini görür.</p>
          <h2>Programlarda neden yanlış çıkıyor?</h2>
          <p>Birçok program, form ve eski sistem büyük harfe çevirirken İngilizce kuralı uygular. Kod yazarken de aynı tuzak var: JavaScript'te <code>toUpperCase()</code>, Python'da <code>upper()</code> varsayılan olarak "i" harfini "I" yapar. Doğru sonuç için <code>toLocaleUpperCase('tr-TR')</code> gibi dile duyarlı işlevler gerekir. Bu araç arka planda tam olarak bunu yapar. Uzun bir metni elle düzeltmekle uğraşma; buraya yapıştır, dönüştür, geri kopyala. Excel'de bir sütunu düzeltmek istiyorsan sütunu kopyalayıp yapıştırman yeterli, satır sonları korunur ve sonuç aynı sırayla geri yapıştırılabilir. Binlerce satırlık metinlerde bile dönüşüm bir saniyeden kısa sürer.</p>
          <h2>Özel isimlere dikkat</h2>
          <p>Cümle düzeni metni önce tamamen küçültür. Bu yüzden "İzmir", "Ahmet" ya da "Türkiye" gibi özel isimler de küçük harfle başlar. Dönüşümden sonra özel isimleri gözden geçir ya da metnin yalnız ilgili kısmını dönüştür. Başlık Düzeni bu sorunu yaşatmaz, çünkü her kelimenin ilk harfini zaten büyütür. Kısaltmalar (TBMM, YKS, KDV) ise küçük harf ve cümle düzeninde küçülür; bunları da elle düzeltmen gerekir.</p>`,
  faq: [
    ["Türkçe İ ve ı harfleri doğru çevriliyor mu?", "Evet; \"i\" → \"İ\", \"ı\" → \"I\" olarak Türkçe kurallara göre çevrilir. Küçültürken de \"I\" → \"ı\", \"İ\" → \"i\" olur."],
    ["Hangi dönüşümler var?", "BÜYÜK HARF, küçük harf, Başlık Düzeni, Her Kelime Büyük, Cümle düzeni, tERS çevirme, aLtErNe ve URL slug dönüşümleri vardır."],
    ["Çevrilen metni nasıl kopyalarım?", "\"Kopyala\" düğmesine bas; metin panoya alınır. İstersen .txt dosyası olarak da indirebilirsin."],
    ["İngilizce metin için kullanabilir miyim?", "Evet. Alttaki \"İngilizce kural\" düğmesini seçersen i harfi I olarak büyür; böylece İngilizce metinlerde noktalı İ oluşmaz."]
  ]
};
