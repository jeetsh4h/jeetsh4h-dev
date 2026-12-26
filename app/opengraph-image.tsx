import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import {
  AFTERMATH,
  BRIDGE,
  CABS,
  CITIES,
  CLOUD_COLUMNS,
  CLOUDS,
  HEIGHT,
  LANDMARKS,
  LIGHTS,
  MIDDLE,
  REFLECTIONS,
  ROAD,
  ROOFS,
  TOWERS_IN_FRONT,
  type Paint,
  type Tone,
} from "@/scripts/art/bridge";
import { ABOUT } from "@/lib/content/about";

export const alt =
  "A taxi crossing one bridge from rainy Mumbai to snowy New York";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* The dark theme from globals.css and scripts/art/palette.ts, since neither the variables
   nor color-mix() reach an image. */
const INK = "#24273a";
const RAIN = "#8aadf4";
const SNOW = "#cad3f5";
const COLORS: Record<Tone | Paint, string> = {
  far: "#3e3a58",
  mid: "#554b72",
  rope: "#725e94",
  shade: "#9279b0",
  main: "#c6a0f6",
  lamp: "#eed49f",
  glow: "#7f7567",
  water: "#414d6e",
  snow: SNOW,
  frost: "#6f748e",
  wet: "#9ca9f5",
  sign: "#f9c22e",
  ink: "#11111b",
  y: "#f9c22e",
  k: "#11111b",
  w: "#cad3f5",
  l: "#fff3c4",
  r: "#ed8796",
};

/* Three image pixels to one drawing pixel, so the pixels stay square, with
   Mumbai turning into New York in the middle. */
const SCALE = 3;
const CARD = { width: size.width / SCALE, height: size.height / SCALE };
const LEFT = MIDDLE - CARD.width / 2;
const TOP = HEIGHT - CARD.height;
/** Just into New York, so it is already a yellow cab. */
const TAXI = MIDDLE + 4;

const layer = (paths: [Tone | Paint, string][]) =>
  paths.map(([tone, d]) => `<path fill="${COLORS[tone]}" d="${d}"/>`).join("");

/** Evenly spread, but never in rows, and the same on every build. */
const spread = (i: number, step: number) => (i * step) % 1;

function rain() {
  return CLOUD_COLUMNS.filter((_, i) => i % 2 === 0)
    .map(({ x, y }, i) => {
      const fall = (ROOFS[x] ?? ROAD) - y - 7;
      const top = Math.round(y + spread(i, 0.618) * fall);
      return `<path opacity="${i % 3 ? 0.5 : 0.9}" d="M${x} ${top}h1v3h-1zM${x - 1} ${top + 3}h1v3h-1z"/>`;
    })
    .join("");
}

function snow() {
  return Array.from({ length: 150 }, (_, i) => {
    const x = Math.round(MIDDLE + 8 + spread(i, 0.618) * (CARD.width / 2));
    const y = Math.round(TOP + 104 + spread(i, 0.755) * (ROAD - TOP - 104));
    const flake = i % 7 ? 1 : 2;
    return y < (ROOFS[x] ?? ROAD) - 1 ?
        `<path opacity="${i % 3 ? 0.55 : 1}" d="M${x} ${y}h${flake}v${flake}h-${flake}z"/>`
      : "";
  }).join("");
}

const drawing = `<svg xmlns="http://www.w3.org/2000/svg" width="${size.width}" height="${size.height}" viewBox="${LEFT} ${TOP} ${CARD.width} ${CARD.height}" shape-rendering="crispEdges">
${layer(CITIES)}${LIGHTS.map(layer).join("")}${layer(CLOUDS)}${layer(REFLECTIONS)}${layer(LANDMARKS)}
<g fill="${RAIN}">${rain()}</g>
${layer(BRIDGE)}
<g transform="translate(${TAXI})">${layer(CABS.newYork)}</g>
${layer(TOWERS_IN_FRONT)}${layer(AFTERMATH)}
<g fill="${SNOW}">${snow()}</g>
</svg>`;

export default async function OpenGraphImage() {
  const font = await readFile(
    path.join(process.cwd(), "cv/fonts/AtkinsonHyperlegibleMono-ExtraBold.otf"),
  );
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        background: INK,
        paddingTop: 44,
      }}
    >
      <img
        src={`data:image/svg+xml;base64,${Buffer.from(drawing).toString("base64")}`}
        alt=""
        width={size.width}
        height={size.height}
        style={{ position: "absolute", top: 0, left: 0 }}
      />
      <div
        style={{
          display: "flex",
          // The gap of a whole letter reads as a hole at this size.
          gap: 58,
          fontSize: 148,
          lineHeight: 1.2,
          letterSpacing: -9,
          color: COLORS.main,
        }}
      >
        {ABOUT.name.split(" ").map((word) => (
          <span key={word}>{word}</span>
        ))}
      </div>
      <div style={{ fontSize: 40, letterSpacing: -1, color: "#f5bde6" }}>
        {ABOUT.role}
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: "Atkinson Hyperlegible Mono", data: font, weight: 800 }],
    },
  );
}
