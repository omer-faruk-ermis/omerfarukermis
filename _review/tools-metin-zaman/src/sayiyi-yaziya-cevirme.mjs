export default {
  cat: "metin",
  title: "Sayıyı Yazıya Çevirme – Rakamı Yazıyla Yaz",
  description: "Rakamla yazılan tutarı Türkçe yazıya çevir. Çek, senet ve fatura için lira ve kuruş destekli, \"yalnız ... TL\" biçiminde, katrilyona kadar doğru yazım.",
  ogTitle: "Sayıyı Yazıya Çevirme — çek, senet ve fatura için",
  ogDescription: "1.250.300,45 → bir milyon iki yüz elli bin üç yüz lira kırk beş kuruş. Ayrı ve bitişik yazım, tek tıkla kopyala.",
  appName: "Sayıyı Yazıya Çevirici",
  crumb: "Sayıyı yazıya çevirme",
  h1: "Sayıyı yazıya çevirme",
  lead: "Tutarı rakamla yaz, Türkçe okunuşunu al. Lira ve kuruş, çek ve senet için bitişik yazım, fatura için büyük harf. 999 katrilyona (18 basamak) kadar.",
  scripts: ["/sayiyi-yaziya-cevirme/yazi.js", "/sayiyi-yaziya-cevirme/app.js"],
  style: `
  .ny-top { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px; align-items: end; }
  @media (max-width: 640px) { .ny-top { grid-template-columns: 1fr; } }
  .ny-input { font: 600 clamp(1.5rem, 1.1rem + 2vw, 2.2rem)/1.1 var(--f-mono); min-height: 68px; letter-spacing: -0.01em; }
  .ny-opts { display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center; margin-top: 14px; }
  .ny-opts .select { width: auto; min-height: 40px; font-size: var(--fs-sm); }
  .groups { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 16px; min-height: 30px; }
  .groups span { display: inline-flex; align-items: baseline; gap: 6px; padding: 6px 10px; border-radius: 8px; background: var(--bg-sunk); border: 1px solid var(--line); font: 600 var(--fs-sm)/1 var(--f-mono); }
  .groups small { font: 500 10px/1 var(--f-mono); color: var(--muted); text-transform: uppercase; letter-spacing: .06em; }
  .outs { display: grid; gap: 10px; margin-top: 16px; }
  .out { background: var(--bg-sunk); border: 1px solid var(--line); border-radius: var(--r-lg); padding: 14px 16px; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 6px 12px; align-items: start; }
  .out.is-main { border-color: color-mix(in srgb, var(--accent) 45%, transparent); background: var(--accent-soft); }
  .out .result-label { grid-column: 1 / -1; }
  .out p { margin: 0; font: 600 clamp(1.05rem, .95rem + .5vw, 1.3rem)/1.4 var(--f-display); overflow-wrap: anywhere; color: var(--text); }
  .out.is-main p { font-size: clamp(1.2rem, 1rem + 1vw, 1.6rem); }
  .ny-err { color: var(--danger); font-size: var(--fs-sm); margin: 10px 0 0; min-height: 1.4em; }
  .examples { display: grid; gap: 6px; }
  .examples button { display: flex; justify-content: space-between; gap: 10px; width: 100%; padding: 10px 12px; border-radius: var(--r-md); border: 1px solid var(--line); background: transparent; cursor: pointer; color: var(--text-2); font: 600 var(--fs-sm)/1.2 var(--f-mono); text-align: left; }
  .examples button:hover { border-color: var(--accent); color: var(--text); }
  .examples small { color: var(--muted); font-weight: 500; }
  .rules { margin: 0; padding-left: 1.1em; font-size: var(--fs-sm); color: var(--text-2); display: grid; gap: 8px; }
  `,
  main: `
        <div class="panel">
          <div class="ny-top">
            <div class="field">
              <label for="num">Tutar ya da sayı</label>
              <input id="num" class="input ny-input" inputmode="decimal" autocomplete="off" spellcheck="false" placeholder="1.250.300,45" value="1.250.300,45">
            </div>
            <div class="seg" role="group" aria-label="Çeviri türü">
              <button type="button" data-kind="money" aria-pressed="true">Para</button>
              <button type="button" data-kind="number" aria-pressed="false">Sayı</button>
            </div>
          </div>
          <div class="ny-opts" id="moneyOpts">
            <label class="check" for="cur" style="gap:10px">Birim
              <select id="cur" class="select">
                <option value="lira">lira / kuruş</option>
                <option value="tl">Türk lirası / kuruş</option>
                <option value="tlKisa">TL / kr</option>
                <option value="usd">dolar / sent</option>
                <option value="eur">avro / sent</option>
                <option value="gbp">sterlin / peni</option>
              </select>
            </label>
            <label class="check"><input type="checkbox" id="kurus" checked> Kuruşu yaz</label>
            <label class="check"><input type="checkbox" id="upper"> BÜYÜK HARF</label>
          </div>
          <p class="ny-err" id="err" role="alert"></p>
          <div class="groups" id="groups" aria-label="Basamak grupları"></div>
          <div class="outs" id="outs"></div>
        </div>`,
  aside: `
        <div class="panel">
          <h2 class="panel-title">Örnekler</h2>
          <div class="examples" id="examples">
            <button type="button" data-v="12.500">12.500 <small>çek</small></button>
            <button type="button" data-v="150,75">150,75 <small>kuruşlu</small></button>
            <button type="button" data-v="1.000">1.000 <small>bin</small></button>
            <button type="button" data-v="2.026">2.026 <small>yıl</small></button>
            <button type="button" data-v="47.250.000">47.250.000 <small>milyon</small></button>
            <button type="button" data-v="3.500.000.000.000">3,5 trilyon <small>trilyon</small></button>
          </div>
        </div>
        <div class="panel">
          <h2 class="panel-title">Çek yazarken</h2>
          <ol class="rules">
            <li>Tutarı bitişik yaz, araya boşluk bırakma.</li>
            <li>Çekte başına ve sonuna # koy; senette başına "Yalnız" ekle.</li>
            <li>Boş kalan yeri çizgiyle kapat.</li>
            <li>Rakamla ve yazıyla tutar birbirini tutmalı.</li>
            <li>Kuruş yoksa yalnız lirayı yaz.</li>
          </ol>
        </div>`,
  prose: `
          <h2>Sayıyı yazıya çevirme nasıl yapılır?</h2>
          <p>Kutuya tutarı Türkiye'de alıştığın biçimde yaz: binlikleri nokta, kuruşu virgülle ayır. <code>1.250.300,45</code> yazdığında sonuç anında çıkar: <b>bir milyon iki yüz elli bin üç yüz lira kırk beş kuruş</b>. Noktasız yazmak da olur: <code>1250300,45</code>. İngilizce biçimdeki <code>1,250,300.45</code> da doğru okunur. Her sonucun yanındaki düğmeyle metni kopyalayıp çeke, senede ya da faturaya yapıştırabilirsin.</p>
          <p><b>Para</b> modu tutarı lira ve kuruş olarak yazar. Kuruş iki haneye yuvarlanır; 10,455 TL "on lira kırk altı kuruş" olur. <b>Sayı</b> modu düz okunuş verir: 3,14 → "üç virgül on dört". Birimi Türk lirası, TL, dolar, avro ya da sterlin olarak değiştirebilirsin.</p>

          <h2>Türkçede sayıların yazımı</h2>
          <p>Türk Dil Kurumunun yazım kuralına göre sayılar <b>ayrı</b> yazılır: "iki yüz elli", "üç bin beş yüz". Günlük metinlerde, dilekçelerde ve sözleşmelerde bu yazım kullanılır. Ayrıca:</p>
          <ul>
            <li>1.000 "<b>bin</b>" diye yazılır, "bir bin" denmez. 1.500 "bin beş yüz"dür.</li>
            <li>100 "<b>yüz</b>"dür, "bir yüz" denmez. Ama 1.000.000 "<b>bir milyon</b>", 1.000.000.000 "<b>bir milyar</b>"dır.</li>
            <li>Sıfır olan basamaklar okunmaz: 1.001.000 → "bir milyon bin".</li>
            <li>Ölçek sırası: bin, milyon, milyar, trilyon, katrilyon.</li>
          </ul>

          <h2>Çek, senet ve faturada tutar yazımı</h2>
          <p>Ticari belgelerde gelenek farklıdır: tutar <b>bitişik</b> yazılır ki araya sonradan kelime eklenemesin. Başına "Yalnız" konur, kalan boşluk çizgiyle ya da # işaretiyle kapatılır. Örneğin 12.500 TL'lik bir çekte yazı kısmı "Yalnız onikibinbeşyüz Türk lirası" olur. Faturalarda çoğu muhasebe programı tutarı büyük harfle "YALNIZ: ..." biçiminde basar. Araç bu biçimlerin hepsini aynı anda gösterir; hangisi gerekiyorsa onu kopyala.</p>
          <table>
            <tr><th>Rakam</th><th>Ayrı yazım</th><th>Çek (bitişik)</th></tr>
            <tr><td>750</td><td>yedi yüz elli</td><td>yediyüzelli</td></tr>
            <tr><td>1.500</td><td>bin beş yüz</td><td>binbeşyüz</td></tr>
            <tr><td>12.500</td><td>on iki bin beş yüz</td><td>onikibinbeşyüz</td></tr>
            <tr><td>150,75</td><td>yüz elli lira yetmiş beş kuruş</td><td>yüzelli lira yetmişbeş kuruş</td></tr>
            <tr><td>2.400.000</td><td>iki milyon dört yüz bin</td><td>ikimilyondörtyüzbin</td></tr>
          </table>
          <p>Çekte yazıyla ve rakamla yazılan tutar farklıysa Türk Ticaret Kanunu'na göre yazıyla yazılan tutar geçerli sayılır. Bu yüzden yazıyı dikkatle kontrol etmek önemlidir. Araç rakamları tek tek okuyup grupladığı için insan hatasını ortadan kaldırır. Yine de belgeye geçirmeden önce bir kez göz at.</p>

          <h2>Ne kadar büyük sayıları çevirir?</h2>
          <p>Araç 18 basamaklı sayılara, yani 999 katrilyona kadar tam doğrulukla çalışır. Hesap tarayıcında yapılır ve büyük sayılarda yuvarlama hatası olmaz, çünkü her basamak metin olarak işlenir. Tutarı hesaplaman gerekiyorsa önce <a href="/hesap-makinesi/">hesap makinesi</a>ni kullan, sonucu buraya yapıştır. Metnin uzunluğunu kontrol etmek için <a href="/karakter-sayaci/">karakter sayacı</a> işine yarayabilir.</p>
          <h2>Kuruş nasıl yazılır?</h2>
          <p>Kuruş her zaman iki haneli düşünülür: 150,5 TL "yüz elli lira elli kuruş"tur, "beş kuruş" değil. Araç virgülden sonraki ilk iki haneyi kuruş kabul eder, üçüncü haneyi yuvarlar. Kuruşsuz tutarlarda "sıfır kuruş" yazılmaz. Tutar 1 liranın altındaysa yalnız kuruş yazılır: 0,75 TL → "yetmiş beş kuruş". Belgede kuruşa yer yoksa "Kuruşu yaz" kutusunu kapatabilirsin; bu durumda yalnız lira kısmı yazılır.</p>
          <h2>Çek ile senet yazımı arasındaki fark</h2>
          <p>Araç tutarı iki ayrı ticari biçimde verir. <b>Çek</b> satırında para birimi ve kuruş dahil her şey tek parça yazılır ve başına, sonuna # konur: <code>#onikibinbeşyüztürklirası#</code>. Böylece araya tek harf bile eklenemez. <b>Senet</b> satırında ise yaygın kullanım olan "Yalnız onikibinbeşyüz Türk lirası" biçimi yer alır. Bankanın ya da kurumun istediği biçim farklıysa ona uy; araç her iki yazımı da hazır tutar.</p>`,
  faq: [
    ["Çeke tutar yazıyla nasıl yazılır?", "Çekte tutar, araya ekleme yapılamasın diye tamamen bitişik yazılır ve başına ve sonuna # konur: 12.500 TL → \"#onikibinbeşyüztürklirası#\". Senette \"Yalnız onikibinbeşyüz Türk lirası\" biçimi yaygındır; kalan boşluk çizgiyle kapatılır."],
    ["\"Bin\" sayısı nasıl yazılır?", "Türkçede \"bir bin\" denmez; 1.000 \"bin\", 1.500 \"bin beş yüz\" olarak yazılır. Çek ve senette bitişik olarak \"binbeşyüz\" yazılır."],
    ["Kuruşlu tutarlar destekleniyor mu?", "Evet. Örnek: 150,75 TL → \"yüz elli lira yetmiş beş kuruş\". Üç haneli kuruşlar iki haneye yuvarlanır."],
    ["Sayılar ayrı mı bitişik mi yazılır?", "Türk Dil Kurumu kuralına göre sayılar ayrı yazılır: \"iki yüz elli\". Çek, senet ve faturada ise sonradan ekleme yapılamasın diye bitişik yazmak gelenektir."]
  ]
};
