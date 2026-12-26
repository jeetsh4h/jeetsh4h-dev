import type { Metadata } from "next";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { IconFileCv, IconHome, IconMarkdown } from "@tabler/icons-react";
import PageNav from "@/components/page-nav";
import Sprite from "@/components/sprite";

export const metadata: Metadata = { title: "There is nothing here" };

const button = cn(
  buttonVariants({ variant: "outline", size: "lg" }),
  "text-sm",
);

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col font-mono">
      <PageNav />

      <main
        id="main-content"
        className="flex-1 flex flex-col items-center justify-center px-4 text-center space-y-6"
      >
        <h1 className="text-[min(8rem,38vw)] font-bold leading-none tracking-tighter">
          {/* Raised from the baseline to the top of the 0. */}
          <span className="relative left-[round(0.76em,1px)] inline-block h-[calc(28*var(--px))] w-0 align-[round(0.656em,1px)] [--px:round(0.024em,1px)]">
            <Sprite name="cat-sit" />
          </span>
          404
        </h1>

        <p className="text-sm text-balance text-muted-foreground max-w-sm">
          There is nothing here. Either I moved it or it never existed.
        </p>

        <div className="flex items-center gap-3 pt-4 flex-wrap justify-center">
          <Link
            href="/"
            className={button}
          >
            <IconHome className="size-4" />
            <span>~/home</span>
          </Link>

          <Link
            href="/diary"
            className={button}
          >
            <IconMarkdown className="size-4" />
            <span>diary.md</span>
          </Link>

          <Link
            href="/pdf"
            className={button}
          >
            <IconFileCv className="size-4" />
            <span>./cv.pdf</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
