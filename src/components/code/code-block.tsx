import { CopyButton } from "@/components/ui/copy-button";
import { DownloadButton } from "@/components/ui/download-button";
import { cn } from "@/lib/cn";
import { highlight, type CodeLanguage } from "@/lib/highlight";

interface Props {
  code: string;
  lang: CodeLanguage;
  title: string;
  downloadName?: string;
  className?: string;
}

/** Highlighted code with Copy (and optional Download) in a title bar; scrolls inside itself. */
export const CodeBlock = ({ code, lang, title, downloadName, className }: Props) => (
  <figure className={cn("flex min-w-0 flex-col overflow-hidden rounded-lg border border-line bg-panel", className)}>
    <figcaption className="flex items-center gap-2 border-b border-line px-3 py-2">
      <span className="min-w-0 truncate font-mono text-[11px] text-ink-muted">{title}</span>
      <span className="ml-auto flex shrink-0 gap-1.5">
        <CopyButton text={code} />
        {downloadName && <DownloadButton content={code} fileName={downloadName} />}
      </span>
    </figcaption>
    <div
      className="min-h-0 flex-1 overflow-auto px-4 py-3"
      dangerouslySetInnerHTML={{ __html: highlight(code.trimEnd(), lang) }}
    />
  </figure>
);
