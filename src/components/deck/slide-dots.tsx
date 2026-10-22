import { cn } from "@/lib/cn";

interface Props {
  count: number;
  activeIndex: number;
  onNavigate: (index: number) => void;
  className?: string;
}

/** One dot per slide; the active one stretches into a green pill. Each dot opens its slide. */
export const SlideDots = ({ count, activeIndex, onNavigate, className }: Props) => (
  <nav aria-label="Slide position" className={cn("flex items-center", className)}>
    {Array.from({ length: count }, (_, index) => (
      <button
        key={index}
        type="button"
        onClick={() => onNavigate(index)}
        aria-label={`Slide ${index + 1}`}
        aria-current={index === activeIndex ? "step" : undefined}
        className="group grid h-8 place-items-center px-1"
      >
        <span
          className={cn(
            "h-1.5 rounded-full transition-[width,background-color] duration-300",
            index === activeIndex ? "w-5 bg-ansi-green" : "w-1.5 bg-line-strong group-hover:bg-ink-faint",
          )}
        />
      </button>
    ))}
  </nav>
);
