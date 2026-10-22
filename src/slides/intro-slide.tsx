import { RevealItem } from "@/components/motion/reveal-item";
import { GetOrca } from "@/components/ui/get-orca";
import { Kbd } from "@/components/ui/kbd";

const STACK = ["Orca 1.4", "Claude Code", "Hammerspoon", "macOS"];

/** Title slide; its blocks reveal one after another. */
export const IntroSlide = () => (
  <div className="mx-auto flex w-full max-w-6xl flex-col justify-center px-5 py-16 md:min-h-[calc(100dvh-7.1rem)] md:px-10">
    <RevealItem>
      <p className="font-mono text-sm text-ansi-green">❯ claude --resume orca-setup</p>
    </RevealItem>
    <RevealItem>
      <h1 className="mt-6 font-mono text-4xl font-semibold tracking-tight text-ink md:text-7xl">My Orca setup</h1>
    </RevealItem>
    <RevealItem>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
        How I run Claude Code inside Orca — a pure-black iTerm2 theme, a chat that matches the terminal, and one key
        that types my next prompt.
      </p>
    </RevealItem>
    <RevealItem>
      <ul className="mt-8 flex flex-wrap gap-2">
        {STACK.map((item) => (
          <li key={item} className="rounded-full border border-line-strong px-3 py-1 font-mono text-[12px] text-ink-muted">
            {item}
          </li>
        ))}
      </ul>
    </RevealItem>
    <RevealItem>
      <GetOrca className="mt-8" />
    </RevealItem>
    <RevealItem className="mt-10 hidden max-w-xl md:block">
      <div className="flex items-center gap-3 rounded-lg border border-line-strong bg-panel px-4 py-3">
        <span className="font-mono text-[13px] text-ink-faint">
          Next: <span className="text-ansi-yellow">`start the tour`</span>
        </span>
        <span className="ml-auto font-mono text-[12px] text-ink-muted">
          press <Kbd>→</Kbd>
        </span>
      </div>
    </RevealItem>
  </div>
);
