"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Figure, FigureButton } from "./figure";

export default function Apostrophe() {
  const [fixed, setFixed] = useState(true);
  const name = cn("text-accent-readable", !fixed && "text-inherit");

  return (
    <Figure
      label="The Nilakan editor before and after the fix"
      note={
        fixed ?
          "Both apostrophes now mean “next value”."
        : "The editor thinks the green bit is a string."
      }
      controls={
        <>
          <FigureButton
            pressed={!fixed}
            onClick={() => setFixed(false)}
          >
            Before
          </FigureButton>
          <FigureButton
            pressed={fixed}
            onClick={() => setFixed(true)}
          >
            After
          </FigureButton>
        </>
      }
    >
      <div className="overflow-x-auto rounded-md border border-border bg-card px-4 pb-7 pt-12 text-[clamp(1.25rem,6vw,1.75rem)] leading-relaxed sm:px-6 md:text-[clamp(1.25rem,2.3vw,1.75rem)]">
        <code className="grid font-[inherit] grid-cols-[2rem_1fr] items-baseline whitespace-pre sm:grid-cols-[2.75rem_1fr]">
          <span
            aria-hidden="true"
            className="text-sm text-muted-foreground"
          >
            1
          </span>
          <span>
            <span className="text-accent-readable">c</span>.next
            <span
              className={cn(
                "relative bg-primary/15 transition-colors",
                fixed ? "text-secondary-readable" : "text-string",
              )}
            >
              &apos;
              <span
                aria-hidden="true"
                className="absolute -top-7 left-3 flex -rotate-6 items-end gap-1 font-hand text-base font-semibold leading-none text-secondary-readable"
              >
                <svg
                  viewBox="0 0 38 24"
                  className="mt-3 w-8 fill-none stroke-current stroke-2"
                  strokeLinecap="round"
                >
                  <path d="M35 3Q7 0 3 19M1 11l2 9 8-5" />
                </svg>
                <span className="mb-4">this one!</span>
              </span>
            </span>
            <span className={cn("transition-colors", !fixed && "text-string")}>
              {" = "}
              <span className={name}>p</span>
            </span>
          </span>
          <span
            aria-hidden="true"
            className="text-sm text-muted-foreground"
          >
            2
          </span>
          <span>
            <span className={cn("transition-colors", !fixed && "text-string")}>
              <span className={name}>c</span>&apos;
            </span>
            {" = "}
            <span className="text-accent-readable">c</span>.next
          </span>
        </code>
      </div>
    </Figure>
  );
}
