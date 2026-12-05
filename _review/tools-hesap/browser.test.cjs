/* Tarayıcı fonksiyon testi: formu doldur, sonucu oku.  node _review/tools-hesap/browser.test.cjs */
const { chromium } = require("C:/Users/user/AppData/Local/Temp/claude/ec29f026d20d029c/0e3c3f4c-9fd4-4fe3-83be-28598e09a647/scratchpad/tools/node_modules/playwright-core");
const BASE = "http://localhost:4610";
let pass = 0, fail = 0;
const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log("FAIL", name, info === undefined ? "" : "→ " + info); } };
const txt = (p, sel) => p.$eval(sel, (e) => e.textContent.replace(/\s+/g, " ").trim());

(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, permissions: ["clipboard-read", "clipboard-write"] });
  const errs = {};
  async function open(slug, q = "") {
    const p = await ctx.newPage();
    errs[slug] = errs[slug] || [];
    p.on("pageerror", (e) => errs[slug].push(e.message));
    p.on("console", (m) => { if (m.type() === "error") errs[slug].push(m.text()); });
    await p.goto(`${BASE}/${slug}/${q}`, { waitUntil: "networkidle" });
    return p;
  }
  async function fill(p, sel, v) { await p.fill(sel, v); await p.waitForTimeout(30); }
  const out = (p) => txt(p, "#out");

  /* brüt net */
  let p = await open("brut-net-maas-hesaplama");
  ok("brüt varsayılan 50k", (await out(p)).includes("40.207,53"), await out(p));
  await fill(p, "#tutar", "33.030");
  ok("asgari net", (await out(p)).includes("28.075,50"));
  ok("12 satır tablo", (await p.$$eval("#tbl tbody tr", (r) => r.length)) === 12);
  await p.click('[data-seg="mod"] [data-v="net"]'); await fill(p, "#tutar", "40000");
  ok("netten brüte 40k", (await out(p)).includes("49.709,72"), await out(p));
  await p.click('[data-act="share"]');
  const shareUrl = p.url();
  ok("paylaşım URL", /mod=net/.test(shareUrl) && /tutar=40000/.test(shareUrl) && true, shareUrl);
  const p2 = await ctx.newPage(); await p2.goto(shareUrl, { waitUntil: "networkidle" });
  ok("paylaşım linki ön doldurur", (await out(p2)).includes("49.709,72"));
  await p2.close();
  await p.selectOption("#ay", "12");
  ok("aralık brütü", (await out(p)).includes("55.692,02"), await out(p));
  await p.close();

  p = await open("brut-net-maas-hesaplama", "?mod=brut&tutar=50000&zamAy=7&zamTutar=60000");
  const julNet = await p.$eval("#tbl tbody tr:nth-child(7) td:nth-child(2)", (e) => e.textContent);
  ok("zam Temmuz brüt", julNet === "60.000,00", julNet);
  await p.close();

  /* KDV */
  p = await open("kdv-hesaplama");
  ok("kdv hariç 1000", (await out(p)).includes("1.200,00"));
  await p.click('[data-seg="mod"] [data-v="dahil"]'); await fill(p, "#tutar", "1.200");
  ok("kdv dahil 1200", (await txt(p, "#out .result-value")).startsWith("1.000,00"));
  await p.click('[data-seg="oran"] [data-v="ozel"]');
  ok("özel oran alanı görünür", await p.isVisible("#ozel"));
  await fill(p, "#ozel", "8");
  ok("özel %8", (await out(p)).includes("1.111,11"), await out(p));
  ok("oran tablosu", (await p.$$eval("#tbl tbody tr", (r) => r.length)) === 4);
  await p.close();

  /* yüzde */
  p = await open("yuzde-hesaplama");
  ok("250 %20", (await txt(p, "#o1")) === "50");
  ok("80→100", (await txt(p, "#o3")) === "+%25");
  ok("1000 −%15", (await txt(p, "#o5")) === "850");
  ok("zam öncesi", (await txt(p, "#o6")) === "1.000");
  await fill(p, "#a2", "1.234,5"); await fill(p, "#b2", "2469");
  ok("Türkçe sayı", (await txt(p, "#o2")) === "%50'si", await txt(p, "#o2"));
  await p.close();

  /* kıdem */
  p = await open("kidem-tazminati-hesaplama");
  await fill(p, "#giris", "2021-03-01"); await fill(p, "#cikis", "2026-03-01"); await fill(p, "#brut", "50000"); await fill(p, "#ekler", "");
  ok("kıdem 5 yıl net", (await out(p)).includes("248.102,50"), await out(p));
  await fill(p, "#brut", "100000");
  ok("kıdem tavan uyarısı", (await out(p)).includes("64.948,77"));
  await p.close();

  /* ihbar */
  p = await open("ihbar-tazminati-hesaplama");
  await fill(p, "#giris", "2022-01-01"); await fill(p, "#cikis", "2026-01-01"); await fill(p, "#brut", "30000");
  ok("ihbar net", (await out(p)).includes("47.174,96"), await out(p));
  ok("ihbar 8 hafta", (await out(p)).includes("8 hafta"));
  await p.close();

  /* işsizlik */
  p = await open("issizlik-maasi-hesaplama", "?b1=100000&b2=&b3=&b4=&gun=1100");
  ok("işsizlik tavan", (await out(p)).includes("26.223,44"), await out(p));
  ok("10 ay", (await out(p)).includes("10 ay"));
  await fill(p, "#gun", "500");
  ok("hak yok", (await out(p)).includes("Şartlar sağlanmıyor"));
  await p.close();

  /* kira */
  p = await open("kira-artis-hesaplama");
  await fill(p, "#kira", "20000"); await p.selectOption("#ay", "2026-10");
  ok("kira ekim", (await out(p)).includes("26.298,00"), await out(p));
  await fill(p, "#oran", "25");
  ok("kira elle oran", (await out(p)).includes("25.000,00"));
  ok("kira tablosu", (await p.$$eval("#tbl tbody tr", (r) => r.length)) >= 20);
  await p.close();

  /* kredi */
  p = await open("kredi-hesaplama");
  await fill(p, "#tutar", "100000"); await fill(p, "#faiz", "3"); await fill(p, "#vade", "12"); await fill(p, "#kkdf", "0"); await fill(p, "#bsmv", "0");
  ok("kredi taksit", (await txt(p, "#out .result-value")).startsWith("10.046,21"), await txt(p, "#out .result-value"));
  ok("ödeme planı 12", (await p.$$eval("#tbl tbody tr", (r) => r.length)) === 12);
  await p.click('[data-seg="tur"] [data-v="konut"]');
  ok("konut KKDF 0", (await p.inputValue("#kkdf")) === "0");
  await p.click('[data-seg="tur"] [data-v="ihtiyac"]');
  ok("ihtiyaç KKDF 15", (await p.inputValue("#kkdf")) === "15");
  const [dl] = await Promise.all([p.waitForEvent("download"), p.click('[data-act="csv"]')]);
  ok("CSV indirildi", dl.suggestedFilename() === "kredi-hesaplama.csv");
  await p.close();

  p = await open("kredi-hesaplama");
  await fill(p, "#faiz", "3,125"); await fill(p, "#tutar", "250.000");
  const t1 = await txt(p, "#out .result-value");
  await p.click('[data-act="share"]'); const kUrl = p.url(); await p.close();
  p = await open("kredi-hesaplama", kUrl.slice(kUrl.indexOf("?")));
  ok("ondalıklı paylaşım", (await p.inputValue("#faiz")) === "3,125" && (await txt(p, "#out .result-value")) === t1, kUrl);
  ok("tutar biçimli", (await p.inputValue("#tutar")) === "250.000");
  await p.close();

  /* tapu */
  p = await open("tapu-harci-hesaplama");
  await fill(p, "#bedel", "3.000.000");
  ok("tapu toplam", (await out(p)).includes("120.000,00"));
  await fill(p, "#rayic", "4000000");
  ok("tapu rayiç", (await out(p)).includes("160.000,00"));
  await p.close();

  /* izin */
  p = await open("yillik-izin-hesaplama");
  await fill(p, "#giris", "2019-04-15"); await fill(p, "#tarih", "2026-11-06");
  ok("izin 20 gün", (await txt(p, "#out .result-value")).startsWith("20"));
  ok("izin toplam 110", (await out(p)).includes("110 gün"));
  await p.close();

  /* not ortalaması */
  p = await open("not-ortalamasi-hesaplama");
  ok("AGNO 3,06", (await txt(p, "#out .result-value")).startsWith("3,06"), await txt(p, "#out .result-value"));
  await p.click("#add");
  await p.fill("#rows .hc-rowi:last-child [data-k=b]", "4"); await p.selectOption("#rows .hc-rowi:last-child select", "FF");
  ok("ders eklendi", (await txt(p, "#out .result-value")).startsWith("2,45"), await txt(p, "#out .result-value"));
  await p.click('[data-act="share"]');
  const nUrl = p.url();
  const p3 = await ctx.newPage(); await p3.goto(nUrl, { waitUntil: "networkidle" });
  ok("not linki satırları korur", (await txt(p3, "#out .result-value")).startsWith("2,45"), nUrl);
  await p3.close();
  await p.click('[data-seg="tip"] [data-v="lise"]');
  ok("lise 82,04", (await out(p)).includes("82,04"), await out(p));
  ok("teşekkür", (await out(p)).includes("Teşekkür"));
  await p.close();

  /* vize final */
  p = await open("vize-final-hesaplama");
  ok("gereken 54", (await txt(p, "#out .result-value")) === "54");
  await fill(p, "#vize", "50"); await fill(p, "#final", "70"); await fill(p, "#baraj", "0");
  ok("ortalama 62", (await txt(p, "#out .result-value")) === "62");
  await p.close();

  /* sağlık */
  p = await open("vucut-kitle-indeksi-hesaplama");
  ok("VKİ 22,9", (await txt(p, "#out .result-value")).startsWith("22,9"));
  await fill(p, "#kilo", "105"); await fill(p, "#boy", "170");
  ok("obez II", (await out(p)).includes("Obez (II. derece)"));
  await p.close();
  p = await open("ideal-kilo-hesaplama");
  ok("ideal 165 kadın", (await txt(p, "#out .result-value")).startsWith("57,7"), await txt(p, "#out .result-value"));
  await p.close();
  p = await open("gebelik-hesaplama");
  await fill(p, "#sat", "2026-01-01"); await fill(p, "#bugun", "2026-05-01");
  ok("gebelik 17+1", (await txt(p, "#out .result-value")).replace(/\s/g, "") === "17hafta1gün", await txt(p, "#out .result-value"));
  ok("TDT 8 Ekim 2026", (await out(p)).includes("8 Ekim 2026"));
  ok("takvim 10 satır", (await p.$$eval("#tl li", (r) => r.length)) === 10);
  await p.close();

  /* tarih */
  p = await open("yas-hesaplama");
  await fill(p, "#dogum", "1990-05-20"); await fill(p, "#tarih", "2026-11-06");
  ok("yaş 36", (await txt(p, "#out .result-value")).startsWith("36"));
  ok("yaş gün", (await out(p)).includes("13.319"));
  await p.close();
  p = await open("gun-hesaplama");
  await fill(p, "#bas", "2026-01-01"); await fill(p, "#bit", "2027-01-01");
  ok("365 gün", (await txt(p, "#out .result-value")).startsWith("365"));
  await p.check('input[name="tatil"]');
  ok("251 iş günü", (await out(p)).includes("251"), await out(p));
  await p.click('[data-seg="mod"] [data-v="ekle"]');
  ok("ekle modu alanı", await p.isVisible("#n"));
  await fill(p, "#tarih", "2026-11-06"); await fill(p, "#n", "90"); await p.uncheck('input[name="tatil"]');
  ok("90 gün sonrası", (await out(p)).includes("4 Şubat 2027"), await out(p));
  await p.close();

  /* --- müşteri geri bildirimi (FEEDBACK-araclar-hesap.md) --- */
  p = await open("kidem-tazminati-hesaplama");
  ok("kıdem boş açılır", (await p.inputValue("#giris")) === "" && (await out(p)).includes("burada çıkacak"));
  await fill(p, "#giris", "2026-03-01"); await fill(p, "#cikis", "2026-11-06"); await fill(p, "#brut", "50000");
  ok("kıdem <1 yıl: Yok", (await txt(p, "#out .result-value")) === "Yok", await out(p));
  ok("kıdem <1 yıl açıklama", (await out(p)).includes("1 yıl çalışınca doğar"));
  await p.close();
  p = await open("brut-net-maas-hesaplama");
  ok("brüt varsayılan ay = bu ay", (await p.inputValue("#ay")) === String(new Date().getMonth() + 1));
  ok("Örnek rozeti", (await p.$$(".result--hero .hc-sample")).length === 1);
  await fill(p, "#tutar", "60.000");
  ok("Örnek rozeti kalkar", (await p.$$(".result--hero .hc-sample")).length === 0);
  await p.click('[data-seg="mod"] [data-v="net"]'); await fill(p, "#tutar", "40000");
  ok("netten brüte aralık + sabit brüt", /49\.709,72 → 55\.692,02/.test(await out(p)) && (await out(p)).includes("Sabit brüt"), await out(p));
  await p.close();
  p = await open("ihbar-tazminati-hesaplama", "?giris=2022-01-01&cikis=2026-11-06&brut=50000");
  ok("ihbar otomatik dilim %27", (await txt(p, "#gvHint")).includes("%27"), await txt(p, "#gvHint"));
  ok("ihbar oto gv 25.200", (await out(p)).includes("25.200,00"), await out(p));
  await p.close();
  p = await open("kredi-hesaplama");
  await fill(p, "#vade", "0");
  ok("kredi geçersiz vade mesajı", (await out(p)).includes("Vade 1 ile 480 ay arasında olmalı."));
  ok("kredi plan gizli", !(await p.isVisible("#plan")) && !(await p.isVisible('[data-act="csv"]')));
  await fill(p, "#vade", "12");
  ok("kredi plan geri gelir", await p.isVisible("#plan"));
  await p.close();
  p = await open("kdv-hesaplama");
  await fill(p, "#tutar", "-50");
  ok("KDV negatif", (await out(p)).includes("Tutar sıfırdan büyük olmalı."));
  await p.close();
  p = await open("gebelik-hesaplama");
  ok("gebelik boş açılır", (await p.inputValue("#sat")) === "" && (await out(p)).includes("burada çıkacak"));
  await fill(p, "#sat", "2026-06-10"); await fill(p, "#bugun", "2026-11-06");
  ok("gebelik hero TDT", (await txt(p, "#out .result--hero")).includes("Tahmini doğum: 17 Mart 2027"), await txt(p, "#out .result--hero"));
  ok("gebelik ilerleme metni", (await out(p)).includes("Gebeliğin %53'ü tamamlandı"), await out(p));
  await p.close();
  for (const s of ["yas-hesaplama", "yillik-izin-hesaplama"]) {
    p = await open(s);
    ok(s + " boş açılır", (await p.$$(".result--hero")).length === 0);
    await p.close();
  }
  p = await open("yuzde-hesaplama");
  await fill(p, "#b1", "15");
  ok("yüzde eki %15'i", (await txt(p, "#s1")) === "'i");
  await p.close();
  for (const s of ["vucut-kitle-indeksi-hesaplama", "ideal-kilo-hesaplama", "gebelik-hesaplama"]) {
    p = await open(s);
    ok(s + " reklam bağlamı sağlık", (await p.$$eval("[data-ad]", (a) => a.map((x) => x.getAttribute("data-ad-context")))).every((c) => c === "saglik"));
    await p.close();
  }

  /* mobil: sonuç değeri ilk ekranda (390×844) */
  const mctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const fold = {
    "brut-net-maas-hesaplama": "", "kdv-hesaplama": "", "kredi-hesaplama": "", "tapu-harci-hesaplama": "",
    "kidem-tazminati-hesaplama": "?giris=2018-03-15&brut=45000", "ihbar-tazminati-hesaplama": "?giris=2023-06-01&brut=45000",
    "issizlik-maasi-hesaplama": "", "vize-final-hesaplama": "", "vucut-kitle-indeksi-hesaplama": "", "not-ortalamasi-hesaplama": "", "gebelik-hesaplama": "?sat=2026-06-10"
  };
  for (const [s, q] of Object.entries(fold)) {
    const mp = await mctx.newPage(); await mp.goto(`${BASE}/${s}/${q}`, { waitUntil: "networkidle" });
    const bottom = await mp.$eval("#out .result--hero .result-value", (e) => e.getBoundingClientRect().bottom);
    ok(s + " mobil: sonuç ilk ekranda", bottom <= 844, Math.round(bottom));
    if (s === "brut-net-maas-hesaplama") {
      await mp.evaluate(() => scrollTo(0, 1500)); await mp.waitForTimeout(250);
      ok("mobil sonuç şeridi görünür", await mp.isVisible(".result-peek"));
    }
    await mp.close();
  }
  const ym = await mctx.newPage(); await ym.goto(`${BASE}/yuzde-hesaplama/`, { waitUntil: "networkidle" });
  ok("yüzde mobil tek kart", (await ym.$$eval(".hc-card", (c) => c.filter((x) => x.offsetParent).length)) === 1);
  await ym.click('.hc-chips [data-m="3"]');
  ok("yüzde çip değişimi", await ym.isVisible("#o3"));
  await ym.close(); await mctx.close();

  /* tüm sayfalar: konsol hatası yok, kopyala çalışır */
  const slugs = require("fs").readFileSync(__dirname + "/slugs.txt", "utf8").trim().split(/\s+/);
  const PRE = { "kidem-tazminati-hesaplama": "?giris=2020-01-01&brut=50000", "ihbar-tazminati-hesaplama": "?giris=2020-01-01&brut=50000", "gebelik-hesaplama": "?sat=2026-06-10", "yas-hesaplama": "?dogum=1995-08-17", "yillik-izin-hesaplama": "?giris=2019-04-15", "gun-hesaplama": "?bit=2027-01-01" };
  for (const s of slugs) {
    p = await open(s, PRE[s] || "");
    ok(s + " 5 SSS", (await p.$$(".faq details")).length === 5);
    const md = await p.$eval('meta[name="description"]', (m) => m.content.length);
    ok(s + " meta 140-155", md >= 140 && md <= 155, md);
    await p.click('[data-act="copy"]');
    await p.waitForTimeout(80);
    const clip = await p.evaluate(() => navigator.clipboard.readText().catch(() => ""));
    ok(s + " kopyala", clip.length > 20 && clip.includes("http"), clip.slice(0, 60));
    const ld = await p.$$eval('script[type="application/ld+json"]', (e) => e.map((x) => { try { JSON.parse(x.textContent); return true; } catch (er) { return false; } }));
    ok(s + " JSON-LD geçerli", ld.length === 1 && ld[0]);
    const faqSame = await p.evaluate(() => {
      const g = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)["@graph"].find((x) => x["@type"] === "FAQPage");
      const vis = [...document.querySelectorAll(".faq details")].map((d) => [d.querySelector("summary").textContent.trim(), d.querySelector("p").textContent.trim()]);
      return g.mainEntity.length === vis.length && g.mainEntity.every((q, i) => q.name === vis[i][0] && q.acceptedAnswer.text === vis[i][1]);
    });
    ok(s + " FAQ şema = görünür", faqSame);
    ok(s + " tek h1", (await p.$$eval("h1", (h) => h.length)) === 1);
    ok(s + " related dolu", (await p.$$eval(".section--tight .tool-card", (c) => c.length)) >= 4);
    await p.close();
    ok(s + " konsol hatasız", !errs[s].length, errs[s].join(" | "));
  }

  await b.close();
  console.log(`\n${pass} geçti, ${fail} başarısız`);
  process.exit(fail ? 1 : 0);
})();
