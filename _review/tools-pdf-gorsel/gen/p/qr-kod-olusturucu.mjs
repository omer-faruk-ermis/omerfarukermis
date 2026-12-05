import { FACTS_IMG } from "../lib.mjs";
const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
export default {
  cat: "gorsel",
  appCat: "DesignApplication",
  title: "QR Kod Oluşturucu – Ücretsiz Karekod Yap",
  desc: "Link, metin, Wi-Fi, WhatsApp, kartvizit, telefon ve e-posta için ücretsiz QR kod oluştur, PNG veya SVG indir. Süresi dolmaz, kayıt gerekmez, takip yok.",
  ogTitle: "QR Kod Oluşturucu — süresiz, takipsiz, ücretsiz",
  ogDesc: "Link, Wi-Fi, WhatsApp, kartvizit QR kodu. Renk seç, PNG/SVG indir.",
  appName: "QR Kod Oluşturucu",
  crumb: "QR kod oluşturucu",
  h1: "QR kod oluşturucu",
  lead: "Link, Wi-Fi şifresi, WhatsApp mesajı ya da kartvizit için karekod yap. Renkleri seç, PNG veya SVG indir. Kod süresiz çalışır, arada yönlendirme yok.",
  features: ["Link (URL) QR kod", "Wi-Fi QR kod", "WhatsApp QR kod", "vCard kartvizit QR kod", "Telefon ve e-posta QR kod", "Renk ve hata düzeltme seviyesi", "PNG ve SVG indirme"],
  pills: ["Süresiz", "Takip yok", "PNG + SVG"],
  style: `
  .qr-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(220px, 300px); gap: 24px; align-items: start; }
  @media (max-width: 720px) { .qr-grid { grid-template-columns: 1fr; } }
  .qr-form { display: grid; gap: 14px; min-width: 0; }
  .qr-form .seg { width: 100%; }
  .qr-form .seg button { flex: 1 1 auto; }
  .qr-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 160px), 1fr)); gap: 12px; }
  .qr-side { display: grid; gap: 12px; position: sticky; top: calc(var(--header-h) + 16px); }
  @media (max-width: 720px) { .qr-side { position: static; } }
  #qrBox { aspect-ratio: 1; border-radius: var(--r-lg); border: 1px solid var(--line); display: grid; place-items: center; padding: 10px; overflow: hidden; }
  #qrBox svg { width: 100%; height: auto; }
  #payload { font: 500 11px/1.4 var(--f-mono); color: var(--muted); word-break: break-all; white-space: pre-wrap; max-height: 5.6em; overflow: auto; margin: 0; }
  #qrMsg { font-size: var(--fs-xs); margin: 0; }
  .qr-dl { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  details.qr-more[open] { padding-bottom: 14px; }
  /* mobil sıra: tür → içerik → önizleme + indir → (kapalı) görünüm ayarları */
  @media (max-width: 720px) { .qr-form { display: contents; } .qr-side { order: 2; } details.qr-more { order: 3; } #qrBox { max-width: 300px; width: 100%; justify-self: center; } }`,
  tool: `
          <div class="qr-grid" id="tool">
            <form class="qr-form" id="qrForm" autocomplete="off">
              <div class="field"><span class="label" id="typeL">QR kod türü</span>
                <div class="seg" id="type" role="group" aria-labelledby="typeL"><button data-v="url" aria-pressed="true">Link</button><button data-v="text" aria-pressed="false">Metin</button><button data-v="wifi" aria-pressed="false">Wi-Fi</button><button data-v="wa" aria-pressed="false">WhatsApp</button><button data-v="vcard" aria-pressed="false">Kartvizit</button><button data-v="tel" aria-pressed="false">Telefon</button><button data-v="mail" aria-pressed="false">E-posta</button></div></div>
              <div data-type="url" class="field"><label for="url">Web adresi</label><input class="input" id="url" type="url" inputmode="url" placeholder="https://ornek.com/menu"></div>
              <div data-type="text" class="field" hidden><label for="text">Metin</label><textarea class="textarea" id="text" rows="4" style="min-height:110px" placeholder="QR okutulunca görünecek yazı"></textarea></div>
              <div data-type="wifi" class="qr-2" hidden>
                <div class="field"><label for="ssid">Ağ adı (SSID)</label><input class="input" id="ssid" placeholder="EvInterneti_5G"></div>
                <div class="field"><label for="wpass">Şifre</label><input class="input" id="wpass" placeholder="Wi-Fi şifresi"></div>
                <div class="field"><label for="wenc">Güvenlik</label><select class="select" id="wenc"><option value="WPA">WPA/WPA2/WPA3</option><option value="WEP">WEP</option><option value="nopass">Şifresiz</option></select></div>
                <div class="field"><span class="label">Gizli ağ</span><label class="check" style="min-height:46px"><input type="checkbox" id="whid"> Ağ adı yayınlanmıyor</label></div>
              </div>
              <div data-type="wa" class="qr-2" hidden>
                <div class="field"><label for="wanum">WhatsApp numarası</label><input class="input" id="wanum" type="tel" inputmode="tel" placeholder="0555 123 45 67"></div>
                <div class="field"><label for="watext">Hazır mesaj (isteğe bağlı)</label><input class="input" id="watext" placeholder="Merhaba, sipariş vermek istiyorum."></div>
              </div>
              <div data-type="vcard" class="qr-2" hidden>
                <div class="field"><label for="vfn">Ad</label><input class="input" id="vfn"></div>
                <div class="field"><label for="vln">Soyad</label><input class="input" id="vln"></div>
                <div class="field"><label for="vtel">Telefon</label><input class="input" id="vtel" type="tel" inputmode="tel"></div>
                <div class="field"><label for="vmail">E-posta</label><input class="input" id="vmail" type="email"></div>
                <div class="field"><label for="vorg">Şirket</label><input class="input" id="vorg"></div>
                <div class="field"><label for="vtitle">Unvan</label><input class="input" id="vtitle"></div>
                <div class="field"><label for="vweb">Web sitesi</label><input class="input" id="vweb" type="url"></div>
              </div>
              <div data-type="tel" class="field" hidden><label for="tel">Telefon numarası</label><input class="input" id="tel" type="tel" inputmode="tel" placeholder="0555 123 45 67"></div>
              <div data-type="mail" class="qr-2" hidden>
                <div class="field"><label for="mto">E-posta adresi</label><input class="input" id="mto" type="email" placeholder="ad@ornek.com"></div>
                <div class="field"><label for="msub">Konu</label><input class="input" id="msub"></div>
                <div class="field" style="grid-column:1/-1"><label for="mbody">Mesaj</label><input class="input" id="mbody"></div>
              </div>
              <details class="qr-more ft-adv" open><summary><span>Görünüm ve indirme ayarları</span><span data-sum></span></summary>
                <div class="qr-2" style="margin-top:10px">
                  <div class="field"><label for="fgTxt">Kod rengi</label><div class="ft-color"><input type="color" id="fg" value="#15171c" aria-label="Kod rengi seç"><input class="input" id="fgTxt" value="#15171c" maxlength="7" spellcheck="false"></div></div>
                  <div class="field"><label for="bgTxt">Zemin rengi</label><div class="ft-color"><input type="color" id="bgc" value="#ffffff" aria-label="Zemin rengi seç"><input class="input" id="bgTxt" value="#ffffff" maxlength="7" spellcheck="false"></div></div>
                  <div class="field"><span class="label" id="ecL">Hata düzeltme</span><div class="seg" id="ec" role="group" aria-labelledby="ecL"><button data-v="L" aria-pressed="false">L</button><button data-v="M" aria-pressed="true">M</button><button data-v="Q" aria-pressed="false">Q</button><button data-v="H" aria-pressed="false">H</button></div><span class="hint">Baskı ve yıpranma için Q/H.</span></div>
                  <div class="field"><label for="margin">Kenar boşluğu</label><select class="select" id="margin"><option value="0">Yok</option><option value="2">Dar</option><option value="4" selected>Standart (4 modül)</option><option value="6">Geniş</option></select></div>
                  <div class="field"><label for="px">PNG boyutu</label><select class="select" id="px"><option value="300">~300 px</option><option value="600">~600 px</option><option value="1000" selected>~1000 px</option><option value="2000">~2000 px (baskı)</option></select></div>
                  <div class="field"><span class="label">Zemin</span><label class="check" style="min-height:46px"><input type="checkbox" id="transp"> Şeffaf zemin</label></div>
                </div>
                <button type="button" class="btn btn--sm btn--ghost" id="swap" style="margin-top:10px">Renkleri değiştir</button>
              </details>
            </form>
            <div class="qr-side">
              <div id="qrBox" class="ft-checker"></div>
              <p id="qrMsg" aria-live="polite"></p>
              <div class="qr-dl"><button type="button" class="btn btn--primary" id="dlPng" disabled>PNG indir</button><button type="button" class="btn" id="dlSvg" disabled>SVG indir</button></div>
              <div><span class="label" style="font-size:var(--fs-xs)">QR içeriği</span><p id="payload">—</p></div>
            </div>
          </div>
          <p class="privacy-note" style="margin:18px 0 0">${LOCK}<span><b>Bilgilerin cihazından çıkmaz.</b> QR kod tarayıcında üretilir; Wi-Fi şifren ya da kartvizit bilgilerin hiçbir sunucuya gönderilmez. Kod statiktir: arada yönlendirme sunucusu yok, süresi dolmaz, kaç kez okutulduğu takip edilmez.</span></p>`,
  steps: ["QR kod türünü seç: link, Wi-Fi, WhatsApp, kartvizit…", "Bilgileri yaz, renkleri ayarla; kod anında oluşur.", "<b>PNG</b> ya da baskı için <b>SVG</b> indir."],
  facts: ["Kod statiktir: arada yönlendirme yok, abonelik bitince çalışmayı bırakmaz.", "Wi-Fi şifresi ve kişi bilgileri hiçbir sunucuya gönderilmez.", "SVG çıktı sonsuz büyütülebilir; afiş ve tabelada bile net basılır."],
  preload: "qrcode",
  scripts: ["/qr-kod-olusturucu/app.js"],
  prose: `
          <h2>QR kod nasıl oluşturulur?</h2>
          <p>Üstten QR kodun türünü seç ve alanları doldur. Sen yazdıkça kod sağda anında güncellenir. Rengini, zeminini ve kenar boşluğunu ayarladıktan sonra <b>PNG indir</b> ya da <b>SVG indir</b> düğmesine bas. Kayıt olmana, e-posta vermene gerek yok. Oluşturduğun kod statik bir koddur: bilgiler doğrudan karekodun içine yazılır.</p>
          <h3>Statik QR kodun farkı</h3>
          <p>Birçok "ücretsiz QR kod" sitesi aslında dinamik kod üretir: kod, o sitenin kısa linkine gider ve oradan senin adresine yönlenir. Deneme süresi bittiğinde ya da abonelik ödenmediğinde yönlendirme durur ve basılı menüdeki, kartvizitteki, afişteki kod çalışmaz hale gelir. Ayrıca her okutma o firmanın sunucusundan geçer. Bu araçtaki kodlar ise doğrudan senin linkini ya da bilgini içerir; arada kimse yoktur, süresi dolmaz, kaç kez okutulduğu kimse tarafından kaydedilmez.</p>
          <h3>Hangi tür ne işe yarar?</h3>
          <table>
            <tr><th>Tür</th><th>Okutunca ne olur?</th><th>Örnek kullanım</th></tr>
            <tr><td>Link</td><td>Web sayfası açılır</td><td>Restoran menüsü, Google yorum linki, Instagram profili</td></tr>
            <tr><td>Wi-Fi</td><td>Telefon ağa şifresiz bağlanır</td><td>Kafe, ofis, misafir odası</td></tr>
            <tr><td>WhatsApp</td><td>Sohbet hazır mesajla açılır</td><td>Sipariş, randevu, destek hattı</td></tr>
            <tr><td>Kartvizit</td><td>Kişi rehbere kaydedilir</td><td>Kartvizit arkası, yaka kartı</td></tr>
            <tr><td>Telefon / E-posta</td><td>Arama ya da e-posta ekranı açılır</td><td>Servis aracı, ilan, broşür</td></tr>
            <tr><td>Metin</td><td>Yazı ekranda görünür</td><td>Seri numarası, kısa not, etkinlik bilgisi</td></tr>
          </table>
          <h3>Baskı için ipuçları</h3>
          <ul>
            <li><b>Boyut:</b> Basılı kod en az 2 × 2 cm olmalı. Uzaktan okutulacak afişlerde kabaca okuma mesafesinin onda biri kadar büyük bas.</li>
            <li><b>Format:</b> Matbaaya ve tasarım programlarına SVG ver; vektör olduğu için her boyutta keskin kalır. Web ve sosyal medya için PNG yeterli.</li>
            <li><b>Kontrast:</b> Koyu kod, açık zemin. Açık renkli kod koyu zeminde bazı telefonlarda okunmaz; araç bu durumda uyarır.</li>
            <li><b>Kenar boşluğu:</b> Kodun çevresinde boşluk bırak. "Yok" seçeneğini yalnız tasarımında zaten beyaz alan varsa kullan.</li>
            <li><b>Hata düzeltme:</b> Yıpranabilecek etiketlerde Q ya da H seç; kodun bir kısmı silinse bile okunur. Daha yoğun bir desen oluşur.</li>
            <li><b>Test et:</b> Basmadan önce iki farklı telefonun kamerasıyla okut.</li>
          </ul>
          <p>Kodu bir görselin üzerine yerleştireceksen önce <a href="/resim-boyutlandirma/">resim boyutlandırma</a> ile görselin ölçüsünü ayarla. Menüyü ya da broşürü PDF olarak hazırlamak için <a href="/jpg-to-pdf/">JPG to PDF</a> aracına bakabilirsin.</p>
          <h3>Sık yapılan hatalar</h3>
          <p>Linki <code>https://</code> olmadan yazmak bazı telefonlarda kodun bağlantı yerine düz metin olarak açılmasına yol açar; araç bu yüzden başına otomatik ekler. Çok uzun linkler (ör. kampanya parametreli adresler) yoğun, küçük kareli bir kod üretir ve uzaktan zor okunur; mümkünse kısa ve sade adres kullan. Wi-Fi kodunda şifrenin büyük-küçük harfine dikkat et; tek harf hatası bağlantıyı engeller. Basmadan önce kodu iki farklı telefonla okutmak bu hataları baştan yakalar. Kodun üstüne logo ya da yazı koyacaksan hata düzeltme seviyesini H yap ve logonun kodun beşte birinden büyük olmamasına dikkat et.</p>`,
  faq: [
    ["Oluşturulan QR kodun süresi dolar mı?", "Hayır. Kod statiktir; içerik doğrudan koda gömülür, hiçbir sunucuya bağlı değildir."],
    ["Wi-Fi için QR kod yapabilir miyim?", "Evet. Ağ adı, şifre ve şifreleme türünü gir; telefon kamerayla okutunca ağa bağlanır."],
    ["Baskı için hangi formatı indirmeliyim?", "Baskıda kalite kaybı olmaması için SVG; web ve sosyal medya için PNG önerilir."],
    ["WhatsApp QR kodu nasıl yapılır?", "WhatsApp türünü seçip numarayı ve istersen hazır mesajı yaz. Kod okutulunca o numarayla sohbet, mesaj yazılmış halde açılır."],
    ["QR kodun kaç kez okutulduğunu görebilir miyim?", "Hayır. Statik kodlarda arada yönlendirme sunucusu olmadığı için okutmalar sayılmaz; bu, kullanıcıların gizliliği için de bir avantajdır."],
  ],
};
