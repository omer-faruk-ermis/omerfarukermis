const card = (n, title, html, hint) => `
              <section class="hc-card" aria-labelledby="c${n}">
                <h2 id="c${n}">${title}</h2>
                <div class="hc-sentence">${html}</div>
                <p class="hint" id="h${n}" style="margin:0">${hint}</p>
              </section>`;
const inp = (name, val, label) => `<input class="input is-sm" name="${name}" id="${name}" data-num inputmode="decimal" value="${val}" aria-label="${label}">`;
const CHIPS = ["Sayının %'si", "Yüzde kaçı?", "Artış / azalış", "Zam ekle", "İndirim", "Zam öncesi"];
export default {
  slug: "yuzde-hesaplama",
  cat: "hesaplama",
  title: "Yüzde Hesaplama – Yüzde Kaç, Artış ve İndirim Hesapla",
  desc: "Bir sayının yüzdesini, yüzde artış ve azalışı, indirimli ve zamlı fiyatı, zam öncesi fiyatı hesapla. Altı yüzde sorusu tek ekranda, ücretsiz ve kayıtsız.",
  appName: "Yüzde Hesaplama",
  crumb: "Yüzde hesaplama",
  h1: "Yüzde hesaplama",
  lead: "Bir sayının yüzdesi, yüzde kaçı, artış-azalış, zam, indirim ve zam öncesi fiyat. Sorunu seç, sayıları yaz; sonuç yazarken çıkar.",
  calc: ["genel"],
  disclaimer: "Sonuçlar 2 ondalık basamağa yuvarlanır. Önemli hesaplarda yuvarlamayı kontrol et.",
  tool: `
          <form id="f" autocomplete="off" novalidate>
            <div class="hc-chips" role="group" aria-label="Hesap türü">${CHIPS.map((c, i) => `<button type="button" data-m="${i + 1}" aria-pressed="${i ? "false" : "true"}">${c}</button>`).join("")}</div>
            <input type="hidden" name="m" value="1">
            <div class="hc-cards" id="cards" data-m="1">${card(1, "Bir sayının yüzdesi", `${inp("a1", "250", "Sayı")}<span>sayısının %</span>${inp("b1", "20", "Yüzde")}<span class="sfx" id="s1">'si</span><span>=</span><output id="o1" for="a1 b1">—</output>`, "Sayı × yüzde / 100")}${card(2, "Yüzde kaçı?", `${inp("a2", "50", "Parça")}<span>,</span>${inp("b2", "200", "Bütün")}<span>sayısının</span><output id="o2" for="a2 b2">—</output>`, "Parça / bütün × 100")}${card(3, "Artış / azalış yüzdesi", `${inp("a3", "80", "Eski değer")}<span>→</span>${inp("b3", "100", "Yeni değer")}<span>değişim:</span><output id="o3" for="a3 b3">—</output>`, "(Yeni − eski) / eski × 100")}${card(4, "Yüzde ekle (zam, KDV)", `${inp("a4", "1.000", "Tutar")}<span>+ %</span>${inp("b4", "20", "Eklenecek yüzde")}<span>=</span><output id="o4" for="a4 b4">—</output>`, "Tutar × (1 + yüzde / 100)")}${card(5, "Yüzde indir (indirim)", `${inp("a5", "1.000", "Fiyat")}<span>− %</span>${inp("b5", "15", "İndirim yüzdesi")}<span>indirim =</span><output id="o5" for="a5 b5">—</output>`, "Fiyat × (1 − yüzde / 100)")}${card(6, "Zamdan önceki fiyat", `${inp("a6", "1.250", "Zamlı fiyat")}<span>fiyatın %</span>${inp("b6", "25", "Zam yüzdesi")}<span>zamdan önceki hali =</span><output id="o6" for="a6 b6">—</output>`, "Yeni fiyat / (1 + yüzde / 100)")}
            </div>
            %%ACTIONS%%
          </form>`,
  prose: `
          <h2>Yüzde nasıl hesaplanır?</h2>
          <p>Yüzde, bir miktarın 100 eşit parçadan kaçına denk geldiğini gösterir. "%20" demek "100'de 20" demektir; ondalık karşılığı 0,20'dir. Bütün yüzde hesapları bu basit fikirden türer. Yukarıdaki kartlarda en çok sorulan altı soruyu ayrı ayrı çözebilirsin; her kartın altındaki formül, aynı hesabı kâğıt üzerinde nasıl yapacağını gösterir.</p>

          <h3>1. Bir sayının yüzdesini bulma</h3>
          <p>Sayıyı yüzde oranıyla çarp, 100'e böl. 250'nin %20'si = 250 × 20 / 100 = <b>50</b>. Kısa yol: %10'u bulmak için sayıyı 10'a böl (250 → 25), %20 için bunu ikiyle çarp.</p>

          <h3>2. Bir sayı diğerinin yüzde kaçı?</h3>
          <p>Parçayı bütüne böl, 100 ile çarp. 200 soruluk sınavda 50 boş bıraktıysan: 50 / 200 × 100 = <b>%25</b>. Bu yöntem bütçe payı, başarı oranı, doluluk oranı gibi her "oran" sorusunda işe yarar.</p>

          <h3>3. Yüzde artış ve azalış</h3>
          <p>Farkı eski değere böl: (yeni − eski) / eski × 100. Kiran 80'den 100'e çıktıysa artış (100 − 80) / 80 × 100 = <b>%25</b>'tir. Sonuç negatifse azalış vardır: 100'den 80'e düşüş −%20'dir. Dikkat: %25 artıştan sonra %25 indirim seni başa döndürmez; 100 → 125 → 93,75 olur, çünkü ikinci yüzde daha büyük bir sayıdan alınır.</p>

          <h3>4. Yüzde ekleme ve 5. yüzde indirme</h3>
          <p>Zam ya da vergi eklerken tutarı (1 + oran) ile, indirimde (1 − oran) ile çarparsın. 1.000 TL'ye %20 eklemek 1.000 × 1,20 = 1.200 TL; %15 indirim 1.000 × 0,85 = 850 TL eder.</p>

          <h3>6. Zamdan ya da vergiden önceki fiyat</h3>
          <p>En sık yapılan hata, %25 zamlı fiyattan %25 çıkararak eski fiyatı bulmaya çalışmaktır. Doğru yol bölmektir: 1.250 / 1,25 = <b>1.000 TL</b>. 1.250'den %25 düşersen 937,50 bulursun ki bu yanlıştır. Aynı mantık KDV dahil fiyattan KDV'siz fiyatı bulurken de geçerlidir.</p>

          <h3>Hızlı başvuru tablosu</h3>
          <table>
            <tr><th>Soru</th><th>Formül</th><th>Örnek</th></tr>
            <tr><td>X'in %Y'si</td><td>X × Y / 100</td><td>400'ün %15'i = 60</td></tr>
            <tr><td>X, Y'nin yüzde kaçı</td><td>X / Y × 100</td><td>30, 120'nin %25'i</td></tr>
            <tr><td>Değişim yüzdesi</td><td>(B − A) / A × 100</td><td>50 → 65 = %30 artış</td></tr>
            <tr><td>%Y zamlı fiyat</td><td>X × (1 + Y/100)</td><td>2.000 + %10 = 2.200</td></tr>
            <tr><td>%Y indirimli fiyat</td><td>X × (1 − Y/100)</td><td>2.000 − %30 = 1.400</td></tr>
            <tr><td>Zam öncesi fiyat</td><td>X / (1 + Y/100)</td><td>2.200 / 1,10 = 2.000</td></tr>
          </table>
          <p>Sayıları Türkçe biçimde (1.250,75) ya da noktalı ondalıkla yazabilirsin; araç ikisini de anlar. "Paylaşım linki" ile tüm kartları dolu haliyle başkasına gönderebilirsin.</p>
          <p>Vergi için <a href="/kdv-hesaplama/">KDV hesaplama</a>, maaş zammının netine etkisi için <a href="/brut-net-maas-hesaplama/">brüt net maaş hesaplama</a>, sınav notları için <a href="/not-ortalamasi-hesaplama/">not ortalaması hesaplama</a> araçlarını deneyebilirsin. Karışık işlemler için <a href="/hesap-makinesi/">hesap makinesi</a> da hazır.</p>`,
  faqs: [
    ["Bir sayının yüzdesi nasıl hesaplanır?","Sayıyı yüzde oranıyla çarpıp 100'e bölersin. Örnek: 250'nin %20'si = 250 × 20 / 100 = 50."],
    ["Yüzde artış nasıl hesaplanır?","(Yeni değer − eski değer) / eski değer × 100. Örnek: 80'den 100'e çıkış %25 artıştır."],
    ["İndirimli fiyat nasıl bulunur?","Fiyat × (1 − indirim/100). Örnek: 1.000 TL'ye %15 indirim = 850 TL."],
    ["Zamlı fiyattan eski fiyat nasıl bulunur?","Zamlı fiyatı (1 + zam/100) değerine bölersin. Örnek: %25 zamla 1.250 TL olan ürünün eski fiyatı 1.250 / 1,25 = 1.000 TL'dir; 1.250'den %25 düşmek yanlış sonuç verir."],
    ["Yüzde puan ile yüzde farkı nedir?","Faiz %40'tan %45'e çıkarsa artış 5 yüzde puandır; oransal artış ise (45 − 40) / 40 = %12,5'tir."]
  ],
  script: `
  var Y = HC.genel.yuzde, EK = HC.genel.iyelik, K = Kit;
  function nf(n) { return K.f(n, 2, 0); }
  var form = document.getElementById("f"), cards = document.getElementById("cards");
  function setM(m) {
    form.m.value = m; cards.setAttribute("data-m", m);
    Array.prototype.forEach.call(document.querySelectorAll(".hc-chips [data-m]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-m") === String(m))); });
  }
  document.querySelector(".hc-chips").addEventListener("click", function (e) {
    var b = e.target.closest("[data-m]"); if (!b) return;
    setM(b.getAttribute("data-m")); form.dispatchEvent(new Event("input"));
  });
  K.tool({
    form: "#f", slug: "yuzde-hesaplama",
    calc: function (v) {
      if (cards.getAttribute("data-m") !== String(v.m || 1)) setM(v.m || 1);
      document.getElementById("s1").textContent = EK(v.b1);
      var lines = [];
      function out(i, val, txt, hint) {
        var ok = isFinite(val);
        document.getElementById("o" + i).textContent = ok ? txt : "—";
        if (ok && hint) document.getElementById("h" + i).textContent = hint;
        if (ok) lines.push(hint + " → " + txt);
      }
      var r1 = Y.yuzdesi(v.a1, v.b1); out(1, r1, nf(r1), nf(v.a1) + " × " + nf(v.b1) + " / 100 = " + nf(r1));
      var r2 = Y.oran(v.a2, v.b2); out(2, r2, "%" + nf(r2) + EK(r2), nf(v.a2) + " / " + nf(v.b2) + " × 100 = %" + nf(r2));
      var r3 = Y.degisim(v.a3, v.b3); out(3, r3, (r3 > 0 ? "+" : "") + "%" + nf(r3), "(" + nf(v.b3) + " − " + nf(v.a3) + ") / " + nf(Math.abs(v.a3)) + " × 100 = %" + nf(r3) + (r3 > 0 ? " artış" : r3 < 0 ? " azalış" : ""));
      var r4 = Y.ekle(v.a4, v.b4); out(4, r4, nf(r4), nf(v.a4) + " + %" + nf(v.b4) + " (" + nf(r4 - v.a4) + ") = " + nf(r4));
      var r5 = Y.cikar(v.a5, v.b5); out(5, r5, nf(r5), nf(v.a5) + " − %" + nf(v.b5) + " (" + nf(v.a5 - r5) + " indirim) = " + nf(r5));
      var r6 = Y.oncesi(v.a6, v.b6); out(6, r6, nf(r6), nf(v.a6) + " / " + nf(1 + v.b6 / 100) + " = " + nf(r6));
      return { text: "Yüzde hesaplama:\\n" + lines.join("\\n") };
    }
  });`
};
