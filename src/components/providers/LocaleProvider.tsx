"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { NextIntlClientProvider, type AbstractIntlMessages } from "next-intl";
import { routing } from "@/i18n/routing";

export type Locale = (typeof routing.locales)[number];

interface LocaleContextValue {
  switchLocale: (locale: Locale) => Promise<void>;
  preloadLocales: () => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

const loadMessages = async (locale: Locale): Promise<AbstractIntlMessages> =>
  (await import(`@/i18n/${locale}.json`)).default;

const isLocale = (value: string): value is Locale => routing.locales.includes(value as Locale);

// The block the visitor is reading: the innermost page element around the upper third of the screen.
function findAnchor() {
  return (
    document
      .elementsFromPoint(window.innerWidth / 2, window.innerHeight / 3)
      .find((el) => el.closest("main, footer") && !el.closest("header") && el.tagName !== "MAIN") ?? null
  );
}

// LocaleProvider changes the language in place: it swaps the messages on the client and rewrites the URL, so nothing remounts
// (open items, focus, theme and images stay) and the block being read keeps its position. Each URL is still rendered on the server.
export function LocaleProvider({
  locale: initialLocale,
  messages: initialMessages,
  children,
}: {
  locale: Locale;
  messages: AbstractIntlMessages;
  children: ReactNode;
}) {
  const [active, setActive] = useState({ locale: initialLocale, messages: initialMessages });
  const wanted = useRef<Locale>(initialLocale);
  const anchor = useRef<{ el: Element; section: Element | null; top: number; sectionTop: number } | null>(null);

  const apply = useCallback(async (locale: Locale, updateUrl: boolean) => {
    if (locale === wanted.current) return;
    const previous = wanted.current;
    wanted.current = locale;

    let messages: AbstractIntlMessages;
    try {
      messages = await loadMessages(locale);
    } catch {
      wanted.current = previous;
      if (updateUrl) window.location.assign(`/${locale}${window.location.hash}`);
      return;
    }
    // A newer choice won while this one was loading.
    if (wanted.current !== locale) return;

    const el = window.scrollY > 0 && updateUrl ? findAnchor() : null;
    if (el) {
      const section = el.closest("section, footer");
      anchor.current = {
        el,
        section,
        top: el.getBoundingClientRect().top,
        sectionTop: section?.getBoundingClientRect().top ?? 0,
      };
      document.documentElement.style.overflowAnchor = "none";
    }

    setActive({ locale, messages });
    if (updateUrl) window.history.replaceState(null, "", `/${locale}${window.location.search}${window.location.hash}`);
  }, []);

  // Runs before paint, so the correction for longer or shorter text is never visible.
  useLayoutEffect(() => {
    document.documentElement.lang = active.locale;
    const meta = (active.messages.landing as { meta?: { title: string; description: string } } | undefined)?.meta;
    if (meta) {
      document.title = meta.title;
      document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    }

    const saved = anchor.current;
    if (!saved) return;
    anchor.current = null;
    const delta = saved.el.isConnected
      ? saved.el.getBoundingClientRect().top - saved.top
      : saved.section
        ? saved.section.getBoundingClientRect().top - saved.sectionTop
        : 0;
    if (delta) window.scrollBy({ top: delta, behavior: "instant" });
    requestAnimationFrame(() => document.documentElement.style.removeProperty("overflow-anchor"));
  }, [active]);

  // Back and forward can land on a URL in another language.
  useEffect(() => {
    const onPopState = () => {
      const locale = window.location.pathname.split("/")[1];
      if (isLocale(locale)) void apply(locale, false);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [apply]);

  const switchLocale = useCallback((locale: Locale) => apply(locale, true), [apply]);
  const preloadLocales = useCallback(() => {
    routing.locales.forEach((locale) => void loadMessages(locale).catch(() => {}));
  }, []);

  return (
    <LocaleContext.Provider value={{ switchLocale, preloadLocales }}>
      <NextIntlClientProvider locale={active.locale} messages={active.messages} timeZone="America/Mexico_City">
        {children}
      </NextIntlClientProvider>
    </LocaleContext.Provider>
  );
}

export function useLocaleSwitch() {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("useLocaleSwitch must be used inside LocaleProvider");
  return value;
}
