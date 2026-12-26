type Paint =
  | "far"
  | "mid"
  | "rope"
  | "shade"
  | "main"
  | "lamp"
  | "pink"
  | "teal"
  | "peach"
  | "blue"
  | "red"
  | "white"
  | "curls"
  | "hair"
  | `#${string}`;
export type Paths = [Paint, string][];
type Rect = [Paint | " ", number, number, number?, number?];
const F = "far",
  M = "mid",
  R = "rope",
  S = "shade",
  P = "main",
  L = "lamp";

export function draw(rects: Rect[], width = 18, height = 28): Paths {
  const grid = Array.from({ length: height }, () =>
    Array<Paint | " ">(width).fill(" "),
  );
  for (const [p, x, y, w = 1, h = 1] of rects)
    for (let j = y; j < y + h; j++)
      for (let i = x; i < x + w; i++) {
        if (grid[j]?.[i] !== undefined) grid[j][i] = p;
      }
  const paths = new Map<Paint, string>();
  grid.forEach((row, y) => {
    for (let x = 0; x < width; ) {
      const p = row[x];
      let end = x + 1;
      while (end < width && row[end] === p) end++;
      if (p !== " ")
        paths.set(
          p,
          (paths.get(p) ?? "") + `M${x} ${y}h${end - x}v1h-${end - x}z`,
        );
      x = end;
    }
  });
  return [...paths];
}
export type Sprite = { body: Paths; stand: Paths; stride: Paths; out: Paths };
function person(
  over: Rect[] = [],
  drop = 0,
  out: Rect[] = [],
  head: Rect[] = [
    [P, 6, 6, 6, 6],
    ["hair", 6, 5, 6, 2],
    ["hair", 5, 6, 2, 3],
    ["hair", 11, 6],
  ],
  shirt: Paint = P,
): Sprite {
  const hips = 22 + Math.min(2, drop);
  return {
    body: draw([
      ...head.map(([p, x, y, w, h]): Rect => [p, x, y + drop, w, h]),
      [S, 8, 12 + drop, 2],
      [shirt, 4, 13 + drop, 10, 6],
      [shirt, 5, 19 + drop, 8, hips - 19 - drop],
      [S, 4, 18 + drop, 2, 3],
      [S, 12, 18 + drop, 2, 3],
      ...over,
    ]),
    stand: draw([
      [S, 5, hips, 8],
      [S, 5, hips, 3, 28 - hips],
      [S, 10, hips, 3, 28 - hips],
    ]),
    stride: draw([
      [S, 5, hips, 8],
      [S, 4, hips + 1, 3, 26 - hips],
      [S, 11, hips + 1, 3, 26 - hips],
      [S, 2, 27, 4],
      [S, 12, 27, 4],
    ]),
    out: draw(out),
  };
}
const COPPER = "#dd9f72",
  RIM = "#a5623c";
/** Held up by both ends. */
const scarf = (cloth: Paint, stripe: Paint): Rect[] => [
  [cloth, 0, 15, 17, 4],
  [stripe, 2, 15, 3, 4],
  [stripe, 7, 15, 3, 4],
  [stripe, 12, 15, 3, 4],
  ["#dba57b", 1, 19, 2],
  ["#dba57b", 14, 19, 2],
  // The hands in the lap go up to the scarf.
  ["#e6d7b9", 4, 21, 3],
  ["#e6d7b9", 11, 21, 3],
  ["#444a70", 4, 22, 3],
  ["#444a70", 11, 22, 3],
];
export const PROPS = {
  game: [
    [F, 2, 16, 12, 6],
    [P, 5, 17, 6, 4],
    [F, 6, 18, 4, 2],
    [P, 3, 18, 1, 3],
    [P, 2, 19, 3],
    [P, 12, 18],
    [P, 11, 20],
  ],
  book: [
    [S, 1, 16, 14, 7],
    [P, 2, 15, 5, 6],
    [P, 9, 15, 5, 6],
    [P, 7, 16, 2, 6],
    [M, 7, 16, 2, 5],
    [R, 3, 17, 3],
    [R, 10, 17, 3],
    ["#dba57b", 1, 20, 2, 2],
    ["#dba57b", 13, 20, 2, 2],
  ],
  football: scarf("#2b4a9b", "#a8325a"),
  navi: scarf("#ffe600", "#4b4d66"),
  // Sherma's lucky chime.
  chime: [
    [P, 3, 13, 1, 3],
    [COPPER, 2, 16, 3],
    [COPPER, 1, 17, 5, 4],
    [RIM, 5, 17, 1, 4],
    [RIM, 0, 21, 7],
    [P, 3, 22, 1, 2],
  ],
} satisfies Record<string, Rect[]>;
const cat: Sprite = {
  body: draw([
    [P, 3, 20, 11, 5],
    [P, 10, 16, 7, 6],
    [P, 10, 14, 2, 3],
    [P, 15, 14, 2, 3],
    [P, 1, 18, 2, 5],
    [P, 0, 15, 2, 4],
    [S, 10, 22, 4],
  ]),
  stand: draw([
    [S, 3, 25, 2, 3],
    [P, 6, 25, 2, 3],
    [S, 10, 25, 2, 3],
    [P, 13, 25, 2, 3],
  ]),
  stride: draw([
    [S, 2, 25, 2, 2],
    [S, 1, 27, 2],
    [P, 7, 25, 2, 3],
    [S, 10, 25, 2, 3],
    [P, 14, 25, 2, 2],
    [P, 15, 27, 2],
  ]),
  out: [],
};
export const CAT_SIT: Sprite = {
  body: draw([
    [P, 7, 16, 7, 6],
    [P, 7, 14, 2, 3],
    [P, 12, 14, 2, 3],
    [P, 6, 22, 7, 6],
    [P, 4, 24, 3, 4],
    [P, 1, 26, 4, 2],
    [S, 9, 24, 1, 4],
    [S, 12, 24, 1, 4],
  ]),
  stand: [],
  stride: [],
  out: [],
};
/* Me at everybody else's size, in the colours I wear on top of the cat. */
const HAIR = "#191424",
  CURL = "#3d3459",
  SKIN = "#dba57b",
  FRAMES = "#3b4a94",
  JUMPER = "#f2a0bd",
  SLEEVES = "#e6d7b9",
  JACKET = "#363f6e",
  BAG = "#7fc4b8",
  JEANS = "#444a70",
  TEETH = "#fbf6ee",
  SHOES = "#fbf6ee",
  SOLES = "#cbb795";
/** The head on its own, so it can nod. */
const myHead = (y: number): Rect[] => [
  ["curls", 6, y, 5],
  ["curls", 5, y + 1, 8],
  ["curls", 4, y + 2, 10, 4],
  [HAIR, 6, y + 1, 6],
  [HAIR, 5, y + 2, 8, 5],
  [HAIR, 11, y + 7, 2, 2],
  [CURL, 6, y + 2, 2],
  [CURL, 10, y + 1, 2],
  [CURL, 11, y + 4],
  [SKIN, 6, y + 5, 5, 5],
  [HAIR, 6, y + 4, 4],
  [HAIR, 6, y + 5],
  [FRAMES, 5, y + 6, 7, 3],
  [SKIN, 6, y + 7, 2, 2],
  [SKIN, 9, y + 7, 2, 2],
  [SKIN, 8, y + 8],
  [TEETH, 7, y + 9, 3],
];
const me = (y: number): Rect[] => [
  [BAG, 2, y + 11, 3, 7],
  ...myHead(y),
  [SKIN, 7, y + 10, 3],
  [SLEEVES, 4, y + 11, 10, 7],
  [JACKET, 6, y + 11, 6, 7],
  [JUMPER, 7, y + 11, 4, 8],
  [SKIN, 4, y + 17, 2, 2],
  [SKIN, 12, y + 17, 2, 2],
];
const JEET: Sprite = {
  body: draw(me(2)),
  stand: draw([
    [JEANS, 5, 21, 8, 2],
    [JEANS, 5, 23, 3, 3],
    [JEANS, 10, 23, 3, 3],
    [SHOES, 5, 26, 3],
    [SHOES, 10, 26, 3],
    [SOLES, 5, 27, 3],
    [SOLES, 10, 27, 3],
  ]),
  stride: draw([
    [JEANS, 5, 21, 8, 2],
    [JEANS, 4, 23, 3, 3],
    [JEANS, 11, 23, 3, 3],
    [SHOES, 3, 26, 3],
    [SHOES, 12, 26, 3],
    [SOLES, 3, 27, 3],
    [SOLES, 12, 27, 3],
  ]),
  out: [],
};
const headphones = (y: number): Rect[] => [
  ["blue", 6, y - 1, 5],
  ["blue", 4, y, 2, 2],
  ["blue", 11, y, 2, 2],
  ["blue", 3, y + 2, 1, 4],
  ["blue", 13, y + 2, 1, 4],
  ["blue", 12, y + 5, 3, 4],
  ["white", 13, y + 6, 1, 2],
];
/** Nodding along: up, then down. */
export const LISTENING = [0, 1].map((nod) =>
  draw([...me(4), ...myHead(4 + nod), ...headphones(4 + nod)]),
);
export const MUSIC = draw([
  ["blue", 2, 0, 3],
  ["blue", 2, 1, 1, 5],
  ["blue", 4, 1, 1, 2],
  ["blue", 0, 5, 3, 2],
]);
export const Z = draw([
  [P, 0, 0, 5],
  [P, 3, 1],
  [P, 2, 2],
  [P, 1, 3],
  [P, 0, 4, 5],
]);
export const JEET_SITTING: Sprite = {
  body: draw(me(4)),
  stand: draw([
    [JEANS, 4, 22, 10, 2],
    [JEANS, 4, 24, 3, 2],
    [JEANS, 11, 24, 3, 2],
    [SHOES, 3, 26, 4],
    [SHOES, 11, 26, 4],
    [SOLES, 3, 27, 4],
    [SOLES, 11, 27, 4],
  ]),
  stride: [],
  out: [],
};
export const CAST = {
  jeet: JEET,
  mat: person([
    ["teal", 1, 9, 4, 15],
    [S, 1, 15, 4],
    [S, 1, 20, 4],
  ]),
  gi: person(
    [
      ["white", 4, 17, 10, 7],
      [S, 8, 17, 2, 4],
      [S, 4, 17, 1, 5],
      [S, 13, 17, 1, 5],
      ["blue", 4, 22, 10, 2],
      ["blue", 9, 24, 2, 2],
    ],
    4,
  ),
  cane: person(
    [
      [S, 12, 17, 3, 2],
      [P, 14, 18, 1, 3],
      [P, 15, 21, 1, 3],
      [P, 16, 24, 1, 2],
      ["red", 16, 26, 2, 2],
    ],
    0,
    [],
    undefined,
    "peach",
  ),
  laptop: person(
    [
      [R, 5, 16, 11, 8],
      ["blue", 6, 17, 9, 6],
      [F, 8, 19, 5],
      [F, 8, 21, 3],
      [R, 3, 24, 14],
    ],
    3,
  ),
  senior: person(
    [
      ["white", 6, 5, 6, 2],
      ["white", 5, 6, 2, 3],
      ["white", 11, 6],
      [S, 12, 17, 4, 2],
      [R, 12, 11, 5, 7],
      ["teal", 13, 12, 3, 5],
    ],
    0,
    [],
    undefined,
    "pink",
  ),
  umbrella: person([], 0, [
    ["pink", 8, 0, 2],
    ["pink", 5, 1, 8],
    ["pink", 2, 2, 14, 2],
    ["pink", 0, 4, 18],
    ["pink", 0, 5, 3],
    ["pink", 7, 5, 4],
    ["pink", 15, 5, 3],
    [S, 13, 5, 1, 14],
  ]),
  student: person([
    ["peach", 9, 14, 7, 2],
    ["teal", 10, 16, 6, 2],
    [S, 8, 18, 9, 2],
    ["pink", 9, 20, 7, 2],
  ]),
  cat,
};
export type Who = keyof typeof CAST;
export const LIFT: Partial<Record<Who, number>> = {
  gi: 4,
  laptop: 3,
  cat: 8,
};
export const CAR = 62,
  CARS = 3,
  TRAIN = 186,
  TALL = 34;
const shell: Rect[] = [],
  inside: Rect[] = [];
export const DOORWAYS: number[] = [];
for (let c = 0; c < CARS; c++) {
  const o = c * CAR;
  shell.push(
    [R, o + 3, 0, 54],
    [P, o + 1, 1, 58, 2],
    [S, o, 3, 60, 27],
    [P, o, 21, 60, 2],
    [R, o, 27, 60, 3],
    [M, o + 2, 30, 56],
    // The bellows, so nobody walks through thin air between carriages.
    [R, o + 60, 4, 2, 24],
  );
  for (const x of [5, 14, 40, 49])
    shell.push([S, o + x, 31, 6, 2], [R, o + x + 1, 33, 4]);
  inside.push([L, o + 1, 4, 58, 22], [M, o + 1, 26, 58, 4]);
  for (const x of [2, 24, 46])
    shell.push([" ", o + x, 6, 12, 13], [R, o + x, 19, 12]);
  for (const x of [15, 37]) {
    DOORWAYS.push(o + x);
    shell.push([P, o + x - 1, 4, 10, 26], [" ", o + x, 5, 8, 25]);
  }
}
shell.push(
  [" ", 184, 0, 2, 34],
  [L, 181, 24, 3, 2],
  [P, 184, 26, 2, 3],
  [L, 0, 24, 2],
);
export const SHELL = draw(shell, TRAIN, TALL),
  INSIDE = draw(inside, TRAIN, TALL);
export const BENCH = draw(
  [
    [S, 2, 11, 44, 3],
    [S, 2, 15, 44, 3],
    [R, 5, 12, 2, 16],
    [R, 41, 12, 2, 16],
    [P, 0, 21, 48, 2],
    [S, 2, 23, 44],
    [S, 4, 27, 4],
    [S, 40, 27, 4],
  ],
  48,
  28,
);
export const LAMP = draw(
  [
    [R, 6, 12, 2, 32],
    [S, 5, 38, 4, 6],
    [P, 3, 43, 8, 2],
    [S, 2, 12, 10, 2],
    [L, 3, 5, 8, 7],
    [S, 2, 5, 1, 7],
    [S, 11, 5, 1, 7],
    [P, 1, 4, 12],
    [S, 3, 3, 8],
    [S, 5, 2, 4],
    [P, 6, 0, 2, 2],
  ],
  14,
  45,
);
export const DOG_TAIL = draw([
  ["peach", 1, 18, 3, 4],
  ["peach", 0, 16, 2, 3],
]);
/** The bell at every stop, after the ones at the stag stations in Hollow
    Knight: copper, in an iron arch with a spike, on a fluted column. */
export const BELL_POST = draw(
  [
    [S, 9, 0, 1, 3],
    [S, 8, 3, 3, 2],
    [S, 9, 5],
    [S, 8, 6, 3],
    [S, 6, 7, 7],
    [S, 4, 8, 2],
    [S, 9, 8, 1, 2],
    [S, 13, 8, 2],
    [S, 3, 9],
    [S, 15, 9],
    [S, 2, 10, 1, 2],
    [S, 16, 10, 1, 2],
    [S, 1, 12, 2],
    [S, 16, 12, 2],
    [S, 0, 13, 2],
    [S, 17, 13, 2],
    [S, 1, 14, 2],
    [S, 16, 14, 2],
    [S, 2, 15],
    [S, 16, 15],
    [S, 3, 16, 1, 4],
    [S, 15, 16, 1, 4],
    [S, 2, 20, 15],
    [S, 3, 21],
    [S, 7, 21, 5],
    [S, 15, 21],
    [S, 2, 22],
    [S, 4, 22],
    [S, 8, 22, 3, 2],
    [S, 14, 22],
    [S, 16, 22],
    [S, 3, 23],
    [S, 5, 23],
    [S, 13, 23],
    [S, 15, 23],
    [S, 6, 24, 7],
    [S, 8, 25, 3],
    [S, 7, 26, 5],
    [S, 8, 27, 3, 5],
    [S, 7, 32, 5, 2],
    [S, 6, 34, 7],
    [S, 7, 35, 5],
    [S, 6, 36, 7],
    [S, 5, 37, 9],
    [S, 2, 38, 15],
  ],
  19,
  39,
);
export const BELL = draw(
  [
    [COPPER, 9, 9],
    [COPPER, 8, 10, 3],
    [COPPER, 7, 11, 5, 4],
    [COPPER, 6, 15, 7],
    [RIM, 7, 16, 5],
    [COPPER, 5, 17, 9],
    [COPPER, 9, 18],
  ],
  19,
  39,
);
/** Drawn over and under the word next to the bell. */
export const FLOURISH = draw(
  [
    [L, 10, 0],
    [L, 9, 1, 3],
    [L, 10, 2],
    [L, 2, 2, 6],
    [L, 13, 2, 6],
    [L, 1, 1],
    [L, 19, 1],
  ],
  21,
  3,
);
const PATCH = "#c98a54";
export const DOG: Sprite = {
  body: draw([
    ["peach", 3, 20, 11, 5],
    ["peach", 9, 15, 6, 7],
    ["peach", 14, 18, 4, 3],
    [PATCH, 8, 16, 3, 6],
    [PATCH, 16, 17, 2, 2],
  ]),
  stand: draw([
    ["peach", 3, 25, 3, 3],
    [PATCH, 7, 25, 2, 3],
    ["peach", 11, 25, 3, 3],
  ]),
  stride: [],
  out: [],
};

/** Pizza rat, on its way home. */
const ratty = (rects: Rect[]) => draw(rects, 32, 13);
export const RAT = {
  body: ratty([
    ["pink", 0, 8],
    ["pink", 1, 9, 2],
    ["pink", 3, 10, 2],
    [S, 5, 7, 1, 4],
    [S, 6, 6, 8, 5],
    [S, 7, 5, 6],
    [S, 13, 6, 4, 4],
    [S, 17, 8, 2, 2],
    ["pink", 13, 4, 2, 2],
    ["#181926", 16, 7],
  ]),
  stand: ratty([
    [S, 6, 11, 2, 2],
    [S, 13, 10, 2, 3],
  ]),
  stride: ratty([
    [S, 8, 11, 2, 2],
    [S, 11, 11, 2, 2],
  ]),
  /** It bumps along the ground. */
  slice: [0, -1].map((y) =>
    ratty([
      ...Array.from(
        { length: 10 },
        (_, i): Rect => [L, 19 + i, 8 + y - Math.ceil(i / 2), 1, i + 1],
      ),
      [PATCH, 29, 2 + y, 2, 11],
      ["red", 23, 7 + y, 2, 2],
      ["red", 26, 5 + y, 2, 2],
      ["red", 26, 9 + y, 2, 2],
    ]),
  ),
};
