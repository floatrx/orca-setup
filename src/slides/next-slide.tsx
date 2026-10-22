import { NextDemo } from "@/components/demo/next-demo";
import { SlideFrame } from "@/components/slide/slide-frame";
import { BulletList } from "@/components/ui/bullet-list";
import { Callout } from "@/components/ui/callout";
import { InlineCode } from "@/components/ui/inline-code";
import { Kbd } from "@/components/ui/kbd";
import type { SlideProps } from "./slide.types";

const BEHAVIOUR = [
  <>
    Every reply ends with one to three <InlineCode>Next: `…`</InlineCode> lines — ready-to-send prompts, the first
    one recommended.
  </>,
  <>
    <Kbd>→</Kbd> in the <strong className="text-ink">empty</strong> composer inserts the first, followed by{" "}
    <InlineCode>; </InlineCode> so you can keep typing your own addition.
  </>,
  <>
    <Kbd>→</Kbd> again swaps in the next variant, round and round — until you type, then it is a normal caret key.
  </>,
  <>Each session keeps its own queue. Open a tab hours later, press → — you get that chat&apos;s prompt.</>,
];

/** The Next prefill, with a live demo. */
export const NextSlide = ({ index }: SlideProps) => (
  <SlideFrame
    index={index}
    eyebrow="next prefill"
    title="One key types my next prompt"
    lead="Copy-pasting the agent's suggested next step was most of my typing. Now it is one keystroke — try it in the composer below."
  >
    <div className="grid gap-6 @4xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="flex flex-col gap-4">
        <BulletList items={BEHAVIOUR} />
        <Callout tone="info">
          <strong>Terminal panes</strong> need no key at all: there the hook types the first prompt straight into the
          input with <InlineCode>orca terminal send</InlineCode>.
        </Callout>
      </div>
      <NextDemo />
    </div>
  </SlideFrame>
);
