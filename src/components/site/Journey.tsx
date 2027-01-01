"use client";

import { useTranslations } from "next-intl";
import { JourneyList } from "./JourneyList";
import { Section } from "./Section";

type Items = Parameters<typeof JourneyList>[0]["items"];

// Journey is the career as a ledger: one row per role, expanding one at a time for the long version.
export function Journey() {
  const t = useTranslations("site.journey");
  const exp = useTranslations("experience");
  const items = Object.values(exp.raw("items") as Record<string, Items[number]>);

  return (
    <Section id="journey" index="02" label={t("label")} title={t("title")} intro={exp("intro")}>
      <JourneyList items={items} founderLabel={t("founder")} />
    </Section>
  );
}
