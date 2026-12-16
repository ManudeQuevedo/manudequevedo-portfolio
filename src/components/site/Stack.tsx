import { getTranslations } from "next-intl/server";
import { skills } from "@/lib/data";
import { Section } from "./Section";

type Level = "expert" | "proficient" | "familiar" | "learning";
const SEGMENTS: Record<Level, number> = { expert: 4, proficient: 3, familiar: 2, learning: 1 };
const CATEGORIES = ["frontend", "cloud", "security", "ai", "tools"] as const;

// Stack groups skills by area with a 4-segment level bar. Anything still being learned is flagged in the accent colour.
export async function Stack() {
  const t = await getTranslations("site.stack");
  const cat = await getTranslations("skills.categories");

  return (
    <Section id="stack" index="03" label={t("label")} title={t("title")} intro={t("intro")}>
      <div className="grid gap-x-12 gap-y-14 lg:grid-cols-2">
        {CATEGORIES.map((key) => (
          <div key={key}>
            <h3 className="border-b border-site-line pb-3 font-data text-xs uppercase tracking-[0.14em] text-site-dim">
              {cat(key)}
            </h3>
            <ul>
              {skills[key].map((skill) => {
                const level = skill.level as Level | null;
                const learning = level === "learning";
                return (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between gap-4 border-b border-site-line py-3 text-[15px]">
                    <span className="flex items-center gap-2">
                      {skill.name}
                      {learning ? <span aria-hidden className="size-1.5 rounded-full bg-site-accent" /> : null}
                    </span>
                    {level ? (
                      <span className="flex items-center gap-3">
                        <span className={`font-data text-[11px] ${learning ? "text-site-accent" : "text-site-dim"}`}>
                          {t(`levels.${level}`)}
                        </span>
                        <span aria-hidden className="flex gap-0.5">
                          {[0, 1, 2, 3].map((n) => (
                            <span
                              key={n}
                              className={`h-3 w-1.5 rounded-[1px] ${
                                n < SEGMENTS[level] ? (learning ? "bg-site-accent" : "bg-site-text") : "bg-site-line"
                              }`}
                            />
                          ))}
                        </span>
                      </span>
                    ) : (
                      <span className="font-data text-[11px] text-site-dim">{t("practical")}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
