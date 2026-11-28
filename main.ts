// Raharja Household Budget — hand-in program (Node 22, stdlib only).
//
// What it does, in order: copy this repo's app/ and screenshots/ into the
// output directory, then ask the vendored make.fun library to summarise them
// as dossier.json, the file the judge reads. The library is the kit's copy
// and is left untouched, so the scorer can rebuild the same dossier itself.
//
// Run it locally the same way the grader does, with a scratch directory:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// A non-zero exit means the dossier was refused; the message says which cap
// broke (too many screenshots, app/ too big, a missing index.html, ...).

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from "./vendor/makefun-frontend.ts";

// The repo root is the folder this file lives in; the grader swaps /output
// in for MAKEFUN_OUTPUT_DIR when it runs outside its container.
const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Caps the gate enforces on the handed-in bundle: the dossier text is
// capped at 160 KiB, at most 4 screenshots of 256 KiB each, app/ at most
// 993 entries and 16 MiB. Our site is far under all of them on purpose.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function handIn(): void {
  mkdirSync(outDir, { recursive: true });
  cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });
  mkdirSync(join(outDir, "screenshots"), { recursive: true });
  if (existsSync(join(repoRoot, "screenshots"))) {
    cpSync(join(repoRoot, "screenshots"), join(outDir, "screenshots"), {
      recursive: true,
    });
  }
  writeFileSync(join(outDir, "dossier.json"), buildDossier(outDir, caps));
}

try {
  handIn();
  console.log("hand-in written to " + outDir);
} catch (err) {
  if (err instanceof DossierError) {
    console.error("main.ts: dossier refused — " + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
