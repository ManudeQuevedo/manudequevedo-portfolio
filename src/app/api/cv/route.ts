import { NextRequest } from "next/server";
import { PDFDocument, StandardFonts, rgb, type PDFPage, type PDFFont } from "pdf-lib";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Locale = "en" | "es";

type ResumeContent = {
  name: string;
  role: string;
  contact: string[];
  summary: string;
  skills: Array<{ category: string; items: string[] }>;
  experience: Array<{
    company: string;
    role: string;
    period: string;
    location: string;
    bullets: string[];
  }>;
  projects: Array<{
    name: string;
    role: string;
    bullets: string[];
  }>;
  education: string[];
  achievements: string[];
  labels: {
    summary: string;
    skills: string;
    experience: string;
    projects: string;
    education: string;
    achievements: string;
  };
};

const RESUME: Record<Locale, ResumeContent> = {
  en: {
    name: "MANUEL MATUS",
    role: "Frontend Engineer | React, Next.js & TypeScript | App Modernization & Migration",
    contact: [
      "Querétaro, Mexico",
      "[+52] 55 5500 0228",
      "manu@noctra.studio",
      "linkedin.com/in/manuelmatus",
    ],
    summary:
      "Frontend Engineer with 6+ years of experience specializing in large-scale application modernization and scalable UI systems. Expert in leading legacy migrations from AngularJS to React/Next.js and aligning high-fidelity design with engineering feasibility. Strong background in React, TypeScript, Next.js, AEM and ServiceNow enterprise ecosystems.",
    skills: [
      {
        category: "Frontend Core",
        items: [
          "React.js",
          "Next.js (App Router)",
          "TypeScript",
          "JavaScript (ES6+)",
          "HTML5",
          "CSS3",
        ],
      },
      {
        category: "AI & Agents",
        items: ["LLMs", "RAG", "AI Agents", "Prompt Engineering", "AI Workflow Automation"],
      },
      {
        category: "UI & Performance",
        items: [
          "TailwindCSS",
          "GSAP",
          "Framer Motion",
          "CSS Grid",
          "Figma",
          "Web Vitals Optimization",
        ],
      },
      {
        category: "Testing & Accessibility",
        items: ["Jest", "Mocha", "Axe DevTools", "WCAG 2.1 Compliance"],
      },
      {
        category: "DevOps & Platforms",
        items: [
          "Git",
          "Vercel",
          "Splunk",
          "Grafana",
          "Jira",
          "Agile/Scrum",
          "AEM",
          "ServiceNow (CSA)",
          "AWS (CloudWatch, EC2, S3)",
          "GitLab",
          "SQL",
        ],
      },
      {
        category: "Currently learning",
        items: ["AWS", "Cloudflare Workers", "Docker", "Kubernetes", "Cybersecurity (Google certificate)"],
      },
    ],
    experience: [
      {
        company: "Noctra Studio",
        role: "Founder & Lead Engineer",
        period: "Oct 2026 - Present",
        location: "Querétaro, Mexico",
        bullets: [
          "Founded a web studio for LATAM businesses (Next.js, TypeScript, TailwindCSS, Supabase, SEO/GEO); eight live projects: five for clients, the studio site and two products of my own.",
          "Building an in-house tooling ecosystem (Noctra Ops, Brand and Cal) that removes friction between the studio and its clients.",
        ],
      },
      {
        company: "Goldman Sachs (GSAM)",
        role: "L2 Support Engineer (AppBank, via Coforge)",
        period: "Apr 2026 - Present",
        location: "Querétaro, Mexico / Remote",
        bullets: [
          "Validate errors and debug application code and SQL databases across the AppBank division of Goldman Sachs Asset Management.",
          "Monitor and troubleshoot AWS workloads (CloudWatch, EC2, S3) and use Splunk and Grafana for observability and incident triage.",
          "Automate repetitive operational tasks with AI agents, reducing manual effort for the team.",
          "Contribute to application security, GitLab workflows and the UI/UX of the Advisor website.",
        ],
      },
      {
        company: "Tata Consultancy Services (TCS)",
        role: "UI Developer (AEM)",
        period: "Apr 2023 - Apr 2026",
        location: "Mexico / Remote",
        bullets: [
          "Supported the Publishing team during a large-scale AEM migration, acting as the technical bridge between content and development teams.",
          "Designed and implemented an onboarding and mentorship program from scratch: technical documentation and guides that reduced ramp-up time and recurring errors.",
          "Pre-diagnosed performance issues and bugs in AEM's React-based components, collaborating with developers to accelerate resolution.",
          "Conceptualized an internal knowledge base portal and designed its security architecture proposal, including SSO and role-based access control.",
        ],
      },
      {
        company: "Concentrix Catalyst",
        role: "Software Engineer / ServiceNow Developer",
        period: "Sep 2019 - Apr 2023",
        location: "Mexico / Hybrid",
        bullets: [
          "Executed migration of high-traffic modules from AngularJS to Angular 7/9, improving maintainability and responsiveness by 40%.",
          "Architected custom business logic for Incident and CMDB modules using JavaScript Business Rules and Script Includes.",
          "Increased unit-test coverage with Jest and Mocha, helping sustain 99.9% system stability during major refactors.",
        ],
      },
      {
        company: "Quiubas Mobile (acquired by Twilio)",
        role: "Frontend Engineer (Contract / Migration Project)",
        period: "Apr 2019 - Aug 2019",
        location: "Remote",
        bullets: [
          "Rewrote the entire client-side codebase from AngularJS to Functional React.js as a core migration contributor.",
          "Implemented React Hooks and modern state patterns, reducing bundle size by 30%.",
        ],
      },
    ],
    projects: [
      {
        name: "Bridge Capital",
        role: "Lead Designer & Full Stack Developer",
        bullets: [
          "Owned full product lifecycle from high-fidelity Figma UI/UX to production implementation with design-code parity.",
          "Built a high-precision interest-rate calculator in React for real-time ROI projections.",
          "Integrated browser-side PDF generation for exporting personalized financial projections.",
          "Implemented serverless lead capture with Resend and Vercel Functions for scalable communication.",
        ],
      },
      {
        name: "Woodax Design",
        role: "Brand, catalog site and CNC service site",
        bullets: ["Brand and catalog site for custom carpentry, plus a dedicated site for its CNC cutting service."],
      },
      {
        name: "4all",
        role: "Brand & website redesign",
        bullets: ["Redesigned the brand and website, and built custom email templates."],
      },
      {
        name: "Dyma Group",
        role: "Website redesign",
        bullets: ["Redesigned the site on a modern stack, with interactive renders."],
      },
      {
        name: "Clover & Tread",
        role: "Website redesign",
        bullets: ["Full website redesign for a marketing agency in Querétaro."],
      },
      {
        name: "Noctra Studio",
        role: "Own studio (founder)",
        bullets: ["Brand, website and in-house tools for my web studio serving businesses in LATAM."],
      },
    ],
    education: [
      "ServiceNow Certified System Administrator (CSA) | ServiceNow",
      "Web Development Bootcamp | Ironhack",
      "Professional Google Cybersecurity Certificate | Google (In Progress)",
    ],
    achievements: [
      "Led complex legacy-to-modern frontend migrations in enterprise environments.",
    ],
    labels: {
      summary: "Profile",
      skills: "Knowledge",
      experience: "Experience",
      projects: "Selected work",
      education: "Education",
      achievements: "Highlights",
    },
  },
  es: {
    name: "MANUEL MATUS",
    role: "Frontend Engineer | React, Next.js y TypeScript | Modernización y Migración de Apps",
    contact: [
      "Querétaro, México",
      "[+52] 55 5500 0228",
      "manu@noctra.studio",
      "linkedin.com/in/manuelmatus",
    ],
    summary:
      "Frontend Engineer con más de 6 años de experiencia en modernización de aplicaciones a gran escala y construcción de interfaces escalables. Especialista en migraciones complejas de AngularJS a React/Next.js y en conectar diseño de alta fidelidad con viabilidad técnica. Fuerte dominio de React, TypeScript y Next.js en entornos enterprise como AEM y ServiceNow.",
    skills: [
      {
        category: "Frontend Core",
        items: ["React.js", "Next.js (App Router)", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3"],
      },
      {
        category: "IA y Agentes",
        items: ["LLMs", "RAG", "AI Agents", "Prompt Engineering", "AI Workflow Automation"],
      },
      {
        category: "UI y Performance",
        items: ["TailwindCSS", "GSAP", "Framer Motion", "CSS Grid", "Figma", "Web Vitals Optimization"],
      },
      {
        category: "Testing y Accesibilidad",
        items: ["Jest", "Mocha", "Axe DevTools", "WCAG 2.1 Compliance"],
      },
      {
        category: "DevOps y Plataformas",
        items: [
          "Git", "Vercel", "Splunk", "Grafana", "Jira", "Agile/Scrum", "AEM",
          "ServiceNow (CSA)", "AWS (CloudWatch, EC2, S3)", "GitLab", "SQL",
        ],
      },
      {
        category: "Aprendiendo ahora",
        items: ["AWS", "Cloudflare Workers", "Docker", "Kubernetes", "Ciberseguridad (certificado de Google)"],
      },
    ],
    experience: [
      {
        company: "Noctra Studio",
        role: "Founder & Lead Engineer",
        period: "Oct 2026 – Actualidad",
        location: "Querétaro, México",
        bullets: [
          "Fundé un estudio web para negocios en LATAM (Next.js, TypeScript, TailwindCSS, Supabase, SEO/GEO); ocho proyectos en línea: cinco de clientes, el sitio del estudio y dos productos propios.",
          "Construyo un ecosistema de herramientas propias (Noctra Ops, Brand y Cal) que elimina fricción entre el estudio y sus clientes.",
        ],
      },
      {
        company: "Goldman Sachs (GSAM)",
        role: "L2 Support Engineer (AppBank, vía Coforge)",
        period: "Abr 2026 – Actualidad",
        location: "Querétaro, México / Remoto",
        bullets: [
          "Valido errores y hago debug de código de aplicaciones y bases de datos SQL en la división AppBank de Goldman Sachs Asset Management.",
          "Monitoreo y resuelvo incidencias en AWS (CloudWatch, EC2, S3) y uso Splunk y Grafana para observabilidad y triage de incidentes.",
          "Automatizo tareas operativas repetitivas con agentes de IA, reduciendo el esfuerzo manual del equipo.",
          "Contribuyo en seguridad de aplicaciones, flujos con GitLab y el UI/UX del sitio web de Advisor.",
        ],
      },
      {
        company: "Tata Consultancy Services (TCS)",
        role: "UI Developer (AEM)",
        period: "Abr 2023 – Abr 2026",
        location: "México / Remoto",
        bullets: [
          "Apoyé al equipo de Publishing en una migración de AEM a gran escala, como puente técnico entre contenido y desarrollo.",
          "Diseñé e implementé desde cero un programa de onboarding y mentoría: documentación técnica y guías que redujeron el ramp-up y los errores recurrentes.",
          "Pre-diagnostiqué issues de performance y bugs en componentes React de AEM, colaborando con developers para acelerar la resolución.",
          "Conceptualicé un portal interno de knowledge base y definí su propuesta de arquitectura de seguridad, incluyendo SSO y control de acceso basado en roles.",
        ],
      },
      {
        company: "Concentrix Catalyst",
        role: "Software Engineer / ServiceNow Developer",
        period: "Sep 2019 – Abr 2023",
        location: "México / Híbrido",
        bullets: [
          "Ejecuté la migración de módulos de alto tráfico de AngularJS a Angular 7/9, mejorando mantenibilidad y respuesta en 40%.",
          "Arquitecté lógica de negocio para módulos de Incident y CMDB con JavaScript Business Rules y Script Includes.",
          "Incrementé la cobertura de pruebas con Jest y Mocha, ayudando a sostener 99.9% de estabilidad durante refactors mayores.",
        ],
      },
      {
        company: "Quiubas Mobile (adquirida por Twilio)",
        role: "Frontend Engineer (Contrato / Proyecto de Migración)",
        period: "Abr 2019 – Ago 2019",
        location: "Remoto",
        bullets: [
          "Reescribí el codebase cliente completo de AngularJS a Functional React.js como contribuidor clave de migración.",
          "Implementé React Hooks y patrones modernos de estado, reduciendo el bundle size en 30%.",
        ],
      },
    ],
    projects: [
      {
        name: "Bridge Capital",
        role: "Lead Designer & Full Stack Developer",
        bullets: [
          "Lideré el ciclo completo del producto desde UI/UX en Figma hasta implementación productiva con paridad diseño-código.",
          "Desarrollé una calculadora de tasas en React para proyecciones de ROI en tiempo real.",
          "Integré generación de PDF en el navegador para exportar proyecciones financieras personalizadas.",
          "Implementé captura de leads serverless con Resend y Vercel Functions.",
        ],
      },
      {
        name: "Woodax Design",
        role: "Marca, sitio de catálogo y sitio de servicio CNC",
        bullets: ["Sitio de marca y catálogo para carpintería a medida, más un sitio dedicado a su servicio de corte CNC."],
      },
      {
        name: "4all",
        role: "Rediseño de marca y sitio web",
        bullets: ["Rediseñé la marca y el sitio web, y construí plantillas de correo personalizadas."],
      },
      {
        name: "Dyma Group",
        role: "Rediseño de sitio web",
        bullets: ["Rediseñé el sitio con un stack moderno y renders interactivos."],
      },
      {
        name: "Clover & Tread",
        role: "Rediseño de sitio web",
        bullets: ["Rediseño completo del sitio web de una agencia de marketing en Querétaro."],
      },
      {
        name: "Noctra Studio",
        role: "Estudio propio (fundador)",
        bullets: ["Marca, sitio web y herramientas internas de mi estudio web para negocios en LATAM."],
      },
    ],
    education: [
      "ServiceNow Certified System Administrator (CSA) | ServiceNow",
      "Web Development Bootcamp | Ironhack",
      "Professional Google Cybersecurity Certificate | Google (En progreso)",
    ],
    achievements: [
      "Lideré migraciones frontend complejas de sistemas legacy a arquitectura moderna.",
    ],
    labels: {
      summary: "Perfil",
      skills: "Conocimiento",
      experience: "Experiencia",
      projects: "Proyectos",
      education: "Educación",
      achievements: "Logros",
    },
  },
};

function getLocale(request: NextRequest): Locale {
  const localeParam = request.nextUrl.searchParams.get("locale");
  return localeParam === "es" ? "es" : "en";
}

function wrapText(text: string, font: PDFFont, size: number, maxWidth: number) {
  const words = text.replace(/\s+/g, " ").trim().split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function GET(request: NextRequest) {
  const locale = getLocale(request);
  const data = RESUME[locale];

  const pdf = await PDFDocument.create();
  pdf.setTitle(`${data.name} – CV`);
  pdf.setAuthor("Manuel Matus");
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);

  const PW = 595.28;
  const PH = 841.89;
  const M = 50; // outer margin
  const LABEL_W = 104; // left label column
  const GAP = 18;
  const X = M + LABEL_W + GAP; // content x
  const W = PW - M - X; // content width
  const TOP = PH - 54;
  const BOTTOM = 52;

  const c = {
    ink: rgb(0.07, 0.07, 0.07),
    text: rgb(0.22, 0.22, 0.22),
    muted: rgb(0.45, 0.45, 0.45),
    faint: rgb(0.62, 0.62, 0.62),
    rule: rgb(0.86, 0.86, 0.86),
    accent: rgb(0.02, 0.47, 0.34),
  };

  let page: PDFPage = pdf.addPage([PW, PH]);
  let y = TOP;

  const spaced = (
    text: string,
    x: number,
    yy: number,
    size: number,
    font: PDFFont,
    color: ReturnType<typeof rgb>,
    tracking: number,
  ) => {
    let cx = x;
    for (const ch of text) {
      page.drawText(ch, { x: cx, y: yy, size, font, color });
      cx += font.widthOfTextAtSize(ch, size) + tracking;
    }
    return cx - x - tracking;
  };

  const newPage = () => {
    page = pdf.addPage([PW, PH]);
    y = TOP;
    spaced(data.name, M, y, 7.5, bold, c.faint, 1.6);
    y -= 26;
  };

  const ensure = (needed: number) => {
    if (y - needed < BOTTOM) newPage();
  };

  const rightText = (text: string, yy: number, size: number, font: PDFFont, color: ReturnType<typeof rgb>) => {
    page.drawText(text, {
      x: PW - M - font.widthOfTextAtSize(text, size),
      y: yy,
      size,
      font,
      color,
    });
  };

  const section = (label: string, firstBlockHeight: number) => {
    ensure(firstBlockHeight + 24);
    y -= 6;
    page.drawLine({
      start: { x: M, y },
      end: { x: PW - M, y },
      color: c.rule,
      thickness: 0.6,
    });
    y -= 17;
    spaced(label.toUpperCase(), M, y, 6.8, bold, c.muted, 1.5);
  };

  const paragraph = (text: string, size = 9, lh = 13.2, color = c.text, x = X, w = W) => {
    for (const line of wrapText(text, regular, size, w)) {
      page.drawText(line, { x, y, size, font: regular, color });
      y -= lh;
    }
  };

  const bullets = (items: string[], size = 8.6, lh = 12) => {
    for (const item of items) {
      const lines = wrapText(item, regular, size, W - 11);
      ensure(lines.length * lh);
      page.drawText("–", { x: X, y, size, font: regular, color: c.faint });
      for (const line of lines) {
        page.drawText(line, { x: X + 11, y, size, font: regular, color: c.text });
        y -= lh;
      }
      y -= 2.2;
    }
  };

  // ── Header ────────────────────────────────────────────────
  spaced(data.name, M, y - 14, 25, regular, c.ink, 3.2);
  y -= 36;
  page.drawText(data.role, { x: M, y, size: 8.8, font: regular, color: c.muted });
  y -= 15;
  const contactLine = data.contact.join("   ·   ");
  page.drawText(contactLine, { x: M, y, size: 8, font: regular, color: c.text });
  y -= 12;

  // ── Profile ───────────────────────────────────────────────
  const summaryLines = wrapText(data.summary, regular, 9.2, W).length;
  section(data.labels.summary, summaryLines * 13.4);
  paragraph(data.summary, 9.2, 13.4, c.ink);
  y -= 6;

  // ── Experience ────────────────────────────────────────────
  section(data.labels.experience, 60);
  data.experience.forEach((job, i) => {
    const firstBullet = wrapText(job.bullets[0], regular, 8.6, W - 11).length * 12;
    const head = 14 + 12 + 4;
    ensure(head + firstBullet + 6);
    if (i > 0) y -= 8;
    page.drawText(job.role, { x: X, y, size: 9.8, font: bold, color: c.ink });
    rightText(job.period, y, 8, regular, c.muted);
    y -= 12.5;
    page.drawText(`${job.company}  ·  ${job.location}`, {
      x: X,
      y,
      size: 8.2,
      font: regular,
      color: c.muted,
    });
    y -= 15;
    bullets(job.bullets);
  });
  y -= 6;

  // ── Skills ────────────────────────────────────────────────
  const SKILL_LABEL_W = 108;
  const skillsHeight = data.skills.reduce(
    (h, g) =>
      h + wrapText(g.items.join("  ·  "), regular, 8.6, W - SKILL_LABEL_W).length * 12 + 3,
    0,
  );
  section(data.labels.skills, skillsHeight);
  data.skills.forEach((group) => {
    const lines = wrapText(group.items.join("  ·  "), regular, 8.6, W - SKILL_LABEL_W);
    ensure(lines.length * 12);
    page.drawText(group.category, { x: X, y, size: 8.4, font: bold, color: c.ink });
    for (const line of lines) {
      page.drawText(line, { x: X + SKILL_LABEL_W, y, size: 8.6, font: regular, color: c.text });
      y -= 12;
    }
    y -= 3;
  });
  y -= 4;

  // ── Projects ──────────────────────────────────────────────
  section(data.labels.projects, 60);
  data.projects.forEach((project, i) => {
    ensure(48);
    if (i > 0) y -= 8;
    page.drawText(project.name, { x: X, y, size: 9.8, font: bold, color: c.ink });
    y -= 12.5;
    page.drawText(project.role, { x: X, y, size: 8.2, font: regular, color: c.muted });
    y -= 15;
    bullets(project.bullets);
  });
  y -= 6;

  // ── Education ─────────────────────────────────────────────
  section(data.labels.education, 50);
  data.education.forEach((item) => {
    ensure(14);
    const [title, issuer] = item.split(" | ");
    page.drawText(title, { x: X, y, size: 8.8, font: bold, color: c.ink });
    if (issuer) rightText(issuer, y, 8, regular, c.muted);
    y -= 14;
  });
  y -= 6;

  // ── Highlights ────────────────────────────────────────────
  section(data.labels.achievements, 40);
  bullets(data.achievements, 8.8, 12.4);

  // page numbers when multi-page
  const pages = pdf.getPages();
  if (pages.length > 1) {
    pages.forEach((p, i) => {
      const label = `${i + 1} / ${pages.length}`;
      p.drawText(label, {
        x: PW - M - regular.widthOfTextAtSize(label, 7),
        y: 30,
        size: 7,
        font: regular,
        color: c.faint,
      });
    });
  }

  const bytes = await pdf.save();
  const filename = `Manu-de-Quevedo-CV-${locale}.pdf`;
  const body = bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength,
  ) as ArrayBuffer;

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
