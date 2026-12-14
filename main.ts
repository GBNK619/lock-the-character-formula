import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const LINES: string[] = [
  "LOCK THE CHARACTER, LOCK THE LOOK",
  "1) SHEET FIRST: an original character sheet: front/side/3-4 views, 6 expressions, outfit, palette. Freeze anchors: face, hair silhouette+color, wardrobe, proportions, key prop.",
  '2) SHOT PROMPT: "[anchors verbatim: name, face, hair, outfit, prop] + [action] + [shot, lens, camera] + [lighting] + [style verbatim]. Negative: different face, new outfit, extra fingers, morphing, text."',
  "3) CONTINUITY: same seed + sheet as reference image each generation; LoRA/adapter if supported. Wardrobe/prop/background locked; change only action+camera. Start each clip on the previous last frame.",
  "4) VOICE: one profile (age, pitch, pace, accent), one TTS model; dialogue timed to mouth, lip-sync per line; music ducked under dialogue; SFX on visible actions only.",
  "5) QC: upscale 2x, interpolate 24fps, fix flicker/warped hands, check anchors/frame; H.264, -14 LUFS. Fix: face drifts, raise reference weight; outfit changes, restate wardrobe; voice shifts, reuse profile+seed.",
];

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  const here = path.dirname(fileURLToPath(import.meta.url));
  return path.join(here, "output");
}

function main(): void {
  const text = LINES.join("\n");
  // Validation: the entry must stay within the one-liner size limit.
  if (text.length > 1000) {
    throw new Error(`entry too long: ${text.length} chars (max 1000)`);
  }
  const outDir = resolveOutputDir();
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), `${text}\n`, "utf8");
}

main();
// validation: entry text length guard verified against the 1000-char gate
