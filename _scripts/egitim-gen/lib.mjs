import fs from "node:fs";
import path from "node:path";

export const ROOT = "C:/Youtube/omerfarukermis";
export const SITE = "https://www.omerfarukermis.com";
const icons = Object.fromEntries(fs.readFileSync(path.join(ROOT, "_partials/icons.txt"), "utf8").split(/\r?\n/).filter(Boolean).map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1)]));
export const ICON = icons;

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export const strip = (s) => String(s).replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
export const tl = (n) => new Intl.NumberFormat("tr-TR").format(n);
export const dur = (m) => { const h = Math.floor(m / 60), r = m % 60; return h ? `${h} sa${r ? " " + r + " dk" : ""}` : `${r} dk`; };
export const isoDur = (m) => `PT${Math.floor(m / 60) ? Math.floor(m / 60) + "H" : ""}${m % 60 ? (m % 60) + "M" : ""}`;

export const PHOTO = null; /* gerçek fotoğraf eklenince ör. "/assets/img/omer.webp" yaz (680x408) */

export const PERSON = { "@type": "Person", name: "Ömer Faruk Ermiş", url: SITE + "/", jobTitle: "Yazılım geliştirici ve içerik üreticisi", sameAs: ["https://www.youtube.com/@ermisfaruk", "https://www.instagram.com/labfaruk", "https://www.threads.com/@labfaruk", "https://www.tiktok.com/@omerfarukermis", "https://github.com/omer-faruk-ermis"] };

/* programlar arası ortak bilgi (hub, çapraz linkler, test) */
export const PROGRAMS = {
  yt: { name: "YouTube Kanal Büyütme Programı", short: "YouTube Kanal Büyütme", url: "/egitim/youtube-kanal-buyutme/", color: "#ff5a4e", art: "play", from: 3900, live: 7400, len: "6 hafta", line: "Fikir, başlık-kapak, izlenme süresi, shorts sistemi ve yapay zekâyla kurgu." },
  ai: { name: "Yapay Zekâ ile Verimlilik Eğitimi", short: "Yapay Zekâ ile Verimlilik", url: "/egitim/yapay-zeka-egitimi/", color: "#7cc7ff", art: "ai", from: 2900, live: 5900, len: "4 hafta", line: "ChatGPT, Claude ve Gemini ile belge, Excel, sunum ve araştırma işini hızlandır." },
  cc: { name: "Claude Code ile Yazılım Geliştirme", short: "Claude Code ile Yazılım", url: "/egitim/ai-ile-yazilim-gelistirme/", color: "#9be564", art: "code", from: 4400, live: 9900, len: "6 hafta", line: "Planla, yazdır, test et, yayına al: bir araç sitesi ve giriş yapılan küçük bir CRM." },
  oto: { name: "AI İçerik Üretim ve Otomasyon Sistemleri", short: "AI İçerik Otomasyonu", url: "/egitim/ai-icerik-otomasyonu/", color: "#ffb547", art: "flow", from: 4400, live: 9400, len: "6 hafta", line: "Senaryo, ses, görsel, kurgu ve zamanlanmış paylaşımı ajanlara bağla." },
  mn: { name: "Birebir Mentorluk", short: "Birebir Mentorluk", url: "/egitim/birebir-mentorluk/", color: "#f4f1ea", art: "mentor", from: 2500, len: "60 dk'dan", line: "Takıldığın tek bir konuya ya da aylık eşliğe, sana özel saat." },
};

export const ART = {
  play: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#15171C"/><rect x="22" y="30" width="76" height="50" rx="12" fill="#FF5A4E"/><path d="M53 44l18 11-18 11z" fill="#fff"/><rect x="22" y="90" width="76" height="4" rx="2" fill="#2c313b"/><rect x="22" y="90" width="46" height="4" rx="2" fill="#FF5A4E"/><circle cx="68" cy="92" r="5" fill="#FF5A4E"/></svg>',
  ai: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#15171C"/><rect x="18" y="26" width="84" height="14" rx="7" fill="#7CC7FF" opacity=".9"/><rect x="18" y="48" width="60" height="10" rx="5" fill="#F4F1EA" opacity=".55"/><rect x="18" y="64" width="76" height="10" rx="5" fill="#F4F1EA" opacity=".35"/><rect x="18" y="80" width="44" height="10" rx="5" fill="#F4F1EA" opacity=".2"/><circle cx="96" cy="88" r="9" fill="none" stroke="#7CC7FF" stroke-width="3"/></svg>',
  code: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#15171C"/><rect x="14" y="24" width="92" height="72" rx="8" fill="#1C1F26" stroke="#2c313b"/><circle cx="26" cy="35" r="3" fill="#FF6B5E"/><circle cx="36" cy="35" r="3" fill="#FFB547"/><circle cx="46" cy="35" r="3" fill="#9BE564"/><path d="M26 56l8 7-8 7" stroke="#9BE564" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="40" y="68" width="26" height="3" rx="1.5" fill="#F4F1EA"/></svg>',
  flow: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#15171C"/><rect x="12" y="30" width="24" height="24" rx="6" fill="#FFB547"/><rect x="48" y="30" width="24" height="24" rx="6" fill="none" stroke="#FFB547" stroke-width="2"/><rect x="84" y="30" width="24" height="24" rx="6" fill="none" stroke="#FFB547" stroke-width="2"/><rect x="84" y="70" width="24" height="24" rx="6" fill="none" stroke="#FFB547" stroke-width="2"/><rect x="48" y="70" width="24" height="24" rx="6" fill="#F4F1EA"/><path d="M36 42h12M72 42h12M96 54v16M84 82H72" stroke="#F4F1EA" stroke-width="2" opacity=".7"/></svg>',
  mentor: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#15171C"/><circle cx="44" cy="52" r="14" fill="none" stroke="#F4F1EA" stroke-width="4"/><circle cx="78" cy="52" r="14" fill="#9BE564"/><path d="M22 92c4-12 13-18 22-18s18 6 22 18M56 92c4-12 13-18 22-18s18 6 22 18" stroke="#F4F1EA" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/></svg>',
};

export function head({ title, desc, path: p, og, jsonld, style = "", extraHead = "" }) {
  const url = SITE + p;
  if (title.length > 60) console.warn("UZUN BAŞLIK", title.length, title);
  if (desc.length < 140 || desc.length > 155) console.warn("AÇIKLAMA UZUNLUĞU", desc.length, p);
  return `<!doctype html>
<html lang="tr" data-default-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#15171c">
<meta property="og:type" content="website">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="Ömer Faruk Ermiş">
<meta property="og:title" content="${esc(og.title)}">
<meta property="og:description" content="${esc(og.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/og/${og.slug}.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(og.title)}">
<meta name="twitter:description" content="${esc(og.desc)}">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap">
<link rel="stylesheet" href="/assets/css/core.css">
<link rel="stylesheet" href="/egitim/egitim.css">
<script>try{var r=document.documentElement,t=localStorage.getItem("theme");if(t)r.setAttribute("data-theme",t);else if(r.dataset.defaultTheme!=="dark"&&matchMedia("(prefers-color-scheme: light)").matches)r.setAttribute("data-theme","light")}catch(e){}</script>
<script type="application/ld+json">
${JSON.stringify({ "@context": "https://schema.org", "@graph": jsonld })}
</script>${extraHead}
${style ? `<style>\n${style.trim()}\n</style>` : ""}
</head>
<body>
<!--@header--><!--/@header-->
`;
}

export function foot(extraScript = "") {
  return `<!--@footer--><!--/@footer-->
<script src="/assets/js/site-config.js" defer></script>
<script src="/assets/js/core.js" defer></script>
<script src="/egitim/egitim.js" defer></script>${extraScript ? "\n" + extraScript.trim() : ""}
</body>
</html>
`;
}

export const crumbsLd = (items) => ({ "@type": "BreadcrumbList", itemListElement: items.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + p })) });
export const crumbsHtml = (items) => `<ol class="breadcrumb">${items.map(([name, p], i) => i < items.length - 1 ? `<li><a href="${p}">${esc(name)}</a></li>` : `<li aria-current="page">${esc(name)}</li>`).join("")}</ol>`;

export const faqLd = (faq) => ({ "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: strip(q), acceptedAnswer: { "@type": "Answer", text: strip(a) } })) });
export const faqHtml = (faq, id = "sss", title = "Sık sorulan sorular", num = "") => `<section class="section" id="${id}" aria-labelledby="${id}-t">
  <div class="container split">
    <header>${num}<h2 id="${id}-t">${title}</h2><p class="muted">Cevabını bulamadığın soruyu <a data-wa="Merhaba Ömer, eğitimle ilgili bir sorum var:" href="https://wa.me/905535846263">WhatsApp'tan</a> sor.</p></header>
    <div class="faq">
${faq.map(([q, a]) => `      <details><summary>${q}</summary><p>${a}</p></details>`).join("\n")}
    </div>
  </div>
</section>`;

export function socialStrip(text, num = "") {
  return `<section class="section" id="ucretsiz" aria-labelledby="ucretsiz-t">
  <div class="container free">
    <div class="sec-head" style="margin:0">${num}
      <h2 id="ucretsiz-t">Para vermeden önce <span class="hl">ücretsiz</span> başla</h2>
      <p>${text}</p>
    </div>
    <ul class="chan">
      <li><a href="https://www.youtube.com/@ermisfaruk" target="_blank" rel="noopener"><span class="ci yt">${ICON.YT}</span><span><b>YouTube <em>@ermisfaruk</em></b><span class="d">Uzun anlatımlar: araç denemeleri, yapay zekâ iş akışları, bu siteyi nasıl kurduğum.</span></span><span class="go">Kanala git ↗</span></a></li>
      <li><a href="https://www.instagram.com/labfaruk" target="_blank" rel="noopener"><span class="ci ig">${ICON.IG}</span><span><b>Instagram <em>@labfaruk</em></b><span class="d">Kaydetmelik kısa ipuçları ve karuseller. Hikâyelerde soru-cevap.</span></span><span class="go">Takip et ↗</span></a></li>
      <li><a href="https://www.threads.com/@labfaruk" target="_blank" rel="noopener"><span class="ci">${ICON.TH}</span><span><b>Threads <em>@labfaruk</em></b><span class="d">Yazılımcı hayatı, yapay zekâ haberleri ve sohbet. Soru sormanın en kolay yeri.</span></span><span class="go">Takip et ↗</span></a></li>
      <li><a href="https://www.tiktok.com/@omerfarukermis" target="_blank" rel="noopener"><span class="ci tt">${ICON.TT}</span><span><b>TikTok <em>@omerfarukermis</em></b><span class="d">60 saniyede bir araç, bir taktik. Bilmediğin ücretsiz siteler.</span></span><span class="go">İzle ↗</span></a></li>
    </ul>
  </div>
</section>`;
}

export function others(self, num = "") {
  return `<section class="section section--tight" aria-labelledby="diger-t">
  <div class="container">
    <div class="row between" style="margin-bottom:18px">${num ? `<div>${num}` : "<div>"}<h2 id="diger-t" style="margin:6px 0 0;font-size:var(--fs-2xl)">Diğer programlar</h2></div><a class="link-arrow" href="/egitim/">Tüm eğitimler</a></div>
    <div class="others">
${Object.entries(PROGRAMS).filter(([k]) => k !== self).map(([k, p]) => `      <a class="other" href="${p.url}" style="--oc:${p.color}"><small>${k === "mn" ? `60 dk · ${tl(p.from)} TL'den` : `${p.len} · kayıt ${tl(p.from)} TL · canlı ${tl(p.live)} TL`}</small><b>${p.short}</b><span>${p.line}</span></a>`).join("\n")}
    </div>
  </div>
</section>`;
}

export function instructor({ num = "", lead, body, quote = "Yazılımcıyım. Yapay zekâyla iş yapmanın pratik tarafını anlatıyorum.", honest = true }) {
  return `<section class="section" id="egitmen" aria-labelledby="egitmen-t">
  <div class="container inst">
    <div class="inst-card">
      ${PHOTO ? `<img class="inst-photo" src="${PHOTO}" alt="Ömer Faruk Ermiş" width="680" height="408" loading="lazy">` : `<div class="inst-mono" aria-hidden="true"><b>ÖF<i>.</i></b><small>@labfaruk · Ankara</small></div>`}
      <ul class="inst-facts">
        <li><b>İlk yıllar</b><span>İlk videolarımın çoğu kimseye ulaşmadı. Neyin işe yaradığını tahminle değil, deneye deneye öğrendim.</span></li>
        <li><b>15 yıl</b><span>Aynı hesapta bir video patlar, bir başkası 50'de kalır. Farkı yaratanı 15 yılda deneye deneye öğrendim.</span></li>
        <li><b>Bugün</b><span>Şirket içi CRM ve yapay zekâ servisi geliştiriyorum. Kodun çoğunu yapay zekâ yazıyor, kararları ben veriyorum.</span></li>
        <li><b>Sistem</b><span>Kendi kanallarım için senaryodan paylaşıma uzanan, ajanlarla çalışan bir video hattı kurdum. Bu site de o yöntemle yapıldı.</span></li>
      </ul>
    </div>
    <div>
      <div class="sec-head" style="margin-bottom:18px">${num}<h2 id="egitmen-t">Eğitmen: Ömer Faruk Ermiş</h2></div>
      <div class="prose">
        <p>${lead}</p>
        ${body}
      </div>
      <blockquote>“${quote}”</blockquote>
      <div class="row"><a class="btn btn--ghost btn--sm" href="https://www.youtube.com/@ermisfaruk" target="_blank" rel="noopener">${ICON.YT} Videolarım</a><a class="btn btn--ghost btn--sm" href="https://github.com/omer-faruk-ermis" target="_blank" rel="noopener">${ICON.GH} GitHub</a><a class="btn btn--ghost btn--sm" href="/">Hakkımda</a></div>
      ${honest ? `<p class="honest">Bu programın ilk dönemi. Sayfada öğrenci yorumu ya da “bin kişi katıldı” gibi bir sayı yok, çünkü henüz mezun yok. Uydurmak yerine boş bırakmayı seçtim. İlk dönemden sonra, izin veren katılımcıların gerçek sonuçlarını buraya ekleyeceğim.</p>` : ""}
    </div>
  </div>
</section>`;
}

export function costBox({ title = "Ek maliyetler: program fiyatına dahil olmayanlar", sub, rows, note }) {
  return `<section class="section section--tight" id="ek-maliyet" aria-labelledby="ek-maliyet-t">
  <div class="container">
    <div class="costs">
      <div><span class="sec-num">Şeffaf hesap</span><h2 id="ek-maliyet-t">${title}</h2><p>${sub}</p></div>
      <table>
        <tr><th>Kalem</th><th>Yaklaşık tutar</th><th>Not</th></tr>
${rows.map(([a, b, c]) => `        <tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join("\n")}
      </table>
      <p class="costs-note">${note}</p>
    </div>
  </div>
</section>`;
}

export function guarantee(num = "", o = {}) {
  return `<section class="section section--tight" id="iade" aria-labelledby="iade-t">
  <div class="container">
    <div class="guar">
      <svg viewBox="0 0 180 180" aria-hidden="true">
        <g class="rot"><path id="gpath" d="M90 90 m-70 0 a70 70 0 1 1 140 0 a70 70 0 1 1 -140 0" fill="none"/><text font-family="JetBrains Mono, monospace" font-size="11.5" fill="currentColor"><textPath href="#gpath" textLength="430" lengthAdjust="spacing">KOŞULSUZ İADE · SEBEP SORULMAZ · 14 GÜN ·</textPath></text></g>
        <circle cx="90" cy="90" r="52" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 5"/>
        <text x="90" y="92" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="44" fill="currentColor">14</text>
        <text x="90" y="114" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="2" fill="currentColor">GÜN</text>
      </svg>
      <div>${num}
        <h2 id="iade-t">${o.title || "14 gün içinde vazgeçersen paranın tamamı iade"}</h2>
        <p>${o.text || "Ödemeden sonraki 14 gün içinde “bu bana göre değil” dersen ücretin tamamını geri gönderirim. Kayıtları açmış, canlı derse katılmış olman fark etmez. Sebep sormam, form doldurtmam."}</p>
        <ol>
${(o.items || ["WhatsApp'tan ya da e-postayla “iade istiyorum” yaz.", "İade, ödemeyi yaptığın yönteme en geç 7 iş günü içinde yapılır.", "Dönem topluluğundan ve kayıtlardan erişimin kapanır. Hepsi bu."]).map((x) => `          <li>${x}</li>`).join("\n")}
        </ol>
        <p style="margin:.8em 0 0;font-size:var(--fs-sm)" class="muted">Bu garanti, mesafeli satışlardaki yasal cayma hakkının üstüne verdiğim kendi sözüm; yasal haklarını kısıtlamaz.</p>
      </div>
    </div>
  </div>
</section>`;
}

export function pricing({ course, tiers, num = "", title = "Fiyatlar ve paketler", sub, note, lbl = "İlk dönem fiyatı", msgPrice = "ilk dönem " }) {
  return `<section class="section" id="fiyat" aria-labelledby="fiyat-t">
  <div class="container">
    <div class="sec-head">${num}<h2 id="fiyat-t">${title}</h2><p>${sub}</p></div>
    <div class="tiers">
${tiers.map((t) => {
    const msg = `Merhaba Ömer, ${course} – ${t.name} paketi (${msgPrice}${tl(t.price)} TL) için ön kayıt yaptırmak / bilgi almak istiyorum.`;
    return `      <article class="tier${t.featured ? " is-featured" : ""}" aria-labelledby="tier-${t.key}">
        ${t.featured ? `<span class="tier-flag">${t.flag || "Önerilen"}</span>` : ""}
        <div><h3 id="tier-${t.key}">${t.name}</h3><p class="for">${t.for}</p></div>
        <div class="price"><span class="lbl">${t.lbl || lbl}</span><span class="now">${tl(t.price)}<small> TL${t.per ? " " + t.per : ""}</small></span>${t.was ? `<span class="was">İkinci dönemden itibaren ${tl(t.was)} TL</span>` : `<span class="was">${t.wasNote || "&nbsp;"}</span>`}</div>
        <ul>
${t.feats.map((f) => `          <li${f.startsWith("+") ? ' class="plus"' : ""}>${f.replace(/^\+/, "")}</li>`).join("\n")}
        </ul>
        <div class="acts">
          <a class="btn ${t.featured ? "btn--primary" : "btn--ghost"} btn--block btn--lg" data-wa="${esc(msg)}" href="https://wa.me/905535846263">Ön kayıt / bilgi al</a>
          <span class="alt"><a href="#on-kayit" data-pick-tier="${esc(t.name)}">Formla ön kayıt</a> · <a data-mail="${esc(course + " – " + t.name + " paketi hakkında")}" href="mailto:omerfarukermis171@gmail.com">e-posta</a></span>
        </div>
      </article>`;
  }).join("\n")}
    </div>
    <p class="price-note">${note || "Fiyatlar Türk lirasıdır; kişisel ya da şirket adına fatura kesilir. Ödeme havale/EFT ya da kredi kartıyla, taksit seçeneği ön kayıt görüşmesinde netleşir. İlk dönem fiyatı programın ilk kez açılmasından kaynaklanıyor; ikinci dönemden itibaren kartlarda yazan fiyat uygulanır. Kayıt paketinden canlı döneme geçersen ödediğin tutar düşülür."}</p>
  </div>
</section>`;
}

export function prereg({ course, tiers, levels, goalPh, num = "", intro, title = "Ön kayıt formu", lvlLabel = "Seviyen", goalLabel = "Bu programdan ne bekliyorsun?", steps }) {
  return `<section class="section" id="on-kayit" aria-labelledby="on-kayit-t">
  <div class="container prereg">
    <div>
      <div class="sec-head" style="margin:0">${num}<h2 id="on-kayit-t">${title}</h2><p>${intro || "Ödeme yok, taahhüt yok. Formu doldurunca mesajın WhatsApp'ta hazır açılır; göndermek senin elinde."}</p></div>
      <ol class="prereg-steps">
${(steps || ["<span><b>Formu doldur</b>Bilgilerin bu sayfada hiçbir yere kaydedilmez, yalnızca mesaj metnine yazılır.</span>","<span><b>En geç 2 iş günü içinde dönerim</b>İstersen 15 dakikalık ücretsiz bir tanışma görüşmesi yaparız; program sana uygun değilse bunu açıkça söylerim.</span>","<span><b>Dönem tarihi, ödeme ve fatura</b>İlk dönemin hedefi Ocak 2027; kesin tarih en az 2 hafta önce duyurulur. Kişisel ya da şirket adına fatura kesilir. Ödemeden sonra 14 günlük iade süren başlar.</span>"]).map((x) => `        <li>${x}</li>`).join("\n")}
      </ol>
    </div>
    <form class="panel pform" data-prereg="${esc(course)}" novalidate>
      <div class="two">
        <div class="field"><label for="pf-ad">Adın</label><input class="input" id="pf-ad" name="ad" autocomplete="name" required></div>
        <div class="field"><label for="pf-ilet">E-posta veya telefon</label><input class="input" id="pf-ilet" name="iletisim" autocomplete="email" inputmode="email" required></div>
      </div>
      <div class="field"><label for="pf-paket">İlgilendiğin paket</label>
        <select class="select" id="pf-paket" name="paket">
${tiers.map((t, i) => `          <option>${esc(t.name)}</option>`).join("\n")}
          <option selected>Henüz karar vermedim</option>
        </select>
      </div>
      <fieldset class="field" style="border:0;padding:0;margin:0"><legend class="label" style="margin-bottom:6px">${lvlLabel}</legend>
        <div class="lvl">
${levels.map((l, i) => `          <label><input type="radio" name="seviye" value="${esc(l)}"${i === 0 ? " checked" : ""}><span>${esc(l)}</span></label>`).join("\n")}
        </div>
      </fieldset>
      <div class="field"><label for="pf-hedef">${goalLabel}</label><textarea class="textarea" id="pf-hedef" name="hedef" placeholder="${esc(goalPh)}"></textarea></div>
      <p class="err" role="alert" aria-live="polite"></p>
      <div class="acts">
        <button class="btn btn--wa btn--lg" type="submit">${ICON.WA} WhatsApp'tan gönder</button>
        <button class="btn btn--ghost btn--lg" type="button" data-prereg-mail>${ICON.MAIL} E-postayla gönder</button>
      </div>
    </form>
  </div>
</section>`;
}

export function sticky({ name, from, live, course, label }) {
  return `<div class="sticky-cta" aria-hidden="true" role="region" aria-label="Hızlı ön kayıt">
  <div class="container">
    <div class="sc-info"><b>${esc(name)}</b><span>${label || `Kayıt <em>${tl(from)} TL</em> · canlı <em>${tl(live)} TL</em>`}<i> · 14 gün iade</i></span></div>
    <a class="btn btn--ghost btn--sm sc-link" href="#fiyat" tabindex="-1">Fiyatlar</a>
    <a class="btn btn--wa" data-wa="${esc(`Merhaba Ömer, ${course} için ön kayıt / bilgi almak istiyorum.`)}" href="https://wa.me/905535846263" tabindex="-1">${ICON.WA} Ön kayıt / bilgi al</a>
  </div>
</div>`;
}

export function curriculum({ mods, num = "", title = "Müfredat", sub, live }) {
  const lessons = mods.reduce((a, m) => a + m.lessons.length, 0);
  const mins = mods.reduce((a, m) => a + m.lessons.reduce((x, l) => x + l[1], 0), 0);
  const html = `<section class="section" id="mufredat" aria-labelledby="mufredat-t">
  <div class="container">
    <div class="sec-head">${num}<h2 id="mufredat-t">${title}</h2><p>${sub}</p></div>
    <div class="curr-top">
      <div class="curr-sum"><span><b>${mods.length}</b> modül</span><span><b>${lessons}</b> ders</span><span><b>${dur(mins)}</b> kayıt</span><span><b>${live}</b></span></div>
      <button class="btn btn--ghost btn--sm" type="button" data-toggle-all="#mods" aria-expanded="false">Tümünü aç</button>
    </div>
    <div class="mods" id="mods">
${mods.map((m, i) => {
    const mm = m.lessons.reduce((x, l) => x + l[1], 0);
    return `      <details class="mod"${i === 0 ? " open" : ""}>
        <summary><span class="mi">${m.id || "M" + i}</span><span class="mt">${m.title}<small>${m.sub}</small></span><span class="mm">${m.lessons.length} ders · ${dur(mm)}</span><span class="mc" aria-hidden="true"></span></summary>
        <div class="mod-body">
          <ol>
${m.lessons.map((l) => `            <li>${l[0]}<span>${l[1]} dk</span></li>`).join("\n")}
          </ol>
          <p class="out"><b>Çıktı</b>${m.out}</p>
        </div>
      </details>`;
  }).join("\n")}
    </div>
  </div>
</section>`;
  return { html, lessons, mins };
}

export function weekSection({ num = "", title = "Bir hafta nasıl geçer?", sub, days, incl }) {
  return `<section class="section" id="format" aria-labelledby="format-t">
  <div class="container">
    <div class="sec-head">${num}<h2 id="format-t">${title}</h2><p>${sub}</p></div>
    <div class="week">
${days.map((d, i) => `      <div style="--w:${(i + 1) / days.length}"><span class="d">${d[0]}</span><h3>${d[1]}</h3><p>${d[2]}</p></div>`).join("\n")}
    </div>
    <dl class="incl">
${incl.map(([k, v]) => `      <div><dt>${k}</dt><dd>${v}</dd></div>`).join("\n")}
    </dl>
  </div>
</section>`;
}

export function shiftSection({ num = "", title, sub, rows, now = "Şu an", then = "Program sonunda" }) {
  return `<section class="section" id="sorun" aria-labelledby="sorun-t">
  <div class="container">
    <div class="sec-head">${num}<h2 id="sorun-t">${title}</h2><p>${sub}</p></div>
    <div class="shift" role="table" aria-label="${esc(now)} ve ${esc(then)} karşılaştırması">
      <div class="shift-row shift-head" role="row"><span role="columnheader">#</span><span role="columnheader">${now}</span><span aria-hidden="true"></span><span role="columnheader">${then}</span></div>
${rows.map((r, i) => `      <div class="shift-row" role="row"><span class="n" role="cell">${String(i + 1).padStart(2, "0")}</span><span class="now" role="cell">${r[0]}</span><span class="arrow" aria-hidden="true">→</span><span class="then" role="cell">${r[1]}</span></div>`).join("\n")}
    </div>
  </div>
</section>`;
}

export function fitSection({ num = "", title = "Bu program kimin için?", yes, no, sub = "Yanlış kişiye satılan eğitim iki tarafın da vaktini yer. Kendini aşağıdaki listede bulamıyorsan bu programı alma." }) {
  return `<section class="section" id="kimin-icin" aria-labelledby="kimin-t">
  <div class="container">
    <div class="sec-head">${num}<h2 id="kimin-t">${title}</h2><p>${sub}</p></div>
    <div class="fit">
      <div class="yes"><h3><i aria-hidden="true">+</i>Senin için, eğer</h3><ul>
${yes.map((y) => `        <li>${y}</li>`).join("\n")}
      </ul></div>
      <div class="no"><h3><i aria-hidden="true">–</i>Senin için değil, eğer</h3><ul>
${no.map((y) => `        <li>${y}</li>`).join("\n")}
      </ul></div>
    </div>
  </div>
</section>`;
}

export function buildSection({ num = "", title, sub, text, file, items }) {
  return `<section class="section" id="proje" aria-labelledby="proje-t">
  <div class="container build">
    <div>
      <div class="sec-head" style="margin-bottom:18px">${num}<h2 id="proje-t">${title}</h2><p>${sub}</p></div>
      <div class="prose">${text}</div>
    </div>
    <div class="deliver">
      <div class="deliver-head"><span>${file}</span><span>${items.length} çıktı</span></div>
      <ol>
${items.map(([b, s]) => `        <li><span><b>${b}</b><span>${s}</span></span></li>`).join("\n")}
      </ol>
    </div>
  </div>
</section>`;
}

export function heroSection({ crumbs, eyebrow, kicker, h1, lead, facts, ctaMsg, mailSubj, visual, note }) {
  return `<section class="c-hero" data-hero>
  <div class="container">
    ${crumbsHtml(crumbs)}
    <div class="c-hero-grid">
      <div>
        <span class="eyebrow">${eyebrow}</span>
        <h1>${kicker ? `<span class="kicker">${kicker}</span> ` : ""}${h1}</h1>
        <p class="lead">${lead}</p>
        <div class="cta-row">
          <a class="btn btn--primary btn--lg" data-wa="${esc(ctaMsg)}" href="https://wa.me/905535846263">${ICON.WA} Ön kayıt / bilgi al</a>
          <a class="btn btn--ghost btn--lg" data-mail="${esc(mailSubj)}" href="mailto:omerfarukermis171@gmail.com">${ICON.MAIL} E-posta ile sor</a>
          <a class="link-arrow" href="#mufredat" style="margin-left:6px">Müfredatı gör</a>
        </div>
        <dl class="facts">
${facts.map(([k, v]) => `          <div><dt>${k}</dt><dd>${v}</dd></div>`).join("\n")}
        </dl>
        <p class="cohort-note">${note || "İlk dönem hedefi Ocak 2027 · kesin tarih en az 2 hafta önce duyurulur · canlı grup en fazla 20 kişi"}</p>
      </div>
      <div>${visual}</div>
    </div>
  </div>
</section>`;
}

export function proseSection({ id = "rehber", num = "", title, html }) {
  return `<section class="section" id="${id}" aria-labelledby="${id}-t">
  <div class="container split">
    <header>${num}<h2 id="${id}-t" style="font-size:var(--fs-2xl)">${title}</h2></header>
    <article class="prose">
${html}
    </article>
  </div>
</section>`;
}

/* Course JSON-LD */
export function courseLd({ p, name, desc, teaches, level, prereq, weeks, liveHours, mins, tiers, path: pth }) {
  return {
    "@type": "Course", "@id": SITE + pth + "#course", name, description: desc, url: SITE + pth, inLanguage: "tr",
    provider: PERSON, creator: PERSON, educationalLevel: level, teaches, coursePrerequisites: prereq, isAccessibleForFree: false,
    hasCourseInstance: [{ "@type": "CourseInstance", name: name + " – İlk dönem", courseMode: "Online", courseWorkload: isoDur(mins + liveHours * 60),
      courseSchedule: { "@type": "Schedule", repeatFrequency: "Weekly", repeatCount: weeks, duration: "PT2H" }, instructor: PERSON, location: { "@type": "VirtualLocation", url: SITE + pth } }],
    offers: tiers.map((t) => ({ "@type": "Offer", name: t.name, category: "Paid", price: String(t.price), priceCurrency: "TRY", availability: "https://schema.org/PreOrder", url: SITE + pth + "#fiyat", seller: PERSON })),
  };
}

export function write(rel, html) {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  /* önceki derlemenin doldurduğu header/footer'ı koru diye işaretleri boş yazıyoruz; build.mjs doldurur */
  fs.writeFileSync(f, html);
  console.log("yazıldı:", rel, Math.round(html.length / 1024) + " KB", "· kelime ~" + strip(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, " ")).split(" ").length);
}
