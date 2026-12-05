export default {
  slug: "yillik-izin-hesaplama",
  cat: "finans",
  title: "Yıllık İzin Hesaplama – Kaç Gün İzin Hakkım Var?",
  desc: "İşe giriş tarihine ve yaşına göre İş Kanunu'ndaki yıllık ücretli izin gün sayını hesapla: 14, 20 veya 26 gün. Yıl yıl hak tablosu ve sonraki hak tarihi.",
  appName: "Yıllık İzin Hesaplama",
  crumb: "Yıllık izin",
  h1: "Yıllık izin hesaplama",
  lead: "İşe giriş tarihini ve istersen doğum tarihini gir. Bu yılki izin hakkın, bugüne kadar hak ettiğin toplam gün ve bir sonraki hak tarihin çıksın.",
  params: true,
  calc: ["tarih", "finans"],
  paramsList: [
    "1–5 yıl (5 dahil): <b>14 gün</b>",
    "5 yıldan fazla, 15 yıldan az: <b>20 gün</b>",
    "15 yıl ve üzeri: <b>26 gün</b>",
    "18 yaş ve altı, 50 yaş ve üstü: en az 20 gün",
    "Yer altı işlerinde +4 gün"
  ],
  sources: [["4857 sayılı İş Kanunu md. 53", "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=4857&MevzuatTur=1&MevzuatTertip=5"]],
  tool: `
          <form id="f" autocomplete="off" novalidate>
            <div class="hc-split">
              <div class="hc-fields">
                <div class="field"><label for="giris">İşe giriş tarihi</label><input class="input" type="date" id="giris" name="giris"></div>
                <div class="calc-advanced">
                <div class="field"><label for="tarih">Hesap tarihi</label><input class="input" type="date" id="tarih" name="tarih"><span class="hint">Varsayılan bugün. Gelecekteki bir tarihi de seçebilirsin.</span></div>
                <div class="field"><label for="dogum">Doğum tarihi (isteğe bağlı)</label><input class="input" type="date" id="dogum" name="dogum"><span class="hint">18 yaş ve altı ile 50 yaş ve üstüne en az 20 gün verilir.</span></div>
                <label class="check"><input type="checkbox" name="yeralti"> Yer altı işlerinde çalışıyorum (+4 gün)</label>
                </div>
              </div>
              <div class="hc-out" id="out" aria-live="polite"></div>
            </div>
            %%ACTIONS%%
          </form>
          <div class="hc-section">
            <div class="row"><h2>Yıl yıl izin hakkı</h2></div>
            <div class="hc-table-scroll" id="tbl"></div>
          </div>`,
  prose: `
          <h2>Yıllık izin hakkı kaç gün?</h2>
          <p>4857 sayılı İş Kanunu'nun 53. maddesine göre, işyerinde deneme süresi dahil <b>en az bir yıl</b> çalışan işçi yıllık ücretli izne hak kazanır. Süre, aynı işverendeki toplam kıdeme göre belirlenir:</p>
          <table>
            <tr><th>Kıdem</th><th>Yıllık izin</th></tr>
            <tr><td>1 yıldan 5 yıla kadar (5 dahil)</td><td>14 gün</td></tr>
            <tr><td>5 yıldan fazla, 15 yıldan az</td><td>20 gün</td></tr>
            <tr><td>15 yıl ve daha fazla</td><td>26 gün</td></tr>
          </table>
          <p>Bunlar kanuni alt sınırlardır; iş sözleşmesi veya toplu sözleşmeyle artırılabilir, azaltılamaz. On sekiz ve daha küçük yaştaki işçilerle elli ve daha yukarı yaştaki işçilere verilecek izin <b>20 günden az olamaz</b>. Yer altı işlerinde çalışanların izinleri 4 gün artırılarak uygulanır.</p>

          <h3>İzin hakkı ne zaman doğar?</h3>
          <p>Her hizmet yılı tamamlandığında, yani işe giriş tarihinin yıl dönümünde yeni bir izin hakkı doğar. 15 Nisan 2019'da işe başlayan biri ilk 14 günlük iznine 15 Nisan 2020'de hak kazanır. Altıncı yıl dönümünde (15 Nisan 2025) izin hakkı 20 güne çıkar. Hesaplayıcı her yıl dönümünü ayrı satırda gösterir.</p>

          <h3>Örnek</h3>
          <p>1 Eylül 2015'te işe giren, 1975 doğumlu bir çalışan 6 Kasım 2026 itibarıyla 11 yıl 2 ay 5 gündür aynı işyerindedir. İlk beş yıl 14'er gün, sonraki altı yıl 20'şer gün olmak üzere toplam 190 gün izin hak etmiştir. 50 yaşını geçtiği için 20 günün altına zaten inmez. Bir sonraki hak tarihi 1 Eylül 2027'dir.</p>

          <h3>İzin günleri nasıl sayılır?</h3>
          <ul>
            <li>İzin süresine rastlayan hafta tatili, ulusal bayram ve genel tatil günleri izinden sayılmaz.</li>
            <li>İzin işveren tarafından bölünemez; tarafların anlaşmasıyla bir parçası en az 10 gün olmak üzere en fazla üçe bölünebilir.</li>
            <li>İş sözleşmesi sona erdiğinde kullanılmayan izinlerin ücreti son brüt ücret üzerinden ödenir. Bu alacak, sözleşme bitince 5 yıllık zamanaşımına tabidir.</li>
          </ul>
          <p>Hesaplayıcının gösterdiği "toplam hak edilen" rakam, kullandığın izinler düşülmemiş tutardır. Kalan izin gününü bulmak için bu sayıdan kullandığın günleri çıkar. İzin dönüşünün hangi güne denk geldiğini görmek için <a href="/gun-hesaplama/">gün hesaplama</a> aracının "tarihe iş günü ekle" modunu kullanabilirsin. İşten ayrılıyorsan <a href="/kidem-tazminati-hesaplama/">kıdem tazminatı</a> ve <a href="/ihbar-tazminati-hesaplama/">ihbar tazminatı</a> hesaplarına da göz at.</p>`,
  faqs: [
    ["Yıllık izin hakkı kaç gün?","1–5 yıl (5 dahil) 14 gün, 5–15 yıl arası 20 gün, 15 yıl ve üzeri 26 gündür."],
    ["Yaşa göre fark var mı?","Evet. 18 yaş ve altındaki ile 50 yaş ve üstündeki çalışanlara en az 20 gün izin verilir."],
    ["İzin hakkı ne zaman doğar?","Deneme süresi dahil en az 1 yıl çalışmış olman gerekir."],
    ["Yıllık izne hafta sonu ve bayramlar dahil mi?","Hayır. İzin süresine denk gelen hafta tatili, ulusal bayram ve genel tatil günleri izinden sayılmaz."],
    ["Kullanılmayan izinlerin parası ödenir mi?","Evet. İş sözleşmen sona erdiğinde kullanmadığın izin günlerinin ücreti son brüt ücretin üzerinden ödenir."]
  ],
  script: `
  var F = HC.finans, T = HC.tarih, K = Kit;
  var t = document.getElementById("tarih"); if (!t.value) t.value = T.today();
  K.tool({
    form: "#f", slug: "yillik-izin-hesaplama",
    calc: function (v) {
      var r = F.izin({ giris: v.giris, tarih: v.tarih, dogum: v.dogum, yeralti: v.yeralti });
      if (!r) { K.put("#out", '<div class="hc-empty">İşe giriş tarihini seç; bu yılki izin hakkın ve toplam hak ettiğin gün burada çıkacak.</div>'); K.put("#tbl", ""); return; }
      var s = r.sure, sure = s.y + " yıl " + s.m + " ay " + s.d + " gün";
      var hero = r.kidemYil < 1
        ? '<div class="result result--hero"><span class="result-label">Bu yılki izin hakkı</span><span class="result-value">0<small>gün</small></span><p class="result-sub">Henüz 1 yılı doldurmadın. İlk izin hakkın ' + K.dt(r.sonrakiTarih) + ' tarihinde (' + r.sonrakiGun + ' gün).</p></div>'
        : '<div class="result result--hero"><span class="result-label">Bu hizmet yılındaki izin hakkı</span><span class="result-value">' + r.hak + '<small>gün</small></span><p class="result-sub">Kıdem: ' + sure + '</p></div>';
      K.put("#out", hero +
        '<div class="stat-grid"><div class="stat"><b>' + r.toplam + ' gün</b><span>Toplam hak edilen</span></div><div class="stat"><b>' + r.sonrakiGun + ' gün</b><span>' + K.dt(r.sonrakiTarih) + ' tarihinde</span></div></div>' +
        K.kv([
          { k: "Kıdem", v: sure },
          r.yas != null ? { k: "Yaş", v: r.yas } : null,
          { k: "Sonraki hak tarihi", v: K.dt(r.sonrakiTarih) },
          { k: "Kalan süre", v: r.kalanGun + " gün" }
        ]));
      K.put("#tbl", r.tablo.length ? K.table(["Hizmet yılı", "Hak tarihi", "Yaş", "İzin"], r.tablo.map(function (x) { return [x.yil + ". yıl", K.dt(x.tarih), x.yas == null ? "—" : x.yas, x.gun + " gün"]; }), ["Toplam", "", "", r.toplam + " gün"], { label: "Yıl yıl izin hakkı" }) : '<div class="hc-empty">İlk yıl dönümünden sonra tablo dolacak.</div>');
      return { text: "Yıllık izin: " + sure + " kıdem → bu yıl " + r.hak + " gün, toplam hak edilen " + r.toplam + " gün. Sonraki hak: " + K.dt(r.sonrakiTarih) + " (" + r.sonrakiGun + " gün)." };
    }
  });`
};
