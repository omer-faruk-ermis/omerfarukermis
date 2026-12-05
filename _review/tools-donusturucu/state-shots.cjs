/* Etkileşimli durum ekran görüntüleri: node _review/tools-donusturucu/state-shots.cjs */
const { chromium } = require("C:/Users/user/AppData/Local/Temp/claude/ec29f026d20d029c/0e3c3f4c-9fd4-4fe3-83be-28598e09a647/scratchpad/tools/node_modules/playwright-core");
const O = __dirname + "/shots/", B = "http://localhost:4610/";
(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  for (const w of [1440, 390]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    await p.goto(B + "metin-karsilastirma/", { waitUntil: "networkidle" }); await p.click("#dSample"); await p.waitForTimeout(300);
    await (await p.$(".panel")).screenshot({ path: O + `st-diff-${w}.png` });
    await p.goto(B + "qr-kod-okuyucu/", { waitUntil: "networkidle" }); await p.setInputFiles("#qrDrop input[type=file]", __dirname + "/fixtures/qr-wifi.png"); await p.waitForSelector("#qrOut:not([hidden])"); await p.waitForTimeout(400);
    await (await p.$(".panel")).screenshot({ path: O + `st-qr-wifi-${w}.png` });
    await p.setInputFiles("#qrDrop input[type=file]", __dirname + "/fixtures/qr-url.png"); await p.waitForFunction(() => document.querySelector("#qrOut").dataset.type === "url"); await p.waitForTimeout(400);
    await (await p.$(".panel")).screenshot({ path: O + `st-qr-url-${w}.png` });
    await p.goto(B + "json-formatlayici/", { waitUntil: "networkidle" }); await p.fill("#jIn", '{"a": 1,\n  "b": [1, 2,],\n}'); await p.click("#jCheck");
    await (await p.$(".panel")).screenshot({ path: O + `st-json-err-${w}.png` });
    await p.click("#jSample"); await p.click('[data-view="tree"]');
    await (await p.$(".panel")).screenshot({ path: O + `st-json-tree-${w}.png` });
    await p.close();
  }
  await b.close();
})();
