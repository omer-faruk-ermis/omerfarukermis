export default {
  slug: "kredi-hesaplama",
  cat: "finans",
  title: "Kredi Hesaplama – Taksit ve Ödeme Planı",
  desc: "Kredi tutarı, vade ve faizle aylık taksiti, toplam geri ödemeyi ve ödeme planını hesapla. İhtiyaç, taşıt ve konut kredisi; KKDF ve BSMV dahil.",
  appName: "Kredi Hesaplama",
  crumb: "Kredi hesaplama",
  h1: "Kredi hesaplama",
  lead: "Tutarı, vadeyi ve aylık faizi yaz; taksit, toplam geri ödeme ve ay ay ödeme planı çıksın. KKDF ve BSMV oranlarını istersen değiştir.",
  params: true,
  calc: ["finans"],
  paramsList: [
    "İhtiyaç ve taşıt: KKDF <b>%15</b> + BSMV <b>%15</b> (faiz üzerinden)",
    "Konut kredisi: KKDF ve BSMV muaf",
    "Etkin aylık oran = faiz × (1 + KKDF + BSMV)",
    "Eşit taksitli (anüite) ödeme planı"
  ],
  sources: [["Hesapkurdu", "https://www.hesapkurdu.com/konut-kredisi/rehber/kredi-faizleri-dusecek-mi"], ["Enuygun Finans – terimler", "https://www.enuygunfinans.com/finans-rehberi/ihtiyac-kredisi-sozlesmesinde-sik-gecen-terimler-ve-anlamlari/"]],
  tool: `
          <form id="f" autocomplete="off" novalidate>
            <div class="hc-modes">
              <div class="seg" data-seg="tur" role="group" aria-label="Kredi türü">
                <button type="button" data-v="ihtiyac">İhtiyaç</button>
                <button type="button" data-v="tasit">Taşıt</button>
                <button type="button" data-v="konut">Konut</button>
              </div>
              <input type="hidden" name="tur" value="ihtiyac">
            </div>
            <div class="hc-split">
              <div class="hc-fields">
                <div class="field">
                  <label for="tutar">Kredi tutarı</label>
                  <div class="input-group"><input class="input input--lg" id="tutar" name="tutar" data-num data-fmt inputmode="decimal" value="200.000"><span class="addon">TL</span></div>
                </div>
                <div class="hc-2">
                  <div class="field"><label for="vade">Vade (ay)</label><input class="input" id="vade" name="vade" data-num inputmode="numeric" value="24"></div>
                  <div class="field"><label for="faiz">Aylık faiz</label><div class="input-group"><input class="input" id="faiz" name="faiz" data-num inputmode="decimal" value="3,29"><span class="addon">%</span></div></div>
                </div>
                <div class="calc-advanced">
                <div class="hc-2">
                  <div class="field"><label for="kkdf">KKDF</label><div class="input-group"><input class="input" id="kkdf" name="kkdf" data-num inputmode="decimal" value="15"><span class="addon">%</span></div></div>
                  <div class="field"><label for="bsmv">BSMV</label><div class="input-group"><input class="input" id="bsmv" name="bsmv" data-num inputmode="decimal" value="15"><span class="addon">%</span></div></div>
                </div>
                <div class="field">
                  <label for="masraf">Tahsis ücreti / masraflar (isteğe bağlı)</label>
                  <div class="input-group"><input class="input" id="masraf" name="masraf" data-num data-fmt inputmode="decimal" placeholder="0"><span class="addon">TL</span></div>
                  <span class="hint">Toplam maliyete eklenir, taksiti değiştirmez.</span>
                </div>
                </div>
              </div>
              <div class="hc-out" id="out" aria-live="polite"></div>
            </div>
            %%ACTIONS_CSV%%
          </form>
          <div class="hc-section" id="plan">
            <div class="row"><h2>Ödeme planı</h2><span class="hc-badge" id="planBadge"></span></div>
            <div class="hc-table-scroll" id="tbl"></div>
          </div>`,
  prose: `
          <h2>Kredi taksiti nasıl hesaplanır?</h2>
          <p>Türkiye'deki tüketici kredilerinin neredeyse tamamı <b>eşit taksitli</b> (anüite) ödenir. Her ay aynı tutarı ödersin; ilk aylarda taksitin büyük kısmı faize, son aylarda anaparaya gider. Formül:</p>
          <p><code>Taksit = Tutar × r × (1 + r)<sup>n</sup> / ((1 + r)<sup>n</sup> − 1)</code></p>
          <p>Burada <i>n</i> vade (ay), <i>r</i> ise vergiler dahil etkin aylık orandır. İhtiyaç ve taşıt kredisinde faiz tutarı üzerinden %15 KKDF ve %15 BSMV alındığı için r = faiz × 1,30 olur. Örneğin %3,29 akdi faiz, vergilerle birlikte aylık %4,277'ye denk gelir.</p>

          <h3>Örnek hesaplar</h3>
          <table>
            <tr><th>Kredi</th><th>Tutar</th><th>Faiz / Vade</th><th>Taksit</th><th>Toplam geri ödeme</th></tr>
            <tr><td>İhtiyaç</td><td>200.000 TL</td><td>%3,29 / 24 ay</td><td>13.492,01 TL</td><td>323.808,25 TL</td></tr>
            <tr><td>Taşıt</td><td>500.000 TL</td><td>%3,09 / 36 ay</td><td>26.505,72 TL</td><td>954.206,44 TL</td></tr>
            <tr><td>Konut</td><td>2.000.000 TL</td><td>%2,89 / 120 ay</td><td>59.757,08 TL</td><td>7.170.852,44 TL</td></tr>
          </table>
          <p>İhtiyaç kredisi örneğinde 200.000 TL için toplam 95.237 TL faiz, 14.285 TL KKDF ve 14.285 TL BSMV ödenir. Faiz oranları örnektir; bankanın sana sunduğu güncel oranı yazmalısın.</p>

          <h3>KKDF ve BSMV nedir?</h3>
          <p><b>KKDF</b> (Kaynak Kullanımını Destekleme Fonu) ve <b>BSMV</b> (Banka ve Sigorta Muameleleri Vergisi) her taksitteki faiz tutarı üzerinden alınır. Konut kredileri ikisinden de muaftır; bu yüzden konut sekmesine geçince iki alan otomatik sıfırlanır. Oranlar zaman zaman değiştiği için alanlar düzenlenebilir bırakıldı.</p>

          <h3>Ödeme planı tablosu nasıl okunur?</h3>
          <p>Her satırda o ayın taksiti dört parçaya ayrılır: anapara, faiz, KKDF ve BSMV. Faiz, kalan anapara üzerinden hesaplandığı için her ay azalır; anapara payı ise artar. "Kalan" sütunu o taksit ödendikten sonraki borçtur. Planı CSV olarak indirip Excel'de açabilirsin.</p>

          <h3>Erken kapama ve yıllık maliyet</h3>
          <p>Kredini erken kapatırsan, kalan anapara ile o aya kadar işlemiş faizi ödersin; gelecek ayların faizi alınmaz. Tablodaki "kalan" sütunu bu yüzden kapama tutarı için iyi bir tahmindir. Bankaların ilan ettiği yıllık maliyet oranı (YMO) tahsis ücreti ve sigortaları da içerir; hesaplayıcının gösterdiği yıllık bileşik oran yalnız faiz ve vergileri kapsar.</p>
          <p>Ev alırken masrafları görmek için <a href="/tapu-harci-hesaplama/">tapu harcı hesaplama</a>, kiradaysan <a href="/kira-artis-hesaplama/">kira artış hesaplama</a> araçlarına bak. Faiz değişimini oran olarak kıyaslamak için <a href="/yuzde-hesaplama/">yüzde hesaplama</a> işe yarar.</p>`,
  faqs: [
    ["Kredi taksiti nasıl hesaplanır?","Eşit taksitli (anüite) formülle: Taksit = Tutar × r × (1+r)^n / ((1+r)^n − 1); r vergiler dahil aylık oran, n vadedir."],
    ["KKDF ve BSMV nedir?","İhtiyaç ve taşıt kredilerinde faiz tutarı üzerinden alınan fon ve vergidir; konut kredileri her ikisinden muaftır."],
    ["Hesaplanan taksit bankayla aynı mı olur?","Yaklaşıktır; bankanın tahsis ücreti, sigorta ve diğer masrafları toplam maliyeti değiştirebilir."],
    ["KKDF ve BSMV ne kadar?","İhtiyaç ve taşıt kredilerinde ikisi de faiz tutarının %15'idir. Böylece %3 akdi faiz, vergilerle aylık %3,9'a denk gelir."],
    ["Krediyi erken kapatırsam faiz öder miyim?","Kalan anaparayı ve o güne kadar işlemiş faizi ödersin; gelecek ayların faizi alınmaz. Ödeme planındaki \"kalan anapara\" sütunu kapama tutarı için iyi bir tahmindir."]
  ],
  script: `
  var F = HC.finans, K = Kit, P = TR_PARAMS;
  var form = document.getElementById("f");
  form.addEventListener("input", function (e) {
    if (e.target.name !== "tur") return;
    var d = P.kredi[e.target.value]; if (!d) return;
    form.kkdf.value = K.f(d.kkdf * 100, 2, 0); form.bsmv.value = K.f(d.bsmv * 100, 2, 0);
  }, true);
  var qp = new URLSearchParams(location.search);
  if (qp.get("tur") && !qp.has("kkdf") && P.kredi[qp.get("tur")]) { var d0 = P.kredi[qp.get("tur")]; form.kkdf.value = d0.kkdf * 100; form.bsmv.value = d0.bsmv * 100; }
  K.tool({
    form: "#f", slug: "kredi-hesaplama",
    calc: function (v) {
      var n = Math.round(v.vade);
      var plan = document.getElementById("plan"), err = !(v.tutar > 0) ? "Kredi tutarı sıfırdan büyük olmalı." : !(n >= 1 && n <= 480) ? "Vade 1 ile 480 ay arasında olmalı." : !(v.faiz >= 0) ? "Aylık faiz oranını gir (ör. 3,29)." : "";
      plan.hidden = !!err;
      if (err) { K.put("#out", '<p class="hc-note" role="alert">' + err + '</p>'); K.put("#tbl", ""); return; }
      var r = F.kredi({ tutar: v.tutar, faiz: v.faiz, vade: n, kkdf: (v.kkdf || 0) / 100, bsmv: (v.bsmv || 0) / 100 });
      var masraf = v.masraf > 0 ? v.masraf : 0;
      K.put("#planBadge", n + " ay · " + K.pct(v.faiz) + " faiz");
      K.put("#out",
        '<div class="result result--hero"><span class="result-label">Aylık taksit</span><span class="result-value">' + K.f(r.taksit) + '<small>TL</small></span><p class="result-sub">' + n + ' ay boyunca · etkin aylık oran ' + K.pct(r.etkinAylik, 3) + '</p></div>' +
        '<div class="stat-grid"><div class="stat"><b>' + K.f(r.toplamOdeme + masraf, 0) + '</b><span>Toplam geri ödeme (TL)</span></div><div class="stat"><b>' + K.f(r.toplamMaliyet + masraf, 0) + '</b><span>Toplam maliyet (TL)</span></div></div>' +
        K.kv([
          { k: "Kredi tutarı", v: K.tl(v.tutar) },
          { k: "Toplam faiz", v: K.tl(r.toplamFaiz) },
          { k: "Toplam KKDF", v: K.tl(r.toplamKkdf) },
          { k: "Toplam BSMV", v: K.tl(r.toplamBsmv) },
          masraf ? { k: "Masraflar", v: K.tl(masraf) } : null,
          { k: "Yıllık bileşik maliyet (faiz+vergi)", v: K.pct(r.yillikBilesik) },
          { k: "Toplam geri ödeme", v: K.tl(r.toplamOdeme + masraf), cls: "is-total" }
        ]));
      var head = ["Taksit", "Taksit tutarı", "Anapara", "Faiz", "KKDF", "BSMV", "Kalan anapara"];
      K.put("#tbl", K.table(head, r.rows.map(function (x) { return [x.no + ".", K.f(x.taksit), K.f(x.anapara), K.f(x.faiz), K.f(x.kkdf), K.f(x.bsmv), K.f(x.kalan)]; }),
        ["Toplam", K.f(r.toplamOdeme), K.f(v.tutar), K.f(r.toplamFaiz), K.f(r.toplamKkdf), K.f(r.toplamBsmv), ""], { label: "Ödeme planı" }));
      return {
        text: "Kredi: " + K.tl(v.tutar) + ", " + n + " ay, aylık %" + K.f(v.faiz, 2, 0) + " faiz → taksit " + K.tl(r.taksit) + ", toplam geri ödeme " + K.tl(r.toplamOdeme + masraf) + ".",
        csv: [head].concat(r.rows.map(function (x) { return [x.no, K.f(x.taksit), K.f(x.anapara), K.f(x.faiz), K.f(x.kkdf), K.f(x.bsmv), K.f(x.kalan)]; }))
      };
    }
  });`
};
