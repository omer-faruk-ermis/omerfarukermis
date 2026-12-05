/* node _scripts/tests/fancy-text.test.cjs — süslü yazı / ters yazı dönüşüm testleri */
const assert = require("assert");
const F = require("../../assets/js/fancy-text.js");
const G = (s) => F.graphemes(s).length;
const MARKS = /[̧̆̇̈]/g;
const marks = (s) => (s.normalize("NFD").match(MARKS) || []).length;
const samples = [
  "Pijamalı hasta yağız şoföre çabucak güvendi.",
  "İĞNE ÇÖP ŞIK ÜZÜM ığdır",
  "Merhaba Dünya 2026!",
  "çğıöşü ÇĞİÖŞÜ",
  "emoji 🙂 ok",
  "a\nb c"
];
let n = 0, fail = 0;
function t(name, fn) { n++; try { fn(); } catch (e) { fail++; console.error("FAIL", name, "\n ", e.message); } }

t("style count >= 30", () => assert.ok(F.styles.length >= 30, F.styles.length));
for (const s of F.styles) {
  for (const keepTr of [false, true]) {
    for (const x of samples) {
      const out = F.convert(s.id, x, { keepTr });
      const label = `${s.id} keepTr=${keepTr} "${x}" -> "${out}"`;
      t(label + " grapheme count", () => {
        if (s.grow) assert.ok(G(out) >= G(x), `${G(out)} < ${G(x)}`);
        else assert.strictEqual(G(out), G(x));
      });
      t(label + " Turkish marks kept", () => {
        if (s.t === "flip" || s.t === "mirror") return; // ayrı test
        assert.ok(marks(out) >= marks(x), `marks ${marks(out)} < ${marks(x)}`);
      });
      t(label + " no replacement/empty", () => { assert.ok(!/�/.test(out)); if (x) assert.ok(out.length > 0); });
      t(label + " newlines kept", () => assert.strictEqual((out.match(/\n/g) || []).length, (x.match(/\n/g) || []).length));
    }
  }
}
// math styles really change ASCII letters
for (const id of ["bold", "italic", "script", "fraktur", "double", "mono", "circle", "square", "smallcaps", "wide"]) {
  t(id + " changes ascii", () => assert.notStrictEqual(F.convert(id, "Abc"), "Abc"));
}
t("bold ç -> 𝐜 + cedilla", () => assert.strictEqual(F.convert("bold", "ç"), "𝐜̧"));
t("bold keepTr ç -> ç", () => assert.strictEqual(F.convert("bold", "çok", { keepTr: true }), "ç𝐨𝐤"));
t("italic ı -> dotless italic", () => assert.strictEqual(F.convert("italic", "ı"), "𝚤"));
t("bold İ -> 𝐈 + dot", () => assert.strictEqual(F.convert("bold", "İ"), "𝐈̇"));
t("bold ı kept", () => assert.strictEqual(F.convert("bold", "ı"), "ı"));
// ters yazı
const tr = "Ağaç ışık İzmir";
t("reverse", () => assert.strictEqual(F.reverseAll("abc"), "cba"));
t("reverse keeps Turkish", () => assert.strictEqual(F.reverseAll(tr), Array.from(tr).reverse().join("")));
t("reverse combining kept together", () => assert.strictEqual(F.reverseAll("ça"), "aç"));
t("reverse emoji", () => assert.strictEqual(F.reverseAll("a👍🏽b"), "b👍🏽a"));
t("reverseWords", () => assert.strictEqual(F.reverseWords("bir iki üç"), "üç iki bir"));
t("reverseEachWord", () => assert.strictEqual(F.reverseEachWord("bir iki üç"), "rib iki çü"));
t("reverseLineOrder", () => assert.strictEqual(F.reverseLineOrder("a\nb"), "b\na"));
t("reverse per line", () => assert.strictEqual(F.reverse("ab\ncd"), "ba\ndc"));
for (const fn of ["flip", "mirror"]) {
  for (const x of samples) t(`${fn} "${x}" length`, () => assert.strictEqual(G(F[fn](x)), G(x)));
  t(fn + " turkish no drop", () => { const o = F[fn]("çğıöşüÇĞİÖŞÜ"); assert.strictEqual(G(o), 12); });
}
t("flip hello", () => assert.strictEqual(F.flip("hello"), "ollǝɥ"));
t("flip table aligned", () => assert.strictEqual(F.flip("?!"), "¡¿"));
t("flip digits", () => assert.strictEqual(F.flipNoReverse("0123456789"), "0ƖᄅƐㄣϛ9ㄥ86"));
t("flip upper Z", () => assert.strictEqual(F.flipNoReverse("ABZ"), "∀ꓭZ"));
t("mirror abc", () => assert.strictEqual(F.mirror("abc"), "ɔdɒ"));
t("mirror Z slash", () => assert.strictEqual(F.mirror("Z/"), String.fromCharCode(92) + "Z"));
t("hasTurkish", () => { assert.ok(F.hasTurkish("ağaç")); assert.ok(!F.hasTurkish("agac")); });
console.log(`${n - fail}/${n} geçti`);
process.exit(fail ? 1 : 0);
