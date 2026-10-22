import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Inline code span. */
export const InlineCode = ({ className, ...props }: ComponentProps<"code">) => (
  <code
    className={cn("rounded bg-panel-raised px-1.5 py-0.5 font-mono text-[0.9em] text-ansi-yellow", className)}
    {...props}
  />
);
