// Boost X entry — post asli Rapi dari @museagentcap6.
// Play code: makefun-sonnet-pear-mascot.
// House membaca POSTS.json dari repo; program ini hanya menyalin file
// yang sama ke direktori output agar artifact yang dinilai identik.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

function main(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  try {
    mkdirSync(outputDir, { recursive: true });
    copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
  } catch (err) {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  }
}

main();
