import type { ReactNode } from "react";
import { CodeBlock } from "@/components/code/code-block";
import { SetupStep } from "@/components/setup/setup-step";
import { SlideFrame } from "@/components/slide/slide-frame";
import { InlineCode } from "@/components/ui/inline-code";
import { ORCA_BREW_INSTALL } from "@/data/orca-links";
import type { CodeLanguage } from "@/lib/highlight";
import { readPublicFile } from "@/lib/read-public-file";
import type { SlideProps } from "./slide.types";

interface SetupStepData {
  title: string;
  description: ReactNode;
  code: string;
  lang: CodeLanguage;
  codeTitle: string;
  downloadName?: string;
}

const VERIFY_COMMANDS = `open "x-apple.systempreferences:com.apple.preference.security?Privacy_Accessibility"
hs -c 'hs.reload()'
hs -c 'return nextAcceptDiagnose()'   # what → would do right now
tail -f ~/.claude/hooks/next-prefill.log`;

const SETUP_STEPS: SetupStepData[] = [
  {
    title: "Install Orca and Hammerspoon",
    description: (
      <>
        Orca comes from its own tap — the bare <InlineCode>orca</InlineCode> cask is an unrelated app. Hammerspoon
        catches → and writes into Orca&apos;s composer.
      </>
    ),
    code: `${ORCA_BREW_INSTALL}\nbrew install --cask hammerspoon`,
    lang: "bash",
    codeTitle: "terminal",
  },
  {
    title: "Add the Stop hook",
    description: (
      <>
        Claude Code runs it when a reply ends. Save it, then <InlineCode>chmod +x</InlineCode> it.
      </>
    ),
    code: readPublicFile("next-prefill.sh"),
    lang: "bash",
    codeTitle: "~/.claude/hooks/next-prefill.sh",
    downloadName: "next-prefill.sh",
  },
  {
    title: "Register the hook",
    description: (
      <>
        Merge into <InlineCode>hooks.Stop</InlineCode> — keep the hooks you already have.
      </>
    ),
    code: readPublicFile("settings-hook.json"),
    lang: "json",
    codeTitle: "~/.claude/settings.json",
    downloadName: "settings-hook.json",
  },
  {
    title: "Add the key handler",
    description: "→ in the empty composer inserts, → again cycles. Exposes nextAcceptDiagnose() for debugging.",
    code: readPublicFile("init.lua"),
    lang: "lua",
    codeTitle: "~/.hammerspoon/init.lua",
    downloadName: "init.lua",
  },
  {
    title: "Teach the agent the format",
    description: "Without this rule the agent writes free-form next steps the hook cannot read.",
    code: readPublicFile("claude-md-next-rule.md"),
    lang: "markdown",
    codeTitle: "~/.claude/CLAUDE.md — append",
    downloadName: "claude-md-next-rule.md",
  },
  {
    title: "Allow it, then check",
    description: "Enable Hammerspoon under Privacy & Security → Accessibility, reload, and watch the log.",
    code: VERIFY_COMMANDS,
    lang: "bash",
    codeTitle: "terminal",
  },
];

/** Step-by-step installation with the real files. */
export const SetupSlide = ({ index }: SlideProps) => (
  <SlideFrame
    index={index}
    eyebrow="setup"
    title="Install it in six steps"
    lead="Every file below is the one running on my Mac, synced at build time. Or skip ahead and let an agent do it."
  >
    <ol className="flex flex-col gap-8">
      {SETUP_STEPS.map((step, stepIndex) => (
        <SetupStep key={step.title} number={stepIndex + 1} title={step.title} description={step.description}>
          <CodeBlock
            code={step.code}
            lang={step.lang}
            title={step.codeTitle}
            downloadName={step.downloadName}
            className="max-h-80"
          />
        </SetupStep>
      ))}
    </ol>
  </SlideFrame>
);
