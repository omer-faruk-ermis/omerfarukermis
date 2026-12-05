export default {
  cat: "eglence",
  title: "Çark Çevir – İsimli Şans Çarkı (Online)",
  description: "İsimleri ya da seçenekleri yaz, çarkı çevir, kazananı rastgele belirle. Çekiliş, sınıf etkinliği ve karar vermek için ücretsiz online şans çarkı.",
  ogTitle: "Çark Çevir — isimli şans çarkı",
  ogDescription: "Seçenekleri yaz, çarkı çevir. Ağırlık ve renk ayarı, kazananı çıkarma, konfeti, tam ekran ve paylaşılabilir link.",
  appName: "Çark Çevir — Online Şans Çarkı",
  appCategory: "GameApplication",
  crumb: "Çark çevir",
  h1: "Çark çevir",
  lead: "İsimleri ya da seçenekleri yaz, çarkı çevir. Kazananı tarayıcının güvenli rastgele sayı üreteci seçer; sonucu kimse önceden ayarlayamaz. Çarkı tek linkle paylaşabilir, tam ekranda sınıfa yansıtabilirsin.",
  scripts: ["/rastgele-sayi-uretici/rastgele.js", "/cark-cevir/app.js"],
  style: `
  .wheel-panel { container-type: inline-size; padding: clamp(14px, 2.6vw, 28px); }
  .wh { display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: clamp(18px, 3vw, 32px); align-items: start; }
  @container (max-width: 720px) { .wh { grid-template-columns: 1fr; } }
  .wh-stage { display: grid; justify-items: center; gap: 14px; min-width: 0; }
  .wh-title { width: 100%; border: 0; background: transparent; text-align: center; font: 700 var(--fs-xl)/1.2 var(--f-display); letter-spacing: -0.02em; color: var(--text); padding: 6px 8px; border-radius: var(--r-sm); }
  .wh-title::placeholder { color: var(--muted); font-weight: 500; }
  .wh-title:hover { background: var(--bg-sunk); }
  .wh-title:focus { outline: none; background: var(--bg-sunk); box-shadow: 0 0 0 2px var(--accent-soft); }
  .wheel { position: relative; width: min(100%, 540px); aspect-ratio: 1; margin-top: 10px; }
  .wheel::before { content: ""; position: absolute; inset: 1.5%; border-radius: 50%; box-shadow: 0 30px 60px -20px rgba(0,0,0,.45), 0 0 0 1px var(--line); pointer-events: none; }
  .wheel canvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: pointer; border-radius: 50%; touch-action: manipulation; }
  .pointer { position: absolute; left: 50%; top: -3.2%; width: 9%; min-width: 30px; translate: -50% 0; transform-origin: 50% 22%; transition: transform .12s cubic-bezier(.3, 1.6, .5, 1); filter: drop-shadow(0 4px 6px rgba(0,0,0,.35)); z-index: 2; pointer-events: none; }
  .pointer.kick { transform: rotate(-22deg); transition-duration: .04s; }
  .hub { position: absolute; left: 50%; top: 50%; width: 21%; aspect-ratio: 1; translate: -50% -50%; border-radius: 50%; border: 0; cursor: pointer; z-index: 3;
    background: radial-gradient(circle at 35% 30%, #2c313b, #15171c 70%); color: #9be564; font: 700 clamp(.7rem, 2.6cqi, 1.05rem)/1 var(--f-mono); letter-spacing: .1em;
    box-shadow: 0 0 0 4px #9be564, 0 0 0 9px #15171c, 0 10px 24px rgba(0,0,0,.4); transition: transform .15s var(--ease), box-shadow .2s; }
  .hub:hover { transform: scale(1.05); }
  .hub:active { transform: scale(.96); }
  .hub[disabled] { cursor: default; color: #8a9099; }
  .wh-hint { margin: 0; font: 500 var(--fs-xs)/1.4 var(--f-mono); color: var(--muted); text-align: center; }
  .wh-bar { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
  .wh-side { display: grid; gap: 12px; min-width: 0; }
  .wh-add { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; }
  .wh-meta { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
  .wh-meta b { font: 600 var(--fs-xs)/1 var(--f-mono); letter-spacing: .06em; text-transform: uppercase; color: var(--muted); }
  .mini { display: flex; gap: 4px; flex-wrap: wrap; }
  .mini button { min-height: 32px; padding: 4px 9px; border-radius: 8px; border: 1px solid var(--line); background: transparent; color: var(--text-2); font: 600 var(--fs-xs)/1 var(--f-body); cursor: pointer; }
  .mini button:hover { border-color: var(--line-strong); color: var(--text); }
  .mini button[aria-pressed="true"] { border-color: var(--accent); color: var(--accent); }
  .entries { list-style: none; margin: 0; padding: 4px; display: grid; gap: 2px; max-height: 360px; overflow: auto; border: 1px solid var(--line); border-radius: var(--r-md); background: var(--bg-sunk); }
  .entries li { display: grid; grid-template-columns: 30px minmax(0, 1fr) 52px 40px; gap: 6px; align-items: center; padding: 3px 4px; border-radius: 8px; }
  .entries li:hover { background: var(--surface); }
  .entries li.is-hit { animation: hit 1.2s var(--ease); }
  @keyframes hit { 0%, 40% { background: var(--accent-soft); } }
  .sw-col { position: relative; width: 28px; height: 28px; border-radius: 7px; overflow: hidden; box-shadow: inset 0 0 0 1px rgba(0,0,0,.15); cursor: pointer; }
  .sw-col input { position: absolute; inset: -8px; width: 40px; height: 40px; opacity: 0; cursor: pointer; }
  .entries .e-name { width: 100%; min-width: 0; min-height: 40px; border: 0; background: transparent; padding: 7px 6px; border-radius: 6px; font-size: var(--fs-sm); color: var(--text); }
  .entries .e-name:focus, .entries .e-w:focus { outline: none; background: var(--surface-2); }
  .entries .e-w { width: 100%; min-height: 40px; border: 1px solid var(--line); background: transparent; padding: 5px 4px; border-radius: 6px; font: 500 var(--fs-xs)/1 var(--f-mono); color: var(--text-2); text-align: center; }
  .entries .e-x { width: 40px; height: 40px; border: 0; background: transparent; color: var(--muted); border-radius: 6px; cursor: pointer; font-size: 18px; line-height: 1; }
  .entries .e-x:hover { color: var(--danger); background: var(--surface-2); }
  .entries .e-pct { display: none; }
  .entries-empty { padding: 18px; text-align: center; color: var(--muted); font-size: var(--fs-sm); }
  .wh-bulk { min-height: 240px; font-size: var(--fs-sm); }
  .wh-opts { display: grid; gap: 10px; padding-top: 4px; }
  .wh-opts .select { min-height: 40px; font-size: var(--fs-sm); }
  .wh-opts .two { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .wh:fullscreen { background: radial-gradient(1200px 700px at 50% 40%, var(--surface), var(--bg)); padding: 3vh 3vw; grid-template-columns: 1fr; align-content: center; overflow: auto; }
  .wh:fullscreen .wh-side { display: none; }
  .wh:fullscreen .wheel { width: min(82vh, 92vw); }
  .wh:fullscreen .wh-title { font-size: clamp(1.4rem, 3vw, 2.6rem); }
  .win { border: 0; padding: 0; background: transparent; max-width: min(92vw, 520px); width: 100%; color: var(--text); }
  .win::backdrop { background: rgba(10, 11, 14, .62); backdrop-filter: blur(3px); }
  .win-card { background: var(--surface); border: 1px solid var(--line-strong); border-radius: var(--r-xl); padding: clamp(22px, 5vw, 36px); text-align: center; display: grid; gap: 14px; box-shadow: 0 40px 80px -30px rgba(0,0,0,.6); animation: pop .45s cubic-bezier(.2, 1.4, .4, 1); }
  @keyframes pop { from { transform: scale(.85); opacity: 0; } }
  .win-name { font: 700 clamp(2rem, 1.2rem + 5vw, 3.6rem)/1.05 var(--f-display); letter-spacing: -0.03em; overflow-wrap: anywhere; display: inline-flex; align-items: center; justify-content: center; gap: 14px; }
  .win-dot { width: .5em; height: .5em; border-radius: 50%; flex: none; box-shadow: inset 0 0 0 2px rgba(0,0,0,.15); }
  .win-btns { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin-top: 6px; }
  .hist { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 4px; max-height: 340px; overflow: auto; counter-reset: h; }
  .hist li { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 8px; background: var(--bg-sunk); font-size: var(--fs-sm); }
  .hist li i { width: 10px; height: 10px; border-radius: 3px; flex: none; }
  .hist li span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
  .hist li small { font: 500 var(--fs-xs)/1 var(--f-mono); color: var(--muted); }
  .hist-empty { font-size: var(--fs-sm); color: var(--muted); }
  @media (prefers-reduced-motion: reduce) { .win-card { animation: none; } .pointer { transition: none; } }
  `,
  main: `
        <div class="panel wheel-panel">
          <div class="wh" id="wh">
            <div class="wh-stage">
              <label for="title" class="sr-only">Çark başlığı</label>
              <input id="title" class="wh-title" maxlength="80" placeholder="Çarka bir başlık ver (isteğe bağlı)" autocomplete="off">
              <div class="wheel" id="wheel">
                <svg class="pointer" id="pointer" viewBox="0 0 40 52" aria-hidden="true"><path d="M20 50 L4 12 A17 17 0 1 1 36 12 Z" fill="#F4F1EA" stroke="#15171C" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="15" r="5" fill="#15171C"/></svg>
                <canvas id="cv" role="img" aria-label="Şans çarkı"></canvas>
                <button type="button" class="hub" id="spin" aria-label="Çarkı çevir">ÇEVİR</button>
              </div>
              <p class="wh-hint">Çarka dokun ya da <span class="kbd">Boşluk</span> tuşuna bas</p>
              <div class="wh-bar">
                <button type="button" class="btn btn--sm btn--ghost" id="fsBtn">Tam ekran</button>
                <button type="button" class="btn btn--sm btn--ghost" id="shareBtn">Linki kopyala</button>
                <button type="button" class="btn btn--sm btn--ghost" id="soundBtn" aria-pressed="true">Ses açık</button>
              </div>
            </div>
            <div class="wh-side">
              <div class="wh-add">
                <label for="add" class="sr-only">Seçenek ekle</label>
                <input id="add" class="input" placeholder="İsim ya da seçenek yaz" autocomplete="off" maxlength="120">
                <button type="button" class="btn btn--primary" id="addBtn">Ekle</button>
              </div>
              <div class="wh-meta">
                <b id="count">0 seçenek</b>
                <div class="mini">
                  <button type="button" id="shuffleBtn">Karıştır</button>
                  <button type="button" id="sortBtn">A→Z</button>
                  <button type="button" id="bulkBtn" aria-pressed="false">Toplu</button>
                  <button type="button" id="clearBtn">Temizle</button>
                </div>
              </div>
              <ul class="entries" id="list" aria-label="Çarktaki seçenekler"></ul>
              <textarea id="bulk" class="textarea wh-bulk" hidden aria-label="Her satıra bir seçenek" placeholder="Her satıra bir seçenek yaz"></textarea>
              <div class="wh-opts">
                <label class="check"><input type="checkbox" id="autoRemove"> Kazananı çarktan otomatik çıkar</label>
                <div class="two">
                  <label class="sr-only" for="theme">Renk teması</label>
                  <select id="theme" class="select" aria-label="Renk teması">
                    <option value="lab">Tema: Lab</option><option value="canli">Tema: Canlı</option><option value="pastel">Tema: Pastel</option><option value="gece">Tema: Gece</option>
                  </select>
                  <select id="dur" class="select" aria-label="Dönüş süresi">
                    <option value="3">Süre: Kısa</option><option value="5.5" selected>Süre: Normal</option><option value="9">Süre: Uzun</option>
                  </select>
                </div>
                <select id="examples" class="select" aria-label="Hazır listeler">
                  <option value="">Hazır liste yükle…</option>
                  <option value="evet">Evet / Hayır</option>
                  <option value="yemek">Bugün ne yesek?</option>
                  <option value="sayi">1'den 10'a sayılar</option>
                  <option value="gun">Haftanın günleri</option>
                  <option value="ceza">Doğruluk mu cesaret mi?</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <dialog class="win" id="win" aria-labelledby="winName">
          <div class="win-card">
            <span class="eyebrow" style="justify-self:center">Kazanan</span>
            <div class="win-name" id="winName"></div>
            <p class="muted" id="winMeta" style="margin:0;font-size:var(--fs-sm)"></p>
            <div class="win-btns">
              <button type="button" class="btn" id="winRemove">Çarktan çıkar</button>
              <button type="button" class="btn" id="winAgain">Tekrar çevir</button>
              <button type="button" class="btn btn--primary" id="winOk" autofocus>Tamam</button>
            </div>
          </div>
        </dialog>`,
  aside: `
        <div class="panel">
          <div class="row between"><h2 class="panel-title" style="margin:0">Sonuçlar</h2><button type="button" class="btn btn--sm btn--ghost" id="histClear">Temizle</button></div>
          <ol class="hist" id="hist" style="margin-top:12px"><li class="hist-empty" style="background:none;padding:0">Henüz çevirmedin.</li></ol>
        </div>`,
  prose: `
          <h2>Çark çevir nasıl kullanılır?</h2>
          <p>Sağdaki kutuya bir isim ya da seçenek yaz, <span class="kbd">Enter</span> ile ekle. Birden çok satırı tek seferde yapıştırmak istersen <b>Toplu</b> düğmesine bas ve her satıra bir seçenek yaz. Excel'den ya da WhatsApp'tan kopyaladığın liste olduğu gibi çalışır. Sonra çarkın ortasındaki <b>ÇEVİR</b> düğmesine, çarkın kendisine ya da <span class="kbd">Boşluk</span> tuşuna bas. Çark birkaç saniye döner, yavaşlar ve okun gösterdiği dilim kazanır. Sonuç ekrana gelir ve sağdaki <b>Sonuçlar</b> listesine yazılır.</p>
          <p>Listen bu cihazda saklanır. Sayfayı kapatıp açtığında çarkın aynen yerinde olur.</p>

          <h2>Kazanan nasıl belirleniyor? Gerçekten rastgele mi?</h2>
          <p>Evet. Çark dönmeye başlamadan önce kazanan, tarayıcının kriptografik rastgele sayı üreteciyle (<code>crypto.getRandomValues</code>) seçilir. Animasyon sadece bu sonucu gösterir. Okun dilimin neresinde duracağı da rastgeledir, böylece her dönüş farklı görünür. Her seçeneğin şansı, çarktaki diliminin büyüklüğüyle birebir aynıdır. On isimlik bir çarkta her ismin şansı tam %10'dur. Çevirme hızın, kaç kez çevirdiğin ya da hangi sırayla eklediğin sonucu etkilemez.</p>

          <h2>Ağırlık, renk ve kazananı çıkarma</h2>
          <ul>
            <li><b>Ağırlık:</b> Her satırdaki küçük sayı kutusu o seçeneğin ağırlığıdır. 2 yazarsan dilimi ve şansı iki katına çıkar. Örneğin bir çekilişte iki kez katılan kişiyi bir kez yazıp ağırlığını 2 yapabilirsin.</li>
            <li><b>Renk:</b> Satırın başındaki renk karesine dokunarak dilimin rengini değiştirebilirsin. Hazır temalar (Lab, Canlı, Pastel, Gece) tüm çarkı tek seferde boyar.</li>
            <li><b>Kazananı çıkar:</b> Sonuç penceresindeki <b>Çarktan çıkar</b> düğmesi kazananı listeden siler. Sıradaki kazanan için tekrar çevirirsin. Her turda bunu otomatik yapmak için <b>Kazananı çarktan otomatik çıkar</b> seçeneğini aç. Sınıfta söz sırası belirlerken ya da birden çok ödül dağıtırken çok işe yarar.</li>
          </ul>

          <h2>Çarkı paylaşmak ve tam ekran</h2>
          <p><b>Linki kopyala</b> düğmesi, çarkın başlığını, seçeneklerini, ağırlıklarını ve renklerini içeren bir bağlantı üretir. Linki açan herkes aynı çarkı görür ve kendisi çevirebilir. Liste hiçbir sunucuya kaydedilmez; bütün bilgi linkin içindedir. <b>Tam ekran</b> modu çarkı ekranı dolduracak kadar büyütür. Projeksiyonda, canlı yayında ya da etkinlikte herkesin görmesi için idealdir.</p>
          <table>
            <tr><th>Kullanım</th><th>Örnek</th></tr>
            <tr><td>Sınıf etkinliği</td><td>Tahtaya kim kalkacak, sunum sırası, grup başkanı</td></tr>
            <tr><td>Çekiliş</td><td>Takipçi çekilişi, ofiste hediye çekilişi</td></tr>
            <tr><td>Karar vermek</td><td>Akşam ne yesek, hangi film, hafta sonu nereye</td></tr>
            <tr><td>Oyun</td><td>Doğruluk mu cesaret mi, görev çarkı, ceza çarkı</td></tr>
          </table>
          <p>Uzun bir listeden birden fazla kazananı tek seferde seçmen gerekiyorsa <a href="/kura-cekme/">kura çekme</a> aracı daha hızlıdır. Instagram yorumlarından çekiliş de yapar. İki seçenek arasında kalan kararlar için <a href="/yazi-tura/">yazı tura</a> at, sayı seçmek için <a href="/rastgele-sayi-uretici/">rastgele sayı üretici</a>yi kullan.</p>
          <h2>Çarkla adil çekiliş için ipuçları</h2>
          <p>Canlı yayında ya da sınıfta çekiliş yapıyorsan önce listeyi ekranda göster, sonra çevir; herkes kendi adının çarkta olduğunu görsün. Aynı kişiyi iki kez yazmak yerine ağırlığını artır, böylece liste temiz kalır. Birden fazla ödül varsa "Kazananı çarktan otomatik çıkar" seçeneğini aç ve her ödül için bir kez çevir. Sonuçlar listesi her turu saatiyle kaydeder; ekran görüntüsü alarak paylaşabilirsin.</p>
          <h2>Sınıfta çarkla ders</h2>
          <p>Öğretmenler çarkı en çok söz sırası ve soru seçimi için kullanır. Öğrenci adlarını bir kez ekle; liste bu cihazda saklanır, ertesi derste hazır olur. Soruları numaralandırıp ikinci bir çark hazırlamak istersen paylaşım linkini yer imine kaydet. Tam ekran modunda çark akıllı tahtada net görünür.</p>`,
  faq: [
    ["Çarka kaç isim ekleyebilirim?", "Sınır yoktur; okunabilirlik için 2–100 seçenek önerilir. Çok sayıda seçenekte yazılar küçülür ama çark adil çalışmaya devam eder."],
    ["Çark sonucu gerçekten rastgele mi?", "Evet, sonuç tarayıcının kriptografik rastgele sayı üreteciyle belirlenir. Her seçeneğin şansı dilim büyüklüğüyle aynıdır; çevirme hızı sonucu etkilemez."],
    ["Kazananı çarktan çıkarabilir miyim?", "Evet, sonuç penceresindeki \"Çarktan çıkar\" düğmesiyle ya da \"kazananı çarktan otomatik çıkar\" seçeneğiyle aynı kişi tekrar seçilmez."],
    ["Bazı seçeneklerin şansını artırabilir miyim?", "Evet. Her seçeneğin yanındaki ağırlık kutusuna 2, 3 gibi bir sayı yaz; dilim ve kazanma şansı o oranda büyür."],
    ["Hazırladığım çarkı başkasıyla paylaşabilir miyim?", "Evet. \"Linki kopyala\" düğmesi tüm seçenekleri içeren bir bağlantı üretir. Linki açan kişi aynı çarkı görür ve çevirebilir."]
  ]
};
