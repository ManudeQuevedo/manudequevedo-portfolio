"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { LogoMark } from "@/components/ui/LogoMark";
import { LocaleToggle } from "./LocaleToggle";
import { ThemeToggle } from "./ThemeToggle";

const SECTIONS = ["profile", "journey", "stack", "goals", "projects"] as const;

// LocalTime shows the current time in Querétaro. It renders only after mount so server and client never disagree.
function LocalTime() {
  const locale = useLocale();
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat({ es: "es-MX", it: "it-IT" }[locale] ?? "en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "America/Mexico_City",
      }).format(new Date());
    const first = setTimeout(() => setTime(format()), 0);
    const id = setInterval(() => setTime(format()), 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [locale]);

  return (
    <span className="hidden items-center gap-2 font-data text-xs text-site-dim sm:flex lg:hidden xl:flex">
      <span aria-hidden className="size-1.5 rounded-full bg-site-accent" />
      Querétaro{time ? ` · ${time}` : ""}
    </span>
  );
}

// SiteHeader is a plain sticky bar: name, local time, section links, language, and the Noctra hand-off.
export function SiteHeader() {
  const t = useTranslations("site");
  const locale = useLocale();

  return (
    <header className="sticky top-0 z-40 border-b border-site-line bg-site-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-2 px-5 py-3 sm:gap-6 md:px-8">
        <div className="flex shrink-0 items-center gap-5">
          <a href="#top" aria-label="Manu de Quevedo" className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-bold tracking-tight sm:gap-2.5 sm:text-[15px]">
            <LogoMark className="shrink-0 sm:size-7" />
            <span>
              Manu<span className="max-[389px]:hidden"> de Quevedo</span>
            </span>
          </a>
          <LocalTime />
        </div>

        <nav aria-label={t("header.menu")} className="hidden items-center gap-6 lg:flex">
          {SECTIONS.map((key) => (
            <a
              key={key}
              href={`#${key}`}
              className="text-sm text-site-muted transition-colors hover:text-site-text">
              {t(`nav.${key}`)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-4">
          <LocaleToggle />
          <ThemeToggle />
          <a
            href={`https://noctra.studio/${locale === "es" ? "es" : "en"}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-[4px] border border-site-line px-2 py-2 sm:px-3 text-sm transition-colors hover:border-site-accent hover:text-site-accent">
            <span>
              Noctra<span className="hidden sm:inline"> Studio</span>
            </span>
            <span>↗</span>
          </a>
        </div>
      </div>

      <nav
        aria-label={t("header.menu")}
        className="flex gap-5 overflow-x-auto border-t border-site-line px-5 md:px-8 lg:hidden [scrollbar-width:none]">
        {SECTIONS.map((key) => (
          <a key={key} href={`#${key}`} className="inline-flex min-h-11 shrink-0 items-center text-sm text-site-muted">
            {t(`nav.${key}`)}
          </a>
        ))}
      </nav>
    </header>
  );
}
