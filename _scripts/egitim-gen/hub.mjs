import * as L from "./lib.mjs";

const P = "/egitim/";
const PR = L.PROGRAMS;
const n = (i, l) => `<span class="sec-num">${String(i).padStart(2, "0")} · ${l}</span>`;

const QUIZ = {
  yt: { name: PR.yt.name, url: PR.yt.url, why: "Hedefin kanal büyütmek. Bu programda fikir, başlık-kapak, senaryo ve shorts düzenini kendi kanalında kuruyorsun.",
    tiers: { kayit: { name: "Kayıt", price: "3.900" }, canli: { name: "Canlı dönem", price: "7.400" }, birebir: { name: "Birebir eşlik", price: "15.900" } } },
  ai: { name: PR.ai.name, url: PR.ai.url, why: "Hedefin işte zaman kazanmak. Bu programda tekrar eden beş işini ChatGPT, Claude ve Gemini'ye devrediyorsun.",
    tiers: { kayit: { name: "Kayıt", price: "2.900" }, canli: { name: "Canlı dönem", price: "5.900" }, birebir: { name: "Canlı dönem", price: "5.900" } } },
  cc: { name: PR.cc.name, url: PR.cc.url, why: "Hedefin bir yazılım çıkarmak. Bu programda iki gerçek projeyi Claude Code'a yazdırıp yayına alıyorsun.",
    tiers: { kayit: { name: "Kayıt", price: "4.400" }, canli: { name: "Canlı dönem", price: "9.900" }, birebir: { name: "Canlı + birebir", price: "19.900" } } },
  oto: { name: PR.oto.name, url: PR.oto.url, why: "Hedefin içerik üretimini büyütmek. Bu programda senaryodan paylaşıma kendi içerik hattını kuruyorsun.",
    tiers: { kayit: { name: "Kayıt", price: "4.400" }, canli: { name: "Canlı dönem", price: "9.400" }, birebir: { name: "Kurulum dahil", price: "27.900" } } },
};

const faq = [
  ["Hangi programla başlamalıyım?", "Sayfadaki 3 soruluk test iyi bir başlangıç. Kısaca: işte zaman kazanmak istiyorsan Yapay Zekâ ile Verimlilik, kanal büyütmek istiyorsan YouTube Kanal Büyütme, yazılım yapmak istiyorsan Claude Code, içerik üretimini büyütmek istiyorsan AI İçerik Otomasyonu."],
  ["Programlar ne zaman başlıyor?", "İlk dönem ön kayıtları açık. İlk dönemin hedefi Ocak 2027. Kesin tarih ön kayıt yapanlarla birlikte belirlenir ve en az 2 hafta önce duyurulur. Kayıt paketlerinin dersleri de aynı takvimle, haftalık olarak açılır."],
  ["Eğitimler online mı, yüz yüze mi?", "Tamamen online. Canlı dersler Google Meet üzerinden yapılıyor ve kaydediliyor. Türkiye'nin her yerinden, yurt dışından da katılabilirsin."],
  ["Birden fazla programa katılırsam indirim var mı?", "Evet. İkinci programda ilk dönem fiyatı üzerinden yüzde 15 indirim uyguluyorum. Ön kayıt mesajında belirtmen yeterli."],
  ["Sertifika veriyor musunuz?", "Program sonunda dijital katılım belgesi veriyorum. Resmî ya da akredite bir sertifika değil; asıl kanıt programda ürettiğin çıktılar."],
  ["Fatura kesiliyor mu?", "Evet. Kişisel ya da şirket adına fatura kesilir; ödeme havale/EFT ya da kredi kartıyla yapılır."],
  ["İade politikası nedir?", "Tüm programlarda ödemeden sonraki 14 gün içinde koşulsuz, tam iade. Sebep sormam; ücretin en geç 7 iş günü içinde ödeme yaptığın yönteme iade edilir."],
  ["Neden sayfada öğrenci yorumu yok?", "Çünkü bunlar ilk dönem programları ve henüz mezun yok. Uydurma yorum koymak yerine boş bırakmayı seçtim. İlk dönemden sonra izin veren katılımcıların gerçek sonuçlarını ekleyeceğim."],
];

const matrix = `<figure class="mx" aria-label="Programlar haritası: yatay eksen içerikten yazılıma, dikey eksen temelden sisteme">
  <div class="mx-box">
    <span class="mx-ax mx-top">sistem kur</span><span class="mx-ax mx-bot">temeli öğren</span><span class="mx-ax mx-l">içerik</span><span class="mx-ax mx-r">yazılım</span>
    <svg class="mx-paths" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><marker id="mxa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="3.2" markerHeight="3.2" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="mx-arrow"/></marker></defs><path d="M24 66 C 26 50 31 38 37.5 30" marker-end="url(#mxa)"/><path d="M55 73 C 63 66 69 55 73 43" marker-end="url(#mxa)"/><path d="M51 72 C 46 57 43 43 40.5 31" marker-end="url(#mxa)"/></svg>
    <a class="mx-pt mx-mn" href="${PR.mn.url}" style="--x:58%;--y:53%;--c:${PR.mn.color}"><i></i><span><b>Mentorluk</b>her noktada</span></a>
    <a class="mx-pt" href="${PR.yt.url}" style="--x:24%;--y:70%;--c:${PR.yt.color}"><i></i><span><b>YouTube</b>1 · temel</span></a>
    <a class="mx-pt" href="${PR.ai.url}" style="--x:52%;--y:76%;--c:${PR.ai.color}"><i></i><span><b>Yapay zekâ</b>1 · temel</span></a>
    <a class="mx-pt mx-left" href="${PR.cc.url}" style="--x:76%;--y:38%;--c:${PR.cc.color}"><i></i><span><b>Claude Code</b>2 · sistem</span></a>
    <a class="mx-pt" href="${PR.oto.url}" style="--x:40%;--y:24%;--c:${PR.oto.color}"><i></i><span><b>Otomasyon</b>2 · sistem</span></a>
  </div>
  <figcaption>Önce alttakiler (1 · temel), sonra üsttekiler (2 · sistem). Oklar önerdiğim geçişi gösterir.</figcaption>
</figure>`;

const style = `
.mx { margin: 0 0 0 auto; max-width: 520px; width: 100%; }
@media (max-width: 960px) { .mx { margin-inline: auto; } }
.mx-box { position: relative; aspect-ratio: 1 / 1; border: 1px solid var(--line-strong); border-radius: 22px; background:
  linear-gradient(var(--line) 1px, transparent 1px) 0 0 / 10% 10%, linear-gradient(90deg, var(--line) 1px, transparent 1px) 0 0 / 10% 10%, var(--bg-sunk); overflow: hidden; }
.mx-box::before, .mx-box::after { content: ""; position: absolute; background: var(--line-strong); }
.mx-box::before { left: 50%; top: 6%; bottom: 6%; width: 1px; }
.mx-box::after { top: 50%; left: 6%; right: 6%; height: 1px; }
.mx-ax { position: absolute; font: 500 10.5px/1 var(--f-mono); letter-spacing: .1em; text-transform: uppercase; color: var(--muted); background: var(--bg-sunk); padding: 4px 6px; z-index: 1; }
.mx-top { top: 10px; left: 50%; transform: translateX(-50%); } .mx-bot { bottom: 10px; left: 50%; transform: translateX(-50%); }
.mx-l { left: 10px; top: 50%; transform: translateY(-50%); } .mx-r { right: 10px; top: 50%; transform: translateY(-50%); }
.mx-paths { position: absolute; inset: 0; width: 100%; height: 100%; }
.mx-arrow { fill: var(--text-2); stroke: none; opacity: .8; }
.mx-paths path:not(.mx-arrow) { fill: none; stroke: var(--text-2); stroke-width: .5; stroke-dasharray: 1.4 1.6; opacity: .55; vector-effect: non-scaling-stroke; stroke-width: 1.4; stroke-dasharray: 5 6; animation: mxdash 2s linear infinite; }
@keyframes mxdash { to { stroke-dashoffset: -22; } }
.mx-ring { position: absolute; left: 50%; top: 52%; width: 38%; aspect-ratio: 1; transform: translate(-50%, -50%); border: 1px dashed var(--line-strong); border-radius: 50%; display: grid; place-items: end center; }
.mx-ring span { font: 500 10px/1.3 var(--f-mono); color: var(--muted); text-align: center; max-width: 80%; margin-bottom: -26px; }
.mx-pt { position: absolute; left: var(--x); top: var(--y); display: flex; align-items: center; gap: 10px; text-decoration: none; transform: translate(-9px, -50%); z-index: 2; }
.mx-pt i { width: 18px; height: 18px; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 6px color-mix(in srgb, var(--c) 18%, transparent); flex: none; transition: transform .2s var(--ease); }
.mx-pt:hover i, .mx-pt:focus-visible i { transform: scale(1.25); }
.mx-pt span { font: 500 11px/1.25 var(--f-mono); color: var(--muted); background: color-mix(in srgb, var(--bg-sunk) 85%, transparent); padding: 4px 6px; border-radius: 6px; }
.mx-pt b { display: block; font: 600 clamp(.95rem, .8rem + .5vw, 1.15rem)/1.2 var(--f-display); color: var(--text); letter-spacing: -0.01em; }
.mx-left { flex-direction: row-reverse; transform: translate(calc(-100% + 9px), -50%); text-align: right; }
:root[data-theme="light"] .mx-pt[style*="f4f1ea"] i { background: #15171c; }
.mx figcaption { margin-top: 10px; font: 500 var(--fs-xs)/1.5 var(--f-mono); color: var(--muted); }
.cmp td:first-child a { font-weight: 600; color: var(--text); }
.cmp td { vertical-align: top; }
.cmp td:last-child, .cmp td:nth-child(2) { white-space: nowrap; }
@media (max-width: 640px) { .cmp th:nth-child(3), .cmp td:nth-child(3), .cmp th:nth-child(2), .cmp td:nth-child(2) { display: none; } .cmp td:last-child { white-space: normal; } }
.how .week h3 { font-size: var(--fs-lg); }
@media (prefers-reduced-motion: reduce) { .mx-paths path { animation: none; } }
`;

const progs = `<section class="section" id="programlar" aria-labelledby="programlar-t">
  <div class="container">
    <div class="sec-head">${n(1, "Programlar")}<h2 id="programlar-t">Dört program, bir mentorluk</h2><p>Her biri gerçek bir çıktıyla biter: yayında bir video, çalışan bir site, kurulmuş bir asistan, işleyen bir hat. Fiyatlar ilk dönem fiyatıdır: önce kayıt paketi, sonra canlı dersli dönem.</p></div>
    <div>
${Object.entries(PR).map(([k, p]) => `      <a class="prog" href="${p.url}" style="--oc:${p.color}">
        <span class="prog-art">${L.ART[p.art]}</span>
        <span><h3>${p.name}</h3><p class="pt">${p.line}</p></span>
        <span class="pk">${(k === "mn" ? ["çevrim içi", "60 dk", "tek seans ya da aylık"] : [p.len, "kayıt ya da canlı", k === "oto" ? "orta seviye" : k === "cc" ? "temel bilgisayar becerisi yeter" : "başlangıç dostu"]).map((t) => `<span class="tag">${t}</span>`).join("")}</span>
        <span class="pp">${k === "mn" ? `<small>seans</small><b>${L.tl(p.from)} TL'den</b>` : `<small>ilk dönem · kayıt / canlı</small><b>${L.tl(p.from)} / ${L.tl(p.live)} TL</b>`}<span>İncele →</span></span>
      </a>`).join("\n")}
    </div>
  </div>
</section>`;

const opt = (name, k, val, title, small, attrs) => `<label class="opt"><input type="radio" name="${name}" value="${L.esc(val)}" ${attrs}><span data-k="${k}"><span><b>${title}</b>${small ? `<small>${small}</small>` : ""}</span></span></label>`;
const quiz = `<section class="section" id="test" aria-labelledby="test-t">
  <div class="container container--narrow">
    <div class="sec-head">${n(2, "Test")}<h2 id="test-t">Hangi program bana uygun?</h2><p>Üç soru, yarım dakika. Cevaplarına göre bir program ve paket öneriyorum; hiçbir bilgi kaydedilmez.</p></div>
    <div class="quiz" id="quiz">
      <div class="quiz-bar"><i></i></div>
      <div class="quiz-in">
        <fieldset><legend><span class="qn">Soru 1 / 3</span>Önümüzdeki 3 ayda en çok ne istiyorsun?</legend><div class="opts">
          ${opt("q1", "A", "kanalımı ya da hesabımı büyütmek", "Kanalım ya da hesabım büyüsün", "YouTube, Instagram, TikTok", 'data-s="yt:3,oto:1"')}
          ${opt("q1", "B", "işte zaman kazanmak", "İşimde zaman kazanayım", "e-posta, rapor, Excel, sunum", 'data-s="ai:3"')}
          ${opt("q1", "C", "bir yazılım, site ya da panel yapmak", "Bir yazılım, site ya da panel yapayım", "kendi işim ya da müşterim için", 'data-s="cc:3"')}
          ${opt("q1", "D", "içerik üretimini sisteme bağlamak", "İçerik üretimini sisteme bağlayayım", "çok kanal, çok içerik", 'data-s="oto:3,yt:1"')}
        </div></fieldset>
        <fieldset hidden><legend><span class="qn">Soru 2 / 3</span>Kodla aran nasıl?</legend><div class="opts">
          ${opt("q2", "A", "hiç", "Hiç bulaşmadım", "ve bulaşmak da istemiyorum", 'data-s="ai:1,yt:1"')}
          ${opt("q2", "B", "biraz", "Biraz", "HTML, Excel formülü, ufak denemeler", 'data-s="cc:1,oto:1"')}
          ${opt("q2", "C", "yazılımcıyım", "Yazılımcıyım ya da öğreniyorum", "terminal beni korkutmuyor", 'data-s="cc:2,oto:1"')}
        </div></fieldset>
        <fieldset hidden><legend><span class="qn">Soru 3 / 3</span>Nasıl ilerlemek istersin?</legend><div class="opts">
          ${opt("q3", "A", "kayıt", "Kendi hızımda, kayıtlardan", "akşamları, hafta sonları", 'data-tier="kayit"')}
          ${opt("q3", "B", "canlı", "Canlı grupla, ödev ve geri bildirimle", "en çok önerdiğim yol", 'data-tier="canli"')}
          ${opt("q3", "C", "birebir", "Birebir, kendi projeme özel", "daha hızlı, daha pahalı", 'data-tier="birebir"')}
        </div></fieldset>
        <div class="quiz-nav"><button class="btn btn--ghost" type="button" data-q-back>Geri</button><button class="btn btn--primary" type="button" data-q-next disabled>Devam</button></div>
        <div class="quiz-res" hidden aria-live="polite">
          <span class="rk">Sana önerim</span>
          <h3><a class="r-name" href="#">—</a></h3>
          <p class="why r-why"></p>
          <div><span class="tag tag--accent r-tier"></span></div>
          <div class="row"><a class="btn btn--primary r-go" href="#">Programı incele</a><a class="btn btn--wa r-wa" href="https://wa.me/905535846263">${L.ICON.WA} Ön kayıt / bilgi al</a><button class="btn btn--ghost" type="button" data-q-reset>Testi tekrarla</button></div>
          <p class="alt r-alt"></p>
        </div>
      </div>
    </div>
    <script type="application/json" id="quiz-data">${JSON.stringify(QUIZ)}</script>
  </div>
</section>`;

const how = `<div class="how">${L.weekSection({ num: n(3, "Nasıl çalışıyor"), title: "Bütün programlarda aynı dört kural", sub: "Format programdan programa biraz değişiyor ama bu dördü değişmiyor.",
  days: [["01", "Gerçek çıktı", "Ödevler alıştırma değil; senin kanalında, projende ya da işinde uygulanan işler."], ["02", "Küçük canlı grup", "Canlı dönemlerde grup en fazla 20 kişi. Herkesin işine bakmaya vakit kalsın diye."], ["03", "Kayıt + 12 ay", "Canlı dersler kaydedilir; kayıtlara en az 12 ay, güncellemeler dahil erişirsin."], ["04", "14 gün iade", "Ödemeden sonraki 14 gün içinde sebep sormadan, ücretin tamamı iade."]],
  incl: [["Ön kayıt", "Ödeme yok, taahhüt yok. WhatsApp ya da e-postayla yazman yeterli."], ["Tarih", "İlk dönem hedefi Ocak 2027; kesin tarih en az 2 hafta önce duyurulur."], ["Canlı dersler", "Yalnız canlı dönem paketlerinde. Google Meet, akşam 20:30 civarı; kaçırırsan kaydını izlersin."], ["Ödeme ve fatura", "Havale/EFT ya da kredi kartı; kişisel ya da şirket adına fatura kesilir."], ["İkinci program", "İkinci programda ilk dönem fiyatı üzerinden %15 indirim."], ["Belge", "Dijital katılım belgesi. Resmî ya da akredite değildir."]] }).replace('id="format"', 'id="nasil"').replace('aria-labelledby="format-t"', 'aria-labelledby="nasil-t"').replace('id="format-t"', 'id="nasil-t"')}</div>`;

const cmp = L.proseSection({ id: "karsilastir", num: n(4, "Karşılaştır"), title: "Programları karşılaştır", html: `
      <p>Dört program birbirini tamamlayacak şekilde tasarlandı. Yapay zekâ ile verimlilik ve YouTube kanal büyütme temel programlar; Claude Code ve içerik otomasyonu bunların üstüne sistem kuran programlar. Kodla hiç arası olmayan biri için en kolay başlangıç yapay zekâ eğitimi, kanalı olan biri için YouTube programı.</p>
      <table class="cmp">
        <tr><th>Program</th><th>Süre</th><th>Kimin için</th><th>Sonunda elinde</th><th>Kayıt / canlı</th></tr>
        <tr><td><a href="${PR.yt.url}">YouTube Kanal Büyütme</a></td><td>6 hafta</td><td>Kanalı olan ya da açacak olan</td><td>3 video, 12 shorts, 90 günlük fikir havuzu</td><td>3.900 / 7.400 TL</td></tr>
        <tr><td><a href="${PR.ai.url}">Yapay Zekâ ile Verimlilik</a></td><td>4 hafta</td><td>Profesyoneller ve işletmeler</td><td>25 prompt, 3 asistan, karar tablosu</td><td>2.900 / 5.900 TL</td></tr>
        <tr><td><a href="${PR.cc.url}">Claude Code ile Yazılım</a></td><td>6 hafta</td><td>Temel bilgisayar becerisi yeter</td><td>Yayında bir araç sitesi ve giriş yapılan küçük bir CRM (müşteri + teklif ekranı)</td><td>4.400 / 9.900 TL</td></tr>
        <tr><td><a href="${PR.oto.url}">AI İçerik Otomasyonu</a></td><td>6 hafta</td><td>Düzenli içerik üretenler, ajanslar</td><td>Senaryodan paylaşıma çalışan bir hat</td><td>4.400 / 9.400 TL</td></tr>
        <tr><td><a href="${PR.ai.url}#fiyat">Yapay zekâ · Ekip paketi</a></td><td>4 hafta</td><td>İşletmeler, 5 kişiye kadar</td><td>Şirkete özel oturum, prompt kütüphanesi, kullanım kuralları</td><td>23.900 TL</td></tr>
        <tr><td><a href="${PR.mn.url}">Birebir Mentorluk</a></td><td>60 dk'dan</td><td>Belirli bir yerde takılanlar</td><td>Yazılı özet ve aksiyon listesi</td><td>60 dk 2.500 TL</td></tr>
      </table>
      <p>Hangi programın sana uygun olduğundan emin değilsen <a href="#test">yukarıdaki testi</a> çöz ya da doğrudan <a data-wa="Merhaba Ömer, hangi eğitimin bana uygun olduğunu konuşmak istiyorum." href="https://wa.me/905535846263">WhatsApp'tan yaz</a>. Eğitim dışında, işin için özel bir yazılım ya da otomasyon gerekiyorsa <a href="/yazilim/">yazılım hizmetlerine</a> bak.</p>` });

const crumbs = [["Ana sayfa", "/"], ["Eğitimler", P]];
const desc = "Yapay zekâ, Claude Code, YouTube kanal büyütme ve AI içerik otomasyonu eğitimleri. Canlı ders, gerçek proje, birebir mentorluk ve 14 gün koşulsuz iade.";
const itemList = { "@type": "ItemList", name: "Ömer Faruk Ermiş eğitimleri", itemListElement: ["yt", "ai", "cc", "oto"].map((k, i) => ({ "@type": "ListItem", position: i + 1, url: L.SITE + PR[k].url, name: PR[k].name })) };
const page = { "@type": "CollectionPage", "@id": L.SITE + P, name: "Eğitimler", url: L.SITE + P, inLanguage: "tr", description: desc, author: L.PERSON, mainEntity: itemList };

const html = L.head({
  title: "Yapay Zekâ ve YouTube Eğitimleri — Ömer Faruk Ermiş", desc, path: P,
  og: { slug: "egitim", title: "Eğitimler — Ömer Faruk Ermiş", desc: "YouTube, yapay zekâ, Claude Code ve içerik otomasyonu. Gerçek çıktıyla biten, canlı dersli programlar." },
  jsonld: [page, L.crumbsLd(crumbs), L.faqLd(faq)], style,
}) + `<main id="main" class="edu pg-hub">
<section class="c-hero" data-hero>
  <div class="container">
    ${L.crumbsHtml(crumbs)}
    <div class="c-hero-grid">
      <div>
        <span class="eyebrow">Eğitimler · ilk dönem ön kayıtları açık</span>
        <h1><span class="kicker">Yapay zekâ, Claude Code ve YouTube eğitimleri</span> Yapay zekâyla iş yapmayı <span class="hl">yaparak</span> öğren.</h1>
        <p class="lead">Yazılımcıyım. Yapay zekâyla iş yapmanın pratik tarafını anlatıyorum. Dört program ve birebir mentorluk: hepsi gerçek bir çıktıyla biter, hepsinde 14 gün koşulsuz iade var. Canlı ders isteyen canlı döneme katılır; kayıt paketi kendi hızında ilerlemek isteyenler için.</p>
        <div class="cta-row">
          <a class="btn btn--primary btn--lg" href="#test">Hangi program bana uygun?</a>
          <a class="btn btn--ghost btn--lg" data-wa="Merhaba Ömer, eğitimlerin hakkında bilgi almak istiyorum." href="https://wa.me/905535846263">${L.ICON.WA} Ön kayıt / bilgi al</a>
          <a class="link-arrow" href="#programlar" style="margin-left:6px">Programlar</a>
        </div>
        <dl class="facts">
          <div><dt>Program</dt><dd>4 + mentorluk</dd></div>
          <div><dt>Paketler</dt><dd>Kayıt ya da canlı</dd></div>
          <div><dt>Grup</dt><dd>En fazla 20 kişi</dd></div>
          <div><dt>Güvence</dt><dd>14 gün iade</dd></div>
        </dl>
      </div>
      <div>${matrix}</div>
    </div>
  </div>
</section>
${progs}
${quiz}
${how}
${L.instructor({ num: n(5, "Eğitmen"), lead: "Ankara'da kendi işini yapan bir yazılımcıyım. Şirket içi CRM ve yapay zekâ servisi geliştiriyorum ve 15 yıldır içerik üretiyorum. Kısa videolarımda yapay zekâ araçlarını, ücretsiz siteleri ve içerik üretimini anlatıyorum.", body: "<p>Bu eğitimler, o videolarda bir dakikaya sığmayan kısmı anlatmak için var. Her programda kendi kullandığım sistemi gösteriyorum: kodu yapay zekâya yazdırıp yönettiğim yazılım düzenini, videolarımı üreten içerik hattını, gün içinde zaman kazandıran yapay zekâ alışkanlıklarını.</p>" }).replace("Bu programın ilk dönemi.", "Bunlar programların ilk dönemi.")}
${cmp}
${L.socialStrip("Eğitimlerdeki yaklaşımın küçük parçalarını her gün ücretsiz paylaşıyorum: yapay zekâ ipuçları, ücretsiz araçlar, kod yazdırma alışkanlıkları, içerik üretimi. Para vermeden önce oradan başla; anlatımım sana uyuyorsa burada derinleşiriz.", n(6, "Ücretsiz kaynaklar"))}
${L.faqHtml(faq, "sss", "Sık sorulan sorular", n(7, "SSS"))}
<section class="section section--tight">
  <div class="container">
    <div class="cta-band">
      <span class="eyebrow">Son söz</span>
      <h2>Karar vermeden önce konuşalım.</h2>
      <p class="lead" style="margin:0">15 dakikalık ücretsiz bir görüşmede hedefini dinlerim. Programlarımdan biri sana uymuyorsa bunu açıkça söylerim.</p>
      <div class="cta-row"><a class="btn btn--wa btn--lg" data-wa="Merhaba Ömer, eğitimlerle ilgili 15 dakikalık bir ön görüşme yapmak istiyorum." href="https://wa.me/905535846263">${L.ICON.WA} WhatsApp'tan yaz</a><a class="btn btn--ghost btn--lg" data-mail="Eğitimler hakkında" href="mailto:omerfarukermis171@gmail.com">${L.ICON.MAIL} E-posta gönder</a></div>
    </div>
  </div>
</section>
</main>
` + L.foot();

L.write("egitim/index.html", html);
