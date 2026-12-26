import Link from "next/link";
import { cn } from "@/lib/utils";
import Sprite from "./sprite";

export default function Footer({ className }: { className?: string }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={cn(
        "relative pt-8 pb-8 border-t border-border text-center text-sm text-muted-foreground font-mono",
        className,
      )}
    >
      <div className="footer-cat">
        <Sprite name="cat" />
      </div>
      <p>
        © {currentYear} Jeet Chetan Shah.{" "}
        <Link
          href="https://github.com/jeetsh4h/jeetsh4h-dev"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-readable underline decoration-accent-readable/40 underline-offset-4 hover:decoration-accent-readable"
        >
          Source Code
        </Link>
        .
      </p>
    </footer>
  );
}
