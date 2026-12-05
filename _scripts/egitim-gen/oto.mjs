import * as L from "./lib.mjs";

const P = "/egitim/ai-icerik-otomasyonu/";
const COURSE = "AI İçerik Üretim ve Otomasyon Sistemleri";
const n = (i, l) => `<span class="sec-num">${String(i).padStart(2, "0")} ⟶ ${l}</span>`;

const tiers = [
  { key: "kayit", name: "Kayıt", for: "Hattı kayıtlardan, kendi hızında kurmak isteyenler", price: 4400, was: 5900,
    feats: ["34 kayıtlı ders (8 sa 35 dk)", "Remotion şablonu ve örnek hat dosyaları", "Senaryo ve stil rehberi şablonları", "12 ay erişim, güncellemeler dahil", "Dönem topluluğuna erişim"] },
  { key: "canli", name: "Canlı dönem", for: "Haftalık hat incelemesiyle, grupla kurmak isteyenler", price: 9400, was: 12900, featured: true,
    feats: ["Kayıt paketindeki her şey", "+6 canlı ders (Pazartesi 20:30)", "+Haftalık hat incelemesi", "+Haftada bir “takıldım saati”", "En fazla 20 kişilik grup", "Dijital katılım belgesi"] },
  { key: "kurulum", name: "Kurulum dahil", for: "Ajanslar, markalar ve çok kanallı üreticiler", price: 27900, was: 34900,
    feats: ["Canlı dönemdeki her şey", "+Hattını senin içeriğin için birlikte kuruyoruz (4 oturum)", "+Senin stiline özel Remotion şablonu", "+30 gün WhatsApp'tan yazılı destek", "+Kurulumdan 30 gün sonra bakım oturumu"] },
];

const mods = [
  { id: "M0", title: "Sistem düşüncesi", sub: "Neyi otomatiğe bağlarsın, neyi asla", out: "Kendi hattının çizimi ve aylık maliyet tablosu.",
    lessons: [["Elle üretimin tavanı ve hat tasarımı", 14], ["Maliyet ve kalite hesabı", 12], ["Platform kuralları: özgün olmayan içerik ve telif", 14]] },
  { id: "M1", title: "Senaryo ajanı", sub: "Kaynaktan doğrulanmış senaryoya", out: "Haftalık senaryo üreten ve doğrulayan bir adım.",
    lessons: [["Kaynak toplama ve not çıkarma", 15], ["Kanca formülleri ve senaryo şablonu", 16], ["Stil rehberi dosyası: senin sesin", 14], ["Doğrulama ajanı: yanlış bilgiyi yakalamak", 15], ["Toplu senaryo üretimi ve eleme", 15]] },
  { id: "M2", title: "Ses", sub: "Seslendirme, temizlik, zamanlama", out: "Kelime zaman damgalı seslendirme dosyaları.",
    lessons: [["Seslendirme aracı seçimi", 14], ["Türkçe telaffuz ve vurgu düzeltme", 16], ["Ses temizliği ve seviye", 14], ["Kelime zamanlaması (Whisper)", 16]] },
  { id: "M3", title: "Görsel", sub: "Tutarlı stil, temiz haklar", out: "Stiline uygun görsel üreten adım.",
    lessons: [["Görsel prompt şablonu ve tutarlı stil", 15], ["Stok, arşiv ve kendi çekimin", 13], ["Telif ve kullanım hakları", 13], ["Toplu görsel üretimi", 14], ["Görsel kalite kontrolü", 15]] },
  { id: "M4", title: "Kurgu: Remotion", sub: "Videoyu kodla tarif et", out: "Tek komutla render alan video şablonun.",
    lessons: [["Remotion nedir: React ile video", 16], ["İlk kompozisyon ve şablon yapısı", 18], ["Karaoke altyazı ve aktif kelime vurgusu", 18], ["9:16 güvenli alan ve okunur yazı", 16], ["Müzik, efekt ve ses katmanları", 16], ["Toplu render", 18], ["Ekran görüntüsüyle kalite denetimi", 18]] },
  { id: "M5", title: "Çoklu kanal ve zamanlama", sub: "Bir içerik, beş platform", out: "İki haftalık, zamanlanmış çoklu kanal takvimi.",
    lessons: [["Platform başına format ve metin", 14], ["Başlık, açıklama ve etiket üretimi", 14], ["Takip tablosu: durum, tarih, platform", 14], ["Zamanlanmış paylaşım", 14], ["Hesap güvenliği ve spam sinyalleri", 14]] },
  { id: "M6", title: "Ajan orkestrasyonu", sub: "Hattı Claude Code ile yönet", out: "Uçtan uca çalışan, belgelenmiş içerik hattın.",
    lessons: [["Claude Code ile hattı tek yerden yönetmek", 18], ["Alt ajanlar ve skill dosyaları", 16], ["Hata, tekrar deneme ve log", 16], ["İnsan onayı noktaları", 14], ["Haftalık bakım rutini", 16]] },
];

const faq = [
  ["İlk dönem ne zaman başlıyor?","İlk dönemin hedefi Ocak 2027. Kesin tarih ön kayıt yapanlarla birlikte belirlenir ve en az 2 hafta önce duyurulur."],
  ["Ödemeyi nasıl yapıyorum, fatura kesiliyor mu?","Kişisel ya da şirket adına fatura kesilir. Ödeme havale/EFT ya da kredi kartıyla yapılır; kartta taksit seçeneği ön kayıt görüşmesinde netleşir."],
  ["Kod bilmem gerekiyor mu?", "Bilmen gerekmiyor ama korkmaman gerekiyor. Hattı Claude Code ile kuruyoruz; kodu ajan yazıyor, sen tarif ediyor ve kontrol ediyorsun. İlk hafta gerekli temeli veriyorum. Daha sağlam bir temel istersen önce Claude Code programını alabilirsin."],
  ["Bu hatla yüzsüz, otomatik bir kanal açıp para kazanabilir miyim?", "Bu programın vaadi bu değil. Platformlar özgün olmayan, seri üretilmiş içeriğe karşı giderek sıkılaşıyor. Hat; senin fikrini, sesini ve kontrolünü hızlandırmak için var. Özgünlük kurallarını programın ilk haftasında konuşuyoruz."],
  ["Araç maliyetleri ne kadar tutar?", "Kullanım hacmine göre değişir. Kasım 2026 itibarıyla tipik bir kurulum: Claude Pro aylık 20 dolar, seslendirme için ücretsiz katman ya da aylık 5-25 dolarlık bir plan, görsel üretimi için ücretsiz araçlar ya da aylık 20 dolar civarı bir abonelik. Yani aylık yaklaşık 20-65 dolar. Render kendi bilgisayarında alındığı için sunucu şart değil. Bu ücretler program fiyatına dahil değil; ilk modülde kendi hattının maliyet tablosunu çıkarıyorsun."],
  ["Remotion nedir, neden onu kullanıyoruz?", "Remotion, videoyu React ile kod olarak tarif etmeni sağlayan bir araç. Altyazı, başlık ve geçiş gibi tekrar eden işler her videoda aynı kalitede üretiliyor ve toplu render alınabiliyor. Belirli büyüklükteki şirketler için lisans koşulları var; programda bunu da anlatıyorum."],
  ["Hangi platformlara paylaşım yapılabiliyor?", "YouTube, Instagram, TikTok, Facebook ve X için format, metin ve zamanlama düzenini kuruyoruz. Önceliğimiz platformların kendi zamanlama araçları; hesap güvenliğini riske atan otomasyonlardan uzak duruyoruz."],
  ["Ajans olarak müşterilerim için kullanabilir miyim?", "Evet, kurduğun hat senin. Kurulum dahil paketinde hattı doğrudan ajansının iş akışına göre kurabiliriz."],
  ["Canlı derse katılamazsam ne olur?", "Kayıt aynı gece yüklenir. Hattının o haftaki adımını gönderirsen incelemeyi yine alırsın."],
  ["İade nasıl işliyor?", "Ödemeden sonraki 14 gün içinde WhatsApp'tan ya da e-postayla yazman yeterli. Sebep sormam; ücretin tamamı en geç 7 iş günü içinde ödeme yaptığın yönteme iade edilir."],
];

const cur = L.curriculum({ mods, num: n(4, "Müfredat"), sub: "Her modül hatta bir istasyon ekler. Altıncı haftanın sonunda istasyonlar birbirine bağlanır.", live: "6 canlı ders (canlı dönemde)" });

/* ---- boru hattı SVG (yatay + dikey) ---- */
const NODES = [["01", "Fikir", "kaynak + kanca"], ["02", "Senaryo", "senaryo ajanı"], ["03", "Ses", "TTS + zamanlama"], ["04", "Görsel", "prompt şablonu"], ["05", "Kurgu", "Remotion render"], ["06", "Paylaşım", "zamanlayıcı"]];
function node(x, y, w, h, [no, name, hint], i, hintBelow = true) {
  return `<g class="pn" style="--d:${i * 0.5}s"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/>
    <text class="pn-no" x="${x + 16}" y="${y + 24}">${no}</text><text class="pn-name" x="${x + 16}" y="${y + 55}">${name}</text>
    ${hintBelow ? `<text class="pn-hint" x="${x + w / 2}" y="${y + h + 26}" text-anchor="middle">${hint}</text>` : `<text class="pn-hint" x="${x + w - 16}" y="${y + 52}" text-anchor="end">${hint}</text>`}</g>`;
}
const dots = (id, dur) => [0, 1, 2].map((k) => `<circle r="5" class="pdot"><animateMotion dur="${dur}s" begin="${-k * dur / 3}s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion></circle>`).join("");
const W = 172, H = 82;
const hPos = [[100, 95], [320, 95], [540, 95], [540, 285], [320, 285], [100, 285]];
const svgH = `<svg class="pipe pipe-h" viewBox="0 0 640 420" role="img" aria-label="İçerik hattı: fikir, senaryo, ses, görsel, kurgu, insan onayı, paylaşım ve analizden yeni fikre dönüş">
  <path id="ph" class="pline" d="M100 95 H540 C632 95 632 285 540 285 H100"/>
  <path class="ploop" d="M30 285 C-8 285 -8 95 30 95"/>
  <text class="pn-hint" x="-20" y="190" transform="rotate(-90 -20 190)" text-anchor="middle">analiz → yeni fikir</text>
  ${dots("ph", 7.5)}
  ${hPos.map(([cx, cy], i) => node(cx - W / 2, cy - H / 2, W, H, NODES[i], i)).join("")}
  <g class="pgate"><rect x="196" y="271" width="28" height="28" rx="4" transform="rotate(45 210 285)"/><text x="210" y="290" text-anchor="middle">✓</text><text class="pn-hint pgate-l" x="210" y="230" text-anchor="middle">insan onayı</text></g>
  <g class="plog"><rect x="20" y="372" width="600" height="34" rx="9"/><text x="36" y="395">07:00 senaryo ✓ · 07:09 görsel ✓ · 07:21 render ✓ · <tspan class="pwait">onay bekliyor</tspan></text></g>
</svg>`;
const vW = 260, vH = 62, vx = 60;
const svgV = `<svg class="pipe pipe-v" viewBox="0 0 340 620" role="img" aria-label="İçerik hattı: fikir, senaryo, ses, görsel, kurgu, insan onayı, paylaşım ve analizden yeni fikre dönüş">
  <path id="pv" class="pline" d="M190 40 V 560"/>
  <path class="ploop" d="M58 552 C 14 552 14 48 58 48"/>
  <text class="pn-hint" x="6" y="300" transform="rotate(-90 6 300)" text-anchor="middle">analiz → yeni fikir</text>
  ${dots("pv", 6.5)}
  ${NODES.map((nd, i) => node(vx, 18 + i * 92 + (i === 5 ? 28 : 0), vW, vH, nd, i, false)).join("")}
  <g class="pgate"><rect x="176" y="466" width="28" height="28" rx="4" transform="rotate(45 190 480)"/><text x="190" y="485" text-anchor="middle">✓</text><text class="pn-hint" x="226" y="485">insan onayı</text></g>
</svg>`;
const visual = `<figure class="pipebox">${svgH}${svgV}<figcaption>Her adımın çıktısı bir dosya. Paylaşımdan önce son kararı insan verir.</figcaption></figure>`;

const style = `
@media (min-width: 961px) { .pg-oto .c-hero-grid { grid-template-columns: minmax(0, .88fr) minmax(0, 1.12fr); } .pg-oto .c-hero h1 { font-size: clamp(2.3rem, 1.2rem + 3.2vw, 4rem); } }
.pipebox { margin: 0; border-radius: 22px; background: #0f1116; border: 1px solid rgba(244,241,234,.1); padding: 18px 16px 14px; box-shadow: 0 50px 90px -50px rgba(255,181,71,.45); background-image: radial-gradient(rgba(244,241,234,.07) 1px, transparent 1px); background-size: 18px 18px; }
.pipebox figcaption { font: 500 11px/1.5 var(--f-mono); color: #8a9099; padding: 8px 4px 0; border-top: 1px dashed rgba(244,241,234,.12); margin-top: 6px; }
.pipe { width: 100%; height: auto; overflow: visible; }
.pipe-v { display: none; max-width: 360px; margin-inline: auto; }
@media (max-width: 560px) { .pipe-h { display: none; } .pipe-v { display: block; } }
.pline { fill: none; stroke: #ffb547; stroke-width: 2; stroke-dasharray: 6 7; opacity: .75; animation: pflow 1.2s linear infinite; }
.ploop { fill: none; stroke: #8a9099; stroke-width: 1.5; stroke-dasharray: 3 5; opacity: .7; }
@keyframes pflow { to { stroke-dashoffset: -26; } }
.pdot { fill: #ffb547; filter: drop-shadow(0 0 6px #ffb547); }
.pn rect { fill: #1c1f26; stroke: rgba(244,241,234,.16); stroke-width: 1.2; animation: pnglow 3s var(--d) infinite; }
@keyframes pnglow { 0%, 12% { stroke: #ffb547; } 30%, 100% { stroke: rgba(244,241,234,.16); } }
.pn-no { font: 600 13px var(--f-mono); fill: #ffb547; }
.pn-name { font: 700 25px var(--f-display); fill: #f4f1ea; letter-spacing: -0.02em; }
.pn-hint { font: 500 14px var(--f-mono); fill: #8a9099; }
.pgate rect { fill: #15171c; stroke: #9be564; stroke-width: 1.5; }
.pgate text:not(.pn-hint) { font: 700 14px var(--f-mono); fill: #9be564; }
.plog rect { fill: #15171c; stroke: rgba(244,241,234,.08); }
.plog text { font: 500 14px var(--f-mono); fill: #c9c5bc; }
.pwait { fill: #ffb547; }
.pgate-l { fill: #9be564 !important; }
.stations td:first-child { white-space: nowrap; font-weight: 600; color: var(--text); }
@media (prefers-reduced-motion: reduce) { .pline, .pn rect { animation: none; } .pdot { display: none; } }
`;

const shift = L.shiftSection({ num: n(1, "Sorun"), title: "İçerik üretimi bir noktada el emeğiyle büyümüyor.", sub: "Bir kanalda haftada üç video elle yönetilir. Üç kanalda haftada on beş video, sistem olmadan yönetilmez.", then: "6 hafta sonra",
  rows: [
    ["Her videoda senaryo, ses, görsel, kurgu ve paylaşımı elle yapıyorsun.", "Tekrar eden adımlar hatta; sen fikre ve son kontrole odaklanıyorsun."],
    ["Yapay zekâ araçlarını tek tek, kopyala-yapıştırla kullanıyorsun.", "Araçlar birbirine bağlı: bir adımın çıktısı diğerinin girdisi."],
    ["Altyazı ve tekrar eden grafikler için saatler harcıyorsun.", "Remotion şablonların altyazıyı, başlıkları ve geçişleri kodla üretiyor."],
    ["Birden fazla hesabı yönetmek takvim kâbusuna dönüşüyor.", "Tek bir takip tablosundan çoklu kanala zamanlanmış paylaşım."],
    ["Otomasyon kurunca kalite düşüyor, içerik birbirinin kopyası oluyor.", "Her hatta insan onayı ve kalite denetimi var; özgünlük kuralların yazılı."],
    ["Bir adım bozulunca bütün sistem duruyor.", "Hata, tekrar deneme ve log düzeniyle hangi adımın neden durduğunu görüyorsun."],
  ] });

const fit = L.fitSection({ num: n(2, "Kimin için"),
  yes: ["Düzenli içerik üretiyorsun (kendi kanalın, markan ya da müşterilerin için) ve üretim hızın tavan yaptı.", "Birden fazla kanal ya da hesap yönetiyorsun.", "Ajans ya da serbest çalışan olarak müşterilere içerik hizmeti veriyorsun.", "Terminal ve basit kod seni korkutmuyor; bilmiyorsan bile Claude Code'la çalışmaya hazırsın.", "Haftada 6-8 saat ayırabilirsin."],
  no: ["“Yüzsüz kanal aç, otomatik para kazan” vaadi arıyorsan. Özgün olmayan seri içerik platform kurallarına takılır.", `Henüz tek bir içerik bile üretmediysen. Önce <a href="/egitim/youtube-kanal-buyutme/">YouTube Kanal Büyütme</a> daha doğru başlangıç.`, "Başkasının içeriğini izinsiz kullanarak üretim yapmayı planlıyorsan.", "Araç maliyetleri (seslendirme, görsel, abonelik) için aylık bir bütçe ayıramıyorsan."] });

const build = L.buildSection({ num: n(3, "Çıktılar"), title: "Ne kuracağız?", sub: "Senin içeriğin için çalışan, uçtan uca bir hat.",
  text: `<p>Program boyunca tek bir hat kuruyoruz ve her hafta bir istasyonunu ekliyoruz. Başlangıç noktası bir fikir ya da kaynak; bitiş noktası planlanmış bir paylaşım. Aradaki her adım bir ajan ya da betik, her adımın çıktısı bir dosya. Böylece bir yer bozulduğunda neyin bozulduğunu görüyorsun.</p><p>Bu hat, kendi kanallarımda kullandığım düzenin sadeleştirilmiş ve belgelenmiş hâli. Kurgu tarafında Remotion kullanıyoruz: videoyu kodla tarif ediyorsun; altyazı, başlık ve geçişler her videoda aynı kalitede üretiliyor.</p>`,
  file: "icerik-hatti/ · teslim listesi",
  items: [["Senaryo ajanı", "Kaynak, kanca ve stil rehberi; doğrulama adımıyla"], ["Seslendirme adımı", "TTS, Türkçe telaffuz düzeltme, kelime zamanlaması"], ["Görsel adımı", "Tutarlı stil için prompt şablonları"], ["Remotion şablonu", "9:16 ve 16:9, karaoke altyazılı"], ["Toplu render ve kalite denetimi", "Ekran görüntüsüyle otomatik kontrol"], ["Çoklu kanal takip tablosu", "Durum, tarih, platform, metin"], ["Zamanlanmış paylaşım düzeni", "Her platform için ayrı metin ve saat"]] });

const week = L.weekSection({ num: n(5, "Format"), sub: "6 hafta, her hafta hatta bir istasyon. Hafta sonunda o istasyon çalışır hâlde olur.",
  days: [["Pazar", "Kayıt dersleri açılır", "Haftanın istasyonu 12-18 dakikalık parçalar hâlinde, örnek dosyalarıyla."], ["Pazartesi 20:30", "Canlı ders", "Hattı ekranda birlikte kuruyoruz; katılımcıların takıldığı yerleri canlı çözüyoruz."], ["Çarşamba 21:00", "Takıldım saati", "45 dakikalık açık oturum. Hata veren adımını paylaşır, birlikte bakarız."], ["Cumartesi", "Hat incelemesi", "İstasyonu çalışır hâlde gösterirsin; çıktıları ve log'u birlikte inceleriz."]],
  incl: [["Canlı dersler", "6 hafta, haftada 1 canlı ders + 1 takıldım saati (Google Meet)."], ["Kayıtlar", "Tüm kayıtlara en az 12 ay erişim. Araçlar değiştikçe dersler güncellenir."], ["Topluluk", "Dönem grubu: hat çizimlerini, şablonlarını ve hatalarını paylaş."], ["Gereksinim", "Windows ya da macOS bilgisayar, Claude'un ücretli bir planı ve araçlar için aylık bir bütçe."], ["Önkoşul", "Claude Code programını almış olmak gerekmez; ilk hafta gerekli temeli veriyorum."], ["Belge", "Dijital katılım belgesi. Resmî ya da akredite değildir; asıl belge çalışan hattın."]] });

const inst = L.instructor({ num: n(6, "Eğitmen"),
  lead: "Kendi kanallarım için senaryodan paylaşıma uzanan bir video hattı kurdum ve düzenli kullanıyorum. Uzun videolardan shorts çıkaran, altyazıyı kelime kelime yerleştiren, render alıp kontrol eden adımlar ajanlarla çalışıyor.",
  body: "<p>Bu hattı kurarken yaptığım hataları da biliyorum: kendinden emin şekilde yanlış bilgi yazan senaryo ajanı, Türkçe kelimeleri yanlış okuyan seslendirme, telefonda okunmayan altyazı, aynı saatlere yığılan paylaşımlar. Programda her birine karşı kurduğum kontrolü de gösteriyorum.</p>" });

const prose = L.proseSection({ num: n(10, "Rehber"), title: "İçerik otomasyonu: hattı kurmadan önce bilmen gereken 5 şey", html: `
      <p>İçerik otomasyonu, bir içeriğin fikirden paylaşıma kadar geçtiği adımları birbirine bağlamak demek. Amaç insanı çıkarmak değil; insanın zamanını tekrar eden işten alıp karar gerektiren işe vermek. Hattı kurmaya başlamadan önce şu beş kuralı yazılı hâle getirmeni öneririm.</p>
      <h3>1. Önce elle yap, sonra otomatiğe bağla</h3>
      <p>Bir adımı en az birkaç kez elle yapmadan otomatiğe bağlama. Elle yaparken neyin iyi bir sonuç olduğunu öğrenirsin; o bilgi daha sonra ajanın talimatı olur.</p>
      <h3>2. Her adımın çıktısı bir dosya olsun</h3>
      <p>Senaryo bir metin dosyası, ses bir ses dosyası ve zaman damgaları, kurgu bir video dosyası. Adımlar dosya üzerinden konuştuğunda bir adımı tek başına tekrar çalıştırabilir, bozulan yeri hemen bulursun.</p>
      <h3>3. İnsan onayı noktalarını baştan belirle</h3>
      <p>En az iki yerde dur: senaryo bittiğinde (bilgi doğru mu?) ve paylaşımdan önce (video gerçekten iyi mi?). Hızlı ama yanlış bir hat, yavaş bir hattan daha pahalıya patlar.</p>
      <h3>4. Özgünlük kuralını yaz</h3>
      <p>Platformlar seri üretilmiş, birbirine benzeyen içeriği giderek daha az dağıtıyor. Senin bakış açın, sesin ya da yorumun her içerikte bir yerde olmalı. Bu kuralı stil rehberine yaz ki ajan da uysun.</p>
      <h3>5. Maliyeti ölç</h3>
      <p>Seslendirme, görsel üretimi ve yapay zekâ çağrıları kullanım arttıkça faturaya yansır. Her istasyonun içerik başına maliyetini bir tabloda tut; hangi adımın ücretsiz alternatife geçebileceğini oradan görürsün.</p>
      <h3>Bir hattın istasyonları</h3>
      <table class="stations">
        <tr><th>İstasyon</th><th>Girdi</th><th>Çıktı</th><th>Kontrol</th></tr>
        <tr><td>Senaryo</td><td>Kaynak, fikir</td><td>Metin dosyası</td><td>Doğrulama + insan onayı</td></tr>
        <tr><td>Ses</td><td>Metin</td><td>Ses + zaman damgası</td><td>Telaffuz listesi</td></tr>
        <tr><td>Görsel</td><td>Sahne listesi</td><td>Görsel dosyaları</td><td>Stil ve hak kontrolü</td></tr>
        <tr><td>Kurgu</td><td>Ses, görsel, altyazı</td><td>Video</td><td>Ekran görüntüsü denetimi</td></tr>
        <tr><td>Paylaşım</td><td>Video, metin</td><td>Zamanlanmış gönderi</td><td>Son insan onayı</td></tr>
      </table>
      <p>Hattın kod tarafını derinlemesine öğrenmek istersen <a href="/egitim/ai-ile-yazilim-gelistirme/">Claude Code ile yazılım geliştirme</a> programı iyi bir tamamlayıcı. Kanal stratejisi tarafı için <a href="/egitim/youtube-kanal-buyutme/">YouTube kanal büyütme</a> programına bak.</p>` });

const crumbs = [["Ana sayfa", "/"], ["Eğitimler", "/egitim/"], ["AI İçerik Otomasyonu", P]];
const desc = "AI içerik otomasyonu eğitimi: senaryo, seslendirme, görsel, Remotion ile kurgu ve zamanlanmış paylaşımı ajanlara bağla. Çoklu kanal yönetimi. 6 hafta.";
const html = L.head({
  title: "AI İçerik Otomasyonu Eğitimi: Senaryodan Paylaşıma", desc, path: P,
  og: { slug: "egitim-otomasyon", title: "AI İçerik Üretim ve Otomasyon Sistemleri — 6 hafta", desc: "Senaryo, ses, görsel, kurgu ve paylaşımı ajanlara devreden kendi içerik hattını kur. Remotion ve çoklu kanal." },
  jsonld: [L.courseLd({ name: COURSE, desc, path: P, teaches: ["Yapay zekâ ile senaryo üretimi ve doğrulama", "Yapay zekâ seslendirme ve kelime zamanlaması", "Yapay zekâ ile görsel üretimi", "Remotion ile programatik video kurgusu", "Çoklu kanal zamanlanmış paylaşım", "Claude Code ile ajan orkestrasyonu"], level: "Intermediate", prereq: "Düzenli içerik üretim deneyimi; bilgisayar ve Claude'un ücretli bir planı.", weeks: 6, liveHours: 12, mins: cur.mins, tiers }), L.crumbsLd(crumbs), L.faqLd(faq)],
  style,
}) + `<main id="main" class="edu pg-oto">
${L.heroSection({ crumbs, eyebrow: "Program · 6 hafta · kayıt ya da canlı · orta seviye", kicker: "AI içerik otomasyonu eğitimi", h1: 'Bir fikirden yayına: <span class="hl">içerik hattını</span> ajanlara kur.',
  lead: "Kendi kanallarım için senaryodan paylaşıma uzanan bir video hattı kurdum: senaryo, seslendirme, görsel, Remotion ile kurgu ve zamanlanmış paylaşım. Bu programda aynı hattı senin içeriğin için, adım adım ve her kritik noktada insan kontrolü bırakarak kuruyoruz.",
  facts: [["Süre", "6 hafta"], ["Kayıt paketi", `${cur.lessons} ders · 4.400 TL`], ["Canlı dönem", "+6 canlı ders · 9.400 TL"], ["Çıktı", "Çalışan bir hat"]],
  ctaMsg: `Merhaba Ömer, ${COURSE} programı için ön kayıt / bilgi almak istiyorum.`, mailSubj: `${COURSE} hakkında`, visual })}
${shift}
${fit}
${build}
${cur.html}
${week}
${inst}
${L.pricing({ course: COURSE, tiers, num: n(7, "Fiyat"), sub: "Üç paket de aynı müfredatı içerir. Kurulum dahil pakette hattı senin içeriğin için birlikte kuruyoruz.", note: "Fiyatlar Türk lirasıdır. Seslendirme, görsel üretimi ve yapay zekâ abonelikleri gibi araç maliyetleri dahil değildir. Kişisel ya da şirket adına fatura kesilir; ödeme havale/EFT ya da kredi kartıyla, taksit seçeneği ön kayıt görüşmesinde netleşir. İlk dönem fiyatı programın ilk kez açılmasından kaynaklanıyor; ikinci dönemden itibaren kartlarda yazan fiyat uygulanır." })}
${L.costBox({ sub: "Program fiyatı dersleri ve incelemeleri kapsıyor. Hattı çalıştırmak için aşağıdaki araçlar gerekir. Rakamlar Kasım 2026 itibarıyla yaklaşık; kullanım hacmine göre değişir.", rows: [["Claude Pro planı", "Aylık 20 USD", "Ajanları ve hattı yönetmek için"], ["Seslendirme (TTS)", "Ücretsiz katman ya da aylık 5-25 USD", "Hacme ve ses kalitesine göre"], ["Görsel üretimi", "Ücretsiz ya da aylık ~20 USD", "Ücretsiz araçlarla başlanabilir"], ["Remotion", "Ücretsiz", "Bireyler ve küçük ekipler için; büyük şirketlerde lisans gerekir"], ["Sunucu", "Gerekmez", "Render kendi bilgisayarında alınır"], ["Aylık toplam", "Yaklaşık 20-65 USD", "İlk modülde kendi hattının tablosunu çıkarıyorsun"]], note: "Araçların çoğunun ücretsiz katmanıyla başlayıp hacim arttıkça ücretli plana geçmek mümkün. Hangi adımın ücretsiz alternatife geçebileceğini programda birlikte hesaplıyoruz." })}
${L.guarantee()}
${L.prereg({ course: COURSE, tiers, levels: ["Elle üretiyorum", "Bazı araçları kullanıyorum", "Kısmen otomatik"], goalPh: "Ör. Haftada 15 shorts üretmek, 3 kanalı tek yerden yönetmek, müşterilerim için hat kurmak...", num: n(8, "Ön kayıt") })}
${L.socialStrip("Bu hattın çıktılarını, yani videolarımı ve kısa içeriklerimi her gün ücretsiz yayınlıyorum. Bir sistemden çıkan içeriğin nasıl göründüğünü oradan kendin değerlendir; kaliteyi beğenmezsen bu programı alma.", n(9, "Ücretsiz"))}
${prose}
${L.faqHtml(faq, "sss", "Sık sorulan sorular", n(11, "SSS"))}
${L.others("oto")}
</main>
${L.sticky({ name: "AI İçerik Otomasyonu", from: 4400, live: 9400, course: COURSE })}
` + L.foot();

L.write("egitim/ai-icerik-otomasyonu/index.html", html);
