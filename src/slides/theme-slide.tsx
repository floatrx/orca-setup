import { CodeBlock } from "@/components/code/code-block";
import { SlideFrame } from "@/components/slide/slide-frame";
import { PaletteSwatches } from "@/components/theme/palette-swatches";
import { TerminalPreview } from "@/components/theme/terminal-preview";
import { InlineCode } from "@/components/ui/inline-code";
import { ITERM2_DEFAULT } from "@/data/theme";
import { toWarpYaml } from "@/data/warp-yaml";
import type { SlideProps } from "./slide.types";

const IMPORT_STEPS = [
  <>Copy or download the YAML on the right.</>,
  <>
    Orca Settings → Terminal → <strong className="text-ink">Import from YAML</strong> (Warp format), pick the file.
  </>,
  <>
    Choose <strong className="text-ink">iTerm2 Default</strong> as the <strong className="text-ink">Dark Theme</strong>.
  </>,
];

/** The terminal theme: preview, palette, YAML. */
export const ThemeSlide = ({ index }: SlideProps) => (
  <SlideFrame
    index={index}
    eyebrow="theme"
    title="iTerm2 Default, on pure black"
    lead="The classic iTerm2 palette — black background, white text, the 16 ANSI colors everyone's prompts were designed for. Orca imports it from a Warp-format YAML file."
  >
    <div className="grid gap-6 @4xl:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-4">
        <TerminalPreview theme={ITERM2_DEFAULT} />
        <PaletteSwatches theme={ITERM2_DEFAULT} />
        <p className="font-mono text-[11px] text-ink-faint">Click a color to copy its hex.</p>
      </div>
      <div className="flex min-w-0 flex-col gap-4">
        <CodeBlock
          code={toWarpYaml(ITERM2_DEFAULT)}
          lang="yaml"
          title={ITERM2_DEFAULT.fileName}
          downloadName={ITERM2_DEFAULT.fileName}
          className="max-h-[27rem]"
        />
        <ol className="flex list-decimal flex-col gap-1.5 pl-5 text-[13px] text-ink-muted marker:font-mono marker:text-ink-faint">
          {IMPORT_STEPS.map((step, stepIndex) => (
            <li key={stepIndex}>{step}</li>
          ))}
        </ol>
        <p className="text-[12px] text-ink-faint">
          Raw file: <InlineCode>/files/{ITERM2_DEFAULT.fileName}</InlineCode>
        </p>
      </div>
    </div>
  </SlideFrame>
);
