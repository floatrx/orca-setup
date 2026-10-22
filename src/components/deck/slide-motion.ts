import type { Transition, Variants } from "motion/react";

/** -1 back, 1 forward, 0 for a jump that should not animate (the first sync after hydration). */
export type SlideDirection = -1 | 0 | 1;

export interface SlideMotion {
  direction: SlideDirection;
  isTouch: boolean;
}

const EASE_SMOOTH_OUT = [0.22, 1, 0.36, 1] as const;

const SLIDE_SPRING: Transition = { type: "spring", stiffness: 280, damping: 32, mass: 0.9 };

/** Desktop slides travel a short, fixed distance; on touch they travel with the finger's scale. */
const offset = ({ direction, isTouch }: SlideMotion, sign: 1 | -1) =>
  isTouch ? `${direction * sign * 35}%` : direction * sign * 56;

/** Whole-slide motion: in from the side it is heading to, out the opposite way. */
export const SLIDE_VARIANTS: Variants = {
  enter: (motion: SlideMotion) => (motion.direction ? { x: offset(motion, 1), opacity: 0 } : { x: 0, opacity: 1 }),
  center: {
    x: 0,
    opacity: 1,
    pointerEvents: "auto",
    transition: {
      x: SLIDE_SPRING,
      opacity: { duration: 0.25, ease: EASE_SMOOTH_OUT },
      staggerChildren: 0.05,
      delayChildren: 0.04,
    },
  },
  exit: (motion: SlideMotion) =>
    motion.direction
      ? { x: offset(motion, -1), opacity: 0, pointerEvents: "none", transition: { duration: 0.2, ease: EASE_SMOOTH_OUT } }
      : { opacity: 0, transition: { duration: 0 } },
};

/** Per-block reveal inside a slide, staggered by the slide's `center` transition. */
export const REVEAL_VARIANTS: Variants = {
  enter: { opacity: 0, y: 12, filter: "blur(3px)" },
  center: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.35, ease: EASE_SMOOTH_OUT } },
};

/** Horizontal travel, in px (offset plus a share of the velocity), that turns a drag into a swipe. */
export const SWIPE_THRESHOLD_PX = 80;
