export default {
  slug: "kidem-tazminati-hesaplama",
  cat: "finans",
  title: "Kıdem Tazminatı Hesaplama 2026 – Güncel Tavanla",
  desc: "Giriş-çıkış tarihi ve brüt ücretinle kıdem tazminatını 2026 tavanına göre (73.729,87 TL) hesapla. Damga vergisi kesintisi ve net tutar dahil.",
  appName: "Kıdem Tazminatı Hesaplama 2026",
  crumb: "Kıdem tazminatı",
  h1: "Kıdem tazminatı hesaplama 2026",
  lead: "İşe giriş ve çıkış tarihini, son brüt ücretini yaz. Çalışma süren, uygulanan tavan, damga vergisi ve eline geçecek net tazminat anında çıkar.",
  params: true,
  calc: ["tarih", "tazminat"],
  paramsList: [
    "1 Ocak–30 Haziran 2026 tavanı: <b>64.948,77 TL</b>",
    "1 Temmuz–31 Aralık 2026 tavanı: <b>73.729,87 TL</b>",
    "Damga vergisi binde 7,59; gelir vergisi yok",
    "Her tam yıl için 30 günlük giydirilmiş brüt ücret"
  ],
  sources: [["Kıdem tavanı 2026 (alomaliye)", "https://www.alomaliye.com/2026/07/06/2026-kidem-tazminati-tavani-2-donem-guncel-tutar-ve-merak-edilenler/"], ["Hürriyet – Noyan Doğan", "https://www.hurriyet.com.tr/yazarlar/noyan-dogan/calisanin-kidem-tazminati-artti-43232416"]],
  tool: `
          <form id="f" autocomplete="off" novalidate>
            <div class="hc-split">
              <div class="hc-fields">
                <div class="hc-2">
                  <div class="field"><label for="giris">İşe giriş tarihi</label><input class="input" type="date" id="giris" name="giris" required></div>
                  <div class="field"><label for="cikis">İşten çıkış tarihi</label><input class="input" type="date" id="cikis" name="cikis" required></div>
                </div>
                <div class="field">
                  <label for="brut">Son aylık brüt ücret</label>
                  <div class="input-group"><input class="input input--lg" id="brut" name="brut" data-num data-fmt inputmode="decimal" placeholder="ör. 45.000"><span class="addon">TL</span></div>
                </div>
                <div class="calc-advanced">
                <div class="field">
                  <label for="ekler">Düzenli yan ödemeler (aylık, brüt)</label>
                  <div class="input-group"><input class="input" id="ekler" name="ekler" data-num data-fmt inputmode="decimal" placeholder="0"><span class="addon">TL</span></div>
                  <span class="hint">Yemek, yol, düzenli prim; yıllık ikramiyenin 1/12'si. Bunlarla bulunan tutar "giydirilmiş brüt ücret"tir.</span>
                </div>
                <label class="check"><input type="checkbox" name="tavan" checked> Kıdem tazminatı tavanını uygula</label>
                </div>
              </div>
              <div class="hc-out" id="out" aria-live="polite"></div>
            </div>
            %%ACTIONS%%
          </form>`,
  prose: `
          <h2>Kıdem tazminatı nasıl hesaplanır?</h2>
          <p>Kıdem tazminatı, aynı işverende en az bir yıl çalışan işçiye iş sözleşmesi belirli şekillerde sona erdiğinde ödenir. Hesap üç adımdır:</p>
          <ol>
            <li><b>Giydirilmiş brüt ücreti bul.</b> Son brüt maaşa yemek, yol, düzenli prim gibi süreklilik arz eden ödemeleri ve yıllık ikramiyenin aylık payını ekle.</li>
            <li><b>Tavanla karşılaştır.</b> Giydirilmiş ücret, çıkış tarihindeki kıdem tavanını aşıyorsa tavan esas alınır.</li>
            <li><b>Süreyle çarp.</b> Her tam yıl için 1 aylık (30 günlük) ücret, artan ay için ücret × ay / 12, artan gün için ücret × gün / 365 eklenir.</li>
          </ol>
          <p>Tazminattan gelir vergisi kesilmez; yalnız binde 7,59 damga vergisi düşülür.</p>

          <h3>2026 kıdem tazminatı tavanı</h3>
          <table>
            <tr><th>Çıkış tarihi</th><th>Tavan (aylık)</th></tr>
            <tr><td>1 Ocak – 30 Haziran 2026</td><td>64.948,77 TL</td></tr>
            <tr><td>1 Temmuz – 31 Aralık 2026</td><td>73.729,87 TL</td></tr>
          </table>
          <p>Tavan, memur maaş katsayısına bağlı olarak yılda iki kez güncellenir. Hesaplayıcı çıkış tarihine bakarak doğru dönemi kendisi seçer. 1 Ocak 2027 tavanı açıklandığında parametre dosyası güncellenecek.</p>

          <h3>Örnek hesap 1: tavanın altında</h3>
          <p>Ayşe 15 Mart 2018'de işe girmiş, 6 Kasım 2026'da ayrılıyor. Brüt maaşı 45.000 TL, aylık yemek ve yol yardımı 5.000 TL. Çalışma süresi 8 yıl 7 ay 22 gün, giydirilmiş ücreti 50.000 TL (tavanın altında).</p>
          <table>
            <tr><th>Kalem</th><th>Hesap</th><th>Tutar</th></tr>
            <tr><td>8 tam yıl</td><td>50.000 × 8</td><td>400.000,00 TL</td></tr>
            <tr><td>7 ay</td><td>50.000 × 7 / 12</td><td>29.166,67 TL</td></tr>
            <tr><td>22 gün</td><td>50.000 × 22 / 365</td><td>3.013,70 TL</td></tr>
            <tr><td>Brüt kıdem</td><td></td><td>432.180,37 TL</td></tr>
            <tr><td>Damga vergisi</td><td>× 0,00759</td><td>−3.280,25 TL</td></tr>
            <tr><td><b>Net kıdem tazminatı</b></td><td></td><td><b>428.900,12 TL</b></td></tr>
          </table>

          <h3>Örnek hesap 2: tavan devrede</h3>
          <p>Mehmet 1 Şubat 2014'ten 6 Kasım 2026'ya kadar çalışmış (12 yıl 9 ay 5 gün), brüt maaşı 95.000 TL. Bu tutar 73.729,87 TL'lik tavanı aştığı için hesap tavan üzerinden yapılır: brüt kıdem 941.065,84 TL, damga 7.142,69 TL, net 933.923,15 TL. Tavan olmasaydı tazminat 1,2 milyon TL'yi geçerdi; fark, yüksek maaşlılar için tavanın etkisini gösterir.</p>

          <h3>Kimler kıdem tazminatı alır?</h3>
          <ul>
            <li>İşveren tarafından haklı neden olmadan çıkarılanlar (ahlak ve iyi niyete aykırılık dışındaki fesihler)</li>
            <li>Haklı nedenle (ör. maaşın ödenmemesi, mobbing) kendisi istifa edenler</li>
            <li>Askerlik için ayrılan erkekler, evlendikten sonraki bir yıl içinde ayrılan kadınlar</li>
            <li>Emeklilik ya da yaş dışındaki şartları tamamlayıp SGK'dan "kıdem tazminatı alabilir" yazısı alanlar</li>
            <li>Vefat eden işçinin yasal mirasçıları</li>
          </ul>
          <p>Sıradan bir istifada kıdem tazminatı ödenmez. Kendi durumun için bir avukata ya da işvereninin insan kaynakları birimine danışmak en sağlıklısı.</p>
          <p>Çıkışta alabileceğin diğer kalemler için <a href="/ihbar-tazminati-hesaplama/">ihbar tazminatı hesaplama</a>, <a href="/issizlik-maasi-hesaplama/">işsizlik maaşı hesaplama</a> ve <a href="/yillik-izin-hesaplama/">yıllık izin hesaplama</a> araçlarına; tam çalışma süresini görmek için <a href="/gun-hesaplama/">gün hesaplama</a> aracına bakabilirsin.</p>`,
  faqs: [
    ["2026 kıdem tazminatı tavanı ne kadar?","1 Ocak–30 Haziran 2026 için 64.948,77 TL, 1 Temmuz–31 Aralık 2026 için 73.729,87 TL'dir."],
    ["Kıdem tazminatı nasıl hesaplanır?","Her tam yıl için 30 günlük giydirilmiş brüt ücret ödenir; artan süre orantılı eklenir. Ücretin tavanı aşarsa tavan esas alınır."],
    ["Kıdem tazminatından vergi kesilir mi?","Gelir vergisi kesilmez; yalnızca binde 7,59 damga vergisi kesilir."],
    ["İstifa eden kıdem tazminatı alır mı?","Sıradan bir istifada alamazsın. Maaşın ödenmemesi gibi haklı bir nedenle istifa, askerlik, evlendikten sonraki 1 yıl içinde ayrılan kadın işçi ve emeklilik için ayrılma durumlarında alırsın."],
    ["1 yıllık kıdem tazminatı ne kadar?","Tam 1 yıl çalıştıysan 1 aylık giydirilmiş brüt ücretin kadardır. Örneğin 40.000 TL brüt için 40.000 TL brüt, damga kesintisiyle 39.696,40 TL net."]
  ],
  aside: `
        <div class="panel">
          <h2 class="panel-title">İşten ayrılırken</h2>
          <div class="hc-quick">
            <a href="/ihbar-tazminati-hesaplama/">İhbar tazminatı <span>2–8 hafta</span></a>
            <a href="/issizlik-maasi-hesaplama/">İşsizlik maaşı <span>6–10 ay</span></a>
            <a href="/yillik-izin-hesaplama/">Kullanılmayan izin <span>gün</span></a>
            <a href="/brut-net-maas-hesaplama/">Brüt net maaş <span>2026</span></a>
          </div>
        </div>`,
  script: `
  var Z = HC.tazminat, T = HC.tarih, K = Kit;
  var c = document.getElementById("cikis"); if (!c.value) c.value = T.today();
  K.tool({
    form: "#f", slug: "kidem-tazminati-hesaplama",
    calc: function (v) {
      if (isNaN(T.parse(v.giris)) || isNaN(T.parse(v.cikis)) || !(v.brut > 0)) { K.put("#out", '<div class="hc-empty">İşe giriş tarihini ve son brüt ücretini gir; net kıdem tazminatın burada çıkacak.</div>'); return; }
      var r = Z.kidem({ giris: v.giris, cikis: v.cikis, brut: v.brut, ekler: v.ekler > 0 ? v.ekler : 0, tavanUygula: v.tavan });
      if (!r) { K.put("#out", '<div class="hc-empty">Çıkış tarihi giriş tarihinden önce olamaz.</div>'); return; }
      var s = r.sure, sure = (s.y ? s.y + " yıl " : "") + s.m + " ay " + s.d + " gün";
      if (!r.hakVar) {
        var birYil = T.addMonths(v.giris, 12);
        var tam = Z.kidem({ giris: v.giris, cikis: birYil, brut: v.brut, ekler: v.ekler > 0 ? v.ekler : 0, tavanUygula: v.tavan });
        K.put("#out",
          '<div class="result result--hero result--none"><span class="result-label">Kıdem tazminatı hakkı</span><span class="result-value">Yok</span><p class="result-sub">Çalışma süren ' + sure + '. Hak, aynı işverende en az 1 yıl çalışınca doğar. ' + K.dt(birYil) + ' tarihinde 1 yılı doldurursan yaklaşık ' + K.tl(tam.net) + ' net alırsın.</p></div>' +
          '<p class="hc-note">Bilgi için: süren hakka sayılsaydı oransal tutar ' + K.tl(r.net) + ' net olurdu. Bu tutar işverenden istenemez.</p>' +
          K.kv([
            { k: "Giydirilmiş brüt ücret", v: K.tl(r.giydirilmis) },
            { k: "1 yılı doldurduğun tarih", v: K.dt(birYil) },
            { k: "1 yıl dolunca brüt kıdem", v: K.tl(tam.brut) },
            { k: "1 yıl dolunca net kıdem", v: K.tl(tam.net), cls: "is-total" }
          ]));
        return { text: "Kıdem tazminatı hakkı yok: çalışma süresi " + sure + " (1 yıldan az). " + K.dt(birYil) + " tarihinde 1 yıl dolunca yaklaşık " + K.tl(tam.net) + " net." };
      }
      var notes = "";
      if (r.tavanAsildi && v.tavan) notes += '<p class="hc-note">Giydirilmiş ücretin (' + K.tl(r.giydirilmis) + ') tavanı aşıyor; hesap ' + K.tl(r.tavan) + ' üzerinden yapıldı.</p>';
      if (r.tavanDurum === "sonraki") notes += '<p class="hc-note">Bu çıkış tarihi için yeni tavan henüz parametre dosyasında yok; son bilinen tavan kullanıldı.</p>';
      if (r.tavanDurum === "eski") notes += '<p class="hc-note">2025 öncesi çıkışlar için tavan tabloda yok; tavansız hesaplandı.</p>';
      K.put("#out",
        '<div class="result result--hero"><span class="result-label">Net kıdem tazminatı</span><span class="result-value">' + K.f(r.net) + '<small>TL</small></span><p class="result-sub">Çalışma süresi: ' + sure + ' (' + K.f(r.toplamGun, 0) + ' gün)</p></div>' + notes +
        K.kv([
          { k: "Giydirilmiş brüt ücret", v: K.tl(r.giydirilmis) },
          r.tavan ? { k: "Uygulanan tavan (" + K.dt(r.tavanDonem.from) + "–" + K.dt(r.tavanDonem.to) + ")", v: K.tl(r.tavan) } : null,
          { k: "Hesaba esas ücret", v: K.tl(r.esas) },
          { k: s.y + " tam yıl için", v: K.tl(r.esas * s.y) },
          { k: s.m + " ay için", v: K.tl(r.aylik) },
          { k: s.d + " gün için", v: K.tl(r.gunluk) },
          { k: "Brüt kıdem tazminatı", v: K.tl(r.brut) },
          { k: "Damga vergisi (binde 7,59)", v: "−" + K.tl(r.damga), cls: "is-minus" },
          { k: "Net kıdem tazminatı", v: K.tl(r.net), cls: "is-total" }
        ]));
      return { text: "Kıdem tazminatı (" + K.dt(v.giris) + " – " + K.dt(v.cikis) + ", " + sure + "): brüt " + K.tl(r.brut) + ", damga " + K.tl(r.damga) + ", net " + K.tl(r.net) + "." };
    }
  });`
};
