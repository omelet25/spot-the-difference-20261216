// Painters for scenes 1-3. `changed` holds the difference ids that are
// altered in picture B; picture A is painted with an empty set.
import {
  birdMark, catSilhouette, circle, cloud, crescentMoon, ellipse, hash01, label, lantern,
  leafyTree, polygon, rect, roundRect, skyGradient, starField, strokeLine,
  strokeRing, windowGrid,
} from "./paint-tools.js";

export function paintDuskLane(ctx, changed) {
  skyGradient(ctx, "#2c2a63", "#6b4a8f", "#e88a5a");
  starField(ctx, 11, 46, 120);
  // Moon: a crescent in A, a full disc in B.
  if (changed.has("moon-shape")) circle(ctx, 478, 56, 27, "#ffe9b0");
  else crescentMoon(ctx, 478, 56, 27, "#ffe9b0");
  circle(ctx, 70, 52, 3, "#fff3cf");
  // Distant rooftops.
  polygon(ctx, [[0, 190], [70, 140], [150, 190]], "#3a2c5e");
  polygon(ctx, [[390, 196], [470, 138], [560, 196]], "#3a2c5e");
  // Clock tower behind the lane.
  rect(ctx, 252, 92, 56, 150, "#54407e");
  polygon(ctx, [[244, 96], [280, 48], [316, 96]], "#2e2150");
  circle(ctx, 280, 104, 24, "#fff3cf");
  strokeRing(ctx, 280, 104, 24, "#7a3b12", 4);
  for (let tick = 0; tick < 12; tick += 1) {
    const angle = (tick / 12) * Math.PI * 2;
    circle(ctx, 280 + Math.cos(angle) * 18, 104 + Math.sin(angle) * 18, 1.8, "#7a3b12");
  }
  strokeLine(ctx, 280, 104, 280, 88, "#33204f", 4);
  if (changed.has("clock-hands")) strokeLine(ctx, 280, 104, 294, 112, "#33204f", 4);
  else strokeLine(ctx, 280, 104, 265, 112, "#33204f", 4);
  circle(ctx, 280, 104, 4, "#c94f4f");
  // Houses.
  rect(ctx, 18, 196, 158, 168, "#8a4a63");
  polygon(ctx, [[8, 200], [97, 148], [186, 200]], "#4a2c50");
  rect(ctx, 192, 214, 162, 150, "#a85f45");
  polygon(ctx, [[182, 218], [273, 168], [364, 218]], "#54304a");
  rect(ctx, 370, 200, 172, 164, "#6b5a9e");
  polygon(ctx, [[360, 204], [456, 152], [552, 204]], "#3d2c63");
  // Chimney and its smoke curls.
  rect(ctx, 462, 140, 24, 42, "#7a4a52");
  if (!changed.has("chimney-smoke")) {
    circle(ctx, 466, 126, 11, "rgba(255,240,220,0.85)");
    circle(ctx, 480, 110, 14, "rgba(255,240,220,0.7)");
    circle(ctx, 497, 94, 17, "rgba(255,240,220,0.5)");
  }
  if (!changed.has("roof-cat")) catSilhouette(ctx, 68, 170, 0.95, "#d98d4a");
  // Windows; one named window goes dark in B.
  windowGrid(ctx, 40, 252, 3, 2, "#ffd98a", "#3a2c5e", 21);
  roundRect(ctx, 67, 208, 22, 28, 4, changed.has("lit-window") ? "#3a2c5e" : "#ffd98a");
  rect(ctx, 77, 208, 2, 28, "rgba(40,24,60,0.55)");
  windowGrid(ctx, 214, 238, 3, 2, "#ffe9b0", "#4a2c50", 33);
  windowGrid(ctx, 392, 318, 3, 1, "#ffd98a", "#33265c", 44);
  // Wall trim, shutters and doorstep stones for texture.
  rect(ctx, 18, 196, 158, 8, "rgba(255,233,176,0.35)");
  rect(ctx, 192, 214, 162, 8, "rgba(255,233,176,0.35)");
  rect(ctx, 370, 200, 172, 8, "rgba(255,233,176,0.3)");
  for (let shutter = 0; shutter < 3; shutter += 1) {
    rect(ctx, 30 + shutter * 34, 252, 8, 28, "#5e3350");
    rect(ctx, 62 + shutter * 34, 252, 8, 28, "#5e3350");
  }
  ellipse(ctx, 140, 356, 34, 16, "#2c5c50");
  ellipse(ctx, 330, 360, 30, 14, "#2c5c50");
  ellipse(ctx, 520, 358, 32, 15, "#2c5c50");
  ellipse(ctx, 272, 370, 36, 8, "#574b7a");
  // Tea shop sign and awning on the right house.
  roundRect(ctx, 402, 222, 100, 36, 8, "#2e7d6b");
  label(ctx, changed.has("tea-sign") ? "TEB" : "TEA", 452, 241, 30, "#fff3cf");
  for (let stripe = 0; stripe < 6; stripe += 1) {
    const striped = changed.has("awning-stripes") ? stripe % 2 === 0 : stripe % 3 !== 2;
    polygon(ctx, [
      [398 + stripe * 18, 272], [416 + stripe * 18, 272],
      [422 + stripe * 18, 300], [404 + stripe * 18, 300],
    ], striped ? "#e8e3d5" : "#c94f4f");
  }
  roundRect(ctx, 412, 306, 80, 58, 5, "#ffe9b0");
  rect(ctx, 449, 306, 4, 58, "#7a3b12");
  // Centre door.
  roundRect(ctx, 248, 300, 48, 64, 20, changed.has("door-colour") ? "#2e7d6b" : "#b03a48");
  circle(ctx, 288, 334, 4, "#ffd94d");
  // Lantern string across the lane; one lantern changes colour.
  ctx.strokeStyle = "#241a3d";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(6, 96);
  ctx.quadraticCurveTo(280, 168, 554, 92);
  ctx.stroke();
  const lanternXs = [52, 128, 204, 356, 432, 508];
  lanternXs.forEach((x, index) => {
    const y = 112 + Math.sin((x / 560) * Math.PI) * 26;
    const colour = index === 1 && changed.has("lantern-colour")
      ? "#57c8e6" : ["#ffb84d", "#ff7a59", "#ffd94d"][index % 3];
    lantern(ctx, x, index === 1 ? 126 : y, 17, colour);
  });
  // Street, cobbles and flower pots.
  rect(ctx, 0, 364, 560, 56, "#3d3358");
  for (let i = 0; i < 42; i += 1) {
    ellipse(ctx, 16 + hash01(7, i) * 528, 374 + hash01(8, i) * 38, 15, 5, "rgba(255,233,176,0.16)");
  }
  const potXs = changed.has("flower-pots") ? [38, 92] : [38, 64, 92];
  potXs.forEach((x, index) => {
    polygon(ctx, [[x - 11, 362], [x + 11, 362], [x + 8, 382], [x - 8, 382]], "#b05a35");
    circle(ctx, x - 6, 352, 8, "#3f9e63");
    circle(ctx, x + 6, 350, 9, "#2e7d4f");
    circle(ctx, x, 344, 6, ["#ff7a9e", "#ffd94d", "#ff9a3d"][index % 3]);
  });
  leafyTree(ctx, 168, 372, 62, "#2c5c50");
  leafyTree(ctx, 356, 374, 56, "#2c5c50");
}

export function paintHarborMorning(ctx, changed) {
  skyGradient(ctx, "#8fd0e8", "#cdeef2", "#fdf0d0");
  // Sun with a ring of rays; B loses every second ray.
  for (let ray = 0; ray < 12; ray += 1) {
    if (changed.has("sun-rays") && ray % 2 === 1) continue;
    const angle = (ray / 12) * Math.PI * 2;
    strokeLine(ctx, 82 + Math.cos(angle) * 34, 62 + Math.sin(angle) * 34,
      82 + Math.cos(angle) * 48, 62 + Math.sin(angle) * 48, "#f2a93b", 6);
  }
  circle(ctx, 82, 62, 29, "#ffd94d");
  circle(ctx, 72, 54, 4, "#b5761a");
  circle(ctx, 92, 54, 4, "#b5761a");
  ctx.strokeStyle = "#b5761a";
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.arc(82, 66, 13, 0.25, Math.PI - 0.25);
  ctx.stroke();
  cloud(ctx, 196, 58, 1, "#ffffff");
  if (changed.has("cloud-shape")) cloud(ctx, 232, 44, 0.72, "#ffffff");
  cloud(ctx, 392, 46, 0.8, "#f4fbff");
  birdMark(ctx, 268, 92, 1, "#33506b");
  birdMark(ctx, 322, 104, 0.8, "#33506b");
  if (changed.has("extra-gull")) birdMark(ctx, 292, 72, 1.05, "#33506b");
  // Headland and lighthouse.
  polygon(ctx, [[420, 300], [560, 236], [560, 420], [430, 420]], "#7a9e6b");
  polygon(ctx, [[452, 268], [520, 268], [510, 150], [462, 150]], "#f7f3e8");
  const band = changed.has("lighthouse-band") ? "#2e7d6b" : "#d94f4f";
  polygon(ctx, [[458, 214], [514, 214], [511, 182], [461, 182]], band);
  polygon(ctx, [[455, 252], [517, 252], [515, 232], [457, 232]], band);
  rect(ctx, 460, 122, 52, 30, "#33506b");
  roundRect(ctx, 474, 84, 24, 38, 5, changed.has("lighthouse-lamp") ? "#5a6b7a" : "#ffe27a");
  polygon(ctx, [[466, 86], [486, 62], [506, 86]], "#d94f4f");
  roundRect(ctx, 476, 224, 20, 44, 9, "#5a3a22");
  // Sea and wave marks.
  rect(ctx, 0, 268, 560, 152, "#2e8fb8");
  rect(ctx, 0, 268, 560, 10, "#57c8e6");
  for (let i = 0; i < 46; i += 1) {
    const x = 14 + hash01(31, i) * 520;
    const y = 288 + hash01(32, i) * 112;
    ctx.strokeStyle = "rgba(255,255,255,0.55)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 11, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
  // Big boat with a coloured sail.
  strokeLine(ctx, 176, 176, 176, 292, "#5a3a22", 6);
  polygon(ctx, [[184, 182], [184, 282], [248, 282]],
    changed.has("sail-colour") ? "#8a5fb0" : "#f7f3e8");
  polygon(ctx, [[168, 196], [168, 282], [116, 282]], "#ffd98a");
  polygon(ctx, [[104, 292], [262, 292], [238, 326], [128, 326]], "#b05a35");
  rect(ctx, 104, 284, 158, 10, "#7a3b12");
  circle(ctx, 156, 306, 8, "#fff3cf");
  circle(ctx, 192, 306, 8, "#fff3cf");
  circle(ctx, 228, 306, 8, "#fff3cf");
  // Small boat; its pennant vanishes in B.
  strokeLine(ctx, 356, 210, 356, 306, "#5a3a22", 5);
  if (!changed.has("boat-flag")) {
    polygon(ctx, [[356, 184], [390, 196], [356, 208]], "#d94f4f");
  }
  polygon(ctx, [[362, 222], [362, 298], [410, 298]], "#e8f6ff");
  polygon(ctx, [[350, 232], [350, 298], [314, 298]], "#ffb84d");
  polygon(ctx, [[304, 306], [424, 306], [404, 334], [324, 334]], "#2e7d6b");
  // Buoy.
  polygon(ctx, [[406, 348], [442, 348], [432, 316], [416, 316]],
    changed.has("buoy-colour") ? "#ffd94d" : "#d94f4f");
  rect(ctx, 408, 330, 32, 9, "#f7f3e8");
  circle(ctx, 424, 310, 7, "#33506b");
  // Dock, crates and the fish sign.
  rect(ctx, 0, 368, 330, 52, "#8a6238");
  for (let plank = 0; plank < 8; plank += 1) rect(ctx, plank * 44, 368, 4, 52, "#6e4a26");
  rect(ctx, 52, 322, 62, 48, "#c98d4b");
  rect(ctx, 52, 322, 62, 10, "#a87434");
  label(ctx, changed.has("crate-number") ? "1" : "7", 92, 352, 34, "#5a3a12");
  rect(ctx, 122, 336, 48, 34, "#b57f3e");
  circle(ctx, 140, 330, 10, "#e88a5a");
  circle(ctx, 158, 328, 11, "#f2a93b");
  strokeLine(ctx, 262, 318, 262, 392, "#5a3a22", 7);
  roundRect(ctx, 216, 326, 92, 52, 10, "#2e6b8a");
  ellipse(ctx, 256, 352, 26, 13, "#ffd98a");
  polygon(ctx, [[278, 352], [298, 338], [298, 366]], "#ffd98a");
  if (changed.has("fish-sign")) polygon(ctx, [[238, 340], [256, 326], [262, 344]], "#d94f4f");
  circle(ctx, 240, 348, 4, "#243b52");
  // Barrels and rope coils on the dock.
  roundRect(ctx, 452, 356, 40, 52, 9, "#8a4a35");
  rect(ctx, 452, 370, 40, 6, "#5a3a22");
  rect(ctx, 452, 392, 40, 6, "#5a3a22");
  strokeRing(ctx, 522, 394, 20, "#d9b878", 7);
  strokeRing(ctx, 522, 394, 10, "#d9b878", 6);
}

export function paintGreenhouseNoon(ctx, changed) {
  skyGradient(ctx, "#bfe8d8", "#e8f7d8", "#fdf3d0");
  circle(ctx, 512, 48, 26, "#ffd94d");
  cloud(ctx, 110, 44, 0.75, "rgba(255,255,255,0.9)");
  if (!changed.has("bird-outside")) {
    ellipse(ctx, 362, 66, 17, 11, "#3f7fbf");
    circle(ctx, 378, 58, 8, "#3f7fbf");
    polygon(ctx, [[385, 58], [397, 62], [385, 66]], "#f2a93b");
    ellipse(ctx, 358, 64, 10, 6, "#2c5c8f", -0.5);
    polygon(ctx, [[346, 68], [330, 60], [334, 76]], "#2c5c8f");
  }
  // Glasshouse frame and panes.
  polygon(ctx, [[30, 130], [280, 34], [530, 130]], "rgba(190,232,240,0.45)");
  rect(ctx, 30, 130, 500, 258, "rgba(214,244,228,0.5)");
  ctx.strokeStyle = "#2e6b5e";
  ctx.lineWidth = 6;
  ctx.strokeRect(30, 130, 500, 258);
  ctx.beginPath();
  ctx.moveTo(30, 130); ctx.lineTo(280, 34); ctx.lineTo(530, 130);
  ctx.stroke();
  ctx.lineWidth = 3;
  for (let pane = 1; pane < 6; pane += 1) {
    strokeLine(ctx, 30 + pane * 83, 130, 30 + pane * 83, 388, "rgba(46,107,94,0.55)", 3);
  }
  strokeLine(ctx, 30, 218, 530, 218, "rgba(46,107,94,0.55)", 3);
  strokeLine(ctx, 30, 306, 530, 306, "rgba(46,107,94,0.55)", 3);
  // Sun stripes through the glass.
  for (let stripe = 0; stripe < 4; stripe += 1) {
    polygon(ctx, [[90 + stripe * 120, 130], [150 + stripe * 120, 130],
      [90 + stripe * 120, 388], [40 + stripe * 120, 388]], "rgba(255,233,150,0.20)");
  }
  // Hanging baskets; B grows one extra.
  const basketXs = changed.has("hanging-plant") ? [86, 146, 206] : [86, 206];
  basketXs.forEach((x) => {
    strokeLine(ctx, x, 96, x, 122, "#5a3a22", 3);
    polygon(ctx, [[x - 24, 122], [x + 24, 122], [x + 15, 146], [x - 15, 146]], "#b05a35");
    circle(ctx, x - 14, 116, 13, "#3f9e63");
    circle(ctx, x + 12, 114, 14, "#2e7d4f");
    circle(ctx, x, 104, 13, "#57b878");
    circle(ctx, x - 8, 108, 5, "#ff7a9e");
    circle(ctx, x + 14, 106, 5, "#ffd94d");
  });
  if (!changed.has("butterfly")) {
    ellipse(ctx, 424, 106, 15, 10, "#b07fe8", -0.6);
    ellipse(ctx, 452, 106, 15, 10, "#b07fe8", 0.6);
    ellipse(ctx, 426, 128, 12, 8, "#8a5fb0", 0.6);
    ellipse(ctx, 450, 128, 12, 8, "#8a5fb0", -0.6);
    ellipse(ctx, 438, 118, 5, 15, "#33204f");
    strokeLine(ctx, 438, 104, 428, 90, "#33204f", 3);
    strokeLine(ctx, 438, 104, 448, 90, "#33204f", 3);
  }
  // Bees near the middle; B adds a third.
  const beeSpots = changed.has("bee-count") ? [[276, 132], [306, 150], [292, 116]] : [[276, 132], [306, 150]];
  beeSpots.forEach(([x, y]) => {
    ellipse(ctx, x, y, 11, 8, "#ffd94d");
    rect(ctx, x - 3, y - 8, 5, 16, "#33204f");
    ellipse(ctx, x - 2, y - 11, 8, 5, "rgba(255,255,255,0.85)", -0.5);
  });
  // Thermometer on the left post; its column rises in B.
  roundRect(ctx, 46, 150, 24, 92, 12, "#f7f3e8");
  rect(ctx, 54, changed.has("thermometer") ? 168 : 196, 8, changed.has("thermometer") ? 52 : 24, "#d94f4f");
  circle(ctx, 58, 228, 13, "#d94f4f");
  for (let tick = 0; tick < 5; tick += 1) rect(ctx, 62, 158 + tick * 16, 7, 3, "#33506b");
  // Shelf with jars; one jar is missing in B.
  rect(ctx, 262, 222, 150, 10, "#8a6238");
  const jarXs = changed.has("shelf-jar") ? [282, 378] : [282, 332, 378];
  jarXs.forEach((x, index) => {
    roundRect(ctx, x - 16, 182, 32, 40, 7, ["#a8d8ea", "#f6c8d8", "#c8e6c9"][index % 3]);
    rect(ctx, x - 16, 176, 32, 9, "#7a4a35");
    circle(ctx, x, 204, 8, ["#d94f4f", "#8a5fb0", "#3f9e63"][index % 3]);
  });
  // Big potted plants along the bench.
  rect(ctx, 40, 384, 480, 14, "#8a6238");
  const plantXs = [120, 202, 292, 380];
  plantXs.forEach((x, index) => {
    polygon(ctx, [[x - 26, 338], [x + 26, 338], [x + 19, 386], [x - 19, 386]], "#b05a35");
    rect(ctx, x - 28, 330, 56, 12, "#96502e");
    for (let leaf = 0; leaf < 6; leaf += 1) {
      const angle = -Math.PI / 2 + (leaf - 2.5) * 0.42;
      ellipse(ctx, x + Math.cos(angle) * 34, 318 + Math.sin(angle) * 34, 22, 10,
        leaf % 2 ? "#2e7d4f" : "#3f9e63", angle);
    }
    if (index === 1) {
      const bloom = changed.has("flower-colour") ? "#57c8e6" : "#ff5a7a";
      circle(ctx, x, 292, 13, bloom);
      circle(ctx, x - 20, 306, 10, bloom);
      circle(ctx, x + 20, 306, 10, bloom);
      circle(ctx, x, 292, 5, "#ffd94d");
    }
  });
  // Rose pot with a name label on the right.
  polygon(ctx, [[424, 330], [480, 330], [470, 386], [434, 386]], "#8a4a63");
  circle(ctx, 452, 306, 24, "#2e7d4f");
  circle(ctx, 436, 318, 17, "#3f9e63");
  circle(ctx, 468, 318, 17, "#3f9e63");
  circle(ctx, 440, 300, 8, "#d94f6b");
  circle(ctx, 462, 296, 8, "#d94f6b");
  roundRect(ctx, 416, 288, 72, 28, 6, "#fff7e6");
  label(ctx, changed.has("rose-label") ? "ROZE" : "ROSE", 452, 303, 21, "#7a2c44");
  // Watering can, seed packet and snail on the floor.
  ellipse(ctx, 96, 356, 30, 20, changed.has("watering-can") ? "#e0a83c" : "#3f9e8f");
  polygon(ctx, [[70, 348], [38, 326], [46, 318], [76, 338]], changed.has("watering-can") ? "#e0a83c" : "#3f9e8f");
  circle(ctx, 42, 322, 9, "#33506b");
  ctx.strokeStyle = "#33506b";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(122, 348, 16, -1.2, 1.4);
  ctx.stroke();
  roundRect(ctx, 248, 336, 48, 50, 5, changed.has("seed-packet") ? "#8a5fb0" : "#57b878");
  circle(ctx, 272, 356, 12, "#ffd94d");
  label(ctx, "SEED", 272, 378, 13, "#ffffff");
  if (!changed.has("snail")) {
    ellipse(ctx, 498, 372, 24, 11, "#a8c686");
    circle(ctx, 488, 356, 17, "#d97742");
    strokeRing(ctx, 488, 356, 10, "#8a4a22", 4);
    strokeRing(ctx, 488, 356, 4, "#8a4a22", 3);
    strokeLine(ctx, 516, 364, 524, 348, "#a8c686", 5);
    circle(ctx, 525, 346, 4, "#33204f");
  }
  rect(ctx, 0, 398, 560, 22, "#7a9e6b");
}
