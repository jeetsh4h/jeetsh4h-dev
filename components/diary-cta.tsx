import Link from "next/link";
import { IconMarkdown } from "@tabler/icons-react";

/** The diary link, with the latest title scribbled on a page behind it. */
export default function DiaryCta({ latestTitle }: { latestTitle?: string }) {
  return (
    <div className="relative isolate h-32 w-[21.25rem] shrink-0">
      <svg
        viewBox="0 0 340 128"
        aria-hidden="true"
        fill="none"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute inset-0 size-full"
      >
        <g className="stroke-warning">
          <path d="M43 43C39 36 26 37 27 24C28 7 52 9 52 24C53 31 47 34 49 41L43 43M42 46L51 43M45 49L50 48M45 41L38 26Q39 34 43 25L47 41" />
          <path
            className="diary-rays"
            d="M19 29L12 31M22 15L16 11M35 7L34 2M51 9L55 3M59 20L66 18"
          />
          <path
            className="diary-arrow"
            pathLength={1}
            d="M49 53C73 77 34 93 31 76S63 56 90 62"
          />
          <path
            className="diary-arrow-head"
            d="M80 54L90 62L78 68"
          />
        </g>
        <path
          className="stroke-secondary-readable"
          d="M302 41C314 54 293 64 290 54C288 45 303 47 297 56C289 66 272 60 257 52M267 49L257 52L263 61"
        />
      </svg>

      <Link
        href="/diary"
        className="group absolute left-25 top-6 block h-24 w-36 rounded-sm"
      >
        {latestTitle && (
          <span
            aria-hidden="true"
            className="absolute left-3 top-8 block w-36 rotate-3 rounded-sm bg-paper px-3 pb-2.5 pt-4.5 font-hand text-[0.8125rem] font-semibold leading-tight text-paper-foreground transition-transform duration-300 ease-out group-hover:translate-y-2 group-hover:rotate-5 group-focus-visible:translate-y-2 motion-reduce:transition-none"
          >
            <span className="line-clamp-2">{latestTitle}</span>
          </span>
        )}
        <span className="relative inline-flex -rotate-6 items-center gap-2 whitespace-nowrap border border-border bg-card px-3 py-1.5 text-lg text-accent-readable transition-transform duration-300 ease-out group-hover:rotate-0 group-focus-visible:rotate-0 motion-reduce:transition-none">
          <IconMarkdown
            className="size-5"
            stroke={1.5}
            aria-hidden="true"
          />
          diary.md
        </span>
      </Link>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-3 rotate-8 font-hand text-base font-semibold text-secondary-readable"
      >
        thoughts?
      </span>
    </div>
  );
}
