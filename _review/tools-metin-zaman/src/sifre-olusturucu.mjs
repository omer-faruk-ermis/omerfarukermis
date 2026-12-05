export default {
  cat: "metin",
  title: "Şifre Oluşturucu – Güçlü ve Güvenli Şifre Üret",
  description: "Uzunluğu ve karakter türlerini seç; tarayıcında güvenli, güçlü şifreler ve Türkçe parola cümleleri üret. Şifreler hiçbir yere gönderilmez, kaydedilmez.",
  ogTitle: "Şifre Oluşturucu — güçlü şifre ve Türkçe parola cümlesi",
  ogDescription: "crypto.getRandomValues ile tarayıcıda üretilen güçlü şifreler. Güç ölçer, kırılma süresi tahmini, toplu üretim.",
  appName: "Güçlü Şifre Oluşturucu",
  appCategory: "SecurityApplication",
  crumb: "Şifre oluşturucu",
  h1: "Şifre oluşturucu",
  lead: "Güçlü, rastgele şifreler ya da akılda kalan Türkçe parola cümleleri üret. Şifreler cihazında, tarayıcının güvenli rastgele sayı üreteciyle oluşur; hiçbir yere gönderilmez.",
  scripts: ["/rastgele-sayi-uretici/rastgele.js", "/sifre-olusturucu/sifre.js", "/sifre-olusturucu/app.js"],
  style: `
  .pw-box { position: relative; background: var(--bg-sunk); border: 1px solid var(--line-strong); border-radius: var(--r-lg); padding: 18px 18px 16px; display: grid; gap: 14px; }
  .pw-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px; align-items: center; }
  .pw-out { display: block; min-width: 0; font: 600 clamp(1.25rem, 1rem + 1.6vw, 2rem)/1.3 var(--f-mono); letter-spacing: .02em; overflow-wrap: anywhere; word-break: break-all; min-height: 1.3em; user-select: all; }
  .pw-out .d { color: var(--accent); }
  .pw-out .s { color: var(--warn); }
  .pw-btns { display: flex; gap: 8px; }
  .pw-btns .btn { min-width: 48px; }
  .meter { display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; }
  .meter i { height: 6px; border-radius: 99px; background: var(--surface-2); transition: background .25s; }
  .meter[data-l="0"] i:nth-child(-n+1) { background: var(--danger); }
  .meter[data-l="1"] i:nth-child(-n+2) { background: var(--danger); }
  .meter[data-l="2"] i:nth-child(-n+3) { background: var(--warn); }
  .meter[data-l="3"] i:nth-child(-n+4) { background: var(--accent); }
  .meter[data-l="4"] i { background: var(--accent); }
  .pw-meta { display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; font: 500 var(--fs-xs)/1.4 var(--f-mono); color: var(--muted); }
  .pw-meta b { color: var(--text); font-weight: 600; }
  .opts { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; margin-top: 18px; }
  .len-row { display: grid; grid-template-columns: minmax(0, 1fr) 84px; gap: 14px; align-items: center; }
  .len-row .input { text-align: center; font-family: var(--f-mono); }
  .checks { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  @media (max-width: 520px) { .checks { grid-template-columns: minmax(0, 1fr); } }
  .opt { min-width: 0; display: flex; align-items: center; gap: 10px; min-height: 48px; padding: 8px 12px; border: 1px solid var(--line); border-radius: var(--r-md); cursor: pointer; font-size: var(--fs-sm); background: var(--surface); }
  .opt:has(input:checked) { border-color: color-mix(in srgb, var(--accent) 50%, transparent); }
  .opt code { margin-left: auto; font: 500 var(--fs-xs)/1 var(--f-mono); color: var(--muted); }
  .bulk { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 4px; }
  .bulk li { display: flex; align-items: center; gap: 8px; }
  .bulk code { flex: 1 1 0; width: 0; min-width: 0; font: 500 var(--fs-sm)/1.3 var(--f-mono); padding: 8px 10px; border-radius: 8px; background: var(--bg-sunk); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .test-out { margin-top: 10px; font-size: var(--fs-sm); color: var(--text-2); }
  `,
  main: `
        <div class="panel">
          <div class="row between" style="margin-bottom:14px">
            <div class="seg" role="group" aria-label="Tür">
              <button type="button" data-mode="password" aria-pressed="true">Şifre</button>
              <button type="button" data-mode="phrase" aria-pressed="false">Parola cümlesi</button>
            </div>
          </div>
          <div class="pw-box">
            <div class="pw-row">
              <output class="pw-out" id="pw" aria-live="polite"></output>
              <div class="pw-btns">
                <button type="button" class="btn" id="regen" aria-label="Yeni şifre üret" title="Yeni şifre (Enter)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg></button>
                <button type="button" class="btn btn--primary" id="copy">Kopyala</button>
              </div>
            </div>
            <div class="meter" id="meter" data-l="0"><i></i><i></i><i></i><i></i><i></i></div>
            <div class="pw-meta"><span>Güç: <b id="strength">—</b></span><span>Entropi: <b id="bits">0</b> bit</span><span>Kırma süresi (saniyede 10 milyar deneme): <b id="crack">—</b></span></div>
          </div>

          <div class="opts" id="pwOpts">
            <div class="field">
              <label for="len">Uzunluk</label>
              <div class="len-row"><input type="range" id="len" min="6" max="64" value="16" aria-describedby="lenHint"><input type="number" class="input" id="lenNum" min="6" max="64" value="16" aria-label="Uzunluk sayısı"></div>
              <span class="hint" id="lenHint">En az 12, tercihen 16 karakter.</span>
            </div>
            <div class="checks">
              <label class="opt"><input type="checkbox" id="upper" checked> Büyük harf <code>A-Z</code></label>
              <label class="opt"><input type="checkbox" id="lower" checked> Küçük harf <code>a-z</code></label>
              <label class="opt"><input type="checkbox" id="digits" checked> Rakam <code>0-9</code></label>
              <label class="opt"><input type="checkbox" id="symbols" checked> Sembol <code>!@#$%</code></label>
              <label class="opt"><input type="checkbox" id="ambig"> Benzer karakterleri çıkar <code>I l 1 O 0</code></label>
              <label class="opt" for="excl" style="cursor:text">Hariç tut <input id="excl" class="input" style="min-height:32px;padding:4px 8px;margin-left:auto;width:7.5rem;font-family:var(--f-mono)" placeholder="örn. $&quot;'" autocomplete="off"></label>
            </div>
          </div>

          <div class="opts" id="phOpts" hidden>
            <div class="field">
              <label for="wc">Kelime sayısı</label>
              <div class="len-row"><input type="range" id="wc" min="3" max="10" value="5"><input type="number" class="input" id="wcNum" min="3" max="10" value="5" aria-label="Kelime sayısı"></div>
            </div>
            <div class="checks">
              <label class="opt">Ayraç
                <select id="sep" class="select" style="margin-left:auto;width:auto;min-height:34px;padding:4px 30px 4px 10px">
                  <option value="-">tire  -</option><option value=".">nokta  .</option><option value="_">alt çizgi  _</option><option value=" ">boşluk</option><option value="">yok</option>
                </select>
              </label>
              <label class="opt"><input type="checkbox" id="capW" checked> Baş harfleri büyük</label>
              <label class="opt"><input type="checkbox" id="numW" checked> Bir kelimeye sayı ekle</label>
              <label class="opt"><input type="checkbox" id="asciiW" checked> Türkçe karakter kullanma</label>
            </div>
          </div>
        </div>`,
  aside: `
        <div class="panel">
          <div class="row between"><h2 class="panel-title" style="margin:0">Toplu üret</h2><button type="button" class="btn btn--sm btn--ghost" id="bulkGo">Yenile</button></div>
          <ul class="bulk" id="bulk" style="margin-top:12px"></ul>
          <button type="button" class="btn btn--sm btn--block" id="bulkCopy" style="margin-top:10px">Hepsini kopyala</button>
        </div>
        <div class="panel">
          <h2 class="panel-title">Şifreni test et</h2>
          <div class="field">
            <label for="test" class="sr-only">Test edilecek şifre</label>
            <input id="test" class="input" type="password" autocomplete="off" placeholder="Şifreni yaz">
            <label class="check" style="margin-top:4px"><input type="checkbox" id="showTest"> Göster</label>
          </div>
          <div class="meter" id="testMeter" data-l="-1" style="margin-top:12px"><i></i><i></i><i></i><i></i><i></i></div>
          <p class="test-out" id="testOut">Yazdığın şifre bu sayfadan çıkmaz.</p>
        </div>`,
  prose: `
          <h2>Güçlü şifre nasıl oluşturulur?</h2>
          <p>Bir şifreyi güçlü yapan iki şey vardır: <b>uzunluk</b> ve <b>tahmin edilemezlik</b>. "Ankara2026!" büyük harf, rakam ve sembol içerse de zayıftır. Saldırganların kullandığı sözlüklerde şehir adı ve yıl kalıbı ilk denenen kalıplardandır. Gerçekten güçlü bir şifre, hiçbir kalıba uymayan rastgele karakterlerden oluşur. Bu aracı açtığında hazır bir şifre zaten üretilmiş olur. Uzunluğu kaydırıcıyla ayarla, karakter türlerini seç, <b>Kopyala</b>'ya bas.</p>
          <ul>
            <li>E-posta, banka ve ana hesaplarda <b>en az 16 karakter</b> kullan.</li>
            <li>Her site için <b>ayrı şifre</b> kullan. Bir sitede sızan şifre, aynı şifreyi kullandığın her yerde denenir.</li>
            <li>Şifreleri bir <b>şifre yöneticisinde</b> sakla (Bitwarden, 1Password, iCloud Anahtar Zinciri, Google Şifre Yöneticisi).</li>
            <li>Mümkün olan her hesapta <b>iki adımlı doğrulamayı</b> aç.</li>
          </ul>

          <h2>Şifreler gerçekten rastgele mi?</h2>
          <p>Evet. Araç, tarayıcının <code>crypto.getRandomValues</code> fonksiyonunu kullanır. Bu, işletim sisteminin güvenlik amaçlı rastgele sayı kaynağıdır; <code>Math.random</code> gibi tahmin edilebilir değildir. Karakter seçerken "modulo yanlılığı" adı verilen küçük istatistik kaymasını da önlüyoruz: her karakterin seçilme olasılığı tam olarak eşittir. Seçtiğin her türden en az bir karakter şifrede mutlaka bulunur. Tüm işlem senin cihazında olur. Sayfa şifreyi hiçbir sunucuya göndermez, kaydetmez ve analiz aracına iletmez.</p>

          <h2>Parola cümlesi nedir?</h2>
          <p>Ezberlemen gereken şifreler için (bilgisayar girişi, şifre yöneticisinin ana parolası) rastgele kelimelerden oluşan bir <b>parola cümlesi</b> daha pratiktir. "Martı-Kiraz-Vapur47-Fener-Zeytin" gibi beş kelimelik bir cümle akılda kalır ama tahmin edilemez. Kelimeler yaklaşık 400 kelimelik bir Türkçe listeden kriptografik olarak seçilir. Beş kelime ve bir sayı yaklaşık 50 bitlik entropi verir. Ana parola için 6-7 kelime önerilir. Bazı sistemler Türkçe karakterleri kabul etmez. Bu yüzden <b>Türkçe karakter kullanma</b> seçeneği varsayılan olarak açıktır: ş→s, ı→i olur.</p>

          <h2>Güç ölçer ve kırılma süresi</h2>
          <p>Güç, <b>entropi</b> (bit) ile ölçülür. Kabaca, şifrenin kaç farklı olasılık arasından seçildiğini gösterir. 16 karakterli, dört türü de içeren bir şifre yaklaşık 104 bittir. Kırılma süresi, saniyede 10 milyar tahmin yapan güçlü bir ekran kartı saldırısına göre ortalama süredir.</p>
          <table>
            <tr><th>Uzunluk / türler</th><th>Entropi</th><th>Tahmini kırılma</th></tr>
            <tr><td>8 karakter, yalnız küçük harf</td><td>~38 bit</td><td>yaklaşık 10 saniye</td></tr>
            <tr><td>10 karakter, harf + rakam</td><td>~60 bit</td><td>1 yıldan biraz fazla</td></tr>
            <tr><td>12 karakter, 4 tür</td><td>~78 bit</td><td>yüz binlerce yıl</td></tr>
            <tr><td>16 karakter, 4 tür</td><td>~104 bit</td><td>milyarlarca yıl</td></tr>
          </table>
          <p>Wi-Fi şifren için güçlü bir şifre ürettiysen misafirlerinle paylaşmanın kolay yolu bir QR koddur. Rastgele sayı gerekiyorsa <a href="/rastgele-sayi-uretici/">rastgele sayı üretici</a> de aynı güvenli üreteci kullanır.</p>
          <h2>Şifreyi nerede saklamalı?</h2>
          <p>Ürettiğin şifreyi not defterine, e-postana ya da ekran görüntüsü olarak kaydetme. En güvenli yer bir şifre yöneticisidir; tarayıcının kendi şifre kaydedicisi de çoğu kullanıcı için yeterlidir. Telefonunun ve şifre yöneticinin ana parolası güçlü bir parola cümlesi olsun, gerisini yönetici hatırlar. Bir sitenin veri sızıntısına karıştığını duyarsan yalnız o sitenin şifresini değiştirmen yeter, çünkü her yerde farklı şifre kullanıyorsun.</p>
          <h2>Şifreyi ne sıklıkla değiştirmeli?</h2>
          <p>Güncel güvenlik önerileri, güçlü ve benzersiz bir şifreyi belirli aralıklarla zorla değiştirmeyi gerekli görmez. Sık değişen şifreler genellikle "Şifre1, Şifre2" gibi tahmin edilebilir kalıplara döner. Şifreyi bir sızıntı haberi aldığında, cihazını kaybettiğinde ya da şifreyi başka biriyle paylaştığında değiştir. Bu üç durumda yeni bir şifreyi buradan saniyeler içinde üretebilirsin.</p>`,
  faq: [
    ["Güçlü şifre kaç karakter olmalı?", "En az 12, tercihen 16 karakter; büyük-küçük harf, rakam ve sembol içermelidir. Ezberlenecek şifrelerde 5-7 kelimelik parola cümlesi de güçlüdür."],
    ["Oluşturulan şifreler kaydediliyor mu?", "Hayır, şifreler yalnızca tarayıcında üretilir ve hiçbir yere gönderilmez. Sayfa şifreleri saklamaz; kopyaladıktan sonra bir şifre yöneticisine kaydetmen iyi olur."],
    ["Şifre nasıl üretiliyor?", "Tarayıcının kriptografik olarak güvenli crypto.getRandomValues fonksiyonuyla üretilir. Modulo yanlılığı önlendiği için her karakterin seçilme olasılığı eşittir."],
    ["Benzer karakterleri çıkar ne işe yarar?", "I, l, 1, O ve 0 gibi birbirine karışan karakterleri şifreden çıkarır. Şifreyi elle yazman veya birine okuman gerekiyorsa hata riskini azaltır."]
  ]
};
