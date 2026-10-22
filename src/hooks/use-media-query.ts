"use client";

import { useSyncExternalStore } from "react";

/**
 * Live `matchMedia` result; false during server rendering and hydration.
 * @example const isTouch = useMediaQuery("(pointer: coarse)");
 */
export const useMediaQuery = (query: string) =>
  useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
