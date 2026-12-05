/* Saf fonksiyon birim testleri — node _review/tools-metin-zaman/unit.test.cjs */
const assert = require("node:assert/strict");
const path = require("node:path");
const R = (p) => require(path.join(__dirname, "../..", p));
const S = R("kelime-sayaci/sayac.js");
const H = R("buyuk-kucuk-harf-cevirme/harf.js");
const Y = R("sayiyi-yaziya-cevirme/yazi.js");
const P = R("sifre-olusturucu/sifre.js");
const G = R("rastgele-sayi-uretici/rastgele.js");
const K = R("kura-cekme/kura.js");

let pass = 0, fail = 0;
function t(name, fn) {
  try { fn(); pass++; console.log("  ok  " + name); }
  catch (e) { fail++; console.log("  FAIL " + name + "\n       " + e.message.split("\n").join("\n       ")); }
}

console.log("Sayıyı yazıya");
t("1.250.300,45 → lira kuruş", () => assert.equal(Y.amountToWords("1.250.300,45"), "bir milyon iki yüz elli bin üç yüz lira kırk beş kuruş"));
t("1000 → bin (bir bin değil)", () => assert.equal(Y.numberToWords("1000"), "bin"));
t("1.500 → bin beş yüz", () => assert.equal(Y.numberToWords("1.500"), "bin beş yüz"));
t("101 → yüz bir", () => assert.equal(Y.numberToWords("101"), "yüz bir"));
t("1.001.000 → bir milyon bin", () => assert.equal(Y.numberToWords("1.001.000"), "bir milyon bin"));
t("2.000.000.000 → iki milyar", () => assert.equal(Y.numberToWords("2.000.000.000"), "iki milyar"));
t("trilyon", () => assert.equal(Y.numberToWords("3.000.000.000.001"), "üç trilyon bir"));
t("999 trilyon tam", () => assert.equal(Y.numberToWords("999999999999999"), "dokuz yüz doksan dokuz trilyon dokuz yüz doksan dokuz milyar dokuz yüz doksan dokuz milyon dokuz yüz doksan dokuz bin dokuz yüz doksan dokuz"));
t("0 → sıfır", () => assert.equal(Y.numberToWords("0"), "sıfır"));
t("-45 → eksi kırk beş", () => assert.equal(Y.numberToWords("-45"), "eksi kırk beş"));
t("3,14 → üç virgül on dört", () => assert.equal(Y.numberToWords("3,14"), "üç virgül on dört"));
t("0,05 → sıfır virgül sıfır beş", () => assert.equal(Y.numberToWords("0,05"), "sıfır virgül sıfır beş"));
t("çek bitişik + yalnız", () => assert.equal(Y.amountToWords("12.500", { joined: true, prefix: "Yalnız", currency: "tl" }), "Yalnız onikibinbeşyüz Türk lirası"));
t("çek tamamen bitişik #", () => assert.equal(Y.amountToWords("12.500", { currency: "tl", joined: true, full: true, hash: true }), "#onikibinbeşyüztürklirası#"));
t("çek kuruşlu #", () => assert.equal(Y.amountToWords("1.250.300,45", { joined: true, full: true, hash: true }), "#birmilyonikiyüzellibinüçyüzlirakırkbeşkuruş#"));
t("150,75 bitişik", () => assert.equal(Y.amountToWords("150,75", { joined: true }), "yüzelli lira yetmişbeş kuruş"));
t("0,50 → elli kuruş", () => assert.equal(Y.amountToWords("0,50"), "elli kuruş"));
t("kuruş yuvarlama 0,999 → bir lira", () => assert.equal(Y.amountToWords("0,999"), "bir lira"));
t("kuruş yuvarlama 10,455 → 46 kuruş", () => assert.equal(Y.amountToWords("10,455"), "on lira kırk altı kuruş"));
t("12.5 nokta ondalık", () => assert.deepEqual(Y.parse("12.5"), { neg: false, int: "12", frac: "5" }));
t("1.250 nokta binlik", () => assert.deepEqual(Y.parse("1.250"), { neg: false, int: "1250", frac: "" }));
t("1,250,300.45 İngilizce biçim", () => assert.deepEqual(Y.parse("1,250,300.45"), { neg: false, int: "1250300", frac: "45" }));
t("₺ ve boşluk temizliği", () => assert.equal(Y.amountToWords("2 500 TL"), "iki bin beş yüz lira"));
t("geçersiz giriş null", () => assert.equal(Y.parse("12a"), null));
t("büyük harf seçeneği", () => assert.equal(Y.amountToWords("1", { upper: true }), "BİR LİRA"));
t("çok büyük sayı hata", () => assert.throws(() => Y.numberToWords("1" + "0".repeat(18))));

console.log("Türkçe büyük/küçük harf");
t("upper i→İ ı→I", () => assert.equal(H.convert("istanbul ılık", "upper"), "İSTANBUL ILIK"));
t("lower I→ı İ→i", () => assert.equal(H.convert("IŞIK İZMİR", "lower"), "ışık izmir"));
t("başlık düzeni bağlaç küçük", () => assert.equal(H.convert("istanbul ve izmir'de ışık", "title"), "İstanbul ve İzmir'de Işık"));
t("başlık ilk kelime bağlaç olsa da büyük", () => assert.equal(H.convert("ve sonra", "title"), "Ve Sonra"));
t("her kelime büyük", () => assert.equal(H.convert("ali ve ayşe", "words"), "Ali Ve Ayşe"));
t("kesme işareti sonrası küçük", () => assert.equal(H.convert("ANKARA'DA", "words"), "Ankara'da"));
t("cümle düzeni", () => assert.equal(H.convert("BUGÜN HAVA GÜZEL. İYİ Mİ? ışıklar yandı!", "sentence"), "Bugün hava güzel. İyi mi? Işıklar yandı!"));
t("cümle düzeni satır başı", () => assert.equal(H.convert("ilk satır\nikinci satır", "sentence"), "İlk satır\nİkinci satır"));
t("ters çevir", () => assert.equal(H.convert("İstanbul ışık", "invert"), "iSTANBUL IŞIK"));
t("slug", () => assert.equal(H.convert("Çok Güzel Şişli Işıkları & İğne!", "slug"), "cok-guzel-sisli-isiklari-ve-igne"));
t("slug kesme işareti", () => assert.equal(H.convert("İstanbul'da Ilık Bir Akşam", "slug"), "istanbulda-ilik-bir-aksam"));
t("slug boş", () => assert.equal(H.convert("!!!", "slug"), ""));

console.log("Kelime / karakter sayımı");
const txt = "Merhaba dünya! Ankara'da hava 12,5 derece.\n\nYeni paragraf: çay-şeker ikilisi. Dr. Ahmet geldi mi?";
const a = S.analyze(txt);
t("kelime sayısı (kesme, tire, ondalık tek kelime)", () => assert.equal(a.words, 14));
t("cümle sayısı (Dr. kısaltması bölmez)", () => assert.equal(a.sentences, 4));
t("paragraf sayısı", () => assert.equal(a.paragraphs, 2));
t("boşluklu karakter", () => assert.equal(a.chars, txt.length));
t("boşluksuz karakter", () => assert.equal(a.charsNoSpace, txt.replace(/\s/g, "").length));
t("boş metin", () => { const e = S.analyze(""); assert.equal(e.words, 0); assert.equal(e.sentences, 0); assert.equal(e.paragraphs, 0); });
t("emoji tek karakter (grapheme)", () => assert.equal(S.graphemes("👍🏽👨‍👩‍👧"), 2));
t("okuma süresi 200 kelime = 60 sn", () => assert.equal(Math.round(S.analyze(Array(200).fill("kelime").join(" ")).readingSeconds), 60));
t("hece = ünlü sayısı", () => assert.equal(S.syllables("Kelime sayacı"), 6));
t("anahtar kelime yoğunluğu (Türkçe küçük harf)", () => {
  const k = S.analyze("İzmir izmir İZMİR ve Ankara").keywords;
  assert.equal(k[0].word, "izmir"); assert.equal(k[0].count, 3); assert.equal(Math.round(k[0].density), 60);
});
t("SMS GSM-7 160", () => { const s = S.sms("a".repeat(160)); assert.equal(s.parts, 1); assert.equal(s.encoding, "GSM-7"); });
t("SMS GSM-7 161 → 2 parça", () => assert.equal(S.sms("a".repeat(161)).parts, 2));
t("SMS Türkçe ş → Unicode 70", () => { const s = S.sms("şeker"); assert.equal(s.perPart, 70); assert.deepEqual(s.unicodeChars, ["ş"]); });
t("SMS ö ü GSM'de var", () => assert.equal(S.sms("öğün".replace("ğ", "g")).encoding, "GSM-7"));
t("smsSafe", () => assert.equal(S.smsSafe("Işık şeker çay"), "Isik seker cay"));

console.log("Rastgelelik");
t("int aralık içinde ve uçlar geliyor", () => {
  const seen = new Set(); for (let i = 0; i < 4000; i++) { const v = G.int(1, 6); assert.ok(v >= 1 && v <= 6); seen.add(v); } assert.equal(seen.size, 6);
});
t("unique tekrarsız", () => { const u = G.unique(1, 49, 49); assert.equal(new Set(u).size, 49); });
t("unique fazla istek hata", () => assert.throws(() => G.unique(1, 5, 6)));
t("dağılım dengeli (χ² kaba)", () => {
  const c = [0, 0, 0, 0, 0, 0], N = 60000; for (let i = 0; i < N; i++) c[G.below(6)]++;
  const chi = c.reduce((s, x) => s + (x - N / 6) ** 2 / (N / 6), 0); assert.ok(chi < 25, "chi=" + chi);
});
t("weighted 0 ağırlık asla gelmez", () => { for (let i = 0; i < 2000; i++) assert.notEqual(G.weighted([1, 0, 3]), 1); });
t("büyük aralık (2^40)", () => { const v = G.int(0, 2 ** 40); assert.ok(v >= 0 && v <= 2 ** 40); });
t("decimal basamak", () => { const v = G.decimal(0, 1, 2); assert.ok(Math.round(v * 100) === v * 100); });
t("shuffle aynı öğeler", () => assert.deepEqual(G.shuffle([1, 2, 3, 4]).sort(), [1, 2, 3, 4]));

console.log("Şifre");
t("uzunluk ve türler", () => {
  for (let i = 0; i < 200; i++) {
    const p = P.password({ length: 12, lower: 1, upper: 1, digits: 1, symbols: 1 }, G.below);
    assert.equal(p.length, 12); assert.match(p, /[a-z]/); assert.match(p, /[A-Z]/); assert.match(p, /\d/); assert.match(p, /[^a-zA-Z0-9]/);
  }
});
t("benzer karakter dışlama", () => { for (let i = 0; i < 200; i++) assert.doesNotMatch(P.password({ length: 30, lower: 1, upper: 1, digits: 1, excludeAmbiguous: 1 }, G.below), /[Il1O0o]/); });
t("tür yok hata", () => assert.throws(() => P.password({ length: 10 }, G.below)));
t("entropi 16 karakter 4 tür", () => assert.ok(P.entropy({ length: 16, lower: 1, upper: 1, digits: 1, symbols: 1 }) > 100));
t("parola cümlesi kelime sayısı", () => assert.equal(P.passphrase({ words: 5, separator: "-" }, G.below).split("-").length, 5));
t("parola ascii", () => { for (let i = 0; i < 100; i++) assert.doesNotMatch(P.passphrase({ words: 6, asciiOnly: 1 }, G.below), /[çğıöşü]/); });
t("güç etiketleri", () => { assert.equal(P.strength(20).label, "Çok zayıf"); assert.equal(P.strength(100).label, "Çok güçlü"); });

console.log("Kura / Instagram");
const IG = ["ayse.yilmaz", "2 hf", "@mehmet_k @zeynep.d katıldım 🙏", "12 beğenme", "Yanıtla", "mehmet_k", "3g", "harika", "Yanıtla", "—— Yanıtları gör (2)", "ayse.yilmaz", "1 hf", "@burak @can tekrar", "Yanıtla", "magaza_resmi", "Yazar", "Katılan herkese teşekkürler!", "Yanıtla"].join("\n");
const ig = K.parseInstagram(IG);
t("IG yorum blokları", () => assert.deepEqual(ig.map((c) => c.user), ["ayse.yilmaz", "mehmet_k", "ayse.yilmaz", "magaza_resmi"]));
t("IG etiket sayısı", () => assert.deepEqual(ig[0].mentions, ["mehmet_k", "zeynep.d"]));
t("IG uygunluk: 2 etiket + tekil + hariç", () => { const r = K.eligible(ig, { minMentions: 2, unique: true, exclude: "@magaza_resmi" }); assert.deepEqual(r.entries, ["@ayse.yilmaz"]); assert.equal(r.users, 3); });
t("IG her yorum bir hak", () => assert.equal(K.eligible(ig, { unique: false, exclude: "magaza_resmi" }).entries.length, 3));
t("IG anahtar kelime", () => assert.deepEqual(K.eligible(ig, { keyword: "HARİKA" }).entries, ["@mehmet_k"]));
t("IG kullanıcı: yorum biçimi", () => assert.deepEqual(K.parseInstagram("ali: @veli katıldım\nveli: süper").map((c) => c.user), ["ali", "veli"]));
t("IG yalnız kullanıcı adı listesi", () => assert.equal(K.parseInstagram("@ali\nveli\nzeynep_k").length, 3));
t("liste: numara ve tekrar temizliği", () => assert.deepEqual(K.parseList("1. Ali\n2. Veli\nali\n- Ayşe", true), ["Ali", "Veli", "Ayşe"]));
t("liste: tek satır virgül", () => assert.deepEqual(K.parseList("Ali, Veli, Can"), ["Ali", "Veli", "Can"]));
t("kura: N kazanan + yedek tekrarsız", () => { const d = K.draw(["a", "b", "c", "d", "e"], 2, 2, G); assert.equal(d.winners.length, 2); assert.equal(d.backups.length, 2); assert.equal(new Set(d.winners.concat(d.backups)).size, 4); });
t("takım: dengeli dağılım", () => { const tm = K.teams(Array.from({ length: 11 }, (_, i) => i), 3, "count", G); assert.deepEqual(tm.map((x) => x.length).sort(), [3, 4, 4]); });
t("takım: kişi sayısına göre", () => assert.equal(K.teams(Array.from({ length: 10 }, (_, i) => i), 4, "size", G).length, 3));
t("harf: İngilizce kural", () => assert.equal(H.convert("this is it", "upper", "en"), "THIS IS IT"));

console.log(`\n${pass} geçti, ${fail} kaldı`);
process.exit(fail ? 1 : 0);
