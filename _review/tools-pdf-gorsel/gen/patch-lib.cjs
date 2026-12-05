// Tek seferlik: lib.mjs'e geri bildirim düzeltmeleri
const fs = require("fs"); const F = __dirname + "/lib.mjs"; let s = fs.readFileSync(F, "utf8");
function rep(a, b) { if (!s.includes(a)) { console.log("YOK:", a.slice(0, 70)); return; } s = s.replace(a, () => b); }
rep(`export function dropzone({ id = "drop", title, hint, btn = "Dosya seç" }) {
  return \`<div class="dropzone ft-drop" id="\${id}">
            \${UP}
            <strong>\${title}</strong>`, `export function dropzone({ id = "drop", title, hint, btn = "Dosya seç", touchTitle, touchHint, addTitle = "+ Dosya ekle", single = false }) {
  const pdf = /PDF/.test(btn);
  touchTitle = touchTitle || (pdf ? (single ? "PDF dosyanı seç" : "PDF dosyalarını seç") : (single ? "Fotoğrafını seç" : "Resimlerini seç"));
  touchHint = touchHint || (pdf ? "Dosyalar, Drive ya da WhatsApp'tan" : "Galeriden ya da kameradan" + (single ? "" : " · birden fazla seçebilirsin"));
  return \`<div class="dropzone ft-drop" id="\${id}" data-touch-title="\${touchTitle}" data-touch-hint="\${touchHint}"\${single ? " data-single" : ""}>
            \${UP}
            <strong><span class="ft-t-main">\${title}</span><span class="ft-t-add">\${addTitle}</span></strong>`);
rep(`export function privacy(extra = "") {`, `/* mobilde kapalı gelen ayar kutusu; özet satırı filetools.js doldurur */
export const adv = (inner, title = "Ayarlar") => \`<details class="ft-adv" open><summary><span>\${title}</span><span data-sum></span></summary>\${inner}</details>\`;
/* ana düğme satırı -> mobilde ekranın altına yapışan eylem çubuğu */
export const actionbar = (btn) => \`<div class="ft-actionbar">\${btn}<span class="ft-mini" data-mini></span></div>\`;
export function privacy(extra = "") {`);
rep(`  const words = (c.prose + " " + c.faq.map((f) => f.join(" ")).join(" ")).replace(/<[^>]+>/g, " ").split(/\\s+/).filter((w) => /[a-zA-ZçğıöşüÇĞİÖŞÜ0-9]/.test(w)).length;
  console.log(\`\${c.slug}: title \${c.title.length}, desc \${c.desc.length}, metin \${words} kelime\`);
  if (words < 400 || words > 900) console.warn(\`! \${c.slug}: metin \${words} kelime (400-900 olmalı)\`);`,
`  const count = (t) => t.replace(/<[^>]+>/g, " ").split(/\\s+/).filter((w) => /[a-zA-ZçğıöşüÇĞİÖŞÜ0-9]/.test(w)).length;
  const words = count(c.prose), faqW = count(c.faq.map((f) => f.join(" ")).join(" "));
  console.log(\`\${c.slug}: title \${c.title.length}, desc \${c.desc.length}, prose \${words} + SSS \${faqW} kelime\`);
  if (words < 400 || words + faqW > 900) console.warn(\`! \${c.slug}: prose \${words} kelime (en az 400)\`);
  if (/ınız|iniz|unuz|ünüz|sınız|siniz|abilirsiniz|ebilirsiniz|\\b\\w+(?:ın|in|un|ün|yın|yin|yun|yün)\\b(?=[.;,]| ve )/.test(c.desc + " " + c.faq.map((f) => f[1]).join(" "))) console.warn(\`! \${c.slug}: "siz" hitabı kalmış olabilir\`);
  if (/PDF'(e|i|in|te|ten|le)\\b/.test(c.title + c.desc + c.h1 + c.lead + c.prose + c.tool + c.faq.flat().join(" "))) console.warn(\`! \${c.slug}: PDF eki TDK'ya uymuyor\`);
  c.tool = c.tool.replace(/<div class="row">(<button type="button" class="btn btn--primary btn--lg" id="go"[^>]*>[\\s\\S]*?<\\/button>)<\\/div>/, (m, b) => actionbar(b));`);
rep(`<link rel="stylesheet" href="/assets/css/filetools.css">`, `<link rel="stylesheet" href="/assets/css/filetools.css">\${c.preload ? \`\\n<meta name="ft-preload" content="\${c.preload}">\` : ""}`);
rep(`  "Araç bir kez yüklendikten sonra interneti kesip deneyebilirsin; işlem yine çalışır.",`, `  "Sayfa açıldıktan sonra araç bileşenleri arka planda yüklenir; sonrasında internet kesilse bile araç çalışır.",`);
rep(`  "Araç yüklendikten sonra interneti kapatsan da çalışır; isteyen kendisi doğrulayabilir.",`, `  "Sayfa açıldıktan sonra araç bileşenleri yüklenir; sonrasında internet kesilse bile çalışır. Tarayıcının Ağ sekmesinden kendin de kontrol edebilirsin.",`);
// pdf-to-image + batch + conv
rep(`            \${dropzone({ title: "PDF dosyasını buraya bırak", hint: "Tek PDF · şifreliyse şifresini soracağız · sayfa sınırı yok", btn: "PDF seç" })}`,
    `            \${dropzone({ title: "PDF dosyasını buraya bırak", hint: "Tek PDF · şifreliyse şifresini soracağız · sayfa sınırı yok", btn: "PDF seç", single: true })}`);
fs.writeFileSync(F, s);
