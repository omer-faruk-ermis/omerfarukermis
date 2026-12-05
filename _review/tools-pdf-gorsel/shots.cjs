// node shots.cjs [slug...] -> shots/<slug>-<w>[-state].png ; sayfa + çalışır durum, konsol hatası ve yatay taşma kontrolü
const T = "C:/Users/user/AppData/Local/Temp/claude/ec29f026d20d029c/0e3c3f4c-9fd4-4fe3-83be-28598e09a647/scratchpad/";
const { chromium } = require(T + "tools/node_modules/playwright-core");
const path = require("path");
const FX = (f) => path.join(__dirname, "fixtures", f);
const STATE = {
  "jpg-to-pdf": async (p) => { await p.setInputFiles("#drop input", [FX("photo1.jpg"), FX("photo2.jpg"), FX("alpha.png"), FX("image.webp")]); await p.waitForTimeout(800); },
  "pdf-to-jpg": async (p) => { await p.setInputFiles("#drop input", [FX("doc-10.pdf")]); await p.waitForTimeout(1500); },
  "pdf-birlestirme": async (p) => { await p.setInputFiles("#drop input", [FX("doc-a.pdf"), FX("doc-b.pdf"), FX("doc-10.pdf")]); await p.waitForTimeout(1500); },
  "pdf-sayfa-silme": async (p) => { await p.setInputFiles("#drop input", [FX("doc-10.pdf")]); await p.waitForTimeout(1200); await p.fill("#ranges", "2, 5-6"); await p.waitForTimeout(500); },
  "pdf-dondurme": async (p) => { await p.setInputFiles("#drop input", [FX("doc-a.pdf")]); await p.waitForTimeout(1200); await p.click("#pages li:nth-child(2)"); await p.waitForTimeout(400); },
  "pdf-sikistirma": async (p) => { await p.setInputFiles("#drop input", [FX("scan.pdf")]); await p.waitForTimeout(800); await p.click("#go"); await p.waitForSelector("#res:not([hidden])"); },
  "resim-kucultme": async (p) => { await p.setInputFiles("#drop input", [FX("big.jpg"), FX("photo1.jpg"), FX("alpha.png")]); await p.waitForTimeout(500); await p.click("#go"); await p.waitForSelector("#st.is-done"); },
  "qr-kod-olusturucu": async (p) => { await p.fill("#url", "https://www.omerfarukermis.com/araclar/"); await p.waitForTimeout(800); },
  "arka-plan-silme": async (p) => { await p.setInputFiles("#drop input", [FX("street.jpg")]); await p.waitForSelector("#dl:not([disabled])", { timeout: 300000 }); await p.waitForTimeout(500); },
};
(async () => {
  const want = process.argv.slice(2);
  const all = ["jpg-to-pdf", "pdf-to-jpg", "pdf-to-png", "pdf-birlestirme", "pdf-bolme", "pdf-sayfa-silme", "pdf-dondurme", "pdf-sikistirma", "resim-kucultme", "resim-boyutlandirma", "png-to-jpg", "jpg-to-png", "webp-to-jpg", "heic-to-jpg", "arka-plan-silme", "qr-kod-olusturucu"];
  const b = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true });
  for (const slug of all.filter((s) => !want.length || want.includes(s))) {
    for (const w of [1440, 390]) {
      for (const st of [false, true]) {
        if (st && !STATE[slug]) continue;
        const ctx = await b.newContext({ viewport: { width: w, height: w > 600 ? 900 : 844 }, acceptDownloads: true, colorScheme: st ? "dark" : "light" });
        const p = await ctx.newPage(); const errs = [];
        p.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); }); p.on("pageerror", (e) => errs.push(e.message));
        await p.goto(`http://localhost:4610/${slug}/`, { waitUntil: "networkidle" });
        if (st) await STATE[slug](p);
        await p.waitForTimeout(300);
        const sw = await p.evaluate(() => document.documentElement.scrollWidth);
        if (sw > w + 1) errs.push(`yatay taşma ${sw}px`);
        const file = path.join(__dirname, "shots", `${slug}-${w}${st ? "-calisir" : ""}.png`);
        if (st) { const el = await p.$(".tool-shell .panel"); await el.screenshot({ path: file }); }
        else await p.screenshot({ path: file, fullPage: w < 600 });
        console.log(`${slug} ${w}${st ? " çalışır" : ""}: ${errs.length ? errs.join(" | ") : "ok"}`);
        await ctx.close();
      }
    }
  }
  await b.close();
})();
