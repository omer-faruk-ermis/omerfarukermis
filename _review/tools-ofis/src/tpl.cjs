const fs = require("fs");
const ROOT = "C:/Youtube/omerfarukermis";
const SITE = "https://www.omerfarukermis.com";
const HUB = {
  pdf: { name: "PDF araçları", url: "/pdf-araclari/", rel: "Diğer PDF araçları" },
  gorsel: { name: "Resim araçları", url: "/resim-araclari/", rel: "Diğer resim araçları" }
};
const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
const UP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 15V4m0 0L7.5 8.5M12 4l4.5 4.5"/><path d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg>';
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = (s) => s.replace(/<[^>]+>/g, "");

function drop(o) {
  return `<div class="dropzone ft-drop" id="drop"${o.single ? " data-single" : ""} data-touch-title="${esc(o.touchTitle)}" data-touch-hint="${esc(o.touchHint)}">
            ${UP}
            <strong><span class="ft-t-main">${o.title}</span><span class="ft-t-add">${o.add || "+ Dosya ekle"}</span></strong>
            <p class="hint">${o.hint}</p>
            <span class="btn btn--primary">${o.btn}</span>
          </div>`;
}

function page(c) {
  const hub = HUB[c.cat], url = `${SITE}/${c.slug}/`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: c.appName, url, applicationCategory: "UtilitiesApplication", operatingSystem: "Web", browserRequirements: "Modern bir web tarayıcısı", inLanguage: "tr", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" }, featureList: c.features, author: { "@type": "Person", name: "Ömer Faruk Ermiş", url: SITE + "/" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Araçlar", item: SITE + "/araclar/" },
        { "@type": "ListItem", position: 2, name: hub.name, item: SITE + hub.url },
        { "@type": "ListItem", position: 3, name: c.crumb, item: url }] },
      { "@type": "FAQPage", mainEntity: c.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: strip(a) } })) }
    ]
  };
  const html = `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#15171c">
<meta property="og:type" content="website">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="Ücretsiz Araçlar · omerfarukermis.com">
<meta property="og:title" content="${esc(c.ogTitle)}">
<meta property="og:description" content="${esc(c.ogDesc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/og/${c.slug}.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&family=Space+Grotesk:wght@600;700&display=swap">
<link rel="stylesheet" href="/assets/css/core.css">
<link rel="stylesheet" href="/assets/css/filetools.css">
${c.preloadMeta ? `<meta name="ft-preload" content="${c.preloadMeta}">\n` : ""}<script>try{var r=document.documentElement,t=localStorage.getItem("theme");if(t)r.setAttribute("data-theme",t);else if(r.dataset.defaultTheme!=="dark"&&matchMedia("(prefers-color-scheme: light)").matches)r.setAttribute("data-theme","light")}catch(e){}</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
${c.style ? `<style>${c.style}</style>\n` : ""}</head>
<body>
<!--@header-tools--><!--/@header-tools-->
<main id="main">
  <div class="container">
    <section class="tool-hero">
      <ol class="breadcrumb"><li><a href="/araclar/">Araçlar</a></li><li><a href="${hub.url}">${hub.name}</a></li><li>${c.crumb}</li></ol>
      <h1>${c.h1}</h1>
      <p class="lead">${c.lead}</p>
      <ul class="ft-pills" aria-label="Öne çıkanlar"><li>${LOCK}Dosyaların cihazından çıkmaz</li>${c.pills.map((p) => `<li>${p}</li>`).join("")}</ul>
    </section>

    <div class="tool-shell">
      <div class="tool-main">
        <div class="panel">
          <div class="ft" id="tool">
          ${drop(c.drop)}
${c.work}
            <div id="st"></div>
            <p class="privacy-note">${LOCK}<span><b>Dosyaların cihazından çıkmaz.</b> ${c.privacy}</span></p>
          </div>
        </div>

        <div data-ad="banner" data-ad-context="${c.cat}"></div>

        <article class="prose">
${c.prose}
        </article>

        <section aria-labelledby="sss">
          <h2 id="sss">Sık sorulan sorular</h2>
          <div class="faq">
${c.faq.map(([q, a]) => `            <details><summary>${q}</summary><p>${a}</p></details>`).join("\n")}
          </div>
        </section>
      </div>

      <aside class="tool-aside">
        <div class="panel">
          <h2 class="panel-title">3 adımda</h2>
          <ol class="ft-steps">${c.steps.map((s) => `<li><span>${s}</span></li>`).join("")}</ol>
        </div>
        <div class="panel">
          <h2 class="panel-title">Bilmen gerekenler</h2>
          <ul class="ft-facts">${c.facts.map((s) => `<li>${s}</li>`).join("")}</ul>
        </div>
        <div data-ad="card" data-ad-context="${c.cat}"></div>
      </aside>
    </div>

    <section class="section--tight">
      <h2>${hub.rel}</h2>
      <!--@related:${c.cat}--><!--/@related:${c.cat}-->
    </section>
  </div>
</main>
<!--@footer-tools--><!--/@footer-tools-->
<script src="/assets/js/site-config.js" defer></script>
<script src="/assets/js/core.js" defer></script>
<script src="/assets/js/filetools.js" defer></script>
<script src="/assets/js/ofis.js" defer></script>
<script src="/${c.slug}/app.js" defer></script>
</body>
</html>
`;
  fs.mkdirSync(`${ROOT}/${c.slug}`, { recursive: true });
  fs.writeFileSync(`${ROOT}/${c.slug}/index.html`, html);
  const words = strip(c.prose).split(/\s+/).filter(Boolean).length;
  console.log(c.slug, "title", c.title.length, "desc", c.desc.length, "prose words", words);
}
module.exports = { page, drop };
