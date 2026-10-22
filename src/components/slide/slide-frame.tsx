import type { ReactNode } from "react";
import { RevealItem } from "@/components/motion/reveal-item";
import { cn } from "@/lib/cn";

interface Props {
  index: number;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/** Common slide layout: numbered eyebrow, title, lead paragraph, body — revealed in that order. */
export const SlideFrame = ({ index, eyebrow, title, lead, children, className }: Props) => (
  <div className={cn("@container mx-auto w-full max-w-6xl px-5 py-12 md:px-10 md:py-14", className)}>
    <RevealItem>
      <p className="font-mono text-xs text-ink-faint">
        <span className="text-ansi-green">{String(index).padStart(2, "0")}</span> / {eyebrow}
      </p>
    </RevealItem>
    <RevealItem>
      <h2 className="mt-3 max-w-4xl font-mono text-2xl font-semibold tracking-tight text-ink md:text-[34px] md:leading-tight">
        {title}
      </h2>
    </RevealItem>
    {lead && (
      <RevealItem>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-muted">{lead}</p>
      </RevealItem>
    )}
    {children && <RevealItem className="mt-8">{children}</RevealItem>}
  </div>
);
