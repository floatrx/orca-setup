import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Link that opens outside the deck. */
export const ExternalLink = ({ className, children, ...props }: ComponentProps<"a">) => (
  <a
    target="_blank"
    rel="noreferrer"
    className={cn("text-ansi-cyan underline decoration-ansi-cyan/30 underline-offset-4 hover:decoration-ansi-cyan", className)}
    {...props}
  >
    {children}
    <span aria-hidden> ↗</span>
  </a>
);
