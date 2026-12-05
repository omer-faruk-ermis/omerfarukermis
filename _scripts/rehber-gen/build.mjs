#!/usr/bin/env node
/* node _scripts/rehber-gen/build.mjs  → rehber sayfalarını üretir, sonra: node _scripts/build.mjs rehber */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { renderArticle, renderHub, words, strip, resetSoz } from "./lib.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");
const dir = path.join(HERE, "articles");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mjs")).sort();
const all = [];
for (const f of files) {
  resetSoz();
  const mod = await import(pathToFileURL(path.join(dir, f)).href);
  all.push(mod.default);
}
all.sort((a, b) => (a.order || 99) - (b.order || 99));

/* Geri bağlantı: yeni bir rehber "linkFrom: [slug]" ile eski rehberlerin "İlgili rehberler"
   bölümüne kendini ekler (eski articles/*.mjs dosyalarına dokunmadan). */
for (const a of all) {
  for (const s of a.linkFrom || []) {
    const t = all.find((x) => x.slug === s);
    if (!t) { console.warn("linkFrom: bulunamadı " + s); continue; }
    t.related = [...(t.related || [])];
    if (!t.related.includes(a.slug)) t.related.push(a.slug);
  }
}

const warn = [];
for (const a of all) {
  const wc = words(a.short + a.body + a.faq.map((f) => f.q + " " + f.a).join(" "));
  a.wordCount = wc;
  a.minutes = Math.max(3, Math.round(wc / 200));
  if (a.title.length > 60) warn.push(`${a.slug}: title ${a.title.length} > 60`);
  if (a.desc.length < 135 || a.desc.length > 158) warn.push(`${a.slug}: description ${a.desc.length} (140-155 hedef)`);
  if (wc < 900) warn.push(`${a.slug}: ${wc} kelime < 900`);
}
for (const a of all) {
  const out = path.join(ROOT, "rehber", a.slug, "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, renderArticle(a, all));
}
fs.writeFileSync(path.join(ROOT, "rehber", "index.html"), renderHub(all));

console.log(all.map((a) => `${a.slug.padEnd(42)} ${String(a.wordCount).padStart(5)} kelime  t${a.title.length} d${a.desc.length}`).join("\n"));
console.log(`\n${all.length} rehber yazıldı.`);
if (warn.length) console.log("\nUyarılar:\n  " + warn.join("\n  "));
