"use client";

import { useEffect, useRef, useState, useTransition, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";

const LOCALES = [
  { code: "es", name: "Español" },
  { code: "en", name: "English" },
  { code: "it", name: "Italiano" },
] as const;

// LocaleToggle is a custom language menu: the box shows only the active locale, and switching keeps the scroll position.
export function LocaleToggle() {
  const router = useRouter();
  const pathname = usePathname();
  const current = useLocale();
  const t = useTranslations("landing.a11y");
  const [pending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(0, LOCALES.findIndex((l) => l.code === current));

  // While open: focus the active language, and close on any press outside.
  useEffect(() => {
    if (!open) return;
    itemRefs.current[activeIndex]?.focus({ preventScroll: true });
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, activeIndex]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  };

  const switchLocale = (locale: (typeof LOCALES)[number]["code"]) => {
    close();
    if (locale === current || pending) return;
    const y = window.scrollY;
    startTransition(() => {
      router.replace(pathname, { locale, scroll: false });
      requestAnimationFrame(() => window.scrollTo({ top: y, behavior: "auto" }));
    });
  };

  const onMenuKeyDown = (e: KeyboardEvent) => {
    const last = LOCALES.length - 1;
    const index = itemRefs.current.findIndex((el) => el === document.activeElement);
    const targets: Record<string, number> = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowUp: index <= 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    if (e.key in targets) {
      e.preventDefault();
      itemRefs.current[targets[e.key]]?.focus();
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${t("language")}: ${LOCALES[activeIndex].name}`}
        disabled={pending}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className={`flex h-9 items-center gap-1.5 rounded-[4px] border px-2.5 font-data text-xs outline-none transition-colors hover:border-site-text hover:text-site-text focus-visible:border-site-accent disabled:opacity-60 ${
          open ? "border-site-text text-site-text" : "border-site-line text-site-muted"
        }`}>
        <span className="uppercase">{LOCALES[activeIndex].code}</span>
        <ChevronDown
          aria-hidden
          className={`size-3.5 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open ? (
        <div
          role="menu"
          aria-label={t("language")}
          onKeyDown={onMenuKeyDown}
          className="absolute right-0 top-full z-50 mt-2 w-44 rounded-[4px] border border-site-line bg-site-bg p-1 shadow-lg shadow-black/10 transition duration-150 starting:-translate-y-1 starting:opacity-0 motion-reduce:transition-none dark:shadow-black/40">
          {LOCALES.map(({ code, name }, i) => {
            const active = i === activeIndex;
            return (
              <button
                key={code}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                tabIndex={-1}
                lang={code}
                onClick={() => switchLocale(code)}
                className={`flex min-h-10 w-full items-center gap-3 rounded-[2px] px-3 text-left text-sm outline-none transition-colors hover:bg-site-line/50 hover:text-site-text focus-visible:bg-site-line/50 focus-visible:text-site-text ${
                  active ? "text-site-text" : "text-site-muted"
                }`}>
                <span className="w-5 font-data text-xs uppercase text-site-dim">{code}</span>
                <span className="flex-1">{name}</span>
                {active ? <Check aria-hidden className="size-4 text-site-accent" /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
