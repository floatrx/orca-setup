import { Kbd } from "@/components/ui/kbd";
import { NavButton } from "./nav-button";

interface Props {
  activeIndex: number;
  lastIndex: number;
  onNavigate: (index: number) => void;
}

/** Bottom bar on wide screens: progress, previous / next, and the keyboard hint. */
export const DeckFooter = ({ activeIndex, lastIndex, onNavigate }: Props) => (
  <footer className="sticky bottom-0 z-20 hidden border-t border-line bg-canvas/85 backdrop-blur md:block">
    <div className="h-px bg-line">
      <div
        className="h-px bg-ansi-green transition-[width] duration-300"
        style={{ width: `${(activeIndex / Math.max(1, lastIndex)) * 100}%` }}
      />
    </div>
    <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-10">
      <p className="font-mono text-[11px] text-ink-faint">
        <Kbd>←</Kbd> <Kbd>→</Kbd> to navigate · arrows type normally inside text fields
      </p>
      <div className="ml-auto flex gap-2">
        <NavButton disabled={activeIndex === 0} onClick={() => onNavigate(activeIndex - 1)}>
          ← Prev
        </NavButton>
        <NavButton disabled={activeIndex === lastIndex} onClick={() => onNavigate(activeIndex + 1)}>
          Next →
        </NavButton>
      </div>
    </div>
  </footer>
);
