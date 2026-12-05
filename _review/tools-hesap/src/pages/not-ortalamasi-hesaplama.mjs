const HARF = ["AA", "BA", "BB", "CB", "CC", "DC", "DD", "FD", "FF"];
const KAT = [4, 3.5, 3, 2.5, 2, 1.5, 1, 0.5, 0];
export default {
  slug: "not-ortalamasi-hesaplama",
  cat: "hesaplama",
  title: "Not Ortalaması Hesaplama – Lise ve Üniversite GANO",
  desc: "Üniversite için kredi ve harf notuyla AGNO/GANO'nu hesapla, önceki dönemi de ekle. Lisede ders saatine göre ortalamanı ve takdir-teşekkür durumunu gör.",
  appName: "Not Ortalaması Hesaplama",
  crumb: "Not ortalaması",
  h1: "Not ortalaması hesaplama",
  lead: "Ders, kredi ve harf notunu gir; dönem ve genel ortalaman anında çıksın. Lise sekmesi ders saatine göre ortalamayı ve takdir-teşekkür durumunu gösterir.",
  panelClass: "hc-out-first",
  calc: ["genel"],
  disclaimer: "Harf notu katsayıları ve belge kuralları okuldan okula değişebilir; resmî ortalama için öğrenci bilgi sistemini esas al.",
  style: `.hc-rows-head span:last-child, .hc-rowi .icon-btn { justify-self: end; }
  .hc-scale { display: grid; grid-template-columns: repeat(auto-fill, minmax(84px, 1fr)); gap: 8px; }
  .hc-scale label { display: grid; gap: 4px; font: 600 var(--fs-xs)/1 var(--f-mono); color: var(--muted); }
  .hc-scale .input { min-height: 40px; padding: 6px 10px; }`,
  tool: `
          <form id="f" autocomplete="off" novalidate>
            <div class="hc-modes">
              <div class="seg" data-seg="tip" role="group" aria-label="Okul türü">
                <button type="button" data-v="uni">Üniversite (GANO/AGNO)</button>
                <button type="button" data-v="lise">Lise</button>
              </div>
              <input type="hidden" name="tip" value="uni">
            </div>
            <div class="hc-split">
              <div class="hc-fields">
                <div class="hc-rows-head" aria-hidden="true"><span>Ders</span><span id="c2">Kredi</span><span id="c3">Harf notu</span><span></span></div>
                <div class="hc-rows" id="rows" data-rows></div>
                <button type="button" class="btn btn--ghost btn--sm" id="add">+ Ders ekle</button>
                <details class="hc-more" data-show-tip="uni">
                  <summary>Önceki dönemleri ekle (GANO)</summary>
                  <div>
                    <div class="hc-2">
                      <div class="field"><label for="og">Mevcut GANO</label><input class="input" id="og" name="og" data-num inputmode="decimal" placeholder="ör. 2,85"></div>
                      <div class="field"><label for="ok">Tamamlanan kredi</label><input class="input" id="ok" name="ok" data-num inputmode="decimal" placeholder="ör. 90"></div>
                    </div>
                  </div>
                </details>
                <details class="hc-more" data-show-tip="uni">
                  <summary>Harf notu katsayıları</summary>
                  <div class="hc-scale">${HARF.map((h, i) => `<label>${h}<input class="input" name="k${h}" data-num data-noshare inputmode="decimal" value="${String(KAT[i]).replace(".", ",")}"></label>`).join("")}</div>
                </details>
              </div>
              <div class="hc-out" id="out" aria-live="polite"></div>
            </div>
            %%ACTIONS%%
          </form>`,
  prose: `
          <h2>Üniversite not ortalaması (AGNO ve GANO) nasıl hesaplanır?</h2>
          <p>Üniversitelerde her dersin bir kredisi (ya da AKTS'si) ve dönem sonunda aldığın bir harf notu vardır. Harf notunun 4'lük sistemdeki katsayısı kredi ile çarpılır, bu çarpımlar toplanır ve toplam krediye bölünür. Tek bir dönemin ortalamasına <b>AGNO</b> (ağırlıklı genel not ortalaması, bazı okullarda YANO), bütün dönemlerin ortalamasına <b>GANO</b> denir.</p>
          <table>
            <tr><th>Harf</th><th>AA</th><th>BA</th><th>BB</th><th>CB</th><th>CC</th><th>DC</th><th>DD</th><th>FD</th><th>FF</th></tr>
            <tr><td>Katsayı</td><td>4,00</td><td>3,50</td><td>3,00</td><td>2,50</td><td>2,00</td><td>1,50</td><td>1,00</td><td>0,50</td><td>0</td></tr>
          </table>
          <p>Bu, Türkiye'deki üniversitelerin çoğunun kullandığı ölçektir. Okulun farklı katsayı kullanıyorsa (ör. CB = 2,30) "Harf notu katsayıları" bölümünden değiştirebilirsin.</p>

          <h3>Örnek AGNO hesabı</h3>
          <table>
            <tr><th>Ders</th><th>Kredi</th><th>Not</th><th>Kredi × katsayı</th></tr>
            <tr><td>Matematik I</td><td>4</td><td>BA (3,5)</td><td>14,0</td></tr>
            <tr><td>Fizik I</td><td>4</td><td>BB (3,0)</td><td>12,0</td></tr>
            <tr><td>Programlamaya Giriş</td><td>3</td><td>AA (4,0)</td><td>12,0</td></tr>
            <tr><td>Türk Dili</td><td>2</td><td>CB (2,5)</td><td>5,0</td></tr>
            <tr><td>İngilizce</td><td>3</td><td>CC (2,0)</td><td>6,0</td></tr>
            <tr><td><b>Toplam</b></td><td><b>16</b></td><td></td><td><b>49,0</b></td></tr>
          </table>
          <p>AGNO = 49 / 16 = <b>3,06</b>. Önceki dönemlerde 90 kredi tamamlamış ve GANO'su 2,85 olan biri için yeni GANO = (2,85 × 90 + 49) / 106 = 2,88 olur. Önceki GANO ve krediyi "Önceki dönemleri ekle" alanına yazınca araç bunu kendisi yapar.</p>

          <h2>Lise not ortalaması nasıl hesaplanır?</h2>
          <p>MEB sisteminde her dersin puanı (0–100) haftalık ders saatiyle çarpılır, toplam ders saatine bölünür. Böylece haftada 6 saat olan matematik, 2 saatlik dersten üç kat ağır basar. Örneğin matematik 72 (6 saat), edebiyat 85 (5 saat) ve fizik 90 (2 saat) için ortalama (432 + 425 + 180) / 13 = 79,77'dir.</p>

          <h3>Takdir ve teşekkür belgesi</h3>
          <ul>
            <li><b>Teşekkür belgesi:</b> ağırlıklı ortalama 70,00 – 84,99</li>
            <li><b>Takdir belgesi:</b> ağırlıklı ortalama 85,00 ve üzeri</li>
            <li>İki belge için de o dönem başarısız (50'nin altı) dersin olmaması ve davranış notunun uygun olması gerekir.</li>
          </ul>
          <p>Araç ortalamanın yanında belge durumunu da gösterir; 50'nin altındaki dersleri ayrıca uyarır.</p>

          <h3>Nasıl kullanılır?</h3>
          <ol>
            <li>Üniversite ya da lise sekmesini seç.</li>
            <li>Her ders için krediyi ve harf notunu (lisede ders saatini ve puanı) gir. "+ Ders ekle" ile satır ekle, × ile sil.</li>
            <li>Sonuç kutusu yazarken güncellenir. "Paylaşım linki" bütün dersleri bağlantıya ekler; arkadaşına ya da kendine kaydedebilirsin.</li>
          </ol>
          <p>Bir dersten geçmek için finalden kaç alman gerektiğini <a href="/vize-final-hesaplama/">vize final hesaplama</a> aracıyla bul. Notlarını yüzdeye çevirmek için <a href="/yuzde-hesaplama/">yüzde hesaplama</a> işini görür.</p>`,
  faqs: [
    ["Lise not ortalaması nasıl hesaplanır?","Her dersin puanını haftalık ders saatiyle çarpar, toplamı toplam ders saatine bölersin."],
    ["Takdir ve teşekkür için kaç ortalama gerekir?","Teşekkür için 70,00–84,99, takdir için 85,00 ve üzeri ortalama gerekir; ayrıca başarısız dersin olmamalı ve davranış notun uygun olmalı."],
    ["Üniversite GANO nasıl hesaplanır?","Her dersin harf notu katsayısını (AA=4,0 … FF=0) kredisiyle çarpar, toplamı toplam krediye bölersin."],
    ["AGNO ile GANO arasındaki fark nedir?","AGNO tek bir dönemin ağırlıklı ortalamasıdır. GANO ise o güne kadar aldığın bütün derslerin genel ortalamasıdır."],
    ["Kredi yerine AKTS ile hesaplayabilir miyim?","Evet. Okulun ortalamayı AKTS ile hesaplıyorsa kredi sütununa dersin AKTS değerini yazman yeterli; yöntem aynıdır."]
  ],
  script: `
  var G = HC.genel, K = Kit, HARF = ${JSON.stringify(HARF)};
  var form = document.getElementById("f"), rowsEl = document.getElementById("rows");
  var DEF = {
    uni: [["Matematik I", "4", "BA"], ["Fizik I", "4", "BB"], ["Programlamaya Giriş", "3", "AA"], ["Türk Dili", "2", "CB"], ["İngilizce", "3", "CC"]],
    lise: [["Türk Dili ve Edebiyatı", "5", "85"], ["Matematik", "6", "72"], ["Fizik", "2", "90"], ["Kimya", "2", "80"], ["Biyoloji", "2", "88"], ["Tarih", "2", "75"], ["İngilizce", "4", "82"], ["Beden Eğitimi", "2", "100"]]
  };
  var tip = function () { return form.tip.value; };
  function rowHtml(r) {
    var u = tip() === "uni";
    var third = u
      ? '<select class="select" data-k="c" aria-label="Harf notu">' + HARF.map(function (h) { return '<option' + (h === r[2] ? " selected" : "") + ">" + h + "</option>"; }).join("") + "</select>"
      : '<input class="input" data-k="c" inputmode="decimal" aria-label="Puan (0-100)" placeholder="Puan" value="' + K.esc(r[2] || "") + '">';
    return '<div class="hc-rowi"><input class="input" data-k="a" aria-label="Ders adı" placeholder="Ders adı" value="' + K.esc(r[0] || "") + '">' +
      '<input class="input" data-k="b" inputmode="decimal" aria-label="' + (u ? "Kredi" : "Haftalık ders saati") + '" placeholder="' + (u ? "Kredi" : "Saat") + '" value="' + K.esc(r[1] || "") + '">' + third +
      '<button type="button" class="icon-btn" data-del aria-label="Dersi sil">×</button></div>';
  }
  function setRows(list) { rowsEl.innerHTML = list.map(rowHtml).join(""); }
  function readRows() {
    return Array.prototype.map.call(rowsEl.children, function (d) {
      return [d.querySelector('[data-k="a"]').value, d.querySelector('[data-k="b"]').value, d.querySelector('[data-k="c"]').value];
    });
  }
  function head() { K.put("#c2", tip() === "uni" ? "Kredi" : "Saat"); K.put("#c3", tip() === "uni" ? "Harf notu" : "Puan"); }
  var lastTip = null, fromUrl = null;
  rowsEl.addEventListener("click", function (e) { if (e.target.closest("[data-del]")) { e.target.closest(".hc-rowi").remove(); form.dispatchEvent(new Event("input")); } });
  document.getElementById("add").addEventListener("click", function () { rowsEl.insertAdjacentHTML("beforeend", rowHtml(["", "", tip() === "uni" ? "BB" : ""])); rowsEl.lastElementChild.querySelector("input").focus(); form.dispatchEvent(new Event("input")); });
  K.tool({
    form: form, slug: "not-ortalamasi-hesaplama",
    fromParams: function (p) { if (p.get("d")) fromUrl = p.get("d").split("|").map(function (s) { return s.split("~"); }); },
    toParams: function (p) { p.set("d", readRows().filter(function (r) { return r[1] || r[2]; }).map(function (r) { return r.map(function (x) { return x.replace(/[|~]/g, " "); }).join("~"); }).join("|")); },
    onReset: function () { lastTip = null; },
    calc: function (v) {
      if (lastTip !== tip()) { setRows(fromUrl && lastTip === null ? fromUrl : DEF[tip()]); lastTip = tip(); head(); }
      var rows = readRows();
      if (tip() === "uni") {
        var olcek = {}; HARF.forEach(function (h) { olcek[h] = v["k" + h]; });
        var onceki = v.og > 0 && v.ok > 0 ? { gano: v.og, kredi: v.ok } : null;
        var r = G.gano(rows.map(function (x) { return { kredi: K.parse(x[1]), harf: x[2] }; }), olcek, onceki);
        if (!r.kredi) { K.put("#out", '<div class="hc-empty">En az bir dersin kredisini gir.</div>'); return; }
        var main = onceki ? r.genel : r.donem;
        K.put("#out",
          '<div class="result result--hero"><span class="result-label">' + (onceki ? "Yeni GANO" : "Dönem ortalaması (AGNO)") + '</span><span class="result-value">' + K.f(main, 2) + '<small>/ 4,00</small></span><p class="result-sub">' + K.f(r.kredi, 1, 0) + ' kredi · ' + rows.length + ' ders</p></div>' +
          K.kv([
            { k: "Bu dönem toplam kredi", v: K.f(r.kredi, 1, 0) },
            { k: "Bu dönem ağırlıklı puan", v: K.f(r.puan, 2) },
            { k: "Bu dönem AGNO", v: K.f(r.donem, 2) },
            onceki ? { k: "Toplam kredi (önceki dahil)", v: K.f(r.genelKredi, 1, 0) } : null,
            onceki ? { k: "Yeni GANO", v: K.f(r.genel, 2), cls: "is-total" } : null
          ]));
        return { text: (onceki ? "GANO: " + K.f(r.genel, 2) + " (" + K.f(r.genelKredi, 1, 0) + " kredi). " : "") + "Dönem AGNO: " + K.f(r.donem, 2) + " / 4,00 (" + K.f(r.kredi, 1, 0) + " kredi)." };
      }
      var l = G.lise(rows.map(function (x) { return { saat: K.parse(x[1]), puan: x[2] === "" ? "" : K.parse(x[2]) }; }));
      if (!l.saat) { K.put("#out", '<div class="hc-empty">Ders saatlerini ve puanları gir.</div>'); return; }
      var b = l.belge === "takdir" ? '<span class="hc-badge hc-badge--ok">Takdir belgesi</span>' : l.belge === "tesekkur" ? '<span class="hc-badge hc-badge--ok">Teşekkür belgesi</span>' : '<span class="hc-badge">Belge yok</span>';
      K.put("#out",
        '<div class="result result--hero"><span class="result-label">Ağırlıklı ortalama</span><span class="result-value">' + K.f(l.ortalama, 2) + '<small>/ 100</small></span>' + b + '</div>' +
        (l.basarisiz ? '<p class="hc-note">' + l.basarisiz + ' dersin puanı 50\\'nin altında. Başarısız ders varken takdir/teşekkür verilmez.</p>' : "") +
        K.kv([{ k: "Ders sayısı", v: l.ders }, { k: "Haftalık toplam saat", v: K.f(l.saat, 0) }, { k: "Teşekkür sınırı", v: "70,00" }, { k: "Takdir sınırı", v: "85,00" }]));
      return { text: "Lise ağırlıklı ortalama: " + K.f(l.ortalama, 2) + (l.belge ? " (" + (l.belge === "takdir" ? "takdir" : "teşekkür") + " belgesi)" : "") + "." };
    }
  });`
};
