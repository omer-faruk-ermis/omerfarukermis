export default {
  slug: "yas-hesaplama",
  cat: "hesaplama",
  title: "Yaş Hesaplama – Kaç Yaşındayım? Yıl, Ay, Gün",
  desc: "Doğum tarihini gir; yaşını yıl, ay, gün ve saat olarak, doğduğun haftanın gününü ve bir sonraki doğum gününe kalan süreyi hemen öğren. Ücretsiz.",
  appName: "Yaş Hesaplama",
  crumb: "Yaş hesaplama",
  h1: "Yaş hesaplama",
  lead: "Doğum tarihini seç; tam yaşını yıl, ay ve gün olarak, toplam gün ve saat sayısını, doğduğun haftanın gününü ve sonraki doğum gününe kalan süreyi gör.",
  calc: ["tarih"],
  disclaimer: "Hesaplama Gregoryen takvime göre yapılır; saat dilimi farkları dikkate alınmaz.",
  tool: `
          <form id="f" autocomplete="off" novalidate>
            <div class="hc-split">
              <div class="hc-fields">
                <div class="field"><label for="dogum">Doğum tarihi</label><input class="input input--lg" type="date" id="dogum" name="dogum"></div>
                <div class="calc-advanced">
                <div class="field"><label for="tarih">Hangi tarihteki yaş?</label><input class="input" type="date" id="tarih" name="tarih"><span class="hint">Varsayılan bugün. Geçmiş ya da gelecek bir tarih seçebilirsin.</span></div>
                </div>
              </div>
              <div class="hc-out" id="out" aria-live="polite"></div>
            </div>
            %%ACTIONS%%
          </form>`,
  prose: `
          <h2>Yaş nasıl hesaplanır?</h2>
          <p>Yaş hesaplamak ilk bakışta "bu yıl − doğum yılı" kadar basit görünür ama doğum günün henüz gelmediyse bir yaş eksik çıkar. Doğru yöntem üç adımdır:</p>
          <ol>
            <li>Yılları çıkar. Bugünün ayı ve günü doğum gününden önceyse 1 düş.</li>
            <li>Ayları çıkar. Bugünün günü doğum gününden küçükse 1 ay düş ve önceki ayın gün sayısını günlere ekle.</li>
            <li>Kalan günleri yaz.</li>
          </ol>
          <p>Örnek: 17 Ağustos 1995'te doğan biri 6 Kasım 2026'da <b>31 yıl 2 ay 20 günlüktür</b>. Bu, toplam 11.404 güne, 1.629 haftaya ya da 273.696 saate denk gelir. Bir sonraki doğum günü 17 Ağustos 2027'dir ve 284 gün kalmıştır. Hesaplayıcı tüm bu adımları ay uzunluklarını ve artık yılları hesaba katarak yapar.</p>

          <h3>Artık yıllar ve 29 Şubat doğumlular</h3>
          <p>Takvimde 4'e bölünebilen yıllar artık yıldır ve Şubat 29 gün çeker; ancak 100'e bölünüp 400'e bölünemeyen yıllar (1900, 2100) artık yıl değildir. 2000 yılı ise 400'e bölündüğü için artık yıldı. Toplam gün sayısı bu kurala göre hesaplanır.</p>
          <p>29 Şubat'ta doğanlar artık olmayan yıllarda doğum gününü genellikle 28 Şubat ya da 1 Mart'ta kutlar. Türk hukukundaki genel kabul ve bu araçtaki hesap, yaşın <b>1 Mart</b> itibarıyla bir artmasıdır. 29 Şubat 2000 doğumlu biri 28 Şubat 2001'de hâlâ 0 yaşındadır, 1 Mart 2001'de 1 yaşına girer.</p>

          <h3>Yaşın farklı birimlerle karşılığı</h3>
          <table>
            <tr><th>Yaş</th><th>Yaklaşık gün</th><th>Yaklaşık hafta</th><th>Yaklaşık saat</th></tr>
            <tr><td>18 yıl</td><td>6.574</td><td>939</td><td>157.776</td></tr>
            <tr><td>25 yıl</td><td>9.131</td><td>1.304</td><td>219.144</td></tr>
            <tr><td>30 yıl</td><td>10.957</td><td>1.565</td><td>262.968</td></tr>
            <tr><td>40 yıl</td><td>14.610</td><td>2.087</td><td>350.640</td></tr>
            <tr><td>65 yıl</td><td>23.741</td><td>3.391</td><td>569.784</td></tr>
          </table>
          <p>Gün sayısı aralıktaki artık yıl sayısına göre 1 gün oynayabilir; kesin değer için hesaplayıcıyı kullan.</p>

          <h3>Nerelerde işe yarar?</h3>
          <ul>
            <li>Resmî başvurularda (askerlik, emeklilik, ehliyet, sınav) belirli bir tarihteki tam yaşını öğrenmek. "Hangi tarihteki yaş?" alanına başvuru son gününü yaz.</li>
            <li>Bebeklerin ay ve gün olarak yaşını takip etmek.</li>
            <li>10.000. gün gibi özel günleri bulmak (yaklaşık 27 yaş 4 ay).</li>
          </ul>
          <p>İki tarih arasındaki gün, hafta veya iş günü sayısını bulmak için <a href="/gun-hesaplama/">gün hesaplama</a> aracını kullan. Doğum günü için geri sayım başlatmak istersen <a href="/geri-sayim/">geri sayım</a> sayfasına bak.</p>`,
  faqs: [
    ["Yaşımı gün olarak nasıl öğrenirim?","Doğum tarihini gir; araç yaşını yıl, ay, gün ve toplam gün sayısı olarak gösterir."],
    ["Artık yıllar hesaba katılıyor mu?","Evet, 29 Şubat dahil tüm takvim günleri doğru hesaplanır."],
    ["29 Şubat doğumlular için doğum günü nasıl sayılır?","Artık yıl olmayan yıllarda yaş, 1 Mart itibarıyla bir artmış kabul edilir."],
    ["Belirli bir tarihteki yaşımı hesaplayabilir miyim?","Evet. \"Hangi tarihteki yaş?\" alanına başvuru son günü gibi bir tarih yazarsan o güne göre tam yaşını görürsün."],
    ["Hangi gün doğduğumu öğrenebilir miyim?","Evet, sonuçta doğduğun günün haftanın hangi gününe denk geldiği de yazar."]
  ],
  script: `
  var T = HC.tarih, K = Kit;
  var t = document.getElementById("tarih"); if (!t.value) t.value = T.today();
  K.tool({
    form: "#f", slug: "yas-hesaplama",
    calc: function (v) {
      var r = T.yas(v.dogum, v.tarih || T.today());
      if (!r) { K.put("#out", '<div class="hc-empty">Doğum tarihini seç; yaşın yıl, ay ve gün olarak burada çıkacak.</div>'); return; }
      var nb = T.parse(r.sonrakiDogumGunu);
      K.put("#out",
        '<div class="result result--hero"><span class="result-label">Yaşın</span><span class="result-value">' + r.y + '<small>yaşında</small></span><p class="result-sub"><b>' + r.y + ' yıl ' + r.m + ' ay ' + r.d + ' gün</b>' + (r.bugunDogumGunu ? " · İyi ki doğdun!" : "") + '</p></div>' +
        '<div class="stat-grid"><div class="stat"><b>' + K.f(r.toplamAy, 0) + '</b><span>Toplam ay</span></div><div class="stat"><b>' + K.f(r.toplamHafta, 0) + '</b><span>Toplam hafta</span></div><div class="stat"><b>' + K.f(r.toplamGun, 0) + '</b><span>Toplam gün</span></div><div class="stat"><b>' + K.f(r.toplamSaat, 0) + '</b><span>Toplam saat</span></div></div>' +
        K.kv([
          { k: "Doğduğun gün", v: r.dogduguGun },
          { k: "Sonraki doğum günü", v: T.uzun(nb) + ", " + T.gunAdi(nb) },
          { k: "Kalan süre", v: r.kalanGun === 0 ? "Bugün" : r.kalanGun + " gün" },
          { k: "Gireceğin yaş", v: r.yeniYas }
        ]));
      return { text: "Yaş: " + r.y + " yıl " + r.m + " ay " + r.d + " gün (" + K.f(r.toplamGun, 0) + " gün). Sonraki doğum günü " + T.uzun(nb) + ", " + r.kalanGun + " gün kaldı." };
    }
  });`
};
