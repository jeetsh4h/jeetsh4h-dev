import type { ReactNode } from "react";
import type { FigureName } from "@/lib/content/types";
import { FIGURES } from "@/components/figures";

/** A featured project or role: words on the left, its figure on the right. */
export function FeaturedEntry({
  figure,
  children,
}: {
  figure?: FigureName;
  children: ReactNode;
}) {
  const Drawing = figure && FIGURES[figure];
  return (
    <li className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-14 gap-y-5 border-t border-border py-8 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_27.5rem] lg:py-10">
      <div className="min-w-0">{children}</div>
      {Drawing && <Drawing />}
    </li>
  );
}

export function EntryTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-2xl font-bold leading-snug tracking-tight text-primary-readable">
      {children}
    </h3>
  );
}
