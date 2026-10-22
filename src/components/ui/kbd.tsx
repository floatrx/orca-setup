import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Keyboard key cap. */
export const Kbd = ({ className, ...props }: ComponentProps<"kbd">) => (
  <kbd
    className={cn(
      "inline-flex min-w-5 items-center justify-center rounded border border-line-strong bg-panel-raised px-1 font-mono text-[11px] text-ink",
      className,
    )}
    {...props}
  />
);
