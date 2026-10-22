import { SlideFrame } from "@/components/slide/slide-frame";
import { ExternalLink } from "@/components/ui/external-link";
import { GetOrca } from "@/components/ui/get-orca";
import type { SlideProps } from "./slide.types";

interface OrcaFeature {
  title: string;
  text: string;
  href?: string;
}

const ORCA_FEATURES: OrcaFeature[] = [
  {
    title: "Worktrees",
    text: "Every task gets its own git worktree and workspace, so parallel agents never step on each other.",
    href: "https://www.onorca.dev/docs/model/worktrees",
  },
  {
    title: "Agents, two ways",
    text: "Claude Code, Codex and others run either as a terminal pane or in Orca's native chat.",
    href: "https://www.onorca.dev/docs/agents/supported",
  },
  {
    title: "Native chat",
    text: "A chat UI on top of the agent session: queued follow-ups, inline visuals, per-chat permissions.",
  },
  {
    title: "The orca CLI",
    text: "Scriptable from inside the agents themselves — terminals, the embedded browser, computer use, automations.",
    href: "https://www.onorca.dev/docs/cli/overview",
  },
  {
    title: "Terminal",
    text: "Panes, splits and themes — including themes imported from Warp or YAML.",
    href: "https://www.onorca.dev/docs/terminal",
  },
  {
    title: "Many sessions at once",
    text: "Projects and worktrees in one sidebar, each with its own running chats. I keep several busy in parallel.",
  },
];

/** What Orca is, in six cards. */
export const OrcaSlide = ({ index }: SlideProps) => (
  <SlideFrame
    index={index}
    eyebrow="orca"
    title="A desktop workspace for coding agents"
    lead="Orca wraps agents like Claude Code in worktrees, terminals and a native chat — and lets you run many of them side by side."
  >
    <ul className="grid gap-3 @2xl:grid-cols-2 @4xl:grid-cols-3">
      {ORCA_FEATURES.map((feature) => (
        <li key={feature.title} className="flex flex-col rounded-lg border border-line bg-panel px-4 py-4">
          <h3 className="font-mono text-[14px] text-ink">{feature.title}</h3>
          <p className="mt-2 flex-1 text-[13px] leading-relaxed text-ink-muted">{feature.text}</p>
          {feature.href && (
            <ExternalLink href={feature.href} className="mt-3 font-mono text-[12px]">
              docs
            </ExternalLink>
          )}
        </li>
      ))}
    </ul>
    <GetOrca className="mt-8" />
  </SlideFrame>
);
