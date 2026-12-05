export default {
  cat: "eglence",
  title: "Rastgele Sayı Üretici – Aralıktan Sayı Seç",
  description: "Belirlediğin aralıkta tekrarsız ya da tekrarlı rastgele sayılar üret. Çekiliş, loto ve oyunlar için ücretsiz rastgele sayı seçici; zar atma modu da var.",
  ogTitle: "Rastgele Sayı Üretici — aralık, tekrarsız, loto ve zar",
  ogDescription: "1-100 arası sayı, tekrarsız çoklu seçim, Sayısal Loto ve Şans Topu kuponu, sanal zar. Kriptografik rastgelelik.",
  appName: "Rastgele Sayı Üretici",
  crumb: "Rastgele sayı üretici",
  h1: "Rastgele sayı üretici",
  lead: "Aralığı belirle, kaç sayı istediğini yaz, üret. Tekrarsız seçim, sıralama, ondalık sayılar, loto kuponları ve sanal zar tek ekranda.",
  scripts: ["/rastgele-sayi-uretici/rastgele.js", "/rastgele-sayi-uretici/app.js"],
  style: `
  .rn-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 16px; }
  .rn-fields { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
  @media (max-width: 640px) { .rn-fields { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  .rn-fields .input { font: 600 var(--fs-lg)/1 var(--f-mono); text-align: center; }
  .rn-opts { display: flex; flex-wrap: wrap; gap: 10px 20px; margin-top: 14px; align-items: center; }
  .presets { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
  .chip { min-height: 38px; padding: 6px 13px; border-radius: 999px; border: 1px solid var(--line-strong); background: transparent; font: 600 var(--fs-xs)/1 var(--f-mono); cursor: pointer; color: var(--text-2); }
  .chip:hover { border-color: var(--accent); color: var(--accent); }
  .go { margin-top: 18px; min-height: 58px; width: 100%; font-size: var(--fs-md); }
  .out { margin-top: 18px; min-height: 180px; border-radius: var(--r-xl); background: var(--bg-sunk); border: 1px solid var(--line); padding: clamp(18px, 3vw, 30px); display: grid; place-items: center; gap: 14px; position: relative; overflow: hidden; }
  .out::before { content: ""; position: absolute; inset: 0; background-image: radial-gradient(var(--line-strong) 1px, transparent 1px); background-size: 18px 18px; opacity: .45; mask-image: radial-gradient(ellipse at center, #000 10%, transparent 70%); pointer-events: none; }
  .big { position: relative; font: 700 clamp(4rem, 2rem + 10vw, 9rem)/1 var(--f-mono); letter-spacing: -0.05em; font-variant-numeric: tabular-nums; color: var(--text); overflow-wrap: anywhere; text-align: center; }
  .big.is-rolling { color: var(--muted); }
  .balls { position: relative; display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; max-height: 420px; overflow: auto; padding: 4px; }
  .ball { min-width: 56px; height: 56px; padding: 0 10px; border-radius: 999px; display: grid; place-items: center; font: 700 var(--fs-lg)/1 var(--f-mono); font-variant-numeric: tabular-nums;
    background: radial-gradient(circle at 32% 28%, #ffffff, #e9e4d8 60%, #cfc8b8); color: #15171c; box-shadow: inset 0 -3px 6px rgba(0,0,0,.12), 0 6px 14px -6px rgba(0,0,0,.35); animation: drop .45s cubic-bezier(.2, 1.5, .4, 1) both; }
  .ball.is-bonus { background: radial-gradient(circle at 32% 28%, #ffe2a8, #ffb547 60%, #d48a14); }
  .ball.is-acc { background: radial-gradient(circle at 32% 28%, #d9f7c0, #9be564 60%, #67b52e); }
  .balls.is-small .ball { min-width: 44px; height: 44px; font-size: var(--fs-sm); }
  @keyframes drop { from { transform: translateY(-18px) scale(.6); opacity: 0; } }
  .out-meta { position: relative; font: 500 var(--fs-xs)/1.4 var(--f-mono); color: var(--muted); text-align: center; }
  .out-actions { position: relative; display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
  .dice { position: relative; display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; }
  .die { width: 84px; height: 84px; border-radius: 18px; background: linear-gradient(145deg, #fbf9f4, #e3ddcf); box-shadow: inset 0 -4px 0 rgba(0,0,0,.08), 0 10px 20px -8px rgba(0,0,0,.4); display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(3, 1fr); padding: 12px; gap: 2px; }
  .die i { width: 15px; height: 15px; border-radius: 50%; background: #15171c; place-self: center; visibility: hidden; }
  .die[data-v="1"] i:nth-child(5), .die[data-v="2"] i:nth-child(1), .die[data-v="2"] i:nth-child(9), .die[data-v="3"] i:nth-child(1), .die[data-v="3"] i:nth-child(5), .die[data-v="3"] i:nth-child(9),
  .die[data-v="4"] i:nth-child(1), .die[data-v="4"] i:nth-child(3), .die[data-v="4"] i:nth-child(7), .die[data-v="4"] i:nth-child(9),
  .die[data-v="5"] i:nth-child(1), .die[data-v="5"] i:nth-child(3), .die[data-v="5"] i:nth-child(5), .die[data-v="5"] i:nth-child(7), .die[data-v="5"] i:nth-child(9),
  .die[data-v="6"] i:nth-child(1), .die[data-v="6"] i:nth-child(3), .die[data-v="6"] i:nth-child(4), .die[data-v="6"] i:nth-child(6), .die[data-v="6"] i:nth-child(7), .die[data-v="6"] i:nth-child(9) { visibility: visible; }
  .die[data-v="1"] i:nth-child(5) { background: #d6342a; width: 20px; height: 20px; }
  .die.poly { display: grid; place-items: center; grid-template-columns: 1fr; grid-template-rows: 1fr; font: 700 2rem/1 var(--f-mono); color: #15171c; clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); border-radius: 0; }
  .die.rolling { animation: shake .5s ease-in-out; }
  @keyframes shake { 0% { transform: rotate(0) translateY(0); } 25% { transform: rotate(-25deg) translateY(-14px); } 50% { transform: rotate(18deg) translateY(-6px); } 75% { transform: rotate(-8deg) translateY(-10px); } 100% { transform: rotate(0) translateY(0); } }
  .hist { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; max-height: 380px; overflow: auto; }
  .hist li { display: flex; gap: 10px; justify-content: space-between; align-items: baseline; padding: 8px 10px; border-radius: 8px; background: var(--bg-sunk); font: 500 var(--fs-sm)/1.35 var(--f-mono); }
  .hist li span { min-width: 0; overflow-wrap: anywhere; }
  .hist li small { color: var(--muted); flex: none; font-size: var(--fs-xs); }
  @media (prefers-reduced-motion: reduce) { .ball, .die.rolling { animation: none; } }
  `,
  main: `
        <div class="panel">
          <div class="rn-top">
            <div class="seg" role="group" aria-label="Mod">
              <button type="button" data-mode="num" aria-pressed="true">Sayı</button>
              <button type="button" data-mode="dice" aria-pressed="false">Zar</button>
            </div>
          </div>
          <div id="numSet">
            <div class="rn-fields">
              <div class="field"><label for="min">En küçük</label><input id="min" class="input" type="number" value="1" inputmode="decimal"></div>
              <div class="field"><label for="max">En büyük</label><input id="max" class="input" type="number" value="100" inputmode="decimal"></div>
              <div class="field"><label for="cnt">Adet</label><input id="cnt" class="input" type="number" min="1" max="10000" value="1" inputmode="numeric"></div>
              <div class="field"><label for="dec">Ondalık</label><select id="dec" class="select" style="font-family:var(--f-mono);text-align:center"><option value="0">Tam sayı</option><option value="1">1 basamak</option><option value="2">2 basamak</option><option value="3">3 basamak</option></select></div>
            </div>
            <div class="rn-opts">
              <label class="check"><input type="checkbox" id="uniq" checked> Tekrar etmesin</label>
              <label class="check"><input type="checkbox" id="sort"> Küçükten büyüğe sırala</label>
            </div>
            <div class="presets" id="presets">
              <button type="button" class="chip" data-p="1,10,1">1-10</button>
              <button type="button" class="chip" data-p="1,100,1">1-100</button>
              <button type="button" class="chip" data-p="1,1000,1">1-1000</button>
              <button type="button" class="chip" data-p="loto">Sayısal Loto 6/90</button>
              <button type="button" class="chip" data-p="super">Süper Loto 6/60</button>
              <button type="button" class="chip" data-p="sans">Şans Topu 5/34+1/14</button>
              <button type="button" class="chip" data-p="on">On Numara 10/80</button>
            </div>
          </div>
          <div id="diceSet" hidden>
            <div class="rn-fields" style="grid-template-columns:repeat(2,minmax(0,1fr))">
              <div class="field"><label for="dn">Zar sayısı</label><select id="dn" class="select"><option>1</option><option selected>2</option><option>3</option><option>4</option><option>5</option><option>6</option></select></div>
              <div class="field"><label for="dt">Zar türü</label><select id="dt" class="select"><option value="6" selected>6 yüzlü (klasik)</option><option value="4">4 yüzlü</option><option value="8">8 yüzlü</option><option value="10">10 yüzlü</option><option value="12">12 yüzlü</option><option value="20">20 yüzlü</option></select></div>
            </div>
          </div>
          <button type="button" class="btn btn--primary btn--lg go" id="go">Sayı üret</button>
          <div class="out" id="out" aria-live="polite">
            <div class="big" id="big">?</div>
          </div>
        </div>`,
  aside: `
        <div class="panel">
          <div class="row between"><h2 class="panel-title" style="margin:0">Geçmiş</h2><button type="button" class="btn btn--sm btn--ghost" id="histClear">Temizle</button></div>
          <ol class="hist" id="hist" style="margin-top:12px"></ol>
        </div>`,
  prose: `
          <h2>Rastgele sayı üretici nasıl kullanılır?</h2>
          <p>En küçük ve en büyük sayıyı yaz, kaç sayı istediğini belirle, <b>Sayı üret</b> düğmesine bas. Tek sayı istediysen sonuç büyük puntoyla, birden fazla istediysen top top dizilerek görünür. Sonucu tek tıkla kopyalayabilir ya da metin dosyası olarak indirebilirsin. Klavyede <span class="kbd">Enter</span> ya da <span class="kbd">Boşluk</span> tuşu da yeni sayı üretir. Uçlar dahildir: 1-100 aralığında hem 1 hem 100 gelebilir.</p>
          <ul>
            <li><b>Tekrar etmesin:</b> Aynı sayı iki kez çıkmaz. Çekiliş numarası, sıra numarası ya da örneklem seçerken kullan. İstediğin adet aralıktaki sayı adedinden fazla olamaz.</li>
            <li><b>Sırala:</b> Sonuçları küçükten büyüğe dizer. Loto kuponlarında okumayı kolaylaştırır.</li>
            <li><b>Ondalık:</b> 0,1 ile 9,9 arası gibi ondalıklı sayılar üretir. Negatif aralıklar da desteklenir: -50 ile 50 arası.</li>
          </ul>

          <h2>Sayılar gerçekten rastgele mi?</h2>
          <p>Evet. Birçok site <code>Math.random</code> kullanır; bu fonksiyon hızlıdır ama kriptografik olarak güvenli değildir ve bazı tarayıcılarda tahmin edilebilir. Bu araç işletim sisteminin güvenli rastgelelik kaynağını (<code>crypto.getRandomValues</code>) kullanır. Ayrıca "modulo yanlılığı" denen küçük hatayı önleyen reddetme örneklemesi yapar. Yani 1-100 aralığında her sayının gelme olasılığı tam olarak %1'dir. Hesap tamamen tarayıcında yapılır; hiçbir sonuç sunucuya gönderilmez.</p>

          <h2>Loto ve şans oyunları için kupon</h2>
          <p>Hazır düğmeler Milli Piyango oyunlarının sayı aralıklarını tek tıkla ayarlar:</p>
          <table>
            <tr><th>Oyun</th><th>Seçim</th><th>Aralık</th></tr>
            <tr><td>Çılgın Sayısal Loto</td><td>6 sayı</td><td>1-90</td></tr>
            <tr><td>Süper Loto</td><td>6 sayı</td><td>1-60</td></tr>
            <tr><td>Şans Topu</td><td>5 + 1 sayı</td><td>1-34 ve 1-14</td></tr>
            <tr><td>On Numara</td><td>10 sayı</td><td>1-80</td></tr>
          </table>
          <p>Rastgele seçilen bir kupon, elle seçilenden daha şanslı değildir; her kombinasyonun kazanma olasılığı aynıdır. Rastgele seçimin tek avantajı, doğum günü gibi popüler sayılardan uzak durmandır. Büyük ikramiye çıkarsa onu daha az kişiyle paylaşma ihtimalin artar. Şans oyunlarını eğlence olarak oyna.</p>

          <h2>Sanal zar</h2>
          <p><b>Zar</b> modunda 1-6 arası zar atabilirsin. Klasik 6 yüzlü zarın yanında masa üstü oyunları için 4, 8, 10, 12 ve 20 yüzlü zarlar da var. Toplam ekranda görünür, tavla ve kutu oyunlarında zarı kaybettiğinde işini görür. İki seçenek arasında karar vermek için <a href="/yazi-tura/">yazı tura</a>, isim listesinden seçim için <a href="/cark-cevir/">çark çevir</a> ya da <a href="/kura-cekme/">kura çekme</a> daha uygun. Güçlü bir şifre gerekiyorsa <a href="/sifre-olusturucu/">şifre oluşturucu</a> aynı güvenli üreteci kullanır.</p>
          <h2>Örnek kullanımlar</h2>
          <ul>
            <li><b>Sınıfta söz sırası:</b> 1 ile sınıf mevcudu arasında tekrarsız sayılar üret, öğrenci numaralarıyla eşleştir.</li>
            <li><b>Anket ve araştırma:</b> 500 kişilik bir listeden 50 kişilik rastgele örneklem için 1-500 aralığında 50 tekrarsız sayı üret.</li>
            <li><b>Oyun ve etkinlik:</b> Tombala, bingo ve bilgi yarışmalarında soru ya da top numarası seçmek için kullan.</li>
            <li><b>Bilet çekilişi:</b> Numaralı biletlerle yapılan çekilişlerde kazanan bilet numarasını belirle; yedek için adedi artır.</li>
            <li><b>Paylaşılabilir aralık:</b> Adres çubuğuna <code>?min=1&amp;max=50&amp;adet=3</code> eklersen sayfa o ayarlarla açılır; linki ekip arkadaşına hemen gönderebilirsin.</li>
          </ul>
          <h2>Sayıları kopyalamak ve saklamak</h2>
          <p>Her sonucun altındaki <b>Kopyala</b> düğmesi sayıları virgülle ayırarak panoya alır; 50'den fazla sayıda her sayı ayrı satıra yazılır ve Excel'e doğrudan yapıştırılabilir. Sağdaki geçmiş listesi son 30 sonucu saatiyle tutar. Böylece bir çekilişte hangi sayının ne zaman çıktığını sonradan gösterebilirsin. Geçmiş yalnız bu cihazda saklanır; Temizle düğmesi hepsini siler.</p>`,
  faq: [
    ["Tekrarsız rastgele sayı üretebilir miyim?", "Evet, \"tekrar etmesin\" seçeneğiyle aynı sayı iki kez çıkmaz. İstenen adet, aralıktaki sayı adedinden fazla olamaz."],
    ["Negatif veya ondalık sayı seçilebilir mi?", "Evet, negatif aralıklar ve 1 ile 3 basamak arasında ondalık sayılar desteklenir. Örneğin -50 ile 50 arası ya da 0,01 ile 1 arası."],
    ["Sonuçlar gerçekten rastgele mi?", "Tarayıcının kriptografik rastgele sayı üreteci kullanılır; sonuçlar tahmin edilemez. Modulo yanlılığı önlendiği için her sayının olasılığı eşittir."],
    ["Loto için sayı seçebilir miyim?", "Evet. Sayısal Loto (6/90), Süper Loto (6/60), Şans Topu (5/34 + 1/14) ve On Numara (10/80) için hazır düğmeler tekrarsız ve sıralı kupon üretir."]
  ]
};
