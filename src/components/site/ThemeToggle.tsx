"use client";

import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import { Moon, Sun } from "lucide-react";

// ThemeToggle flips light/dark. Both icons are always rendered and CSS shows the right one, so there is no hydration flash.
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const t = useTranslations("site.header");

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label={t("theme")}
      title={t("theme")}
      className="grid size-9 place-items-center rounded-[4px] border border-site-line text-site-muted transition-colors hover:border-site-text hover:text-site-text">
      <Sun aria-hidden className="size-4 dark:hidden" />
      <Moon aria-hidden className="hidden size-4 dark:block" />
    </button>
  );
}
