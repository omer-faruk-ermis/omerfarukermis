import * as L from "./lib.mjs";

const P = "/egitim/ai-ile-yazilim-gelistirme/";
const COURSE = "Claude Code ile Yazılım Geliştirme";
const n = (cmd) => `<span class="sec-num"><span style="opacity:.55">~/program $</span> ${cmd}</span>`;

const tiers = [
  { key: "kayit", name: "Kayıt", for: "Kendi hızında, kayıtlardan ilerlemek isteyenler", price: 4400, was: 5900,
    feats: ["36 kayıtlı ders (9 sa 25 dk)", "CLAUDE.md ve iş tarifi şablonları", "İki projenin başlangıç dosyaları", "12 ay erişim, güncellemeler dahil", "Dönem topluluğuna erişim"] },
  { key: "canli", name: "Canlı dönem", for: "Haftalık kod incelemesiyle, grupla ilerlemek isteyenler", price: 9900, was: 13900, featured: true,
    feats: ["Kayıt paketindeki her şey", "+6 canlı ders (Salı 20:30)", "+Haftalık ödev ve kod incelemesi", "+Haftada bir “takıldım saati”", "En fazla 20 kişilik grup", "Dijital katılım belgesi"] },
  { key: "birebir", name: "Canlı + birebir", for: "Kendi iş projesini benimle yapmak isteyenler", price: 19900, was: 24900,
    feats: ["Canlı dönemdeki her şey", "+4 adet 60 dakikalık birebir görüşme", "+Kendi projen üzerinde mimari ve kod incelemesi", "+6 hafta WhatsApp'tan yazılı destek", "+Yayın oturumu: projeni birlikte canlıya çıkarıyoruz"] },
];

const mods = [
  { id: "M0", title: "Kurulum ve ilk oturum", sub: "Terminal korkusunu ilk gün bitir", out: "Çalışan geliştirme ortamı ve GitHub'da ilk depon.",
    lessons: [["Claude Code kurulumu: Windows ve macOS", 14], ["Terminal: bilmen gereken 12 komut", 12], ["Git ve GitHub: kaydet, geri al, paylaş", 14]] },
  { id: "M1", title: "Operatör yaklaşımı", sub: "Yazdırmadan önce planla", out: "Kendi CLAUDE.md şablonun ve iş tarifi kalıbın.",
    lessons: [["Plan modu: önce düşün, sonra yaz", 14], ["CLAUDE.md: projenin hafızası", 15], ["İş tarifi yazmak: iyi görev nasıl verilir", 14], ["Küçük adım, sık kayıt", 12], ["Diff okumak: kod bilmeden neyi kontrol edersin", 15]] },
  { id: "M2", title: "Proje 1: araç sitesi", sub: "Statik, hızlı, ücretsiz yayında", out: "Kendi alan adında yayında bir araç sitesi.",
    lessons: [["HTML, CSS, JavaScript: bilmen gereken kadarı", 18], ["Tasarım sistemi kurdurmak: renk, font, bileşen", 17], ["İlk aracı yazdırmak: hesaplayıcı ya da dönüştürücü", 18], ["SEO temeli: başlık, açıklama, yapısal veri", 15], ["GitHub Pages ile yayın", 14], ["Alan adı bağlamak", 18]] },
  { id: "M3", title: "Test et, doğrula", sub: "Ajanın “bitti” demesi yetmez", out: "Her projede çalıştırdığın test ve kontrol düzeni.",
    lessons: [["Testleri yazdırmak ve çalıştırmak", 16], ["Tarayıcıda ekran görüntüsüyle kontrol", 15], ["Hata ayıklama döngüsü: belirti, sebep, düzeltme", 16], ["Temel güvenlik kontrolleri", 14], ["Yayından önce kontrol listesi", 14]] },
  { id: "M4", title: "Proje 2: küçük CRM", sub: "Giriş, veritabanı, panel", out: "Giriş yapılan, veritabanlı ve yayında bir CRM.",
    lessons: [["Veri modeli: müşteri, teklif, not", 18], ["Laravel ve MySQL kurulumu", 20], ["Giriş ve yetki: kim neyi görür", 18], ["Filament ile panel: liste, arama, filtre", 20], ["Excel'den içe aktarma, Excel'e dışa aktarma", 18], ["Hata mesajları ve boş durumlar", 16], ["Sunucuya yayın", 20]] },
  { id: "M5", title: "Ajanlar, alt ajanlar ve MCP", sub: "Tek sohbetten küçük bir ekibe", out: "Projene özel alt ajanlar ve en az bir MCP bağlantısı.",
    lessons: [["Alt ajanlar: planlayıcı, yazıcı, test edici", 17], ["MCP nedir, ne zaman gerekir", 14], ["Tarayıcı, veritabanı ve doküman bağlantıları", 18], ["Kendi komutların ve skill dosyaların", 16], ["Hook'lar: otomatik kontroller", 14], ["İzinler ve güvenli çalışma", 16]] },
  { id: "M6", title: "Yayın ve bakım", sub: "Canlıda kalmak", out: "Yayın, yedek ve maliyet kontrol listesi.",
    lessons: [["Barındırma seçenekleri ve maliyetleri", 14], ["Ortam değişkenleri ve gizli anahtarlar", 13], ["Yedek, geri alma, güncelleme", 14], ["Maliyet kontrolü: abonelik mi, API mi", 14]] },
];

const faq = [
  ["İlk dönem ne zaman başlıyor?","İlk dönemin hedefi Ocak 2027. Kesin tarih ön kayıt yapanlarla birlikte belirlenir ve en az 2 hafta önce duyurulur."],
  ["Windows'ta mı, Mac'te mi çalışıyor?","İkisinde de. Dersleri Windows üzerinde çekiyorum; macOS'ta farklı olan kurulum adımlarını ayrıca gösteriyorum."],
  ["Ödemeyi nasıl yapıyorum, fatura kesiliyor mu?","Kişisel ya da şirket adına fatura kesilir. Ödeme havale/EFT ya da kredi kartıyla yapılır; kartta taksit seçeneği ön kayıt görüşmesinde netleşir. Ödeme sayfası yerine bu yolu seçtim; programın sana uygun olup olmadığını önce konuşmak istiyorum."],
  ["Hiç kod bilmiyorum, bu program bana göre mi?", "Evet, programın yarısı bunun için tasarlandı. Kod yazmayı değil; kodu yazdırmayı, okumayı ve kontrol etmeyi öğretiyorum. İlk hafta terminal ve git'i sıfırdan kuruyoruz. Yalnız sabır gerekiyor: ilk iki hafta yavaş geçer ve haftada 8 saati bulabilir, sonra hızlanır. Gerçekçi beklenti: 6 haftanın sonunda yayında, çalışan ama küçük bir CRM'in olur; şirketinin bütün süreçlerini yöneten bir sistem değil, üstüne inşa edeceğin sağlam bir başlangıç."],
  ["Zaten yazılımcıyım, bana ne katar?", "Çoğu yazılımcı Claude Code'u gelişmiş bir otomatik tamamlama gibi kullanıyor. Programda plan modu, CLAUDE.md, alt ajanlar, MCP, hook'lar ve test döngüsüyle işi ajana devretmenin düzenini kuruyoruz. Birebir paketinde kendi iş projen üzerinden ilerleyebilirsin."],
  ["Claude aboneliği gerekiyor mu, ne kadar tutar?", "Evet. Claude Code için en az Claude Pro planı gerekiyor: Kasım 2026 itibarıyla aylık 20 dolar, yıllık ödemede ayda yaklaşık 17 dolar. Programdaki projeler için çoğu zaman bu yeter; çok yoğun kullanımda Max planı aylık 100 dolardan başlıyor. Bu ücret program fiyatına dahil değil. Alan adı ve sunucu gibi diğer kalemler sayfadaki ek maliyetler tablosunda."],
  ["Neden Claude Code? Başka kodlama ajanları olmaz mı?", "Yöntem araçtan bağımsız: planla, yazdır, test et, yayına al. Ben her gün Claude Code kullandığım için onu öğretiyorum. Öğrendiğin alışkanlıkların çoğu diğer kodlama ajanlarına da taşınıyor."],
  ["Hangi dil ve teknolojiler kullanılıyor?", "Araç sitesi düz HTML, CSS ve JavaScript. CRM için Laravel, Filament ve MySQL: şirkette kullandığım CRM'in yığını, ucuz barındırmalarda bile çalışıyor. Teknoloji seçimini ajana bırakmıyoruz; neden o seçimi yaptığımızı da konuşuyoruz."],
  ["Yaptığım projeler kimin olacak?", "Senin. Kod senin GitHub hesabında, site senin alan adında kalır. İstersen ticari olarak kullanabilirsin."],
  ["Canlı derslere katılamazsam ne olur?", "Kayıtlar aynı gece yüklenir. Ödevini gönderirsen kod incelemesini yine alırsın."],
  ["İade nasıl işliyor?", "Ödemeden sonraki 14 gün içinde WhatsApp'tan ya da e-postayla yazman yeterli. Sebep sormam; ücretin tamamı en geç 7 iş günü içinde ödeme yaptığın yönteme iade edilir."],
];

const cur = L.curriculum({ mods, num: n("tree mufredat/"), sub: "İki gerçek proje, yedi modül. Her modül bir commit'le, yani yayında bir değişiklikle biter.", live: "6 canlı ders (canlı dönemde)" });

/* terminal satırları: [tür, metin] */
const TERM = [
  ["cmd", "claude"],
  ["info", "Claude Code · ~/projeler/crm"],
  ["in", "/plan Müşteri listesi, arama ve Excel'e aktarma olan bir CRM"],
  ["out", "● Plan: 6 adım → veri modeli · API · panel · içe/dışa aktarma · test · yayın"],
  ["in", "1. adımdan başla, her adımdan sonra testleri çalıştır"],
  ["ok", "✓ customers ve notes tabloları oluşturuldu"],
  ["ok", "✓ 18/18 test geçti"],
  ["in", "alt ajanla paneli ekran görüntüsüyle kontrol et"],
  ["out", "● ui-reviewer: 2 sorun buldu, ikisi de düzeltildi"],
  ["cmd", "git push && npm run deploy"],
  ["ok", "✓ yayında: crm.alanadin.com"],
];
const termStatic = TERM.map(([t, s]) => t === "cmd" ? `<span class="tp">$</span> ${L.esc(s)}` : t === "in" ? `<span class="ti">&gt;</span> <span class="tu">${L.esc(s)}</span>` : `<span class="t-${t}">${L.esc(s)}</span>`).join("\n");

const visual = `<figure class="term" aria-label="Örnek Claude Code oturumu: planla, yazdır, test et, yayına al">
  <div class="term-top" aria-hidden="true"><i></i><i></i><i></i><span>~/projeler/crm — claude</span></div>
  <pre class="term-body" id="term" aria-hidden="true">${termStatic}</pre>
  <figcaption class="term-foot"><span><b>01</b> planla</span><span><b>02</b> yazdır</span><span><b>03</b> test et</span><span><b>04</b> yayına al</span></figcaption>
</figure>`;

const style = `
.pg-cc .c-hero h1 .hl::after { content: ""; display: inline-block; width: .09em; height: .78em; margin-left: .08em; background: var(--pg); vertical-align: -0.04em; animation: ccblink 1.1s steps(1) infinite; }
@keyframes ccblink { 50% { opacity: 0; } }
.term { margin: 0; border-radius: 16px; overflow: hidden; background: #0c0d10; border: 1px solid rgba(244,241,234,.12); box-shadow: 0 50px 90px -50px rgba(155,229,100,.4), 0 0 0 6px rgba(155,229,100,.04); color: #f4f1ea; }
.term-top { display: flex; align-items: center; gap: 7px; padding: 12px 14px; border-bottom: 1px solid rgba(244,241,234,.08); background: #15171c; }
.term-top i { width: 11px; height: 11px; border-radius: 50%; background: #ff6b5e; }
.term-top i:nth-child(2) { background: #ffb547; } .term-top i:nth-child(3) { background: #9be564; }
.term-top span { margin-left: 10px; font: 500 12px/1 var(--f-mono); color: #8a9099; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.term-body { margin: 0; padding: 18px 18px 20px; min-height: 340px; font: 500 13px/1.75 var(--f-mono); white-space: pre-wrap; word-break: break-word; color: #c9c5bc; }
@media (max-width: 520px) { .term-body { font-size: 11.5px; min-height: 300px; padding: 14px; } }
.term-body .tp { color: #9be564; } .term-body .ti { color: #ffb547; } .term-body .tu { color: #f4f1ea; }
.term-body .t-ok { color: #9be564; } .term-body .t-out { color: #8fd0ff; } .term-body .t-info { color: #8a9099; }
.term-body .cur { display: inline-block; width: .6em; height: 1.1em; vertical-align: -0.2em; background: #9be564; animation: ccblink 1s steps(1) infinite; }
.term-foot { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid rgba(244,241,234,.08); }
.term-foot span { padding: 10px 12px; font: 500 11px/1.2 var(--f-mono); color: #8a9099; text-transform: uppercase; letter-spacing: .06em; }
.term-foot span + span { border-left: 1px solid rgba(244,241,234,.08); }
.term-foot b { color: #9be564; font-weight: 600; margin-right: 4px; }
@media (max-width: 420px) { .term-foot span { padding: 9px 7px; font-size: 9.5px; letter-spacing: .02em; } }
.roles td:last-child { font: 600 var(--fs-sm)/1.4 var(--f-mono); color: var(--text); white-space: nowrap; }
.pg-cc .mod .mi::before { content: "~/"; opacity: .5; }
`;

const script = `<script>
(function () {
  var el = document.getElementById("term");
  if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var L = ${JSON.stringify(TERM)};
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function pre(t) { return t === "cmd" ? '<span class="tp">$</span> ' : t === "in" ? '<span class="ti">&gt;</span> ' : ""; }
  var done = "", i = 0, c = 0, timer;
  function render(cur) { el.innerHTML = done + cur + '<span class="cur"></span>'; }
  function step() {
    if (i >= L.length) { el.innerHTML = done + '<span class="tp">$</span> <span class="cur"></span>'; return; }
    var t = L[i][0], s = L[i][1];
    if (t === "cmd" || t === "in") {
      if (c <= s.length) { render(pre(t) + '<span class="' + (t === "in" ? "tu" : "") + '">' + esc(s.slice(0, c)) + "</span>"); c++; timer = setTimeout(step, 22 + Math.random() * 30); return; }
      done += pre(t) + '<span class="' + (t === "in" ? "tu" : "") + '">' + esc(s) + "</span>\\n"; i++; c = 0; timer = setTimeout(step, 380);
    } else {
      done += '<span class="t-' + t + '">' + esc(s) + "</span>\\n"; i++; render(""); timer = setTimeout(step, t === "info" ? 300 : 650);
    }
  }
  var started = false;
  var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting && !started) { started = true; step(); } });
  io.observe(el);
})();
</script>`;

const shift = L.shiftSection({ num: n("cat sorun.md"), title: "Yapay zekâya kod yazdırmak kolay. Düzgün yazdırmak değil.", sub: "Çoğu insan ilk hafta çok heyecanlanıyor, ikinci hafta proje dağılıyor. Sebep araç değil, yöntem.", then: "6 hafta sonra",
  rows: [
    ["Yapay zekâya kod yazdırıyorsun ama proje büyüyünce her şey dağılıyor.", "Plan modu ve proje hafızasıyla (CLAUDE.md) büyük projede de tutarlı ilerliyorsun."],
    ["Ajan “bitti” diyor, açınca çalışmıyor.", "Testleri ve ekran görüntüsü kontrolünü ona yaptırıyorsun; “bitti”yi sen doğruluyorsun."],
    ["Kodu okuyamadığın için neyi onaylayacağını bilmiyorsun.", "Diff okumayı ve riskli değişikliği kod yazmadan ayırt etmeyi biliyorsun."],
    ["Projen bilgisayarında kalıyor, yayına alamıyorsun.", "GitHub, alan adı, sunucu: projen herkesin açabildiği bir adreste."],
    ["Tek bir sohbet penceresinde her şeyi yapmaya çalışıyorsun.", "Alt ajanlar, MCP bağlantıları ve kendi komutlarınla işi bölüyorsun."],
    ["Excel'le dönen bir işin var, yazılımcıya bütçen yok.", "O işi kendi yazdırdığın küçük bir panele taşıyorsun."],
  ] });

const fit = L.fitSection({ num: n("cat kimin-icin.md"),
  yes: ["Yazılımcısın ve günlük işinin büyük kısmını ajana devretmenin düzenini kurmak istiyorsun.", "Yazılımcı değilsin ama işin için bir site, panel ya da araç yapmak istiyorsun.", "Excel ya da Google Sheets'te dönen bir sürecin var ve onu yazılıma taşımak istiyorsun.", "Terminal açmaktan korkmuyorsun; korkuyorsan bile öğrenmeye hazırsın.", "Haftada 6-8 saat ayırabilirsin (kod bilmiyorsan ilk iki hafta daha fazla)."],
  no: ["“Yazılımı yapay zekâ yapsın, ben hiç bakmayayım” diyorsan. Kontrol sende kalmak zorunda.", "Algoritma, veri yapıları gibi bilgisayar bilimi temeli arıyorsan. Bu program üretim odaklı.", "Claude'un ücretli bir planına ya da API ücretine bütçe ayıramıyorsan.", "Mobil uygulama mağazasına uygulama çıkarmak istiyorsan. Burada web projeleri yapıyoruz."] });

const build = L.buildSection({ num: n("ls proje/"), title: "Ne inşa edeceksin?", sub: "Slayt değil, internette açılan iki proje.",
  text: `<p>İlk proje, bu sitedeki gibi bir <a href="/hesap-makinesi/">araç sitesi</a>: statik, hızlı, GitHub Pages'te ücretsiz yayında. Bu site de aynı yöntemle yapıldı; kodunun büyük kısmını yapay zekâ yazdı, ben planladım ve kontrol ettim.</p><p>İkinci proje giriş yapılan küçük bir CRM: müşteri listesi, teklif ekranı, arama, Excel'e aktarma. Şirketinin bütün süreçlerini yöneten bir sistem değil; üstüne inşa edebileceğin sağlam bir başlangıç. Şirket içinde her gün üzerinde çalıştığım CRM'in (Laravel, Filament, MySQL) sadeleştirilmiş bir versiyonu. Kendi iş fikrin varsa CRM yerine onu yapabilirsin; mantık aynı.</p>`,
  file: "~/projeler · teslim listesi",
  items: [["Kurulu geliştirme ortamı", "Claude Code, git, GitHub, editör"], ["CLAUDE.md proje hafızası", "Her projede yeniden kullandığın şablon"], ["Araç sitesi (yayında)", "Kendi alan adında, SEO ayarlı"], ["Küçük CRM (yayında)", "Giriş, müşteri ve teklif ekranı, Excel aktarımı"], ["Test ve kontrol düzeni", "Otomatik testler ve ekran görüntüsü denetimi"], ["Kendi alt ajanların ve komutların", "Planlayıcı, test edici, gözden geçirici"], ["Yayın ve yedek kontrol listesi", "Gizli anahtarlar, yedek, geri alma"]] });

const week = L.weekSection({ num: n("cat format.md"), sub: "6 hafta, her hafta aynı ritim. Ödevler doğrudan senin projen; ayrı alıştırma yok.",
  days: [["Pazartesi", "Kayıt dersleri açılır", "Haftanın modülü 12-20 dakikalık parçalar hâlinde. Ekranı izleyip aynı adımları kendi bilgisayarında yaparsın."], ["Salı 20:30", "Canlı ders", "Ekran paylaşarak birlikte yazdırıyoruz, hataları canlı çözüyoruz. Kayıt aynı gece yüklenir."], ["Perşembe 21:00", "Takıldım saati", "45 dakikalık açık oturum. Hatası olan ekranını paylaşır, birlikte bakarız."], ["Pazar", "Kod incelemesi", "Haftanın ödevini GitHub'a gönderirsin; değişikliklerine satır satır yorum yazarım."]],
  incl: [["Canlı dersler", "6 hafta, haftada 1 canlı ders + 1 takıldım saati (Google Meet)."], ["Kayıtlar", "Tüm kayıtlara en az 12 ay erişim. Claude Code güncellendikçe dersler de güncellenir."], ["Topluluk", "Dönem grubu: hata ekran görüntüsü paylaş, birbirinin projesine bak."], ["Gereksinim", "Windows ya da macOS bilgisayar, internet ve Claude'un ücretli bir planı. Kod bilgisi gerekmez."], ["Projeler", "İki proje de senin GitHub hesabında ve senin alan adında kalır."], ["Belge", "Dijital katılım belgesi. Resmî ya da akredite değildir; asıl belge yayındaki projelerin."]] });

const inst = L.instructor({ num: n("whoami"),
  lead: "Şirket içinde kullanılan bir CRM'i ve yapay zekâ servisini geliştiriyorum. Yazılımcı olarak işimin büyük kısmı artık kod yazmak değil; ne yapılacağına karar vermek, işi tarif etmek ve çıkanı kontrol etmek.",
  body: "<p>Bu siteyi de aynı yöntemle kurdum: tasarım sistemi, ücretsiz araçlar, bu eğitim sayfaları. Kodun çoğunu Claude Code yazdı; ben planladım, test ettirdim ve son kararı verdim. Programda bu düzenin hatalarını da gösteriyorum: ajanın kendinden emin şekilde yanlış yaptığı yerler, gereksiz maliyet çıkaran alışkanlıklar, yedeği olmadan verilen tam yetkinin sonuçları.</p>" });

const prose = L.proseSection({ num: n("cat rehber.md"), title: "Operatör yazılımcılık: Claude Code ile çalışmanın 5 kuralı", html: `
      <p>Claude Code, terminalde çalışan bir kodlama ajanı. Dosyalarını okuyor, komut çalıştırıyor, kod yazıyor ve değiştiriyor. Güçlü olduğu kadar yanlış yönde de hızlı gidebiliyor. Benim “operatör yazılımcı” dediğim yaklaşım, direksiyonu bırakmadan bu hızdan yararlanmak. Programın tamamı aşağıdaki beş kural üzerine kurulu.</p>
      <h3>1. Önce plan, sonra kod</h3>
      <p>Büyük bir işi doğrudan yazdırma. Plan modunda ajandan adımları çıkarmasını iste, planı oku, yanlış anlaşılan yeri düzelt, sonra onay ver. Beş dakikalık plan, bir saatlik geri almayı önler.</p>
      <h3>2. Projenin hafızasını yaz</h3>
      <p>Proje kökündeki <code>CLAUDE.md</code> dosyası, ajanın her oturumda okuduğu kurallar dosyasıdır: hangi teknolojiyi kullandığın, neye dokunmaması gerektiği, testlerin nasıl çalıştığı. Bu dosya ne kadar netse, ajan o kadar tutarlı çalışır.</p>
      <h3>3. Küçük adım, sık kayıt</h3>
      <p>Her anlamlı adımdan sonra git ile kaydet. Ajan yanlış bir yöne saparsa son sağlam noktaya tek komutla dönersin. Yapay zekâyla çalışırken git bir lüks değil, emniyet kemeri.</p>
      <h3>4. “Bitti”yi sen doğrula</h3>
      <p>Ajan “tamamlandı” dediğinde testleri çalıştırmasını ve sonucu göstermesini iste. Arayüz işlerinde ekran görüntüsü aldırıp kendin bak. Kendi işini kendisi kontrol etmeyen ajan, en çok vakti kaybettiren ajandır.</p>
      <h3>5. Yetkiyi güven oluştukça ver</h3>
      <p>İşe yeni başlayan birine ilk gün tüm sistemlerin şifresini vermezsin. Ajana da önce okuma, sonra küçük değişiklik, güven oluştukça daha fazla yetki ver. Yedeğin yoksa “sen hallet” deme.</p>
      <h3>İş bölümü: kim ne yapar?</h3>
      <table class="roles">
        <tr><th>Görev</th><th>Kim</th></tr>
        <tr><td>Ne yapılacağına karar vermek</td><td>Sen</td></tr>
        <tr><td>İşi adımlara bölmek</td><td>Birlikte</td></tr>
        <tr><td>Kodu yazmak, test yazmak</td><td>Ajan</td></tr>
        <tr><td>Sonucu doğrulamak</td><td>Sen</td></tr>
        <tr><td>Yayına almak</td><td>Sen onaylarsın, ajan uygular</td></tr>
      </table>
      <p>Sadece yapay zekâ araçlarını günlük işte kullanmak istiyorsan <a href="/egitim/yapay-zeka-egitimi/">yapay zekâ ile verimlilik eğitimi</a> daha uygun. Aynı yöntemle içerik üretim hattı kurmak istiyorsan <a href="/egitim/ai-icerik-otomasyonu/">AI içerik otomasyonu</a> programına bak. Bir işletme için özel yazılım yaptırmak istiyorsan <a href="/yazilim/">yazılım hizmetleri</a> sayfası seni ilgilendirir.</p>` });

const crumbs = [["Ana sayfa", "/"], ["Eğitimler", "/egitim/"], ["Claude Code ile Yazılım", P]];
const desc = "Claude Code eğitimi: planla, yazdır, test et, yayına al. Alt ajanlar, MCP ve iki gerçek proje (araç sitesi + CRM). Temel bilgisayar bilgisi yeter. 6 hafta.";
const html = L.head({
  title: "Claude Code Eğitimi: Yapay Zekâ ile Yazılım Geliştirme", desc, path: P,
  og: { slug: "egitim-claude-code", title: "Claude Code ile Yazılım Geliştirme — 6 haftalık program", desc: "Kodu yapay zekâ yazsın, kararları sen ver. İki gerçek proje: araç sitesi ve CRM. Canlı ders + kod incelemesi." },
  jsonld: [L.courseLd({ name: COURSE, desc, path: P, teaches: ["Claude Code kurulumu ve kullanımı", "Plan modu ve CLAUDE.md ile proje hafızası", "Yapay zekâ ile test ve doğrulama", "Alt ajanlar, MCP ve hook'lar", "Statik site ve Laravel/Filament ile CRM geliştirme", "Git, GitHub ve yayına alma"], level: "Beginner", prereq: "Windows ya da macOS bilgisayar ve Claude'un ücretli bir planı. Kod bilgisi gerekmez.", weeks: 6, liveHours: 12, mins: cur.mins, tiers }), L.crumbsLd(crumbs), L.faqLd(faq)],
  style,
}) + `<main id="main" class="edu pg-cc">
${L.heroSection({ crumbs, eyebrow: "Program · 6 hafta · kayıt ya da canlı", kicker: "Claude Code eğitimi", h1: 'Kodu yapay zekâ yazsın, <span class="hl">kararları sen ver.</span>',
  lead: "Ben buna operatör yazılımcılık diyorum: işi planlıyorsun, Claude Code'a yazdırıyorsun, test ettiriyorsun, yayına alıyorsun. 6 haftada bu döngüyü iki projede kuruyoruz: kendi alan adında bir araç sitesi ve giriş yapılan küçük bir CRM (müşteri ve teklif ekranı). Kod bilmiyorsan zorlayıcı ama mümkün; ilk iki hafta daha çok vakit ayırman gerekir.",
  facts: [["Süre", "6 hafta"], ["Kayıt paketi", `${cur.lessons} ders · 4.400 TL`], ["Canlı dönem", "+6 canlı ders · 9.900 TL"], ["Çıktı", "Araç sitesi + küçük CRM"]],
  ctaMsg: `Merhaba Ömer, ${COURSE} programı için ön kayıt / bilgi almak istiyorum.`, mailSubj: `${COURSE} hakkında`, visual })}
${shift}
${fit}
${build}
${cur.html}
${week}
${inst}
${L.pricing({ course: COURSE, tiers, num: n("cat fiyat.json"), sub: "Üç paket de aynı müfredatı içerir. Fark, ne kadar inceleme ve birebir destek istediğinde. Claude aboneliği, alan adı ve sunucu fiyata dahil değildir; yaklaşık tutarlar hemen aşağıda." })}
${L.costBox({ sub: "Program fiyatı dersleri ve incelemeleri kapsıyor. Projeleri çalıştırmak için aşağıdaki kalemler gerekir. Rakamlar Kasım 2026 itibarıyla yaklaşık; kur ve kampanyaya göre değişir.", rows: [["Claude Pro planı", "Aylık 20 USD (yıllıkta ~17 USD/ay)", "Claude Code için zorunlu. Çok yoğun kullanımda Max: aylık 100 USD'den"], ["Alan adı (.com)", "Yılda yaklaşık 400-800 TL", ".com.tr ve kampanyalı uzantılar daha ucuz olabilir"], ["Araç sitesi barındırma", "Ücretsiz", "GitHub Pages"], ["CRM sunucusu (VPS)", "Aylık yaklaşık 150-400 TL", "Küçük bir sanal sunucu yeter"], ["İlk ay toplam", "~20 USD + 550-1.200 TL", "Sonraki aylar: ~20 USD + sunucu"]], note: "Projeleri kendi bilgisayarında geliştirmek ücretsiz. Alan adı ve sunucuyu yayına alma haftasına (5-6. hafta) kadar almana gerek yok; hangisini alacağını derste birlikte seçiyoruz." })}
${L.guarantee()}
${L.prereg({ course: COURSE, tiers, levels: ["Hiç kod yazmadım", "Biraz HTML/Excel", "Yazılımcıyım"], goalPh: "Ör. İşletmem için müşteri takip paneli yapmak, Claude Code'u iş yerinde verimli kullanmak...", num: n("./on-kayit.sh") })}
${L.socialStrip("Claude Code ipuçlarını; plan modu, proje hafızası, alt ajan gibi alışkanlıkları kısa videolarda ve Threads'te ücretsiz paylaşıyorum. Programa karar vermeden önce oradan başla. Yöntemi beğenirsen burada derinleşiriz.", n("open ucretsiz/"))}
${prose}
${L.faqHtml(faq, "sss", "Sık sorulan sorular", n("cat sss.md"))}
${L.others("cc")}
</main>
${L.sticky({ name: "Claude Code ile Yazılım", from: 4400, live: 9900, course: COURSE })}
` + L.foot(script);

L.write("egitim/ai-ile-yazilim-gelistirme/index.html", html);
