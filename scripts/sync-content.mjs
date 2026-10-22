/* Copies the live Next-prefill files from $HOME into public/files/ so the slides show real source. */
import { copyFileSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { CONTENT_SOURCES, FILES_DIR } from "./content-sources.mjs";

const filesDir = fileURLToPath(FILES_DIR);
mkdirSync(filesDir, { recursive: true });

for (const { source, target } of CONTENT_SOURCES) {
  copyFileSync(join(homedir(), source), join(filesDir, target));
  console.log(`synced ~/${source} → public/files/${target}`);
}
