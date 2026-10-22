interface Props {
  lines: string[];
}

/** Tail of the demo's next-prefill.log, in the real log's format. */
export const DemoLog = ({ lines }: Props) => (
  <div className="border-t border-line bg-panel px-3 py-2">
    <p className="font-mono text-[10px] tracking-wide text-ink-faint uppercase">~/.claude/hooks/next-prefill.log</p>
    <ol aria-live="polite" className="mt-1 flex flex-col font-mono text-[11px] leading-relaxed">
      {lines.map((line, index) => (
        <li key={`${index}-${line}`} className="truncate text-ink-muted last:text-ansi-green">
          {line}
        </li>
      ))}
    </ol>
  </div>
);
