"use client";

import type { ComponentProps } from "react";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { cn } from "@/lib/cn";
import { toolbarButtonClass } from "./toolbar-button.class";

interface Props extends Omit<ComponentProps<"button">, "onClick"> {
  text: string;
  label?: string;
}

/** Copies `text` to the clipboard and confirms for a moment. */
export const CopyButton = ({ text, label = "Copy", className, ...props }: Props) => {
  const { isCopied, copy } = useCopyToClipboard();

  return (
    <button
      type="button"
      onClick={() => copy(text)}
      className={cn(toolbarButtonClass, isCopied && "border-ansi-green/60 text-ansi-green", className)}
      {...props}
    >
      {isCopied ? "Copied ✓" : label}
    </button>
  );
};
