import Link from "next/link";
import {
  dateStringToUtcDate,
  type PublishedDiaryEntrySummary,
} from "@/lib/diary/metadata";
import Text from "./text";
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
        <p className="font-bold text-primary-readable underline decoration-primary-readable/30 underline-offset-4 group-hover:decoration-primary-readable sm:text-lg">
          {entry.title}
        </p>
        <p className="max-w-[72ch] text-sm leading-relaxed text-subtext">
          <Text>{entry.description}</Text>
        </p>
      </div>
    </Link>
  );
}
