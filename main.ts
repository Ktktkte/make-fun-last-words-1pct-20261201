// Last Words at 1 Percent — entry program.
// Reads the phone's last words from line.txt (resolved relative to this
// script file, never the working directory) and writes them as a single
// line to $MAKEFUN_OUTPUT_DIR/entry.txt. Writes only into the output dir.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const MAX_CHARS = 200;

function loadLine(): string {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const raw = readFileSync(join(scriptDir, "line.txt"), "utf8");
  // Normalise line endings, then take the first non-empty line so a
  // trailing newline in the source file never leaks into the output.
  const firstLine = raw
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .find((part) => part.trim().length > 0);
  return (firstLine ?? "").trim();
}

function validateLine(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
}

function main(): void {
  const line = loadLine();
  validateLine(line);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
