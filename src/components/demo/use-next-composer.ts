"use client";

import { useEffect, useRef, useState } from "react";
import { DEMO_REPLIES, OPENING_PROMPT } from "./demo-script";

/** Appended after an inserted prompt so the user can keep typing — same as init.lua. */
export const CONTINUATION = "; ";

const REPLY_DELAY_MS = 700;
const LOG_LENGTH = 6;

export interface DemoMessage {
  id: number;
  role: "user" | "assistant";
  text: string;
  next?: string[];
}

interface Cycle {
  variants: string[];
  index: number;
  inserted: string;
}

interface Badge {
  id: number;
  text: string;
}

const clock = () => new Date().toTimeString().slice(0, 8);

const queuedLine = (variants: string[]) => `chat=queued [${variants.join("|")}]`;

const INITIAL_MESSAGES: DemoMessage[] = [
  { id: 0, role: "user", text: OPENING_PROMPT },
  { id: 1, role: "assistant", ...DEMO_REPLIES[0] },
];

/**
 * In-browser replica of the Next prefill: a per-session queue filled by each reply, → in the empty
 * composer inserts the first variant, → again (text untouched, caret at the end) cycles.
 */
export const useNextComposer = () => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const transcriptRef = useRef<HTMLDivElement>(null);
  const shouldMoveCaret = useRef(false);
  const replyTimer = useRef<number | undefined>(undefined);
  const nextMessageId = useRef(INITIAL_MESSAGES.length);

  const [value, setValue] = useState("");
  const [queue, setQueue] = useState<string[] | null>(DEMO_REPLIES[0].next);
  const [cycle, setCycle] = useState<Cycle | null>(null);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [log, setLog] = useState([`--:--:-- ${queuedLine(DEMO_REPLIES[0].next)}`]);
  const [badge, setBadge] = useState<Badge | null>(null);
  const [replyIndex, setReplyIndex] = useState(1);
  const [isReplying, setIsReplying] = useState(false);

  useEffect(() => {
    if (!shouldMoveCaret.current) return;
    shouldMoveCaret.current = false;
    textareaRef.current?.setSelectionRange(value.length, value.length);
  }, [value]);

  useEffect(() => {
    transcriptRef.current?.scrollTo({ top: transcriptRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isReplying]);

  useEffect(() => () => window.clearTimeout(replyTimer.current), []);

  const appendLog = (line: string) => setLog((lines) => [...lines.slice(1 - LOG_LENGTH), `${clock()} ${line}`]);

  const createMessage = (message: Omit<DemoMessage, "id">): DemoMessage => ({ id: nextMessageId.current++, ...message });

  const place = (variants: string[], index: number) => {
    const inserted = `${variants[index]}${CONTINUATION}`;
    shouldMoveCaret.current = true;
    setValue(inserted);
    setCycle({ variants, index, inserted });
    if (variants.length > 1) setBadge({ id: Date.now(), text: `Next ${index + 1}/${variants.length}` });
  };

  /** Mirrors init.lua's acceptNext: returns true when the key press was used. */
  const pressRight = (isCaretAtEnd: boolean) => {
    if (cycle && cycle.variants.length > 1 && value === cycle.inserted && isCaretAtEnd) {
      const index = (cycle.index + 1) % cycle.variants.length;
      place(cycle.variants, index);
      appendLog(`chat=cycled ${index + 1}/${cycle.variants.length} ${cycle.variants[index]}`);
      return true;
    }
    if (!queue?.length || value.trim()) return false;
    place(queue, 0);
    setQueue(null);
    appendLog(`chat=accepted 1/${queue.length} ${queue[0]}`);
    return true;
  };

  const changeValue = (nextValue: string) => {
    setValue(nextValue);
    if (cycle && nextValue !== cycle.inserted) setCycle(null);
  };

  const send = () => {
    const text = value.trim();
    if (!text || isReplying) return;
    const reply = DEMO_REPLIES[replyIndex];
    const userMessage = createMessage({ role: "user", text });
    const replyMessage = createMessage({ role: "assistant", ...reply });
    setMessages((current) => [...current, userMessage]);
    setValue("");
    setCycle(null);
    setIsReplying(true);
    replyTimer.current = window.setTimeout(() => {
      setMessages((current) => [...current, replyMessage]);
      setQueue(reply.next);
      setReplyIndex((index) => (index % (DEMO_REPLIES.length - 1)) + 1);
      setIsReplying(false);
      appendLog(queuedLine(reply.next));
    }, REPLY_DELAY_MS);
  };

  return {
    textareaRef,
    transcriptRef,
    value,
    queue,
    canCycle: !!cycle && cycle.variants.length > 1 && value === cycle.inserted,
    messages,
    log,
    badge,
    isReplying,
    pressRight,
    changeValue,
    send,
  };
};
