const { chromium } = require("C:/Users/user/AppData/Local/Temp/claude/ec29f026d20d029c/0e3c3f4c-9fd4-4fe3-83be-28598e09a647/scratchpad/tools/node_modules/playwright-core");
(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const p = await c.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  await p.goto("http://localhost:4610/qr-kod-okuyucu/", { waitUntil: "networkidle" });
  console.log(await p.$eval(".qr-src", (e) => e.innerText.replace(/\s+/g, " ")), errs);
  await (await p.$(".panel")).screenshot({ path: __dirname + "/shots/qr-touch-390.png" });
  await b.close();
})();
