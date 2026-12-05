/* Fonksiyonel tarayıcı testleri — node _review/tools-metin-zaman/e2e.cjs [slug...]
   Sunucu: http://localhost:4610  Çıktı: _review/tools-metin-zaman/shots/ */
const path = require("path");
const fs = require("fs");
const { chromium } = require("C:/Users/user/AppData/Local/Temp/claude/ec29f026d20d029c/0e3c3f4c-9fd4-4fe3-83be-28598e09a647/scratchpad/tools/node_modules/playwright-core");
const BASE = "http://localhost:4610";
const OUT = path.join(__dirname, "shots");
fs.mkdirSync(OUT, { recursive: true });

let pass = 0, fail = 0;
const fails = [];
async function check(name, fn) {
  try { await fn(); pass++; console.log("  ok  " + name); }
  catch (e) { fail++; fails.push(name + ": " + e.message.split("\n")[0]); console.log("  FAIL " + name + " — " + e.message.split("\n")[0]); }
}
function eq(a, b, m) { if (a !== b) throw new Error((m || "") + " beklenen " + JSON.stringify(b) + ", gelen " + JSON.stringify(a)); }
function ok(v, m) { if (!v) throw new Error(m || "koşul sağlanmadı"); }

/* her sayfa için ortak denetim */
async function common(page, slug) {
  const r = await page.evaluate(() => {
    const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent));
    const g = ld[0]["@graph"];
    const faq = g.find((x) => x["@type"] === "FAQPage").mainEntity.map((q) => [q.name, q.acceptedAnswer.text]);
    const vis = [...document.querySelectorAll(".faq details")].map((d) => [d.querySelector("summary").textContent.trim(), d.querySelector("p").textContent.trim()]);
    return {
      types: g.map((x) => x["@type"]), faq, vis,
      h1: document.querySelectorAll("h1").length,
      title: document.title, desc: document.querySelector('meta[name="description"]').content,
      canon: document.querySelector('link[rel="canonical"]').href,
      related: document.querySelectorAll(".tool-grid .tool-card").length,
      header: !!document.querySelector(".site-header"), footer: !!document.querySelector(".site-footer"),
      ads: document.querySelectorAll("[data-ad]").length,
      sw: document.documentElement.scrollWidth, vw: innerWidth,
      small: [...document.querySelectorAll("button, a.btn, input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]), select")].filter((e) => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0 && b.height < 30 && !e.closest(".site-header, .site-footer, .ad"); }).map((e) => (e.id || e.className || e.tagName) + ":" + Math.round(e.getBoundingClientRect().height)),
    };
  });
  eq(r.types.join(","), "WebApplication,BreadcrumbList,FAQPage", "schema");
  eq(JSON.stringify(r.vis), JSON.stringify(r.faq), "FAQ görünür = schema");
  eq(r.h1, 1, "h1");
  ok(r.title.length <= 60, "title > 60");
  ok(r.desc.length >= 140 && r.desc.length <= 155, "desc uzunluğu " + r.desc.length);
  eq(r.canon, "https://www.omerfarukermis.com/" + slug + "/", "canonical");
  ok(r.related >= 4, "related kart " + r.related);
  ok(r.header && r.footer, "header/footer");
  ok(r.ads >= 2, "reklam yeri");
  ok(r.sw <= r.vw + 1, "yatay taşma " + r.sw + ">" + r.vw);
  return r;
}

const T = {
  async "kelime-sayaci"(p) {
    await p.fill("#txt", "Merhaba dünya! Ankara'da hava 12,5 derece.\n\nYeni paragraf: çay-şeker ikilisi. Dr. Ahmet geldi mi?");
    await p.waitForTimeout(100);
    await check("kelime=14 cümle=4 paragraf=2", async () => {
      eq(await p.textContent("#s-words"), "14"); eq(await p.textContent("#s-sent"), "4"); eq(await p.textContent("#s-para"), "2");
    });
    await check("mobil sayaç rozeti", async () => ok(/^14 kelime · /.test(await p.textContent("#peek")), await p.textContent("#peek")));
    await check("anahtar kelime listesi dolu", async () => ok((await p.$$("#kw li .w")).length >= 5));
    await check("hedef ilerleme", async () => { await p.click('[data-goal="300"]'); await p.waitForTimeout(120); eq(await p.textContent("#goalLeft"), "286 kelime kaldı"); });
    await check("taslak yeniden yüklemede korunur", async () => { await p.reload(); await p.waitForTimeout(300); eq(await p.textContent("#s-words"), "14"); });
  },
  async "karakter-sayaci"(p) {
    await p.fill("#txt", "Işık şeker");
    await p.waitForTimeout(100);
    await check("Türkçe SMS Unicode + sadeleştir", async () => {
      eq(await p.textContent("#sms-enc"), "Unicode"); eq(await p.textContent("#sms-left"), "60");
      await p.click("#smsFix"); eq(await p.inputValue("#txt"), "Isik seker"); eq(await p.textContent("#sms-enc"), "GSM-7");
    });
    await check("X sınırı aşımı", async () => {
      await p.fill("#txt", "a".repeat(281)); await p.waitForTimeout(80);
      eq(await p.getAttribute("#lim-x", "data-state"), "over"); eq(await p.textContent("#lim-x .lim-left"), "1 fazla");
    });
    await check("X: link 23 sayılır", async () => {
      await p.fill("#txt", "bak https://www.omerfarukermis.com/karakter-sayaci/ 👍"); await p.waitForTimeout(80);
      eq(await p.textContent("#lim-x .lim-used"), "30 / 280"); /* "bak " 4 + link 23 + boşluk 1 + emoji 2 */
    });
    await check("seçili platform rozeti", async () => { await p.click("#lim-meta"); await p.waitForTimeout(80); ok(/\/ 155 · Meta açıklama$/.test(await p.textContent("#peek")), await p.textContent("#peek")); eq(await p.getAttribute("#lim-meta", "aria-pressed"), "true"); });
    await check("kendi sınırın", async () => { await p.fill("#custom", "10"); await p.waitForTimeout(80); ok(!(await p.isHidden("#lim-custom"))); });
  },
  async "buyuk-kucuk-harf-cevirme"(p) {
    await p.fill("#inp", "istanbul'da ılık bir akşam ve İZMİR");
    await check("BÜYÜK HARF Türkçe", async () => eq(await p.inputValue("#out"), "İSTANBUL'DA ILIK BİR AKŞAM VE İZMİR"));
    await check("Başlık Düzeni", async () => { await p.click('[data-mode="title"]'); eq(await p.inputValue("#out"), "İstanbul'da Ilık Bir Akşam ve İzmir"); });
    await check("küçük harf", async () => { await p.click('[data-mode="lower"]'); eq(await p.inputValue("#out"), "istanbul'da ılık bir akşam ve izmir"); });
    await check("slug", async () => { await p.click('[data-mode="slug"]'); eq(await p.inputValue("#out"), "istanbulda-ilik-bir-aksam-ve-izmir"); });
    await check("İngilizce kural", async () => { await p.fill("#inp", "this is it"); await p.click('[data-mode="upper"]'); await p.click('[data-lang="en"]'); eq(await p.inputValue("#out"), "THIS IS IT"); await p.click('[data-lang="tr"]'); });
  },
  async "sayiyi-yaziya-cevirme"(p) {
    await p.fill("#num", "1.250.300,45");
    await check("1.250.300,45 → okunuş", async () => eq(await p.textContent("#o0"), "bir milyon iki yüz elli bin üç yüz lira kırk beş kuruş"));
    await check("çek tamamen bitişik", async () => eq(await p.textContent("#o1"), "#birmilyonikiyüzellibinüçyüzlirakırkbeşkuruş#"));
    await check("senet Yalnız", async () => eq(await p.textContent("#o2"), "Yalnız birmilyonikiyüzellibinüçyüz lira kırkbeş kuruş"));
    await check("örnek 12.500 + Türk lirası", async () => { await p.click('[data-v="12.500"]'); await p.selectOption("#cur", "tl"); eq(await p.textContent("#o1"), "#onikibinbeşyüztürklirası#"); eq(await p.textContent("#o2"), "Yalnız onikibinbeşyüz Türk lirası"); });
    await check("sayı modu", async () => { await p.fill("#num", "3,14"); await p.click('[data-kind="number"]'); eq(await p.textContent("#o0"), "üç virgül on dört"); });
    await check("hatalı giriş uyarısı", async () => { await p.fill("#num", "12abc"); ok((await p.textContent("#err")).length > 5); });
  },
  async "sifre-olusturucu"(p) {
    await check("varsayılan 16 karakter", async () => eq((await p.textContent("#pw")).length, 16));
    await check("uzunluk 32 + güç", async () => {
      await p.fill("#lenNum", "32"); await p.dispatchEvent("#lenNum", "change");
      eq((await p.textContent("#pw")).length, 32); eq(await p.textContent("#strength"), "Çok güçlü");
    });
    await check("benzer karakter dışlama", async () => { await p.check("#ambig"); for (let i = 0; i < 5; i++) { await p.click("#regen"); ok(!/[Il1O0o]/.test(await p.textContent("#pw"))); } });
    await check("parola cümlesi 5 kelime", async () => { await p.click('[data-mode="phrase"]'); eq((await p.textContent("#pw")).split("-").length, 5); });
    await check("toplu 8 şifre", async () => eq((await p.$$("#bulk li")).length, 8));
    await check("şifre testi", async () => { await p.fill("#test", "123456"); ok(/zayıf/i.test(await p.textContent("#testOut"))); });
  },
  async "kronometre"(p) {
    await p.evaluate(() => localStorage.removeItem("sw-state")); await p.reload(); await p.waitForTimeout(200);
    await p.keyboard.press("Space"); await p.waitForTimeout(700); await p.keyboard.press("l"); await p.waitForTimeout(500); await p.keyboard.press("l"); await p.waitForTimeout(200); await p.keyboard.press("Space");
    await check("süre aktı, 2 tur", async () => { ok(!/^00:00,00$/.test(await p.textContent("#time")), "süre 0"); eq((await p.$$("#laps tr")).length, 2); });
    await check("en hızlı/en yavaş işaret", async () => { ok(await p.$("#laps tr.best")); ok(await p.$("#laps tr.worst")); });
    await check("istatistik", async () => eq(await p.textContent("#st-n"), "2"));
    await check("yeniden yüklemede korunur", async () => { await p.reload(); await p.waitForTimeout(200); eq((await p.$$("#laps tr")).length, 2); });
    await check("R sıfırlar", async () => { await p.keyboard.press("r"); eq(await p.textContent("#time"), "00:00,00"); });
    await p.keyboard.press("Space"); await p.waitForTimeout(1200); /* ekran görüntüsü için çalışır durumda */
    await check("sekme başlığı süre gösterir", async () => ok(/· Kronometre$/.test(await p.title()), await p.title()));
    await p.keyboard.press("l"); await p.waitForTimeout(400); await p.keyboard.press("l"); await p.keyboard.press("Space");
  },
  async "geri-sayim"(p) {
    await p.evaluate(() => localStorage.removeItem("cd-state")); await p.reload(); await p.waitForTimeout(200);
    await check("hazır süreler halkanın hemen altında", async () => { const r = await p.evaluate(() => [document.getElementById("presets").getBoundingClientRect().top, document.getElementById("ctrl").getBoundingClientRect().top, document.querySelector(".ring").getBoundingClientRect().bottom]); ok(r[0] > r[2] - 1 && r[0] < r[1], r.join(",")); });
    await p.fill("#m", "0"); await p.fill("#s", "2");
    await p.click("#startBtn");
    await check("çalışırken başlık", async () => { await p.waitForTimeout(300); ok(/Geri sayım/.test(await p.title())); });
    await p.waitForTimeout(2300);
    await check("süre doldu durumu", async () => { eq(await p.getAttribute("#cd", "data-done"), "1"); eq(await p.textContent("#startBtn"), "Alarmı durdur"); });
    await check("alarm durdurulur", async () => { await p.click("#startBtn"); eq(await p.getAttribute("#cd", "data-done"), "0"); });
    await check("URL ?t=90", async () => { await p.goto(BASE + "/geri-sayim/?t=90&b=Mola"); await p.waitForTimeout(200); eq(await p.textContent("#time"), "01:30"); eq(await p.textContent("#label"), "Mola"); });
    await check("paylaşım linki", async () => ok((await p.inputValue("#shareUrl")).endsWith("?t=90&b=Mola")));
    await check("tarih modu yılbaşı", async () => {
      await p.click('[data-mode="date"]'); await p.click('[data-dp="0"]'); await p.waitForTimeout(150);
      ok(+(await p.textContent("#dd")).replace(/\./g, "") > 0); ok((await p.inputValue("#shareUrl")).includes("to="));
    });
    await check("ses düğmesi", async () => { await p.click("#soundBtn"); eq(await p.textContent("#soundBtn"), "Ses kapalı"); await p.click("#soundBtn"); });
    await p.click('[data-mode="timer"]'); await p.fill("#m", "5"); await p.fill("#s", "0"); await p.click("#startBtn"); await p.waitForTimeout(1100);
  },
  async "cark-cevir"(p) {
    await p.evaluate(() => localStorage.removeItem("cark-v1")); await p.reload(); await p.waitForTimeout(300);
    await check("varsayılan 6 seçenek", async () => eq(await p.textContent("#count"), "6 seçenek"));
    await check("ekle (Enter) + çok satır yapıştırma", async () => {
      await p.fill("#add", "Deniz"); await p.press("#add", "Enter"); eq(await p.textContent("#count"), "7 seçenek");
    });
    await p.selectOption("#dur", "3");
    await p.click("#spin");
    await p.waitForTimeout(3600);
    await check("kazanan penceresi", async () => { ok(await p.evaluate(() => document.getElementById("win").open), "dialog açık değil"); ok((await p.textContent("#winName")).trim().length > 0); });
    await check("sonuç geçmişe yazıldı", async () => eq((await p.$$("#hist li")).length, 1));
    await check("kazananı çıkar", async () => { await p.click("#winRemove"); await p.waitForTimeout(150); eq(await p.textContent("#count"), "6 seçenek"); });
    await check("ağırlık 0 olan seçenek çarkta yok", async () => {
      const w = await p.$$("#list .e-w"); await w[0].fill("0"); await p.waitForTimeout(200);
      ok(/5 seçenek/.test(await p.getAttribute("#cv", "aria-label")));
      await w[0].fill("1"); await p.waitForTimeout(150);
    });
    await check("toplu düzenleme", async () => {
      await p.click("#bulkBtn"); await p.fill("#bulk", "Elma\nArmut\nKiraz"); await p.click("#bulkBtn"); eq(await p.textContent("#count"), "3 seçenek");
    });
    await check("paylaşım linkinden yükleme", async () => {
      const d = Buffer.from(JSON.stringify({ t: "Kim bulaşık yıkayacak?", th: "canli", e: [["Ali", 1], ["Ayşe", 2, "#ff0000"]] }), "utf8").toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
      await p.goto(BASE + "/cark-cevir/?c=" + d); await p.waitForTimeout(300);
      eq(await p.textContent("#count"), "2 seçenek"); eq(await p.inputValue("#title"), "Kim bulaşık yıkayacak?"); eq(await p.inputValue("#theme"), "canli");
    });
    await check("Boşluk tuşu çevirir", async () => { await p.click("h1"); await p.keyboard.press("Space"); await p.waitForTimeout(3700); ok(await p.evaluate(() => document.getElementById("win").open)); });
    await check("çok sayıda seçenek (60)", async () => {
      await p.click("#winOk"); await p.click("#bulkBtn"); await p.fill("#bulk", Array.from({ length: 60 }, (_, i) => "Kişi " + (i + 1)).join("\n")); await p.click("#bulkBtn");
      eq(await p.textContent("#count"), "60 seçenek");
    });
    await p.evaluate(() => localStorage.removeItem("cark-v1")); await p.goto(BASE + "/cark-cevir/"); await p.waitForTimeout(400);
  },
  async "kura-cekme"(p) {
    await p.evaluate(() => localStorage.removeItem("kura-v1")); await p.reload(); await p.waitForTimeout(200);
    const names = ["Ayşe", "Mehmet", "Zeynep", "Can", "Elif", "Burak", "Deniz", "Ece", "Mert", "Selin", "ayşe"];
    await p.fill("#list", names.join("\n")); await p.waitForTimeout(200);
    await check("tekrar eden isim tek sayılır", async () => ok(/10/.test(await p.textContent("#count"))));
    await p.fill("#nWin", "3"); await p.fill("#nBak", "2");
    await p.click("#go"); await p.waitForTimeout(400);
    await check("animasyonu atla", async () => { if (await p.isVisible("#skip")) await p.click("#skip"); eq((await p.$$(".winners li")).length, 5); });
    await check("kazanan + yedek tekrarsız", async () => { const t = await p.$$eval(".winners li b", (b) => b.map((x) => x.textContent)); eq(new Set(t).size, 5); eq((await p.$$(".winners li.is-backup")).length, 2); });
    await check("tutanak", async () => ok(/ÇEKİLİŞ TUTANAĞI[\s\S]*Katılımcı sayısı: 10/.test(await p.textContent("#record"))));
    await check("takımlar 3", async () => { await p.click('[data-mode="teams"]'); await p.fill("#nTeam", "3"); await p.click("#go"); await p.waitForTimeout(200); eq((await p.$$(".team")).length, 3); });
    await check("Instagram ayrıştırma", async () => {
      await p.click('[data-mode="ig"]');
      await p.fill("#list", ["ayse.yilmaz", "2 hf", "@mehmet_k @zeynep.d katıldım", "12 beğenme", "Yanıtla", "mehmet_k", "3g", "@ali harika", "Yanıtla", "ayse.yilmaz", "@burak @can tekrar", "Yanıtla", "magaza", "Teşekkürler!"].join("\n"));
      await p.fill("#igMin", "2"); await p.fill("#igEx", "@magaza"); await p.waitForTimeout(250);
      ok(/4 yorum · 3 kullanıcı · 1 uygun/.test(await p.textContent("#count")), await p.textContent("#count"));
      await p.fill("#nWin", "1"); await p.fill("#nBak", "0"); await p.click("#go"); await p.waitForTimeout(300); if (await p.isVisible("#skip")) await p.click("#skip");
      eq(await p.textContent(".winners li b"), "@ayse.yilmaz");
    });
    await p.click('[data-mode="draw"]'); await p.fill("#nWin", "3"); await p.fill("#nBak", "1"); await p.click("#go"); await p.waitForTimeout(1500);
  },
  async "rastgele-sayi-uretici"(p) {
    await check("Sayısal Loto 6/90: 6 tekrarsız sıralı", async () => {
      await p.click('[data-p="loto"]'); await p.waitForTimeout(600);
      const v = (await p.$$eval(".ball", (b) => b.map((x) => +x.textContent))); eq(v.length, 6); eq(new Set(v).size, 6);
      ok(v.every((x, i) => x >= 1 && x <= 90 && (!i || x > v[i - 1])), "sıralı/aralık");
    });
    await check("Şans Topu 5+1", async () => { await p.click('[data-p="sans"]'); await p.waitForTimeout(300); eq((await p.$$(".ball")).length, 6); eq((await p.$$(".ball.is-bonus")).length, 1); });
    await check("tek sayı aralıkta", async () => { await p.fill("#min", "-5"); await p.fill("#max", "5"); await p.fill("#cnt", "1"); await p.click("#go"); await p.waitForTimeout(700); const v = +(await p.textContent("#big")).replace(",", ".").replace("−", "-"); ok(v >= -5 && v <= 5, "değer " + v); });
    await check("tekrarsız imkânsız istek uyarısı", async () => { await p.fill("#min", "1"); await p.fill("#max", "5"); await p.fill("#cnt", "6"); await p.check("#uniq"); await p.click("#go"); ok(/yalnız 5 farklı/i.test(await p.textContent("#out"))); });
    await check("ondalık", async () => { await p.fill("#min", "0"); await p.fill("#max", "1"); await p.fill("#cnt", "5"); await p.selectOption("#dec", "2"); await p.uncheck("#uniq"); await p.click("#go"); await p.waitForTimeout(200); const v = await p.$$eval(".ball", (b) => b.map((x) => x.textContent)); ok(v.every((x) => /^[01],\d\d$/.test(x)), v.join(" ")); });
    await check("zar 2 × d6", async () => { await p.click('[data-mode="dice"]'); await p.click("#go"); await p.waitForTimeout(600); eq((await p.$$(".die")).length, 2); });
    await check("geçmiş", async () => ok((await p.$$("#hist li")).length >= 5));
    await p.click('[data-mode="num"]'); await p.selectOption("#dec", "0"); await p.click('[data-p="super"]'); await p.waitForTimeout(800);
  },
  async "yazi-tura"(p) {
    await p.evaluate(() => localStorage.removeItem("yt-v1")); await p.reload(); await p.waitForTimeout(200);
    await p.click("#flip"); await p.waitForTimeout(1900);
    await check("tek atış sonucu", async () => { ok(/^(Yazı|Tura)$/.test(await p.textContent("#verdict"))); eq(await p.textContent("#sTotal"), "1"); });
    await check("para yönü sonuçla uyumlu", async () => {
      const r = await p.evaluate(() => { const c = document.querySelector(".coin"); return { t: c.style.transform, v: document.getElementById("verdict").textContent }; });
      ok((r.v === "Yazı") === /rotateX\(0deg\)/.test(r.t), JSON.stringify(r));
    });
    await check("5 para", async () => { await p.selectOption("#count", "5"); await p.click("#flip"); await p.waitForTimeout(2200); eq(await p.textContent("#sTotal"), "6"); eq((await p.$$(".coin")).length, 5); ok(/\d yazı · \d tura/.test(await p.textContent("#verdict"))); });
    await check("Boşluk tuşu", async () => { await p.click("h1"); await p.keyboard.press("Space"); await p.waitForTimeout(2200); eq(await p.textContent("#sTotal"), "11"); });
    await check("istatistik toplamı", async () => { const y = +(await p.textContent("#sY")), t = +(await p.textContent("#sT")); eq(y + t, 11); eq((await p.$$("#chips span")).length, 11); });
    await p.selectOption("#count", "1"); await p.click("#flip"); await p.waitForTimeout(2000);
  },
};

(async () => {
  const only = process.argv.slice(2);
  const browser = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true });
  for (const slug of Object.keys(T)) {
    if (only.length && !only.includes(slug)) continue;
    console.log("\n" + slug);
    for (const [w, h] of [[1440, 1000], [390, 844]]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, colorScheme: w === 390 ? "dark" : "light" });
      const page = await ctx.newPage();
      const errs = [];
      page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
      page.on("pageerror", (e) => errs.push("pageerror: " + e.message));
      await page.goto(BASE + "/" + slug + "/", { waitUntil: "networkidle" });
      await check(`[${w}] ortak SEO/düzen denetimi`, async () => {
        const r = await common(page, slug);
        if (r.small.length) console.log("       (küçük hedefler: " + r.small.slice(0, 8).join(", ") + ")");
      });
      if (w === 1440) await T[slug](page).catch((e) => { fail++; fails.push(slug + ": " + e.message.split("\n")[0]); console.log("  FAIL " + e.message.split("\n")[0]); });
      else {
        /* mobilde de temel etkileşim + taşma */
        await T[slug](page).catch((e) => { fail++; fails.push(slug + " mobil: " + e.message); });
      }
      await check(`[${w}] etkileşim sonrası taşma yok`, async () => { const r = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth, [...document.querySelectorAll("body *")].filter((e) => e.getBoundingClientRect().right > innerWidth + 1 && ![...e.children].some((c) => c.getBoundingClientRect().right > innerWidth + 1)).slice(0, 6).map((e) => e.tagName + "." + e.className + "#" + e.id).join(" ")]); ok(r[0] <= r[1] + 1, r.join(" > ")); });
      await page.screenshot({ path: path.join(OUT, `${slug}-${w}.png`), fullPage: false });
      if (w === 390) await page.screenshot({ path: path.join(OUT, `${slug}-${w}-full.png`), fullPage: true });
      await check(`[${w}] konsol hatası yok`, async () => eq(errs.filter((e) => !/favicon|ERR_FILE_NOT_FOUND|404/.test(e)).join(" | "), ""));
      await ctx.close();
    }
  }
  await browser.close();
  console.log(`\n${pass} geçti, ${fail} kaldı`);
  if (fails.length) console.log("Başarısız:\n  " + fails.join("\n  "));
  process.exit(fail ? 1 : 0);
})();
