import type { ReactNode } from "react";
import Link from "next/link";
import ThemeToggle from "./theme-toggle";

type Back = "home" | "diary";

export function BackLink({ to }: { to: Back }) {
  return (
    <Link
      className="bracketed inline-flex min-h-11 items-center gap-[1ch] text-sm text-accent-readable"
      href={to === "home" ? "/" : "/diary"}
    >
      <span aria-hidden="true">←</span>
      <span className="underline">../{to}</span>
    </Link>
  );
}

/** The theme buttons sit exactly where they do on the home page. */
export default function PageNav({
  back = "home",
  links,
  actions,
}: {
  back?: Back;
  links?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <nav
      aria-label="Page navigation"
      className="mx-auto flex w-full max-w-[69.5rem] flex-wrap items-center justify-between gap-x-2 px-5 pb-2 pt-5 text-sm sm:px-7 md:pb-4 md:pt-8"
    >
      <div className="flex gap-4 sm:gap-6">
        <BackLink to={back} />
        {links}
      </div>
      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        {actions}
        <ThemeToggle />
      </div>
    </nav>
  );
}
