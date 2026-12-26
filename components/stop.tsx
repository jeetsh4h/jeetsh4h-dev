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
import { hurry, onReducedMotion, prefersReducedMotion } from "./motion";
import Sprite, { Person, vars } from "./sprite";

/** Where everyone sits, which door they use, and how far up they sit to look
    out of the window. Drawn oldest first, so Jeet is always aboard. */
const SEATS = {
  jeet: { x: 167, door: 4, lift: -1 },
  mat: { x: 43, door: 1, lift: 0 },
  cane: { x: 21, door: 1, lift: 0 },
  gi: { x: -1, door: 0, lift: 4 },
  laptop: { x: 105, door: 3, lift: 3 },
  senior: { x: 83, door: 3, lift: 0 },
  cat: { x: 58, door: 2, lift: 8 },
  umbrella: { x: 145, door: 5, lift: 0 },
  student: { x: 123, door: 4, lift: 0 },
};
export type Who = keyof typeof SEATS;
const ORDER = Object.keys(SEATS) as Who[];

/** Three carriages, with two doors each. */
const CARRIAGE = 62;
const DOORWAYS = [15, 37, 77, 99, 139, 161];
const doorOf = (who: Who) => DOORWAYS[SEATS[who].door] - 5;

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

/** One train at one stop, and `call` to bring it back, or to hurry it along. */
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
    const forget = onReducedMotion(() => {
      giveUp();
      setState("done");
    });
    let settle: number | undefined;
    if (prefersReducedMotion())
      settle = requestAnimationFrame(() => setState("done"));
    else {
      watch();
      window.addEventListener("resize", watch);
    }
    return () => {
      if (settle) cancelAnimationFrame(settle);
      forget();
      giveUp();
    };
  }, []);

  return {
    here: state === "go",
    call: () => {
      if (!visit.current) return;
      if (state === "go") return hurry(visit.current.stop);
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
function Bell({
  call,
  to,
  here,
}: {
  call: () => void;
  to: string;
  here: boolean;
}) {
  return (
    <div className="bell">
      <Sprite name="bell-post" />
      <Sprite
        name="bell"
        className="ringer"
      />
      <button
        type="button"
        aria-label={here ? "Hurry the train" : `Call the train back to ${to}`}
        onClick={call}
      >
        <span
          className="prompt"
          aria-hidden="true"
        >
          <Sprite name="flourish" />
          CALL
          <Sprite name="flourish" />
        </span>
      </button>
    </div>
  );
}

function Train({
  riders,
  front,
  styleFor,
}: {
  riders: Who[];
  /** Who sits with me on a phone, where there is only one carriage. */
  front?: Who[];
  /** Timing for the ones who get on or off here. */
  styleFor: (who: Who, i: number) => CSSProperties | undefined;
}) {
  return (
    <div
      className="train"
      aria-hidden="true"
    >
      <Sprite name="inside" />
      {riders.map((who, i) => {
        const timing = styleFor(who, i);
        return (
          <div
            key={who}
            className={`who inside ${timing ? "new walks" : ""}`}
            data-front={
              who === "jeet" ? "me" : front?.includes(who) || undefined
            }
            style={{
              ...vars({
                "--seat": SEATS[who].x,
                "--y": 4 + SEATS[who].lift,
                // All of the cat fits in a window.
                "--tuck": who === "cat" ? 0 : 3,
              }),
              ...timing,
            }}
          >
            <Person name={who} />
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
      <Sprite name="shell" />
    </div>
  );
}

/** These two never take the train. They are at the last stop already. */
export const EARLY: Who[] = ["umbrella", "student"];

/** A section heading, and whoever is waiting for the train next to it. With
    nobody there, the train goes straight through. */
export function Stop({
  name,
  children,
  boarding,
}: {
  name: string;
  children: ReactNode;
  boarding: Who[];
}) {
  const { here, call, stop } = useTrain();
  const group: Who[] = boarding.length ? boarding : ["laptop", "senior", "cat"];
  // The first one would be in my seat.
  const front = group.slice(1);
  const riders =
    boarding.length ?
      [...boarding, ...ORDER.slice(0, ORDER.indexOf(boarding[0]))]
    : ORDER.filter((who) => !EARLY.includes(who));
  // The one in the middle clears the shared door before the other two move.
  const timing = (i: number, who: Who) => {
    const start = SEATS[who].x + [0, 0, 3][i];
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
      style={vars({
        "--car": Math.floor(SEATS[group[0]].x / CARRIAGE) * CARRIAGE,
      })}
    >
      {children}
      <div className="platform">
        <div className="yard">
          <Train
            riders={riders}
            front={front}
            styleFor={(who, i) =>
              i < boarding.length ? timing(i, who) : undefined
            }
          />
          {boarding.map((who, i) => (
            <div
              key={who}
              className="who front walks"
              data-front={front.includes(who) || undefined}
              aria-hidden="true"
              style={timing(i, who)}
            >
              <Person name={who} />
            </div>
          ))}
        </div>
      </div>
      <Bell
        here={here}
        call={call}
        to={name}
      />
    </div>
  );
}

export { Bell, SEATS, Train, doorOf, useTrain };
