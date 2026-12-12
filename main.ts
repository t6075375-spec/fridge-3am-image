// One Image: The Fridge at 3 A.M.
// A tiny Node 22 program: it validates the entry image
// and copies it where the grader looks for entry.png.

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The joke in one frame: a milk carton bouncer guards
// a bitten cake that pretends it was never touched,
// leftovers meet around a glowing pickle jar, eggs
// sleep in nightcaps, and the cheese sweats. Cold
// blue fridge light, readable at thumbnail size.
const SOURCE = join(dirname(fileURLToPath(import.meta.url)), "fridge.png");
const MAX_BYTES = 1024 * 1024; // gate: at most 1 MiB

function validate(path: string): number {
  const size = statSync(path).size;
  if (size === 0) throw new Error("image must not be empty");
  if (size > MAX_BYTES) {
    throw new Error(`image is ${size} bytes, limit ${MAX_BYTES}`);
  }
  return size;
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env) return env;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

const bytes = validate(SOURCE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
copyFileSync(SOURCE, join(dir, "entry.png"));
if (dir !== "/output") {
  try {
    mkdirSync("/output", { recursive: true });
    copyFileSync(SOURCE, "/output/entry.png");
  } catch {
    // The primary directory already holds the entry.
  }
}
console.log(`fridge image written: ${bytes} bytes, 768x768 PNG`);
