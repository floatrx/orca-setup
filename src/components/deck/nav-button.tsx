import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Previous / next slide button. */
export const NavButton = ({ className, ...props }: ComponentProps<"button">) => (
  <button
    type="button"
    className={cn(
      "h-11 min-w-11 rounded-md border border-line-strong px-3 font-mono text-xs text-ink transition-colors hover:border-ink-faint hover:bg-panel-raised disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent md:h-9",
      className,
    )}
    {...props}
  />
);
