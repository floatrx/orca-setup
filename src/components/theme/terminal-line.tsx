import type { ReactNode } from "react";
import type { AnsiColorName, TerminalTheme } from "@/data/theme";

export interface TerminalSegment {
  text: string;
  color?: AnsiColorName;
  bright?: boolean;
}

interface Props {
  segments: TerminalSegment[];
  theme: TerminalTheme;
  children?: ReactNode;
}

const colorOf = (theme: TerminalTheme, { color, bright }: TerminalSegment) =>
  color ? (bright ? theme.bright : theme.normal)[color] : theme.foreground;

/** One terminal line, each segment in its ANSI color; `children` follow the text (e.g. a cursor). */
export const TerminalLine = ({ segments, theme, children }: Props) => (
  <div>
    {segments.map((segment, index) => (
      <span key={index} style={{ color: colorOf(theme, segment) }}>
        {segment.text}
      </span>
    ))}
    {children}
  </div>
);
