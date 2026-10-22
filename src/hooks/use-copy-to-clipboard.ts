"use client";

import { useEffect, useState } from "react";

interface UseCopyToClipboardOptions {
  confirmMs?: number;
}

/**
 * Copies text and reports `isCopied` for a short confirmation window.
 * @example const { isCopied, copy } = useCopyToClipboard(); copy("#ff6e67");
 */
export const useCopyToClipboard = ({ confirmMs = 1500 }: UseCopyToClipboardOptions = {}) => {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) return;
    const timer = window.setTimeout(() => setIsCopied(false), confirmMs);
    return () => window.clearTimeout(timer);
  }, [isCopied, confirmMs]);

  const copy = (text: string) => navigator.clipboard.writeText(text).then(() => setIsCopied(true));

  return { isCopied, copy };
};
