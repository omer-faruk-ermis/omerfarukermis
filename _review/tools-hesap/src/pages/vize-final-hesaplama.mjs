export default {
  slug: "vize-final-hesaplama",
  cat: "hesaplama",
  title: "Vize Final Hesaplama – Finalden Kaç Almalıyım?",
  desc: "Vize ve final yüzdelerini gir; dönem sonu ortalamanı ve dersi geçmek için finalden alman gereken en düşük notu final barajıyla birlikte hemen gör.",
  appName: "Vize Final Hesaplama",
  crumb: "Vize final",
  h1: "Vize final hesaplama",
  lead: "Vize notunu ve ağırlığını gir; dersi geçmek için finalden en az kaç alman gerektiğini gör. Final notunu da yazarsan ortalaman ve geçip geçmediğin çıkar.",
  calc: ["genel"],
  disclaimer: "Geçme notu, final barajı ve yuvarlama kuralları üniversiteden üniversiteye değişir; kendi yönetmeliğini kontrol et.",
  tool: `
          <form id="f" autocomplete="off" novalidate>
            <div class="hc-split">
              <div class="hc-fields">
                <div class="hc-2">
                  <div class="field"><label for="vize">Vize notu</label><input class="input input--lg" id="vize" name="vize" data-num inputmode="decimal" value="45"></div>
                  <div class="field"><label for="vo">Vize etkisi</label><div class="input-group"><input class="input input--lg" id="vo" name="vo" data-num inputmode="decimal" value="40"><span class="addon">%</span></div></div>
                </div>
                <div class="field">
                  <label for="final">Final notu (biliyorsan)</label>
                  <input class="input" id="final" name="final" data-num inputmode="decimal" placeholder="Boş bırakırsan gereken not hesaplanır">
                </div>
                <div class="calc-advanced">
                <div class="hc-2">
                  <div class="field"><label for="gecme">Geçme notu</label><input class="input" id="gecme" name="gecme" data-num inputmode="decimal" value="50"></div>
                  <div class="field"><label for="baraj">Final barajı</label><input class="input" id="baraj" name="baraj" data-num inputmode="decimal" value="50"><span class="hint">Yoksa 0 yaz.</span></div>
                </div>
                </div>
              </div>
              <div class="hc-out" id="out" aria-live="polite"></div>
            </div>
            %%ACTIONS%%
          </form>
          <div class="hc-section">
            <div class="row"><h2>Hedef ortalamaya göre gereken final</h2></div>
            <div id="tbl"></div>
          </div>`,
  prose: `
          <h2>Vize final ortalaması nasıl hesaplanır?</h2>
          <p>Çoğu üniversitede dönem sonu notu, vize ve final notlarının ağırlıklı toplamıdır: <b>Ortalama = Vize × vize oranı + Final × final oranı</b>. En yaygın dağılımlar %40 vize – %60 final ve %30 vize – %70 final'dir. Bazı derslerde ödev, quiz ya da proje de ayrı bir pay alır; bu durumda vize oranına o bileşenlerin ortalamasını katabilirsin.</p>
          <p>Örnek: Vize 50 (%40), final 70 (%60) ise ortalama 50 × 0,40 + 70 × 0,60 = 20 + 42 = <b>62</b>'dir.</p>

          <h3>Finalden kaç almam gerekiyor?</h3>
          <p>Formülü tersine çeviririz: <b>Gereken final = (Geçme notu − Vize × vize oranı) / final oranı</b>. Vizeden 45 aldın, vize %40, geçme notu 50 ise: (50 − 18) / 0,60 = 53,33. Notlar genellikle tam sayı verildiği için finalden en az <b>54</b> alman gerekir. Final barajı 50'den yüksekse baraj geçerlidir.</p>

          <h3>Final barajı nedir?</h3>
          <p>Birçok üniversite, ortalama yeterli olsa bile final (ya da bütünleme) notunun belirli bir sınırın altında kalmasına izin vermez. Bu sınıra final barajı denir; genellikle 40, 45 veya 50'dir. Vizeden 100 alan biri ortalamayı tutturmak için finalden 17 alsa yeter gibi görünür ama baraj 50 ise yine 50 alması gerekir. Hesaplayıcı iki şartı birlikte kontrol eder.</p>

          <h3>Örnek senaryolar (%40 vize, geçme 50, baraj 50)</h3>
          <table>
            <tr><th>Vize</th><th>Gereken final</th><th>Not</th></tr>
            <tr><td>20</td><td>70</td><td>(50 − 8) / 0,6</td></tr>
            <tr><td>35</td><td>60</td><td>(50 − 14) / 0,6</td></tr>
            <tr><td>45</td><td>54</td><td>53,33 → yukarı yuvarlanır</td></tr>
            <tr><td>60</td><td>50</td><td>Ortalama için 43,33 yeter ama baraj 50</td></tr>
            <tr><td>90</td><td>50</td><td>Baraj belirleyici</td></tr>
          </table>

          <h3>Bütünleme (büt) hesabı</h3>
          <p>Bütünleme sınavı finalin yerine geçer; hesap aynıdır. Final alanına büt notunu yazarak ortalamanı görebilir ya da boş bırakıp bütten kaç alman gerektiğini bulabilirsin. Bazı okullarda bütünlemede vize oranı değişebilir; yönetmeliğini kontrol et.</p>

          <h3>Harf notu ve bağıl değerlendirme</h3>
          <p>Ortalama 50'yi geçmek dersi "geçtiğin" anlamına gelir ama harf notun bağıl değerlendirmeye (çan eğrisine) göre değişebilir. Sınıf ortalaması düşükse 50 bile CC olabilir; yüksekse DD'de kalabilir. Bu yüzden araç harf notu tahmini vermez, yalnız mutlak geçme notunu kontrol eder.</p>
          <p>Dönem sonu tüm derslerinin ortalamasını <a href="/not-ortalamasi-hesaplama/">not ortalaması hesaplama</a> aracıyla bulabilirsin. Sınava kaç gün kaldığını <a href="/gun-hesaplama/">gün hesaplama</a> ile sayabilirsin.</p>`,
  faqs: [
    ["Vize final ortalaması nasıl hesaplanır?","Vize × vize oranı + final × final oranı. Örnek: %40 vize 50, %60 final 70 ise ortalama 62."],
    ["Finalden kaç almam gerektiğini nasıl bulurum?","(Geçme notu − vize × vize oranı) / final oranı. Araç bunu senin için hesaplar ve sonucu yukarı yuvarlar."],
    ["Final barajı varsa ne olur?","Ortalama yeterli olsa bile final notun baraj altındaysa dersi geçemezsin; baraj değerini ayrıca girebilirsin."],
    ["Bütünleme notu nasıl hesaplanır?","Bütünleme sınavı finalin yerine geçer; hesap aynıdır. Final alanına büt notunu yazarak ortalamanı görebilirsin."],
    ["Ödev ve quiz notlarını nasıl eklerim?","Vize alanına vize ve ödevin ağırlıklı ortalamasını, vize yüzdesine de ikisinin toplam payını yaz. Örnek: %20 vize 50, %20 ödev 90 ise vize alanına 70, yüzdeye 40 yazarsın."]
  ],
  aside: `
        <div class="panel">
          <h2 class="panel-title">Yaygın dağılımlar</h2>
          <div class="hc-quick">
            <a href="?vo=40">%40 vize · %60 final <span>en yaygın</span></a>
            <a href="?vo=30">%30 vize · %70 final <span></span></a>
            <a href="?vo=50">%50 vize · %50 final <span></span></a>
          </div>
        </div>`,
  script: `
  var G = HC.genel, K = Kit;
  K.tool({
    form: "#f", slug: "vize-final-hesaplama",
    calc: function (v) {
      if (!isFinite(v.vize) || !isFinite(v.vo) || v.vo <= 0 || v.vo >= 100) { K.put("#out", '<div class="hc-empty">Vize notunu ve vize yüzdesini (1–99) gir.</div>'); K.put("#tbl", ""); return; }
      var gecme = isFinite(v.gecme) ? v.gecme : 50, baraj = isFinite(v.baraj) ? v.baraj : 0;
      var r = G.vizeFinal({ vize: v.vize, vizeOran: v.vo, final: v.final, gecme: gecme, baraj: baraj });
      var html, text;
      if (isFinite(v.final)) {
        var badge = r.gecti ? '<span class="hc-badge hc-badge--ok">Geçti</span>' : '<span class="hc-badge hc-badge--bad">Kaldı' + (v.final < baraj && r.ortalama >= gecme ? " (final barajı)" : "") + '</span>';
        html = '<div class="result result--hero"><span class="result-label">Dönem sonu ortalaması</span><span class="result-value">' + K.f(r.ortalama, 2, 0) + '</span>' + badge + '</div>';
        text = "Vize " + K.f(v.vize, 2, 0) + " (%" + K.f(v.vo, 2, 0) + "), final " + K.f(v.final, 2, 0) + " → ortalama " + K.f(r.ortalama, 2, 0) + (r.gecti ? " (geçti)" : " (kaldı)") + ".";
      } else {
        html = r.mumkun
          ? '<div class="result result--hero"><span class="result-label">Finalden en az</span><span class="result-value">' + r.gerekenTam + '</span><p class="result-sub">almalısın (tam değer ' + K.f(r.gereken, 2, 0) + ')</p></div>'
          : '<div class="result result--hero"><span class="result-label">Finalden gereken</span><span class="result-value">' + K.f(r.gereken, 2, 0) + '</span><span class="hc-badge hc-badge--bad">100\\'ü aşıyor, bu sınavla geçmek mümkün değil</span></div>';
        text = "Vize " + K.f(v.vize, 2, 0) + " (%" + K.f(v.vo, 2, 0) + ") ile " + K.f(gecme, 2, 0) + " ortalama için finalden en az " + (r.mumkun ? r.gerekenTam : K.f(r.gereken, 2, 0)) + " gerekiyor.";
      }
      K.put("#out", html + K.kv([
        { k: "Vize katkısı", v: K.f(v.vize * v.vo / 100, 2, 0) + " puan" },
        { k: "Final etkisi", v: "%" + K.f(100 - v.vo, 2, 0) },
        { k: "Ortalama için gereken final", v: K.f(Math.max(0, r.gerekenHam), 2, 0) },
        { k: "Final barajı", v: baraj ? K.f(baraj, 2, 0) : "yok" }
      ]));
      var targets = [40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90];
      K.put("#tbl", K.table(["Hedef ortalama", "Gereken final", "Durum"], targets.map(function (t) {
        var x = G.vizeFinal({ vize: v.vize, vizeOran: v.vo, gecme: t, baraj: baraj });
        return { cls: t === gecme ? "is-hl" : "", cells: [K.f(t, 0), x.mumkun ? String(x.gerekenTam) : "—", x.mumkun ? (x.gerekenTam <= baraj ? "Baraj yeterli" : "Mümkün") : "100'ü aşıyor"] };
      }), null, { label: "Hedef ortalamaya göre gereken final" }));
      return { text: text };
    }
  });`
};
