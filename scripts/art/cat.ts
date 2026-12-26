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
const ear = [
  [299, -70, 5, 50],
  [297, -67, 10, 49],
  [296, -64, 15, 49],
  [295, -59, 22, 44],
  [295, -54, 28, 40],
  [295, -49, 34, 34],
  [295, -44, 40, 30],
  [295, -39, 46, 25],
]
  .map(([x, y, w, h]) => `M${x} ${y}h${w}v${h}h-${w}Z`)
  .join("");
const inner =
  "M302 -57h3v27h-3ZM305 -53h4v21h-4ZM309 -49h5v13h-5ZM314 -45h5v6h-5Z";
export const BODY: Paths = [["mid", "M336 20h99v5h8v5h6v9h5v12h3v25H336Z"]];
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
export const TAIL: Paths[] = [0, -1].map((i) => [
  [
    "mid",
    Array.from({ length: 48 }, (_, j) => {
      const t = j / 47;
      const x = Math.round(435 + 36 * Math.sin(t * 2.1) + i * 4 * t),
        y = Math.round(58 - 70 * t);
      return `M${x - 7} ${y - 5}h14v10h-14Z`;
    }).join(""),
  ],
]);
