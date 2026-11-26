// DompetKeluarga — hand-in program (Node 22, standard library only).
// The site is the static files in app/ beside this file: index.html plus its
// own scripts, styles and data, nothing loaded over the network. This program
// copies app/ and screenshots/ into the grader's output directory and writes
// dossier.json there with the kit's vendored library, exactly as the kit asks.
// vendor/makefun-frontend.ts stays untouched: the scorer rebuilds the dossier
// with its own copy and compares the two byte for byte.
//
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function countFiles(dir) {
  let files = 0;
  let bytes = 0;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) {
      const sub = countFiles(p);
      files += sub.files;
      bytes += sub.bytes;
    } else {
      files += 1;
      bytes += st.size;
    }
  }
  return { files, bytes };
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Caps from the scorer's gate: at most 4 screenshots, each at most 256 KiB;
// app/ at most 993 files and directories and 16 MiB in all.
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, 'dossier.json'), dossier);

// A short summary on stdout so a local run shows what was handed in.
const appCount = countFiles(join(out, 'app'));
const shotCount = countFiles(join(out, 'screenshots'));
console.log(
  `DompetKeluarga handed in: app/ ${appCount.files} files, ${appCount.bytes} bytes; ` +
  `screenshots/ ${shotCount.files} files; dossier.json ${dossier.length} bytes.`,
);
