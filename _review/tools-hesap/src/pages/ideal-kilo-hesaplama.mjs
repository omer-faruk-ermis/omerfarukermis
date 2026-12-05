export default {
  slug: "ideal-kilo-hesaplama",
  cat: "hesaplama",
  title: "İdeal Kilo Hesaplama – Boyuma Göre Kaç Kilo?",
  desc: "Boyuna ve cinsiyetine göre ideal kilonu Devine, Robinson, Miller ve Hamwi formülleriyle hesapla; ortalamayı ve sağlıklı kilo aralığını yan yana gör.",
  appName: "İdeal Kilo Hesaplama",
  appCategory: "HealthApplication",
  crumb: "İdeal kilo",
  h1: "İdeal kilo hesaplama",
  lead: "Boyunu ve cinsiyetini seç. Dört bilinen formülün sonucunu, ortalamalarını ve boyuna göre sağlıklı kilo aralığını yan yana gör.",
  adContext: "saglik",
  calc: ["genel"],
  disclaimer: "Formüller nüfus ortalamalarına dayanır; vücut yapısını ve kas oranını hesaba katmaz. Sonuçlar tıbbi tavsiye değildir.",
  tool: `
          <form id="f" autocomplete="off" novalidate>
            <div class="hc-split">
              <div class="hc-fields">
                <div class="field">
                  <span class="label" id="cLbl">Cinsiyet</span>
                  <div class="seg" data-seg="c" role="group" aria-labelledby="cLbl">
                    <button type="button" data-v="k">Kadın</button>
                    <button type="button" data-v="e">Erkek</button>
                  </div>
                  <input type="hidden" name="c" value="k">
                </div>
                <div class="field"><label for="boy">Boy</label><div class="input-group"><input class="input input--lg" id="boy" name="boy" data-num inputmode="decimal" value="165"><span class="addon">cm</span></div></div>
                <div class="field"><label for="kilo">Şu anki kilon (isteğe bağlı)</label><div class="input-group"><input class="input" id="kilo" name="kilo" data-num inputmode="decimal" placeholder="ör. 68"><span class="addon">kg</span></div></div>
              </div>
              <div class="hc-out" id="out" aria-live="polite"></div>
            </div>
            %%ACTIONS%%
          </form>`,
  prose: `
          <h2>İdeal kilo nasıl hesaplanır?</h2>
          <p>"İdeal kilo" tek bir sayı değildir; boyuna ve cinsiyetine göre bir aralıktır. Tıpta en çok kullanılan formüller, ilaç dozu hesaplamak için 1960–80'lerde geliştirilmiştir ve boyu inç cinsinden 5 feet (152,4 cm) üzerinden sayar. Hesaplayıcı dört formülü birlikte gösterir; ortalamaları makul bir hedef verir.</p>
          <table>
            <tr><th>Formül</th><th>Erkek</th><th>Kadın</th></tr>
            <tr><td>Devine (1974)</td><td>50 + 2,3 × (inç − 60)</td><td>45,5 + 2,3 × (inç − 60)</td></tr>
            <tr><td>Robinson (1983)</td><td>52 + 1,9 × (inç − 60)</td><td>49 + 1,7 × (inç − 60)</td></tr>
            <tr><td>Miller (1983)</td><td>56,2 + 1,41 × (inç − 60)</td><td>53,1 + 1,36 × (inç − 60)</td></tr>
            <tr><td>Hamwi (1964)</td><td>48 + 2,7 × (inç − 60)</td><td>45,5 + 2,2 × (inç − 60)</td></tr>
            <tr><td>VKİ 22</td><td colspan="2">22 × boy (m)²</td></tr>
          </table>
          <p>İnç = boy (cm) / 2,54. Örneğin 165 cm = 64,96 inç, yani 60'ın 4,96 inç üzerindedir.</p>

          <h3>Örnek: 165 cm kadın</h3>
          <table>
            <tr><th>Yöntem</th><th>Sonuç</th></tr>
            <tr><td>Devine</td><td>56,9 kg</td></tr>
            <tr><td>Robinson</td><td>57,4 kg</td></tr>
            <tr><td>Miller</td><td>59,8 kg</td></tr>
            <tr><td>Hamwi</td><td>56,4 kg</td></tr>
            <tr><td>VKİ 22</td><td>59,9 kg</td></tr>
            <tr><td>Sağlıklı aralık (VKİ 18,5–24,9)</td><td>50,4 – 67,8 kg</td></tr>
          </table>
          <p>Formüller birbirine yakın sonuç verir; aradaki 3–4 kg'lık fark vücut tipine göre normaldir. Sağlıklı aralığın içinde kalmak, tek bir "ideal" sayıyı tutturmaktan daha önemlidir.</p>

          <h3>Hangi formül daha doğru?</h3>
          <p>Hiçbiri kişiye özel değildir. Devine, hastanelerde ilaç dozlamasında hâlâ en çok kullanılandır. Robinson ve Miller, Devine'in kısa boylularda düşük, uzun boylularda yüksek sonuç verme eğilimini düzeltmek için önerilmiştir. 152 cm'den kısa boylarda formüller 60 inç altını düşerek hesapladığı için güvenilirliği azalır; bu durumda VKİ aralığını esas almak daha doğrudur.</p>

          <h3>Formüllerin hesaba katmadıkları</h3>
          <ul>
            <li><b>Kas kütlesi:</b> Spor yapan biri formülün üzerinde olup yine de sağlıklı olabilir.</li>
            <li><b>Kemik yapısı:</b> Geniş kemik yapılılarda %10 fazlası, ince yapılılarda %10 azı kabul görür.</li>
            <li><b>Yaş:</b> İleri yaşta biraz daha yüksek VKİ'nin koruyucu olduğunu gösteren çalışmalar vardır.</li>
          </ul>
          <p>Kilo vermek ya da almak istiyorsan haftada 0,5–1 kg'lık değişim genel olarak güvenli kabul edilir; hedefi bir diyetisyen ya da doktorla belirlemek en iyisidir.</p>
          <p>Şu anki durumunu görmek için <a href="/vucut-kitle-indeksi-hesaplama/">vücut kitle indeksi hesaplama</a> aracını kullan. Hamilelikte kilo takibi farklı işlediği için <a href="/gebelik-hesaplama/">gebelik hesaplama</a> sayfasına göz at.</p>`,
  faqs: [
    ["İdeal kilo nasıl hesaplanır?","Devine formülü: erkek 50 kg + 2,3 kg × (boy inç − 60), kadın 45,5 kg + 2,3 kg × (boy inç − 60)."],
    ["Sağlıklı kilo aralığım nedir?","VKİ 18,5–24,9 aralığına denk gelen kilolardır; örneğin 1,70 m için yaklaşık 53,5–72 kg."],
    ["Hangi yöntem daha doğru?","Formüller ortalama tahmin verir; vücut yapın ve kas oranın için bir uzmana danışmak en doğrusudur."],
    ["165 cm bir kadın için ideal kilo kaç?","Formüllere göre 56,4 ile 59,9 kg arasındadır; dört formülün ortalaması yaklaşık 57,7 kg'dır. Sağlıklı aralık 50,4–67,8 kg'dır."],
    ["Kısa boylularda formüller doğru sonuç verir mi?","152 cm altındaki boylarda formüllerin güvenilirliği düşer; bu durumda VKİ'ye dayalı sağlıklı aralığı esas almak daha doğrudur."]
  ],
  script: `
  var G = HC.genel, K = Kit;
  K.tool({
    form: "#f", slug: "ideal-kilo-hesaplama",
    calc: function (v) {
      var boy = v.boy > 0 && v.boy < 3 ? v.boy * 100 : v.boy;
      var r = G.idealKilo(boy, v.c);
      if (!r || boy < 120 || boy > 230) { K.put("#out", '<div class="hc-empty">Boyunu 120–230 cm arasında gir.</div>'); return; }
      var cur = "";
      if (v.kilo > 0) {
        var d = v.kilo - r.ortalama;
        cur = '<p class="hc-note' + (v.kilo >= r.min && v.kilo <= r.max ? " hc-note--ok" : "") + '">Şu anki kilon formül ortalamasının ' + K.f(Math.abs(d), 1) + ' kg ' + (d > 0 ? "üzerinde" : "altında") + '. ' + (v.kilo >= r.min && v.kilo <= r.max ? "Sağlıklı aralıktasın." : "Sağlıklı aralığın dışındasın.") + '</p>';
      }
      K.put("#out",
        '<div class="result result--hero"><span class="result-label">İdeal kilo (4 formül ortalaması)</span><span class="result-value">' + K.f(r.ortalama, 1) + '<small>kg</small></span><p class="result-sub">Sağlıklı aralık: <b>' + K.f(r.min, 1) + ' – ' + K.f(r.max, 1) + ' kg</b></p></div>' + cur +
        (r.kisa ? '<p class="hc-note">152 cm altındaki boylarda formüllerin güvenilirliği düşer; sağlıklı aralığı esas al.</p>' : "") +
        K.kv([{ k: "Devine", v: K.f(r.devine, 1) + " kg" }, { k: "Robinson", v: K.f(r.robinson, 1) + " kg" }, { k: "Miller", v: K.f(r.miller, 1) + " kg" }, { k: "Hamwi", v: K.f(r.hamwi, 1) + " kg" }, { k: "VKİ 22'ye göre", v: K.f(r.bmi22, 1) + " kg" }]));
      return { text: "İdeal kilo (" + (v.c === "e" ? "erkek" : "kadın") + ", " + K.f(boy, 0) + " cm): ~" + K.f(r.ortalama, 1) + " kg. Devine " + K.f(r.devine, 1) + ", Robinson " + K.f(r.robinson, 1) + ", Miller " + K.f(r.miller, 1) + ", Hamwi " + K.f(r.hamwi, 1) + ". Sağlıklı aralık " + K.f(r.min, 1) + "–" + K.f(r.max, 1) + " kg." };
    }
  });`
};
