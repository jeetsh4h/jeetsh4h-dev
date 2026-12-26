"use client";

import { useEffect, useRef } from "react";
import {
  CLOUD_COLUMNS,
  HEIGHT,
  ROAD,
  ROOFS,
  WATER,
  WIDTH,
} from "./bridge-drawing";
import { prefersReducedMotion } from "./figures/use-play-on-view";

/* Rain over Mumbai and snow over New York, one drawing pixel at a time. It all
   clears within five seconds, so it never needs a pause button (WCAG 2.2.2).
   Speeds are in pixels a second. */
const FRAME = 1 / 24;
const LENGTH = 4.9;
const EASES_OFF = 3.4;
const SNOW = { left: 250, width: WIDTH - 250 };

const DROPS = {
  count: 130,
  length: [12, 6],
  speed: [135, 105],
  alpha: [0.9, 0.5],
};
const FLAKES = { count: 195, speed: [22, 16, 11], alpha: [1, 0.75, 0.45] };

type Drop = {
  lane: number;
  x: number;
  y: number;
  top: number;
  far: number;
  floor: number;
};
type Splash = { x: number; y: number; age: number };
type Flake = {
  x: number;
  y: number;
  layer: number;
  inFront: boolean;
  sway: number;
};

/** Drops land on whatever is below, on the road, or in the sea in front. Each
    keeps to its own strip of cloud, so the rain never clumps. */
function newDrop(lane: number, delay = 12): Drop {
  const spot = ((lane + Math.random()) / DROPS.count) * CLOUD_COLUMNS.length;
  const cloud = CLOUD_COLUMNS[Math.floor(spot)];
  const far = cloud.far || lane % 2 ? 1 : 0;
  const pick = Math.random();
  const floor =
    far || pick < 0.4 ? -1
    : pick < 0.6 ? ROAD
    : WATER + 2 + Math.floor(Math.random() * 14);
  const y = cloud.y - Math.random() * delay;
  return { lane, x: cloud.x, y, top: cloud.y, far, floor };
}

function newFlake(y = -Math.random() * 20): Flake {
  const pick = Math.random();
  const layer =
    pick < 0.14 ? 0
    : pick < 0.55 ? 1
    : 2;
  return {
    // Fewer flakes towards the middle of the bridge, so there is no edge.
    x: SNOW.left + Math.random() ** 1.1 * SNOW.width,
    y,
    layer,
    // The rest settle on the first roof they reach.
    inFront: layer === 0 || (layer === 1 && Math.random() < 0.5),
    sway: Math.random() * Math.PI * 2,
  };
}

function createWeather() {
  let drops = Array.from({ length: DROPS.count }, (_, lane) =>
    newDrop(lane, 80),
  );
  let flakes = Array.from({ length: FLAKES.count }, () =>
    newFlake(Math.random() * WATER),
  );
  let splashes: Splash[] = [];
  let time = 0;

  const slant = (drop: Drop) => (drop.far ? 1 / 6 : 1 / 4);
  const sway = (flake: Flake) =>
    Math.sin(time * 1.3 + flake.sway) * (3 - flake.layer * 0.8);
  /** The rain and snow thin out rather than stopping all at once. */
  const carriesOn = () =>
    Math.random() > (time - EASES_OFF + 1) / (LENGTH - EASES_OFF);

  return {
    step() {
      time += FRAME;
      splashes = splashes.filter((splash) => ++splash.age < 5);
      drops = drops.flatMap((drop) => {
        const fall = DROPS.speed[drop.far] * FRAME;
        drop.y += fall;
        if (drop.y > drop.top) drop.x -= fall * slant(drop);
        const x = Math.round(drop.x);
        const floor = drop.floor < 0 ? (ROOFS[x] ?? ROAD) : drop.floor;
        if (drop.y < floor) return drop;
        if (!drop.far) splashes.push({ x, y: floor, age: 0 });
        return carriesOn() ? newDrop(drop.lane) : [];
      });
      flakes = flakes.flatMap((flake) => {
        flake.y += FLAKES.speed[flake.layer] * FRAME;
        const x = Math.round(flake.x + sway(flake));
        const floor = flake.inFront ? WATER : (ROOFS[x] ?? ROAD);
        if (flake.y < floor) return flake;
        return time < EASES_OFF ? newFlake() : [];
      });
    },

    draw(pen: CanvasRenderingContext2D, rain: string, snow: string) {
      pen.clearRect(0, 0, WIDTH, HEIGHT);
      const dot = (x: number, y: number, w = 1, h = 1) =>
        pen.fillRect(Math.round(x), Math.round(y), w, h);

      pen.fillStyle = rain;
      for (const drop of drops) {
        pen.globalAlpha = DROPS.alpha[drop.far];
        for (let i = 0; i < DROPS.length[drop.far]; i++)
          if (drop.y - i >= drop.top) dot(drop.x + i * slant(drop), drop.y - i);
      }
      for (const { x, y, age } of splashes) {
        pen.globalAlpha = 0.9 - age * 0.15;
        if (y > WATER) {
          // A ring opening on the water.
          dot(x - age, y, 1);
          dot(x + age, y, 1);
          if (age < 2) dot(x - 1, y, 3);
        } else {
          const up = [1, 2, 3, 2, 1][age];
          dot(x - 1 - (age >> 1), y - up);
          dot(x + 1 + (age >> 1), y - up);
        }
      }

      pen.fillStyle = snow;
      const clearing = Math.min(1, time * 3, (LENGTH - time) / 1.2);
      for (const flake of flakes) {
        const entering = Math.min(1, Math.max(0, flake.y / 10));
        pen.globalAlpha =
          FLAKES.alpha[flake.layer] * entering * Math.max(0, clearing);
        const size = flake.layer === 0 ? 2 : 1;
        dot(flake.x + sway(flake), flake.y, size, size);
      }
    },
  };
}

export default function Weather() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const pen = canvas.current?.getContext("2d");
    if (!pen || prefersReducedMotion()) return;
    const style = getComputedStyle(pen.canvas);
    const weather = createWeather();
    const taxi = pen.canvas.parentElement
      ?.querySelector(".bridge-taxi")
      ?.getAnimations()[0];

    let start = 0;
    let steps = 0;
    let request = requestAnimationFrame(function tick(now) {
      request = requestAnimationFrame(tick);
      // Keeps time with the taxi, which sets off before this script loads.
      start ||= now - Number(taxi?.currentTime ?? 0);
      // Catches up on slow screens, so it always ends on time.
      const owed = Math.floor((now - start) / 1000 / FRAME) - steps;
      if (owed < 1) return;
      steps += owed;
      if (steps * FRAME >= LENGTH) {
        cancelAnimationFrame(request);
        pen.clearRect(0, 0, WIDTH, HEIGHT);
        return;
      }
      for (let i = 0; i < owed; i++) weather.step();
      weather.draw(
        pen,
        style.getPropertyValue("--rain"),
        style.getPropertyValue("--snow"),
      );
    });
    return () => cancelAnimationFrame(request);
  }, []);

  return (
    <canvas
      ref={canvas}
      width={WIDTH}
      height={HEIGHT}
      aria-hidden="true"
      className="pointer-events-none [image-rendering:pixelated]"
    />
  );
}
