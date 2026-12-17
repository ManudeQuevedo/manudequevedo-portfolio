import { getLocale, getTranslations } from "next-intl/server";

const EMAIL = "manu@noctra.studio";

// Contact closes the page: a direct line for everything that is not a client project, plus a static oversized name.
export async function Contact() {
  const t = await getTranslations("site.contact");
  const locale = await getLocale();

  return (
    <footer id="contact" className="overflow-hidden border-t border-site-line">
      <div className="mx-auto max-w-[1200px] px-5 pt-20 md:px-8 md:pt-28">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <p className="font-data text-xs uppercase tracking-[0.14em] text-site-dim md:col-span-3">
            <span className="text-site-accent">06</span> / {t("label")}
          </p>
          <div className="md:col-span-9">
            <h2 className="max-w-[24ch] text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.02em]">
              {t("title")}
            </h2>
            <p className="mt-5 max-w-[56ch] text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-[1.55] text-site-muted">
              {t("body")}
            </p>
            <ul className="mt-10 border-t border-site-line">
              {[
                { label: t("email"), value: EMAIL, href: `mailto:${EMAIL}` },
                { label: t("linkedin"), value: "linkedin.com/in/manuelmatus", href: "https://linkedin.com/in/manuelmatus", external: true },
                { label: t("cv"), value: "PDF", href: `/api/cv?locale=${locale}` },
              ].map((row) => (
                <li key={row.label} className="border-b border-site-line">
                  <a
                    href={row.href}
                    {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-site-accent">
                    <span className="font-data text-xs uppercase tracking-wider text-site-dim">{row.label}</span>
                    <span className="text-lg tracking-tight">
                      {row.value} <span className="text-site-dim group-hover:text-site-accent">→</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <p
        aria-hidden
        className="mt-20 select-none whitespace-nowrap text-center text-[clamp(2.5rem,10.6vw,10rem)] font-bold leading-[0.85] tracking-[-0.04em] text-site-text/[0.06]">
        Manu de Quevedo
      </p>
      <div className="mx-auto max-w-[1200px] px-5 py-6 font-data text-xs text-site-dim md:px-8">{t("rights")}</div>
    </footer>
  );
}
