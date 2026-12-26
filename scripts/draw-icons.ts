// Draws the browser tab and phone icons. Part of `pnpm art`.
import { writeFileSync } from "node:fs";
import { CENTRES } from "./art/cat.ts";
import { ART, SIZE, paintSheet } from "./art/sheet.ts";
import { png } from "./png.ts";

const PAGE = "#24273a";
const COLOURS = {
  V: "#a477ef",
  L: "#cbb4ff",
  W: "#7147ba",
  Y: "#ffdf80",
  b: "#191424",
};
const LETTERS = Object.keys(COLOURS);

/** The cat's face, redrawn for tabs. The one on the page has too many pixels. */
const TABS = {
  16: `
.VV..........VV
.VLV........VLV
.VLVV......VVLV
.VLLVV....VVLLV
.VVVVVVVVVVVVVV
VVVVVVVVVVVVVVVV
VVVYYYVVVVYYYVVV
VVYYbYYVVYYbYYVV
VVYYbYYVVYYbYYVV
VVVYYYVVVVYYYVVV
VVVVVVVWWVVVVVVV
.VVVVVVVVVVVVVV
..VVVVVVVVVVVV
....VVVVVVVV
`,
  32: `

....V......................V
...VVV....................VVV
..VVVVV..................VVVVV
..VVLVVV................VVVLVV
..VVLVVVV..............VVVVLVV
..VLLLVVVV............VVVVLLLV
..VLLLLVVVV..........VVVVLLLLV
.VVLLLLVVVVV........VVVVVLLLLVV
.VVLLVVVVVVVVV....VVVVVVVVVLLVV
.VVLVVVVVVVVVVVVVVVVVVVVVVVVLVV
.VVVVVVVVVVVVVVVVVVVVVVVVVVVVVV
.VVVVVVYYYYVVVVVVVVVVYYYYVVVVVV
.VVVVVYYbbYYVVVVVVVVYYbbYYVVVVV
.VVVVYYYbbYYYVVVVVVYYYbbYYYVVVV
.VVVVYYYbbYYYVVVVVVYYYbbYYYVVVV
.VVVVYYYbbYYYVVVVVVYYYbbYYYVVVV
VVVVVVYYbbYYVVVVVVVVYYbbYYVVVVVV
VVVVVVVYYYYVVVVVVVVVVYYYYVVVVVVV
VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV
VVVVVVVVVVVVVVWWWWVVVVVVVVVVVVVV
VVVVVVVVVVVVVVVWWVVVVVVVVVVVVVVV
VVVVVVVVVVVVWVVWWVVWVVVVVVVVVVVV
.VVVVVVVVVVVVWWVVWWVVVVVVVVVVVV
.VVVVVVVVVVVVVVVVVVVVVVVVVVVVVV
..VVVVVVVVVVVVVVVVVVVVVVVVVVVV
...VVVVVVVVVVVVVVVVVVVVVVVVVV
.....VVVVVVVVVVVVVVVVVVVVVV
........VVVVVVVVVVVVVVVV

`,
};

const tabs = Object.entries(TABS).map(([name, rows]) => {
  const size = Number(name);
  const pixels = new Uint8Array(size * size);
  rows.split("\n").forEach((row, y) =>
    [...row].forEach((letter, x) => {
      pixels[y * size + x] = LETTERS.indexOf(letter) + 1;
    }),
  );
  const file = png(size, size, pixels, ["#000000", ...Object.values(COLOURS)]);
  writeFileSync(`public/favicon-${name}x${name}.png`, file);
  return { size, file };
});

/** An .ico is a list of sizes and where each picture starts, then the pictures. */
const list = Buffer.alloc(6 + 16 * tabs.length);
list.writeUInt16LE(1, 2);
list.writeUInt16LE(tabs.length, 4);
let start = list.length;
tabs.forEach(({ size, file }, i) => {
  const at = 6 + 16 * i;
  list.set([size, size], at);
  list.writeUInt16LE(1, at + 4);
  list.writeUInt16LE(8, at + 6);
  list.writeUInt32LE(file.length, at + 8);
  list.writeUInt32LE(start, at + 12);
  start += file.length;
});
writeFileSync(
  "app/favicon.ico",
  Buffer.concat([list, ...tabs.map(({ file }) => file)]),
);

/** Phones get the cat from the page, looking straight ahead. */
const sheet = paintSheet("light");
const [, , width, height, left, top] = ART.places["cat-head"];
const parts = [
  { name: "cat-head", x: 0, y: 0 },
  { name: "cat-eyes", x: 0, y: 0 },
  ...CENTRES.map(([x, y]) => ({ name: "cat-pupil", x, y })),
];
for (const [name, size, scale] of [
  ["apple-touch-icon", 180, 1],
  ["android-chrome-192x192", 192, 1],
  ["android-chrome-512x512", 512, 3],
] as const) {
  const colours = [...sheet.colours, PAGE];
  const pixels = new Uint8Array(size * size).fill(colours.length - 1);
  const across = (size - width * scale) / 2;
  const down = Math.round((size - height * scale) / 2);
  for (const part of parts) {
    const [sx, sy, w, h, x, y] = ART.places[part.name];
    for (let at = 0; at < w * h * scale * scale; at++) {
      const px = at % (w * scale);
      const py = Math.floor(at / (w * scale));
      const colour =
        sheet.pixels[
          (sy + Math.floor(py / scale)) * SIZE.width +
            sx +
            Math.floor(px / scale)
        ];
      if (!colour) continue;
      const toX = across + (x + part.x - left) * scale + px;
      const toY = down + (y + part.y - top) * scale + py;
      pixels[toY * size + toX] = colour;
    }
  }
  writeFileSync(`public/${name}.png`, png(size, size, pixels, colours));
}
