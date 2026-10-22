import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export type CalloutTone = "info" | "warning" | "success";

const TONE_CLASSES: Record<CalloutTone, string> = {
  info: "border-ansi-blue/40 bg-ansi-blue/5 [&_strong]:text-ansi-blue",
  warning: "border-ansi-yellow/40 bg-ansi-yellow/5 [&_strong]:text-ansi-yellow",
  success: "border-ansi-green/40 bg-ansi-green/5 [&_strong]:text-ansi-green",
};

interface Props extends ComponentProps<"div"> {
  tone?: CalloutTone;
}

/** Highlighted note; the first <strong> takes the tone color. */
export const Callout = ({ tone = "info", className, ...props }: Props) => (
  <div
    className={cn("rounded-lg border px-4 py-3 text-[13px] leading-relaxed text-ink-muted", TONE_CLASSES[tone], className)}
    {...props}
  />
);
