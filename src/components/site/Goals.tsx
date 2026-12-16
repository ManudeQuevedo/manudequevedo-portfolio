import { getTranslations } from "next-intl/server";
import { Section } from "./Section";

interface Horizon {
  title: string;
  horizon: string;
  items: string[];
}

// Goals are two plain columns: what I'm after in the next year, and in the next three to five.
export async function Goals() {
  const t = await getTranslations("site.goals");
  const columns = [t.raw("short") as Horizon, t.raw("long") as Horizon];

  return (
    <Section id="goals" index="04" label={t("label")} title={t("title")} intro={t("intro")}>
      <div className="grid gap-px overflow-hidden rounded-[4px] border border-site-line bg-site-line md:grid-cols-2">
        {columns.map((col) => (
          <div key={col.title} className="bg-site-bg p-6 md:p-8">
            <div className="flex items-baseline justify-between gap-4 border-b border-site-line pb-4">
              <h3 className="text-lg font-medium tracking-tight">{col.title}</h3>
              <span className="font-data text-xs text-site-dim">{col.horizon}</span>
            </div>
            <ol className="mt-6 space-y-5">
              {col.items.map((item, i) => (
                <li key={item} className="grid grid-cols-[28px_1fr] gap-3 text-[15px] leading-relaxed text-site-muted">
                  <span className="font-data text-xs text-site-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Section>
  );
}
