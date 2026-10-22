/**
 * True when a pointer went down inside something that scrolls sideways or takes text input —
 * a horizontal swipe there belongs to that element, not to the deck.
 */
export const startsInHorizontalScroller = (target: EventTarget | null) => {
  for (let node = target instanceof Element ? target : null; node; node = node.parentElement) {
    if (node instanceof HTMLTextAreaElement || node instanceof HTMLInputElement) return true;
    const { overflowX } = window.getComputedStyle(node);
    if ((overflowX === "auto" || overflowX === "scroll") && node.scrollWidth > node.clientWidth) return true;
  }
  return false;
};
