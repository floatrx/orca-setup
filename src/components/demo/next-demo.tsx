"use client";

import type { KeyboardEvent } from "react";
import { ComposerHint } from "./composer-hint";
import { DemoLog } from "./demo-log";
import { DemoMessage } from "./demo-message";
import { useNextComposer } from "./use-next-composer";

const PLACEHOLDER = "Ask anything, @ to mention files, / for commands";

const isCaretAtEnd = (field: HTMLTextAreaElement | null) =>
  !!field && field.selectionStart === field.value.length && field.selectionEnd === field.value.length;

const hasModifier = (event: KeyboardEvent) => event.metaKey || event.ctrlKey || event.altKey || event.shiftKey;

/** A working copy of the Orca chat composer with the Next prefill wired in. */
export const NextDemo = () => {
  const {
    textareaRef,
    transcriptRef,
    value,
    queue,
    canCycle,
    messages,
    log,
    badge,
    isReplying,
    pressRight,
    changeValue,
    send,
  } = useNextComposer();

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "ArrowRight" && !hasModifier(event) && pressRight(isCaretAtEnd(event.currentTarget))) {
      event.preventDefault();
    }
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      send();
    }
  };

  const handleArrowClick = () => {
    pressRight(isCaretAtEnd(textareaRef.current) || !value);
    textareaRef.current?.focus();
  };

  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-line-strong bg-canvas">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2">
        <span className="size-2 rounded-full bg-ansi-magenta" />
        <span className="font-mono text-[11px] text-ink">Claude Chat</span>
        <span className="ml-auto font-mono text-[10px] text-ink-faint">live demo · nothing leaves the page</span>
      </div>

      <div ref={transcriptRef} className="flex h-64 flex-col gap-4 overflow-y-auto px-4 py-4">
        {messages.map((message) => (
          <DemoMessage key={message.id} message={message} />
        ))}
        {isReplying && <p className="font-mono text-[12px] text-ink-faint">✻ Thinking…</p>}
      </div>

      <div className="relative px-3 pb-3">
        {badge && (
          <span
            key={badge.id}
            className="absolute -top-3 right-5 animate-badge rounded-full border border-ansi-green/50 bg-panel-raised px-2 py-0.5 font-mono text-[11px] text-ansi-green"
          >
            {badge.text} →
          </span>
        )}
        <div className="rounded-lg border border-line-strong bg-panel focus-within:border-ink-faint">
          <textarea
            ref={textareaRef}
            value={value}
            rows={2}
            placeholder={PLACEHOLDER}
            aria-label="Demo chat composer"
            onChange={(event) => changeValue(event.target.value)}
            onKeyDown={handleKeyDown}
            className="block w-full resize-none bg-transparent px-3 pt-2.5 text-[13px] text-ink outline-none placeholder:text-ink-faint"
          />
          <div className="flex items-center gap-2 px-3 pb-2">
            <p className="min-w-0 truncate font-mono text-[11px] text-ink-faint">
              <ComposerHint hasQueue={!!queue?.length && !value.trim()} canCycle={canCycle} />
            </p>
            <button
              type="button"
              onClick={handleArrowClick}
              aria-label="Press Right Arrow"
              className="ml-auto grid size-11 shrink-0 place-items-center rounded-md border border-line-strong font-mono text-sm text-ink hover:border-ink-faint md:size-8"
            >
              →
            </button>
            <button
              type="button"
              onClick={send}
              disabled={!value.trim() || isReplying}
              className="h-11 shrink-0 rounded-md bg-ink px-3 font-mono text-[12px] text-canvas disabled:opacity-30 md:h-8"
            >
              Send
            </button>
          </div>
        </div>
      </div>

      <DemoLog lines={log} />
    </div>
  );
};
