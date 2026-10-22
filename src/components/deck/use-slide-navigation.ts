"use client";

import { useEffect, useSyncExternalStore } from "react";

const TYPING_TAGS = new Set(["INPUT", "TEXTAREA", "SELECT"]);

/** Keys that move between slides, as index transitions. */
const NAVIGATION_KEYS: Record<string, (index: number, lastIndex: number) => number> = {
  ArrowRight: (index) => index + 1,
  PageDown: (index) => index + 1,
  ArrowLeft: (index) => index - 1,
  PageUp: (index) => index - 1,
  Home: () => 0,
  End: (_, lastIndex) => lastIndex,
};

const subscribeToHash = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};

const readHash = () => window.location.hash.slice(1);

const readServerHash = () => "";

const isTypingTarget = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || TYPING_TAGS.has(target.tagName));

/** One-slide-at-a-time layout (the `md` breakpoint); below it slides are a scroll with anchors. */
const isDeckLayout = () => window.matchMedia("(min-width: 48rem)").matches;

/** Shows the slide at `index`, clamped to the deck. */
const showSlide = (slideIds: string[], index: number) => {
  window.location.hash = slideIds[Math.min(slideIds.length - 1, Math.max(0, index))];
};

/**
 * Tracks the active slide in `location.hash` and moves between slides with ←/→, PageUp/PageDown,
 * Home/End — except while focus is in a text field, which keeps those keys for itself.
 * @example const { activeIndex, goTo } = useSlideNavigation(["intro", "theme"]);
 */
export const useSlideNavigation = (slideIds: string[]) => {
  const hash = useSyncExternalStore(subscribeToHash, readHash, readServerHash);
  const activeIndex = Math.max(0, slideIds.indexOf(hash));
  const lastIndex = slideIds.length - 1;

  const goTo = (index: number) => showSlide(slideIds, index);

  useEffect(() => {
    if (isDeckLayout()) window.scrollTo({ top: 0 });
  }, [activeIndex]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || isTypingTarget(event.target)) return;
      const step = NAVIGATION_KEYS[event.key];
      if (!step) return;
      event.preventDefault();
      showSlide(slideIds, step(activeIndex, lastIndex));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, lastIndex, slideIds]);

  return { activeIndex, lastIndex, goTo };
};
