/* The header drawing, on a strict pixel grid: the Bandra-Worli Sea Link on the
   left and the Brooklyn Bridge on the right, sharing one road. Landmarks are
   typed out below, so changing a character changes a pixel. */

export const WIDTH = 528;
export const HEIGHT = 106;
/** The road surface, the waterline, and where Mumbai becomes New York. */
export const ROAD = 76;
export const WATER = 88;
export const MIDDLE = 264;

/** Far to near, then the two lights. Colours live in app/hero.css. */
export type Tone =
  | "far"
  | "mid"
  | "rope"
  | "shade"
  | "main"
  | "lamp"
  | "glow"
  | "water"
  | "snow"
  | "frost"
  | "wet"
  | "sign"
  | "ink";

const KEYS: Record<string, Tone> = {
  "#": "main",
  "+": "shade",
  o: "lamp",
};

/** The same drawing, further away. */
const FARTHER: Record<string, Tone> = {
  "#": "shade",
  "+": "rope",
  o: "lamp",
};
const FARTHEST: Record<string, Tone> = { "#": "rope", "+": "mid", o: "glow" };

/** The left half of a symmetric building; the last column is the middle. */
const mirrored = (rows: string[]) =>
  rows.map((row) => row + [...row.slice(0, -1)].reverse().join(""));

const GATEWAY = mirrored([
  "         #         ",
  "        ###        ",
  "        ###        ",
  "         #         ",
  "        ###        ",
  "       #####       ",
  "        ### # # # #",
  "        ###########",
  "        ###++++++++",
  "        ###++++++++",
  "       ############",
  " # # # ####+#+#+#+#",
  "###################",
  " ###################".slice(0, 19),
  " ######+###########",
  " ######+#######+++ ",
  " ##++##+######++   ",
  " #+  +#+#####+     ",
  " #    #+#####+     ",
  " #    #+####+      ",
  " #    #+####+      ",
  " #    #+####+      ",
  " #    #+####+      ",
  " #    #+####+      ",
  " #    #+####+      ",
  " #    #+####+      ",
  " #    #+####+      ",
  "############+      ",
]);

const CST = mirrored([
  "                      #",
  "                      #",
  "                     ##",
  "                      #",
  "                    ###",
  "                   ####",
  "                  ##+##",
  "                 ##+###",
  "                 ##+###",
  "               # ##+###",
  "               # ##+###",
  "              ## ######",
  "              ##+++++++",
  "              #########",
  "      #       ##+####oo",
  "      #       ##+###ooo",
  "     ###      ##+####oo",
  "     ###     ###+######",
  "  ########## ##########",
  " ######################",
  " ++++++++++++++++++++++",
  " ##########+##+##+##+##",
  " # ## ## ##+# +# ## # #",
  " # ## ## ##+# +# ## # #",
  " ##########+##+########",
  " # ## ## ##+# +# #    +",
  " # ## ## ##+# +# #     ",
  " # ## ## ##+# +# #     ",
]);

const CLOCK_TOWER = mirrored([
  "      #",
  "      #",
  "      #",
  "     ##",
  "     ##",
  "    ###",
  "  # ###",
  "  # # #",
  "  ### #",
  "  ### #",
  "  #####",
  " ######",
  " ##+###",
  " ##+##o",
  " ##+#oo",
  " ##+##o",
  " ##+###",
  "  ++++#",
  "  ##+##",
  "  ##+# ",
  "  ##+# ",
  "  ##+# ",
  "  ##+# ",
  "  ##+##",
  "  ##+##",
  "  ++++#",
  "  ##+##",
  "  ##+# ",
  "  ##+# ",
  "  ##+# ",
  "  ##+##",
  "  ##+##",
  "  ++++#",
  "  ##+##",
  "  ##+# ",
  "  ##+# ",
  "  ##+##",
  "  ##+##",
  " ######",
  " ######",
  " ###+# ",
  " ###+# ",
  " ###+# ",
  " ###+# ",
]);

const PALM = [
  "  ## ##  ",
  " #  #  # ",
  "# ##### #",
  "# # # # #",
  "   #+ #  ",
  "    +    ",
  "    +    ",
  "    +    ",
  "   +     ",
  "   +     ",
  "   +     ",
  "   +     ",
  "   +     ",
];

const EMPIRE_STATE = mirrored([
  "           #",
  "           #",
  "           #",
  "           #",
  "           #",
  "           #",
  "          ##",
  "          ##",
  "          ##",
  "         ###",
  "         #+#",
  "         #+#",
  "        ##+#",
  "       #####",
  "       ##+#o",
  "       ##+##",
  "      ###+#o",
  "      ###+##",
  "      ###+#o",
  "      ###+##",
  "     ####+#o",
  "     #o##+##",
  "     ####+#o",
  "     #o##+##",
  "     ####+##",
  "     #o##+#o",
  "     ####+##",
  "     #o##+#o",
  "     ####+##",
  "     ####+#o",
  "     #o##+##",
  "     ####+#o",
  "     #o##+##",
  "     ####+##",
  "     #o##+#o",
  "     ####+##",
  "     ####+#o",
  "     #o##+##",
  "    #####+#o",
  "   ##o###+##",
  "   ######+#o",
  "   ##o###+##",
  "   ######+##",
  "   #o####+#o",
  "   ######+##",
  "   #o####+#o",
  "  #######+##",
  " ##o#o###+#o",
  " ########+##",
  " ##o#o###+##",
  " ########+#o",
  " ##o#o###+##",
  " ########+#o",
  " ##o#o###+##",
  " ########+##",
  " ##o#o###+#o",
  "#########+##",
  "############",
  "############",
  "#++#++##+## ",
  "#++#++##+## ",
]);

const CHRYSLER = mirrored([
  "       #",
  "       #",
  "       #",
  "       #",
  "       #",
  "       #",
  "      ##",
  "      ##",
  "      #o",
  "     ###",
  "     #o#",
  "    ##o#",
  "    #o##",
  "   ##o##",
  "   #o###",
  "  ######",
  "  ##+###",
  "  ##+##o",
  "  ##+###",
  "  ##+##o",
  "  ##+###",
  "  #o+###",
  "  ##+##o",
  "  #o+###",
  "  ##+##o",
  "  ##+###",
  " ###+###",
  " ###+##o",
  " ##o+###",
  " ###+##o",
  " ##o+###",
  " ###+###",
  " ###+##o",
  " ##o+###",
  " ###+##o",
  " ##o+###",
  " ###+###",
  " ###+##o",
  "####+###",
  "##o#+##o",
  "####+###",
  "##o#+###",
  "####+##o",
  "##o#+###",
  "####+###",
  "########",
  "#++#+## ",
  "#++#+## ",
]);

const BROOKLYN_TOWER = mirrored([
  "###############",
  "###############",
  " +++++++++++++#",
  " ##############",
  " ##+##+#+##+###",
  " ##+##+#+##+###",
  " ##############",
  "  +++++++++++++",
  "  #############",
  "  ####### #####",
  "  ####### #####",
  "  ######   ####",
  "  ######   ####",
  "  #####     ###",
  "  #####     ###",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "  ###+       ##",
  "###############",
  "++++++++++++++#",
  " ###+##########",
  " ###+##########",
  " ###+##########",
  " ###+##########",
  " ###+##########",
  " ###+##########",
  " ###+##########",
  " ###+##########",
  " ###+##########",
  "###############",
  "###############",
]);

const FLAG = ["+####", "+oooo", "+####", "+    ", "+    ", "+    "];

/* The cabs, facing right: y yellow, k black, w glass, l lights, r tail. */
export type Paint = "y" | "k" | "w" | "l" | "r";
const KAALI_PEELI = [
  "       yyyyyyy      ",
  "     yyyyyyyyyyy    ",
  "     kwwwkkwwwkwk   ",
  "    kwwwwkkwwwkwwk  ",
  "   kkwwwwkkwwwkwwkk ",
  " kkkkkkkkkkkkkkkkkkk",
  "rkkkkkkkkkkkkkkkkkkl",
  "kkyyyyyyyyyyyyyyyyyk",
  "kkkkkkkkkkkkkkkkkkkk",
  " kkkkkkkkkkkkkkkkkk ",
  "  kkwkk      kkwkk  ",
  "   kkk        kkk   ",
];
const YELLOW_CAB = [
  "         kkkk       ",
  "      yyyyyyyyy     ",
  "     ywwwyywwwyy    ",
  "    ywwwwyywwwywy   ",
  "   yywwwwyywwwywwyy ",
  " yyyyyyyyyyyyyyyyyyy",
  "ryyyyyyyyyyyyyyyyyyl",
  "yykykykykykykykykyyy",
  "yyykykykykykykykyyyy",
  " yyyyyyyyyyyyyyyyyy ",
  "  kkwkk      kkwkk  ",
  "   kkk        kkk   ",
];

const cab = (rows: string[]) =>
  (["y", "k", "w", "l", "r"] as const).map((paint) => [
    paint,
    rows
      .flatMap((row, y) =>
        [...row.matchAll(new RegExp(`${paint}+`, "g"))].map(
          ({ index, 0: run }) =>
            `M${index} ${ROAD - rows.length + y}h${run.length}v1h-${run.length}z`,
        ),
      )
      .join(""),
  ]) as [Paint, string][];

class Pixels {
  private cells = new Map<number, Tone>();

  dot(x: number, y: number, tone: Tone) {
    if (x >= 0 && x < WIDTH && y >= 0 && y < HEIGHT)
      this.cells.set(y * WIDTH + x, tone);
  }
  box(x: number, y: number, w: number, h: number, tone: Tone) {
    for (let row = y; row < y + h; row++)
      for (let col = x; col < x + w; col++) this.dot(col, row, tone);
  }
  line(x0: number, y0: number, x1: number, y1: number, tone: Tone) {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let i = 0; i <= steps; i++)
      this.dot(
        Math.round(x0 + ((x1 - x0) * i) / steps),
        Math.round(y0 + ((y1 - y0) * i) / steps),
        tone,
      );
  }
  /** Stands a typed-out drawing on `bottom`. */
  stamp(rows: string[], x: number, bottom: number, tones = KEYS) {
    rows.forEach((row, i) =>
      [...row].forEach((key, j) => {
        const tone = tones[key];
        if (tone) this.dot(x + j, bottom - rows.length + i, tone);
      }),
    );
  }

  at(x: number, y: number) {
    return this.cells.get(y * WIDTH + x);
  }

  /** The highest pixel in each column, or the road where there is none. */
  roofs() {
    const roofs = new Array<number>(WIDTH).fill(ROAD);
    for (const cell of this.cells.keys()) {
      const x = cell % WIDTH;
      roofs[x] = Math.min(roofs[x], (cell - x) / WIDTH);
    }
    return roofs;
  }
  /** Lays snow on every flat bit of roof from `x` onwards. */
  snow(x: number, tone: Tone) {
    const roofs = this.roofs();
    for (; x < WIDTH; x++) {
      const y = roofs[x];
      if (y < ROAD && (roofs[x - 1] === y || roofs[x + 1] === y))
        this.dot(x, y, tone);
    }
  }

  /** One path per tone, with neighbouring pixels merged into rectangles. */
  paths() {
    const paths: Partial<Record<Tone, string>> = {};
    const left = new Map(this.cells);
    for (const [start, tone] of [...left].sort(([a], [b]) => a - b)) {
      if (!left.has(start)) continue;
      const x = start % WIDTH;
      let w = 1;
      while (x + w < WIDTH && left.get(start + w) === tone) w++;
      let h = 1;
      const same = (row: number) => {
        for (let i = 0; i < w; i++)
          if (left.get(start + row * WIDTH + i) !== tone) return false;
        return true;
      };
      while (same(h)) h++;
      for (let row = 0; row < h; row++)
        for (let i = 0; i < w; i++) left.delete(start + row * WIDTH + i);
      paths[tone] =
        (paths[tone] ?? "") + `M${x} ${(start - x) / WIDTH}h${w}v${h}h${-w}z`;
    }
    return Object.entries(paths) as [Tone, string][];
  }
}

/** Buildings standing on `base`: [x, width, height]. */
function skyline(art: Pixels, base: number, tone: Tone, list: number[][]) {
  for (const [x, w, h] of list) {
    art.box(x, base - h, w, h, tone);
    for (let y = base - h + 3; y < Math.min(base - 3, ROAD - 3); y += 4)
      for (let column = x + 1; column < x + w - 1; column += 3)
        windows.push([column, y, tone]);
  }
}
/** Every window in the city, and how far away its building is. */
const windows: [x: number, y: number, tone: Tone][] = [];

/** After dark people come home and switch the lights on, a few at a time. */
const WAVES = 5;
function drawLights(cities: Pixels) {
  const waves = Array.from({ length: WAVES }, () => new Pixels());
  windows.forEach(([x, y, tone], i) => {
    // Somebody else's building is in the way.
    if (cities.at(x, y) !== tone) return;
    const luck = (i * 0.75488) % 1;
    if (luck < 0.42)
      waves[Math.floor((luck / 0.42) * WAVES)].dot(
        x,
        y,
        tone === "mid" || i % 4 === 0 ? "lamp" : "glow",
      );
  });
  return waves.map((art) => art.paths());
}

function drawCities() {
  const art = new Pixels();
  // Worli through the cables, and lower Manhattan across the river.
  skyline(art, WATER, "far", [
    [136, 7, 30],
    [145, 5, 40],
    [152, 9, 26],
    [163, 6, 46],
    [171, 8, 34],
    [181, 10, 24],
    [207, 9, 30],
    [218, 6, 44],
    [226, 8, 28],
    [236, 10, 22],
    [330, 8, 36],
    [340, 9, 50],
    [351, 10, 40],
    [374, 9, 46],
    [385, 11, 34],
    [398, 8, 54],
    [408, 6, 30],
    [436, 9, 38],
    [447, 10, 28],
  ]);
  skyline(art, WATER, "mid", [
    [158, 4, 20],
    [176, 6, 18],
    [213, 6, 18],
    [264, 9, 26],
    [275, 7, 38],
    [284, 8, 30],
    [334, 7, 24],
    [346, 6, 32],
    [357, 9, 22],
    [368, 8, 36],
    [380, 7, 26],
    [391, 8, 30],
    [402, 9, 24],
  ]);
  // One World Trade: a taper and a mast.
  for (let y = 20; y < WATER; y++) {
    const w = y < 30 ? 7 : 7 + Math.floor((y - 30) / 14);
    art.box(363 - (w >> 1), y, w, 1, "mid");
    art.box(363 - (w >> 1), y, 3, 1, "rope");
  }
  art.box(363, 8, 1, 12, "rope");
  // The shores.
  skyline(art, ROAD, "far", [
    [0, 9, 30],
    [28, 8, 38],
    [70, 9, 34],
    [79, 8, 24],
    [466, 9, 34],
    [476, 8, 46],
    [500, 9, 40],
    [520, 8, 30],
  ]);
  art.snow(MIDDLE, "frost");
  return art;
}

function drawLandmarks() {
  const art = new Pixels();
  art.stamp(CLOCK_TOWER, 9, ROAD, FARTHEST);
  art.stamp(CST, 26, ROAD, FARTHER);
  art.stamp(PALM, 72, ROAD, FARTHER);
  art.stamp(PALM.slice(0, -2), 79, ROAD, FARTHEST);
  art.stamp(GATEWAY, 91, ROAD, FARTHER);
  art.stamp(EMPIRE_STATE, 476, ROAD, FARTHER);
  art.stamp(CHRYSLER, 506, ROAD, FARTHEST);
  art.snow(MIDDLE, "snow");
  return art;
}

/** A hanging cable between two points, `dip` below the straight line. */
const hang =
  (x0: number, y0: number, x1: number, y1: number, dip: number) =>
  (x: number) => {
    const t = (x - x0) / (x1 - x0);
    return Math.round(y0 + (y1 - y0) * t + dip * 4 * t * (1 - t));
  };

const MASTS = [189, 204];
const TOWERS = [310, 422];
/** Half the gap between a mast's legs, which part on the way down to the road
    and lean back in below it. */
const spread = (y: number) =>
  y < ROAD ?
    Math.max(0, Math.floor((y - 12) / 10))
  : 6 - Math.floor((y - ROAD) / 4);

/** What the taxi drives behind: the MASTS, and the arches it shows through. */
function drawTowers() {
  const art = new Pixels();
  for (const x of MASTS)
    for (let y = 10; y < ROAD; y++) {
      art.box(x - 1 - spread(y), y, 2, 1, "main");
      art.box(x + 1 + spread(y), y, 2, 1, "shade");
    }
  for (const x of TOWERS) art.stamp(BROOKLYN_TOWER, x - 14, WATER);
  art.snow(MIDDLE, "snow");
  for (const x of TOWERS) art.stamp(FLAG, x, WATER - BROOKLYN_TOWER.length);
  return art;
}

function drawBridge() {
  const art = new Pixels();

  // Sea Link: twin MASTS. The stays run at exactly 45 degrees to stay crisp.
  for (let top = 17; top < ROAD - 14; top += 6) {
    const reach = ROAD - top;
    const leg = 2 + spread(top + 5);
    art.line(MASTS[0] - leg, top + leg, MASTS[0] - reach, ROAD, "rope");
    art.line(MASTS[1] + leg, top + leg, MASTS[1] + reach, ROAD, "rope");
  }
  for (const x of MASTS)
    for (let y = ROAD; y < WATER; y++) {
      art.box(x - 1 - spread(y), y, 2, 1, "main");
      art.box(x + 1 + spread(y), y, 2, 1, "shade");
    }

  // Brooklyn: cables, ropes and stays, then the towers over them.
  const spans = [
    { from: 265, to: 297, cable: hang(265, 75, 297, 37, 6) },
    { from: 323, to: 409, cable: hang(323, 37, 409, 37, 34) },
    { from: 435, to: 467, cable: hang(435, 37, 467, 75, 6) },
  ];
  for (const { from, to, cable } of spans)
    for (let x = from; x <= to; x++)
      if (x % 4 === 0) art.box(x, cable(x), 1, ROAD - cable(x), "mid");
  for (const x of TOWERS)
    for (const reach of [8, 16, 24]) {
      art.line(x - 13, 39, x - 13 - reach, ROAD, "rope");
      art.line(x + 13, 39, x + 13 + reach, ROAD, "rope");
    }
  for (const { from, to, cable } of spans)
    for (let x = from; x <= to; x++) {
      const [y, next] = [cable(x), x < to ? cable(x + 1) : cable(x)];
      art.box(x, Math.min(y, next), 1, Math.max(Math.abs(next - y), 1), "main");
      if (x % 6 === 2) art.dot(x, Math.min(y, next) - 1, "lamp");
    }

  // The road, with the seawall and the Queen's Necklace on the Mumbai side.
  art.box(0, ROAD, WIDTH, 1, "main");
  art.box(0, ROAD + 1, WIDTH, 2, "shade");
  art.box(0, ROAD + 3, 132, WATER - ROAD - 3, "far");
  art.box(464, ROAD + 3, WIDTH - 464, WATER - ROAD - 3, "far");
  for (let x = 4; x < 132; x += 7) art.dot(x, ROAD + 5, "lamp");
  for (let x = 142; x < 258; x += 22) {
    if (MASTS.some((mast) => Math.abs(mast + 1 - x) < 14)) continue;
    art.box(x - 3, ROAD + 3, 8, 1, "shade");
    art.box(x - 1, ROAD + 4, 4, WATER - ROAD - 4, "shade");
  }
  // Brooklyn's truss under the road, Sea Link's lamp posts over it.
  for (let x = 262; x < 464; x += 2) art.dot(x, ROAD + 3, "shade");
  for (let x = 136; x < MIDDLE; x += 14) {
    if (Math.abs(x - 197) < 18) continue;
    art.box(x, ROAD - 6, 1, 6, "shade");
    art.dot(x + 1, ROAD - 6, "lamp");
  }
  return art.paths();
}

/** Spreads `count` marks evenly without lining them up. */
const scatter = (count: number, x: number, w: number, y: number, h: number) =>
  Array.from({ length: count }, (_, i) => [
    x + Math.floor(((i * 0.75488) % 1) * w),
    y + Math.floor(((i * 0.56984) % 1) * h),
  ]);

/** Ripples, and broken bars of light under anything bright. */
function drawWater() {
  const art = new Pixels();
  scatter(70, 0, WIDTH - 12, WATER + 2, HEIGHT - WATER - 3).forEach(
    ([x, y], i) => {
      if (y < WATER + 8 || i % 2) art.box(x, y, 4 + (i % 4) * 2, 1, "water");
    },
  );
  const shine = (x: number, width: number, rows: number, tone: Tone) => {
    for (let i = 0; i < rows; i++) {
      const w = Math.max(1, width - 2 * Math.floor((i * width) / (2 * rows)));
      art.box(
        x - (w >> 1) + (i % 3 === 2 ? 1 : 0),
        WATER + 1 + i * 2,
        w,
        1,
        tone,
      );
    }
  };
  for (const x of [184, 195, 199, 210]) shine(x, 3, 7, "rope");
  for (const x of [310, 422]) shine(x, 27, 6, "rope");
  for (let x = 137; x < MIDDLE; x += 14)
    if (Math.abs(x - 197) >= 18) shine(x, 3, 5, "glow");
  for (const x of [286, 340, 364, 392, 448]) shine(x, 3, 4, "glow");
  return art.paths();
}

/* Rainclouds over Mumbai: circles [x, y, radius] cut flat at `base`. Far ones
   are darker and sit behind. */
const RAINCLOUDS = [
  {
    far: true,
    base: 11,
    puffs: [
      [62, 9, 5],
      [70, 7, 7],
      [79, 9, 5],
    ],
  },
  {
    far: true,
    base: 12,
    puffs: [
      [142, 9, 5],
      [151, 8, 7],
      [161, 9, 6],
      [169, 11, 4],
    ],
  },
  {
    far: true,
    base: 13,
    puffs: [
      [228, 11, 5],
      [237, 9, 7],
      [246, 11, 5],
    ],
  },
  {
    far: false,
    base: 18,
    puffs: [
      [8, 16, 5],
      [17, 12, 8],
      [28, 10, 9],
      [39, 13, 7],
      [47, 16, 4],
    ],
  },
  {
    far: false,
    base: 17,
    puffs: [
      [92, 15, 5],
      [101, 11, 8],
      [113, 9, 9],
      [124, 12, 7],
      [133, 15, 4],
    ],
  },
];

function drawClouds() {
  const art = new Pixels();
  const columns: { x: number; y: number; far: boolean }[] = [];
  for (const { far, base, puffs } of RAINCLOUDS) {
    const inside = (x: number, y: number) =>
      y < base &&
      puffs.some(([cx, cy, r]) => (x - cx) ** 2 + (y - cy) ** 2 < r * r);
    for (let x = 0; x < MIDDLE; x++) {
      for (let y = 0; y < base; y++) {
        if (!inside(x, y)) continue;
        const lit = !inside(x - 1, y - 2);
        art.dot(
          x,
          y,
          far ?
            lit ? "mid"
            : "far"
          : lit ? "rope"
          : "mid",
        );
      }
      if (inside(x, base - 1)) columns.push({ x, y: base, far });
    }
  }
  return { paths: art.paths(), columns };
}

/** Where the promenade floods: [x, y, width]. */
const PUDDLES = [
  [10, 83, 15],
  [36, 81, 11],
  [55, 84, 19],
  [83, 82, 13],
  [104, 84, 17],
];

/** Heaps along the road, clear of where the taxi parks: [x, width]. */
const SNOWBANKS = [
  [289, 7],
  [328, 10],
  [373, 12],
  [394, 9],
  [470, 8],
  [500, 11],
];

/** What the weather leaves behind: a wet Mumbai and a snowed-in New York. */
function drawAftermath() {
  const art = new Pixels();
  // The promenade mirrors whatever stands on it, in broken lines.
  const depth = WATER - ROAD - 3;
  for (let x = 0; x < 132; x++)
    for (let i = 0; i < depth; i++) {
      const tone = landmarks.at(x + (i % 2), ROAD - 2 - i * 3);
      if (tone && i % 3 !== 2)
        art.dot(x, ROAD + 3 + i, i < 4 && tone === "shade" ? "rope" : "mid");
    }
  // Puddles in front, each with a bright near edge.
  for (const [x, y, w] of PUDDLES) {
    art.box(x + 1, y, w - 2, 1, "water");
    art.box(x, y + 1, w, 1, "wet");
    art.box(x + 2, y + 2, w - 5, 1, "water");
  }
  for (let x = 4; x < 132; x += 7) {
    art.dot(x, ROAD + 5, "lamp");
    art.box(x, ROAD + 7, 1, 2, "glow");
    art.dot(x, ROAD + 10, "glow");
  }
  // The road shines, and water sits on every flat roof.
  scatter(44, 0, MIDDLE - 6, 0, 4).forEach(([x, w]) =>
    art.box(x, ROAD + 1, 2 + w, 1, "wet"),
  );
  for (let x = 1; x < MIDDLE; x++) {
    const y = ROOFS[x];
    if (y < ROAD && ROOFS[x - 1] === y && x % 5 < 3) art.dot(x, y, "wet");
  }
  // Snow lies along the road and heaps up on the roofs.
  scatter(34, MIDDLE + 6, WIDTH - MIDDLE - 6, 0, 9).forEach(([x, w]) =>
    art.box(x, ROAD, 3 + w, 1, "snow"),
  );
  for (let x = MIDDLE; x < WIDTH - 2; x++) {
    const y = ROOFS[x];
    if (y < ROAD && [-2, -1, 1, 2].every((step) => ROOFS[x + step] === y))
      art.dot(x, y - 1, "snow");
  }
  for (const x of TOWERS)
    for (const [from, w] of [
      [-12, 4],
      [-5, 3],
      [7, 5],
    ])
      art.box(x + from, ROOFS[x - 8] - 2, w, 1, "snow");
  for (const [x, w] of SNOWBANKS) {
    art.box(x, ROAD, w, 1, "snow");
    art.box(x + 1, ROAD - 1, w - 3, 1, "snow");
  }
  return art.paths();
}

/** A speech bubble over the parked taxi, asking to go again. */
const AGAIN = [
  " ########### ",
  "#############",
  "#####ooo#o###",
  "####o###oo###",
  "###o###ooo###",
  "###o#########",
  "###o#####o###",
  "####o###o####",
  "#####ooo#####",
  "#############",
  " ########### ",
  "    ###      ",
  "     #       ",
];
function drawAgain() {
  const art = new Pixels();
  art.stamp(AGAIN, 5, ROAD - 14, { "#": "sign", o: "ink" });
  return art.paths();
}

const cities = drawCities();
export const CITIES = cities.paths();
export const LIGHTS = drawLights(cities);
const landmarks = drawLandmarks();
const towers = drawTowers();
export const LANDMARKS = landmarks.paths();
export const TOWERS_IN_FRONT = towers.paths();
const towerRoofs = towers.roofs();
/** Where rain and snow land, for each column of the drawing. */
export const ROOFS = landmarks
  .roofs()
  .map((roof, x) => Math.min(roof, towerRoofs[x]));
export const BRIDGE = drawBridge();
export const REFLECTIONS = drawWater();
const clouds = drawClouds();
export const CLOUDS = clouds.paths;
/** Where rain falls from. */
export const CLOUD_COLUMNS = clouds.columns;
export const AFTERMATH = drawAftermath();
export const TAXI_AGAIN = drawAgain();
export const CABS = { mumbai: cab(KAALI_PEELI), newYork: cab(YELLOW_CAB) };
