import { readFileSync } from "node:fs";
import { inflateSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { ART, SIZE, paintSheet } from "../sheet";
import { png } from "@/scripts/png";

/** The colours and pixels, which stay the same whatever compressed them. */
function contents(file: Buffer) {
  const chunks: Record<string, Buffer> = {};
  for (let at = 8; at < file.length; ) {
    const length = file.readUInt32BE(at);
    chunks[file.toString("latin1", at + 4, at + 8)] = file.subarray(
      at + 8,
      at + 8 + length,
    );
    at += length + 12;
  }
  return {
    colours: chunks.PLTE.toString("hex"),
    pixels: inflateSync(chunks.IDAT).toString("base64"),
  };
}

describe("the sheet of drawings", () => {
  it.each(["dark", "light"] as const)("is up to date in %s", (theme) => {
    const { pixels, colours } = paintSheet(theme);
    const fresh = contents(png(SIZE.width, SIZE.height, pixels, colours));
    const saved = contents(readFileSync(`app/art/${theme}.png`));
    // Not toEqual, which would print the whole picture.
    expect(saved.colours === fresh.colours, "run `pnpm art`").toBe(true);
    expect(saved.pixels === fresh.pixels, "run `pnpm art`").toBe(true);
  });

  it("knows where everything is", () => {
    expect(JSON.parse(readFileSync("app/art/art.json", "utf8"))).toEqual(ART);
  });
});
