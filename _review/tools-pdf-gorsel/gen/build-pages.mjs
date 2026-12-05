import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { page } from "./lib.mjs";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../../..");
const want = process.argv.slice(2);
const files = fs.readdirSync(path.join(HERE, "p")).filter((f) => f.endsWith(".mjs"));
for (const f of files) {
  const slug = f.replace(/\.mjs$/, "");
  if (want.length && !want.includes(slug)) continue;
  const { default: cfg } = await import(pathToFileURL(path.join(HERE, "p", f)).href + "?t=" + Date.now());
  cfg.slug = slug;
  const dir = path.join(ROOT, slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), page(cfg));
}
