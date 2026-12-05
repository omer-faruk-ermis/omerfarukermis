export default {
  slug: "kira-artis-hesaplama",
  cat: "finans",
  title: "Kira Artış Hesaplama 2026 – Güncel TÜFE Oranı",
  desc: "Mevcut kiranı gir; 12 aylık TÜFE ortalamasına göre yasal üst sınırla yeni kiranı hesapla. Kasım 2026 oranı %31,23; 2025-2026 aylık oran tablosu.",
  appName: "Kira Artış Hesaplama 2026",
  crumb: "Kira artış",
  h1: "Kira artış hesaplama 2026",
  lead: "Mevcut kiranı ve sözleşmenin yenilendiği ayı seç. Yasal üst sınır olan 12 aylık TÜFE ortalamasıyla yeni kiran ve aylık farkı hesaplanır.",
  params: true,
  calc: ["finans"],
  paramsList: [
    "Kasım 2026 yenilemeleri: <b>%31,23</b> (Ekim 2026 verisi)",
    "Ekim 2026 yenilemeleri: <b>%31,49</b>",
    "Eylül 2026 yenilemeleri: <b>%31,79</b>",
    "Dayanak: TBK md. 344 (konut ve çatılı işyeri)",
    "Oranlar her ayın 3'ünde TÜİK bülteniyle güncellenir"
  ],
  sources: [["TÜİK veri portalı", "https://data.tuik.gov.tr/"], ["Capital – Ekim 2026 oranı", "https://www.capital.com.tr/haberler/tum-haberler/ekim-2026-kira-artis-orani-aciklandi-iste-konut-ve-is-yerleri-icin-yeni-kira-artis-hesaplamasi"], ["Teklifimgelsin oran tablosu", "https://teklifimgelsin.com/blog/kira-artis-orani"]],
  tool: `
          <form id="f" autocomplete="off" novalidate>
            <div class="hc-split">
              <div class="hc-fields">
                <div class="field">
                  <label for="kira">Mevcut aylık kira</label>
                  <div class="input-group"><input class="input input--lg" id="kira" name="kira" data-num data-fmt inputmode="decimal" value="20.000"><span class="addon">TL</span></div>
                </div>
                <div class="field">
                  <label for="ay">Sözleşmenin yenilendiği ay</label>
                  <select class="select" id="ay" name="ay"></select>
                  <span class="hint">Yenileme ayında, bir önceki ay açıklanan 12 aylık ortalama uygulanır.</span>
                </div>
                <div class="calc-advanced">
                <div class="field">
                  <label for="oran">Oranı elle gir (isteğe bağlı)</label>
                  <div class="input-group"><input class="input" id="oran" name="oran" data-num inputmode="decimal" placeholder="ör. 25"><span class="addon">%</span></div>
                  <span class="hint">Doluysa tablodaki oranın yerine bu kullanılır. Ev sahibiyle daha düşük bir artışta anlaştıysan buraya yaz.</span>
                </div>
                </div>
              </div>
              <div class="hc-out" id="out" aria-live="polite"></div>
            </div>
            %%ACTIONS%%
          </form>
          <div class="hc-section">
            <div class="row"><h2>Aylara göre kira artış oranları</h2><span class="hc-badge">TÜFE 12 aylık ort.</span></div>
            <div class="hc-table-scroll" id="tbl"></div>
            <p class="hint" style="margin:0">Satıra tıklayarak o ayın oranını seçebilirsin. Son sütun, girdiğin kiraya göre yeni tutardır.</p>
          </div>`,
  style: `#tbl tbody tr { cursor: pointer; }`,
  prose: `
          <h2>Kira artış oranı nasıl belirlenir?</h2>
          <p>Türk Borçlar Kanunu'nun 344. maddesine göre konut ve çatılı işyeri kiralarında, yenilenen kira dönemindeki artış <b>bir önceki kira yılındaki tüketici fiyat endeksinin on iki aylık ortalamalara göre değişim oranını</b> geçemez. Bu oran her ayın 3'ünde TÜİK'in enflasyon bülteniyle açıklanır. Haberlerde "kira artış oranı" diye geçen rakam budur; aylık ya da yıllık enflasyonla karıştırılmamalı.</p>
          <p>Önemli ayrıntı: Sözleşmen Kasım'da yenileniyorsa, 3 Kasım'da açıklanan Ekim verisine bakarsın. Hesaplayıcı yenileme ayını seçtiğinde doğru veriyi kendisi bulur.</p>

          <h3>Yeni kira nasıl hesaplanır?</h3>
          <p>Yeni kira = Mevcut kira × (1 + oran / 100)</p>
          <table>
            <tr><th>Mevcut kira</th><th>Yenileme ayı</th><th>Oran</th><th>Yeni kira</th><th>Aylık fark</th></tr>
            <tr><td>20.000 TL</td><td>Ekim 2026</td><td>%31,49</td><td>26.298,00 TL</td><td>6.298,00 TL</td></tr>
            <tr><td>18.500 TL</td><td>Kasım 2026</td><td>%31,23</td><td>24.277,55 TL</td><td>5.777,55 TL</td></tr>
            <tr><td>25.000 TL</td><td>Ekim 2026</td><td>%31,49</td><td>32.872,50 TL</td><td>7.872,50 TL</td></tr>
          </table>
          <p>Bu oranlar üst sınırdır. Ev sahibi daha az artış isteyebilir ya da taraflar daha düşük bir oranda anlaşabilir; daha yüksek bir artış ise kiracıyı bağlamaz.</p>

          <h3>Konut ve işyeri arasında fark var mı?</h3>
          <p>Hayır. 2024 Temmuz'unda konutlardaki %25 sınırı sona erdiğinden beri konut ve çatılı işyerleri için aynı kural geçerlidir: 12 aylık TÜFE ortalaması. Yabancı para ile yapılan sözleşmeler ve çatısız işyerleri (açık otopark gibi) farklı hükümlere tabidir.</p>

          <h3>5 yılı dolduran kiracılar</h3>
          <p>Beş yıldan uzun süren kira ilişkilerinde, beşinci yılın sonunda yeni kira bedeli hâkim tarafından emsal kiralara ve hakkaniyete göre belirlenebilir (TBK md. 344/3). Bu durumda artış TÜFE ortalamasıyla sınırlı kalmayabilir; dava açılması gerekir ve karar mahkemenindir. Hesaplayıcı yalnız yasal üst sınırı gösterir.</p>

          <h3>Sık yapılan hatalar</h3>
          <ul>
            <li>Yıllık enflasyonu (ör. Ekim ayı yıllık TÜFE) kira artış oranı sanmak. Kira artışında 12 aylık ortalama kullanılır.</li>
            <li>Yenileme ayının kendi verisini beklemek. Kasım yenilemesinde Kasım değil, Ekim verisi kullanılır.</li>
            <li>Artış oranına KDV ya da aidat eklemek. Aidat kiraya dahil değilse ayrı değerlendirilir.</li>
          </ul>
          <p>Ev almayı düşünüyorsan <a href="/tapu-harci-hesaplama/">tapu harcı hesaplama</a> ve <a href="/kredi-hesaplama/">kredi hesaplama</a> araçlarıyla toplam maliyeti, iki tutar arasındaki farkı oran olarak görmek için <a href="/yuzde-hesaplama/">yüzde hesaplama</a> aracını kullanabilirsin.</p>`,
  faqs: [
    ["Kira artış oranı nasıl belirlenir?","Türk Borçlar Kanunu 344. madde gereği, yenilenen dönem artışı önceki 12 aylık TÜFE ortalamasını aşamaz."],
    ["Ekim 2026 kira artış oranı ne kadar?","Ekim 2026'da yenilenen sözleşmeler için yasal üst sınır %31,49'dur (Eylül 2026: %31,79)."],
    ["Yeni kira nasıl hesaplanır?","Mevcut kira × (1 + oran/100). Örnek: 20.000 TL × 1,3149 = 26.298 TL."],
    ["Kasım 2026 kira artış oranı ne kadar?","Kasım 2026'da yenilenen sözleşmelerde 3 Kasım'da açıklanan Ekim verisi kullanılır: 12 aylık TÜFE ortalaması %31,23. 20.000 TL kira en fazla 26.246 TL olur."],
    ["İşyeri kira artışı da aynı mı?","Evet. Konut ve çatılı işyerlerinde aynı kural geçerlidir: artış 12 aylık TÜFE ortalamasını geçemez."]
  ],
  script: `
  var F = HC.finans, K = Kit, AY = ["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
  function ad(k) { return AY[+k.slice(5, 7) - 1] + " " + k.slice(0, 4); }
  var rows = F.kiraTablosu(), sel = document.getElementById("ay");
  sel.innerHTML = rows.map(function (r) { return '<option value="' + r.yenileme + '">' + ad(r.yenileme) + " · " + K.pct(r.oran) + "</option>"; }).join("");
  document.getElementById("tbl").addEventListener("click", function (e) {
    var tr = e.target.closest("tr[data-ay]"); if (!tr) return;
    sel.value = tr.getAttribute("data-ay"); sel.dispatchEvent(new Event("change", { bubbles: true }));
  });
  K.tool({
    form: "#f", slug: "kira-artis-hesaplama",
    calc: function (v) {
      var manual = isFinite(v.oran), o = F.kiraOrani(v.ay || rows[0].yenileme);
      var oran = manual ? v.oran : o && o.oran;
      var tblRows = rows.map(function (r) {
        var y = v.kira > 0 ? F.kira(v.kira, r.oran).yeni : NaN;
        return { cls: r.yenileme === v.ay ? "is-hl" : "", cells: [ad(r.yenileme), ad(r.veriAyi), K.pct(r.oran), isFinite(y) ? K.tl(y) : "—"] };
      });
      document.getElementById("tbl").innerHTML = K.table(["Yenileme ayı", "TÜFE verisi", "Üst sınır", "Yeni kira"], tblRows, null, { label: "Kira artış oranları" });
      Array.prototype.forEach.call(document.querySelectorAll("#tbl tbody tr"), function (tr, i) { tr.setAttribute("data-ay", rows[i].yenileme); });
      if (!(v.kira > 0) || !isFinite(oran)) { K.put("#out", '<div class="hc-empty">Mevcut kirayı gir.</div>'); return; }
      var r = F.kira(v.kira, oran);
      K.put("#out",
        '<div class="result result--hero"><span class="result-label">Yeni aylık kira (en fazla)</span><span class="result-value">' + K.f(r.yeni) + '<small>TL</small></span><p class="result-sub">' + (manual ? "Elle girilen oran: " + K.pct(oran) : ad(v.ay) + " yenilemesi · " + K.pct(oran) + " (" + ad(o.veriAyi) + " verisi)") + '</p></div>' +
        '<div class="stat-grid"><div class="stat"><b>+' + K.f(r.fark) + '</b><span>Aylık artış (TL)</span></div><div class="stat"><b>+' + K.f(r.yillikFark, 0) + '</b><span>Yıllık ek ödeme (TL)</span></div></div>' +
        K.kv([{ k: "Mevcut kira", v: K.tl(r.mevcut) }, { k: "Artış oranı", v: K.pct(oran) }, { k: "Artış tutarı", v: K.tl(r.fark) }, { k: "Yeni kira", v: K.tl(r.yeni), cls: "is-total" }]));
      return { text: "Kira artışı: " + K.tl(r.mevcut) + " × " + K.pct(oran) + " = yeni kira " + K.tl(r.yeni) + " (aylık +" + K.tl(r.fark) + ")." };
    }
  });`
};
