import type { ReactNode } from "react";

interface Props {
  title: string;
  children: ReactNode;
}

/** A small uppercase caption over a bordered list; `children` are the <li> rows. */
export const TitledPanel = ({ title, children }: Props) => (
  <section className="min-w-0">
    <h3 className="font-mono text-[11px] tracking-wide text-ink-faint uppercase">{title}</h3>
    <ul className="mt-3 flex flex-col divide-y divide-line rounded-lg border border-line bg-panel">{children}</ul>
  </section>
);
