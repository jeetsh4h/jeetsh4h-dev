import type { Metadata } from "next";

import DiaryPreview from "@/components/diary-preview";
import { getPublishedDiaryEntries } from "@/lib/diary/entries";
import PageNav from "@/components/page-nav";

export const metadata: Metadata = {
  title: "Diary",
  description:
    "Writing by Jeet Shah on software engineering, systems, web interfaces, and research.",
  alternates: {
    canonical: "/diary",
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
  openGraph: {
    title: "Diary | Jeet Shah",
    description:
      "Writing by Jeet Shah on software engineering, systems, web interfaces, and research.",
    url: "/diary",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Diary | Jeet Shah",
    description:
      "Writing by Jeet Shah on software engineering, systems, web interfaces, and research.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function DiaryPage() {
  const entries = await getPublishedDiaryEntries();
  return (
    <main
      id="main-content"
      data-diary
      className="flex-1 font-mono"
    >
      <PageNav />
      <div className="mx-auto max-w-4xl px-6 pb-12 pt-3 md:pt-6">
        <header className="flex items-baseline justify-between border-b border-border pb-5">
          <h1 className="text-3xl font-bold text-primary md:text-4xl">diary</h1>
          <a
            href="/rss.xml"
            className="text-sm text-accent-readable underline underline-offset-4"
          >
            RSS
          </a>
        </header>
        <ol className="divide-y divide-border">
          {entries.map((entry) => (
            <li
              key={entry.slug}
              className="py-7"
            >
              <DiaryPreview entry={entry} />
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
