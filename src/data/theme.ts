export const ANSI_COLOR_NAMES = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"] as const;

export type AnsiColorName = (typeof ANSI_COLOR_NAMES)[number];

export type AnsiPalette = Record<AnsiColorName, string>;

export interface TerminalTheme {
  name: string;
  fileName: string;
  background: string;
  foreground: string;
  cursor: string;
  details: "darker" | "lighter";
  normal: AnsiPalette;
  bright: AnsiPalette;
}

/** The terminal theme used in Orca — Warp's "iTerm2 Default", imported as YAML. */
export const ITERM2_DEFAULT: TerminalTheme = {
  name: "iTerm2 Default",
  fileName: "iterm2-default.yaml",
  background: "#000000",
  foreground: "#ffffff",
  cursor: "#e5e5e5",
  details: "darker",
  normal: {
    black: "#000000",
    red: "#c91b00",
    green: "#00c200",
    yellow: "#c7c400",
    blue: "#2225c4",
    magenta: "#ca30c7",
    cyan: "#00c5c7",
    white: "#ffffff",
  },
  bright: {
    black: "#686868",
    red: "#ff6e67",
    green: "#5ffa68",
    yellow: "#fffc67",
    blue: "#6871ff",
    magenta: "#ff77ff",
    cyan: "#60fdff",
    white: "#ffffff",
  },
};
