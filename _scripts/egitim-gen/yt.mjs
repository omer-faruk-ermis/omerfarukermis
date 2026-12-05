import * as L from "./lib.mjs";

const P = "/egitim/youtube-kanal-buyutme/";
const COURSE = "YouTube Kanal Büyütme Programı";
const n = (t, l) => `<span class="sec-num">▶ ${t} · ${l}</span>`;

const tiers = [
  { key: "kayit", name: "Kayıt", for: "Kendi hızında ilerlemek isteyenler", price: 3900, was: 4900,
    feats: ["35 kayıtlı ders (8 sa 50 dk)", "Fikir havuzu, senaryo ve kapak şablonları", "12 ay erişim, güncellemeler dahil", "Dönem topluluğuna erişim", "14 gün koşulsuz iade"] },
  { key: "canli", name: "Canlı dönem", for: "Ödev ve geri bildirimle, grupla ilerlemek isteyenler", price: 7400, was: 9900, featured: true, flag: "En çok önerdiğim",
    feats: ["Kayıt paketindeki her şey", "+6 canlı ders (Çarşamba 20:30)", "+Her ödeve kişisel geri bildirim", "+Kanalına özel kapak ve başlık incelemesi", "En fazla 20 kişilik grup", "Dijital katılım belgesi"] },
  { key: "birebir", name: "Birebir eşlik", for: "Kanalını benimle birlikte kurmak isteyenler", price: 15900, was: 19900,
    feats: ["Canlı dönemdeki her şey", "+3 adet 60 dakikalık birebir görüşme", "+İlk 3 videonun senaryo ve kurgu incelemesi", "+6 hafta boyunca WhatsApp'tan yazılı destek", "+Program bitiminden 30 gün sonra kontrol görüşmesi"] },
];

const mods = [
  { id: "M0", title: "Kanal teşhisi", sub: "Nereden başladığını ölç", out: "Kanal teşhis raporu: 5 metrik, 3 güçlü video, 3 zayıf nokta.",
    lessons: [["YouTube Studio'da bakılacak 5 metrik", 12], ["Kanalının en iyi ve en kötü 3 videosu", 11], ["Niş ve izleyici tarifi: tek cümle testi", 12]] },
  { id: "M1", title: "Fikir bulma", sub: "Ne çekeceğini veriye bakarak seç", out: "En az 40 fikirlik, puanlanmış fikir havuzu.",
    lessons: [["Ortalamanın üstüne çıkan videoları bulmak (outlier)", 16], ["Arama trafiği ile öneri trafiği farkı", 12], ["Rakip değil komşu kanal analizi", 14], ["Yapay zekâyla fikir genişletme ve eleme", 15], ["Fikir havuzu tablosu ve puanlama", 13]] },
  { id: "M2", title: "Başlık ve kapak", sub: "Tıklanmayan video izlenmez", out: "Kendi kapak şablonun ve 3 videoluk başlık-kapak çifti.",
    lessons: [["Başlık ve kapak tek bir vaattir", 14], ["Merak boşluğu: yalan söylemeden", 13], ["3 saniyede okunan kapak: yazı, yüz, kontrast", 16], ["Kapak şablonu kurmak (Photopea / Canva)", 15], ["Yapay zekâ görselleriyle kapak ve sınırları", 13], ["YouTube'da başlık ve kapak testi", 14]] },
  { id: "M3", title: "İzleyiciyi tutan senaryo", sub: "Retention'ı kurguda değil, yazarken kazan", out: "İlk videonun senaryosu, geri bildirimle düzeltilmiş hâliyle.",
    lessons: [["İlk 30 saniye: kanca, vaat, kanıt", 18], ["Vaat-ödeme yapısı ve bölüm geçişleri", 17], ["Tempo kırıcılar: ne zaman, ne sıklıkla", 15], ["Tek çekimde doğal konuşmak", 16], ["Retention grafiğini okumak ve düzeltmek", 18], ["Senaryo şablonu ve kontrol listesi", 16]] },
  { id: "M4", title: "Shorts sistemi", sub: "Bir uzun video, beş kısa video", out: "Uzun videolarından çıkarılmış 12 shorts'luk ilk paket.",
    lessons: [["Uzun videodan shorts anı seçmek", 16], ["İlk 2 saniye ve döngü (loop)", 15], ["9:16 güvenli alan ve okunur altyazı", 14], ["Shorts, Reels ve TikTok farkları", 14], ["Haftalık shorts ritmi", 16]] },
  { id: "M5", title: "Yapay zekâyla kurgu ve seslendirme", sub: "Kurgu masasında geçen saati azalt", out: "Kurgu süreni ölçtüğün ve kısalttığın kendi iş akışın.",
    lessons: [["Transkriptten kesim listesi çıkarmak", 20], ["Sessizlik ve tekrar temizliği", 16], ["Yapay zekâ seslendirmesi: ne zaman evet, ne zaman hayır", 18], ["Otomatik altyazı ve kelime kelime vurgu", 18], ["Müzik, efekt ve ses seviyesi", 16], ["Tekrar eden grafikler için şablon (Remotion'a giriş)", 22]] },
  { id: "M6", title: "Otomatik paylaşım ve analiz", sub: "Yükle, zamanla, ölç, tekrarla", out: "Zamanlanmış 2 haftalık yayın takvimi ve analiz rutini.",
    lessons: [["YouTube Studio, Meta ve TikTok'ta zamanlama", 14], ["Bir videoyu üç platforma uyarlamak", 14], ["Haftalık 20 dakikalık analiz rutini", 14], ["90 günlük plan ve bırakmama sistemi", 13]] },
];

const faq = [
  ["İlk dönem ne zaman başlıyor?","İlk dönemin hedefi Ocak 2027. Kesin tarih ön kayıt yapanlarla birlikte belirlenir ve en az 2 hafta önce duyurulur."],
  ["Hiç kanalım yok, katılabilir miyim?", "Evet. İlk haftanın ödevi zaten kanalı doğru kurmak: isim, niş ve ilk 3 video fikri. Sıfırdan başlayan biri için en büyük avantaj, ilk videodan itibaren doğru alışkanlıkla başlaması."],
  ["Programın sonunda kaç abone olacağım?", "Bunu kimse dürüstçe söyleyemez. Söz verdiğim şey süreç: 6 hafta sonunda en az 3 yayınlanmış video, 12 shorts ve 90 günlük bir fikir havuzu. İzlenmeyi bu düzenin tekrarı getirir."],
  ["Yüzümü göstermek zorunda mıyım?", "Hayır. Yüzsüz anlatım, ekran kaydı, ses ve görsel gibi formatları da ele alıyoruz. Yalnız şunu bil: yapay zekâyla seri üretilmiş, özgünlüğü olmayan içerik YouTube'un tekrarlayan içerik kurallarına takılabiliyor. Programda bu sınırı açıkça konuşuyoruz."],
  ["Pahalı bir program ya da ekipman almam gerekir mi?", "Hayır. Telefon ve ücretsiz araçlarla (DaVinci Resolve ya da CapCut ücretsiz sürümü, Photopea, Canva ücretsiz plan) programın tamamı yapılabiliyor. Ücretli bir araç gösterdiğimde ücretsiz alternatifini de veriyorum."],
  ["Canlı derse katılamazsam ne olur?", "Kayıt aynı gece gruba yüklenir. Sorunu önceden yazarsan canlı derste cevaplarım, sen kayıttan izlersin."],
  ["Haftada ne kadar zaman ayırmam gerekir?", "Ortalama 4-6 saat: yaklaşık 1,5 saat kayıt dersi, 2 saat canlı ders, kalanı ödev. Ödevler zaten kanalına yükleyeceğin işler olduğu için ayrı bir yük değil."],
  ["İade nasıl işliyor?", "Ödemeden sonraki 14 gün içinde WhatsApp'tan ya da e-postayla yazman yeterli. Sebep sormam; ücretin tamamı en geç 7 iş günü içinde ödeme yaptığın yönteme iade edilir."],
  ["Ödemeyi nasıl yapıyorum, fatura kesiliyor mu?", "Kişisel ya da şirket adına fatura kesilir. Ödeme havale/EFT ya da kredi kartıyla yapılır; kartta taksit seçeneği ön kayıt görüşmesinde netleşir. Ödeme sayfası yerine bu yolu seçtim, çünkü programın sana uygun olup olmadığını önce konuşmak istiyorum."],
];

const cur = L.curriculum({ mods, num: n("02:15", "Müfredat"), sub: "Her modül bir çıktıyla biter ve o çıktı senin kanalında yayına girer. Dersler 11-22 dakikalık parçalar.", live: "6 canlı ders (canlı dönemde)" });

const visual = `<figure class="ytv" aria-label="Örnek video oynatıcı: bölümlere ayrılmış ilerleme çubuğu ve izleyici tutma eğrisi">
  <div class="ytv-screen">
    <div class="ytv-thumb" aria-hidden="true">
      <span class="t1">1 MİLYON</span>
      <span class="t2">vs <b>50</b></span>
      <span class="t3">aynı kanal. fark ne?</span>
      <span class="ytv-play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#fff"/></svg></span>
      <span class="ytv-time">9:48</span>
    </div>
  </div>
  <div class="ytv-bar" aria-hidden="true"><i class="ytv-played"></i><b class="ytv-head"></b><span style="left:5%"></span><span style="left:22%"></span><span style="left:48%"></span><span style="left:78%"></span></div>
  <div class="ytv-ch" aria-hidden="true"><span><em>0:00</em> Kanca</span><span><em>0:30</em> Vaat</span><span class="hide-sm"><em>2:10</em> Kanıt</span><span class="hide-sm"><em>4:40</em> Uygulama</span><span><em>7:40</em> Ödeme</span></div>
  <div class="ytv-ret">
    <div class="ytv-ret-h"><span>İzleyici tutma</span><span>örnek eğri</span></div>
    <svg viewBox="0 0 400 110" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="rg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ff5a4e" stop-opacity=".35"/><stop offset="1" stop-color="#ff5a4e" stop-opacity="0"/></linearGradient></defs>
      <path d="M0 8 C14 10 22 30 40 36 S90 42 120 46 S180 52 200 50 S214 44 228 48 S300 58 330 62 S380 70 400 74 V110 H0Z" fill="url(#rg)"/>
      <path class="ytv-line" d="M0 8 C14 10 22 30 40 36 S90 42 120 46 S180 52 200 50 S214 44 228 48 S300 58 330 62 S380 70 400 74" fill="none" stroke="#ff5a4e" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
      <line x1="40" x2="40" y1="0" y2="110" stroke="#f4f1ea" stroke-opacity=".25" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"/>
      <line x1="214" x2="214" y1="0" y2="110" stroke="#f4f1ea" stroke-opacity=".25" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"/>
    </svg>
    <div class="ytv-ann"><span style="left:10%">ilk 30 sn: en büyük kopuş</span><span style="left:53.5%">bölüm geçişi: geri dönüş</span></div>
  </div>
</figure>`;

const style = `
.yt-scroll { position: fixed; top: var(--header-h); left: 0; right: 0; height: 3px; z-index: 49; background: var(--pg); transform-origin: 0 50%; transform: scaleX(0); animation: ytgrow linear both; animation-duration: auto; animation-timeline: scroll(root); pointer-events: none; }
@keyframes ytgrow { to { transform: scaleX(1); } }
@supports not (animation-timeline: scroll()) { .yt-scroll { display: none; } }
.ytv { margin: 0; border-radius: 22px; background: #0e0f12; border: 1px solid rgba(244,241,234,.1); padding: 14px; color: #f4f1ea; box-shadow: 0 50px 90px -50px rgba(255,90,78,.55); }
.ytv-screen { aspect-ratio: 16 / 9; border-radius: 12px; overflow: hidden; position: relative; }
.ytv-thumb { position: absolute; inset: 0; background: linear-gradient(115deg, #1b1d23 0 58%, #ff5a4e 58% 100%); padding: 6% 7%; display: grid; align-content: center; gap: 2px; }
.ytv-thumb::after { content: ""; position: absolute; inset: 0; background: radial-gradient(80% 60% at 20% 30%, rgba(255,255,255,.06), transparent 60%); }
.ytv-thumb .t1 { font: 700 clamp(1.7rem, 1rem + 3vw, 3.1rem)/.9 var(--f-display); letter-spacing: -0.04em; }
.ytv-thumb .t2 { font: 700 clamp(1.3rem, .9rem + 2vw, 2.3rem)/1 var(--f-display); letter-spacing: -0.03em; color: #c9c5bc; }
.ytv-thumb .t2 b { color: #15171c; background: #f4f1ea; padding: 0 .2em; border-radius: 4px; margin-left: .1em; }
.ytv-thumb .t3 { margin-top: 10px; font: 500 clamp(10px, .6rem + .3vw, 12px)/1 var(--f-mono); letter-spacing: .1em; text-transform: uppercase; color: #8a9099; }
.ytv-play { position: absolute; right: 12%; top: 50%; transform: translateY(-50%); width: 22%; aspect-ratio: 1.4; border-radius: 22%; background: #15171c; display: grid; place-items: center; box-shadow: 0 20px 40px -10px rgba(0,0,0,.5); z-index: 1; }
.ytv-play svg { width: 42%; }
.ytv-time { position: absolute; right: 8px; bottom: 8px; font: 600 11px/1 var(--f-mono); background: rgba(0,0,0,.8); padding: 4px 6px; border-radius: 4px; z-index: 1; }
.ytv-bar { position: relative; height: 5px; margin: 16px 2px 0; background: rgba(244,241,234,.18); border-radius: 3px; }
.ytv-bar .ytv-played { position: absolute; inset: 0 auto 0 0; width: 64%; background: #ff5a4e; border-radius: 3px; animation: ytplay 7s var(--ease) infinite; }
.ytv-bar .ytv-head { position: absolute; top: 50%; left: 64%; width: 13px; height: 13px; margin: -6.5px 0 0 -6.5px; border-radius: 50%; background: #ff5a4e; animation: ythead 7s var(--ease) infinite; }
.ytv-bar span { position: absolute; top: 0; bottom: 0; width: 3px; background: #0e0f12; }
@keyframes ytplay { 0% { width: 0; } 70%, 100% { width: 64%; } }
@keyframes ythead { 0% { left: 0; } 70%, 100% { left: 64%; } }
.ytv-ch { display: flex; justify-content: space-between; gap: 8px; margin: 10px 2px 0; font: 500 11px/1.3 var(--f-mono); color: #c9c5bc; }
.ytv-ch em { font-style: normal; color: #8a9099; margin-right: 3px; }
@media (max-width: 520px) { .ytv-ch .hide-sm { display: none; } }
.ytv-ret { margin-top: 16px; padding: 12px 12px 6px; border-radius: 12px; background: #15171c; border: 1px solid rgba(244,241,234,.07); }
.ytv-ret-h { display: flex; justify-content: space-between; font: 500 10.5px/1 var(--f-mono); text-transform: uppercase; letter-spacing: .08em; color: #8a9099; margin-bottom: 8px; }
.ytv-ret svg { width: 100%; height: 92px; }
.ytv-line { stroke-dasharray: 600; stroke-dashoffset: 600; animation: ytdraw 2.4s .3s var(--ease) forwards; }
@keyframes ytdraw { to { stroke-dashoffset: 0; } }
.ytv-ann { position: relative; height: 30px; font: 500 10.5px/1.25 var(--f-mono); color: #c9c5bc; }
.ytv-ann span { position: absolute; top: 4px; max-width: 46%; }
.metric-table td:first-child { white-space: nowrap; color: var(--text); font-weight: 600; }
@media (prefers-reduced-motion: reduce) { .ytv-line { stroke-dashoffset: 0; } }
`;

const shift = L.shiftSection({ num: n("00:48", "Sorun"), title: "Tanıdık geldi mi?", sub: "Çoğu kanal içerik kötü olduğu için değil, arkasında bir düzen olmadığı için duruyor. Program bu altı noktayı tek tek ele alıyor.", then: "6 hafta sonra",
  rows: [
    ["Ne çekeceğine her hafta sıfırdan karar veriyorsun.", "90 günlük, puanlanmış bir fikir havuzun var."],
    ["Başlığı video bittikten sonra, iki dakikada yazıyorsun.", "Başlık ve kapağı çekimden önce yazıp test ediyorsun."],
    ["İzleyici ilk 30 saniyede gidiyor, nedenini bilmiyorsun.", "Retention grafiğinde kopma noktasını bulup senaryoda düzeltiyorsun."],
    ["Shorts'u ayrı bir iş sanıp hiç yapmıyorsun.", "Her uzun videodan 4-5 shorts çıkaran bir rutinin var."],
    ["Kurgu tek bir videonun iki gününü yiyor.", "Transkriptten kesim listesi ve otomatik altyazıyla kurgu süreni ölçüp kısaltıyorsun."],
    ["Videoyu yükleyip unutuyorsun.", "Zamanlanmış paylaşım ve haftalık 20 dakikalık analiz rutini."],
  ] });

const fit = L.fitSection({ num: n("01:30", "Kimin için"),
  yes: ["Kanalın var ama düzenli üretemiyorsun ya da izlenmelerin bir yerde takıldı.", "Sıfırdan başlayacaksın ve ilk ayları deneme-yanılmayla harcamak istemiyorsun.", "İşini (dükkân, hizmet, uzmanlık) YouTube ile anlatmak istiyorsun.", "Haftada en az 4-5 saat ayırabilirsin.", "Kurguda ve seslendirmede yapay zekâ kullanmayı merak ediyorsun ama nereden başlayacağını bilmiyorsun."],
  no: ["“30 günde 100 bin abone” gibi bir garanti arıyorsan. Böyle bir garanti veren yanlış söylüyor.", "Başkasının videosunu yeniden yükleyen ya da telif ihlaline dayanan bir kanal kuracaksan.", "Haftada bir saat bile ayıramayacaksan. Ödev yapılmadan bu program işe yaramaz.", "Sadece kamera ve ışık önerisi istiyorsan. Bunları ücretsiz videolarımda anlatıyorum."] });

const build = L.buildSection({ num: n("01:58", "Çıktılar"), title: "6 hafta sonunda elinde ne olacak?", sub: "Ders izlemek değil, kanalında yayında olan işler.",
  text: `<p>Programın her modülü senin kanalında uygulanan bir ödevle biter. Altıncı haftanın sonunda bir sertifikadan çok daha somut bir şeyin olur: yayında videolar, bir fikir havuzu ve her hafta tekrar edebileceğin bir üretim takvimi.</p><p>Kanalın yoksa ilk hafta birlikte açıyoruz. Varsa önce teşhis koyuyoruz, sonra en çok kazandıracak noktadan başlıyoruz. Bazı kanalda sorun kapak, bazısında ilk 30 saniye, bazısında sadece düzensizlik.</p>`,
  file: "kanal-sistemi/ · teslim listesi",
  items: [["Kanal teşhis raporu", "5 metrik, 3 güçlü video, 3 zayıf nokta"], ["90 günlük fikir havuzu", "En az 40 fikir, tabloda puanlanmış"], ["Başlık ve kapak şablonu", "Kendi stilinde, tekrar kullanılabilir"], ["3 yayınlanmış uzun video", "Senaryo şablonuyla, geri bildirim alarak"], ["12 shorts", "Uzun videolardan çıkarılmış, altyazılı"], ["Haftalık üretim takvimi", "Çekim, kurgu, paylaşım günleri belli"], ["Otomatik paylaşım düzeni", "YouTube, Instagram ve TikTok'a zamanlanmış"]] });

const week = L.weekSection({ num: n("03:30", "Format"), sub: "6 hafta boyunca her hafta aynı ritim. İşin yanında yürütülebilecek şekilde tasarlandı.",
  days: [["Pazartesi", "Kayıt dersleri açılır", "Haftanın modülü 11-22 dakikalık parçalar hâlinde. İstediğin saatte izlersin."], ["Çarşamba 20:30", "Canlı ders", "90-120 dakika. Ekranı paylaşıp katılımcıların kanalları üzerinden çalışıyoruz. Kayıt aynı gece yüklenir."], ["Cumartesi", "Ödev teslimi", "Başlık, kapak, senaryo ya da shorts: o haftanın çıktısını gruba yüklersin."], ["Pazar", "Geri bildirim", "Her ödeve yazılı ya da sesli, somut geri bildirim. “Güzel olmuş” türü genel yorum yok."]],
  incl: [["Canlı dersler", "6 hafta, haftada 1 canlı ders (Google Meet). Kaçırırsan kaydını izlersin."], ["Kayıtlar", "Tüm ders kayıtlarına en az 12 ay erişim, güncellemeler dahil."], ["Topluluk", "Dönem grubu: soru sor, birbirinin kapağına ve başlığına yorum yap."], ["Ödevler", "Her modülün sonunda kendi kanalında uygulanan bir çıktı."], ["Şablonlar", "Fikir havuzu tablosu, senaryo şablonu, kapak şablonu, analiz kontrol listesi."], ["Belge", "Dijital katılım belgesi. Resmî ya da akredite değildir; asıl belge kanalındaki videolar."]] });

const inst = L.instructor({ num: n("05:02", "Eğitmen"),
  lead: "YouTube'u kitaptan değil, kendi hesabımda öğrendim. 2012'deki ilk denemelerimden bu yana tutan videoyu da, kimsenin açmadığı videoyu da gördüm. Programdaki her kural bu iniş çıkışlardan geliyor.",
  body: "<p>Bugün videolarımı tek çekimde çekiyorum ve kurgunun tekrar eden kısımlarını yapay zekâ ajanlarına yaptırıyorum: transkript, kesim, altyazı, shorts ve paylaşım. Programda bu düzeni sana olduğu gibi gösteriyorum; neyin işe yaradığını da, neyin vakit kaybı olduğunu da.</p>" });

const prose = L.proseSection({ num: n("07:12", "Rehber"), title: "YouTube kanalı nasıl büyütülür? Kısa rehber", html: `
      <p>YouTube'da büyümenin tek bir sırrı yok ama tekrar eden bir düzeni var. Algoritma bir videoyu iki soruya bakarak dağıtır: insanlar onu gördüğünde tıklıyor mu, tıkladıktan sonra izlemeye devam ediyor mu? Bu programın tamamı, bu iki soruya cevap veren işleri sistemli hâle getirmek üzerine kurulu. Kendi başına denemek istersen aşağıdaki beş adım iyi bir başlangıç.</p>
      <h3>1. Fikri veriye bakarak seç</h3>
      <p>Kendi kanalının ortalama izlenmesini bul. Sonra benzer büyüklükteki kanallarda bu ortalamanın 3-5 katına çıkmış videoları ara. Bu “outlier” videolar, izleyicinin o konuya talep gösterdiğini söyler. Amaç konuyu kopyalamak değil, aynı merakı kendi bakışınla cevaplamak.</p>
      <h3>2. Başlığı çekimden önce yaz</h3>
      <p>Başlık ve kapak videonun vaadidir. Vaadi tek cümleyle yazamıyorsan video henüz hazır değildir. Kapakta 3-4 kelimeyi geçme ve telefonda küçük boyutta okunup okunmadığını kontrol et.</p>
      <h3>3. İlk 30 saniyeyi ayrı yaz</h3>
      <p>Retention grafiğindeki en büyük düşüş genelde ilk 30 saniyededir. Bu bölümde başlıktaki vaadi tekrar et, neden seni dinlemeleri gerektiğini göster ve uzun bir girişe girmeden konuya başla.</p>
      <h3>4. Her uzun videodan shorts çıkar</h3>
      <p>Shorts yeni izleyiciyi kanala getirir, uzun video onları tutar. Uzun videodaki kendi başına anlamlı 30-50 saniyelik anları dikeye çevirmek, sıfırdan shorts düşünmekten çok daha hızlıdır.</p>
      <h3>5. Tekrar eden işi yapay zekâya ver, kararı verme</h3>
      <p>Transkript çıkarmak, sessizlik kesmek, altyazı yazmak ve paylaşım metni hazırlamak yapay zekânın iyi yaptığı işler. Hangi fikrin çekileceği, hangi anın kesileceği ve videonun ne vaat ettiği ise senin kararın. Bu ayrımı yapan kanallar hem hızlı hem özgün kalıyor.</p>
      <h3>Hangi metriğe ne zaman bakmalı?</h3>
      <table class="metric-table">
        <tr><th>Metrik</th><th>Ne söyler</th><th>Düşükse</th></tr>
        <tr><td>Gösterim tıklama oranı</td><td>Başlık ve kapağın vaadi ilgi çekiyor mu</td><td>Kapağı sadeleştir, vaadi netleştir</td></tr>
        <tr><td>İlk 30 sn tutma</td><td>Tıklayan kişi aradığını buldu mu</td><td>Girişi kısalt, vaadi hemen tekrar et</td></tr>
        <tr><td>Ortalama izlenme süresi</td><td>Video vaadini tutuyor mu</td><td>Kopma noktasındaki bölümü yeniden kurgula</td></tr>
        <tr><td>Geri dönen izleyici</td><td>Kanalın bir alışkanlığa dönüşüyor mu</td><td>Seri ve düzenli yayın gününe geç</td></tr>
      </table>
      <p>Bu adımları tek başına uygulamak istersen <a href="https://www.youtube.com/@ermisfaruk" target="_blank" rel="noopener">YouTube kanalımdaki</a> ücretsiz videolar iyi bir başlangıç. Kurgu ve paylaşımı tamamen bir sisteme bağlamak istiyorsan <a href="/egitim/ai-icerik-otomasyonu/">AI içerik otomasyonu programına</a>, yapay zekâ araçlarını genel olarak öğrenmek istiyorsan <a href="/egitim/yapay-zeka-egitimi/">yapay zekâ eğitimine</a> bak.</p>` });

const crumbs = [["Ana sayfa", "/"], ["Eğitimler", "/egitim/"], ["YouTube Kanal Büyütme", P]];
const desc = "YouTube kanal büyütme eğitimi: fikir bulma, başlık ve kapak, izlenme süresi, shorts ve yapay zekâyla kurgu. 6 hafta, canlı ders, 14 gün iade garantisi.";
const html = L.head({
  title: "YouTube Kanal Büyütme Eğitimi — 6 Haftalık Program", desc, path: P,
  og: { slug: "egitim-youtube", title: "YouTube Kanal Büyütme Programı — Ömer Faruk Ermiş", desc: "15 yıllık içerik tecrübesiyle: fikir, başlık-kapak, retention, shorts sistemi ve AI ile kurgu. 6 hafta, kayıt ya da canlı dönem." },
  jsonld: [L.courseLd({ name: COURSE, desc, path: P, teaches: ["YouTube video fikri bulma", "Başlık ve kapak tasarımı", "İzleyici tutma (retention) odaklı senaryo", "YouTube Shorts sistemi", "Yapay zekâ ile kurgu ve seslendirme", "Zamanlanmış paylaşım ve analiz"], level: "Beginner", prereq: "Akıllı telefon ve bilgisayar; haftada 4-6 saat.", weeks: 6, liveHours: 12, mins: cur.mins, tiers }), L.crumbsLd(crumbs), L.faqLd(faq)],
  style,
}) + `<div class="yt-scroll" aria-hidden="true"></div>
<main id="main" class="edu pg-yt">
${L.heroSection({ crumbs, eyebrow: "Program · 6 hafta · kayıt ya da canlı", kicker: "YouTube kanal büyütme eğitimi", h1: 'Kanalını şansa değil, <span class="hl">sisteme</span> bağla.',
  lead: "Aynı kanalda bir video yüz binleri bulur, bir başkası 50 izlenmede kalır. 15 yılda bu farkı yaratan şeyleri 6 haftalık bir programa döktüm: fikir bulma, başlık ve kapak, izleyiciyi tutan senaryo, shorts sistemi, yapay zekâyla kurgu-seslendirme ve otomatik paylaşım.",
  facts: [["Süre", "6 hafta"], ["Kayıt paketi", `${cur.lessons} ders · 3.900 TL`], ["Canlı dönem", "+6 canlı ders · 7.400 TL"], ["Çıktı", "3 video, 12 shorts"]],
  ctaMsg: `Merhaba Ömer, ${COURSE} için ön kayıt / bilgi almak istiyorum.`, mailSubj: `${COURSE} hakkında`, visual })}
${shift}
${fit}
${build}
${cur.html}
${week}
${inst}
${L.pricing({ course: COURSE, tiers, num: n("06:05", "Fiyat"), sub: "Üç paket de aynı müfredatı içerir. Fark, ne kadar geri bildirim ve eşlik istediğinde." })}
${L.guarantee()}
${L.prereg({ course: COURSE, tiers, levels: ["Kanalım yok", "Kanalım var, düzensizim", "Düzenli yayınlıyorum"], goalPh: "Ör. Haftada 1 video çıkarabilmek, shorts'a başlamak, işletmemi YouTube'da anlatmak...", num: n("06:40", "Ön kayıt") })}
${L.socialStrip("Programdaki yöntemleri önce kendi hesaplarımda deniyorum. Hangisinin tuttuğunu, hangisinin 50 izlenmede kaldığını oralarda açıkça görürsün. Karar vermeden önce birkaç videoma bak; anlatımım sana uymuyorsa bunu ücretsiz öğrenmiş olursun.", n("07:00", "Ücretsiz"))}
${prose}
${L.faqHtml(faq, "sss", "Sık sorulan sorular", n("08:30", "SSS"))}
${L.others("yt")}
</main>
${L.sticky({ name: "YouTube Kanal Büyütme", from: 3900, live: 7400, course: COURSE })}
` + L.foot();

L.write("egitim/youtube-kanal-buyutme/index.html", html);
