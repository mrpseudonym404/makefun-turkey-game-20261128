// ROAST OR RUN! — entrypoint: assembles the entry directory and writes dossier.json.
//
// The grader runs `node /bot/main.ts` from an unrelated working directory, so
// every path here is resolved from this file's own folder, never from process.cwd().
// (Relative paths broke the first grading run: cpSync('game', ...) threw ENOENT.)
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");

mkdirSync(outDir, { recursive: true });

for (const name of ["game", "screenshots"]) {
  const src = join(here, name);
  if (!existsSync(src)) {
    throw new Error(`main.ts: ${name}/ is missing next to main.ts (looked in ${src})`);
  }
  cpSync(src, join(outDir, name), { recursive: true });
}

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});

writeFileSync(join(outDir, "dossier.json"), dossier);
console.log(`wrote ${join(outDir, "dossier.json")} ${dossier.length} bytes`);
