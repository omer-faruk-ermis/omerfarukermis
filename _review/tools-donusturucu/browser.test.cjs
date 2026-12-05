/* Tarayıcı fonksiyon testleri.  node _review/tools-donusturucu/browser.test.cjs
   QR fikstürleri tarayıcıda qrcode-generator 1.4.4 ile üretilip _review/tools-donusturucu/fixtures/ altına yazılır. */
const { chromium } = require("C:/Users/user/AppData/Local/Temp/claude/ec29f026d20d029c/0e3c3f4c-9fd4-4fe3-83be-28598e09a647/scratchpad/tools/node_modules/playwright-core");
const fs = require("fs"), path = require("path");
const BASE = "http://localhost:4610", FIX = path.join(__dirname, "fixtures");
fs.mkdirSync(FIX, { recursive: true });
let pass = 0, fail = 0;
const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log("FAIL", name, info === undefined ? "" : "→ " + JSON.stringify(info)); } };
const FX = { amount: 1, base: "TRY", date: "2026-11-05", rates: { USD: 0.02, EUR: 0.0175, GBP: 0.015, CHF: 0.016, JPY: 3.2 } };
const ER = { result: "success", time_last_update_unix: 1793836951, base_code: "TRY", rates: { TRY: 1, USD: 0.0201, EUR: 0.0176, SAR: 0.075, AED: 0.0735, RUB: 1.6 } };

(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, permissions: ["clipboard-read", "clipboard-write"] });
  const errs = {};
  async function open(slug, q = "", c = ctx) {
    const p = await c.newPage();
    errs[slug] = errs[slug] || [];
    p.on("pageerror", (e) => errs[slug].push(e.message));
    p.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|ERR_FAILED|net::/.test(m.text())) errs[slug].push(m.text()); });
    await p.goto(`${BASE}/${slug}/${q}`, { waitUntil: "networkidle" });
    return p;
  }
  const val = (p, s) => p.$eval(s, (e) => e.value);
  const txt = (p, s) => p.$eval(s, (e) => e.textContent.replace(/\s+/g, " ").trim());

  /* ---------- QR fikstürleri ---------- */
  const gen = await ctx.newPage();
  await gen.goto(`${BASE}/araclar/`);
  await gen.addScriptTag({ url: "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js" });
  const makeQR = (text, opt = {}) => gen.evaluate(({ text, opt }) => {
    qrcode.stringToBytes = qrcode.stringToBytesFuncs["UTF-8"];
    const q = qrcode(0, "M"); q.addData(text, "Byte"); q.make();
    const n = q.getModuleCount(), cell = 8, pad = opt.pad || 4, W = (n + pad * 2) * cell, extra = opt.extra || 0;
    const c = document.createElement("canvas"); c.width = W + extra; c.height = W + extra;
    const x = c.getContext("2d");
    x.fillStyle = opt.invert ? "#000" : "#fff"; x.fillRect(0, 0, c.width, c.height);
    if (extra) { x.fillStyle = "#3a6"; x.fillRect(0, 0, c.width, 60); x.fillStyle = opt.invert ? "#000" : "#fff"; }
    x.fillStyle = opt.invert ? "#fff" : "#000";
    for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) x.fillRect((k + pad) * cell + extra / 2, (r + pad) * cell + extra / 2, cell, cell);
    return c.toDataURL("image/png");
  }, { text, opt });
  const save = async (name, dataUrl) => { const f = path.join(FIX, name); fs.writeFileSync(f, Buffer.from(dataUrl.split(",")[1], "base64")); return f; };
  const fUrl = await save("qr-url.png", await makeQR("https://bit.ly/3abcXYZ"));
  const fSafe = await save("qr-safe.png", await makeQR("https://www.omerfarukermis.com/araclar/"));
  const fWifi = await save("qr-wifi.png", await makeQR("WIFI:T:WPA;S:Ev Ağı 5G;P:şifre\\;123;;"));
  const fCard = await save("qr-vcard.png", await makeQR("BEGIN:VCARD\nVERSION:3.0\nFN:Ömer Faruk Ermiş\nTEL:+905535846263\nEMAIL:omer@example.com\nORG:labfaruk\nEND:VCARD"));
  const fText = await save("qr-text.png", await makeQR("Çiğdem ışığı söndürdü — İzmir 2026", { extra: 300 }));
  const fInv = await save("qr-invert.png", await makeQR("ters renk QR", { invert: true }));
  const fBlank = await save("blank.png", await gen.evaluate(() => { const c = document.createElement("canvas"); c.width = 300; c.height = 200; const x = c.getContext("2d"); x.fillStyle = "#e33"; x.fillRect(0, 0, 220, 200); x.fillStyle = "#24c"; x.fillRect(220, 0, 80, 200); return c.toDataURL("image/png"); }));
  await gen.close();

  /* ---------- birim çevirici ---------- */
  let p = await open("birim-cevirici");
  const inA = "#uc .uc-side:first-child input", inB = "#uc .uc-side:last-child input";
  ok("varsayılan 1 cm → in", (await val(p, inB)) === "0,3937007874", await val(p, inB));
  await p.click('[data-cat="alan"]');
  ok("alan sekmesi m² → dönüm", (await txt(p, ".uc-formula")) === "1 m² = 0,001 dönüm", await txt(p, ".uc-formula"));
  await p.fill(inA, "5.000");
  ok("5.000 m² = 5 dönüm", (await val(p, inB)) === "5");
  await p.fill(inB, "2,5");
  ok("ters yön 2,5 dönüm = 2.500 m²", (await val(p, inA)) === "2.500", await val(p, inA));
  await p.click('.uc-cell[data-to="evlek"]');
  ok("karta tıkla → evlek", (await val(p, inB)) === "10", await val(p, inB));
  await p.click(".uc-swap");
  ok("yer değiştir", (await p.$eval("#uc select", (s) => s.value)) === "evlek");
  await p.click('[data-cat="sicaklik"]'); await p.fill(inA, "-40");
  ok("-40 °C = -40 °F", (await val(p, inB)) === "-40", await val(p, inB));
  await p.click('[data-cat="veri"]'); await p.fill(inA, "1");
  ok("1 GB = 1.024 MB", (await val(p, inB)) === "1.024");
  await p.click('[data-base="1000"]');
  ok("SI: 1 GB = 1.000 MB", (await val(p, inB)) === "1.000");
  await p.fill(inA, "abc");
  ok("geçersiz giriş işaretlenir", (await p.$eval(inA, (e) => e.getAttribute("aria-invalid"))) === "true");
  await p.close();
  p = await open("birim-cevirici", "?cat=sicaklik&from=f&to=c&v=212");
  ok("sorgu parametresiyle 212 °F = 100 °C", (await val(p, inB)) === "100");
  await p.close();
  for (const [slug, exp] of [["cm-inc-cevirme", "2,54"], ["kg-lb-cevirme", "0,45359237"], ["mil-km-cevirme", "1,609344"], ["fahrenheit-celsius-cevirme", "37,77777778"], ["metrekare-donum-cevirme", "1.000"], ["mb-gb-cevirme", "1.024"]]) {
    p = await open(slug);
    ok(slug + " ilk değer", (await val(p, inB)) === exp, await val(p, inB));
    ok(slug + " sekme yok", !(await p.$(".uc-tabs")));
    ok(slug + " SSS = şema", await p.evaluate(() => { const ld = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent); const faq = ld["@graph"].find((x) => x["@type"] === "FAQPage").mainEntity; const vis = [...document.querySelectorAll(".faq summary")].map((s) => s.textContent); return faq.length === vis.length && faq.every((q, i) => q.name === vis[i]); }));
    await p.close();
  }

  /* ---------- döviz (API taklit) ---------- */
  const fxCtx = await b.newContext();
  let fxMode = "both";
  await fxCtx.route("https://api.frankfurter.dev/**", (r) => fxMode === "both" ? r.fulfill({ json: FX, headers: { "access-control-allow-origin": "*" } }) : r.abort());
  await fxCtx.route("https://open.er-api.com/**", (r) => fxMode === "none" ? r.abort() : r.fulfill({ json: ER, headers: { "access-control-allow-origin": "*" } }));
  p = await open("doviz-cevirici", "", fxCtx);
  await p.waitForSelector("#fxTable tbody tr");
  ok("100 USD = 5.000 TRY", (await txt(p, "#fxOut")) === "5.000,00 TRY", await txt(p, "#fxOut"));
  ok("kur satırı", (await txt(p, "#fxRate")).startsWith("1 USD = 50,00 TRY"), await txt(p, "#fxRate"));
  ok("durum güncel + tarih", /Güncel kur.*5 Kasım 2026/.test(await txt(p, "#fxStatus")), await txt(p, "#fxStatus"));
  ok("SAR er-api'den eklendi", (await p.$$eval("#fxFrom option", (o) => o.map((x) => x.value))).includes("SAR"));
  ok("tablo SAR yıldızlı", /Suudi riyali \*/.test(await txt(p, "#fxTable")));
  await p.selectOption("#fxFrom", "EUR"); await p.selectOption("#fxTo", "USD"); await p.fill("#fxAmt", "1.000");
  ok("1.000 EUR = 1.142,86 USD", (await txt(p, "#fxOut")) === "1.142,86 USD", await txt(p, "#fxOut"));
  await p.click("#fxSwap");
  ok("yer değiştir USD→EUR", (await txt(p, "#fxOut")) === "875,00 EUR", await txt(p, "#fxOut"));
  await p.click('#fxTable tr[data-cur="GBP"]');
  ok("tablo satırı GBP→TRY", (await txt(p, "#fxOut")) === "66.666,67 TRY", await txt(p, "#fxOut"));
  ok("URL güncellenir", /from=GBP&to=TRY/.test(p.url()));
  await p.close();
  fxMode = "er";
  p = await open("doviz-cevirici", "?from=USD&to=TRY&tutar=10", fxCtx);
  await p.waitForFunction(() => /ulaşılamadı/.test(document.querySelector("#fxSrc").textContent));
  ok("ECB düşerse er-api", (await txt(p, "#fxOut")) === "497,51 TRY", await txt(p, "#fxOut"));
  await p.close();
  fxMode = "none";
  p = await open("doviz-cevirici", "", fxCtx);
  await p.waitForFunction(() => /Çevrimdışı/.test(document.querySelector("#fxStatus").textContent));
  ok("çevrimdışı önbellek kurla hesaplar", (await txt(p, "#fxOut")).endsWith("TRY") && (await txt(p, "#fxOut")) !== "—", await txt(p, "#fxOut"));
  await p.close();
  const fx2 = await b.newContext(); await fx2.route(/frankfurter|er-api/, (r) => r.abort());
  p = await open("doviz-cevirici", "", fx2);
  await p.waitForFunction(() => /alınamadı/.test(document.querySelector("#fxStatus").textContent));
  ok("önbellek yoksa hata mesajı", true);
  await p.close(); await fx2.close(); await fxCtx.close();

  /* ---------- Romen ---------- */
  p = await open("romen-rakami-cevirme");
  ok("varsayılan 2026", (await val(p, "#rRom")) === "MMXXVI");
  await p.fill("#rNum", "1987");
  ok("1987", (await val(p, "#rRom")) === "MCMLXXXVII" && (await txt(p, "#rSteps")).startsWith("M"));
  await p.fill("#rRom", "iiii");
  ok("IIII uyarısı", /doğru yazımı: IV/.test(await txt(p, "#rMsg")) && (await val(p, "#rNum")) === "4");
  await p.fill("#rRom", "XIZ");
  ok("geçersiz harf", /Z/.test(await txt(p, "#rMsg")));
  await p.fill("#rNum", "4000");
  ok("4000 sınır", /3999/.test(await txt(p, "#rMsg")));
  await p.fill("#rDate", "2026-11-06");
  ok("tarih", (await txt(p, "#rDateOut")) === "VI.XI.MMXXVI");
  await p.selectOption("#rSep", " • ");
  ok("ayraç", (await txt(p, "#rDateOut")) === "VI • XI • MMXXVI");
  await p.close();

  /* ---------- QR okuyucu ---------- */
  p = await open("qr-kod-okuyucu");
  const up = async (f) => { await p.evaluate(() => { const o = document.querySelector("#qrOut"); o.hidden = true; o.dataset.text = ""; }); await p.setInputFiles("#qrDrop input[type=file]", f); await p.waitForFunction(() => !document.querySelector("#qrOut").hidden || /bulunamadı/.test(document.querySelector("#qrMsg").textContent), null, { timeout: 15000 }); };
  await up(fUrl);
  ok("QR URL okundu", (await p.$eval("#qrOut", (e) => e.dataset.text)) === "https://bit.ly/3abcXYZ");
  ok("QR kısaltıcı uyarısı", /Kısaltılmış/.test(await txt(p, ".qr-warn")) && (await txt(p, ".qr-host")) === "bit.ly");
  await p.click("#qrOpen");
  ok("iki adımlı açma", /Eminim, bit.ly/.test(await txt(p, "#qrOpen")));
  await up(fSafe);
  ok("güvenli URL uyarısız", /Belirgin bir risk işareti yok/.test(await txt(p, ".qr-warn")));
  await up(fWifi);
  ok("Wi-Fi SSID", /Ev Ağı 5G/.test(await txt(p, "#qrOut")) && /şifre;123/.test(await txt(p, "#qrOut")) && /WPA/.test(await txt(p, "#qrOut")), await txt(p, "#qrOut"));
  await up(fCard);
  ok("vCard", /Ömer Faruk Ermiş/.test(await txt(p, "#qrOut")) && /\+905535846263/.test(await txt(p, "#qrOut")) && !!(await p.$("#qrVcf")));
  const dl = p.waitForEvent("download"); await p.click("#qrVcf"); const d = await dl;
  ok("vcf indirildi", d.suggestedFilename() === "kisi.vcf");
  await up(fText);
  ok("Türkçe metin (kenar boşluklu görsel)", (await p.$eval("#qrOut", (e) => e.dataset.text)) === "Çiğdem ışığı söndürdü — İzmir 2026", await p.$eval("#qrOut", (e) => e.dataset.text));
  await up(fInv);
  ok("ters renkli QR", (await p.$eval("#qrOut", (e) => e.dataset.text)) === "ters renk QR");
  await up(fBlank);
  ok("QR olmayan görsel mesajı", /bulunamadı/.test(await txt(p, "#qrMsg")));
  ok("geçmiş listesi", (await p.$$("#qrHist li")).length >= 5);
  const cls = await p.evaluate(() => [QRPage.classify("tel:+905551112233").type, QRPage.classify("geo:39.92,32.85").type, QRPage.classify("www.ornek.com").type, QRPage.classify("javascript:alert(1)").type, QRPage.risks(new URL("http://xn--80ak6aa92e.com")).bad, QRPage.risks(new URL("https://user@1.2.3.4/x")).list.length]);
  ok("sınıflandırma", JSON.stringify(cls) === JSON.stringify(["tel", "geo", "url", "scheme", true, 2]), cls);
  await p.close();

  /* ---------- JSON ---------- */
  p = await open("json-formatlayici");
  await p.fill("#jIn", '{"a": 1,\n  "b": [1, 2,],\n}'); await p.click("#jCheck");
  ok("JSON hata satır:sütun", /satır 2, sütun 14/.test(await txt(p, "#jMsg")) && /fazladan virgül/.test(await txt(p, "#jMsg")), await txt(p, "#jMsg"));
  await p.click("#jGo");
  ok("hataya git", (await p.$eval("#jIn", (e) => e.selectionStart)) === 22);
  await p.fill("#jIn", '{"ad":"Şükrü","liste":[1,2,{"x":null}]}'); await p.click("#jFormat");
  ok("biçimlendir", (await val(p, "#jOut")) === '{\n  "ad": "Şükrü",\n  "liste": [\n    1,\n    2,\n    {\n      "x": null\n    }\n  ]\n}');
  await p.click("#jMin");
  ok("küçült", (await val(p, "#jOut")) === '{"ad":"Şükrü","liste":[1,2,{"x":null}]}');
  await p.click('[data-view="tree"]');
  ok("ağaç", (await p.$$("#jTree .k")).length === 6 && (await p.isVisible("#jTree")));
  await p.click("#jSample");
  ok("örnek + istatistik", /Anahtar: \d+/.test(await txt(p, "#jStats")));
  const dlj = p.waitForEvent("download"); await p.click("#jDown"); ok("json indir", (await dlj).suggestedFilename() === "veri.json");
  await p.close();

  /* ---------- Base64 ---------- */
  p = await open("base64-donusturucu");
  const t0 = "Merhaba Dünya! Şişli'de çiğ köfte.";
  ok("varsayılan encode", (await val(p, "#bOut")) === Buffer.from(t0).toString("base64"));
  await p.click("#bUrl");
  ok("base64url", (await val(p, "#bOut")) === Buffer.from(t0).toString("base64url"));
  await p.click("#bUrl");
  await p.click("#bSwap");
  ok("ters çevir → decode", (await val(p, "#bOut")) === t0);
  await p.fill("#bIn", "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==");
  ok("ikili PNG tespiti", (await p.isVisible("#bBin")) && /PNG/.test(await txt(p, "#bMsg")));
  await p.fill("#bIn", "TWV*");
  ok("geçersiz karakter", /\*/.test(await txt(p, "#bMsg")));
  await p.click('[data-tab="file"]');
  await p.setInputFiles("#fDrop input[type=file]", fBlank);
  await p.waitForSelector("#fRes:not([hidden])");
  ok("dosya → data URL", (await val(p, "#fOut")).startsWith("data:image/png;base64,iVBOR"));
  await p.selectOption("#fKind", "html");
  ok("html img", /^<img src="data:image\/png;base64,/.test(await val(p, "#fOut")) && /width="300"/.test(await val(p, "#fOut")));
  await p.close();

  /* ---------- metin karşılaştırma ---------- */
  p = await open("metin-karsilastirma");
  await p.click("#dSample");
  ok("diff istatistik", /\+4 satır eklendi/.test(await txt(p, "#dStat")) && /−3 satır silindi/.test(await txt(p, "#dStat")), await txt(p, "#dStat"));
  ok("satır içi kelime vurgusu", (await p.$$("#dOut td.add ins")).length >= 2 && (await p.$$("#dOut td.del del")).length >= 2);
  await p.click('[data-view="unified"]');
  ok("birleşik görünüm", (await p.$$("#dOut table col")).length === 3);
  await p.click('[data-mode="word"]');
  ok("kelime modu", (await p.$$("#dOut .df-inline ins")).length >= 3);
  await p.fill("#dA", "İSTANBUL\nAnkara"); await p.fill("#dB", "istanbul\nAnkara"); await p.click("#dCase"); await p.waitForTimeout(300);
  ok("Türkçe harf duyarsız", /Metinler aynı/.test(await txt(p, "#dStat")), await txt(p, "#dStat"));
  const many = Array.from({ length: 3000 }, (_, i) => "satır " + i).join("\n");
  await p.click('[data-mode="line"]');
  await p.fill("#dA", many); await p.fill("#dB", many.replace("satır 1500", "değişti")); await p.waitForTimeout(800);
  ok("3000 satır + katlama", /\+1 satır/.test(await txt(p, "#dStat")) && (await p.$$("#dOut tr.fold")).length === 2, await txt(p, "#dStat"));
  await p.click("#dOut tr.fold");
  ok("katlanmış açılır", (await p.$$("#dOut tr.fold")).length === 1);
  await p.close();

  /* ---------- renk ---------- */
  p = await open("renk-kodu-donusturucu");
  await p.fill("#c-rgb", "rgb(255, 0, 0)");
  ok("rgb → hex", (await val(p, "#c-hex")) === "#FF0000" && (await val(p, "#c-cmyk")) === "cmyk(0%, 100%, 100%, 0%)");
  await p.fill("#c-hex", "lacivert");
  ok("Türkçe renk adı", (await val(p, "#c-rgb")) === "rgb(0, 0, 128)");
  ok("tonlar", (await p.$$("#cShades button")).length === 9);
  await p.fill("#kFg", "#767676"); await p.fill("#kBg", "#FFFFFF");
  ok("kontrast 4,54", (await txt(p, "#kRatio")) === "4,54 : 1" && /✓ AA normal/.test(await txt(p, "#kBadges")) && /✗ AAA normal/.test(await txt(p, "#kBadges")), await txt(p, "#kRatio"));
  await p.selectOption("#pCount", "4");
  await p.setInputFiles("#pDrop input[type=file]", fBlank);
  await p.waitForSelector("#pRes:not([hidden])");
  const pal = await p.$$eval("#pPal button", (x) => x.map((e) => e.dataset.hex));
  ok("palet baskın kırmızı", pal[0] === "#EE3333" && /^#2[34]4[34]C[BC]$/.test(pal[1]), pal);
  await p.close();

  /* ---------- lorem ---------- */
  p = await open("lorem-ipsum-olusturucu");
  ok("3 paragraf Lorem", (await val(p, "#lOut")).startsWith("Lorem ipsum dolor sit amet") && (await val(p, "#lOut")).split("\n\n").length === 3);
  await p.click('[data-type="tr"]');
  ok("Türkçe", !/lorem/i.test(await val(p, "#lOut")) && /[çğışöüİ]/.test(await val(p, "#lOut")));
  await p.click('[data-unit="w"]'); await p.fill("#lCount", "50");
  ok("50 kelime", (await val(p, "#lOut")).split(" ").length === 50 && /Kelime: 50/.test(await txt(p, "#lStats")));
  await p.click("#lHtml"); await p.click('[data-unit="p"]'); await p.fill("#lCount", "2");
  ok("HTML p", ((await val(p, "#lOut")).match(/<p>/g) || []).length === 2);
  await p.close();

  /* ---------- URL ---------- */
  p = await open("url-encode-decode");
  ok("encode Türkçe", (await val(p, "#uOut")) === "%C3%A7i%C4%9F%20k%C3%B6fte%20%26%20ayran", await val(p, "#uOut"));
  await p.click("#uPlus");
  ok("form +", (await val(p, "#uOut")) === "%C3%A7i%C4%9F+k%C3%B6fte+%26+ayran");
  await p.click("#uPlus");
  await p.click('[data-mode="dec"]');
  ok("decode geri", (await val(p, "#uOut")) === "çiğ köfte & ayran");
  await p.fill("#uIn", "abc%C5");
  ok("hatalı % dizisi", /4\. karakter/.test(await txt(p, "#uMsg")), await txt(p, "#uMsg"));
  await p.click("#uSample");
  ok("URL parçaları", /ornek\.com/.test(await txt(p, "#uPartsBody")) && /şehir/.test(await txt(p, "#uQuery")) && /İzmir/.test(await txt(p, "#uQuery")));
  await p.click('[data-mode="enc"]'); await p.selectOption("#uScope", "full"); await p.fill("#uIn", "https://ornek.com/ürün listesi?a=1&b=ş");
  ok("encodeURI tam adres", (await val(p, "#uOut")) === "https://ornek.com/%C3%BCr%C3%BCn%20listesi?a=1&b=%C5%9F");
  await p.close();

  /* ---------- UUID ---------- */
  p = await open("uuid-olusturucu");
  let lines = (await val(p, "#gOut")).split("\n");
  ok("5 adet v4", lines.length === 5 && lines.every((l) => /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(l)), lines);
  await p.click('[data-ver="7"]'); await p.fill("#gCount", "100"); await p.dispatchEvent("#gCount", "change");
  lines = (await val(p, "#gOut")).split("\n");
  ok("100 adet v7 sıralı", lines.length === 100 && lines.every((l, i) => /^[0-9a-f]{8}-[0-9a-f]{4}-7/.test(l) && (!i || l > lines[i - 1])));
  await p.click("#gUpper"); await p.click("#gBraces");
  ok("biçim", /^\{[0-9A-F-]{36}\}$/.test((await val(p, "#gOut")).split("\n")[0]));
  await p.fill("#vIn", lines[0]);
  ok("doğrulama v7 + zaman", /v7/.test(await txt(p, "#vOut")) && /2026|20\d\d/.test(await txt(p, "#vOut")));
  await p.fill("#vIn", "nope");
  ok("geçersiz uuid", /Geçerli bir UUID değil/.test(await txt(p, "#vOut")));
  await p.close();

  /* ---------- konsol hataları ---------- */
  for (const [k, v] of Object.entries(errs)) ok("konsol temiz: " + k, !v.length, v);
  await b.close();
  console.log(`\n${pass} geçti, ${fail} başarısız`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
