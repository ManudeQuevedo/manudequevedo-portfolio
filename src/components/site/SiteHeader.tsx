"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { LocaleToggle } from "./LocaleToggle";
import { ThemeToggle } from "./ThemeToggle";

const SECTIONS = ["profile", "journey", "stack", "goals", "projects"] as const;

// LocalTime shows the current time in Querétaro. It renders only after mount so server and client never disagree.
function LocalTime() {
  const locale = useLocale();
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat(locale === "es" ? "es-MX" : "en-US", {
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
    <span className="hidden items-center gap-2 font-data text-xs text-site-dim sm:flex">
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
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 py-3 md:px-8">
        <div className="flex min-w-0 items-center gap-5">
          <a href="#top" className="whitespace-nowrap text-sm font-bold tracking-tight sm:text-[15px]">
            Manu de Quevedo
          </a>
          <LocalTime />
        </div>

        <nav aria-label={t("header.menu")} className="hidden items-center gap-6 md:flex">
          {SECTIONS.map((key) => (
            <a
              key={key}
              href={`#${key}`}
              className="text-sm text-site-muted transition-colors hover:text-site-text">
              {t(`nav.${key}`)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <LocaleToggle />
          <ThemeToggle />
          <a
            href={`https://noctra.studio/${locale}`}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap rounded-[4px] border border-site-line px-3 py-2 text-sm transition-colors hover:border-site-accent hover:text-site-accent">
            Noctra<span className="hidden sm:inline"> Studio</span> ↗
          </a>
        </div>
      </div>

      <nav
        aria-label={t("header.menu")}
        className="flex gap-5 overflow-x-auto border-t border-site-line px-5 py-2 md:hidden [scrollbar-width:none]">
        {SECTIONS.map((key) => (
          <a key={key} href={`#${key}`} className="shrink-0 py-1 text-sm text-site-muted">
            {t(`nav.${key}`)}
          </a>
        ))}
      </nav>
    </header>
  );
}
