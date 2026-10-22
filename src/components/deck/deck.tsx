"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { DeckFooter } from "./deck-footer";
import { DeckHeader } from "./deck-header";
import { useSlideNavigation } from "./use-slide-navigation";
import { useSwipeNavigation } from "./use-swipe-navigation";

export interface DeckSlide {
  id: string;
  title: string;
  content: ReactNode;
}

interface Props {
  slides: DeckSlide[];
}

/** Slide deck: one slide at a time; keys, buttons and swipes move between slides. */
export const Deck = ({ slides }: Props) => {
  const slideIds = slides.map(({ id }) => id);
  const { activeIndex, lastIndex, goTo } = useSlideNavigation(slideIds);
  const swipeHandlers = useSwipeNavigation({
    onPrevious: () => goTo(activeIndex - 1),
    onNext: () => goTo(activeIndex + 1),
  });

  return (
    <div className="flex min-h-dvh flex-col">
      <DeckHeader slides={slides} activeIndex={activeIndex} />
      <main className="flex flex-1 flex-col" {...swipeHandlers}>
        {slides.map((slide, index) => (
          <section
            key={slide.id}
            id={slide.id}
            aria-label={slide.title}
            className={cn("flex-1 scroll-mt-14", index !== activeIndex && "hidden")}
          >
            {slide.content}
          </section>
        ))}
      </main>
      <DeckFooter activeIndex={activeIndex} lastIndex={lastIndex} onNavigate={goTo} />
    </div>
  );
};
