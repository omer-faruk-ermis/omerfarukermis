export default {
  cat: "eglence",
  title: "Kura Çekme – Online İsimden Kura ve Çekiliş",
  description: "İsim listesinden rastgele kazanan seç, takım oluştur ya da Instagram yorumlarından çekiliş yap. Tekrarsız, adil ve ücretsiz online kura çekme aracı.",
  ogTitle: "Kura Çekme — isimden kura, takım ve Instagram çekilişi",
  ogDescription: "Listeyi yapıştır, kazanan ve yedek seç, takımlara böl. Instagram yorumlarından etiket kurallı çekiliş ve çekiliş tutanağı.",
  appName: "Online Kura Çekme",
  appCategory: "GameApplication",
  crumb: "Kura çekme",
  h1: "Kura çekme",
  lead: "İsim listesini yapıştır, kazananları ve yedekleri seç. İstersen listeyi dengeli takımlara böl ya da Instagram yorumlarından kurallı çekiliş yap. Seçimi tarayıcının güvenli rastgele sayı üreteci yapar; sonucu kimse önceden ayarlayamaz.",
  scripts: ["/rastgele-sayi-uretici/rastgele.js", "/kura-cekme/kura.js", "/kura-cekme/app.js"],
  style: `
  .kc-top { margin-bottom: 16px; }
  .kc-grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 18px; align-items: start; }
  .kc-panel { container-type: inline-size; }
  @container (max-width: 700px) { .kc-grid { grid-template-columns: 1fr; } }
  .kc-list .textarea { min-height: 260px; font-size: var(--fs-sm); line-height: 1.6; }
  .kc-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px; }
  .kc-head label { font-size: var(--fs-sm); font-weight: 600; color: var(--text-2); }
  .kc-count { font: 500 var(--fs-xs)/1.3 var(--f-mono); color: var(--muted); margin-top: 6px; }
  .kc-count b { color: var(--accent); }
  .kc-set { display: grid; gap: 12px; }
  .two { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .kc-set .input { font-family: var(--f-mono); }
  .ig-note { font-size: var(--fs-xs); color: var(--muted); margin: 0; line-height: 1.5; }
  .go { min-height: 58px; font-size: var(--fs-md); }
  .stage { margin-top: 18px; border-radius: var(--r-xl); background: var(--bg-sunk); border: 1px solid var(--line); padding: clamp(16px, 3vw, 28px); display: grid; gap: 16px; }
  .drum { position: relative; height: 92px; display: grid; place-items: center; border-radius: var(--r-lg); background: var(--surface); border: 1px solid var(--line); overflow: hidden; }
  .drum::before, .drum::after { content: ""; position: absolute; left: 0; right: 0; height: 26px; pointer-events: none; z-index: 1; }
  .drum::before { top: 0; background: linear-gradient(var(--surface), transparent); }
  .drum::after { bottom: 0; background: linear-gradient(transparent, var(--surface)); }
  .drum span { font: 700 clamp(1.4rem, 1rem + 2.4vw, 2.4rem)/1.1 var(--f-display); letter-spacing: -0.02em; max-width: 92%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .drum.is-rolling #drumName { color: var(--muted); filter: blur(.4px); }
  .drum .drum-label { max-width: none; filter: none; color: var(--muted); position: absolute; top: 8px; left: 12px; font: 500 10px/1 var(--f-mono); letter-spacing: .08em; text-transform: uppercase; color: var(--muted); z-index: 2; }
  .res-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
  .res-head h2 { font-size: var(--fs-lg); margin: 0; }
  .winners { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
  .winners li { display: grid; grid-template-columns: 40px minmax(0, 1fr) auto; gap: 12px; align-items: center; padding: 12px 14px; border-radius: var(--r-md); background: var(--surface); border: 1px solid var(--line); animation: pop .4s cubic-bezier(.2, 1.4, .4, 1) both; }
  .winners li b { font: 700 var(--fs-lg)/1.2 var(--f-display); overflow-wrap: anywhere; }
  .winners .no { width: 36px; height: 36px; border-radius: 10px; display: grid; place-items: center; background: var(--accent); color: var(--accent-ink); font: 700 var(--fs-sm)/1 var(--f-mono); }
  .winners li.is-backup .no { background: var(--surface-2); color: var(--text-2); }
  .winners li small { font: 500 var(--fs-xs)/1 var(--f-mono); color: var(--muted); text-transform: uppercase; letter-spacing: .06em; }
  @keyframes pop { from { transform: translateY(8px) scale(.97); opacity: 0; } }
  .teams { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 180px), 1fr)); gap: 10px; }
  .team { background: var(--surface); border: 1px solid var(--line); border-radius: var(--r-md); padding: 12px 14px; animation: pop .4s cubic-bezier(.2, 1.4, .4, 1) both; }
  .team h3 { font-size: var(--fs-md); margin: 0 0 8px; display: flex; justify-content: space-between; gap: 8px; }
  .team h3 small { font: 500 var(--fs-xs)/1.4 var(--f-mono); color: var(--muted); }
  .team ol { margin: 0; padding-left: 1.3em; font-size: var(--fs-sm); display: grid; gap: 3px; }
  .team:nth-child(6n+1) h3 { color: var(--accent); } .team:nth-child(6n+2) h3 { color: var(--warn); }
  .empty { color: var(--muted); font-size: var(--fs-sm); text-align: center; margin: 0; padding: 8px; }
  .rec { font: 500 var(--fs-xs)/1.6 var(--f-mono); color: var(--text-2); white-space: pre-wrap; background: var(--bg-sunk); border-radius: var(--r-md); padding: 12px; margin: 0; max-height: 260px; overflow: auto; }
  @media (prefers-reduced-motion: reduce) { .winners li, .team { animation: none; } }
  `,
  main: `
        <div class="panel kc-panel">
          <div class="kc-top">
            <div class="seg" role="group" aria-label="Kura türü">
              <button type="button" data-mode="draw" aria-pressed="true">Kazanan seç</button>
              <button type="button" data-mode="teams" aria-pressed="false">Takım oluştur</button>
              <button type="button" data-mode="ig" aria-pressed="false">Instagram çekilişi</button>
            </div>
          </div>
          <div class="kc-grid">
            <div class="kc-list">
              <div class="kc-head"><label for="list" id="listLabel">Katılımcılar (her satıra bir isim)</label><button type="button" class="btn btn--sm btn--ghost" id="clearList">Temizle</button></div>
              <textarea id="list" class="textarea" spellcheck="false" autocomplete="off" placeholder="Ayşe&#10;Mehmet&#10;Zeynep&#10;…"></textarea>
              <div class="kc-count" id="count">0 katılımcı</div>
            </div>
            <div class="kc-set">
              <div id="setDraw" class="kc-set">
                <div class="two">
                  <div class="field"><label for="nWin">Kazanan sayısı</label><input id="nWin" class="input" type="number" min="1" value="1" inputmode="numeric"></div>
                  <div class="field"><label for="nBak">Yedek sayısı</label><input id="nBak" class="input" type="number" min="0" value="0" inputmode="numeric"></div>
                </div>
              </div>
              <div id="setTeams" class="kc-set" hidden>
                <div class="seg" role="group" aria-label="Takım bölme ölçütü">
                  <button type="button" data-by="count" aria-pressed="true">Takım sayısı</button>
                  <button type="button" data-by="size" aria-pressed="false">Takımda kişi</button>
                </div>
                <div class="field"><label for="nTeam" id="nTeamLabel">Kaç takım?</label><input id="nTeam" class="input" type="number" min="1" value="2" inputmode="numeric"></div>
              </div>
              <div id="setIg" class="kc-set" hidden>
                <div class="two">
                  <div class="field"><label for="igMin">En az etiket</label><input id="igMin" class="input" type="number" min="0" max="10" value="0" inputmode="numeric"></div>
                  <div class="field"><label for="igKw">Yorumda geçen kelime</label><input id="igKw" class="input" placeholder="isteğe bağlı" autocomplete="off"></div>
                </div>
                <div class="field"><label for="igEx">Hariç tutulacak hesaplar</label><input id="igEx" class="input" placeholder="@kendihesabin, @ortak" autocomplete="off"></div>
                <label class="check"><input type="checkbox" id="igUnique" checked> Her kullanıcıya tek hak (çok yorum yapan avantaj sağlamaz)</label>
                <p class="ig-note">Instagram'da gönderinin yorumlarını açıp tümünü seçerek kopyala, sol kutuya yapıştır. Araç kullanıcı adlarını, yorumları ve etiketleri ayıklar; "Yanıtla", "beğenme", saat gibi satırları atlar.</p>
                <p class="ig-note"><b>Not:</b> Ticari bir kampanyada ödüllü çekiliş yapıyorsan Millî Piyango İdaresi'nden izin alman gerekir; bu araç eğlence ve küçük topluluk çekilişleri içindir.</p>
              </div>
              <label class="check" id="dedupeRow"><input type="checkbox" id="dedupe" checked> Tekrar eden isimleri bir kez say</label>
              <button type="button" class="btn btn--primary btn--lg go" id="go">Kura çek</button>
            </div>
          </div>

          <div class="stage" id="stage" hidden>
            <div class="drum" id="drum" aria-hidden="true"><span class="drum-label" id="drumLabel">Çekiliyor</span><span id="drumName">—</span></div>
            <div class="res-head">
              <h2 id="resTitle">Sonuç</h2>
              <div class="row" style="gap:6px">
                <button type="button" class="btn btn--sm btn--ghost" id="skip" hidden>Animasyonu atla</button>
                <button type="button" class="btn btn--sm btn--ghost" id="copyRes">Kopyala</button>
                <button type="button" class="btn btn--sm btn--ghost" id="dlRes">.txt indir</button>
                <button type="button" class="btn btn--sm" id="again">Yeniden çek</button>
              </div>
            </div>
            <div id="results"></div>
          </div>
        </div>`,
  aside: `
        <div class="panel">
          <h2 class="panel-title">Çekiliş tutanağı</h2>
          <pre class="rec" id="record">Kura çekince tarih, saat, katılımcı sayısı ve sonuçlar burada tutanak olarak hazırlanır.</pre>
          <button type="button" class="btn btn--sm btn--block" id="copyRec" style="margin-top:10px" disabled>Tutanağı kopyala</button>
        </div>
        <div class="panel">
          <h2 class="panel-title">Şeffaf çekiliş için</h2>
          <ul class="prose" style="margin:0;padding-left:1.1em;font-size:var(--fs-sm);display:grid;gap:6px">
            <li>Katılım kurallarını çekilişten önce duyur.</li>
            <li>Çekilişi ekranı kaydederek ya da canlı yayında yap.</li>
            <li>Kazananın yanıt vermeme ihtimaline karşı yedek seç.</li>
            <li>Tutanağı paylaş: tarih, katılımcı sayısı, kazananlar.</li>
          </ul>
        </div>`,
  prose: `
          <h2>Online kura çekme nasıl yapılır?</h2>
          <p>Katılımcıların adlarını sol kutuya her satıra bir isim gelecek şekilde yaz ya da yapıştır. Excel sütunu, WhatsApp grubundan kopyalanan liste ya da virgülle ayrılmış tek satır da olur. Başlarındaki "1." ya da "-" gibi numaralar otomatik temizlenir. Kaç kazanan ve kaç yedek istediğini yaz, <b>Kura çek</b> düğmesine bas. İsimler bir çekiliş davulu gibi döner ve kazananlar sırayla açıklanır. Aynı kişi iki kez kazanamaz; yedekler de kazananlardan ayrı seçilir.</p>
          <p>Seçim, tarayıcının kriptografik rastgele sayı üreteciyle yapılır. Listedeki her ismin şansı eşittir; listenin sırası, ismin uzunluğu ya da kaçıncı çekiliş olduğu sonucu etkilemez. Aynı kişiyi yanlışlıkla iki kez yazdıysan <b>Tekrar eden isimleri bir kez say</b> seçeneği bunu düzeltir.</p>

          <h2>Takım oluşturma</h2>
          <p><b>Takım oluştur</b> sekmesi listeyi rastgele karıştırıp dengeli gruplara böler. İki seçenek var: takım sayısını belirlersin (örneğin 23 öğrenciyi 4 gruba) ya da her takımda kaç kişi olacağını (örneğin 5'er kişilik halı saha takımları). Takım büyüklükleri arasındaki fark en fazla bir kişi olur. Sınıfta grup çalışması, ofiste proje ekibi, turnuvada eşleşme için idealdir.</p>

          <h2>Instagram çekilişi nasıl yapılır?</h2>
          <p>Instagram yorumlarından çekiliş yapmak için gönderiyi bilgisayarda aç, yorumların hepsini yükle, yorum alanını seçip kopyala ve <b>Instagram çekilişi</b> sekmesindeki kutuya yapıştır. Araç bu karışık metinden kullanıcı adlarını ve yorumları ayıklar. Ardından katılım şartlarını uygular:</p>
          <ul>
            <li><b>En az etiket:</b> "2 arkadaşını etiketle" şartı için 2 yaz. Kendi kendini etiketlemek sayılmaz.</li>
            <li><b>Yorumda geçen kelime:</b> Belirli bir kelimeyi yazma şartı varsa (örneğin "katıldım").</li>
            <li><b>Hariç tutulacak hesaplar:</b> Kendi hesabın, iş ortakların ya da çalışanlar.</li>
            <li><b>Her kullanıcıya tek hak:</b> Açıkken 20 yorum yapan kişiyle bir yorum yapan kişinin şansı eşittir. Kapatırsan her uygun yorum ayrı bir hak sayılır.</li>
          </ul>
          <p>Ekranda kaç yorum, kaç farklı kullanıcı ve kaç uygun katılımcı bulunduğu görünür. Takip şartını araç kontrol edemez. Instagram bu bilgiyi dışarıya vermez, bu yüzden kazananın takip edip etmediğine elle bak. Yorumlar hiçbir sunucuya gönderilmez, bütün işlem tarayıcında yapılır.</p>

          <h2>Çekiliş tutanağı</h2>
          <p>Her kuradan sonra sağdaki <b>Çekiliş tutanağı</b> güncellenir: çekiliş tarihi ve saati, katılımcı sayısı, kazananlar ve yedekler. Bu metni kopyalayıp hikâyende ya da gönderinin altında paylaşarak çekilişin şeffaf yapıldığını gösterebilirsin. Daha görsel bir çekiliş istersen isimleri <a href="/cark-cevir/">çark çevir</a> aracına koyup canlı yayında çevirebilirsin. Çekilişe kalan süreyi duyurmak için <a href="/geri-sayim/">geri sayım</a> linki paylaşabilirsin.</p>
          <h2>Kaç yedek seçmeliyim?</h2>
          <p>Instagram ve YouTube çekilişlerinde kazananların bir kısmı mesajlara geç bakar ya da hiç dönmez. Bu yüzden her kazanan için en az bir yedek seçmek iyi bir alışkanlıktır. Kurallarına "kazanan 48 saat içinde yanıt vermezse sıradaki yedeğe geçilir" gibi bir cümle ekle. Yedekler sırayla numaralanır; ilk kazanan yanıt vermezse 1. yedekle iletişime geç. Böylece çekilişi yeniden yapman gerekmez ve süreç herkes için şeffaf kalır.</p>
          <h2>Okulda ve ofiste kura</h2>
          <p>Hediyeleşme etkinliğinde kimin kime hediye alacağını, nöbet listesinde sırayı ya da turnuva eşleşmelerini belirlemek için de kura çekebilirsin. Takım oluştur sekmesiyle 30 kişilik bir sınıfı saniyeler içinde altı gruba bölersin. Sonucu kopyalayıp WhatsApp grubuna yapıştır, tutanakla birlikte paylaş.</p>`,
  faq: [
    ["Kura çekme sonucu adil mi?", "Evet, seçim tarayıcının kriptografik rastgele sayı üreteciyle yapılır; her ismin şansı eşittir. Listenin sırası sonucu etkilemez."],
    ["Birden fazla kazanan seçebilir miyim?", "Evet, kazanan sayısını gir; aynı isim tekrar seçilmez. İstersen kazananlardan ayrı yedek isimler de seçebilirsin."],
    ["Takımlara ayırma yapılabilir mi?", "Evet, isim listesini istediğin sayıda rastgele ve dengeli gruba bölebilirsin. Takım sayısını ya da takım başına kişi sayısını seçebilirsin."],
    ["Instagram yorumlarından çekiliş yapabilir miyim?", "Evet. Yorumları kopyalayıp yapıştır; araç kullanıcı adlarını ayıklar, etiket sayısı ve anahtar kelime şartını uygular, istersen her kullanıcıya tek hak verir."]
  ]
};
