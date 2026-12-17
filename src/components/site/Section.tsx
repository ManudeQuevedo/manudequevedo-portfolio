import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  index: string;
  label: string;
  title: string;
  intro?: string;
  children: ReactNode;
}

// Section is the repeated frame: hairline on top, mono "01 / Label" on the left, sentence-case title on the right.
export function Section({ id, index, label, title, intro, children }: SectionProps) {
  return (
    <section id={id} className="border-t border-site-line">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-3">
            <p className="font-data text-xs uppercase tracking-[0.14em] text-site-dim">
              <span className="text-site-accent">{index}</span> / {label}
            </p>
          </div>
          <div className="md:col-span-9">
            <h2 className="max-w-[22ch] text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.02em]">
              {title}
            </h2>
            {intro ? (
              <p className="mt-5 max-w-[56ch] text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-[1.55] text-site-muted">
                {intro}
              </p>
            ) : null}
            <div className="mt-12 md:mt-16">{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
