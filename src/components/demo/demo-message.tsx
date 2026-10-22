import { cn } from "@/lib/cn";
import type { DemoMessage as DemoMessageData } from "./use-next-composer";

interface Props {
  message: DemoMessageData;
}

/** One transcript entry; assistant replies end with their Next lines, as the hook reads them. */
export const DemoMessage = ({ message }: Props) => (
  <div className={cn("flex flex-col gap-1.5", message.role === "user" && "items-end")}>
    <p
      className={cn(
        "max-w-[90%] text-[13px] leading-relaxed",
        message.role === "user" ? "rounded-lg bg-panel-raised px-3 py-2 text-ink" : "text-ink-muted",
      )}
    >
      {message.text}
    </p>
    {message.next?.map((variant) => (
      <p key={variant} className="font-mono text-[12px] text-ink-faint">
        Next: <span className="text-ansi-yellow">`{variant}`</span>
      </p>
    ))}
  </div>
);
