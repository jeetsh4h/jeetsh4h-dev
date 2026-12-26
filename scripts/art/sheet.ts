/* Turns every drawing into a place on one sheet, painted once per theme. */
import * as bridge from "./bridge.ts";
import {
  BELL,
  BELL_POST,
  BENCH,
  CAST,
  CAT_SIT,
  DOG,
  DOG_TAIL,
  FLOURISH,
  INSIDE,
  JEET_SITTING,
  LAMP,
  LISTENING,
  MUSIC,
  PROPS,
  RAT,
  SHELL,
  Z,
  draw,
  type Sprite,
} from "./cast.ts";
import * as cat from "./cat.ts";
import { ME } from "./me.ts";
import { type THEMES, paletteOf } from "./palette.ts";

type Layer = readonly [string, string][];
type Frame = {
  layers: Layer[];
  family?: string;
  x?: number;
  y?: number;
  /** Lines around everything, from the inside out. */
  around?: string[];
  /** Stands on something, so no line goes under it. */
  grounded?: boolean;
};
type Box = [x: number, y: number, w: number, h: number];
/** Without a box, a drawing is cut to what is painted. */
type Drawing = { frames: Frame[]; box?: Box };

const one = (layers: Layer[], family?: string, x = 0, y = 0): Drawing => ({
  frames: [{ layers, family, x, y }],
});

/** Standing, then halfway through a step. */
const BODY: Box = [0, 0, 18, 28];
const person = ({ body, stand, stride, out }: Sprite): Drawing => ({
  box: BODY,
  frames: [stand, ...(stride.length ? [stride] : [])].map((legs) => ({
    layers: [out, legs, body],
  })),
});
const each = <T>(things: Record<string, T>, to: (thing: T) => Drawing) =>
  Object.entries(things).map(([name, thing]) => [name, to(thing)] as const);

const GLOW = ["eyes-near", "eyes-around", "eyes-around"];

const DRAWINGS: Record<string, Drawing> = {
  cities: one([bridge.CITIES], "bridge"),
  ...Object.fromEntries(
    bridge.LIGHTS.map((wave, i) => [`lights-${i}`, one([wave], "night")]),
  ),
  front: one(
    [bridge.CLOUDS, bridge.REFLECTIONS, bridge.LANDMARKS, bridge.BRIDGE],
    "bridge",
  ),
  towers: one([bridge.TOWERS_IN_FRONT], "bridge"),
  aftermath: one([bridge.AFTERMATH], "bridge"),
  "cab-mumbai": {
    frames: [
      {
        layers: [bridge.CABS.mumbai],
        family: "bridge",
        around: ["cab-edge"],
        grounded: true,
      },
    ],
  },
  "cab-new-york": one([bridge.CABS.newYork], "bridge"),
  again: one([bridge.TAXI_AGAIN], "bridge"),

  "cat-tail": one([cat.TAIL[0]]),
  "cat-tail-flick": one([cat.TAIL[1]]),
  "cat-body": one([cat.BODY]),
  "cat-head": one([cat.HEAD]),
  "cat-eyes": {
    frames: [{ layers: [cat.EYES], family: "eyes", around: GLOW }],
  },
  "cat-pupil": one([cat.PUPIL], "pupil"),
  "cat-half": {
    frames: [{ layers: [cat.HALF_BLINK], family: "eyes", around: GLOW }],
  },
  "cat-half-pupils": one([cat.HALF_PUPILS], "pupil"),
  "cat-blink": one([cat.BLINK]),
  me: one([ME.legs, ME.happy], undefined, 332, -87),
  "me-blink": one([ME.blinking], undefined, 332, -87),

  ...Object.fromEntries(each(CAST, person)),
  "cat-sit": person(CAT_SIT),
  ...Object.fromEntries(
    each(PROPS, (prop) => ({
      box: BODY,
      frames: [{ layers: [JEET_SITTING.stand, JEET_SITTING.body, draw(prop)] }],
    })).map(([prop, drawing]) => [`jeet-${prop}`, drawing]),
  ),
  "jeet-headphones": {
    box: BODY,
    frames: LISTENING.map((nod) => ({ layers: [JEET_SITTING.stand, nod] })),
  },
  music: one([MUSIC]),
  z: one([Z]),
  dog: person(DOG),
  "dog-tail": one([DOG_TAIL]),
  // Both pairs of legs, with the slice down and then up.
  rat: {
    box: [0, 0, 32, 13],
    frames: RAT.slice.flatMap((slice) =>
      [RAT.stand, RAT.stride].map((legs) => ({
        layers: [RAT.body, legs, slice],
        // In the page's colour, to keep it apart from the legs behind it.
        around: ["background"],
      })),
    ),
  },

  inside: one([INSIDE], "train"),
  shell: one([SHELL], "train"),
  lamp: one([LAMP]),
  bench: one([BENCH]),
  "bell-post": one([BELL_POST]),
  bell: one([BELL]),
  flourish: one([FLOURISH], "note"),
};

/** Which pixels a path covers. Every path is made of straight, square lines. */
function* cells(d: string): Generator<[number, number]> {
  for (const shape of d.split(/(?=M)/)) {
    let x = 0,
      y = 0;
    /** The upright edges, which is all a row needs to know. */
    const edges: [x: number, top: number, bottom: number][] = [];
    const goTo = (to: number) => {
      edges.push([x, Math.min(y, to), Math.max(y, to)]);
      y = to;
    };
    const start = shape.match(/^M(-?\d+)[ ,]?(-?\d+)/)!;
    [x, y] = [Number(start[1]), Number(start[2])];
    const top = y;
    for (const [, step, by] of shape
      .slice(start[0].length)
      .matchAll(/([hvHV])(-?\d+)/g)) {
      const n = Number(by);
      if (step === "h") x += n;
      else if (step === "H") x = n;
      else goTo(step === "v" ? y + n : n);
    }
    goTo(top);
    const rows = edges.flatMap(([, a, b]) => [a, b]);
    for (let row = Math.min(...rows); row < Math.max(...rows); row++) {
      const crossed = edges
        .filter(([, a, b]) => a <= row && row < b)
        .map(([at]) => at)
        .sort((a, b) => a - b);
      for (let i = 0; i < crossed.length; i += 2)
        for (let at = crossed[i]; at < crossed[i + 1]; at++) yield [at, row];
    }
  }
}

/** Colour names by position, so both themes come from the same picture. */
function paint({ layers, family, x = 0, y = 0, around = [], grounded }: Frame) {
  const picture = new Map<string, string>();
  for (const [tone, d] of layers.flat())
    for (const [cx, cy] of cells(d))
      picture.set(`${cx + x},${cy + y}`, family ? `${family}-${tone}` : tone);
  const ground =
    grounded ?
      Math.max(...[...picture.keys()].map((key) => Number(key.split(",")[1])))
    : Infinity;
  for (const line of around)
    for (const key of [...picture.keys()]) {
      const [cx, cy] = key.split(",").map(Number);
      for (const dx of [-1, 0, 1])
        for (const dy of [-1, 0, 1]) {
          const next = `${cx + dx},${cy + dy}`;
          if (cy + dy <= ground && !picture.has(next)) picture.set(next, line);
        }
    }
  return picture;
}

/* Every sprite starts on a multiple of STEP, so it lands on whole screen
   pixels at the sizes the site uses, with a gap so none shows its neighbour. */
const STEP = 12;
const WIDTH = 540;
const upTo = (n: number) => Math.ceil((n + 2) / STEP) * STEP;

function arrange() {
  const pictures = Object.entries(DRAWINGS).map(([name, { frames, box }]) => {
    const painted = frames.map(paint);
    const spots = painted.flatMap((picture) =>
      [...picture.keys()].map((key) => key.split(",").map(Number)),
    );
    const min = (i: number) => spots.reduce((m, p) => Math.min(m, p[i]), 1e9);
    const max = (i: number) => spots.reduce((m, p) => Math.max(m, p[i]), -1e9);
    const [x, y, w, h] = box ?? [
      min(0),
      min(1),
      max(0) - min(0) + 1,
      max(1) - min(1) + 1,
    ];
    return { name, painted, x, y, w, h, wide: upTo(w) * frames.length };
  });

  // Tallest first, in rows.
  let left = 0,
    top = 0,
    row = 0;
  const places: Record<string, number[]> = {};
  const sheet = new Map<string, string>();
  for (const { name, painted, x, y, w, h, wide } of pictures.toSorted(
    (a, b) => b.h - a.h || b.w - a.w,
  )) {
    if (left + wide > WIDTH) {
      top += row;
      left = row = 0;
    }
    row = Math.max(row, upTo(h));
    painted.forEach((picture, i) => {
      for (const [key, tone] of picture) {
        const [px, py] = key.split(",").map(Number);
        if (px < x || px >= x + w || py < y || py >= y + h) continue;
        sheet.set(`${left + i * upTo(w) + px - x},${top + py - y}`, tone);
      }
    });
    places[name] = [left, top, w, h, x, y];
    left += wide;
  }
  return { places, sheet, height: top + row };
}

const { places, sheet, height } = arrange();

export const ART = {
  /** x and y on the sheet, size, and where it goes in its own drawing. */
  places,
  /** Where rain and snow land, for each column of the header. */
  roofs: bridge.ROOFS,
  /** Where rain falls from. */
  clouds: bridge.CLOUD_COLUMNS.map(({ x, y, far }) => [x, y, Number(far)]),
};
export const SIZE = { width: WIDTH, height };

/** One byte per pixel, and the colours they stand for. The first is nothing. */
export function paintSheet(theme: keyof typeof THEMES) {
  const palette = paletteOf(theme);
  const colours = ["#000000"];
  const pixels = new Uint8Array(WIDTH * height);
  for (const [key, tone] of sheet) {
    const [x, y] = key.split(",").map(Number);
    // Fixed colours need no palette, and the train shares some of the people's.
    const hex =
      tone.match(/#.*/)?.[0] ??
      (tone in palette ? palette[tone] : palette[tone.split("-")[1]]);
    if (hex === null) continue;
    if (!hex) throw new Error(`No colour called ${tone}`);
    let i = colours.indexOf(hex, 1);
    if (i < 0) i = colours.push(hex) - 1;
    pixels[y * WIDTH + x] = i;
  }
  return { pixels, colours };
}
