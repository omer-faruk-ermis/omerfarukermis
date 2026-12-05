const { chromium } = require("C:/Users/user/AppData/Local/Temp/claude/ec29f026d20d029c/0e3c3f4c-9fd4-4fe3-83be-28598e09a647/scratchpad/tools/node_modules/playwright-core");
(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, colorScheme: "dark" });
  for (const s of ["metin-karsilastirma", "renk-kodu-donusturucu"]) {
    await p.goto("http://localhost:4610/" + s + "/", { waitUntil: "networkidle" });
    if (s === "metin-karsilastirma") await p.click("#dSample");
    await (await p.$(".panel")).screenshot({ path: __dirname + "/shots/dark-" + s + ".png" });
  }
  await b.close();
})();
