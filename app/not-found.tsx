import type { Metadata } from "next";
import { buttonVariants } from "@/components/ui/button-variants";
import Link from "next/link";
import { IconFileCv, IconMarkdown } from "@tabler/icons-react";
import PageNav from "@/components/page-nav";

export const metadata: Metadata = { title: "There is nothing here" };

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col font-mono">
      <PageNav />

      <main
        id="main-content"
        className="flex-1 flex flex-col items-center justify-center px-4 text-center space-y-6"
      >
        <h1 className="text-6xl font-bold tracking-tighter text-primary">
          404
        </h1>

        <p className="text-sm text-balance text-muted-foreground max-w-sm">
          There is nothing here. Either I moved it or it never existed.
        </p>

        <div className="flex items-center gap-3 pt-4 flex-wrap justify-center">
          <Link
            href="/diary"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            <IconMarkdown className="size-4" />
            <span>diary.md</span>
          </Link>

          <Link
            href="/pdf"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            <IconFileCv className="size-4" />
            <span>./cv.pdf</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
