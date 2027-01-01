import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }

  const messages = (await import(`./${locale}.json`)).default;

  // Italian only covers the home page; the legacy namespaces (old chrome, case studies) fall back to English.
  return {
    locale,
    messages: locale === "it" ? { ...(await import("./en.json")).default, ...messages } : messages,
  };
});
