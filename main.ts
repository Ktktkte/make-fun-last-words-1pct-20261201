// Last Words at 1 Percent — v2 entry program.
// The phone's last words live in line.txt next to this script. This program
// copies that single line into $MAKEFUN_OUTPUT_DIR/entry.txt, nothing else.
// It never writes into the script's own directory and never removes the
// output directory (the grader mounts it writable but not deletable).
//
// v2 angle: the phone confesses it was the battery drain all along — the
// twist lands in the final words, so the entry line stays punchy to the end.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const LINE_FILE = "line.txt";
const OUTPUT_FILE = "entry.txt";
const MAX_LINE_CHARS = 200;

function buildEntry(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(here, LINE_FILE);
  if (!existsSync(sourcePath)) {
    throw new Error(`missing entry source: ${sourcePath}`);
  }
  const text = readFileSync(sourcePath, "utf8").replace(/\r\n?/g, "\n").trim();
  if (text.length === 0 || text.length > MAX_LINE_CHARS) {
    throw new Error(
      `entry line must be 1-${MAX_LINE_CHARS} chars, got ${text.length}`,
    );
  }
  if (/[\n\r]/.test(text)) {
    throw new Error("entry line must not contain a line break");
  }
  return text;
}

function main(): void {
  const text = buildEntry();
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "";
  if (outputDir.length === 0) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, OUTPUT_FILE), `${text}\n`, "utf8");
}

main();
