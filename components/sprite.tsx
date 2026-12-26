import art from "@/app/art/art.json";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type SpriteName = keyof typeof art.places;

export const vars = (
  values: Record<`--${string}`, string | number | undefined>,
) => values as CSSProperties;

/** One drawing from the sheet, --px screen pixels to each of its own. */
export default function Sprite({
  name,
  className,
}: {
  name: SpriteName;
  className?: string;
}) {
  const [left, top, w, h, x, y] = art.places[name];
  return (
    <i
      aria-hidden="true"
      className={cn("sprite", className)}
      style={vars({
        "--left": left,
        "--top": top,
        "--w": w,
        "--h": h,
        "--dx": x || undefined,
        "--dy": y || undefined,
      })}
    />
  );
}

/** Somebody who can hop, step up and walk at the same time. */
export function Person({ name }: { name: SpriteName }) {
  return (
    <span className="person">
      <Sprite name={name} />
    </span>
  );
}
