export default {
  slug: "ihbar-tazminati-hesaplama",
  cat: "finans",
  title: "İhbar Tazminatı Hesaplama 2026 – İhbar Süresi",
  desc: "Çalışma süresine göre ihbar süreni (2-8 hafta) ve brüt/net ihbar tazminatını hesapla. Gelir vergisi dilimi tahmini ve damga vergisi kesintisi dahil.",
  appName: "İhbar Tazminatı Hesaplama 2026",
  crumb: "İhbar tazminatı",
  h1: "İhbar tazminatı hesaplama 2026",
  lead: "Giriş-çıkış tarihini ve brüt ücretini gir. İhbar süreni, brüt tazminatı, gelir ve damga vergisini, eline geçecek net tutarı birlikte gösterir.",
  params: true,
  calc: ["tarih", "tazminat", "maas"],
  paramsList: [
    "İhbar süreleri: 2 / 4 / 6 / 8 hafta (İş Kanunu md. 17)",
    "Günlük ücret = giydirilmiş brüt / 30",
    "Tavan uygulanmaz",
    "Gelir vergisi: o yılki dilimin (%15–40)",
    "Damga vergisi binde 7,59"
  ],
  sources: [["4857 sayılı İş Kanunu md. 17", "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=4857&MevzuatTur=1&MevzuatTertip=5"], ["Vergi dilimleri 2026", "https://www.alomaliye.com/2025/12/31/2026-yili-vergi-dilimleri/"]],
  tool: `
          <form id="f" autocomplete="off" novalidate>
            <div class="hc-split">
              <div class="hc-fields">
                <div class="hc-2">
                  <div class="field"><label for="giris">İşe giriş tarihi</label><input class="input" type="date" id="giris" name="giris"></div>
                  <div class="field"><label for="cikis">Fesih (bildirim) tarihi</label><input class="input" type="date" id="cikis" name="cikis"></div>
                </div>
                <div class="field">
                  <label for="brut">Son aylık brüt ücret</label>
                  <div class="input-group"><input class="input input--lg" id="brut" name="brut" data-num data-fmt inputmode="decimal" placeholder="ör. 45.000"><span class="addon">TL</span></div>
                </div>
                <div class="calc-advanced">
                <div class="field">
                  <label for="ekler">Düzenli yan ödemeler (aylık, brüt)</label>
                  <div class="input-group"><input class="input" id="ekler" name="ekler" data-num data-fmt inputmode="decimal" placeholder="0"><span class="addon">TL</span></div>
                </div>
                <div class="field">
                  <label for="gv">Gelir vergisi dilimin</label>
                  <select class="select" id="gv" name="gv">
                    <option value="oto">Otomatik tahmin (çıkış ayı ve brüte göre)</option>
                    <option value="15">%15 (yıllık matrah 190.000 TL'ye kadar)</option>
                    <option value="20">%20 (190.000 – 400.000 TL)</option>
                    <option value="27">%27 (400.000 – 1.500.000 TL)</option>
                    <option value="35">%35 (1.500.000 – 5.300.000 TL)</option>
                    <option value="40">%40 (5.300.000 TL üzeri)</option>
                  </select>
                  <span class="hint" id="gvHint">Otomatik seçenek, yıl başından çıkış ayına kadar aynı brütle çalıştığını varsayar. Bordrondaki kümülatif matrahı biliyorsan dilimi elle seçebilirsin.</span>
                </div>
                </div>
              </div>
              <div class="hc-out" id="out" aria-live="polite"></div>
            </div>
            %%ACTIONS%%
          </form>`,
  prose: `
          <h2>İhbar tazminatı nedir, ne zaman ödenir?</h2>
          <p>Belirsiz süreli iş sözleşmesini fesheden taraf, karşı tarafa önceden haber (ihbar) vermek zorundadır. İşveren seni çıkarırken kanuni ihbar süresini beklemezse, bu sürenin ücretini peşin öder. Buna <b>ihbar tazminatı</b> denir. Kural iki yönlüdür: sen bildirim süresine uymadan işi bırakırsan işveren de aynı tutarı senden isteyebilir.</p>

          <h3>2026 ihbar süreleri</h3>
          <table>
            <tr><th>Aynı işverende çalışma süresi</th><th>İhbar süresi</th><th>Gün</th></tr>
            <tr><td>6 aydan az</td><td>2 hafta</td><td>14</td></tr>
            <tr><td>6 ay – 1,5 yıl</td><td>4 hafta</td><td>28</td></tr>
            <tr><td>1,5 yıl – 3 yıl</td><td>6 hafta</td><td>42</td></tr>
            <tr><td>3 yıldan fazla</td><td>8 hafta</td><td>56</td></tr>
          </table>
          <p>Bu süreler 4857 sayılı İş Kanunu'nun 17. maddesinden gelir ve asgaridir; iş sözleşmesiyle uzatılabilir ama kısaltılamaz.</p>

          <h3>Hesaplama formülü</h3>
          <p>İhbar tazminatı = ihbar süresi (gün) × günlük giydirilmiş brüt ücret. Günlük ücret, aylık giydirilmiş brütün 30'a bölünmesiyle bulunur. Kıdem tazminatından farklı olarak <b>tavan yoktur</b> ve tazminat ücret gibi vergilendirilir: gelir vergisi (o yılki dilimine göre) ve binde 7,59 damga vergisi kesilir.</p>

          <h3>Örnek</h3>
          <p>1 Haziran 2023'te işe giren ve 6 Kasım 2026'da işten çıkarılan bir çalışanın süresi 3 yıl 5 ay 5 gündür; ihbar süresi 8 haftadır (56 gün). Brüt ücreti 45.000 TL, bu yıl %20 dilimindedir:</p>
          <table>
            <tr><th>Kalem</th><th>Tutar</th></tr>
            <tr><td>Günlük brüt (45.000 / 30)</td><td>1.500,00 TL</td></tr>
            <tr><td>Brüt ihbar tazminatı (56 × 1.500)</td><td>84.000,00 TL</td></tr>
            <tr><td>Gelir vergisi (%20)</td><td>−16.800,00 TL</td></tr>
            <tr><td>Damga vergisi (binde 7,59)</td><td>−637,56 TL</td></tr>
            <tr><td><b>Net ihbar tazminatı</b></td><td><b>66.562,44 TL</b></td></tr>
          </table>

          <h3>Dikkat edilecek noktalar</h3>
          <ul>
            <li>İşveren ihbar süresini çalıştırarak da kullanabilir. Bu durumda tazminat ödenmez ama sana günde en az 2 saat iş arama izni verilmesi gerekir.</li>
            <li>Gelir vergisi kümülatif matraha göre hesaplandığından, tazminat seni bir üst dilime taşıyabilir. Araç seçtiğin tek dilimi uygular; sınırdaysan sonucu bir dilim yukarısıyla da kontrol et.</li>
            <li>Belirli süreli sözleşmelerde ve haklı nedenle (ahlak ve iyi niyete aykırılık gibi) yapılan fesihlerde ihbar tazminatı doğmaz.</li>
          </ul>
          <p>İhbarla birlikte genellikle kıdem de gündeme gelir: <a href="/kidem-tazminati-hesaplama/">kıdem tazminatı hesaplama</a> aracıyla toplam alacağını, <a href="/issizlik-maasi-hesaplama/">işsizlik maaşı hesaplama</a> ile de sonraki aylarda alacağın ödeneği gör. Vergi dilimini bulmak için <a href="/brut-net-maas-hesaplama/">brüt net maaş hesaplama</a> tablosundaki kümülatif matraha bakabilirsin.</p>`,
  faqs: [
    ["İhbar süreleri ne kadar?","6 aydan az çalışmada 2 hafta, 6 ay–1,5 yıl 4 hafta, 1,5–3 yıl 6 hafta, 3 yıldan fazla 8 haftadır."],
    ["İhbar tazminatı nasıl hesaplanır?","İhbar süresi (gün) × günlük giydirilmiş brüt ücret; kıdem tazminatındaki tavan uygulanmaz."],
    ["İhbar tazminatından vergi kesilir mi?","Evet, gelir vergisi ve binde 7,59 damga vergisi kesilir."],
    ["İstifa edersem ihbar tazminatı alır mıyım?","Hayır. Aksine, ihbar süresine uymadan işi bırakırsan işveren aynı tutarı senden isteyebilir. Haklı nedenle fesihte bu yükümlülük yoktur."],
    ["Gelir vergisi dilimi nasıl tahmin ediliyor?","Araç, çıkış ayına kadar aynı brütle çalıştığını varsayarak yıl başından biriken vergi matrahını bulur ve tazminatı bunun üzerine ekleyerek artan oranlı vergiyi hesaplar. Dilimi istersen elle de seçebilirsin."]
  ],
  aside: `
        <div class="panel">
          <h2 class="panel-title">İşten ayrılırken</h2>
          <div class="hc-quick">
            <a href="/kidem-tazminati-hesaplama/">Kıdem tazminatı <span>tavanlı</span></a>
            <a href="/issizlik-maasi-hesaplama/">İşsizlik maaşı <span>6–10 ay</span></a>
            <a href="/yillik-izin-hesaplama/">Yıllık izin <span>14–26 gün</span></a>
          </div>
        </div>`,
  script: `
  var Z = HC.tazminat, T = HC.tarih, K = Kit;
  var c = document.getElementById("cikis"); if (!c.value) c.value = T.today();
  K.tool({
    form: "#f", slug: "ihbar-tazminati-hesaplama",
    calc: function (v) {
      if (isNaN(T.parse(v.giris)) || isNaN(T.parse(v.cikis)) || !(v.brut > 0)) { K.put("#out", '<div class="hc-empty">İşe giriş tarihini ve son brüt ücretini gir; ihbar süren ve net tazminatın burada çıkacak.</div>'); return; }
      var oto = v.gv === "oto", kum, ayNo = +v.cikis.slice(5, 7);
      if (oto) { kum = 0; for (var i = 1; i <= ayNo; i++) kum = HC.maas.ay(v.brut, i, kum).kumMatrah; }
      var r = Z.ihbar({ giris: v.giris, cikis: v.cikis, brut: v.brut, ekler: v.ekler > 0 ? v.ekler : 0, gvOran: (+v.gv || 15) / 100, kumMatrah: oto ? kum : undefined });
      K.put("#gvHint", oto ? "Tahmin: yıl başından " + T.AYLAR[ayNo - 1] + " sonuna kadar " + K.tl(kum) + " vergi matrahı, " + K.pct(HC.maas.dilimOrani(kum) * 100, 0) + " dilimi. Tazminat dilim atlatırsa vergi artan oranla hesaplanır." : "Seçtiğin dilim tazminatın tamamına uygulanır.");
      if (!r) { K.put("#out", '<div class="hc-empty">Çıkış tarihi giriş tarihinden önce olamaz.</div>'); return; }
      var s = r.sure, sure = s.y + " yıl " + s.m + " ay " + s.d + " gün";
      K.put("#out",
        '<div class="result result--hero"><span class="result-label">Net ihbar tazminatı</span><span class="result-value">' + K.f(r.net) + '<small>TL</small></span><p class="result-sub">Çalışma süresi ' + sure + '</p></div>' +
        '<div class="stat-grid"><div class="stat"><b>' + r.hafta + ' hafta</b><span>İhbar süresi</span></div><div class="stat"><b>' + r.gun + ' gün</b><span>Ücreti ödenecek</span></div></div>' +
        K.kv([
          { k: "Giydirilmiş brüt ücret", v: K.tl(r.giydirilmis) },
          { k: "Günlük brüt ücret (÷30)", v: K.tl(r.gunluk) },
          { k: "Brüt ihbar tazminatı", v: K.tl(r.brut) },
          { k: "Gelir vergisi (" + (oto ? "ortalama " + K.pct(r.gvOran * 100, 1) : K.pct(r.gvOran * 100, 0)) + ")", v: "−" + K.tl(r.gv), cls: "is-minus" },
          { k: "Damga vergisi (binde 7,59)", v: "−" + K.tl(r.damga), cls: "is-minus" },
          { k: "Net ihbar tazminatı", v: K.tl(r.net), cls: "is-total" }
        ]));
      return { text: "İhbar tazminatı: " + sure + " çalışma → " + r.hafta + " hafta (" + r.gun + " gün). Brüt " + K.tl(r.brut) + ", net " + K.tl(r.net) + "." };
    }
  });`
};
