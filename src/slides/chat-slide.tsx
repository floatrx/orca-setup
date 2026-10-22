import { SlideFrame } from "@/components/slide/slide-frame";
import { Callout } from "@/components/ui/callout";
import { SettingsList } from "@/components/ui/settings-list";
import { CHAT_SETTINGS } from "@/data/orca-settings";
import type { SlideProps } from "./slide.types";

/** Native chat behaviour. */
export const ChatSlide = ({ index }: SlideProps) => (
  <SlideFrame
    index={index}
    eyebrow="native chat"
    title="Chat, not a terminal — for most of the day"
    lead="Orca's native chat runs the same Claude Code session as a terminal pane, with a real composer, queued follow-ups and inline visuals. I keep several of them busy at once."
  >
    <div className="flex flex-col gap-4">
      <SettingsList settings={CHAT_SETTINGS} />
      <div className="grid gap-3 @3xl:grid-cols-2">
        <Callout tone="warning">
          <strong>Full access</strong> runs every command without asking. Keep it for repositories you trust, and
          pair it with a sandbox so a blocked command asks instead of retrying outside it.
        </Callout>
        <Callout tone="success">
          <strong>Parallel sessions</strong> are the point — and the reason the next trick could not use the
          clipboard: every session finishing would overwrite the others.
        </Callout>
      </div>
    </div>
  </SlideFrame>
);
