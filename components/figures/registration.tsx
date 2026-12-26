"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { cn } from "@/lib/utils";
import { vars } from "../sprite";
import { Figure, FigureButton } from "./figure";
import { onReducedMotion, prefersReducedMotion } from "../motion";
import { usePlayOnView } from "./use-play-on-view";

const PEOPLE = Array.from({ length: 30 }, (_, i) => i);
const SPOTS = 3;

/** Where each person stands before registration opens. */
const crowd = (i: number) => ({
  x: 16 + (i % 10) * 43 + ((i * 7) % 5) * 3,
  y: 84 + Math.floor(i / 10) * 29 + ((i * 11) % 9),
  scale: 1,
});

/** Finishing order decides whether you get a mat or a place in the queue. */
const placed = (place: number) =>
  place < SPOTS ?
    { x: 137.5 + place * 66, y: 12, scale: 3 }
  : { x: 10 + (place - SPOTS) * 15.8, y: 152, scale: 1 };

function shuffled() {
  const order = [...PEOPLE];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/** How it ends for anybody who never sees it play. */
const FINISHED = PEOPLE.map((i) => (i * 7 + 11) % PEOPLE.length);

export default function Registration() {
  const { ref, plays, replay } = usePlayOnView();
  const [places, setPlaces] = useState<number[] | undefined>(FINISHED);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const gather = requestAnimationFrame(() => setPlaces(undefined));
    const open = plays ? setTimeout(() => setPlaces(shuffled()), 450) : 0;
    const stop = () => {
      cancelAnimationFrame(gather);
      clearTimeout(open);
    };
    const forget = onReducedMotion(() => {
      stop();
      setPlaces((now) => now ?? FINISHED);
    });
    return () => {
      stop();
      forget();
    };
  }, [plays]);

  // Paper shows how it ends.
  useEffect(() => {
    const finish = () => flushSync(() => setPlaces((now) => now ?? FINISHED));
    window.addEventListener("beforeprint", finish);
    return () => window.removeEventListener("beforeprint", finish);
  }, []);

  return (
    <Figure
      ref={ref}
      label="30 people going for 3 spots at once"
      note="The purple ones got in, the rest are waitlisted."
      controls={
        <div className="motion-reduce:hidden">
          <FigureButton onClick={replay}>Again</FigureButton>
        </div>
      }
    >
      <p className="mb-3 text-balance text-sm">
        Park Practice
        <span className="block text-sm text-subtext">
          Tai chi in Riverside Park, the class from the test
        </span>
      </p>
      <svg
        viewBox="0 0 440 184"
        aria-hidden="true"
        className="block w-full"
      >
        <defs>
          <path
            id="knight"
            d="M3 0h5v5h-5zM4 5h3v1h-3zM1 6h9v6h-9zM1 14h9v2h-9zM2 16h3v6h-3zM6 16h3v6h-3z"
          />
        </defs>
        {[0, 1, 2].map((spot) => (
          <rect
            key={spot}
            x={129 + spot * 66}
            y="2"
            width="50"
            height="78"
            rx="2"
            className="fill-primary/10 stroke-primary"
            strokeDasharray="4 3"
          />
        ))}
        <path
          d="M0 176h440"
          className="stroke-border"
        />
        {PEOPLE.map((i) => {
          const { x, y, scale } = places ? placed(places[i]) : crowd(i);
          const isIn = places && places[i] < SPOTS;
          return (
            <g
              key={i}
              style={{
                transform: `translate(${x}px, ${y}px) scale(${scale})`,
                ...vars({ "--delay": places && `${places[i] * 22}ms` }),
              }}
              className={cn(
                places &&
                  "motion-safe:transition-transform motion-safe:delay-(--delay) motion-safe:duration-700 motion-safe:ease-out",
              )}
            >
              <use
                href="#knight"
                className={cn(
                  "motion-safe:transition-colors motion-safe:duration-500",
                  isIn ? "fill-primary"
                  : places ? "fill-muted-foreground"
                  : "fill-foreground",
                )}
              />
              <path
                d="M1 12h9v2h-9z"
                className={
                  isIn ? "fill-warning"
                  : places ?
                    "fill-muted-foreground"
                  : "fill-secondary"
                }
              />
            </g>
          );
        })}
      </svg>
    </Figure>
  );
}
