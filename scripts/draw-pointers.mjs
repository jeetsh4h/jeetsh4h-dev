// Draws the mouse pointers in public/pointers. Run it after changing one.
import { writeFileSync } from "node:fs";
import { crc32, deflateSync } from "node:zlib";

const INK = [17, 17, 27];
const PALE = [244, 238, 248];
const LAVENDER = [198, 160, 246];
const SHADE = [160, 124, 214];

/** K is the outline, P the fill and S its one shadow. */
const POINTERS = {
  arrow: [
    { P: PALE, S: [201, 190, 219] },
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

const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data]);
  const out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length);
  body.copy(out, 4);
  out.writeUInt32BE(crc32(body), body.length + 4);
  return out;
};

for (const [name, [paint, art]] of Object.entries(POINTERS))
  for (const [scale, suffix] of [
    [2, ""],
    [4, "@2x"],
  ]) {
    const rows = art.split("\n");
    const size = 17 * scale;
    const pixels = Buffer.alloc(size * (size * 4 + 1));
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const letter = rows[Math.floor(y / scale)]?.[Math.floor(x / scale)];
        if (!letter || letter === ".") continue;
        const color = letter === "K" ? INK : paint[letter];
        pixels.set([...color, 255], y * (size * 4 + 1) + 1 + x * 4);
      }
    const header = Buffer.alloc(13);
    header.writeUInt32BE(size);
    header.writeUInt32BE(size, 4);
    header.set([8, 6], 8);
    writeFileSync(
      `public/pointers/${name}${suffix}.png`,
      Buffer.concat([
        Buffer.from("\x89PNG\r\n\x1a\n", "latin1"),
        chunk("IHDR", header),
        chunk("IDAT", deflateSync(pixels, { level: 9 })),
        chunk("IEND", Buffer.alloc(0)),
      ]),
    );
  }
