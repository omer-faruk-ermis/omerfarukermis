#!/usr/bin/env node
/* Statik site derleyici (bağımlılıksız).
   node _scripts/build.mjs          -> partial'ları bas, araç kartlarını üret, sitemap yaz, denetle
   Kurallar:
   - HTML içinde <!--@header--><!--/@header--> gibi işaret çiftleri partial ile doldurulur.
     Desteklenen: header, header-tools, footer, footer-tools, tools-grid, related:<kategori>
   - Araç kayıtları: assets/data/tools.json  [{slug,name,desc,cat,icon,popular}]
   - <meta name="robots" content="noindex"> içeren sayfalar sitemap'e girmez. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://www.omerfarukermis.com";
const P = (f) => fs.readFileSync(path.join(ROOT, "_partials", f), "utf8");

const icons = Object.fromEntries(
  P("icons.txt").split(/\r?\n/).filter(Boolean).map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1)])
);
const socials = {
  YOUTUBE: "https://www.youtube.com/@ermisfaruk",
  INSTAGRAM: "https://www.instagram.com/labfaruk",
  THREADS: "https://www.threads.com/@labfaruk",
  TIKTOK: "https://www.tiktok.com/@omerfarukermis",
  GITHUB: "https://github.com/omer-faruk-ermis",
};

/* assets/data/tools*.json dosyalarının hepsi birleştirilir (her ajan kendi dosyasına yazar) */
let tools = [];
const dataDir = path.join(ROOT, "assets/data");
for (const f of fs.existsSync(dataDir) ? fs.readdirSync(dataDir).filter((f) => /^tools.*.json$/.test(f)).sort() : []) {
  try { tools.push(...JSON.parse(fs.readFileSync(path.join(dataDir, f), "utf8"))); } catch (e) { console.error(f + " okunamadı:", e.message); }
}
{ const seen = new Set(); tools = tools.filter((t) => !seen.has(t.slug) && seen.add(t.slug)); }
tools.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0) || (a.rank || 99) - (b.rank || 99));
const CATS = { pdf: "PDF araçları", gorsel: "Resim araçları", medya: "Ses, video ve cihaz testleri", hesaplama: "Hesaplama araçları", finans: "Maaş, tazminat ve finans", donusturucu: "Çevirici araçlar", metin: "Metin araçları", zaman: "Zaman araçları", gelistirici: "Geliştirici araçları", eglence: "Eğlence araçları" };
/* Araç kategorisi -> kategori merkez sayfası (breadcrumb ve JSON-LD buradan) */
const HUBS = {
  pdf: ["/pdf-araclari/", "PDF araçları"], gorsel: ["/resim-araclari/", "Resim araçları"],
  hesaplama: ["/hesaplama-araclari/", "Hesaplama araçları"], finans: ["/hesaplama-araclari/", "Hesaplama araçları"],
  metin: ["/metin-araclari/", "Metin araçları"], zaman: ["/zaman-araclari/", "Zaman araçları"], eglence: ["/eglence-araclari/", "Eğlence araçları"],
  medya: ["/ses-video-araclari/", "Ses ve video araçları"], donusturucu: ["/cevirici-araclar/", "Çevirici araçlar"], gelistirici: ["/gelistirici-araclari/", "Geliştirici araçları"],
};
/* Araç merkezi araması için eşanlamlılar (kayıt dosyalarına dokunmadan) */
const KEYS = {
  "gebelik-hesaplama": "hamile hamilelik doğum tarihi kaç haftalık bebek", "vucut-kitle-indeksi-hesaplama": "bmi vki kilo boy obezite",
  "ideal-kilo-hesaplama": "kilo boy diyet", "kira-artis-hesaplama": "zam kira zammı tüfe ev sahibi", "brut-net-maas-hesaplama": "maaş bordro asgari ücret net",
  "kidem-tazminati-hesaplama": "tazminat işten çıkış istifa emeklilik", "ihbar-tazminati-hesaplama": "tazminat işten çıkış bildirim",
  "issizlik-maasi-hesaplama": "işkur işsizlik ödeneği", "kredi-hesaplama": "faiz taksit konut taşıt ihtiyaç", "qr-kod-olusturucu": "karekod qr code menü wifi",
  "png-to-jpg": "format dönüştür çevir", "jpg-to-png": "format dönüştür çevir", "webp-to-jpg": "format dönüştür çevir", "heic-to-jpg": "iphone fotoğraf format",
  "jpg-to-pdf": "resim fotoğraf pdf yap", "resim-kucultme": "fotoğraf sıkıştır boyut küçült kb mb", "pdf-sikistirma": "pdf küçült boyut e-devlet",
  "kelime-sayaci": "ödev makale sayı", "karakter-sayaci": "harf sayısı twitter sms", "cark-cevir": "çarkıfelek çekiliş isim", "kura-cekme": "çekiliş instagram takım",
  "kdv-hesaplama": "vergi fatura", "yuzde-hesaplama": "oran indirim zam", "gun-hesaplama": "tarih iki tarih arası iş günü", "yas-hesaplama": "doğum günü kaç yaşındayım",
  "not-ortalamasi-hesaplama": "agno gano üniversite lise",
  "pdf-to-word": "word doc docx çevir dönüştür düzenle", "word-to-pdf": "word doc docx çevir dönüştür", "excel-to-pdf": "xlsx tablo çevir",
  "resim-kirpma": "kırp vesikalık fotoğraf kes", "fotograf-birlestirme": "kolaj yan yana fotoğraf birleştir", "mp4-to-mp3": "video ses müzik çevir",
  "ses-kesme": "zil sesi müzik kes mp3 kırp", "instagram-yazi-tipi": "font süslü yazı bio nick yazı stili", "ters-yazi": "ayna yazı tersine çevir",
  "ekran-kaydi": "ekran kaydedici video kayıt", "internet-hiz-testi": "speedtest hız ölç", "ip-adresim": "ip öğren", "qr-kod-okuyucu": "karekod okut tara", "sifre-olusturucu": "parola güvenli", "doviz-cevirici": "dolar euro kur tl", "birim-cevirici": "dönüştür ölçü",
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const card = (t) => `<a class="tool-card" href="/${t.slug}/"${KEYS[t.slug] ? ` data-k="${esc(KEYS[t.slug])}"` : ""}><span class="ti">${esc(t.icon || t.name.slice(0, 2))}</span><span><b>${esc(t.name)}</b><span>${esc(t.desc)}</span></span></a>`;
const toolBySlug = Object.fromEntries(tools.map((t) => [t.slug, t]));
const FONT_OLD = "family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700";
const FONT_NEW = "family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&family=Space+Grotesk:wght@600;700";

function fill(tpl) {
  return tpl
    .replace(/\{\{([A-Z_]+)\}\}/g, (m, k) => icons[k] ?? socials[k] ?? (k === "POPULAR_TOOLS"
      ? tools.filter((t) => t.popular).slice(0, 6).map((t) => `          <li><a href="/${t.slug}/">${esc(t.name)}</a></li>`).join("\n")
      : m));
}
const partials = {
  header: fill(P("header.html")),
  "header-tools": fill(P("header-tools.html")),
  footer: fill(P("footer.html")),
  "footer-tools": fill(P("footer-tools.html")),
};
function toolsGrid() {
  return Object.entries(CATS).map(([k, label]) => {
    const list = tools.filter((t) => t.cat === k);
    if (!list.length) return "";
    return `<section class="tools-cat" id="${k === "finans" ? "finans" : k}" aria-labelledby="cat-${k}"><h2 id="cat-${k}" class="tools-cat-title">${label} <span class="muted mono">${list.length}</span></h2><div class="tool-grid">${list.map(card).join("")}</div></section>`;
  }).join("\n");
}
/* Araç sayfası -> ilgili rehberler ("benzer araçlar" bloğunun üstünde basılır) */
const GUIDES = {
  "pdf-sikistirma": [["/rehber/e-devlet-pdf-boyutu-kucultme/", "e-Devlet için PDF boyutu nasıl küçültülür?"]],
  "resim-kucultme": [["/rehber/e-devlet-pdf-boyutu-kucultme/", "Vesikalık ve başvuru fotoğrafında KB sınırı"]],
  "jpg-to-pdf": [["/rehber/birden-fazla-fotografi-tek-pdf-yapma/", "Telefonda birden fazla fotoğrafı tek PDF yapma"]],
  "pdf-birlestirme": [["/rehber/birden-fazla-fotografi-tek-pdf-yapma/", "Fotoğraf ve PDF'leri tek dosyada toplamak"]],
  "heic-to-jpg": [["/rehber/iphone-fotografi-jpg-yapma/", "iPhone'u JPG çekecek şekilde ayarlama"]],
  "kura-cekme": [["/rehber/instagram-cekilisi-nasil-yapilir/", "Instagram çekilişi nasıl yapılır? Kural metni örneği"]],
  "cark-cevir": [["/rehber/instagram-cekilisi-nasil-yapilir/", "Instagram çekilişi nasıl yapılır?"]],
  "brut-net-maas-hesaplama": [["/rehber/brutten-nete-maas-hesaplama/", "Net maaş neden yıl içinde düşer?"], ["/rehber/asgari-ucret-2026-net-ne-kadar/", "2026 asgari ücret net ne kadar?"]],
  "kidem-tazminati-hesaplama": [["/rehber/kidem-tazminati-nasil-hesaplanir/", "Kıdem tazminatı şartları ve 3 örnek hesap"]],
  "ihbar-tazminati-hesaplama": [["/rehber/kidem-tazminati-nasil-hesaplanir/", "İşten ayrılırken alacakların"]],
  "issizlik-maasi-hesaplama": [["/rehber/kidem-tazminati-nasil-hesaplanir/", "İşten ayrılırken alacakların"]],
  "yillik-izin-hesaplama": [["/rehber/kidem-tazminati-nasil-hesaplanir/", "İşten ayrılırken alacakların"]],
  "kira-artis-hesaplama": [["/rehber/kira-artis-orani-nasil-hesaplanir/", "Hangi ayın oranı uygulanır? Kira artış rehberi"]],
  "kdv-hesaplama": [["/rehber/kdv-dahil-fiyat-nasil-hesaplanir/", "KDV dahil fiyattan KDV nasıl ayrılır?"]],
  "yuzde-hesaplama": [["/rehber/kdv-dahil-fiyat-nasil-hesaplanir/", "KDV dahil fiyat nasıl hesaplanır?"]],
  "qr-kod-olusturucu": [["/rehber/dijital-davetiye-nasil-hazirlanir/", "Karekodlu davetiye kartı nasıl yapılır?"]],
  "resim-boyutlandirma": [["/rehber/youtube-kanali-acma/", "YouTube banner ve kapak ölçüleri"]],
  "ekran-kaydi": [["/rehber/bilgisayarda-ekran-kaydi-nasil-alinir/", "Windows ve Mac'te programsız ekran kaydı"]],
  "mikrofon-testi": [["/rehber/mikrofon-calismiyor-ne-yapmali/", "Mikrofon çalışmıyorsa adım adım çözüm"]],
  "kamera-testi": [["/rehber/laptop-kamerasi-calismiyor/", "Kamera çalışmıyor mu? Adım adım çözüm"]],
  "internet-hiz-testi": [["/rehber/internet-hizi-kac-olmali/", "Bu hız yeterli mi? Kişi sayısına göre tablo"]],
  "ip-adresim": [["/rehber/internet-hizi-kac-olmali/", "VPN açıkken hız testi neden düşük çıkar?"]],
  "sesi-yaziya-cevirme": [["/rehber/sesli-yazma-nasil-yapilir/", "Telefonda ve Windows'ta sesle yazmayı açmak"]],
  "yaziyi-sese-cevirme": [["/rehber/yapay-zeka-ile-video-yapma/", "Seslendirmeyi videoya dönüştürmek"]],
  "ses-kaydedici": [["/rehber/yapay-zeka-ile-video-yapma/", "Seslendirmeyi videoya dönüştürmek"], ["/rehber/mikrofon-calismiyor-ne-yapmali/", "Mikrofon çalışmıyorsa ne yapmalı?"]],
  "klavye-testi": [["/rehber/klavye-tuslari-calismiyor/", "Klavye tuşları çalışmıyorsa adım adım çözüm"], ["/rehber/laptop-kamerasi-calismiyor/", "Laptop kamerası çalışmıyor"]],
  "instagram-yazi-tipi": [["/rehber/instagram-bio-sozleri/", "Instagram bio sözleri: 60'tan fazla hazır metin"]],
  "ses-kesme": [["/rehber/zil-sesi-yapma/", "Telefonda kendi zil sesini yapma"]],
  "mp4-to-mp3": [["/rehber/zil-sesi-yapma/", "Videodaki şarkıdan zil sesi yapma"]],
  "metrekare-donum-cevirme": [["/rehber/donum-kac-metrekare/", "Dönüm kaç metrekare? Evlek, ar ve hektar tablosu"]],
  "birim-cevirici": [["/rehber/donum-kac-metrekare/", "Dönüm, evlek ve ar nasıl çevrilir?"]],
  "olu-piksel-testi": [["/rehber/laptop-kamerasi-calismiyor/", "Laptop kamerası çalışmıyor"]],
  "arka-plan-silme": [["/rehber/yapay-zeka-ile-para-kazanma/", "Yapay zekâyla para kazanmanın gerçekçi yolları"]],
  "karakter-sayaci": [["/rehber/chatgpt-ile-cv-hazirlama/", "ChatGPT ile CV hazırlama"]],
  "kelime-sayaci": [["/rehber/chatgpt-ile-cv-hazirlama/", "ChatGPT ile CV hazırlama"]],
  "geri-sayim": [["/rehber/dogum-gunu-davetiye-sozleri/", "Doğum günü davetiye sözleri"]],
};
function related(cat, self) {
  const same = tools.filter((t) => t.cat === cat && t.slug !== self);
  const other = tools.filter((t) => t.cat !== cat && t.popular && t.slug !== self);
  const g = (GUIDES[self] || []).filter(([u]) => exists(u));
  const guides = g.length ? `<div class="related-guides"><span class="eyebrow">İlgili rehber</span>${g.map(([u, t]) => `<a class="link-arrow" href="${u}">${esc(t)}</a>`).join("")}</div>` : "";
  return `${guides}<div class="tool-grid">${[...same.slice(0, 6), ...other.slice(0, Math.max(0, 8 - Math.min(6, same.length)))].map(card).join("")}</div>`;
}
/* sanal kategoriler: başka kategorideki araçları bir merkez sayfasında da listele */
const VIRTUAL = { tarih: ["yas-hesaplama", "gun-hesaplama"] };
const inCats = (t, cs) => cs.includes(t.cat) || cs.some((c) => (VIRTUAL[c] || []).includes(t.slug));
function toolsTable(cats) {
  const list = tools.filter((t) => inCats(t, cats));
  return `<table><tr><th>Araç</th><th>Ne işe yarar</th></tr>${list.map((t) => `<tr><td><a href="/${t.slug}/">${esc(t.name)}</a></td><td>${esc(t.desc)}</td></tr>`).join("")}</table>`;
}

/* ---------- dosyaları gez ---------- */
const SKIP = new Set([".git", "node_modules", "_partials", "_scripts", "_plan", "_review"]);
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith(".html")) out.push(p);
  }
  return out;
}
/* node _scripts/build.mjs <klasör...>  -> yalnız o klasörlerdeki sayfaları işler, sitemap yazmaz (ajanlar böyle çalıştırır) */
const FILTER = process.argv.slice(2).map((a) => path.resolve(ROOT, a));
const files = walk(ROOT).filter((f) => !FILTER.length || FILTER.some((d) => f === d || f.startsWith(d + path.sep)));
const report = { missing: [], dupTitle: {}, broken: [] };
const urls = [];
const exists = (u) => {
  let p = decodeURIComponent(u.split("#")[0].split("?")[0]);
  if (!p || p === "/") return fs.existsSync(path.join(ROOT, "index.html"));
  const fp = path.join(ROOT, p);
  if (p.endsWith("/")) return fs.existsSync(path.join(fp, "index.html"));
  return fs.existsSync(fp) || fs.existsSync(fp + ".html") || fs.existsSync(path.join(fp, "index.html"));
};

for (const f of files) {
  let html = fs.readFileSync(f, "utf8");
  const before = html;
  const rel = "/" + path.relative(ROOT, f).replace(/\\/g, "/");
  const slug = rel.replace(/^\//, "").replace(/\/index\.html$/, "");
  html = html.replace(/<!--@([a-z-]+(?::[a-z0-9-]+)?)-->[\s\S]*?<!--\/@\1-->/g, (m, key) => {
    let body;
    if (partials[key] !== undefined) body = partials[key];
    else if (key === "tools-grid") body = toolsGrid();
    else if (key.startsWith("related:")) body = related(key.split(":")[1], slug);
    else if (key.startsWith("tools-table:")) body = toolsTable(key.split(":")[1].split("-"));
    else if (key.startsWith("tools-cat:")) { const cs = key.split(":")[1].split("-"); const list = tools.filter((t) => inCats(t, cs)); body = `<div class="tool-grid">${list.map(card).join("")}</div>`; }
    else return m;
    return `<!--@${key}-->\n${body}\n<!--/@${key}-->`;
  });
  /* hafif font seti (yalnız kullanılan ağırlıklar) */
  html = html.split(FONT_OLD).join(FONT_NEW);
  /* araç sayfaları: breadcrumb kategori çapası -> kategori merkez sayfası; JSON-LD'ye kategori adımı */
  html = html.replace(/href="\/araclar\/#([a-z]+)"/g, (m, c) => HUBS[c] ? `href="${HUBS[c][0]}"` : m);
  const tool = toolBySlug[slug];
  if (tool && HUBS[tool.cat]) {
    const [hubUrl, hubName] = HUBS[tool.cat];
    html = html.replace(/(<ol class="breadcrumb">[\s\S]*?<\/ol>)/, (ol) => ol.replace(new RegExp(`<a href="${hubUrl}">[^<]*</a>`), `<a href="${hubUrl}">${hubName}</a>`));
    html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (m, json) => {
      let data; try { data = JSON.parse(json); } catch { return m; }
      let changed = false;
      const visit = (o) => {
        if (!o || typeof o !== "object") return;
        if (Array.isArray(o)) return o.forEach(visit);
        if (o["@type"] === "BreadcrumbList" && Array.isArray(o.itemListElement)) {
          const items = o.itemListElement;
          const hasHub = items.some((it) => String(it.item || "").endsWith(hubUrl));
          if (!hasHub && items.length >= 2 && String(items[0].item || "").endsWith("/araclar/")) {
            items.splice(1, 0, { "@type": "ListItem", position: 2, name: hubName, item: SITE + hubUrl });
            items.forEach((it, i) => (it.position = i + 1));
            changed = true;
          } else if (hasHub) {
            items.forEach((it) => { if (String(it.item || "").endsWith(hubUrl) && it.name !== hubName) { it.name = hubName; changed = true; } });
          }
        }
        Object.values(o).forEach(visit);
      };
      visit(data);
      return changed ? `<script type="application/ld+json">${JSON.stringify(data)}</script>` : m;
    });
  }
  if (html !== before) fs.writeFileSync(f, html);
  /* kategori sayfası boş kaldıysa uyar */
  if (/<!--@(tools-grid|tools-cat:[a-z-]+)-->/.test(html)) {
    const n = (html.match(/class="tool-card"/g) || []).length;
    if (n < 3) report.missing.push(`${rel}: araç kartı ${n} (derleme eksik mi?)`);
  }

  /* denetim */
  const noindex = /<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html);
  const title = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1]?.trim();
  const desc = /<meta[^>]+name=["']description["']/i.test(html);
  const canon = /<link[^>]+rel=["']canonical["']/i.test(html);
  const h1 = /<h1[\s>]/i.test(html);
  const miss = [!title && "title", !desc && "description", !noindex && !canon && "canonical", !h1 && "h1"].filter(Boolean);
  if (miss.length && !rel.endsWith("404.html")) report.missing.push(`${rel}: ${miss.join(", ")}`);
  if (title && !noindex) (report.dupTitle[title] ||= []).push(rel);
  for (const m of html.matchAll(/(?:href|src)=["'](\/[^"'#?][^"']*|\/)["']/g)) {
    const u = m[1];
    if (u.startsWith("//")) continue;
    if (!exists(u)) report.broken.push(`${rel} -> ${u}`);
  }
  if (!noindex && !rel.endsWith("404.html") && !rel.startsWith("/_")) {
    const loc = rel.endsWith("/index.html") ? rel.slice(0, -10) : rel;
    const stat = fs.statSync(f);
    const depth = loc.split("/").filter(Boolean).length;
    urls.push({ loc: SITE + loc, lastmod: stat.mtime.toISOString().slice(0, 10), pr: loc === "/" ? "1.0" : depth === 1 ? "0.8" : "0.6" });
  }
}

urls.sort((a, b) => a.loc.localeCompare(b.loc));
if (!FILTER.length) fs.writeFileSync(path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.pr}</priority></url>`).join("\n") +
  `\n</urlset>\n`);

const dups = Object.entries(report.dupTitle).filter(([, v]) => v.length > 1);
console.log(`Sayfa: ${files.length} | sitemap: ${urls.length} | araç: ${tools.length}`);
if (report.missing.length) console.log("\nEksik SEO alanı:\n  " + report.missing.join("\n  "));
if (dups.length) console.log("\nTekrarlanan başlık:\n  " + dups.map(([t, v]) => `${t} -> ${v.join(", ")}`).join("\n  "));
if (report.broken.length) console.log(`\nKırık iç bağlantı (${report.broken.length}):\n  ` + [...new Set(report.broken)].slice(0, 80).join("\n  "));
