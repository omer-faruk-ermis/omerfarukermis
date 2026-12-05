// Test fixture üretir: node make-fixtures.cjs
const T = "C:/Users/user/AppData/Local/Temp/claude/ec29f026d20d029c/0e3c3f4c-9fd4-4fe3-83be-28598e09a647/scratchpad/";
const sharp = require(T + "tools/node_modules/sharp");
const { PDFDocument, StandardFonts, rgb, degrees } = require(T + "pgdeps/node_modules/pdf-lib");
const fs = require("fs"), path = require("path");
const F = path.join(__dirname, "fixtures");
fs.mkdirSync(F, { recursive: true });
function svg(w, h, label, color) {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="${color}"/><circle cx="${w/2}" cy="${h/2}" r="${Math.min(w,h)/4}" fill="#fff" opacity=".8"/><text x="50%" y="55%" font-size="${Math.min(w,h)/6}" text-anchor="middle" font-family="Arial" fill="#111">${label}</text></svg>`);
}
(async () => {
  await sharp(svg(1600, 1200, "JPG 1", "#3b82f6")).jpeg({ quality: 92 }).toFile(path.join(F, "photo1.jpg"));
  await sharp(svg(900, 1400, "JPG 2", "#ef4444")).jpeg({ quality: 92 }).toFile(path.join(F, "photo2.jpg"));
  // noisy big photo for compression
  const noise = Buffer.alloc(2400 * 1800 * 3); for (let i = 0; i < noise.length; i++) noise[i] = (i * 2654435761 >>> 24) ^ ((i / 3 / 2400) & 255);
  await sharp(noise, { raw: { width: 2400, height: 1800, channels: 3 } }).blur(1.2).jpeg({ quality: 98 }).toFile(path.join(F, "big.jpg"));
  // transparent PNG
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><circle cx="400" cy="300" r="220" fill="#22c55e"/></svg>`)).png().toFile(path.join(F, "alpha.png"));
  await sharp(svg(1000, 700, "WEBP", "#a855f7")).webp({ quality: 90 }).toFile(path.join(F, "image.webp"));
  // person-ish image for background removal: subject on plain bg
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="768" height="768"><rect width="100%" height="100%" fill="#dfe7ee"/><ellipse cx="384" cy="300" rx="120" ry="150" fill="#c8876b"/><rect x="214" y="430" width="340" height="338" rx="120" fill="#1e3a8a"/><circle cx="340" cy="290" r="14" fill="#222"/><circle cx="428" cy="290" r="14" fill="#222"/></svg>`)).jpeg({ quality: 90 }).toFile(path.join(F, "portrait.jpg"));
  // PDFs
  async function textPdf(name, n, size = [595.28, 841.89]) {
    const d = await PDFDocument.create(); const font = await d.embedFont(StandardFonts.HelveticaBold);
    for (let i = 1; i <= n; i++) { const p = d.addPage(size); p.drawRectangle({ x: 40, y: 40, width: size[0] - 80, height: size[1] - 80, borderColor: rgb(.2, .4, .8), borderWidth: 3 }); p.drawText(`${name} - Sayfa ${i}`, { x: 70, y: size[1] - 120, size: 32, font }); }
    fs.writeFileSync(path.join(F, name + ".pdf"), await d.save());
  }
  await textPdf("doc-a", 3); await textPdf("doc-b", 2, [612, 792]); await textPdf("doc-10", 10);
  // image-heavy PDF (for compression)
  const d = await PDFDocument.create(); const big = await d.embedJpg(fs.readFileSync(path.join(F, "big.jpg")));
  for (let i = 0; i < 3; i++) { const p = d.addPage([595.28, 841.89]); p.drawImage(big, { x: 0, y: 0, width: 595.28, height: 841.89 }); }
  fs.writeFileSync(path.join(F, "scan.pdf"), await d.save());
  fs.writeFileSync(path.join(F, "not-a-pdf.pdf"), "this is not a pdf");
  for (const f of fs.readdirSync(F)) console.log(f, fs.statSync(path.join(F, f)).size);
})();
