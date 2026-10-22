import type { DiagnoseReason } from "@/data/troubleshooting";

interface Props {
  reason: DiagnoseReason;
}

/** One diagnose result: the code, what it means, how to fix it. */
export const ReasonRow = ({ reason }: Props) => (
  <li className="grid gap-1 px-4 py-2.5 @2xl:grid-cols-[minmax(0,1.3fr)_minmax(0,2fr)] @2xl:gap-4">
    <code className="font-mono text-[12px] text-ansi-yellow">{reason.reason}</code>
    <p className="text-[12px] leading-relaxed text-ink-muted">
      <span className="text-ink">{reason.meaning}</span> {reason.fix}
    </p>
  </li>
);
