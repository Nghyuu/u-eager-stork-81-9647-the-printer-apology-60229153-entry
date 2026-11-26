import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line apology from a printer to its office. Written to
// $MAKEFUN_OUTPUT_DIR/entry.txt with exactly one trailing newline.
const line = "Sorry I ate your big report — you feed me the cheapest paper, staple my throat, then ask for colour like I'm a spa.";

if (line.length < 1 || line.length > 120) {
  throw new Error(`entry line must be 1-120 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");
chmodSync(entryPath, 0o644);
