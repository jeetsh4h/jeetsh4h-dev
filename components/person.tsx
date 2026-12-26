import type { CSSProperties } from "react";
import type { Sprite } from "./cast";

export const layer = (paths: [string, string][], family = "paint") =>
  paths.map(([paint, d], i) => (
    <path
      key={i}
      className={paint[0] === "#" ? undefined : `${family}-${paint}`}
      fill={paint[0] === "#" ? paint : undefined}
      d={d}
    />
  ));

export const vars = (
  values: Record<`--${string}`, string | number | undefined>,
) => values as CSSProperties;

export default function Person({
  sprite,
  outside,
}: {
  sprite: Sprite;
  outside?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 18 28"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {outside && layer(sprite.out)}
      <g className="stride">{layer(sprite.stride)}</g>
      <g className="stand">{layer(sprite.stand)}</g>
      {layer(sprite.body)}
    </svg>
  );
}
