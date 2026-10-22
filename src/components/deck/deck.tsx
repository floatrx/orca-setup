"use client";

import { AnimatePresence, MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { AnimatedSlide } from "./animated-slide";
import { DeckFooter } from "./deck-footer";
import { DeckHeader } from "./deck-header";
import type { SlideMotion } from "./slide-motion";
import { useSlideDirection } from "./use-slide-direction";
import { useSlideNavigation } from "./use-slide-navigation";

export interface DeckSlide {
  id: string;
  title: string;
  content: ReactNode;
}

interface Props {
  slides: DeckSlide[];
}

/** Slide deck: one slide at a time; keys, buttons, dots and swipes move between slides. */
export const Deck = ({ slides }: Props) => {
  const slideIds = slides.map(({ id }) => id);
  const { activeIndex, lastIndex, goTo } = useSlideNavigation(slideIds);
  const direction = useSlideDirection(activeIndex);
  const isTouch = useMediaQuery("(pointer: coarse)");
  const slideMotion: SlideMotion = { direction, isTouch };
  const slide = slides[activeIndex];

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-dvh flex-col">
        <DeckHeader slides={slides} activeIndex={activeIndex} />
        <main className="grid flex-1 grid-rows-[1fr] overflow-x-clip">
          <AnimatePresence initial={false} custom={slideMotion}>
            <AnimatedSlide
              key={slide.id}
              slide={slide}
              slideMotion={slideMotion}
              isFirst={activeIndex === 0}
              isLast={activeIndex === lastIndex}
              onPrevious={() => goTo(activeIndex - 1)}
              onNext={() => goTo(activeIndex + 1)}
            />
          </AnimatePresence>
        </main>
        <DeckFooter activeIndex={activeIndex} lastIndex={lastIndex} onNavigate={goTo} />
      </div>
    </MotionConfig>
  );
};
