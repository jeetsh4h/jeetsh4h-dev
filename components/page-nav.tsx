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
      className="flex w-full items-center justify-between px-4 py-2 text-xs md:p-4"
    >
      <Link
        className="text-muted-foreground hover:text-secondary-readable"
        href={back === "home" ? "/" : "/diary"}
      >
        <span aria-hidden="true">← </span>
        <span className="underline">../{back}</span>
      </Link>
      <ThemeToggle />
    </nav>
  );
}
