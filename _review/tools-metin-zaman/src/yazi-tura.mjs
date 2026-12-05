export default {
  cat: "eglence",
  title: "Yazı Tura At – Online Para Atma (Yazı mı Tura mı?)",
  description: "Sanal parayı at: yazı mı tura mı? 1-10 para aynı anda, seri ve istatistik, sesli 3D animasyon. Her atışta şans tam yarı yarıya; ücretsiz ve kayıtsız.",
  ogTitle: "Yazı Tura At — 3D online para atma",
  ogDescription: "Adil %50 rastgelelik, 3D para animasyonu, atış geçmişi, seri ve istatistik. 1-10 para aynı anda.",
  appName: "Online Yazı Tura",
  appCategory: "GameApplication",
  crumb: "Yazı tura",
  h1: "Yazı tura at",
  lead: "Parayı at, yazı mı tura mı gör. Her atışı tarayıcının güvenli rastgele sayı üreteci belirler; şans tam yarı yarıya. Geçmiş, seri ve istatistik yanda.",
  scripts: ["/rastgele-sayi-uretici/rastgele.js", "/yazi-tura/app.js"],
  style: `
  .yt-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
  .yt-top .select { width: auto; min-height: 40px; font-size: var(--fs-sm); }
  .table { position: relative; margin-top: 16px; border-radius: var(--r-xl); min-height: 360px; display: grid; place-items: center; padding: 40px 16px 28px;
    background: radial-gradient(70% 60% at 50% 45%, color-mix(in srgb, var(--accent) 10%, var(--bg-sunk)), var(--bg-sunk)); border: 1px solid var(--line); overflow: hidden; cursor: pointer; }
  .coins { display: flex; flex-wrap: wrap; gap: 26px 22px; justify-content: center; align-items: center; perspective: 900px; }
  .slot { display: grid; justify-items: center; gap: 14px; }
  .toss { width: var(--d, 180px); height: var(--d, 180px); perspective: calc(var(--d, 180px) * 4.5); }
  .coin { position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transform: rotateX(0deg); }
  .coin > div { position: absolute; inset: 0; border-radius: 50%; }
  .edge { background: #8f6a1c; }
  .face { backface-visibility: hidden; -webkit-backface-visibility: hidden; display: grid; place-items: center;
    background: radial-gradient(circle at 34% 28%, #fff1bf 0%, #f2cf6b 22%, #d9a93a 55%, #a87a1f 100%);
    box-shadow: inset 0 0 0 calc(var(--d, 180px) * .035) #b8892a, inset 0 0 0 calc(var(--d, 180px) * .05) #f6dc8a, inset 0 0 calc(var(--d, 180px) * .12) rgba(90, 60, 0, .35); }
  .face::before { content: ""; position: absolute; inset: 9%; border-radius: 50%; border: 1px dashed rgba(110, 75, 5, .45); }
  .face.back { transform: rotateX(180deg); background: radial-gradient(circle at 34% 28%, #ffffff 0%, #e7e7e3 22%, #bdbdb6 58%, #8d8d86 100%);
    box-shadow: inset 0 0 0 calc(var(--d, 180px) * .035) #9a9a92, inset 0 0 0 calc(var(--d, 180px) * .05) #f2f2ee, inset 0 0 calc(var(--d, 180px) * .12) rgba(40, 40, 40, .3); }
  .face.back::before { border-color: rgba(60, 60, 55, .4); }
  .face b { font: 700 calc(var(--d, 180px) * .42)/1 var(--f-display); letter-spacing: -0.04em; color: rgba(95, 62, 0, .82); text-shadow: 0 1px 0 rgba(255, 240, 190, .8), 0 -1px 0 rgba(80, 50, 0, .35); }
  .face.back b { color: rgba(45, 45, 42, .8); text-shadow: 0 1px 0 rgba(255, 255, 255, .8), 0 -1px 0 rgba(0, 0, 0, .25); }
  .face small { position: absolute; bottom: 19%; font: 700 calc(var(--d, 180px) * .075)/1 var(--f-mono); letter-spacing: .22em; color: rgba(95, 62, 0, .75); }
  .face.back small { color: rgba(45, 45, 42, .75); }
  .shadow { width: calc(var(--d, 180px) * .8); height: calc(var(--d, 180px) * .1); border-radius: 50%; background: radial-gradient(rgba(0,0,0,.35), transparent 70%); }
  .tag-res { font: 700 var(--fs-sm)/1 var(--f-mono); letter-spacing: .12em; color: var(--muted); min-height: 1em; }
  .tag-res.is-y { color: #b8892a; } .tag-res.is-t { color: var(--text-2); }
  :root:not([data-theme="light"]) .tag-res.is-y { color: #f2cf6b; }
  .verdict { position: absolute; top: 14px; left: 0; right: 0; text-align: center; font: 700 var(--fs-2xl)/1 var(--f-display); letter-spacing: -0.02em; pointer-events: none; }
  .yt-ctrl { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 10px; margin-top: 16px; }
  .yt-ctrl .btn--primary { min-height: 58px; font-size: var(--fs-md); }
  .yt-ctrl .btn { min-height: 58px; }
  .stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1px; background: var(--line); border: 1px solid var(--line); border-radius: var(--r-lg); overflow: hidden; }
  .stats div { background: var(--bg-sunk); padding: 12px; text-align: center; }
  .stats b { display: block; font: 700 var(--fs-xl)/1.1 var(--f-display); font-variant-numeric: tabular-nums; }
  .stats span { font: 500 10px/1.2 var(--f-mono); letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
  .ratio { display: flex; height: 10px; border-radius: 99px; overflow: hidden; background: var(--surface-2); margin: 14px 0 6px; }
  .ratio i { display: block; height: 100%; transition: width .4s var(--ease); }
  .ratio .ry { background: #d9a93a; } .ratio .rt { background: #9a9a92; }
  .ratio-l { display: flex; justify-content: space-between; font: 500 var(--fs-xs)/1 var(--f-mono); color: var(--muted); }
  .chips { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 14px; }
  .chips span { width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; font: 700 11px/1 var(--f-mono); color: #3d2a00; background: #e9bf55; }
  .chips span.t { background: #c9c9c2; color: #2a2a28; }
  .kv { display: grid; margin: 12px 0 0; }
  .kv div { display: flex; justify-content: space-between; gap: 12px; padding: 8px 0; border-bottom: 1px solid var(--line); font-size: var(--fs-sm); }
  .kv div:last-child { border-bottom: 0; }
  .kv dt { color: var(--muted); }
  .kv dd { margin: 0; font: 600 var(--fs-sm)/1.3 var(--f-mono); }
  `,
  main: `
        <div class="panel">
          <div class="yt-top">
            <label class="check" for="count" style="gap:10px">Para sayısı
              <select id="count" class="select"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6</option><option>7</option><option>8</option><option>9</option><option>10</option></select>
            </label>
            <button type="button" class="btn btn--sm btn--ghost" id="soundBtn" aria-pressed="true">Ses açık</button>
          </div>
          <div class="table" id="table" role="button" tabindex="-1" aria-label="Parayı at">
            <div class="verdict" id="verdict" aria-live="polite"></div>
            <div class="coins" id="coins"></div>
          </div>
          <div class="yt-ctrl">
            <button type="button" class="btn btn--primary btn--lg" id="flip">Parayı at <span class="kbd" style="margin-left:6px;border-color:currentColor;color:inherit;opacity:.7">Boşluk</span></button>
            <button type="button" class="btn btn--lg" id="reset">Sıfırla</button>
          </div>
        </div>`,
  aside: `
        <div class="panel">
          <h2 class="panel-title">İstatistik</h2>
          <div class="stats">
            <div><b id="sTotal">0</b><span>Atış</span></div>
            <div><b id="sY">0</b><span>Yazı</span></div>
            <div><b id="sT">0</b><span>Tura</span></div>
          </div>
          <div class="ratio" aria-hidden="true"><i class="ry" id="rY" style="width:50%"></i><i class="rt" id="rT" style="width:50%"></i></div>
          <div class="ratio-l"><span id="pY">%50 yazı</span><span id="pT">%50 tura</span></div>
          <dl class="kv">
            <div><dt>Şu anki seri</dt><dd id="sStreak">—</dd></div>
            <div><dt>En uzun seri</dt><dd id="sLong">—</dd></div>
          </dl>
          <div class="chips" id="chips" aria-label="Son atışlar"></div>
        </div>`,
  prose: `
          <h2>Online yazı tura nasıl atılır?</h2>
          <p><b>Parayı at</b> düğmesine, masanın üstüne ya da klavyede <span class="kbd">Boşluk</span> tuşuna bas. Para havaya kalkar, döner ve bir yüzü üstte kalacak şekilde düşer. Altın renkli <b>Y</b> yüzü yazıyı, gümüş renkli <b>T</b> yüzü turayı gösterir. Sonuç parayla birlikte üstte de yazılır. Birden çok para atmak istersen üstteki menüden 2-10 arası seç; hepsi aynı anda atılır ve kaç yazı, kaç tura geldiği ayrıca gösterilir.</p>

          <h2>Online yazı tura adil mi?</h2>
          <p>Evet, gerçek bir paradan bile daha adil. Fizik deneyleri, elle atılan bir paranın atıldığı yüzü üstte getirme eğiliminin yaklaşık %51 olduğunu gösteriyor. Bu araçta sonuç, para dönmeye başlamadan önce tarayıcının kriptografik rastgele üreteciyle (<code>crypto.getRandomValues</code>) belirlenir. Her atışta yazı ve tura olasılığı tam %50'dir. Animasyon sadece bu sonucu gösterir. Bir önceki atışın sonucu, bir sonrakini hiçbir şekilde etkilemez.</p>

          <h2>İstatistik ve seriler</h2>
          <p>Sağdaki panel kaç kez attığını, kaç yazı ve kaç tura geldiğini, oranlarını ve son atışları gösterir. <b>Şu anki seri</b> aynı sonucun art arda kaç kez geldiğini, <b>en uzun seri</b> ise oturumdaki rekoru tutar. Az sayıda atışta oranların %50'den sapması normaldir. 10 atışta 7 yazı gelmesi şaşırtıcı değildir, ama atış sayısı arttıkça oran %50'ye yaklaşır. Buna büyük sayılar yasası denir.</p>
          <table>
            <tr><th>Durum</th><th>Olasılık</th></tr>
            <tr><td>Tek atışta yazı</td><td>%50</td></tr>
            <tr><td>Art arda 3 yazı</td><td>%12,5 (1/8)</td></tr>
            <tr><td>Art arda 5 aynı sonuç (yazı ya da tura)</td><td>%6,25 (1/16)</td></tr>
            <tr><td>10 atışta tam 5 yazı</td><td>%24,6</td></tr>
            <tr><td>Art arda 10 yazı</td><td>%0,098 (1/1024)</td></tr>
          </table>
          <p>"Beş kez tura geldi, sıradaki kesin yazı" düşüncesi yaygın bir yanılgıdır; adı <b>kumarbaz yanılgısıdır</b>. Para önceki sonuçları hatırlamaz. Altıncı atışta da şans yine yarı yarıyadır.</p>

          <h2>Ne zaman yazı tura atılır?</h2>
          <p>Maç başında kale ya da top seçimi, iki seçenek arasında karar verme ve oyunlarda sıra belirleme için kullanılır. İkiden fazla seçenek varsa <a href="/cark-cevir/">çark çevir</a> daha uygun. Bir listeden kazanan seçmek için <a href="/kura-cekme/">kura çekme</a>, zar ya da sayı için <a href="/rastgele-sayi-uretici/">rastgele sayı üretici</a> kullanabilirsin.</p>
          <h2>Birden fazla para atmak</h2>
          <p>Aynı anda iki para atınca dört eşit olasılıklı sonuç elde edersin: YY, YT, TY, TT. Bu, dört seçenek arasında karar vermenin basit bir yoludur. Olasılık dersinde deney yapmak için 10 para birden atıp sonuçları sayabilir, istatistik panelinde oranların zamanla %50'ye nasıl yaklaştığını izleyebilirsin. Öğretmenler için iyi bir sınıf etkinliğidir: her öğrenci 20 atış yapar, sonuçlar tahtada toplanır ve büyük sayılar yasası canlı olarak görülür.</p>
          <h2>Telefonda kullanım</h2>
          <p>Sayfa telefonda da aynı şekilde çalışır: paraya dokunman yeterli. Para sesi telefonun sessiz modundan etkilenebilir; istersen üstteki düğmeyle sesi tamamen kapatabilirsin. Atış geçmişi bu cihazda saklanır, sayfayı kapatıp açtığında istatistiklerin yerinde olur. <b>Sıfırla</b> düğmesi tüm sayaçları temizler.</p>
          <h2>Maç başında yazı tura</h2>
          <p>Halı sahada ya da masa oyununda parayı atmadan önce kimin yazı, kimin tura seçtiğini yüksek sesle belirle. Telefonu masaya koyup ekrana dokunmak herkesin sonucu aynı anda görmesini sağlar. Tartışmaya yer kalmasın diye "üç atışın ikisi" kuralı da koyabilirsin; istatistik paneli kaç kez yazı ve tura geldiğini zaten sayar.</p>`,
  faq: [
    ["Online yazı tura adil mi?", "Evet, her atışta yazı ve tura gelme olasılığı tam %50'dir. Sonuç tarayıcının kriptografik rastgele sayı üreteciyle belirlenir."],
    ["Atış geçmişini görebilir miyim?", "Evet, kaç kez yazı ve tura geldiği sayaçta gösterilir. Son atışlar, şu anki seri ve en uzun seri de yan panelde listelenir."],
    ["Birden fazla para atabilir miyim?", "Evet, aynı anda 1–10 para atabilirsin. Her para birbirinden bağımsız olarak atılır."],
    ["Yazı hangisi, tura hangisi?", "Bu araçta altın renkli Y yüzü yazıyı, gümüş renkli T yüzü turayı gösterir. Sonuç ayrıca para üzerinde ve ekranın üstünde yazıyla belirtilir."]
  ]
};
