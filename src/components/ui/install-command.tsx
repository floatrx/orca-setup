import { Fragment } from "react";
import { cn } from "@/lib/cn";
import { CopyButton } from "./copy-button";

interface Props {
  command: string;
  className?: string;
}

/** A one-line shell command with a Copy button; wraps after a "/" rather than hiding part of it. */
export const InstallCommand = ({ command, className }: Props) => (
  <div
    className={cn(
      "flex min-h-11 min-w-0 items-center gap-3 rounded-md border border-line-strong bg-panel py-1.5 pr-1.5 pl-3",
      className,
    )}
  >
    <code className="min-w-0 font-mono text-[12.5px] break-words text-ink">
      <span className="text-ansi-green select-none">$ </span>
      {command.split("/").map((part, index) => (
        <Fragment key={index}>
          {!!index && (
            <>
              /<wbr />
            </>
          )}
          {part}
        </Fragment>
      ))}
    </code>
    <CopyButton text={command} className="shrink-0" />
  </div>
);
