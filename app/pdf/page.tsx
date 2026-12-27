import type { Metadata } from "next";
import PdfLinks from "@/components/pdf-links";
import PDFViewer from "@/components/pdf-viewer";
import PageNav from "@/components/page-nav";
import { sharing } from "@/lib/sharing";
import { CV_DOWNLOAD_FILENAME, CV_PATH } from "@/lib/cv";

const about = {
  title: "Jeet Shah’s CV",
  description: "My CV, to read here or download.",
};

export const metadata: Metadata = {
  ...about,
  alternates: {
    canonical: "/pdf",
  },
  openGraph: sharing({ ...about, url: "/pdf" }),
  robots: {
    index: true,
    follow: true,
  },
};

export default function PDFPage() {
  return (
    <main className="h-dvh flex flex-col font-mono">
      <h1 className="sr-only">{about.title}</h1>
      <PageNav
        links={
          <a
            href="/resume.pdf"
            className="bracketed inline-flex min-h-11 items-center text-accent-readable underline"
          >
            ./résumé
          </a>
        }
        actions={
          <PdfLinks
            href={CV_PATH}
            filename={CV_DOWNLOAD_FILENAME}
            title="CV"
            compact
          />
        }
      />
      <div
        id="main-content"
        className="mx-auto min-h-0 w-full max-w-[69.5rem] flex-1 px-5 sm:px-7 pb-4"
      >
        <PDFViewer />
      </div>
    </main>
  );
}
