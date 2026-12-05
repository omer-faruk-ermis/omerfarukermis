export default {
  slug: "kdv-hesaplama",
  cat: "hesaplama",
  title: "KDV Hesaplama 2026 – %1, %10, %20 KDV Dahil ve Hariç",
  desc: "KDV dahil ve KDV hariç tutarı 2026 oranlarıyla (%1, %10, %20) hesapla. Tersten KDV, KDV tutarı ve üç oranın karşılaştırması tek ekranda, ücretsiz.",
  appName: "KDV Hesaplama 2026",
  crumb: "KDV hesaplama",
  h1: "KDV hesaplama 2026",
  lead: "Tutarı yaz, KDV'nin eklenmesini mi ayrılmasını mı istediğini seç. KDV hariç tutar, KDV ve KDV dahil toplam üç oran için birden hesaplanır.",
  params: true,
  calc: ["genel"],
  disclaimer: "Sonuçlar bilgi amaçlıdır. Fatura ve beyanname işlemlerinde mali müşavirinle doğrula.",
  tool: `
          <form id="f" autocomplete="off" novalidate>
            <div class="hc-modes">
              <div class="seg" data-seg="mod" role="group" aria-label="Hesap yönü">
                <button type="button" data-v="haric">KDV hariç → dahil</button>
                <button type="button" data-v="dahil">KDV dahil → hariç</button>
              </div>
              <input type="hidden" name="mod" value="haric">
            </div>
            <div class="hc-split">
              <div class="hc-fields">
                <div class="field">
                  <label for="tutar" id="tutarLbl">KDV hariç tutar</label>
                  <div class="input-group"><input class="input input--lg" id="tutar" name="tutar" data-num data-fmt inputmode="decimal" value="1.000"><span class="addon">TL</span></div>
                </div>
                <div class="field">
                  <span class="label" id="oranLbl">KDV oranı</span>
                  <div class="seg" data-seg="oran" role="group" aria-labelledby="oranLbl">
                    <button type="button" data-v="20">%20</button>
                    <button type="button" data-v="10">%10</button>
                    <button type="button" data-v="1">%1</button>
                    <button type="button" data-v="ozel">Özel</button>
                  </div>
                  <input type="hidden" name="oran" value="20">
                </div>
                <div class="field" data-show-oran="ozel" hidden>
                  <label for="ozel">Özel oran</label>
                  <div class="input-group"><input class="input" id="ozel" name="ozel" data-num inputmode="decimal" value="18"><span class="addon">%</span></div>
                </div>
              </div>
              <div class="hc-out" id="out" aria-live="polite"></div>
            </div>
            %%ACTIONS%%
          </form>
          <div class="hc-section">
            <div class="row"><h2>Tüm oranlarla karşılaştır</h2></div>
            <div id="tbl"></div>
          </div>`,
  prose: `
          <h2>KDV nasıl hesaplanır?</h2>
          <p>Katma Değer Vergisi (KDV), mal ve hizmet fiyatına eklenen dolaylı bir vergidir. Hesap iki yönde yapılır: KDV hariç tutara vergi eklemek ya da KDV dahil tutarın içindeki vergiyi ayırmak. Araçtaki yön düğmesi bu ikisi arasında geçiş yapar.</p>

          <h3>KDV hariç tutara KDV ekleme</h3>
          <p>KDV dahil tutar = KDV hariç tutar × (1 + oran). KDV tutarı = KDV hariç tutar × oran.</p>
          <p>Örnek: 1.000 TL'lik hizmete %20 KDV → 1.000 × 0,20 = 200 TL KDV, toplam 1.200 TL.</p>

          <h3>KDV dahil tutardan KDV'yi ayırma (tersten KDV)</h3>
          <p>KDV hariç tutar = KDV dahil tutar / (1 + oran). Burada en sık yapılan hata dahil tutardan doğrudan %20 düşmektir. 1.200 TL'den %20 düşersen 960 TL bulursun; doğrusu 1.200 / 1,20 = <b>1.000 TL</b>'dir. KDV ise 200 TL'dir.</p>

          <h3>2026 KDV oranları</h3>
          <table>
            <tr><th>Oran</th><th>Nerelerde uygulanır (örnekler)</th></tr>
            <tr><td>%20</td><td>Genel oran: elektronik, mobilya, otomotiv, çoğu hizmet, serbest meslek faturaları</td></tr>
            <tr><td>%10</td><td>Giyim ve tekstil ürünlerinin bir kısmı, lokanta ve kafe hizmetleri, bazı gıda ürünleri, otel konaklaması</td></tr>
            <tr><td>%1</td><td>Ekmek, un, bakliyat gibi temel gıdalar, gazete ve dergi, bazı tarım ürünleri</td></tr>
          </table>
          <p>Oranlar 10 Temmuz 2023'ten beri değişmedi. Bir ürünün hangi orana tabi olduğu KDV Kanunu'na ekli listelerde yazar; emin değilsen faturadaki oranı esas al. Eski faturalarda görülen %8 ve %18 oranlarını "Özel" seçeneğiyle hesaplayabilirsin.</p>

          <h3>Örnek tablo (%20 KDV)</h3>
          <table>
            <tr><th>KDV hariç</th><th>KDV</th><th>KDV dahil</th></tr>
            <tr><td>500,00 TL</td><td>100,00 TL</td><td>600,00 TL</td></tr>
            <tr><td>2.500,00 TL</td><td>500,00 TL</td><td>3.000,00 TL</td></tr>
            <tr><td>10.000,00 TL</td><td>2.000,00 TL</td><td>12.000,00 TL</td></tr>
            <tr><td>41.666,67 TL</td><td>8.333,33 TL</td><td>50.000,00 TL</td></tr>
          </table>

          <h3>Nasıl kullanılır?</h3>
          <ol>
            <li>Elindeki tutar vergisizse "KDV hariç → dahil", vergiliyse "KDV dahil → hariç" seç.</li>
            <li>Tutarı yaz; 12.500,50 gibi Türkçe biçimde girebilirsin.</li>
            <li>Oranı seç. Alttaki tablo aynı tutarı %1, %10 ve %20 ile birlikte gösterir.</li>
            <li>"Sonucu kopyala" ile teklif ya da faturaya yapıştırabilir, "Paylaşım linki" ile hesabı muhasebecine gönderebilirsin.</li>
          </ol>
          <p>Kuruş yuvarlaması: Faturalarda KDV satır bazında hesaplanıp yuvarlandığı için toplamda 1–2 kuruş fark görülebilir; bu normaldir.</p>
          <p>Fatura tutarını yazıyla yazmak için <a href="/sayiyi-yaziya-cevirme/">sayıyı yazıya çevirme</a>, indirim ve zam hesapları için <a href="/yuzde-hesaplama/">yüzde hesaplama</a>, serbest hesaplar için <a href="/hesap-makinesi/">hesap makinesi</a> aracını kullanabilirsin.</p>`,
  faqs: [
    ["2026'da KDV oranları nedir?","Genel oran %20, indirimli oranlar %10 ve %1'dir. Oranlar Temmuz 2023'ten beri değişmedi."],
    ["KDV dahil fiyattan KDV hariç tutar nasıl bulunur?","KDV dahil tutarı (1 + oran) değerine bölersin. Örnek: 1.200 TL / 1,20 = 1.000 TL; KDV 200 TL'dir."],
    ["KDV hariç tutara KDV nasıl eklenir?","Tutarı (1 + oran) ile çarparsın. Örnek: 1.000 TL × 1,20 = 1.200 TL."],
    ["%18 KDV hâlâ geçerli mi?","Hayır. 10 Temmuz 2023'te %18'lik genel oran %20'ye, %8'lik oran %10'a çıktı. Eski faturaları hesaplamak için araçtaki \"Özel\" oranı kullanabilirsin."],
    ["Hangi ürünlerde %1 KDV uygulanır?","Ekmek, un ve bakliyat gibi temel gıdalarda, gazete ve dergide ve bazı tarım ürünlerinde %1 uygulanır. Bir ürünün oranından emin değilsen faturadaki oranı esas al."]
  ],
  script: `
  var G = HC.genel, K = Kit, P = TR_PARAMS;
  var lbl = document.getElementById("tutarLbl");
  K.tool({
    form: "#f", slug: "kdv-hesaplama",
    calc: function (v) {
      var dahil = v.mod === "dahil";
      lbl.textContent = dahil ? "KDV dahil tutar" : "KDV hariç tutar";
      var oran = v.oran === "ozel" ? v.ozel : +v.oran;
      if (!isFinite(v.tutar) || !isFinite(oran) || oran < 0) { K.put("#out", '<div class="hc-empty">Tutarı ve oranı gir.</div>'); K.put("#tbl", ""); return; }
      if (v.tutar <= 0) { K.put("#out", '<p class="hc-note" role="alert">Tutar sıfırdan büyük olmalı.</p>'); K.put("#tbl", ""); return; }
      var r = G.kdv(v.tutar, oran, v.mod);
      K.put("#out",
        '<div class="result result--hero"><span class="result-label">' + (dahil ? "KDV hariç tutar" : "KDV dahil tutar") + '</span><span class="result-value">' + K.f(dahil ? r.haric : r.dahil) + '<small>TL</small></span><p class="result-sub">KDV tutarı: <b>' + K.tl(r.kdv) + '</b> (' + K.pct(oran, 2) + ')</p></div>' +
        K.kv([{ k: "KDV hariç tutar", v: K.tl(r.haric) }, { k: "KDV (" + K.pct(oran, 2) + ")", v: K.tl(r.kdv) }, { k: "KDV dahil tutar", v: K.tl(r.dahil), cls: "is-total" }]));
      var rates = P.kdv.slice().reverse(); if (rates.indexOf(oran) < 0) rates.push(oran);
      K.put("#tbl", K.table(["Oran", "KDV hariç", "KDV", "KDV dahil"], rates.map(function (o) {
        var x = G.kdv(v.tutar, o, v.mod); return { cls: o === oran ? "is-hl" : "", cells: [K.pct(o, 2), K.tl(x.haric), K.tl(x.kdv), K.tl(x.dahil)] };
      }), null, { label: "KDV oran karşılaştırması" }));
      return { text: "KDV " + K.pct(oran, 2) + ": hariç " + K.tl(r.haric) + " + KDV " + K.tl(r.kdv) + " = dahil " + K.tl(r.dahil) };
    }
  });`
};
