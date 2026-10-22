import { ANSI_COLOR_NAMES, type TerminalTheme } from "@/data/theme";
import { SwatchButton } from "./swatch-button";

interface Props {
  theme: TerminalTheme;
}

const PALETTE_ROWS = ["normal", "bright"] as const;

/** The 16 ANSI colors, normal row over bright row; each chip copies its hex. */
export const PaletteSwatches = ({ theme }: Props) => (
  <div className="flex flex-col gap-3">
    {PALETTE_ROWS.map((row) => (
      <div key={row} className="flex flex-col gap-1.5">
        <p className="font-mono text-[10px] tracking-wide text-ink-faint uppercase">{row}</p>
        <div className="grid grid-cols-4 gap-2 @lg:grid-cols-8">
          {ANSI_COLOR_NAMES.map((color) => (
            <SwatchButton key={color} label={color} hex={theme[row][color]} />
          ))}
        </div>
      </div>
    ))}
  </div>
);
