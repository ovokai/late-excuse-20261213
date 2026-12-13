// One Line: The Funniest Excuse for Being Late (make.fun)
// Writes a single deadpan excuse to entry.txt in the output directory.
import { mkdirSync, writeFileSync, chmodSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Revised: generic traffic/alarm loses to specific and absurd, delivered
// deadpan with the punchline at the end.
const line =
  "Sorry I'm late — I got stuck behind a man teaching his parrot to drive, and honestly, the parrot was doing great.";

function outputDir(): string {
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  if (existsSync("/output")) return "/output";
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "out");
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, line + "\n", "utf8");
chmodSync(file, 0o644);
console.log(line);
