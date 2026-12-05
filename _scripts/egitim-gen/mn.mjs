import * as L from "./lib.mjs";

const P = "/egitim/birebir-mentorluk/";
const NAME = "Birebir Mentorluk";
const n = (i, l) => `<span class="sec-num">§ ${i} · ${l}</span>`;

const tiers = [
  { key: "tek", name: "Tek seans", for: "Tek bir konuda takıldıysan", price: 2500, lbl: "Seans ücreti", wasNote: "60 dakika",
    feats: ["60 dakikalık online görüşme", "Seans öncesi kısa hazırlık formu", "İstersen seans kaydı", "Seans sonrası yazılı özet ve aksiyon listesi"] },
  { key: "uclu", name: "3 seans paketi", for: "Bir projeyi ya da kanalı birkaç adımda ilerletmek için", price: 6500, lbl: "Paket ücreti", wasNote: "Seans başı 2.167 TL", featured: true, flag: "En çok önerdiğim",
    feats: ["3 × 60 dakikalık görüşme", "3 ay içinde kullanılır", "Her seans sonrası yazılı özet", "+Seanslar arası 2 kısa yazılı soru hakkı", "Kullanılmayan seans iade edilir"] },
  { key: "aylik", name: "Aylık eşlik", per: "/ ay", for: "Düzenli bir dış göz ve hızlı dönüş isteyenler", price: 11900, lbl: "Aylık ücret", wasNote: "İstediğin ay bırakabilirsin",
    feats: ["4 × 60 dakikalık görüşme", "+Hafta içi WhatsApp'tan yazılı destek", "+En geç ertesi iş günü dönüş", "+Dosya, video ya da kod incelemesi", "Aylık hedef ve takip tablosu"] },
];

const faq = [
  ["Seans nasıl yapılıyor?", "Google Meet üzerinden, ekran paylaşarak. İstersen seansı kaydedip sana gönderiyorum; kayıt yalnızca sende kalır."],
  ["Seanstan önce ne hazırlamalıyım?", "Tarih netleşince 3 kısa soru gönderiyorum: ne yapıyorsun, nerede takıldın, seans sonunda ne olsun istiyorsun. Varsa kanal linkini, proje deposunu ya da örnek dosyanı paylaşırsın. Böylece ilk 10 dakikayı tanışmaya harcamayız."],
  ["Kodumu ya da videomu benim yerime yapar mısın?", "Mentorlukta hayır; birlikte yaparız ve nasıl yapıldığını öğrenirsin. İşin tamamen yapılmasını istiyorsan bu bir hizmet işi olur, yazılım hizmetleri sayfasına bakabilirsin."],
  ["Ücretsiz ön görüşme neden var?", "15 dakikada sorununun mentorlukla mı, bir eğitimle mi, yoksa bambaşka bir şeyle mi çözüleceğini anlıyoruz. Ben yardımcı olamayacaksam bunu baştan söylerim; ikimizin de vakti boşa gitmez."],
  ["Paket seanslarını ne kadar sürede kullanmalıyım?", "3 seans paketi 3 ay, aylık eşlik ise 30 gün içinde kullanılır. Kullanılmayan seanslar iade edilir."],
  ["Şirketim için danışmanlık alabilir miyim?", "Evet. Ekibe yapay zekâ eğitimi gerekiyorsa Yapay Zekâ ile Verimlilik programının ekip paketi, özel bir yazılım ya da otomasyon gerekiyorsa yazılım hizmetleri daha uygun olabilir. Emin değilsen ön görüşmede birlikte karar veririz."],
  ["Fatura kesiliyor mu?", "Evet, kişisel ya da şirket adına fatura kesilir. Ödeme havale/EFT ya da kredi kartıyla, seanstan önce yapılır."],
  ["Seanslar hangi saatlerde?", "Hafta içi akşamları ve cumartesi gündüzleri. Tam saati ön görüşmede birlikte seçiyoruz."],
  ["Seans işime yaramazsa ne olur?", "İlk seansın sonunda faydalı bulmazsan ücretin tamamını iade ederim. Paketlerde kullanılmamış seansların ücreti her zaman iade edilir."],
];

const topics = [
  ["01", "YouTube ve içerik", "Kanal teşhisi, başlık ve kapak, retention grafiğini birlikte okuma, shorts planı.", "/egitim/youtube-kanal-buyutme/", "#ff5a4e"],
  ["02", "Yapay zekâ ile iş", "İş akışını çıkarıp hangi adımın devredileceğine karar verme, prompt ve asistan kurulumu.", "/egitim/yapay-zeka-egitimi/", "#7cc7ff"],
  ["03", "Claude Code ve yazılım", "Projene birlikte bakma, takıldığın hata, CLAUDE.md düzeni, mimari karar.", "/egitim/ai-ile-yazilim-gelistirme/", "#9be564"],
  ["04", "İçerik otomasyonu", "Hat tasarımı, Remotion şablonu, maliyet ve hangi adımın otomatiğe bağlanacağı.", "/egitim/ai-icerik-otomasyonu/", "#ffb547"],
  ["05", "İşini yazılıma taşımak", "Excel'de dönen sürecin bir panele taşınması mantıklı mı, nasıl ve kaça?", "/yazilim/", "#f4f1ea"],
];

const visual = `<figure class="note" aria-label="Örnek seans notu: 60 dakikalık görüşmenin akışı ve aksiyon listesi">
  <div class="note-head"><span>Seans notu</span><span>60 dk · Meet</span></div>
  <ol class="note-agenda">
    <li><b>00:00</b>Durum: ne yapıyorsun, nerede takıldın</li>
    <li><b>00:10</b>Ekran paylaşımı: kanal, proje ya da iş akışı</li>
    <li><b>00:25</b>Teşhis: asıl sorun ne</li>
    <li><b>00:40</b>Birlikte uygulama</li>
    <li><b>00:55</b>Aksiyon listesi</li>
  </ol>
  <div class="note-todo" aria-hidden="true">
    <span class="note-lbl">Aksiyon listesi</span>
    <span class="nt on">Kapak şablonunu sadeleştir</span>
    <span class="nt on">CLAUDE.md'ye test kuralı ekle</span>
    <span class="nt">Haftalık 20 dk analiz rutini başlat</span>
  </div>
  <span class="note-stamp" aria-hidden="true">15 dk<br>ön görüşme<br><b>ücretsiz</b></span>
</figure>`;

const style = `
.note { position: relative; margin: 0 auto; max-width: 470px; background: #f4f1ea; color: #15171c; border-radius: 6px; padding: 26px 26px 24px 54px; transform: rotate(-1.6deg); box-shadow: 0 30px 60px -30px rgba(0,0,0,.7), 0 2px 0 rgba(0,0,0,.15);
  background-image: linear-gradient(90deg, transparent 38px, rgba(255,90,78,.45) 38px 39.5px, transparent 39.5px), repeating-linear-gradient(transparent 0 31px, rgba(21,23,28,.09) 31px 32px); }
.note::before { content: ""; position: absolute; top: -12px; left: 50%; width: 110px; height: 26px; margin-left: -55px; background: rgba(155,229,100,.55); transform: rotate(2deg); }
.note-head { display: flex; justify-content: space-between; font: 600 11px/1 var(--f-mono); text-transform: uppercase; letter-spacing: .1em; color: #5f656e; margin-bottom: 14px; }
.note-agenda { list-style: none; margin: 0 0 16px; padding: 0; }
.note-agenda li { display: grid; grid-template-columns: 52px 1fr; gap: 6px; font: 500 15px/32px var(--f-body); }
.note-agenda b { font: 600 12px/32px var(--f-mono); color: #3f8a17; }
.note-todo { display: grid; gap: 4px; padding-top: 6px; }
.note-lbl { font: 600 11px/1 var(--f-mono); text-transform: uppercase; letter-spacing: .1em; color: #5f656e; margin-bottom: 6px; }
.nt { display: flex; align-items: center; gap: 10px; font: 500 14.5px/28px var(--f-body); }
.nt::before { content: ""; width: 16px; height: 16px; border: 2px solid #15171c; border-radius: 4px; flex: none; }
.nt.on { color: #5f656e; text-decoration: line-through; text-decoration-color: #3f8a17; text-decoration-thickness: 2px; }
.nt.on::before { background: #3f8a17 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 8.5l3 3 6-7' fill='none' stroke='%23fff' stroke-width='2.2'/%3E%3C/svg%3E") center/12px no-repeat; border-color: #3f8a17; }
.note-stamp { position: absolute; right: -14px; bottom: -22px; width: 104px; height: 104px; border-radius: 50%; display: grid; place-items: center; text-align: center; font: 600 10.5px/1.25 var(--f-mono); text-transform: uppercase; letter-spacing: .04em; color: #15171c; background: #9be564; transform: rotate(10deg); box-shadow: 0 10px 20px -8px rgba(0,0,0,.5); }
.note-stamp b { font: 700 14px/1.3 var(--f-display); letter-spacing: -0.01em; }
@media (max-width: 520px) { .note { padding: 22px 18px 22px 46px; background-image: linear-gradient(90deg, transparent 32px, rgba(255,90,78,.45) 32px 33.5px, transparent 33.5px), repeating-linear-gradient(transparent 0 31px, rgba(21,23,28,.09) 31px 32px); } .note-agenda li { grid-template-columns: 46px 1fr; font-size: 14px; line-height: 1.45; padding: 6px 0; } .note-agenda b { line-height: 1.6; } .note-stamp { right: 4px; bottom: -58px; width: 84px; height: 84px; font-size: 9.5px; } .note { margin-bottom: 52px; } }
.topics { border-top: 1px solid var(--line); }
.topic { display: grid; grid-template-columns: 70px minmax(0, 1fr) minmax(0, 1.4fr) auto; gap: 20px; align-items: center; padding: 22px 0; border-bottom: 1px solid var(--line); text-decoration: none; position: relative; }
.topic::before { content: ""; position: absolute; left: 0; bottom: -1px; height: 2px; width: 0; background: var(--oc); transition: width .45s var(--ease); }
.topic:hover::before { width: 100%; }
.topic .tn { font: 600 var(--fs-sm)/1 var(--f-mono); color: var(--oc); }
.topic h3 { margin: 0; font-size: var(--fs-xl); }
.topic p { margin: 0; color: var(--text-2); font-size: var(--fs-sm); }
.topic .go { font: 600 var(--fs-xs)/1 var(--f-mono); color: var(--muted); white-space: nowrap; }
:root[data-theme="light"] .topic[style*="f4f1ea"] { --oc: #15171c !important; }
@media (max-width: 760px) { .topic { grid-template-columns: 44px minmax(0, 1fr); gap: 6px 12px; } .topic p { grid-column: 2; } .topic .go { grid-column: 2; } }
.compare td:first-child { color: var(--text); }
.compare td:last-child { white-space: nowrap; font-weight: 600; color: var(--text); }
`;

const topicsHtml = `<section class="section" id="konular" aria-labelledby="konular-t">
  <div class="container">
    <div class="sec-head">${n(1, "Konular")}<h2 id="konular-t">Hangi konularda yardımcı olabilirim?</h2><p>Beş alanda, kendi yaptığım ve her gün kullandığım işler üzerinden. Bunların dışında bir konuysa ön görüşmede açıkça söylerim.</p></div>
    <div class="topics">
${topics.map(([no, t, d, href, c]) => `      <a class="topic" href="${href}" style="--oc:${c}"><span class="tn">${no}</span><h3>${t}</h3><p>${d}</p><span class="go">ilgili sayfa →</span></a>`).join("\n")}
    </div>
  </div>
</section>`;

const process = L.weekSection({ num: n(2, "Süreç"), title: "Nasıl işliyor?", sub: "Yazışmadan seansa, seanstan yazılı özete. Her adım kısa ve belli.",
  days: [["Adım 1", "WhatsApp'tan yaz", "Konunu bir iki cümleyle anlat. Aşağıdaki form mesajı senin için hazırlar."], ["Adım 2", "15 dk ön görüşme", "Ücretsiz. Sorunun mentorlukla çözülür mü, birlikte karar veriyoruz."], ["Adım 3", "Hazırlık", "3 kısa soru ve varsa dosyaların. Seansın ilk dakikası doğrudan işe gider."], ["Adım 4", "Seans ve özet", "60 dakika ekran paylaşımı. Ertesi gün yazılı özet ve aksiyon listesi."]],
  incl: [["Platform", "Google Meet, ekran paylaşımlı. İstersen kayıt sende kalır."], ["Saatler", "Hafta içi akşamları ve cumartesi gündüzleri."], ["Hazırlık", "Seans öncesi kısa form; kanal linki, proje deposu ya da örnek dosya."], ["Sonrası", "Yazılı özet, aksiyon listesi ve konuştuğumuz kaynakların linkleri."], ["Gizlilik", "Paylaştığın dosya, kod ve veriler yalnızca seans için kullanılır, kimseyle paylaşılmaz."], ["Dil", "Türkçe. Yurt dışından da katılabilirsin."]] });

const fit = L.fitSection({ num: n(3, "Kimin için"), title: "Mentorluk kimin için?", sub: "Kendini aşağıdaki listede bulamıyorsan seans alma. Emin değilsen ücretsiz ön görüşmede birlikte anlarız.",
  yes: ["Belirli bir yerde takıldın ve bir dış gözün bir saatte açabileceğini düşünüyorsun.", "Bir programın tamamına ihtiyacın yok, kendi projen üzerinden ilerlemek istiyorsun.", "Bir karar vermen gerekiyor: hangi araç, hangi yol, yapmaya değer mi?", "Eğitimlerden birini aldın ve kendi işine uyarlarken destek istiyorsun.", "Düzenli bir dış göz ve hızlı dönüşle çalışmayı seviyorsun."],
  no: ["İşin senin yerine yapılmasını istiyorsan. Bu bir hizmet işi; yazılım hizmetleri sayfasına bak.", "Hukuki, mali ya da yatırım tavsiyesi arıyorsan.", "Hazırlık yapmadan, “bir bakalım” diye seans almak istiyorsan. Ücretsiz ön görüşme bunun için var.", "Garanti bir sonuç (abone, satış, gelir) bekliyorsan."] });

const prose = L.proseSection({ num: n(9, "Rehber"), title: "Birebir mentorluk mu, eğitim mi?", html: `
      <p>Bir konuda ilerlemek istediğinde iki yol var: bir programı baştan sona almak ya da takıldığın noktada birinden birebir destek almak. İkisi farklı ihtiyaçlara cevap veriyor ve yanlış olanı seçmek hem paraya hem vakte mal oluyor.</p>
      <p>Eğitim programları, bir beceriyi temelden kurmak için. Müfredat sıralı, ödevler birbirinin üstüne kurulu, grup içinde başkalarının hatalarından da öğreniyorsun. Mentorluk ise var olan bir işi ilerletmek için. Senin kanalın, senin projen, senin iş akışın üzerinde çalışıyoruz; genel konulara vakit harcamıyoruz.</p>
      <h3>Hangisi sana uygun?</h3>
      <table class="compare">
        <tr><th>Durumun</th><th>Önerim</th></tr>
        <tr><td>Konuya sıfırdan başlıyorum</td><td>Eğitim</td></tr>
        <tr><td>Bir işim var, tek bir yerde takıldım</td><td>Tek seans</td></tr>
        <tr><td>Bir projeyi birkaç adımda bitirmek istiyorum</td><td>3 seans paketi</td></tr>
        <tr><td>Sürekli üretiyorum, dış göz istiyorum</td><td>Aylık eşlik</td></tr>
        <tr><td>Eğitimi aldım, kendi işime uyarlayacağım</td><td>Canlı dönem + tek seans</td></tr>
      </table>
      <p>Kararsızsan <a href="/egitim/#test">eğitimler sayfasındaki 3 soruluk testi</a> çöz ya da doğrudan yaz; ön görüşmede birlikte karar verelim. Ücretsiz içeriklerle başlamak istersen <a href="https://www.youtube.com/@ermisfaruk" target="_blank" rel="noopener">YouTube kanalım</a> ve <a href="https://www.threads.com/@labfaruk" target="_blank" rel="noopener">Threads hesabım</a> iyi bir başlangıç.</p>` });

const crumbs = [["Ana sayfa", "/"], ["Eğitimler", "/egitim/"], ["Birebir Mentorluk", P]];
const desc = "Birebir mentorluk: YouTube, yapay zekâ, Claude Code ve içerik otomasyonunda takıldığın yeri online seansta çözelim. 60 dk 2.500 TL, ön görüşme ücretsiz.";
const service = {
  "@type": "Service", "@id": L.SITE + P + "#service", name: "Birebir Mentorluk ve Danışmanlık", serviceType: "Online mentorluk", description: desc, url: L.SITE + P,
  provider: L.PERSON, areaServed: { "@type": "Country", name: "Türkiye" }, availableChannel: { "@type": "ServiceChannel", serviceUrl: L.SITE + P, name: "Google Meet" }, inLanguage: "tr",
  offers: tiers.map((t) => ({ "@type": "Offer", name: t.name, price: String(t.price), priceCurrency: "TRY", availability: "https://schema.org/InStock", url: L.SITE + P + "#fiyat" })),
};
const html = L.head({
  title: "Birebir Mentorluk: Yapay Zekâ, Yazılım ve YouTube", desc, path: P,
  og: { slug: "egitim-mentorluk", title: "Birebir Mentorluk — Ömer Faruk Ermiş", desc: "Kanalın, projen ya da iş akışın için 60 dakikalık online seans. Yazılı özet ve aksiyon listesiyle." },
  jsonld: [service, L.crumbsLd(crumbs), L.faqLd(faq)],
  style,
}) + `<main id="main" class="edu pg-mn">
${L.heroSection({ crumbs, eyebrow: "Birebir · çevrim içi · 60 dk'dan", kicker: "Birebir mentorluk", h1: 'Takıldığın yeri <span class="hl">bir saatte</span> birlikte çözelim.',
  lead: "Bir eğitimi baştan sona almana gerek olmayabilir. Kanalın, yapay zekâ iş akışın, Claude Code projen ya da işini yazılıma taşıma fikrin için ekranını paylaş, birlikte bakalım. Görüşme sonunda elinde yazılı bir aksiyon listesi olur.",
  facts: [["Süre", "60 dk / seans"], ["Format", "Çevrim içi, Meet"], ["Sonrası", "Yazılı özet"], ["Ücret", "2.500 TL'den"]],
  ctaMsg: "Merhaba Ömer, birebir mentorluk için bilgi almak istiyorum. Konum: ", mailSubj: "Birebir mentorluk hakkında", visual,
  note: "15 dakikalık ön görüşme ücretsiz · ilk seans faydalı olmazsa ücret iade" }).replace('href="#mufredat"', 'href="#konular"').replace("Müfredatı gör", "Konuları gör")}
${topicsHtml}
${process}
${fit}
${L.instructor({ num: n(4, "Mentor"), honest: false,
  lead: "Şirket içi CRM ve yapay zekâ servisi geliştiren bir yazılımcıyım ve 15 yıldır içerik üretiyorum. Mentorlukta anlattığım her şey, kendi işimde her gün karşılaştığım problemlerden geliyor.",
  body: "<p>Seanslarda teori anlatmıyorum. Ekranını açıyoruz, senin kanalına, koduna ya da tablona bakıyoruz ve bir sonraki adımı birlikte atıyoruz. Bilmediğim bir konuysa bunu söylüyorum ve kimden ya da nereden öğrenebileceğini gösteriyorum.</p>" }).replace("Eğitmen: Ömer Faruk Ermiş", "Mentor: Ömer Faruk Ermiş")}
${L.pricing({ course: NAME, tiers, num: n(5, "Ücret"), title: "Seans ve paket ücretleri", lbl: "Ücret", msgPrice: "", sub: "Tek seansla başlayabilir, işine yararsa pakete geçebilirsin. Paket alırsan ilk seansın ücreti düşülür.", note: "Ücretler Türk lirasıdır. Ödeme, seans tarihi netleştiğinde seanstan önce yapılır; yöntemi ön görüşmede birlikte belirliyoruz. Aylık eşliği istediğin ay bırakabilirsin." })}
${L.guarantee("", { title: "İlk seans işine yaramazsa ücreti iade", text: "İlk seansın sonunda “bu bana faydalı olmadı” dersen ücretin tamamını geri gönderirim. Paketlerde kullanılmamış seansların ücreti her zaman iade edilir. Sebep sormam.", items: ["Seanstan sonraki 14 gün içinde WhatsApp'tan ya da e-postayla yaz.", "İade, ödemeyi yaptığın yönteme en geç 7 iş günü içinde yapılır.", "Aylık eşlikte bir sonraki ay için ödeme alınmaz; istediğin zaman bırakırsın."] })}
${L.prereg({ course: NAME, tiers, title: "Görüşme talep formu", lvlLabel: "Konun", levels: ["YouTube / içerik", "Yapay zekâ ile iş", "Claude Code / yazılım", "Otomasyon"], goalLabel: "Nerede takıldın, seans sonunda ne olsun istiyorsun?", goalPh: "Ör. Kanalımın izlenmeleri 3 aydır aynı; Claude Code ile yazdığım panel giriş kısmında hata veriyor...", num: n(6, "Talep"),
  intro: "Ödeme yok, taahhüt yok. Formu doldurunca mesajın WhatsApp'ta hazır açılır; ilk adım 15 dakikalık ücretsiz ön görüşme.",
  steps: ["<span><b>Formu doldur</b>Bilgilerin bu sayfada hiçbir yere kaydedilmez, yalnızca mesaj metnine yazılır.</span>", "<span><b>15 dakikalık ön görüşme</b>En geç 2 iş günü içinde dönüp ücretsiz bir ön görüşme planlarız.</span>", "<span><b>Seans tarihi ve ödeme</b>Mentorluk sana uygunsa tarihi seçeriz; ödeme seanstan önce yapılır.</span>"] })}
${L.socialStrip("Seans almadan önce yaklaşımımı tanımak istersen ücretsiz içeriklere bak. Birçok soru zaten bir videoda ya da gönderide cevaplanmış olabilir; seansı ona harcamana gerek kalmaz.", n(7, "Ücretsiz"))}
${prose}
${L.faqHtml(faq.map(([q, a]) => [q, a.replace("yazılım hizmetleri sayfasına bakabilirsin", '<a href="/yazilim/">yazılım hizmetleri</a> sayfasına bakabilirsin')]), "sss", "Sık sorulan sorular", n(8, "SSS"))}
${L.others("mn")}
</main>
${L.sticky({ name: "Birebir Mentorluk", from: 2500, course: NAME, label: "60 dk <em>2.500 TL</em> · ön görüşme ücretsiz" }).replace("<i> · 14 gün iade</i>", "")}
` + L.foot();

L.write("egitim/birebir-mentorluk/index.html", html);
