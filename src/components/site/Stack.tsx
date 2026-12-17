import { getTranslations } from "next-intl/server";
import { Section } from "./Section";

// Knowledge map: what I know (grouped), what I'm learning now, and where I'm aiming. No self-rated levels.
const KNOWN = {
  frontend: ["React", "Next.js", "TypeScript", "JavaScript ES6+", "TailwindCSS", "Framer Motion", "GSAP", "Figma", "WCAG / A11y", "Web Performance"],
  ai: ["LLMs", "Prompt Engineering", "RAG", "AI Agents", "AI Workflow Automation"],
  cloud: ["GCP", "Vercel", "Supabase", "PostgreSQL", "MongoDB"],
  security: ["OWASP Top 10", "CSP", "XSS", "CSRF"],
  tools: ["Git", "GitLab", "Splunk", "Grafana", "Jira", "Agile / Scrum"],
} as const;
const LEARNING = ["AWS", "Cloudflare Workers", "Docker", "Kubernetes"] as const;
const ORDER = ["frontend", "ai", "cloud", "security", "tools"] as const;

export async function Stack() {
  const t = await getTranslations("site.stack");
  const nextItems = t.raw("nextItems") as string[];

  return (
    <Section id="stack" index="03" label={t("label")} title={t("title")} intro={t("intro")}>
      <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div>
          <h3 className="border-b border-site-line pb-3 font-data text-xs uppercase tracking-[0.14em] text-site-dim">
            {t("known")}
          </h3>
          <dl>
            {ORDER.map((key) => (
              <div key={key} className="grid gap-3 border-b border-site-line py-5 sm:grid-cols-[130px_1fr] sm:gap-6">
                <dt className={`font-data text-xs uppercase tracking-[0.14em] ${key === "ai" ? "text-site-accent" : "text-site-dim"}`}>
                  {t(`categories.${key}`)}
                </dt>
                <dd className="flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
                  {KNOWN[key].map((name) => (
                    <span key={name}>{name}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-12">
          <div>
            <h3 className="border-b border-site-line pb-3 font-data text-xs uppercase tracking-[0.14em] text-site-accent">
              {t("learning")}
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {LEARNING.map((name) => (
                <li
                  key={name}
                  className="flex items-center gap-2 rounded-[4px] border border-site-line bg-site-surface px-3 py-1.5 text-[14px]">
                  <span aria-hidden className="size-1.5 rounded-full bg-site-accent" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="border-b border-site-line pb-3 font-data text-xs uppercase tracking-[0.14em] text-site-dim">
              {t("next")}
            </h3>
            <ol className="mt-2">
              {nextItems.map((item, i) => (
                <li key={item} className="flex gap-4 border-b border-site-line py-4 text-[15px] leading-[1.5] text-site-muted">
                  <span className="font-data text-xs text-site-accent">{String(i + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Section>
  );
}
