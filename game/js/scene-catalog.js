// The six Lantern Lane scenes. Each difference is [id, x, y, radius, kind]
// in the shared 560x420 picture space; painters read the same ids.
export const PICTURE_WIDTH = 560;
export const PICTURE_HEIGHT = 420;

function scene(name, subtitle, seconds, differences) {
  return {
    name,
    subtitle,
    seconds,
    differences: differences.map(([id, x, y, radius, kind]) => ({ id, x, y, radius, kind })),
  };
}

export const SCENES = [
  scene("Dusk Lane", "Warm windows, first lanterns", 150, [
    ["moon-shape", 478, 56, 30, "shape"],
    ["lantern-colour", 128, 126, 22, "colour"],
    ["clock-hands", 280, 104, 26, "position"],
    ["roof-cat", 72, 164, 26, "missing"],
    ["chimney-smoke", 474, 116, 24, "missing"],
    ["lit-window", 78, 222, 24, "missing"],
    ["tea-sign", 452, 240, 30, "letter"],
    ["awning-stripes", 452, 288, 32, "pattern"],
    ["door-colour", 272, 332, 28, "colour"],
    ["flower-pots", 64, 358, 26, "count"],
  ]),
  scene("Harbor Morning", "Boats waking under a pale sun", 145, [
    ["sun-rays", 82, 62, 32, "count"],
    ["extra-gull", 292, 74, 26, "count"],
    ["lighthouse-band", 486, 168, 28, "colour"],
    ["lighthouse-lamp", 486, 96, 24, "missing"],
    ["sail-colour", 176, 238, 34, "colour"],
    ["boat-flag", 356, 196, 24, "missing"],
    ["cloud-shape", 196, 58, 30, "shape"],
    ["buoy-colour", 424, 330, 24, "colour"],
    ["crate-number", 92, 356, 26, "number"],
    ["fish-sign", 262, 352, 30, "shape"],
  ]),
  scene("Greenhouse Noon", "Glass, leaves and quiet bees", 140, [
    ["bird-outside", 362, 66, 24, "missing"],
    ["hanging-plant", 146, 118, 26, "count"],
    ["butterfly", 438, 118, 24, "missing"],
    ["thermometer", 58, 196, 24, "position"],
    ["shelf-jar", 332, 196, 24, "missing"],
    ["flower-colour", 202, 298, 26, "colour"],
    ["rose-label", 452, 302, 28, "letter"],
    ["watering-can", 96, 350, 28, "colour"],
    ["seed-packet", 272, 360, 24, "colour"],
    ["snail", 498, 366, 22, "missing"],
    ["bee-count", 300, 140, 24, "count"],
  ]),
];

SCENES.push(
  scene("Night Market", "Steam, bunting and bright stalls", 130, [
    ["market-moon", 72, 54, 26, "shape"],
    ["bunting-flag", 226, 112, 24, "colour"],
    ["string-bulb", 418, 104, 22, "missing"],
    ["price-board", 118, 210, 28, "number"],
    ["stall-umbrella", 452, 196, 32, "pattern"],
    ["fruit-pile", 130, 310, 30, "colour"],
    ["jar-count", 322, 300, 26, "count"],
    ["menu-letter", 452, 300, 28, "letter"],
    ["market-cat", 84, 356, 24, "missing"],
    ["lantern-tassel", 292, 168, 22, "missing"],
    ["drum-stripe", 500, 362, 24, "pattern"],
    ["steam-swirl", 356, 330, 24, "missing"],
  ]),
  scene("Alpine Station", "One train, thin cold air", 120, [
    ["peak-flag", 452, 74, 24, "missing"],
    ["station-clock", 104, 150, 26, "position"],
    ["signal-lamp", 498, 210, 24, "colour"],
    ["pine-tree", 58, 262, 28, "missing"],
    ["train-window", 396, 263, 26, "missing"],
    ["number-plate", 420, 300, 26, "number"],
    ["station-sign", 214, 176, 34, "letter"],
    ["snowman-scarf", 96, 348, 26, "colour"],
    ["luggage-colour", 486, 356, 26, "colour"],
    ["icicle-count", 330, 196, 24, "count"],
    ["platform-lamp", 168, 286, 24, "missing"],
    ["robin", 386, 128, 22, "missing"],
  ]),
  scene("Orrery Observatory", "Brass planets and candlelight", 115, [
    ["window-moon", 486, 66, 26, "shape"],
    ["planet-ring", 196, 118, 30, "missing"],
    ["chart-star", 84, 120, 24, "missing"],
    ["telescope-tube", 418, 230, 34, "colour"],
    ["owl-eyes", 92, 214, 24, "shape"],
    ["book-spine", 317, 251, 24, "colour"],
    ["globe-land", 330, 322, 30, "shape"],
    ["candle-count", 452, 330, 26, "count"],
    ["pendulum", 150, 362, 26, "position"],
    ["potion-jar", 512, 238, 22, "colour"],
    ["curtain-tie", 452, 150, 24, "missing"],
    ["astrolabe-arm", 286, 96, 26, "position"],
    ["rug-diamond", 250, 382, 28, "pattern"],
  ]),
);

export function totalDifferences() {
  return SCENES.reduce((sum, entry) => sum + entry.differences.length, 0);
}
