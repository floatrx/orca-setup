import { Kbd } from "@/components/ui/kbd";
import { NavButton } from "./nav-button";
import { SlideDots } from "./slide-dots";

interface Props {
  activeIndex: number;
  lastIndex: number;
  onNavigate: (index: number) => void;
}

/** Bottom bar: slide dots between previous / next; the keyboard hint on wide screens. */
export const DeckFooter = ({ activeIndex, lastIndex, onNavigate }: Props) => (
  <footer className="sticky bottom-0 z-20 border-t border-line bg-canvas/85 backdrop-blur">
    <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-5 md:h-14 md:px-10">
      <p className="order-1 hidden font-mono text-[11px] text-ink-faint lg:block">
        <Kbd>←</Kbd> <Kbd>→</Kbd> to navigate
      </p>
      <NavButton
        disabled={activeIndex === 0}
        onClick={() => onNavigate(activeIndex - 1)}
        aria-label="Previous slide"
        className="order-1 md:order-3"
      >
        ←<span className="hidden md:inline"> Prev</span>
      </NavButton>
      <SlideDots
        count={lastIndex + 1}
        activeIndex={activeIndex}
        onNavigate={onNavigate}
        className="order-2 mx-auto"
      />
      <NavButton
        disabled={activeIndex === lastIndex}
        onClick={() => onNavigate(activeIndex + 1)}
        aria-label="Next slide"
        className="order-3 md:order-4"
      >
        <span className="hidden md:inline">Next </span>→
      </NavButton>
    </div>
  </footer>
);
