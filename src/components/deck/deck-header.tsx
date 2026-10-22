import { cn } from "@/lib/cn";
import type { DeckSlide } from "./deck";

interface Props {
  slides: Pick<DeckSlide, "id" | "title">[];
  activeIndex: number;
}

const formatPosition = (index: number) => String(index + 1).padStart(2, "0");

/** Sticky top bar: name, the slide list (wide screens) and the position counter. */
export const DeckHeader = ({ slides, activeIndex }: Props) => (
  <header className="sticky top-0 z-20 border-b border-line bg-canvas/85 backdrop-blur">
    <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-5 md:px-10">
      <a href={`#${slides[0].id}`} className="flex shrink-0 items-center gap-1 font-mono text-sm text-ink">
        <span className="text-ansi-green">❯</span> orca-setup
        <span aria-hidden className="h-4 w-2 animate-blink bg-ink" />
      </a>
      <nav aria-label="Slides" className="hidden min-w-0 flex-1 items-center gap-1 overflow-x-auto lg:flex">
        {slides.map((slide, index) => (
          <a
            key={slide.id}
            href={`#${slide.id}`}
            aria-current={index === activeIndex ? "step" : undefined}
            className={cn(
              "shrink-0 rounded px-2 py-1 font-mono text-[11px] text-ink-faint transition-colors hover:text-ink",
              index === activeIndex && "bg-panel-raised text-ink",
            )}
          >
            {slide.title}
          </a>
        ))}
      </nav>
      <p className="ml-auto flex min-w-0 shrink items-center gap-2 font-mono text-xs text-ink-muted">
        <span className="truncate text-ink lg:hidden">{slides[activeIndex].title}</span>
        <span className="shrink-0">
          <span className="text-ink">{formatPosition(activeIndex)}</span> / {formatPosition(slides.length - 1)}
        </span>
      </p>
    </div>
  </header>
);
