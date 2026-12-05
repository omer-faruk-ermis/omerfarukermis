export default {
  cat: "zaman",
  title: "Kronometre – Online Turlu Saniye Ölçer",
  description: "Tarayıcıda çalışan, tur kaydı tutan, salise hassasiyetinde ücretsiz online kronometre. Tam ekran modu, klavye kısayolları ve CSV dışa aktarma.",
  ogTitle: "Online Kronometre — turlu, salise hassasiyetinde",
  ogDescription: "Boşluk ile başlat, L ile tur al. Tur ve ara süreler, en hızlı/en yavaş tur, tam ekran ve CSV.",
  appName: "Online Kronometre",
  crumb: "Kronometre",
  h1: "Kronometre",
  lead: "Salise hassasiyetinde online kronometre. Tur al, ara süreleri gör, tam ekrana geç. <span class=\"kbd\">Boşluk</span> başlatır ve durdurur, <span class=\"kbd\">L</span> tur alır, <span class=\"kbd\">R</span> sıfırlar.",
  scripts: ["/kronometre/app.js"],
  style: `
  .sw { position: relative; display: grid; gap: 22px; }
  .sw-stage { position: relative; background: var(--bg-sunk); border: 1px solid var(--line); border-radius: var(--r-xl); padding: clamp(22px, 4vw, 44px) clamp(14px, 3vw, 36px) clamp(18px, 3vw, 28px); display: grid; gap: 18px; justify-items: center; overflow: hidden; }
  .sw-stage::before { content: ""; position: absolute; inset: 0; background-image: linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px); background-size: 32px 32px; opacity: .5; mask-image: radial-gradient(ellipse at center, #000 20%, transparent 75%); pointer-events: none; }
  .sw-state { position: relative; font: 500 var(--fs-xs)/1 var(--f-mono); letter-spacing: .1em; text-transform: uppercase; color: var(--muted); display: inline-flex; align-items: center; gap: 8px; }
  .sw-state::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--muted); }
  .sw[data-run="1"] .sw-state { color: var(--accent); }
  .sw[data-run="1"] .sw-state::before { background: var(--accent); box-shadow: 0 0 0 4px var(--accent-soft); animation: pulse 1.6s infinite; }
  @keyframes pulse { 50% { box-shadow: 0 0 0 7px transparent; } }
  .sw-time { position: relative; font: 600 clamp(3.2rem, 1.2rem + 9vw, 8.5rem)/1 var(--f-mono); letter-spacing: -0.04em; font-variant-numeric: tabular-nums; white-space: nowrap; color: var(--text); }
  .sw-time small { font-size: .5em; color: var(--muted); letter-spacing: -0.02em; margin-left: .04em; }
  .sw-lap { position: relative; font: 500 var(--fs-md)/1 var(--f-mono); color: var(--text-2); min-height: 1em; font-variant-numeric: tabular-nums; }
  .ticks { position: relative; display: grid; grid-template-columns: repeat(60, 1fr); gap: 2px; width: min(100%, 620px); height: 22px; align-items: end; }
  .ticks i { height: 40%; background: var(--line-strong); border-radius: 1px; transition: background .15s, height .15s; }
  .ticks i:nth-child(5n+1) { height: 70%; }
  .ticks i.on { background: var(--accent); }
  .ticks i.now { height: 100%; background: var(--accent); }
  .sw-fs { position: absolute; top: 12px; right: 12px; z-index: 1; width: 44px; height: 44px; }
  .sw-ctrl { display: grid; grid-template-columns: 1fr 1.4fr 1fr; gap: 10px; }
  .sw-ctrl .btn { min-height: 60px; font-size: var(--fs-md); border-radius: var(--r-lg); }
  .sw-ctrl .btn--stop { --_bg: var(--danger); --_fg: #fff; --_bd: var(--danger); }
  .sw-ctrl .btn .kbd { margin-left: 4px; opacity: .7; border-color: currentColor; color: inherit; }
  @media (max-width: 480px) { .sw-ctrl .btn .kbd { display: none; } }
  .laps-head { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
  .laps-head h2 { font-size: var(--fs-lg); margin: 0; }
  .laps-wrap { max-height: 420px; overflow: auto; border: 1px solid var(--line); border-radius: var(--r-lg); }
  .laps { width: 100%; border-collapse: collapse; font: 500 var(--fs-sm)/1.2 var(--f-mono); font-variant-numeric: tabular-nums; }
  .laps th { position: sticky; top: 0; background: var(--surface); text-align: right; padding: 10px 14px; font: 500 var(--fs-xs)/1 var(--f-mono); letter-spacing: .06em; text-transform: uppercase; color: var(--muted); border-bottom: 1px solid var(--line); }
  .laps td { text-align: right; padding: 10px 14px; border-bottom: 1px solid var(--line); }
  .laps th:first-child, .laps td:first-child { text-align: left; }
  .laps tr:last-child td { border-bottom: 0; }
  .laps tr.best td:nth-child(2) { color: var(--accent); }
  .laps tr.worst td:nth-child(2) { color: var(--danger); }
  .laps .tag { font-size: 10px; padding: 2px 6px; margin-left: 6px; }
  .laps-empty { padding: 18px; text-align: center; color: var(--muted); font-size: var(--fs-sm); }
  .sw:fullscreen { background: var(--bg); padding: 4vh 4vw; align-content: center; }
  .sw:fullscreen .sw-stage { border: 0; background: transparent; }
  .sw:fullscreen .sw-time { font-size: min(17vw, 30vh); }
  .sw:fullscreen .laps-block { display: none; }
  .sw:fullscreen .sw-ctrl { width: min(720px, 100%); margin-inline: auto; }
  .kv { display: grid; margin: 0; }
  .kv div { display: flex; justify-content: space-between; gap: 12px; padding: 9px 0; border-bottom: 1px solid var(--line); font-size: var(--fs-sm); }
  .kv div:last-child { border-bottom: 0; }
  .kv dt { color: var(--muted); }
  .kv dd { margin: 0; font: 600 var(--fs-sm)/1.3 var(--f-mono); }
  @media (prefers-reduced-motion: reduce) { .sw[data-run="1"] .sw-state::before { animation: none; } }
  `,
  main: `
        <div class="panel">
          <div class="sw" id="sw" data-run="0">
            <div class="sw-stage">
              <button type="button" class="icon-btn sw-fs" id="fs" aria-label="Tam ekran" title="Tam ekran (F)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
              <span class="sw-state" id="state">Hazır</span>
              <div class="sw-time" id="time" role="timer" aria-live="off">00:00<small>,00</small></div>
              <div class="ticks" id="ticks" aria-hidden="true"></div>
              <div class="sw-lap" id="lapNow">&nbsp;</div>
            </div>
            <div class="sw-ctrl">
              <button type="button" class="btn btn--lg" id="lapBtn" disabled>Tur <span class="kbd">L</span></button>
              <button type="button" class="btn btn--lg btn--primary" id="startBtn">Başlat <span class="kbd">Boşluk</span></button>
              <button type="button" class="btn btn--lg" id="resetBtn" disabled>Sıfırla <span class="kbd">R</span></button>
            </div>
            <div class="laps-block" style="display:grid;gap:12px">
              <div class="laps-head">
                <h2>Turlar</h2>
                <div class="row" style="gap:6px">
                  <button type="button" class="btn btn--sm btn--ghost" id="copyLaps" disabled>Kopyala</button>
                  <button type="button" class="btn btn--sm btn--ghost" id="csvLaps" disabled>CSV indir</button>
                </div>
              </div>
              <div class="laps-wrap">
                <table class="laps"><thead><tr><th>Tur</th><th>Tur süresi</th><th>Ara süre</th></tr></thead><tbody id="laps"><tr><td colspan="3" class="laps-empty">Çalışırken Tur düğmesine ya da L tuşuna bas.</td></tr></tbody></table>
              </div>
            </div>
          </div>
        </div>`,
  aside: `
        <div class="panel">
          <h2 class="panel-title">Tur istatistiği</h2>
          <dl class="kv">
            <div><dt>Tur sayısı</dt><dd id="st-n">0</dd></div>
            <div><dt>En hızlı tur</dt><dd id="st-best">—</dd></div>
            <div><dt>En yavaş tur</dt><dd id="st-worst">—</dd></div>
            <div><dt>Ortalama tur</dt><dd id="st-avg">—</dd></div>
          </dl>
        </div>
        <div class="panel">
          <h2 class="panel-title">Klavye kısayolları</h2>
          <dl class="kv">
            <div><dt>Başlat / durdur</dt><dd><span class="kbd">Boşluk</span></dd></div>
            <div><dt>Tur al</dt><dd><span class="kbd">L</span></dd></div>
            <div><dt>Sıfırla</dt><dd><span class="kbd">R</span></dd></div>
            <div><dt>Tam ekran</dt><dd><span class="kbd">F</span></dd></div>
          </dl>
        </div>`,
  prose: `
          <h2>Online kronometre nasıl kullanılır?</h2>
          <p><b>Başlat</b> düğmesine ya da klavyede <span class="kbd">Boşluk</span> tuşuna bas; süre salise hassasiyetinde akmaya başlar. Aynı tuş kronometreyi durdurur, tekrar basınca kaldığı yerden devam eder. Çalışırken <b>Tur</b> düğmesi ya da <span class="kbd">L</span> tuşu o ana kadarki turu kaydeder. Kronometre durmuşken <b>Sıfırla</b> ya da <span class="kbd">R</span> her şeyi temizler. Telefonda düğmeler başparmakla rahat basılacak büyüklüktedir.</p>
          <p>Ekranın ortasındaki 60 çizgilik şerit, içinde bulunduğun dakikanın saniyelerini gösterir. Uzaktan bakınca bile kaçıncı saniyede olduğunu anlarsın. Sağ üstteki düğme ya da <span class="kbd">F</span> tuşu kronometreyi <b>tam ekran</b> yapar. Spor salonunda, sınıfta ya da sahnede projeksiyona yansıtmak için idealdir.</p>

          <h2>Tur süresi ve ara süre farkı</h2>
          <p>Tur tablosunda her satır iki değer gösterir:</p>
          <ul>
            <li><b>Tur süresi:</b> Bir önceki tur kaydından bu kayda kadar geçen süre. Koşuda her turu kaç saniyede tamamladığını gösterir.</li>
            <li><b>Ara süre (split):</b> Kronometre başladığından beri geçen toplam süre. Yarışlarda "5. km'yi 27:40'ta geçti" denirken kastedilen budur.</li>
          </ul>
          <p>En hızlı tur yeşil, en yavaş tur kırmızı renkte işaretlenir. Sağdaki panel ortalama tur süresini de hesaplar. Antrenman sonunda turları <b>Kopyala</b> ile not uygulamana yapıştırabilir ya da <b>CSV indir</b> ile Excel ve Google E-Tablolar'da açabilirsin.</p>

          <h2>Ne kadar hassas?</h2>
          <p>Kronometre ekran yenileme hızında, yani saniyede 60 kez ya da daha sık güncellenir. Süre ise tarayıcının yüksek çözünürlüklü saatinden okunur. Ekranda saliseyi (saniyenin yüzde birini) görürsün, kayıtlar milisaniye hassasiyetinde tutulur. Başka sekmeye geçtiğinde tarayıcı ekranı güncellemeyi yavaşlatır ama süre saymaya devam eder. Geri döndüğünde doğru değeri görürsün. Kronometrenin durumu bu cihazda saklandığı için sayfayı yenilesen bile süre kaybolmaz.</p>
          <table>
            <tr><th>Kullanım</th><th>İpucu</th></tr>
            <tr><td>Koşu ve yüzme antrenmanı</td><td>Her tur sonunda L tuşuna ya da Tur düğmesine bas</td></tr>
            <tr><td>Sunum provası</td><td>Her slayt geçişinde tur al, hangi bölümün uzadığını gör</td></tr>
            <tr><td>Sınav ve deneme çözümü</td><td>Her bölüm bitince tur al, soru başına süreyi hesapla</td></tr>
            <tr><td>Yemek ve deney</td><td>Belirli bir süreyi geriye saymak için geri sayım daha uygun</td></tr>
          </table>
          <p>Belirli bir süreden geriye saymak istiyorsan <a href="/geri-sayim/">geri sayım sayacı</a> alarm da çalar. Konuşma metninin kaç dakika süreceğini tahmin etmek için <a href="/kelime-sayaci/">kelime sayacı</a> konuşma süresini hesaplar.</p>
          <h2>Kronometre ile zamanlayıcı farkı</h2>
          <p>Kronometre sıfırdan yukarı sayar ve bir işin ne kadar sürdüğünü ölçer. Zamanlayıcı ise belirlediğin süreden aşağı sayar ve bitince uyarır. Koşu turu, tepki süresi, deney ya da sunum provası gibi "ne kadar sürdü?" sorusunun cevabı kronometredir. "Şu kadar süre sonra haber ver" diyorsan geri sayım gerekir. Bu sayfa telefonda da tam çalışır: tarayıcı menüsünden "Ana ekrana ekle" dersen uygulama gibi tek dokunuşla açılır. Uzun ölçümlerde ekranın kararmaması için telefonunun otomatik kilit süresini uzatabilirsin. Kronometre çalışırken sekme başlığında da geçen süre yazar; başka sekmede olsan bile süreyi görürsün.</p>
          <h2>Sporda ara süre takibi</h2>
          <p>Pist koşusunda her 400 metrede, yüzmede her havuz boyunda tur al. Antrenman bitince tabloyu CSV olarak indir ve haftalık gelişimini bir tabloda karşılaştır. En hızlı ve en yavaş tur arasındaki fark ne kadar küçükse temponu o kadar dengeli koruyorsun demektir. Interval antrenmanında dinlenme sürelerini de ayrı tur olarak kaydedebilirsin.</p>`,
  faq: [
    ["Tur (lap) kaydı tutabilir miyim?", "Evet, her tur süresi ve toplam ara süre liste halinde kaydedilir. En hızlı ve en yavaş tur işaretlenir; turları kopyalayabilir veya CSV olarak indirebilirsin."],
    ["Sekmeyi değiştirirsem süre durur mu?", "Hayır. Başka sekmeye geçince süre doğru saymaya devam eder. Durum bu cihazda saklandığı için sayfayı yenilesen bile kronometre kaldığı yerden sürer."],
    ["Klavye kısayolu var mı?", "Evet. Boşluk tuşu başlatır ve durdurur, L tur alır, R sıfırlar, F tam ekran yapar."],
    ["Kronometre salise gösteriyor mu?", "Evet, ekranda saniyenin yüzde biri (salise) gösterilir. Tur kayıtları milisaniye hassasiyetinde tutulur."]
  ]
};
