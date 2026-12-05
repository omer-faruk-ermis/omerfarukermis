/* PDF/görsel araç sayfası üretici. Kullanım: node _review/tools-pdf-gorsel/gen/build-pages.mjs [slug...]
   Sayfa verisi gen/p/<slug>.mjs içinde. Üretilen index.html sonrasında _scripts/build.mjs ile partial'lar basılır. */
export const SITE = "https://www.omerfarukermis.com";
const CAT = {
  pdf: { label: "PDF", anchor: "/araclar/#pdf", related: "Diğer PDF araçları" },
  gorsel: { label: "Görsel", anchor: "/araclar/#gorsel", related: "Diğer görsel araçları" },
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = (s) => String(s).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
export const UP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 15V4m0 0L7.5 8.5M12 4l4.5 4.5"/><path d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg>';

/* standart dropzone */
export function dropzone({ id = "drop", title, hint, btn = "Dosya seç", touchTitle, touchHint, addTitle = "+ Dosya ekle", single = false }) {
  const pdf = /PDF/.test(btn);
  touchTitle = touchTitle || (pdf ? (single ? "PDF dosyanı seç" : "PDF dosyalarını seç") : (single ? "Fotoğrafını seç" : "Resimlerini seç"));
  touchHint = touchHint || (pdf ? "Dosyalar, Drive ya da WhatsApp'tan" : "Galeriden ya da kameradan" + (single ? "" : " · birden fazla seçebilirsin"));
  return `<div class="dropzone ft-drop" id="${id}" data-touch-title="${touchTitle}" data-touch-hint="${touchHint}"${single ? " data-single" : ""}>
            ${UP}
            <strong><span class="ft-t-main">${title}</span><span class="ft-t-add">${addTitle}</span></strong>
            <p class="hint">${hint}</p>
            <span class="btn btn--primary">${btn}</span>
          </div>`;
}
/* mobilde kapalı gelen ayar kutusu; özet satırı filetools.js doldurur */
export const adv = (inner, title = "Ayarlar") => `<details class="ft-adv" open><summary><span>${title}</span><span data-sum></span></summary>${inner}</details>`;
/* ana düğme satırı -> mobilde ekranın altına yapışan eylem çubuğu */
export const actionbar = (btn) => `<div class="ft-actionbar">${btn}<span class="ft-mini" data-mini></span></div>`;
export function privacy(extra = "") {
  return `<p class="privacy-note">${LOCK}<span><b>Dosyaların cihazından çıkmaz.</b> İşlem tamamen tarayıcında yapılır, hiçbir sunucuya yüklenmez. ${extra}</span></p>`;
}

export function page(c) {
  const cat = CAT[c.cat];
  const url = `${SITE}/${c.slug}/`;
  if (c.title.length > 60) console.warn(`! ${c.slug}: title ${c.title.length} > 60`);
  if (c.desc.length < 140 || c.desc.length > 155) console.warn(`! ${c.slug}: description ${c.desc.length} (140-155 olmalı)`);
  const count = (t) => t.replace(/<[^>]+>/g, " ").split(/\s+/).filter((w) => /[a-zA-ZçğıöşüÇĞİÖŞÜ0-9]/.test(w)).length;
  const words = count(c.prose), faqW = count(c.faq.map((f) => f.join(" ")).join(" "));
  console.log(`${c.slug}: title ${c.title.length}, desc ${c.desc.length}, prose ${words} + SSS ${faqW} kelime`);
  if (words < 400 || words + faqW > 900) console.warn(`! ${c.slug}: prose ${words} kelime (en az 400)`);
  { const m = (c.desc + " " + c.ogDesc + " " + c.faq.flat().join(" ")).match(/[A-Za-zçğıöşüİ]*(ınız|iniz|unuz|ünüz|sınız|siniz)[a-zçğıöşü]*/g); if (m) console.warn(`! ${c.slug}: siz hitabı: ${m.join(", ")}`); }
  if (/PDF'(e|i|in|te|ten|le)\b/.test(c.title + c.desc + c.h1 + c.lead + c.prose + c.tool + c.faq.flat().join(" "))) console.warn(`! ${c.slug}: PDF eki TDK'ya uymuyor`);
  c.tool = c.tool.replace(/<div class="row">(<button type="button" class="btn btn--primary btn--lg" id="go"[^>]*>[\s\S]*?<\/button>)<\/div>/, (m, b) => actionbar(b));
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: c.appName, url, applicationCategory: c.appCat || "UtilitiesApplication", operatingSystem: "Web", browserRequirements: "Modern bir web tarayıcısı", inLanguage: "tr", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" }, featureList: c.features, author: { "@type": "Person", name: "Ömer Faruk Ermiş", url: SITE + "/" } },
      { "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "Araçlar", item: SITE + "/araclar/" }, { "@type": "ListItem", position: 2, name: c.crumb, item: url } ] },
      { "@type": "FAQPage", mainEntity: c.faq.map(([q, a]) => ({ "@type": "Question", name: strip(q), acceptedAnswer: { "@type": "Answer", text: strip(a) } })) },
    ],
  };
  const ldText = JSON.stringify(ld).replace(/\},\{"@type":"(BreadcrumbList|FAQPage)"/g, '},\n{"@type":"$1"').replace(/<\//g, "<\\/");
  const steps = c.steps.map((s) => `<li><span>${s}</span></li>`).join("");
  const facts = (c.facts || []).map((s) => `<li>${s}</li>`).join("");
  return `<!doctype html>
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
<meta property="og:title" content="${esc(c.ogTitle || c.title)}">
<meta property="og:description" content="${esc(c.ogDesc || c.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/og/${c.slug}.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap">
<link rel="stylesheet" href="/assets/css/core.css">
<link rel="stylesheet" href="/assets/css/filetools.css">${c.preload ? `\n<meta name="ft-preload" content="${c.preload}">` : ""}
${(c.preconnect || []).map((u) => `<link rel="preconnect" href="${u}" crossorigin>`).join("\n")}${c.preconnect ? "\n" : ""}<script>try{var r=document.documentElement,t=localStorage.getItem("theme");if(t)r.setAttribute("data-theme",t);else if(r.dataset.defaultTheme!=="dark"&&matchMedia("(prefers-color-scheme: light)").matches)r.setAttribute("data-theme","light")}catch(e){}</script>
<script type="application/ld+json">
${ldText}
</script>
${c.style ? `<style>\n${c.style.trim()}\n</style>\n` : ""}</head>
<body>
<!--@header-tools--><!--/@header-tools-->
<main id="main">
  <div class="container">
    <section class="tool-hero">
      <ol class="breadcrumb"><li><a href="/araclar/">Araçlar</a></li><li><a href="${cat.anchor}">${cat.label}</a></li><li>${esc(c.crumb)}</li></ol>
      <h1>${c.h1}</h1>
      <p class="lead">${c.lead}</p>
      <ul class="ft-pills" aria-label="Öne çıkanlar"><li>${LOCK}Dosyaların cihazından çıkmaz</li>${(c.pills || ["Kayıt yok", "Filigran yok", "Ücretsiz"]).map((p) => `<li>${p}</li>`).join("")}</ul>
    </section>

    <div class="tool-shell">
      <div class="tool-main">
        <div class="panel">
          ${c.tool.trim()}
        </div>

        <div data-ad="banner" data-ad-context="${c.cat}"></div>

        <article class="prose">
${c.prose.trim()}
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
          <h2 class="panel-title">${c.stepsTitle || "3 adımda"}</h2>
          <ol class="ft-steps">${steps}</ol>
        </div>
        ${facts ? `<div class="panel">
          <h2 class="panel-title">Neden burada?</h2>
          <ul class="ft-facts">${facts}</ul>
        </div>` : ""}
        <div data-ad="card" data-ad-context="${c.cat}"></div>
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
<script src="/assets/js/filetools.js" defer></script>
${(c.scripts || []).map((s) => `<script src="${s}" defer></script>`).join("\n")}
</body>
</html>
`;
}

/* ortak "neden burada" maddeleri */
export const FACTS_PDF = [
  "iLovePDF, Smallpdf gibi siteler dosyayı işlemek için kendi sunucularına yükler. Burada dosya tarayıcından dışarı çıkmaz.",
  "Kayıt, e-posta, filigran ya da günlük işlem sınırı yok.",
  "Sayfa açıldıktan sonra araç bileşenleri arka planda yüklenir; sonrasında internet kesilse bile araç çalışır.",
];
export const FACTS_IMG = [
  "Fotoğraflar hiçbir sunucuya yüklenmez; dönüştürme cihazının işlemcisiyle yapılır.",
  "Kayıt, filigran, dosya sayısı sınırı yok. Toplu işlem ve ZIP indirme var.",
  "Sayfa açıldıktan sonra araç bileşenleri yüklenir; sonrasında internet kesilse bile çalışır. Tarayıcının Ağ sekmesinden kendin de kontrol edebilirsin.",
];

/* PDF seçili dosya çubuğu */
export const fileBar = (extra = "") => `<div class="ft-bar">
                <div style="min-width:0"><div class="ft-name" id="fname" style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></div><span class="ft-count" id="fmeta"></span></div>
                <div class="row">${extra}<button type="button" class="btn btn--sm btn--ghost" id="other">Başka PDF seç</button></div>
              </div>`;

export function pdfToImageTool(fmt) {
  const F = fmt.toUpperCase();
  const opts = `<div class="ft-opts">
                <div class="field"><label for="dpi">Çözünürlük</label>
                  <select class="select" id="dpi"><option value="72">72 DPI · küçük önizleme</option><option value="96">96 DPI · ekran</option><option value="150" selected>150 DPI · yüksek (önerilen)</option><option value="300">300 DPI · baskı kalitesi</option></select></div>
                ${fmt === "jpg" ? `<div class="field"><label for="q">JPG kalitesi</label><div class="ft-range"><input type="range" id="q" min="40" max="100" step="5" value="85"><output id="qOut" for="q">%85</output></div></div>` : `<div class="field"><span class="label">Biçim</span><p class="hint" style="margin:6px 0 0">PNG kayıpsızdır; metin ve çizgiler keskin kalır, dosya JPG'den büyük olur.</p></div>`}
                <div class="field"><span class="label" id="modeL">Sayfalar</span>
                  <div class="seg" id="mode" role="group" aria-labelledby="modeL"><button data-v="all" aria-pressed="true">Tüm sayfalar</button><button data-v="sel" aria-pressed="false">Seçtiklerim</button></div></div>
              </div>`;
  return `
          <div class="ft" id="tool" data-format="${fmt}">
            ${dropzone({ title: "PDF dosyasını buraya bırak", hint: "Tek PDF · şifreliyse şifresini soracağız · sayfa sınırı yok", btn: "PDF seç", single: true })}
            <div id="work" class="ft" hidden>
              ${fileBar()}
              ${adv(opts)}
              <p class="hint" style="margin:0">Yalnız bazı sayfaları istiyorsan küçük resimlere tıklayıp seç.</p>
              <ul class="ft-thumbs ft-pick" id="pages" aria-label="PDF sayfaları"></ul>
              <div class="row"><button type="button" class="btn btn--primary btn--lg" id="go">${F}'ye çevir</button></div>
              <div id="res" class="ft-result" hidden></div>
            </div>
            <div id="st"></div>
            ${privacy("PDF sayfaları bu cihazda " + F + " resme dönüşür.")}
          </div>`;
}

/* toplu görsel listesi iskeleti (ImgBatch) */
export function batchTool({ attrs = "", drop, opts, goLabel, after = "" }) {
  return `
          <div class="ft" id="tool"${attrs}>
            ${dropzone(drop)}
            <div id="work" class="ft" hidden>
              <div class="ft-bar">
                <span class="ft-count" id="count"></span>
                <div class="row"><button type="button" class="btn btn--sm btn--ghost" id="clear">Hepsini kaldır</button></div>
              </div>
              <ul class="ft-out" id="list" aria-label="Seçilen dosyalar"></ul>
              ${opts}
              <div class="row"><button type="button" class="btn btn--primary btn--lg" id="go">${goLabel}</button></div>
              ${after}
            </div>
            <div id="st"></div>
            ${privacy("Dönüştürme bu cihazın işlemcisiyle yapılır.")}
          </div>`;
}
export function convTool({ conv, from, fmtChoice = false, q = true, bg = false, hint }) {
  const opts0 = `<div class="ft-opts">
                ${fmtChoice ? `<div class="field"><span class="label" id="fmtL">Çıktı formatı</span><div class="seg" id="fmt" role="group" aria-labelledby="fmtL"><button data-v="jpg" aria-pressed="true">JPG</button><button data-v="png" aria-pressed="false">PNG</button></div></div>` : ""}
                ${q ? `<div class="field" id="fQ"><label for="q">JPG kalitesi</label><div class="ft-range"><input type="range" id="q" min="10" max="100" step="5" value="85"><output id="qOut" for="q">%85</output></div><span class="hint">%85 iyi bir dengedir.</span></div>` : ""}
                ${bg ? `<div class="field" id="fBg"><label for="bgTxt">Şeffaf alan rengi</label><div class="ft-color"><input type="color" id="bg" value="#ffffff" aria-label="Renk seç"><input class="input" id="bgTxt" value="#ffffff" maxlength="7" spellcheck="false"></div><span class="hint">JPG şeffaflığı desteklemez.</span></div>` : ""}
              </div>`;
  const opts = q || fmtChoice || bg ? adv(opts0) : "";
  return batchTool({ attrs: ` data-convert="${conv}"`, drop: { title: `${from} dosyalarını buraya bırak`, hint, btn: `${from} seç`, addTitle: `+ ${from} ekle` }, opts, goLabel: "Çevir" });
}
