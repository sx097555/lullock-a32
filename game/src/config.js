// Candle Wheel — six flames finding their wicks: the one place this entry's look, feel and pace are set.
// Change a number here and the whole session — ring, dimming, breathing — follows.
export const TITLE = "Candle Wheel \u2014 six flames finding their wicks";
export const HINT = "Turn the wheel gently \u2014 guide each flame home to its wick.";
export const SHAPE = "flame";
export const LAYOUT = "ring";
export const PIECE_COUNT = 6;
export const CENTER = "candle";
export const PALETTE = {
  bgTop: "#241812", bgBottom: "#120c09",
  accent: "#ff9a4d", glow: "#ffc46b",
  piece: "#ff8c42", slot: "#7a4a28", text: "#f7e3c2",
};
export const BREATHE = { inhale: 4, exhale: 4, cycles: 3 };
/** How far a piece may sit from its slot (radians) and still count as settled. */
export const SETTLE_TOLERANCE = 0.09;
/** The ring's gentle turning speed, radians per second, under the autopilot and keys. */
export const TURN_SPEED = 0.22;
/** Fixed-step seconds the world advances per step; the loop and the shots share it. */
export const STEP = 1 / 60;
export const WIDTH = 1280;
export const HEIGHT = 480;
