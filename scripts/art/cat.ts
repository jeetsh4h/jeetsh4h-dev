import type { Paths } from "./cast.ts";
type Band = [y: number, halfWidth: number];
function bands(x: number, rows: Band[]): string {
  return rows
    .slice(0, -1)
    .map(([y, w], i) => `M${x - w} ${y}h${w * 2}V${rows[i + 1][0]}h-${w * 2}Z`)
    .join("");
}
const mirror = (d: string) =>
  d.replace(
    /M(-?\d+) (-?\d+)h(-?\d+)v(\d+)h-\d+Z/g,
    (_, x, y, w, h) => `M${704 - Number(x) - Number(w)} ${y}h${w}v${h}h-${w}Z`,
  );
/** One row of pixels at a time, for slopes and curves. */
function rows(
  top: number,
  bottom: number,
  edges: (y: number) => [left: number, right: number],
): string {
  return Array.from({ length: bottom - top }, (_, i) => {
    const [left, right] = edges(top + i).map(Math.round);
    return `M${left} ${top + i}h${right - left}v1h-${right - left}Z`;
  }).join("");
}
/** How far a circle reaches sideways, at a distance above or below its middle. */
const reach = (radius: number, away: number) =>
  Math.sqrt(Math.max(0, radius ** 2 - away ** 2));

const EAR_TIP = [4, 3, 2, 2, 1, 1, 1];
/** Down at 45 degrees, then flaring into the top of the head. */
const ear = rows(-70, -20, (y) => [
  295 + (EAR_TIP[y + 70] ?? 0),
  374 + y + Math.max(0, y + 58) ** 2 / 32,
]);
const inner = rows(-59, -30, (y) => [302, 319 - Math.max(1, Math.abs(y + 45))]);
const HAUNCH = 36;
export const BODY: Paths = [
  [
    "mid",
    rows(20, 76, (y) => [
      336,
      457 - HAUNCH + reach(HAUNCH, Math.min(0, y + 0.5 - 20 - HAUNCH)),
    ]),
  ],
];
export const HEAD: Paths = [
  [
    "rope",
    ear +
      mirror(ear) +
      bands(352, [
        [-41, 17],
        [-39, 27],
        [-36, 36],
        [-32, 45],
        [-27, 52],
        [-20, 57],
        [-13, 60],
        [-6, 62],
        [2, 64],
        [15, 62],
        [22, 58],
        [28, 52],
        [34, 44],
        [38, 35],
        [41, 23],
        [43, 0],
      ]),
  ],
  ["mid", inner + mirror(inner)],
  [
    "shade",
    "M348 4h8v2h-2v2h-4V6h-2ZM351 8h2v4h-2ZM345 12h6v2h-6ZM353 12h6v2h-6Z",
  ],
];
export const CENTRES = [
  [325, -10],
  [379, -10],
] as const;
export const MAX_TRAVEL = { x: 5, y: 2 };
export const EYES: Paths = [
  [
    "lamp",
    CENTRES.map(([x]) =>
      bands(x, [
        [-22, 6],
        [-20, 10],
        [-17, 13],
        [-14, 15],
        [-6, 13],
        [-3, 10],
        [0, 6],
        [2, 0],
      ]),
    ).join(""),
  ],
];
export const PUPIL: Paths = [
  [
    "far",
    bands(0, [
      [-8, 3],
      [-6, 5],
      [6, 3],
      [8, 0],
    ]),
  ],
];
export const BLINK: Paths = [
  [
    "shade",
    CENTRES.map(([x]) => `M${x - 14} -10h5v2h18v-2h5v4h-5v2h-18v-2h-5Z`).join(
      "",
    ),
  ],
];
export const HALF_PUPILS: Paths = [
  ["far", CENTRES.map(([x]) => `M${x - 5} -15h10v8h-2v2h-6v-2h-2Z`).join("")],
];
export const HALF_BLINK: Paths = [
  [
    "lamp",
    CENTRES.map(([x]) =>
      bands(x, [
        [-15, 9],
        [-13, 14],
        [-7, 11],
        [-5, 7],
        [-4, 0],
      ]),
    ).join(""),
  ],
  [
    "shade",
    CENTRES.map(([x]) => `M${x - 14} -15h5v-2h18v2h5v2h-5v-2h-18v2h-5Z`).join(
      "",
    ),
  ],
];
const TAIL_RADIUS = 6.5;
/** A circle drawn along a curve, so it is as wide all the way up. */
export const TAIL: Paths[] = [0, -1].map((flick) => {
  const curve = Array.from({ length: 200 }, (_, i) => {
    const t = i / 199;
    return [436 + 35.25 * Math.sin(t * 2.1) + flick * 4 * t, 58 - 68.5 * t];
  });
  return [
    [
      "mid",
      rows(-17, 58, (y) => {
        const near = curve.filter(
          ([, at]) => Math.abs(y + 0.5 - at) < TAIL_RADIUS,
        );
        const side = (way: 1 | -1) =>
          near.map(([x, at]) => x + way * reach(TAIL_RADIUS, y + 0.5 - at));
        return [Math.min(...side(-1)), Math.max(...side(1))];
      }),
    ],
  ];
});
