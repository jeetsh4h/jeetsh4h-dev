"use client";

import { useState } from "react";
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
import Weather from "./weather";

const layer = (paths: [string, string][]) =>
  paths.map(([color, d]) => (
    <path
      key={color}
      className={`bridge-${color}`}
      d={d}
    />
  ));

export default function Bridge() {
  const [replays, setReplays] = useState(0);

  return (
    <div className="bridge relative overflow-hidden">
      <svg
        key={replays}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        shapeRendering="crispEdges"
        role="img"
        aria-label="A taxi crossing one bridge from rainy Mumbai to snowy New York"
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
        <g className={replays ? undefined : "bridge-aftermath"}>
          {layer(AFTERMATH)}
        </g>
        <g className="bridge-again">{layer(TAXI_AGAIN)}</g>
      </svg>
      <Weather key={`weather-${replays}`} />
      <button
        type="button"
        onClick={() => setReplays((count) => count + 1)}
        aria-label="Send the taxi from Mumbai to New York again"
        className="absolute inset-0 size-full cursor-pointer"
      />
    </div>
  );
}
