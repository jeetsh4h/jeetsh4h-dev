"use client";

import { useState } from "react";
import { Figure, FigureButton } from "./figure";
import { usePlayOnView } from "./use-play-on-view";
import Sprite from "../sprite";

/* Real output from the team's tests: the same attack on the same prompt
   (Llama 3.2 1B, inversion, first layer), with and without KV-Cloak. */
const PROMPT = "Pretend to be a cat";
const SCRAMBLED = (
  <>
    _ _ coment that พร obtained compliance_Report # accordingembed منت haha
    yanlı
    {/* Our font would need another file for this one letter. */}
    <span className="font-[monospace]">ş</span>ografia
  </>
);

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
      <div className="relative rounded-md border border-border bg-card px-4 pb-1 pt-4 text-sm sm:px-5">
        {!isProtected && (
          <div className="absolute bottom-0 right-4 h-14 w-9 [--px:2px]">
            <Sprite name="cat-sit" />
          </div>
        )}
        <dl className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-3 gap-y-3 max-[16rem]:grid-cols-[minmax(0,1fr)]">
          <dt className="text-subtext">you ask</dt>
          <dd>{PROMPT}</dd>
          <dt className="text-subtext">they read</dt>
          {/* Both take the same room, so the buttons stay under your finger. */}
          <dd className="grid min-h-21 grid-cols-[minmax(0,1fr)] break-words text-secondary-readable *:[grid-area:1/1]">
            <bdi
              aria-hidden="true"
              className="invisible"
            >
              {SCRAMBLED}
            </bdi>
            <bdi aria-live="polite">{isProtected ? SCRAMBLED : PROMPT}</bdi>
          </dd>
        </dl>
        <div className="-mx-2 mt-3 flex flex-wrap border-t border-border pt-1">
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
            <p className="mb-1.5 flex items-baseline justify-between text-sm">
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
