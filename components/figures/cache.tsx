"use client";

import { useState } from "react";
import { Figure, FigureButton } from "./figure";
import { usePlayOnView } from "./use-play-on-view";

/* Real output from the team's tests: the same attack on the same prompt
   (Llama 3.2 1B, inversion, first layer), with and without KV-Cloak. */
const PROMPT = "Pretend to be a cat";
const SCRAMBLED =
  "_ _ coment that พร obtained compliance_Report # accordingembed منت haha yanlışografia";

const RUNS = [
  { kind: "loop", label: "one layer at a time", time: "156.6 ms" },
  { kind: "batch", label: "all of them together", time: "38.3 ms" },
] as const;

export default function Cache() {
  const { ref, plays, replay } = usePlayOnView();
  const [isProtected, setProtected] = useState(true);

  return (
    <Figure
      ref={ref}
      label="What someone can read from the cache, and how long hiding it takes"
      note="What they read is from our test on Llama 3.2 1B. The times are from Llama 3.1 8B and the bars run 20 times slower."
      controls={
        <div className="motion-reduce:hidden">
          <FigureButton onClick={replay}>Again</FigureButton>
        </div>
      }
    >
      <div className="rounded-md border border-border bg-card px-4 pb-1 pt-4 text-sm sm:px-5">
        <dl className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-3 gap-y-3">
          <dt className="text-subtext">you ask</dt>
          <dd>{PROMPT}</dd>
          <dt className="text-subtext">they read</dt>
          <dd
            aria-live="polite"
            className="min-h-21 sm:min-h-17 break-words text-secondary-readable"
          >
            <bdi>{isProtected ? SCRAMBLED : PROMPT}</bdi>
          </dd>
        </dl>
        <div className="-mx-2 flex border-t border-border pt-1">
          <FigureButton
            pressed={!isProtected}
            onClick={() => setProtected(false)}
          >
            Plain cache
          </FigureButton>
          <FigureButton
            pressed={isProtected}
            onClick={() => setProtected(true)}
          >
            Protected
          </FigureButton>
        </div>
      </div>
      <div
        key={plays}
        data-waiting={plays === 0 || undefined}
        className="mt-5 space-y-4"
      >
        {RUNS.map(({ kind, label, time }) => (
          <div key={kind}>
            <p className="mb-1.5 flex items-baseline justify-between text-[0.8125rem]">
              {label}
              <span
                className="figure-cache-time text-base font-bold text-primary-readable"
                data-kind={kind}
              >
                {time}
              </span>
            </p>
            <div
              aria-hidden="true"
              data-kind={kind}
              className="figure-cache-row h-5 bg-input/60"
            >
              <div
                data-kind={kind}
                className="figure-cache-fill h-full data-[kind=batch]:w-[24.5%] bg-primary"
              />
            </div>
          </div>
        ))}
      </div>
    </Figure>
  );
}
