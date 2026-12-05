export default {
  cat: "metin",
  title: "Karakter Sayacı – Boşluklu ve Boşluksuz Sayma",
  description: "Metindeki karakter sayısını boşluklu ve boşluksuz say. X (Twitter), Instagram, meta açıklama ve SMS karakter sınırlarını tek ekranda kontrol et.",
  ogTitle: "Karakter Sayacı — X, Instagram, SEO ve SMS sınırları",
  ogDescription: "Boşluklu/boşluksuz karakter, platform sınırları ve Türkçe karakterli SMS hesabı tek ekranda.",
  appName: "Online Karakter Sayacı",
  crumb: "Karakter sayacı",
  h1: "Karakter sayacı",
  lead: "Boşluklu ve boşluksuz karakter sayısını anında gör. Altındaki kartlar metnin X, Instagram, YouTube, Google ve SMS sınırlarına sığıp sığmadığını gösterir.",
  viewportExtra: "interactive-widget=resizes-content",
  scripts: ["/kelime-sayaci/sayac.js", "/karakter-sayaci/app.js"],
  style: `
  .wc-bar { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 12px; }

  .count-peek { position: sticky; bottom: 10px; z-index: 5; width: fit-content; max-width: calc(100% - 20px); margin: -42px 10px 12px auto; padding: 8px 12px; border-radius: 999px; background: var(--text); color: var(--bg); font: 600 var(--fs-xs)/1 var(--f-mono); box-shadow: 0 6px 18px -6px rgba(0,0,0,.45); pointer-events: none; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .count-peek.is-over { background: var(--danger); color: #fff; }
  @media (min-width: 761px) { .count-peek { display: none; } }
  .lim { cursor: pointer; }
  .lim[aria-pressed="true"] { border-color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); }
  .wc-text { min-height: 200px; font-size: 1.02rem; line-height: 1.7; }
  .strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: var(--line); border: 1px solid var(--line); border-radius: var(--r-lg); overflow: hidden; margin-top: 16px; }
  .strip > div { background: var(--bg-sunk); padding: 14px 16px 12px; min-width: 0; }
  .strip b { display: block; font: 700 clamp(1.35rem, 1.1rem + 1vw, 1.9rem)/1.05 var(--f-display); letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
  .strip span { font: 500 var(--fs-xs)/1.3 var(--f-mono); text-transform: uppercase; letter-spacing: .06em; color: var(--muted); }
  .strip .is-main b { color: var(--accent); }
  @media (max-width: 560px) { .strip { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  .limits { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr)); gap: 10px; margin-top: 18px; }
  .lim { border: 1px solid var(--line); border-radius: var(--r-md); padding: 12px 14px; background: var(--surface); display: grid; gap: 8px; }
  .lim-top { display: flex; justify-content: space-between; gap: 8px; align-items: baseline; }
  .lim-top b { font: 600 var(--fs-sm)/1.25 var(--f-display); }
  .lim-top small { font: 500 var(--fs-xs)/1 var(--f-mono); color: var(--muted); white-space: nowrap; }
  .lim-bar { height: 6px; border-radius: 99px; background: var(--surface-2); overflow: hidden; }
  .lim-bar i { display: block; height: 100%; width: var(--p, 0%); background: var(--accent); border-radius: inherit; transition: width .25s var(--ease), background .2s; }
  .lim-num { font: 500 var(--fs-xs)/1.2 var(--f-mono); color: var(--muted); display: flex; justify-content: space-between; gap: 6px; }
  .lim[data-state="near"] .lim-bar i { background: var(--amber); }
  .lim[data-state="over"] { border-color: color-mix(in srgb, var(--danger) 55%, transparent); }
  .lim[data-state="over"] .lim-bar i { background: var(--danger); }
  .lim[data-state="over"] .lim-num em { color: var(--danger); }
  .lim-num em { font-style: normal; color: var(--text-2); }
  .sms { margin-top: 18px; border: 1px solid var(--line); border-radius: var(--r-lg); padding: 16px; background: var(--bg-sunk); display: grid; gap: 12px; }
  .sms-head { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
  .sms-head h2 { font-size: var(--fs-lg); margin: 0; }
  .sms-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
  .sms-grid div { min-width: 0; }
  .sms-grid b { display: block; font: 700 var(--fs-xl)/1.1 var(--f-display); font-variant-numeric: tabular-nums; }
  .sms-grid span { font: 500 var(--fs-xs)/1.2 var(--f-mono); color: var(--muted); text-transform: uppercase; letter-spacing: .05em; }
  @media (max-width: 560px) { .sms-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  .sms-note { font-size: var(--fs-sm); color: var(--text-2); margin: 0; }
  .sms-note code { font-family: var(--f-mono); background: var(--surface-2); padding: 1px 6px; border-radius: 4px; }
  .dl { display: grid; margin: 0; }
  .dl div { display: flex; justify-content: space-between; gap: 12px; padding: 9px 0; border-bottom: 1px solid var(--line); font-size: var(--fs-sm); }
  .dl div:last-child { border-bottom: 0; }
  .dl dt { color: var(--muted); }
  .dl dd { margin: 0; font: 600 var(--fs-sm)/1.3 var(--f-mono); }
  `,
  main: `
        <div class="panel">
          <div class="wc-bar">
            <label for="txt" class="panel-title" style="margin:0">Metnin</label>
            <div class="row" style="gap:6px">
              <button type="button" class="btn btn--sm btn--ghost" id="copy">Kopyala</button>
              <button type="button" class="btn btn--sm btn--ghost" id="clear">Temizle</button>
            </div>
          </div>
          <textarea id="txt" class="textarea wc-text" placeholder="Tweet, biyografi, meta açıklama ya da SMS metnini buraya yaz…" spellcheck="true" autocomplete="off"></textarea>
          <div class="count-peek" id="peek" aria-hidden="true">0 / 280 · X</div>
          <div class="strip">
            <div class="is-main"><b id="s-chars">0</b><span>Karakter</span></div>
            <div><b id="s-nospace">0</b><span>Boşluksuz</span></div>
            <div><b id="s-words">0</b><span>Kelime</span></div>
            <div><b id="s-lines">0</b><span>Satır</span></div>
          </div>
          <p class="hint" style="margin:14px 0 0">Bir karta dokun: mobilde yazarken o sınır ekranın altında görünür.</p>
          <div class="limits" id="limits" style="margin-top:8px"></div>
          <div class="sms" id="sms">
            <div class="sms-head">
              <h2>SMS hesabı</h2>
              <button type="button" class="btn btn--sm" id="smsFix" hidden>Türkçe harfleri sadeleştir</button>
            </div>
            <div class="sms-grid">
              <div><b id="sms-parts">0</b><span>SMS adedi</span></div>
              <div><b id="sms-len">0</b><span>Karakter</span></div>
              <div><b id="sms-left">160</b><span>Bu SMS'te kalan</span></div>
              <div><b id="sms-enc">GSM</b><span>Kodlama</span></div>
            </div>
            <p class="sms-note" id="smsNote">Standart SMS 160 karakterdir. ş, ğ, ı, İ gibi bir harf girdiği anda sınır 70 karaktere düşer.</p>
          </div>
        </div>`,
  aside: `
        <div class="panel">
          <h2 class="panel-title">Karakter dağılımı</h2>
          <dl class="dl">
            <div><dt>Harf</dt><dd id="d-letters">0</dd></div>
            <div><dt>Türkçe harf (ç ğ ı ö ş ü)</dt><dd id="d-tr">0</dd></div>
            <div><dt>Rakam</dt><dd id="d-digits">0</dd></div>
            <div><dt>Boşluk</dt><dd id="d-spaces">0</dd></div>
            <div><dt>Noktalama ve sembol</dt><dd id="d-punct">0</dd></div>
            <div><dt>Emoji</dt><dd id="d-emoji">0</dd></div>
            <div><dt>Cümle</dt><dd id="d-sent">0</dd></div>
          </dl>
        </div>
        <div class="panel">
          <h2 class="panel-title">Kendi sınırın</h2>
          <div class="field">
            <label for="custom">Karakter sınırı</label>
            <input id="custom" class="input" type="number" min="1" inputmode="numeric" placeholder="Örn. 250">
            <span class="hint">Form alanı, başvuru metni ya da ilan sınırı için.</span>
          </div>
        </div>`,
  prose: `
          <h2>Karakter sayacı ne işe yarar?</h2>
          <p>Birçok platform metni kelimeyle değil karakterle sınırlar. Tweet 280 karakteri, Instagram biyografisi 150 karakteri geçemez. Google arama sonucunda meta açıklamanın 155 karakterden sonrası kesilir. Bu araç yazdığın metni bütün bu sınırlarla aynı anda karşılaştırır. Hangi platforma sığdığını, hangisinde kaç karakter taştığını tek bakışta görürsün.</p>

          <h2>Boşluklu ve boşluksuz karakter farkı</h2>
          <p><b>Boşluklu</b> sayım, metindeki her şeyi sayar: harfler, rakamlar, noktalama, boşluklar ve satır sonları. Sosyal medya sınırları hep bu sayıya göre çalışır. <b>Boşluksuz</b> sayım ise yalnızca görünen karakterleri sayar. Bazı yarışma, burs ve çeviri işlerinde sınır boşluksuz karakterle verilir. Hangisinin istendiğini şartnameden kontrol et.</p>
          <p>Emoji ve birleşik karakterler, ekranda nasıl görünüyorsa öyle sayılır. Örneğin aile emojisi teknik olarak birkaç parçadan oluşur ama burada tek karakterdir. X bu konuda farklı davranır: emojiyi 2 karakter, her bağlantıyı da uzunluğundan bağımsız olarak 23 karakter sayar. X kartı bu kuralı uygular.</p>

          <h2>Platformlara göre karakter sınırları</h2>
          <table>
            <tr><th>Alan</th><th>Sınır</th><th>Not</th></tr>
            <tr><td>X (Twitter) gönderisi</td><td>280</td><td>Ücretsiz hesap; link 23, emoji 2 sayılır</td></tr>
            <tr><td>Threads gönderisi</td><td>500</td><td></td></tr>
            <tr><td>Instagram biyografi</td><td>150</td><td>Profil açıklaması</td></tr>
            <tr><td>Instagram açıklama</td><td>2.200</td><td>Akışta ilk ~125 karakter görünür</td></tr>
            <tr><td>YouTube başlık</td><td>100</td><td>Aramada ~60-70 karakter görünür</td></tr>
            <tr><td>YouTube açıklama</td><td>5.000</td><td></td></tr>
            <tr><td>Meta başlık (title)</td><td>~60</td><td>Google piksel genişliğine göre keser</td></tr>
            <tr><td>Meta açıklama</td><td>~155</td><td>Mobilde daha kısa görünebilir</td></tr>
            <tr><td>SMS</td><td>160 / 70</td><td>Türkçe harf varsa 70</td></tr>
          </table>
          <p>Platformlar sınırlarını zaman zaman değiştirir. Örneğin ücretli X hesapları çok daha uzun gönderi yazabilir. Tablodaki değerler ücretsiz ve standart hesaplar içindir.</p>

          <h2>SMS'te Türkçe karakter neden sorun?</h2>
          <p>SMS'ler varsayılan olarak GSM-7 adlı dar bir karakter tablosuyla gönderilir. Bu tabloda <b>ö, ü</b> ve büyük <b>Ç</b> var ama <b>ş, ğ, ı, İ, ç</b> yok. Mesaja bunlardan tek bir harf girerse telefon tüm mesajı Unicode'a çevirir ve tek SMS'in sınırı 160'tan 70 karaktere düşer. Birden çok parçaya bölünen mesajlarda her parça 153 (GSM) ya da 67 (Unicode) karakter taşır. Toplu SMS gönderiyorsan bu fark faturayı ikiye katlayabilir. <b>Türkçe harfleri sadeleştir</b> düğmesi ş→s, ğ→g, ı→i dönüşümünü yapıp mesajı tekrar 160 karaktere sığdırır. Bazı operatörler Türkçe karakter tablosu desteğiyle 155 karakter de kullanabilir; sonuç operatöre ve telefona göre değişir.</p>

          <h2>İlgili araçlar</h2>
          <p>Uzun metinlerde kelime, cümle ve okuma süresi için <a href="/kelime-sayaci/">kelime sayacı</a> daha ayrıntılı rapor verir. Başlıkları düzeltmek için <a href="/buyuk-kucuk-harf-cevirme/">büyük küçük harf çevirme</a> aracını kullanabilirsin.</p>
          <h2>Karakter sınırına sığdırmak için ipuçları</h2>
          <p>Metin sınırı aşıyorsa önce dolgu sözcüklerini ayıkla: "bu konuda", "aslında", "gerçekten" gibi ifadeler çoğu zaman anlamı bozmadan silinebilir. Rakamla yazmak da yer kazandırır: "on beş" yerine "15". Uzun bağlantılar yerine kısa link kullan; X her linki zaten 23 karakter sayar ama SMS ve biyografide tam uzunluk sayılır. Meta açıklamada en önemli bilgiyi ilk 120 karaktere koy, çünkü mobil arama sonuçlarında metin daha erken kesilebilir.</p>
          <h2>Mobilde sınırı takip etmek</h2>
          <p>Telefonda yazarken hangi sınırı izlemek istiyorsan o karta dokun. Kutunun altındaki rozet seçtiğin platformu gösterir: örneğin "111 / 280 · X". Sınırı aşınca rozet kırmızıya döner, klavyeyi kapatmadan ne kadar kısaltman gerektiğini görürsün. Seçimin bu cihazda hatırlanır; bir sonraki gelişinde aynı platformla başlarsın.</p>`,
  faq: [
    ["Boşluklu ve boşluksuz karakter farkı nedir?", "Boşluklu sayımda boşluklar ve satır sonları da karakterdir. Boşluksuz sayım yalnızca harf, rakam ve işaretleri sayar."],
    ["X (Twitter) karakter sınırı kaç?", "Ücretsiz hesaplarda gönderi sınırı 280 karakterdir. X her bağlantıyı 23 karakter, emojileri ise 2 karakter sayar."],
    ["Meta açıklama kaç karakter olmalı?", "Google arama sonuçlarında kesilmemesi için yaklaşık 150–160 karakter önerilir. Mobilde daha kısa görünebileceği için önemli bilgiyi başa yaz."],
    ["Türkçe karakterli SMS kaç karakter?", "ş, ğ, ı, İ veya ç içeren SMS Unicode olarak gönderilir ve tek mesaj 70 karakterdir. Türkçe harf yoksa sınır 160 karakterdir."],
    ["Instagram biyografi kaç karakter?", "Instagram profil biyografisi en fazla 150 karakterdir. Gönderi açıklamaları ise 2.200 karaktere kadar yazılabilir."]
  ]
};
