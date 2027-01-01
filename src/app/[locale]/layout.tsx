import { getMessages, getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ThemeProvider } from "next-themes";
import { routing } from "@/i18n/routing";
import { LocaleProvider, type Locale } from "@/components/providers/LocaleProvider";

// The apex domain redirects to www, and link previews are cached by this URL, so it has to be the final one.
const SITE_URL = "https://www.manudequevedo.com";
// Bump when the icons change: browsers keep favicons for a long time.
const ICON_VERSION = "2";
const OG_LOCALES: Record<string, string> = { es: "es_MX", en: "en_US", it: "it_IT" };

// generateMetadata builds the per-locale SEO and link-preview (Open Graph / X card) tags.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!routing.locales.includes(locale as any)) return {};

  const t = await getTranslations({ locale, namespace: "landing.meta" });
  const title = t("title");
  const description = t("description");
  const url = `${SITE_URL}/${locale}`;
  const image = {
    url: `${SITE_URL}/og/manu-de-quevedo-${locale}.png`,
    width: 1200,
    height: 630,
    type: "image/png",
    alt: t("ogAlt"),
  };

  return {
    title,
    description,
    icons: {
      icon: [
        { url: `/favicon.ico?v=${ICON_VERSION}`, sizes: "16x16 32x32 48x48" },
        { url: `/favicon.svg?v=${ICON_VERSION}`, type: "image/svg+xml" },
      ],
      apple: `/apple-touch-icon.png?v=${ICON_VERSION}`,
    },
    alternates: {
      canonical: url,
      languages: { es: `${SITE_URL}/es`, en: `${SITE_URL}/en`, it: `${SITE_URL}/it` },
    },
    openGraph: {
      type: "website",
      siteName: "Manu de Quevedo",
      title,
      description,
      url,
      locale: OG_LOCALES[locale],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

// LocaleLayout wires translations for every localized page; page chrome lives in each route.
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="antialiased font-body bg-dark text-primary" style={{ backgroundColor: "#0a0a0a" }}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <LocaleProvider locale={locale as Locale} messages={messages}>
            {children}
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
