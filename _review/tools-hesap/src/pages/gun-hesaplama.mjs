export default {
  slug: "gun-hesaplama",
  cat: "hesaplama",
  title: "Gün Hesaplama – İki Tarih Arası Kaç Gün?",
  desc: "İki tarih arasındaki gün, hafta, ay ve iş günü sayısını hesapla; bir tarihe gün ya da iş günü ekle veya çıkar. Hafta sonu ve resmî tatil seçenekli.",
  appName: "Gün Hesaplama",
  crumb: "Gün hesaplama",
  h1: "Gün hesaplama",
  lead: "İki tarih arasında kaç gün, hafta ve iş günü olduğunu bul ya da bir tarihe gün ekleyip çıkar. Hafta sonları ve resmî tatiller isteğe bağlı olarak hariç tutulur.",
  params: true,
  calc: ["tarih"],
  disclaimer: "Resmî tatil listesi 2025–2027 içindir; arife günleri yarım gün olduğundan iş günü sayılır. Yasal süre hesaplarında ilgili mevzuatı kontrol et.",
  tool: `
          <form id="f" autocomplete="off" novalidate>
            <div class="hc-modes">
              <div class="seg" data-seg="mod" role="group" aria-label="Hesap türü">
                <button type="button" data-v="fark">İki tarih arası</button>
                <button type="button" data-v="ekle">Tarihe gün ekle / çıkar</button>
              </div>
              <input type="hidden" name="mod" value="fark">
            </div>
            <div class="hc-split">
              <div class="hc-fields">
                <div class="hc-2" data-show-mod="fark">
                  <div class="field"><label for="bas">Başlangıç tarihi</label><input class="input" type="date" id="bas" name="bas"></div>
                  <div class="field"><label for="bit">Bitiş tarihi</label><input class="input" type="date" id="bit" name="bit"></div>
                </div>
                <div class="hc-opt" data-show-mod="fark">
                  <label class="check"><input type="checkbox" name="dahil"> Bitiş gününü dahil et</label>
                </div>
                <div class="field" data-show-mod="ekle" hidden><label for="tarih">Başlangıç tarihi</label><input class="input" type="date" id="tarih" name="tarih"></div>
                <div class="hc-2" data-show-mod="ekle" hidden>
                  <div class="field"><label for="n">Gün sayısı</label><input class="input" id="n" name="n" data-num inputmode="numeric" value="90"></div>
                  <div class="field">
                    <span class="label" id="yLbl">İşlem</span>
                    <div class="seg" data-seg="yon" role="group" aria-labelledby="yLbl"><button type="button" data-v="ekle">Ekle</button><button type="button" data-v="cikar">Çıkar</button></div>
                    <input type="hidden" name="yon" value="ekle">
                  </div>
                </div>
                <div class="hc-opt" data-show-mod="ekle" hidden>
                  <label class="check"><input type="checkbox" name="isgunu"> Yalnız iş günlerini say</label>
                </div>
                <div class="hc-opt calc-advanced">
                  <label class="check"><input type="checkbox" name="tatil"> Resmî tatilleri iş gününden düş</label>
                  <label class="check"><input type="checkbox" name="cmt"> Cumartesi iş günü</label>
                </div>
              </div>
              <div class="hc-out" id="out" aria-live="polite"></div>
            </div>
            %%ACTIONS%%
          </form>`,
  prose: `
          <h2>İki tarih arasındaki gün sayısı nasıl hesaplanır?</h2>
          <p>İki tarih arası gün sayısı, bitiş tarihinden başlangıç tarihinin çıkarılmasıyla bulunur. Elle yaparken her ayın gün sayısını (28, 29, 30 ya da 31) ve artık yılları hesaba katman gerekir; hesaplayıcı bunu otomatik yapar. Örneğin 6 Kasım 2026 ile 1 Ocak 2027 arasında <b>56 gün</b> (tam 8 hafta) vardır; bunun 40'ı iş günüdür.</p>

          <h3>Bitiş günü dahil mi, hariç mi?</h3>
          <p>Varsayılan hesap bitiş gününü saymaz; "1 Ocak'tan 2 Ocak'a" 1 gündür. Otel konaklaması, faiz günü ve süre hesaplarında bu yöntem kullanılır. Ancak bir etkinliğin ya da iznin toplam süresini sayarken iki uç da dahil edilir: 1–5 Ocak arası izin 5 gündür. Bu durumda "Bitiş gününü dahil et" kutusunu işaretle.</p>

          <h3>İş günü hesaplama</h3>
          <p>İş günü sayısı, aralıktaki Cumartesi ve Pazar günleri çıkarılarak bulunur. Cumartesi çalışılan işyerleri için "Cumartesi iş günü" seçeneğini açabilirsin. "Resmî tatilleri düş" seçildiğinde hafta içine denk gelen ulusal bayramlar ve dinî bayram günleri de çıkarılır:</p>
          <table>
            <tr><th>Tatil</th><th>Tarih</th></tr>
            <tr><td>Yılbaşı</td><td>1 Ocak</td></tr>
            <tr><td>Ulusal Egemenlik ve Çocuk Bayramı</td><td>23 Nisan</td></tr>
            <tr><td>Emek ve Dayanışma Günü</td><td>1 Mayıs</td></tr>
            <tr><td>Atatürk'ü Anma, Gençlik ve Spor Bayramı</td><td>19 Mayıs</td></tr>
            <tr><td>Demokrasi ve Milli Birlik Günü</td><td>15 Temmuz</td></tr>
            <tr><td>Zafer Bayramı</td><td>30 Ağustos</td></tr>
            <tr><td>Cumhuriyet Bayramı</td><td>29 Ekim</td></tr>
            <tr><td>Ramazan Bayramı 2026</td><td>20–22 Mart</td></tr>
            <tr><td>Kurban Bayramı 2026</td><td>27–30 Mayıs</td></tr>
          </table>
          <p>Bu listeye göre 2026 yılında 251 iş günü vardır (Cumartesi-Pazar ve hafta içine denk gelen 10 tatil günü düşülerek). Arife günleri yarım gün olduğu için iş günü sayılır.</p>

          <h3>Tarihe gün ekleme ve çıkarma</h3>
          <p>"Tarihe gün ekle / çıkar" modunda bir başlangıç tarihi ve gün sayısı girersin. 6 Kasım 2026'ya 90 gün eklersen <b>4 Şubat 2027</b> bulursun. "Yalnız iş günlerini say" seçeneğiyle hafta sonları atlanır: 6 Kasım 2026'dan 30 iş günü sonrası 18 Aralık 2026'dır. Bu mod; teslim süresi, deneme süresi, ödeme vadesi ve yasal bildirim süreleri için kullanışlıdır.</p>

          <h3>Örnek kullanım alanları</h3>
          <ul>
            <li>Sınava, tatile ya da düğüne kaç gün kaldığını saymak</li>
            <li>Çalışma süresini gün olarak bulmak (kıdem ve izin hesapları için)</li>
            <li>Fatura vadesi, kira ödeme günü veya garanti bitişini bulmak</li>
            <li>Proje planında iş günü üzerinden takvim çıkarmak</li>
          </ul>
          <p>Doğum tarihinden yaş bulmak için <a href="/yas-hesaplama/">yaş hesaplama</a>, işyerindeki kıdemine göre izin hakkını görmek için <a href="/yillik-izin-hesaplama/">yıllık izin hesaplama</a>, ayrılırken alacağın tazminat için <a href="/kidem-tazminati-hesaplama/">kıdem tazminatı hesaplama</a> aracını kullanabilirsin.</p>`,
  faqs: [
    ["İki tarih arasındaki gün sayısı nasıl hesaplanır?","Başlangıç ve bitiş tarihini seç; araç gün, hafta ve ay farkını hemen gösterir."],
    ["Bitiş günü dahil ediliyor mu?","Varsayılan olarak hariçtir; \"Bitiş gününü dahil et\" seçeneğiyle bir gün eklenir."],
    ["İş günü sayısı hesaplanabilir mi?","Evet. Cumartesi ve Pazar günleri hariç tutulur; istersen resmî tatilleri de düşebilirsin."],
    ["2026 yılında kaç iş günü var?","Cumartesi-Pazar ve hafta içine denk gelen 10 resmî tatil günü düşüldüğünde 2026'da 251 iş günü vardır. Arife yarım günleri iş günü sayılır."],
    ["Bir tarihe iş günü nasıl eklenir?","\"Tarihe gün ekle / çıkar\" modunu seç ve \"Yalnız iş günlerini say\" kutusunu işaretle. Örnek: 6 Kasım 2026'dan 30 iş günü sonrası 18 Aralık 2026'dır."]
  ],
  script: `
  var T = HC.tarih, K = Kit, P = TR_PARAMS;
  ["bas", "tarih"].forEach(function (id) { var e = document.getElementById(id); if (!e.value) e.value = T.today(); });
  function uz(d) { var t = T.parse(d); return T.uzun(t) + ", " + T.gunAdi(t); }
  K.tool({
    form: "#f", slug: "gun-hesaplama",
    calc: function (v) {
      var opts = { tatil: v.tatil, cumartesi: v.cmt, P: P };
      if (v.mod === "ekle") {
        var n = Math.trunc(v.n);
        if (isNaN(T.parse(v.tarih)) || !isFinite(n)) { K.put("#out", '<div class="hc-empty">Tarih ve gün sayısını gir.</div>'); return; }
        opts.isGunu = v.isgunu;
        var signed = v.yon === "cikar" ? -Math.abs(n) : Math.abs(n);
        var res = T.ekle(v.tarih, signed, opts);
        var a = T.aralik(signed < 0 ? res : v.tarih, signed < 0 ? v.tarih : res, opts);
        K.put("#out",
          '<div class="result result--hero"><span class="result-label">' + Math.abs(n) + ' ' + (v.isgunu ? "iş günü" : "gün") + ' ' + (signed < 0 ? "öncesi" : "sonrası") + '</span><span class="result-value is-mid">' + uz(res) + '</span><p class="result-sub">' + K.dt(res) + '</p></div>' +
          K.kv([{ k: "Başlangıç", v: uz(v.tarih) }, { k: "Takvim günü farkı", v: a.gun + " gün" }, { k: "Arada kalan iş günü", v: a.isGunu + " gün" }, { k: "Hafta + gün", v: a.hafta + " hafta " + a.haftaGun + " gün" }]));
        return { text: uz(v.tarih) + " " + (signed < 0 ? "−" : "+") + " " + Math.abs(n) + " " + (v.isgunu ? "iş günü" : "gün") + " = " + uz(res) };
      }
      var r = T.aralik(v.bas, v.bit, { dahil: v.dahil, tatil: v.tatil, cumartesi: v.cmt, P: P });
      if (!r) { K.put("#out", '<div class="hc-empty">Bitiş tarihini seç; aradaki gün, hafta ve iş günü sayısı burada çıkacak.</div>'); return; }
      var y = r.ymd;
      K.put("#out",
        '<div class="result result--hero"><span class="result-label">' + (r.neg ? "Tarihler arasında (ters sıra)" : "İki tarih arasında") + '</span><span class="result-value">' + K.f(r.gun, 0) + '<small>gün</small></span><p class="result-sub">' + (y.y ? y.y + " yıl " : "") + y.m + " ay " + y.d + " gün" + (v.dahil ? " · bitiş günü dahil" : "") + '</p></div>' +
        '<div class="stat-grid"><div class="stat"><b>' + K.f(r.isGunu, 0) + '</b><span>İş günü</span></div><div class="stat"><b>' + r.hafta + 'h ' + r.haftaGun + 'g</b><span>Hafta + gün</span></div><div class="stat"><b>' + K.f(r.haftaSonu, 0) + '</b><span>Hafta sonu günü</span></div>' + (v.tatil ? '<div class="stat"><b>' + r.tatil + '</b><span>Resmî tatil (hafta içi)</span></div>' : "") + '</div>' +
        K.kv([{ k: "Başlangıç", v: uz(v.bas) }, { k: "Bitiş", v: uz(v.bit) }, { k: "Toplam ay", v: r.ay + " ay " + y.d + " gün" }, { k: "Toplam saat", v: K.f(r.saat, 0) }, { k: "Toplam dakika", v: K.f(r.dakika, 0) }]));
      return { text: K.dt(v.bas) + " – " + K.dt(v.bit) + " arası: " + K.f(r.gun, 0) + " gün (" + r.hafta + " hafta " + r.haftaGun + " gün), " + r.isGunu + " iş günü." };
    }
  });`
};
