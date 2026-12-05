export default {
  slug: "gebelik-hesaplama",
  cat: "hesaplama",
  title: "Gebelik Hesaplama – Kaç Haftalık Hamileyim?",
  desc: "Son adet tarihini gir; kaç haftalık hamile olduğunu, tahmini doğum tarihini, trimesterini ve tarama testlerinin tarihlerini hemen öğren. Ücretsiz.",
  appName: "Gebelik Hesaplama",
  appCategory: "HealthApplication",
  crumb: "Gebelik hesaplama",
  h1: "Gebelik hesaplama",
  lead: "Son adet tarihinin ilk gününü gir. Kaç haftalık hamile olduğunu, tahmini doğum tarihini, hangi trimesterde olduğunu ve önemli kontrol haftalarının tarihlerini gör.",
  adContext: "saglik",
  calc: ["tarih", "genel"],
  disclaimer: "Hesaplama tahminidir ve tıbbi tavsiye yerine geçmez. Gebelik haftası ve doğum tarihi için doktorunun ultrason ölçümünü esas al.",
  tool: `
          <form id="f" autocomplete="off" novalidate>
            <div class="hc-split">
              <div class="hc-fields">
                <div class="field"><label for="sat">Son adet tarihinin ilk günü</label><input class="input input--lg" type="date" id="sat" name="sat"></div>
                <div class="calc-advanced">
                <div class="field">
                  <label for="dongu">Ortalama adet döngüsü</label>
                  <div class="input-group"><input class="input" id="dongu" name="dongu" data-num inputmode="numeric" value="28"><span class="addon">gün</span></div>
                  <span class="hint">Döngün 28 günden uzunsa doğum tarihi o kadar ileri kayar (21–45 gün).</span>
                </div>
                <div class="field"><label for="bugun">Hesap tarihi</label><input class="input" type="date" id="bugun" name="bugun"><span class="hint">Varsayılan bugün.</span></div>
                </div>
              </div>
              <div class="hc-out" id="out" aria-live="polite"></div>
            </div>
            %%ACTIONS%%
          </form>
          <div class="hc-section">
            <div class="row"><h2>Gebelik takvimi</h2></div>
            <ol class="hc-tl" id="tl"></ol>
          </div>`,
  prose: `
          <h2>Gebelik haftası nasıl hesaplanır?</h2>
          <p>Doktorlar gebeliği, döllenme gününden değil <b>son adet tarihinin (SAT) ilk gününden</b> itibaren sayar. Çünkü döllenmenin tam günü genellikle bilinmez, adetin başladığı gün ise bilinir. Bu yüzden "4 haftalık hamile" dendiğinde döllenmenin üzerinden aslında yaklaşık 2 hafta geçmiştir.</p>
          <p>Hesap: SAT'tan bugüne geçen gün sayısı 7'ye bölünür. Bölüm tamamlanan haftayı, kalan gün sayısı da o haftanın gününü verir. Örneğin SAT 10 Haziran 2026 ise 6 Kasım 2026'da 149 gün geçmiştir: 149 / 7 = <b>21 hafta 2 gün</b>. Yani 22. gebelik haftasının içindesin.</p>

          <h3>Tahmini doğum tarihi (Naegele kuralı)</h3>
          <p>Ortalama gebelik süresi SAT'tan itibaren 280 gün, yani 40 haftadır. Tahmini doğum tarihi = SAT + 280 gün. Pratik yol: SAT'a 1 yıl ekle, 3 ay çıkar, 7 gün ekle. SAT 10 Haziran 2026 ise tahmini doğum <b>17 Mart 2027</b> olur.</p>
          <p>Kural 28 günlük döngüyü varsayar. Döngün 32 günse yumurtlama yaklaşık 4 gün geç olur ve doğum tarihi de 4 gün ileri kayar. "Ortalama adet döngüsü" alanı bu düzeltmeyi yapar.</p>

          <h3>Trimesterler</h3>
          <table>
            <tr><th>Dönem</th><th>Haftalar</th><th>Öne çıkanlar</th></tr>
            <tr><td>1. trimester</td><td>1 – 13. hafta</td><td>Organların oluştuğu dönem; bulantı ve yorgunluk sık görülür. İkili tarama testi 11–14. haftalarda yapılır.</td></tr>
            <tr><td>2. trimester</td><td>14 – 27. hafta</td><td>Bebek hareketleri hissedilmeye başlar. Detaylı ultrason 18–22, şeker yükleme testi 24–28. haftalarda yapılır.</td></tr>
            <tr><td>3. trimester</td><td>28 – 40. hafta</td><td>Bebek hızla kilo alır. 37. haftadan sonra doğan bebekler miadında (term) sayılır.</td></tr>
          </table>

          <h3>Tahmini tarih ne kadar güvenilir?</h3>
          <p>Bebeklerin yalnızca yaklaşık %4–5'i tam tahmini tarihte doğar; çoğu 38 ile 42. haftalar arasında dünyaya gelir. Düzensiz adet gören, SAT'ı hatırlamayan ya da tüp bebek tedavisiyle hamile kalanlarda en doğru yaş tahmini, ilk trimesterde ultrasonla ölçülen baş-popo mesafesidir (CRL). Doktorun ultrasona göre farklı bir hafta söylediyse onu esas al.</p>

          <h3>Nasıl kullanılır?</h3>
          <ol>
            <li>Son adetinin <b>başladığı</b> günü seç (bittiği günü değil).</li>
            <li>Döngün 28 günden farklıysa ortalama süreyi yaz.</li>
            <li>Sonuçta haftan, trimesterin ve doğuma kalan gün görünür. Altındaki takvim; tarama testleri ve kontrol haftalarını tarihleriyle listeler.</li>
            <li>"Paylaşım linki" ile eşine ya da ailene aynı hesabı gönderebilirsin.</li>
          </ol>
          <p>Doğuma kaç gün kaldığını farklı bir tarihe göre saymak için <a href="/gun-hesaplama/">gün hesaplama</a>, bebeğin doğduktan sonraki yaşını gün gün görmek için <a href="/yas-hesaplama/">yaş hesaplama</a> aracını kullanabilirsin. Hamilelik öncesi kilonu değerlendirmek için <a href="/vucut-kitle-indeksi-hesaplama/">vücut kitle indeksi hesaplama</a> işine yarar.</p>`,
  faqs: [
    ["Gebelik haftası nasıl hesaplanır?","Son adet tarihinin ilk gününden bugüne geçen gün sayısını 7'ye bölersin."],
    ["Tahmini doğum tarihi nasıl bulunur?","Naegele kuralına göre son adet tarihine 280 gün (40 hafta) eklenir."],
    ["Hesaplama kesin sonuç verir mi?","Hayır, tahminidir. Bebeklerin yalnızca küçük bir kısmı tam tahmini tarihte doğar; kesin bilgi için doktoruna danış."],
    ["Döngüm 28 günden farklıysa hesap doğru mu?","Döngün düzenli ama 28 günden uzun ya da kısaysa \"Ortalama adet döngüsü\" alanına yazınca tarih düzeltilir. Düzensiz döngüde en doğru tahmin ilk trimester ultrasonudur."],
    ["Ultrasondaki hafta neden farklı çıkıyor?","Ultrason, bebeğin ölçüsüne bakarak haftayı tahmin eder; yumurtlama günün ortalamadan farklıysa birkaç gün fark çıkar. İlk trimesterde yapılan ölçüm genellikle esas alınır."]
  ],
  script: `
  var G = HC.genel, T = HC.tarih, K = Kit;
  var b = document.getElementById("bugun"); if (!b.value) b.value = T.today();
  function uz(d) { return T.uzun(T.parse(d)) + ", " + T.gunAdi(T.parse(d)); }
  K.tool({
    form: "#f", slug: "gebelik-hesaplama",
    calc: function (v) {
      var dongu = isFinite(v.dongu) && v.dongu >= 21 && v.dongu <= 45 ? v.dongu : 28;
      var r = G.gebelik({ sat: v.sat, bugun: v.bugun || T.today(), dongu: dongu });
      if (!r) { K.put("#out", '<div class="hc-empty">Son adet tarihinin ilk gününü seç; gebelik haftan ve tahmini doğum tarihin burada çıkacak.</div>'); K.put("#tl", ""); return; }
      if (r.gun < 0) { K.put("#out", '<div class="hc-empty">Son adet tarihi hesap tarihinden sonra olamaz.</div>'); K.put("#tl", ""); return; }
      if (r.gun > 300) { K.put("#out", '<div class="hc-empty">Son adet tarihi 43 haftadan eski görünüyor. Tarihi kontrol et.</div>'); K.put("#tl", ""); return; }
      K.put("#out",
        '<div class="result result--hero"><span class="result-label">Gebelik süresi</span><span class="result-value">' + r.hafta + '<small>hafta</small> ' + r.gunArti + '<small>gün</small></span><p class="result-sub hc-due">Tahmini doğum: <b>' + uz(r.dogum) + '</b>' + (r.kalan >= 0 ? ' (' + r.kalan + ' gün kaldı)' : '') + '</p><p class="result-sub">' + r.haftaNo + '. gebelik haftasındasın · ' + r.trimester + '. trimester</p></div>' +
        '<div><div class="hc-progress" role="progressbar" aria-label="Gebelik ilerlemesi" aria-valuemin="0" aria-valuemax="40" aria-valuenow="' + r.hafta + '"><i style="--p:' + (r.ilerleme * 100).toFixed(1) + '%"></i></div><div class="row between hint" style="margin-top:6px"><span>0. hafta</span><span>Gebeliğin %' + K.f(r.ilerleme * 100, 0) + G.iyelik(Math.round(r.ilerleme * 100)) + ' tamamlandı</span><span>40. hafta</span></div></div>' +
        K.kv([
          { k: "Tahmini doğum tarihi", v: uz(r.dogum), cls: "is-total" },
          { k: "Doğuma kalan", v: r.kalan >= 0 ? r.kalan + " gün (" + Math.floor(r.kalan / 7) + " hafta " + (r.kalan % 7) + " gün)" : "Tahmini tarih geçti" },
          { k: "Tahmini döllenme", v: K.dt(r.dollenme) },
          { k: "2. trimester başlangıcı", v: K.dt(r.trimesterler[1].bas) },
          { k: "3. trimester başlangıcı", v: K.dt(r.trimesterler[2].bas) }
        ]));
      K.put("#tl", r.takvim.map(function (x) {
        var c = x.hafta <= r.hafta ? "is-done" : (x.hafta === r.haftaNo || (x.hafta > r.hafta && x.hafta - r.hafta < 2) ? "is-now" : "");
        return '<li class="' + c + '"><span class="w">' + x.hafta + '. hafta</span><span>' + x.olay + '</span><span class="d">' + K.dt(x.tarih) + '</span></li>';
      }).join(""));
      return { text: "Gebelik: " + r.hafta + " hafta " + r.gunArti + " gün (" + r.trimester + ". trimester). Tahmini doğum: " + T.uzun(T.parse(r.dogum)) + ", " + r.kalan + " gün kaldı." };
    }
  });`
};
