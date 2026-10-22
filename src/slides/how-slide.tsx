import { FlowDiagram } from "@/components/flow/flow-diagram";
import { SlideFrame } from "@/components/slide/slide-frame";
import { TitledPanel } from "@/components/ui/titled-panel";
import { COMPOSER_QUIRKS, DECISIONS } from "@/data/decisions";
import { cn } from "@/lib/cn";
import type { SlideProps } from "./slide.types";

/** Pipeline, decision log and the composer facts measured along the way. */
export const HowSlide = ({ index }: SlideProps) => (
  <SlideFrame
    index={index}
    eyebrow="how it works"
    title="A queue per session, a key handler per Mac"
    lead="Claude Code's Stop hook queues the prompts; Hammerspoon watches → and writes into Orca's composer through macOS accessibility. Orca itself is untouched."
  >
    <FlowDiagram />
    <div className="mt-6 grid gap-6 @4xl:grid-cols-2">
      <TitledPanel title="Decision log">
        {DECISIONS.map((decision) => (
          <li key={decision.option} className="flex gap-3 px-4 py-3">
            <span
              className={cn("font-mono text-[13px]", decision.verdict === "chosen" ? "text-ansi-green" : "text-ansi-red")}
            >
              {decision.verdict === "chosen" ? "✓" : "✗"}
            </span>
            <div>
              <p className="text-[13px] text-ink">{decision.option}</p>
              <p className="mt-0.5 text-[12px] leading-relaxed text-ink-muted">{decision.reason}</p>
            </div>
          </li>
        ))}
      </TitledPanel>
      <TitledPanel title="Measured on Orca's composer">
        {COMPOSER_QUIRKS.map((quirk) => (
          <li key={quirk.finding} className="px-4 py-3">
            <p className="text-[13px] text-ink">{quirk.finding}</p>
            <p className="mt-0.5 text-[12px] leading-relaxed text-ansi-cyan">→ {quirk.consequence}</p>
          </li>
        ))}
      </TitledPanel>
    </div>
  </SlideFrame>
);
