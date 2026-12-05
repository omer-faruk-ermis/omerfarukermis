/* Dönüştürücü + geliştirici araç sayfalarını üretir. SSS metni hem JSON-LD'ye hem görünür bölüme aynen yazılır.
   node _review/tools-donusturucu/src/gen.mjs [slug...]   sonra: node _scripts/build.mjs <slug...> */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import units from "./pages-units.mjs";
import dev from "./pages-dev.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const SITE = "https://www.omerfarukermis.com";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const CAT = { donusturucu: ["Çevirici araçlar", "/cevirici-araclar/", "Diğer çeviriciler"], gelistirici: ["Geliştirici araçları", "/gelistirici-araclari/", "Diğer geliştirici araçları"] };

function render(p) {
  const url = `${SITE}/${p.slug}/`;
  const cat = CAT[p.cat];
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: p.app, url, description: p.desc, applicationCategory: p.cat === "gelistirici" ? "DeveloperApplication" : "UtilitiesApplication", operatingSystem: "Web", inLanguage: "tr", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" }, author: { "@type": "Person", name: "Ömer Faruk Ermiş", url: SITE + "/" } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Araçlar", item: SITE + "/araclar/" }, { "@type": "ListItem", position: 2, name: p.crumb, item: url }] },
      { "@type": "FAQPage", mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };
  const ldText = JSON.stringify(ld).replace(/</g, "\\u003c").replace(/"@graph":\[/, '"@graph":[\n').replace(/\},\{"@type":"(BreadcrumbList|FAQPage)"/g, '},\n{"@type":"$1"');
  const css = ["/assets/css/core.css", "/assets/css/conv.css", ...(p.css || [])].map((h) => `<link rel="stylesheet" href="${h}">`).join("\n");
  const scripts = ["/assets/js/site-config.js", "/assets/js/core.js", ...(p.scripts || [])].map((s) => `<script src="${s}" defer></script>`).join("\n");
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#15171c">
<meta property="og:type" content="website">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="Ücretsiz Araçlar · omerfarukermis.com">
<meta property="og:title" content="${esc(p.ogTitle || p.title)}">
<meta property="og:description" content="${esc(p.ogDesc || p.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/og/${p.slug}.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap">
${css}
<script>try{var r=document.documentElement,t=localStorage.getItem("theme");if(t)r.setAttribute("data-theme",t);else if(r.dataset.defaultTheme!=="dark"&&matchMedia("(prefers-color-scheme: light)").matches)r.setAttribute("data-theme","light")}catch(e){}</script>
<script type="application/ld+json">
${ldText}
</script>${p.style ? `\n<style>${p.style}</style>` : ""}
</head>
<body>
<!--@header-tools--><!--/@header-tools-->
<main id="main">
  <div class="container">
    <section class="tool-hero">
      <ol class="breadcrumb"><li><a href="/araclar/">Araçlar</a></li><li><a href="${cat[1]}">${cat[0]}</a></li><li>${esc(p.crumb)}</li></ol>
      <h1>${p.h1}</h1>
      <p class="lead">${p.lead}</p>
    </section>

    <div class="tool-shell">
      <div class="tool-main">
        <div class="panel" data-tool="${p.slug}">
${p.tool.trim()}
        </div>

        <div data-ad="banner" data-ad-context="${p.ctx}"></div>

        <article class="prose">
${p.prose.trim()}
        </article>

        <section aria-labelledby="sss">
          <h2 id="sss">Sık sorulan sorular</h2>
          <div class="faq">
${p.faq.map(([q, a]) => `            <details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n")}
          </div>
        </section>
      </div>

      <aside class="tool-aside">
${(p.aside || "").trim()}
        <div data-ad="card" data-ad-context="${p.ctx}"></div>
      </aside>
    </div>

    <section class="section--tight">
      <h2>${cat[2]}</h2>
      <!--@related:${p.cat}--><!--/@related:${p.cat}-->
    </section>
  </div>
</main>
<!--@footer-tools--><!--/@footer-tools-->
${scripts}${p.js ? `
<script>
document.addEventListener("DOMContentLoaded", function () {
${p.js.trim()}
});
</script>` : ""}
</body>
</html>
`;
}

const pages = [...units, ...dev];
const only = process.argv.slice(2);
const words = (h) => h.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ").split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
for (const p of pages) {
  if (only.length && !only.includes(p.slug)) continue;
  const dir = path.join(ROOT, p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), render(p));
  const w = words(p.prose) + words(p.faq.flat().join(" "));
  const warn = [p.title.length > 60 && `title ${p.title.length}`, (p.desc.length < 140 || p.desc.length > 155) && `desc ${p.desc.length}`, (w < 450 || w > 900) && `kelime ${w}`].filter(Boolean);
  console.log(`${p.slug.padEnd(28)} kelime ${String(w).padStart(4)}  title ${p.title.length}  desc ${p.desc.length}${warn.length ? "  ⚠ " + warn.join(", ") : ""}`);
}
