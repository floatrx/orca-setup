import type { ReactNode } from "react";

interface Props {
  number: number;
  title: string;
  description: ReactNode;
  children: ReactNode;
}

/** One numbered installation step: what to do, then the code for it. */
export const SetupStep = ({ number, title, description, children }: Props) => (
  <li className="grid min-w-0 gap-3 @4xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @4xl:gap-6">
    <div className="flex gap-3">
      <span className="grid size-7 shrink-0 place-items-center rounded-full border border-line-strong font-mono text-[12px] text-ansi-green">
        {number}
      </span>
      <div className="min-w-0">
        <h3 className="font-mono text-[14px] text-ink">{title}</h3>
        <div className="mt-1.5 text-[13px] leading-relaxed text-ink-muted">{description}</div>
      </div>
    </div>
    <div className="flex min-w-0 flex-col">{children}</div>
  </li>
);
