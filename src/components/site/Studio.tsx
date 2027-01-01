import { getLocale, getTranslations } from "next-intl/server";

// Studio is the one contrasted block: every client collaboration is redirected to Noctra Studio from here.
export async function Studio() {
  const t = await getTranslations("site.studio");
  const services = await getTranslations("landing.services");
  const locale = await getLocale();
  const items = services.raw("items") as { name: string }[];

  return (
    <section id="studio" className="border-t border-site-line">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <div className="rounded-[4px] border border-site-accent/25 bg-site-studio p-8 md:p-14">
          <p className="font-data text-xs uppercase tracking-[0.14em] text-site-accent">{t("label")}</p>
          <h2 className="mt-6 max-w-[20ch] text-[clamp(1.75rem,1.2rem+2.4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em]">
            {t("title")}
          </h2>
          <p className="mt-6 max-w-[58ch] text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-[1.55] text-site-studio-text">
            {t("body")}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-6">
            <a
              href={`https://noctra.studio/${locale === "es" ? "es" : "en"}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[4px] bg-site-accent px-5 py-3 text-sm font-medium text-site-on-accent transition-opacity hover:opacity-85">
              {t("cta")} ↗
            </a>
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 font-data text-xs text-site-dim">{t("servicesLabel")}</span>
              {items.map((s) => (
                <span
                  key={s.name}
                  className="rounded-[4px] border border-site-accent/25 px-2 py-1 font-data text-[11px] text-site-studio-text">
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
