"use client";

import { useEffect, useRef, useState } from "react";
import {
  AFTERMATH,
  BRIDGE,
  CABS,
  CITIES,
  CLOUDS,
  HEIGHT,
  LANDMARKS,
  MIDDLE,
  REFLECTIONS,
  TAXI_AGAIN,
  TOWERS_IN_FRONT,
  WIDTH,
} from "./bridge-drawing";
import Cat, { usePet } from "./cat";
import { layer as colour } from "./person";
import Weather from "./weather";

const layer = (paths: [string, string][]) => colour(paths, "bridge");

/** The drive is the only animation on the drawing itself. */
const driveOf = (svg: SVGSVGElement | null) => svg?.getAnimations()[0];

export default function Bridge() {
  const svg = useRef<SVGSVGElement>(null);
  const road = useRef<HTMLButtonElement>(null);
  const [pose, petting] = usePet();
  const [driving, setDriving] = useState(true);
  const [drives, setDrives] = useState(0);
  const [waiting, setWaiting] = useState(false);

  function drive() {
    const taxi = driveOf(svg.current);
    if (!taxi) return;
    taxi.cancel();
    taxi.playbackRate = 1;
    taxi.play();
  }

  // On a short screen the road is below the fold, so the taxi waits for you.
  useEffect(() => {
    if (!road.current || !driveOf(svg.current)) return;
    let waited = false;
    const observer = new IntersectionObserver(
      ([{ intersectionRatio }]) => {
        const seen = intersectionRatio >= 0.6;
        setWaiting(!seen);
        if (!seen) waited = true;
        else {
          observer.disconnect();
          if (waited) drive();
          // On a slow connection it can be there before this runs.
          setDriving(driveOf(svg.current)?.playState !== "finished");
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(road.current);
    return () => observer.disconnect();
  }, []);

  /** A tap mid-drive hurries the taxi, and once it is there, sends it again. */
  function tapRoad() {
    if (driving) {
      driveOf(svg.current)?.updatePlaybackRate(3);
      return;
    }
    drive();
    setDriving(true);
    setDrives((count) => count + 1);
  }

  return (
    <div
      className="bridge relative"
      data-driving={driving}
      data-parked={waiting || undefined}
    >
      <svg
        ref={svg}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        shapeRendering="crispEdges"
        role="img"
        aria-label="Me on top of a giant cat, watching a taxi cross one bridge from rainy Mumbai to snowy New York"
        onAnimationEnd={({ animationName }) => {
          if (animationName === "bridge-drive") setDriving(false);
        }}
      >
        <defs>
          <clipPath id="mumbai-side">
            <path d={`M0 0h${MIDDLE}v${HEIGHT}H0z`} />
          </clipPath>
          <clipPath id="new-york-side">
            <path d={`M${MIDDLE} 0h${MIDDLE}v${HEIGHT}H${MIDDLE}z`} />
          </clipPath>
        </defs>
        {layer(CITIES)}
        <Cat pose={pose} />
        {layer(CLOUDS)}
        {layer(REFLECTIONS)}
        {layer(LANDMARKS)}
        {layer(BRIDGE)}
        {/* The same drive drawn twice, each half showing its own city's cab. */}
        <g clipPath="url(#mumbai-side)">
          <g className="bridge-taxi">{layer(CABS.mumbai)}</g>
        </g>
        <g clipPath="url(#new-york-side)">
          <g className="bridge-taxi">{layer(CABS.newYork)}</g>
        </g>
        {layer(TOWERS_IN_FRONT)}
        {/* Once wet, the streets stay wet through a replay. */}
        <g className={drives ? undefined : "bridge-aftermath"}>
          {layer(AFTERMATH)}
        </g>
        <g className="bridge-again">{layer(TAXI_AGAIN)}</g>
      </svg>
      {!waiting && <Weather key={drives} />}
      <button
        ref={road}
        type="button"
        aria-label={
          driving ? "Hurry the taxi" : (
            "Send the taxi from Mumbai to New York again"
          )
        }
        className="bridge-road"
        onClick={tapRoad}
      />
      <button
        type="button"
        aria-label="Pet the cat"
        className="cat-pet"
        {...petting}
      />
    </div>
  );
}
