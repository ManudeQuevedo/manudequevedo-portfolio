"use client";

import { useLocale, useTranslations } from "next-intl";
import { LANDING_PROJECTS } from "@/lib/landing";
import { Section } from "./Section";

const LINK = "inline-flex min-h-6 items-center underline-offset-4 transition-colors hover:text-site-text hover:underline";

// Projects is an editorial list: the problem and what I did about it, with the live site and the full case study one click away.
export function Projects() {
  const current = useLocale();
  // Project sites exist in Spanish and English only; every other locale gets the English one.
  const locale = current === "es" ? "es" : "en";
  const t = useTranslations("site.projects");
  const cat = useTranslations("landing.projects.categories");

  return (
    <Section id="projects" index="02" label={t("label")} title={t("title")} intro={t("intro")}>
      <ul className="border-t border-site-line">
        {LANDING_PROJECTS.map((p, i) => (
          <li
            key={p.slug}
            className="group grid grid-cols-[32px_1fr] gap-x-4 border-b border-site-line py-8 md:grid-cols-[48px_1fr_220px] md:gap-x-8">
            <span className="font-data text-xs text-site-accent md:pt-2">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="text-2xl font-medium tracking-tight md:text-3xl">
                <a
                  href={p.link[locale]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-site-accent">
                  {p.name}
                </a>
              </h3>
              <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-site-muted">{t(`items.${p.slug}`)}</p>
              <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-data text-xs text-site-dim">
                <span className="inline-flex min-h-6 items-center">{cat(p.category)}</span>
                {p.caseStudy ? (
                  <a
                    href={`https://www.noctra.studio/${current}/work/${p.caseStudy}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t("case")}: ${p.name}`}
                    className={`text-site-accent ${LINK}`}>
                    {t("case")} ↗
                  </a>
                ) : null}
                <a
                  href={p.link[locale]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t("visit")}: ${p.name}`}
                  className={LINK}>
                  {t("visit")} ↗
                </a>
              </p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.image[locale]}
              alt=""
              loading="lazy"
              className="hidden aspect-[16/10] w-[220px] rounded-[4px] border border-site-line object-cover opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0 md:block"
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
