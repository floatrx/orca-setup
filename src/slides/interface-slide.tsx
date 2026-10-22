import { SlideFrame } from "@/components/slide/slide-frame";
import { ChatMatchComparison } from "@/components/theme/chat-match-comparison";
import { Callout } from "@/components/ui/callout";
import { SettingsList } from "@/components/ui/settings-list";
import { APPEARANCE_SETTINGS } from "@/data/orca-settings";
import type { SlideProps } from "./slide.types";

/** Appearance settings: everything follows the terminal. */
export const InterfaceSlide = ({ index }: SlideProps) => (
  <SlideFrame
    index={index}
    eyebrow="interface"
    title="Everything follows the terminal"
    lead="Five settings make the whole window one black surface: the sidebar, the terminal and the chat all take their colors from the terminal theme."
  >
    <div className="grid gap-6 @4xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <SettingsList settings={APPEARANCE_SETTINGS} />
      <div className="flex flex-col gap-4">
        <ChatMatchComparison />
        <Callout tone="info">
          <strong>Match terminal interface</strong> also takes over the chat&apos;s font and text size — the size
          slider greys out while it is on.
        </Callout>
      </div>
    </div>
  </SlideFrame>
);
