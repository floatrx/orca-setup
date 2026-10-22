import { cn } from "@/lib/cn";

interface ChatVariant {
  label: string;
  surface: string;
  composer: string;
  isChosen: boolean;
}

const CHAT_VARIANTS: ChatVariant[] = [
  { label: "Default chat", surface: "bg-[#191919]", composer: "bg-[#222224] border-[#333338]", isChosen: false },
  { label: "Match terminal interface", surface: "bg-black", composer: "bg-panel border-line-strong", isChosen: true },
];

/** Side-by-side mock of the chat before and after "Match terminal interface". */
export const ChatMatchComparison = () => (
  <div className="grid gap-3 @xl:grid-cols-2">
    {CHAT_VARIANTS.map((variant) => (
      <figure
        key={variant.label}
        className={cn("overflow-hidden rounded-lg border", variant.isChosen ? "border-ansi-green/50" : "border-line")}
      >
        <div className={cn("flex h-36 flex-col justify-end gap-2 p-3", variant.surface)}>
          <div className="h-2 w-3/4 rounded bg-white/15" />
          <div className="h-2 w-1/2 rounded bg-white/10" />
          <div className={cn("mt-2 rounded-md border px-2 py-1.5 font-mono text-[10px] text-white/40", variant.composer)}>
            Ask anything…
          </div>
        </div>
        <figcaption className="flex items-center gap-2 border-t border-line bg-panel px-3 py-2 font-mono text-[11px]">
          <span className={variant.isChosen ? "text-ansi-green" : "text-ink-faint"}>{variant.isChosen ? "✓" : "·"}</span>
          <span className="text-ink-muted">{variant.label}</span>
        </figcaption>
      </figure>
    ))}
  </div>
);
