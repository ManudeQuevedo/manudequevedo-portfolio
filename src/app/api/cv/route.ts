import { NextRequest, NextResponse } from "next/server";

/**
 * The CV is a fixed file, the same one published on LinkedIn, so both always match.
 * To update it, replace the PDFs in public/cv.
 */
const CV_FILES = {
  en: "/cv/manuel-matus-cv-en.pdf",
  es: "/cv/manuel-matus-cv-es.pdf",
} as const;

export function GET(request: NextRequest) {
  // There is no Italian CV: every locale other than Spanish gets the English one.
  const locale = request.nextUrl.searchParams.get("locale") === "es" ? "es" : "en";

  return NextResponse.redirect(new URL(CV_FILES[locale], request.url), 307);
}
