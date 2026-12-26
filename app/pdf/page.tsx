import type { Metadata } from "next";
import PdfLinks from "@/components/pdf-links";
import Link from "next/link";
import PDFViewer from "@/components/pdf-viewer";
import ThemeToggle from "@/components/theme-toggle";
import { sharing } from "@/lib/sharing";
import { CV_DOWNLOAD_FILENAME, CV_PATH } from "@/lib/cv";

const about = {
  title: "Jeet Shah’s CV",
  description: "My CV, to read here or download.",
};

export const metadata: Metadata = {
  ...about,
  openGraph: sharing({ ...about, url: "/pdf" }),
  robots: {
    index: false,
    follow: true,
  },
};

export default function PDFPage() {
  return (
    <main className="h-dvh flex flex-col">
      <h1 className="sr-only">{about.title}</h1>
      <nav
        aria-label="Page navigation"
        className="flex flex-wrap items-center justify-between gap-3 px-5 py-2 text-sm font-mono sm:px-7 md:py-4"
      >
        <div className="flex gap-6 text-muted-foreground">
          <Link
            href="/"
            className="bracketed inline-flex min-h-11 items-center gap-[1ch] hover:text-secondary-readable"
          >
            <span aria-hidden="true">←</span>
            <span className="underline">../home</span>
          </Link>
          <a
            href="/resume.pdf"
            className="bracketed inline-flex min-h-11 items-center underline hover:text-secondary-readable"
          >
            ./résumé
          </a>
        </div>
        <div className="flex items-center gap-3">
          <PdfLinks
            href={CV_PATH}
            filename={CV_DOWNLOAD_FILENAME}
            title="CV"
            compact
          />
          <ThemeToggle />
        </div>
      </nav>
      <div
        id="main-content"
        className="mx-auto min-h-0 w-full max-w-6xl flex-1 px-5 sm:px-7 pb-4"
      >
        <PDFViewer />
      </div>
    </main>
  );
}
