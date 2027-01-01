// Static assets and project metadata for the landing page redesign.

// Marquee rows: small 840px thumbnails of the project screenshots (tiles render at 420px), mixed across projects.
export const MARQUEE_ROW_ONE = [
  "/projects/marquee/bridge-hero.webp",
  "/projects/marquee/woodax-hero.webp",
  "/projects/marquee/cnc-hero.webp",
  "/projects/marquee/noctra-hero.webp",
  "/projects/marquee/woodax-recent.webp",
  "/projects/marquee/cnc-machine.webp",
];

export const MARQUEE_ROW_TWO = [
  "/projects/marquee/bridge-services.webp",
  "/projects/marquee/noctra-ops.webp",
  "/projects/marquee/woodax-gallery.webp",
  "/projects/marquee/cnc-materials.webp",
  "/projects/marquee/bridge-calculator.webp",
  "/projects/marquee/noctra-thesis.webp",
];

export type LocalizedValue = { es: string; en: string };

export interface LandingProject {
  slug: string;
  name: string;
  category: "client" | "own" | "product";
  // Screenshot (1280x800) and live URL in each locale, so the portfolio shows the site in the visitor's language.
  image: LocalizedValue;
  link: LocalizedValue;
  // Slug of the full case study on noctra.studio/{locale}/work, when there is one.
  caseStudy?: string;
}

const card = (name: string): LocalizedValue => ({
  es: `/projects/card/${name}-hero.webp`,
  en: `/projects/card/${name}-hero-en.webp`,
});

// Curated list for the portfolio: five client projects (Woodax Design and its CNC site count as one), my own studio and two products.
export const LANDING_PROJECTS: LandingProject[] = [
  {
    slug: "bridge-capital",
    caseStudy: "bridge-capital",
    name: "Bridge Capital",
    category: "client",
    // The live site is Spanish-only for now, so both locales use the Spanish capture.
    image: { es: "/projects/card/bridge-hero.webp", en: "/projects/card/bridge-hero.webp" },
    link: { es: "https://bridgecapital.mx", en: "https://bridgecapital.mx" },
  },
  {
    slug: "woodax-design",
    caseStudy: "woodax-design",
    name: "Woodax Design",
    category: "client",
    image: card("woodax"),
    link: { es: "https://woodax.design", en: "https://woodax.design/en" },
  },
  {
    slug: "4all",
    caseStudy: "4all",
    name: "4all",
    category: "client",
    image: card("4all"),
    link: { es: "https://www.4all.life/es", en: "https://www.4all.life/en" },
  },
  {
    slug: "dyma-group",
    caseStudy: "dyma-group",
    name: "Dyma Group",
    category: "client",
    image: card("dyma"),
    link: { es: "https://dymagroup.com.mx/es", en: "https://dymagroup.com.mx/en" },
  },
  {
    slug: "clover-and-tread",
    caseStudy: "clover-tread",
    name: "Clover & Tread",
    category: "client",
    image: card("clover"),
    link: { es: "https://www.cloverandtread.com/es", en: "https://www.cloverandtread.com/en" },
  },
  {
    slug: "noctra-studio",
    name: "Noctra Studio",
    category: "own",
    image: card("noctra"),
    link: { es: "https://www.noctra.studio/es", en: "https://www.noctra.studio/en" },
  },
  {
    slug: "melior",
    name: "Melior",
    category: "product",
    image: card("melior"),
    link: { es: "https://melior.live/es", en: "https://melior.live/en" },
  },
  {
    slug: "abre-la-puerta",
    name: "Abre la Puerta",
    category: "product",
    image: card("abrelapuerta"),
    link: { es: "https://www.abrelapuerta.org", en: "https://www.abrelapuerta.org/en" },
  },
];
