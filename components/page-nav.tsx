import Link from "next/link";
import ThemeToggle from "./theme-toggle";
export default function PageNav({
  back = "home",
}: {
  back?: "home" | "diary";
}) {
  return (
    <nav
      aria-label="Page navigation"
      className="flex w-full flex-wrap items-center justify-between px-4 py-2 text-sm md:p-4"
    >
      <Link
        className="bracketed inline-flex min-h-11 items-center gap-[1ch] text-muted-foreground hover:text-secondary-readable"
        href={back === "home" ? "/" : "/diary"}
      >
        <span aria-hidden="true">←</span>
        <span className="underline">../{back}</span>
      </Link>
      <ThemeToggle />
    </nav>
  );
}
