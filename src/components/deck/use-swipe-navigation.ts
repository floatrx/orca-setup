"use client";

import { useRef, type TouchEvent } from "react";

/** Minimum horizontal travel, in px, that counts as a swipe. */
const MIN_SWIPE_PX = 60;
/** How much more horizontal than vertical the gesture must be. */
const HORIZONTAL_RATIO = 1.5;

interface UseSwipeNavigationOptions {
  onPrevious: () => void;
  onNext: () => void;
}

interface TouchStart {
  x: number;
  y: number;
}

/** True when the touch began inside something that scrolls sideways or takes text input. */
const startsInHorizontalScroller = (target: EventTarget | null) => {
  for (let node = target instanceof Element ? target : null; node; node = node.parentElement) {
    if (node instanceof HTMLTextAreaElement || node instanceof HTMLInputElement) return true;
    const { overflowX } = window.getComputedStyle(node);
    if ((overflowX === "auto" || overflowX === "scroll") && node.scrollWidth > node.clientWidth) return true;
  }
  return false;
};

/**
 * Left / right swipes move between slides; swipes that start in code blocks, the terminal preview
 * or text fields are left to them.
 * @example <main {...useSwipeNavigation({ onPrevious, onNext })} />
 */
export const useSwipeNavigation = ({ onPrevious, onNext }: UseSwipeNavigationOptions) => {
  const start = useRef<TouchStart | null>(null);

  const onTouchStart = (event: TouchEvent) => {
    const touch = event.touches[0];
    start.current =
      event.touches.length === 1 && !startsInHorizontalScroller(event.target)
        ? { x: touch.clientX, y: touch.clientY }
        : null;
  };

  const onTouchEnd = (event: TouchEvent) => {
    if (!start.current) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - start.current.x;
    const deltaY = touch.clientY - start.current.y;
    start.current = null;
    if (Math.abs(deltaX) < MIN_SWIPE_PX || Math.abs(deltaX) < Math.abs(deltaY) * HORIZONTAL_RATIO) return;
    if (deltaX < 0) onNext();
    else onPrevious();
  };

  return { onTouchStart, onTouchEnd };
};
