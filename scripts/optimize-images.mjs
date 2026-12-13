// Converts the images in public/images to small, fast WebP files.
// Usage:  node scripts/optimize-images.mjs          (creates .webp next to originals)
//         node scripts/optimize-images.mjs --clean  (also deletes the old .jpg/.png)
import sharp from "sharp";
import { readdir, stat, unlink } from "node:fs/promises";
import path from "node:path";

const dir = path.resolve("public/images");
const clean = process.argv.includes("--clean");

// max width (px) and quality per file; everything else uses the default
const rules = {
  "jn-monogram-logo": { width: 160, quality: 85 },
  james: { width: 1000, quality: 78 },
  workspace: { width: 1600, quality: 72 },
};
const fallback = { width: 1400, quality: 78 };

const kb = (n) => (n / 1024).toFixed(0) + " KB";

for (const file of await readdir(dir)) {
  const ext = path.extname(file).toLowerCase();
  if (![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) continue;
  const name = path.basename(file, ext);
  const { width, quality } = rules[name] ?? fallback;
  const src = path.join(dir, file);
  const out = path.join(dir, name + ".webp");
  const before = (await stat(src)).size;

  // Read into memory first so converting a .webp onto itself is safe.
  const buf = await sharp(src)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 5 })
    .toBuffer();

  if (ext === ".webp" && buf.length >= before) {
    console.log(`skip ${file} (already ${kb(before)})`);
    continue;
  }
  await sharp(buf).toFile(out);
  console.log(`${file}: ${kb(before)} -> ${name}.webp ${kb(buf.length)}`);
  if (clean && ext !== ".webp") await unlink(src);
}