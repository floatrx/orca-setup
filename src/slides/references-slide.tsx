import { SlideFrame } from "@/components/slide/slide-frame";
import { ExternalLink } from "@/components/ui/external-link";
import { REFERENCE_GROUPS } from "@/data/references";
import type { SlideProps } from "./slide.types";

/** Where everything comes from. */
export const ReferencesSlide = ({ index }: SlideProps) => (
  <SlideFrame index={index} eyebrow="references" title="Read the source">
    <div className="grid gap-6 @2xl:grid-cols-2">
      {REFERENCE_GROUPS.map((group) => (
        <section key={group.title}>
          <h3 className="font-mono text-[11px] tracking-wide text-ink-faint uppercase">{group.title}</h3>
          <ul className="mt-3 flex flex-col gap-2.5">
            {group.links.map((link) => (
              <li key={link.href} className="text-[13px]">
                <ExternalLink href={link.href} className="font-mono">
                  {link.label}
                </ExternalLink>
                <span className="text-ink-muted"> — {link.note}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
    <p className="mt-12 font-mono text-[13px] text-ink-faint">
      Next: <span className="text-ansi-yellow">`steal this setup`</span>
    </p>
  </SlideFrame>
);
