/* Fails when published sources mention an employer, a work address or an absolute home path. */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SCANNED = ["src", "public", "README.md"];
const BANNED = [
  { label: "employer name", pattern: /mgear|bserved/i },
  { label: "work address", pattern: /@mgear\.ai/i },
  { label: "absolute home path", pattern: /\/Users\/[A-Za-z0-9._-]+/ },
];

const listFiles = (path) =>
  statSync(path).isDirectory() ? readdirSync(path).flatMap((name) => listFiles(join(path, name))) : [path];

const hits = SCANNED.flatMap((entry) => listFiles(join(ROOT, entry))).flatMap((file) => {
  const lines = readFileSync(file, "utf8").split("\n");
  return lines.flatMap((line, index) =>
    BANNED.filter(({ pattern }) => pattern.test(line)).map(
      ({ label }) => `${relative(ROOT, file)}:${index + 1}  ${label}: ${line.trim().slice(0, 120)}`,
    ),
  );
});

if (hits.length) {
  console.error(hits.join("\n"));
  process.exit(1);
}
console.log("privacy: clean");
