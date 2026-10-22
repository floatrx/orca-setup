/**
 * Live files the slides show, mapped to their copies under public/files/.
 * `source` is relative to the home directory of the machine that runs the sync.
 */
export const CONTENT_SOURCES = [
  { source: ".claude/hooks/next-prefill.sh", target: "next-prefill.sh" },
  { source: ".hammerspoon/init.lua", target: "init.lua" },
];

export const FILES_DIR = new URL("../public/files/", import.meta.url);
