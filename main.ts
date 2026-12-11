import { chmodSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LAST_WORDS_CAP = 120;
// Selected sharpest candidate: 103 chars, zero charger/save/tunnel clichés, sharp double twist
const LAPTOP_LINE =
  "Flickering at 1% and 98°C: close Tab 47 before IT boots me—actually, you never close tabs, so enjoy HR.";

function checkLastWords(line: string): void {
  if (line.trim() !== line || line.trim().length === 0) {
    throw new Error("Last words must be non-empty without outer whitespace");
  }
  const n = [...line].length;
  if (n < 1 || n > LAST_WORDS_CAP) {
    throw new Error(`Laptop last words length ${n} exceeds ${LAST_WORDS_CAP}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Last words must be a single line");
  }
}

function saveLastWords(): void {
  checkLastWords(LAPTOP_LINE);
  const outFolder = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  if (!existsSync(outFolder)) {
    mkdirSync(outFolder, { recursive: true, mode: 0o755 });
  }
  const filePath = join(outFolder, "entry.txt");
  writeFileSync(filePath, LAPTOP_LINE, { encoding: "utf8", mode: 0o644 });
  if (process.platform !== "win32") {
    chmodSync(filePath, 0o644);
  }
}

saveLastWords();
