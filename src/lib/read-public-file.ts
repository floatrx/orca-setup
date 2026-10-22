import { readFileSync } from "node:fs";
import { join } from "node:path";

/** Reads a file served from public/files/ at build time, so slides and downloads share one copy. */
export const readPublicFile = (name: string) => readFileSync(join(process.cwd(), "public", "files", name), "utf8");
