import * as React from "react";

import { IconChevronRight } from "@tabler/icons-react";

/**
 * Two-column row used by every homepage section: a narrow meta gutter
 * (dates, years, category names) beside the content column. The gutter
 * collapses above the content below `lg`.
 */
const sectionRowClassName =
  "grid gap-x-10 gap-y-1 lg:grid-cols-[11rem_minmax(0,1fr)]";

/** Gutter cell. Rendered after the content in the DOM, shown first. */
const sectionMetaClassName =
  "order-first text-xs leading-6 text-muted-foreground lg:pt-0.5";

/** Typesets "Oct 2024 - Aug 2026" with an en dash, only breaking after it. */
function formatPeriod(period: string) {
  return period
    .split(" - ")
    .map((date) => date.replaceAll(" ", "\u00a0"))
    .join("\u00a0– ");
}

function Section({
  id,
  title = id,
  children,
}: {
  id: string;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={id + "-heading"}
      className="scroll-mt-8 space-y-6"
    >
      <h2
        id={id + "-heading"}
        className="border-b border-border pb-3 text-xl font-bold tracking-tight sm:text-2xl"
      >
        <span
          aria-hidden="true"
          className="mr-2.5 font-normal text-primary-readable"
        >
          $
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function SectionDisclosure({
  closedLabel,
  openLabel,
  children,
}: {
  closedLabel: string;
  openLabel: string;
  children: React.ReactNode;
}) {
  return (
    <details className="group/more">
      <summary className="inline-flex min-h-11 w-fit cursor-pointer list-none items-center gap-1.5 rounded-sm text-sm text-accent-readable underline decoration-accent-readable/40 underline-offset-4 transition-colors hover:decoration-accent-readable [&::-webkit-details-marker]:hidden">
        <IconChevronRight
          aria-hidden="true"
          className="size-4 transition-transform group-open/more:rotate-90 motion-reduce:transition-none"
        />
        <span className="group-open/more:hidden">{closedLabel}</span>
        <span className="hidden group-open/more:inline">{openLabel}</span>
      </summary>
      <div className="mt-5">{children}</div>
    </details>
  );
}

export {
  Section,
  SectionDisclosure,
  formatPeriod,
  sectionRowClassName,
  sectionMetaClassName,
};
