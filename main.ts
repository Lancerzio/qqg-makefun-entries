// Vowel Vault's hand-in: the game itself is the static files under game/, and this
// program puts them, the screenshots and the dossier the judge reads into the output
// directory. Run it outside the grader with MAKEFUN_OUTPUT_DIR set:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DossierError, buildDossier } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

// The scorer's caps: text_max_bytes shapes the dossier; the rest refuse an entry the
// scorer would refuse, so a local run fails here rather than at intake.
const CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/** Lay the app and its pictures out where the dossier house reads them. */
function stage(): void {
  mkdirSync(out, { recursive: true });
  cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
  const shots = join(here, 'screenshots');
  if (existsSync(shots)) cpSync(shots, join(out, 'screenshots'), { recursive: true });
}

/** Write dossier.json from what stage() laid out, and say plainly when it refuses. */
function handIn(): void {
  try {
    const dossier = buildDossier(out, CAPS);
    writeFileSync(join(out, 'dossier.json'), dossier);
    const kb = Math.round(Buffer.byteLength(dossier) / 1024);
    console.log(`Vowel Vault: dossier.json written (${kb} KB) into ${out}`);
  } catch (err) {
    if (!(err instanceof DossierError)) throw err;
    console.error(`Vowel Vault: no dossier.json written — ${err.message}`);
    process.exitCode = 1;
  }
}

stage();
handIn();