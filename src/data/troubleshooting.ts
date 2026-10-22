export interface DiagnoseReason {
  reason: string;
  meaning: string;
  fix: string;
}

/** Every value `nextAcceptDiagnose()` can return, in the order the checks run. */
export const DIAGNOSE_REASONS: DiagnoseReason[] = [
  {
    reason: "queue-empty",
    meaning: "No session has a queued prompt.",
    fix: "The last reply had no trailing Next: lines, or the hook is not registered under hooks.Stop.",
  },
  {
    reason: "no-composer",
    meaning: "Focus is not in Orca's chat composer, or Orca's accessibility tree is off.",
    fix: "Click into the composer. The script asks Orca for its tree on the first miss — press → again.",
  },
  {
    reason: "composer-not-empty",
    meaning: "The composer already holds text.",
    fix: "By design: → never overwrites a draft. Clear the field first.",
  },
  {
    reason: "no-active-session",
    meaning: "Orca's active tab is not a chat session.",
    fix: "Terminal panes get the prompt typed in by the hook instead.",
  },
  {
    reason: "nothing-queued-for <id>",
    meaning: "Other sessions have prompts, this one does not.",
    fix: "Wait for this session's reply to finish.",
  },
  {
    reason: "set-failed",
    meaning: "macOS refused to write into the composer.",
    fix: "Re-enable Hammerspoon under Privacy & Security → Accessibility.",
  },
];

/** Reasons a repeated → does not cycle (it then falls back to a normal caret move or a fresh insert). */
export const CYCLE_REASONS: DiagnoseReason[] = [
  { reason: "no-variants", meaning: "The reply had a single Next line.", fix: "Nothing to cycle." },
  { reason: "composer-edited", meaning: "You typed after inserting.", fix: "By design — → moves the caret again." },
  { reason: "caret-not-at-end", meaning: "The caret was moved off the end.", fix: "Press End, then →." },
  { reason: "other-session", meaning: "You switched tabs since inserting.", fix: "Insert again in this tab." },
];

export interface KnownLimit {
  title: string;
  detail: string;
}

export const KNOWN_LIMITS: KnownLimit[] = [
  {
    title: "English UI only",
    detail: "The composer is found by its placeholder “Ask anything…”. Another Orca UI language needs a new hint string.",
  },
  {
    title: "One composer at a time",
    detail: "With two chats side by side, only the focused composer is touched; the active session comes from Orca's state.",
  },
  {
    title: "Tab-switch race",
    detail: "Orca persists the active tab a moment after a switch; pressing → within that moment can read the previous session.",
  },
  {
    title: "Prompts expire",
    detail: "Queued prompts older than a day are deleted when the next one is queued.",
  },
];
