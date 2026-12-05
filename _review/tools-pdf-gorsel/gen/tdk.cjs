// PDF ek uyumu (pe-de-fe): PDF'e->PDF'ye, PDF'i->PDF'yi, PDF'in->PDF'nin, PDF'te(ki)->PDF'de(ki), PDF'ten->PDF'den, PDF'le->PDF'yle
const fs = require("fs");
const L = "(?![a-zçğıöşüA-ZÇĞİÖŞÜ])";
const R = [[new RegExp("PDF'e" + L, "g"), "PDF'ye"], [new RegExp("PDF'i" + L, "g"), "PDF'yi"], [new RegExp("PDF'in" + L, "g"), "PDF'nin"],
  [new RegExp("PDF'teki" + L, "g"), "PDF'deki"], [new RegExp("PDF'te" + L, "g"), "PDF'de"], [new RegExp("PDF'ten" + L, "g"), "PDF'den"], [new RegExp("PDF'le" + L, "g"), "PDF'yle"]];
for (const f of process.argv.slice(2)) {
  let s = fs.readFileSync(f, "utf8"), n = 0;
  for (const [re, to] of R) s = s.replace(re, () => (n++, to));
  if (n) { fs.writeFileSync(f, s); console.log(f, n); }
}
