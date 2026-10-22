import { Fragment } from "react";
import { cn } from "@/lib/cn";

interface FlowStep {
  label: string;
  detail: string;
  accent: string;
}

const FLOW_STEPS: FlowStep[] = [
  { label: "Reply ends", detail: "1–3 lines of Next: `…`", accent: "text-ansi-yellow" },
  { label: "Stop hook", detail: "next-prefill.sh reads the trailing run", accent: "text-ansi-magenta" },
  { label: "Queue", detail: "next-pending/<session-id>", accent: "text-ansi-cyan" },
  { label: "→ key", detail: "Hammerspoon eventtap, empty composer only", accent: "text-ansi-blue" },
  { label: "Composer", detail: "AXValue + caret at the end", accent: "text-ansi-green" },
];

/** The Next prefill pipeline, left to right; stacks vertically in narrow containers. */
export const FlowDiagram = () => (
  <ol className="grid gap-2 @3xl:grid-cols-[repeat(9,auto)] @3xl:items-stretch">
    {FLOW_STEPS.map((step, index) => (
      <Fragment key={step.label}>
        {!!index && (
          <li aria-hidden className="self-center justify-self-center font-mono text-ink-faint">
            <span className="@3xl:hidden">↓</span>
            <span className="hidden @3xl:inline">→</span>
          </li>
        )}
        <li className="rounded-lg border border-line bg-panel px-3 py-2.5">
          <p className={cn("font-mono text-[12px]", step.accent)}>{step.label}</p>
          <p className="mt-1 text-[12px] leading-snug text-ink-muted">{step.detail}</p>
        </li>
      </Fragment>
    ))}
  </ol>
);
