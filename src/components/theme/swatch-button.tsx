"use client";

import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { cn } from "@/lib/cn";

interface Props {
  label: string;
  hex: string;
}

/** A color chip that copies its hex value on click. */
export const SwatchButton = ({ label, hex }: Props) => {
  const { isCopied, copy } = useCopyToClipboard({ confirmMs: 1200 });

  return (
    <button
      type="button"
      onClick={() => copy(hex)}
      title={`Copy ${label} ${hex}`}
      className="flex min-w-0 flex-col overflow-hidden rounded-md border border-line text-left transition-colors hover:border-ink-faint"
    >
      <span className="h-10 w-full border-b border-line" style={{ background: hex }} />
      <span className="flex flex-col px-1.5 py-1.5 font-mono">
        <span className="truncate text-[10px] text-ink-faint">{label}</span>
        <span className={cn("text-[11px] text-ink-muted", isCopied && "text-ansi-green")}>
          {isCopied ? "copied" : hex}
        </span>
      </span>
    </button>
  );
};
