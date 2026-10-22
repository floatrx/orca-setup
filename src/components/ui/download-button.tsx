"use client";

import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { toolbarButtonClass } from "./toolbar-button.class";

interface Props extends Omit<ComponentProps<"button">, "onClick"> {
  content: string;
  fileName: string;
  mimeType?: string;
}

/** Saves `content` as a local file named `fileName`. */
export const DownloadButton = ({ content, fileName, mimeType = "text/plain", className, ...props }: Props) => {
  const handleClick = () => {
    const url = URL.createObjectURL(new Blob([content], { type: mimeType }));
    const link = Object.assign(document.createElement("a"), { href: url, download: fileName });
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <button type="button" onClick={handleClick} className={cn(toolbarButtonClass, className)} {...props}>
      Download
    </button>
  );
};
