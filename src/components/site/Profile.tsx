import { getTranslations } from "next-intl/server";
import { Section } from "./Section";

// Profile lists the working principles as a plain numbered grid.
export async function Profile() {
  const t = await getTranslations("site.profile");
  const principles = t.raw("principles") as { number: string; title: string; body: string }[];

  return (
    <Section id="profile" index="01" label={t("label")} title={t("title")} intro={t("intro")}>
      <ol className="grid gap-px overflow-hidden rounded-[4px] border border-site-line bg-site-line sm:grid-cols-2">
        {principles.map((p) => (
          <li key={p.number} className="bg-site-bg p-6 md:p-8">
            <span className="font-data text-xs text-site-accent">{p.number}</span>
            <h3 className="mt-4 text-lg font-medium leading-snug tracking-tight">{p.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-site-muted">{p.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
