import { getTranslations } from "next-intl/server";
import { Section } from "./Section";

interface Item {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  highlight?: string;
  details?: string[];
  tags?: string[];
}

// Journey is the career as a ledger: one row per role, native <details> for the long version.
export async function Journey() {
  const t = await getTranslations("site.journey");
  const exp = await getTranslations("experience");
  const items = Object.values(exp.raw("items") as Record<string, Item>);

  return (
    <Section id="journey" index="02" label={t("label")} title={t("title")} intro={exp("intro")}>
      <div className="border-t border-site-line">
        {items.map((item, i) => (
          <details key={item.company} className="group border-b border-site-line" open={i === 0}>
            <summary className="grid cursor-pointer grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-6 md:grid-cols-[170px_1fr_auto] md:items-baseline">
              <span className="order-2 font-data text-xs text-site-dim md:order-none md:col-start-1">
                {item.period}
              </span>
              <span className="order-1 col-span-1 md:order-none md:col-start-2">
                <span className="block text-lg font-medium tracking-tight">
                  {item.company}
                  {i === 0 ? (
                    <span className="ml-3 rounded-[4px] border border-site-accent/40 px-2 py-0.5 align-middle font-data text-[10px] uppercase tracking-wider text-site-accent">
                      {t("founder")}
                    </span>
                  ) : null}
                </span>
                <span className="mt-1 block text-[15px] text-site-muted">{item.role}</span>
              </span>
              <span
                aria-hidden
                className="order-1 row-span-2 self-start font-data text-lg text-site-dim transition-colors group-hover:text-site-text md:order-none md:col-start-3 md:row-span-1">
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">−</span>
              </span>
            </summary>

            <div className="grid gap-6 pb-8 md:grid-cols-[170px_1fr] md:gap-x-6">
              <p className="hidden font-data text-xs text-site-dim md:block">{item.location}</p>
              <div className="max-w-[68ch]">
                <p className="text-[15px] leading-relaxed text-site-muted">{item.description}</p>
                {item.highlight ? (
                  <p className="mt-4 border-l border-site-accent pl-4 text-[15px] leading-relaxed text-site-text">
                    {item.highlight}
                  </p>
                ) : null}
                {item.details?.length ? (
                  <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-site-muted">
                    {item.details.map((d) => (
                      <li key={d} className="flex gap-3">
                        <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-site-dim" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {item.tags?.length ? (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-[4px] border border-site-line px-2 py-1 font-data text-[11px] text-site-muted">
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}
