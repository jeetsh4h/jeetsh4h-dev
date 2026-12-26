"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Figure } from "./figure";

function WindowBar({
  title,
  onClose,
}: {
  title: string;
  onClose?: () => void;
}) {
  return (
    <div className="flex h-9 items-center justify-between border-b border-border pl-3 text-xs text-subtext">
      {title}
      {onClose && (
        <button
          type="button"
          autoFocus
          onClick={onClose}
          aria-label="Close the new window"
          className="grid size-9 -outline-offset-2! cursor-pointer place-items-center text-foreground hover:text-primary-readable"
        >
          <svg
            viewBox="0 0 10 10"
            className="size-2.5 stroke-current stroke-[1.5]"
          >
            <path d="m1 1 8 8M9 1 1 9" />
          </svg>
        </button>
      )}
    </div>
  );
}

export default function ContextMenu() {
  const [isOpen, setOpen] = useState(false);
  const item = useRef<HTMLButtonElement>(null);

  const close = () => {
    // The menu can only take focus once it is back.
    flushSync(() => setOpen(false));
    item.current?.focus();
  };

  return (
    <Figure
      label="Opening a link in a new window in Ladybird"
      note={
        isOpen ? "And there it is." : (
          "I added the outlined one. Try clicking it."
        )
      }
    >
      <div
        className="relative h-52"
        onKeyDown={(event) => {
          if (event.key === "Escape" && isOpen) close();
        }}
      >
        <div className="absolute inset-0 rounded-md border border-border bg-card">
          <WindowBar title="Ladybird" />
          <p className="px-4 py-4 text-sm">
            A page with{" "}
            <span className="bg-accent/8 text-accent-readable dark:bg-accent/20 underline underline-offset-4">
              a link
            </span>{" "}
            in it.
          </p>
        </div>
        <div
          inert={isOpen}
          className="figure-menu absolute left-[max(0px,min(7.5rem,100%-13rem))] top-21 w-52 max-w-full rounded border border-border bg-background py-1 text-[0.8125rem] shadow-lg"
        >
          <p className="px-3 py-1.5 text-muted-foreground">Open in New Tab</p>
          <button
            ref={item}
            type="button"
            onClick={() => setOpen(true)}
            className="min-h-9 w-full cursor-pointer rounded-sm px-3 text-left font-semibold text-foreground outline-2 -outline-offset-2 outline-primary hover:bg-primary hover:text-primary-foreground focus-visible:bg-primary focus-visible:text-primary-foreground"
          >
            Open in New Window
          </button>
          <p className="px-3 py-1.5 text-muted-foreground">Copy URL</p>
        </div>
        {isOpen && (
          <div className="figure-window absolute bottom-4 left-12 right-4 top-12 overflow-hidden rounded-md border border-primary bg-background shadow-xl">
            <WindowBar
              title="Ladybird (another one)"
              onClose={close}
            />
            <svg
              viewBox="0 0 13 12"
              aria-hidden="true"
              shapeRendering="crispEdges"
              className="figure-ladybird mx-auto mt-5 h-20"
            >
              <path
                className="fill-foreground"
                d="M4 0h1v1h3V0h1v2h1v1H3V2h1zM0 4h13v1H0zM0 6h13v1H0zM0 8h13v1H0z"
              />
              <path
                fill="#ed8796"
                d="M3 3h7v1h1v5h-1v1H9v1H4v-1H3V9H2V4h1z"
              />
              <path
                className="fill-background"
                d="M6 3h1v8H6zM3 5h2v1H3zM8 5h2v1H8zM4 8h1v1H4zM8 8h1v1H8z"
              />
            </svg>
          </div>
        )}
      </div>
    </Figure>
  );
}
