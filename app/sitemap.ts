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

async function getPdfLastModified(filename: "cv.tex" | "resume.tex") {
  // The date written in the source. The file's own date changes on every build.
  const source = await fs.readFile(
    path.join(process.cwd(), "cv", filename),
    "utf8",
  );
  const date = source.match(/Last updated: (\w+ \d+, \d{4})/)?.[1];
  if (!date) throw new Error(`cv/${filename} has no “Last updated” date.`);

  return new Date(`${date} UTC`);
}

function buildSitemapEntries({
  diaryEntries,
  cvLastModified,
  resumeLastModified,
}: {
  diaryEntries: readonly SitemapEntry[];
  cvLastModified: Date;
  resumeLastModified: Date;
}): MetadataRoute.Sitemap {
  const latestDiaryUpdate =
    diaryEntries
      .map((entry) => entry.updatedAt)
      .sort()
      .at(-1) ?? SEO.updatedAt;

  return [
    {
      url: SEO.url,
      // The homepage shows the newest diary entry.
      lastModified: dateStringToUtcDate(
        latestDiaryUpdate > SEO.updatedAt ? latestDiaryUpdate : SEO.updatedAt,
      ),
    },
    {
      url: `${SEO.url}/cv.pdf`,
      lastModified: cvLastModified,
    },
    {
      url: `${SEO.url}/pdf`,
      lastModified: cvLastModified,
    },
    {
      url: `${SEO.url}/resume.pdf`,
      lastModified: resumeLastModified,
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
  const [diaryEntries, cvLastModified, resumeLastModified] = await Promise.all([
    getPublishedDiaryEntries(),
    getPdfLastModified("cv.tex"),
    getPdfLastModified("resume.tex"),
  ]);

  return buildSitemapEntries({
    diaryEntries,
    cvLastModified,
    resumeLastModified,
  });
}
