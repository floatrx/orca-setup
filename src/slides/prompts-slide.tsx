import { PromptCard } from "@/components/prompts/prompt-card";
import { SlideFrame } from "@/components/slide/slide-frame";
import { AGENT_PROMPTS } from "@/data/agent-prompts";
import type { SlideProps } from "./slide.types";

/** Copy-ready prompts that make an agent do the setup. */
export const PromptsSlide = ({ index }: SlideProps) => (
  <SlideFrame
    index={index}
    eyebrow="agent prompts"
    title="Or hand it to your agent"
    lead="Paste one of these into Claude Code (or any coding agent). Each asks for a diff before it touches an existing file, and the links point at this site's own copies."
  >
    <div className="grid gap-4 @3xl:grid-cols-2">
      {AGENT_PROMPTS.map((agentPrompt) => (
        <PromptCard key={agentPrompt.id} agentPrompt={agentPrompt} />
      ))}
    </div>
  </SlideFrame>
);
