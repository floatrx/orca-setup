import type { TerminalTheme } from "@/data/theme";
import { TerminalLine, type TerminalSegment } from "./terminal-line";

const prompt = (command: string): TerminalSegment[] => [
  { text: "~/code/orca-setup", color: "cyan", bright: true },
  { text: " main", color: "magenta", bright: true },
  { text: " ❯ ", color: "green", bright: true },
  { text: command },
];

const PREVIEW_LINES: TerminalSegment[][] = [
  prompt("git status --short"),
  [{ text: " M ", color: "red", bright: true }, { text: "src/data/theme.ts" }],
  [{ text: "?? ", color: "green" }, { text: "public/files/init.lua" }],
  prompt("ls"),
  [
    { text: "public/  ", color: "blue", bright: true },
    { text: "scripts/  ", color: "blue", bright: true },
    { text: "build.sh*  ", color: "green", bright: true },
    { text: "logo.png  ", color: "magenta" },
    { text: "docs@", color: "cyan" },
  ],
  prompt("claude"),
  [{ text: "✻ ", color: "yellow", bright: true }, { text: "Welcome to Claude Code" }],
  [
    { text: "Next: ", color: "black", bright: true },
    { text: "`commit the theme change`", color: "yellow" },
  ],
];

interface Props {
  theme: TerminalTheme;
}

/** A fake terminal window painted only with the theme's own colors. */
export const TerminalPreview = ({ theme }: Props) => (
  <figure
    aria-label={`${theme.name} terminal preview`}
    className="overflow-hidden rounded-lg border border-line-strong"
    style={{ background: theme.background, color: theme.foreground }}
  >
    <figcaption className="flex items-center gap-1.5 border-b border-line px-3 py-2">
      {(["red", "yellow", "green"] as const).map((color) => (
        <span key={color} className="size-2.5 rounded-full" style={{ background: theme.bright[color] }} />
      ))}
      <span className="ml-2 font-mono text-[11px] text-ink-faint">{theme.name} — zsh</span>
    </figcaption>
    <pre className="overflow-x-auto px-4 py-3 font-mono text-[12.5px] leading-relaxed">
      {PREVIEW_LINES.map((segments, index) => (
        <TerminalLine key={index} segments={segments} theme={theme} />
      ))}
      <TerminalLine segments={prompt("")} theme={theme}>
        <span
          className="inline-block h-[1.1em] w-[0.6em] translate-y-[0.15em] animate-blink"
          style={{ background: theme.cursor }}
        />
      </TerminalLine>
    </pre>
  </figure>
);
