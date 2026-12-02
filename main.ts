import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
const source = fileURLToPath(new URL('.', import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
if (output === resolve(source)) throw new Error('Output must be a separate directory.');
mkdirSync(output, { recursive: true });
for (const folder of ['game', 'screenshots']) {
  rmSync(join(output, folder), { recursive: true, force: true });
  cpSync(join(source, folder), join(output, folder), { recursive: true });
}
const dossierPath = join(output, 'dossier.json');
rmSync(dossierPath, { force: true });
const images = readdirSync(join(output, 'screenshots')).filter(name => !name.startsWith('.'));
if (images.length) {
  writeFileSync(dossierPath, buildDossier(output, {
    text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993, game_max_bytes: 50331648, game_path_max_bytes: 1000,
  }));
  console.log('Garden and screenshots copied; dossier.json generated.');
} else {
  console.log('Garden copied. Dossier pending: capture screenshots, then run main.ts again.');
}
