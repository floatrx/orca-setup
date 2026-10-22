import { ANSI_COLOR_NAMES, type AnsiPalette, type TerminalTheme } from "./theme";

const paletteLines = (palette: AnsiPalette) => ANSI_COLOR_NAMES.map((color) => `    ${color}: '${palette[color]}'`);

/**
 * Serialises a theme in Warp's YAML theme format — the format Orca's "Import from YAML" reads.
 * @example toWarpYaml(ITERM2_DEFAULT).startsWith("name: iTerm2 Default") // true
 */
export const toWarpYaml = (theme: TerminalTheme) =>
  [
    `name: ${theme.name}`,
    `accent: '${theme.cursor}'`,
    `cursor: '${theme.cursor}'`,
    `background: '${theme.background}'`,
    `foreground: '${theme.foreground}'`,
    `details: ${theme.details}`,
    "terminal_colors:",
    "  normal:",
    ...paletteLines(theme.normal),
    "  bright:",
    ...paletteLines(theme.bright),
    "",
  ].join("\n");
