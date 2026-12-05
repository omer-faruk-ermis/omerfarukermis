export default {
  slug: "issizlik-maasi-hesaplama",
  cat: "finans",
  title: "İşsizlik Maaşı Hesaplama 2026 – Ne Kadar Alırım?",
  desc: "Son 4 aylık brüt ücretine göre 2026 işsizlik maaşını ve kaç ay alacağını hesapla. 2026 brüt taban 13.212 TL, tavan 26.424 TL; damga kesintisi dahil.",
  appName: "İşsizlik Maaşı Hesaplama 2026",
  crumb: "İşsizlik maaşı",
  h1: "İşsizlik maaşı hesaplama 2026",
  lead: "Son 4 ayın brüt ücretini ve prim gününü gir. Aylık işsizlik ödeneğin, kaç ay alacağın ve toplam tutar hemen çıkar.",
  params: true,
  calc: ["finans"],
  paramsList: [
    "Ödenek: son 4 ay brüt ortalamasının <b>%40</b>'ı",
    "Brüt taban: <b>13.212,00 TL</b> · tavan: <b>26.424,00 TL</b>",
    "Tavan = brüt asgari ücretin %80'i (33.030 × 0,80)",
    "600 gün → 6 ay · 900 gün → 8 ay · 1080 gün → 10 ay",
    "Kesinti: yalnız damga vergisi (binde 7,59)"
  ],
  sources: [["Habertürk – 2026 işsizlik maaşı", "https://www.haberturk.com/2026-issizlik-maasi-ne-kadar-oldu-zamli-issizlik-maasi-kac-tl-ye-yukseldi-en-dusuk-ve-en-yuksek-issizlik-odenegi-ne-kadar-3849742"], ["Kariyer.net rehber", "https://www.kariyer.net/kariyer-rehberi/?p=22851"]],
  tool: `
          <form id="f" autocomplete="off" novalidate>
            <div class="hc-split">
              <div class="hc-fields">
                <span class="label">Son 4 ayın brüt ücreti</span>
                <div class="hc-2">
                  <div class="field"><label for="b1" class="hint">1. ay</label><input class="input" id="b1" name="b1" data-num data-fmt inputmode="decimal" value="40.000"></div>
                  <div class="field"><label for="b2" class="hint">2. ay</label><input class="input" id="b2" name="b2" data-num data-fmt inputmode="decimal" value="42.000"></div>
                  <div class="field"><label for="b3" class="hint">3. ay</label><input class="input" id="b3" name="b3" data-num data-fmt inputmode="decimal" value="42.000"></div>
                  <div class="field"><label for="b4" class="hint">4. ay</label><input class="input" id="b4" name="b4" data-num data-fmt inputmode="decimal" value="45.000"></div>
                </div>
                <span class="hint">Aylar aynıysa yalnız birincisini doldurman yeterli; boş bırakılanlar ortalamaya girmez.</span>
                <div class="field">
                  <label for="gun">Son 3 yılda ödenen işsizlik sigortası prim günü</label>
                  <input class="input" id="gun" name="gun" data-num inputmode="numeric" value="950">
                  <span class="hint">e-Devlet → SGK Hizmet Dökümü'nden bakabilirsin.</span>
                </div>
                <div class="calc-advanced">
                <label class="check"><input type="checkbox" name="kesintisiz" checked> Son 120 gün kesintisiz çalıştım</label>
                </div>
              </div>
              <div class="hc-out" id="out" aria-live="polite"></div>
            </div>
            %%ACTIONS%%
          </form>`,
  prose: `
          <h2>İşsizlik maaşı nasıl hesaplanır?</h2>
          <p>İşsizlik ödeneği, kendi isteği ve kusuru dışında işini kaybeden sigortalılara İŞKUR tarafından ödenir. Tutar, son 4 ayın prime esas brüt kazançlarının ortalamasına göre bulunur:</p>
          <ol>
            <li>Son 4 ayın brüt kazançları toplanıp 4'e bölünür.</li>
            <li>Bu ortalamanın <b>%40</b>'ı aylık brüt ödenektir.</li>
            <li>Sonuç brüt asgari ücretin %80'ini geçemez. 2026'da bu tavan <b>26.424 TL</b>'dir.</li>
            <li>Ödenekten yalnız binde 7,59 damga vergisi kesilir; gelir vergisi ve SGK primi yoktur.</li>
          </ol>

          <h3>2026 işsizlik maaşı tutarları</h3>
          <table>
            <tr><th></th><th>Brüt</th><th>Damga</th><th>Net</th></tr>
            <tr><td>En düşük (asgari ücretli)</td><td>13.212,00 TL</td><td>100,28 TL</td><td>13.111,72 TL</td></tr>
            <tr><td>En yüksek (tavan)</td><td>26.424,00 TL</td><td>200,56 TL</td><td>26.223,44 TL</td></tr>
          </table>
          <p>Son 4 ay ortalaması 66.060 TL'yi geçen herkes tavandan alır. Yani 70.000 TL ile 200.000 TL brüt maaşı olan iki kişinin işsizlik maaşı aynıdır.</p>

          <h3>İşsizlik maaşı kaç ay ödenir?</h3>
          <table>
            <tr><th>Son 3 yılda prim günü</th><th>Ödeme süresi</th></tr>
            <tr><td>600 – 899 gün</td><td>180 gün (6 ay)</td></tr>
            <tr><td>900 – 1079 gün</td><td>240 gün (8 ay)</td></tr>
            <tr><td>1080 gün ve üzeri</td><td>300 gün (10 ay)</td></tr>
          </table>
          <p>Bunlara ek olarak işten ayrılmadan önceki son <b>120 gün kesintisiz</b> prim ödenmiş olmalı.</p>

          <h3>Örnek</h3>
          <p>Son dört ayda 40.000, 42.000, 42.000 ve 45.000 TL brüt kazanan, son üç yılda 950 gün primi olan bir çalışanın ortalaması 42.250 TL'dir. Ödenek 42.250 × %40 = 16.900 TL brüt, damga sonrası 16.771,73 TL nettir. 950 gün 8 aylık hakka denk gelir; toplamda 134.173,84 TL net alır.</p>

          <h3>Kimler alamaz?</h3>
          <p>Kendi isteğiyle istifa edenler, ahlak ve iyi niyet kurallarına aykırı davranış nedeniyle (İş Kanunu md. 25/II) çıkarılanlar ve emekli olup ayrılanlar işsizlik ödeneği alamaz. Başvuru, işten ayrıldıktan sonraki <b>30 gün içinde</b> İŞKUR'a ya da e-Devlet üzerinden yapılmalıdır; geç kalınan günler toplam süreden düşülür.</p>
          <p>İşten çıkışta diğer alacaklarını görmek için <a href="/kidem-tazminati-hesaplama/">kıdem tazminatı hesaplama</a> ve <a href="/ihbar-tazminati-hesaplama/">ihbar tazminatı hesaplama</a> araçlarını kullan. Prim gününü tarihlerden saymak için <a href="/gun-hesaplama/">gün hesaplama</a> işine yarar.</p>`,
  faqs: [
    ["2026'da işsizlik maaşı ne kadar?","Son 4 aylık brüt ortalamanın %40'ıdır; brüt alt sınır 13.212 TL, üst sınır 26.424 TL (brüt asgari ücretin %80'i)."],
    ["İşsizlik maaşı kaç ay ödenir?","600 gün prim 6 ay, 900 gün 8 ay, 1080 gün 10 ay ödenir; son 120 gün kesintisiz çalışmış olman gerekir."],
    ["İşsizlik maaşından kesinti yapılır mı?","Yalnızca binde 7,59 damga vergisi kesilir; örneğin en yüksek tutar net 26.223,44 TL'dir."],
    ["İstifa eden işsizlik maaşı alabilir mi?","Hayır. Kendi isteğiyle istifa edenler ve ahlak ve iyi niyet kurallarına aykırı davranış nedeniyle çıkarılanlar işsizlik ödeneği alamaz."],
    ["İşsizlik maaşına ne zaman başvurmalıyım?","İşten ayrıldıktan sonraki 30 gün içinde İŞKUR'a ya da e-Devlet üzerinden başvurmalısın; geç kalınan günler toplam süreden düşülür."]
  ],
  aside: `
        <div class="panel">
          <h2 class="panel-title">Hızlı örnekler</h2>
          <div class="hc-quick">
            <a href="?b1=33030&b2=&b3=&b4=&gun=700">Asgari ücretli <span>taban</span></a>
            <a href="?b1=90000&b2=&b3=&b4=&gun=1100">Yüksek maaş <span>tavan</span></a>
          </div>
        </div>`,
  script: `
  var F = HC.finans, K = Kit;
  K.tool({
    form: "#f", slug: "issizlik-maasi-hesaplama",
    calc: function (v) {
      var r = F.issizlik({ brutlar: [v.b1, v.b2, v.b3, v.b4], primGun: isFinite(v.gun) ? v.gun : 0, kesintisiz: v.kesintisiz });
      if (!r) { K.put("#out", '<div class="hc-empty">En az bir ayın brüt ücretini gir.</div>'); return; }
      var badge = r.hak ? '<span class="hc-badge hc-badge--ok">Hak var · ' + r.ay + ' ay</span>' : '<span class="hc-badge hc-badge--bad">Şartlar sağlanmıyor</span>';
      var note = "";
      if (!r.gun) note = '<p class="hc-note">Son 3 yılda en az 600 gün işsizlik sigortası primi gerekir.</p>';
      else if (!v.kesintisiz) note = '<p class="hc-note">Son 120 gün kesintisiz çalışma şartı sağlanmadan ödenek bağlanmaz.</p>';
      if (r.tavanda) note += '<p class="hc-note hc-note--ok">Ortalaman yüksek olduğu için tavandan (26.424 TL brüt) alırsın.</p>';
      if (r.tabanda) note += '<p class="hc-note">Ortalama asgari ücretin altında görünüyor; ödenek asgari ücret üzerinden (13.212 TL brüt) hesaplandı.</p>';
      K.put("#out",
        '<div class="result result--hero"><span class="result-label">Aylık net işsizlik maaşı</span><span class="result-value">' + K.f(r.net) + '<small>TL</small></span>' + badge + '</div>' + note +
        '<div class="stat-grid"><div class="stat"><b>' + (r.hak ? r.gun + " gün" : "—") + '</b><span>Ödeme süresi</span></div><div class="stat"><b>' + (r.hak ? K.f(r.toplamNet, 0) : "—") + '</b><span>Toplam net (TL)</span></div></div>' +
        K.kv([
          { k: "4 ay brüt ortalaması", v: K.tl(r.ortalama) },
          { k: "Ortalamanın %40'ı", v: K.tl(r.ham) },
          { k: "Aylık brüt ödenek", v: K.tl(r.brut) },
          { k: "Günlük brüt ödenek", v: K.tl(r.gunluk) },
          { k: "Damga vergisi", v: "−" + K.tl(r.damga), cls: "is-minus" },
          { k: "Aylık net ödenek", v: K.tl(r.net), cls: "is-total" }
        ]));
      return { text: "2026 işsizlik maaşı: aylık net " + K.tl(r.net) + " (brüt " + K.tl(r.brut) + ")" + (r.hak ? ", " + r.ay + " ay, toplam net " + K.tl(r.toplamNet) : ", şartlar sağlanmıyor") + "." };
    }
  });`
};
