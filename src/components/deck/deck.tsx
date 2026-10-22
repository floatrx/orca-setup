"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { DeckFooter } from "./deck-footer";
import { DeckHeader } from "./deck-header";
import { useSlideNavigation } from "./use-slide-navigation";

export interface DeckSlide {
  id: string;
  title: string;
  content: ReactNode;
}

interface Props {
  slides: DeckSlide[];
}

/** Slide deck: one slide at a time from `md` up, a plain vertical scroll below it. */
export const Deck = ({ slides }: Props) => {
  const slideIds = slides.map(({ id }) => id);
  const { activeIndex, lastIndex, goTo } = useSlideNavigation(slideIds);

  return (
    <div className="flex min-h-dvh flex-col">
      <DeckHeader slides={slides} activeIndex={activeIndex} />
      <main className="flex flex-1 flex-col">
        {slides.map((slide, index) => (
          <section
            key={slide.id}
            id={slide.id}
            aria-label={slide.title}
            className={cn("scroll-mt-14 border-b border-line md:flex-1 md:border-0", index !== activeIndex && "md:hidden")}
          >
            {slide.content}
          </section>
        ))}
      </main>
      <DeckFooter activeIndex={activeIndex} lastIndex={lastIndex} onNavigate={goTo} />
    </div>
  );
};
