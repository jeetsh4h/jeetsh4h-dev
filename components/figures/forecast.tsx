"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Figure, FigureButton } from "./figure";
import { onReducedMotion, prefersReducedMotion } from "../motion";
import { usePlayOnView } from "./use-play-on-view";

/* Real frames from figures 11 to 13 of the thesis (jeetsh4h/DISS384), as one
   sheet: a column every half hour, a row each for what fell, the ConvLSTM and
   optical flow. The input ends at 12:30 IST on 15 July 2022. */
const COLUMNS = 12;
const ROWS = { actual: 0, model: 1, flow: 2 };

/* RMSE in mm/h from figure 6 of the thesis, every half hour
   from one to six hours ahead. */
const MODEL = [2.32, 2.44, 2.53, 2.62, 2.62, 2.66, 2.69, 2.69, 2.7, 2.71, 2.74];
const FLOW = [2.63, 2.99, 3.24, 3.38, 3.52, 3.63, 3.73, 3.76, 3.83, 3.89, 3.95];
const LAST = MODEL.length - 1;
const TOP = 4.4;

const across = (i: number) => (100 * i) / LAST;
const down = (error: number) => 100 - (100 * error) / TOP;
const points = (errors: number[]) =>
  errors.map((error, i) => `${across(i)} ${down(error)}`);
const line = (errors: number[]) => `M${points(errors).join("L")}`;
const gap = `${line(FLOW)}L${points(MODEL).reverse().join("L")}z`;

const SERIES = [
  { name: "my model", errors: MODEL, className: "bg-primary" },
  { name: "optical flow", errors: FLOW, className: "bg-subtext" },
];

function RainMap({ row, step }: { row: keyof typeof ROWS; step: number }) {
  // The sheet starts half an hour in, the errors at one hour.
  const column = step + 1;
  return (
    <div className="relative aspect-square min-w-0 flex-1 overflow-hidden rounded-sm border border-border bg-card">
      <div className="figure-coast absolute inset-0 bg-muted-foreground" />
      <Image
        src="/forecast.webp"
        alt=""
        width={2400}
        height={600}
        unoptimized
        style={{
          transform: `translate(${(-100 * column) / COLUMNS}%, ${(-100 * ROWS[row]) / 3}%)`,
        }}
        className="absolute left-0 top-0 h-[300%] w-[1200%] max-w-none [image-rendering:pixelated]"
      />
    </div>
  );
}

export default function Forecast() {
  const { ref, plays } = usePlayOnView();
  const [step, setStep] = useState(LAST);
  const [drawn, setDrawn] = useState(LAST);
  const [beside, setBeside] = useState<"flow" | "actual">("flow");
  const [gliding, setGliding] = useState(false);
  /** Stops the film. */
  const stop = useRef<() => void>(undefined);
  /** From the first touch, the hour is theirs. */
  const touched = useRef(false);

  useEffect(() => {
    if (plays === 0 || touched.current || prefersReducedMotion()) return;
    let next = 0;
    const draw = () => {
      setGliding(next > 0 && next <= LAST);
      if (next > LAST) return clearInterval(timer);
      setStep(next);
      setDrawn(next);
      next++;
    };
    const timer = setInterval(draw, 330);
    const first = requestAnimationFrame(draw);
    stop.current = () => {
      clearInterval(timer);
      cancelAnimationFrame(first);
    };
    const forget = onReducedMotion(() => {
      if (touched.current) return;
      stop.current?.();
      setStep(LAST);
      setDrawn(LAST);
      setGliding(false);
    });
    return () => {
      stop.current?.();
      forget();
    };
  }, [plays]);

  // While it plays, the markers glide along at the end of the lines. Going back
  // to the start is a cut, not a wipe.
  const glides =
    gliding ?
      "motion-safe:transition-[clip-path,left,top] motion-safe:duration-[330ms] motion-safe:ease-linear"
    : "";
  const hours = 1 + step / 2;
  const ahead = `${hours} ${hours === 1 ? "hour" : "hours"} ahead`;
  const lower = `${Math.round(100 * (1 - MODEL[step] / FLOW[step]))}% lower`;

  return (
    <Figure
      ref={ref}
      label={`My forecast of rain over India beside ${beside === "flow" ? "optical flow" : "what fell"}, one to six hours ahead`}
      note="The maps are from 15 July 2022. The numbers are the overall error (RMSE) from my thesis in mm of rain an hour, so lower is better."
    >
      <div className="grid items-end gap-x-10 gap-y-4 min-[54rem]:grid-cols-2">
        <div>
          <div
            aria-hidden="true"
            className="flex gap-3"
          >
            <RainMap
              row="model"
              step={step}
            />
            <RainMap
              row={beside}
              step={step}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 text-sm">
            <p>my model</p>
            <div className="-mr-2 flex">
              <FigureButton
                pressed={beside === "flow"}
                onClick={() => setBeside("flow")}
              >
                optical flow
              </FigureButton>
              <FigureButton
                pressed={beside === "actual"}
                onClick={() => setBeside("actual")}
              >
                what fell
              </FigureButton>
            </div>
          </div>
        </div>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-x-6 text-sm">
            <dl>
              {SERIES.map(({ name, errors, className }) => (
                <div
                  key={name}
                  className="flex items-center gap-2.5"
                >
                  <span
                    aria-hidden="true"
                    className={`hidden h-0.5 w-4 min-[54rem]:block ${className}`}
                  />
                  <dt className="min-w-[12ch]">{name}</dt>
                  <dd className="font-bold tabular-nums">
                    {errors[step].toFixed(2)}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="whitespace-nowrap text-lg font-bold text-primary-readable">
              {lower}
              <span className="block text-sm font-normal text-subtext">
                than optical flow
              </span>
            </p>
          </div>
          <div
            aria-hidden="true"
            className="relative mx-1.5 mt-3 hidden h-36 border-b border-border min-[54rem]:block"
          >
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              style={{ clipPath: `inset(-2% ${100 - across(drawn)}% -2% -2%)` }}
              className={`absolute inset-0 size-full overflow-visible [&>path]:[vector-effect:non-scaling-stroke] ${glides}`}
            >
              <path
                d={gap}
                className="fill-primary/15"
              />
              <path
                d={line(FLOW)}
                className="fill-none stroke-subtext stroke-2"
              />
              <path
                d={line(MODEL)}
                className="fill-none stroke-primary stroke-[3]"
              />
            </svg>
            <div
              style={{ left: `${across(step)}%` }}
              className={`absolute inset-y-0 w-px bg-border ${glides}`}
            >
              {SERIES.map(({ name, errors, className }) => (
                <span
                  key={name}
                  style={{ top: `${down(errors[step])}%` }}
                  className={`absolute -left-1 size-2.5 -translate-y-1/2 ring-2 ring-background ${className} ${glides}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <label className="mt-2 flex min-h-11 items-center gap-4 text-sm">
        <span className="sr-only">Hours ahead</span>
        <input
          type="range"
          min={0}
          max={LAST}
          value={step}
          aria-valuetext={`${ahead}, error ${lower} than optical flow`}
          onChange={(event) => {
            touched.current = true;
            stop.current?.();
            setDrawn(LAST);
            setGliding(false);
            setStep(Number(event.target.value));
          }}
          className="figure-range min-w-0 flex-1"
        />
      </label>
      <p className="-mt-1 text-center text-sm">{ahead}</p>
    </Figure>
  );
}
