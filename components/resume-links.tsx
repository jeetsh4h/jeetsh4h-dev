"use client";

import { Popover } from "@base-ui/react/popover";
import { IconChevronDown, IconFileCv } from "@tabler/icons-react";
import Link from "next/link";
import { buttonVariants } from "./ui/button-variants";

export default function ResumeLinks() {
  const item =
    "block rounded px-3 py-2.5 hover:bg-input/30 focus-visible:bg-input/30";
  return (
    <div className="inline-flex items-center">
      <a
        className={buttonVariants({
          size: "lg",
          className: "h-10 rounded-r-none px-3 text-sm",
        })}
        href="/resumes/software.pdf"
      >
        <IconFileCv aria-hidden="true" />
        Résumé
      </a>
      <Popover.Root>
        <Popover.Trigger
          aria-label="More résumés and CV"
          className={buttonVariants({
            size: "icon-lg",
            className:
              "h-10 w-10 rounded-l-none border-l-primary-foreground/25",
          })}
        >
          <IconChevronDown aria-hidden="true" />
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner
            align="start"
            alignOffset={-40}
            sideOffset={6}
            className="z-50"
          >
            <Popover.Popup
              aria-label="Résumés and CV"
              className="max-w-[calc(100vw-2rem)] rounded-md border border-border bg-card p-1 font-mono text-sm text-foreground shadow-lg"
            >
              <a
                className={item}
                href="/resumes/systems.pdf"
              >
                Systems engineering résumé
              </a>
              <a
                className={item}
                href="/cv.pdf"
              >
                Full CV
              </a>
              <Link
                className={item}
                href="/resumes"
              >
                All résumés
              </Link>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
}
