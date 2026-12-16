import { getTranslations } from "next-intl/server";

// Hero is a personal introduction, not a pitch: a greeting, a short story, and a "right now" card. No sales links, no motion.
export async function Hero() {
  const t = await getTranslations("site");
  const stats = await getTranslations("about.identity");
  const rows = t.raw("now.rows") as { k: string; v: string }[];
  const statKeys = ["years", "projects", "industries", "agency"] as const;

  return (
    <section id="top" className="mx-auto max-w-[1200px] px-5 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="font-data text-xs uppercase tracking-[0.14em] text-site-dim">{t("hero.eyebrow")}</p>
          <h1 className="mt-6 text-[clamp(2.75rem,1.2rem+6vw,5.5rem)] font-medium leading-[1] tracking-[-0.035em]">
            {t("hero.title")}
          </h1>
          <p className="mt-6 max-w-[26ch] text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.02em] text-site-dim">
            {t("hero.muted")}
          </p>
          <p className="mt-8 max-w-[54ch] text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-[1.55] text-site-muted">
            {t("hero.body")}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#profile"
              className="rounded-[4px] bg-site-text px-5 py-3 text-sm font-medium text-site-bg transition-opacity hover:opacity-85">
              {t("hero.ctaPrimary")} ↓
            </a>
            <a
              href="#journey"
              className="rounded-[4px] border border-site-line px-5 py-3 text-sm transition-colors hover:border-site-text">
              {t("hero.ctaSecondary")} ↓
            </a>
          </div>
        </div>

        <aside aria-label={t("now.title")} className="lg:col-span-5">
          <div className="rounded-[4px] border border-site-line bg-site-surface">
            <div className="flex items-center gap-2 border-b border-site-line px-5 py-3 font-data text-xs uppercase tracking-[0.14em] text-site-dim">
              <span aria-hidden className="size-1.5 rounded-full bg-site-accent" />
              {t("now.title")}
            </div>
            <dl className="divide-y divide-site-line">
              {rows.map((row) => (
                <div key={row.k} className="grid grid-cols-[110px_1fr] gap-4 px-5 py-3.5 text-sm">
                  <dt className="font-data text-xs uppercase tracking-wider text-site-dim">{row.k}</dt>
                  <dd className="text-site-text">{row.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>

      <dl className="mt-20 grid grid-cols-2 gap-y-10 border-t border-site-line pt-10 md:grid-cols-4">
        {statKeys.map((key) => (
          <div key={key}>
            <dt className="font-data text-xs uppercase tracking-wider text-site-dim">{stats(`${key}.label`)}</dt>
            <dd className="mt-3 text-4xl font-medium tracking-tight">{stats(`${key}.number`)}</dd>
            <dd className="mt-2 max-w-[24ch] text-sm leading-snug text-site-muted">{stats(`${key}.context`)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
