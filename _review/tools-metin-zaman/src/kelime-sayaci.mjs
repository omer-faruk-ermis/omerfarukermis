export default {
  cat: "metin",
  title: "Kelime Sayacı – Online Kelime ve Cümle Sayma",
  description: "Metnini yapıştır; kelime, karakter, cümle, paragraf sayısını ve tahmini okuma süresini anında gör. Ödev, makale ve SEO yazıların için ideal.",
  ogTitle: "Kelime Sayacı — Türkçe uyumlu online kelime sayma",
  ogDescription: "Kelime, karakter, cümle, paragraf, okuma süresi ve anahtar kelime yoğunluğu. Metin tarayıcıdan çıkmaz.",
  appName: "Online Kelime Sayacı",
  crumb: "Kelime sayacı",
  h1: "Kelime sayacı",
  lead: "Metni yapıştır; kelime, karakter, cümle ve paragraf sayısı yazdıkça güncellenir. Okuma süresi ve en sık geçen kelimeler de burada. Metin cihazından çıkmaz.",
  viewportExtra: "interactive-widget=resizes-content",
  scripts: ["/kelime-sayaci/sayac.js", "/kelime-sayaci/app.js"],
  style: `
  .wc-bar { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 12px; }
  .wc-actions { gap: 6px; }

  .count-peek { position: sticky; bottom: 10px; z-index: 5; width: fit-content; max-width: calc(100% - 20px); margin: -42px 10px 12px auto; padding: 8px 12px; border-radius: 999px; background: var(--text); color: var(--bg); font: 600 var(--fs-xs)/1 var(--f-mono); box-shadow: 0 6px 18px -6px rgba(0,0,0,.45); pointer-events: none; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .count-peek.is-over { background: var(--danger); color: #fff; }
  @media (min-width: 761px) { .count-peek { display: none; } }
  .wc-text { min-height: 280px; font-size: 1.02rem; line-height: 1.7; }
  .strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: var(--line); border: 1px solid var(--line); border-radius: var(--r-lg); overflow: hidden; margin-top: 16px; }
  .strip > div { background: var(--bg-sunk); padding: 14px 16px 12px; min-width: 0; }
  .strip b { display: block; font: 700 clamp(1.35rem, 1.1rem + 1vw, 1.9rem)/1.05 var(--f-display); letter-spacing: -0.02em; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .strip span { font: 500 var(--fs-xs)/1.3 var(--f-mono); text-transform: uppercase; letter-spacing: .06em; color: var(--muted); }
  .strip .is-main b { color: var(--accent); }
  @media (max-width: 560px) { .strip { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  .kw-head { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; margin: 22px 0 10px; }
  .kw-head h2 { font-size: var(--fs-lg); margin: 0; }
  .kw { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
  .kw li { display: grid; grid-template-columns: minmax(0, 9rem) 1fr auto; gap: 12px; align-items: center; font-size: var(--fs-sm); }
  .kw .w { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .kw .bar { height: 8px; border-radius: 99px; background: var(--surface-2); overflow: hidden; }
  .kw .bar i { display: block; height: 100%; width: var(--p); background: var(--accent); border-radius: inherit; transition: width .3s var(--ease); }
  .kw .n { font: 500 var(--fs-xs)/1 var(--f-mono); color: var(--muted); min-width: 6.5em; text-align: right; }
  .kw-empty { font-size: var(--fs-sm); color: var(--muted); }
  .dl { display: grid; gap: 0; margin: 0; }
  .dl div { display: flex; justify-content: space-between; gap: 12px; padding: 9px 0; border-bottom: 1px solid var(--line); font-size: var(--fs-sm); }
  .dl div:last-child { border-bottom: 0; }
  .dl dt { color: var(--muted); }
  .dl dd { margin: 0; font: 600 var(--fs-sm)/1.3 var(--f-mono); text-align: right; min-width: 0; overflow-wrap: anywhere; }
  .goal-row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }
  .chip { min-height: 36px; padding: 6px 12px; border-radius: 999px; border: 1px solid var(--line-strong); background: transparent; font: 600 var(--fs-xs)/1 var(--f-mono); cursor: pointer; color: var(--text-2); }
  .chip:hover, .chip[aria-pressed="true"] { border-color: var(--accent); color: var(--accent); }
  .goal-meta { display: flex; justify-content: space-between; font: 500 var(--fs-xs)/1.4 var(--f-mono); color: var(--muted); margin-top: 8px; }
  .progress.is-done > i { background: var(--amber); }
  `,
  main: `
        <div class="panel">
          <div class="wc-bar">
            <label for="txt" class="panel-title" style="margin:0">Metnin</label>
            <div class="row wc-actions">
              <button type="button" class="btn btn--sm btn--ghost" id="sample">Örnek metin</button>
              <button type="button" class="btn btn--sm btn--ghost" id="open">Dosya aç</button>
              <button type="button" class="btn btn--sm btn--ghost" id="copy">Kopyala</button>
              <button type="button" class="btn btn--sm btn--ghost" id="clear">Temizle</button>
            </div>
          </div>
          <textarea id="txt" class="textarea wc-text" placeholder="Metnini buraya yaz ya da yapıştır (Ctrl+V)…" spellcheck="true" autocomplete="off"></textarea>
          <div class="count-peek" id="peek" aria-hidden="true">0 kelime · 0 karakter</div>
          <input type="file" id="file" accept=".txt,.md,.csv,.srt,.html,text/plain" hidden>
          <div class="strip" id="strip">
            <div class="is-main"><b id="s-words">0</b><span>Kelime</span></div>
            <div><b id="s-chars">0</b><span>Karakter</span></div>
            <div><b id="s-nospace">0</b><span>Boşluksuz</span></div>
            <div><b id="s-sent">0</b><span>Cümle</span></div>
            <div><b id="s-para">0</b><span>Paragraf</span></div>
            <div><b id="s-read">0 sn</b><span>Okuma süresi</span></div>
            <div><b id="s-speak">0 sn</b><span>Konuşma süresi</span></div>
            <div><b id="s-syl">0</b><span>Hece</span></div>
          </div>
          <div class="kw-head">
            <h2>En sık geçen kelimeler</h2>
            <div class="row" style="gap:14px">
              <label class="check"><input type="checkbox" id="kwStop"> Bağlaçları da say</label>
              <label class="check"><input type="checkbox" id="kwShort"> 1-2 harflileri de say</label>
            </div>
          </div>
          <ol class="kw" id="kw"><li class="kw-empty">Metin yazınca burada kelime yoğunluğu görünür.</li></ol>
        </div>`,
  aside: `
        <div class="panel">
          <h2 class="panel-title">Hedef kelime sayısı</h2>
          <div class="field">
            <label for="goal" class="sr-only">Hedef kelime</label>
            <input id="goal" class="input" type="number" min="1" step="50" inputmode="numeric" placeholder="Örn. 500">
          </div>
          <div class="goal-row" id="goalChips">
            <button type="button" class="chip" data-goal="300">300</button><button type="button" class="chip" data-goal="500">500</button><button type="button" class="chip" data-goal="1000">1000</button><button type="button" class="chip" data-goal="2000">2000</button>
          </div>
          <div class="progress" style="margin-top:14px"><i id="goalBar"></i></div>
          <div class="goal-meta"><span id="goalPct">%0</span><span id="goalLeft">Hedef seç</span></div>
        </div>
        <div class="panel">
          <h2 class="panel-title">Ayrıntılar</h2>
          <dl class="dl">
            <div><dt>Benzersiz kelime</dt><dd id="d-uniq">0</dd></div>
            <div><dt>Harf</dt><dd id="d-letters">0</dd></div>
            <div><dt>Satır</dt><dd id="d-lines">0</dd></div>
            <div><dt>Ort. kelime uzunluğu</dt><dd id="d-avg">0</dd></div>
            <div><dt>Ort. cümle uzunluğu</dt><dd id="d-avgs">0</dd></div>
            <div><dt>En uzun kelime</dt><dd id="d-long">—</dd></div>
          </dl>
          <div class="field" style="margin-top:14px">
            <label for="wpm">Okuma hızı</label>
            <select id="wpm" class="select">
              <option value="150">Yavaş · 150 kelime/dk</option>
              <option value="200" selected>Ortalama · 200 kelime/dk</option>
              <option value="260">Hızlı · 260 kelime/dk</option>
            </select>
          </div>
        </div>`,
  prose: `
          <h2>Kelime sayacı nasıl kullanılır?</h2>
          <p>Metni kutuya yapıştır ya da doğrudan yaz. Sayılar her tuş vuruşunda güncellenir; ayrıca bir düğmeye basman gerekmez. Word, Google Dokümanlar ya da bir web sayfasından kopyaladığın metin olduğu gibi çalışır. Elinde .txt veya .srt dosyası varsa <b>Dosya aç</b> ile içeriği kutuya alabilirsin.</p>
          <p>Taslağın sadece bu tarayıcıda, kendi cihazında tutulur. Sayfayı yanlışlıkla kapatırsan geri geldiğinde metin yerinde olur. <b>Temizle</b> düğmesi hem kutuyu hem kayıtlı taslağı siler. Hiçbir harf bir sunucuya gönderilmez.</p>

          <h2>Kelimeler nasıl sayılıyor?</h2>
          <p>Birçok sayaç metni yalnızca boşluklardan böler. Bu yüzden "Ankara'da" kelimesini iki, "12,5" sayısını iki, tek başına duran bir tireyi ise bir kelime sayar. Bu araç Türkçe yazıma göre çalışır:</p>
          <ul>
            <li><b>Kesme işareti</b> kelimeyi bölmez: <code>İstanbul'a</code>, <code>2026'da</code> tek kelimedir.</li>
            <li><b>Tireli bileşikler</b> tek kelimedir: <code>çay-şeker</code>, <code>alt-üst</code>.</li>
            <li><b>Sayılar</b> binlik ve ondalık ayırıcılarıyla birlikte tek kelimedir: <code>1.250,50</code>.</li>
            <li><b>Noktalama işaretleri</b>, emoji ve tek başına duran semboller kelime sayılmaz.</li>
            <li><b>Cümle</b> sayısında "Dr.", "Prof.", "örn.", "bkz." gibi kısaltmalardaki nokta cümleyi bitirmez.</li>
            <li><b>Karakter</b> sayımında emoji ve birleşik harfler, ekranda göründüğü gibi tek karakter sayılır.</li>
          </ul>

          <h2>Okuma ve konuşma süresi</h2>
          <p>Okuma süresi dakikada ortalama 200 kelimeyle hesaplanır. Sağdaki menüden hızı 150 ya da 260 kelimeye çekebilirsin. Konuşma süresi dakikada 130 kelime esas alır. Sunum, YouTube senaryosu ya da konuşma metni hazırlıyorsan bu rakam gerçeğe yakındır. Heyecanlı bir sunumda dakikada 150 kelimeyi geçmek kolaydır; provada <a href="/kronometre/">kronometreyle</a> kendi hızını ölçmek en sağlıklısı.</p>
          <table>
            <tr><th>Kelime sayısı</th><th>Okuma (200/dk)</th><th>Sesli okuma (130/dk)</th></tr>
            <tr><td>300</td><td>1 dk 30 sn</td><td>2 dk 18 sn</td></tr>
            <tr><td>500</td><td>2 dk 30 sn</td><td>3 dk 51 sn</td></tr>
            <tr><td>1.000</td><td>5 dk</td><td>7 dk 42 sn</td></tr>
            <tr><td>2.000</td><td>10 dk</td><td>15 dk 23 sn</td></tr>
          </table>

          <h2>Ödev, makale ve SEO yazılarında kelime sınırı</h2>
          <p>Okul ödevleri genellikle kelime aralığıyla verilir: "en az 500, en fazla 800 kelime" gibi. Sağdaki <b>Hedef kelime sayısı</b> kutusuna sınırı yazarsan ilerleme çubuğu ne kadar kaldığını gösterir. Tez ve makale özetlerinde sınır kuruma göre değişir. Teslimden önce kendi kılavuzunu kontrol et.</p>
          <p>Blog yazılarında ise kelime sayısından çok konunun eksiksiz anlatılması önemlidir. Yine de bir rehber yazısının 800-1.500 kelime arasında olması yaygındır. <b>En sık geçen kelimeler</b> listesi, ana anahtar kelimeni yeterince kullanıp kullanmadığını gösterir. Bir kelimenin yoğunluğu %3'ü geçiyorsa metin tekrara düşmüş olabilir. Eş anlamlılarla çeşitlendirmek hem okuru hem arama motorlarını memnun eder. "ve, ile, için, bu" gibi bağlaçlar varsayılan olarak listeye girmez; istersen kutucukla açabilirsin.</p>

          <h2>Karakter sınırı olan yerler için</h2>
          <p>Tweet, Instagram biyografisi, meta açıklama ya da SMS gibi karakterle sınırlı metinlerde <a href="/karakter-sayaci/">karakter sayacı</a> daha kullanışlı. O araç her platformun sınırını ayrı ayrı gösterir. Başlıkların harflerini düzeltmek için <a href="/buyuk-kucuk-harf-cevirme/">büyük küçük harf çevirme</a>, bir tutarı yazıyla yazmak için <a href="/sayiyi-yaziya-cevirme/">sayıyı yazıya çevirme</a> aracını kullanabilirsin.</p>
          <h2>Telefonda kullanırken</h2>
          <p>Telefonda yazarken klavye ekranın yarısını kaplar ve alttaki sayaç kartları görünmez. Bu yüzden mobilde metin kutusunun sağ altında küçük bir rozet durur: kelime ve karakter sayısını, hedef koyduysan hedefini de gösterir. Klavyeyi kapatmadan 500 kelimeye ulaşıp ulaşmadığını görürsün. Taslak her harfte bu cihaza kaydedildiği için telefonda yarım bıraktığın ödeve aynı tarayıcıdan sonra da devam edebilirsin.</p>`,
  faq: [
    ["Kelime sayısı nasıl hesaplanır?", "Boşluk ve satır sonlarıyla ayrılan her harf veya rakam grubu bir kelime sayılır. Noktalama işaretleri kelime sayılmaz. Kesme işaretli (Ankara'da) ve tireli (çay-şeker) kelimeler ile 1.250,50 gibi sayılar tek kelimedir."],
    ["Okuma süresi nasıl hesaplanıyor?", "Ortalama dakikada 200 kelime okuma hızı esas alınır. Hızı 150 veya 260 kelimeye değiştirebilirsin. Konuşma süresi dakikada 130 kelimeyle hesaplanır."],
    ["Metnim kaydediliyor mu?", "Hayır, metin yalnızca tarayıcında işlenir ve hiçbir yere gönderilmez. Taslak, sayfayı kapatırsan kaybolmasın diye sadece bu cihazda saklanır; Temizle düğmesi onu da siler."],
    ["Boşluklu ve boşluksuz karakter sayısı neden farklı?", "Boşluklu sayımda kelimeler arasındaki boşluklar ve satır sonları da karakter sayılır. Boşluksuz sayım yalnızca harf, rakam ve işaretleri sayar."],
    ["Anahtar kelime yoğunluğu ne işe yarar?", "Bir kelimenin metindeki tüm kelimelere oranını gösterir. SEO yazılarında ana kelimenin yeterince geçip geçmediğini ve gereksiz tekrar olup olmadığını anlamana yardım eder."]
  ]
};
