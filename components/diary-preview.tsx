import Link from "next/link";
import {
  dateStringToUtcDate,
  type PublishedDiaryEntrySummary,
} from "@/lib/diary/metadata";
import { sectionRowClassName, sectionMetaClassName } from "./ui/section";

const formatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export default function DiaryPreview({
  entry,
}: {
  entry: PublishedDiaryEntrySummary;
}) {
  return (
    <Link
      className={sectionRowClassName + " group"}
      href={"/diary/" + entry.slug}
    >
      <time
        dateTime={entry.publishedAt}
        className={sectionMetaClassName}
      >
        {formatter.format(dateStringToUtcDate(entry.publishedAt))}
      </time>
      <div className="space-y-2">
        <p className="font-bold text-primary-readable group-hover:underline underline-offset-4 sm:text-lg">
          {entry.title}
        </p>
        <p className="max-w-[72ch] text-sm leading-relaxed text-subtext">
          {entry.description}
        </p>
      </div>
    </Link>
  );
}
