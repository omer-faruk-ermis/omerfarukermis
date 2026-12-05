// Mobil (390x844, dokunmatik) görünüm: dosya seçildikten sonraki ilk ekran
const T = "C:/Users/user/AppData/Local/Temp/claude/ec29f026d20d029c/0e3c3f4c-9fd4-4fe3-83be-28598e09a647/scratchpad/";
const { chromium } = require(T + "tools/node_modules/playwright-core");
const path = require("path"), FX = (f) => path.join(__dirname, "fixtures", f);
(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true });
  const run = async (slug, fn, name) => {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, colorScheme: "light" });
    const p = await ctx.newPage(); const errs = [];
    p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
    await p.goto(`http://localhost:4610/${slug}/`, { waitUntil: "networkidle" });
    await fn(p); await p.waitForTimeout(600);
    await p.screenshot({ path: path.join(__dirname, "shots", `mobil-${name}.png`) });
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    console.log(name, errs.length ? errs.join(" | ") : "ok", sw > 390 ? "TAŞMA " + sw : "");
    await ctx.close();
  };
  await run("jpg-to-pdf", async (p) => { await p.setInputFiles("#drop input", ["photo1.jpg", "photo2.jpg", "alpha.png", "image.webp"].map(FX)); }, "jpg-to-pdf");
  await run("resim-kucultme", async (p) => { await p.setInputFiles("#drop input", ["big.jpg", "photo1.jpg"].map(FX)); await p.waitForTimeout(300); await p.click("#go"); await p.waitForSelector("#st.is-done"); }, "resim-kucultme-bitti");
  await run("qr-kod-olusturucu", async (p) => { await p.fill("#url", "ornek.com/menu"); await p.evaluate(() => scrollTo(0, 330)); }, "qr");
  await run("pdf-to-jpg", async (p) => { await p.setInputFiles("#drop input", [FX("doc-10.pdf")]); await p.waitForSelector("#pages li canvas"); }, "pdf-to-jpg");
  await b.close();
})();
