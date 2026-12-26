"use client";

import { useEffect, useRef, useState } from "react";
import { Figure } from "./figure";

type Step = "page" | "menu" | "window";

const NOTES: Record<Step, string> = {
  page: "Right click the link. Tapping it works too.",
  menu: "I added the one in the middle.",
  window: "And there it is.",
};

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
  const [step, setStep] = useState<Step>("page");
  const link = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (step !== "menu") return;
    const dismiss = (event: Event) => {
      const target = event.target as Node;
      if (menu.current?.contains(target) || link.current?.contains(target))
        return;
      // The new window takes focus while this is still listening in Safari.
      setStep((current) => (current === "menu" ? "page" : current));
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [step]);

  const backToPage = () => {
    setStep("page");
    link.current?.focus();
  };

  return (
    <Figure
      label="Opening a link in a new window in Ladybird"
      note={NOTES[step]}
    >
      <div
        className="relative h-52"
        onKeyDown={(event) => {
          if (event.key === "Escape" && step !== "page") backToPage();
        }}
      >
        <div className="absolute inset-0 rounded-md border border-border bg-card">
          <WindowBar title="Ladybird" />
          <p className="px-4 py-4 text-sm">
            A page with{" "}
            <button
              ref={link}
              type="button"
              aria-expanded={step === "menu"}
              onClick={() => setStep(step === "menu" ? "page" : "menu")}
              onContextMenu={(event) => {
                event.preventDefault();
                setStep("menu");
              }}
              className="-my-3 cursor-pointer py-3 text-accent-readable underline underline-offset-4"
            >
              a link
            </button>{" "}
            in it.
          </p>
        </div>
        {step === "menu" && (
          <div
            ref={menu}
            className="absolute left-[min(7.5rem,calc(100%-13rem))] top-21 w-52 rounded border border-border bg-background py-1 text-[0.8125rem] shadow-lg motion-safe:animate-[figure-pop_120ms_ease-out]"
          >
            <p className="px-3 py-1.5 text-muted-foreground">Open in New Tab</p>
            <button
              type="button"
              autoFocus
              onClick={() => setStep("window")}
              className="min-h-9 w-full cursor-pointer bg-primary px-3 text-left font-semibold text-primary-foreground"
            >
              Open in New Window
            </button>
            <p className="px-3 py-1.5 text-muted-foreground">Copy URL</p>
          </div>
        )}
        {step === "window" && (
          <div className="absolute bottom-4 left-12 right-4 top-12 origin-top-left rounded-md border border-primary bg-background shadow-xl motion-safe:animate-[figure-window_260ms_cubic-bezier(.2,.8,.3,1.1)]">
            <WindowBar
              title="Ladybird (another one)"
              onClose={backToPage}
            />
            <svg
              viewBox="0 0 13 12"
              aria-hidden="true"
              shapeRendering="crispEdges"
              className="mx-auto mt-5 h-20"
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
