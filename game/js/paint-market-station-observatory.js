// Painters for scenes 4-6, same contract as the first three:
// `changed` names the differences altered in picture B.
import {
  bookRow, catSilhouette, circle, crescentMoon, ellipse, hash01, label, lantern, pineTree,
  polygon, rect, roundRect, skyGradient, starField, strokeLine, strokeRing,
} from "./paint-tools.js";

export function paintNightMarket(ctx, changed) {
  skyGradient(ctx, "#241a4d", "#4a2c6b", "#8a4a63");
  starField(ctx, 41, 54, 130);
  if (changed.has("market-moon")) circle(ctx, 72, 54, 24, "#ffe9b0");
  else crescentMoon(ctx, 72, 54, 24, "#ffe9b0");
  // Rooftop silhouettes.
  polygon(ctx, [[0, 170], [90, 112], [190, 170]], "#2c2058");
  polygon(ctx, [[360, 166], [460, 104], [560, 166]], "#2c2058");
  // Bunting rows; one flag changes colour.
  for (let row = 0; row < 2; row += 1) {
    const baseY = 74 + row * 44;
    ctx.strokeStyle = "#1d143d";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, baseY);
    ctx.quadraticCurveTo(280, baseY + 52, 560, baseY - 6);
    ctx.stroke();
    for (let flag = 0; flag < 11; flag += 1) {
      const x = 26 + flag * 50;
      const y = baseY + Math.sin((x / 560) * Math.PI) * 30;
      let colour = ["#ff7a59", "#ffd94d", "#57c8a8", "#ff7a9e"][flag % 4];
      if (row === 0 && flag === 4 && changed.has("bunting-flag")) colour = "#57c8e6";
      polygon(ctx, [[x - 15, y], [x + 15, y], [x, y + 30]], colour);
    }
  }
  // String bulbs; one bulb is out in B.
  ctx.strokeStyle = "#1d143d";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(300, 84);
  ctx.quadraticCurveTo(440, 132, 556, 78);
  ctx.stroke();
  [330, 374, 418, 462, 506].forEach((x, index) => {
    const y = 100 + Math.sin(((x - 300) / 256) * Math.PI) * 16;
    const lit = !(index === 2 && changed.has("string-bulb"));
    circle(ctx, x, index === 2 ? 104 : y, 10, lit ? "#ffe27a" : "#4a4468");
    if (lit) circle(ctx, x, index === 2 ? 104 : y, 16, "rgba(255,226,122,0.25)");
  });
  // Left stall with a price board.
  rect(ctx, 34, 236, 176, 128, "#7a3b4a");
  polygon(ctx, [[22, 240], [122, 188], [222, 240]], "#c94f4f");
  for (let stripe = 0; stripe < 5; stripe += 1) {
    polygon(ctx, [[42 + stripe * 36, 228 - Math.abs(stripe - 2) * 6],
      [66 + stripe * 36, 228 - Math.abs(stripe - 2) * 6],
      [122, 196]], stripe % 2 ? "#e8e3d5" : "#c94f4f");
  }
  roundRect(ctx, 78, 184, 80, 52, 8, "#fff7e6");
  label(ctx, changed.has("price-board") ? "9¢" : "5¢", 118, 211, 38, "#b03a48");
  rect(ctx, 34, 330, 176, 14, "#5a2c38");
  // Fruit piles on the left counter; one pile changes colour.
  const pileSpots = [[76, 322], [130, 322], [184, 322]];
  pileSpots.forEach(([x, y], pile) => {
    let colour = ["#ff9a3d", "#d94f6b", "#a8c686"][pile];
    if (pile === 1 && changed.has("fruit-pile")) colour = "#57c8e6";
    for (let fruit = 0; fruit < 6; fruit += 1) {
      circle(ctx, x - 22 + (fruit % 3) * 22, y - Math.floor(fruit / 3) * 18, 12, colour);
    }
    circle(ctx, x, y - 34, 12, colour);
  });
  if (!changed.has("market-cat")) catSilhouette(ctx, 84, 362, 0.9, "#1d143d");
  // Centre stall: jars, hanging lantern with a tassel, steam pot.
  rect(ctx, 232, 252, 176, 112, "#2e5c6b");
  polygon(ctx, [[220, 256], [320, 204], [420, 256]], "#2e7d6b");
  rect(ctx, 232, 330, 176, 14, "#1d4049");
  const jarXs = changed.has("jar-count") ? [268, 376] : [268, 322, 376];
  jarXs.forEach((x, index) => {
    roundRect(ctx, x - 19, 278, 38, 52, 9, ["#f6c8d8", "#ffe9b0", "#a8d8ea"][index % 3]);
    rect(ctx, x - 19, 270, 38, 11, "#7a4a35");
    circle(ctx, x, 306, 11, ["#d94f6b", "#f2a93b", "#3f7fbf"][index % 3]);
  });
  lantern(ctx, 292, 150, 20, "#ff7a59");
  if (!changed.has("lantern-tassel")) {
    strokeLine(ctx, 292, 176, 292, 196, "#ffd94d", 5);
    polygon(ctx, [[282, 196], [302, 196], [292, 220]], "#ffd94d");
  }
  ellipse(ctx, 356, 356, 34, 16, "#4a4468");
  rect(ctx, 326, 330, 60, 28, "#6b6390");
  if (!changed.has("steam-swirl")) {
    ctx.strokeStyle = "rgba(255,247,230,0.9)";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(342, 328);
    ctx.quadraticCurveTo(334, 314, 346, 304);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(368, 328);
    ctx.quadraticCurveTo(376, 316, 366, 306);
    ctx.stroke();
  }
  // Right stall: patterned umbrella and a menu board.
  rect(ctx, 428, 256, 118, 108, "#6b4a2c");
  strokeLine(ctx, 452, 196, 452, 330, "#3d2c1a", 6);
  for (let wedge = 0; wedge < 6; wedge += 1) {
    const start = Math.PI + (wedge / 6) * Math.PI;
    ctx.fillStyle = changed.has("stall-umbrella")
      ? (wedge % 2 ? "#57c8a8" : "#e8e3d5")
      : (wedge % 2 ? "#ff7a9e" : "#e8e3d5");
    ctx.beginPath();
    ctx.moveTo(452, 196);
    ctx.arc(452, 196, 66, start, start + Math.PI / 6);
    ctx.closePath();
    ctx.fill();
  }
  roundRect(ctx, 412, 272, 80, 56, 8, "#33204f");
  label(ctx, changed.has("menu-letter") ? "SOUP!" : "SOUP", 452, 292, 24, "#ffd98a");
  label(ctx, "· · ·", 452, 314, 20, "#cfc6ff");
  // Drum at the far right; its stripe pattern flips.
  ellipse(ctx, 500, 338, 30, 12, "#e8dcc0");
  rect(ctx, 470, 338, 60, 44, "#b03a48");
  ellipse(ctx, 500, 382, 30, 10, "#8a2c38");
  for (let zig = 0; zig < 4; zig += 1) {
    const flip = changed.has("drum-stripe");
    polygon(ctx, [[474 + zig * 15, flip ? 374 : 348], [489 + zig * 15, flip ? 374 : 348],
      [481 + zig * 15, flip ? 350 : 372]], "#ffd94d");
  }
  // Ground and scattered paper scraps.
  rect(ctx, 0, 384, 560, 36, "#2c2058");
  for (let i = 0; i < 26; i += 1) {
    ellipse(ctx, 14 + hash01(61, i) * 532, 392 + hash01(62, i) * 22, 12, 4, "rgba(255,217,138,0.18)");
  }
}

export function paintAlpineStation(ctx, changed) {
  skyGradient(ctx, "#a8d4f0", "#dceef8", "#ffffff");
  circle(ctx, 72, 56, 25, "#ffd94d");
  // Snow peaks; a flag flies from the right summit in A only.
  polygon(ctx, [[-20, 250], [150, 70], [320, 250]], "#7a94b8");
  polygon(ctx, [[104, 118], [150, 70], [196, 118], [168, 104], [150, 122], [130, 104]], "#ffffff");
  polygon(ctx, [[250, 250], [430, 84], [580, 250]], "#8aa6c4");
  polygon(ctx, [[386, 128], [430, 84], [474, 128], [448, 114], [430, 132], [410, 114]], "#ffffff");
  if (!changed.has("peak-flag")) {
    strokeLine(ctx, 452, 92, 452, 58, "#5a3a22", 4);
    polygon(ctx, [[452, 58], [484, 66], [452, 76]], "#d94f4f");
  }
  if (!changed.has("robin")) {
    polygon(ctx, [[374, 134], [356, 146], [362, 152], [380, 142]], "#4a5a6b");
    ellipse(ctx, 388, 130, 14, 12, "#6b7a8a", -0.4);
    circle(ctx, 400, 118, 9, "#6b7a8a");
    circle(ctx, 397, 124, 7.5, "#e86a4a");
    circle(ctx, 403, 116, 2.2, "#243b52");
    polygon(ctx, [[408, 118], [420, 122], [408, 126]], "#f2a93b");
    ellipse(ctx, 384, 128, 9, 6, "#4a5a6b", -0.6);
  }
  // Station building with clock and sign.
  rect(ctx, 36, 196, 216, 140, "#a85f45");
  polygon(ctx, [[24, 200], [144, 140], [264, 200]], "#5a3a4a");
  rect(ctx, 36, 196, 216, 16, "#8a4a35");
  circle(ctx, 104, 150, 25, "#fff7e6");
  strokeRing(ctx, 104, 150, 25, "#5a3a22", 5);
  strokeLine(ctx, 104, 150, 104, 134, "#33204f", 4);
  if (changed.has("station-clock")) strokeLine(ctx, 104, 150, 118, 158, "#33204f", 4);
  else strokeLine(ctx, 104, 150, 90, 158, "#33204f", 4);
  roundRect(ctx, 148, 156, 132, 40, 8, "#2e5c6b");
  label(ctx, changed.has("station-sign") ? "ALPINA" : "ALPINE", 214, 177, 27, "#fff3cf");
  // Icicles under the eaves; B grows two more.
  const icicles = changed.has("icicle-count") ? 7 : 5;
  for (let i = 0; i < icicles; i += 1) {
    const x = 292 + i * 19;
    polygon(ctx, [[x, 186], [x + 10, 186], [x + 5, 186 + 22 + (i % 3) * 8]], "#dff2ff");
  }
  rect(ctx, 280, 172, 150, 14, "#5a3a4a");
  strokeLine(ctx, 296, 186, 296, 330, "#5a3a4a", 7);
  strokeLine(ctx, 416, 186, 416, 330, "#5a3a4a", 7);
  // Windows and door.
  roundRect(ctx, 56, 232, 40, 52, 6, "#ffe9b0");
  roundRect(ctx, 120, 232, 40, 52, 6, "#ffe9b0");
  rect(ctx, 74, 232, 4, 52, "#7a4a35");
  rect(ctx, 138, 232, 4, 52, "#7a4a35");
  roundRect(ctx, 192, 252, 44, 84, 18, "#2e6b5e");
  circle(ctx, 228, 296, 4, "#ffd94d");
  if (!changed.has("platform-lamp")) {
    strokeLine(ctx, 168, 336, 168, 272, "#33506b", 6);
    lantern(ctx, 168, 262, 17, "#ffe27a");
  }
  // Pines; one whole tree is missing in B.
  if (!changed.has("pine-tree")) pineTree(ctx, 58, 336, 96, "#1e5c46");
  pineTree(ctx, 540, 330, 110, "#256b52");
  pineTree(ctx, 282, 322, 74, "#1e5c46");
  // Train on the right.
  rect(ctx, 300, 330, 260, 12, "#4a4468");
  for (let tie = 0; tie < 10; tie += 1) rect(ctx, 306 + tie * 26, 330, 8, 18, "#5a3a22");
  roundRect(ctx, 318, 232, 196, 86, 14, "#2e6b8a");
  rect(ctx, 318, 286, 196, 12, "#ffd94d");
  for (let win = 0; win < 4; win += 1) {
    const dark = win === 1 && changed.has("train-window");
    roundRect(ctx, 336 + win * 44, 246, 32, 34, 6, dark ? "#243b52" : "#ffe9b0");
  }
  roundRect(ctx, 492, 252, 52, 66, 10, "#b03a48");
  circle(ctx, 518, 276, 13, "#ffe9b0");
  circle(ctx, 352, 326, 17, "#2c2c3d");
  circle(ctx, 448, 326, 17, "#2c2c3d");
  circle(ctx, 518, 326, 15, "#2c2c3d");
  circle(ctx, 352, 326, 7, "#8a94a8");
  circle(ctx, 448, 326, 7, "#8a94a8");
  roundRect(ctx, 392, 282, 56, 36, 6, "#fff7e6");
  label(ctx, changed.has("number-plate") ? "17" : "12", 420, 301, 28, "#243b52");
  // Signal post; its lamp swaps colour.
  strokeLine(ctx, 498, 318, 498, 196, "#33506b", 7);
  roundRect(ctx, 482, 182, 32, 56, 9, "#2c2c3d");
  circle(ctx, 498, 198, 10, changed.has("signal-lamp") ? "#57d97a" : "#ff5a5a");
  circle(ctx, 498, 224, 10, changed.has("signal-lamp") ? "#4a4468" : "#57d97a");
  // Snowy platform, snowman and luggage.
  rect(ctx, 0, 342, 560, 78, "#f4f9ff");
  ellipse(ctx, 140, 392, 120, 16, "#dceef8");
  ellipse(ctx, 440, 404, 140, 15, "#dceef8");
  circle(ctx, 96, 372, 26, "#ffffff");
  circle(ctx, 96, 334, 19, "#ffffff");
  circle(ctx, 90, 330, 3, "#2c2c3d");
  circle(ctx, 102, 330, 3, "#2c2c3d");
  polygon(ctx, [[96, 336], [116, 340], [96, 344]], "#f28c3b");
  rect(ctx, 78, 348, 36, 11, changed.has("snowman-scarf") ? "#57c8a8" : "#d94f4f");
  rect(ctx, 104, 356, 11, 30, changed.has("snowman-scarf") ? "#57c8a8" : "#d94f4f");
  strokeLine(ctx, 74, 366, 46, 348, "#5a3a22", 5);
  strokeLine(ctx, 118, 366, 146, 350, "#5a3a22", 5);
  roundRect(ctx, 458, 340, 56, 40, 8, changed.has("luggage-colour") ? "#8a5fb0" : "#b05a35");
  rect(ctx, 458, 356, 56, 7, "#5a3a22");
  ctx.strokeStyle = "#5a3a22";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(486, 340, 14, Math.PI, 0);
  ctx.stroke();
  // Falling snow, identical in both pictures.
  for (let i = 0; i < 40; i += 1) {
    circle(ctx, 10 + hash01(71, i) * 540, 12 + hash01(72, i) * 300, 2.6, "rgba(255,255,255,0.9)");
  }
}

export function paintOrreryObservatory(ctx, changed) {
  skyGradient(ctx, "#2c2145", "#43315e", "#5e4066");
  // Arched window with the moon; curtains tied back in A only.
  roundRect(ctx, 428, 26, 112, 150, 52, "#1d2c5e");
  starField(ctx, 91, 22, 90, "#cfc6ff");
  if (changed.has("window-moon")) circle(ctx, 486, 66, 22, "#ffe9b0");
  else crescentMoon(ctx, 486, 66, 22, "#ffe9b0");
  ctx.strokeStyle = "#8a6238";
  ctx.lineWidth = 7;
  ctx.strokeRect(428, 26, 112, 150);
  strokeLine(ctx, 484, 26, 484, 176, "#8a6238", 5);
  polygon(ctx, [[428, 26], [462, 26], [446, 176], [428, 176]], "#7a2c4a");
  polygon(ctx, [[540, 26], [506, 26], [522, 176], [540, 176]], "#7a2c4a");
  if (!changed.has("curtain-tie")) {
    circle(ctx, 452, 150, 10, "#ffd94d");
    circle(ctx, 516, 150, 10, "#ffd94d");
    strokeLine(ctx, 442, 150, 462, 150, "#ffd94d", 6);
    strokeLine(ctx, 506, 150, 526, 150, "#ffd94d", 6);
  }
  // Star chart on the left wall; one charted star vanishes in B.
  roundRect(ctx, 30, 60, 118, 118, 8, "#f2e6c8");
  ctx.strokeStyle = "#8a6238";
  ctx.lineWidth = 5;
  ctx.strokeRect(30, 60, 118, 118);
  const chartStars = [[52, 92], [84, 120], [112, 88], [128, 132], [64, 150], [104, 158]];
  chartStars.forEach(([x, y], index) => {
    if (index === 1 && changed.has("chart-star")) return;
    circle(ctx, x, y, 5, "#b5761a");
  });
  ctx.strokeStyle = "rgba(138,98,56,0.65)";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(52, 92); ctx.lineTo(84, 120); ctx.lineTo(112, 88);
  ctx.lineTo(128, 132); ctx.lineTo(104, 158); ctx.lineTo(64, 150);
  ctx.stroke();
  circle(ctx, 84, 120, 12, "rgba(181,118,26,0.18)");
  // Orrery: brass arms and planets; the ringed planet loses its ring.
  strokeLine(ctx, 196, 196, 196, 118, "#c9962e", 7);
  circle(ctx, 196, 108, 17, "#ffd94d");
  strokeRing(ctx, 196, 118, 74, "rgba(201,150,46,0.55)", 3);
  strokeRing(ctx, 196, 118, 44, "rgba(201,150,46,0.55)", 3);
  circle(ctx, 140, 84, 11, "#57c8a8");
  circle(ctx, 238, 82, 9, "#ff9a7a");
  circle(ctx, 196, 118, 15, "#e88a5a");
  if (!changed.has("planet-ring")) {
    ctx.strokeStyle = "#ffe9b0";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(196, 118, 34, 11, -0.35, 0, Math.PI * 2);
    ctx.stroke();
  }
  circle(ctx, 196, 118, 15, "#e88a5a");
  ellipse(ctx, 190, 112, 6, 4, "rgba(255,255,255,0.5)", -0.5);
  // Astrolabe arm on the wall; it points the other way in B.
  circle(ctx, 286, 96, 34, "#c9962e");
  circle(ctx, 286, 96, 26, "#8a6420");
  for (let tick = 0; tick < 12; tick += 1) {
    const angle = (tick / 12) * Math.PI * 2;
    circle(ctx, 286 + Math.cos(angle) * 21, 96 + Math.sin(angle) * 21, 2.2, "#ffe9b0");
  }
  if (changed.has("astrolabe-arm")) strokeLine(ctx, 262, 120, 310, 72, "#ffe9b0", 6);
  else strokeLine(ctx, 262, 72, 310, 120, "#ffe9b0", 6);
  circle(ctx, 286, 96, 6, "#5e4066");
  // Bookshelf with one spine recoloured.
  rect(ctx, 160, 190, 190, 96, "#5a3a22");
  rect(ctx, 168, 198, 174, 80, "#43315e");
  bookRow(ctx, 176, 278, 7, 101);
  const spineX = 176 + 7 * 19;
  rect(ctx, spineX, 224, 16, 54, changed.has("book-spine") ? "#57d97a" : "#c94f4f");
  rect(ctx, spineX + 3, 232, 10, 4, "rgba(255,243,207,0.85)");
  // Owl on a perch; its eyes close in B.
  strokeLine(ctx, 52, 276, 132, 276, "#8a6238", 8);
  ellipse(ctx, 92, 238, 27, 34, "#8a6238");
  ellipse(ctx, 92, 248, 17, 22, "#e8dcc0");
  circle(ctx, 92, 208, 21, "#a87a48");
  polygon(ctx, [[76, 194], [82, 178], [90, 192]], "#8a6238");
  polygon(ctx, [[108, 194], [102, 178], [94, 192]], "#8a6238");
  if (changed.has("owl-eyes")) {
    strokeLine(ctx, 76, 208, 88, 208, "#33204f", 4);
    strokeLine(ctx, 96, 208, 108, 208, "#33204f", 4);
  } else {
    circle(ctx, 82, 208, 7, "#fff7e6");
    circle(ctx, 102, 208, 7, "#fff7e6");
    circle(ctx, 82, 208, 3.4, "#33204f");
    circle(ctx, 102, 208, 3.4, "#33204f");
  }
  polygon(ctx, [[87, 216], [97, 216], [92, 224]], "#f2a93b");
  // Telescope; its tube changes colour.
  strokeLine(ctx, 402, 300, 372, 356, "#5a3a22", 7);
  strokeLine(ctx, 402, 300, 432, 356, "#5a3a22", 7);
  strokeLine(ctx, 402, 300, 402, 356, "#5a3a22", 7);
  ctx.save();
  ctx.translate(402, 252);
  ctx.rotate(-0.62);
  roundRect(ctx, -86, -17, 172, 34, 15, changed.has("telescope-tube") ? "#2e7d6b" : "#b03a48");
  rect(ctx, 58, -19, 18, 38, "#c9962e");
  rect(ctx, -92, -12, 18, 24, "#c9962e");
  ctx.restore();
  circle(ctx, 402, 300, 11, "#c9962e");
  // Potion shelf at the far right.
  rect(ctx, 478, 268, 72, 9, "#5a3a22");
  roundRect(ctx, 496, 216, 32, 52, 12, changed.has("potion-jar") ? "#57c8e6" : "#b07fe8");
  rect(ctx, 506, 202, 12, 16, "#8a6238");
  circle(ctx, 506, 240, 6, "rgba(255,255,255,0.7)");
  circle(ctx, 518, 252, 4, "rgba(255,255,255,0.7)");
  // Floor, rug with a centre diamond, globe and pendulum clock.
  rect(ctx, 0, 356, 560, 64, "#3d2c50");
  ellipse(ctx, 250, 388, 170, 27, "#7a2c4a");
  ellipse(ctx, 250, 388, 132, 20, "#8a3a5c");
  polygon(ctx, [[250, 366], [282, 388], [250, 410], [218, 388]],
    changed.has("rug-diamond") ? "#57c8a8" : "#ffd94d");
  circle(ctx, 330, 322, 34, "#3f8fbf");
  if (changed.has("globe-land")) {
    ellipse(ctx, 318, 308, 15, 10, "#57b878", 0.5);
    ellipse(ctx, 346, 336, 13, 9, "#57b878", -0.4);
  } else {
    ellipse(ctx, 344, 306, 15, 10, "#57b878", -0.5);
    ellipse(ctx, 314, 338, 13, 9, "#57b878", 0.4);
  }
  ctx.strokeStyle = "#c9962e";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(330, 322, 40, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  strokeLine(ctx, 330, 362, 330, 386, "#8a6238", 7);
  ellipse(ctx, 330, 390, 26, 7, "#8a6238");
  // Grandfather clock; the pendulum rests on the other side in B.
  rect(ctx, 118, 282, 64, 110, "#5a3a22");
  circle(ctx, 150, 306, 22, "#fff7e6");
  strokeRing(ctx, 150, 306, 22, "#c9962e", 4);
  strokeLine(ctx, 150, 306, 150, 292, "#33204f", 4);
  strokeLine(ctx, 150, 306, 162, 312, "#33204f", 4);
  rect(ctx, 132, 332, 36, 52, "#43315e");
  const bobX = changed.has("pendulum") ? 162 : 138;
  strokeLine(ctx, 150, 334, bobX, 372, "#c9962e", 4);
  circle(ctx, bobX, 378, 10, "#ffd94d");
  // Candles on a side table; B lights one fewer.
  rect(ctx, 420, 352, 104, 10, "#5a3a22");
  rect(ctx, 432, 362, 9, 34, "#43315e");
  rect(ctx, 502, 362, 9, 34, "#43315e");
  const candleXs = changed.has("candle-count") ? [442, 492] : [442, 467, 492];
  candleXs.forEach((x) => {
    rect(ctx, x - 7, 318, 14, 34, "#f2e6c8");
    ellipse(ctx, x, 308, 6, 11, "#ffb84d");
    ellipse(ctx, x, 310, 3, 6, "#ffe27a");
    circle(ctx, x, 312, 17, "rgba(255,184,77,0.22)");
  });
  // Scattered scrolls.
  roundRect(ctx, 36, 368, 72, 18, 9, "#f2e6c8");
  roundRect(ctx, 52, 388, 58, 16, 8, "#e8dcc0");
  rect(ctx, 66, 368, 8, 18, "#b03a48");
}
