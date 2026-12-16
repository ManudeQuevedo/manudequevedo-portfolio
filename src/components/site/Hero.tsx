import Image from "next/image";
import { getTranslations } from "next-intl/server";

// Hero opens the professional autobiography: a greeting, one sentence that carries the whole arc, and a portrait. Nothing to sell, nothing to animate.
export async function Hero() {
  const t = await getTranslations("site.hero");

  return (
    <section id="top" className="mx-auto max-w-[1200px] px-5 pt-14 md:px-8 md:pt-20">
      <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="pb-4 lg:col-span-7 lg:pb-24">
          <p className="font-data text-xs uppercase tracking-[0.14em] text-site-dim">{t("eyebrow")}</p>
          <h1 className="mt-6 text-[clamp(2.75rem,1.2rem+6vw,5.5rem)] font-medium leading-[1] tracking-[-0.035em]">
            {t("title")}
          </h1>
          <p className="mt-8 max-w-[24ch] text-[clamp(1.5rem,1.05rem+1.6vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] text-site-muted">
            {t("arc")}
          </p>
          <a
            href="#profile"
            className="mt-12 inline-flex items-center gap-3 rounded-[4px] bg-site-text px-5 py-3 text-sm font-medium text-site-bg transition-opacity hover:opacity-85">
            {t("cta")} <span aria-hidden>↓</span>
          </a>
        </div>

        <div className="lg:col-span-5">
          <Image
            src="/manu-portrait.webp"
            alt={t("alt")}
            width={1004}
            height={1008}
            priority
            sizes="(min-width: 1024px) 480px, 90vw"
            className="mx-auto h-auto w-full max-w-[420px] select-none lg:ml-auto lg:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
