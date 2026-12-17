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

export interface LandingImage {
  src: string;
  position?: string;
}

export interface LandingProject {
  slug: string;
  name: string;
  category: "client" | "own" | "product";
  // [small top, small bottom, main]. The small ones are 840px thumbnails, the main one is 1280px.
  images: [LandingImage, LandingImage, LandingImage];
  link: string | null;
}

// Curated list for the portfolio: five client projects (Woodax Design and its CNC site count as one) plus my own studio.
export const LANDING_PROJECTS: LandingProject[] = [
  {
    slug: "bridge-capital",
    name: "Bridge Capital",
    category: "client",
    images: [
      { src: "/projects/marquee/bridge-calculator.webp", position: "center" },
      { src: "/projects/marquee/bridge-services.webp", position: "center" },
      { src: "/projects/card/bridge-hero.webp", position: "center" },
    ],
    link: "https://bridgecapital.mx",
  },
  {
    slug: "woodax-design",
    name: "Woodax Design",
    category: "client",
    images: [
      { src: "/projects/marquee/woodax-recent.webp", position: "center" },
      { src: "/projects/marquee/woodax-gallery.webp", position: "center" },
      { src: "/projects/card/woodax-hero.webp", position: "center" },
    ],
    link: "https://woodax.design",
  },
  {
    slug: "4all",
    name: "4all",
    category: "client",
    images: [{ src: "/projects/card/4all-hero.webp", position: "center" }, { src: "/projects/card/4all-hero.webp", position: "center" }, { src: "/projects/card/4all-hero.webp", position: "center" }],
    link: "https://4all.life",
  },
  {
    slug: "dyma-group",
    name: "Dyma Group",
    category: "client",
    images: [{ src: "/projects/card/dyma-hero.webp", position: "center" }, { src: "/projects/card/dyma-hero.webp", position: "center" }, { src: "/projects/card/dyma-hero.webp", position: "center" }],
    link: "https://dymagroup.com.mx",
  },
  {
    slug: "clover-and-tread",
    name: "Clover & Tread",
    category: "client",
    images: [{ src: "/projects/card/clover-hero.webp", position: "center" }, { src: "/projects/card/clover-hero.webp", position: "center" }, { src: "/projects/card/clover-hero.webp", position: "center" }],
    link: "https://cloverandtread.com",
  },
  {
    slug: "noctra-studio",
    name: "Noctra Studio",
    category: "own",
    images: [{ src: "/projects/card/noctra-hero.webp", position: "center" }, { src: "/projects/card/noctra-hero.webp", position: "center" }, { src: "/projects/card/noctra-hero.webp", position: "center" }],
    link: "https://noctra.studio",
  },
];
