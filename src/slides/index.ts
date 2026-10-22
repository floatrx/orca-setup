import { ChatSlide } from "./chat-slide";
import { HowSlide } from "./how-slide";
import { InterfaceSlide } from "./interface-slide";
import { IntroSlide } from "./intro-slide";
import { NextSlide } from "./next-slide";
import { OrcaSlide } from "./orca-slide";
import { PromptsSlide } from "./prompts-slide";
import { ReferencesSlide } from "./references-slide";
import { SetupSlide } from "./setup-slide";
import type { SlideDefinition } from "./slide.types";
import { ThemeSlide } from "./theme-slide";
import { TroubleshootingSlide } from "./troubleshooting-slide";

/** Deck order; `id` is the URL hash of each slide. */
export const SLIDES: SlideDefinition[] = [
  { id: "intro", title: "Intro", Slide: IntroSlide },
  { id: "orca", title: "Orca", Slide: OrcaSlide },
  { id: "theme", title: "Theme", Slide: ThemeSlide },
  { id: "interface", title: "Interface", Slide: InterfaceSlide },
  { id: "chat", title: "Chat", Slide: ChatSlide },
  { id: "next", title: "Next prefill", Slide: NextSlide },
  { id: "how", title: "How it works", Slide: HowSlide },
  { id: "setup", title: "Setup", Slide: SetupSlide },
  { id: "prompts", title: "Agent prompts", Slide: PromptsSlide },
  { id: "troubleshooting", title: "Troubleshooting", Slide: TroubleshootingSlide },
  { id: "references", title: "References", Slide: ReferencesSlide },
];
