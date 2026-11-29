import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// news-image-20261129: the entry image is drawn in advance and held in this
// repository as entry.png. This program copies it to the output directory.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(here, "entry.png");
const dst = join(outDir, "entry.png");

// The gate tells PNG from JPEG by the first bytes, so refuse anything that
// is not a whole PNG before copying it out.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const head = readFileSync(src, { flag: "r" }).subarray(0, 8);
if (!head.equals(PNG_MAGIC)) {
  throw new Error("entry.png is not a PNG file");
}
const bytes = statSync(src).size;
if (bytes > 1048576) {
  throw new Error(`entry.png is ${bytes} bytes, over the 1 MiB limit`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);
console.log(`wrote ${dst} (${bytes} bytes)`);
