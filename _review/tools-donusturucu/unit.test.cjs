/* Saf fonksiyon testleri.  node _review/tools-donusturucu/unit.test.cjs */
const R = "../../assets/js/";
const U = require(R + "units.js"), Roman = require(R + "conv/roman.js"), B64 = require(R + "conv/b64.js"),
  Diff = require(R + "conv/diff.js"), Color = require(R + "conv/color.js"), J = require(R + "conv/jsonfmt.js"),
  Lorem = require(R + "conv/lorem.js"), Uuid = require(R + "conv/uuid.js");
let pass = 0, fail = 0;
const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log("FAIL", name, info === undefined ? "" : "→ " + JSON.stringify(info)); } };
const near = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));

/* ---- birimler ---- */
const c = U.convert;
ok("1 dönüm = 1000 m²", c("alan", 1, "donum", "m2") === 1000);
ok("1 hektar = 10 dönüm", c("alan", 1, "ha", "donum") === 10);
ok("1 dönüm = 4 evlek", c("alan", 1, "donum", "evlek") === 4);
ok("1 dönüm = 10 ar", c("alan", 1, "donum", "ar") === 10);
ok("5.000 m² = 5 dönüm", c("alan", U.parse("5.000"), "m2", "donum") === 5);
ok("1 acre ≈ 4,0469 dönüm", near(c("alan", 1, "acre", "donum"), 4.0468564224));
ok("1 inç = 2,54 cm", c("uzunluk", 1, "in", "cm") === 2.54);
ok("100 cm = 39,37 in", near(c("uzunluk", 100, "cm", "in"), 39.37007874016, 1e-10));
ok("1 mil = 1,609344 km", c("uzunluk", 1, "mi", "km") === 1.609344);
ok("1 ft = 30,48 cm", c("uzunluk", 1, "ft", "cm") === 30.48);
ok("1 lb = 0,45359237 kg", c("agirlik", 1, "lb", "kg") === 0.45359237);
ok("1 kg ≈ 2,20462 lb", near(c("agirlik", 1, "kg", "lb"), 2.204622621849, 1e-11));
ok("0 °C = 32 °F", c("sicaklik", 0, "c", "f") === 32);
ok("100 °C = 212 °F", c("sicaklik", 100, "c", "f") === 212);
ok("-40 °F = -40 °C", c("sicaklik", -40, "f", "c") === -40);
ok("98,6 °F = 37 °C", c("sicaklik", U.parse("98,6"), "f", "c") === 37);
ok("0 K = -273,15 °C", c("sicaklik", 0, "k", "c") === -273.15);
ok("212 °F = 373,15 K", c("sicaklik", 212, "f", "k") === 373.15);
ok("1 GB = 1024 MB (ikili)", c("veri", 1, "gb", "mb") === 1024);
ok("1 GB = 1000 MB (SI)", c("veri", 1, "gb", "mb", { base: 1000 }) === 1000);
ok("500 GB SI = 465,66 GiB", near(c("veri", 500e9, "b", "gb"), 465.66128730774, 1e-10));
ok("1 bayt = 8 bit", c("veri", 1, "b", "bit") === 8);
ok("100 Mbit = 12,5 MB (SI)", c("veri", 100, "mbit", "mb", { base: 1000 }) === 12.5);
ok("1 sa = 60 dk", c("zaman", 1, "sa", "dk") === 60);
ok("1 hafta = 168 sa", c("zaman", 1, "hafta", "sa") === 168);
ok("100 km/sa ≈ 62,137 mph", near(c("hiz", 100, "kmh", "mph"), 62.13711922373, 1e-10));
ok("1 knot = 1,852 km/sa", c("hiz", 1, "kn", "kmh") === 1.852);
ok("1 su bardağı = 200 mL", c("hacim", 1, "subardak", "ml") === 200);
ok("1 galon (ABD) = 3,785 L", c("hacim", 1, "gal", "l") === 3.785411784);
ok("1 m³ = 1000 L", c("hacim", 1, "m3", "l") === 1000);
ok("0,1+0,2 temizliği", c("uzunluk", 0.3, "m", "m") === 0.3);
ok("parse 1.234,5", U.parse("1.234,5") === 1234.5);
ok("parse 2,54", U.parse("2,54") === 2.54);
ok("parse 1.5", U.parse("1.5") === 1.5);
ok("parse -40", U.parse("−40") === -40);
ok("parse çöp", isNaN(U.parse("abc")));
ok("fmt 1609,344", U.fmt(1609.344) === "1.609,344", U.fmt(1609.344));
ok("fmt küçük", U.fmt(1.5e-9) === "1,5 × 10⁻⁹", U.fmt(1.5e-9));
ok("formula", U.formula("uzunluk", "in", "cm") === "1 in = 2,54 cm");
ok("formula sıcaklık", U.formula("sicaklik", "f", "c") === "°C = (°F − 32) × 5/9");
ok("tüm birimler", U.all("alan", 1, "donum").length === U.CATS.alan.units.length);
let roundtrip = true;
for (const k of Object.keys(U.CATS)) for (const a of U.CATS[k].units) for (const b of U.CATS[k].units) {
  const x = c(k, 123.456, a.id, b.id), y = c(k, x, b.id, a.id);
  if (!near(y, 123.456, 1e-9)) roundtrip = false;
}
ok("tüm çiftlerde gidiş-dönüş", roundtrip);

/* ---- Romen ---- */
ok("1987", Roman.toRoman(1987) === "MCMLXXXVII");
ok("3999", Roman.toRoman(3999) === "MMMCMXCIX");
ok("4", Roman.toRoman(4) === "IV");
ok("2026", Roman.toRoman(2026) === "MMXXVI");
ok("XLIX", Roman.fromRoman("xlix").value === 49 && Roman.fromRoman("XLIX").strict);
ok("IIII standart değil", Roman.fromRoman("IIII").value === 4 && !Roman.fromRoman("IIII").strict && Roman.fromRoman("IIII").canonical === "IV");
ok("IC standart değil", !Roman.fromRoman("IC").strict);
ok("geçersiz harf", (() => { try { Roman.fromRoman("XIZ"); return false; } catch (e) { return /Z/.test(e.message); } })());
ok("0 hata", (() => { try { Roman.toRoman(0); return false; } catch (e) { return true; } })());
ok("4000 hata", (() => { try { Roman.toRoman(4000); return false; } catch (e) { return true; } })());
let all = true; for (let i = 1; i <= 3999; i++) { const r = Roman.fromRoman(Roman.toRoman(i)); if (r.value !== i || !r.strict) all = false; }
ok("1-3999 gidiş-dönüş", all);
ok("parçalar", JSON.stringify(Roman.parts(1987)) === JSON.stringify([["M", 1000], ["CM", 900], ["LXXX", 80], ["VII", 7]]));
ok("tarih", Roman.date(6, 11, 2026) === "VI.XI.MMXXVI");

/* ---- Base64 ---- */
const tr = "Şişli'de ığdır, çğüöİ — €";
ok("TR encode = Buffer", B64.encode(tr) === Buffer.from(tr, "utf8").toString("base64"));
ok("TR decode", B64.decode(B64.encode(tr)).text === tr);
ok("Merhaba Dünya", B64.encode("Merhaba Dünya") === "TWVyaGFiYSBEw7xueWE=");
ok("emoji", B64.decode(B64.encode("ok 👍")).text === "ok 👍");
ok("url-safe", B64.encode("??>>", { url: true }) === Buffer.from("??>>").toString("base64url"));
ok("url-safe decode", B64.decode(Buffer.from("ığş?>").toString("base64url")).text === "ığş?>");
ok("eksik padding", B64.decode("TWVyaGFiYQ").text === "Merhaba");
ok("boşluklu", B64.decode("TWVy\naGFi YQ==").text === "Merhaba");
ok("data url", B64.decode("data:text/plain;base64,TWVyaGFiYQ==").text === "Merhaba");
ok("geçersiz karakter", (() => { try { B64.decode("TWV*"); return false; } catch (e) { return /\*/.test(e.message); } })());
ok("ikili veri", B64.decode(Buffer.from([0xff, 0xfe, 0x00, 0x80]).toString("base64")).ok === false);
ok("png algıla", B64.sniff(B64.toBytes("iVBORw0KGgo=")).ext === "png");
ok("76 sarma", B64.encode("a".repeat(100), { wrap: 76 }).split("\n")[0].length === 76);
let rt = true; for (let n = 0; n < 50; n++) { const s = Array.from({ length: n }, (_, i) => String.fromCodePoint(32 + ((i * 7919 + n) % 400))).join(""); if (B64.encode(s) !== Buffer.from(s).toString("base64")) rt = false; }
ok("rastgele dizgiler Buffer ile aynı", rt);

/* ---- Diff ---- */
const apply = (ops) => ops.filter((o) => o.t !== "-").flatMap((o) => o.v);
const orig = (ops) => ops.filter((o) => o.t !== "+").flatMap((o) => o.a || o.v);
let d = Diff.diff("ABCABBA".split(""), "CBABAC".split(""));
ok("Myers klasik örnek düzenleme mesafesi 5", d.filter((o) => o.t !== "=").reduce((s, o) => s + o.v.length, 0) === 5, d);
ok("Myers sonuç = b", apply(d).join("") === "CBABAC");
d = Diff.text("bir\niki\nüç\ndört", "bir\nİKİ\nüç\ndört\nbeş", "line");
ok("satır farkı", JSON.stringify(d.map((o) => o.t)) === JSON.stringify(["=", "-", "+", "=", "+"]), d);
ok("satır yeniden kurulum", apply(d).join("\n") === "bir\nİKİ\nüç\ndört\nbeş");
d = Diff.text("bir\niki", "bir\nİKİ", "line", { ignoreCase: true });
ok("büyük/küçük harf yok say (Türkçe İ)", d.length === 1 && d[0].t === "=", d);
d = Diff.text("Hızlı kahverengi tilki", "Hızlı kırmızı tilki", "word");
ok("kelime farkı", d.some((o) => o.t === "-" && o.v.join("") === "kahverengi") && d.some((o) => o.t === "+" && o.v.join("") === "kırmızı"), d);
const st = Diff.stats(d, "word");
ok("kelime istatistik", st.added === 1 && st.removed === 1, st);
ok("aynı metin %100", Diff.stats(Diff.text("a b", "a b", "word"), "word").similarity === 100);
ok("boş vs metin", JSON.stringify(Diff.text("", "x\ny", "line").map((o) => o.t)) === '["+"]');
let fuzz = true;
for (let n = 0; n < 300; n++) {
  const r = () => Array.from({ length: Math.floor(Math.random() * 30) }, () => "abcde"[Math.floor(Math.random() * 5)]);
  const a = r(), b = r(), ops = Diff.diff(a, b);
  if (apply(ops).join("") !== b.join("") || orig(ops).join("") !== a.join("")) { fuzz = false; console.log(a.join(""), b.join(""), JSON.stringify(ops)); break; }
}
ok("300 rastgele diff tutarlı", fuzz);
const big = Array.from({ length: 5000 }, (_, i) => "satır " + i), big2 = big.slice(); big2[2500] = "değişti"; big2.splice(100, 0, "yeni");
let t0 = Date.now(); d = Diff.text(big.join("\n"), big2.join("\n"), "line");
ok("5000 satır hızlı", Date.now() - t0 < 500 && apply(d).join("\n") === big2.join("\n"), Date.now() - t0);

/* ---- Renk ---- */
ok("hex parse", JSON.stringify(Color.parse("#9BE564")) === JSON.stringify({ r: 155, g: 229, b: 100, a: 1 }));
ok("kısa hex", Color.hex(Color.parse("#fff")) === "#FFFFFF");
ok("rgb parse", Color.hex(Color.parse("rgb(21, 23, 28)")) === "#15171C");
ok("çıplak rgb", Color.hex(Color.parse("255,0,0")) === "#FF0000");
ok("hsl parse", Color.hex(Color.parse("hsl(120, 100%, 50%)")) === "#00FF00");
ok("cmyk parse", Color.hex(Color.parse("cmyk(0,100,100,0)")) === "#FF0000");
ok("Türkçe ad", Color.hex(Color.parse("kırmızı")) === "#FF0000");
ok("geçersiz", Color.parse("rgb(a,b,c)") === null && Color.parse("xyz") === null);
const f = Color.formats(Color.parse("#9BE564"));
ok("hsl çıktı", f.hsl === "hsl(94, 71%, 65%)", f.hsl);
ok("cmyk çıktı", f.cmyk === "cmyk(32%, 0%, 56%, 10%)", f.cmyk);
ok("siyah/beyaz kontrast 21", near(Color.contrast({ r: 0, g: 0, b: 0 }, { r: 255, g: 255, b: 255 }), 21, 1e-9));
const cr = Color.contrast(Color.parse("#767676"), Color.parse("#fff"));
ok("#767676 beyazda AA sınırı", cr >= 4.5 && cr < 4.6, cr);
ok("wcag", Color.wcag(4.6).aaNormal && !Color.wcag(4.6).aaaNormal);
let hslRt = true; for (let i = 0; i < 2000; i++) { const x = { r: (i * 37) % 256, g: (i * 91) % 256, b: (i * 13) % 256 }; const h = Color.rgbToHsl(x); const y = Color.hslToRgb(h.h, h.s, h.l); if (Math.abs(x.r - y.r) > 4 || Math.abs(x.g - y.g) > 4 || Math.abs(x.b - y.b) > 4) hslRt = false; }
ok("rgb→hsl→rgb (yuvarlama içinde)", hslRt);
const px = new Uint8ClampedArray(400 * 4); for (let i = 0; i < 400; i++) { const red = i < 300; px.set(red ? [250, 10, 10, 255] : [10, 10, 240, 255], i * 4); }
const pal = Color.palette(px, 2);
ok("palet: baskın kırmızı %75", pal[0].hex === "#FA0A0A" && near(pal[0].share, 0.75, 1e-9) && pal[1].hex === "#0A0AF0", pal);

/* ---- JSON ---- */
let v = J.validate('{"a": 1,\n  "b": [1, 2,],\n}');
ok("sondaki virgül satır:sütun", !v.ok && v.line === 2 && v.col === 14 && /fazladan virgül/.test(v.message), v);
v = J.validate("{'a': 1}");
ok("tek tırnak", !v.ok && /tırnak/.test(v.message) && v.line === 1 && v.col === 2, v);
v = J.validate('{"a" 1}');
ok("iki nokta eksik", !v.ok && /iki nokta/.test(v.message), v);
v = J.validate('{"a":1}\n{"b":2}');
ok("iki kök", !v.ok && v.line === 2, v);
v = J.validate('{"ad":"Şükrü","yaş":30,"x":[true,false,null,-1.5e3]}');
ok("geçerli", v.ok && v.value.yaş === 30);
ok("format 2 boşluk", J.format('{"a":[1,2]}', 2).text === '{\n  "a": [\n    1,\n    2\n  ]\n}');
ok("minify", J.minify('{ "a" : [ 1 , 2 ] }').text === '{"a":[1,2]}');
ok("sırala", J.minify('{"b":1,"a":{"d":1,"c":2}}', { sort: true }).text === '{"a":{"c":2,"d":1},"b":1}');
ok("boş", !J.validate("  ").ok);
ok("kapanmamış", !J.validate('{"a":"abc').ok);
ok("NaN", /NaN/.test(J.validate('{"a":NaN}').message));
ok("yorum", /yorum/.test(J.validate('{"a":1 // x\n}').message) && /yorum/.test(J.validate('// x\n{"a":1}').message));
ok("baştaki sıfır", !J.validate("[01]").ok);
const samples = ['0', '"x"', '[]', '{}', '[1,[2,[3]]]', '{"a":{"b":{"c":"\\u00e7"}}}', '-0.5e-3', 'true', 'null', ' [ "a\\nb" ] '];
ok("geçerli örnekler", samples.every((s) => J.validate(s).ok));
const invalid = ['[1,]', '{"a":1,}', '[1 2]', '{"a"}', 'tru', '"\t"', '[', '{"a":01}', '1.', '.5', '+1', '"\\x"'];
ok("geçersiz örnekler", invalid.every((s) => !J.validate(s).ok), invalid.filter((s) => J.validate(s).ok));
ok("JSON.parse ile tutarlı", [...samples, ...invalid].every((s) => { let p = true; try { JSON.parse(s); } catch (e) { p = false; } return p === J.validate(s).ok; }));
ok("istatistik", J.stats({ a: [1, 2, { b: 3 }] }).keys === 2);

/* ---- Lorem ---- */
let L = Lorem.generate({ type: "latin", unit: "p", count: 3, seed: 1 });
ok("3 paragraf", L.split("\n\n").length === 3 && L.startsWith("Lorem ipsum dolor sit amet"));
ok("tohum tekrarlanabilir", L === Lorem.generate({ type: "latin", unit: "p", count: 3, seed: 1 }));
L = Lorem.generate({ type: "latin", unit: "w", count: 50, seed: 2 });
ok("50 kelime", L.split(" ").length === 50, L.split(" ").length);
L = Lorem.generate({ type: "tr", unit: "s", count: 5, seed: 3 });
ok("5 Türkçe cümle", (L.match(/\./g) || []).length >= 5 && !/lorem/i.test(L));
L = Lorem.generate({ type: "tr", unit: "p", count: 2, html: true, seed: 4 });
ok("html p", (L.match(/<p>/g) || []).length === 2);
L = Lorem.generate({ type: "tr", unit: "w", count: 7, seed: 5 });
ok("7 Türkçe kelime", L.split(" ").length === 7);
ok("klasik başlangıç kapalı", !Lorem.generate({ type: "latin", unit: "s", count: 1, classic: false, seed: 9 }).startsWith("Lorem ipsum dolor sit amet, consectetur"));

/* ---- UUID ---- */
const u4 = Uuid.v4(), p4 = Uuid.parse(u4);
ok("v4 biçim", /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(u4) && p4.version === 4);
const now = Date.UTC(2026, 10, 6, 12, 0, 0), u7 = Uuid.v7(now), p7 = Uuid.parse(u7);
ok("v7 biçim", /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab]/.test(u7) && p7.version === 7, u7);
ok("v7 zaman", p7.time.getTime() === now, p7.time);
const seq = Array.from({ length: 200 }, () => Uuid.v7(now));
ok("v7 aynı ms içinde sıralı", seq.every((x, i) => !i || x > seq[i - 1]));
ok("v1 zaman", Uuid.parse("c232ab00-9414-11ec-b3c8-9f6bdeced846").time.toISOString().startsWith("2022-02-22"));
ok("geçersiz uuid", !Uuid.parse("xyz").valid);
ok("süslü + büyük", Uuid.parse("{" + u4.toUpperCase() + "}").valid);
ok("stil", Uuid.style("ab-cd", { upper: true, noDash: true, braces: true }) === "{ABCD}");
ok("nil", Uuid.parse(Uuid.NIL).nil);

console.log(`\n${pass} geçti, ${fail} başarısız`);
process.exit(fail ? 1 : 0);
