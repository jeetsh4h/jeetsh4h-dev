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
    <main
      id="main-content"
      className="h-dvh flex flex-col"
    >
      <h1 className="sr-only">{about.title}</h1>
      <nav
        aria-label="Page navigation"
        className="flex flex-wrap items-center justify-between gap-3 px-4 py-2 text-xs font-mono md:p-4"
      >
        <div className="flex gap-3 text-muted-foreground">
          <Link
            href="/"
            className="underline hover:text-secondary-readable"
          >
            ../home
          </Link>
          <a
            href="/resume.pdf"
            className="underline hover:text-secondary-readable"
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
      <div className="mx-auto min-h-0 w-full max-w-6xl flex-1 px-4 pb-4">
        <PDFViewer />
      </div>
    </main>
  );
}
