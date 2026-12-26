"use client";

import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import Sprite, { vars } from "./sprite";
import { onReducedMotion, prefersReducedMotion } from "./motion";

type Pose = {
  at: number;
  y: number;
  eyes: "open" | "half" | "shut";
  blink?: boolean;
  flick?: boolean;
};
/** Your hand comes down, */
const PRESS: Pose[] = [
  { at: 0, y: 0, eyes: "half" },
  { at: 60, y: 1, eyes: "shut" },
];
/** it purrs for as long as you stay, */
const PURR = 110;
/** and pushes back when you let go. */
const NUDGE: Pose[] = [
  { at: 0, y: 0, eyes: "shut" },
  { at: 70, y: -2, eyes: "shut", blink: true },
  { at: 140, y: -3, eyes: "shut", blink: true, flick: true },
  { at: 230, y: -3, eyes: "shut", flick: true },
  { at: 320, y: -2, eyes: "shut" },
  { at: 410, y: -1, eyes: "half" },
  { at: 510, y: 0, eyes: "open" },
];
const HELD: Pose = { at: 0, y: 0, eyes: "shut" };

/** Petting never has to wait: another stroke picks up where the last one is. */
export function usePet() {
  const [pose, setPose] = useState<Pose | null>(null);
  const timers = useRef<number[]>([]);
  const pressedAt = useRef<number | undefined>(undefined);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  const later = (run: () => void, wait: number) =>
    timers.current.push(window.setTimeout(run, wait));
  const play = (poses: Pose[], wait = 0) =>
    poses.forEach((next) => later(() => setPose(next), wait + next.at));
  useEffect(() => clear, []);

  function press() {
    clear();
    pressedAt.current = performance.now();
    if (prefersReducedMotion()) {
      setPose(HELD);
      return;
    }
    // Already enjoying it: the eyes stay shut.
    if (pose?.eyes === "shut") setPose({ at: 0, y: 1, eyes: "shut" });
    else play(PRESS);
    const purr = (beat: number) => {
      setPose({ at: 0, y: beat % 2, eyes: "shut", flick: beat % 16 > 11 });
      later(() => purr(beat + 1), PURR);
    };
    later(() => purr(0), 320);
  }
  function release() {
    if (pressedAt.current === undefined) return;
    const held = performance.now() - pressedAt.current;
    pressedAt.current = undefined;
    clear();
    if (prefersReducedMotion()) {
      later(() => setPose(null), 400);
      return;
    }
    // Even the quickest tap gets the whole press.
    const wait = Math.max(0, 130 - held);
    if (wait > 70) later(() => setPose(PRESS[1]), wait - 70);
    play(NUDGE, wait);
    later(() => setPose(null), wait + 630);
  }

  const settle = useEffectEvent(() => {
    clear();
    setPose(pressedAt.current === undefined ? null : HELD);
  });
  useEffect(() => onReducedMotion(settle), []);

  // Switching windows can swallow the moment you let go.
  const letGo = useEffectEvent(release);
  useEffect(() => {
    const away = () => letGo();
    window.addEventListener("blur", away);
    return () => window.removeEventListener("blur", away);
  }, []);

  const petting = {
    onPointerDown: press,
    onPointerUp: release,
    onPointerLeave: release,
    onPointerCancel: release,
    onContextMenu: (event: MouseEvent) => event.preventDefault(),
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      if (!event.repeat) press();
    },
    onKeyUp: (event: KeyboardEvent) => {
      event.preventDefault();
      release();
    },
    onBlur: release,
    // Screen readers click without a pointer or a key.
    onClick: ({ detail }: MouseEvent) => {
      if (detail) return;
      press();
      release();
    },
  };
  return [pose, petting] as const;
}

/** Where the pupils rest, and how far they go. */
const EYES = [325, 379],
  EYE_LEVEL = -10;
const MAX_TRAVEL = { x: 5, y: 2 };
const resting = { x: -4, y: 2 };
/** Moves something by whole pixels of the drawing. */
const by = (x: number, y: number) => ({
  transform: `translate(calc(${x} * var(--px)), calc(${y} * var(--px)))`,
});
function useGaze() {
  const ref = useRef<HTMLDivElement>(null);
  const [look, setLook] = useState(resting);

  useEffect(() => {
    const cat = ref.current;
    const header = cat?.closest("header");
    const drawing = cat?.parentElement;
    const taxi = drawing?.querySelector(".bridge-taxi");
    const eyes = cat?.querySelector<HTMLElement>(".cat-open > .sprite");
    if (!header || !drawing || !taxi || !eyes || prefersReducedMotion()) return;
    const fine = window.matchMedia("(any-pointer: fine)");
    let pointer: PointerEvent | null = null;
    let idle: number;
    let timer: number | undefined;
    let current = resting;

    function watch() {
      const middle = eyes!.getBoundingClientRect();
      const box = pointer ? null : taxi!.getBoundingClientRect();
      const size = drawing!.offsetWidth / 528;
      const x0 = middle.left + middle.width / 2,
        y0 = middle.top + middle.height / 2;
      const dx = ((pointer?.clientX ?? box!.right) - x0) / size,
        dy = ((pointer?.clientY ?? box!.top + box!.height / 2) - y0) / size;
      const distance = Math.max(60, Math.hypot(dx, dy));
      const x = Math.round((dx * MAX_TRAVEL.x) / distance);
      const y = Math.round((dy * MAX_TRAVEL.y) / distance);
      if (x !== current.x || y !== current.y) {
        current = {
          x: current.x + Math.sign(x - current.x),
          y: current.y + Math.sign(y - current.y),
        };
        setLook(current);
      } else if (
        !drawing?.getAnimations().some((a) => a.playState === "running")
      ) {
        clearInterval(timer);
        timer = undefined;
      }
    }
    function start() {
      timer ??= window.setInterval(watch, 70);
    }
    function leave() {
      clearTimeout(idle);
      pointer = null;
      start();
    }
    function follow(event: PointerEvent) {
      if (
        !fine.matches ||
        event.pointerType === "touch" ||
        (!event.movementX && !event.movementY)
      )
        return;
      pointer = event;
      clearTimeout(idle);
      idle = window.setTimeout(leave, 1600);
      start();
    }
    start();
    drawing.addEventListener("animationstart", start);
    header.addEventListener("pointermove", follow);
    header.addEventListener("pointerleave", leave);
    const stop = () => {
      clearInterval(timer);
      clearTimeout(idle);
      drawing.removeEventListener("animationstart", start);
      header.removeEventListener("pointermove", follow);
      header.removeEventListener("pointerleave", leave);
    };
    const forget = onReducedMotion(() => {
      stop();
      setLook(resting);
    });
    return () => {
      stop();
      forget();
    };
  }, []);
  return { ref, look };
}

/** How long the page is left alone before the cat nods off. */
const BEDTIME = 20_000;
const DROWSY: Pose = { at: 0, y: 0, eyes: "half" };
const ASLEEP: Pose = { at: 0, y: 1, eyes: "shut", blink: true };

/** It wakes up at the first sign of you. */
function useNap() {
  const [nap, setNap] = useState<Pose | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let timers: number[] = [];
    let last = 0;
    const later = (pose: Pose | null, wait: number) =>
      timers.push(window.setTimeout(() => setNap(pose), wait));
    const stir = () => {
      // The mouse alone says this a hundred times a second.
      const now = performance.now();
      if (last && now - last < 250) return;
      last = now;
      timers.forEach(clearTimeout);
      timers = [];
      setNap((asleep) => asleep && DROWSY);
      later(null, 200);
      later(DROWSY, BEDTIME);
      later(ASLEEP, BEDTIME + 900);
    };
    stir();
    const signs = [
      "pointermove",
      "pointerdown",
      "pointerup",
      "click",
      "keydown",
      "scroll",
    ];
    for (const sign of signs)
      window.addEventListener(sign, stir, { passive: true });
    const stop = () => {
      timers.forEach(clearTimeout);
      for (const sign of signs) window.removeEventListener(sign, stir);
    };
    const forget = onReducedMotion(() => {
      stop();
      setNap(null);
    });
    return () => {
      stop();
      forget();
    };
  }, []);

  return nap;
}

export default function Cat({ pose: petted }: { pose: Pose | null }) {
  const { ref, look } = useGaze();
  const nap = useNap();
  const pose = petted ?? nap;
  return (
    <div
      ref={ref}
      className="cat"
      data-eyes={pose?.eyes}
      data-asleep={pose === ASLEEP || undefined}
    >
      <Sprite name={pose?.flick ? "cat-tail-flick" : "cat-tail"} />
      <Sprite name="cat-body" />
      <div
        className="breath"
        style={by(0, pose?.y ?? 0)}
      >
        <Sprite name="cat-head" />
        <div className="cat-open">
          <Sprite name="cat-eyes" />
          {EYES.map((x) => (
            <div
              key={x}
              style={by(x + look.x, EYE_LEVEL + look.y)}
            >
              <Sprite name="cat-pupil" />
            </div>
          ))}
        </div>
        <div className="cat-half">
          <Sprite name="cat-half" />
          <div style={by(Math.max(-4, Math.min(4, look.x)), 0)}>
            <Sprite name="cat-half-pupils" />
          </div>
        </div>
        <Sprite
          name="cat-blink"
          className="cat-blink"
        />
        <Sprite name="me" />
        <div
          className="me-blink"
          data-blink={pose?.blink}
        >
          <Sprite name="me-blink" />
        </div>
      </div>
      {[0, 1, 2].map((nth) => (
        <div
          key={nth}
          className="snore"
          style={vars({ "--nth": nth })}
        >
          <Sprite name="z" />
        </div>
      ))}
    </div>
  );
}
