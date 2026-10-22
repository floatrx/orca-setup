/* Fails when public/files/ drifted from the live files in $HOME. Skips files the machine lacks. */
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { CONTENT_SOURCES, FILES_DIR } from "./content-sources.mjs";

const filesDir = fileURLToPath(FILES_DIR);
let drifted = 0;

for (const { source, target } of CONTENT_SOURCES) {
  const live = join(homedir(), source);
  if (!existsSync(live)) {
    console.log(`skip  ~/${source} (not on this machine)`);
    continue;
  }
  const isSame = readFileSync(live, "utf8") === readFileSync(join(filesDir, target), "utf8");
  console.log(`${isSame ? "ok   " : "DRIFT"} public/files/${target}`);
  if (!isSame) drifted += 1;
}

if (drifted) {
  console.error(`\n${drifted} file(s) drifted — run \`pnpm sync-content\`.`);
  process.exit(1);
}
