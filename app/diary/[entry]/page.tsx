import type { Metadata } from "next";

import { notFound } from "next/navigation";

import PageNav, { BackLink } from "@/components/page-nav";
import Text from "@/components/text";
import { Badge } from "@/components/ui/badge";

import {
  getPublishedDiaryEntry,
  getPublishedDiaryEntrySlugs,
  type PublishedDiaryEntry,
} from "@/lib/diary/entries";
import { DIARY, SEO } from "@/lib/content/seo";
import { sharing } from "@/lib/sharing";
import { dateStringToIsoDateTime } from "@/lib/diary/metadata";

type DiaryEntryPageProps = {
  params: Promise<{
    entry: string;
  }>;
};

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function formatEntryDate(date: string) {
  return dateFormatter.format(new Date(`${date}T00:00:00.000Z`));
}

async function getPublishedEntry(
  entrySlug: string,
): Promise<PublishedDiaryEntry | null> {
  try {
    return await getPublishedDiaryEntry(entrySlug);
  } catch {
    return null;
  }
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getPublishedDiaryEntrySlugs();

  return slugs.map((slug) => ({ entry: slug }));
}

export async function generateMetadata({
  params,
}: DiaryEntryPageProps): Promise<Metadata> {
  const { entry: entrySlug } = await params;
  const entry = await getPublishedEntry(entrySlug);

  if (!entry) {
    return {};
  }

  const url = `/diary/${entry.slug}`;
  const title = entry.title;
  const publishedTime = dateStringToIsoDateTime(entry.publishedAt);
  const modifiedTime = dateStringToIsoDateTime(entry.updatedAt);

  return {
    title: `${title} | ${DIARY.title}`,
    description: entry.description,
    alternates: {
      canonical: url,
    },
    authors: [{ name: "Jeet Shah", url: SEO.url }],
    robots: {
      index: true,
      follow: true,
    },
    openGraph: sharing({
      title,
      description: entry.description,
      url,
      type: "article",
      publishedTime,
      modifiedTime,
      authors: [SEO.url],
    }),
  };
}

export default async function DiaryEntryPage({ params }: DiaryEntryPageProps) {
  const { entry: entrySlug } = await params;
  const entry = await getPublishedEntry(entrySlug);

  if (!entry) {
    notFound();
  }

  const { Component } = entry;
  const entryUrl = `${SEO.url}/diary/${entry.slug}`;
  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${entryUrl}#blogposting`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": entryUrl,
    },
    headline: entry.title,
    description: entry.description,
    url: entryUrl,
    datePublished: dateStringToIsoDateTime(entry.publishedAt),
    dateModified: dateStringToIsoDateTime(entry.updatedAt),
    author: {
      "@type": "Person",
      "@id": `${SEO.url}/#person`,
      name: "Jeet Shah",
      url: SEO.url,
    },
  };
  const structuredData = JSON.stringify(blogPostingSchema).replace(
    /</g,
    "\\u003c",
  );

  return (
    <main
      data-diary
      className="flex-1 font-mono"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <PageNav back="diary" />

      <article
        id="main-content"
        className="mx-auto max-w-3xl px-5 sm:px-7 pb-12 pt-3 md:pb-16 md:pt-6"
      >
        <header className="mb-10 space-y-5 border-l-2 border-accent pl-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{formatEntryDate(entry.publishedAt)}</Badge>
            {entry.updatedAt !== entry.publishedAt && (
              <Badge>Updated {formatEntryDate(entry.updatedAt)}</Badge>
            )}
          </div>
          <h1 className="text-[min(1.875rem,10vw)] font-bold tracking-normal text-primary md:text-5xl">
            {entry.title}
          </h1>
          <p className="max-w-2xl leading-relaxed text-muted-foreground">
            <Text>{entry.description}</Text>
          </p>
          {entry.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {entry.tags.map((tag) => (
                <Badge
                  key={tag}
                  className="text-muted-foreground"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </header>

        <div className="diary-prose space-y-6">
          <Component />
        </div>
        <div className="mt-10">
          <BackLink to="diary" />
        </div>
      </article>
    </main>
  );
}
