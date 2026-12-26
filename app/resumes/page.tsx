import type { Metadata } from "next";
import Link from "next/link";
import PdfLinks from "@/components/pdf-links";

import PageNav from "@/components/page-nav";

import { Card } from "@/components/ui/card";
import { getResumes } from "@/lib/resumes";

export const metadata: Metadata = {
  title: "Résumés",
  description:
    "Role-specific résumés for Jeet Shah, with PDF downloads and update dates.",
  alternates: { canonical: "/resumes" },
  robots: { index: false, follow: true },
};

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export default async function ResumesPage() {
  const resumes = await getResumes();

  return (
    <main
      id="main-content"
      className="flex-1 font-mono"
    >
      <PageNav />

      <div className="mx-auto max-w-3xl px-6 pb-12 pt-3 md:pb-16 md:pt-6">
        <header className="mb-8 space-y-3">
          <h1 className="text-3xl font-bold text-primary md:text-4xl">
            résumés
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Both fit on a page. If you want the longer version,{" "}
            <Link
              href="/cv.pdf"
              className="text-primary underline underline-offset-4"
            >
              here is my CV
            </Link>
            .
          </p>
        </header>

        <ul
          className="space-y-4"
          aria-label="Role-specific résumés"
        >
          {resumes.map((resume) => (
            <li key={resume.slug}>
              <Card variant="content">
                <div className="space-y-2">
                  <h2 className="text-lg font-semibold text-primary-readable">
                    {resume.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {resume.description}
                  </p>
                </div>
                <div className="flex flex-col gap-3 px-0 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-muted-foreground">
                    Updated{" "}
                    <time dateTime={resume.updatedAt}>
                      {dateFormatter.format(
                        new Date(`${resume.updatedAt}T00:00:00Z`),
                      )}
                    </time>
                  </p>
                  <PdfLinks
                    href={resume.href}
                    title={resume.title + " résumé"}
                  />
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
