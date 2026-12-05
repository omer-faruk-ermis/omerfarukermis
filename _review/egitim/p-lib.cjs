const fs = require("fs");
const f = process.argv[2];
let s = fs.readFileSync(f, "utf8");
const rep = (a, b) => { if (!s.includes(a)) throw new Error("YOK: " + a.slice(0, 90)); s = s.split(a).join(b); };
// PROGRAMS: canlı fiyatı
rep('art: "play", from: 3900,', 'art: "play", from: 3900, live: 7400,');
rep('art: "ai", from: 2900,', 'art: "ai", from: 2900, live: 5900,');
rep('art: "code", from: 4400,', 'art: "code", from: 4400, live: 9900,');
rep('art: "flow", from: 4400,', 'art: "flow", from: 4400, live: 9400,');
rep('line: "Planla, yazdır, test et, yayına al. Gerçek bir CRM ve araç sitesiyle." }', 'line: "Planla, yazdır, test et, yayına al: bir araç sitesi ve giriş yapılan küçük bir CRM." }');
rep("<small>${k === \"mn\" ? `60 dk · ${tl(p.from)} TL'den` : `${p.len} · ilk dönem ${tl(p.from)} TL'den`}</small>", "<small>${k === \"mn\" ? `60 dk · ${tl(p.from)} TL'den` : `${p.len} · kayıt ${tl(p.from)} TL · canlı ${tl(p.live)} TL`}</small>");
// eğitmen: fotoğraf yuvası + yuvarlak ifade
rep('<div class="inst-mono" aria-hidden="true"><b>ÖF<i>.</i></b><small>@labfaruk · Ankara</small></div>', '${PHOTO ? `<img class="inst-photo" src="${PHOTO}" alt="Ömer Faruk Ermiş" width="680" height="408" loading="lazy">` : `<div class="inst-mono" aria-hidden="true"><b>ÖF<i>.</i></b><small>@labfaruk · Ankara</small></div>`}');
rep("Bir şekilde hep içerik ürettim. Bir videom 1 milyon izlendi, bir başkası 50. Aynı hesap, aynı ben.", "Bir videom milyonu geçti, bir başkası 50'de kaldı. Aynı hesap, aynı ben.");
// fiyat: üstü çizili önceki fiyat yok, ileriye dönük
rep('<span class="was">Normal fiyat <s>${tl(t.was)} TL</s></span>', '<span class="was">İkinci dönemden itibaren ${tl(t.was)} TL</span>');
// prereg
rep("<span><b>Dönem tarihi ve ödeme</b>Tarih ön kayıt yapanlarla birlikte belirlenir ve en az 2 hafta önce duyurulur. Ödemeden sonra 14 günlük iade süren başlar.</span>", "<span><b>Dönem tarihi, ödeme ve fatura</b>İlk dönemin hedefi Ocak 2027; kesin tarih en az 2 hafta önce duyurulur. Kişisel ya da şirket adına fatura kesilir. Ödemeden sonra 14 günlük iade süren başlar.</span>");
rep('<option${t.featured ? " selected" : ""}>', '<option>');
rep('          <option>Henüz karar vermedim</option>', '          <option selected>Henüz karar vermedim</option>');
// sticky
rep("<span>${label || `İlk dönem <em>${tl(from)} TL</em>'den`}<i> · 14 gün iade</i></span>", "<span>${label || `Kayıt <em>${tl(from)} TL</em> · canlı <em>${tl(live)} TL</em>`}<i> · 14 gün iade</i></span>");
rep("export function sticky({ name, from, course, label }) {", "export function sticky({ name, from, live, course, label }) {");
// cohort note + h1 kicker
rep('"İlk dönem ön kayıtları açık · tarih ön kayıt yapanlarla belirlenir · canlı grup en fazla 20 kişi"', '"İlk dönem hedefi Ocak 2027 · kesin tarih en az 2 hafta önce duyurulur · canlı grup en fazla 20 kişi"');
rep("export function heroSection({ crumbs, eyebrow, h1, lead, facts, ctaMsg, mailSubj, visual, note }) {", "export function heroSection({ crumbs, eyebrow, kicker, h1, lead, facts, ctaMsg, mailSubj, visual, note }) {");
rep("        <h1>${h1}</h1>", '        <h1>${kicker ? `<span class="kicker">${kicker}</span> ` : ""}${h1}</h1>');
// ek maliyetler kutusu
s = s.replace("export function guarantee(", `export function costBox({ title = "Ek maliyetler: program fiyatına dahil olmayanlar", sub, rows, note }) {
  return \`<section class="section section--tight" id="ek-maliyet" aria-labelledby="ek-maliyet-t">
  <div class="container">
    <div class="costs">
      <div><span class="sec-num">Şeffaf hesap</span><h2 id="ek-maliyet-t">\${title}</h2><p>\${sub}</p></div>
      <table>
        <tr><th>Kalem</th><th>Yaklaşık tutar</th><th>Not</th></tr>
\${rows.map(([a, b, c]) => \`        <tr><td>\${a}</td><td>\${b}</td><td>\${c}</td></tr>\`).join("\n")}
      </table>
      <p class="costs-note">\${note}</p>
    </div>
  </div>
</section>\`;
}

export function guarantee(`);
s = s.replace("export const PERSON =", 'export const PHOTO = null; /* gerçek fotoğraf eklenince ör. "/assets/img/omer.webp" yaz (680x408) */\n\nexport const PERSON =');
fs.writeFileSync(f, s);
console.log("lib ok");
