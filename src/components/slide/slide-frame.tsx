import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface Props {
  index: number;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/** Common slide layout: numbered eyebrow, title, lead paragraph, body. */
export const SlideFrame = ({ index, eyebrow, title, lead, children, className }: Props) => (
  <div className={cn("@container mx-auto w-full max-w-6xl px-5 py-12 md:px-10 md:py-14", className)}>
    <p className="font-mono text-xs text-ink-faint">
      <span className="text-ansi-green">{String(index).padStart(2, "0")}</span> / {eyebrow}
    </p>
    <h2 className="mt-3 max-w-4xl font-mono text-2xl font-semibold tracking-tight text-ink md:text-[34px] md:leading-tight">
      {title}
    </h2>
    {lead && <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-muted">{lead}</p>}
    {children && <div className="mt-8">{children}</div>}
  </div>
);
