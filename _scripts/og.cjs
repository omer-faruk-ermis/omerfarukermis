/* OG görsel üretici: her sayfanın og:image yolundaki PNG'yi (1200x630) üretir.
   Gerekli: playwright-core + yerel Chrome.  node _scripts/og.cjs [--force]
   PW: ortam değişkeni PW_PATH ile playwright-core konumu verilebilir. */
const fs = require("fs"), path = require("path");
const { chromium } = require(process.env.PW_PATH || "playwright-core");
const ROOT = path.resolve(__dirname, "..");
const FORCE = process.argv.includes("--force");
const SKIP = new Set([".git", "node_modules", "_partials", "_scripts", "_plan", "_review"]);
function walk(d, o = []) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (SKIP.has(e.name)) continue; const p = path.join(d, e.name); e.isDirectory() ? walk(p, o) : e.name.endsWith(".html") && o.push(p); } return o; }
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const SECTION = (rel) => rel.startsWith("/rehber") ? ["Rehber", "#FFB547"] : rel.startsWith("/davetiye") ? ["Dijital Davetiye", "#e0b872"] : rel.startsWith("/egitim") ? ["Eğitim", "#9BE564"] : rel.startsWith("/yazilim") ? ["Özel Yazılım", "#9BE564"] : rel === "/" ? ["Ömer Faruk Ermiş", "#9BE564"] : ["Ücretsiz Araç", "#9BE564"];

(async () => {
  const pages = [];
  for (const f of walk(ROOT)) {
    const html = fs.readFileSync(f, "utf8");
    const og = (html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) || [])[1];
    if (!og || !og.includes("omerfarukermis.com/assets/og/")) continue;
    const out = path.join(ROOT, new URL(og).pathname);
    if (!FORCE && fs.existsSync(out)) continue;
    const title = decode((html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i) || html.match(/<title>([^<]+)<\/title>/i) || [, ""])[1]);
    const desc = decode((html.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i) || [, ""])[1]);
    const rel = "/" + path.relative(ROOT, f).replace(/\\/g, "/").replace(/index\.html$/, "");
    pages.push({ out, title, desc, rel });
  }
  const seen = new Set(); const todo = pages.filter((p) => !seen.has(p.out) && seen.add(p.out));
  console.log("OG üretilecek:", todo.length);
  if (!todo.length) return;
  const b = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true });
  const pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const p of todo) {
    const [sec, col] = SECTION(p.rel);
    const t = p.title.split(/ [—|·–-] /)[0];
    await pg.setContent(`<!doctype html><html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=JetBrains+Mono:wght@500&family=Space+Grotesk:wght@700&display=block">
<style>*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#15171C;color:#F4F1EA;font-family:Inter;position:relative;overflow:hidden;padding:72px 80px;display:flex;flex-direction:column}
.g{position:absolute;inset:0;background-image:linear-gradient(rgba(244,241,234,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(244,241,234,.06) 1px,transparent 1px);background-size:60px 60px}
.e{position:relative;font:500 22px JetBrains Mono;letter-spacing:.08em;text-transform:uppercase;color:#8A9099;display:flex;align-items:center;gap:14px}.e i{width:14px;height:14px;border-radius:3px;background:${col}}
h1{position:relative;font:700 ${t.length > 38 ? 68 : 84}px/1.02 'Space Grotesk';letter-spacing:-.03em;margin-top:auto;max-width:980px}
p{position:relative;font:400 28px/1.4 Inter;color:#c9c5bc;margin-top:22px;max-width:900px}
.f{position:relative;margin-top:40px;display:flex;justify-content:space-between;align-items:center;font:500 22px JetBrains Mono;color:#8A9099}.f b{color:${col};font-weight:500}
.m{width:44px;height:44px;border-radius:10px;background:#9BE564;color:#15171C;display:grid;place-items:center;font:700 18px JetBrains Mono}</style></head>
<body><div class="g"></div><div class="e"><i></i>${esc(sec)}</div><h1>${esc(t)}</h1>${p.desc ? `<p>${esc(p.desc.length > 125 ? p.desc.slice(0, 125).replace(/[\s,;:.-]+\S*$/, "") + "…" : p.desc)}</p>` : ""}<div class="f"><span>omerfarukermis.com<b>${esc(p.rel === "/" ? "" : p.rel)}</b></span><span class="m">ÖF</span></div></body></html>`, { waitUntil: "networkidle" });
    await pg.evaluate(() => document.fonts.ready);
    fs.mkdirSync(path.dirname(p.out), { recursive: true });
    await pg.screenshot({ path: p.out, type: "png" });
    console.log("  +", path.relative(ROOT, p.out));
  }
  await b.close();
})();
