// Lantern Lane hand-in: copy game/ and screenshots/ to the output
// directory and write dossier.json with the kit library. Node 22,
// standard library only, no network, deterministic output.
import { copyFileSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function listFiles(root: string): string[] {
  const found: string[] = [];
  const walk = (dir: string): void => {
    const entries = readdirSync(dir, { withFileTypes: true })
      .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
    for (const entry of entries) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.isFile()) found.push(path);
    }
  };
  walk(root);
  return found;
}

function copyTree(name: string): void {
  const sourceRoot = join(repoRoot, name);
  for (const source of listFiles(sourceRoot)) {
    const target = join(outputDir, name, relative(sourceRoot, source));
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(source, target);
  }
}

// The output directory itself is never removed or recreated; only the
// game/ and screenshots/ trees and dossier.json are written inside it.
mkdirSync(outputDir, { recursive: true });
copyTree("game");
copyTree("screenshots");

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outputDir, "dossier.json"), dossier);

const gameBytes = listFiles(join(outputDir, "game"))
  .reduce((sum, path) => sum + statSync(path).size, 0);
console.log(`Lantern Lane: game ${gameBytes} bytes, dossier ${dossier.length} bytes`);
