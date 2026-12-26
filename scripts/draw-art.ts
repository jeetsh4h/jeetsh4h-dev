// Paints the sheet every drawing on the site is cut from, once per theme.
// Run `pnpm art` after changing anything in scripts/art.
import { writeFileSync } from "node:fs";
import { ART, SIZE, paintSheet } from "./art/sheet.ts";
import { png } from "./png.ts";

for (const theme of ["dark", "light"] as const) {
  const { pixels, colours } = paintSheet(theme);
  const file = png(SIZE.width, SIZE.height, pixels, colours);
  writeFileSync(`app/art/${theme}.png`, file);
  console.log(`${theme}: ${file.length} bytes, ${colours.length} colours`);
}
writeFileSync("app/art/art.json", JSON.stringify(ART));
console.log(`${SIZE.width} by ${SIZE.height}`);
