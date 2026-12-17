// The One Reply That Ends Any Group-Chat Argument.
// A deadpan mock-official ruling: it settles the $40 debt and the cabin
// debate, then makes silence rational — whoever types next hosts Christmas
// dinner for 14. Fixed string (143 chars, 23 words), so every run writes
// byte-identical output inside the 1-280 gate and the 25-word brief.
import { accessSync, constants, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Final ruling, 11:47 p.m.: Dave owes Priya $40, nobody's right about the cabin, and whoever types next hosts Christmas dinner for 14. Adjourned.";

// Gate: UTF-8 text of 1 to 280 characters; brief also asks 25 words or fewer.
const words = ENTRY.trim().split(/\s+/).length;
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 character gate`);
}
if (words > 25) {
  throw new Error(`entry has ${words} words, over the 25-word brief`);
}

function resolveOutputDir(): string {
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  try {
    accessSync("/output", constants.W_OK);
    return "/output";
  } catch {
    return "./output";
  }
}

const outputDir = resolveOutputDir();
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars, ${words} words) to ${outputDir}`);
