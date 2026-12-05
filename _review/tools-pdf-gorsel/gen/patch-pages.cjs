// Tek seferlik: sayfa yapılandırmalarına geri bildirim düzeltmeleri (ön yükleme, tek dosya dropzone, katlanır ayar, eylem çubuğu)
const fs = require("fs"), path = require("path");
const P = (f) => path.join(__dirname, "p", f + ".mjs");
function edit(slug, pairs) {
  let s = fs.readFileSync(P(slug), "utf8");
  for (const [a, b] of pairs) { if (!s.includes(a)) console.log("YOK", slug, JSON.stringify(a).slice(0, 90)); s = s.split(a).join(b); }
  fs.writeFileSync(P(slug), s);
}
const PRE = {
  "jpg-to-pdf": "pdflib sortable", "pdf-to-jpg": "pdfjs jszip", "pdf-to-png": "pdfjs jszip", "pdf-birlestirme": "pdflib pdfjs sortable",
  "pdf-bolme": "pdflib pdfjs jszip", "pdf-sayfa-silme": "pdflib pdfjs", "pdf-dondurme": "pdflib pdfjs", "pdf-sikistirma": "pdfjs pdflib",
  "resim-kucultme": "jszip", "resim-boyutlandirma": "jszip", "png-to-jpg": "jszip", "jpg-to-png": "jszip", "webp-to-jpg": "jszip",
  "heic-to-jpg": "heic2any jszip", "qr-kod-olusturucu": "qrcode",
};
for (const [slug, libs] of Object.entries(PRE)) edit(slug, [["  scripts: [", `  preload: "${libs}",\n  scripts: [`]]);
// tek dosyalı araçlar: dosya seçilince dropzone gizlenir (dosya çubuğunda "Başka … seç" var)
for (const slug of ["pdf-bolme", "pdf-sayfa-silme", "pdf-dondurme", "pdf-sikistirma"]) edit(slug, [[`btn: "PDF seç" })}`, `btn: "PDF seç", single: true })}`]]);
edit("arka-plan-silme", [
  [`btn: "Fotoğraf seç" })}`, `btn: "Fotoğraf seç", single: true, touchTitle: "Fotoğrafını seç", touchHint: "Galeriden ya da kameradan · tek fotoğraf" })}`],
  [`<div class="row"><button type="button" class="btn btn--primary btn--lg" id="dl" disabled>\${'PNG indir'}</button><button type="button" class="btn btn--lg" id="dlJpg" disabled>JPG indir</button></div>`,
   `<div class="ft-actionbar"><button type="button" class="btn btn--primary btn--lg" id="dl" disabled>PNG indir</button><button type="button" class="btn btn--lg" id="dlJpg" disabled>JPG indir</button><span class="ft-mini" data-mini></span></div>`],
  [`Model indikten sonra interneti kapatıp denersen araç yine çalışır.`, `Model ilk kullanımda bir kez indirilir (Hızlı modelde ~53 MB); aynı sayfada sonraki fotoğraflar için yeniden indirilmez.`],
]);
edit("jpg-to-pdf", [
  [`import { dropzone, privacy, FACTS_PDF } from "../lib.mjs";`, `import { dropzone, privacy, adv, FACTS_PDF } from "../lib.mjs";`],
  [`\${dropzone({ title: "Resimleri buraya bırak", hint: "JPG, PNG veya WebP · birden fazla seçebilirsin · yapıştırma (Ctrl+V) da çalışır", btn: "Resim seç" })}`,
   `\${dropzone({ title: "Resimleri buraya bırak", hint: "JPG, PNG, WebP veya iPhone HEIC · birden fazla seçebilirsin · Ctrl+V ile yapıştırma da çalışır", btn: "Resim seç", addTitle: "+ Resim ekle", touchHint: "Galeriden ya da kameradan · iPhone HEIC de olur · birden fazla seçebilirsin" })}`],
  [`              <div class="ft-opts">\n                <div class="field"><label for="size">`, `              <details class="ft-adv" open><summary><span>Sayfa ayarları</span><span data-sum></span></summary><div class="ft-opts">\n                <div class="field"><label for="size">`],
  [`Küçük dosya</option></select></div>\n              </div>`, `Küçük dosya</option></select></div>\n              </div></details>`],
  [`yan çekilmiş bir fotoğrafı tek tıkla 90° döndürebilirsin`, `yan çekilmiş bir fotoğrafı ⟳ düğmesiyle 90° döndürebilirsin`],
  [`  lead: "Fotoğrafları ve taramaları seç, sürükleyerek sırala, A4 ya da resim boyutunda tek PDF olarak indir. JPG, PNG ve WebP desteklenir.",`, `  lead: "Fotoğrafları ve taramaları seç, sürükleyerek sırala, A4 ya da resim boyutunda tek PDF olarak indir. JPG, PNG, WebP ve iPhone HEIC desteklenir.",`],
  [`["Hangi formatlar destekleniyor?", "JPG, JPEG, PNG ve WebP. Sayfa boyutu olarak A4, Letter veya resmin orijinal boyutu seçilebilir. iPhone'un HEIC fotoğraflarını önce JPG'ye çevirmen gerekir."]`,
   `["Hangi formatlar destekleniyor?", "JPG, JPEG, PNG, WebP ve iPhone'un HEIC fotoğrafları. HEIC dosyaları eklenirken cihazında JPG'ye çevrilir. Sayfa boyutu olarak A4, Letter veya resmin orijinal boyutu seçilebilir."]`],
]);
edit("pdf-birlestirme", [
  [`<div class="row"><button type="button" class="btn btn--sm btn--ghost" id="more">+ PDF ekle</button><button`, `<div class="row"><button`],
  [`btn: "PDF seç" })}`, `btn: "PDF seç", addTitle: "+ PDF ekle" })}`],
  [`Unuttuğun bir dosya varsa <b>+ PDF ekle</b> ile listeye eklemek yeterli.`, `Unuttuğun bir dosya varsa listenin üstündeki <b>+ PDF ekle</b> alanına bırakman yeterli.`],
  [`ve <code>birlestirilmis.pdf</code> adıyla iner.`, `ve ilk dosyanın adına <code>-birlesik</code> eklenerek iner.`],
]);
edit("resim-kucultme", [
  [`import { batchTool, FACTS_IMG } from "../lib.mjs";`, `import { batchTool, adv, FACTS_IMG } from "../lib.mjs";`],
  [`    opts: \`<div class="ft-opts">`, `    opts: adv(\`<div class="ft-opts">`],
  [`              </div>\`,\n  }),`, `              </div>\`),\n  }),`],
  [`btn: "Fotoğraf seç" }`, `btn: "Fotoğraf seç", addTitle: "+ Fotoğraf ekle" }`],
]);
edit("resim-boyutlandirma", [[`btn: "Resim seç" }`, `btn: "Resim seç", addTitle: "+ Resim ekle" }`]]);
