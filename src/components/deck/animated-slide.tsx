"use client";

import { motion, useDragControls, type PanInfo } from "motion/react";
import type { PointerEvent } from "react";
import { startsInHorizontalScroller } from "@/lib/starts-in-horizontal-scroller";
import type { DeckSlide } from "./deck";
import { SLIDE_VARIANTS, SWIPE_THRESHOLD_PX, type SlideMotion } from "./slide-motion";

interface Props {
  slide: DeckSlide;
  slideMotion: SlideMotion;
  isFirst: boolean;
  isLast: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

/** One slide: animates in and out, and on touch screens follows the finger until it is swiped. */
export const AnimatedSlide = ({ slide, slideMotion, isFirst, isLast, onPrevious, onNext }: Props) => {
  const dragControls = useDragControls();
  const { isTouch } = slideMotion;

  const handlePointerDown = (event: PointerEvent) => {
    if (isTouch && !startsInHorizontalScroller(event.target)) dragControls.start(event);
  };

  const handleDragEnd = (_: unknown, { offset, velocity }: PanInfo) => {
    const travel = offset.x + velocity.x * 0.2;
    if (travel < -SWIPE_THRESHOLD_PX && !isLast) onNext();
    if (travel > SWIPE_THRESHOLD_PX && !isFirst) onPrevious();
  };

  return (
    <motion.section
      id={slide.id}
      aria-label={slide.title}
      custom={slideMotion}
      variants={SLIDE_VARIANTS}
      initial="enter"
      animate="center"
      exit="exit"
      drag={isTouch ? "x" : false}
      dragListener={false}
      dragControls={dragControls}
      dragDirectionLock
      dragSnapToOrigin
      dragElastic={0.2}
      dragConstraints={{ ...(isLast && { left: 0 }), ...(isFirst && { right: 0 }) }}
      onPointerDown={handlePointerDown}
      onDragEnd={handleDragEnd}
      style={isTouch ? { touchAction: "pan-y" } : undefined}
      className="col-start-1 row-start-1 min-w-0 scroll-mt-14"
    >
      {slide.content}
    </motion.section>
  );
};
