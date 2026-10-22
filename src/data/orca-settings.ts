export interface OrcaSetting {
  path: string;
  value: string;
  why: string;
}

/** Appearance settings, labelled as Orca's own Settings UI names them. */
export const APPEARANCE_SETTINGS: OrcaSetting[] = [
  { path: "Appearance → Theme", value: "Dark", why: "The whole app sits on black, like the terminal." },
  {
    path: "Appearance → Left Sidebar Appearance",
    value: "Match terminal",
    why: "The sidebar takes the terminal background, so there is no grey frame around the work.",
  },
  {
    path: "Terminal → Dark Theme",
    value: "iTerm2 Default",
    why: "Imported with “Import from YAML”. Pure black, the classic 16 ANSI colors.",
  },
  {
    path: "Chat → Appearance → Match terminal interface",
    value: "On",
    why: "The chat uses the terminal's font and colors and follows later theme changes.",
  },
  { path: "Chat → Appearance → Width", value: "Wide", why: "Long code lines and tables fit without wrapping." },
];

/** Native chat behaviour. */
export const CHAT_SETTINGS: OrcaSetting[] = [
  {
    path: "Chat → Queue follow-ups",
    value: "On",
    why: "Type the next message while the agent still works; it is sent when the turn ends.",
  },
  {
    path: "Chat → Inline visuals",
    value: "On",
    why: "Agents can draw charts, diagrams and tables as HTML right in the reply.",
  },
  {
    path: "Chat → Permissions for new chats",
    value: "Full access",
    why: "No approval prompts. Fast, and risky — see the note below.",
  },
  { path: "Default agent", value: "Claude Code", why: "New chats and terminals start Claude Code." },
];
