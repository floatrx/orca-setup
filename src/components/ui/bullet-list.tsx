import type { ReactNode } from "react";

interface Props {
  items: ReactNode[];
}

/** Terminal-style bullet list. */
export const BulletList = ({ items }: Props) => (
  <ul className="flex flex-col gap-3 text-[13px] leading-relaxed text-ink-muted">
    {items.map((item, index) => (
      <li key={index} className="flex gap-3">
        <span className="font-mono text-ansi-green">›</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);
