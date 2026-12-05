export default {
  slug: "vucut-kitle-indeksi-hesaplama",
  cat: "hesaplama",
  title: "Vücut Kitle İndeksi Hesaplama – BMI Hesapla",
  desc: "Boyunu ve kilonu gir; vücut kitle indeksini (BMI/VKİ), Dünya Sağlık Örgütü sınıfını ve boyuna göre sağlıklı kilo aralığını hemen öğren. Ücretsiz.",
  appName: "Vücut Kitle İndeksi Hesaplama",
  appCategory: "HealthApplication",
  crumb: "Vücut kitle indeksi",
  h1: "Vücut kitle indeksi hesaplama",
  lead: "Boyunu ve kilonu gir. Vücut kitle indeksin (VKİ/BMI), Dünya Sağlık Örgütü sınıflamasındaki yerin ve boyuna göre sağlıklı kilo aralığın hemen çıkar.",
  adContext: "saglik",
  calc: ["genel"],
  disclaimer: "VKİ bir tarama ölçüsüdür, tanı koymaz. Sonuçlar tıbbi tavsiye yerine geçmez; kilo ve sağlık hedeflerin için doktoruna danış.",
  tool: `
          <form id="f" autocomplete="off" novalidate>
            <div class="hc-split">
              <div class="hc-fields">
                <div class="field"><label for="boy">Boy</label><div class="input-group"><input class="input input--lg" id="boy" name="boy" data-num inputmode="decimal" value="175"><span class="addon">cm</span></div></div>
                <div class="field"><label for="kilo">Kilo</label><div class="input-group"><input class="input input--lg" id="kilo" name="kilo" data-num inputmode="decimal" value="70"><span class="addon">kg</span></div></div>
                <p class="hint" style="margin:0">Yetişkinler (20 yaş ve üzeri) için geçerlidir. Çocuk ve ergenlerde yaşa ve cinsiyete göre persentil eğrileri kullanılır.</p>
              </div>
              <div class="hc-out" id="out" aria-live="polite"></div>
            </div>
            %%ACTIONS%%
          </form>`,
  prose: `
          <h2>Vücut kitle indeksi nasıl hesaplanır?</h2>
          <p>Vücut kitle indeksi (VKİ, İngilizcesiyle BMI), kilonun boya göre uygun olup olmadığını gösteren basit bir ölçüdür. Formül: <b>VKİ = kilo (kg) / boy (m)²</b>. 1,75 m boyunda ve 70 kg ağırlığındaki biri için: 70 / (1,75 × 1,75) = 70 / 3,0625 = <b>22,9</b>. Bu değer normal aralıktadır.</p>

          <h3>Dünya Sağlık Örgütü VKİ sınıflaması</h3>
          <table>
            <tr><th>VKİ</th><th>Sınıf</th></tr>
            <tr><td>18,5'in altı</td><td>Zayıf</td></tr>
            <tr><td>18,5 – 24,9</td><td>Normal</td></tr>
            <tr><td>25,0 – 29,9</td><td>Fazla kilolu</td></tr>
            <tr><td>30,0 – 34,9</td><td>Obez (I. derece)</td></tr>
            <tr><td>35,0 – 39,9</td><td>Obez (II. derece)</td></tr>
            <tr><td>40 ve üzeri</td><td>Morbid obez (III. derece)</td></tr>
          </table>

          <h3>Boya göre sağlıklı kilo aralığı</h3>
          <p>Normal VKİ aralığını (18,5–24,9) boyunun karesiyle çarparsan sağlıklı kilo aralığını bulursun. Hesaplayıcı bunu sonuç kutusunda gösterir ve şu anki kilonla aradaki farkı yazar.</p>
          <table>
            <tr><th>Boy</th><th>Sağlıklı kilo aralığı</th></tr>
            <tr><td>155 cm</td><td>44,4 – 59,8 kg</td></tr>
            <tr><td>160 cm</td><td>47,4 – 63,7 kg</td></tr>
            <tr><td>165 cm</td><td>50,4 – 67,8 kg</td></tr>
            <tr><td>170 cm</td><td>53,5 – 72,0 kg</td></tr>
            <tr><td>175 cm</td><td>56,7 – 76,3 kg</td></tr>
            <tr><td>180 cm</td><td>59,9 – 80,7 kg</td></tr>
            <tr><td>185 cm</td><td>63,3 – 85,2 kg</td></tr>
            <tr><td>190 cm</td><td>66,8 – 89,9 kg</td></tr>
          </table>

          <h3>VKİ'nin sınırları</h3>
          <p>VKİ, kas ve yağı ayırt edemez. Bu yüzden düzenli ağırlık çalışan sporcularda yüksek, kas kaybı olan yaşlılarda düşük çıkıp yanıltabilir. Hamilelikte kullanılmaz. Asya kökenli bireylerde bazı sağlık kuruluşları fazla kilo sınırını 23 olarak alır. Daha net bir resim için bel çevresi de ölçülür: kadınlarda 88 cm, erkeklerde 102 cm üzeri bel çevresi, VKİ normal olsa bile risk işaretidir.</p>

          <h3>Nasıl kullanılır?</h3>
          <ol>
            <li>Boyunu santimetre olarak yaz (ör. 168).</li>
            <li>Kilonu kilogram olarak yaz; 72,5 gibi ondalıklı girebilirsin.</li>
            <li>Sonuç, renkli ölçek üzerinde işaretlenir. "Paylaşım linki" ile değerleri kaydedip ileride ilerlemeni karşılaştırabilirsin.</li>
          </ol>
          <p>Hedef kilonu farklı formüllerle görmek için <a href="/ideal-kilo-hesaplama/">ideal kilo hesaplama</a>, hamileysen haftanı takip etmek için <a href="/gebelik-hesaplama/">gebelik hesaplama</a> aracına bakabilirsin. Kilo değişimini yüzde olarak görmek istersen <a href="/yuzde-hesaplama/">yüzde hesaplama</a> işini görür.</p>`,
  faqs: [
    ["Vücut kitle indeksi nasıl hesaplanır?","Kilonu (kg) boyunun (m) karesine bölersin. Örnek: 70 / (1,75 × 1,75) = 22,9."],
    ["Normal VKİ aralığı nedir?","Dünya Sağlık Örgütü'ne göre 18,5–24,9 normal, 25–29,9 fazla kilolu, 30 ve üzeri obezdir."],
    ["VKİ herkes için doğru mu?","Kas kütlesi yüksek sporcularda, hamilelerde ve çocuklarda yanıltıcı olabilir; çocuklarda yaşa göre persentil kullanılır."],
    ["Boyuma göre sağlıklı kilo kaç?","VKİ 18,5–24,9 aralığına denk gelen kilolardır. Örneğin 1,70 m için yaklaşık 53,5–72 kg, 1,80 m için 59,9–80,7 kg."],
    ["VKİ ile bel çevresi birlikte mi değerlendirilmeli?","Evet. VKİ normal olsa bile kadınlarda 88 cm, erkeklerde 102 cm üzeri bel çevresi sağlık riski işaretidir."]
  ],
  script: `
  var G = HC.genel, K = Kit;
  K.tool({
    form: "#f", slug: "vucut-kitle-indeksi-hesaplama",
    calc: function (v) {
      var boy = v.boy > 0 && v.boy < 3 ? v.boy * 100 : v.boy;
      var r = G.vki(boy, v.kilo);
      if (!r || boy < 50 || boy > 250 || v.kilo > 400) { K.put("#out", '<div class="hc-empty">Boyunu (cm) ve kilonu (kg) gir.</div>'); return; }
      var cls = { zayif: "warn", normal: "ok", fazla: "warn" }[r.sinif.k] || "bad";
      var pos = Math.max(0, Math.min(100, (r.vki - 10) / 35 * 100));
      var diff = r.hedef ? (v.kilo < r.min ? "Normal aralığa " + K.f(r.hedef, 1) + " kg uzaktasın (alt sınır)." : "Normal aralığın üst sınırına " + K.f(r.hedef, 1) + " kg uzaktasın.") : "Boyuna göre sağlıklı kilo aralığındasın.";
      K.put("#out",
        '<div class="result result--hero"><span class="result-label">Vücut kitle indeksi</span><span class="result-value">' + K.f(r.vki, 1) + '<small>kg/m²</small></span><span class="hc-badge hc-badge--' + cls + '">' + r.sinif.ad + '</span></div>' +
        '<div class="hc-gauge-wrap" aria-hidden="true"><div class="hc-gauge"><i></i><i></i><i></i><i></i><i></i><i></i></div><span class="hc-gauge-mark" style="left:' + pos + '%"><b>' + K.f(r.vki, 1) + '</b></span><div class="hc-gauge-scale"><span style="left:0.00%">10</span><span style="left:24.29%">18,5</span><span style="left:42.86%">25</span><span style="left:57.14%">30</span><span style="left:71.43%">35</span><span style="left:85.71%">40</span><span style="left:100.00%">45</span></div></div>' +
        K.kv([{ k: "Sağlıklı kilo aralığın", v: K.f(r.min, 1) + " – " + K.f(r.max, 1) + " kg" }, { k: "Durum", v: r.sinif.ad }]) +
        '<p class="hc-note' + (r.hedef ? "" : " hc-note--ok") + '">' + diff + '</p>');
      return { text: "VKİ: " + K.f(r.vki, 1) + " (" + r.sinif.ad + "). Boy " + K.f(boy, 0) + " cm, kilo " + K.f(v.kilo, 1, 0) + " kg. Sağlıklı aralık: " + K.f(r.min, 1) + "–" + K.f(r.max, 1) + " kg." };
    }
  });`
};
