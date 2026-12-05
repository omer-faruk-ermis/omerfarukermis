// Fonksiyonel testler: node run-tests.cjs [slug...]
// Her test: sayfayı açar, fixture yükler, aracı çalıştırır, indirmeyi yakalar, çıktıyı doğrular.
const T = "C:/Users/user/AppData/Local/Temp/claude/ec29f026d20d029c/0e3c3f4c-9fd4-4fe3-83be-28598e09a647/scratchpad/";
const { chromium } = require(T + "tools/node_modules/playwright-core");
const sharp = require(T + "tools/node_modules/sharp");
const { PDFDocument } = require(T + "pgdeps/node_modules/pdf-lib");
const JSZip = require(T + "pgdeps/node_modules/jszip");
const fs = require("fs"), path = require("path");
const BASE = "http://localhost:4610";
const FX = (f) => path.join(__dirname, "fixtures", f);
const OUT = path.join(__dirname, "out"); fs.mkdirSync(OUT, { recursive: true });
const results = [];
function ok(cond, msg) { if (!cond) throw new Error("BAŞARISIZ: " + msg); return msg; }

async function open(b, slug) {
  const ctx = await b.newContext({ acceptDownloads: true, viewport: { width: 1280, height: 900 } });
  const p = await ctx.newPage();
  const errs = [];
  p.on("console", (m) => { if (m.type() === "error") errs.push("console: " + m.text()); });
  p.on("pageerror", (e) => errs.push("pageerror: " + e.message));
  p.on("dialog", (d) => d.dismiss());
  await p.goto(`${BASE}/${slug}/`, { waitUntil: "networkidle" });
  p.errs = errs;
  return p;
}
async function upload(p, files, sel = "#drop input[type=file]") { await p.setInputFiles(sel, files.map(FX)); }
const W = (p, s, o) => p.waitForSelector(s, o).catch((e) => { throw new Error("bekleme: " + s + " / " + e.message.split(/\n/)[0]); });
async function download(p, action, timeout = 120000) {
  const [d] = await Promise.all([p.waitForEvent("download", { timeout }), action()]);
  const file = path.join(OUT, d.suggestedFilename());
  await d.saveAs(file);
  return file;
}
async function pdfInfo(file) {
  const d = await PDFDocument.load(fs.readFileSync(file));
  return { pages: d.getPageCount(), sizes: d.getPages().map((pg) => { const { width, height } = pg.getSize(); return [Math.round(width), Math.round(height), pg.getRotation().angle]; }), bytes: fs.statSync(file).size };
}
async function zipEntries(file) {
  const z = await JSZip.loadAsync(fs.readFileSync(file));
  const out = [];
  for (const n of Object.keys(z.files)) out.push({ name: n, buf: await z.files[n].async("nodebuffer") });
  return out;
}
async function status(p) { return (await p.textContent("#st .ft-msg").catch(() => "")) || ""; }

const TESTS = {
  async "jpg-to-pdf"(b) {
    const p = await open(b, "jpg-to-pdf");
    await upload(p, ["photo1.jpg", "photo2.jpg", "alpha.png", "image.webp"]);
    await W(p, "#list li:nth-child(4)");
    // ikinciyi döndür, sonuncuyu başa al
    await p.click("#list li:nth-child(2) [data-act=rot]");
    await p.click("#list li:nth-child(4) [data-act=left]");
    const f = await download(p, () => p.click("#go"));
    const info = await pdfInfo(f);
    const r = [ok(info.pages === 4, `4 sayfa (${info.pages})`)];
    // A4, otomatik yön: photo1 yatay -> yatay A4
    r.push(ok(info.sizes.every((s) => (s[0] === 595 && s[1] === 842) || (s[0] === 842 && s[1] === 595)), "tüm sayfalar A4: " + JSON.stringify(info.sizes)));
    // resim boyutunda
    await p.selectOption("#size", "fit"); await p.selectOption("#margin", "0"); await p.selectOption("#quality", "orig");
    const f2 = await download(p, () => p.click("#go"));
    const i2 = await pdfInfo(f2);
    r.push(ok(i2.sizes[0][0] === 1200 && i2.sizes[0][1] === 900, "fit modunda 1. sayfa 1600x1200px -> 1200x900pt: " + JSON.stringify(i2.sizes[0])));
    r.push(ok(i2.sizes.some((s) => s[0] === 1050 && s[1] === 675), "döndürülmüş photo2 900x1400 -> 1050x675pt"));
    // hatalı tür
    await upload(p, ["doc-a.pdf"]);
    await W(p, "#st.is-error");
    r.push(ok(/PDF bir resim değil/.test(await status(p)) && await p.$('#st a[href="/pdf-birlestirme/"]'), "PDF reddedildi, satır içi mesaj + bağlantı: " + (await status(p)).slice(0, 70)));
    // HEIC satır içinde JPG'ye çevrilip eklenir
    await p.click("#clear");
    await upload(p, ["sample.heic", "photo1.jpg"]);
    const f3 = await download(p, () => p.click("#go"), 90000);
    const i3 = await pdfInfo(f3);
    r.push(ok(i3.pages === 2, "HEIC + JPG -> 2 sayfalık PDF (" + path.basename(f3) + ")"));
    return { r, errs: p.errs };
  },
  async "pdf-to-jpg"(b) {
    const p = await open(b, "pdf-to-jpg");
    const r = [];
    await upload(p, ["not-a-pdf.pdf"]);
    await W(p, "#st.is-error");
    r.push(ok(/okunamadı|PDF değil/.test(await status(p)), "bozuk PDF mesajı: " + await status(p)));
    await upload(p, ["doc-10.pdf"]);
    await W(p, "#pages li:nth-child(10)");
    await W(p, "#pages li:nth-child(1) canvas");
    const z = await download(p, () => p.click("#go"));
    const ents = (await zipEntries(z)).filter((e) => /\.jpg$/.test(e.name));
    r.push(ok(ents.length === 10, "ZIP içinde 10 JPG: " + ents.length));
    const m = await sharp(ents[0].buf).metadata();
    r.push(ok(m.format === "jpeg" && m.width === 1240 && Math.abs(m.height - 1754) <= 1, `150 DPI A4 = ${m.width}x${m.height} jpeg`));
    // tek sayfa seç, 300 DPI
    await p.click("#pages li:nth-child(3)");
    await p.selectOption("#dpi", "300");
    const one = await download(p, () => p.click("#go"));
    const m2 = await sharp(one).metadata();
    r.push(ok(/sayfa-03\.jpg$/.test(one) && m2.width === 2480, "tek sayfa 300 DPI: " + path.basename(one) + " " + m2.width + "x" + m2.height));
    return { r, errs: p.errs };
  },
  async "pdf-to-png"(b) {
    const p = await open(b, "pdf-to-png");
    await upload(p, ["doc-b.pdf"]);
    await W(p, "#pages li:nth-child(2)");
    await p.selectOption("#dpi", "96");
    const z = await download(p, () => p.click("#go"));
    const ents = (await zipEntries(z)).filter((e) => /\.png$/.test(e.name));
    const m = await sharp(ents[1].buf).metadata();
    return { r: [ok(ents.length === 2, "ZIP içinde 2 PNG"), ok(m.format === "png" && m.width === 816 && m.height === 1056, `Letter 96 DPI = ${m.width}x${m.height}`)], errs: p.errs };
  },
  async "pdf-birlestirme"(b) {
    const p = await open(b, "pdf-birlestirme");
    const r = [];
    await upload(p, ["doc-a.pdf", "doc-b.pdf", "doc-10.pdf", "locked.pdf"]);
    await p.waitForFunction(() => document.querySelectorAll("#list .ft-sub").length === 4 && [...document.querySelectorAll("#list .ft-sub")].every((e) => /sayfa|eklenmeyecek/.test(e.textContent)));
    r.push(ok(/şifre/i.test(await status(p)), "şifreli PDF uyarısı: " + await status(p)));
    // doc-10 için yalnız 2-3, doc-b'yi başa al
    await p.fill("#list li:nth-child(3) input", "2-3");
    await p.click("#list li:nth-child(2) [data-act=left]");
    const f = await download(p, () => p.click("#go"));
    const info = await pdfInfo(f);
    r.push(ok(info.pages === 7, "2+3+2 = 7 sayfa: " + info.pages));
    r.push(ok(info.sizes[0][0] === 612 && info.sizes[2][0] === 595, "sıra: önce Letter (doc-b) sonra A4"));
    await p.fill("#list li:nth-child(3) input", "12-14");
    await p.click("#go");
    await W(p, "#st.is-error");
    r.push(ok(/geçersiz/.test(await status(p)), "geçersiz aralık: " + await status(p)));
    return { r, errs: p.errs };
  },
  async "pdf-bolme"(b) {
    const p = await open(b, "pdf-bolme");
    const r = [];
    await upload(p, ["doc-10.pdf"]);
    await W(p, "#pages li:nth-child(10)");
    await p.fill("#ranges", "1-3, 4-8, 9-");
    const z = await download(p, () => p.click("#go"));
    const ents = (await zipEntries(z)).filter((e) => e.name.endsWith(".pdf"));
    const counts = [];
    for (const e of ents) counts.push((await PDFDocument.load(e.buf)).getPageCount());
    r.push(ok(JSON.stringify(counts.sort()) === "[2,3,5]", "aralıklar -> 3 PDF, sayfa sayıları " + JSON.stringify(counts)));
    await p.click("#mode [data-v=each]");
    const z2 = await download(p, () => p.click("#go"));
    r.push(ok((await zipEntries(z2)).filter((e) => e.name.endsWith(".pdf")).length === 10, "her sayfa ayrı -> 10 PDF"));
    await p.click("#mode [data-v=every]"); await p.fill("#every", "4");
    const z3 = await download(p, () => p.click("#go"));
    r.push(ok((await zipEntries(z3)).length === 3, "her 4 sayfada -> 3 PDF"));
    await p.click("#pages li:nth-child(2)"); await p.click("#pages li:nth-child(7)");
    const one = await download(p, () => p.click("#go"));
    r.push(ok((await pdfInfo(one)).pages === 2, "seçerek çıkar -> 2 sayfalık tek PDF"));
    await p.click("#mode [data-v=ranges]"); await p.fill("#ranges", "abc");
    await p.click("#go"); await W(p, "#st.is-error");
    r.push(ok(/anlaşılamadı/.test(await status(p)), "hatalı aralık mesajı: " + await status(p)));
    return { r, errs: p.errs };
  },
  async "pdf-sayfa-silme"(b) {
    const p = await open(b, "pdf-sayfa-silme");
    const r = [];
    await upload(p, ["doc-10.pdf"]);
    await W(p, "#pages li:nth-child(10)");
    await p.click("#pages li:nth-child(1)"); await p.fill("#ranges", "1, 4-6");
    await p.waitForTimeout(100);
    r.push(ok((await p.$$eval("#pages [aria-pressed=true]", (x) => x.length)) === 4, "yazılan aralık 4 sayfayı işaretledi " + await p.textContent("#info")));
    const f = await download(p, () => p.click("#go"));
    r.push(ok((await pdfInfo(f)).pages === 6, "10 - 4 = 6 sayfa"));
    await p.fill("#ranges", "1-10"); await p.waitForTimeout(100);
    r.push(ok(await p.isDisabled("#go"), "tüm sayfalar seçilince silme kapalı"));
    return { r, errs: p.errs };
  },
  async "pdf-dondurme"(b) {
    const p = await open(b, "pdf-dondurme");
    const r = [];
    await upload(p, ["doc-a.pdf"]);
    await W(p, "#pages li:nth-child(3) canvas");
    await p.click("#pages li:nth-child(2)");
    await p.click("#pages li:nth-child(3) [data-act=rot]"); await p.click("#pages li:nth-child(3) [data-act=rot]");
    const f = await download(p, () => p.click("#go"));
    const i = await pdfInfo(f);
    r.push(ok(JSON.stringify(i.sizes.map((s) => s[2])) === "[0,90,180]", "dönüşler [0,90,180]: " + JSON.stringify(i.sizes.map((s) => s[2]))));
    await p.click("#allL");
    const f2 = await download(p, () => p.click("#go"));
    r.push(ok(JSON.stringify((await pdfInfo(f2)).sizes.map((s) => s[2])) === "[270,0,90]", "tümünü sola sonrası [270,0,90]"));
    return { r, errs: p.errs };
  },
  async "pdf-sikistirma"(b) {
    const p = await open(b, "pdf-sikistirma");
    const r = [];
    await upload(p, ["scan.pdf"]);
    await W(p, "#work:not([hidden])");
    const f = await download(p, () => p.click("#go"));
    const i = await pdfInfo(f), before = fs.statSync(FX("scan.pdf")).size;
    r.push(ok(i.pages === 3 && i.sizes[0][0] === 595 && i.sizes[0][1] === 842, "3 sayfa, A4 korunmuş"));
    r.push(ok(i.bytes < before * 0.5, `Dengeli: ${(before / 1048576).toFixed(2)} MB -> ${(i.bytes / 1048576).toFixed(2)} MB`));
    await p.click("#level [data-v=strong]");
    const f2 = await download(p, () => p.click("#go"));
    r.push(ok(fs.statSync(f2).size < i.bytes, "Güçlü < Dengeli: " + fs.statSync(f2).size));
    r.push(ok(await p.isVisible("#warnStrong"), "güçlü modda metin uyarısı görünüyor"));
    // metin PDF + kayıpsız: küçülmezse indirme yok, uyarı var
    await upload(p, ["doc-a.pdf"]);
    await W(p, "#fmeta:text('3 sayfa')");
    await p.click("#level [data-v=lossless]");
    await p.click("#go");
    await W(p, "#res:not([hidden])");
    const txt = await p.textContent("#res");
    r.push(ok(/küçülmedi|−/.test(txt), "kayıpsız sonuç: " + txt.replace(/\s+/g, " ").slice(0, 80)));
    return { r, errs: p.errs };
  },
  async "png-to-jpg"(b) {
    const p = await open(b, "png-to-jpg");
    const r = [];
    await upload(p, ["alpha.png"]);
    await W(p, "#list li");
    await p.fill("#bgTxt", "#ff0000"); await p.press("#bgTxt", "Tab");
    const f = await download(p, () => p.click("#go"));
    const m = await sharp(f).metadata();
    const px = await sharp(f).extract({ left: 2, top: 2, width: 1, height: 1 }).raw().toBuffer();
    r.push(ok(m.format === "jpeg" && m.width === 800 && m.height === 600, "JPG 800x600"));
    r.push(ok(px[0] > 230 && px[1] < 30 && px[2] < 30, "şeffaf köşe kırmızı ile doldu: " + [...px].join(",")));
    await upload(p, ["photo1.jpg"]);
    const t = await p.textContent(".toast").catch(() => "");
    r.push(ok(/yalnız PNG/.test(t), "JPG reddedildi: " + t));
    return { r, errs: p.errs };
  },
  async "jpg-to-png"(b) {
    const p = await open(b, "jpg-to-png");
    await upload(p, ["photo1.jpg", "photo2.jpg"]);
    await W(p, "#list li:nth-child(2)");
    const z = await download(p, () => p.click("#go"));
    const e = (await zipEntries(z)).filter((x) => x.name.endsWith(".png"));
    const m = await sharp(e.find((x) => x.name === "photo2.png").buf).metadata();
    return { r: [ok(e.length === 2, "ZIP içinde 2 PNG"), ok(m.format === "png" && m.width === 900 && m.height === 1400, "photo2.png 900x1400")], errs: p.errs };
  },
  async "webp-to-jpg"(b) {
    const p = await open(b, "webp-to-jpg");
    await upload(p, ["image.webp"]);
    await W(p, "#list li");
    const f = await download(p, () => p.click("#go"));
    const m = await sharp(f).metadata();
    await p.click("#fmt [data-v=png]");
    const f2 = await download(p, () => p.click("#go"));
    const m2 = await sharp(f2).metadata();
    return { r: [ok(m.format === "jpeg" && m.width === 1000, "WebP->JPG 1000x700"), ok(m2.format === "png" && /\.png$/.test(f2), "WebP->PNG")], errs: p.errs };
  },
  async "heic-to-jpg"(b) {
    const p = await open(b, "heic-to-jpg");
    await upload(p, ["sample.heic"]);
    await W(p, "#list li");
    const f = await download(p, () => p.click("#go"), 90000);
    const m = await sharp(f).metadata();
    return { r: [ok(m.format === "jpeg" && m.width > 100, `HEIC->JPG ${m.width}x${m.height}, ${fs.statSync(f).size} B`)], errs: p.errs };
  },
  async "resim-kucultme"(b) {
    const p = await open(b, "resim-kucultme");
    const r = [];
    await upload(p, ["big.jpg"]);
    await W(p, "#list li");
    const f = await download(p, () => p.click("#go"));
    const m = await sharp(f).metadata(), s0 = fs.statSync(FX("big.jpg")).size, s1 = fs.statSync(f).size;
    r.push(ok(m.width === 1920 && s1 < s0 / 3, `kalite 75 + 1920px: ${(s0 / 1024).toFixed(0)} KB -> ${(s1 / 1024).toFixed(0)} KB, ${m.width}x${m.height}`));
    await p.click("#mode [data-v=target]"); await p.fill("#target", "100"); await p.selectOption("#max", "0");
    const f2 = await download(p, () => p.click("#go"));
    const s2 = fs.statSync(f2).size, m2 = await sharp(f2).metadata();
    r.push(ok(s2 <= 100 * 1024, `hedef 100 KB: ${(s2 / 1024).toFixed(1)} KB, ${m2.width}x${m2.height}`));
    await p.click("#clear");
    await upload(p, ["photo1.jpg", "alpha.png"]);
    await p.click("#mode [data-v=quality]");
    const z = await download(p, () => p.click("#go"));
    const names = (await zipEntries(z)).map((e) => e.name).sort();
    r.push(ok(JSON.stringify(names) === '["alpha.webp","photo1.jpg"]', "toplu: " + JSON.stringify(names) + " (şeffaf PNG -> WebP)"));
    return { r, errs: p.errs };
  },
  async "resim-boyutlandirma"(b) {
    const p = await open(b, "resim-boyutlandirma");
    const r = [];
    await upload(p, ["photo1.jpg"]);
    await W(p, "#orig:text('1600')");
    await p.fill("#w", "800");
    r.push(ok((await p.inputValue("#h")) === "600", "oran kilidi: 800 -> yükseklik 600"));
    const f = await download(p, () => p.click("#go"));
    const m = await sharp(f).metadata();
    r.push(ok(m.width === 800 && m.height === 600 && m.format === "jpeg", `piksel: ${m.width}x${m.height}`));
    await p.click("#mode [data-v=preset]"); await p.selectOption("#preset", "531x709");
    const f2 = await download(p, () => p.click("#go"));
    const m2 = await sharp(f2).metadata();
    r.push(ok(m2.width === 531 && m2.height === 709, `vesikalık kırp: ${m2.width}x${m2.height}`));
    await upload(p, ["photo2.jpg"]);
    await p.click("#mode [data-v=pct]"); await p.fill("#pct", "25"); await p.selectOption("#fmt", "png");
    const z = await download(p, () => p.click("#go"));
    const e = await zipEntries(z);
    const dims = [];
    for (const x of e) { const mm = await sharp(x.buf).metadata(); dims.push(mm.format + " " + mm.width + "x" + mm.height); }
    r.push(ok(dims.sort().join(",") === "png 225x350,png 400x300", "toplu %25 PNG: " + dims.join(", ")));
    return { r, errs: p.errs };
  },
  async "qr-kod-olusturucu"(b) {
    const p = await open(b, "qr-kod-olusturucu");
    const r = [];
    const decode = async (file) => {
      const b64 = fs.readFileSync(file).toString("base64");
      return p.evaluate(async (b64) => {
        if (!window.jsQR) await new Promise((res) => { const s = document.createElement("script"); s.src = "https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js"; s.onload = res; document.head.appendChild(s); });
        const im = new Image(); im.src = "data:image/png;base64," + b64; await im.decode();
        const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const x = c.getContext("2d"); x.drawImage(im, 0, 0);
        const d = x.getImageData(0, 0, c.width, c.height); const q = jsQR(d.data, d.width, d.height); return q && q.data;
      }, b64);
    };
    await p.fill("#url", "omerfarukermis.com/araclar/?q=şğü");
    await W(p, "#dlPng:not([disabled])");
    const f = await download(p, () => p.click("#dlPng"));
    const m = await sharp(f).metadata();
    const txt = await decode(f);
    r.push(ok(txt === "https://omerfarukermis.com/araclar/?q=şğü", `PNG ${m.width}px çözüldü: ${txt}`));
    const s = await download(p, () => p.click("#dlSvg"));
    r.push(ok(/^<svg[^>]+viewBox/.test(fs.readFileSync(s, "utf8")), "SVG geçerli"));
    await p.click("#type [data-v=wifi]");
    await p.fill("#ssid", "Ev;Ağı"); await p.fill("#wpass", "p@ss:1");
    await p.waitForTimeout(300);
    const f2 = await download(p, () => p.click("#dlPng"));
    const t2 = await decode(f2);
    r.push(ok(t2 === String.raw`WIFI:T:WPA;S:Ev\;Ağı;P:p@ss\:1;;`, "Wi-Fi içerik: " + t2));
    await p.click("#type [data-v=wa]"); await p.fill("#wanum", "0553 584 62 63"); await p.fill("#watext", "Merhaba");
    await p.waitForTimeout(300);
    r.push(ok((await p.textContent("#payload")) === "https://wa.me/905535846263?text=Merhaba", "WhatsApp: " + await p.textContent("#payload")));
    await p.fill("#fgTxt", "#eeeeee"); await p.press("#fgTxt", "Tab"); await p.waitForTimeout(300);
    r.push(ok(/kontrast/i.test(await p.textContent("#qrMsg")), "düşük kontrast uyarısı"));
    return { r, errs: p.errs };
  },
  async "arka-plan-silme"(b) {
    const p = await open(b, "arka-plan-silme");
    const r = [];
    const net = [];
    p.on("request", (q) => { if (!/localhost|fonts\.g/.test(q.url())) net.push(new URL(q.url()).host); });
    await upload(p, ["portrait.jpg"]);
    const t0 = Date.now();
    await p.waitForSelector("#dl:not([disabled])", { timeout: 300000 }).catch(async (e) => { throw new Error("bekleme dl: " + (await status(p))); });
    r.push(ok(true, "işlem süresi (model indirme dahil) " + ((Date.now() - t0) / 1000).toFixed(1) + " sn; " + await status(p)));
    const f = await download(p, () => p.click("#dl"));
    const img = sharp(f), m = await img.metadata();
    const { data } = await img.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    let transp = 0, opaque = 0; for (let i = 3; i < data.length; i += 4) { if (data[i] < 10) transp++; else if (data[i] > 245) opaque++; }
    const n = data.length / 4;
    const center = data[((384 * 768) + 384) * 4 + 3], corner = data[((5 * 768) + 5) * 4 + 3];
    r.push(ok(m.format === "png" && m.hasAlpha && m.width === 768, `PNG ${m.width}x${m.height} alfa kanallı`));
    r.push(ok(corner < 20 && center > 200, `köşe şeffaf (alfa ${corner}), merkez dolu (alfa ${center}); şeffaf %${(transp / n * 100).toFixed(0)}, opak %${(opaque / n * 100).toFixed(0)}`));
    await p.click("#bgMode [data-v=white]");
    await p.waitForTimeout(400);
    const j = await download(p, () => p.click("#dlJpg"));
    const jm = await sharp(j).metadata();
    const px = await sharp(j).extract({ left: 3, top: 3, width: 1, height: 1 }).raw().toBuffer();
    r.push(ok(jm.format === "jpeg" && px[0] > 240 && px[1] > 240, "beyaz zeminli JPG, köşe " + [...px].join(",")));
    r.push(ok(true, "dış istekler: " + [...new Set(net)].join(", ")));
    return { r, errs: p.errs };
  },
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
  // @tests-end
};

(async () => {
  const want = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true });
  for (const [slug, fn] of Object.entries(TESTS)) {
    if (want.length && !want.includes(slug)) continue;
    const t0 = Date.now();
    try {
      const { r, errs } = await fn(b);
      results.push({ slug, pass: true, checks: r, errs, ms: Date.now() - t0 });
    } catch (e) { results.push({ slug, pass: false, error: e.message.split("\n")[0], ms: Date.now() - t0 }); }
    const x = results[results.length - 1];
    console.log(`${x.pass ? "PASS" : "FAIL"} ${slug} (${(x.ms / 1000).toFixed(1)}s)`);
    (x.checks || []).forEach((c) => console.log("   ✓ " + c));
    if (x.error) console.log("   ✗ " + x.error);
    (x.errs || []).forEach((c) => console.log("   ! " + c));
  }
  await b.close();
  const file = path.join(__dirname, "results.json");
  const prev = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
  results.forEach((x) => { prev[x.slug] = { ...x, at: new Date().toISOString() }; });
  fs.writeFileSync(file, JSON.stringify(prev, null, 2));
})();
