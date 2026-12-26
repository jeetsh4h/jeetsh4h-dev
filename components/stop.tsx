"use client";

import {
  useEffect,
  useRef,
  useState,
  type AnimationEvent,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  BELL,
  BELL_POST,
  CAR,
  CAST,
  DOORWAYS,
  FLOURISH,
  INSIDE,
  LIFT,
  SHELL,
  type Who,
} from "./cast";
import { hurry } from "./motion";
import Person, { layer, vars } from "./person";

/** Where everyone sits, and which door they use. Jeet gets the front. */
const SEATS: Record<Who, [x: number, door: number]> = {
  jeet: [167, 4],
  mat: [43, 1],
  cane: [21, 1],
  gi: [-1, 0],
  laptop: [105, 3],
  senior: [83, 3],
  cat: [58, 2],
  umbrella: [145, 5],
  student: [123, 4],
};
/** Drawn oldest first, so Jeet is always aboard. */
const ORDER = Object.keys(SEATS) as Who[];
const doorOf = (who: Who) => DOORWAYS[SEATS[who][1]] - 5;

type State = "done" | "waiting" | "go" | "gone";

type Visit = { stop: Element; arrive: () => void; leave: () => void };

/* There is only one train. Stops wait in line for it, from the top of the page
   to the bottom, and nobody waits for a train they can't see. */
let here: Visit | undefined;
let line: Visit[] = [];
let coming: number | undefined;

const onScreen = ({ stop }: Visit) => {
  const { top, bottom } = stop.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight;
};

function request(visit: Visit) {
  if (here === visit || line.includes(visit)) return;
  line.push(visit);
  if (!here) sendNext();
  else if (onScreen(here)) hurry(here.stop);
  else depart(here);
}
function withdraw(visit: Visit) {
  line = line.filter((other) => other !== visit);
}
function depart(visit: Visit) {
  if (here !== visit) return;
  here = undefined;
  visit.leave();
  sendNext();
}
function sendNext() {
  // Two frames, so every stop on screen is in line and has its platform drawn.
  coming ??= requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      coming = undefined;
      line.sort((a, b) =>
        (
          a.stop.compareDocumentPosition(b.stop) &
          Node.DOCUMENT_POSITION_FOLLOWING
        ) ?
          -1
        : 1,
      );
      while (!here && line.length) {
        const visit = line.shift()!;
        if (onScreen(visit)) here = visit;
        else visit.leave();
      }
      here?.arrive();
    }),
  );
}

/** One train at one stop, and `call` to bring it back. */
function useTrain() {
  const ref = useRef<HTMLDivElement>(null);
  const visit = useRef<Visit>(null);
  const [state, setState] = useState<State>("waiting");

  useEffect(() => {
    if (!ref.current) return;
    const mine: Visit = {
      stop: ref.current,
      arrive: () => {
        stopWatching();
        setState("go");
      },
      leave: () => setState("gone"),
    };
    visit.current = mine;
    let observer: IntersectionObserver | undefined;
    const watch = () => {
      observer?.disconnect();
      // On a tall screen the last stop never gets far up the window.
      const margin = Math.min(200, window.innerHeight * 0.22);
      observer = new IntersectionObserver(
        (entries) => {
          const { isIntersecting, boundingClientRect } = entries.at(-1)!;
          if (isIntersecting) request(mine);
          else withdraw(mine);
          setState(
            isIntersecting || boundingClientRect.top > 0 ? "waiting" : "done",
          );
        },
        { rootMargin: `0px 0px ${-margin}px 0px` },
      );
      observer.observe(mine.stop);
    };
    const stopWatching = () => {
      observer?.disconnect();
      window.removeEventListener("resize", watch);
    };
    const giveUp = () => {
      stopWatching();
      withdraw(mine);
      depart(mine);
    };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const calmDown = () => {
      if (!still.matches) return;
      giveUp();
      setState("done");
    };
    still.addEventListener("change", calmDown);
    if (!still.matches) {
      watch();
      window.addEventListener("resize", watch);
    }
    return () => {
      still.removeEventListener("change", calmDown);
      giveUp();
    };
  }, []);

  return {
    call: () => {
      if (!visit.current || state === "go") return;
      setState("waiting");
      request(visit.current);
    },
    stop: {
      ref,
      "data-state": state,
      onClick: ({ target }: MouseEvent) => {
        if (state === "go" && ref.current && target instanceof Element)
          if (target.closest(".train")) hurry(ref.current);
      },
      onAnimationEnd: ({ animationName }: AnimationEvent) => {
        if (animationName !== "depart" && animationName !== "pass") return;
        if (visit.current) depart(visit.current);
      },
    },
  };
}

/** Calls the train back. It is part of the platform, so it is always there. */
function Bell({ call }: { call: () => void }) {
  const flourish = (
    <svg
      viewBox="0 0 21 3"
      shapeRendering="crispEdges"
    >
      {layer(FLOURISH)}
    </svg>
  );
  return (
    <div className="bell">
      <svg
        viewBox="0 0 19 39"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {layer(BELL_POST)}
        <g className="ringer">{layer(BELL)}</g>
      </svg>
      <button
        type="button"
        aria-label="Call the train back"
        onClick={call}
      >
        <span
          className="prompt"
          aria-hidden="true"
        >
          {flourish}
          CALL
          {flourish}
        </span>
      </button>
    </div>
  );
}

function Train({
  riders,
  styleFor,
}: {
  riders: Who[];
  /** Timing for the ones who get on or off here. */
  styleFor: (who: Who, i: number) => CSSProperties | undefined;
}) {
  return (
    <div
      className="train"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 186 34"
        shapeRendering="crispEdges"
      >
        {layer(INSIDE)}
      </svg>
      {riders.map((who, i) => {
        const timing = styleFor(who, i);
        return (
          <div
            key={who}
            className={`who inside ${timing ? "new walks" : ""}`}
            style={{
              ...vars({
                "--x": SEATS[who][0],
                "--y": 4 + (LIFT[who] ?? 0),
                // All of the cat fits in a window.
                "--tuck": who === "cat" ? 0 : 3,
              }),
              ...timing,
            }}
          >
            <Person sprite={CAST[who]} />
          </div>
        );
      })}
      {DOORWAYS.flatMap((x) =>
        [0, 4].map((dx) => (
          <span
            key={x + dx}
            className="door"
            style={vars({ "--x": x + dx, "--way": dx ? 1 : -1 })}
          />
        )),
      )}
      <svg
        viewBox="0 0 186 34"
        shapeRendering="crispEdges"
      >
        {layer(SHELL)}
      </svg>
    </div>
  );
}

/** These two never take the train. They are at the last stop already. */
export const EARLY: Who[] = ["umbrella", "student"];

/** A section heading, and whoever is waiting for the train next to it. With
    nobody there, the train goes straight through. */
export function Stop({
  children,
  boarding,
}: {
  children: ReactNode;
  boarding: Who[];
}) {
  const { call, stop } = useTrain();
  const riders =
    boarding.length ?
      [...boarding, ...ORDER.slice(0, ORDER.indexOf(boarding[0]))]
    : ORDER.filter((who) => !EARLY.includes(who));
  // The one in the middle clears the shared door before the other two move.
  const timing = (i: number, who: Who) => {
    const start = SEATS[who][0] + [0, 0, 3][i];
    return vars({
      "--start": start,
      "--door": doorOf(who),
      "--at": i === 1 ? "1360ms" : "2020ms",
      "--steps": 3,
      "--stride": "0.22s",
      "--distance": Math.abs(start - doorOf(who)),
    });
  };

  return (
    <div
      {...stop}
      className={`stop boards ${boarding.length ? "" : "passes"}`}
      // On a phone, the carriage they get into is the one you see.
      style={vars({
        "--car": Math.floor(SEATS[riders[0]][0] / CAR) * CAR,
      })}
    >
      {children}
      <div className="platform">
        <div className="yard">
          <Train
            riders={riders}
            styleFor={(who, i) =>
              i < boarding.length ? timing(i, who) : undefined
            }
          />
          {boarding.map((who, i) => (
            <div
              key={who}
              className="who front walks"
              aria-hidden="true"
              style={timing(i, who)}
            >
              <Person
                sprite={CAST[who]}
                outside
              />
            </div>
          ))}
        </div>
      </div>
      <Bell call={call} />
    </div>
  );
}

export { Bell, SEATS, Train, doorOf, useTrain };
