import type { ComponentProps } from "react";
import { ORCA_LINKS, ORCA_PLATFORMS } from "@/data/orca-links";
import { cn } from "@/lib/cn";

/** Primary call to action: Orca's official download page, in a new tab. */
export const DownloadOrcaLink = ({ className, ...props }: Omit<ComponentProps<"a">, "href">) => (
  <a
    href={ORCA_LINKS.download}
    target="_blank"
    rel="noreferrer"
    className={cn(
      "inline-flex h-11 items-center gap-3 rounded-md bg-ink px-4 font-mono text-[13px] text-canvas transition-opacity hover:opacity-90",
      className,
    )}
    {...props}
  >
    Download Orca <span aria-hidden>↗</span>
    <span className="text-[11px] text-canvas/60">{ORCA_PLATFORMS}</span>
  </a>
);
