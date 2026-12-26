/* Me, drawn as text: one letter is one pixel, and the letters are colours. */
import type { Paths } from "./cast.ts";

const COLOURS: Record<string, string> = {
  a: "#100d19",
  b: "#191424",
  c: "#3d3459",
  d: "#dba57b",
  e: "#c18460",
  f: "#c4906a",
  g: "#f2a0bd",
  h: "#dd85a6",
  i: "#e6d7b9",
  j: "#cbb795",
  k: "#363f6e",
  l: "#2a3159",
  m: "#444a70",
  n: "#363b5c",
  o: "#7fc4b8",
  p: "#5ea59e",
  q: "#fbf6ee",
  r: "#222a5c",
  s: "#4a2a20",
  t: "#a4574f",
  u: "curls",
};

const read = (art: string, top = 0): Paths => {
  const paths = new Map<string, string>();
  const rows = art.split("\n");
  /** Hair with nothing over it or next to it catches the light. */
  const edged = rows.map((row, y) =>
    y + top > 26 ?
      row
    : row.replace(/[abc]/g, (hair, x: number) =>
        (
          [rows[y - 1]?.[x], row[x - 1], row[x + 1]].every(
            (next) => next && next !== ".",
          )
        ) ?
          hair
        : "u",
      ),
  );
  edged.forEach((row, y) => {
    for (const { 0: run, index: x } of row.matchAll(/([a-zA-Z])\1*/g)) {
      const colour = COLOURS[run[0]];
      paths.set(
        colour,
        `${paths.get(colour) ?? ""}M${x} ${y + top}h${run.length}v1h-${run.length}z`,
      );
    }
  });
  return [...paths] as Paths;
};

const HAPPY = `.................bbbbb
............b...bbbbbbb..bbb
.........bcccccbbbbbbbbbcccccb
........bccccbbbbbbbcbbbcccbbbb
........cccbbbbbbbccccbbcbbbbbb..ccb
........ccbbbbbbbcccbbbbbbbbbbbbb...b
....ccbbcbbbbbbbbccbbbbbbbbbbbbcbb..b
...b..bbbbbbbbbbbbbbbbbbbbbbbbbcbbb
...bbccbcbbbbbbbccbbbbbbbbbbbbbbbbbb
...bcccbbbbbbbbcbbbbbbabbbbbbbbbbbbb
...bbbbbbbbbbbbbbbbabaabbbbbbbbabbbb
...cbbbbbbbbbaabbbaaaaddbbbbbaabbbba
...bbbbbbbbadddddadaaaaaabbbccccbaaa
....bbbbbaaaaaadddddddaaaaacccbbbaabb
....bbbbaaaaddddddddddddeebcbbbbbbbbb
....bbbbbbddddddddrrrrrrrrbbbbbbbbbbb
....bbbbaarrrrrrddrdddddddbbbbbbbabba
.....bbaaddddddrrrrddssdddrbbbbaabaaa
.....bbrddssdddrrrrddssdddrbbbaabaaa
.....bbrddssdddrddrddssdddrddaaaaaa
......brddssdddrddrdddddddreedbbbbb
.......rdddddddeedrrrrrrrrreedbbbbb
.......rrrrrerrrdddddedeffeedbbbbba
...........ddqqqqqqqqddeffbbbbbbaaa
...........ffdqqqqqqdddeff.bbbbaaa
............fffeeeeffffff...baaaa
.............dffffffffff
..............dffffffffe
.................deeeeee
.................dddeeee
...............kkkkddddkkkkkoo
.............kkkkkheeeehhlkkook
............kkkkkgggggggglkkooll
...........iikkkkgggggggglkkoolloooo
..........iiiikkkgggggggglkkoollooooo
.........iiiiiikkgggggggglllooiiiiooo
.........iiiiiijkgggggggglliioiiiiioo
........iiiiiiijkgggggggglliioiiiiioo
........iiiiiijjkgggggggglliioiiiiioo
........iiiiiijikgggggggglliioiiiiioo
........iiiiiiikkgggggggglliioiiiiioo
.........iiiiiiiikkdddggglliioiiiiioo
..........iiiiiiikkddddgglliioiiiiioo
............jjjjjkkeeeggglliioikkkkko
..............mmmmmmmgggglliiiioddddo
.............mmmmmmmmmmmmmmmmmmodeee`;

const BLINKING = `.....bbadddddddrrrrdddddddrbbbbaabaaa
.....bbrdddddddrrrrdddddddrbbbaabaaa
.....bbrdddddddrddrdaaaaadrddaaaaaa
......brdaaaaadrddrdddddddreedbbbbb`;

const LEGS = `.............mmmmmmmmnmmmmmmmmmm
.............mmmmmmmmnmmmmmmmmnm
.............mmmmmmmmn.mmmmmmnn
............mmmmmnnnn...mmmmmn
...........mmmmmnn......mmmmmn
....qqqq..mmmmmnn.......mmmmmn
...qqqqqqqqqqmnn........mmmmmn
...qqqqqqqqqq...........mmmmmn
....qqqqqqqqqq..........mmmmmn
.....qqqqqqqqq..........mmmmmn
......................qqqqqqqq
.....................qqqqqqqqq
.....................qqqqqqqqq


`;

/** On top of the cat, 46 by 62. The seat is at row 46. */
export const ME = {
  happy: read(HAPPY),
  blinking: read(BLINKING, 17),
  legs: read(LEGS, 46),
};
