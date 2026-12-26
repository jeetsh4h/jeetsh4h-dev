// Draws the mouse pointers in public/pointers. Run it after changing one.
import { writeFileSync } from "node:fs";
import { png } from "./png.ts";

const INK = "#11111b";
const PALE = "#f4eef8";
const LAVENDER = "#c6a0f6";
const SHADE = "#a07cd6";

/** K is the outline, P the fill and S its one shadow. */
const POINTERS = {
  arrow: [
    { P: PALE, S: "#c9bedb" },
    `K
KK
KPK
KPPK
KPPPK
KPPPPK
KPPPPPK
KPPPPPPK
KPPPPPPSK
KPPPPSKKKK
KPSKPPK
KSK.KPPK
KK..KPPK
.....KPSK
.....KSSK
......KK`,
  ],
  hand: [
    { P: LAVENDER, S: SHADE },
    `....KK
...KPPK
...KPPK
...KPPK
...KPPKKK
...KPPKPPKKK
...KPPKPPKPPKK
.KKKPPPPPPPPKSK
KPPKPPPPPPPPPSK
KPPPPPPPPPPPPSK
.KPPPPPPPPPPPSK
..KPPPPPPPPPPSK
..KPPPPPPPPPSK
...KPPPPPPPPSK
....KSSSSSSSK
....KKKKKKKKK`,
  ],
  pat: [
    { P: LAVENDER, S: SHADE },
    `.....KK.KK
..KKKPPKPPKKK
.KPPKPPKPPKPPK
.KPPKPPKPPKPPK
.KPPKPPKPPKPPK
.KPPKPPKPPKPPKKK
.KPPPPPPPPPPPKPPK
.KPPPPPPPPPPPPPSK
.KPPPPPPPPPPPPSK
.KPPPPPPPPPPPSK
..KPPPPPPPPPSK
...KSSSSSSSSK
...KKKKKKKKKK`,
  ],
  text: [
    { P: PALE },
    `KKKKKKK
KPPKPPK
KKKPKKK
..KPK
..KPK
..KPK
..KPK
..KPK
..KPK
..KPK
KKKPKKK
KPPKPPK
KKKKKKK`,
  ],
  slide: [
    { P: LAVENDER, S: SHADE },
    `....K......K
...KK......KK
..KPK......KPK
.KPPKKKKKKKKPPK
KPPPPPPPPPPPPPPK
.KSSKKKKKKKKSSK
..KSK......KSK
...KK......KK
....K......K`,
  ],
};

for (const [name, [paint, art]] of Object.entries(POINTERS))
  for (const [scale, suffix] of [
    [2, ""],
    [4, "@2x"],
  ]) {
    const rows = art.split("\n");
    const size = 17 * scale;
    const pixels = new Uint8Array(size * size);
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const letter = rows[Math.floor(y / scale)]?.[Math.floor(x / scale)];
        pixels[y * size + x] = Math.max(0, ".KPS".indexOf(letter));
      }
    writeFileSync(
      `public/pointers/${name}${suffix}.png`,
      png(size, size, pixels, ["#000000", INK, paint.P, paint.S ?? INK]),
    );
  }
