import { ORCA_LINKS } from "./orca-links";

export interface Reference {
  label: string;
  href: string;
  note: string;
}

export interface ReferenceGroup {
  title: string;
  links: Reference[];
}

export const REFERENCE_GROUPS: ReferenceGroup[] = [
  {
    title: "Orca",
    links: [
      { label: "Download", href: ORCA_LINKS.download, note: "macOS, Windows, Linux — or the Homebrew tap" },
      { label: "onorca.dev", href: ORCA_LINKS.site, note: "Official site" },
      { label: "stablyai/orca", href: ORCA_LINKS.source, note: "Source and releases" },
      { label: "Worktrees", href: "https://www.onorca.dev/docs/model/worktrees", note: "One workspace per task" },
      { label: "Supported agents", href: "https://www.onorca.dev/docs/agents/supported", note: "Claude Code, Codex and more" },
      { label: "Terminal", href: "https://www.onorca.dev/docs/terminal", note: "Panes, themes, TUI agents" },
      { label: "CLI", href: "https://www.onorca.dev/docs/cli/overview", note: "Terminals, browser, computer use from scripts" },
    ],
  },
  {
    title: "Claude Code",
    links: [
      { label: "Hooks reference", href: "https://docs.claude.com/en/docs/claude-code/hooks", note: "Stop hook input and lifecycle" },
      { label: "Memory (CLAUDE.md)", href: "https://docs.claude.com/en/docs/claude-code/memory", note: "Where the Next rule lives" },
    ],
  },
  {
    title: "Hammerspoon",
    links: [
      { label: "Getting started", href: "https://www.hammerspoon.org/go/", note: "Install and first config" },
      { label: "hs.eventtap", href: "https://www.hammerspoon.org/docs/hs.eventtap.html", note: "Catching →" },
      { label: "hs.axuielement", href: "https://www.hammerspoon.org/docs/hs.axuielement.html", note: "Reading and writing the composer" },
      { label: "hs.timer", href: "https://www.hammerspoon.org/docs/hs.timer.html", note: "Keep a reference, or it is collected" },
    ],
  },
  {
    title: "Themes & accessibility",
    links: [
      { label: "warpdotdev/themes", href: "https://github.com/warpdotdev/themes", note: "Source of the YAML theme format" },
      {
        label: "Electron accessibility",
        href: "https://www.electronjs.org/docs/latest/tutorial/accessibility",
        note: "AXManualAccessibility — why the tree is off by default",
      },
    ],
  },
];
