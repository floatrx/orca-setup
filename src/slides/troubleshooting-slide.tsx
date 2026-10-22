import { SlideFrame } from "@/components/slide/slide-frame";
import { ReasonRow } from "@/components/troubleshooting/reason-row";
import { InlineCode } from "@/components/ui/inline-code";
import { TitledPanel } from "@/components/ui/titled-panel";
import { CYCLE_REASONS, DIAGNOSE_REASONS, KNOWN_LIMITS } from "@/data/troubleshooting";
import type { SlideProps } from "./slide.types";

const REASON_GROUPS = [
  { title: "Insert — first →", reasons: DIAGNOSE_REASONS },
  { title: "Cycle — repeated →", reasons: CYCLE_REASONS },
];

/** What nextAcceptDiagnose() answers, and the known limits. */
export const TroubleshootingSlide = ({ index }: SlideProps) => (
  <SlideFrame
    index={index}
    eyebrow="troubleshooting"
    title="When → does nothing"
    lead={
      <>
        Run <InlineCode>hs -c &apos;return nextAcceptDiagnose()&apos;</InlineCode> with the composer focused — it
        names the first check that failed.
      </>
    }
  >
    <div className="grid gap-6 @5xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div className="flex flex-col gap-6">
        {REASON_GROUPS.map((group) => (
          <TitledPanel key={group.title} title={group.title}>
            {group.reasons.map((reason) => (
              <ReasonRow key={reason.reason} reason={reason} />
            ))}
          </TitledPanel>
        ))}
      </div>
      <TitledPanel title="Known limits">
        {KNOWN_LIMITS.map((limit) => (
          <li key={limit.title} className="px-4 py-3">
            <p className="font-mono text-[12px] text-ink">{limit.title}</p>
            <p className="mt-1 text-[12px] leading-relaxed text-ink-muted">{limit.detail}</p>
          </li>
        ))}
      </TitledPanel>
    </div>
  </SlideFrame>
);
