const AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
export default {
  slug: "brut-net-maas-hesaplama",
  cat: "finans",
  title: "Brüt Net Maaş Hesaplama 2026 – Aylık Bordro",
  desc: "2026 vergi dilimleri, SGK kesintileri ve asgari ücret istisnasıyla brütten nete, netten brüte maaşını ay ay hesapla. İşveren maliyeti dahil, ücretsiz.",
  appName: "Brüt Net Maaş Hesaplama 2026",
  crumb: "Brüt net maaş",
  h1: "Brüt net maaş hesaplama 2026",
  lead: "Brüt maaşını yaz, 12 ayın netini, kesintilerini ve işveren maliyetini tek tabloda gör. Elindeki net rakamsa yönü çevir, brütü bulsun.",
  params: true,
  calc: ["maas"],
  paramsList: [
    "Brüt asgari ücret: <b>33.030,00 TL</b> (net 28.075,50 TL)",
    "SGK işçi %14 + işsizlik %1",
    "İşveren SGK %21,75 + işsizlik %2",
    "Gelir vergisi dilimleri: 190 bin / 400 bin / 1,5 milyon / 5,3 milyon TL",
    "Damga vergisi binde 7,59 (istisna 250,70 TL)",
    "SGK tavanı: 297.270,00 TL"
  ],
  sources: [["Asgari ücret (alomaliye)", "https://www.alomaliye.com/2025/12/23/2026-yili-asgari-ucreti-2026-yili-asgari-ucret-bilgilendirme/"], ["Vergi dilimleri", "https://www.alomaliye.com/2025/12/31/2026-yili-vergi-dilimleri/"], ["SGK primleri", "https://www.alomaliye.com/2026/07/29/sgk-primleri-rehberi-2026/"]],
  tool: `
          <form id="f" autocomplete="off" novalidate>
            <div class="hc-modes">
              <div class="seg" data-seg="mod" role="group" aria-label="Hesaplama yönü">
                <button type="button" data-v="brut">Brütten nete</button>
                <button type="button" data-v="net">Netten brüte</button>
              </div>
              <input type="hidden" name="mod" value="brut">
            </div>
            <div class="hc-split">
              <div class="hc-fields">
                <div class="field">
                  <label for="tutar" id="tutarLbl">Aylık brüt maaş</label>
                  <div class="input-group"><input class="input input--lg" id="tutar" name="tutar" data-num data-fmt inputmode="decimal" value="50.000" aria-describedby="tutarHint"><span class="addon">TL</span></div>
                  <span class="hint" id="tutarHint">Örnek: 45.000 ya da 45.000,50</span>
                </div>
                <div class="calc-advanced">
                <div class="field">
                  <label for="ay">Dökümü gösterilecek ay</label>
                  <select class="select" id="ay" name="ay">${AY.map((a, i) => `<option value="${i + 1}">${a}</option>`).join("")}</select>
                </div>
                <div class="field">
                  <label for="tesvik">İşveren SGK teşviki</label>
                  <select class="select" id="tesvik" name="tesvik">
                    <option value="0">Teşviksiz (%21,75)</option>
                    <option value="2">İmalat dışı: 2 puan indirim (%19,75)</option>
                    <option value="5">İmalat: 5 puan indirim (%16,75)</option>
                  </select>
                </div>
                <details class="hc-more" id="zamBox">
                  <summary>Yıl içinde zam aldıysan</summary>
                  <div>
                    <div class="hc-2">
                      <div class="field"><label for="zamAy">Zam ayı</label>
                        <select class="select" id="zamAy" name="zamAy"><option value="">Zam yok</option>${AY.slice(1).map((a, i) => `<option value="${i + 2}">${a}</option>`).join("")}</select></div>
                      <div class="field"><label for="zamTutar">Yeni tutar (TL)</label><input class="input" id="zamTutar" name="zamTutar" data-num data-fmt inputmode="decimal" placeholder="60.000"></div>
                    </div>
                    <span class="hint">Yeni tutar, seçtiğin yöne göre brüt ya da net kabul edilir ve o aydan itibaren uygulanır.</span>
                  </div>
                </details>
                </div>
              </div>
              <div class="hc-out" id="out" aria-live="polite"></div>
            </div>
            %%ACTIONS_CSV%%
          </form>
          <div class="hc-section">
            <div class="row"><h2 id="tblH">12 aylık bordro tablosu (2026)</h2><span class="hc-badge" id="tblBadge">Brütten nete</span></div>
            <div id="tbl"></div>
            <p class="hint" style="margin:0">Kümülatif matrah yıl başından itibaren toplanır; 190.000 TL'yi geçtiğin ay %20 dilimine girersin. Seçili ay vurgulanır.</p>
          </div>`,
  prose: `
          <h2>Brüt maaştan net maaş nasıl hesaplanır?</h2>
          <p>Brüt maaş, işverenin bordroya yazdığı kesintisiz rakamdır. Net maaş ise bu tutardan dört kesinti düşüldükten sonra hesabına yatan paradır. 2026'da sıra şöyle işler:</p>
          <ol>
            <li><b>SGK işçi payı (%14)</b> ve <b>işsizlik sigortası işçi payı (%1)</b> brütten düşülür. Prim, en fazla 297.270 TL'lik SGK tavanı üzerinden kesilir.</li>
            <li>Kalan tutar <b>gelir vergisi matrahıdır</b>. Bu matrah yıl başından itibaren toplanır (kümülatif matrah) ve 2026 tarifesine göre vergilendirilir.</li>
            <li>Hesaplanan gelir vergisinden <b>asgari ücret istisnası</b> düşülür. Yani maaşının asgari ücrete denk gelen kısmı vergiden muaftır.</li>
            <li><b>Damga vergisi</b> brütün binde 7,59'udur; asgari ücrete denk gelen 250,70 TL'lik kısım yine istisnadır.</li>
          </ol>
          <p>Net = Brüt − SGK − İşsizlik − (Gelir vergisi − GV istisnası) − (Damga − damga istisnası). Hesaplayıcı bu formülü 12 ayın her biri için ayrı ayrı uygular.</p>

          <h3>2026 gelir vergisi dilimleri (ücretliler)</h3>
          <table>
            <tr><th>Kümülatif matrah</th><th>Oran</th><th>Dilimin sonuna kadar vergi</th></tr>
            <tr><td>0 – 190.000 TL</td><td>%15</td><td>28.500 TL</td></tr>
            <tr><td>190.000 – 400.000 TL</td><td>%20</td><td>70.500 TL</td></tr>
            <tr><td>400.000 – 1.500.000 TL</td><td>%27</td><td>367.500 TL</td></tr>
            <tr><td>1.500.000 – 5.300.000 TL</td><td>%35</td><td>1.697.500 TL</td></tr>
            <tr><td>5.300.000 TL üzeri</td><td>%40</td><td>—</td></tr>
          </table>

          <h3>Örnek: 50.000 TL brüt maaşın Ocak bordrosu</h3>
          <table>
            <tr><th>Kalem</th><th>Tutar</th></tr>
            <tr><td>Brüt maaş</td><td>50.000,00 TL</td></tr>
            <tr><td>SGK işçi payı (%14)</td><td>−7.000,00 TL</td></tr>
            <tr><td>İşsizlik işçi payı (%1)</td><td>−500,00 TL</td></tr>
            <tr><td>Gelir vergisi matrahı</td><td>42.500,00 TL</td></tr>
            <tr><td>Hesaplanan gelir vergisi (%15)</td><td>6.375,00 TL</td></tr>
            <tr><td>Asgari ücret GV istisnası</td><td>−4.211,33 TL</td></tr>
            <tr><td>Ödenecek gelir vergisi</td><td>−2.163,67 TL</td></tr>
            <tr><td>Damga vergisi (379,50 − 250,70)</td><td>−128,80 TL</td></tr>
            <tr><td><b>Net maaş</b></td><td><b>40.207,53 TL</b></td></tr>
          </table>
          <p>Aynı maaşın Aralık neti 36.511,30 TL'ye iner; yıllık toplam net 466.135,63 TL olur. İşverene aylık maliyeti ise teşviksiz 61.875 TL'dir (brüt + %21,75 SGK + %2 işsizlik).</p>

          <h3>Net maaş neden yıl içinde değişir?</h3>
          <p>Gelir vergisi aylık değil yıllık birikimli hesaplanır. Ocak'ta matrahın 42.500 TL ise Mayıs'ta kümülatif matrah 212.500 TL'ye ulaşır ve 190.000 TL'yi aşan kısım %20'den vergilenir. Asgari ücret istisnası da aynı mantıkla büyür: Ocak–Haziran 4.211,33 TL, Temmuz 4.537,75 TL, Ağustos–Aralık 5.615,10 TL. Bu yüzden bazı aylarda net hafifçe toparlanır, yıl sonuna doğru ise genellikle düşer. Asgari ücretle çalışan biri için iki etki birbirini tam götürür ve net her ay 28.075,50 TL kalır.</p>

          <h3>Netten brüte nasıl hesaplanır?</h3>
          <p>İş tekliflerinde çoğu zaman "net 40.000" denir. Netten brüte hesap için formül tersine çevrilemez, çünkü vergi dilimi brüte bağlıdır. Hesaplayıcı her ay için brütü ikili arama ile kuruşu kuruşuna bulur. Sabit net 40.000 TL isteyen birinin brütü Ocak'ta 49.709,72 TL iken Aralık'ta 55.692,02 TL'ye çıkar; yani "sabit net" anlaşmasının işverene maliyeti yıl içinde artar.</p>

          <h3>İşveren maliyeti ve teşvikler</h3>
          <p>İşveren, brüte ek olarak %21,75 SGK ve %2 işsizlik primi öder. 2026'da hazine teşviki imalat sektöründe 5 puan, diğer sektörlerde 2 puandır. Teşvik menüsünden seçerek maliyetin nasıl değiştiğini görebilirsin. Asgari ücretli bir çalışanın teşviksiz maliyeti 40.874,63 TL'dir.</p>

          <p>İşten ayrılırken alacaklarını görmek için <a href="/kidem-tazminati-hesaplama/">kıdem tazminatı hesaplama</a>, <a href="/ihbar-tazminati-hesaplama/">ihbar tazminatı hesaplama</a> ve <a href="/issizlik-maasi-hesaplama/">işsizlik maaşı hesaplama</a> araçlarına bak. Zam oranını bulmak için <a href="/yuzde-hesaplama/">yüzde hesaplama</a> işini görür.</p>`,
  faqs: [
    ["2026'da brüt maaştan hangi kesintiler yapılır?","%14 SGK işçi payı, %1 işsizlik sigortası, gelir vergisi (%15–40 dilimli) ve binde 7,59 damga vergisi."],
    ["Asgari ücret istisnası nedir?","Her çalışanın gelir ve damga vergisinden asgari ücrete denk gelen kısım düşülür; 2026'da damga istisnası aylık 250,70 TL'dir."],
    ["Net maaş neden yıl içinde düşer?","Kümülatif vergi matrahı arttıkça üst gelir vergisi dilimine geçersin; bu yüzden yılın son aylarında net maaşın azalabilir."],
    ["Asgari ücretli neden vergi ödemez?","Asgari ücretin gelir vergisi ve damga vergisi istisnayla tamamen sıfırlanır. Bu yüzden 33.030 TL brütün neti her ay 28.075,50 TL'dir."],
    ["İşveren maliyeti nasıl hesaplanır?","Brüte %21,75 işveren SGK primi ve %2 işsizlik primi eklenir. Asgari ücretlinin teşviksiz maliyeti 40.874,63 TL'dir; imalatta 5 puan, diğer sektörlerde 2 puan teşvik bu tutarı düşürür."]
  ],
  aside: `
        <div class="panel">
          <h2 class="panel-title">Hızlı örnekler</h2>
          <div class="hc-quick">
            <a href="?mod=brut&tutar=33030">Asgari ücret brüt <span>33.030</span></a>
            <a href="?mod=net&tutar=40000">Net 40.000 isteyen <span>net→brüt</span></a>
            <a href="?mod=brut&tutar=75000">Brüt 75.000 <span>brüt→net</span></a>
            <a href="?mod=brut&tutar=150000&tesvik=5">Brüt 150.000, imalat <span>teşvikli</span></a>
          </div>
        </div>`,
  script: `
  var M = HC.maas, K = Kit, AY = ${JSON.stringify(AY)};
  var lbl = document.getElementById("tutarLbl");
  if (/[?&]zamAy=/.test(location.search)) document.getElementById("zamBox").open = true;
  /* döküm varsayılan olarak içinde bulunulan ayı gösterir (bordrodaki rakamla karşılaştırma için) */
  if (!/[?&]ay=/.test(location.search)) document.getElementById("ay").value = String(new Date().getMonth() + 1);
  K.tool({
    form: "#f", slug: "brut-net-maas-hesaplama",
    calc: function (v) {
      var net = v.mod === "net";
      lbl.textContent = net ? "Aylık net maaş (ele geçen)" : "Aylık brüt maaş";
      K.put("#tblBadge", net ? "Netten brüte" : "Brütten nete");
      if (!(v.tutar > 0)) { K.put("#out", '<div class="hc-empty">Maaş tutarını gir; sonuç yazarken güncellenir.</div>'); K.put("#tbl", ""); return; }
      var list = []; for (var i = 0; i < 12; i++) list.push(v.zamAy && v.zamTutar > 0 && i + 1 >= +v.zamAy ? v.zamTutar : v.tutar);
      var opts = { tesvik: (+v.tesvik || 0) / 100 };
      var r = net ? M.nettenBrute(list, opts) : M.bruttenNete(list, opts);
      var ai = (+v.ay || 1) - 1, a = r.aylar[ai], t = r.toplam, au = M.P.asgari.brut;
      var warn = "";
      if (a.brut < au - 0.005) warn = '<p class="hc-note">Brüt, 2026 asgari ücretinin (33.030 TL) altında. Tam zamanlı çalışmada SGK primi asgari ücret üzerinden kesildiği için sonuç gerçeği yansıtmayabilir.</p>';
      var bMin = Math.min.apply(null, r.aylar.map(function (x) { return x.brut; })), bMax = Math.max.apply(null, r.aylar.map(function (x) { return x.brut; }));
      var sabit = net && !(v.zamAy && v.zamTutar > 0) ? M.sabitBrut(v.tutar, opts) : NaN;
      var o = r.aylar[0];
      var hero = net
        ? '<div class="result result--hero"><span class="result-label">' + AY[ai] + ' brüt maaş</span><span class="result-value" id="res">' + K.f(a.brut) + '<small>TL</small></span><p class="result-sub">' +
          (bMax - bMin > 0.01 ? "Yıl boyunca her ay net " + K.tl(v.tutar) + " için brüt " + K.f(bMin) + " → " + K.f(bMax) + " TL arasında değişir; yıllık toplam brüt " + K.tl(t.brut) + "." : "Net " + K.tl(a.net) + " için gereken brüt.") + '</p></div>'
        : '<div class="result result--hero"><span class="result-label">' + AY[ai] + ' net maaş</span><span class="result-value" id="res">' + K.f(a.net) + '<small>TL</small></span><p class="result-sub">' +
          (ai > 0 ? "Ocak'ta " + K.tl(o.net) + " · " : "") + "Yıllık ortalama " + K.tl(t.net / 12) + (Math.abs(r.aylar[11].net - o.net) > 0.01 ? " · Vergi dilimi yükseldiği için yıl sonuna doğru net düşer." : "") + '</p></div>';
      var stats = net && isFinite(sabit)
        ? '<div class="stat-grid"><div class="stat"><b>' + K.f(sabit) + '</b><span>Sabit brüt (yıllık ort. net ' + K.f(v.tutar, 0) + ')</span></div><div class="stat"><b>' + K.f(a.maliyet, 0) + '</b><span>İşveren maliyeti / ay</span></div></div>'
        : '<div class="stat-grid"><div class="stat"><b>' + K.f(t.net, 0) + '</b><span>Yıllık net (TL)</span></div><div class="stat"><b>' + K.f(a.maliyet, 0) + '</b><span>İşveren maliyeti / ay</span></div></div>';
      K.put("#out", hero + warn + stats +
        K.kv([
          { k: "Brüt maaş", v: K.tl(a.brut) },
          { k: "SGK işçi payı (%14)", v: "−" + K.tl(a.sgk), cls: "is-minus" },
          { k: "İşsizlik işçi payı (%1)", v: "−" + K.tl(a.issizlik), cls: "is-minus" },
          { k: "Gelir vergisi (" + K.pct(a.dilim * 100, 0) + " dilim)", v: K.tl(a.gv) },
          { k: "Asgari ücret GV istisnası", v: K.tl(a.gvIstisna) },
          { k: "Ödenecek gelir vergisi", v: "−" + K.tl(a.gvOdenecek), cls: "is-minus" },
          { k: "Damga vergisi (istisna sonrası)", v: "−" + K.tl(a.damga), cls: "is-minus" },
          { k: "Net maaş", v: K.tl(a.net), cls: "is-total" }
        ]));
      var head = ["Ay", "Brüt", "SGK", "İşsizlik", "GV matrahı", "Küm. matrah", "Hesap. GV", "GV istisnası", "Ödenecek GV", "Damga", "Net", "İşveren maliyeti"];
      var rows = r.aylar.map(function (x, i) {
        return { cls: i === ai ? "is-hl" : "", cells: [AY[i], K.f(x.brut), K.f(x.sgk), K.f(x.issizlik), K.f(x.gvMatrah), K.f(x.kumMatrah), K.f(x.gv), K.f(x.gvIstisna), K.f(x.gvOdenecek), K.f(x.damga), "<b>" + K.f(x.net) + "</b>", K.f(x.maliyet)] };
      });
      K.put("#tbl", K.table(head, rows, ["Toplam", K.f(t.brut), K.f(t.sgk), K.f(t.issizlik), K.f(t.gvMatrah), "", K.f(t.gv), K.f(t.gvIstisna), K.f(t.gvOdenecek), K.f(t.damga), K.f(t.net), K.f(t.maliyet)], { label: "12 aylık bordro tablosu" }));
      var csv = [head].concat(r.aylar.map(function (x, i) { return [AY[i], x.brut, x.sgk, x.issizlik, x.gvMatrah, x.kumMatrah, x.gv, x.gvIstisna, x.gvOdenecek, x.damga, x.net, x.maliyet].map(function (n) { return typeof n === "number" ? K.f(n) : n; }); }));
      return {
        text: "2026 maaş hesabı (" + (net ? "netten brüte" : "brütten nete") + "): " + AY[ai] + " brüt " + K.tl(a.brut) + " → net " + K.tl(a.net) + ". Yıllık net " + K.tl(t.net) + ", işveren maliyeti " + K.tl(a.maliyet) + "/ay.",
        csv: csv
      };
    }
  });`
};
