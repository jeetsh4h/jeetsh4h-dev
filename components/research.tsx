import { RESEARCH } from "@/lib/content/research";
import type { ResearchItem } from "@/lib/content/types";
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";

import { sectionMetaClassName, sectionRowClassName } from "./ui/section";
import Text from "./text";
import { FIGURES } from "./figures";
import { ABOUT } from "@/lib/content/about";

const KIND_LABELS: Record<ResearchItem["kind"], string> = {
  preprint: "preprint",
  thesis: "thesis",
  presentation: "talk",
  paper: "paper",
};

function Authors({ authors }: { authors: string }) {
  return authors.split(ABOUT.name).map((part, index) => (
    <span key={`${part}-${index}`}>
      {index > 0 && (
        <span className="font-semibold text-foreground">{ABOUT.name}</span>
      )}
      {part}
    </span>
  ));
}

function ResearchEntry({ paper }: { paper: ResearchItem }) {
  const Drawing = paper.figure && FIGURES[paper.figure];
  return (
    <li className={sectionRowClassName}>
      <div className="min-w-0 max-w-[72ch] space-y-2">
        <h3 className="text-[0.9375rem] font-bold leading-snug text-primary-readable">
          <Text>{paper.title}</Text>
        </h3>

        {paper.citationAuthors && (
          <p className="text-sm text-subtext">
            <Authors authors={paper.citationAuthors} />
          </p>
        )}

        <p className="text-sm leading-relaxed text-foreground">
          <Text>{paper.summary}</Text>
        </p>

        {paper.links && paper.links.length > 0 && (
          <ul className="flex flex-wrap gap-x-5 text-xs font-semibold">
            {paper.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="bracketed inline-flex min-h-11 items-center gap-1 rounded-sm sm:min-h-8 text-accent-readable underline decoration-accent-readable/30 underline-offset-4 transition-colors hover:decoration-accent-readable"
                >
                  {link.label}
                  <IconArrowUpRight
                    className="size-3.5"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}
        {Drawing && (
          <div className="max-w-[27.5rem] pt-5 min-[54rem]:max-w-none">
            <Drawing />
          </div>
        )}
      </div>
      <p className={`${sectionMetaClassName} flex gap-3 lg:flex-col lg:gap-0`}>
        <span>{paper.year}</span>
        <span>{KIND_LABELS[paper.kind]}</span>
      </p>
    </li>
  );
}

export default function Research() {
  return (
    <ol className="space-y-9">
      {RESEARCH.map((paper) => (
        <ResearchEntry
          key={`${paper.kind}-${paper.title}-${paper.year}`}
          paper={paper}
        />
      ))}
    </ol>
  );
}
