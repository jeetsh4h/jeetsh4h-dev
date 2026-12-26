import fs from "node:fs/promises";
import path from "node:path";
import type { MetadataRoute } from "next";
import { getPublishedDiaryEntries } from "@/lib/diary/entries";
import { SEO } from "@/lib/content/seo";
import {
  dateStringToUtcDate,
  type PublishedDiaryEntrySummary,
} from "@/lib/diary/metadata";

type SitemapEntry = Pick<PublishedDiaryEntrySummary, "slug" | "updatedAt">;

async function getCvLastModified() {
  // The date printed on the CV. The file's own date changes on every build.
  const source = await fs.readFile(
    path.join(process.cwd(), "cv", "cv.tex"),
    "utf8",
  );
  const date = source.match(/Last updated: (\w+ \d+, \d{4})/)?.[1];
  if (!date) throw new Error("cv/cv.tex has no “Last updated” date.");

  return new Date(`${date} UTC`);
}

export function buildSitemapEntries({
  diaryEntries,
  cvLastModified,
}: {
  diaryEntries: readonly SitemapEntry[];
  cvLastModified: Date;
}): MetadataRoute.Sitemap {
  const latestDiaryUpdate =
    diaryEntries
      .map((entry) => entry.updatedAt)
      .sort()
      .at(-1) ?? SEO.updatedAt;

  return [
    {
      url: SEO.url,
      lastModified: dateStringToUtcDate(SEO.updatedAt),
    },
    {
      url: `${SEO.url}/cv.pdf`,
      lastModified: cvLastModified,
    },
    {
      url: `${SEO.url}/diary`,
      lastModified: dateStringToUtcDate(latestDiaryUpdate),
    },
    ...diaryEntries.map((entry) => ({
      url: `${SEO.url}/diary/${entry.slug}`,
      lastModified: dateStringToUtcDate(entry.updatedAt),
    })),
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [diaryEntries, cvLastModified] = await Promise.all([
    getPublishedDiaryEntries(),
    getCvLastModified(),
  ]);

  return buildSitemapEntries({
    diaryEntries,
    cvLastModified,
  });
}
