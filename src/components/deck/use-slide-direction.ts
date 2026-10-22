"use client";

import { useState, useSyncExternalStore } from "react";
import type { SlideDirection } from "./slide-motion";

const subscribeNever = () => () => {};

/**
 * Which way the deck just moved. The first change after hydration (a deep link opening on its
 * slide) reports 0, so the page does not animate away from the server-rendered first slide.
 */
export const useSlideDirection = (activeIndex: number) => {
  const isHydrated = useSyncExternalStore(subscribeNever, () => true, () => false);
  const [previous, setPrevious] = useState({ index: activeIndex, isHydrated });
  const [direction, setDirection] = useState<SlideDirection>(0);

  if (previous.index !== activeIndex || previous.isHydrated !== isHydrated) {
    setPrevious({ index: activeIndex, isHydrated });
    setDirection(previous.isHydrated ? (Math.sign(activeIndex - previous.index) as SlideDirection) : 0);
  }

  return direction;
};
