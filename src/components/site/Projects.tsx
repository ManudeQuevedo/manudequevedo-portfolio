import { getLocale, getTranslations } from "next-intl/server";
import { LANDING_PROJECTS } from "@/lib/landing";
import { Section } from "./Section";

// Projects is an editorial list: one row per project, thumbnail on the right, whole row is the link.
export async function Projects() {
  // Project sites exist in Spanish and English only; every other locale gets the English one.
  const locale = (await getLocale()) === "es" ? "es" : "en";
  const t = await getTranslations("site.projects");
  const cat = await getTranslations("landing.projects.categories");

  return (
    <Section id="projects" index="05" label={t("label")} title={t("title")} intro={t("intro")}>
      <ul className="border-t border-site-line">
        {LANDING_PROJECTS.map((p, i) => {
          const row = (
            <>
              <span className="font-data text-xs text-site-accent md:pt-2">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="block text-2xl font-medium tracking-tight transition-colors group-hover:text-site-accent md:text-3xl">
                  {p.name}
                </span>
                <span className="mt-2 block max-w-[46ch] text-[15px] leading-relaxed text-site-muted">
                  {t(`items.${p.slug}`)}
                </span>
                <span className="mt-4 flex items-center gap-4 font-data text-xs text-site-dim">
                  <span>{cat(p.category)}</span>
                  <span className="group-hover:text-site-text">{t("visit")} ↗</span>
                </span>
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.image[locale]}
                alt=""
                loading="lazy"
                className="hidden aspect-[16/10] w-[220px] rounded-[4px] border border-site-line object-cover opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0 md:block"
              />
            </>
          );
          const cls =
            "group grid grid-cols-[32px_1fr] gap-x-4 border-b border-site-line py-8 md:grid-cols-[48px_1fr_220px] md:gap-x-8";
          return (
            <li key={p.slug}>
              <a href={p.link[locale]} target="_blank" rel="noopener noreferrer" className={cls}>
                {row}
              </a>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
