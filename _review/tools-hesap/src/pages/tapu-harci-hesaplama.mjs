export default {
  slug: "tapu-harci-hesaplama",
  cat: "finans",
  title: "Tapu Harcı Hesaplama 2026 – Alıcı ve Satıcı Payı",
  desc: "Satış bedelini gir; 2026 binde 20 + binde 20 oranıyla alıcının ve satıcının ödeyeceği tapu harcını ve döner sermaye dahil toplam masrafı hesapla.",
  appName: "Tapu Harcı Hesaplama 2026",
  crumb: "Tapu harcı",
  h1: "Tapu harcı hesaplama 2026",
  lead: "Satış bedelini ve emlak vergi değerini yaz. Alıcının ve satıcının ödeyeceği harcı, döner sermaye bedeliyle birlikte toplam masrafı gösterir.",
  params: true,
  calc: ["finans"],
  paramsList: [
    "Alıcı: <b>binde 20</b> (%2)",
    "Satıcı: <b>binde 20</b> (%2)",
    "Matrah: beyan edilen bedel ile emlak vergi değerinden yüksek olanı",
    "Döner sermaye bedeli il/ilçeye göre değişir (elle girilir)"
  ],
  sources: [["Allianz – tapu harcı", "https://www.allianz.com.tr/tr_TR/seninle-guzel/tapu-harci-ne-kadar.html"], ["Av. Kazım Ceylan", "https://www.kazimceylan.av.tr/tapu-harci-hesaplama"]],
  tool: `
          <form id="f" autocomplete="off" novalidate>
            <div class="hc-split">
              <div class="hc-fields">
                <div class="field">
                  <label for="bedel">Satış bedeli (tapuda beyan edilecek)</label>
                  <div class="input-group"><input class="input input--lg" id="bedel" name="bedel" data-num data-fmt inputmode="decimal" value="4.500.000"><span class="addon">TL</span></div>
                </div>
                <div class="calc-advanced">
                <div class="field">
                  <label for="rayic">Emlak vergi değeri (isteğe bağlı)</label>
                  <div class="input-group"><input class="input" id="rayic" name="rayic" data-num data-fmt inputmode="decimal" placeholder="Belediyeden öğrenilir"><span class="addon">TL</span></div>
                  <span class="hint">Beyan edilen bedel bu değerin altında olamaz; düşükse harç bu değerden alınır.</span>
                </div>
                <div class="field">
                  <label for="doner">Döner sermaye bedeli (isteğe bağlı)</label>
                  <div class="input-group"><input class="input" id="doner" name="doner" data-num data-fmt inputmode="decimal" placeholder="İlçeye göre değişir"><span class="addon">TL</span></div>
                </div>
                <div class="field">
                  <span class="label" id="odeyenLbl">Harcı kim ödüyor?</span>
                  <div class="seg" data-seg="odeyen" role="group" aria-labelledby="odeyenLbl">
                    <button type="button" data-v="ayri">Herkes kendi payını</button>
                    <button type="button" data-v="alici">Hepsini alıcı</button>
                  </div>
                  <input type="hidden" name="odeyen" value="ayri">
                </div>
                </div>
              </div>
              <div class="hc-out" id="out" aria-live="polite"></div>
            </div>
            %%ACTIONS%%
          </form>`,
  prose: `
          <h2>Tapu harcı nasıl hesaplanır?</h2>
          <p>Tapu harcı, gayrimenkulün mülkiyeti el değiştirirken devlete ödenen harçtır ve 492 sayılı Harçlar Kanunu'na dayanır. 2026'da oran değişmedi: <b>alıcı binde 20, satıcı binde 20</b> öder. Toplam harç, satış bedelinin %4'üdür.</p>
          <p>Formül basit: Tapu harcı = Matrah × 0,02 (her taraf için). Matrah, tapuda beyan edilen satış bedeli ile belediyenin belirlediği emlak vergi değerinden <b>yüksek olanıdır</b>.</p>

          <h3>Örnekler</h3>
          <table>
            <tr><th>Satış bedeli</th><th>Alıcı payı</th><th>Satıcı payı</th><th>Toplam harç</th></tr>
            <tr><td>1.500.000 TL</td><td>30.000 TL</td><td>30.000 TL</td><td>60.000 TL</td></tr>
            <tr><td>3.000.000 TL</td><td>60.000 TL</td><td>60.000 TL</td><td>120.000 TL</td></tr>
            <tr><td>4.500.000 TL</td><td>90.000 TL</td><td>90.000 TL</td><td>180.000 TL</td></tr>
            <tr><td>7.500.000 TL</td><td>150.000 TL</td><td>150.000 TL</td><td>300.000 TL</td></tr>
          </table>

          <h3>Düşük bedel göstermek neden risklidir?</h3>
          <p>Harç ödememek için satış bedelini düşük göstermek hem alıcı hem satıcı için cezalı bir işlemdir. Gerçek bedelin altında beyan tespit edilirse eksik harç, vergi ziyaı cezası ve gecikme faiziyle birlikte istenir. Ayrıca alıcı, ileride evi satarken kazancı yüksek görüneceği için değer artış kazancı vergisi ödemek zorunda kalabilir. Konut kredisinde ekspertiz değeri bankada kayıtlı olduğundan farklar kolayca görülür.</p>

          <h3>Tapu harcı dışında hangi masraflar var?</h3>
          <ul>
            <li><b>Döner sermaye bedeli:</b> Tapu müdürlüğüne ödenen hizmet bedeli. Tutar il ve ilçeye göre değişir; işlem öncesi Web Tapu'dan ya da tapu müdürlüğünden öğrenip ilgili alana yazabilirsin.</li>
            <li><b>Zorunlu deprem sigortası (DASK):</b> Tapu devrinden önce yaptırılmalıdır.</li>
            <li><b>Emlakçı komisyonu:</b> Genellikle alıcı ve satıcıdan ayrı ayrı %2 + KDV alınır.</li>
            <li><b>Kredi masrafları:</b> Konut kredisiyle alıyorsan ekspertiz ve ipotek tesis ücreti eklenir.</li>
          </ul>

          <h3>Harcı kim öder?</h3>
          <p>Kanuna göre iki taraf da kendi payını öder. Uygulamada pazarlıkla "harcın tamamını alıcı öder" şeklinde anlaşılması yaygındır. Bu durumda alıcı %4 öder; anlaşmayı tapu randevusundan önce netleştirmek tartışmayı önler. Hesaplayıcıdaki "Hepsini alıcı" seçeneği bu durumu gösterir.</p>
          <p>Konut kredisi taksitini görmek için <a href="/kredi-hesaplama/">kredi hesaplama</a>, kiradaki evinin yeni kirasını görmek için <a href="/kira-artis-hesaplama/">kira artış hesaplama</a> aracını kullanabilirsin.</p>`,
  faqs: [
    ["2026 tapu harcı oranı nedir?","Alıcı ve satıcı ayrı ayrı binde 20 (%2), toplamda binde 40 (%4) öder."],
    ["Tapu harcı hangi bedel üzerinden hesaplanır?","Beyan edilen satış bedeli ile emlak vergi değerinden yüksek olanı esas alınır."],
    ["Tapu harcı dışında masraf var mı?","Evet, tapu müdürlüğüne döner sermaye hizmet bedeli ödenir; tutar il ve ilçeye göre değişir."],
    ["Tapu harcını kim öder?","Kanuna göre alıcı ve satıcı kendi payını öder. Pazarlıkla tamamını alıcının ödemesi de yaygındır; bu durumda alıcı %4 öder."],
    ["3 milyon TL'lik evin tapu harcı ne kadar?","Alıcı 60.000 TL, satıcı 60.000 TL, toplam 120.000 TL harç ödenir. Döner sermaye bedeli buna eklenir."]
  ],
  script: `
  var F = HC.finans, K = Kit;
  K.tool({
    form: "#f", slug: "tapu-harci-hesaplama",
    calc: function (v) {
      if (!(v.bedel > 0) && !(v.rayic > 0)) { K.put("#out", '<div class="hc-empty">Satış bedelini gir.</div>'); return; }
      var r = F.tapu({ bedel: v.bedel > 0 ? v.bedel : 0, rayic: v.rayic > 0 ? v.rayic : 0, doner: v.doner > 0 ? v.doner : 0, odeyen: v.odeyen });
      var tek = v.odeyen === "alici";
      K.put("#out",
        '<div class="result result--hero"><span class="result-label">Toplam tapu harcı</span><span class="result-value">' + K.f(r.toplamHarc) + '<small>TL</small></span><p class="result-sub">Matrah ' + K.tl(r.matrah) + (r.rayicEsas ? " (emlak vergi değeri esas alındı)" : "") + '</p></div>' +
        '<div class="stat-grid"><div class="stat"><b>' + K.f(r.aliciToplam, 0) + '</b><span>Alıcının ödeyeceği (TL)</span></div><div class="stat"><b>' + K.f(r.saticiToplam, 0) + '</b><span>Satıcının ödeyeceği (TL)</span></div></div>' +
        K.kv([
          { k: "Alıcı harcı (binde 20)", v: K.tl(r.alici) },
          { k: "Satıcı harcı (binde 20)" + (tek ? " · alıcı öder" : ""), v: K.tl(r.satici) },
          r.doner ? { k: "Döner sermaye bedeli", v: K.tl(r.doner) } : null,
          { k: "Toplam tapu masrafı", v: K.tl(r.toplamMasraf), cls: "is-total" }
        ]) + (r.doner ? "" : '<p class="hc-note">Döner sermaye bedeli eklenmedi; il ve ilçeye göre değiştiği için tapu müdürlüğünden öğrenip yazabilirsin.</p>'));
      return { text: "Tapu harcı 2026: matrah " + K.tl(r.matrah) + " → alıcı " + K.tl(r.alici) + ", satıcı " + K.tl(r.satici) + ", toplam " + K.tl(r.toplamHarc) + "." };
    }
  });`
};
