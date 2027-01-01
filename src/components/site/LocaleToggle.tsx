"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";

const LOCALES = ["es", "en", "it"] as const;

// LocaleToggle swaps ES/EN/IT in place, keeping the scroll position.
export function LocaleToggle() {
  const router = useRouter();
  const pathname = usePathname();
  const current = useLocale();
  const t = useTranslations("landing.a11y");
  const [pending, startTransition] = useTransition();

  const switchLocale = (locale: (typeof LOCALES)[number]) => {
    if (locale === current || pending) return;
    const y = window.scrollY;
    startTransition(() => {
      router.replace(pathname, { locale, scroll: false });
      requestAnimationFrame(() => window.scrollTo({ top: y, behavior: "auto" }));
    });
  };

  return (
    <div role="group" aria-label={t("language")} className="flex items-center font-data sm:gap-1 text-xs uppercase">
      {LOCALES.map((locale, i) => (
        <span key={locale} className="flex items-center sm:gap-1">
          {i > 0 ? <span className="text-site-dim">/</span> : null}
          <button
            type="button"
            onClick={() => switchLocale(locale)}
            disabled={pending}
            aria-current={current === locale ? "true" : undefined}
            className={`min-w-6! px-1 py-2 transition-colors hover:text-site-text ${
              current === locale ? "text-site-text" : "text-site-dim"
            }`}>
            {locale}
          </button>
        </span>
      ))}
    </div>
  );
}
