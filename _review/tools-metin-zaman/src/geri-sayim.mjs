export default {
  cat: "zaman",
  title: "Geri Sayım Sayacı – Online Alarmlı Zamanlayıcı",
  description: "Dakika ve saniye gir, alarmlı geri sayımı başlat ya da bir tarihe kaç gün kaldığını say. Sınav, yemek ve sunumlar için paylaşılabilir sayaç.",
  ogTitle: "Geri Sayım Sayacı — alarmlı zamanlayıcı ve tarihe geri sayım",
  ogDescription: "Hazır süreler, sesli alarm, tam ekran ve paylaşılabilir link. Yılbaşına, sınava ya da düğüne kaç gün kaldığını say.",
  appName: "Online Geri Sayım Sayacı",
  crumb: "Geri sayım",
  h1: "Geri sayım sayacı",
  lead: "Süre gir, başlat; bitince alarm çalar ve sekme başlığı yanıp söner. Ya da bir tarih seç, kaç gün kaldığını say. Her sayacı tek linkle paylaşabilirsin.",
  scripts: ["/geri-sayim/app.js"],
  style: `
  .cd-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 18px; }
  .cd { display: grid; gap: 20px; }
  .cd-stage { position: relative; display: grid; place-items: center; padding: clamp(10px, 2vw, 20px) 0; }
  .ring { width: min(100%, 400px); aspect-ratio: 1; position: relative; display: grid; place-items: center; }
  .ring svg { position: absolute; inset: 0; width: 100%; height: 100%; transform: rotate(-90deg); }
  .ring .trk { stroke: var(--surface-2); }
  .ring .bar { stroke: var(--accent); stroke-linecap: round; transition: stroke .3s; }
  .cd[data-warn="1"] .ring .bar { stroke: var(--amber); }
  .cd[data-done="1"] .ring .bar { stroke: var(--danger); }
  .ring-in { position: relative; display: grid; justify-items: center; gap: 8px; text-align: center; padding: 0 12%; }
  .cd-label { font: 500 var(--fs-xs)/1.2 var(--f-mono); letter-spacing: .1em; text-transform: uppercase; color: var(--muted); max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .cd-time { font: 600 clamp(2.6rem, 1.2rem + 6vw, 5.2rem)/1 var(--f-mono); letter-spacing: -0.04em; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .cd-time.is-long { font-size: clamp(2rem, 1rem + 4.4vw, 3.9rem); }
  .cd-sub { font: 500 var(--fs-sm)/1.3 var(--f-mono); color: var(--text-2); min-height: 1.3em; }
  .cd[data-done="1"] .cd-time { color: var(--danger); animation: blink 1s steps(2, start) infinite; }
  @keyframes blink { to { opacity: .35; } }
  .cd-days { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: var(--line); border: 1px solid var(--line); border-radius: var(--r-lg); overflow: hidden; width: 100%; }
  .cd-days div { background: var(--bg-sunk); padding: 16px 10px 12px; text-align: center; min-width: 0; }
  .cd-days b { display: block; font: 600 clamp(2rem, 1rem + 4vw, 4rem)/1 var(--f-mono); letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
  .cd-days span { font: 500 var(--fs-xs)/1.2 var(--f-mono); letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
  .cd-days div:first-child b { color: var(--accent); }
  .cd-ctrl { display: grid; grid-template-columns: 1fr 1.5fr 1fr; gap: 10px; }
  .cd-ctrl .btn { min-height: 58px; font-size: var(--fs-md); border-radius: var(--r-lg); }
  .btn--stop { --_bg: var(--danger); --_fg: #fff; --_bd: var(--danger); }
  .cd-tools { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
  .hms { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
  .hms .field label { font: 500 var(--fs-xs)/1 var(--f-mono); letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
  .hms .input { font: 600 clamp(1.6rem, 1.2rem + 1.6vw, 2.4rem)/1 var(--f-mono); text-align: center; min-height: 72px; padding: 6px; }
  .presets { display: flex; flex-wrap: wrap; gap: 8px; }
  .chip { min-height: 40px; padding: 6px 14px; border-radius: 999px; border: 1px solid var(--line-strong); background: transparent; font: 600 var(--fs-sm)/1 var(--f-mono); cursor: pointer; color: var(--text-2); }
  .chip:hover { border-color: var(--accent); color: var(--accent); }
  .presets-row { justify-content: center; }
  @media (max-width: 620px) { .presets-row { flex-wrap: nowrap; justify-content: flex-start; overflow-x: auto; scrollbar-width: none; margin-inline: -4px; padding: 2px 4px; scroll-snap-type: x proximity; } .presets-row::-webkit-scrollbar { display: none; } .presets-row .chip { flex: none; scroll-snap-align: start; } }
  .setup { display: grid; gap: 14px; padding-top: 18px; border-top: 1px solid var(--line); }
  .date-row { display: grid; grid-template-columns: 1.3fr 1fr; gap: 10px; }
  @media (max-width: 520px) { .ring { width: min(100%, 220px); } .date-row { grid-template-columns: 1fr; } .cd-ctrl { grid-template-columns: 1fr 1fr; } .cd-ctrl #startBtn { grid-column: 1 / -1; order: -1; } }
  .cd:fullscreen { background: var(--bg); padding: 4vh 4vw; align-content: center; justify-items: center; }
  .cd:fullscreen .ring { width: min(80vh, 90vw); }
  .cd:fullscreen .cd-time { font-size: min(12vw, 14vh); }
  .cd:fullscreen .cd-days { width: min(1100px, 92vw); }
  .cd:fullscreen .cd-days b { font-size: min(10vw, 18vh); }
  .cd:fullscreen .setup { display: none; }
  .cd:fullscreen .cd-ctrl, .cd:fullscreen .cd-tools { width: min(720px, 100%); }
  .share { display: grid; gap: 8px; }
  .share .input { font: 500 var(--fs-xs)/1.3 var(--f-mono); min-height: 40px; }
  .vol { display: flex; align-items: center; gap: 10px; }
  @media (prefers-reduced-motion: reduce) { .cd[data-done="1"] .cd-time { animation: none; } .ring .bar { transition: none; } }
  `,
  main: `
        <div class="panel">
          <div class="cd-top">
            <div class="seg" role="group" aria-label="Sayaç türü">
              <button type="button" data-mode="timer" aria-pressed="true">Zamanlayıcı</button>
              <button type="button" data-mode="date" aria-pressed="false">Tarihe geri sayım</button>
            </div>
            <button type="button" class="btn btn--sm btn--ghost" id="soundBtn" aria-pressed="true">Ses açık</button>
          </div>

          <div class="cd" id="cd" data-done="0">
            <div class="cd-stage" id="ringStage">
              <div class="ring">
                <svg viewBox="0 0 200 200" aria-hidden="true"><circle class="trk" cx="100" cy="100" r="92" fill="none" stroke-width="6"/><circle class="bar" id="bar" cx="100" cy="100" r="92" fill="none" stroke-width="6" stroke-dasharray="578.05" stroke-dashoffset="0"/></svg>
                <div class="ring-in">
                  <span class="cd-label" id="label">Zamanlayıcı</span>
                  <div class="cd-time" id="time" role="timer" aria-live="off">05:00</div>
                  <span class="cd-sub" id="sub">&nbsp;</span>
                </div>
              </div>
            </div>
            <div class="presets presets-row" id="presets" aria-label="Hazır süreler">
                <button type="button" class="chip" data-t="60">1 dk</button><button type="button" class="chip" data-t="180">3 dk</button><button type="button" class="chip" data-t="300">5 dk</button><button type="button" class="chip" data-t="600">10 dk</button><button type="button" class="chip" data-t="900">15 dk</button><button type="button" class="chip" data-t="1500" data-l="Pomodoro">25 dk</button><button type="button" class="chip" data-t="1800">30 dk</button><button type="button" class="chip" data-t="2700">45 dk</button><button type="button" class="chip" data-t="3600">1 sa</button>
              </div>
            <div class="cd-days" id="days" hidden>
              <div><b id="dd">0</b><span>Gün</span></div>
              <div><b id="dh">00</b><span>Saat</span></div>
              <div><b id="dm">00</b><span>Dakika</span></div>
              <div><b id="ds">00</b><span>Saniye</span></div>
            </div>

            <div class="cd-ctrl" id="ctrl">
              <button type="button" class="btn btn--lg" id="resetBtn">Sıfırla</button>
              <button type="button" class="btn btn--lg btn--primary" id="startBtn">Başlat</button>
              <button type="button" class="btn btn--lg" id="plusBtn">+1 dk</button>
            </div>
            <div class="cd-tools">
              <button type="button" class="btn btn--sm btn--ghost" id="fsBtn">Tam ekran</button>
              <button type="button" class="btn btn--sm btn--ghost" id="testBtn">Alarmı dene</button>
              <button type="button" class="btn btn--sm btn--ghost" id="shareBtn">Linki kopyala</button>
            </div>
            <div class="setup" id="timerSetup">
              <div class="hms">
                <div class="field"><label for="h">Saat</label><input id="h" class="input" type="number" min="0" max="99" value="0" inputmode="numeric"></div>
                <div class="field"><label for="m">Dakika</label><input id="m" class="input" type="number" min="0" max="59" value="5" inputmode="numeric"></div>
                <div class="field"><label for="s">Saniye</label><input id="s" class="input" type="number" min="0" max="59" value="0" inputmode="numeric"></div>
              </div>
            </div>

            <div class="setup" id="dateSetup" hidden>
              <div class="field"><label for="title">Etkinlik adı</label><input id="title" class="input" maxlength="60" placeholder="Örn. Yılbaşı, YKS, düğünümüz" autocomplete="off"></div>
              <div class="date-row">
                <div class="field"><label for="date">Tarih</label><input id="date" class="input" type="date"></div>
                <div class="field"><label for="clock">Saat</label><input id="clock" class="input" type="time" value="00:00"></div>
              </div>
              <div class="presets" id="datePresets"></div>
            </div>

          </div>
        </div>`,
  aside: `
        <div class="panel">
          <h2 class="panel-title">Paylaşılabilir link</h2>
          <div class="share">
            <input id="shareUrl" class="input" readonly aria-label="Paylaşım linki">
            <label class="check"><input type="checkbox" id="autoStart"> Link açılınca otomatik başlasın</label>
            <button type="button" class="btn btn--sm btn--primary" id="shareCopy">Kopyala</button>
          </div>
        </div>
        <div class="panel">
          <h2 class="panel-title">Alarm</h2>
          <div class="field">
            <label for="tone">Ses</label>
            <select id="tone" class="select"><option value="beep">Bip bip (klasik)</option><option value="bell">Zil</option><option value="soft">Yumuşak</option></select>
          </div>
          <div class="field" style="margin-top:12px">
            <label for="vol">Ses düzeyi</label>
            <input id="vol" type="range" min="0" max="100" value="70">
          </div>
        </div>`,
  prose: `
          <h2>Geri sayım sayacı nasıl kullanılır?</h2>
          <p><b>Zamanlayıcı</b> sekmesinde saat, dakika ve saniyeyi yaz, <b>Başlat</b>'a bas. Hazır sürelerden birine dokunursan sayaç o süreyle hemen başlar: 1, 3, 5, 10, 15, 25 (pomodoro), 30, 45 dakika ya da 1 saat. Çalışırken <b>+1 dk</b> süreye bir dakika ekler, <b>Duraklat</b> sayacı dondurur. Süre bitince seçtiğin alarm sesi çalar, ekrandaki rakamlar kırmızı yanıp söner. Başka sekmedeysen sekme başlığı "Süre doldu!" diye uyarır. Alarmı durdurmak için düğmeye bas ya da <span class="kbd">Boşluk</span> tuşunu kullan.</p>
          <p>Tarayıcılar, sayfayla hiç etkileşim olmadan ses çalınmasına izin vermez. Bu yüzden sayacı en az bir kez düğmeyle başlatman gerekir. Sesi önceden kontrol etmek için <b>Alarmı dene</b> düğmesini kullan.</p>

          <h2>Bir tarihe kaç gün kaldı?</h2>
          <p><b>Tarihe geri sayım</b> sekmesinde etkinliğe bir ad ver, tarih ve saati seç. Sayaç kalan süreyi gün, saat, dakika ve saniye olarak gösterir. Yılbaşı, 23 Nisan, 29 Ekim gibi hazır tarihler bir sonraki tarihe göre otomatik ayarlanır. Sınava, düğüne, tatile ya da bir ürün lansmanına ne kadar kaldığını takip etmek için idealdir. Tarih geçtiyse sayaç ne kadar zaman geçtiğini gösterir.</p>

          <h2>Sayacı link ile paylaş</h2>
          <p>Ayarladığın her sayaç bir linke dönüşür. Sağdaki <b>Paylaşılabilir link</b> kutusundaki adresi kopyalayıp WhatsApp grubuna ya da sunum notlarına yapıştırabilirsin. Linki açan herkes aynı sayacı görür. Tarih sayaçları herkes için aynı ana göre sayar. Zamanlayıcı linkinde "otomatik başlasın" seçeneği açıksa sayaç sayfa açılır açılmaz başlar. Örneğin bir derste "10 dakika ara" linkini projeksiyona yansıtmak tek tık sürer.</p>
          <table>
            <tr><th>Kullanım</th><th>Önerilen süre</th></tr>
            <tr><td>Pomodoro çalışma bloğu</td><td>25 dk çalışma + 5 dk mola</td></tr>
            <tr><td>Rafadan yumurta</td><td>3-4 dk (kaynadıktan sonra)</td></tr>
            <tr><td>Kısa sunum (pecha kucha)</td><td>6 dk 40 sn</td></tr>
            <tr><td>Toplantı molası</td><td>10 dk</td></tr>
            <tr><td>Deneme sınavı bölümü</td><td>Sınav kılavuzundaki süre</td></tr>
          </table>

          <h2>Ekran kapanırsa ne olur?</h2>
          <p>Sayaç bitiş anını sistem saatine göre hesaplar. Sekmeyi arka plana alsan ya da telefon ekranı kararsa bile geri döndüğünde doğru süreyi gösterir. Ancak telefonlar uyku modunda tarayıcıyı tamamen durdurabilir; bu durumda alarm ekran açılınca çalar. Önemli alarmlarda ekranı açık tut ya da <b>Tam ekran</b> modunu kullan. Geçen süreyi ölçmek istersen <a href="/kronometre/">online kronometre</a> tur da tutar.</p>
          <h2>Pomodoro tekniği</h2>
          <p>Pomodoro, 25 dakikalık odaklı çalışma blokları ve aralarına konan 5 dakikalık kısa molalardan oluşan bir zaman yönetimi yöntemidir. Dört blokta bir 15-30 dakikalık uzun mola verilir. Hazır süreler arasındaki 25 dk düğmesi bir pomodoro başlatır; bittiğinde alarm çalar, 5 dk düğmesiyle molanı başlatırsın. Ders çalışırken telefonu başka odaya koyup bilgisayarda bu sayfayı tam ekran açmak, bildirimlerden uzak kalmanın en basit yoludur. Pomodoro sayısını bir kâğıda çentik atarak tutarsan gün sonunda gerçekte kaç saat odaklandığını da görürsün.</p>
          <h2>Doğum günü, düğün ya da sınav sayacı</h2>
          <p>Tarihe geri sayım sekmesinde etkinliğe ad verip linki paylaşırsan, linki açan herkes aynı sayacı görür: "Ayşe'nin doğum gününe 12 gün". Linki WhatsApp grubunun açıklamasına koyarsan herkes tek dokunuşla kaç gün kaldığına bakar. Sınava hazırlanıyorsan sınav tarihini girip sayfayı tarayıcının yer imlerine ekle; her açtığında kalan günü görürsün.</p>`,
  faq: [
    ["Süre bitince uyarı veriyor mu?", "Evet, süre dolduğunda sesli alarm çalar, rakamlar yanıp söner ve sekme başlığı \"Süre doldu!\" diye değişir. Telefon destekliyorsa titreşim de verir."],
    ["Bir tarihe kaç gün kaldığını sayabilir miyim?", "Evet, hedef tarih ve saati gir; gün, saat, dakika ve saniye olarak geri sayar. Yılbaşı, 23 Nisan ve 29 Ekim için hazır seçenekler vardır."],
    ["Ekran kapanırsa süre bozulur mu?", "Hayır, süre sistem saatine göre hesaplandığı için arka planda doğru kalır. Telefon uyku moduna geçerse alarm ekran açıldığında çalabilir."],
    ["Geri sayımı başkalarıyla paylaşabilir miyim?", "Evet. Paylaşılabilir link kutusundaki adresi kopyala; linki açan herkes aynı sayacı görür. İstersen sayaç link açılınca otomatik başlar."]
  ]
};
