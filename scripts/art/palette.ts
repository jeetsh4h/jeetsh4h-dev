/* The colours of the drawings, from the theme in app/globals.css. */
type Theme = {
  background: string;
  primary: string;
  accent: string;
  note: string;
  bulb: string;
  lit: string;
  eyes: string;
  snow: string;
  pink: string;
  teal: string;
  peach: string;
  blue: string;
  white: string;
  red: string;
  /** The edge of black hair, so it stays off a dark page. */
  curls: string;
};

export const THEMES = {
  dark: {
    background: "#24273a",
    primary: "#c6a0f6",
    accent: "#8aadf4",
    note: "#f5bde6",
    bulb: "#eed49f",
    lit: "#eed49f",
    eyes: "#ffe08f",
    snow: "#cad3f5",
    pink: "#f5bde6",
    teal: "#8bd5ca",
    peach: "#f5a97f",
    blue: "#8aadf4",
    white: "#f4eef8",
    red: "#ed8796",
    curls: "#4c4274",
  },
  light: {
    background: "#eff1f5",
    primary: "#8839ef",
    accent: "#1e66f5",
    note: "#a72c84",
    bulb: "#df8e1d",
    lit: "#ffd970",
    eyes: "#ffd970",
    // White snow would vanish on a white page.
    snow: "#7ba3f0",
    pink: "#ea76cb",
    teal: "#3fae9f",
    peach: "#f08a4b",
    blue: "#5b8def",
    white: "#d3d8e6",
    red: "#d20f39",
    curls: "#191424",
  },
} satisfies Record<string, Theme>;

const channels = (hex: string) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (over: string, percent: number, under: string) => {
  const below = channels(under);
  return `#${channels(over)
    .map((c, i) => Math.round((c * percent + below[i] * (100 - percent)) / 100))
    .map((c) => c.toString(16).padStart(2, "0"))
    .join("")}`;
};

/** Null is for what only shows after dark. */
export function paletteOf(
  name: keyof typeof THEMES,
): Record<string, string | null> {
  const theme: Theme = THEMES[name];
  const { background, primary, accent, bulb, snow, eyes } = theme;
  const atNight = (colour: string) => (name === "dark" ? colour : null);
  const rope = mix(primary, 48, background);
  return {
    ...theme,
    // Far to near, fading into the page with distance.
    far: mix(primary, 16, background),
    mid: mix(primary, 30, background),
    rope,
    // Darker than the face, or they look bald.
    hair: name === "light" ? "#5a1fb0" : rope,
    shade: mix(primary, 68, background),
    main: primary,
    lamp: theme.lit,

    // Only in the header.
    "bridge-lamp": bulb,
    "bridge-glow": mix(bulb, 45, background),
    "bridge-water": mix(accent, 28, background),
    "bridge-frost": mix(snow, 45, background),
    "bridge-wet": mix(accent, 70, primary),
    "bridge-ink": "#11111b",
    "bridge-sign": "#f9c22e",
    "bridge-y": "#f9c22e",
    "bridge-k": "#11111b",
    "bridge-w": "#cad3f5",
    "bridge-l": "#fff3c4",
    "bridge-r": "#ed8796",

    // The train stands back so you can see who gets on.
    "train-main": mix(primary, 46, background),
    "train-rope": mix(primary, 38, background),
    "train-shade": mix(primary, 26, background),
    "train-mid": mix(primary, 18, background),

    // The cat's eyes, and the light they throw around them.
    "eyes-lamp": eyes,
    "eyes-shade": mix(primary, 68, background),
    "eyes-near": atNight(mix(eyes, 42, rope)),
    "eyes-around": atNight(mix(eyes, 18, rope)),
    // Half of the kaali-peeli is as dark as the page.
    "cab-edge": atNight(mix(rope, 62, background)),
    "night-lamp": atNight(bulb),
    "night-glow": atNight(mix(bulb, 45, background)),

    "pupil-far": mix(primary, 28, "#11111b"),
    "note-lamp": theme.note,
  };
}
