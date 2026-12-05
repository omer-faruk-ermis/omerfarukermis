/* Metin/zaman/eğlence araç sayfası üreteci.
   node _review/tools-metin-zaman/gen.mjs [slug...]
   Kaynak: src/<slug>.mjs → <slug>/index.html. Sayfa JS'i <slug>/app.js içinde (elle yazılır).
   Ardından: node _scripts/build.mjs <slug...> (header/footer/related doldurur). */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");
const SITE = "https://www.omerfarukermis.com";
const CAT = {
  metin: { label: "Metin", hash: "metin", related: "Diğer metin araçları", ad: "metin" },
  zaman: { label: "Tarih & zaman", hash: "zaman", related: "Diğer tarih ve zaman araçları", ad: "zaman" },
  eglence: { label: "Eğlence & karar", hash: "eglence", related: "Diğer eğlence ve çekiliş araçları", ad: "genel" },
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const words = (html) => html.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ").split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

function page(c) {
  const cat = CAT[c.cat];
  const url = `${SITE}/${c.slug}/`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: c.appName, url, applicationCategory: c.appCategory || "UtilitiesApplication", operatingSystem: "Web", inLanguage: "tr", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" }, author: { "@type": "Person", name: "Ömer Faruk Ermiş", url: SITE + "/" } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Araçlar", item: SITE + "/araclar/" }, { "@type": "ListItem", position: 2, name: c.crumb, item: url }] },
      { "@type": "FAQPage", mainEntity: c.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };
  const ldTxt = JSON.stringify(ld).replace(/</g, "\\u003c").replace(/\},\{"@type":"(BreadcrumbList|FAQPage)"/g, '},\n{"@type":"$1"');
  const scripts = (c.scripts || []).map((s) => `<script src="${s}" defer></script>`).join("\n");
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1${c.viewportExtra ? ", " + c.viewportExtra : ""}">
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.description)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#15171c">
<meta property="og:type" content="website">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="Ücretsiz Araçlar · omerfarukermis.com">
<meta property="og:title" content="${esc(c.ogTitle || c.title)}">
<meta property="og:description" content="${esc(c.ogDescription || c.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/og/${c.slug}.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap">
<link rel="stylesheet" href="/assets/css/core.css">
<script>try{var r=document.documentElement,t=localStorage.getItem("theme");if(t)r.setAttribute("data-theme",t);else if(r.dataset.defaultTheme!=="dark"&&matchMedia("(prefers-color-scheme: light)").matches)r.setAttribute("data-theme","light")}catch(e){}</script>
<script type="application/ld+json">
${ldTxt}
</script>
<style>
  .tool-main, .tool-aside { grid-template-columns: minmax(0, 1fr); min-width: 0; }
  @media (pointer: coarse) { .tool-shell .btn--sm, .tool-shell .icon-btn, .tool-shell .chip { min-height: 44px; } .tool-shell .icon-btn { min-width: 44px; } }
  ${c.style.trim()}
</style>
</head>
<body>
<!--@header-tools--><!--/@header-tools-->
<main id="main">
  <div class="container">
    <section class="tool-hero">
      <ol class="breadcrumb"><li><a href="/araclar/">Araçlar</a></li><li><a href="/araclar/#${cat.hash}">${cat.label}</a></li><li>${esc(c.crumb)}</li></ol>
      <h1>${c.h1}</h1>
      <p class="lead">${c.lead}</p>
    </section>

    <div class="tool-shell">
      <div class="tool-main">
${c.main.trim()}

        <div data-ad="banner" data-ad-context="${cat.ad}"></div>

        <article class="prose">
${c.prose.trim()}
        </article>

        <section aria-labelledby="sss">
          <h2 id="sss">Sık sorulan sorular</h2>
          <div class="faq">
${c.faq.map(([q, a]) => `            <details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n")}
          </div>
        </section>
      </div>

      <aside class="tool-aside">
${(c.aside || "").trim()}
        <div data-ad="card" data-ad-context="${cat.ad}"></div>
      </aside>
    </div>

    <section class="section--tight">
      <h2>${cat.related}</h2>
      <!--@related:${c.cat}--><!--/@related:${c.cat}-->
    </section>
  </div>
</main>
<!--@footer-tools--><!--/@footer-tools-->
<script src="/assets/js/site-config.js" defer></script>
<script src="/assets/js/core.js" defer></script>
${scripts}
</body>
</html>
`;
}

const srcDir = path.join(HERE, "src");
const only = process.argv.slice(2);
for (const f of fs.readdirSync(srcDir).filter((f) => f.endsWith(".mjs"))) {
  const slug = f.replace(/\.mjs$/, "");
  if (only.length && !only.includes(slug)) continue;
  const c = { slug, ...(await import(pathToFileURL(path.join(srcDir, f)).href + "?t=" + Date.now())).default };
  const html = page(c);
  fs.mkdirSync(path.join(ROOT, slug), { recursive: true });
  fs.writeFileSync(path.join(ROOT, slug, "index.html"), html);
  const warn = [];
  if (c.title.length > 60) warn.push(`title ${c.title.length}>60`);
  if (c.description.length < 140 || c.description.length > 155) warn.push(`desc ${c.description.length} (140-155)`);
  const w = words(c.prose);
  if (w < 400 || w > 900) warn.push(`prose ${w} kelime`);
  console.log(`${slug}: title ${c.title.length}, desc ${c.description.length}, prose ${w} kelime, faq ${c.faq.length}${warn.length ? "  ⚠ " + warn.join("; ") : ""}`);
}
