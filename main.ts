// The Moon's review of Earth: one line, at most 140 characters.
// It has pulled the tides for four billion years; Earth answered
// by lighting every city until the reviewer vanished from view.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "4 billion years pulling your tides; you looked up once, then lit every city so you'd never see me again. Still pulling. You're welcome.";

const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 140) {
  throw new Error(`entry must be 1-140 characters, got ${codePoints}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
// The brief allows no links or lists, so reject them before writing.
if (/https?:\/\//i.test(line) || line.trimStart().startsWith("- ")) {
  throw new Error("entry must not contain a link or a list");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${codePoints} chars) to ${outputDir}`);
