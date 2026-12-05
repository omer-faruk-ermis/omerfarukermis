/* Site geneli kalite taraması.
   node _scripts/qa-crawl.cjs [baseUrl=http://localhost:4610] [filtre]
   Her index.html'i 390 ve 1440 genişlikte açar: konsol hatası, sayfa hatası, başarısız istek (aynı origin),
   yatay taşma, h1 sayısı, title/description uzunluğu, JSON-LD parse. Rapor: _review/qa-report.json + özet.
   PW_PATH ortam değişkeni playwright-core konumunu verir. */
const fs = require("fs"), path = require("path");
const { chromium } = require(process.env.PW_PATH || "playwright-core");
const ROOT = path.resolve(__dirname, "..");
const BASE = process.argv[2] || "http://localhost:4610";
const FILTER = process.argv[3] || "";
const SKIP = new Set([".git", "node_modules", "_partials", "_scripts", "_plan", "_review"]);
function walk(d, o = []) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (SKIP.has(e.name)) continue; const p = path.join(d, e.name); e.isDirectory() ? walk(p, o) : e.name === "index.html" && o.push(p); } return o; }
const pages = walk(ROOT).map((f) => "/" + path.relative(ROOT, path.dirname(f)).replace(/\\/g, "/") + "/").map((u) => u.replace(/^\/\/$/, "/")).filter((u) => u.includes(FILTER)).sort();

(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true });
  const results = [];
  const CONC = 4;
  let i = 0;
  async function worker() {
    while (i < pages.length) {
      const u = pages[i++];
      const r = { url: u, issues: [] };
      for (const [w, h] of [[390, 844], [1440, 900]]) {
        const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 500, hasTouch: w < 500 });
        const p = await ctx.newPage();
        p.on("console", (m) => { if (m.type() === "error") r.issues.push(`[${w}] console: ${m.text().slice(0, 200)}`); });
        p.on("pageerror", (e) => r.issues.push(`[${w}] pageerror: ${e.message.slice(0, 200)}`));
        p.on("requestfailed", (q) => { if (q.url().startsWith(BASE)) r.issues.push(`[${w}] reqfail: ${q.url().replace(BASE, "")}`); });
        p.on("response", (s) => { if (s.url().startsWith(BASE) && s.status() >= 400) r.issues.push(`[${w}] ${s.status()}: ${s.url().replace(BASE, "")}`); });
        try {
          await p.goto(BASE + u + (u.includes("/davetiye/ornekler/") ? "?ac=1" : ""), { waitUntil: "load", timeout: 30000 });
          await p.waitForTimeout(900);
          const m = await p.evaluate(() => {
            const out = { sw: document.documentElement.scrollWidth, h1: document.querySelectorAll("h1").length, title: document.title, desc: (document.querySelector('meta[name="description"]') || {}).content || "", robots: (document.querySelector('meta[name="robots"]') || {}).content || "", ld: [] };
            document.querySelectorAll('script[type="application/ld+json"]').forEach((s) => { try { JSON.parse(s.textContent); out.ld.push("ok"); } catch (e) { out.ld.push("BAD"); } });
            return out;
          });
          if (m.sw > w + 1) r.issues.push(`[${w}] yatay taşma: ${m.sw}px`);
          if (w === 1440) {
            r.title = m.title; r.desc = m.desc.length; r.noindex = /noindex/.test(m.robots);
            if (m.h1 !== 1) r.issues.push(`h1 sayısı: ${m.h1}`);
            if (!r.noindex && m.title.length > 65) r.issues.push(`title uzun: ${m.title.length}`);
            if (!r.noindex && (m.desc.length < 110 || m.desc.length > 165)) r.issues.push(`description: ${m.desc.length}`);
            if (m.ld.includes("BAD")) r.issues.push("JSON-LD bozuk");
          }
        } catch (e) { r.issues.push(`[${w}] goto: ${e.message.slice(0, 120)}`); }
        await ctx.close();
      }
      r.issues = [...new Set(r.issues)];
      results.push(r);
      process.stdout.write(r.issues.length ? "x" : ".");
    }
  }
  await Promise.all(Array.from({ length: CONC }, worker));
  await b.close();
  results.sort((a, c) => a.url.localeCompare(c.url));
  const titles = {};
  results.filter((r) => !r.noindex && r.title).forEach((r) => (titles[r.title] ||= []).push(r.url));
  const dup = Object.entries(titles).filter(([, v]) => v.length > 1);
  fs.mkdirSync(path.join(ROOT, "_review"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "_review/qa-report.json"), JSON.stringify({ when: new Date().toISOString(), results, duplicateTitles: dup }, null, 2));
  const bad = results.filter((r) => r.issues.length);
  console.log(`\n${results.length} sayfa, ${bad.length} sayfada sorun, ${dup.length} tekrar eden başlık`);
  bad.forEach((r) => console.log(r.url + "\n  " + r.issues.join("\n  ")));
  dup.forEach(([t, v]) => console.log("TEKRAR BAŞLIK: " + t + " -> " + v.join(", ")));
})();
