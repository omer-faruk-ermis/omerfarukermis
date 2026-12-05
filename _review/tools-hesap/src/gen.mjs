/* Hesaplama/finans araç sayfası üreticisi.
   node _review/tools-hesap/src/gen.mjs [slug...]  → /<slug>/index.html yazar
   Sonra: node _scripts/build.mjs <slug...> (header/footer/related doldurur)
   Her sayfanın içeriği pages/<slug>.mjs içinde; FAQ hem görünür hem JSON-LD'ye aynı metinle yazılır. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../../..");
const SITE = "https://www.omerfarukermis.com";

const ICON = {
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
  print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/></svg>',
  csv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3v12m0 0l-4-4m4 4l4-4"/><path d="M4 17v3h16v-3"/></svg>',
  reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 3v6h6"/></svg>'
};
export function actions(o = {}) {
  return `<div class="hc-actions" role="group" aria-label="Sonuç işlemleri">
            <button type="button" class="btn btn--ghost btn--sm" data-act="copy">${ICON.copy}Sonucu kopyala</button>
            <button type="button" class="btn btn--ghost btn--sm" data-act="share">${ICON.link}Paylaşım linki</button>
            ${o.csv ? `<button type="button" class="btn btn--ghost btn--sm" data-act="csv">${ICON.csv}CSV indir</button>` : ""}
            <button type="button" class="btn btn--ghost btn--sm" data-act="print">${ICON.print}Yazdır</button>
            <button type="button" class="btn btn--ghost btn--sm" data-act="reset">${ICON.reset}Sıfırla</button>
          </div>`;
}

const strip = (h) => h.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const jsonStr = (s) => JSON.stringify(s);

function page(s) {
  const url = `${SITE}/${s.slug}/`;
  const catName = s.cat === "finans" ? "Finans" : "Hesaplama";
  const catHash = s.cat === "finans" ? "finans" : "hesaplama";
  const ld = `{"@context":"https://schema.org","@graph":[
{"@type":"WebApplication","name":${jsonStr(s.appName)},"url":"${url}","description":${jsonStr(s.desc)},"applicationCategory":"${s.appCategory || "UtilitiesApplication"}","operatingSystem":"Web","inLanguage":"tr","isAccessibleForFree":true,"offers":{"@type":"Offer","price":"0","priceCurrency":"TRY"},"author":{"@type":"Person","name":"Ömer Faruk Ermiş","url":"${SITE}/"}},
{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Araçlar","item":"${SITE}/araclar/"},{"@type":"ListItem","position":2,"name":${jsonStr(s.crumb)},"item":"${url}"}]},
{"@type":"FAQPage","mainEntity":[
${s.faqs.map(([q, a]) => `{"@type":"Question","name":${jsonStr(strip(q))},"acceptedAnswer":{"@type":"Answer","text":${jsonStr(strip(a))}}}`).join(",\n")}
]}]}`;

  const P = "/assets/js/";
  const scripts = [
    `<script src="${P}site-config.js" defer></script>`,
    `<script src="${P}core.js" defer></script>`,
    s.params ? `<script src="${P}tr-params-2026.js" defer></script>` : "",
    ...(s.calc || []).map((c) => `<script src="${P}calc/${c}.js" defer></script>`),
    `<script src="${P}calc/kit.js" defer></script>`
  ].filter(Boolean).join("\n");

  const paramsPanel = s.paramsList ? `
        <div class="panel hc-params" id="parametreler">
          <h2 class="panel-title" style="margin:0">Parametreler: 2026</h2>
          <p class="mono" style="margin:0">Son güncelleme: <span data-p-updated>6 Kasım 2026</span></p>
          <ul>
            ${s.paramsList.map((p) => `<li>${p}</li>`).join("\n            ")}
          </ul>
          <p class="hc-disclaimer">Kaynaklar: ${s.sources.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener nofollow">${t}</a>`).join(" · ")}. Tüm oranlar tek dosyadan (<code>tr-params-2026.js</code>) okunur.</p>
        </div>` : "";

  const disclaimer = s.disclaimer || "Sonuçlar bilgi amaçlıdır; resmî işlemlerde işverenin, muhasebecin ya da ilgili kurumla doğrula.";

  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${s.title}</title>
<meta name="description" content="${s.desc}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#15171c">
<meta property="og:type" content="website">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="Ücretsiz Araçlar · omerfarukermis.com">
<meta property="og:title" content="${s.ogTitle || s.title}">
<meta property="og:description" content="${s.ogDesc || s.desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/og/${s.slug}.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap">
<link rel="stylesheet" href="/assets/css/core.css">
<link rel="stylesheet" href="/assets/css/hesap-tools.css">
<script>try{var r=document.documentElement,t=localStorage.getItem("theme");if(t)r.setAttribute("data-theme",t);else if(r.dataset.defaultTheme!=="dark"&&matchMedia("(prefers-color-scheme: light)").matches)r.setAttribute("data-theme","light")}catch(e){}</script>
<script type="application/ld+json">
${ld}
</script>${s.style ? `\n<style>\n${s.style.trim()}\n</style>` : ""}
</head>
<body>
<!--@header-tools--><!--/@header-tools-->
<main id="main">
  <div class="container">
    <section class="tool-hero">
      <ol class="breadcrumb"><li><a href="/araclar/">Araçlar</a></li><li><a href="/araclar/#${catHash}">${catName}</a></li><li>${s.crumb}</li></ol>
      <h1>${s.h1}</h1>
      <p class="lead">${s.lead}</p>${s.paramsList ? `
      <p class="hc-fresh">2026 parametreleri · güncelleme 6 Kasım 2026 · <a href="#parametreler">kaynaklar ↓</a></p>` : ""}
    </section>

    <div class="tool-shell">
      <div class="tool-main">
        <div class="panel${s.panelClass ? " " + s.panelClass : ""}" data-tool="${s.slug}">
${s.tool.replace(/%%ACTIONS%%/g, actions()).replace(/%%ACTIONS_CSV%%/g, actions({ csv: true }))}
          <p class="hc-print-note">${s.appName} · ${url} · Sonuçlar bilgi amaçlıdır.</p>
        </div>
${s.after || ""}
        <div data-ad="banner" data-ad-context="${s.adContext || "hesap"}"></div>

        <article class="prose">
${s.prose.trim()}
        </article>

        <section aria-labelledby="sss">
          <h2 id="sss">Sık sorulan sorular</h2>
          <div class="faq">
${s.faqs.map(([q, a]) => `            <details><summary>${q}</summary><p>${a}</p></details>`).join("\n")}
          </div>
        </section>
      </div>

      <aside class="tool-aside">${paramsPanel}
${s.aside || ""}
        <div data-ad="card" data-ad-context="${s.adContext || "hesap"}"></div>
        <p class="hc-disclaimer">${disclaimer}</p>
      </aside>
    </div>

    <section class="section--tight">
      <h2>${s.cat === "finans" ? "Diğer finans ve maaş araçları" : "Diğer hesaplama araçları"}</h2>
      <!--@related:${s.cat}--><!--/@related:${s.cat}-->
    </section>
  </div>
</main>
<!--@footer-tools--><!--/@footer-tools-->
${scripts}
<script>
document.addEventListener("DOMContentLoaded", function () {
${s.script.trim()}
});
</script>
</body>
</html>
`;
}

const EXM = await import(pathToFileURL(path.join(HERE, "extra-prose.mjs")).href + "?t=" + Date.now());
const EXTRA = {};
for (const k of new Set([...Object.keys(EXM.default), ...Object.keys(EXM.EXTRA2)])) EXTRA[k] = (EXM.default[k] || "") + (EXM.EXTRA2[k] || "");
const want = process.argv.slice(2);
const dir = path.join(HERE, "pages");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mjs") && (!want.length || want.includes(f.replace(/\.mjs$/, ""))));
for (const f of files) {
  const s = (await import(pathToFileURL(path.join(dir, f)).href + "?t=" + Date.now())).default;
  if (EXTRA[s.slug]) { const i = s.prose.lastIndexOf("\n          <p>"); s.prose = s.prose.slice(0, i) + EXTRA[s.slug] + s.prose.slice(i); }
  const out = path.join(ROOT, s.slug, "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page(s));
  const words = s.prose.replace(/<[^>]+>/g, " ").split(/\s+/).filter((t) => /[\wçğıöşüÇĞİÖŞÜ]/.test(t)).length;
  const warn = [s.title.length > 60 && "title>60", (s.desc.length < 140 || s.desc.length > 155) && "desc " + s.desc.length].filter(Boolean);
  console.log(`${s.slug}: prose ${words} kelime${warn.length ? " ⚠ " + warn.join(", ") : ""}`);
}
