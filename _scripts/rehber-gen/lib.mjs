/* Rehber (blog) üreteci — ortak şablon ve yardımcılar.
   Kullanım: node _scripts/rehber-gen/build.mjs  → rehber/<slug>/index.html + rehber/index.html
   Sonra MUTLAKA: node _scripts/build.mjs rehber  (header/footer partial'larını basar)
   Not: üreteç HTML'i sıfırdan yazar; HTML'de elle yapılan değişiklikler ezilir. Düzenlemeyi articles/*.mjs'de yap. */

export const SITE = "https://www.omerfarukermis.com";
export const DATE = "2026-11-06";
export const DATE_TR = "6 Kasım 2026";

export const CATS = {
  arac: { label: "Araç rehberleri", short: "Araç rehberi" },
  teknik: { label: "Teknik sorunlar", short: "Teknik sorun" },
  maas: { label: "Maaş & hak", short: "Maaş & hak" },
  davetiye: { label: "Davetiye", short: "Davetiye" },
  ai: { label: "Yapay zekâ", short: "Yapay zekâ" },
  youtube: { label: "YouTube", short: "YouTube" },
};

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export const strip = (h) => String(h).replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&[a-z]+;/g, " ").replace(/\s+/g, " ").trim();
export const words = (h) => strip(h).split(" ").filter(Boolean).length;

/* ---------- gövde içinde kullanılan bloklar ---------- */

/* Araç / teklif CTA bandı */
export function cta({ href, title, text, btn, eyebrow = "Ücretsiz araç", wa, ghost }) {
  const ext = wa ? `<a class="btn btn--wa btn--lg" data-wa="${esc(wa)}" href="https://wa.me/905535846263">WhatsApp'tan sor</a>` : "";
  const g = ghost ? `<a class="btn btn--ghost btn--lg" href="${ghost.href}">${esc(ghost.label)}</a>` : "";
  return `<aside class="cta-band rh-cta" aria-label="${esc(title)}">
<span class="eyebrow">${esc(eyebrow)}</span>
<p class="rh-cta-title">${title}</p>
<p class="rh-cta-text">${text}</p>
<div class="row"><a class="btn btn--primary btn--lg" href="${href}">${esc(btn)}</a>${g}${ext}</div>
</aside>`;
}

/* Bağlama uygun ev reklamı */
export function ad({ id, ctx, kind = "banner" } = {}) {
  return `<div class="rh-ad" data-ad="${kind}"${id ? ` data-ad-id="${id}"` : ""}${ctx ? ` data-ad-context="${ctx}"` : ""}></div>`;
}

export function note(html, kind = "info") {
  return `<div class="rh-note rh-note--${kind}">${html}</div>`;
}

export function steps(list) {
  return `<ol class="rh-steps">${list.map((s) => `<li>${typeof s === "string" ? s : `<strong>${s.t}</strong> ${s.d}`}</li>`).join("")}</ol>`;
}

export function table(head, rows, caption) {
  return `<div class="table-wrap"><table>${caption ? `<caption>${caption}</caption>` : ""}<thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

/* Kopyalanabilir davetiye sözleri. list: [{t:"metin\n2. satır", tag:"kısa"}] ; prefix: id ön eki */
let sozCounter = 0;
export function sozler(list, prefix) {
  return `<div class="soz-list">${list.map((s, i) => {
    const id = `${prefix}-${++sozCounter}`;
    const tag = s.tag ? `<span class="soz-tag">${esc(s.tag)}</span>` : "";
    return `<figure class="soz"><span class="soz-no mono">${String(i + 1).padStart(2, "0")}</span>${tag}<blockquote id="${id}">${esc(s.t.split(String.fromCharCode(13)).join("").trim())}</blockquote><button class="btn btn--sm btn--ghost soz-copy" type="button" data-copy="#${id}" aria-label="${i + 1}. metni kopyala">Kopyala</button></figure>`;
  }).join("")}</div>`;
}
export function resetSoz() { sozCounter = 0; }

/* ---------- sayfa şablonu ---------- */

const PERSON = {
  "@type": "Person",
  "@id": SITE + "/#person",
  name: "Ömer Faruk Ermiş",
  url: SITE + "/",
  jobTitle: "Yazılım geliştirici",
  sameAs: [
    "https://www.youtube.com/@ermisfaruk",
    "https://www.instagram.com/labfaruk",
    "https://www.threads.com/@labfaruk",
    "https://www.tiktok.com/@omerfarukermis",
    "https://github.com/omer-faruk-ermis",
  ],
};

function head({ title, desc, path, ogTitle, ogDesc, ogImage, jsonld, type = "article" }) {
  const url = SITE + path;
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#15171c">
<meta name="author" content="Ömer Faruk Ermiş">
<meta property="og:type" content="${type}">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="Ömer Faruk Ermiş">
<meta property="og:title" content="${esc(ogTitle || title)}">
<meta property="og:description" content="${esc(ogDesc || desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImage}">
${type === "article" ? `<meta property="article:published_time" content="${DATE}">\n<meta property="article:modified_time" content="${DATE}">\n` : ""}<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(ogTitle || title)}">
<meta name="twitter:description" content="${esc(ogDesc || desc)}">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap">
<link rel="stylesheet" href="/assets/css/core.css">
<link rel="stylesheet" href="/rehber/rehber.css">
<script>try{var r=document.documentElement,t=localStorage.getItem("theme");if(t)r.setAttribute("data-theme",t);else if(r.dataset.defaultTheme!=="dark"&&matchMedia("(prefers-color-scheme: light)").matches)r.setAttribute("data-theme","light")}catch(e){}</script>
<script type="application/ld+json">
${JSON.stringify(jsonld, null, 0).replace(/</g, "\\u003c")}
</script>
</head>
<body>
<!--@header--><!--/@header-->
`;
}

const foot = `<!--@footer--><!--/@footer-->
<script src="/assets/js/site-config.js" defer></script>
<script src="/assets/js/core.js" defer></script>
<script src="/rehber/rehber.js" defer></script>
</body>
</html>
`;

function slugify(s) {
  return s.toLocaleLowerCase("tr-TR").replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u").replace(/â/g, "a").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/* <h2>…</h2> → id ekle, TOC çıkar */
function withToc(body) {
  const toc = [];
  const used = new Set();
  const out = body.replace(/<h2(?:\s+id="([^"]+)")?>([\s\S]*?)<\/h2>/g, (m, id, inner) => {
    let i = id || slugify(strip(inner)).slice(0, 48);
    while (used.has(i)) i += "-2";
    used.add(i);
    toc.push({ id: i, text: strip(inner) });
    return `<h2 id="${i}">${inner}</h2>`;
  });
  return { html: out, toc };
}

function authorBox(a = {}) {
  return `<section class="rh-author" aria-labelledby="yazar-baslik">
<div class="rh-avatar" aria-hidden="true">ÖF</div>
<div>
<p class="eyebrow">Yazar</p>
<h2 id="yazar-baslik" class="rh-author-name">Ömer Faruk Ermiş</h2>
<p>Ankara'da kendi işini yapan bir yazılımcıyım. Şirket içi CRM ve yapay zekâ servisi geliştiriyorum, 15 yıldır içerik üretiyorum. Bu sitedeki ücretsiz araçları da kodu büyük ölçüde yapay zekâya yazdırıp kendim yöneterek kurdum. Rehberlerde, araçları yaparken ve kullanırken öğrendiklerimi yazıyorum.</p>
<p class="rh-author-links"><a href="/">Hakkımda</a> · <a href="https://www.youtube.com/@ermisfaruk" target="_blank" rel="noopener">YouTube @ermisfaruk</a> · <a href="https://www.instagram.com/labfaruk" target="_blank" rel="noopener">Instagram @labfaruk</a>${a.cat === "davetiye" ? ` · <a data-wa="Merhaba Ömer, davetiye rehberini okudum; dijital davetiye için bilgi almak istiyorum." href="https://wa.me/905535846263">Davetiye için WhatsApp</a>` : ""}</p>
</div>
</section>`;
}

function relCard(a) {
  return `<a class="rh-card" href="/rehber/${a.slug}/"><span class="rh-card-cat mono">${esc(CATS[a.cat].short)}</span><b>${esc(a.h1)}</b><span>${esc(a.cardText || a.desc)}</span></a>`;
}

/* Kategoriye göre varsayılan kapanış CTA'sı (makalede endCta yoksa). Pratik rehberlerde ücretsiz destek
   WhatsApp'ı yok; WhatsApp yalnız teklif/hizmet CTA'larında. */
const DEFAULT_END = {
  maas: cta({
    eyebrow: "Özel yazılım",
    href: "/yazilim/",
    title: "İşletmen için bordro ya da teklif paneli ister misin?",
    text: "Bordro, teklif ve fatura takibini Excel'den kendi paneline taşıyorum: çalışan ve müşteri listesi, otomatik hesap, PDF çıktısı. 2 haftalık sprintler, kaynak kod sende.",
    btn: "Yazılım hizmetini incele",
    wa: "Merhaba Ömer, rehberden geldim; işletmem için teklif/fatura takibi panelini konuşmak istiyorum.",
  }),
  youtube: cta({
    eyebrow: "Eğitim · YouTube",
    href: "/egitim/youtube-kanal-buyutme/",
    title: "Kanalını sistemle büyüt",
    text: "6 haftalık program: fikir, kanca, kurgu, kapak ve Shorts düzeni. Kendi kanalın üzerinden çalışıyoruz.",
    btn: "Programı incele",
    wa: "Merhaba Ömer, YouTube kanal büyütme eğitimi hakkında bilgi almak istiyorum.",
  }),
};

export function renderArticle(a, all) {
  const path = `/rehber/${a.slug}/`;
  const url = SITE + path;
  const { html: bodyHtml, toc } = withToc(a.body);
  const faqHtml = a.faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${f.a}</p></details>`).join("\n");
  const wc = words(a.short + bodyHtml + a.faq.map((f) => f.q + " " + f.a).join(" "));
  const mins = Math.max(3, Math.round(wc / 200));
  const related = (a.related || []).map((s) => all.find((x) => x.slug === s)).filter(Boolean);
  const ogImage = `${SITE}/assets/og/rehber-${a.slug}.png`;

  const graph = [
    {
      "@type": "Article",
      "@id": url + "#article",
      headline: a.h1,
      description: a.desc,
      image: ogImage,
      inLanguage: "tr",
      datePublished: DATE,
      dateModified: DATE,
      author: PERSON,
      publisher: { "@id": SITE + "/#person" },
      mainEntityOfPage: url,
      articleSection: CATS[a.cat].label,
      keywords: [a.keyword, ...(a.secondary || [])].join(", "),
      wordCount: wc,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana sayfa", item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: "Rehber", item: SITE + "/rehber/" },
        { "@type": "ListItem", position: 3, name: a.crumb || a.h1, item: url },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: strip(f.a) } })),
    },
  ];
  if (a.howto) {
    graph.push({
      "@type": "HowTo",
      name: a.howto.name,
      description: a.howto.desc || a.desc,
      totalTime: a.howto.time,
      tool: (a.howto.tools || []).map((t) => ({ "@type": "HowToTool", name: t })),
      step: a.howto.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.n, text: s.t, url: url + (s.anchor ? "#" + s.anchor : "") })),
    });
  }

  const tocList = toc.map((t) => `<li><a href="#${t.id}">${esc(t.text)}</a></li>`).join("") + `<li><a href="#sss">Sık sorulan sorular</a></li>`;

  return head({ title: a.title, desc: a.desc, path, ogTitle: a.ogTitle || a.h1, ogImage, jsonld: { "@context": "https://schema.org", "@graph": graph } }) +
`<main id="main" class="rh-main">
<div class="container">
<header class="rh-head">
<ol class="breadcrumb" aria-label="Konum"><li><a href="/">Ana sayfa</a></li><li><a href="/rehber/">Rehber</a></li><li><a href="/rehber/#${a.cat}">${esc(CATS[a.cat].label)}</a></li></ol>
<p class="rh-meta"><span class="tag tag--accent">${esc(CATS[a.cat].short)}</span><span class="mono">${mins} dk okuma</span><span class="mono">Güncellendi: <time datetime="${DATE}">${DATE_TR}</time></span></p>
<h1>${esc(a.h1)}</h1>
<p class="lead">${a.lead}</p>
<p class="rh-byline">Yazan <a href="#yazar-baslik">Ömer Faruk Ermiş</a> · yazılımcı, 15 yıllık içerik üreticisi</p>
</header>
<div class="rh-layout">
<article class="rh-article">
<section class="rh-short" aria-label="Kısa cevap">
<p class="rh-short-label mono">Kısa cevap</p>
${a.short}
</section>
<details class="rh-toc rh-toc--inline"><summary>İçindekiler</summary><ol>${tocList}</ol></details>
<div class="prose rh-prose">
${bodyHtml}
</div>
<section class="rh-faq" aria-labelledby="sss">
<h2 id="sss">Sık sorulan sorular</h2>
<div class="faq">
${faqHtml}
</div>
</section>
${a.endCta || DEFAULT_END[a.cat] || ""}
${authorBox(a)}
<p class="rh-disclaimer">${a.disclaimer || "Bu rehber bilgi amaçlıdır. Yazının son kontrol tarihi " + DATE_TR + "."}</p>
</article>
<aside class="rh-aside" aria-label="Yan bilgi">
<nav class="rh-toc rh-toc--side" aria-label="İçindekiler"><p class="rh-toc-title mono">İçindekiler</p><ol>${tocList}</ol></nav>
${a.sideTool ? `<a class="tool-card rh-sidetool" href="${a.sideTool.href}"><span class="ti">${esc(a.sideTool.icon)}</span><span><b>${esc(a.sideTool.name)}</b><span>${esc(a.sideTool.desc)}</span></span></a>` : ""}
<div data-ad="card"${a.adSide ? ` data-ad-id="${a.adSide}"` : ""}${a.adCtx ? ` data-ad-context="${a.adCtx}"` : ""}></div>
</aside>
</div>
${related.length ? `<section class="rh-related" aria-labelledby="ilgili"><h2 id="ilgili">İlgili rehberler</h2><div class="rh-grid">${related.map(relCard).join("")}</div></section>` : ""}
</div>
</main>
` + foot;
}

export function renderHub(all) {
  const path = "/rehber/";
  const url = SITE + path;
  const title = "Rehberler: Teknik Sorun, Maaş, Davetiye ve Yapay Zekâ";
  const desc = "Adım adım Türkçe rehberler: mikrofon ve kamera sorunları, ekran kaydı, PDF küçültme, maaş ve tazminat hesabı, davetiye sözleri, yapay zekâ ve YouTube.";
  const featured = all.filter((a) => a.featured).sort((a, b) => a.featured - b.featured);
  const graph = [
    { "@type": "CollectionPage", "@id": url + "#page", name: "Rehber", description: desc, url, inLanguage: "tr", author: { "@id": SITE + "/#person" }, dateModified: DATE,
      mainEntity: { "@type": "ItemList", itemListElement: all.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/rehber/${a.slug}/`, name: a.h1 })) } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Ana sayfa", item: SITE + "/" }, { "@type": "ListItem", position: 2, name: "Rehber", item: url }] },
  ];
  const counts = Object.fromEntries(Object.keys(CATS).map((k) => [k, all.filter((a) => a.cat === k).length]));
  const card = (a) => `<a class="rh-card" href="/rehber/${a.slug}/" data-cat="${a.cat}" data-q="${esc((a.h1 + " " + a.keyword + " " + (a.secondary || []).join(" ") + " " + a.desc).toLocaleLowerCase("tr-TR"))}"><span class="rh-card-cat mono">${esc(CATS[a.cat].short)}</span><b>${esc(a.h1)}</b><span>${esc(a.cardText || a.desc)}</span><span class="rh-card-go mono">${a.minutes} dk okuma →</span></a>`;
  return head({ title, desc, path, ogTitle: "Rehber · Ömer Faruk Ermiş", ogImage: SITE + "/assets/og/rehber.png", jsonld: { "@context": "https://schema.org", "@graph": graph }, type: "website" }) +
`<main id="main" class="rh-main">
<section class="rh-hub-hero bg-grid">
<div class="container">
<ol class="breadcrumb" aria-label="Konum"><li><a href="/">Ana sayfa</a></li><li>Rehber</li></ol>
<p class="eyebrow">Rehber · ${all.length} yazı · güncellendi ${DATE_TR}</p>
<h1 class="rh-hub-title"><span class="rh-hub-kw">Rehberler: teknik sorunlar, maaş, davetiye, yapay zekâ</span> Önce sorun, sonra <span class="hl">adım adım</span> çözüm.</h1>
<p class="lead">e-Devlet dosyayı kabul etmiyor mu, mikrofon sesi almıyor mu, maaşın neden düştü, davetiyeye ne yazacaksın? Her rehberde başta kısa cevap var, altında ekran ekran anlatım ve işi bitiren ücretsiz araç.</p>
<div class="rh-searchbar">
<label class="sr-only" for="rh-q">Rehberlerde ara</label>
<input id="rh-q" class="input" type="search" placeholder="Ara: pdf, mikrofon, kıdem, sünnet…" autocomplete="off">
</div>
</div>
</section>
<div class="container">
<section class="rh-featured" aria-labelledby="one-cikan">
<h2 id="one-cikan" class="rh-sec-title">Öne çıkanlar</h2>
<div class="rh-feat-grid">
${featured.map((a, i) => `<a class="rh-feat${i === 0 ? " rh-feat--big" : ""}" href="/rehber/${a.slug}/">${i === 0 && a.featStat ? `<span class="rh-feat-stat"><strong>${esc(a.featStat)}</strong><small class="mono">${esc(a.featNote || "")}</small></span>` : ""}<span class="rh-card-cat mono">${esc(CATS[a.cat].short)}</span><b>${esc(a.h1)}</b><span>${esc(a.cardText || a.desc)}</span><span class="rh-card-go mono">Oku →</span></a>`).join("\n")}
</div>
</section>
<section class="rh-all" aria-labelledby="tum-rehberler">
<div class="rh-all-head">
<h2 id="tum-rehberler" class="rh-sec-title">Tüm rehberler</h2>
<div class="seg rh-filters" role="group" aria-label="Kategoriye göre süz">
<button type="button" data-f="all" aria-pressed="true">Tümü <span class="mono muted">${all.length}</span></button>
${Object.entries(CATS).map(([k, c]) => `<button type="button" data-f="${k}" aria-pressed="false" id="${k}">${esc(c.label)} <span class="mono muted">${counts[k]}</span></button>`).join("\n")}
</div>
</div>
<p class="rh-count mono muted" aria-live="polite"></p>
<div class="rh-grid rh-grid--all">
${all.map(card).join("\n")}
</div>
<p class="rh-empty" hidden>Bu aramayla eşleşen rehber yok. Başka bir kelimeyle dene ya da <a href="/araclar/">ücretsiz araçlara</a> göz at.</p>
</section>
<div class="rh-hub-ad" data-ad="banner" data-ad-context="genel"></div>
<section class="cta-band rh-hub-cta" aria-labelledby="hub-cta">
<span class="eyebrow">Ücretsiz araçlar</span>
<h2 id="hub-cta">Rehberi okudun, işi araçla bitir.</h2>
<p class="muted">PDF, resim, ekran kaydı, mikrofon ve kamera testi, maaş, KDV, kura… Dosyaların sunucuya yüklenmez, her şey tarayıcında çalışır.</p>
<div class="row"><a class="btn btn--primary btn--lg" href="/araclar/">Tüm araçlar</a><a class="btn btn--ghost btn--lg" href="/egitim/">Eğitimler</a><a class="btn btn--ghost btn--lg" href="/davetiye/">Dijital davetiye</a></div>
</section>
</div>
</main>
` + foot;
}
