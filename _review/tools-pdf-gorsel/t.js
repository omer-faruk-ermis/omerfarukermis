  async "sifreli-pdf"(b) {
    const p = await open(b, "pdf-to-jpg");
    const r = [];
    await upload(p, ["locked.pdf"]);
    await W(p, "#ftPass");
    await p.fill("#ftPass", "yanlis"); await p.click(".ft-pass button[type=submit]");
    await W(p, ".ft-pass b:text('Şifre yanlış')");
    r.push(ok(true, "yanlış şifrede form tekrar soruyor"));
    await p.fill("#ftPass", "1234"); await p.click(".ft-pass button[type=submit]");
    await W(p, "#pages li");
    const f = await download(p, () => p.click("#go"));
    const m = await sharp(f).metadata();
    r.push(ok(m.format === "jpeg", "doğru şifreyle açıldı ve JPG indi (prompt yok): " + path.basename(f)));
    return { r, errs: p.errs };
  },
  async "qr-url"(b) {
    const p = await open(b, "qr-kod-olusturucu");
    const r = [];
    await p.fill("#url", "ornek"); await p.waitForTimeout(400);
    r.push(ok(/web adresi gibi görünmüyor/.test(await p.textContent("#qrMsg")) && await p.isDisabled("#dlPng"), "\"ornek\" -> uyarı, QR yok"));
    await p.fill("#url", "ornek.com/menu"); await p.waitForTimeout(400);
    r.push(ok((await p.textContent("#payload")) === "https://ornek.com/menu" && /https:\/\/ ekledik/.test(await p.textContent("#qrMsg")), "\"ornek.com/menu\" -> https:// eklendi, not gösterildi"));
    return { r, errs: p.errs };
  },
  async "cevrimdisi"(b) {
    // Sayfa açılır, boşta kütüphaneler yüklenir, sonra internet kesilir: araç yine çalışmalı.
    const r = [];
    const cases = [
      ["jpg-to-pdf", ["photo1.jpg", "photo2.jpg"], async (f) => (await pdfInfo(f)).pages === 2],
      ["pdf-to-jpg", ["doc-a.pdf"], async (f) => (await zipEntries(f)).length === 3],
      ["pdf-birlestirme", ["doc-a.pdf", "doc-b.pdf"], async (f) => (await pdfInfo(f)).pages === 5],
      ["pdf-bolme", ["doc-10.pdf"], null],
      ["pdf-sikistirma", ["scan.pdf"], async (f) => (await pdfInfo(f)).pages === 3],
      ["resim-kucultme", ["photo1.jpg", "big.jpg"], async (f) => (await zipEntries(f)).length === 2],
      ["heic-to-jpg", ["sample.heic"], async (f) => (await sharp(f).metadata()).format === "jpeg"],
    ];
    for (const [slug, files, check] of cases) {
      const ctx = await b.newContext({ acceptDownloads: true });
      const p = await ctx.newPage();
      await p.goto(`${BASE}/${slug}/`, { waitUntil: "networkidle" });
      await p.waitForSelector("html[data-ft-ready]", { timeout: 30000 });
      await ctx.setOffline(true);
      await p.setInputFiles("#drop input[type=file]", files.map(FX));
      if (slug === "pdf-bolme") { await p.waitForSelector("#pages li:nth-child(10)"); await p.fill("#ranges", "1-5, 6-10"); }
      if (slug === "pdf-birlestirme") await p.waitForFunction(() => [...document.querySelectorAll("#list .ft-sub")].filter((e) => /sayfa/.test(e.textContent)).length === 2);
      if (slug === "pdf-to-jpg" || slug === "pdf-sikistirma") await p.waitForSelector("#work:not([hidden])");
      const f = await download(p, () => p.click("#go"), 60000).catch(async (e) => { throw new Error(slug + " çevrimdışı indirme yok: " + (await status(p))); });
      const good = check ? await check(f) : fs.statSync(f).size > 100;
      r.push(ok(good, `${slug}: internet kapalıyken çalıştı (${path.basename(f)})`));
      await ctx.close();
    }
    return { r, errs: [] };
  },
  async "mobil"(b) {
    const r = [];
    const ctx = await b.newContext({ acceptDownloads: true, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    const p = await ctx.newPage();
    await p.goto(`${BASE}/jpg-to-pdf/`, { waitUntil: "networkidle" });
    r.push(ok((await p.textContent("#drop .ft-t-main")) === "Resimlerini seç", "dokunmatik cihazda dropzone başlığı: " + await p.textContent("#drop .ft-t-main")));
    r.push(ok(!(await p.getAttribute("details.ft-adv", "open") !== null), "ayarlar mobilde kapalı geliyor"));
    await p.setInputFiles("#drop input[type=file]", ["photo1.jpg", "photo2.jpg", "alpha.png", "image.webp"].map(FX));
    await p.waitForSelector("#list li:nth-child(4) img");
    const box = await p.locator("#go").boundingBox();
    r.push(ok(box && box.y + box.height <= 844 && box.y > 600, `"PDF oluştur" ekranın altında görünür (y=${Math.round(box.y)})`));
    r.push(ok(/4 resim/.test(await p.textContent(".ft-actionbar [data-mini]")), "eylem çubuğu özeti: " + await p.textContent(".ft-actionbar [data-mini]")));
    r.push(ok(/A4 · Otomatik · Normal · Dengeli/.test(await p.textContent("details.ft-adv [data-sum]")), "ayar özeti: " + await p.textContent("details.ft-adv [data-sum]")));
    await p.goto(`${BASE}/qr-kod-olusturucu/`, { waitUntil: "networkidle" });
    await p.fill("#url", "https://www.omerfarukermis.com/"); await p.waitForTimeout(500);
    const qb = await p.locator("#qrBox").boundingBox(), db = await p.locator("details.qr-more").boundingBox();
    r.push(ok(qb.y < db.y && qb.y < 900, `QR önizleme içerik alanının hemen altında (y=${Math.round(qb.y)}), ayarlar altta ve kapalı (${await p.getAttribute("details.qr-more", "open") === null})`));
    await ctx.close();
    return { r, errs: [] };
  },
