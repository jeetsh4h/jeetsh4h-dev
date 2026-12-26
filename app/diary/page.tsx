import type { Metadata } from "next";

import DiaryPreview from "@/components/diary-preview";
import { getPublishedDiaryEntries } from "@/lib/diary/entries";
import PageNav from "@/components/page-nav";
import { DIARY } from "@/lib/content/seo";
import { sharing } from "@/lib/sharing";

export const metadata: Metadata = {
  ...DIARY,
  alternates: {
    canonical: "/diary",
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
  openGraph: sharing({ ...DIARY, url: "/diary" }),
  robots: {
    index: true,
    follow: true,
  },
};

export default async function DiaryPage() {
  const entries = await getPublishedDiaryEntries();
  return (
    <main
      data-diary
      className="flex-1 font-mono"
    >
      <PageNav />
      <div
        id="main-content"
        className="mx-auto max-w-4xl px-5 sm:px-7 pb-12 pt-3 md:pt-6"
      >
        <header className="flex flex-wrap items-end justify-between border-b border-border pb-3">
          <h1 className="big">diary</h1>
          <a
            href="/rss.xml"
            className="bracketed inline-flex min-h-11 items-center text-sm text-accent-readable underline decoration-accent-readable/40 underline-offset-4 hover:decoration-accent-readable"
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
