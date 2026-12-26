"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import Sprite from "../sprite";
import { Figure, FigureButton } from "./figure";
import { onReducedMotion, prefersReducedMotion } from "../motion";
import { usePlayOnView } from "./use-play-on-view";

const LAG = { before: 59.1, after: 10.5 };
const LAP_MS = 2800;

type Point = { time: number; x: number; y: number };

/** The position at `time`, between the two samples around it. */
function positionAt(trail: Point[], time: number) {
  const next = trail.findIndex((point) => point.time >= time);
  if (next === -1) return trail[trail.length - 1];
  if (next === 0) return trail[0];
  const a = trail[next - 1];
  const b = trail[next];
  const t = (time - a.time) / (b.time - a.time || 1);
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

export default function Spotlight() {
  const { ref, plays, replay } = usePlayOnView();
  const [version, setVersion] = useState<keyof typeof LAG>("after");
  const screen = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const light = useRef<HTMLDivElement>(null);
  const trail = useRef<Point[]>([]);
  const lapStart = useRef<number>(undefined);
  const frame = useRef(0);
  const lag = LAG[version];

  const draw = useCallback(
    function tick(now: number) {
      let lapEnded = false;
      const box = screen.current;
      if (!box || !cursor.current || !light.current) return;

      if (lapStart.current !== undefined) {
        const progress = (now - lapStart.current) / LAP_MS;
        const angle = progress * Math.PI * 3.5;
        trail.current.push({
          time: now,
          x: box.clientWidth * (0.5 - 0.36 * Math.cos(angle)),
          y: box.clientHeight * (0.5 + 0.27 * Math.sin(angle * 1.5)),
        });
        if (progress >= 1) {
          lapStart.current = undefined;
          lapEnded = true;
        }
      }

      const points = trail.current;
      if (points.length === 0) return;
      const mouse = points[points.length - 1];
      const spot = positionAt(points, now - lag);
      cursor.current.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;
      light.current.style.transform = `translate(${spot.x}px, ${spot.y}px)`;
      while (points.length > 2 && points[1].time < now - 200) points.shift();

      // Stop the lap mid-move so the lag stays on screen, but let the
      // spotlight catch up with a real mouse.
      const settled =
        lapStart.current === undefined && now - mouse.time > lag + 20;
      frame.current = lapEnded || settled ? 0 : requestAnimationFrame(tick);
    },
    [lag],
  );

  const start = useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(draw);
  }, [draw]);

  // Rest with the spotlight trailing the cursor, as if caught mid-move.
  const rest = useCallback(() => {
    const box = screen.current;
    if (!box || !cursor.current || !light.current) return;
    trail.current = [];
    const x = box.clientWidth * 0.62;
    const y = box.clientHeight * 0.5;
    cursor.current.style.transform = `translate(${x}px, ${y}px)`;
    light.current.style.transform = `translate(${x - lag}px, ${y}px)`;
  }, [lag]);

  // Another size leaves the cursor somewhere else, or nowhere.
  useEffect(() => {
    rest();
    const resized = new ResizeObserver(() => {
      if (!frame.current) rest();
    });
    resized.observe(screen.current!);
    return () => resized.disconnect();
  }, [rest]);

  useEffect(() => {
    if (plays === 0 || prefersReducedMotion()) return;
    lapStart.current = performance.now();
    trail.current = [];
    start();
    const stop = () => {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
    const forget = onReducedMotion(() => {
      stop();
      lapStart.current = undefined;
      rest();
    });
    return () => {
      stop();
      forget();
    };
  }, [plays, start, rest]);

  const show = (next: keyof typeof LAG) => {
    setVersion(next);
    replay();
  };

  const follow = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    lapStart.current = undefined;
    trail.current.push({
      time: performance.now(),
      x: event.clientX - box.left,
      y: event.clientY - box.top,
    });
    start();
  };

  return (
    <Figure
      ref={ref}
      label="Find My Mouse following the cursor"
      note={`The spotlight is ${lag} ms behind. Try moving the cursor.`}
      controls={
        <>
          <FigureButton
            pressed={version === "before"}
            onClick={() => show("before")}
          >
            Before
          </FigureButton>
          <FigureButton
            pressed={version === "after"}
            onClick={() => show("after")}
          >
            After
          </FigureButton>
        </>
      }
    >
      <div
        ref={screen}
        aria-hidden="true"
        className="relative h-56 cursor-none touch-pan-y overflow-hidden rounded-md border border-border bg-input"
        onPointerDown={follow}
        onPointerMove={follow}
      >
        <div className="absolute left-[9%] top-[16%] h-[54%] w-[44%] rounded-sm border border-subtext bg-background">
          <div className="h-4 border-b border-subtext bg-card" />
        </div>
        <div className="absolute bottom-[14%] right-[8%] h-[58%] w-[46%] rounded-sm border border-subtext bg-background">
          <div className="h-4 border-b border-subtext bg-card" />
          <div className="absolute bottom-0 right-[18%] h-21 w-13.5 [--px:3px]">
            <Sprite name="cat" />
          </div>
        </div>
        <div
          ref={light}
          className="absolute left-0 top-0 will-change-transform"
        >
          <div className="absolute -left-12 -top-12 size-24 rounded-full shadow-[0_0_0_60rem_rgb(54_40_92/0.55)] dark:shadow-[0_0_0_60rem_rgb(17_17_27/0.62)]" />
        </div>
        <div
          ref={cursor}
          className="absolute left-0 top-0 will-change-transform"
        >
          <svg
            viewBox="0 0 12 19"
            className="absolute w-3.5"
          >
            <path
              d="M1 1v14l3.5-3 2.2 5.2 2.4-1L7 11h4.4z"
              fill="#fff"
              stroke="#11111b"
            />
          </svg>
        </div>
      </div>
    </Figure>
  );
}
