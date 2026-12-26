"use client";

import {
  useState,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import {
  BENCH,
  DOG,
  DOG_TAIL,
  LAMP,
  PROPS,
  RAT,
  draw,
  type Who,
  CAST,
  JEET_SITTING,
} from "./cast";
import { prefersReducedMotion } from "./figures/use-play-on-view";
import { hurry } from "./motion";
import Note from "./note";
import Person, { layer, vars } from "./person";
import { Bell, EARLY, SEATS, Train, doorOf, useTrain } from "./stop";
import { SOCIALS } from "@/lib/content/socials";

/** Where everyone ends up. Left to right is the order of the doors, so nobody
    has to walk through anybody. A phone has less room. */
const SPOTS: [who: Who, x: number, words: string, onPhone?: number][] = [
  ["student", -56, "here for office hours"],
  ["umbrella", -35, "checked the forecast"],
  ["gi", -12, "got the last spot", 2],
  ["cane", 8, "tried my prototype", 17],
  ["mat", 28, "off to a class", 35],
  ["cat", 47, "pretending to be a cat", 51],
  ["senior", 67, "one of 10,000 downloads"],
  ["laptop", 87, "has never coded before"],
  ["jeet", 126, "me"],
];
/** When they reach the door, in seconds. Two people sharing one take turns. */
const OUT: Partial<Record<Who, number>> = {
  gi: 1.35,
  cane: 1.35,
  cat: 1.35,
  jeet: 1.45,
  senior: 1.55,
  mat: 1.9,
  laptop: 2.1,
};
const RIDERS = SPOTS.map(([who]) => who).filter((who) => !EARLY.includes(who));

/** What I do on the bench, one after the other. */
const LATELY: [prop: keyof typeof PROPS, words: string][] = [
  ["game", "may you win all your 50/50s"],
  ["football", "força barça"],
  ["navi", "devilwalk\u00a01, s1mple\u00a01"],
  ["chime", "fa ri doo la see ma net"],
  ["book", "any book suggestions?"],
];

const timing = (who: Who, x: number) => {
  const door = doorOf(who);
  const walk = 0.1 + Math.abs(door - x) / 48;
  const steps = Math.ceil((0.45 + walk) / 0.24);
  return vars({
    "--door": door,
    "--at": `${OUT[who]}s`,
    "--walk": `${walk}s`,
    "--steps": steps,
    "--stride": `${(0.45 + walk) / steps}s`,
    "--aisle": Math.abs(door - SEATS[who][0]),
  });
};
const SPOT = Object.fromEntries(SPOTS.map(([who, x]) => [who, x])) as Record<
  Who,
  number
>;

/** Every pat starts the tail again, however fast they come. */
const wag = ({ currentTarget }: MouseEvent<HTMLElement>) => {
  if (prefersReducedMotion()) return;
  currentTarget.querySelector(".tail")?.animate(
    [
      { transform: "none", easing: "steps(1)" },
      {
        transform: "translateY(calc(-1 * var(--px)))",
        easing: "steps(1)",
      },
      { transform: "none" },
    ],
    { duration: 180, iterations: 6 },
  );
};

export default function LastStop({ children }: { children: ReactNode }) {
  const { call, stop } = useTrain();
  const [who, setWho] = useState<Who>("jeet");
  const [lately, setLately] = useState(0);
  const [rat, setRat] = useState(false);
  const [prop, doing] = LATELY[lately];

  /** Whoever the mouse is next to looks at it. */
  const lookAt = ({ currentTarget, clientX }: PointerEvent<HTMLElement>) => {
    for (const person of currentTarget.querySelectorAll<HTMLElement>(
      ".turns",
    )) {
      const { left, width } = person.getBoundingClientRect();
      const away = clientX - left - width / 2;
      if (Math.abs(away) < 110) person.dataset.left = String(away < -4);
    }
  };

  return (
    <>
      <div
        {...stop}
        className="stop leaves"
        style={vars({ "--leave": "3.4s" })}
      >
        {children}
        <div
          className="yard"
          onPointerMove={lookAt}
          onAnimationEnd={({ animationName }) => {
            if (animationName === "depart") setRat(true);
          }}
        >
          <Train
            riders={RIDERS}
            styleFor={(who) => timing(who, SPOT[who])}
          />
          <svg
            className="prop lamp"
            style={vars({ "--x": 107 })}
            viewBox="0 0 14 45"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            {layer(LAMP)}
          </svg>
          <svg
            className="prop bench"
            style={vars({ "--x": 122 })}
            viewBox="0 0 48 28"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            {layer(BENCH)}
          </svg>
          <button
            type="button"
            className="who dog"
            aria-label="Pet the dog"
            onClick={wag}
            style={vars({ "--x": 151 })}
          >
            <svg
              className="tail"
              viewBox="0 0 18 28"
              shapeRendering="crispEdges"
              aria-hidden="true"
            >
              {layer(DOG_TAIL)}
            </svg>
            <Person sprite={DOG} />
          </button>
          {SPOTS.map(([name, x, words, onPhone]) => {
            const me = name === "jeet";
            return (
              <button
                key={name}
                type="button"
                className={`who front ${me ? "" : "turns"} ${EARLY.includes(name) ? "early" : "walks"} ${EARLY.includes(name) ? "max-sm:hidden" : ""}`}
                aria-label={me ? `Me, ${doing}` : words}
                onPointerEnter={() => setWho(name)}
                onFocus={() => setWho(name)}
                onClick={() => {
                  setWho(name);
                  if (me) setLately((n) => (n + 1) % LATELY.length);
                }}
                style={{
                  ...vars({ "--spot": x, "--phone": onPhone }),
                  ...(EARLY.includes(name) ? undefined : timing(name, x)),
                }}
              >
                {me ?
                  <>
                    <span className="walker">
                      <Person sprite={CAST.jeet} />
                    </span>
                    <span className="sitting">
                      <Person sprite={JEET_SITTING} />
                      <svg
                        viewBox="0 0 18 28"
                        shapeRendering="crispEdges"
                        aria-hidden="true"
                      >
                        {layer(draw(PROPS[prop]))}
                      </svg>
                    </span>
                  </>
                : <Person
                    sprite={CAST[name]}
                    outside
                  />
                }
              </button>
            );
          })}
          {SPOTS.filter(([name]) => name === who).map(
            ([name, x, words, onPhone]) => (
              <div
                key={name + lately}
                className="who bubble pointer-events-none"
                aria-hidden="true"
                // Next to the lamp there is only room on the other side.
                data-flip={x > 40 && x < 110}
                style={vars({
                  "--spot": x,
                  "--phone": onPhone,
                  "--gap":
                    name === "cat" ? 12
                    : name === "umbrella" ? -1
                    : name === "jeet" ? 0
                    : 4,
                })}
              >
                <Note>{name === "jeet" ? doing : words}</Note>
              </div>
            ),
          )}
        </div>
        {rat && (
          <svg
            className="rat"
            viewBox="0 0 32 13"
            shapeRendering="crispEdges"
            aria-hidden="true"
            onClick={({ currentTarget }) => hurry(currentTarget)}
            onAnimationEnd={() => setRat(false)}
          >
            <g className="edge">{layer([...RAT.body, ...RAT.slice])}</g>
            {layer(RAT.body)}
            <g className="stand">{layer(RAT.stand)}</g>
            <g className="stride">{layer(RAT.stride)}</g>
            <g className="slice">{layer(RAT.slice)}</g>
          </svg>
        )}
        <Bell call={call} />
      </div>
      <p className="flex flex-wrap items-center gap-x-4 text-lg sm:gap-x-6">
        <span className="font-bold text-primary-readable">Come say hi!</span>
        {SOCIALS.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className="bracketed inline-flex min-h-11 items-center text-accent-readable underline decoration-accent-readable/40 underline-offset-4 hover:decoration-accent-readable"
          >
            {label}
          </a>
        ))}
      </p>
    </>
  );
}
