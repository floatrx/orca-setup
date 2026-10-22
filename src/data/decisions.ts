export interface Decision {
  option: string;
  verdict: "chosen" | "rejected";
  reason: string;
}

/** How the Next prefill got its shape — every approach that was tried or ruled out. */
export const DECISIONS: Decision[] = [
  {
    option: "Type into the terminal with orca terminal send",
    verdict: "chosen",
    reason: "Works for terminal panes, where the hook knows its pane handle. Native chat has no handle.",
  },
  {
    option: "Copy to the clipboard, paste with ⌘V",
    verdict: "rejected",
    reason: "One clipboard for many parallel sessions: every finishing session overwrites the others.",
  },
  {
    option: "An Orca plugin",
    verdict: "rejected",
    reason: "Plugins get workspace, terminal, notifications, storage, events — no chat composer, no shell.",
  },
  {
    option: "Auto-fill the composer when its tab opens",
    verdict: "rejected",
    reason: "Worked, but text appeared uninvited — you had to delete it to write something else.",
  },
  {
    option: "Per-session queue + → in the empty composer (Hammerspoon)",
    verdict: "chosen",
    reason: "Explicit, never touches a draft, each session keeps its own prompts, → is free in an empty field.",
  },
];

export interface Quirk {
  finding: string;
  consequence: string;
}

/** Facts measured on Orca's composer while building it. */
export const COMPOSER_QUIRKS: Quirk[] = [
  {
    finding: "Electron builds no accessibility tree until asked",
    consequence: "The script sets AXManualAccessibility on Orca when it activates.",
  },
  {
    finding: "An empty composer reports its placeholder (plus a newline) as its value",
    consequence: "“Empty” means: blank, or equal to the trimmed placeholder.",
  },
  {
    finding: "A new value lands ~50 ms later, with the caret at position 0",
    consequence: "The caret is moved to the end 120 ms after the write.",
  },
  {
    finding: "An unreferenced hs.timer can be garbage-collected before it fires",
    consequence: "The caret timer is held in a variable.",
  },
];
