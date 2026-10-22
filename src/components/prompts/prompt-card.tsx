"use client";

import { useSyncExternalStore } from "react";
import { CopyButton } from "@/components/ui/copy-button";
import { SITE_PLACEHOLDER, type AgentPrompt } from "@/data/agent-prompts";

const subscribeNever = () => () => {};
const readOrigin = () => window.location.origin;
const readServerOrigin = () => SITE_PLACEHOLDER;

interface Props {
  agentPrompt: AgentPrompt;
}

/** A copy-ready agent prompt; links point at this site's own /files once it runs in a browser. */
export const PromptCard = ({ agentPrompt }: Props) => {
  const origin = useSyncExternalStore(subscribeNever, readOrigin, readServerOrigin);
  const prompt = agentPrompt.prompt.replaceAll(SITE_PLACEHOLDER, origin);

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-line bg-panel">
      <header className="flex items-start gap-3 border-b border-line px-4 py-3">
        <div className="min-w-0">
          <h3 className="font-mono text-[13px] text-ink">{agentPrompt.title}</h3>
          <p className="mt-0.5 text-[12px] text-ink-muted">{agentPrompt.summary}</p>
        </div>
        <CopyButton text={prompt} label="Copy prompt" className="ml-auto shrink-0" />
      </header>
      <pre className="max-h-52 overflow-auto px-4 py-3 font-mono text-[11.5px] leading-relaxed whitespace-pre-wrap text-ink-muted">
        {prompt}
      </pre>
    </article>
  );
};
